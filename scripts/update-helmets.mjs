// =========================================================
// scripts/update-helmets.mjs
// Safe, zero-dependency daily updater for F1 What-If Lab Helmet Vault.
// Reads ONLY allowed public APIs (Wikimedia Commons MediaWiki API).
// NEVER scrapes RM Sotheby's, Bonhams, or F1 Authentics.
//
// Usage:
//   node scripts/update-helmets.mjs
//   node scripts/update-helmets.mjs --dry-run
//   node scripts/update-helmets.mjs --simulate-sold --simulate-broken-source --simulate-missing-photo
// =========================================================
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const DATA_PATH = path.join(ROOT, "helmets-data.js");
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const USER_AGENT = "F1WhatIfLab-HelmetVault/1.0 (https://github.com/; educational fan project)";
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const VALID_ITEM_TYPES = new Set(["race-worn", "signed", "promo", "replica"]);

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const SIM_SOLD = args.has("--simulate-sold");
const SIM_BROKEN = args.has("--simulate-broken-source");
const SIM_MISSING = args.has("--simulate-missing-photo");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function readVaultData(filePath = DATA_PATH) {
  const raw = fs.readFileSync(filePath, "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(raw, ctx, { filename: "helmets-data.js" });
  if (!ctx.window.HELMET_VAULT_DATA || !Array.isArray(ctx.window.HELMET_VAULT_DATA.helmets)) {
    throw new Error("Invalid helmets-data.js shape — keeping existing file untouched.");
  }
  return ctx.window.HELMET_VAULT_DATA;
}

export function serializeVaultData(data) {
  const header = `/* =========================================================
   F1 WHAT-IF LAB — HELMET VAULT DATA (helmets-data.js)
   Auto-updated by scripts/update-helmets.mjs (Wikimedia Commons API only).
   Manual auction/sale records are labelled "Checked by hand on [date]".
   Never contains invented helmets, stories, prices, or non-free photos.
   ========================================================= */
`;
  return `${header}window.HELMET_VAULT_DATA = ${JSON.stringify(data, null, 2)};\n`;
}

export function isFreeLicense(ext) {
  if (!ext || typeof ext !== "object") return false;
  const clean = (x) => String((x && x.value) || "").replace(/<[^>]+>/g, " ").trim();
  const combo = `${clean(ext.LicenseShortName)} ${clean(ext.License)} ${clean(ext.UsageTerms)}`.toLowerCase();
  if (!combo.trim()) return false;
  if (/(fair use|non-free|all rights reserved|no derivatives|\bnc\b|\bnd\b|non-commercial|permission only)/i.test(combo)) return false;
  return /(public domain|\bpd[- ]|\bcc0\b|creative commons|cc[- ]by|\bgfdl\b|\bfal\b|attribution)/i.test(combo);
}

// Safety check: validate driver match, type, positive price, 3-letter currency, and http(s) URL
export function isValidListing(listing, driverName, expectedType) {
  if (!listing || typeof listing !== "object") return false;
  const surname = String(driverName || "").split(" ").pop().toLowerCase();
  const title = String(listing.title || listing.itemLabel || "").toLowerCase();
  if (!surname || !title.includes(surname)) return false;
  if (!VALID_ITEM_TYPES.has(listing.itemType)) return false;
  // Never mix replicas with race-worn helmets!
  if (expectedType && listing.itemType !== expectedType) return false;
  if (typeof listing.price !== "number" || !Number.isFinite(listing.price) || listing.price <= 0) return false;
  if (!/^[A-Z]{3}$/.test(String(listing.currency || ""))) return false;
  if (!/^https?:\/\/.+/i.test(String(listing.url || ""))) return false;
  return true;
}

// Deduplicate helmets and listings cleanly (zero duplicates on repeat runs!)
export function deduplicateVault(data) {
  const seenHelmetIds = new Set();
  const uniqueHelmets = [];
  for (const h of data.helmets || []) {
    if (!h || !h.id || seenHelmetIds.has(h.id)) continue;
    seenHelmetIds.add(h.id);
    const seenUrls = new Set();
    const cleanListings = [];
    for (const item of h.forSaleNow || []) {
      const key = `${item.url}|${item.itemType}|${item.price}`;
      if (seenUrls.has(key)) continue;
      if (!isValidListing(item, h.driver, h.itemType)) continue;
      seenUrls.add(key);
      cleanListings.push(item);
    }
    uniqueHelmets.push({ ...h, forSaleNow: cleanListings });
  }
  return { ...data, helmets: uniqueHelmets };
}

// Remove "For sale now" when sold, gone, or unconfirmed for > 7 days!
export function pruneExpiredListings(data, nowMs = Date.now()) {
  const helmets = (data.helmets || []).map((h) => {
    const active = (h.forSaleNow || []).filter((item) => {
      if (item.sold === true || item.gone === true) return false;
      const confirmedAt = Date.parse(item.lastConfirmed || "");
      if (!Number.isFinite(confirmedAt)) return false;
      return nowMs - confirmedAt <= SEVEN_DAYS_MS;
    });
    return { ...h, forSaleNow: active };
  });
  return { ...data, helmets };
}

async function fetchCommonsPhoto(query, driverName) {
  if (SIM_BROKEN) throw new Error("Simulated broken source (HTTP 503)");
  if (SIM_MISSING) return null;
  const url = `${COMMONS_API}?action=query&generator=search&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=320&format=json&gsrsearch=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`Wikimedia Commons HTTP ${res.status}`);
  const json = await res.json();
  const pages = Object.values((json.query && json.query.pages) || {});
  const surname = driverName.split(" ").pop().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const p of pages) {
    const ii = p && p.imageinfo && p.imageinfo[0];
    if (!ii || !ii.url || !/^image\/(jpeg|png|webp)$/i.test(ii.mime || "")) continue;
    const ext = ii.extmetadata || {};
    if (!isFreeLicense(ext)) continue;
    const titleClean = String(p.title || "").replace(/^File:/i, "");
    const titleNorm = titleClean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!titleNorm.includes(surname) || !/helmet/i.test(titleNorm)) continue;
    const clean = (x) => String((x && x.value) || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return {
      url: ii.thumburl || ii.url,
      author: clean(ext.Artist) || clean(ext.Credit) || "Not stated on Commons",
      license: clean(ext.LicenseShortName) || "Free license (Wikimedia Commons)",
      sourceUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title || "")}`,
      title: titleClean,
    };
  }
  return null;
}

async function run() {
  const nowIso = new Date().toISOString();
  const nowMs = Date.now();
  let data = readVaultData(DATA_PATH);

  // Clone test simulations if requested
  if (SIM_SOLD && data.helmets[0]) {
    data.helmets[0].forSaleNow = [
      {
        title: `${data.helmets[0].driver} test sold helmet`,
        itemType: data.helmets[0].itemType,
        price: 10000,
        currency: "EUR",
        url: "https://example.com/sold",
        sold: true,
        lastConfirmed: nowIso,
      },
    ];
  }

  let commonsFailed = false;
  let commonsError = null;
  let updatedPhotos = 0;

  for (const h of data.helmets) {
    if (!h.commonsQuery) continue;
    try {
      const photo = await fetchCommonsPhoto(h.commonsQuery, h.driver);
      if (photo) {
        h.commonsPhoto = photo;
        updatedPhotos++;
      } else if (SIM_MISSING && h.id === "senna-usual") {
        h.commonsPhoto = null;
      }
      await sleep(350);
    } catch (err) {
      commonsFailed = true;
      commonsError = String(err.message || err);
      // Keep last good data! Do NOT wipe h.commonsPhoto.
      break;
    }
  }

  // Update source status honestly (never overwrite good data on failure!)
  data.sources = (data.sources || []).map((s) => {
    if (s.id === "wikimedia-commons") {
      return commonsFailed
        ? { ...s, status: "stale", lastError: commonsError }
        : { ...s, status: "ok", lastError: null, lastGoodAt: nowIso };
    }
    return s;
  });

  data = deduplicateVault(data);
  data = pruneExpiredListings(data, nowMs);
  if (!commonsFailed) {
    data.lastChecked = nowIso;
  }

  const nextOutput = serializeVaultData(data);
  const prevOutput = fs.readFileSync(DATA_PATH, "utf8");

  console.log(`Checked ${data.helmets.length} helmets | updatedPhotos=${updatedPhotos} | commonsStatus=${commonsFailed ? "stale (" + commonsError + ")" : "ok"}`);
  if (SIM_SOLD) {
    console.log(`SIM_SOLD result -> forSaleNow.length=${data.helmets[0].forSaleNow.length} (expected 0)`);
  }
  if (SIM_MISSING) {
    console.log(`SIM_MISSING result -> senna-usual commonsPhoto=${data.helmets[0].commonsPhoto} (expected null placeholder)`);
  }
  if (!DRY_RUN && nextOutput !== prevOutput) {
    fs.writeFileSync(DATA_PATH, nextOutput, "utf8");
    console.log("Updated helmets-data.js");
  } else {
    console.log(DRY_RUN ? "Dry run complete (no file written)." : "No data changes needed.");
  }
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, "/").replace(/^\//, "")}`) {
  run().catch((err) => {
    console.error("Updater aborted safely (existing data kept):", err.message);
    process.exit(1);
  });
}
