// =========================================================
// 1. YOUR DRIVER SKILL RATINGS (Edit these! Used everywhere.)
//    Higher = stronger overall race pace & consistency.
// =========================================================
const DRIVER_SKILL = {
  "Fernando Alonso": 94,
  "Sebastian Vettel": 93,
  "Mark Webber": 87,
  "Lewis Hamilton": 97,
  "Jenson Button": 88,
  "Rubens Barrichello": 83,
  "Kimi Räikkönen": 90,
  "Robert Kubica": 86,
  "Nico Rosberg": 88,
  "Felipe Massa": 85,
  "Michael Schumacher": 86,
  "Nick Heidfeld": 82,
  "Vitaly Petrov": 75,
  "Adrian Sutil": 79,
  "Giancarlo Fisichella": 80,
  "Heikki Kovalainen": 81,
  "Jarno Trulli": 80,
  "Sébastien Buemi": 76,
  "Vitantonio Liuzzi": 77,
  "Jaime Alguersuari": 74,
  "Kamui Kobayashi": 78,
  "Nico Hülkenberg": 79,
  "Timo Glock": 78,
  "Bruno Senna": 75,
  "Lucas di Grassi": 74,
  "Pedro de la Rosa": 76,
  "Karun Chandhok": 73,
  "Sakon Yamamoto": 72,
  "Christian Klien": 74,
  "Sébastien Bourdais": 75,
  "Nelson Piquet Jr.": 73,
  "Romain Grosjean": 77,
  "Kazuki Nakajima": 73,
  "Luca Badoer": 69,
  // Added missing 1990–2026 drivers (existing values above untouched)
  "Max Verstappen": 97,
  "Valtteri Bottas": 86,
  "Sergio Pérez": 84,
  "Charles Leclerc": 93,
  "Carlos Sainz": 89,
  "Carlos Sainz Jr.": 89,
  "Lando Norris": 92,
  "Oscar Piastri": 89,
  "George Russell": 90,
  "Daniel Ricciardo": 86,
  "Esteban Ocon": 82,
  "Pierre Gasly": 83,
  "Yuki Tsunoda": 79,
  "Lance Stroll": 77,
  "Nicholas Latifi": 72,
  "Antonio Giovinazzi": 77,
  "Mick Schumacher": 75,
  "Nikita Mazepin": 68,
  "Alex Albon": 82,
  "Nyck de Vries": 76,
  "Stoffel Vandoorne": 79,
  "Daniil Kvyat": 79,
  "Ayrton Senna": 98,
  "Alain Prost": 95,
  "Nigel Mansell": 91,
  "Gerhard Berger": 86,
  "Nelson Piquet": 89,
  "Thierry Boutsen": 82,
  "Ralf Schumacher": 83,
  "David Coulthard": 82,
  "Alexander Wurz": 78,
  "Takuma Sato": 77,
  "Anthony Davidson": 76,
  "Scott Speed": 73,
  "Christijan Albers": 71,
  "Franck Montagny": 74,
  "Marc Gené": 74,
  "Gary Paffett": 74,
  "Sam Bird": 75,
  "Jonathan Palmer": 74,
  "Pastor Maldonado": 79,
  "Paul di Resta": 80,
  "Jean-Éric Vergne": 81,
  "Charles Pic": 73,
  "Narain Karthikeyan": 70,
  "Jules Bianchi": 82,
  "Brendon Hartley": 76,
};

// =========================================================
// 2. DRIVER VISUAL META (14 local portraits + 20 helmet SVGs!)
//    To replace any pic, drop a new image in images/ with the
//    same filename and press F5. Helmet SVG stays as fallback.
// =========================================================
const DRIVER_META = {
  "Fernando Alonso": { code: "ALO", flag: "ESP", num: 8, main: "#1d9bf0", stripe: "#facc15", visor: "#0b1220", photoUrl: "images/alonso.jpg" },
  "Sebastian Vettel": { code: "VET", flag: "GER", num: 5, main: "#1e293b", stripe: "#ef4444", visor: "#0f172a", photoUrl: "images/vettel.jpg" },
  "Mark Webber": { code: "WEB", flag: "AUS", num: 6, main: "#16a34a", stripe: "#facc15", visor: "#0f172a", photoUrl: "images/webber.jpg" },
  "Lewis Hamilton": { code: "HAM", flag: "GBR", num: 2, main: "#eab308", stripe: "#dc2626", visor: "#111827", photoUrl: "images/hamilton.jpg" },
  "Jenson Button": { code: "BUT", flag: "GBR", num: 1, main: "#f8fafc", stripe: "#e11d48", visor: "#111827", photoUrl: "images/button.jpg" },
  "Rubens Barrichello": { code: "BAR", flag: "BRA", num: 9, main: "#f8fafc", stripe: "#ef4444", visor: "#0f172a", photoUrl: "images/barrichello.jpg" },
  "Kimi Räikkönen": { code: "RAI", flag: "FIN", num: 4, main: "#e2e8f0", stripe: "#dc2626", visor: "#111827", photoUrl: "images/raikkonen.jpg" },
  "Robert Kubica": { code: "KUB", flag: "POL", num: 11, main: "#f97316", stripe: "#111827", visor: "#111827", photoUrl: "images/kubica.jpg" },
  "Nico Rosberg": { code: "ROS", flag: "GER", num: 4, main: "#64748b", stripe: "#f8fafc", visor: "#0f172a", photoUrl: "images/rosberg.jpg" },
  "Felipe Massa": { code: "MAS", flag: "BRA", num: 7, main: "#facc15", stripe: "#16a34a", visor: "#111827", photoUrl: "images/massa.jpg" },
  "Michael Schumacher": { code: "MSC", flag: "GER", num: 3, main: "#dc2626", stripe: "#f8fafc", visor: "#0f172a", photoUrl: "images/schumacher.jpg" },
  "Nick Heidfeld": { code: "HEI", flag: "GER", num: 22, main: "#1e3a8a", stripe: "#f8fafc", visor: "#0f172a", photoUrl: "images/heidfeld.jpg" },
  "Vitaly Petrov": { code: "PET", flag: "RUS", num: 12, main: "#2563eb", stripe: "#ef4444", visor: "#0f172a", photoUrl: "images/petrov.jpg" },
  "Adrian Sutil": { code: "SUT", flag: "GER", num: 14, main: "#f97316", stripe: "#22c55e", visor: "#0f172a", photoUrl: "images/sutil.jpg" },
  "Giancarlo Fisichella": { code: "FIS", flag: "ITA", num: 21, main: "#1d4ed8", stripe: "#f8fafc", visor: "#0f172a" },
  "Heikki Kovalainen": { code: "KOV", flag: "FIN", num: 19, main: "#15803d", stripe: "#facc15", visor: "#0f172a" },
  "Jarno Trulli": { code: "TRU", flag: "ITA", num: 18, main: "#e2e8f0", stripe: "#16a34a", visor: "#0f172a" },
  "Sébastien Buemi": { code: "BUE", flag: "SUI", num: 16, main: "#dc2626", stripe: "#f8fafc", visor: "#0f172a" },
  "Vitantonio Liuzzi": { code: "LIU", flag: "ITA", num: 15, main: "#334155", stripe: "#22c55e", visor: "#0f172a" },
  "Jaime Alguersuari": { code: "ALG", flag: "ESP", num: 17, main: "#ef4444", stripe: "#facc15", visor: "#0f172a" },
  "Kamui Kobayashi": { code: "KOB", flag: "JPN", num: 23, main: "#f8fafc", stripe: "#e11d48", visor: "#0f172a" },
  "Nico Hülkenberg": { code: "HUL", flag: "GER", num: 10, main: "#f8fafc", stripe: "#facc15", visor: "#0f172a" },
  "Timo Glock": { code: "GLO", flag: "GER", num: 24, main: "#0f172a", stripe: "#ef4444", visor: "#0f172a" },
  "Bruno Senna": { code: "SEN", flag: "BRA", num: 21, main: "#facc15", stripe: "#16a34a", visor: "#0f172a" },
  "Lucas di Grassi": { code: "DIG", flag: "BRA", num: 25, main: "#16a34a", stripe: "#f8fafc", visor: "#0f172a" },
  "Pedro de la Rosa": { code: "DLR", flag: "ESP", num: 22, main: "#f8fafc", stripe: "#f97316", visor: "#0f172a" },
  "Karun Chandhok": { code: "CHA", flag: "IND", num: 20, main: "#1e3a8a", stripe: "#f97316", visor: "#0f172a" },
  "Sakon Yamamoto": { code: "YAM", flag: "JPN", num: 21, main: "#f8fafc", stripe: "#2563eb", visor: "#0f172a" },
  "Christian Klien": { code: "KLI", flag: "AUT", num: 20, main: "#dc2626", stripe: "#1e293b", visor: "#0f172a" },
  "Sébastien Bourdais": { code: "BOU", flag: "FRA", num: 11, main: "#2563eb", stripe: "#facc15", visor: "#0f172a" },
  "Nelson Piquet Jr.": { code: "PIQ", flag: "BRA", num: 8, main: "#facc15", stripe: "#1d4ed8", visor: "#0f172a" },
  "Romain Grosjean": { code: "GRO", flag: "FRA", num: 8, main: "#f97316", stripe: "#1e293b", visor: "#0f172a" },
  "Kazuki Nakajima": { code: "NAK", flag: "JPN", num: 17, main: "#e2e8f0", stripe: "#dc2626", visor: "#0f172a" },
  "Luca Badoer": { code: "BAD", flag: "ITA", num: 3, main: "#1d4ed8", stripe: "#facc15", visor: "#0f172a" },
};

const TEAM_COLORS = {
  "Red Bull Racing": "#3671c6",
  "Red Bull": "#3671c6",
  "Ferrari": "#e8002d",
  "McLaren": "#ff8000",
  "Mercedes GP": "#00a19b",
  "Mercedes": "#00a19b",
  "Brawn GP": "#94c11f",
  "Renault": "#e5b800",
  "Alpine": "#0090ff",
  "Alpine F1 Team": "#0090ff",
  "Aston Martin": "#006f62",
  "Williams": "#005aff",
  "Force India": "#f596c8",
  "Toro Rosso": "#469bff",
  "AlphaTauri": "#2b4562",
  "BMW Sauber": "#1c69d4",
  "Toyota": "#d61f2c",
  "Sauber": "#52e252",
  "Alfa Romeo": "#900000",
  "Lotus Racing": "#16a34a",
  "Lotus": "#c9a400",
  "Lotus F1": "#c9a400",
  "Virgin Racing": "#b91c1c",
  "Marussia": "#d62828",
  "Caterham": "#0b6e4f",
  "HRT": "#8a7f6f",
  "Spyker": "#ff5a00",
  "Super Aguri": "#c81e1e",
  "Honda": "#c81e1e",
  "Haas": "#b6babd",
  "Haas F1 Team": "#b6babd",
  "Benetton": "#00994c",
  "Jordan": "#eab308",
  "Minardi": "#333333",
};

const TEAM_ENGINES = {
  "Red Bull Racing": "Renault RS27 V8",
  "Ferrari": "Ferrari 056 V8",
  "McLaren": "Mercedes FO 108 V8",
  "Mercedes GP": "Mercedes FO 108X V8",
  "Brawn GP": "Mercedes FO 108W V8",
  "Renault": "Renault RS27 V8",
  "Williams": "Cosworth CA2010 V8",
  "Force India": "Mercedes FO 108 V8",
  "Toro Rosso": "Ferrari 056 V8",
  "BMW Sauber": "BMW P86/9 V8",
  "Toyota": "Toyota RVX-09 V8",
  "Sauber": "Ferrari 056 V8",
  "Lotus Racing": "Cosworth CA2010 V8",
  "Virgin Racing": "Cosworth CA2010 V8",
  "HRT": "Cosworth CA2010 V8",
};

// =========================================================
// 2B. ALL-HISTORY F1 DRIVER PORTRAIT ENGINE (1950–2026)
//     Free Wikimedia/Wikipedia portrait lookup + localStorage
//     cache + instant local images/*.jpg priority + SVG helmet
//     fallback. Works for ANY grid and ANY driver in history!
// =========================================================
const F1_PHOTO_CACHE_KEY = "f1lab_driver_photos_v2";
const F1_PHOTO_NONE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const F1_PHOTO_BATCH_SIZE = 40;

// Disambiguation titles so Wikipedia always picks the F1 driver
// (not an actor, footballer, father, or disambiguation page).
const DRIVER_WIKI_TITLES = {
  // 2020s / Current grid
  "Carlos Sainz": "Carlos Sainz Jr.",
  "Carlos Sainz Jr.": "Carlos Sainz Jr.",
  "George Russell": "George Russell (racing driver)",
  "Kimi Antonelli": "Andrea Kimi Antonelli",
  "Andrea Kimi Antonelli": "Andrea Kimi Antonelli",
  "Alex Albon": "Alexander Albon",
  "Sergio Pérez": "Sergio Pérez",
  "Sergio Perez": "Sergio Pérez",
  "Nico Hülkenberg": "Nico Hülkenberg",
  "Nico Hulkenberg": "Nico Hülkenberg",
  "Zhou Guanyu": "Guanyu Zhou",
  "Mick Schumacher": "Mick Schumacher",
  "Liam Lawson": "Liam Lawson",
  "Oliver Bearman": "Oliver Bearman",
  "Franco Colapinto": "Franco Colapinto",
  "Jack Doohan": "Jack Doohan",
  "Gabriel Bortoleto": "Gabriel Bortoleto",
  "Isack Hadjar": "Isack Hadjar",
  "Nyck de Vries": "Nyck de Vries",
  "Logan Sargeant": "Logan Sargeant",
  "Oscar Piastri": "Oscar Piastri",
  "Lando Norris": "Lando Norris",
  "Charles Leclerc": "Charles Leclerc",
  "Max Verstappen": "Max Verstappen",
  "Pierre Gasly": "Pierre Gasly",
  "Esteban Ocon": "Esteban Ocon",
  "Yuki Tsunoda": "Yuki Tsunoda",
  "Lance Stroll": "Lance Stroll",
  "Valtteri Bottas": "Valtteri Bottas",
  "Kevin Magnussen": "Kevin Magnussen",
  "Daniel Ricciardo": "Daniel Ricciardo",
  // 2000s–2010s tricky names
  "Nelson Piquet Jr.": "Nelson Piquet Jr.",
  "Nelson Piquet Jr": "Nelson Piquet Jr.",
  "Sébastien Buemi": "Sébastien Buemi",
  "Sebastien Buemi": "Sébastien Buemi",
  "Sébastien Bourdais": "Sébastien Bourdais",
  "Sebastien Bourdais": "Sébastien Bourdais",
  "Kimi Räikkönen": "Kimi Räikkönen",
  "Kimi Raikkonen": "Kimi Räikkönen",
  "Jérôme d'Ambrosio": "Jérôme d'Ambrosio",
  "Jean-Éric Vergne": "Jean-Éric Vergne",
  "Charles Pic": "Charles Pic",
  "Max Chilton": "Max Chilton",
  "Roberto Merhi": "Roberto Merhi",
  "Will Stevens": "Will Stevens",
  "Rio Haryanto": "Rio Haryanto",
  "Antonio Giovinazzi": "Antonio Giovinazzi",
  "Pedro de la Rosa": "Pedro de la Rosa",
  "Lucas di Grassi": "Lucas di Grassi",
  "Bruno Senna": "Bruno Senna",
  "Scott Speed": "Scott Speed",
  "Antônio Pizzonia": "Antônio Pizzonia",
  "Antonio Pizzonia": "Antônio Pizzonia",
  "Cristiano da Matta": "Cristiano da Matta",
  "José María López": "José María López",
  "Anthony Davidson": "Anthony Davidson",
  "Takuma Sato": "Takuma Sato",
  "Tiago Monteiro": "Tiago Monteiro",
  "Narain Karthikeyan": "Narain Karthikeyan",
  "Karun Chandhok": "Karun Chandhok",
  "Sakon Yamamoto": "Sakon Yamamoto",
  "Juan Pablo Montoya": "Juan Pablo Montoya",
  "Ralf Schumacher": "Ralf Schumacher",
  "Jos Verstappen": "Jos Verstappen",
  "Jacques Villeneuve": "Jacques Villeneuve",
  // Classic & Legends (1950s–1990s)
  "Mika Häkkinen": "Mika Häkkinen",
  "Mika Hakkinen": "Mika Häkkinen",
  "David Coulthard": "David Coulthard",
  "Damon Hill": "Damon Hill",
  "Graham Hill": "Graham Hill",
  "Phil Hill": "Phil Hill",
  "Ayrton Senna": "Ayrton Senna",
  "Alain Prost": "Alain Prost",
  "Nelson Piquet": "Nelson Piquet",
  "Nigel Mansell": "Nigel Mansell",
  "Niki Lauda": "Niki Lauda",
  "James Hunt": "James Hunt",
  "Mario Andretti": "Mario Andretti",
  "Gilles Villeneuve": "Gilles Villeneuve",
  "Keke Rosberg": "Keke Rosberg",
  "John Watson": "John Watson (racing driver)",
  "Martin Brundle": "Martin Brundle",
  "Gerhard Berger": "Gerhard Berger",
  "Jean Alesi": "Jean Alesi",
  "Riccardo Patrese": "Riccardo Patrese",
  "Michele Alboreto": "Michele Alboreto",
  "Emerson Fittipaldi": "Emerson Fittipaldi",
  "Ronnie Peterson": "Ronnie Peterson",
  "Jody Scheckter": "Jody Scheckter",
  "Alan Jones": "Alan Jones (racing driver)",
  "Carlos Reutemann": "Carlos Reutemann",
  "Jackie Stewart": "Jackie Stewart",
  "Jochen Rindt": "Jochen Rindt",
  "Jacky Ickx": "Jacky Ickx",
  "Clay Regazzoni": "Clay Regazzoni",
  "Jim Clark": "Jim Clark",
  "John Surtees": "John Surtees",
  "Jack Brabham": "Jack Brabham",
  "Bruce McLaren": "Bruce McLaren",
  "Stirling Moss": "Stirling Moss",
  "Juan Manuel Fangio": "Juan Manuel Fangio",
  "Alberto Ascari": "Alberto Ascari",
  "Nino Farina": "Giuseppe Farina",
  "Giuseppe Farina": "Giuseppe Farina",
  "Mike Hawthorn": "Mike Hawthorn",
  "Peter Collins": "Peter Collins (racing driver)",
  "Denny Hulme": "Denny Hulme",
  "François Cevert": "François Cevert",
  "Stefan Bellof": "Stefan Bellof",
  "Roland Ratzenberger": "Roland Ratzenberger",
  "Elio de Angelis": "Elio de Angelis",
};

const F1_PHOTO_MEMORY = new Map();
const F1_PHOTO_PENDING = new Set();
const F1_PHOTO_QUEUE = new Set();
let f1PhotoFlushTimer = null;
let f1PhotoCacheLoaded = false;

function escapeAttr(val) {
  return String(val == null ? "" : val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function loadDriverPhotoCache() {
  if (f1PhotoCacheLoaded) return;
  f1PhotoCacheLoaded = true;
  try {
    const raw = localStorage.getItem(F1_PHOTO_CACHE_KEY);
    if (!raw) return;
    const obj = JSON.parse(raw);
    const now = Date.now();
    Object.keys(obj || {}).forEach((k) => {
      const entry = obj[k];
      if (typeof entry === "string" && entry.startsWith("http")) {
        F1_PHOTO_MEMORY.set(k, entry);
      } else if (entry && entry.none && now - (entry.ts || 0) < F1_PHOTO_NONE_TTL_MS) {
        F1_PHOTO_MEMORY.set(k, entry);
      }
    });
  } catch (_) {}
}

function saveDriverPhotoCache() {
  try {
    const obj = {};
    F1_PHOTO_MEMORY.forEach((v, k) => {
      obj[k] = v;
    });
    localStorage.setItem(F1_PHOTO_CACHE_KEY, JSON.stringify(obj));
  } catch (_) {}
}

function getCachedDriverPhoto(driverName) {
  if (!driverName) return null;
  loadDriverPhotoCache();
  const meta = DRIVER_META[driverName];
  if (meta && meta.photoUrl) return meta.photoUrl;
  const hit = F1_PHOTO_MEMORY.get(driverName);
  return typeof hit === "string" ? hit : null;
}

function getAllKnownDriverPhotos() {
  loadDriverPhotoCache();
  const out = {};
  F1_PHOTO_MEMORY.forEach((v, k) => {
    if (typeof v === "string") out[k] = v;
  });
  Object.keys(DRIVER_META).forEach((k) => {
    if (DRIVER_META[k] && DRIVER_META[k].photoUrl) out[k] = DRIVER_META[k].photoUrl;
  });
  return out;
}

function isDriverMotorsportDesc(desc) {
  if (!desc) return true; // If Wikipedia omits description, trust explicit title match
  return /racing|formula|grand prix|f1|motorsport|driver|champion/i.test(desc);
}

function buildDriverHelmetSvg(driverName, teamName, hidden) {
  const meta = DRIVER_META[driverName] || {
    main: "#475569",
    stripe: "#f43f5e",
    visor: "#0f172a",
  };
  const teamAccent = TEAM_COLORS[teamName] || "#e11d48";
  const styleAttr = hidden ? ' style="display:none;"' : "";
  return `<svg${styleAttr} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" fill="#10131c"/><circle cx="32" cy="54" r="26" fill="${teamAccent}" opacity="0.22"/><path d="M16 37C16 24.5 23.2 16 33.5 16C43.2 16 50 23.2 50 33.5C50 41.5 46.8 47 41.5 49.2L22 49.2C17.8 47.4 16 42.8 16 37Z" fill="${meta.main}"/><path d="M27 17.5C32 16.5 36.5 17 40 19L33 49H25L27 17.5Z" fill="${meta.stripe}" opacity="0.92"/><path d="M29 29H48.5C49.3 31.2 49.6 33.5 49.2 35.8L31 37.5C29 37.7 27.6 36.1 27.8 34L28.2 30.8C28.3 29.8 28.6 29 29 29Z" fill="${meta.visor}" stroke="#e2e8f0" stroke-width="1.2" stroke-opacity="0.45"/><path d="M21.5 25.5C23.8 21.8 27.8 19.6 32.5 19.2" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.32"/></svg>`;
}

function applyDriverPhotoToDom(driverName, photoUrl) {
  if (!photoUrl || typeof document === "undefined") return;
  const nodes = document.querySelectorAll("[data-driver-photo]");
  nodes.forEach((span) => {
    if (span.getAttribute("data-driver-photo") !== driverName) return;
    if (span.querySelector("img")) return;
    const svg = span.querySelector("svg");
    const img = document.createElement("img");
    img.src = photoUrl;
    img.alt = driverName;
    img.loading = "lazy";
    img.decoding = "async";
    img.className = "driver-photo-fade";
    img.style.objectPosition = (DRIVER_META[driverName] && DRIVER_META[driverName].photoPos) || "center top";
    img.onload = () => {
      if (svg) svg.style.display = "none";
      img.classList.add("is-loaded");
    };
    img.onerror = () => {
      img.remove();
      if (svg) svg.style.display = "block";
    };
    span.insertBefore(img, span.firstChild);
  });
}

async function fetchFallbackWikiPortrait(driverName) {
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(driverName + " Formula One driver")}&srlimit=3&format=json&origin=*`;
    const sRes = await fetch(searchUrl);
    if (!sRes.ok) return null;
    const sData = await sRes.json();
    const hits = (sData.query && sData.query.search) || [];
    if (!hits.length) return null;
    const titles = hits.map((h) => h.title).join("|");
    const pUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages|description&piprop=thumbnail&pithumbsize=240&redirects=1&format=json&origin=*&titles=${encodeURIComponent(titles)}`;
    const pRes = await fetch(pUrl);
    if (!pRes.ok) return null;
    const pData = await pRes.json();
    const pages = Object.values((pData.query && pData.query.pages) || {});
    const surname = driverName.split(" ").pop().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const p of pages) {
      const pNorm = (p.title || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (!p.thumbnail || !p.thumbnail.source) continue;
      if (!pNorm.includes(surname)) continue;
      if (!isDriverMotorsportDesc(p.description)) continue;
      return p.thumbnail.source;
    }
  } catch (_) {}
  return null;
}

async function fetchBatchWikiPortraits(names) {
  const titleByName = {};
  const titles = [];
  names.forEach((n) => {
    const t = DRIVER_WIKI_TITLES[n] || n;
    titleByName[n] = t;
    if (!titles.includes(t)) titles.push(t);
  });

  const missed = [];
  try {
    const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages|description&piprop=thumbnail&pithumbsize=240&redirects=1&format=json&origin=*&titles=${encodeURIComponent(titles.join("|"))}`;
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    const q = data.query || {};

    // Follow normalized -> redirected title chains cleanly
    const normMap = {};
    (q.normalized || []).forEach((item) => {
      normMap[item.from] = item.to;
    });
    const redirMap = {};
    (q.redirects || []).forEach((item) => {
      redirMap[item.from] = item.to;
    });
    const pageByTitle = {};
    Object.values(q.pages || {}).forEach((p) => {
      pageByTitle[p.title] = p;
    });

    const resolvePage = (rawTitle) => {
      let cur = rawTitle;
      for (let i = 0; i < 4; i++) {
        if (normMap[cur]) cur = normMap[cur];
        else if (redirMap[cur]) cur = redirMap[cur];
        else break;
      }
      return pageByTitle[cur] || null;
    };

    names.forEach((name) => {
      const page = resolvePage(titleByName[name]);
      const thumb = page && page.thumbnail && page.thumbnail.source;
      if (thumb && isDriverMotorsportDesc(page.description)) {
        F1_PHOTO_MEMORY.set(name, thumb);
        applyDriverPhotoToDom(name, thumb);
      } else {
        missed.push(name);
      }
    });
  } catch (_) {
    return;
  }

  // Gentle search fallback for any driver missed (cap to 5 per batch to stay fast & polite)
  for (const name of missed.slice(0, 5)) {
    const found = await fetchFallbackWikiPortrait(name);
    if (found) {
      F1_PHOTO_MEMORY.set(name, found);
      applyDriverPhotoToDom(name, found);
    } else {
      F1_PHOTO_MEMORY.set(name, { none: true, ts: Date.now() });
    }
  }
  saveDriverPhotoCache();
}

function flushDriverPortraitQueue() {
  f1PhotoFlushTimer = null;
  if (!F1_PHOTO_QUEUE.size) return;
  const all = Array.from(F1_PHOTO_QUEUE);
  F1_PHOTO_QUEUE.clear();
  for (let i = 0; i < all.length; i += F1_PHOTO_BATCH_SIZE) {
    const chunk = all.slice(i, i + F1_PHOTO_BATCH_SIZE);
    chunk.forEach((n) => F1_PHOTO_PENDING.add(n));
    fetchBatchWikiPortraits(chunk).finally(() => {
      chunk.forEach((n) => F1_PHOTO_PENDING.delete(n));
    });
  }
}

function queueDriverPortrait(driverName) {
  if (!driverName || typeof fetch !== "function" || typeof setTimeout !== "function") return;
  loadDriverPhotoCache();
  const meta = DRIVER_META[driverName];
  if (meta && meta.photoUrl) return;
  if (F1_PHOTO_MEMORY.has(driverName) || F1_PHOTO_PENDING.has(driverName)) return;
  F1_PHOTO_QUEUE.add(driverName);
  if (!f1PhotoFlushTimer) {
    f1PhotoFlushTimer = setTimeout(flushDriverPortraitQueue, 90);
  }
}

function hydrateVisibleDriverPortraits() {
  if (typeof document === "undefined") return;
  loadDriverPhotoCache();
  const nodes = document.querySelectorAll("[data-driver-photo]");
  nodes.forEach((span) => {
    const name = span.getAttribute("data-driver-photo");
    if (!name || span.querySelector("img")) return;
    const cached = getCachedDriverPhoto(name);
    if (cached) applyDriverPhotoToDom(name, cached);
    else queueDriverPortrait(name);
  });
}

if (typeof window !== "undefined" && typeof MutationObserver !== "undefined") {
  let obsTimer = null;
  const startObserver = () => {
    if (!document.body) return;
    const obs = new MutationObserver(() => {
      if (obsTimer) return;
      obsTimer = setTimeout(() => {
        obsTimer = null;
        hydrateVisibleDriverPortraits();
      }, 120);
    });
    obs.observe(document.body, { childList: true, subtree: true });
    hydrateVisibleDriverPortraits();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObserver, { once: true });
  } else {
    startObserver();
  }
}

function renderDriverAvatar(driverName, teamName, sizeClass = "") {
  const safeName = escapeAttr(driverName);
  const meta = DRIVER_META[driverName] || {};
  const teamAccent = TEAM_COLORS[teamName] || "#e11d48";
  const photoUrl = getCachedDriverPhoto(driverName);
  const pos = meta.photoPos || "center top";
  if (photoUrl) {
    return `<span class="driver-avatar ${sizeClass}" data-driver-photo="${safeName}" title="${safeName}" style="border-bottom: 2px solid ${teamAccent};"><img src="${escapeAttr(photoUrl)}" alt="${safeName}" loading="lazy" decoding="async" style="object-position:${pos}" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';" />${buildDriverHelmetSvg(driverName, teamName, true)}</span>`;
  }
  queueDriverPortrait(driverName);
  return `<span class="driver-avatar ${sizeClass}" data-driver-photo="${safeName}" title="${safeName}" style="border-bottom: 2px solid ${teamAccent};">${buildDriverHelmetSvg(driverName, teamName, false)}</span>`;
}

// =========================================================
// 3. REALISTIC SEAT OPTIONS FOR DISPLACED DRIVERS
// =========================================================
const RB2010_DESTINATIONS = {
  vettel: [
    { id: "ferrari", team: "Ferrari", reason: "Open 2010 seat beside Massa after Ferrari released Kimi.", carPower: 88 },
    { id: "mercedes", team: "Mercedes GP", reason: "German lead seat beside Rosberg instead of Schumacher's return.", carPower: 77 },
    { id: "mclaren", team: "McLaren", reason: "Top vacancy alongside Hamilton before Jenson Button signed.", carPower: 89 },
    { id: "renault", team: "Renault", reason: "Alonso's vacated seat alongside Robert Kubica.", carPower: 72 },
    { id: "toro_rosso", team: "Toro Rosso", reason: "Stays inside the Red Bull junior team for another year.", carPower: 55 },
  ],
  webber: [
    { id: "ferrari", team: "Ferrari", reason: "Veteran choice alongside Felipe Massa.", carPower: 88 },
    { id: "renault", team: "Renault", reason: "Vacated Renault seat next to Robert Kubica.", carPower: 72 },
    { id: "mclaren", team: "McLaren", reason: "Pre-Button vacancy alongside Lewis Hamilton.", carPower: 89 },
    { id: "williams", team: "Williams", reason: "Return to his former 2005–2006 team.", carPower: 64 },
  ],
};

const FERRARI_2010_FALLBACKS = [
  { id: "kimi", name: "Kimi Räikkönen", reason: "Keeps his Ferrari contract instead of taking a sabbatical." },
  { id: "kubica", name: "Robert Kubica", reason: "Strong real-life link to Ferrari before his rally crash." },
  { id: "rosberg", name: "Nico Rosberg", reason: "Free agent moving up from Williams." },
];

const BRAWN2009_DESTINATIONS = [
  { id: "renault", team: "Renault", reason: "Takes the second seat beside Nelson Piquet Jr.", carPower: 71 },
  { id: "williams", team: "Williams", reason: "Solid midfield drive alongside Nico Rosberg.", carPower: 68 },
  { id: "force_india", team: "Force India", reason: "Mercedes-powered sleeper at fast circuits.", carPower: 59 },
  { id: "reserve", team: "Reserve / Sabbatical", reason: "Brawn was rescued in March 2009 with few seats left.", carPower: 0 },
];

// =========================================================
// 4. FULL REAL CALENDARS WITH CIRCUIT SPECS
// =========================================================
const CALENDAR_2010 = [
  { round: 1, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Sunday, 14 March 2010", laps: 49, lengthKm: 6.299, baseLap: 114.2, type: "mixed" },
  { round: 2, gp: "Australian GP", country: "Australia", circuit: "Melbourne", date: "Sunday, 28 March 2010", laps: 58, lengthKm: 5.303, baseLap: 84.0, type: "street", wetChance: 0.25 },
  { round: 3, gp: "Malaysian GP", country: "Malaysia", circuit: "Sepang", date: "Sunday, 4 April 2010", laps: 56, lengthKm: 5.543, baseLap: 93.2, type: "high", wetChance: 0.45 },
  { round: 4, gp: "Chinese GP", country: "China", circuit: "Shanghai", date: "Sunday, 18 April 2010", laps: 56, lengthKm: 5.451, baseLap: 94.6, type: "mixed", wetChance: 0.4 },
  { round: 5, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 9 May 2010", laps: 66, lengthKm: 4.655, baseLap: 80.1, type: "high" },
  { round: 6, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 16 May 2010", laps: 78, lengthKm: 3.340, baseLap: 74.0, type: "street" },
  { round: 7, gp: "Turkish GP", country: "Turkey", circuit: "Istanbul Park", date: "Sunday, 30 May 2010", laps: 58, lengthKm: 5.338, baseLap: 86.3, type: "high" },
  { round: 8, gp: "Canadian GP", country: "Canada", circuit: "Montreal", date: "Sunday, 13 June 2010", laps: 70, lengthKm: 4.361, baseLap: 75.2, type: "power" },
  { round: 9, gp: "European GP", country: "Europe", circuit: "Valencia", date: "Sunday, 27 June 2010", laps: 57, lengthKm: 5.419, baseLap: 97.6, type: "street" },
  { round: 10, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 11 July 2010", laps: 52, lengthKm: 5.891, baseLap: 89.7, type: "high" },
  { round: 11, gp: "German GP", country: "Germany", circuit: "Hockenheim", date: "Sunday, 25 July 2010", laps: 67, lengthKm: 4.574, baseLap: 73.9, type: "mixed" },
  { round: 12, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 1 August 2010", laps: 70, lengthKm: 4.381, baseLap: 78.8, type: "high" },
  { round: 13, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 29 August 2010", laps: 44, lengthKm: 7.004, baseLap: 105.7, type: "power", wetChance: 0.45 },
  { round: 14, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 12 September 2010", laps: 53, lengthKm: 5.793, baseLap: 82.0, type: "power" },
  { round: 15, gp: "Singapore GP", country: "Singapore", circuit: "Marina Bay", date: "Sunday, 26 September 2010", laps: 61, lengthKm: 5.073, baseLap: 105.4, type: "street" },
  { round: 16, gp: "Japanese GP", country: "Japan", circuit: "Suzuka", date: "Sunday, 10 October 2010", laps: 53, lengthKm: 5.807, baseLap: 90.8, type: "high" },
  { round: 17, gp: "Korean GP", country: "Korea", circuit: "Yeongam", date: "Sunday, 24 October 2010", laps: 55, lengthKm: 5.615, baseLap: 95.6, type: "mixed", wetChance: 0.5 },
  { round: 18, gp: "Brazilian GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 7 November 2010", laps: 71, lengthKm: 4.309, baseLap: 71.5, type: "mixed", wetChance: 0.3 },
  { round: 19, gp: "Abu Dhabi GP", country: "Abu Dhabi", circuit: "Yas Marina", date: "Sunday, 14 November 2010", laps: 55, lengthKm: 5.554, baseLap: 99.4, type: "mixed" },
];

const CALENDAR_2009 = [
  { round: 1, gp: "Australian GP", country: "Australia", circuit: "Melbourne", date: "Sunday, 29 March 2009", laps: 58, lengthKm: 5.303, baseLap: 86.2, type: "street" },
  { round: 2, gp: "Malaysian GP", country: "Malaysia", circuit: "Sepang", date: "Sunday, 5 April 2009", laps: 31, lengthKm: 5.543, baseLap: 95.1, type: "high", wetChance: 0.85, halfPoints: true },
  { round: 3, gp: "Chinese GP", country: "China", circuit: "Shanghai", date: "Sunday, 19 April 2009", laps: 56, lengthKm: 5.451, baseLap: 96.2, type: "mixed", wetChance: 0.65 },
  { round: 4, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Sunday, 26 April 2009", laps: 57, lengthKm: 5.412, baseLap: 93.4, type: "mixed" },
  { round: 5, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 10 May 2009", laps: 66, lengthKm: 4.655, baseLap: 80.5, type: "high" },
  { round: 6, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 24 May 2009", laps: 78, lengthKm: 3.340, baseLap: 74.9, type: "street" },
  { round: 7, gp: "Turkish GP", country: "Turkey", circuit: "Istanbul Park", date: "Sunday, 7 June 2009", laps: 58, lengthKm: 5.338, baseLap: 88.3, type: "high" },
  { round: 8, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 21 June 2009", laps: 60, lengthKm: 5.141, baseLap: 79.8, type: "high" },
  { round: 9, gp: "German GP", country: "Germany", circuit: "Nürburgring", date: "Sunday, 12 July 2009", laps: 60, lengthKm: 5.148, baseLap: 89.2, type: "mixed" },
  { round: 10, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 26 July 2009", laps: 70, lengthKm: 4.381, baseLap: 80.7, type: "high" },
  { round: 11, gp: "European GP", country: "Europe", circuit: "Valencia", date: "Sunday, 23 August 2009", laps: 57, lengthKm: 5.419, baseLap: 98.4, type: "street" },
  { round: 12, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 30 August 2009", laps: 44, lengthKm: 7.004, baseLap: 105.0, type: "power", wetChance: 0.35 },
  { round: 13, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 13 September 2009", laps: 53, lengthKm: 5.793, baseLap: 84.1, type: "power" },
  { round: 14, gp: "Singapore GP", country: "Singapore", circuit: "Marina Bay", date: "Sunday, 27 September 2009", laps: 61, lengthKm: 5.073, baseLap: 107.9, type: "street" },
  { round: 15, gp: "Japanese GP", country: "Japan", circuit: "Suzuka", date: "Sunday, 4 October 2009", laps: 53, lengthKm: 5.807, baseLap: 90.8, type: "high" },
  { round: 16, gp: "Brazilian GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 18 October 2009", laps: 71, lengthKm: 4.309, baseLap: 71.8, type: "mixed", wetChance: 0.45 },
  { round: 17, gp: "Abu Dhabi GP", country: "Abu Dhabi", circuit: "Yas Marina", date: "Sunday, 1 November 2009", laps: 55, lengthKm: 5.554, baseLap: 100.9, type: "mixed" },
];

const POINTS_2010 = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const POINTS_2009 = [10, 8, 6, 5, 4, 3, 2, 1];
const DNF_REASONS = ["Engine", "Gearbox", "Hydraulics", "Collision", "Suspension", "Brake failure", "Wheel nut"];

function makeRng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function formatLapTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const rem = seconds - mins * 60;
  const whole = Math.floor(rem);
  const ms = Math.round((rem - whole) * 1000);
  return `${mins}:${String(whole).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;
}

// =========================================================
// 5. GRAB HTML ELEMENTS
// =========================================================
const hero = document.querySelector(".hero");
const form = document.getElementById("chat-form");
const input = document.getElementById("prompt-input");
const reply = document.getElementById("reply");
const resultArea = document.getElementById("result-area");
const chips = document.querySelectorAll(".chip");

let state = {};
let lastScenario = null;

// =========================================================
// 6. CORE ROUND-BY-ROUND SEASON ENGINE (Builds full StatsF1 data!)
// =========================================================
function simulateSeason({
  calendar,
  pointsTable,
  entries,
  drama,
  seed,
  seasonYear,
  reverseMode = "none",
  qualiEqualsRace = false,
  noDnfs = false,
  noErrors = false,
  carWeight = null,
}) {
  const rng = makeRng(seed);
  const qCarW = carWeight !== null ? carWeight : 0.58;
  const qSkillW = 1 - qCarW;
  const rCarW = carWeight !== null ? carWeight : 0.52;
  const rSkillW = 1 - rCarW;
  const variance = qualiEqualsRace ? 0 : noErrors ? 6.5 : drama === "chaotic" ? 18.5 : 13.0;
  const dnfChance = qualiEqualsRace || noDnfs ? 0 : drama === "chaotic" ? 0.12 : 0.08;

  const stats = {};
  entries.forEach((e) => {
    stats[e.driver] = {
      driver: e.driver,
      team: e.team,
      points: 0,
      wins: 0,
      poles: 0,
      podiums: 0,
      fl: 0,
      dnfs: 0,
    };
  });

  const roundResults = calendar.map((race) => {
    const isWet = rng() < (race.wetChance || 0);
    const totalKm = (race.laps * race.lengthKm).toFixed(3);
    const engineLabel = (team) =>
      seasonYear === "2009" && team === "Williams" ? "Toyota RVX-09 V8" : TEAM_ENGINES[team] || "V8";

    const qualiScored = entries.map((e) => {
      const carBoost = e.carPowerForRound ? e.carPowerForRound(race.round) : e.carPower;
      const trackBonus = getTrackBonus(e, race.type, isWet);
      const qScore = carBoost * qCarW + e.skill * qSkillW + trackBonus + (rng() - 0.5) * 9.5;
      return { ...e, qScore, carBoost, trackBonus };
    });
    qualiScored.sort((a, b) => b.qScore - a.qScore);
    const poleScore = qualiScored[0].qScore;
    const poleBaseTime = race.baseLap + (isWet ? 6.4 : 0) + (rng() - 0.5) * 0.8;

    const qualifying = qualiScored.map((e, idx) => {
      const gap = idx === 0 ? 0 : Math.max(0.04, (poleScore - e.qScore) * 0.14 + rng() * 0.09);
      const q3Time = poleBaseTime + gap;
      const q2Time = q3Time + 0.18 + rng() * 0.25;
      const q1Time = q2Time + 0.32 + rng() * 0.35;
      return {
        pos: idx + 1,
        driver: e.driver,
        team: e.team,
        num: (DRIVER_META[e.driver] && DRIVER_META[e.driver].num) || idx + 1,
        engine: engineLabel(e.team),
        q1: formatLapTime(q1Time),
        q2: formatLapTime(q2Time),
        q3: formatLapTime(q3Time),
        gap: idx === 0 ? "—" : `+${gap.toFixed(3)}s`,
      };
    });

    const poleDriver = qualiScored[0];
    stats[poleDriver.driver].poles += 1;

    // Mode 3: reverse starting grid when enabled (wet races only, or every race)
    const isReversed = !qualiEqualsRace && (reverseMode === "all" || (reverseMode === "wet" && isWet));
    const startingGrid = isReversed ? [...qualiScored].reverse() : qualiScored;
    const gridLineup = startingGrid.map((e, idx) => ({
      pos: idx + 1,
      driver: e.driver,
      team: e.team,
      qualiPos: qualifying.find((q) => q.driver === e.driver).pos,
      q3: qualifying.find((q) => q.driver === e.driver).q3,
    }));

    const raceScored = startingGrid.map((e, gridIdx) => {
      // Mode 1: Qualifying order IS the exact final race finish
      if (qualiEqualsRace) {
        return { ...e, gridPos: gridIdx + 1, dnf: false, rScore: 1000 - gridIdx };
      }
      const didDnf = rng() < dnfChance;
      if (didDnf) {
        stats[e.driver].dnfs += 1;
        const stopLap = Math.max(2, Math.floor(rng() * (race.laps - 4)));
        const reason = DNF_REASONS[Math.floor(rng() * DNF_REASONS.length)];
        return { ...e, gridPos: gridIdx + 1, dnf: true, stopLap, reason, rScore: -999 - stopLap };
      }
      const gridBonus = Math.max(0, (10 - gridIdx) * 0.18);
      const rScore =
        e.carBoost * rCarW +
        e.skill * rSkillW +
        e.trackBonus +
        gridBonus +
        (rng() - 0.5) * (carWeight !== null ? Math.min(variance, 9.5) : variance);
      return { ...e, gridPos: gridIdx + 1, dnf: false, rScore };
    });
    raceScored.sort((a, b) => b.rScore - a.rScore);

    const multiplier = race.halfPoints ? 0.5 : 1;
    const topRScore = raceScored[0].rScore;
    let cumGap = 0;

    const classification = raceScored.map((f, idx) => {
      let pts = 0;
      if (!f.dnf && idx < pointsTable.length) {
        pts = pointsTable[idx] * multiplier;
        stats[f.driver].points += pts;
      }
      if (!f.dnf && idx === 0) stats[f.driver].wins += 1;
      if (!f.dnf && idx < 3) stats[f.driver].podiums += 1;

      if (idx > 0 && !f.dnf) {
        cumGap += 1.4 + Math.max(0.2, (topRScore - f.rScore) * 0.35) + rng() * 2.5;
      }
      const statusText = f.dnf
        ? `DNF (${f.reason}, L${f.stopLap})`
        : idx === 0
        ? "Winner"
        : `+${cumGap.toFixed(3)}s`;

      return {
        pos: f.dnf ? "RET" : idx + 1,
        driver: f.driver,
        team: f.team,
        num: (DRIVER_META[f.driver] && DRIVER_META[f.driver].num) || idx + 1,
        engine: engineLabel(f.team),
        grid: f.gridPos,
        laps: f.dnf ? f.stopLap : race.laps,
        status: statusText,
        points: pts,
        dnf: f.dnf,
        stopLap: f.stopLap,
        reason: f.reason,
      };
    });

    const finishers = classification.filter((c) => !c.dnf);
    const flBase = poleBaseTime + 2.9 + (isWet ? 2.4 : 0);
    const bestLaps = finishers
      .map((f, i) => ({
        driver: f.driver,
        team: f.team,
        lapNum: Math.min(race.laps, Math.max(12, race.laps - Math.floor(rng() * 14))),
        timeSec: flBase + i * (0.14 + rng() * 0.22),
      }))
      .sort((a, b) => a.timeSec - b.timeSec)
      .map((b, idx) => ({
        pos: idx + 1,
        driver: b.driver,
        team: b.team,
        lap: b.lapNum,
        time: formatLapTime(b.timeSec),
        gap: idx === 0 ? "—" : `+${(b.timeSec - flBase).toFixed(3)}s`,
      }));
    const flWinnerName = bestLaps[0] ? bestLaps[0].driver : poleDriver.driver;
    stats[flWinnerName].fl += 1;

    const winner = classification[0];
    const p2 = classification[1];
    const p3 = classification[2];
    const pitLap1 = Math.max(8, Math.floor(race.laps * 0.32));
    const pitLap2 = Math.max(pitLap1 + 10, Math.floor(race.laps * 0.66));
    const lapsLed = [];
    if (winner.driver === poleDriver.driver) {
      lapsLed.push({ driver: winner.driver, team: winner.team, range: `1–${pitLap1}`, count: pitLap1 });
      if (p2 && !p2.dnf && race.laps > 35) {
        lapsLed.push({ driver: p2.driver, team: p2.team, range: `${pitLap1 + 1}–${pitLap1 + 3}`, count: 3 });
        lapsLed.push({ driver: winner.driver, team: winner.team, range: `${pitLap1 + 4}–${race.laps}`, count: race.laps - pitLap1 - 3 });
      } else {
        lapsLed.push({ driver: winner.driver, team: winner.team, range: `${pitLap1 + 1}–${race.laps}`, count: race.laps - pitLap1 });
      }
    } else {
      lapsLed.push({ driver: poleDriver.driver, team: poleDriver.team, range: `1–${pitLap1 - 1}`, count: pitLap1 - 1 });
      lapsLed.push({ driver: winner.driver, team: winner.team, range: `${pitLap1}–${race.laps}`, count: race.laps - pitLap1 + 1 });
    }

    const entrants = entries.map((e, i) => ({
      num: (DRIVER_META[e.driver] && DRIVER_META[e.driver].num) || i + 1,
      driver: e.driver,
      team: e.team,
      engine: engineLabel(e.team),
      tyre: "Bridgestone",
    }));

    const dnfs = classification.filter((c) => c.dnf);
    const lapByLap = [
      { lap: "Pre-race", text: `${race.gp} at ${race.circuit}. Conditions: ${isWet ? "Wet track, intermediate tyres on the grid" : "Dry and clear, slick tyres across the field"}. Pole position: ${poleDriver.driver} (${qualifying[0].q3}).` },
      { lap: "Lap 1", text: `Lights out. ${poleDriver.driver} holds the launch while ${winner.driver} fights inside the leading group. ${p3 ? p3.driver : ""} slots cleanly into the top three.` },
      { lap: `Lap ${Math.max(4, Math.floor(pitLap1 * 0.5))}`, text: `${isWet ? "Spray reduces visibility across the midfield as drivers hunt dry lines." : "Slipstreaming keeps the top four within three seconds as tyre temperatures stabilize."}` },
      ...(dnfs[0]
        ? [{ lap: `Lap ${dnfs[0].stopLap}`, text: `Retirement: ${dnfs[0].driver} (${dnfs[0].team}) pulls off with a ${dnfs[0].reason.toLowerCase()} issue.` }]
        : []),
      { lap: `Lap ${pitLap1}`, text: `First pit window opens. ${winner.driver === poleDriver.driver ? `${winner.driver} pits smoothly and retains control once the cycle settles.` : `${winner.driver} undercuts early and takes the net lead from ${poleDriver.driver}.`}` },
      ...(dnfs[1]
        ? [{ lap: `Lap ${dnfs[1].stopLap}`, text: `Safety car threat as ${dnfs[1].driver} (${dnfs[1].team}) retires — ${dnfs[1].reason.toLowerCase()}.` }]
        : []),
      { lap: `Lap ${pitLap2}`, text: `Final tyre stint underway. ${p2 && !p2.dnf ? `${p2.driver} closes the gap briefly in P2` : "The leading gap widens"} while ${flWinnerName} pushes on fresher rubber.` },
      { lap: `Lap ${bestLaps[0] ? bestLaps[0].lap : race.laps - 5}`, text: `Fastest lap: ${flWinnerName} clocks ${bestLaps[0] ? bestLaps[0].time : "—"} to stamp late-race pace.` },
      { lap: `Lap ${race.laps}`, text: race.halfPoints
        ? `Red flag ends the ${race.gp} early at ${race.laps} laps. Half points awarded. Winner: ${winner.driver}.`
        : `Chequered flag: ${winner.driver} (${winner.team}) wins the ${race.gp} ahead of ${p2 ? p2.driver : "—"} and ${p3 ? p3.driver : "—"}.` },
    ];

    const championshipAfter = Object.values(stats)
      .sort((a, b) => b.points - a.points || b.wins - a.wins || b.poles - a.poles)
      .map((s, i) => ({
        pos: `P${i + 1}`,
        driver: s.driver,
        team: s.team,
        points: Number.isInteger(s.points) ? s.points : Number(s.points.toFixed(1)),
        wins: s.wins,
        poles: s.poles,
      }));

    const didYouKnow = {
      driver: [
        `Win #${stats[winner.driver].wins} of the ${seasonYear} sim for ${winner.driver}`,
        `Pole #${stats[poleDriver.driver].poles} of the ${seasonYear} sim for ${poleDriver.driver}`,
        `Fastest lap: ${flWinnerName} (${bestLaps[0] ? bestLaps[0].time : "—"})`,
      ],
      constructor: [
        `${winner.team} takes the ${race.gp} trophy`,
        `Grid-to-flag shift for ${winner.driver}: P${winner.grid} → P1`,
        `${dnfs.length} retirement${dnfs.length === 1 ? "" : "s"} recorded`,
      ],
      engine: [
        `${engineLabel(winner.team)} powers the race victory`,
        `Tyre supplier: Bridgestone`,
        `${race.halfPoints ? "Half-points awarded (red flag)" : "Full points awarded"}`,
      ],
    };

    const dnfShort = dnfs.map((f) => f.driver.split(" ").pop());
    let summaryNote = winner.driver === poleDriver.driver
      ? `Converted pole to victory for ${winner.team}.`
      : `Won from P${winner.grid} after ${poleDriver.driver.split(" ").pop()} took pole.`;
    if (qualiEqualsRace) {
      summaryNote = `Qualifying = Race: ${winner.driver.split(" ").pop()} kept P1 flag-to-flag.`;
    } else if (isReversed) {
      summaryNote = `Reverse grid! ${winner.driver.split(" ").pop()} won from P${winner.grid} (Q${gridLineup.find((g) => g.driver === winner.driver).qualiPos}).`;
    } else if (race.halfPoints) {
      summaryNote = "Heavy rain halted the race early — half points awarded.";
    } else if (isWet) {
      summaryNote = `Wet race. ${summaryNote}`;
    }
    if (dnfShort.length > 0) summaryNote += ` Out: ${dnfShort.slice(0, 2).join(", ")}.`;

    return {
      roundNum: race.round,
      round: `R${String(race.round).padStart(2, "0")}`,
      gp: race.gp,
      country: race.country,
      circuit: race.circuit,
      date: race.date,
      laps: race.laps,
      lengthKm: race.lengthKm,
      totalKm,
      weather: isWet ? "Rain" : "Sunny",
      isWet,
      isReversed,
      halfPoints: Boolean(race.halfPoints),
      pole: poleDriver.driver.split(" ").pop(),
      poleFull: poleDriver.driver,
      winner: winner.driver.split(" ").pop(),
      winnerFull: winner.driver,
      winnerTeam: winner.team,
      p2: p2 ? p2.driver.split(" ").pop() : "—",
      p2Full: p2 ? p2.driver : "—",
      p2Team: p2 ? p2.team : "",
      p3: p3 ? p3.driver.split(" ").pop() : "—",
      p3Full: p3 ? p3.driver : "—",
      p3Team: p3 ? p3.team : "",
      fl: flWinnerName.split(" ").pop(),
      story: summaryNote,
      entrants,
      qualifying,
      gridLineup,
      classification,
      lapsLed,
      bestLaps,
      lapByLap,
      championshipAfter,
      didYouKnow,
      narrative: {
        qualifying: `${poleDriver.driver} set the pace in ${isWet ? "wet" : "dry"} qualifying with a ${qualifying[0].q3} lap, edging ${qualifying[1].driver} by ${qualifying[1].gap}.`,
        race: `${winner.driver} climbed from P${winner.grid} to win the ${race.laps}-lap ${race.gp} for ${winner.team}${dnfs.length ? `, while ${dnfs.map((d) => `${d.driver} (${d.reason})`).join(" and ")} retired early` : " with a clean run to the flag"}.`,
        aftermath: `Leaving ${race.circuit}, ${championshipAfter[0].driver} leads the ${seasonYear} championship on ${championshipAfter[0].points} points ahead of ${championshipAfter[1].driver} (${championshipAfter[1].points} pts).`,
      },
    };
  });

  const standings = Object.values(stats)
    .sort((a, b) => b.points - a.points || b.wins - a.wins || b.poles - a.poles)
    .map((row, idx) => ({
      pos: `P${idx + 1}`,
      ...row,
      points: Number.isInteger(row.points) ? row.points : Number(row.points.toFixed(1)),
    }));

  return { standings, roundResults, seasonYear };
}

function getTrackBonus(entry, type, isWet) {
  let bonus = 0;
  if (type === "street" && ["Fernando Alonso", "Lewis Hamilton", "Robert Kubica", "Nico Rosberg"].includes(entry.driver)) {
    bonus += 1.8;
  }
  if (type === "high" && entry.team === "Red Bull Racing") bonus += 2.2;
  if (type === "power" && (entry.team === "McLaren" || entry.team === "Ferrari")) bonus += 1.8;
  if (isWet && ["Lewis Hamilton", "Fernando Alonso", "Sebastian Vettel", "Jenson Button"].includes(entry.driver)) {
    bonus += 2.1;
  }
  return bonus;
}

// =========================================================
// 7. OPEN FULL STATSF1-STYLE RACE PAGE IN A NEW TAB
// =========================================================
function openRaceDetailTab(scenario, roundIndex) {
  const baseHref = window.location.href.substring(0, window.location.href.lastIndexOf("/") + 1);
  const knownPhotos = getAllKnownDriverPhotos();
  const mergedMeta = {};
  Object.keys(DRIVER_META).forEach((k) => {
    mergedMeta[k] = { ...DRIVER_META[k] };
  });
  Object.keys(knownPhotos).forEach((k) => {
    mergedMeta[k] = { ...(mergedMeta[k] || {}), photoUrl: knownPhotos[k] };
  });

  const payload = JSON.stringify({
    year: scenario.year,
    title: scenario.title,
    rounds: scenario.rounds,
    startIndex: roundIndex,
    driverMeta: mergedMeta,
    wikiTitles: DRIVER_WIKI_TITLES,
    teamColors: TEAM_COLORS,
  }).replace(/</g, "\\u003c");

  const pageHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<base href="${baseHref}" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Race Report • F1 What-If Lab</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #060b18; --panel: #0d152a; --raised: #162342; --hover: #1d2e56;
    --border: #23355c; --border-strong: #3c568f; --text: #f5f7ff; --secondary: #cbd7f5; --muted: #96aad8;
    --accent: #f43f5e; --gold: #fde68a; --cyan: #22d3ee;
    --display: "Space Grotesk",system-ui,sans-serif; --sans: "Plus Jakarta Sans",system-ui,sans-serif; --serif: "Instrument Serif",Georgia,serif; --mono: "Barlow Condensed",system-ui,sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background-color: var(--bg); color: var(--text); font-family: var(--sans); font-size: 15px; line-height: 1.55; padding: 24px;
    background-image:
      repeating-linear-gradient(180deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 52px),
      repeating-linear-gradient(135deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 2px, transparent 2px, transparent 8px);
  }
  .wrap { max-width: 1180px; margin: 0 auto; }
  .topbar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid var(--border); margin-bottom: 18px; gap: 12px; flex-wrap: wrap; }
  .brand { font-weight: 700; font-size: 0.96rem; letter-spacing: -0.02em; display: inline-flex; align-items: center; gap: 9px; }
  .brand::before { content: ""; width: 8px; height: 8px; border-radius: 2px; background: var(--accent); box-shadow: 0 0 10px rgba(225,29,72,0.6); }
  .sim-tag { font-family: var(--mono); font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--cyan); background: rgba(34,211,238,0.1); border: 1px solid rgba(34,211,238,0.35); padding: 4px 10px; border-radius: 6px; }
  .gp-nav { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 14px 20px; margin-bottom: 16px; gap: 12px; }
  .nav-btn { background: var(--raised); border: 1px solid var(--border); color: var(--secondary); font-family: var(--sans); font-size: 0.85rem; font-weight: 500; padding: 8px 14px; border-radius: 999px; cursor: pointer; transition: 160ms cubic-bezier(0.2,0,0,1); }
  .nav-btn:hover:not(:disabled) { background: var(--hover); color: #fff; border-color: var(--accent); transform: translateY(-1px); }
  .nav-btn:disabled { opacity: 0.35; cursor: default; }
  .nav-left { justify-self: start; } .nav-right { justify-self: end; }
  .nav-center { text-align: center; }
  .nav-center h1 { font-size: clamp(1.35rem, 3vw, 1.95rem); font-weight: 600; letter-spacing: -0.03em; }
  .nav-center .sub { font-family: var(--mono); color: var(--muted); font-size: 0.78rem; margin-top: 2px; }
  .gp-hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: 16px; margin-bottom: 16px; }
  .card { background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 22px; }
  .podium { display: flex; align-items: flex-end; justify-content: center; gap: 12px; height: 100%; min-height: 260px; padding-top: 10px; }
  .pod-slot { flex: 1; text-align: center; display: flex; flex-direction: column; align-items: center; }
  .pod-avatar { width: 84px; height: 84px; border-radius: 8px; overflow: hidden; border: 1px solid var(--border-strong); margin-bottom: 10px; background: var(--bg); transition: transform 180ms cubic-bezier(0.2,0,0,1); }
  .pod-slot.p1 .pod-avatar { width: 104px; height: 104px; border-color: var(--accent); box-shadow: 0 10px 26px rgba(225,29,72,0.22); }
  .pod-slot:hover .pod-avatar { transform: translateY(-3px) scale(1.04); }
  .pod-name { font-weight: 700; font-size: 0.94rem; }
  .pod-team { font-size: 0.78rem; color: var(--muted); margin-bottom: 8px; }
  .pod-step { width: 100%; border-radius: 6px 6px 2px 2px; display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-weight: 700; font-size: 1.15rem; border: 1px solid var(--border); }
  .pod-slot.p1 .pod-step { height: 84px; background: linear-gradient(180deg, rgba(225,29,72,0.26), #16121a); border-color: rgba(225,29,72,0.55); color: #fff; }
  .pod-slot.p2 .pod-step { height: 60px; background: var(--hover); color: var(--secondary); }
  .pod-slot.p3 .pod-step { height: 44px; background: var(--raised); color: var(--muted); }
  .info-kicker { font-family: var(--mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--accent); font-weight: 600; margin-bottom: 4px; }
  .info-title { font-family: var(--serif); font-style: italic; font-size: 2.15rem; line-height: 1.08; margin-bottom: 10px; }
  .info-meta { color: var(--secondary); font-size: 0.9rem; padding-bottom: 14px; border-bottom: 1px solid var(--border); margin-bottom: 14px; }
  .weather { display: inline-block; font-family: var(--mono); padding: 2px 9px; border-radius: 4px; font-size: 0.72rem; font-weight: 600; margin-left: 8px; background: var(--hover); border: 1px solid var(--border-strong); color: var(--cyan); text-transform: uppercase; }
  .gp-links { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .tab-link { background: var(--raised); border: 1px solid var(--border); color: var(--secondary); text-align: left; font-family: var(--sans); font-size: 0.86rem; font-weight: 500; padding: 9px 13px; border-radius: 6px; cursor: pointer; transition: 150ms cubic-bezier(0.2,0,0,1); }
  .tab-link:hover { background: var(--hover); color: #fff; border-color: var(--border-strong); transform: translateX(3px); }
  .tab-link.active { background: rgba(225,29,72,0.16); border-color: var(--accent); color: #fff; font-weight: 600; }
  .section-box { background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 22px; margin-bottom: 16px; }
  .section-box h2 { font-size: 1.08rem; font-weight: 600; margin-bottom: 14px; }
  .table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 8px; }
  table { width: 100%; border-collapse: collapse; font-size: 0.87rem; font-variant-numeric: tabular-nums; }
  th, td { padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; }
  th { font-family: var(--mono); font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); background: #16181f; }
  tbody tr:hover { background: var(--hover); }
  tbody tr:last-child td { border-bottom: none; }
  .dcell { display: inline-flex; align-items: center; gap: 9px; white-space: nowrap; }
  .mini-av { width: 26px; height: 26px; border-radius: 5px; overflow: hidden; flex-shrink: 0; border: 1px solid var(--border-strong); }
  .start-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .grid-slot { background: var(--raised); border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; }
  .grid-slot.even { margin-top: 16px; }
  .grid-pos { font-family: var(--mono); font-weight: 700; color: var(--accent); margin-right: 10px; font-size: 0.88rem; }
  .led-row { margin-bottom: 12px; }
  .led-bar-bg { height: 8px; border-radius: 4px; background: var(--hover); overflow: hidden; margin-top: 6px; }
  .led-bar { height: 100%; background: var(--accent); border-radius: 4px; }
  .lap-item { display: grid; grid-template-columns: 95px 1fr; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--border); }
  .lap-item:last-child { border-bottom: none; }
  .lap-num { font-family: var(--mono); font-weight: 600; color: #fb7185; font-size: 0.84rem; }
  .dyk-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .dyk-col { background: var(--raised); border: 1px solid var(--border); border-top: 2px solid var(--cyan); border-radius: 8px; padding: 14px 16px; }
  .dyk-col h3 { font-family: var(--mono); font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--cyan); margin-bottom: 8px; }
  .dyk-col ul { list-style: none; }
  .dyk-col li { font-size: 0.88rem; color: var(--secondary); padding: 4px 0; }
  .narrative p { color: var(--secondary); margin-bottom: 12px; font-size: 0.94rem; }
  .narrative h3 { font-size: 0.94rem; color: #fff; margin: 14px 0 5px; }
  @media (max-width: 820px) { .gp-hero, .dyk-grid, .start-grid { grid-template-columns: 1fr; } .grid-slot.even { margin-top: 0; } .gp-nav { grid-template-columns: 1fr; text-align: center; } .nav-left,.nav-right { justify-self: center; } }
</style>
</head>
<body>
<div class="wrap" id="app"></div>
<script>
const DATA = ${payload};
let cur = DATA.startIndex;
let activeTab = "result";

function avatarSvg(driver, team) {
  const m = DATA.driverMeta[driver] || { main: "#475569", stripe: "#f43f5e", visor: "#0f172a" };
  const accent = DATA.teamColors[team] || "#e11d48";
  const safe = String(driver || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const svg = '<svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"' + (m.photoUrl ? ' style="display:none;"' : '') + '>' +
    '<rect width="64" height="64" fill="#10131c"/><circle cx="32" cy="54" r="26" fill="' + accent + '" opacity="0.22"/>' +
    '<path d="M16 37C16 24.5 23.2 16 33.5 16C43.2 16 50 23.2 50 33.5C50 41.5 46.8 47 41.5 49.2L22 49.2C17.8 47.4 16 42.8 16 37Z" fill="' + (m.main || "#475569") + '"/>' +
    '<path d="M27 17.5C32 16.5 36.5 17 40 19L33 49H25L27 17.5Z" fill="' + (m.stripe || "#f43f5e") + '"/>' +
    '<path d="M29 29H48.5C49.3 31.2 49.6 33.5 49.2 35.8L31 37.5C29 37.7 27.6 36.1 27.8 34L28.2 30.8C28.3 29.8 28.6 29 29 29Z" fill="' + (m.visor || "#0f172a") + '" stroke="#e2e8f0" stroke-width="1.2" stroke-opacity="0.45"/></svg>';
  if (m.photoUrl) {
    return '<span data-dp="' + safe + '" style="display:block;width:100%;height:100%;"><img src="' + m.photoUrl + '" alt="' + safe + '" style="width:100%;height:100%;object-fit:cover;object-position:' + (m.photoPos || 'center top') + '" onerror="this.style.display=\\'none\\';if(this.nextElementSibling)this.nextElementSibling.style.display=\\'block\\';" />' + svg + '</span>';
  }
  return '<span data-dp="' + safe + '" style="display:block;width:100%;height:100%;">' + svg + '</span>';
}

const POPUP_PHOTO_CACHE = {};
async function hydratePopupPhotos() {
  const missing = [];
  document.querySelectorAll("[data-dp]").forEach(el => {
    const n = el.getAttribute("data-dp");
    if (n && !el.querySelector("img") && !POPUP_PHOTO_CACHE[n] && !missing.includes(n)) missing.push(n);
  });
  if (!missing.length) return;
  for (let i = 0; i < missing.length; i += 40) {
    const chunk = missing.slice(i, i + 40);
    const titleByName = {};
    const titles = [];
    chunk.forEach(n => {
      const t = (DATA.wikiTitles && DATA.wikiTitles[n]) || n;
      titleByName[n] = t;
      if (!titles.includes(t)) titles.push(t);
    });
    try {
      const res = await fetch("https://en.wikipedia.org/w/api.php?action=query&prop=pageimages|description&piprop=thumbnail&pithumbsize=240&redirects=1&format=json&origin=*&titles=" + encodeURIComponent(titles.join("|")));
      const data = await res.json();
      const q = data.query || {};
      const norm = {}; (q.normalized || []).forEach(x => norm[x.from] = x.to);
      const redir = {}; (q.redirects || []).forEach(x => redir[x.from] = x.to);
      const pages = {}; Object.values(q.pages || {}).forEach(p => pages[p.title] = p);
      chunk.forEach(n => {
        let t = titleByName[n];
        for (let s = 0; s < 4; s++) { if (norm[t]) t = norm[t]; else if (redir[t]) t = redir[t]; else break; }
        const p = pages[t];
        const ok = p && p.thumbnail && p.thumbnail.source && (!p.description || /racing|formula|grand prix|f1|motorsport|driver|champion/i.test(p.description));
        if (ok) {
          POPUP_PHOTO_CACHE[n] = p.thumbnail.source;
          DATA.driverMeta[n] = Object.assign({}, DATA.driverMeta[n] || {}, { photoUrl: p.thumbnail.source });
          document.querySelectorAll("[data-dp]").forEach(el => {
            if (el.getAttribute("data-dp") !== n || el.querySelector("img")) return;
            const img = document.createElement("img");
            img.src = p.thumbnail.source;
            img.alt = n;
            img.style.cssText = "width:100%;height:100%;object-fit:cover;object-position:center top;";
            img.onload = () => { const sv = el.querySelector("svg"); if (sv) sv.style.display = "none"; };
            img.onerror = () => img.remove();
            el.insertBefore(img, el.firstChild);
          });
        } else {
          POPUP_PHOTO_CACHE[n] = "__none__";
        }
      });
    } catch (_) {}
  }
}

function dcell(name, team) {
  return '<span class="dcell"><span class="mini-av">' + avatarSvg(name, team) + '</span><strong>' + name + '</strong></span>';
}

function renderTabContent(r) {
  if (activeTab === "entrants") {
    return '<h2>Race Entrants</h2><div class="table-wrap"><table><thead><tr><th>No.</th><th>Driver</th><th>Constructor</th><th>Engine</th><th>Tyres</th></tr></thead><tbody>' +
      r.entrants.map(e => '<tr><td>#' + e.num + '</td><td>' + dcell(e.driver, e.team) + '</td><td>' + e.team + '</td><td>' + e.engine + '</td><td>' + e.tyre + '</td></tr>').join('') +
      '</tbody></table></div>';
  }
  if (activeTab === "qualifying") {
    return '<h2>Qualifying Results</h2><div class="table-wrap"><table><thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Gap</th></tr></thead><tbody>' +
      r.qualifying.map(q => '<tr><td>' + q.pos + '</td><td>' + dcell(q.driver, q.team) + '</td><td>' + q.team + '</td><td>' + q.q1 + '</td><td>' + q.q2 + '</td><td><strong>' + q.q3 + '</strong></td><td>' + q.gap + '</td></tr>').join('') +
      '</tbody></table></div>';
  }
  if (activeTab === "grid") {
    const lineup = r.gridLineup || r.qualifying;
    return '<h2>Starting Grid' + (r.isReversed ? ' (Reversed!)' : '') + '</h2><div class="start-grid">' +
      lineup.map((g, i) => '<div class="grid-slot ' + (i % 2 === 0 ? 'odd' : 'even') + '"><span><span class="grid-pos">P' + g.pos + '</span>' + dcell(g.driver, g.team) + '</span><span style="color:var(--muted);font-size:0.84rem;font-family:var(--mono)">' + (g.qualiPos ? 'Q' + g.qualiPos + ' · ' : '') + g.q3 + '</span></div>').join('') +
      '</div>';
  }
  if (activeTab === "lapsled") {
    return '<h2>Laps Led</h2>' + r.lapsLed.map(l => {
      const pct = Math.round((l.count / r.laps) * 100);
      return '<div class="led-row"><div style="display:flex;justify-content:space-between;font-size:0.9rem"><span>' + dcell(l.driver, l.team) + '</span><span>Laps ' + l.range + ' (' + l.count + ' laps · ' + pct + '%)</span></div><div class="led-bar-bg"><div class="led-bar" style="width:' + pct + '%"></div></div></div>';
    }).join('');
  }
  if (activeTab === "bestlaps") {
    return '<h2>Best Laps</h2><div class="table-wrap"><table><thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Lap</th><th>Time</th><th>Gap</th></tr></thead><tbody>' +
      r.bestLaps.map(b => '<tr><td>' + b.pos + '</td><td>' + dcell(b.driver, b.team) + '</td><td>' + b.team + '</td><td>L' + b.lap + '</td><td><strong>' + b.time + '</strong></td><td>' + b.gap + '</td></tr>').join('') +
      '</tbody></table></div>';
  }
  if (activeTab === "lapbylap") {
    return '<h2>Lap by Lap Story</h2>' + r.lapByLap.map(item => '<div class="lap-item"><span class="lap-num">' + item.lap + '</span><span style="color:var(--secondary)">' + item.text + '</span></div>').join('');
  }
  if (activeTab === "championship") {
    return '<h2>Championship After Round ' + r.roundNum + '</h2><div class="table-wrap"><table><thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Points</th><th>Wins</th><th>Poles</th></tr></thead><tbody>' +
      r.championshipAfter.map(c => '<tr><td>' + c.pos + '</td><td>' + dcell(c.driver, c.team) + '</td><td>' + c.team + '</td><td><strong>' + c.points + '</strong></td><td>' + c.wins + '</td><td>' + c.poles + '</td></tr>').join('') +
      '</tbody></table></div>';
  }
  return '<h2>Race Result' + (r.halfPoints ? ' (Half Points Awarded)' : '') + '</h2><div class="table-wrap"><table><thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Grid</th><th>Laps</th><th>Time / Status</th><th>Pts</th></tr></thead><tbody>' +
    r.classification.map(c => '<tr><td><strong>' + c.pos + '</strong></td><td>' + dcell(c.driver, c.team) + '</td><td>' + c.team + '</td><td>P' + c.grid + '</td><td>' + c.laps + '</td><td>' + c.status + '</td><td><strong>' + (c.points || '—') + '</strong></td></tr>').join('') +
    '</tbody></table></div>';
}

function render() {
  const r = DATA.rounds[cur];
  document.title = r.country + " " + DATA.year + " • F1 What-If Lab";
  const prev = DATA.rounds[cur - 1];
  const next = DATA.rounds[cur + 1];
  const tabs = [
    ["entrants", "Race entrants"], ["qualifying", "Qualifications"],
    ["grid", "Starting grid"], ["result", "Result"],
    ["lapsled", "Laps led"], ["bestlaps", "Best laps"],
    ["lapbylap", "Lap by lap"], ["championship", "Championship"],
  ];

  document.getElementById("app").innerHTML =
    '<div class="topbar"><span class="brand">The F1 What-If Lab &middot; ' + DATA.title + '</span><span class="sim-tag">Simulated Counterfactual</span></div>' +
    '<div class="gp-nav">' +
      '<button class="nav-btn nav-left" id="prevBtn" ' + (!prev ? 'disabled' : '') + '>&larr; ' + (prev ? prev.gp : 'Start') + '</button>' +
      '<div class="nav-center"><h1>' + r.roundNum + '. ' + r.country + ' ' + DATA.year + '</h1><div class="sub">' + r.gp + ' &middot; ' + r.circuit + '</div></div>' +
      '<button class="nav-btn nav-right" id="nextBtn" ' + (!next ? 'disabled' : '') + '>' + (next ? next.gp : 'Finale') + ' &rarr;</button>' +
    '</div>' +
    '<div class="gp-hero">' +
      '<div class="card"><div class="podium">' +
        '<div class="pod-slot p2"><div class="pod-avatar">' + avatarSvg(r.p2Full, r.p2Team) + '</div><div class="pod-name">' + r.p2 + '</div><div class="pod-team">' + r.p2Team + '</div><div class="pod-step">2</div></div>' +
        '<div class="pod-slot p1"><div class="pod-avatar">' + avatarSvg(r.winnerFull, r.winnerTeam) + '</div><div class="pod-name">' + r.winner + '</div><div class="pod-team">' + r.winnerTeam + '</div><div class="pod-step">1</div></div>' +
        '<div class="pod-slot p3"><div class="pod-avatar">' + avatarSvg(r.p3Full, r.p3Team) + '</div><div class="pod-name">' + r.p3 + '</div><div class="pod-team">' + r.p3Team + '</div><div class="pod-step">3</div></div>' +
      '</div></div>' +
      '<div class="card">' +
        '<div class="info-kicker">Round ' + r.roundNum + ' of ' + DATA.rounds.length + '</div>' +
        '<div class="info-title">' + r.gp + '</div>' +
        '<div class="info-meta"><strong>' + r.circuit + '</strong><span class="weather">' + (r.isWet ? 'Rain' : 'Sunny') + '</span><br/>' + r.date + '<br/>' + r.laps + ' laps &times; ' + r.lengthKm.toFixed(3) + ' km &mdash; ' + r.totalKm + ' km</div>' +
        '<div class="gp-links">' + tabs.map(([id, label]) => '<button class="tab-link ' + (activeTab === id ? 'active' : '') + '" data-tab="' + id + '">' + label + '</button>').join('') + '</div>' +
      '</div>' +
    '</div>' +
    '<section class="section-box">' + renderTabContent(r) + '</section>' +
    '<section class="section-box"><h2>Did you know?</h2><div class="dyk-grid">' +
      '<div class="dyk-col"><h3>Driver</h3><ul>' + r.didYouKnow.driver.map(t => '<li>&bull; ' + t + '</li>').join('') + '</ul></div>' +
      '<div class="dyk-col"><h3>Constructor</h3><ul>' + r.didYouKnow.constructor.map(t => '<li>&bull; ' + t + '</li>').join('') + '</ul></div>' +
      '<div class="dyk-col"><h3>Engine</h3><ul>' + r.didYouKnow.engine.map(t => '<li>&bull; ' + t + '</li>').join('') + '</ul></div>' +
    '</div></section>' +
    '<section class="section-box narrative"><h2>Race Report</h2>' +
      '<h3>Qualifying</h3><p>' + r.narrative.qualifying + '</p>' +
      '<h3>The Grand Prix</h3><p>' + r.narrative.race + '</p>' +
      '<h3>Championship Picture</h3><p>' + r.narrative.aftermath + '</p>' +
    '</section>';

  document.getElementById("prevBtn").onclick = () => { if (cur > 0) { cur--; render(); window.scrollTo(0, 0); } };
  document.getElementById("nextBtn").onclick = () => { if (cur < DATA.rounds.length - 1) { cur++; render(); window.scrollTo(0, 0); } };
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.onclick = () => { activeTab = btn.dataset.tab; render(); };
  });
  hydratePopupPhotos();
}
render();
</script>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (win) {
    win.document.open();
    win.document.write(pageHTML);
    win.document.close();
  } else {
    const blob = new Blob([pageHTML], { type: "text/html;charset=utf-8" });
    window.open(URL.createObjectURL(blob), "_blank");
  }
}

// =========================================================
// 8. SETUP WIZARD: ALONSO AT RED BULL (2010)
// =========================================================
function openRedBull2010Wizard(savedState, animate = true) {
  state = savedState || {
    scenario: "rb2010",
    teammate: "Mark Webber",
    destination: null,
    ferrariDriver: "kimi",
    drama: "realistic",
    seed: 2010,
  };

  const displacedKey = state.teammate === "Mark Webber" ? "vettel" : "webber";
  const displacedName = displacedKey === "vettel" ? "Sebastian Vettel" : "Mark Webber";
  const options = RB2010_DESTINATIONS[displacedKey];
  const selectedDest = options.find((o) => o.id === state.destination);

  const destButtons = options
    .map(
      (opt) => `
      <button type="button" class="option-btn ${state.destination === opt.id ? "is-selected" : ""}" data-dest="${opt.id}">
        <span class="option-title">${opt.team}</span>
        <span class="option-sub">${opt.reason}</span>
      </button>`
    )
    .join("");

  const ferrariSection =
    state.destination === "ferrari"
      ? `<div class="setup-note">Ferrari seat is filled by <strong>${displacedName}</strong> alongside Felipe Massa.</div>`
      : `
      <div class="option-grid">
        ${FERRARI_2010_FALLBACKS.map(
          (drv) => `
          <button type="button" class="option-btn ${state.ferrariDriver === drv.id ? "is-selected" : ""}" data-ferrari="${drv.id}">
            <div class="option-row">
              ${renderDriverAvatar(drv.name, "Ferrari")}
              <div>
                <span class="option-title">${drv.name}</span>
                <span class="option-sub">${drv.reason}</span>
              </div>
            </div>
          </button>`
        ).join("")}
      </div>`;

  const liveText = selectedDest
    ? `RB: Alonso + ${state.teammate.split(" ").pop()} &nbsp;·&nbsp; ${displacedName.split(" ").pop()} → ${selectedDest.team} &nbsp;·&nbsp; 19 rounds`
    : `Choose where ${displacedName} goes in Question 2 to unlock simulation.`;

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">2010 Grid Setup</span>
      <h2 class="panel-title">Where does everyone land?</h2>
      <p class="panel-summary">
        Putting Alonso at Red Bull frees a seat. Lock in the domino moves below before simulating all 19 rounds.
      </p>

      <div class="setup-step">
        <div class="setup-q">1. Who keeps the second Red Bull seat beside Alonso?</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.teammate === "Mark Webber" ? "is-selected" : ""}" data-teammate="Mark Webber">
            <div class="option-row">
              ${renderDriverAvatar("Mark Webber", "Red Bull Racing")}
              <div>
                <span class="option-title">Mark Webber stays</span>
                <span class="option-sub">Webber keeps his 2010 deal. Sebastian Vettel moves.</span>
              </div>
            </div>
          </button>
          <button type="button" class="option-btn ${state.teammate === "Sebastian Vettel" ? "is-selected" : ""}" data-teammate="Sebastian Vettel">
            <div class="option-row">
              ${renderDriverAvatar("Sebastian Vettel", "Red Bull Racing")}
              <div>
                <span class="option-title">Sebastian Vettel stays</span>
                <span class="option-sub">All-star Red Bull lineup. Mark Webber moves.</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <div class="setup-step">
        <div class="setup-q">2. Where does ${displacedName} go for 2010?</div>
        <div class="option-grid">${destButtons}</div>
      </div>

      <div class="setup-step">
        <div class="setup-q">3. Who takes Alonso's open Ferrari seat next to Felipe Massa?</div>
        ${ferrariSection}
      </div>

      <div class="setup-step">
        <div class="setup-q">4. Season variance</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.drama === "realistic" ? "is-selected" : ""}" data-drama="realistic">
            <span class="option-title">Realistic 2010 pace</span>
            <span class="option-sub">Consistent results tied closely to car speed.</span>
          </button>
          <button type="button" class="option-btn ${state.drama === "chaotic" ? "is-selected" : ""}" data-drama="chaotic">
            <span class="option-title">High variance</span>
            <span class="option-sub">More DNFs, surprises, and title swings.</span>
          </button>
        </div>
      </div>

      <div class="setup-footer">
        <span class="live-summary" id="setup-warning">${liveText}</span>
        <button type="button" class="primary-run-btn ${selectedDest ? "ready" : ""}" id="run-sim-btn">
          Simulate 19 Rounds &rarr;
        </button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-teammate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.teammate = btn.dataset.teammate;
      state.destination = null;
      openRedBull2010Wizard(state, false);
    });
  });
  resultArea.querySelectorAll("[data-dest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.destination = btn.dataset.dest;
      openRedBull2010Wizard(state, false);
    });
  });
  resultArea.querySelectorAll("[data-ferrari]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.ferrariDriver = btn.dataset.ferrari;
      openRedBull2010Wizard(state, false);
    });
  });
  resultArea.querySelectorAll("[data-drama]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.drama = btn.dataset.drama;
      openRedBull2010Wizard(state, false);
    });
  });

  document.getElementById("run-sim-btn").addEventListener("click", () => {
    if (!state.destination) {
      const warn = document.getElementById("setup-warning");
      warn.className = "live-summary warn";
      warn.textContent = `Pick a 2010 seat for ${displacedName} in Question 2 first.`;
      return;
    }
    showScenario(buildRedBull2010Result({ ...state }));
  });

  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function buildRedBull2010Result(choices) {
  const displacedKey = choices.teammate === "Mark Webber" ? "vettel" : "webber";
  const displacedName = displacedKey === "vettel" ? "Sebastian Vettel" : "Mark Webber";
  const destObj = RB2010_DESTINATIONS[displacedKey].find((o) => o.id === choices.destination);
  const ferrariObj = FERRARI_2010_FALLBACKS.find((d) => d.id === choices.ferrariDriver);
  const ferrariLabel = destObj.id === "ferrari" ? displacedName : ferrariObj.name;

  // Full 24-car 2010 grid with clean domino seat swaps (every team keeps 2 cars!)
  const entries = getSeasonLineup("2010").map((e) => ({ ...e }));
  const findByDriver = (name) => entries.find((e) => e.driver === name);

  // Step 1: Move Alonso from Ferrari to Red Bull
  const alonsoSeat = findByDriver("Fernando Alonso");
  const displacedSeat = findByDriver(displacedName);
  alonsoSeat.team = "Red Bull Racing";
  alonsoSeat.carPower = 95;

  // Step 2: Seat displaced Red Bull driver at their chosen destination
  const destSeatBump = {
    mclaren: "Jenson Button",
    mercedes: "Michael Schumacher",
    renault: "Vitaly Petrov",
    toro_rosso: "Jaime Alguersuari",
    williams: "Nico Hülkenberg",
  };
  let openSeat = { team: "Ferrari", carPower: 88 };

  if (destObj.id === "ferrari") {
    displacedSeat.team = "Ferrari";
    displacedSeat.carPower = 88;
    openSeat = null;
  } else {
    const bumpedDriver = destSeatBump[destObj.id];
    const bumpedEntry = findByDriver(bumpedDriver);
    displacedSeat.team = destObj.team;
    displacedSeat.carPower = destObj.carPower;

    // Step 3: Fill Ferrari with fallback choice (Kimi, Kubica, or Rosberg)
    const incoming = findByDriver(ferrariLabel);
    if (incoming) {
      // Swap incoming driver's vacated team seat to the bumped driver (zero empty seats!)
      const oldTeam = incoming.team;
      const oldPower = incoming.carPower;
      incoming.team = "Ferrari";
      incoming.carPower = 88;
      if (bumpedEntry) {
        bumpedEntry.team = oldTeam;
        bumpedEntry.carPower = oldPower;
      }
    } else if (bumpedEntry) {
      // Kimi wasn't on the 2010 grid; he takes Ferrari and the bumped driver drops to reserve
      bumpedEntry.driver = ferrariLabel;
      bumpedEntry.team = openSeat.team;
      bumpedEntry.carPower = openSeat.carPower;
      bumpedEntry.skill = DRIVER_SKILL[ferrariLabel];
    }
  }

  const sim = simulateSeason({
    calendar: CALENDAR_2010,
    pointsTable: POINTS_2010,
    entries,
    drama: choices.drama,
    seed: choices.seed,
    seasonYear: "2010",
  });

  return {
    year: "2010",
    title: "Alonso at Red Bull Racing",
    gridLine: `<strong>Red Bull:</strong> Alonso &amp; ${choices.teammate} &nbsp;·&nbsp; <strong>${displacedName}:</strong> ${destObj.team} &nbsp;·&nbsp; <strong>Ferrari:</strong> ${ferrariLabel} &amp; Massa &nbsp;·&nbsp; <strong>Grid:</strong> ${entries.length} cars`,
    summary: `Full 19-round, ${entries.length}-car 2010 simulation computed from your grid choices, real 2010 scoring (25–18–15–12–10–8–6–4–2–1), and your DRIVER_SKILL ratings.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow:
      "In real life, 2010 featured 12 teams (24 cars) and was the first year of F1's 25-point win system. Sebastian Vettel beat Fernando Alonso by 4 points (256 to 252) in Abu Dhabi.",
    editAction: () => openRedBull2010Wizard(choices),
    rerollAction: () => {
      choices.seed = (choices.seed + 137) % 99999;
      showScenario(buildRedBull2010Result(choices));
    },
  };
}

// =========================================================
// 9. SETUP WIZARD: ALONSO AT BRAWN GP (2009)
// =========================================================
function openBrawn2009Wizard(savedState, animate = true) {
  state = savedState || {
    scenario: "brawn2009",
    teammate: "Jenson Button",
    destination: null,
    drama: "realistic",
    seed: 2009,
  };

  const displacedName = state.teammate === "Jenson Button" ? "Rubens Barrichello" : "Jenson Button";
  const selectedDest = BRAWN2009_DESTINATIONS.find((o) => o.id === state.destination);

  const liveText = selectedDest
    ? `Brawn: Alonso + ${state.teammate.split(" ").pop()} &nbsp;·&nbsp; ${displacedName.split(" ").pop()} → ${selectedDest.team} &nbsp;·&nbsp; 17 rounds`
    : `Choose where ${displacedName} goes in Question 2 to unlock simulation.`;

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">2009 Grid Setup</span>
      <h2 class="panel-title">Who leaves Brawn GP?</h2>
      <p class="panel-summary">
        Brawn only has two seats for its double-diffuser BGP 001. Pick Alonso's teammate before simulating all 17 rounds.
      </p>

      <div class="setup-step">
        <div class="setup-q">1. Who keeps the second Brawn GP seat?</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.teammate === "Jenson Button" ? "is-selected" : ""}" data-teammate="Jenson Button">
            <div class="option-row">
              ${renderDriverAvatar("Jenson Button", "Brawn GP")}
              <div>
                <span class="option-title">Jenson Button stays</span>
                <span class="option-sub">Rubens Barrichello moves elsewhere for 2009.</span>
              </div>
            </div>
          </button>
          <button type="button" class="option-btn ${state.teammate === "Rubens Barrichello" ? "is-selected" : ""}" data-teammate="Rubens Barrichello">
            <div class="option-row">
              ${renderDriverAvatar("Rubens Barrichello", "Brawn GP")}
              <div>
                <span class="option-title">Rubens Barrichello stays</span>
                <span class="option-sub">Jenson Button moves elsewhere for 2009.</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <div class="setup-step">
        <div class="setup-q">2. Where does ${displacedName} go for 2009?</div>
        <div class="option-grid">
          ${BRAWN2009_DESTINATIONS.map(
            (opt) => `
            <button type="button" class="option-btn ${state.destination === opt.id ? "is-selected" : ""}" data-dest="${opt.id}">
              <span class="option-title">${opt.team}</span>
              <span class="option-sub">${opt.reason}</span>
            </button>`
          ).join("")}
        </div>
      </div>

      <div class="setup-step">
        <div class="setup-q">3. Season variance</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.drama === "realistic" ? "is-selected" : ""}" data-drama="realistic">
            <span class="option-title">Realistic 2009 pace</span>
            <span class="option-sub">Brawn starts dominant, rivals catch up mid-season.</span>
          </button>
          <button type="button" class="option-btn ${state.drama === "chaotic" ? "is-selected" : ""}" data-drama="chaotic">
            <span class="option-title">High variance</span>
            <span class="option-sub">More rain chaos, DNFs, and close title swings.</span>
          </button>
        </div>
      </div>

      <div class="setup-footer">
        <span class="live-summary" id="setup-warning">${liveText}</span>
        <button type="button" class="primary-run-btn ${selectedDest ? "ready" : ""}" id="run-sim-btn">
          Simulate 17 Rounds &rarr;
        </button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-teammate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.teammate = btn.dataset.teammate;
      state.destination = null;
      openBrawn2009Wizard(state, false);
    });
  });
  resultArea.querySelectorAll("[data-dest]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.destination = btn.dataset.dest;
      openBrawn2009Wizard(state, false);
    });
  });
  resultArea.querySelectorAll("[data-drama]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.drama = btn.dataset.drama;
      openBrawn2009Wizard(state, false);
    });
  });

  document.getElementById("run-sim-btn").addEventListener("click", () => {
    if (!state.destination) {
      const warn = document.getElementById("setup-warning");
      warn.className = "live-summary warn";
      warn.textContent = `Pick a 2009 outcome for ${displacedName} in Question 2 first.`;
      return;
    }
    showScenario(buildBrawn2009Result({ ...state }));
  });

  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function buildBrawn2009Result(choices) {
  const displacedName = choices.teammate === "Jenson Button" ? "Rubens Barrichello" : "Jenson Button";
  const destObj = BRAWN2009_DESTINATIONS.find((o) => o.id === choices.destination);

  // Start from the full real 20-car 2009 grid, place Alonso in Brawn, and move the displaced driver
  const bumpMap = {
    williams: "Kazuki Nakajima",
    force_india: "Giancarlo Fisichella",
  };
  const bumped = bumpMap[destObj.id] || null;

  const entries = getSeasonLineup("2009")
    .filter((e) => e.driver !== bumped && !(destObj.carPower === 0 && e.driver === displacedName))
    .map((e) => {
      if (e.driver === "Fernando Alonso") {
        const brawnPace = (round) => (round <= 7 ? 97 : 86);
        return { driver: "Fernando Alonso", team: "Brawn GP", carPower: 92, carPowerForRound: brawnPace, skill: DRIVER_SKILL["Fernando Alonso"] };
      }
      if (e.driver === displacedName && destObj.carPower > 0) {
        return { driver: displacedName, team: destObj.team, carPower: destObj.carPower, skill: DRIVER_SKILL[displacedName] };
      }
      return e;
    });

  // Ensure Renault still has 2 cars when Alonso vacates his Renault seat
  if (entries.filter((e) => e.team === "Renault").length < 2) {
    entries.push({ driver: "Romain Grosjean", team: "Renault", carPower: 72, skill: DRIVER_SKILL["Romain Grosjean"] });
  }

  const sim = simulateSeason({
    calendar: CALENDAR_2009,
    pointsTable: POINTS_2009,
    entries,
    drama: choices.drama,
    seed: choices.seed,
    seasonYear: "2009",
  });

  return {
    year: "2009",
    title: "Alonso at Brawn GP",
    gridLine: `<strong>Brawn GP:</strong> Alonso &amp; ${choices.teammate} &nbsp;·&nbsp; <strong>${displacedName}:</strong> ${destObj.team} &nbsp;·&nbsp; <strong>Grid:</strong> ${entries.length} cars`,
    summary: `Full 17-round, ${entries.length}-car simulation with real 2009 scoring (10–8–6–5–4–3–2–1), Malaysia half-points, and Brawn's early-season pace curve.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow:
      "In real life, 2009 had 10 teams (20 cars per race). Brawn GP won both titles in its only season, Jenson Button won 6 of the first 7 races, and Malaysia awarded half points.",
    editAction: () => openBrawn2009Wizard(choices),
    rerollAction: () => {
      choices.seed = (choices.seed + 137) % 99999;
      showScenario(buildBrawn2009Result(choices));
    },
  };
}

// =========================================================
// 10. RENDER SUMMARY CARD, STANDINGS & CLICKABLE ROUNDS
// =========================================================
function showScenario(scenario) {
  lastScenario = scenario;
  const top3 = scenario.standings.slice(0, 3);

  const podiumHTML = top3
    .map(
      (entry, index) => `
      <div class="podium-card ${index === 0 ? "p1" : ""}">
        <div class="podium-top">
          <div class="podium-pos">${entry.pos}</div>
          ${renderDriverAvatar(entry.driver, entry.team)}
        </div>
        <div class="podium-driver">${entry.driver}</div>
        <div class="podium-team">${entry.team}</div>
        <div class="podium-pts">${entry.points} pts &middot; ${entry.wins}W</div>
      </div>`
    )
    .join("");

  const standingsHTML = scenario.standings
    .map(
      (row) => {
        const deltaCell = scenario.showDelta
          ? `<td class="${row.delta > 0 ? "delta-pos" : row.delta < 0 ? "delta-neg" : "delta-zero"}">${row.delta > 0 ? `+${row.delta}` : row.delta}</td>`
          : "";
        return `
      <tr>
        <td>${row.pos}</td>
        <td><span class="driver-cell">${renderDriverAvatar(row.driver, row.team, "sm")}<strong>${row.driver}</strong></span></td>
        <td>${row.team}</td>
        <td class="pts-cell">${row.points}</td>
        ${deltaCell}
        <td>${row.wins}</td>
        <td>${row.poles}</td>
        <td>${row.podiums}</td>
        <td>${row.fl}</td>
        <td>${row.dnfs}</td>
      </tr>`;
      }
    )
    .join("");

  const roundsHTML = scenario.rounds
    .map(
      (r, idx) => `
      <tr class="round-open-row" data-round-index="${idx}" title="Open full ${r.gp} report in a new tab">
        <td>${r.round}</td>
        <td>
          <span class="gp-name">
            <strong>${r.gp}</strong>
            ${r.halfPoints ? '<span class="half-tag">½ PTS</span>' : ""}
            ${r.isReversed ? '<span class="rev-tag">REV</span>' : ""}
            <span class="open-arrow">&nearr;</span>
          </span>
        </td>
        <td>${r.pole}</td>
        <td><strong>${r.winner}</strong></td>
        <td>${r.p2}</td>
        <td>${r.p3}</td>
        <td>${r.fl}</td>
        <td class="story-cell">${r.story}</td>
      </tr>`
    )
    .join("");

  resultArea.innerHTML = `
    <article class="result-card">
      <span class="kicker">${scenario.year} Simulated Season &middot; ${scenario.rounds.length} Rounds</span>
      <h2 class="panel-title">${scenario.title}</h2>
      <p class="panel-summary">${scenario.summary}</p>
      <p class="grid-line">${scenario.gridLine}</p>

      <div class="champion-box">
        <div class="champ-left">
          ${renderDriverAvatar(scenario.champion.driver, scenario.champion.team, "lg")}
          <div>
            <div class="champion-label">Simulated Champion</div>
            <div class="champion-name">${scenario.champion.driver}</div>
            <div class="champion-team">${scenario.champion.team}</div>
          </div>
        </div>
        <div class="champion-stats">
          <div class="champion-pts">${scenario.champion.points} pts</div>
          <div class="champion-sub">${scenario.champion.wins} wins &middot; ${scenario.champion.poles} poles &middot; ${scenario.champion.podiums} podiums</div>
        </div>
      </div>

      <div class="podium-grid">${podiumHTML}</div>

      <div class="section-heading">
        <span>Championship Standings</span>
        <span class="section-sub">Summed from all ${scenario.rounds.length} simulated rounds</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Pos</th>
              <th>Driver</th>
              <th>Team</th>
              <th>Pts</th>
              ${scenario.showDelta ? "<th>+/−</th>" : ""}
              <th>Wins</th>
              <th>Poles</th>
              <th>Pods</th>
              <th>FL</th>
              <th>DNF</th>
            </tr>
          </thead>
          <tbody>${standingsHTML}</tbody>
        </table>
      </div>

      <div class="dyk-box">
        <div class="dyk-label">Did You Know (Real F1 History)</div>
        <p class="dyk-text">${scenario.didYouKnow}</p>
      </div>

      <div class="result-actions">
        <div class="action-group">
          <button type="button" class="primary-run-btn" id="toggle-rounds">
            View All ${scenario.rounds.length} Rounds &darr;
          </button>
          <button type="button" class="secondary-btn" id="edit-choices-btn">Change Choices</button>
          <button type="button" class="secondary-btn" id="reroll-btn">Run Again (New Luck)</button>
        </div>
      </div>

      <div class="rounds-panel" id="rounds-panel" hidden>
        <div class="section-heading">
          <span>Full ${scenario.year} Calendar &mdash; ${scenario.rounds.length} Rounds</span>
          <span class="section-sub">Click any race to open full report in a new tab &nearr;</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Rd</th>
                <th>Grand Prix</th>
                <th>Pole</th>
                <th>Winner</th>
                <th>P2</th>
                <th>P3</th>
                <th>FL</th>
                <th>Summary</th>
              </tr>
            </thead>
            <tbody>${roundsHTML}</tbody>
          </table>
        </div>
      </div>
    </article>
  `;

  const toggleBtn = document.getElementById("toggle-rounds");
  const roundsPanel = document.getElementById("rounds-panel");

  toggleBtn.addEventListener("click", () => {
    const isHidden = roundsPanel.hidden;
    roundsPanel.hidden = !isHidden;
    toggleBtn.innerHTML = isHidden
      ? `Hide All ${scenario.rounds.length} Rounds &uarr;`
      : `View All ${scenario.rounds.length} Rounds &darr;`;
  });

  document.getElementById("edit-choices-btn").addEventListener("click", () => {
    if (scenario.editAction) scenario.editAction();
  });

  document.getElementById("reroll-btn").addEventListener("click", () => {
    if (scenario.rerollAction) scenario.rerollAction();
  });

  resultArea.querySelectorAll(".round-open-row").forEach((row) => {
    row.addEventListener("click", () => {
      const idx = Number(row.dataset.roundIndex);
      openRaceDetailTab(lastScenario, idx);
    });
  });

  const podiumCards = resultArea.querySelectorAll(".podium-card");
  podiumCards.forEach((card) => {
    card.addEventListener("click", () => {
      const wasSelected = card.classList.contains("is-selected");
      podiumCards.forEach((c) => c.classList.remove("is-selected"));
      if (!wasSelected) card.classList.add("is-selected");
    });
  });

  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function hideResult() {
  resultArea.hidden = true;
  resultArea.innerHTML = "";
  hero.classList.remove("has-result");
  const wlR = document.getElementById("wlResults");
  if (wlR) wlR.hidden = true;
  document.body.classList.remove("wl-has-result");
}

// =========================================================
// 10B. ALL 5 MODES DATA & WIZARDS
//      (Edit RARE_STATS numbers anytime to customize Mode 2!)
// =========================================================
const RARE_STATS = {
  "Fernando Alonso":      { qualiGap: -0.24, tyreDeg: 1.7, defencePct: 91, wetGain: 2.1, consistency: 95, startDelta: 1.8 },
  "Sebastian Vettel":     { qualiGap: -0.32, tyreDeg: 2.1, defencePct: 82, wetGain: 1.9, consistency: 90, startDelta: 0.9 },
  "Mark Webber":          { qualiGap: -0.05, tyreDeg: 2.3, defencePct: 80, wetGain: 0.6, consistency: 84, startDelta: -0.4 },
  "Lewis Hamilton":       { qualiGap: -0.38, tyreDeg: 1.9, defencePct: 88, wetGain: 2.4, consistency: 91, startDelta: 1.2 },
  "Jenson Button":        { qualiGap:  0.02, tyreDeg: 1.4, defencePct: 83, wetGain: 2.2, consistency: 93, startDelta: 0.5 },
  "Rubens Barrichello":   { qualiGap:  0.14, tyreDeg: 1.8, defencePct: 79, wetGain: 1.0, consistency: 86, startDelta: 0.2 },
  "Kimi Räikkönen":       { qualiGap: -0.18, tyreDeg: 1.6, defencePct: 86, wetGain: 0.9, consistency: 89, startDelta: 0.6 },
  "Robert Kubica":        { qualiGap: -0.21, tyreDeg: 1.8, defencePct: 87, wetGain: 1.5, consistency: 92, startDelta: 1.0 },
  "Nico Rosberg":         { qualiGap: -0.26, tyreDeg: 2.0, defencePct: 81, wetGain: 0.7, consistency: 89, startDelta: 0.4 },
  "Felipe Massa":         { qualiGap: -0.11, tyreDeg: 2.2, defencePct: 78, wetGain: 0.5, consistency: 82, startDelta: 1.1 },
  "Michael Schumacher":   { qualiGap: -0.16, tyreDeg: 1.9, defencePct: 92, wetGain: 2.3, consistency: 87, startDelta: 1.5 },
  "Nick Heidfeld":        { qualiGap:  0.09, tyreDeg: 1.7, defencePct: 85, wetGain: 1.1, consistency: 90, startDelta: 0.8 },
  "Vitaly Petrov":        { qualiGap:  0.34, tyreDeg: 2.5, defencePct: 84, wetGain: 0.8, consistency: 76, startDelta: 1.3 },
  "Adrian Sutil":         { qualiGap:  0.22, tyreDeg: 2.4, defencePct: 74, wetGain: 1.4, consistency: 79, startDelta: 0.3 },
  "Giancarlo Fisichella": { qualiGap:  0.18, tyreDeg: 2.0, defencePct: 78, wetGain: 1.2, consistency: 83, startDelta: 0.5 },
  "Heikki Kovalainen":    { qualiGap:  0.16, tyreDeg: 2.1, defencePct: 77, wetGain: 0.7, consistency: 82, startDelta: 0.9 },
  "Jarno Trulli":         { qualiGap: -0.09, tyreDeg: 2.3, defencePct: 90, wetGain: 0.4, consistency: 81, startDelta: 0.6 },
  "Sébastien Buemi":      { qualiGap:  0.25, tyreDeg: 2.2, defencePct: 75, wetGain: 0.9, consistency: 78, startDelta: 0.4 },
  "Vitantonio Liuzzi":    { qualiGap:  0.26, tyreDeg: 2.3, defencePct: 76, wetGain: 1.0, consistency: 77, startDelta: 0.7 },
  "Jaime Alguersuari":    { qualiGap:  0.31, tyreDeg: 2.0, defencePct: 74, wetGain: 1.1, consistency: 75, startDelta: 0.6 },
  "Kamui Kobayashi":      { qualiGap:  0.24, tyreDeg: 1.9, defencePct: 88, wetGain: 1.3, consistency: 80, startDelta: 1.2 },
  "Nico Hülkenberg":      { qualiGap:  0.04, tyreDeg: 2.1, defencePct: 80, wetGain: 1.5, consistency: 83, startDelta: 0.5 },
  "Timo Glock":           { qualiGap:  0.21, tyreDeg: 1.9, defencePct: 79, wetGain: 1.0, consistency: 84, startDelta: 0.7 },
  "Bruno Senna":          { qualiGap:  0.38, tyreDeg: 2.4, defencePct: 72, wetGain: 0.6, consistency: 74, startDelta: 0.2 },
  "Lucas di Grassi":      { qualiGap:  0.41, tyreDeg: 2.3, defencePct: 71, wetGain: 0.5, consistency: 76, startDelta: 0.3 },
  "Pedro de la Rosa":     { qualiGap:  0.23, tyreDeg: 2.0, defencePct: 80, wetGain: 0.8, consistency: 85, startDelta: 0.4 },
  "Karun Chandhok":       { qualiGap:  0.44, tyreDeg: 2.5, defencePct: 68, wetGain: 0.4, consistency: 72, startDelta: 0.1 },
  "Sakon Yamamoto":       { qualiGap:  0.47, tyreDeg: 2.6, defencePct: 66, wetGain: 0.3, consistency: 70, startDelta: -0.2 },
  "Christian Klien":      { qualiGap:  0.29, tyreDeg: 2.2, defencePct: 75, wetGain: 0.6, consistency: 78, startDelta: 0.3 },
  "Sébastien Bourdais":   { qualiGap:  0.27, tyreDeg: 2.1, defencePct: 74, wetGain: 0.7, consistency: 79, startDelta: 0.2 },
  "Nelson Piquet Jr.":    { qualiGap:  0.36, tyreDeg: 2.5, defencePct: 72, wetGain: 0.8, consistency: 71, startDelta: 0.6 },
  "Romain Grosjean":      { qualiGap:  0.19, tyreDeg: 2.3, defencePct: 77, wetGain: 0.9, consistency: 73, startDelta: 0.3 },
  "Kazuki Nakajima":      { qualiGap:  0.35, tyreDeg: 2.4, defencePct: 73, wetGain: 0.5, consistency: 75, startDelta: 0.1 },
  "Luca Badoer":          { qualiGap:  0.49, tyreDeg: 2.6, defencePct: 67, wetGain: 0.4, consistency: 73, startDelta: -0.3 },
};

const SWAP_CARS = [
  { id: "rb6", team: "Red Bull Racing", label: "Red Bull RB6 (2010)", power: 95, season: "2010" },
  { id: "f10", team: "Ferrari", label: "Ferrari F10 (2010)", power: 88, season: "2010" },
  { id: "mp4", team: "McLaren", label: "McLaren MP4-25 (2010)", power: 89, season: "2010" },
  { id: "w01", team: "Mercedes GP", label: "Mercedes W01 (2010)", power: 77, season: "2010" },
  { id: "r30", team: "Renault", label: "Renault R30 (2010)", power: 72, season: "2010" },
  { id: "bgp", team: "Brawn GP", label: "Brawn BGP 001 (2009)", power: 94, season: "2009" },
];

function getSeasonLineup(season) {
  const brawnPace = (round) => (round <= 7 ? 97 : 86);
  const redBullPace = (round) => (round <= 7 ? 88 : 94);
  const mclarenPace = (round) => (round <= 8 ? 72 : 88);

  if (season === "2010") {
    // Full official 2010 grid: 12 teams, 24 race seats
    return [
      { driver: "Sebastian Vettel", team: "Red Bull Racing", carPower: 95, skill: DRIVER_SKILL["Sebastian Vettel"] },
      { driver: "Mark Webber", team: "Red Bull Racing", carPower: 95, skill: DRIVER_SKILL["Mark Webber"] },
      { driver: "Lewis Hamilton", team: "McLaren", carPower: 89, skill: DRIVER_SKILL["Lewis Hamilton"] },
      { driver: "Jenson Button", team: "McLaren", carPower: 89, skill: DRIVER_SKILL["Jenson Button"] },
      { driver: "Fernando Alonso", team: "Ferrari", carPower: 88, skill: DRIVER_SKILL["Fernando Alonso"] },
      { driver: "Felipe Massa", team: "Ferrari", carPower: 88, skill: DRIVER_SKILL["Felipe Massa"] },
      { driver: "Nico Rosberg", team: "Mercedes GP", carPower: 77, skill: DRIVER_SKILL["Nico Rosberg"] },
      { driver: "Michael Schumacher", team: "Mercedes GP", carPower: 77, skill: DRIVER_SKILL["Michael Schumacher"] },
      { driver: "Robert Kubica", team: "Renault", carPower: 74, skill: DRIVER_SKILL["Robert Kubica"] },
      { driver: "Vitaly Petrov", team: "Renault", carPower: 74, skill: DRIVER_SKILL["Vitaly Petrov"] },
      { driver: "Adrian Sutil", team: "Force India", carPower: 69, skill: DRIVER_SKILL["Adrian Sutil"] },
      { driver: "Vitantonio Liuzzi", team: "Force India", carPower: 69, skill: DRIVER_SKILL["Vitantonio Liuzzi"] },
      { driver: "Rubens Barrichello", team: "Williams", carPower: 68, skill: DRIVER_SKILL["Rubens Barrichello"] },
      { driver: "Nico Hülkenberg", team: "Williams", carPower: 68, skill: DRIVER_SKILL["Nico Hülkenberg"] },
      { driver: "Kamui Kobayashi", team: "Sauber", carPower: 64, skill: DRIVER_SKILL["Kamui Kobayashi"] },
      { driver: "Pedro de la Rosa", team: "Sauber", carPower: 64, skill: DRIVER_SKILL["Pedro de la Rosa"] },
      { driver: "Sébastien Buemi", team: "Toro Rosso", carPower: 61, skill: DRIVER_SKILL["Sébastien Buemi"] },
      { driver: "Jaime Alguersuari", team: "Toro Rosso", carPower: 61, skill: DRIVER_SKILL["Jaime Alguersuari"] },
      { driver: "Jarno Trulli", team: "Lotus Racing", carPower: 48, skill: DRIVER_SKILL["Jarno Trulli"] },
      { driver: "Heikki Kovalainen", team: "Lotus Racing", carPower: 48, skill: DRIVER_SKILL["Heikki Kovalainen"] },
      { driver: "Timo Glock", team: "Virgin Racing", carPower: 44, skill: DRIVER_SKILL["Timo Glock"] },
      { driver: "Lucas di Grassi", team: "Virgin Racing", carPower: 44, skill: DRIVER_SKILL["Lucas di Grassi"] },
      { driver: "Bruno Senna", team: "HRT", carPower: 40, skill: DRIVER_SKILL["Bruno Senna"] },
      { driver: "Karun Chandhok", team: "HRT", carPower: 40, skill: DRIVER_SKILL["Karun Chandhok"] },
    ];
  }

  // Full official 2009 grid: 10 teams, 20 race seats
  return [
    { driver: "Jenson Button", team: "Brawn GP", carPower: 92, carPowerForRound: brawnPace, skill: DRIVER_SKILL["Jenson Button"] },
    { driver: "Rubens Barrichello", team: "Brawn GP", carPower: 92, carPowerForRound: brawnPace, skill: DRIVER_SKILL["Rubens Barrichello"] },
    { driver: "Sebastian Vettel", team: "Red Bull Racing", carPower: 91, carPowerForRound: redBullPace, skill: DRIVER_SKILL["Sebastian Vettel"] },
    { driver: "Mark Webber", team: "Red Bull Racing", carPower: 91, carPowerForRound: redBullPace, skill: DRIVER_SKILL["Mark Webber"] },
    { driver: "Lewis Hamilton", team: "McLaren", carPower: 82, carPowerForRound: mclarenPace, skill: DRIVER_SKILL["Lewis Hamilton"] },
    { driver: "Heikki Kovalainen", team: "McLaren", carPower: 82, carPowerForRound: mclarenPace, skill: DRIVER_SKILL["Heikki Kovalainen"] },
    { driver: "Kimi Räikkönen", team: "Ferrari", carPower: 81, skill: DRIVER_SKILL["Kimi Räikkönen"] },
    { driver: "Felipe Massa", team: "Ferrari", carPower: 81, skill: DRIVER_SKILL["Felipe Massa"] },
    { driver: "Jarno Trulli", team: "Toyota", carPower: 79, skill: DRIVER_SKILL["Jarno Trulli"] },
    { driver: "Timo Glock", team: "Toyota", carPower: 79, skill: DRIVER_SKILL["Timo Glock"] },
    { driver: "Nico Rosberg", team: "Williams", carPower: 75, skill: DRIVER_SKILL["Nico Rosberg"] },
    { driver: "Kazuki Nakajima", team: "Williams", carPower: 75, skill: DRIVER_SKILL["Kazuki Nakajima"] },
    { driver: "Robert Kubica", team: "BMW Sauber", carPower: 73, skill: DRIVER_SKILL["Robert Kubica"] },
    { driver: "Nick Heidfeld", team: "BMW Sauber", carPower: 73, skill: DRIVER_SKILL["Nick Heidfeld"] },
    { driver: "Fernando Alonso", team: "Renault", carPower: 72, skill: DRIVER_SKILL["Fernando Alonso"] },
    { driver: "Nelson Piquet Jr.", team: "Renault", carPower: 72, skill: DRIVER_SKILL["Nelson Piquet Jr."] },
    { driver: "Adrian Sutil", team: "Force India", carPower: 68, skill: DRIVER_SKILL["Adrian Sutil"] },
    { driver: "Giancarlo Fisichella", team: "Force India", carPower: 68, skill: DRIVER_SKILL["Giancarlo Fisichella"] },
    { driver: "Sébastien Buemi", team: "Toro Rosso", carPower: 64, skill: DRIVER_SKILL["Sébastien Buemi"] },
    { driver: "Sébastien Bourdais", team: "Toro Rosso", carPower: 64, skill: DRIVER_SKILL["Sébastien Bourdais"] },
  ];
}

// ---------- MODE 1: QUALIFYING = RACE ----------
function openQualiRaceWizard(savedState, animate = true) {
  state = savedState || { scenario: "quali", season: "2010", seed: 2010 };
  const roundsCount = state.season === "2010" ? 19 : 17;

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">Mode 1 &middot; Qualifying = Race Standings</span>
      <h2 class="panel-title">Zero overtakes. Zero DNFs.</h2>
      <p class="panel-summary">
        Every Grand Prix finishes in exact Qualifying order. See who wins the world title on pure one-lap speed alone.
      </p>
      <div class="setup-step">
        <div class="setup-q">Pick the season</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.season === "2010" ? "is-selected" : ""}" data-season="2010">
            <span class="option-title">2010 Season (19 Rounds)</span>
            <span class="option-sub">Real 2010 lineups &middot; 25-point system.</span>
          </button>
          <button type="button" class="option-btn ${state.season === "2009" ? "is-selected" : ""}" data-season="2009">
            <span class="option-title">2009 Season (17 Rounds)</span>
            <span class="option-sub">Real 2009 lineups &middot; 10-point system + Malaysia half-points.</span>
          </button>
        </div>
      </div>
      <div class="setup-footer">
        <span class="live-summary">${state.season} · Pure Qualifying Order · ${roundsCount} rounds</span>
        <button type="button" class="primary-run-btn ready" id="run-sim-btn">Simulate Quali = Race &rarr;</button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-season]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.season = btn.dataset.season;
      state.seed = Number(btn.dataset.season);
      openQualiRaceWizard(state, false);
    });
  });
  document.getElementById("run-sim-btn").addEventListener("click", () => {
    showScenario(buildQualiRaceResult({ ...state }));
  });
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function buildQualiRaceResult(choices) {
  const is2010 = choices.season === "2010";
  const sim = simulateSeason({
    calendar: is2010 ? CALENDAR_2010 : CALENDAR_2009,
    pointsTable: is2010 ? POINTS_2010 : POINTS_2009,
    entries: getSeasonLineup(choices.season),
    drama: "realistic",
    seed: choices.seed,
    seasonYear: choices.season,
    qualiEqualsRace: true,
  });
  return {
    year: choices.season,
    title: "Qualifying = Race Championship",
    gridLine: `<strong>Rule:</strong> Final result equals Qualifying order &nbsp;·&nbsp; <strong>DNFs:</strong> Disabled &nbsp;·&nbsp; <strong>Lineups:</strong> Real ${choices.season} grid`,
    summary: `Every driver keeps the exact place they qualified across all ${sim.roundResults.length} rounds — Sunday pace, bad pit stops, and mechanical failures cannot touch them.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow:
      "In real 2010, Red Bull locked out 15 of 19 pole positions (10 for Vettel, 5 for Webber) — one of the most dominant qualifying years in F1 history.",
    editAction: () => openQualiRaceWizard(choices),
    rerollAction: () => {
      choices.seed = (choices.seed + 137) % 99999;
      showScenario(buildQualiRaceResult(choices));
    },
  };
}

// ---------- MODE 2: RARE STAT DUEL ----------
function openStatDuelWizard(savedState, animate = true) {
  state = savedState || {
    scenario: "duel",
    driverA: "Fernando Alonso",
    driverB: "Lewis Hamilton",
  };
  const names = Object.keys(RARE_STATS);

  const makeGrid = (selected, other, attr, selClass) =>
    names
      .map(
        (n) => `
      <button type="button" class="mini-pick ${selected === n ? selClass : ""}" ${attr}="${n}" ${other === n ? "disabled style='opacity:0.35;cursor:not-allowed;'" : ""}>
        ${renderDriverAvatar(n, "", "sm")}
        <span>${n.split(" ").pop()}</span>
      </button>`
      )
      .join("");

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">Mode 2 &middot; Rare Stat Duel</span>
      <h2 class="panel-title">Head-to-head telemetry duel</h2>
      <p class="panel-summary">
        Pick any two drivers to compare qualifying gap (seconds), tyre degradation (%), defence success (%), wet-race gains, consistency, and lap-1 launches.
      </p>
      <div class="setup-step">
        <div class="setup-q">1. Driver A (Crimson side)</div>
        <div class="driver-pick-grid">${makeGrid(state.driverA, state.driverB, "data-a", "is-selected")}</div>
      </div>
      <div class="setup-step">
        <div class="setup-q">2. Driver B (Cyan side)</div>
        <div class="driver-pick-grid">${makeGrid(state.driverB, state.driverA, "data-b", "is-selected-b")}</div>
      </div>
      <div class="setup-footer">
        <span class="live-summary">${state.driverA} vs ${state.driverB}</span>
        <button type="button" class="primary-run-btn ready" id="run-duel-btn">Launch Stat Duel &rarr;</button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-a]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.a !== state.driverB) {
        state.driverA = btn.dataset.a;
        openStatDuelWizard(state, false);
      }
    });
  });
  resultArea.querySelectorAll("[data-b]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.b !== state.driverA) {
        state.driverB = btn.dataset.b;
        openStatDuelWizard(state, false);
      }
    });
  });
  document.getElementById("run-duel-btn").addEventListener("click", () => showStatDuelResult(state));
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function showStatDuelResult(choices) {
  const aName = choices.driverA;
  const bName = choices.driverB;
  const a = RARE_STATS[aName];
  const b = RARE_STATS[bName];

  const metrics = [
    { label: "Avg Quali Gap", aVal: a.qualiGap, bVal: b.qualiGap, fmt: (v) => `${v > 0 ? "+" : ""}${v.toFixed(2)}s`, lowerBetter: true, scale: (v) => Math.max(12, Math.min(100, (0.5 - v) * 110)) },
    { label: "Tyre Deg / 10 Laps", aVal: a.tyreDeg, bVal: b.tyreDeg, fmt: (v) => `${v.toFixed(1)}%`, lowerBetter: true, scale: (v) => Math.max(15, Math.min(100, (3.2 - v) * 48)) },
    { label: "Defence Success", aVal: a.defencePct, bVal: b.defencePct, fmt: (v) => `${v}%`, lowerBetter: false, scale: (v) => v },
    { label: "Wet Positions Gained", aVal: a.wetGain, bVal: b.wetGain, fmt: (v) => `+${v.toFixed(1)} pos`, lowerBetter: false, scale: (v) => Math.min(100, v * 38) },
    { label: "Stint Consistency", aVal: a.consistency, bVal: b.consistency, fmt: (v) => `${v}%`, lowerBetter: false, scale: (v) => v },
    { label: "Lap-1 Start Delta", aVal: a.startDelta, bVal: b.startDelta, fmt: (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)} pos`, lowerBetter: false, scale: (v) => Math.max(10, Math.min(100, (v + 1) * 32)) },
  ];

  let winsA = 0;
  let winsB = 0;
  const rowsHTML = metrics
    .map((m) => {
      const aWins = m.lowerBetter ? m.aVal < m.bVal : m.aVal > m.bVal;
      const bWins = m.lowerBetter ? m.bVal < m.aVal : m.bVal > m.aVal;
      if (aWins) winsA++;
      if (bWins) winsB++;
      return `
      <div class="duel-row">
        <div class="duel-values">
          <span class="duel-val ${aWins ? "win" : ""}">${m.fmt(m.aVal)}${aWins ? " ★" : ""}</span>
          <span class="duel-metric">${m.label}</span>
          <span class="duel-val right ${bWins ? "win" : ""}">${bWins ? "★ " : ""}${m.fmt(m.bVal)}</span>
        </div>
        <div class="duel-bars">
          <div class="duel-track left"><div class="duel-fill left" style="width:${m.scale(m.aVal)}%"></div></div>
          <div class="duel-track"><div class="duel-fill right" style="width:${m.scale(m.bVal)}%"></div></div>
        </div>
      </div>`;
    })
    .join("");

  const verdict =
    winsA === winsB
      ? `Dead heat: ${aName} and ${bName} split the duel ${winsA}–${winsB}!`
      : `${winsA > winsB ? aName : bName} takes the duel ${Math.max(winsA, winsB)}–${Math.min(winsA, winsB)}.`;

  resultArea.innerHTML = `
    <article class="result-card">
      <span class="kicker">Mode 2 &middot; Rare Stat Duel (Modeled Comparison Index)</span>
      <h2 class="panel-title">${aName} vs ${bName}</h2>
      <p class="panel-summary">${verdict} Edit <strong>RARE_STATS</strong> near the top of <strong>script.js</strong> anytime to tune your own numbers.</p>

      <div class="duel-header">
        <div class="duel-driver left">
          ${renderDriverAvatar(aName, "Ferrari", "lg")}
          <div><div class="duel-name">${aName}</div><div style="color:var(--text-muted);font-size:0.86rem;">Skill rating: ${DRIVER_SKILL[aName]}</div></div>
        </div>
        <div class="duel-score-box">
          <div class="duel-score">${winsA} – ${winsB}</div>
          <div class="duel-score-label">Categories Won</div>
        </div>
        <div class="duel-driver right">
          ${renderDriverAvatar(bName, "Mercedes GP", "lg")}
          <div><div class="duel-name">${bName}</div><div style="color:var(--text-muted);font-size:0.86rem;">Skill rating: ${DRIVER_SKILL[bName]}</div></div>
        </div>
      </div>

      <div style="margin-bottom:24px;">${rowsHTML}</div>

      <div class="dyk-box">
        <div class="dyk-label">Why these metrics matter</div>
        <p class="dyk-text">Qualifying gaps and tyre degradation are modeled comparative benchmarks — lower qualifying delta (more negative) and lower tyre deg % per 10 laps win.</p>
      </div>

      <div class="result-actions">
        <button type="button" class="primary-run-btn" id="edit-duel-btn">Pick Different Drivers</button>
      </div>
    </article>
  `;

  document.getElementById("edit-duel-btn").addEventListener("click", () => openStatDuelWizard(choices));
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

// ---------- MODE 3: REVERSE GRID SIMULATOR ----------
function openReverseGridWizard(savedState, animate = true) {
  state = savedState || { scenario: "reverse", season: "2010", reverseMode: "wet", drama: "chaotic", seed: 2010 };
  const roundsCount = state.season === "2010" ? 19 : 17;

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">Mode 3 &middot; Reverse Grid Simulator</span>
      <h2 class="panel-title">Flip the starting grid</h2>
      <p class="panel-summary">Qualifying sets the true pace, then the starting grid flips upside down. Watch midfield runners try to hold off the front-runners.</p>
      <div class="setup-step">
        <div class="setup-q">1. Season</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.season === "2010" ? "is-selected" : ""}" data-season="2010">
            <span class="option-title">2010 Season (19 Rounds)</span>
            <span class="option-sub">Real 2010 lineups: Vettel &amp; Webber at Red Bull, Alonso at Ferrari.</span>
          </button>
          <button type="button" class="option-btn ${state.season === "2009" ? "is-selected" : ""}" data-season="2009">
            <span class="option-title">2009 Season (17 Rounds)</span>
            <span class="option-sub">Real 2009 lineups: Button &amp; Barrichello at Brawn GP.</span>
          </button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">2. Which races flip the grid?</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.reverseMode === "wet" ? "is-selected" : ""}" data-rev="wet">
            <span class="option-title">Wet races only</span>
            <span class="option-sub">Dry races stay normal; rain triggers a reversed start.</span>
          </button>
          <button type="button" class="option-btn ${state.reverseMode === "all" ? "is-selected" : ""}" data-rev="all">
            <span class="option-title">Every race reversed</span>
            <span class="option-sub">Full chaos across all ${roundsCount} Grands Prix.</span>
          </button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">3. Variance</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.drama === "realistic" ? "is-selected" : ""}" data-drama="realistic">
            <span class="option-title">Realistic pace</span>
            <span class="option-sub">Fast cars slice through predictably.</span>
          </button>
          <button type="button" class="option-btn ${state.drama === "chaotic" ? "is-selected" : ""}" data-drama="chaotic">
            <span class="option-title">Full chaos</span>
            <span class="option-sub">More DNFs, surprises, and giant killers.</span>
          </button>
        </div>
      </div>
      <div class="setup-footer">
        <span class="live-summary">${state.season} · ${state.reverseMode === "wet" ? "Wet races reversed" : "All races reversed"} · ${roundsCount} rounds</span>
        <button type="button" class="primary-run-btn ready" id="run-sim-btn">Simulate Reverse Grid &rarr;</button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-season]").forEach((btn) => {
    btn.addEventListener("click", () => { state.season = btn.dataset.season; state.seed = Number(btn.dataset.season); openReverseGridWizard(state, false); });
  });
  resultArea.querySelectorAll("[data-rev]").forEach((btn) => {
    btn.addEventListener("click", () => { state.reverseMode = btn.dataset.rev; openReverseGridWizard(state, false); });
  });
  resultArea.querySelectorAll("[data-drama]").forEach((btn) => {
    btn.addEventListener("click", () => { state.drama = btn.dataset.drama; openReverseGridWizard(state, false); });
  });
  document.getElementById("run-sim-btn").addEventListener("click", () => showScenario(buildReverseGridResult({ ...state })));
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function buildReverseGridResult(choices) {
  const is2010 = choices.season === "2010";
  const sim = simulateSeason({
    calendar: is2010 ? CALENDAR_2010 : CALENDAR_2009,
    pointsTable: is2010 ? POINTS_2010 : POINTS_2009,
    entries: getSeasonLineup(choices.season),
    drama: choices.drama,
    seed: choices.seed,
    seasonYear: choices.season,
    reverseMode: choices.reverseMode,
  });
  const revCount = sim.roundResults.filter((r) => r.isReversed).length;
  return {
    year: choices.season,
    title: choices.reverseMode === "wet" ? "Reverse Grid (Wet Races)" : "Full Reverse Grid Season",
    gridLine: `<strong>Mode:</strong> ${choices.reverseMode === "wet" ? "Wet races flipped" : "All rounds flipped"} &nbsp;·&nbsp; <strong>Reversed rounds:</strong> ${revCount} of ${sim.roundResults.length} &nbsp;·&nbsp; <strong>Lineups:</strong> Real ${choices.season} grid`,
    summary: `Qualifying decides pole normally, then ${choices.reverseMode === "wet" ? "rain-hit races flip" : "every race flips"} the starting grid upside down. Look for the REV tag below.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow:
      "F1 debated reverse-grid sprint qualifying races in 2019–2020, though teams never agreed. Formula 2 and Formula 3 still run reverse grids for sprint races.",
    editAction: () => openReverseGridWizard(choices),
    rerollAction: () => { choices.seed = (choices.seed + 137) % 99999; showScenario(buildReverseGridResult(choices)); },
  };
}

// ---------- MODE 4: NO DNFs / NO TEAM ERRORS ----------
function openNoDnfWizard(savedState, animate = true) {
  state = savedState || { scenario: "nodnf", season: "2010", noErrors: true, seed: 2010 };
  const roundsCount = state.season === "2010" ? 19 : 17;

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">Mode 4 &middot; No DNFs / No Team Errors</span>
      <h2 class="panel-title">Erase bad luck from the season</h2>
      <p class="panel-summary">Runs the exact same season TWICE — once with real-style DNFs and errors, and once clean — then shows every driver's exact <strong>+/− points swing</strong>.</p>
      <div class="setup-step">
        <div class="setup-q">1. Season</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.season === "2010" ? "is-selected" : ""}" data-season="2010">
            <span class="option-title">2010 Season (19 Rounds)</span>
            <span class="option-sub">Compare clean vs chaos on the 25-point system.</span>
          </button>
          <button type="button" class="option-btn ${state.season === "2009" ? "is-selected" : ""}" data-season="2009">
            <span class="option-title">2009 Season (17 Rounds)</span>
            <span class="option-sub">Compare clean vs chaos on the 10-point system.</span>
          </button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">2. What do we remove?</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${!state.noErrors ? "is-selected" : ""}" data-err="false">
            <span class="option-title">Zero DNFs only</span>
            <span class="option-sub">Mechanical failures removed, race-day swings stay.</span>
          </button>
          <button type="button" class="option-btn ${state.noErrors ? "is-selected" : ""}" data-err="true">
            <span class="option-title">Zero DNFs + Zero team errors</span>
            <span class="option-sub">Cleans out pit blunders &amp; strategy swings too.</span>
          </button>
        </div>
      </div>
      <div class="setup-footer">
        <span class="live-summary">${state.season} · ${state.noErrors ? "Zero DNFs + Errors" : "Zero DNFs"} · ${roundsCount} rounds</span>
        <button type="button" class="primary-run-btn ready" id="run-sim-btn">Recalculate Without Bad Luck &rarr;</button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-season]").forEach((btn) => {
    btn.addEventListener("click", () => { state.season = btn.dataset.season; state.seed = Number(btn.dataset.season); openNoDnfWizard(state, false); });
  });
  resultArea.querySelectorAll("[data-err]").forEach((btn) => {
    btn.addEventListener("click", () => { state.noErrors = btn.dataset.err === "true"; openNoDnfWizard(state, false); });
  });
  document.getElementById("run-sim-btn").addEventListener("click", () => showScenario(buildNoDnfResult({ ...state })));
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function buildNoDnfResult(choices) {
  const is2010 = choices.season === "2010";
  const cal = is2010 ? CALENDAR_2010 : CALENDAR_2009;
  const pts = is2010 ? POINTS_2010 : POINTS_2009;
  const entries = getSeasonLineup(choices.season);

  const baseline = simulateSeason({ calendar: cal, pointsTable: pts, entries, drama: "chaotic", seed: choices.seed, seasonYear: choices.season });
  const clean = simulateSeason({ calendar: cal, pointsTable: pts, entries, drama: "chaotic", seed: choices.seed, seasonYear: choices.season, noDnfs: true, noErrors: choices.noErrors });

  const basePts = {};
  baseline.standings.forEach((s) => { basePts[s.driver] = s.points; });
  const withDelta = clean.standings.map((row) => ({
    ...row,
    delta: Number((row.points - (basePts[row.driver] || 0)).toFixed(1)),
  }));
  const biggestGainer = [...withDelta].sort((a, b) => b.delta - a.delta)[0];

  return {
    year: choices.season,
    title: choices.noErrors ? "No DNFs & No Team Errors" : "Zero DNFs Recalculation",
    showDelta: true,
    gridLine: `<strong>Original Champ:</strong> ${baseline.standings[0].driver} (${baseline.standings[0].points}) &nbsp;·&nbsp; <strong>Biggest Gainer:</strong> ${biggestGainer.driver} (${biggestGainer.delta >= 0 ? "+" : ""}${biggestGainer.delta} pts)`,
    summary: `Every driver finishes all ${cal.length} rounds${choices.noErrors ? " with clean strategy and pit stops" : ""}. The +/− column shows points gained or lost compared to the DNF-filled baseline run.`,
    champion: withDelta[0],
    standings: withDelta,
    rounds: clean.roundResults,
    didYouKnow:
      "In real 2010, Sebastian Vettel retired or lost major points from mechanical problems in Bahrain, Australia, and Korea — which kept the 4-way title fight alive until the very last race.",
    editAction: () => openNoDnfWizard(choices),
    rerollAction: () => { choices.seed = (choices.seed + 137) % 99999; showScenario(buildNoDnfResult(choices)); },
  };
}

// ---------- MODE 5: TEAMMATE SWAP ESTIMATOR ----------
function openTeammateSwapWizard(savedState, animate = true) {
  state = savedState || { scenario: "swap", driverA: "Fernando Alonso", driverB: "Sebastian Vettel", carId: "rb6", seed: 2010 };
  const names = Object.keys(DRIVER_SKILL);
  const selectedCar = SWAP_CARS.find((c) => c.id === state.carId) || SWAP_CARS[0];

  const makeGrid = (selected, other, attr, selClass) =>
    names
      .map(
        (n) => `
      <button type="button" class="mini-pick ${selected === n ? selClass : ""}" ${attr}="${n}" ${other === n ? "disabled style='opacity:0.35;cursor:not-allowed;'" : ""}>
        ${renderDriverAvatar(n, selectedCar.team, "sm")}
        <span>${n.split(" ").pop()}</span>
      </button>`
      )
      .join("");

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">Mode 5 &middot; Teammate Swap Estimator</span>
      <h2 class="panel-title">Same car. Zero excuses.</h2>
      <p class="panel-summary">Put any two drivers in the exact same machinery for a full season to estimate qualifying head-to-head, race finishes, avg gap, and title points.</p>
      <div class="setup-step">
        <div class="setup-q">1. Pick the car</div>
        <div class="option-grid">
          ${SWAP_CARS.map((c) => `
            <button type="button" class="option-btn ${state.carId === c.id ? "is-selected" : ""}" data-car="${c.id}">
              <span class="option-title">${c.label}</span>
              <span class="option-sub">Car power: ${c.power} &middot; ${c.season === "2010" ? "19 rounds" : "17 rounds"}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">2. Driver A</div>
        <div class="driver-pick-grid">${makeGrid(state.driverA, state.driverB, "data-a", "is-selected")}</div>
      </div>
      <div class="setup-step">
        <div class="setup-q">3. Driver B</div>
        <div class="driver-pick-grid">${makeGrid(state.driverB, state.driverA, "data-b", "is-selected-b")}</div>
      </div>
      <div class="setup-footer">
        <span class="live-summary">${state.driverA} vs ${state.driverB} · ${selectedCar.label}</span>
        <button type="button" class="primary-run-btn ready" id="run-sim-btn">Simulate Teammate Battle &rarr;</button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-car]").forEach((btn) => {
    btn.addEventListener("click", () => { state.carId = btn.dataset.car; openTeammateSwapWizard(state, false); });
  });
  resultArea.querySelectorAll("[data-a]").forEach((btn) => {
    btn.addEventListener("click", () => { if (btn.dataset.a !== state.driverB) { state.driverA = btn.dataset.a; openTeammateSwapWizard(state, false); } });
  });
  resultArea.querySelectorAll("[data-b]").forEach((btn) => {
    btn.addEventListener("click", () => { if (btn.dataset.b !== state.driverA) { state.driverB = btn.dataset.b; openTeammateSwapWizard(state, false); } });
  });
  document.getElementById("run-sim-btn").addEventListener("click", () => showScenario(buildTeammateSwapResult({ ...state })));
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function buildTeammateSwapResult(choices) {
  const car = SWAP_CARS.find((c) => c.id === choices.carId) || SWAP_CARS[0];
  const is2010 = car.season === "2010";
  const lineup = getSeasonLineup(car.season).map((e) => ({ ...e }));
  const displacedFromCar = lineup.filter((e) => e.team === car.team && e.driver !== choices.driverA && e.driver !== choices.driverB);
  const oldTeams = [];

  const entries = lineup.filter((e) => e.team !== car.team).map((e) => {
    if (e.driver === choices.driverA || e.driver === choices.driverB) {
      oldTeams.push({ team: e.team, carPower: e.carPower, carPowerForRound: e.carPowerForRound });
      return null;
    }
    return e;
  }).filter(Boolean);

  // Place the swapped-out drivers from the target car into the vacated seats so the grid stays full!
  displacedFromCar.forEach((d, i) => {
    if (oldTeams[i]) {
      entries.push({ ...d, ...oldTeams[i] });
    }
  });

  entries.unshift(
    { driver: choices.driverA, team: car.team, carPower: car.power, skill: DRIVER_SKILL[choices.driverA] },
    { driver: choices.driverB, team: car.team, carPower: car.power, skill: DRIVER_SKILL[choices.driverB] }
  );

  const sim = simulateSeason({
    calendar: is2010 ? CALENDAR_2010 : CALENDAR_2009,
    pointsTable: is2010 ? POINTS_2010 : POINTS_2009,
    entries,
    drama: "realistic",
    seed: choices.seed,
    seasonYear: car.season,
  });

  // Compute exact qualifying & race head-to-head between A and B
  let qA = 0, qB = 0, rA = 0, rB = 0;
  sim.roundResults.forEach((rd) => {
    const qpA = rd.qualifying.find((q) => q.driver === choices.driverA).pos;
    const qpB = rd.qualifying.find((q) => q.driver === choices.driverB).pos;
    if (qpA < qpB) qA++; else qB++;
    const rpA = rd.classification.findIndex((c) => c.driver === choices.driverA);
    const rpB = rd.classification.findIndex((c) => c.driver === choices.driverB);
    if (rpA < rpB) rA++; else rB++;
  });
  const qGap = ((RARE_STATS[choices.driverA].qualiGap - RARE_STATS[choices.driverB].qualiGap) * 0.8).toFixed(2);
  const sA = sim.standings.find((s) => s.driver === choices.driverA);
  const sB = sim.standings.find((s) => s.driver === choices.driverB);

  return {
    year: car.season,
    title: `${choices.driverA.split(" ").pop()} vs ${choices.driverB.split(" ").pop()} — ${car.label}`,
    gridLine: `<strong>Quali H2H:</strong> ${choices.driverA.split(" ").pop()} ${qA}–${qB} ${choices.driverB.split(" ").pop()} &nbsp;·&nbsp; <strong>Race H2H:</strong> ${rA}–${rB} &nbsp;·&nbsp; <strong>Est. Gap:</strong> ${qGap}s`,
    summary: `Equal ${car.label} machinery for all ${sim.roundResults.length} rounds: ${sA.driver} (${sA.points} pts) vs ${sB.driver} (${sB.points} pts).`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow:
      "Teammate comparisons are the cleanest benchmark in Formula 1 because both drivers share the exact same chassis, engine, and aerodynamic package.",
    editAction: () => openTeammateSwapWizard(choices),
    rerollAction: () => { choices.seed = (choices.seed + 137) % 99999; showScenario(buildTeammateSwapResult(choices)); },
  };
}

// =========================================================
// 11. EXAMPLE CHIPS + 5-MODE STRIP + PROMPT BRAIN
// =========================================================
document.querySelectorAll(".mode-link").forEach((btn) => {
  btn.setAttribute("aria-pressed", "false");
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-link").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");
    reply.textContent = "";
    const m = btn.dataset.mode;
    if (m === "quali") openQualiRaceWizard();
    else if (m === "duel") openStatDuelWizard();
    else if (m === "reverse") openReverseGridWizard();
    else if (m === "nodnf") openNoDnfWizard();
    else if (m === "swap") openTeammateSwapWizard();
    else if (m === "archive") openRealArchiveWizard();
    else if (m === "drivers") openDriverSearchStudio();
    else if (m === "ai") openAIStudio();
    else if (m === "helmets") openHelmetVault();
  });
});
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    input.value = chip.dataset.prompt;
    input.focus();
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = input.value.trim();

  if (!question) {
    hideResult();
    reply.textContent = "Type a what-if question first (or click a chip above).";
    return;
  }

  const text = question.toLowerCase();

  const isDedicatedModeOnly = /^(1\.|quali\s*=|qualifying\s*=|rare stat duel|teammate swap|no dnfs?|reverse grid)/i.test(text)
    || (text.includes("reverse") && text.includes("wet"))
    || (text.includes("duel") || text.includes("stat duel"))
    || (text.includes("real archive") || text.includes("archive "));

  if (!isDedicatedModeOnly && (text.includes("what if") || matchSingleRaceFlip(question) || (text.includes("red bull") && text.includes("alonso")))) {
    reply.textContent = "";
    openAIStudio(question);
  } else if (text.includes("2012") && text.includes("champion")) {
    reply.textContent = "";
    openAlonso2012Wizard();
  } else if (text.includes("brawn") && text.includes("alonso")) {
    reply.textContent = "";
    openBrawn2009Wizard();
  } else if (text.includes("qualifying") || text.includes("quali")) {
    reply.textContent = "";
    openQualiRaceWizard();
  } else if (text.includes("duel") || text.includes("stat")) {
    reply.textContent = "";
    openStatDuelWizard();
  } else if (text.includes("reverse")) {
    reply.textContent = "";
    openReverseGridWizard({
      scenario: "reverse",
      season: text.includes("2009") ? "2009" : "2010",
      reverseMode: text.includes("all") ? "all" : "wet",
      drama: "chaotic",
      seed: text.includes("2009") ? 2009 : 2010,
    });
  } else if (text.includes("dnf") || text.includes("error") || text.includes("luck")) {
    reply.textContent = "";
    openNoDnfWizard();
  } else if (text.includes("real") || text.includes("archive") || text.includes("api") || text.includes("history")) {
    const yrMatch = text.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
    reply.textContent = "";
    openRealArchiveWizard(yrMatch ? yrMatch[1] : "2012");
  } else if (text.includes("swap") || text.includes("teammate")) {
    reply.textContent = "";
    openTeammateSwapWizard();
  } else {
    reply.textContent = "";
    openAIStudio(question);
  }
});

// =========================================================
// 12. EXPERIENCE ENHANCEMENTS (UI, STORAGE, EXPORT & A11Y)
// =========================================================
(function installLabExperience() {
  const STORAGE_KEY = "f1WhatIfLab.preferences.v2";

  const defaults = {
    theme: "light",
    compactTables: false,
    reducedMotion: false,
    resultDensity: "comfortable",
    favoriteModes: [],
  };

  function loadPreferences() {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    } catch (_) {
      return { ...defaults };
    }
  }

  function savePreferences(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {
      // Storage can be unavailable in privacy modes; the live UI still works.
    }
  }

  let prefs = loadPreferences();

  const style = document.createElement("style");
  style.id = "lab-enhancement-styles";
  style.textContent = `
    :root[data-lab-theme="light"] {
      color-scheme: light;
      --lab-bg: #f4f1ea;
      --lab-panel: #ffffff;
      --lab-panel-strong: #ffffff;
      --lab-text: #121213;
      --lab-muted: #5d5850;
      --lab-border: #d9d2c5;
      --lab-shadow: 0 10px 26px -14px rgba(18, 18, 19, 0.14);
    }
    :root[data-lab-theme="dark"] {
      color-scheme: dark;
      --lab-bg: #0f0f11;
      --lab-panel: #18181b;
      --lab-panel-strong: #1e1e22;
      --lab-text: #f5f3ef;
      --lab-muted: #9e9990;
      --lab-border: #2c2c33;
      --lab-shadow: 0 16px 36px -16px rgba(0, 0, 0, 0.65);
    }
    html { scroll-behavior: smooth; }
    body { transition: background-color .28s ease, color .28s ease; }
    :focus-visible { outline: 3px solid rgba(225,29,72,.46) !important; outline-offset: 3px; }

    .lab-control-bar {
      position: sticky;
      top: 72px;
      z-index: 15;
      max-width: 1060px;
      margin: 82px auto 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-height: 46px;
      padding: 7px;
      border: 1px solid var(--lab-border);
      border-radius: 12px;
      background: var(--lab-panel);
      box-shadow: var(--lab-shadow);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }
    .lab-control-left, .lab-control-right { display: flex; align-items: center; gap: 6px; }
    .lab-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 32px;
      padding: 0 10px;
      border-radius: 8px;
      color: var(--lab-muted);
      font: 700 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
      text-transform: uppercase;
      letter-spacing: .06em;
    }
    .lab-status-dot { width: 6px; height: 6px; border-radius: 0; background: var(--lab-muted); box-shadow: none; }
    .lab-icon-btn {
      width: 34px;
      height: 34px;
      display: inline-grid;
      place-items: center;
      border: 1px solid var(--lab-border);
      border-radius: 8px;
      background: transparent;
      color: var(--lab-text);
      cursor: pointer;
      transition: transform .16s ease, border-color .16s ease, background .16s ease;
    }
    .lab-icon-btn:hover { transform: translateY(-2px); border-color: rgba(225,29,72,.55); background: rgba(225,29,72,.08); }
    .lab-icon-btn svg { width: 16px; height: 16px; }

    .lab-progress {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 100;
      width: 0;
      height: 3px;
      background: #c81e1e;
      box-shadow: none;
      transition: width .12s linear;
    }

    .lab-toast-region {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 120;
      display: grid;
      gap: 8px;
      pointer-events: none;
    }
    .lab-toast {
      min-width: 220px;
      max-width: 340px;
      padding: 12px 14px;
      border: 1px solid var(--lab-border);
      border-left: 3px solid #e11d48;
      border-radius: 9px;
      background: var(--lab-panel-strong);
      color: var(--lab-text);
      box-shadow: var(--lab-shadow);
      font-size: 13px;
      animation: labToastIn .22s ease both;
    }
    @keyframes labToastIn { from { opacity: 0; transform: translateY(8px) scale(.98); } }

    .lab-result-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      margin: 12px 0;
      padding: 10px;
      border: 1px solid var(--lab-border);
      border-radius: 10px;
      background: rgba(127,127,127,.035);
    }
    .lab-table-search {
      min-width: 190px;
      flex: 1;
      height: 36px;
      border: 1px solid var(--lab-border);
      border-radius: 8px;
      background: var(--lab-panel-strong);
      color: var(--lab-text);
      padding: 0 11px;
    }
    .lab-tool-btn {
      height: 36px;
      border: 1px solid var(--lab-border);
      border-radius: 8px;
      background: transparent;
      color: var(--lab-text);
      padding: 0 10px;
      font-weight: 700;
      cursor: pointer;
    }
    .lab-tool-btn:hover { border-color: #e11d48; transform: translateY(-1px); }
    .lab-highlight { animation: labHighlight 1.2s ease; }
    @keyframes labHighlight { 0%,100% { box-shadow: none; } 35% { box-shadow: 0 0 0 4px rgba(225,29,72,.16); } }

    .lab-compact .data-table th,
    .lab-compact .data-table td { padding-top: 6px; padding-bottom: 6px; }
    .lab-dense .data-table th,
    .lab-dense .data-table td { padding-top: 4px; padding-bottom: 4px; }

    .lab-skeleton {
      min-height: 180px;
      border-radius: 12px;
      background: linear-gradient(90deg, rgba(127,127,127,.06), rgba(127,127,127,.16), rgba(127,127,127,.06));
      background-size: 200% 100%;
      animation: labShimmer 1.3s linear infinite;
    }
    @keyframes labShimmer { to { background-position: -200% 0; } }

    .lab-shortcuts {
      width: min(520px, calc(100vw - 32px));
      border: 1px solid var(--lab-border);
      border-radius: 14px;
      background: var(--lab-panel-strong);
      color: var(--lab-text);
      box-shadow: var(--lab-shadow);
      padding: 18px;
    }
    .lab-shortcuts::backdrop { background: rgba(0,0,0,.68); backdrop-filter: blur(8px); }
    .lab-shortcut-row { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--lab-border); }
    .lab-shortcut-row kbd { border: 1px solid var(--lab-border); border-bottom-width: 3px; border-radius: 6px; padding: 3px 7px; font: 700 12px ui-monospace, monospace; }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; transition-duration: .01ms !important; }
    }
    @media (max-width: 720px) {
      .lab-control-bar { top: 68px; margin-left: 8px; margin-right: 8px; }
      .lab-status-pill { display: none; }
      .lab-result-toolbar { position: sticky; top: 118px; z-index: 12; backdrop-filter: blur(12px); }
    }
  `;
  document.head.appendChild(style);

  const sunIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>`;
  const moonIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.3 15.1A8.5 8.5 0 0 1 8.9 3.7 8.5 8.5 0 1 0 20.3 15.1Z"/></svg>`;
  const downloadIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14"/></svg>`;
  const keyIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7.5" cy="15.5" r="3.5"/><path d="m10 13 8-8m-3 3 2 2m-5 1 2 2"/></svg>`;

  function applyPreferences() {
    document.documentElement.dataset.labTheme = prefs.theme;
    document.documentElement.classList.toggle("lab-compact", prefs.compactTables);
    document.documentElement.classList.toggle("lab-dense", prefs.resultDensity === "dense");
  }

  function toast(message) {
    let region = document.querySelector(".lab-toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "lab-toast-region";
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }
    const item = document.createElement("div");
    item.className = "lab-toast";
    item.textContent = message;
    region.appendChild(item);
    window.setTimeout(() => item.remove(), 3200);
  }

  function escapeCsv(value) {
    const text = String(value == null ? "" : value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function exportVisibleStandings() {
    if (!lastScenario || !Array.isArray(lastScenario.standings)) {
      toast("Run a season before exporting data.");
      return;
    }
    const headers = ["Position", "Driver", "Team", "Points", "Wins", "Poles", "Podiums", "Fastest laps", "DNFs"];
    const rows = lastScenario.standings.map((row) => [
      row.pos, row.driver, row.team, row.points, row.wins, row.poles, row.podiums, row.fl, row.dnfs,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `f1-what-if-${lastScenario.year || "season"}-standings.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast("Standings exported as CSV.");
  }

  function createControlBar() {
    if (document.querySelector(".lab-control-bar")) return;
    const bar = document.createElement("div");
    bar.className = "lab-control-bar";
    bar.innerHTML = `
      <div class="lab-control-left">
        <span class="lab-status-pill"><span class="lab-status-dot"></span><span id="lab-status-text">Lab ready</span></span>
      </div>
      <div class="lab-control-right">
        <button type="button" class="lab-icon-btn" id="lab-export-btn" title="Export standings (CSV)" aria-label="Export standings as CSV">${downloadIcon}</button>
        <button type="button" class="lab-icon-btn" id="lab-density-btn" title="Change table density" aria-label="Change table density">≡</button>
        <button type="button" class="lab-icon-btn" id="lab-theme-btn" title="Switch theme" aria-label="Switch light or dark theme"></button>
        <button type="button" class="lab-icon-btn" id="lab-shortcuts-btn" title="Keyboard shortcuts" aria-label="Show keyboard shortcuts">${keyIcon}</button>
      </div>`;

    const target = hero && hero.parentElement ? hero.parentElement : document.body;
    target.insertBefore(bar, hero || target.firstChild);

    const themeBtn = bar.querySelector("#lab-theme-btn");
    const updateThemeIcon = () => {
      themeBtn.innerHTML = prefs.theme === "dark" ? sunIcon : moonIcon;
    };
    updateThemeIcon();

    themeBtn.addEventListener("click", () => {
      prefs.theme = prefs.theme === "dark" ? "light" : "dark";
      savePreferences(prefs);
      applyPreferences();
      updateThemeIcon();
      toast(`${prefs.theme === "dark" ? "Dark" : "Light"} theme enabled.`);
    });

    bar.querySelector("#lab-export-btn").addEventListener("click", exportVisibleStandings);
    bar.querySelector("#lab-density-btn").addEventListener("click", () => {
      prefs.resultDensity = prefs.resultDensity === "comfortable" ? "compact" : prefs.resultDensity === "compact" ? "dense" : "comfortable";
      prefs.compactTables = prefs.resultDensity === "compact";
      savePreferences(prefs);
      applyPreferences();
      toast(`Table density: ${prefs.resultDensity}.`);
    });
    bar.querySelector("#lab-shortcuts-btn").addEventListener("click", openShortcutDialog);

    const progress = document.createElement("div");
    progress.className = "lab-progress";
    document.body.prepend(progress);
  }

  function openShortcutDialog() {
    let dialog = document.querySelector(".lab-shortcuts");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "lab-shortcuts";
      dialog.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <strong>Keyboard shortcuts</strong>
          <button type="button" class="lab-icon-btn" id="lab-close-shortcuts" aria-label="Close">×</button>
        </div>
        <div class="lab-shortcut-row"><span>Run prompt</span><kbd>Ctrl / ⌘ + Enter</kbd></div>
        <div class="lab-shortcut-row"><span>Focus prompt</span><kbd>/</kbd></div>
        <div class="lab-shortcut-row"><span>Switch theme</span><kbd>T</kbd></div>
        <div class="lab-shortcut-row"><span>Export standings</span><kbd>E</kbd></div>
        <div class="lab-shortcut-row"><span>Open round table</span><kbd>R</kbd></div>
        <div class="lab-shortcut-row"><span>Close shortcut panel</span><kbd>Esc</kbd></div>`;
      document.body.appendChild(dialog);
      dialog.querySelector("#lab-close-shortcuts").addEventListener("click", () => dialog.close());
    }
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function enhanceResultArea() {
    if (!resultArea || resultArea.hidden || !lastScenario) return;

    const existing = resultArea.querySelector(".lab-result-toolbar");
    if (existing) return;

    const standingsTable = resultArea.querySelector(".data-table");
    if (!standingsTable) return;

    const toolbar = document.createElement("div");
    toolbar.className = "lab-result-toolbar";
    toolbar.innerHTML = `
      <input class="lab-table-search" type="search" placeholder="Filter driver or team…" aria-label="Filter championship standings">
      <button type="button" class="lab-tool-btn" data-lab-action="rounds">${resultArea.querySelector("#rounds-panel") && !resultArea.querySelector("#rounds-panel").hidden ? "Hide rounds" : "All rounds"}</button>
      <button type="button" class="lab-tool-btn" data-lab-action="top3">Top 3</button>
      <button type="button" class="lab-tool-btn" data-lab-action="csv">Export CSV</button>`;

    standingsTable.parentElement.before(toolbar);

    const search = toolbar.querySelector(".lab-table-search");
    search.addEventListener("input", () => {
      const term = search.value.trim().toLowerCase();
      standingsTable.querySelectorAll("tbody tr").forEach((row) => {
        row.hidden = term && !row.textContent.toLowerCase().includes(term);
      });
      document.querySelector("#lab-status-text").textContent = term ? "Table filtered" : "Lab ready";
    });

    toolbar.querySelector('[data-lab-action="top3"]').addEventListener("click", () => {
      standingsTable.querySelectorAll("tbody tr").forEach((row, index) => { row.hidden = index > 2; });
      search.value = "";
      toast("Showing championship top 3.");
    });

    toolbar.querySelector('[data-lab-action="csv"]').addEventListener("click", exportVisibleStandings);
    toolbar.querySelector('[data-lab-action="rounds"]').addEventListener("click", () => {
      const toggle = document.getElementById("toggle-rounds");
      if (toggle) toggle.click();
      toolbar.querySelector('[data-lab-action="rounds"]').textContent = "Toggle rounds";
    });
  }

  function animateChampionCounters() {
    if (!resultArea) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    resultArea.querySelectorAll(".champion-pts").forEach((el) => {
      if (el.dataset.counted === "1") return;
      const match = el.textContent.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
      if (!match) return;
      el.dataset.counted = "1";
      const target = parseFloat(match[1]);
      const suffix = match[2] ? ` ${match[2]}` : "";
      const isFloat = match[1].includes(".");
      const start = performance.now();
      const duration = 680;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = `${isFloat ? val.toFixed(1) : Math.round(val)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Single rAF-throttled cursor spotlight for tactile hover depth.
  let spotRaf = 0;
  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest && event.target.closest(".option-btn, .podium-card, .champion-box");
    if (!card || spotRaf) return;
    const x = event.clientX;
    const y = event.clientY;
    spotRaf = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${x - rect.left}px`);
      card.style.setProperty("--my", `${y - rect.top}px`);
      spotRaf = 0;
    });
  }, { passive: true });

  applyPreferences();
  createControlBar();

  let isEnhancing = false;
  const observer = new MutationObserver(() => {
    if (isEnhancing) return;
    isEnhancing = true;
    observer.disconnect();
    try {
      const status = document.querySelector("#lab-status-text");
      const nextText = lastScenario && lastScenario.rounds && lastScenario.rounds.length
        ? `${lastScenario.year} · ${lastScenario.rounds.length} rounds`
        : "Lab ready";
      if (status && status.textContent !== nextText) status.textContent = nextText;
      enhanceResultArea();
      animateChampionCounters();
    } finally {
      isEnhancing = false;
      if (resultArea) observer.observe(resultArea, { childList: true });
    }
  });
  if (resultArea) observer.observe(resultArea, { childList: true });

  window.addEventListener("scroll", () => {
    const progress = document.querySelector(".lab-progress");
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  }, { passive: true });

  document.addEventListener("keydown", (event) => {
    if (document.querySelector("dialog[open]")) return;
    const isTyping = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");

    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      if (form) form.requestSubmit();
    }
    if (!isTyping && event.key === "/") {
      event.preventDefault();
      if (input) {
        input.focus();
        input.select();
      }
    }
    if (!isTyping && event.key.toLowerCase() === "t") {
      prefs.theme = prefs.theme === "dark" ? "light" : "dark";
      savePreferences(prefs);
      applyPreferences();
      const themeBtn = document.querySelector("#lab-theme-btn");
      if (themeBtn) themeBtn.innerHTML = prefs.theme === "dark" ? sunIcon : moonIcon;
      toast(`${prefs.theme === "dark" ? "Dark" : "Light"} theme enabled.`);
    }
    if (!isTyping && event.key.toLowerCase() === "e") exportVisibleStandings();
    if (!isTyping && event.key.toLowerCase() === "r") {
      const toggle = document.getElementById("toggle-rounds");
      if (toggle) toggle.click();
    }
  });

  // Add clear labels and useful title attributes to major controls as they appear.
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("role", "button");
    chip.tabIndex = 0;
    chip.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chip.click();
      }
    });
  });

  window.addEventListener("lab:scenario-ready", () => {
    toast("Season simulation complete.");
  });

  toast("F1 What-If Lab enhancements loaded.");
})();

const randomNames = ["Bearman","Bortoleto", "Bottas", "Brundle", "Perez", "Sainz", "Schumacher", "Stroll", "Vettel", "Verstappen"];
const randomTeams = ["Red Bull Racing", "Mercedes", "Ferrari", "McLaren", "Alfa Romeo", "Aston Martin", "Williams", "Haas", "AlphaTauri", "Alpine"];
const randomActions = ["accelerated","braked", "overtook", "pit-stopped", "spun", "crashed", "slid", "defended", "drafted", "jump-started"];
const randomObjects = ["car", "tyre", "engine", "wing", "brake", "suspension", "gearbox", "floor", "diffuser", "halo"];
const randomWeather = ["rain", "sun", "clouds", "fog", "wind", "storm", "hail", "heat", "cold", "drizzle"];
const randomNumbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const randomAdjectives = ["fast", "slow", "aggressive", "cautious", "strategic", "reckless", "smooth", "erratic", "dominant", "unpredictable"];
const randomCircuits = ["Monaco", "Silverstone", "Monza", "Spa-Francorchamps", "Suzuka", "Interlagos", "Circuit of the Americas", "Bahrain", "Abu Dhabi", "Melbourne"];
const randomEvents = ["safety car", "red flag", "virtual safety car", "pit lane closure", "track limits violation", "engine failure", "tyre puncture", "collision", "spin", "off-track excursion"];
const randomAdverbs = ["quickly", "slowly", "aggressively", "cautiously", "strategically", "recklessly", "smoothly", "erratically", "dominantly", "unpredictably"];
const randomPhrases = ["in the final lap", "during qualifying", "after a pit stop", "in wet conditions", "under pressure", "with a damaged car", "while defending position", "after a safety car restart", "in the last sector", "during a duel"];
const randomStats = ["fastest lap", "pole position", "most overtakes", "longest stint", "highest top speed", "best pit stop", "most consistent lap times", "highest average speed", "most aggressive driving", "best tire management"];
const randomOutcomes = ["won the race", "finished on the podium", "retired from the race", "set a new track record", "achieved a personal best", "suffered a mechanical failure", "was penalized", "made a remarkable comeback", "dominated the race", "lost positions due to strategy"];
const randomNarratives = ["THROUGH GOES HAMILTON!!!", "OH MY LORD MAX, OH MY LORD!!!", "BOX BOX", "FORMULA ONE? FORMULA MAX"]

function randomItem(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return "";
  }

  const index = Math.floor(Math.random() * items.length);
  return items[index];
}

function randomNumber(min, max) {
  const lower = Number(min);
  const upper = Number(max);

  if (!Number.isFinite(lower) || !Number.isFinite(upper)) {
    return 0;
  }

  const minimum = Math.ceil(Math.min(lower, upper));
  const maximum = Math.floor(Math.max(lower, upper));

  if (minimum === maximum) {
    return minimum;
  }

  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function generateRandomRaceReport() {
  const raceCircuit = randomItem(randomCircuits);
  const raceName = randomItem(randomNames);
  const report = {
    gp: raceCircuit + " GP",
    round: randomItem(randomNumbers),
    pole: randomItem(randomNames),
    winner: randomItem(randomNames),
    p2: randomItem(randomNames),
    p3: randomItem(randomNames),
    fl: randomItem(randomNames),
    story: randomItem(randomNarratives),
    halfPoints: Math.random() < 0.1,
    narrative: {
      race: `In a thrilling race at ${raceCircuit}, ${raceName} ${randomItem(randomActions)} their ${randomItem(randomObjects)} ${randomItem(randomAdverbs)} in ${randomItem(randomWeather)} conditions, leading to an unexpected outcome.`,
      aftermath: `The championship picture has shifted dramatically after this round, with ${randomItem(randomNames)} ${randomItem(randomOutcomes)}. Teams are now strategizing for the next race, considering the ${randomItem(randomStats)} and the impact of ${randomItem(randomEvents)}.`,
    },
  };

  return report;
}

function createRandomRaceReport() {
  const event = generateRandomRaceReport();

  event.driver = randomItem(randomNames);
  event.team = randomItem(randomTeams);
  event.action = randomItem(randomActions);
  event.object = randomItem(randomObjects);
  event.weather = randomItem(randomWeather);
  event.number = randomNumber(1, 10);
  event.adjective = randomItem(randomAdjectives);
  event.circuit = randomItem(randomCircuits);
  event.event = randomItem(randomEvents);
  event.adverb = randomItem(randomAdverbs);
  event.phrase = randomItem(randomPhrases);
  event.stat = randomItem(randomStats);
  event.outcome = randomItem(randomOutcomes);

  return event;
}

function formatRaceEvent(event) {
  if (!event || typeof event !== "object") {
    return "No race report is available.";
  }

  const safeText = (value, fallback = "Unknown") => {
    if (value === undefined || value === null || value === "") {
      return fallback;
    }
    return String(value);
  };

  const narrative = event.narrative && typeof event.narrative === "object"
    ? event.narrative
    : { race: "", aftermath: "" };

  const round = safeText(event.round);
  const gp = safeText(event.gp);
  const pole = safeText(event.pole);
  const winner = safeText(event.winner);
  const p2 = safeText(event.p2);
  const p3 = safeText(event.p3);
  const fastestLap = safeText(event.fl);
  const story = safeText(event.story);
  const raceNarrative = safeText(narrative.race, "");
  const aftermathNarrative = safeText(narrative.aftermath, "");

  return `Round ${round}: ${gp} - Pole: ${pole}, Winner: ${winner}, P2: ${p2}, P3: ${p3}, Fastest Lap: ${fastestLap}. Story: ${story}. Narrative: ${raceNarrative} Aftermath: ${aftermathNarrative}`;
}

function generateAndDisplayRaceReport() {
  const raceReport = createRandomRaceReport();
  const formattedReport = formatRaceEvent(raceReport);

  if (typeof reply !== "undefined" && reply && "textContent" in reply) {
    reply.textContent = formattedReport;
  }

  return formattedReport;
}

function getRaceReportSummary(report) {
  if (!report || typeof report !== "object") {
    return null;
  }

  return {
    round: report.round,
    grandPrix: report.gp,
    poleSitter: report.pole,
    winner: report.winner,
    runnerUp: report.p2,
    thirdPlace: report.p3,
    fastestLap: report.fl,
    headline: report.story,
    halfPointsAwarded: Boolean(report.halfPoints),
  };
}

function validateRaceReport(report) {
  if (!report || typeof report !== "object") {
    return false;
  }

  const requiredFields = ["gp", "round", "pole", "winner", "p2", "p3", "fl", "story", "narrative"];

  for (const field of requiredFields) {
    if (!(field in report)) {
      return false;
    }
  }

  if (!report.narrative || typeof report.narrative !== "object") {
    return false;
  }

  return ("race" in report.narrative) && ("aftermath" in report.narrative);
}

function generateValidatedRaceReport() {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const report = createRandomRaceReport();
    if (validateRaceReport(report)) {
      return report;
    }
  }

  return createRandomRaceReport();
}

function formatRaceReportForClipboard(report) {
  if (!validateRaceReport(report)) {
    return "";
  }

  return formatRaceEvent(report).replace(/\.\s+/g, ".\n");
}

function countRaceReportCharacters(report) {
  const formattedReport = formatRaceEvent(report);
  return formattedReport.length;
}

function hasHalfPointsAwarded(report) {
  return Boolean(report && report.halfPoints);
}

function getRandomRaceDriver() {
  return randomItem(randomNames);
}

function getRandomRaceTeam() {
  return randomItem(randomTeams);
}

function getRandomRaceCircuit() {
  return randomItem(randomCircuits);
}

function getRandomRaceAction() {
  return randomItem(randomActions);
}

function getRandomRaceWeather() {
  return randomItem(randomWeather);
}

function getRandomRaceEvent() {
  return randomItem(randomEvents);
}

function getRandomRaceStat() {
  return randomItem(randomStats);
}

function getRandomRaceOutcome() {
  return randomItem(randomOutcomes);
} 
 
function getRandomRaceNarrative() {
  return randomItem(randomNarratives);
}

// =========================================================
// 13. WHAT IF ALONSO WON THE 2012 CHAMPIONSHIP? (3 SCENARIOS)
//     Uses exact real 2012 final points (Vettel 281, Alonso 278!)
// =========================================================
const CALENDAR_2012 = [
  { round: 1, gp: "Australian GP", country: "Australia", circuit: "Melbourne", date: "Sunday, 18 March 2012", laps: 58, lengthKm: 5.303, baseLap: 85.2, type: "street" },
  { round: 2, gp: "Malaysian GP", country: "Malaysia", circuit: "Sepang", date: "Sunday, 25 March 2012", laps: 56, lengthKm: 5.543, baseLap: 96.4, type: "high", wetChance: 0.7 },
  { round: 3, gp: "Chinese GP", country: "China", circuit: "Shanghai", date: "Sunday, 15 April 2012", laps: 56, lengthKm: 5.451, baseLap: 95.3, type: "mixed" },
  { round: 4, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Sunday, 22 April 2012", laps: 57, lengthKm: 5.412, baseLap: 92.4, type: "mixed" },
  { round: 5, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 13 May 2012", laps: 66, lengthKm: 4.655, baseLap: 81.7, type: "high" },
  { round: 6, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 27 May 2012", laps: 78, lengthKm: 3.340, baseLap: 74.3, type: "street" },
  { round: 7, gp: "Canadian GP", country: "Canada", circuit: "Montreal", date: "Sunday, 10 June 2012", laps: 70, lengthKm: 4.361, baseLap: 74.0, type: "power" },
  { round: 8, gp: "European GP", country: "Europe", circuit: "Valencia", date: "Sunday, 24 June 2012", laps: 57, lengthKm: 5.419, baseLap: 98.1, type: "street" },
  { round: 9, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 8 July 2012", laps: 52, lengthKm: 5.891, baseLap: 91.5, type: "high", wetChance: 0.4 },
  { round: 10, gp: "German GP", country: "Germany", circuit: "Hockenheim", date: "Sunday, 22 July 2012", laps: 67, lengthKm: 4.574, baseLap: 76.2, type: "mixed", wetChance: 0.35 },
  { round: 11, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 29 July 2012", laps: 69, lengthKm: 4.381, baseLap: 81.0, type: "high" },
  { round: 12, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 2 September 2012", laps: 44, lengthKm: 7.004, baseLap: 107.6, type: "power", wetChance: 0.35 },
  { round: 13, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 9 September 2012", laps: 53, lengthKm: 5.793, baseLap: 84.0, type: "power" },
  { round: 14, gp: "Singapore GP", country: "Singapore", circuit: "Marina Bay", date: "Sunday, 23 September 2012", laps: 59, lengthKm: 5.073, baseLap: 106.4, type: "street" },
  { round: 15, gp: "Japanese GP", country: "Japan", circuit: "Suzuka", date: "Sunday, 7 October 2012", laps: 53, lengthKm: 5.807, baseLap: 90.8, type: "high" },
  { round: 16, gp: "Korean GP", country: "Korea", circuit: "Yeongam", date: "Sunday, 14 October 2012", laps: 55, lengthKm: 5.615, baseLap: 97.2, type: "mixed" },
  { round: 17, gp: "Indian GP", country: "India", circuit: "Buddh", date: "Sunday, 28 October 2012", laps: 60, lengthKm: 5.125, baseLap: 85.3, type: "high" },
  { round: 18, gp: "Abu Dhabi GP", country: "Abu Dhabi", circuit: "Yas Marina", date: "Sunday, 4 November 2012", laps: 55, lengthKm: 5.554, baseLap: 100.6, type: "mixed" },
  { round: 19, gp: "US GP", country: "United States", circuit: "Austin", date: "Sunday, 18 November 2012", laps: 56, lengthKm: 5.513, baseLap: 95.7, type: "mixed" },
  { round: 20, gp: "Brazilian GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 25 November 2012", laps: 71, lengthKm: 4.309, baseLap: 72.5, type: "mixed", wetChance: 0.75 },
];

const REAL_2012_STANDINGS = [
  { driver: "Sebastian Vettel", team: "Red Bull Racing", points: 281, wins: 5, poles: 6, podiums: 10, fl: 6, dnfs: 2 },
  { driver: "Fernando Alonso", team: "Ferrari", points: 278, wins: 3, poles: 2, podiums: 13, fl: 0, dnfs: 2 },
  { driver: "Kimi Räikkönen", team: "Lotus", points: 207, wins: 1, poles: 0, podiums: 7, fl: 2, dnfs: 0 },
  { driver: "Lewis Hamilton", team: "McLaren", points: 190, wins: 4, poles: 7, podiums: 7, fl: 1, dnfs: 5 },
  { driver: "Jenson Button", team: "McLaren", points: 188, wins: 3, poles: 1, podiums: 6, fl: 2, dnfs: 3 },
  { driver: "Mark Webber", team: "Red Bull Racing", points: 179, wins: 2, poles: 2, podiums: 4, fl: 1, dnfs: 2 },
  { driver: "Felipe Massa", team: "Ferrari", points: 122, wins: 0, poles: 0, podiums: 2, fl: 0, dnfs: 2 },
];

const CARS_2012 = [
  { id: "rb8", team: "Red Bull Racing", label: "Red Bull RB8", power: 94, reason: "Top aero & late-season upgrade machine." },
  { id: "mp427", team: "McLaren", label: "McLaren MP4-27", power: 92, reason: "Fastest 1-lap car of 2012, slightly fragile." },
  { id: "e20", team: "Lotus", label: "Lotus E20", power: 87, reason: "Kindest car on 2012 Pirelli tyres." },
  { id: "w03", team: "Mercedes GP", label: "Mercedes F1 W03", power: 79, reason: "Strong early quali pace, heavy tyre wear." },
];

function openAlonso2012Wizard(savedState, animate = true) {
  state = savedState || {
    scenario: "alo2012",
    path: "flashpoints",
    rerunSuzuka: true,
    rerunSpa: false,
    rerunValencia: false,
    rerunMonza: false,
    fpVariance: "balanced",
    carId: "rb8",
    ferrariSetup: "balanced",
    vettelStart: "normal",
    brazilWeather: "dynamic",
    pitStrategy: "balanced",
    safetyCarRisk: "standard",
    seed: Math.floor(Math.random() * 90000) + 1000,
  };

  let bodyHTML = "";
  if (state.path === "flashpoints") {
    bodyHTML = `
      <div class="setup-step">
        <div class="setup-q">Pick which 2012 turning points to re-simulate cleanly</div>
        <p class="panel-summary" style="margin-bottom:14px;font-size:0.9rem;">Both title contenders suffered bad luck in 2012 — Alonso in Turn-1 crashes, Vettel with alternator failures. Toggle any combination, then let the simulator roll how each race actually finishes.</p>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.rerunSuzuka ? "is-selected" : ""}" data-fp="rerunSuzuka">
            <span class="option-title">Japan (Suzuka)</span>
            <span class="option-sub">Re-run Lap 1 without Alonso's puncture.</span>
          </button>
          <button type="button" class="option-btn ${state.rerunSpa ? "is-selected" : ""}" data-fp="rerunSpa">
            <span class="option-title">Belgium (Spa)</span>
            <span class="option-sub">Re-run Lap 1 without the La Source pile-up.</span>
          </button>
          <button type="button" class="option-btn ${state.rerunValencia ? "is-selected" : ""}" data-fp="rerunValencia">
            <span class="option-title">Europe (Valencia)</span>
            <span class="option-sub">Re-run without Vettel's alternator failure.</span>
          </button>
          <button type="button" class="option-btn ${state.rerunMonza ? "is-selected" : ""}" data-fp="rerunMonza">
            <span class="option-title">Italy (Monza)</span>
            <span class="option-sub">Re-run without Vettel's late power-unit stoppage.</span>
          </button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">Race-day unpredictability</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.fpVariance === "conservative" ? "is-selected" : ""}" data-fpvar="conservative"><span class="option-title">True to Pace</span><span class="option-sub">Stays closer to car speed &amp; weekend form.</span></button>
          <button type="button" class="option-btn ${state.fpVariance === "balanced" ? "is-selected" : ""}" data-fpvar="balanced"><span class="option-title">Balanced</span><span class="option-sub">Normal strategy &amp; tyre swings can flip the podium.</span></button>
          <button type="button" class="option-btn ${state.fpVariance === "wild" ? "is-selected" : ""}" data-fpvar="wild"><span class="option-title">Wild 2012 Chaos</span><span class="option-sub">Safety cars, tyre cliffs, and shock winners in play.</span></button>
        </div>
      </div>`;
  } else if (state.path === "car") {
    bodyHTML = `
      <div class="setup-step">
        <div class="setup-q">Pick Alonso's 2012 car (short Ferrari contract)</div>
        <div class="option-grid">
          ${CARS_2012.map((c) => `
            <button type="button" class="option-btn ${state.carId === c.id ? "is-selected" : ""}" data-car2012="${c.id}">
              <span class="option-title">${c.label}</span>
              <span class="option-sub">${c.reason}</span>
            </button>`).join("")}
        </div>
      </div>`;
  } else {
    bodyHTML = `
      <div class="setup-step">
        <div class="setup-q">1. Ferrari Interlagos setup philosophy</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.ferrariSetup === "wet" ? "is-selected" : ""}" data-fs="wet"><span class="option-title">High-Downforce (Wet Bias)</span><span class="option-sub">Faster when rain hits; vulnerable on the main straight.</span></button>
          <button type="button" class="option-btn ${state.ferrariSetup === "balanced" ? "is-selected" : ""}" data-fs="balanced"><span class="option-title">Balanced Trim</span><span class="option-sub">Solid everywhere with predictable tyre wear.</span></button>
          <button type="button" class="option-btn ${state.ferrariSetup === "dry" ? "is-selected" : ""}" data-fs="dry"><span class="option-title">Low-Drag (Dry Gamble)</span><span class="option-sub">Monster straight-line speed, twitchy in heavy spray.</span></button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">2. Vettel's opening-lap launch risk</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.vettelStart === "cautious" ? "is-selected" : ""}" data-vs="cautious"><span class="option-title">Play It Safe</span><span class="option-sub">Gives up Turn-1 space to protect the car.</span></button>
          <button type="button" class="option-btn ${state.vettelStart === "normal" ? "is-selected" : ""}" data-vs="normal"><span class="option-title">Standard Attack</span><span class="option-sub">Races hard for every tenth into the Senna S.</span></button>
          <button type="button" class="option-btn ${state.vettelStart === "aggressive" ? "is-selected" : ""}" data-vs="aggressive"><span class="option-title">Elbows Out</span><span class="option-sub">Big gain if clear — higher risk of Turn-4 contact.</span></button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">3. São Paulo weather forecast</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.brazilWeather === "drizzle" ? "is-selected" : ""}" data-bw="drizzle"><span class="option-title">Light Drizzle</span><span class="option-sub">Damp patches where slicks and inters overlap.</span></button>
          <button type="button" class="option-btn ${state.brazilWeather === "dynamic" ? "is-selected" : ""}" data-bw="dynamic"><span class="option-title">Mixed Showers</span><span class="option-sub">Changing skies flip grip several times over 71 laps.</span></button>
          <button type="button" class="option-btn ${state.brazilWeather === "storm" ? "is-selected" : ""}" data-bw="storm"><span class="option-title">Heavy Storm Cell</span><span class="option-sub">Standing water, spray, and high error risk.</span></button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">4. Pit wall tyre crossover strategy</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.pitStrategy === "early" ? "is-selected" : ""}" data-ps="early"><span class="option-title">Aggressive Undercut</span><span class="option-sub">Box first on changing grip — big payoff or wrong tyre.</span></button>
          <button type="button" class="option-btn ${state.pitStrategy === "balanced" ? "is-selected" : ""}" data-ps="balanced"><span class="option-title">Mirror Leaders</span><span class="option-sub">Low-risk reaction stops that avoid double-stacks.</span></button>
          <button type="button" class="option-btn ${state.pitStrategy === "late" ? "is-selected" : ""}" data-ps="late"><span class="option-title">Track-Position Gamble</span><span class="option-sub">Stay out longer hoping for a free stop or red flag.</span></button>
        </div>
      </div>
      <div class="setup-step">
        <div class="setup-q">5. Pack chaos &amp; Safety Car likelihood</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.safetyCarRisk === "standard" ? "is-selected" : ""}" data-sc="standard"><span class="option-title">Standard Interlagos</span><span class="option-sub">Normal chance of mid-race debris or spin.</span></button>
          <button type="button" class="option-btn ${state.safetyCarRisk === "chaos" ? "is-selected" : ""}" data-sc="chaos"><span class="option-title">High Drama</span><span class="option-sub">Extra incidents, tighter restarts, wilder swings.</span></button>
        </div>
      </div>`;
  }

  const activeFlashpoints = [
    state.rerunSuzuka && "Suzuka",
    state.rerunSpa && "Spa",
    state.rerunValencia && "Valencia",
    state.rerunMonza && "Monza",
  ].filter(Boolean);

  const footerText = state.path === "flashpoints"
    ? `${activeFlashpoints.length} flashpoint${activeFlashpoints.length === 1 ? "" : "s"} selected · ${state.fpVariance} variance`
    : state.path === "car"
    ? `20 rounds · ${((CARS_2012.find((c) => c.id === state.carId) || CARS_2012[0]).label)}`
    : `71-lap live simulation · ${state.brazilWeather} skies · ${state.ferrariSetup} trim`;

  resultArea.innerHTML = `
    <section class="setup-card ${animate ? "" : "no-anim"}">
      <span class="kicker">2012 Championship Lab</span>
      <h2 class="panel-title">Rewrite the 2012 Title Fight</h2>
      <p class="panel-summary">Set the conditions — not the ending. Outcomes are simulated dynamically, so neither Alonso nor Vettel is guaranteed the trophy.</p>

      <div class="setup-step">
        <div class="setup-q">Choose your 2012 experiment</div>
        <div class="option-grid">
          <button type="button" class="option-btn ${state.path === "flashpoints" ? "is-selected" : ""}" data-path="flashpoints"><span class="option-title">A. Re-run Key Flashpoints</span><span class="option-sub">Simulate Alonso &amp; Vettel's DNFs cleanly with real variance.</span></button>
          <button type="button" class="option-btn ${state.path === "car" ? "is-selected" : ""}" data-path="car"><span class="option-title">B. Different 2012 Car</span><span class="option-sub">Run all 20 rounds in the RB8, McLaren, Lotus, or Mercedes.</span></button>
          <button type="button" class="option-btn ${state.path === "brazil" ? "is-selected" : ""}" data-path="brazil"><span class="option-title">C. Simulate Brazil (71 Laps)</span><span class="option-sub">Choose setup &amp; strategy, then watch Interlagos unfold live.</span></button>
        </div>
      </div>

      ${bodyHTML}

      <div class="setup-footer">
        <span class="live-summary">${footerText}</span>
        <button type="button" class="primary-run-btn ready" id="run-2012-btn">Run 2012 Simulation &rarr;</button>
      </div>
    </section>
  `;

  resultArea.querySelectorAll("[data-path]").forEach((b) => { b.onclick = () => { state.path = b.dataset.path; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-fp]").forEach((b) => { b.onclick = () => { const k = b.dataset.fp; state[k] = !state[k]; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-fpvar]").forEach((b) => { b.onclick = () => { state.fpVariance = b.dataset.fpvar; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-car2012]").forEach((b) => { b.onclick = () => { state.carId = b.dataset.car2012; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-fs]").forEach((b) => { b.onclick = () => { state.ferrariSetup = b.dataset.fs; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-vs]").forEach((b) => { b.onclick = () => { state.vettelStart = b.dataset.vs; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-bw]").forEach((b) => { b.onclick = () => { state.brazilWeather = b.dataset.bw; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-ps]").forEach((b) => { b.onclick = () => { state.pitStrategy = b.dataset.ps; openAlonso2012Wizard(state, false); }; });
  resultArea.querySelectorAll("[data-sc]").forEach((b) => { b.onclick = () => { state.safetyCarRisk = b.dataset.sc; openAlonso2012Wizard(state, false); }; });

  document.getElementById("run-2012-btn").onclick = () => {
    state.seed = (state.seed + 7919) % 999991;
    if (state.path === "flashpoints") showAlonso2012FlashpointsResult({ ...state });
    else if (state.path === "car") showScenario(buildAlonso2012CarResult({ ...state }));
    else showBrazil2012Finale({ ...state });
  };

  resultArea.hidden = false;
  hero.classList.add("has-result");
  if (animate) resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showAlonso2012FlashpointsResult(choices) {
  const rng = makeRng(choices.seed);
  const spread = choices.fpVariance === "conservative" ? 6 : choices.fpVariance === "wild" ? 19 : 12;

  const flashSpecs = [
    {
      key: "rerunSuzuka",
      race: "Japanese GP (Suzuka)",
      driver: "Fernando Alonso",
      team: "Ferrari",
      note: "Alonso avoids the Turn-1 puncture and races in the front pack.",
      basePace: { "Sebastian Vettel": 94, "Fernando Alonso": 89, "Felipe Massa": 87, "Kimi Räikkönen": 85, "Lewis Hamilton": 86, "Jenson Button": 85, "Mark Webber": 88 },
      oldPts: { "Sebastian Vettel": 25, "Felipe Massa": 18, "Fernando Alonso": 0, "Jenson Button": 12, "Lewis Hamilton": 10, "Kimi Räikkönen": 8, "Mark Webber": 2 },
    },
    {
      key: "rerunSpa",
      race: "Belgian GP (Spa)",
      driver: "Fernando Alonso",
      team: "Ferrari",
      note: "The field clears La Source cleanly with Alonso fighting for the podium.",
      basePace: { "Jenson Button": 95, "Sebastian Vettel": 90, "Kimi Räikkönen": 89, "Fernando Alonso": 90, "Mark Webber": 85, "Felipe Massa": 83, "Lewis Hamilton": 89 },
      oldPts: { "Jenson Button": 25, "Sebastian Vettel": 18, "Kimi Räikkönen": 15, "Mark Webber": 8, "Felipe Massa": 10, "Fernando Alonso": 0, "Lewis Hamilton": 0 },
    },
    {
      key: "rerunValencia",
      race: "European GP (Valencia)",
      driver: "Sebastian Vettel",
      team: "Red Bull Racing",
      note: "Vettel's alternator holds firm after his Safety Car restart.",
      basePace: { "Sebastian Vettel": 95, "Fernando Alonso": 93, "Kimi Räikkönen": 89, "Lewis Hamilton": 87, "Mark Webber": 87, "Jenson Button": 84, "Felipe Massa": 79 },
      oldPts: { "Fernando Alonso": 25, "Kimi Räikkönen": 18, "Mark Webber": 12, "Jenson Button": 4, "Sebastian Vettel": 0, "Lewis Hamilton": 0, "Felipe Massa": 0 },
    },
    {
      key: "rerunMonza",
      race: "Italian GP (Monza)",
      driver: "Sebastian Vettel",
      team: "Red Bull Racing",
      note: "Vettel's Renault engine keeps running to the flag on low-drag trim.",
      basePace: { "Lewis Hamilton": 95, "Fernando Alonso": 91, "Felipe Massa": 89, "Sebastian Vettel": 88, "Kimi Räikkönen": 87, "Jenson Button": 86, "Mark Webber": 82 },
      oldPts: { "Lewis Hamilton": 25, "Fernando Alonso": 15, "Felipe Massa": 12, "Kimi Räikkönen": 10, "Sebastian Vettel": 0, "Jenson Button": 0, "Mark Webber": 0 },
    },
  ];

  const deltas = {};
  REAL_2012_STANDINGS.forEach((d) => { deltas[d.driver] = { pts: 0, wins: 0, pods: 0, dnfs: 0 }; });
  const logs = [];

  flashSpecs.forEach((fp) => {
    if (!choices[fp.key]) return;
    const order = REAL_2012_STANDINGS
      .map((d) => ({
        driver: d.driver,
        score: (fp.basePace[d.driver] || 82) + (rng() - 0.5) * spread,
      }))
      .sort((a, b) => b.score - a.score);

    const newPtsMap = {};
    const top4 = order.slice(0, 4).map((o, idx) => `P${idx + 1} ${o.driver.split(" ").pop()}`);
    order.forEach((o, idx) => {
      const nPts = idx < POINTS_2010.length ? POINTS_2010[idx] : 0;
      const oPts = fp.oldPts[o.driver] || 0;
      newPtsMap[o.driver] = nPts;
      deltas[o.driver].pts += nPts - oPts;
      if (idx === 0 && oPts < 25) deltas[o.driver].wins += 1;
      if (idx !== 0 && oPts === 25) deltas[o.driver].wins -= 1;
      if (idx < 3 && oPts < 15) deltas[o.driver].pods += 1;
      if (idx >= 3 && oPts >= 15) deltas[o.driver].pods -= 1;
      if (o.driver === fp.driver && oPts === 0) deltas[o.driver].dnfs -= 1;
    });

    const aloDelta = (newPtsMap["Fernando Alonso"] || 0) - (fp.oldPts["Fernando Alonso"] || 0);
    const vetDelta = (newPtsMap["Sebastian Vettel"] || 0) - (fp.oldPts["Sebastian Vettel"] || 0);
    logs.push({
      race: fp.race,
      note: fp.note,
      top4: top4.join(" · "),
      aloText: `ALO ${aloDelta >= 0 ? "+" : ""}${aloDelta}`,
      vetText: `VET ${vetDelta >= 0 ? "+" : ""}${vetDelta}`,
      aloLeadsSwing: aloDelta >= vetDelta,
    });
  });

  const standings = REAL_2012_STANDINGS.map((d) => {
    const ch = deltas[d.driver];
    return {
      ...d,
      points: Math.max(0, d.points + ch.pts),
      wins: Math.max(0, d.wins + ch.wins),
      podiums: Math.max(0, d.podiums + ch.pods),
      dnfs: Math.max(0, d.dnfs + ch.dnfs),
      delta: ch.pts,
    };
  }).sort((a, b) => b.points - a.points || b.wins - a.wins || b.poles - a.poles)
    .map((d, i) => ({ pos: `P${i + 1}`, ...d }));

  const champ = standings[0];
  const alo = standings.find((s) => s.driver === "Fernando Alonso");
  const vet = standings.find((s) => s.driver === "Sebastian Vettel");
  const margin = Math.abs(alo.points - vet.points);
  lastScenario = { year: "2012", standings, rounds: [] };
  const wlPrev = document.getElementById("wlResults");
  if (wlPrev) wlPrev.hidden = true;
  document.body.classList.remove("wl-has-result");

  resultArea.innerHTML = `
    <article class="result-card">
      <span class="kicker">2012 Championship &middot; Flashpoints Re-Simulated</span>
      <h2 class="panel-title">${logs.length ? `${logs.length} Turning Point${logs.length === 1 ? "" : "s"} Re-Run` : "Baseline 2012 Standings"}</h2>
      <p class="panel-summary">${logs.length ? `After rolling new results with <strong>${choices.fpVariance}</strong> variance, <strong>${champ.driver}</strong> takes the title by <strong>${margin} point${margin === 1 ? "" : "s"}</strong>.` : "No flashpoints were toggled — showing official 2012 points before changes."}</p>

      <div class="champion-box">
        <div class="champ-left">
          ${renderDriverAvatar(champ.driver, champ.team, "lg")}
          <div>
            <div class="champion-label">Simulated 2012 Champion</div>
            <div class="champion-name">${champ.driver}</div>
            <div class="champion-team">${champ.team}</div>
          </div>
        </div>
        <div class="champion-stats">
          <div class="champion-pts">${champ.points} pts</div>
          <div class="champion-sub">${champ.wins} wins &middot; ${champ.poles} poles &middot; ${champ.podiums} podiums</div>
        </div>
      </div>

      ${logs.length ? `
        <div class="section-heading">
          <span>Simulated Flashpoint Results</span>
          <span class="section-sub">Point swings vs official 2012</span>
        </div>
        <div class="table-scroll">
          ${logs.map((l, i) => `
            <div class="lap-tracker-row" style="--row-i:${i}">
              <span class="lap-badge" style="font-size:0.96rem;">${l.race.split(" ")[0]}</span>
              <span style="color:var(--text-secondary);font-size:0.9rem;"><strong>${l.race}:</strong> ${l.top4}</span>
              <span class="lap-score-line">${l.aloText} &nbsp;|&nbsp; ${l.vetText}</span>
              <span class="vchamp-pill ${l.aloLeadsSwing ? "vchamp-alo" : "vchamp-vet"}">${l.aloLeadsSwing ? "ALO GAIN" : "VET GAIN"}</span>
            </div>`).join("")}
        </div>` : ""}

      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Pts</th><th>+/−</th><th>Wins</th><th>Pods</th><th>DNF</th></tr></thead>
          <tbody>
            ${standings.map((r) => `<tr><td>${r.pos}</td><td><span class="driver-cell">${renderDriverAvatar(r.driver, r.team, "sm")}<strong>${r.driver}</strong></span></td><td>${r.team}</td><td class="pts-cell">${r.points}</td><td class="${r.delta > 0 ? "delta-pos" : r.delta < 0 ? "delta-neg" : "delta-zero"}">${r.delta > 0 ? `+${r.delta}` : r.delta}</td><td>${r.wins}</td><td>${r.podiums}</td><td>${r.dnfs}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="result-actions">
        <div class="lab-inline-actions">
          <button type="button" class="primary-run-btn" id="reroll-fp-2012">Re-run Flashpoints (New Roll)</button>
          <button type="button" class="secondary-btn" id="back-2012">Change Selections</button>
        </div>
      </div>
    </article>
  `;
  document.getElementById("reroll-fp-2012").onclick = () => {
    choices.seed = (choices.seed + 3571) % 999991;
    showAlonso2012FlashpointsResult(choices);
  };
  document.getElementById("back-2012").onclick = () => openAlonso2012Wizard(choices);
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function buildAlonso2012CarResult(choices) {
  const car = CARS_2012.find((c) => c.id === choices.carId) || CARS_2012[0];
  const entries = [
    { driver: "Fernando Alonso", team: car.team, carPower: car.power, skill: DRIVER_SKILL["Fernando Alonso"] },
    { driver: "Sebastian Vettel", team: car.id === "rb8" ? "Ferrari" : "Red Bull Racing", carPower: car.id === "rb8" ? 86 : 94, skill: DRIVER_SKILL["Sebastian Vettel"] },
    { driver: "Mark Webber", team: "Red Bull Racing", carPower: 94, skill: DRIVER_SKILL["Mark Webber"] },
    { driver: "Lewis Hamilton", team: "McLaren", carPower: 92, skill: DRIVER_SKILL["Lewis Hamilton"] },
    { driver: "Jenson Button", team: "McLaren", carPower: 92, skill: DRIVER_SKILL["Jenson Button"] },
    { driver: "Kimi Räikkönen", team: "Lotus", carPower: 87, skill: DRIVER_SKILL["Kimi Räikkönen"] },
    { driver: "Felipe Massa", team: "Ferrari", carPower: 86, skill: DRIVER_SKILL["Felipe Massa"] },
    { driver: "Nico Rosberg", team: "Mercedes GP", carPower: 79, skill: DRIVER_SKILL["Nico Rosberg"] },
    { driver: "Michael Schumacher", team: "Mercedes GP", carPower: 79, skill: DRIVER_SKILL["Michael Schumacher"] },
    { driver: "Adrian Sutil", team: "Force India", carPower: 70, skill: DRIVER_SKILL["Adrian Sutil"] },
  ].filter((e, idx, arr) => arr.findIndex((x) => x.driver === e.driver) === idx);

  const sim = simulateSeason({
    calendar: CALENDAR_2012,
    pointsTable: POINTS_2010,
    entries,
    drama: "realistic",
    seed: choices.seed,
    seasonYear: "2012",
  });

  return {
    year: "2012",
    title: `Alonso in the ${car.label}`,
    gridLine: `<strong>What-If:</strong> Short Ferrari contract &rarr; Alonso signs for ${car.team} &nbsp;·&nbsp; <strong>Calendar:</strong> 20 real 2012 rounds`,
    summary: `Full 20-round 2012 simulation with Alonso driving the ${car.label} (power ${car.power}). Click any round below for the full Race Report tab.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow: "2012 opened with 7 different winners across the first 7 Grands Prix before tightening into a two-driver finale.",
    editAction: () => openAlonso2012Wizard(choices),
    rerollAction: () => { choices.seed = (choices.seed + 137) % 99999; showScenario(buildAlonso2012CarResult(choices)); },
  };
}

function showBrazil2012Finale(choices) {
  const VET_PRE = 273;
  const ALO_PRE = 260;
  const ptsFor = (p) => (p >= 1 && p <= 10 ? POINTS_2010[p - 1] : 0);
  const rng = makeRng(choices.seed);

  // Starting grid inspired by Interlagos 2012 qualifying (Alonso P7, Vettel P4, McLarens front row)
  const field = [
    { driver: "Lewis Hamilton", team: "McLaren", base: 94.6, wet: 1.6, score: 100, dnf: false, lapOut: 0 },
    { driver: "Jenson Button", team: "McLaren", base: 93.8, wet: 2.8, score: 98, dnf: false, lapOut: 0 },
    { driver: "Mark Webber", team: "Red Bull Racing", base: 92.4, wet: 0.2, score: 95, dnf: false, lapOut: 0 },
    { driver: "Sebastian Vettel", team: "Red Bull Racing", base: 93.5, wet: 1.3, score: 93, dnf: false, lapOut: 0 },
    { driver: "Felipe Massa", team: "Ferrari", base: 90.0, wet: 0.6, score: 91, dnf: false, lapOut: 0 },
    { driver: "Nico Hülkenberg", team: "Force India", base: 89.2, wet: 2.2, score: 89, dnf: false, lapOut: 0 },
    { driver: "Fernando Alonso", team: "Ferrari", base: 91.6, wet: 2.7, score: 87, dnf: false, lapOut: 0 },
    { driver: "Kimi Räikkönen", team: "Lotus", base: 90.1, wet: 0.9, score: 85, dnf: false, lapOut: 0 },
    { driver: "Nico Rosberg", team: "Mercedes GP", base: 86.8, wet: 0.8, score: 83, dnf: false, lapOut: 0 },
    { driver: "Michael Schumacher", team: "Mercedes GP", base: 86.4, wet: 1.9, score: 81, dnf: false, lapOut: 0 },
  ];

  const getRank = (name) => {
    const alive = field.filter((d) => !d.dnf).sort((a, b) => b.score - a.score);
    const idx = alive.findIndex((d) => d.driver === name);
    return idx === -1 ? 0 : idx + 1;
  };
  const getDriver = (name) => field.find((d) => d.driver === name);

  const weatherBase = choices.brazilWeather === "storm" ? 0.85 : choices.brazilWeather === "drizzle" ? 0.3 : 0.55;
  const lapSnapshots = [];
  const record = (label, event) => {
    const alive = field.filter((d) => !d.dnf).sort((a, b) => b.score - a.score);
    lapSnapshots.push({
      lap: label,
      event,
      leader: alive[0] ? alive[0].driver.split(" ").pop() : "—",
      vetPos: getRank("Sebastian Vettel"),
      aloPos: getRank("Fernando Alonso"),
    });
  };

  let wetness = weatherBase;
  let vettelDamaged = false;
  const scChance = choices.safetyCarRisk === "chaos" ? 0.08 : 0.035;
  const snapshotLaps = new Set([10, 22, 35, 48, 56, 65]);

  record("Pre-Race", `Lights ready at Interlagos. Entering finale: Vettel 273 — Alonso 260. Weather: ${choices.brazilWeather}, Ferrari trim: ${choices.ferrariSetup}, Pit call: ${choices.pitStrategy}.`);

  for (let lap = 1; lap <= 71; lap += 1) {
    // Evolve weather smoothly
    const drift = (rng() - 0.48) * (choices.brazilWeather === "dynamic" ? 0.24 : 0.14);
    wetness = Math.max(0.05, Math.min(1, wetness + drift));

    if (lap === 1) {
      const contactRisk = choices.vettelStart === "aggressive" ? 0.58 : choices.vettelStart === "normal" ? 0.34 : 0.12;
      const vet = getDriver("Sebastian Vettel");
      const alo = getDriver("Fernando Alonso");
      alo.score += 5 + rng() * 5;

      if (rng() < contactRisk) {
        if (rng() < 0.14) {
          vet.dnf = true;
          vet.lapOut = 1;
          record("Lap 1", "HUGE SHOCK at Turn 4! Heavy contact punctures Vettel's radiator — he retires on the spot!");
        } else {
          vet.score -= 22 + rng() * 10;
          vettelDamaged = true;
          record("Lap 1", "Drama into Turn 4! Vettel gets clipped and tumbles down the order with minor floor damage.");
        }
      } else {
        vet.score += 2 + rng() * 4;
        record("Lap 1", `Clean start through the Senna S! Alonso jumps to P${getRank("Fernando Alonso")} while Vettel holds P${getRank("Sebastian Vettel")}.`);
      }
      continue;
    }

    // Pace update per lap
    field.forEach((d) => {
      if (d.dnf) return;
      let delta = (d.base - 90) * 0.18 + (d.wet * wetness * 0.45) + (rng() - 0.5) * 2.2;
      if (d.driver === "Fernando Alonso") {
        if (choices.ferrariSetup === "wet") delta += wetness > 0.45 ? 0.85 : -0.55;
        if (choices.ferrariSetup === "dry") delta += wetness < 0.35 ? 0.95 : -0.75;
      }
      if (d.driver === "Sebastian Vettel" && vettelDamaged) delta -= 0.12;
      d.score += delta;
    });

    // Pit crossover windows (Laps 21 and 47)
    if (lap === 21 || lap === 47) {
      const alo = getDriver("Fernando Alonso");
      const vet = getDriver("Sebastian Vettel");
      if (!alo.dnf) {
        if (choices.pitStrategy === "early") {
          const hit = (wetness > 0.55 || rng() < 0.52) ? 6 : -5;
          alo.score += hit;
          if (lap === 47) record("Lap 47", hit > 0 ? "Ferrari undercut nails the tyre crossover — Alonso gains huge track time!" : "Ferrari pits a lap too early onto the wrong rubber, costing Alonso precious seconds.");
        } else if (choices.pitStrategy === "late") {
          const hit = rng() < 0.42 ? 7 : -6;
          alo.score += hit;
          if (lap === 47) record("Lap 47", hit > 0 ? "Stay-out gamble pays off as track grip swings right into Ferrari's window!" : "Worn tyres slide off the cliff before Alonso finally boxes.");
        } else {
          alo.score += (rng() - 0.45) * 2.5;
          if (lap === 47) record("Lap 47", `Ferrari mirrors the leaders on a tidy stop; Alonso holds P${getRank("Fernando Alonso")}.`);
        }
      }
      if (!vet.dnf && rng() < 0.25) {
        vet.score -= 7;
        if (lap === 47) record("Lap 47", "Slow pit stop at Red Bull! Confusion over tyres drops Vettel back into traffic.");
      }
    }

    // Late battle incident (around Lap 54)
    if (lap === 54 && rng() < 0.45) {
      const ham = getDriver("Lewis Hamilton");
      const hulk = getDriver("Nico Hülkenberg");
      if (ham && !ham.dnf) {
        ham.dnf = true;
        ham.lapOut = 54;
        if (hulk) hulk.score -= 9;
        record("Lap 54", "Front-pack collision! Hamilton and Hülkenberg tangle battling for the lead — Hamilton is out!");
      }
    }

    // Occasional Safety Car bunching
    if (lap > 8 && lap < 68 && rng() < scChance) {
      const alive = field.filter((d) => !d.dnf).sort((a, b) => b.score - a.score);
      const mid = alive[Math.floor(alive.length / 2)].score;
      alive.forEach((d, idx) => {
        d.score = mid + (alive.length - idx) * 2.1;
      });
      if (snapshotLaps.has(lap) || lap === 29 || lap === 66) {
        record(`Lap ${lap}`, `Safety Car bunches the field! Restart puts ${alive[0].driver.split(" ").pop()} in front, ALO P${getRank("Fernando Alonso")}, VET P${getRank("Sebastian Vettel")}.`);
        continue;
      }
    }

    if (snapshotLaps.has(lap)) {
      const cond = wetness > 0.65 ? "Heavy spray" : wetness > 0.35 ? "Damp crossover" : "Drying slick line";
      const leader = field.filter((d) => !d.dnf).sort((a, b) => b.score - a.score)[0];
      record(`Lap ${lap}`, `${cond}. ${leader.driver.split(" ").pop()} leads Interlagos while Alonso fights in P${getRank("Fernando Alonso")} and Vettel runs P${getRank("Sebastian Vettel")}.`);
    }
  }

  const finalOrder = [
    ...field.filter((d) => !d.dnf).sort((a, b) => b.score - a.score),
    ...field.filter((d) => d.dnf).sort((a, b) => b.lapOut - a.lapOut),
  ];

  const aloFinal = getRank("Fernando Alonso");
  const vetFinal = getRank("Sebastian Vettel");
  const vetTotal = VET_PRE + ptsFor(vetFinal);
  const aloTotal = ALO_PRE + ptsFor(aloFinal);
  const champ = aloTotal > vetTotal
    ? { driver: "Fernando Alonso", team: "Ferrari", points: aloTotal, finish: aloFinal === 0 ? "DNF" : `P${aloFinal}` }
    : { driver: "Sebastian Vettel", team: "Red Bull Racing", points: vetTotal, finish: vetFinal === 0 ? "DNF" : `P${vetFinal}` };

  record("Lap 71", `CHEQUERED FLAG: ${finalOrder[0].driver} wins Brazil! Alonso finishes ${aloFinal === 0 ? "DNF" : "P" + aloFinal} (→ ${aloTotal}) · Vettel finishes ${vetFinal === 0 ? "DNF" : "P" + vetFinal} (→ ${vetTotal}).`);
  lastScenario = {
    year: "2012",
    standings: finalOrder.map((d, idx) => ({
      pos: d.dnf ? "RET" : `P${idx + 1}`,
      driver: d.driver,
      team: d.team,
      points: d.dnf ? 0 : (idx < POINTS_2010.length ? POINTS_2010[idx] : 0),
      wins: !d.dnf && idx === 0 ? 1 : 0,
      poles: "—",
      podiums: !d.dnf && idx < 3 ? 1 : 0,
      fl: "—",
      dnfs: d.dnf ? 1 : 0,
    })),
    rounds: [],
  };
  const wlPrevB = document.getElementById("wlResults");
  if (wlPrevB) wlPrevB.hidden = true;
  document.body.classList.remove("wl-has-result");

  resultArea.innerHTML = `
    <article class="result-card">
      <span class="kicker">2012 Brazilian GP &middot; Dynamic 71-Lap Simulation</span>
      <h2 class="panel-title">Interlagos Live Title Tracker</h2>
      <p class="panel-summary">Simulated all 71 laps from your strategy &amp; setup choices — entering Brazil: <strong>Vettel 273 — Alonso 260</strong>.</p>

      <div class="champion-box">
        <div class="champ-left">
          ${renderDriverAvatar(champ.driver, champ.team, "lg")}
          <div>
            <div class="champion-label">Simulated 2012 Champion</div>
            <div class="champion-name">${champ.driver}</div>
            <div class="champion-team">${champ.team} &middot; Brazil: ${champ.finish}</div>
          </div>
        </div>
        <div class="champion-stats">
          <div class="champion-pts">${champ.points} pts</div>
          <div class="champion-sub">ALO ${aloTotal} &middot; VET ${vetTotal}</div>
        </div>
      </div>

      <div class="section-heading">
        <span>Lap-by-Lap Title Swings</span>
        <span class="section-sub">Same strategy can flip with new weather</span>
      </div>
      <div class="table-scroll">
        ${lapSnapshots.map((l, i) => {
          const vLive = VET_PRE + ptsFor(l.vetPos);
          const aLive = ALO_PRE + ptsFor(l.aloPos);
          const aloLeads = aLive > vLive;
          return `
            <div class="lap-tracker-row" style="--row-i:${i}">
              <span class="lap-badge">${l.lap}</span>
              <span style="color:var(--text-secondary);font-size:0.92rem;line-height:1.5;">${l.event}</span>
              <span class="lap-score-line">
                ALO ${l.aloPos === 0 ? "DNF" : "P" + l.aloPos} (${aLive}) &nbsp;|&nbsp; VET ${l.vetPos === 0 ? "DNF" : "P" + l.vetPos} (${vLive})
              </span>
              <span class="vchamp-pill ${aloLeads ? "vchamp-alo" : "vchamp-vet"}">${aloLeads ? "ALO LEADS" : "VET LEADS"}</span>
            </div>`;
        }).join("")}
      </div>

      <div class="section-heading">
        <span>Simulated Brazil Top 10</span>
        <span class="section-sub">Interlagos Finale Classification</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Status</th><th>Pts</th></tr></thead>
          <tbody>
            ${finalOrder.map((d, idx) => `<tr><td>${d.dnf ? "RET" : idx + 1}</td><td><span class="driver-cell">${renderDriverAvatar(d.driver, d.team, "sm")}<strong>${d.driver}</strong></span></td><td>${d.team}</td><td>${d.dnf ? `DNF (L${d.lapOut})` : "Finished"}</td><td class="pts-cell">${d.dnf ? 0 : (idx < POINTS_2010.length ? POINTS_2010[idx] : 0)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="result-actions">
        <div class="lab-inline-actions">
          <button type="button" class="primary-run-btn" id="reroll-brazil">Re-run Brazil (New Weather Roll)</button>
          <button type="button" class="secondary-btn" id="back-brazil">Tweak Strategy &amp; Setup</button>
        </div>
      </div>
    </article>
  `;
  document.getElementById("reroll-brazil").onclick = () => {
    choices.seed = (choices.seed + 4273) % 999991;
    showBrazil2012Finale(choices);
  };
  document.getElementById("back-brazil").onclick = () => openAlonso2012Wizard(choices);
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// =========================================================
// 14. LIVE REAL F1 ARCHIVE (Jolpica F1 API — Free, No Key!)
//     Fetches real official F1 standings, calendars, results,
//     and qualifying from 1950 to today.
// =========================================================
// =========================================================
// 14. RELIABLE PAGED JOLPICA LOADER (1950–2026)
//     • Shared request queue (~320ms spacing, respects rate limits)
//     • Exponential backoff on HTTP 429
//     • 8s request timeout + honest Cloudflare/offline errors
//     • Pages through limit=100 & offset for ALL multi-row endpoints
//     • Caches ONLY complete, validated JSON in localStorage (handles quota full)
// =========================================================
const JOLPICA_BASE = "https://api.jolpi.ca/ergast/f1";
const JOLPICA_CACHE_PREFIX = "f1lab.jolpica.v2.";
let _jolpicaQueue = Promise.resolve();
let _jolpicaLastAt = 0;

function safeLocalSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    // Handle QuotaExceededError cleanly by pruning oldest jolpica cache entries once
    try {
      const staleKeys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith(JOLPICA_CACHE_PREFIX) || k.startsWith("wl.api."))) staleKeys.push(k);
      }
      staleKeys.slice(0, Math.max(1, Math.floor(staleKeys.length / 2))).forEach((k) => localStorage.removeItem(k));
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }
}

function normalizeJolpicaPath(path) {
  const clean = String(path || "").trim();
  if (!clean) return "/seasons.json";
  const [rawBase, rawQuery] = clean.split("?");
  let base = rawBase.replace(/\/+$/, "");
  if (!base) base = "/seasons";
  if (!base.endsWith(".json")) base += ".json";
  const params = new URLSearchParams(rawQuery || "");
  if (params.get("format") === "json") params.delete("format");
  const qs = params.toString();
  return `${base}${qs ? "?" + qs : ""}`;
}

function fetchJolpica(path, opts = {}) {
  const normalized = normalizeJolpicaPath(path);
  const cacheKey = JOLPICA_CACHE_PREFIX + normalized;
  if (!opts.skipCache) {
    try {
      const hit = localStorage.getItem(cacheKey);
      if (hit) {
        const parsed = JSON.parse(hit);
        if (parsed && parsed.MRData) return Promise.resolve(parsed);
      }
    } catch (_) {}
  }

  const run = async () => {
    const maxAttempts = 3;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      // Rate-limit spacing (>= 320ms between requests)
      const waitMs = Math.max(0, 320 - (Date.now() - _jolpicaLastAt));
      if (waitMs > 0) await new Promise((r) => setTimeout(r, waitMs));
      _jolpicaLastAt = Date.now();

      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = controller && typeof setTimeout === "function" ? setTimeout(() => controller.abort(), 8500) : null;
      try {
        const res = await fetch(`${JOLPICA_BASE}${normalized}`, controller ? { signal: controller.signal } : undefined);
        const text = await res.text();
        if (res.status === 429 && attempt < maxAttempts - 1) {
          const backoff = 1000 * Math.pow(2, attempt);
          await new Promise((r) => setTimeout(r, backoff));
          continue;
        }
        if (res.status === 429) throw new Error("Jolpica rate limit reached (HTTP 429). Please retry in a moment.");
        if (/^\s*<!doctype|\s*<html/i.test(text) || /cf-chl|just a moment/i.test(text) || res.status === 403) {
          throw new Error("Jolpica blocked this request (Cloudflare challenge or HTTP 403).");
        }
        if (!res.ok) throw new Error(`Jolpica returned HTTP ${res.status}.`);
        let json;
        try { json = JSON.parse(text); } catch (_) { throw new Error("Jolpica returned invalid JSON."); }
        if (!json || !json.MRData) throw new Error("Jolpica returned an incomplete response.");
        // Only cache complete single-page/full responses
        if (!opts.skipCache) safeLocalSet(cacheKey, json);
        return json;
      } catch (err) {
        const isFileCors = typeof window !== "undefined" && window.location && window.location.protocol === "file:" && /Failed to fetch/i.test(String(err && err.message));
        if (isFileCors) {
          throw new Error("Jolpica blocked fetch() from file:/// (Origin: null CORS). Open via a local server (e.g. npx serve .) or GitHub Pages for live Jolpica data.");
        }
        if (err && err.name === "AbortError") {
          if (attempt < maxAttempts - 1) continue;
          throw new Error("Jolpica request timed out.");
        }
        if (attempt === maxAttempts - 1 || /Cloudflare|HTTP 403|invalid JSON|incomplete/.test(err.message)) {
          throw err;
        }
        await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    throw new Error("Jolpica request failed.");
  };

  const job = _jolpicaQueue.then(run);
  _jolpicaQueue = job.catch(() => {});
  return job;
}

async function fetchJolpicaPaged(basePath, extractRows, countItems = null) {
  const rows = [];
  let total = 1;
  let fetchedCount = 0;
  let offset = 0;
  let lastMeta = null;
  const maxPages = 40; // safety guard
  for (let page = 0; page < maxPages && offset < total; page++) {
    const sep = basePath.includes("?") ? "&" : "?";
    const data = await fetchJolpica(`${basePath}${sep}limit=100&offset=${offset}`);
    const mr = data && data.MRData;
    if (!mr) throw new Error("Incomplete paged Jolpica response.");
    lastMeta = mr;
    const t = Number(mr.total);
    total = Number.isFinite(t) && t >= 0 ? t : 0;
    const chunk = extractRows(mr) || [];
    const itemsInChunk = typeof countItems === "function" ? countItems(chunk) : chunk.length;
    rows.push(...chunk);
    fetchedCount += itemsInChunk;
    offset += 100;
    if (itemsInChunk === 0 && offset < total) break;
  }
  if (total > 0 && fetchedCount < total) {
    throw new Error(`Incomplete paged load (${fetchedCount}/${total} rows).`);
  }
  return { rows, total, meta: lastMeta };
}

function openRealArchiveWizard(defaultYear = "2012") {
  lastScenario = null;
  const wlPrevA = document.getElementById("wlResults");
  if (wlPrevA) wlPrevA.hidden = true;
  document.body.classList.remove("wl-has-result");
  const quickYears = ["2007", "2008", "2009", "2010", "2012", "2016", "2021", "2024"];

  resultArea.innerHTML = `
    <section class="setup-card">
      <span class="kicker">Live Official Data &middot; Jolpica F1 API</span>
      <h2 class="panel-title">Real F1 Season Archive (1950–2026)</h2>
      <p class="panel-summary">
        Pulls real official FIA-era standings, calendars, race results, and qualifying directly from the free open Jolpica F1 API (no API key needed).
      </p>

      <div class="setup-step">
        <div class="setup-q">Pick a quick season</div>
        <div class="chips" style="justify-content:flex-start;margin-top:0;animation:none;">
          ${quickYears.map((y) => `<button type="button" class="chip" data-arch-year="${y}">${y}</button>`).join("")}
        </div>
        <div class="archive-year-row">
          <input type="number" id="archive-year-input" class="year-input" min="1950" max="2026" value="${defaultYear}" aria-label="F1 Season Year" />
          <button type="button" class="primary-run-btn" id="load-archive-btn">Load Official Season &rarr;</button>
        </div>
        <p class="archive-status" id="archive-status"></p>
      </div>
    </section>
  `;

  const yearInput = document.getElementById("archive-year-input");
  const statusEl = document.getElementById("archive-status");

  const triggerLoad = (yr) => {
    const clean = Math.floor(Number(yr));
    if (!Number.isFinite(clean) || clean < 1950 || clean > 2026) {
      statusEl.className = "archive-status error";
      statusEl.textContent = "Enter a valid F1 season between 1950 and 2026.";
      return;
    }
    loadRealSeason(String(clean));
  };

  resultArea.querySelectorAll("[data-arch-year]").forEach((btn) => {
    btn.onclick = () => {
      yearInput.value = btn.dataset.archYear;
      triggerLoad(btn.dataset.archYear);
    };
  });
  document.getElementById("load-archive-btn").onclick = () => triggerLoad(yearInput.value);

  resultArea.hidden = false;
  hero.classList.add("has-result");
}

async function loadRealSeason(year) {
  const statusEl = document.getElementById("archive-status");
  if (statusEl) {
    statusEl.className = "archive-status";
    statusEl.textContent = `Fetching official ${year} F1 standings & calendar from Jolpica API...`;
  }

  try {
    const [standingsData, racesData] = await Promise.all([
      fetchJolpica(`/${year}/driverstandings/`),
      fetchJolpica(`/${year}/`),
    ]);

    const list =
      standingsData.MRData &&
      standingsData.MRData.StandingsTable &&
      standingsData.MRData.StandingsTable.StandingsLists &&
      standingsData.MRData.StandingsTable.StandingsLists[0];
    const races =
      (racesData.MRData && racesData.MRData.RaceTable && racesData.MRData.RaceTable.Races) || [];

    if (!list || !list.DriverStandings || list.DriverStandings.length === 0) {
      throw new Error(`No official standings returned for ${year} yet.`);
    }

    const rows = list.DriverStandings.map((d) => {
      const fullName = `${d.Driver.givenName} ${d.Driver.familyName}`;
      const team = (d.Constructors && d.Constructors[0] && d.Constructors[0].name) || "—";
      return {
        pos: d.position ? `P${d.position}` : (d.positionText || "—"),
        driver: fullName,
        driverId: d.Driver.driverId,
        team,
        points: d.points,
        wins: d.wins,
        poles: "—",
        podiums: "—",
        fl: "—",
        dnfs: "—",
      };
    });

    lastScenario = { year, standings: rows, rounds: [] };
    const champ = rows[0];

    resultArea.innerHTML = `
      <article class="result-card">
        <span class="kicker">Official ${escapeHtml(year)} Season &middot; Live from Jolpica F1 API</span>
        <h2 class="panel-title">${escapeHtml(year)} World Championship</h2>
        <p class="panel-summary">${races.length} scheduled rounds &middot; ${escapeHtml(getHistoricalRules(year).summary)} Click any Grand Prix below to open its full in-app report.</p>

        <div class="champion-box">
          <div class="champ-left">
            ${renderDriverAvatar(champ.driver, champ.team, "lg")}
            <div>
              <div class="champion-label">${escapeHtml(year)} Champion / Leader</div>
              <div class="champion-name">${escapeHtml(champ.driver)}</div>
              <div class="champion-team">${escapeHtml(champ.team)}</div>
            </div>
          </div>
          <div class="champion-stats">
            <div class="champion-pts">${escapeHtml(champ.points)} pts</div>
            <div class="champion-sub">${escapeHtml(champ.wins)} wins</div>
          </div>
        </div>

        <div class="section-heading">
          <span>Official Driver Standings</span>
          <span class="section-sub">${rows.length} classified drivers</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Pts</th><th>Wins</th></tr></thead>
            <tbody>
              ${rows.map((r) => `<tr><td>${r.pos}</td><td><span class="driver-cell">${renderDriverAvatar(r.driver, r.team, "sm")}<strong><button type="button" class="wl-driver-btn" data-driver="${escapeHtml(r.driverId)}" data-name="${escapeHtml(r.driver)}">${escapeHtml(r.driver)}</button></strong></span></td><td>${escapeHtml(r.team)}</td><td class="pts-cell">${escapeHtml(r.points)}</td><td>${escapeHtml(r.wins)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="section-heading">
          <span>${year} Official Calendar</span>
          <span class="section-sub">Click any race to fetch real results live</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Rd</th><th>Grand Prix</th><th>Circuit</th><th>Date</th></tr></thead>
            <tbody>
              ${races.map((race) => `
                <tr class="real-race-row" data-year="${escapeAttr(year)}" data-round="${escapeAttr(race.round)}">
                  <td>R${String(race.round).padStart(2, "0")}</td>
                  <td><span class="gp-name"><strong>${escapeHtml(race.raceName)}</strong><span class="open-arrow">&darr;</span></span></td>
                  <td>${escapeHtml(race.Circuit ? race.Circuit.circuitName : "not available")}</td>
                  <td>${escapeHtml(race.date || "not available")}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div id="real-race-detail"></div>

        <div class="result-actions">
          <button type="button" class="primary-run-btn" id="archive-pick-other">Load Another Year</button>
        </div>
      </article>
    `;

    document.getElementById("archive-pick-other").onclick = () => openRealArchiveWizard(year);

    resultArea.querySelectorAll(".real-race-row").forEach((tr) => {
      tr.onclick = () => {
        resultArea.querySelectorAll(".real-race-row").forEach((r) => r.classList.remove("is-selected"));
        tr.classList.add("is-selected");
        loadRealRaceDetail(tr.dataset.year, tr.dataset.round);
      };
    });
  } catch (err) {
    if (statusEl) {
      statusEl.className = "archive-status error";
      statusEl.textContent = `Could not reach Jolpica F1 API (${err.message}). Make sure you're online and try again.`;
    }
  }
}

async function loadRealRaceDetail(year, round) {
  resultArea.innerHTML = `
    <article class="result-card arr-card">
      <div class="arr-topbar">
        <button type="button" class="wl-btn" id="arr-back-btn">&larr; Back to ${escapeHtml(year)} Season</button>
        <span class="aim-verified-badge">Official Archive &middot; Round ${escapeHtml(round)}</span>
      </div>
      <p class="archive-status">Loading real Round ${escapeHtml(round)} (${escapeHtml(year)}) race &amp; qualifying report from Jolpica F1 API...</p>
    </article>
  `;
  resultArea.hidden = false;
  hero.classList.add("has-result");
  const earlyBack = document.getElementById("arr-back-btn");
  if (earlyBack) earlyBack.onclick = () => openRealArchiveWizard(String(year));
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  try {
    const [resData, qualiData] = await Promise.all([
      fetchJolpica(`/${year}/${round}/results/`),
      fetchJolpica(`/${year}/${round}/qualifying/`).catch(() => null),
    ]);

    const race = resData.MRData && resData.MRData.RaceTable && resData.MRData.RaceTable.Races && resData.MRData.RaceTable.Races[0];
    if (!race || !race.Results || !race.Results.length) {
      resultArea.innerHTML = `
        <article class="result-card arr-card">
          <div class="arr-topbar">
            <button type="button" class="wl-btn" id="arr-back-btn">&larr; Back to ${escapeHtml(year)} Season</button>
          </div>
          <p class="archive-status error">Official race results are not available for ${escapeHtml(year)} Round ${escapeHtml(round)}.</p>
        </article>
      `;
      const b = document.getElementById("arr-back-btn");
      if (b) b.onclick = () => openRealArchiveWizard(String(year));
      return;
    }

    const qRace = qualiData && qualiData.MRData && qualiData.MRData.RaceTable && qualiData.MRData.RaceTable.Races && qualiData.MRData.RaceTable.Races[0];
    const qList = (qRace && qRace.QualifyingResults) || [];
    const results = race.Results;

    const circuitName = (race.Circuit && race.Circuit.circuitName) || "not available";
    const loc = race.Circuit && race.Circuit.Location
      ? `${race.Circuit.Location.locality}, ${race.Circuit.Location.country}`
      : "not available";
    const raceDate = race.date || "not available";

    const top3 = results.slice(0, 3);
    const flRow = results.find((r) => r.FastestLap && String(r.FastestLap.rank) === "1");
    const poleRow = qList[0] || results.find((r) => Number(r.grid) === 1);
    const finishers = results.filter((r) => /^\d+$/.test(String(r.positionText || "")) && (r.status === "Finished" || /\+\d+\s*Lap/i.test(String(r.status || "")))).length;
    const dnfs = results.length - finishers;

    let bestMover = null;
    results.forEach((r) => {
      const grid = Number(r.grid);
      const isFinishedPos = /^\d+$/.test(String(r.positionText || "")) && !/^(R|D|E|W|F|N)$/i.test(String(r.positionText || ""));
      const pos = isFinishedPos ? Number(r.position) : null;
      if (grid > 0 && pos !== null) {
        const gain = grid - pos;
        if (!bestMover || gain > bestMover.gain) {
          bestMover = { name: `${r.Driver.givenName} ${r.Driver.familyName}`, gain, grid, pos };
        }
      }
    });

    const poleName = poleRow ? `${poleRow.Driver.givenName} ${poleRow.Driver.familyName}` : "not available";
    const flText = flRow && flRow.FastestLap && flRow.FastestLap.Time
      ? `${flRow.Driver.familyName} (${flRow.FastestLap.Time.time})`
      : "not available";

    // Driver code + team lookup for lap-by-lap matrix
    const driverInfoById = {};
    results.forEach((r) => {
      const id = r.Driver.driverId;
      const fullName = `${r.Driver.givenName} ${r.Driver.familyName}`;
      const code = r.Driver.code || r.Driver.familyName.slice(0, 3).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const team = (r.Constructor && r.Constructor.name) || "—";
      driverInfoById[id] = { id, fullName, code, team, color: TEAM_COLORS[team] || "var(--border-strong)" };
    });

    let activeTab = "result";
    let lapState = { status: "idle", laps: [], pitMap: new Set(), error: null };
    let selectedDriverId = null;
    let selectedSingleLap = "";

    const loadLapAndPitData = async (forceRetry = false) => {
      if (!forceRetry && (lapState.status === "loading" || lapState.status === "ready" || (lapState.status === "unavailable" && !lapState.error))) return;
      lapState = { status: "loading", laps: [], pitMap: new Set(), error: null };
      drawReport();
      try {
        const [lapsPaged, pitsPaged] = await Promise.all([
          fetchJolpicaPaged(
            `/${year}/${round}/laps.json`,
            (mr) => (mr.RaceTable && mr.RaceTable.Races && mr.RaceTable.Races[0] && mr.RaceTable.Races[0].Laps) || [],
            (lapsArr) => lapsArr.reduce((sum, l) => sum + ((l.Timings && l.Timings.length) || 0), 0)
          ),
          fetchJolpicaPaged(
            `/${year}/${round}/pitstops.json`,
            (mr) => (mr.RaceTable && mr.RaceTable.Races && mr.RaceTable.Races[0] && mr.RaceTable.Races[0].PitStops) || [],
            (arr) => arr.length
          ).catch(() => ({ rows: [] })),
        ]);

        // Merge duplicate lap numbers if a race's laps span multiple pages!
        const byLap = new Map();
        (lapsPaged.rows || []).forEach((lapObj) => {
          const n = Number(lapObj.number);
          if (!Number.isFinite(n)) return;
          if (!byLap.has(n)) byLap.set(n, { number: n, Timings: [] });
          const target = byLap.get(n);
          (lapObj.Timings || []).forEach((t) => target.Timings.push(t));
        });
        const mergedLaps = Array.from(byLap.values())
          .sort((a, b) => a.number - b.number)
          .map((l) => ({
            number: l.number,
            Timings: l.Timings.slice().sort((a, b) => Number(a.position) - Number(b.position)),
          }));

        if (!mergedLaps.length) {
          lapState = { status: "unavailable", laps: [], pitMap: new Set(), error: null };
        } else {
          const pitMap = new Set();
          (pitsPaged.rows || []).forEach((p) => {
            if (p && p.driverId && p.lap) pitMap.add(`${p.driverId}|${Number(p.lap)}`);
          });
          lapState = { status: "ready", laps: mergedLaps, pitMap, error: null };
        }
      } catch (err) {
        lapState = { status: "unavailable", laps: [], pitMap: new Set(), error: err.message || "Lap data could not be loaded." };
      }
      if (activeTab === "laps") drawReport();
    };

    const renderTab = () => {
      if (activeTab === "qualifying") {
        if (!qList.length) {
          return `<div class="arr-empty">Official qualifying times are <strong>not available</strong> in Jolpica for ${escapeHtml(race.raceName)} (${escapeHtml(year)}).</div>`;
        }
        return `<div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Q1</th><th>Q2</th><th>Q3</th></tr></thead>
            <tbody>
              ${qList.map((q) => {
                const name = `${q.Driver.givenName} ${q.Driver.familyName}`;
                const team = (q.Constructor && q.Constructor.name) || "—";
                return `<tr>
                  <td><strong>${escapeHtml(q.position)}</strong></td>
                  <td><span class="driver-cell">${renderDriverAvatar(name, team, "sm")}<strong><button type="button" class="wl-driver-btn" data-driver="${escapeAttr(q.Driver.driverId)}" data-name="${escapeAttr(name)}">${escapeHtml(name)}</button></strong></span></td>
                  <td>${escapeHtml(team)}</td>
                  <td>${escapeHtml(q.Q1 || "not available")}</td>
                  <td>${escapeHtml(q.Q2 || "—")}</td>
                  <td class="pts-cell">${escapeHtml(q.Q3 || "—")}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>`;
      }

      if (activeTab === "laps") {
        if (lapState.status === "loading") {
          return `<div class="arr-empty">Loading all pages of lap-by-lap &amp; pit-stop data from Jolpica (limit=100)…</div>`;
        }
        if (lapState.status === "unavailable" || !lapState.laps.length) {
          return `<div class="arr-empty"><strong>Lap-by-lap data not available</strong> for ${escapeHtml(race.raceName)} (${escapeHtml(year)}).${lapState.error ? ` (${escapeHtml(lapState.error)}) <button type="button" class="wl-btn" id="arr-lap-retry" style="margin-left:8px;">Retry</button>` : ""} Older seasons usually don't have lap timing in Jolpica. Open <strong>Positions Gained</strong> for grid-to-finish changes.</div>`;
        }
        const maxCols = Math.max(1, ...lapState.laps.map((l) => l.Timings.length));
        const lapOptions = lapState.laps.map((l) => `<option value="${l.number}" ${String(selectedSingleLap) === String(l.number) ? "selected" : ""}>Lap ${l.number}</option>`).join("");
        const singleLapObj = selectedSingleLap ? lapState.laps.find((l) => String(l.number) === String(selectedSingleLap)) : null;
        const singleLapHtml = singleLapObj
          ? `<div class="arr-single-lap-box">
              <strong>Order at end of Lap ${singleLapObj.number} (${singleLapObj.Timings.length} runners)</strong>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
                ${singleLapObj.Timings.map((t) => {
                  const info = driverInfoById[t.driverId] || { fullName: t.driverId, code: t.driverId.slice(0, 3).toUpperCase(), color: "var(--border-strong)" };
                  const pitted = lapState.pitMap.has(`${t.driverId}|${singleLapObj.number}`);
                  return `<span class="hv-badge" style="border-bottom:2px solid ${info.color};" title="${escapeAttr(info.fullName + (t.time ? " · " + t.time : ""))}">P${escapeHtml(t.position)} ${escapeHtml(info.code)}${t.time ? ` · ${escapeHtml(t.time)}` : ""}${pitted ? " · PIT" : ""}</span>`;
                }).join("")}
              </div>
            </div>`
          : "";

        const selectedName = selectedDriverId && driverInfoById[selectedDriverId] ? driverInfoById[selectedDriverId].fullName : null;
        const headerCols = Array.from({ length: maxCols }, (_, i) => `<th>P${i + 1}</th>`).join("");
        const bodyRows = lapState.laps.map((l) => {
          const cells = Array.from({ length: maxCols }, (_, i) => {
            const t = l.Timings[i];
            if (!t) return `<td>—</td>`;
            const info = driverInfoById[t.driverId] || { id: t.driverId, fullName: t.driverId, code: t.driverId.slice(0, 3).toUpperCase(), color: "var(--border-strong)" };
            const pitted = lapState.pitMap.has(`${t.driverId}|${l.number}`);
            const isSel = selectedDriverId && selectedDriverId === t.driverId;
            const isDim = selectedDriverId && selectedDriverId !== t.driverId;
            return `<td><button type="button" class="arr-lap-cell ${isSel ? "is-highlighted" : isDim ? "is-dimmed" : ""}" data-lap-driver="${escapeAttr(t.driverId)}" style="border-bottom:2px solid ${info.color};" title="${escapeAttr(`${info.fullName} — Lap ${l.number}, P${t.position}${t.time ? " (" + t.time + ")" : ""}${pitted ? " · PIT STOP" : ""}`)}">${escapeHtml(info.code)}${pitted ? `<span class="arr-pit-dot">PIT</span>` : ""}</button></td>`;
          }).join("");
          return `<tr><th class="arr-lap-col">Lap ${l.number}</th>${cells}</tr>`;
        }).join("");

        return `
          <div class="arr-lap-controls">
            <label for="arr-lap-picker">Jump to single lap:
              <select id="arr-lap-picker" class="arr-lap-select">
                <option value="">All laps</option>
                ${lapOptions}
              </select>
            </label>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              ${selectedName ? `Highlighting <strong>${escapeHtml(selectedName)}</strong> <button type="button" class="wl-btn" id="arr-lap-clear" style="margin-left:6px;padding:3px 8px;min-height:26px;">Clear</button>` : "Tap any driver code to highlight their path."}
            </span>
          </div>
          ${singleLapHtml}
          <div class="arr-lap-scroll">
            <table class="arr-lap-table">
              <thead><tr><th class="arr-lap-col">Lap</th>${headerCols}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </div>
          <p class="wl-note" style="margin-top:8px;">Loaded ${lapState.laps.length} official laps from Jolpica. ${lapState.pitMap.size ? `PIT badges mark ${lapState.pitMap.size} recorded pit stops.` : "Pit-stop timing is not available in Jolpica for this season."} Only this table scrolls sideways on phones.</p>
        `;
      }

      if (activeTab === "movers") {
        // Rank drivers by grid - finish (NEVER call these overtakes!)
        const entries = results.map((r) => {
          const name = `${r.Driver.givenName} ${r.Driver.familyName}`;
          const team = (r.Constructor && r.Constructor.name) || "—";
          const gridNum = Number(r.grid);
          const isPitLane = !Number.isFinite(gridNum) || gridNum <= 0;
          const isRetired = !/^\d+$/.test(String(r.positionText || ""));
          const posNum = isRetired ? null : Number(r.position);
          const gain = !isPitLane && !isRetired && posNum !== null ? gridNum - posNum : null;
          return { name, team, gridNum, isPitLane, isRetired, posNum, posText: r.positionText, status: r.status || "—", gain };
        }).sort((a, b) => {
          if (a.gain !== null && b.gain !== null) return b.gain - a.gain || a.posNum - b.posNum;
          if (a.gain !== null) return -1;
          if (b.gain !== null) return 1;
          if (!a.isRetired && b.isRetired) return -1;
          if (a.isRetired && !b.isRetired) return 1;
          return 0;
        });

        const moverHero = bestMover
          ? `<div class="arr-mover-hero"><strong>Biggest mover: ${escapeHtml(bestMover.name)}</strong> (${bestMover.gain > 0 ? "+" : ""}${bestMover.gain} place${Math.abs(bestMover.gain) === 1 ? "" : "s"}, started P${bestMover.grid} &rarr; finished P${bestMover.pos}). <span style="color:var(--text-muted);font-size:0.84rem;">Net grid-to-finish change, not overtakes.</span></div>`
          : `<div class="arr-mover-hero">Biggest mover: <strong>not available</strong> (missing grid or finish positions).</div>`;

        const moverRows = entries.map((e) => {
          const pct = e.gain !== null ? Math.min(100, Math.max(8, Math.abs(e.gain) * 6)) : 0;
          const cls = e.gain > 0 ? "aim-pos" : e.gain < 0 ? "aim-neg" : "aim-flat";
          const startLabel = e.isPitLane ? "Pit lane" : `P${e.gridNum}`;
          const finishLabel = e.isRetired ? `DNF (${e.status})` : `P${e.posNum}`;
          const changeLabel = e.isRetired ? "Retired" : e.isPitLane ? "Pit start" : (e.gain > 0 ? `+${e.gain}` : e.gain < 0 ? `${e.gain}` : "0");
          return `<div class="arr-mover-row" style="border-left:4px solid ${teamAccentColor(e.team)};padding-left:8px;">
            <span class="driver-cell">${renderDriverAvatar(e.name, e.team, "sm")}<span><strong>${escapeHtml(e.name)}</strong><br/><span style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(e.team)}</span></span></span>
            <span class="arr-mover-pos">${escapeHtml(startLabel)} &rarr; ${escapeHtml(finishLabel)}</span>
            <div class="arr-mover-bar"><span class="${e.gain > 0 ? "is-gain" : e.gain < 0 ? "is-loss" : ""}" style="width:${pct}%"></span></div>
            <strong class="${cls}" style="text-align:right;font-family:var(--font-stats);">${escapeHtml(changeLabel)}</strong>
          </div>`;
        }).join("");
        return `${moverHero}<div class="arr-movers-list">${moverRows}</div><p class="wl-note" style="margin-top:8px;">Ranked by starting grid minus finishing position. Pit-lane starts and retirements are listed separately and are not counted as net gains. These are position changes, not on-track overtakes.</p>`;
      }

      return `<div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Pos</th><th>Driver</th><th>Constructor</th><th>Grid</th><th>+/-</th><th>Laps</th><th>Time / Status</th><th>Pts</th></tr></thead>
          <tbody>
            ${results.map((r) => {
              const name = `${r.Driver.givenName} ${r.Driver.familyName}`;
              const team = (r.Constructor && r.Constructor.name) || "—";
              const status = r.Time ? r.Time.time : (r.status || "not available");
              const grid = Number(r.grid);
              const pos = /^\d+$/.test(String(r.positionText || "")) ? Number(r.position) : null;
              const gain = grid > 0 && pos !== null ? grid - pos : null;
              const gainTxt = gain === null ? "—" : gain > 0 ? `+${gain}` : `${gain}`;
              const gainCls = gain > 0 ? "aim-pos" : gain < 0 ? "aim-neg" : "aim-flat";
              return `<tr>
                <td><strong>${escapeHtml(r.positionText)}</strong></td>
                <td><span class="driver-cell">${renderDriverAvatar(name, team, "sm")}<strong><button type="button" class="wl-driver-btn" data-driver="${escapeAttr(r.Driver.driverId)}" data-name="${escapeAttr(name)}">${escapeHtml(name)}</button></strong></span></td>
                <td>${escapeHtml(team)}</td>
                <td>P${grid > 0 ? escapeHtml(grid) : "PL"}</td>
                <td class="${gainCls}">${gainTxt}</td>
                <td>${escapeHtml(r.laps || "—")}</td>
                <td>${escapeHtml(status)}</td>
                <td class="pts-cell">${escapeHtml(r.points)}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>`;
    };

    const drawReport = () => {
      resultArea.innerHTML = `
        <article class="result-card arr-card">
          <div class="arr-topbar">
            <button type="button" class="wl-btn" id="arr-back-btn">&larr; Back to ${escapeHtml(year)} Season</button>
            <span class="aim-verified-badge">${escapeHtml(year)} &middot; Round ${escapeHtml(race.round)}</span>
          </div>

          <header class="arr-hero">
            <span class="kicker">${escapeHtml(loc)} &middot; ${escapeHtml(raceDate)}</span>
            <h2 class="arr-title">${escapeHtml(race.raceName)}</h2>
            <p class="arr-sub">${escapeHtml(circuitName)} &middot; ${results.length} entrants</p>
          </header>

          <div class="arr-podium-grid">
            ${top3.map((r, i) => {
              const name = `${r.Driver.givenName} ${r.Driver.familyName}`;
              const team = (r.Constructor && r.Constructor.name) || "—";
              const accent = TEAM_COLORS[team] || "var(--accent)";
              const tStr = r.Time ? r.Time.time : (r.status || "not available");
              return `<div class="arr-pod-card is-p${i + 1}" style="--team-color:${accent};">
                <div class="arr-pod-rank">P${i + 1}</div>
                ${renderDriverAvatar(name, team, "lg")}
                <div class="arr-pod-info">
                  <strong><button type="button" class="wl-driver-btn" data-driver="${escapeAttr(r.Driver.driverId)}" data-name="${escapeAttr(name)}">${escapeHtml(name)}</button></strong>
                  <span>${escapeHtml(team)}</span>
                  <small>${escapeHtml(tStr)} &middot; ${escapeHtml(r.points)} pts</small>
                </div>
              </div>`;
            }).join("")}
          </div>

          <div class="aim-kpi-grid">
            <div class="aim-kpi"><span>Pole Position</span><strong style="font-size:1.25rem;">${escapeHtml(poleName)}</strong><small>${poleRow && poleRow.Q3 ? escapeHtml(poleRow.Q3) : "Grid P1"}</small></div>
            <div class="aim-kpi"><span>Fastest Lap</span><strong style="font-size:1.25rem;">${escapeHtml(flText)}</strong><small>${flRow && flRow.FastestLap ? `Lap ${escapeHtml(flRow.FastestLap.lap)}` : "not available"}</small></div>
            <div class="aim-kpi"><span>Biggest Mover</span><strong style="font-size:1.25rem;">${bestMover ? escapeHtml(bestMover.name) : "not available"}</strong><small>${bestMover ? `+${bestMover.gain} (P${bestMover.grid} → P${bestMover.pos})` : "no grid data"}</small></div>
            <div class="aim-kpi"><span>Classified / DNF</span><strong>${finishers} / ${dnfs}</strong><small>${results.length} total entries</small></div>
          </div>

          <div class="arr-tabs" role="tablist" aria-label="Race report sections">
            <button type="button" class="wl-btn" aria-pressed="${activeTab === "result"}" data-arr-tab="result">Race Classification</button>
            <button type="button" class="wl-btn" aria-pressed="${activeTab === "qualifying"}" data-arr-tab="qualifying">Qualifying (${qList.length})</button>
            <button type="button" class="wl-btn" aria-pressed="${activeTab === "movers"}" data-arr-tab="movers">Positions Gained</button>
            <button type="button" class="wl-btn" aria-pressed="${activeTab === "laps"}" data-arr-tab="laps">Lap by Lap</button>
          </div>

          <div class="arr-body">${renderTab()}</div>

          <p class="wl-note" style="margin-top:16px;margin-bottom:0;">
            Race data: <strong>Jolpica F1 API</strong> (official historical archive). Driver portraits: <strong>Wikipedia / Wikimedia Commons</strong> (team helmet SVG placeholder shown when unavailable).
            <br/><a class="arr-statsf1-link" href="https://www.statsf1.com/en/${escapeAttr(year)}.aspx" target="_blank" rel="noopener noreferrer">See this season on StatsF1 &nearr;</a>
          </p>
        </article>
      `;

      const backBtn = document.getElementById("arr-back-btn");
      if (backBtn) backBtn.onclick = () => openRealArchiveWizard(String(year));
      resultArea.querySelectorAll("[data-arr-tab]").forEach((btn) => {
        btn.onclick = () => {
          activeTab = btn.dataset.arrTab;
          if (activeTab === "laps" && lapState.status === "idle") {
            loadLapAndPitData();
          } else {
            drawReport();
          }
        };
      });
      resultArea.querySelectorAll("[data-lap-driver]").forEach((btn) => {
        btn.onclick = () => {
          const id = btn.dataset.lapDriver;
          selectedDriverId = selectedDriverId === id ? null : id;
          drawReport();
        };
      });
      const clearBtn = document.getElementById("arr-lap-clear");
      if (clearBtn) clearBtn.onclick = () => { selectedDriverId = null; drawReport(); };
      const lapRetry = document.getElementById("arr-lap-retry");
      if (lapRetry) lapRetry.onclick = () => loadLapAndPitData(true);
      const lapPicker = document.getElementById("arr-lap-picker");
      if (lapPicker) lapPicker.onchange = () => { selectedSingleLap = lapPicker.value; drawReport(); };
      if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
    };

    drawReport();
  } catch (err) {
    resultArea.innerHTML = `
      <article class="result-card arr-card">
        <div class="arr-topbar">
          <button type="button" class="wl-btn" id="arr-back-btn">&larr; Back to ${escapeHtml(year)} Season</button>
          <span class="aim-verified-badge" style="color:var(--wl-alert);border-color:var(--wl-alert);">Not available</span>
        </div>
        <p class="archive-status error">Official race report could not be loaded from Jolpica (${escapeHtml(err.message)}). No data was fabricated.</p>
      </article>
    `;
    const backBtn = document.getElementById("arr-back-btn");
    if (backBtn) backBtn.onclick = () => openRealArchiveWizard(String(year));
  }
}

// =========================================================
// 14B. DRIVER SEARCH & HEAD-TO-HEAD (1950–2026)
//      Uses Jolpica F1 API for full driver index & career
//      stats, Wikipedia/Wikimedia Commons for portraits (with
//      credit & SVG helmet fallback), and shows "not available"
//      honestly whenever any stat cannot be loaded.
// =========================================================
const DS_CACHE_KEY = "f1lab_jolpica_drivers_v1";
const DS_POPULAR = [
  { driverId: "max_verstappen", name: "Max Verstappen", nationality: "Dutch" },
  { driverId: "hamilton", name: "Lewis Hamilton", nationality: "British" },
  { driverId: "alonso", name: "Fernando Alonso", nationality: "Spanish" },
  { driverId: "vettel", name: "Sebastian Vettel", nationality: "German" },
  { driverId: "michael_schumacher", name: "Michael Schumacher", nationality: "German" },
  { driverId: "senna", name: "Ayrton Senna", nationality: "Brazilian" },
  { driverId: "prost", name: "Alain Prost", nationality: "French" },
  { driverId: "norris", name: "Lando Norris", nationality: "British" },
  { driverId: "leclerc", name: "Charles Leclerc", nationality: "Monegasque" },
  { driverId: "raikkonen", name: "Kimi Räikkönen", nationality: "Finnish" },
];

function buildLocalDriverIndex() {
  const seen = new Map();
  const add = (id, name, nat) => {
    if (!name) return;
    const key = id || (typeof WL !== "undefined" && WL.driverId ? WL.driverId(name) : name.toLowerCase().replace(/[^a-z0-9]+/g, "_"));
    if (!seen.has(key)) seen.set(key, { driverId: key, name, nationality: nat || "—", dob: "not available", source: "local" });
  };
  DS_POPULAR.forEach((d) => add(d.driverId, d.name, d.nationality));
  Object.keys(DRIVER_WIKI_TITLES || {}).forEach((name) => add(null, name, "—"));
  Object.keys(DRIVER_META || {}).forEach((name) => add(null, name, "—"));
  return Array.from(seen.values()).sort((a, b) => a.name.localeCompare(b.name));
}

async function loadAllDriversIndex() {
  try {
    const cached = localStorage.getItem(DS_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed.drivers) && parsed.drivers.length > 500 && Date.now() - (parsed.ts || 0) < 7 * 24 * 60 * 60 * 1000) {
        return { drivers: parsed.drivers, live: true, label: `Live Jolpica index (${parsed.drivers.length} drivers, 1950–2026)` };
      }
    }
  } catch (_) {}

  try {
    const { rows: list } = await fetchJolpicaPaged(
      "/drivers.json",
      (mr) => (mr.DriverTable && mr.DriverTable.Drivers) || []
    );
    if (list.length) {
      const mapped = list.map((d) => ({
        driverId: d.driverId,
        name: `${d.givenName} ${d.familyName}`,
        nationality: d.nationality || "not available",
        dob: d.dateOfBirth || "not available",
        source: "jolpica",
      }));
      safeLocalSet(DS_CACHE_KEY, { ts: Date.now(), drivers: mapped });
      return { drivers: mapped, live: true, label: `Live Jolpica index (${mapped.length} drivers, 1950–2026)` };
    }
  } catch (_) {}

  const local = buildLocalDriverIndex();
  return { drivers: local, live: false, label: `Local fallback (${local.length} drivers — Jolpica unavailable)` };
}

async function fetchDriverCareerStats(driverObj) {
  if (!driverObj) return null;
  const base = `/drivers/${encodeURIComponent(driverObj.driverId)}`;
  try {
    const paths = ["/results.json?limit=1", "/results/1.json?limit=1", "/results/2.json?limit=1", "/results/3.json?limit=1", "/grid/1/results.json?limit=1"];
    const responses = await Promise.all(paths.map((p) => fetchJolpica(base + p)));
    const totalOf = (r) => {
      if (!r || !r.MRData || r.MRData.total === undefined) return null;
      const t = Number(r.MRData.total);
      return Number.isFinite(t) ? t : null;
    };
    const entries = totalOf(responses[0]);
    const wins = totalOf(responses[1]);
    const p2 = totalOf(responses[2]);
    const p3 = totalOf(responses[3]);
    const poles = totalOf(responses[4]);
    const podiums = wins !== null && p2 !== null && p3 !== null ? wins + p2 + p3 : null;
    return {
      available: entries !== null,
      entries,
      wins,
      podiums,
      poles,
      winRate: entries && wins !== null ? `${((wins / entries) * 100).toFixed(1)}%` : "not available",
    };
  } catch (_) {
    return { available: false, entries: null, wins: null, podiums: null, poles: null, winRate: "not available" };
  }
}

function buildH2HBarsHtml(dA, sA, dB, sB) {
  const metrics = [
    ["Race Entries", sA ? sA.entries : null, sB ? sB.entries : null],
    ["Wins", sA ? sA.wins : null, sB ? sB.wins : null],
    ["Podiums", sA ? sA.podiums : null, sB ? sB.podiums : null],
    ["Starts from P1", sA ? sA.poles : null, sB ? sB.poles : null],
  ];
  return metrics.map(([label, a, b]) => {
    if (a === null || b === null) {
      return `<div class="ds-h2h-row">
        <span class="ds-h2h-val">${a === null ? "not available" : a}</span>
        <span class="ds-h2h-label">${escapeHtml(label)}</span>
        <span class="ds-h2h-val">${b === null ? "not available" : b}</span>
      </div>`;
    }
    const max = Math.max(1, a, b);
    const aPct = a > 0 ? Math.max(14, Math.round((a / max) * 100)) : 0;
    const bPct = b > 0 ? Math.max(14, Math.round((b / max) * 100)) : 0;
    return `<div class="ds-h2h-metric">
      <div class="ds-h2h-bar-wrap left"><div class="ds-h2h-bar is-a ${a > b ? "is-lead" : ""}" style="width:${aPct}%"><span>${a}</span></div></div>
      <span class="ds-h2h-label">${escapeHtml(label)}</span>
      <div class="ds-h2h-bar-wrap right"><div class="ds-h2h-bar is-b ${b > a ? "is-lead" : ""}" style="width:${bPct}%"><span>${b}</span></div></div>
    </div>`;
  }).join("");
}

async function openDriverSearchStudio(initialId = "hamilton", compareId = "max_verstappen") {
  lastScenario = null;
  const wlR = document.getElementById("wlResults");
  if (wlR) wlR.hidden = true;
  document.body.classList.remove("wl-has-result");

  resultArea.innerHTML = `
    <article class="result-card ds-card">
      <span class="kicker">Driver Search &middot; 1950–2026</span>
      <h2 class="panel-title">Loading F1 Driver Directory...</h2>
      <p class="aim-lead">Fetching official driver list from <strong>Jolpica F1 API</strong> (with local fallback if unavailable).</p>
    </article>
  `;
  resultArea.hidden = false;
  hero.classList.add("has-result");
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  const index = await loadAllDriversIndex();
  const findById = (id) => index.drivers.find((d) => d.driverId === id) || index.drivers[0];
  let driverA = findById(initialId);
  let driverB = findById(compareId);
  let statsA = null;
  let statsB = null;

  const fmtStat = (v) => (v === null || v === undefined ? "not available" : String(v));

  const renderUI = () => {
    const quickChips = DS_POPULAR.slice(0, 8).map((d) =>
      `<button type="button" class="chip" data-ds-pick="${escapeAttr(d.driverId)}">${escapeHtml(d.name)}</button>`
    ).join("");

    const profileCard = (d, s, slot) => `
      <div class="ds-profile-card">
        <div class="ds-profile-head">
          ${renderDriverAvatar(d.name, "", "lg")}
          <div class="ds-profile-meta">
            <span class="kicker" style="margin-bottom:2px;">Driver ${slot}</span>
            <h3>${escapeHtml(d.name)}</h3>
            <small>${escapeHtml(d.nationality || "not available")} &middot; DOB: ${escapeHtml(d.dob || "not available")}</small>
          </div>
        </div>
        <p class="ds-photo-credit">Photo: Wikipedia / Wikimedia Commons (SVG helmet if unavailable)</p>
        <div class="ds-stats-grid">
          <div class="ds-stat-box"><span>Entries</span><strong>${s ? fmtStat(s.entries) : "loading..."}</strong></div>
          <div class="ds-stat-box"><span>Wins</span><strong>${s ? fmtStat(s.wins) : "loading..."}</strong></div>
          <div class="ds-stat-box"><span>Podiums</span><strong>${s ? fmtStat(s.podiums) : "loading..."}</strong></div>
          <div class="ds-stat-box"><span>P1 Starts</span><strong>${s ? fmtStat(s.poles) : "loading..."}</strong></div>
        </div>
        ${s && !s.available ? `<p class="wl-note" style="margin:10px 0 0;color:var(--wl-alert);">Jolpica career stats not available right now — no numbers were guessed.</p>` : ""}
      </div>
    `;

    resultArea.innerHTML = `
      <article class="result-card ds-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">Driver Search &amp; Head-to-Head &middot; 1950–2026</span>
            <h2 class="panel-title" style="margin-bottom:4px;">Explore Any F1 Driver in History</h2>
          </div>
          <span class="aim-verified-badge">${escapeHtml(index.label)}</span>
        </div>

        <div class="ds-search-grid">
          <div class="ds-search-box">
            <label for="ds-input-a">Driver A</label>
            <input type="text" id="ds-input-a" class="ai-custom-input" style="margin-top:0;" placeholder="Search driver A (e.g. Senna, Fangio, Norris)..." value="${escapeAttr(driverA.name)}" autocomplete="off" />
            <div class="ds-results" id="ds-results-a" hidden></div>
          </div>
          <div class="ds-search-box">
            <label for="ds-input-b">Compare vs Driver B</label>
            <input type="text" id="ds-input-b" class="ai-custom-input" style="margin-top:0;" placeholder="Search driver B (e.g. Prost, Verstappen)..." value="${escapeAttr(driverB.name)}" autocomplete="off" />
            <div class="ds-results" id="ds-results-b" hidden></div>
          </div>
        </div>

        <div class="aim-followups" style="border-top:0;padding-top:0;margin-bottom:18px;">
          <span class="wl-lab-label">Quick pick (Driver A):</span>
          ${quickChips}
        </div>

        <div class="ds-profiles-grid">
          ${profileCard(driverA, statsA, "A")}
          ${profileCard(driverB, statsB, "B")}
        </div>

        <section class="pbar-panel" style="margin-top:18px;margin-bottom:0;">
          <div class="pbar-head">
            <span>Head-to-Head Comparison</span>
            <span class="pbar-legend"><i class="lg-whatif"></i>${escapeHtml(driverA.name)} <i class="lg-actual"></i>${escapeHtml(driverB.name)}</span>
          </div>
          <div class="ds-h2h-list">
            ${buildH2HBarsHtml(driverA, statsA, driverB, statsB)}
          </div>
        </section>

        <p class="wl-note" style="margin-top:14px;margin-bottom:0;">
          Career data: <strong>Jolpica F1 API</strong> (missing values show "not available"). Portraits: <strong>Wikipedia / Wikimedia Commons</strong> (team helmet SVG fallback when unavailable).
        </p>
      </article>
    `;

    const bindSearch = (inputId, resId, onPick) => {
      const inp = document.getElementById(inputId);
      const box = document.getElementById(resId);
      if (!inp || !box) return;
      const update = () => {
        const q = inp.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        if (!q) { box.hidden = true; return; }
        const hits = index.drivers.filter((d) =>
          d.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q)
        ).slice(0, 8);
        if (!hits.length) {
          box.innerHTML = `<div class="ds-empty-hit">No matching driver found</div>`;
          box.hidden = false;
          return;
        }
        box.innerHTML = hits.map((h) =>
          `<button type="button" class="ds-hit" data-hid="${escapeAttr(h.driverId)}"><span>${escapeHtml(h.name)}</span><small>${escapeHtml(h.nationality || "")}</small></button>`
        ).join("");
        box.hidden = false;
        box.querySelectorAll("[data-hid]").forEach((btn) => {
          btn.onclick = () => {
            box.hidden = true;
            const picked = index.drivers.find((d) => d.driverId === btn.dataset.hid);
            if (picked) onPick(picked);
          };
        });
      };
      inp.addEventListener("input", update);
      inp.addEventListener("focus", update);
    };

    bindSearch("ds-input-a", "ds-results-a", async (d) => {
      driverA = d; statsA = null; renderUI();
      statsA = await fetchDriverCareerStats(driverA);
      renderUI();
    });
    bindSearch("ds-input-b", "ds-results-b", async (d) => {
      driverB = d; statsB = null; renderUI();
      statsB = await fetchDriverCareerStats(driverB);
      renderUI();
    });

    resultArea.querySelectorAll("[data-ds-pick]").forEach((btn) => {
      btn.onclick = async () => {
        const picked = findById(btn.dataset.dsPick);
        if (!picked) return;
        driverA = picked; statsA = null; renderUI();
        statsA = await fetchDriverCareerStats(driverA);
        renderUI();
      };
    });

    if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
  };

  renderUI();
  const [a, b] = await Promise.all([fetchDriverCareerStats(driverA), fetchDriverCareerStats(driverB)]);
  statsA = a; statsB = b;
  renderUI();
}

// =========================================================
// 15. FREE LOCAL AI STUDIO (Ollama / Qwen + Live Web Research)
//     • Auto-connects to Ollama at http://localhost:11434
//     • Searches Wikipedia + official Jolpica F1 API live
//     • Asks tailored follow-up questions before simulating
//     • Shows live thinking stages, round ticker & streamed verdict
// =========================================================
const AI_STORAGE_KEY = "f1WhatIfLab.aiConfig.v1";

const DEFAULT_AI_CONFIG = {
  endpoint: "http://localhost:11434",
  model: "qwen2.5:3b",
  mode: "auto", // "auto" | "ollama" | "research"
};

let aiConfig = loadAIConfig();
let aiStatus = { connected: false, models: [], activeModel: aiConfig.model, checked: false };

function loadAIConfig() {
  try {
    return { ...DEFAULT_AI_CONFIG, ...JSON.parse(localStorage.getItem(AI_STORAGE_KEY) || "{}") };
  } catch (_) {
    return { ...DEFAULT_AI_CONFIG };
  }
}

function saveAIConfig() {
  try {
    localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(aiConfig));
  } catch (_) {}
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function aiSleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function updateAIIndicator() {
  const dot = document.getElementById("ai-dot-inline");
  const navBtn = document.getElementById("ai-studio-nav-btn");
  if (dot) dot.classList.toggle("is-live", aiStatus.connected && aiConfig.mode !== "research");
  if (navBtn) {
    navBtn.title = aiStatus.connected
      ? `Local Ollama connected (${aiStatus.activeModel})`
      : "Open AI Studio (Web Research active — click to connect free Ollama/Qwen)";
  }
}

async function probeOllama(timeoutMs = 1800) {
  const configured = aiConfig.endpoint.replace(/\/+$/, "");
  const candidates = configured.includes("localhost")
    ? [configured, configured.replace("localhost", "127.0.0.1")]
    : [configured];

  for (const base of candidates) {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(`${base}/api/tags`, ctrl ? { signal: ctrl.signal } : undefined);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const models = (data.models || []).map((m) => m.name).filter(Boolean);
      const preferred =
        models.find((m) => m === aiConfig.model) ||
        models.find((m) => /qwen/i.test(m)) ||
        models[0] ||
        aiConfig.model;
      const criticModel = models.find((m) => m !== preferred) || preferred;
      aiStatus = { connected: true, models, activeModel: preferred, criticModel, checked: true };
      if (base !== configured) {
        aiConfig.endpoint = base;
        saveAIConfig();
      }
      if (models.length && !models.includes(aiConfig.model)) {
        aiConfig.model = preferred;
        saveAIConfig();
      }
      if (timer) window.clearTimeout(timer);
      updateAIIndicator();
      return aiStatus;
    } catch (_) {
      if (timer) window.clearTimeout(timer);
    }
  }
  aiStatus = { connected: false, models: [], activeModel: aiConfig.model, criticModel: aiConfig.model, checked: true };
  updateAIIndicator();
  return aiStatus;
}

function parseLooseJson(text) {
  const raw = String(text || "").trim();
  if (!raw) throw new Error("Empty AI response");
  try {
    return JSON.parse(raw);
  } catch (_) {
    const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced) {
      try { return JSON.parse(fenced[1].trim()); } catch (_) {}
    }
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(raw.slice(start, end + 1));
    }
    throw new Error("Could not parse JSON from AI output");
  }
}

async function callOllamaChat(messages, jsonMode = true, timeoutMs = 120000) {
  const base = aiConfig.endpoint.replace(/\/+$/, "");
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = ctrl ? window.setTimeout(() => ctrl.abort(), timeoutMs) : null;
  try {
    const body = {
      model: aiStatus.activeModel || aiConfig.model,
      stream: false,
      keep_alive: "30m",
      messages,
      options: { temperature: 0.45, num_ctx: 1536, num_predict: 620 },
    };
    if (jsonMode) body.format = "json";
    const res = await fetch(`${base}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      ...(ctrl ? { signal: ctrl.signal } : {}),
    });
    if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
    const data = await res.json();
    return (data.message && data.message.content) || data.response || "";
  } finally {
    if (timer) window.clearTimeout(timer);
  }
}

function decodeHtmlEntities(str) {
  return String(str || "")
    .replace(/&#0*39;|&#x0*27;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function expandDriverSearchTerm(text) {
  const lower = String(text || "").toLowerCase();
  if (lower.includes("jos verstappen")) return "Jos Verstappen";
  if (lower.includes("verstappen")) return "Max Verstappen";
  if (lower.includes("hamilton")) return "Lewis Hamilton";
  if (lower.includes("alonso")) return "Fernando Alonso";
  if (lower.includes("vettel")) return "Sebastian Vettel";
  if (lower.includes("ralf schumacher")) return "Ralf Schumacher";
  if (lower.includes("mick schumacher")) return "Mick Schumacher";
  if (lower.includes("schumacher")) return "Michael Schumacher";
  if (lower.includes("senna") && !lower.includes("bruno")) return "Ayrton Senna";
  if (lower.includes("massa")) return "Felipe Massa";
  if (lower.includes("rosberg") && !lower.includes("keke")) return "Nico Rosberg";
  if (lower.includes("raikkonen") || lower.includes("räikkönen")) return "Kimi Räikkönen";
  return text;
}

const CAREER_ERAS = {
  verstappen: {
    name: "Max Verstappen",
    team: "Red Bull Racing",
    span: "2015–2025",
    titlesLost: 4,
    seatOptions: [
      { id: "ricciardo", label: "Daniel Ricciardo stays Red Bull #1", sub: "Never leaves for Renault; leads the Newey era himself.", bonus: 94 },
      { id: "sainz", label: "Carlos Sainz promoted from Toro Rosso", sub: "Gets the 2016 Red Bull seat instead of Max.", bonus: 92 },
      { id: "gasly", label: "Pierre Gasly / Alex Albon step up", sub: "Red Bull relies on junior academy leaders.", bonus: 86 },
    ],
    seasons: [
      { year: 2016, realChamp: "Nico Rosberg", realTeam: "Mercedes", realRunner: "Lewis Hamilton", rivals: ["Nico Rosberg", "Lewis Hamilton", "Daniel Ricciardo"], note: "Max never takes the shock debut win in Spain; Ricciardo or Räikkönen inherits it." },
      { year: 2021, realChamp: "Max Verstappen", realTeam: "Red Bull Racing", realRunner: "Lewis Hamilton", rivals: ["Lewis Hamilton", "Valtteri Bottas", "Sergio Pérez"], note: "Title swings sharply toward Hamilton's 8th crown unless Red Bull's #1 matches him." },
      { year: 2022, realChamp: "Max Verstappen", realTeam: "Red Bull Racing", realRunner: "Charles Leclerc", rivals: ["Charles Leclerc", "Sergio Pérez", "George Russell"], note: "Ferrari's fast early F1-75 becomes a genuine season-long title favorite." },
      { year: 2023, realChamp: "Max Verstappen", realTeam: "Red Bull Racing", realRunner: "Sergio Pérez", rivals: ["Sergio Pérez", "Lewis Hamilton", "Fernando Alonso"], note: "Red Bull's dominant RB19 turns into a wide-open intra-team or rival fight." },
      { year: 2024, realChamp: "Max Verstappen", realTeam: "Red Bull Racing", realRunner: "Lando Norris", rivals: ["Lando Norris", "Charles Leclerc", "Oscar Piastri"], note: "McLaren's surge puts Norris & Piastri right at the top of the championship." },
      { year: 2025, realChamp: "Lando Norris", realTeam: "McLaren", realRunner: "Max Verstappen", rivals: ["Lando Norris", "Oscar Piastri", "Charles Leclerc"], note: "Without Max chasing from behind, McLaren fights internally for the trophy." },
    ],
  },
  hamilton: {
    name: "Lewis Hamilton",
    team: "McLaren / Mercedes",
    span: "2007–2025",
    titlesLost: 7,
    seatOptions: [
      { id: "rosberg", label: "Nico Rosberg leads Mercedes alone", sub: "Rosberg never retires in 2016 and hunts a dynasty.", bonus: 93 },
      { id: "alonso", label: "Fernando Alonso joins Mercedes", sub: "Huge hybrid-era chance after leaving Ferrari.", bonus: 95 },
      { id: "bottas", label: "Valtteri Bottas / Russell promoted early", sub: "Mercedes stays strong but faces closer Ferrari fights.", bonus: 89 },
    ],
    seasons: [
      { year: 2007, realChamp: "Kimi Räikkönen", realTeam: "Ferrari", realRunner: "Lewis Hamilton", rivals: ["Fernando Alonso", "Kimi Räikkönen", "Felipe Massa"], note: "No McLaren rookie split — Alonso takes clear #1 status against Ferrari." },
      { year: 2008, realChamp: "Lewis Hamilton", realTeam: "McLaren", realRunner: "Felipe Massa", rivals: ["Felipe Massa", "Kimi Räikkönen", "Robert Kubica"], note: "Felipe Massa wins Brazil and brings the title back to Ferrari." },
      { year: 2014, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Nico Rosberg", rivals: ["Nico Rosberg", "Daniel Ricciardo", "Valtteri Bottas"], note: "Mercedes dominance puts Rosberg firmly in pole position." },
      { year: 2015, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Nico Rosberg", rivals: ["Nico Rosberg", "Sebastian Vettel", "Kimi Räikkönen"], note: "Rosberg defends his crown with Ferrari's Vettel closest behind." },
      { year: 2016, realChamp: "Nico Rosberg", realTeam: "Mercedes", realRunner: "Lewis Hamilton", rivals: ["Nico Rosberg", "Daniel Ricciardo", "Sebastian Vettel"], note: "Rosberg cruises to another title without the intra-team war." },
      { year: 2017, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Sebastian Vettel", rivals: ["Sebastian Vettel", "Valtteri Bottas", "Kimi Räikkönen"], note: "Ferrari's SF70H becomes a massive favorite to end Maranello's drought." },
      { year: 2018, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Sebastian Vettel", rivals: ["Sebastian Vettel", "Kimi Räikkönen", "Max Verstappen"], note: "Vettel races without Hamilton hunting every mistake." },
      { year: 2019, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Valtteri Bottas", rivals: ["Valtteri Bottas", "Max Verstappen", "Charles Leclerc"], note: "Wide-open hybrid fight between Mercedes, Red Bull & Ferrari." },
      { year: 2020, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Valtteri Bottas", rivals: ["Valtteri Bottas", "Max Verstappen", "Sergio Pérez"], note: "Bottas chases his crown against a charging Verstappen." },
      { year: 2021, realChamp: "Max Verstappen", realTeam: "Red Bull Racing", realRunner: "Lewis Hamilton", rivals: ["Max Verstappen", "Valtteri Bottas", "Sergio Pérez"], note: "Red Bull takes the 2021 crown with far less resistance." },
    ],
  },
  vettel: {
    name: "Sebastian Vettel",
    team: "Red Bull Racing / Ferrari",
    span: "2007–2022",
    titlesLost: 4,
    seatOptions: [
      { id: "webber", label: "Mark Webber becomes Red Bull #1", sub: "Full team backing across the RB6–RB9 golden era.", bonus: 92 },
      { id: "ricciardo", label: "Daniel Ricciardo promoted early", sub: "Aussie duel inside Red Bull.", bonus: 91 },
      { id: "alonso", label: "No clear #1 — open rival war", sub: "Ferrari & McLaren split the 2010–2013 trophies.", bonus: 86 },
    ],
    seasons: [
      { year: 2010, realChamp: "Sebastian Vettel", realTeam: "Red Bull Racing", realRunner: "Fernando Alonso", rivals: ["Fernando Alonso", "Mark Webber", "Lewis Hamilton"], note: "Alonso vs Webber vs Hamilton goes down to Abu Dhabi." },
      { year: 2011, realChamp: "Sebastian Vettel", realTeam: "Red Bull Racing", realRunner: "Jenson Button", rivals: ["Mark Webber", "Jenson Button", "Fernando Alonso"], note: "Dominant RB7 still keeps Webber in the box seat." },
      { year: 2012, realChamp: "Sebastian Vettel", realTeam: "Red Bull Racing", realRunner: "Fernando Alonso", rivals: ["Fernando Alonso", "Kimi Räikkönen", "Lewis Hamilton"], note: "Alonso clinches his famous 2012 campaign with Ferrari." },
      { year: 2013, realChamp: "Sebastian Vettel", realTeam: "Red Bull Racing", realRunner: "Fernando Alonso", rivals: ["Mark Webber", "Fernando Alonso", "Kimi Räikkönen"], note: "Final V8 title swings between Webber and Alonso." },
      { year: 2017, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Sebastian Vettel", rivals: ["Lewis Hamilton", "Valtteri Bottas", "Kimi Räikkönen"], note: "Mercedes wins more comfortably without Ferrari's lead threat." },
      { year: 2018, realChamp: "Lewis Hamilton", realTeam: "Mercedes", realRunner: "Sebastian Vettel", rivals: ["Lewis Hamilton", "Kimi Räikkönen", "Max Verstappen"], note: "Ferrari leans on Räikkönen and Leclerc sooner." },
    ],
  },
  alonso: {
    name: "Fernando Alonso",
    team: "Renault / Ferrari",
    span: "2001–2025",
    titlesLost: 2,
    seatOptions: [
      { id: "fisichella", label: "Giancarlo Fisichella leads Renault", sub: "Consistent veteran inside the R25/R26.", bonus: 86 },
      { id: "webber", label: "Mark Webber joins Renault", sub: "Briatore signs Webber for 2005–2006.", bonus: 89 },
      { id: "kimi", label: "Rivals surge (Räikkönen / Schumacher)", sub: "McLaren & Ferrari sweep the mid-2000s.", bonus: 82 },
    ],
    seasons: [
      { year: 2005, realChamp: "Fernando Alonso", realTeam: "Renault", realRunner: "Kimi Räikkönen", rivals: ["Kimi Räikkönen", "Juan Pablo Montoya", "Michael Schumacher"], note: "McLaren's blistering MP4-20 hands Räikkönen his first crown." },
      { year: 2006, realChamp: "Fernando Alonso", realTeam: "Renault", realRunner: "Michael Schumacher", rivals: ["Michael Schumacher", "Felipe Massa", "Giancarlo Fisichella"], note: "Schumacher retires on top with an 8th World Championship." },
      { year: 2007, realChamp: "Kimi Räikkönen", realTeam: "Ferrari", realRunner: "Lewis Hamilton", rivals: ["Lewis Hamilton", "Kimi Räikkönen", "Felipe Massa"], note: "No Spygate/Alonso war — Hamilton wins the title as a rookie!" },
      { year: 2010, realChamp: "Sebastian Vettel", realTeam: "Red Bull Racing", realRunner: "Fernando Alonso", rivals: ["Sebastian Vettel", "Mark Webber", "Lewis Hamilton"], note: "Red Bull locks out the 2010 championship easily." },
      { year: 2012, realChamp: "Sebastian Vettel", realTeam: "Red Bull Racing", realRunner: "Fernando Alonso", rivals: ["Sebastian Vettel", "Kimi Räikkönen", "Lewis Hamilton"], note: "Vettel cruises to the 2012 title weeks before Interlagos." },
    ],
  },
  schumacher: {
    name: "Michael Schumacher",
    team: "Benetton / Ferrari",
    span: "1991–2012",
    titlesLost: 7,
    seatOptions: [
      { id: "barrichello", label: "Rubens Barrichello leads Ferrari", sub: "Years of number-two pacing turn into #1 glory.", bonus: 92 },
      { id: "hakkinen", label: "Mika Häkkinen stays dominant", sub: "McLaren & Williams own the 1990s/early 2000s.", bonus: 86 },
      { id: "montoya", label: "Open era: Hill, Räikkönen & Montoya", sub: "Titles scatter across four different teams.", bonus: 83 },
    ],
    seasons: [
      { year: 1994, realChamp: "Michael Schumacher", realTeam: "Benetton", realRunner: "Damon Hill", rivals: ["Damon Hill", "Gerhard Berger", "Mika Häkkinen"], note: "Damon Hill claims the emotional 1994 crown for Williams." },
      { year: 1995, realChamp: "Michael Schumacher", realTeam: "Benetton", realRunner: "Damon Hill", rivals: ["Damon Hill", "David Coulthard", "Johnny Herbert"], note: "Back-to-back titles for Damon Hill and Williams." },
      { year: 2000, realChamp: "Michael Schumacher", realTeam: "Ferrari", realRunner: "Mika Häkkinen", rivals: ["Mika Häkkinen", "David Coulthard", "Rubens Barrichello"], note: "Häkkinen completes a historic McLaren three-peat." },
      { year: 2001, realChamp: "Michael Schumacher", realTeam: "Ferrari", realRunner: "David Coulthard", rivals: ["David Coulthard", "Rubens Barrichello", "Ralf Schumacher"], note: "Coulthard vs Barrichello replaces Ferrari dominance." },
      { year: 2002, realChamp: "Michael Schumacher", realTeam: "Ferrari", realRunner: "Rubens Barrichello", rivals: ["Rubens Barrichello", "Juan Pablo Montoya", "Ralf Schumacher"], note: "Barrichello wins comfortably in the F2002 rocketship." },
      { year: 2003, realChamp: "Michael Schumacher", realTeam: "Ferrari", realRunner: "Kimi Räikkönen", rivals: ["Kimi Räikkönen", "Juan Pablo Montoya", "Rubens Barrichello"], note: "Räikkönen captures his first crown four years early." },
      { year: 2004, realChamp: "Michael Schumacher", realTeam: "Ferrari", realRunner: "Rubens Barrichello", rivals: ["Rubens Barrichello", "Jenson Button", "Fernando Alonso"], note: "Barrichello dominates F2004 while Button emerges P2." },
    ],
  },
};

function findCareerRemovalKey(question) {
  const lower = String(question || "").toLowerCase();
  if (lower.includes("verstappen") && !lower.includes("jos")) return "verstappen";
  if (lower.includes("hamilton")) return "hamilton";
  if (lower.includes("vettel")) return "vettel";
  if (lower.includes("alonso")) return "alonso";
  if (lower.includes("schumacher") && !lower.includes("ralf") && !lower.includes("mick")) return "schumacher";
  return null;
}

function detectBackmarkerIntent(question) {
  const lower = String(question || "").toLowerCase();
  const badWord = "(?:shit|shitty|shitbox|ass|cooked|crap|crappy|trash|rubbish|garbage|bad|worst|weak|weakest|slow|slowest|slowbox|tractor|poverty|brick|dog|backmarker|bottom|bottom-tier|terrible|awful|poor|underdog|worst-performing)";
  const teamWord = "(?:f1\\s+)?(?:team|car|seat|outfit|squad|constructor|machine|ride|chassis)";
  return new RegExp(`\\b${badWord}\\b[^.?!]{0,20}\\b${teamWord}\\b`, "i").test(lower)
    || /\b(backmarker|shitbox|slowbox|tractor)\b/i.test(lower);
}

// Complete real full-season grids (EXACTLY 2 race drivers per team!)
const FULL_SEASON_GRIDS = {
  "2007": {
    rounds: 17,
    teams: [
      { team: "Ferrari", carPower: 95, realPts: 204, drivers: ["Kimi Räikkönen", "Felipe Massa"] },
      { team: "McLaren", carPower: 94, realPts: 218, drivers: ["Lewis Hamilton", "Fernando Alonso"] },
      { team: "BMW Sauber", carPower: 83, realPts: 101, drivers: ["Nick Heidfeld", "Robert Kubica"] },
      { team: "Renault", carPower: 75, realPts: 51, drivers: ["Giancarlo Fisichella", "Heikki Kovalainen"] },
      { team: "Williams", carPower: 71, realPts: 33, drivers: ["Nico Rosberg", "Alexander Wurz"] },
      { team: "Red Bull Racing", carPower: 68, realPts: 24, drivers: ["David Coulthard", "Mark Webber"] },
      { team: "Toyota", carPower: 64, realPts: 13, drivers: ["Ralf Schumacher", "Jarno Trulli"] },
      { team: "Toro Rosso", carPower: 58, realPts: 8, drivers: ["Vitantonio Liuzzi", "Scott Speed"] },
      { team: "Honda", carPower: 55, realPts: 6, drivers: ["Jenson Button", "Rubens Barrichello"] },
      { team: "Super Aguri", carPower: 50, realPts: 4, drivers: ["Takuma Sato", "Anthony Davidson"] },
      { team: "Spyker", carPower: 38, realPts: 1, drivers: ["Adrian Sutil", "Christijan Albers"] },
    ],
  },
  "2008": {
    rounds: 18,
    teams: [
      { team: "Ferrari", carPower: 95, realPts: 172, drivers: ["Felipe Massa", "Kimi Räikkönen"] },
      { team: "McLaren", carPower: 94, realPts: 151, drivers: ["Lewis Hamilton", "Heikki Kovalainen"] },
      { team: "BMW Sauber", carPower: 88, realPts: 135, drivers: ["Robert Kubica", "Nick Heidfeld"] },
      { team: "Renault", carPower: 79, realPts: 80, drivers: ["Fernando Alonso", "Nelson Piquet Jr."] },
      { team: "Toyota", carPower: 74, realPts: 56, drivers: ["Jarno Trulli", "Timo Glock"] },
      { team: "Toro Rosso", carPower: 71, realPts: 39, drivers: ["Sebastian Vettel", "Sébastien Bourdais"] },
      { team: "Red Bull Racing", carPower: 69, realPts: 29, drivers: ["Mark Webber", "David Coulthard"] },
      { team: "Williams", carPower: 66, realPts: 26, drivers: ["Nico Rosberg", "Kazuki Nakajima"] },
      { team: "Honda", carPower: 58, realPts: 14, drivers: ["Jenson Button", "Rubens Barrichello"] },
      { team: "Force India", carPower: 39, realPts: 0, drivers: ["Adrian Sutil", "Giancarlo Fisichella"] },
    ],
  },
  "2010": {
    rounds: 19,
    teams: [
      { team: "Red Bull Racing", carPower: 96, realPts: 498, drivers: ["Sebastian Vettel", "Mark Webber"] },
      { team: "McLaren", carPower: 93, realPts: 454, drivers: ["Lewis Hamilton", "Jenson Button"] },
      { team: "Ferrari", carPower: 91, realPts: 396, drivers: ["Fernando Alonso", "Felipe Massa"] },
      { team: "Mercedes GP", carPower: 80, realPts: 214, drivers: ["Nico Rosberg", "Michael Schumacher"] },
      { team: "Renault", carPower: 77, realPts: 163, drivers: ["Robert Kubica", "Vitaly Petrov"] },
      { team: "Williams", carPower: 68, realPts: 69, drivers: ["Rubens Barrichello", "Nico Hülkenberg"] },
      { team: "Force India", carPower: 68, realPts: 68, drivers: ["Adrian Sutil", "Vitantonio Liuzzi"] },
      { team: "Sauber", carPower: 63, realPts: 44, drivers: ["Kamui Kobayashi", "Nick Heidfeld"] },
      { team: "Toro Rosso", carPower: 56, realPts: 13, drivers: ["Sébastien Buemi", "Jaime Alguersuari"] },
      { team: "Lotus Racing", carPower: 42, realPts: 0, drivers: ["Jarno Trulli", "Heikki Kovalainen"] },
      { team: "Virgin Racing", carPower: 38, realPts: 0, drivers: ["Timo Glock", "Lucas di Grassi"] },
      { team: "HRT", carPower: 33, realPts: 0, drivers: ["Bruno Senna", "Karun Chandhok"] },
    ],
  },
  "2012": {
    rounds: 20,
    teams: [
      { team: "Red Bull Racing", carPower: 95, realPts: 460, drivers: ["Sebastian Vettel", "Mark Webber"] },
      { team: "McLaren", carPower: 93, realPts: 378, drivers: ["Lewis Hamilton", "Jenson Button"] },
      { team: "Ferrari", carPower: 90, realPts: 400, drivers: ["Fernando Alonso", "Felipe Massa"] },
      { team: "Lotus", carPower: 87, realPts: 303, drivers: ["Kimi Räikkönen", "Romain Grosjean"] },
      { team: "Mercedes", carPower: 80, realPts: 142, drivers: ["Nico Rosberg", "Michael Schumacher"] },
      { team: "Sauber", carPower: 77, realPts: 126, drivers: ["Sergio Pérez", "Kamui Kobayashi"] },
      { team: "Force India", carPower: 75, realPts: 109, drivers: ["Paul di Resta", "Nico Hülkenberg"] },
      { team: "Williams", carPower: 72, realPts: 76, drivers: ["Pastor Maldonado", "Bruno Senna"] },
      { team: "Toro Rosso", carPower: 62, realPts: 26, drivers: ["Daniel Ricciardo", "Jean-Éric Vergne"] },
      { team: "Caterham", carPower: 48, realPts: 0, drivers: ["Heikki Kovalainen", "Vitaly Petrov"] },
      { team: "Marussia", carPower: 43, realPts: 0, drivers: ["Timo Glock", "Charles Pic"] },
      { team: "HRT", carPower: 34, realPts: 0, drivers: ["Pedro de la Rosa", "Narain Karthikeyan"] },
    ],
  },
  "2021": {
    rounds: 22,
    teams: [
      { team: "Mercedes", carPower: 96, realPts: 613.5, drivers: ["Lewis Hamilton", "Valtteri Bottas"] },
      { team: "Red Bull Racing", carPower: 95, realPts: 585.5, drivers: ["Max Verstappen", "Sergio Pérez"] },
      { team: "Ferrari", carPower: 84, realPts: 323.5, drivers: ["Charles Leclerc", "Carlos Sainz"] },
      { team: "McLaren", carPower: 83, realPts: 275, drivers: ["Lando Norris", "Daniel Ricciardo"] },
      { team: "Alpine", carPower: 75, realPts: 155, drivers: ["Fernando Alonso", "Esteban Ocon"] },
      { team: "AlphaTauri", carPower: 74, realPts: 142, drivers: ["Pierre Gasly", "Yuki Tsunoda"] },
      { team: "Aston Martin", carPower: 68, realPts: 77, drivers: ["Sebastian Vettel", "Lance Stroll"] },
      { team: "Williams", carPower: 57, realPts: 23, drivers: ["George Russell", "Nicholas Latifi"] },
      { team: "Alfa Romeo", carPower: 54, realPts: 13, drivers: ["Kimi Räikkönen", "Antonio Giovinazzi"] },
      { team: "Haas", carPower: 35, realPts: 0, drivers: ["Mick Schumacher", "Nikita Mazepin"] },
    ],
  },
};

function computeDerivedCarPower(teamPts, maxTeamPts) {
  const pts = Math.max(0, Number(teamPts) || 0);
  const maxP = Math.max(1, Number(maxTeamPts) || 1);
  if (pts === 0) return 40;
  return Math.round((46 + Math.pow(pts / maxP, 0.48) * 47) * 10) / 10;
}

function getVerifiedDriverPoints(year, driverName) {
  const fb = OFFLINE_STANDINGS_FALLBACK[String(year)];
  if (fb) {
    const hit = fb.find((d) => d.driver === driverName);
    if (hit && typeof hit.points === "number") return { points: hit.points, wins: hit.wins || 0 };
  }
  if (String(year) === "2012" && typeof REAL_2012_STANDINGS !== "undefined") {
    const hit = REAL_2012_STANDINGS.find((d) => d.driver === driverName);
    if (hit && typeof hit.points === "number") return { points: hit.points, wins: hit.wins || 0 };
  }
  return null;
}

function expandFullSeasonStandings(year) {
  const g = FULL_SEASON_GRIDS[year];
  if (!g) return null;
  // Derive car power from real constructor totals — NOT hand-picked magic constants!
  const maxTeamPts = Math.max(1, ...g.teams.map((t) => Number(t.realPts) || 0));
  const rows = [];
  let pos = 1;
  g.teams.forEach((t) => {
    const derivedPower = computeDerivedCarPower(t.realPts, maxTeamPts);
    const dPtsList = t.drivers.map((d) => getVerifiedDriverPoints(year, d));
    const bothVerified = dPtsList.length === 2 && dPtsList[0] && dPtsList[1];
    const teamSum = bothVerified ? Math.max(1, dPtsList[0].points + dPtsList[1].points) : 0;
    t.drivers.forEach((driver, idx) => {
      const realD = dPtsList[idx];
      // General observed teammate-share offset (never hardcoded per driver/year!)
      let teammateGap = 0;
      if (bothVerified && teamSum >= 10) {
        const mateD = dPtsList[1 - idx];
        teammateGap = Math.max(-4.5, Math.min(4.5, ((realD.points - mateD.points) / teamSum) * 6.0));
      }
      rows.push({
        pos: pos++,
        driver,
        team: t.team,
        // NEVER assign teamPts / 2! Use real per-driver points or null ("not available").
        points: realD ? realD.points : null,
        wins: realD ? realD.wins : null,
        carPower: derivedPower,
        teammateGap: Math.round(teammateGap * 100) / 100,
        teamRealPts: t.realPts,
      });
    });
  });
  return rows;
}

const WORD_TO_NUM = {
  fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, "twenty-one": 21, "twenty-two": 22, "twenty-three": 23, "twenty-four": 24,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, eight: 8, nine: 9, seven: 7,
};

async function resolveSeasonRoundCountFromWiki(year) {
  try {
    const title = `${year}_Formula_One_World_Championship`;
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
    if (!res.ok) return null;
    const data = await res.json();
    const txt = String(data.extract || "").toLowerCase();
    const dig = txt.match(/\b(\d{1,2})\s*(?:events|races|grands?\s+prix|rounds)\b/);
    if (dig) return Number(dig[1]);
    const wd = txt.match(/\b(twenty-[a-z]+|twenty|nineteen|eighteen|seventeen|sixteen|fifteen|fourteen|thirteen|twelve|eleven|ten|nine|eight|seven)\s*(?:events|races|grands?\s+prix|rounds)\b/);
    if (wd && WORD_TO_NUM[wd[1]]) return WORD_TO_NUM[wd[1]];
  } catch (_) {}
  return null;
}

function classifyWhatIfQuestion(question) {
  const lower = String(question || "").toLowerCase();
  const hasExplicitYear = /\b(19[5-9]\d|20[0-2]\d)\b/.test(lower);
  if (/(never existed|never raced|never entered|no longer|without\s+[a-z]+)/.test(lower)) {
    if (!hasExplicitYear && findCareerRemovalKey(question)) return "career_removal";
    return "removal";
  }
  if (/(stayed at|stayed with|stays at|never left|did not leave|didn't leave|never retired|did not retire|didn't retire|never joined|did not join|didn't join|kept his seat|kept her seat|kept their seat)/.test(lower)) {
    return "stay_keep_seat";
  }
  if (/(retired early|quit f1|left f1)/.test(lower)) {
    if (!hasExplicitYear && findCareerRemovalKey(question)) return "career_removal";
    return "removal";
  }
  if (detectBackmarkerIntent(question)) {
    return "backmarker_move";
  }
  if (/(refuel|points system|budget cap|salary cap|\bv10\b|\bv8\b|\bv12\b|drs\b|ground effect|no pit stop|mandatory pit|tyre war|sprint race|knockout quali|halo\b|ban\b|banned|rules?)/.test(lower)) {
    return "rule";
  }
  if (/(crash|collision|puncture|engine failure|alternator|gearbox|penalty|disqualif|safety car|red flag|spygate|crashgate|mistake|blunder|pit stop|lap 1)/.test(lower)) {
    return "incident";
  }
  if (/(joined|signed|moved to|drove for|drive for|raced for|started (?:on|at|with|for|in)|debuted (?:on|at|with|for|in)|went to|swapped|transferred|\bat\s+(red bull|ferrari|mercedes|mclaren|brawn|renault|williams|alpine|lotus|spyker|super aguri|toro rosso|alphatauri|force india|haas|sauber|hrt|marussia|caterham|manor|alfa|aston|minardi|jordan|benetton|toyota|honda|bmw|bar|tyrrell|brabham|prost|jaguar))/.test(lower)) {
    return "move";
  }
  if (/(won|champion|title|championship|beat\b|finish(?:ed|es)?\s+(?:p?\d|\d+(?:st|nd|rd|th)))/.test(lower)) {
    return "title";
  }
  return "unknown";
}

const CALENDAR_2007 = [
  { round: 1, gp: "Australian GP", country: "Australia", circuit: "Melbourne", date: "Sunday, 18 March 2007", laps: 58, lengthKm: 5.303, baseLap: 85.2, type: "street" },
  { round: 2, gp: "Malaysian GP", country: "Malaysia", circuit: "Sepang", date: "Sunday, 8 April 2007", laps: 56, lengthKm: 5.543, baseLap: 96.7, type: "high", wetChance: 0.3 },
  { round: 3, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Sunday, 15 April 2007", laps: 57, lengthKm: 5.412, baseLap: 94.1, type: "mixed" },
  { round: 4, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 13 May 2007", laps: 65, lengthKm: 4.655, baseLap: 82.7, type: "high" },
  { round: 5, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 27 May 2007", laps: 78, lengthKm: 3.340, baseLap: 75.3, type: "street" },
  { round: 6, gp: "Canadian GP", country: "Canada", circuit: "Montreal", date: "Sunday, 10 June 2007", laps: 70, lengthKm: 4.361, baseLap: 76.4, type: "power" },
  { round: 7, gp: "United States GP", country: "USA", circuit: "Indianapolis", date: "Sunday, 17 June 2007", laps: 73, lengthKm: 4.192, baseLap: 73.1, type: "power" },
  { round: 8, gp: "French GP", country: "France", circuit: "Magny-Cours", date: "Sunday, 1 July 2007", laps: 70, lengthKm: 4.411, baseLap: 76.1, type: "high" },
  { round: 9, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 8 July 2007", laps: 59, lengthKm: 5.141, baseLap: 80.6, type: "high" },
  { round: 10, gp: "European GP", country: "Germany", circuit: "Nürburgring", date: "Sunday, 22 July 2007", laps: 60, lengthKm: 5.148, baseLap: 92.8, type: "mixed", wetChance: 0.9 },
  { round: 11, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 5 August 2007", laps: 70, lengthKm: 4.381, baseLap: 80.1, type: "high" },
  { round: 12, gp: "Turkish GP", country: "Turkey", circuit: "Istanbul Park", date: "Sunday, 26 August 2007", laps: 58, lengthKm: 5.338, baseLap: 87.3, type: "high" },
  { round: 13, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 9 September 2007", laps: 53, lengthKm: 5.793, baseLap: 82.9, type: "power" },
  { round: 14, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 16 September 2007", laps: 44, lengthKm: 7.004, baseLap: 108.0, type: "power" },
  { round: 15, gp: "Japanese GP", country: "Japan", circuit: "Fuji", date: "Sunday, 30 September 2007", laps: 67, lengthKm: 4.563, baseLap: 88.2, type: "mixed", wetChance: 0.95 },
  { round: 16, gp: "Chinese GP", country: "China", circuit: "Shanghai", date: "Sunday, 7 October 2007", laps: 56, lengthKm: 5.451, baseLap: 97.5, type: "mixed", wetChance: 0.8 },
  { round: 17, gp: "Brazilian GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 21 October 2007", laps: 71, lengthKm: 4.309, baseLap: 72.4, type: "mixed" },
];

const CALENDAR_2008 = [
  { round: 1, gp: "Australian GP", country: "Australia", circuit: "Melbourne", date: "Sunday, 16 March 2008", laps: 58, lengthKm: 5.303, baseLap: 87.4, type: "street" },
  { round: 2, gp: "Malaysian GP", country: "Malaysia", circuit: "Sepang", date: "Sunday, 23 March 2008", laps: 56, lengthKm: 5.543, baseLap: 95.5, type: "high" },
  { round: 3, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Sunday, 6 April 2008", laps: 57, lengthKm: 5.412, baseLap: 93.2, type: "mixed" },
  { round: 4, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 27 April 2008", laps: 66, lengthKm: 4.655, baseLap: 81.7, type: "high" },
  { round: 5, gp: "Turkish GP", country: "Turkey", circuit: "Istanbul Park", date: "Sunday, 11 May 2008", laps: 58, lengthKm: 5.338, baseLap: 86.5, type: "high" },
  { round: 6, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 25 May 2008", laps: 76, lengthKm: 3.340, baseLap: 76.7, type: "street", wetChance: 0.9 },
  { round: 7, gp: "Canadian GP", country: "Canada", circuit: "Montreal", date: "Sunday, 8 June 2008", laps: 70, lengthKm: 4.361, baseLap: 77.4, type: "power" },
  { round: 8, gp: "French GP", country: "France", circuit: "Magny-Cours", date: "Sunday, 22 June 2008", laps: 70, lengthKm: 4.411, baseLap: 76.6, type: "high" },
  { round: 9, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 6 July 2008", laps: 60, lengthKm: 5.141, baseLap: 92.2, type: "high", wetChance: 0.95 },
  { round: 10, gp: "German GP", country: "Germany", circuit: "Hockenheim", date: "Sunday, 20 July 2008", laps: 67, lengthKm: 4.574, baseLap: 76.0, type: "mixed" },
  { round: 11, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 3 August 2008", laps: 70, lengthKm: 4.381, baseLap: 81.2, type: "high" },
  { round: 12, gp: "European GP", country: "Spain", circuit: "Valencia", date: "Sunday, 24 August 2008", laps: 57, lengthKm: 5.419, baseLap: 98.7, type: "street" },
  { round: 13, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 7 September 2008", laps: 44, lengthKm: 7.004, baseLap: 107.9, type: "power", wetChance: 0.8 },
  { round: 14, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 14 September 2008", laps: 53, lengthKm: 5.793, baseLap: 88.0, type: "power", wetChance: 0.95 },
  { round: 15, gp: "Singapore GP", country: "Singapore", circuit: "Marina Bay", date: "Sunday, 28 September 2008", laps: 61, lengthKm: 5.067, baseLap: 105.6, type: "street" },
  { round: 16, gp: "Japanese GP", country: "Japan", circuit: "Fuji", date: "Sunday, 12 October 2008", laps: 67, lengthKm: 4.563, baseLap: 78.4, type: "mixed" },
  { round: 17, gp: "Chinese GP", country: "China", circuit: "Shanghai", date: "Sunday, 19 October 2008", laps: 56, lengthKm: 5.451, baseLap: 96.3, type: "mixed" },
  { round: 18, gp: "Brazilian GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 2 November 2008", laps: 71, lengthKm: 4.309, baseLap: 73.7, type: "mixed", wetChance: 0.85 },
];

// Real weaker/backmarker teams per season (used when no team is named!)
const SEASON_WEAKER_TEAMS = {
  "2007": [
    { team: "Spyker", carPower: 40, reason: "Finished P10 in 2007 Constructors (1 pt) — true backmarker." },
    { team: "Super Aguri", carPower: 48, reason: "Customer Honda squad (4 pts) — scrapped for rare top-10s." },
    { team: "Toro Rosso", carPower: 54, reason: "Red Bull junior team (8 pts) — strong only in wet chaos." },
    { team: "Honda", carPower: 56, reason: "Struggled badly in 2007 (6 pts) with an unstable chassis." },
  ],
  "2008": [
    { team: "Force India", carPower: 42, reason: "Finished P10 in 2008 Constructors (0 pts) — slowest car." },
    { team: "Honda", carPower: 52, reason: "Struggled near the rear (14 pts) before 2009's Brawn miracle." },
    { team: "Williams", carPower: 62, reason: "Lower-midfield runner in 2008 (26 pts)." },
    { team: "Toro Rosso", carPower: 64, reason: "Small junior team boosted late by Vettel's Monza form." },
  ],
  "2009": [
    { team: "Toro Rosso", carPower: 52, reason: "Finished P10 in 2009 Constructors (8 pts)." },
    { team: "Force India", carPower: 58, reason: "Early backmarker that found low-drag pace late (13 pts)." },
    { team: "BMW Sauber", carPower: 65, reason: "Dropped sharply down the order in 2009 (36 pts)." },
    { team: "Williams", carPower: 67, reason: "Solid midfield runner (34.5 pts)." },
  ],
  "2010": [
    { team: "HRT", carPower: 34, reason: "Debut backmarker team (0 pts) — seconds off the pace." },
    { team: "Virgin Racing", carPower: 38, reason: "New CFD-only entrant (0 pts) plagued by reliability." },
    { team: "Lotus Racing", carPower: 44, reason: "Best of the 2010 new teams (0 pts)." },
    { team: "Toro Rosso", carPower: 58, reason: "Lower-midfield car (13 pts)." },
  ],
  "2012": [
    { team: "HRT", carPower: 34, reason: "Last in 2012 Constructors (0 pts) — folded after Brazil." },
    { team: "Marussia", carPower: 38, reason: "Backmarker team (0 pts), no KERS." },
    { team: "Caterham", carPower: 44, reason: "Struggled in P19–P22 all season (0 pts)." },
    { team: "Toro Rosso", carPower: 58, reason: "Lower midfield runner (26 pts)." },
  ],
  "2016": [
    { team: "Manor", carPower: 40, reason: "Last in 2016 Constructors (1 pt)." },
    { team: "Sauber", carPower: 46, reason: "Underfunded backmarker (2 pts)." },
    { team: "Renault", carPower: 54, reason: "Rebuilding works team (8 pts)." },
    { team: "Haas", carPower: 60, reason: "Debut American squad (29 pts)." },
  ],
  "2018": [
    { team: "Williams", carPower: 42, reason: "Finished P10 in 2018 Constructors (7 pts)." },
    { team: "Toro Rosso", carPower: 56, reason: "First year of Honda rebuild (33 pts)." },
    { team: "Sauber", carPower: 58, reason: "Rebuilding midfield team (48 pts)." },
    { team: "McLaren", carPower: 62, reason: "First year on Renault power (62 pts)." },
  ],
  "2021": [
    { team: "Haas", carPower: 36, reason: "Last in 2021 Constructors (0 pts) — undeveloped 2020 chassis." },
    { team: "Alfa Romeo", carPower: 52, reason: "Finished P9 (13 pts)." },
    { team: "Williams", carPower: 54, reason: "Finished P8 (23 pts) — improving backmarker." },
    { team: "Aston Martin", carPower: 66, reason: "Lower-midfield runner (77 pts)." },
  ],
  "2022": [
    { team: "Williams", carPower: 46, reason: "Finished P10 (8 pts)." },
    { team: "AlphaTauri", carPower: 56, reason: "Finished P9 (35 pts)." },
    { team: "Haas", carPower: 58, reason: "Finished P8 (37 pts)." },
    { team: "Aston Martin", carPower: 62, reason: "Finished P7 (55 pts)." },
  ],
  "2023": [
    { team: "Haas", carPower: 46, reason: "Finished P10 (12 pts) — heavy tyre deg." },
    { team: "Alfa Romeo", carPower: 50, reason: "Finished P9 (16 pts)." },
    { team: "AlphaTauri", carPower: 56, reason: "Finished P8 (25 pts)." },
    { team: "Williams", carPower: 58, reason: "Finished P7 (28 pts) — straight-line specialist." },
  ],
  "2024": [
    { team: "Sauber", carPower: 42, reason: "Finished P10 (4 pts) — slowest 2024 car." },
    { team: "Williams", carPower: 54, reason: "Finished P9 (17 pts)." },
    { team: "RB", carPower: 60, reason: "Finished P8 (46 pts)." },
    { team: "Alpine", carPower: 62, reason: "Slow start, salvaged P6 late (65 pts)." },
  ],
};

// Realistically AVAILABLE reserve/test/free-agent replacements for vacated seats
const SEAT_REPLACEMENTS = {
  "1990": {
    McLaren: [
      { driver: "Jonathan Palmer", reason: "Official 1990 McLaren test driver (retired from racing after 1989; no 1990 race seat)." },
    ],
    Ferrari: [
      { driver: "Gianni Morbidelli", reason: "Ferrari test driver in 1990 (no full-time race seat)." },
      { driver: "Nicola Larini", reason: "Italian free agent / Ligier-linked reserve." },
    ],
  },
  "2007": {
    McLaren: [
      { driver: "Pedro de la Rosa", reason: "Actual 2007 McLaren official test & reserve driver (no race seat)." },
      { driver: "Gary Paffett", reason: "Actual 2007 McLaren development driver (no race seat)." },
      { driver: "Christian Klien", reason: "Honda test driver / ex-Red Bull free agent (no race seat)." },
    ],
    Ferrari: [
      { driver: "Luca Badoer", reason: "Long-time Ferrari official test driver (no race seat)." },
      { driver: "Marc Gené", reason: "Official 2007 Ferrari reserve driver (no race seat)." },
    ],
    Toyota: [
      { driver: "Franck Montagny", reason: "Actual 2007 Toyota official test & reserve driver (no race seat)." },
      { driver: "Kohei Hirate", reason: "Toyota Young Drivers Programme tester (no race seat)." },
      { driver: "Kamui Kobayashi", reason: "Toyota junior tester in 2007 (no race seat)." },
    ],
    Spyker: [
      { driver: "Giedo van der Garde", reason: "2007 Spyker test driver (no race seat)." },
      { driver: "Adrián Vallés", reason: "2007 Spyker test driver (no race seat)." },
    ],
    Renault: [
      { driver: "Nelson Piquet Jr.", reason: "Actual 2007 Renault official test driver (no race seat)." },
      { driver: "Ricardo Zonta", reason: "Actual 2007 Renault test driver (no race seat)." },
    ],
  },
  "2008": {
    "Toro Rosso": [
      { driver: "Sébastien Buemi", reason: "Actual 2008 Red Bull test driver (no race seat)." },
      { driver: "Vitantonio Liuzzi", reason: "Ex-Toro Rosso racer & 2008 Force India test driver (no race seat)." },
      { driver: "Takuma Sato", reason: "Tested for Toro Rosso in 2008 after Super Aguri folded (no race seat)." },
    ],
    McLaren: [
      { driver: "Pedro de la Rosa", reason: "Actual 2008 McLaren official reserve driver (no race seat)." },
      { driver: "Gary Paffett", reason: "McLaren simulator & test driver (no race seat)." },
    ],
    Ferrari: [
      { driver: "Luca Badoer", reason: "Official 2008 Ferrari test driver (no race seat)." },
      { driver: "Marc Gené", reason: "Official 2008 Ferrari reserve driver (no race seat)." },
    ],
  },
  "2010": {
    Ferrari: [
      { driver: "Kimi Räikkönen", reason: "Stays at Ferrari — his contract was ended early in real life to make room for Alonso.", stays: true },
      { driver: "Giancarlo Fisichella", reason: "Actual 2010 Ferrari official reserve driver (no race seat)." },
      { driver: "Luca Badoer", reason: "Actual 2010 Ferrari test driver (no race seat)." },
    ],
    "Red Bull Racing": [
      { driver: "Daniel Ricciardo", reason: "2010 Red Bull reserve & junior driver (no race seat)." },
      { driver: "Brendon Hartley", reason: "2010 Red Bull junior reserve (no race seat)." },
    ],
  },
  "2012": {
    Ferrari: [
      { driver: "Jules Bianchi", reason: "Actual 2012 Ferrari Driver Academy reserve (no race seat)." },
      { driver: "Giancarlo Fisichella", reason: "Actual 2012 Ferrari GT & reserve driver (no race seat)." },
      { driver: "Marc Gené", reason: "Actual 2012 Ferrari test driver (no race seat)." },
      { driver: "Adrian Sutil", reason: "2012 free agent without a race seat." },
    ],
    "Red Bull Racing": [
      { driver: "Sébastien Buemi", reason: "Actual 2012 Red Bull official reserve driver (no race seat)." },
      { driver: "Jaime Alguersuari", reason: "2012 free agent / ex-Toro Rosso driver (no race seat)." },
    ],
  },
  "2013": {
    Mercedes: [
      { driver: "Michael Schumacher", reason: "Assumption: Michael Schumacher delays his retirement to take the 2013 Mercedes seat (he retired after 2012 in real life).", stays: false },
      { driver: "Sam Bird", reason: "2013 Mercedes official reserve & simulator driver (no race seat)." },
      { driver: "Brendon Hartley", reason: "2013 Mercedes simulator driver (no race seat)." },
    ],
    McLaren: [
      { driver: "Gary Paffett", reason: "2013 McLaren official reserve driver (no race seat)." },
      { driver: "Oliver Turvey", reason: "2013 McLaren test driver (no race seat)." },
      { driver: "Heikki Kovalainen", reason: "2013 free agent without a full-time seat." },
    ],
  },
  "2021": {
    "Red Bull Racing": [
      { driver: "Alex Albon", reason: "Actual 2021 Red Bull reserve & 2020 race driver (no race seat)." },
      { driver: "Nico Hülkenberg", reason: "2021 free agent & Aston Martin reserve (no race seat)." },
      { driver: "Daniil Kvyat", reason: "2021 Alpine reserve & ex-Red Bull driver (no race seat)." },
    ],
    Mercedes: [
      { driver: "Nyck de Vries", reason: "Actual 2021 Mercedes official reserve driver (no race seat)." },
      { driver: "Stoffel Vandoorne", reason: "Actual 2021 Mercedes official reserve driver (no race seat)." },
      { driver: "Nico Hülkenberg", reason: "Available 2021 free-agent super-sub (no race seat)." },
    ],
    McLaren: [
      { driver: "Nyck de Vries", reason: "Mercedes-linked 2021 reserve driver (no race seat)." },
      { driver: "Stoffel Vandoorne", reason: "Ex-McLaren driver & 2021 reserve (no race seat)." },
      { driver: "Nico Hülkenberg", reason: "Available 2021 free agent (no race seat)." },
    ],
  },
};

const CALENDAR_2021 = [
  { round: 1, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Sunday, 28 March 2021", laps: 56, lengthKm: 5.412, baseLap: 92.1, type: "mixed" },
  { round: 2, gp: "Emilia Romagna GP", country: "Italy", circuit: "Imola", date: "Sunday, 18 April 2021", laps: 63, lengthKm: 4.909, baseLap: 76.7, type: "mixed", wetChance: 0.7 },
  { round: 3, gp: "Portuguese GP", country: "Portugal", circuit: "Portimão", date: "Sunday, 2 May 2021", laps: 66, lengthKm: 4.653, baseLap: 79.9, type: "high" },
  { round: 4, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 9 May 2021", laps: 66, lengthKm: 4.675, baseLap: 78.1, type: "high" },
  { round: 5, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 23 May 2021", laps: 78, lengthKm: 3.337, baseLap: 72.9, type: "street" },
  { round: 6, gp: "Azerbaijan GP", country: "Azerbaijan", circuit: "Baku", date: "Sunday, 6 June 2021", laps: 51, lengthKm: 6.003, baseLap: 104.5, type: "street" },
  { round: 7, gp: "French GP", country: "France", circuit: "Paul Ricard", date: "Sunday, 20 June 2021", laps: 53, lengthKm: 5.842, baseLap: 96.4, type: "mixed" },
  { round: 8, gp: "Styrian GP", country: "Austria", circuit: "Red Bull Ring", date: "Sunday, 27 June 2021", laps: 71, lengthKm: 4.318, baseLap: 67.1, type: "power" },
  { round: 9, gp: "Austrian GP", country: "Austria", circuit: "Red Bull Ring", date: "Sunday, 4 July 2021", laps: 71, lengthKm: 4.318, baseLap: 66.2, type: "power" },
  { round: 10, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 18 July 2021", laps: 52, lengthKm: 5.891, baseLap: 88.6, type: "high" },
  { round: 11, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 1 August 2021", laps: 70, lengthKm: 4.381, baseLap: 78.4, type: "high", wetChance: 0.7 },
  { round: 12, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 29 August 2021", laps: 1, lengthKm: 7.004, baseLap: 119.7, type: "power", wetChance: 1.0, halfPoints: true },
  { round: 13, gp: "Dutch GP", country: "Netherlands", circuit: "Zandvoort", date: "Sunday, 5 September 2021", laps: 72, lengthKm: 4.259, baseLap: 71.1, type: "high" },
  { round: 14, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 12 September 2021", laps: 53, lengthKm: 5.793, baseLap: 84.8, type: "power" },
  { round: 15, gp: "Russian GP", country: "Russia", circuit: "Sochi", date: "Sunday, 26 September 2021", laps: 53, lengthKm: 5.848, baseLap: 97.4, type: "mixed", wetChance: 0.85 },
  { round: 16, gp: "Turkish GP", country: "Turkey", circuit: "Istanbul Park", date: "Sunday, 10 October 2021", laps: 58, lengthKm: 5.338, baseLap: 90.4, type: "high", wetChance: 0.75 },
  { round: 17, gp: "United States GP", country: "USA", circuit: "Austin", date: "Sunday, 24 October 2021", laps: 56, lengthKm: 5.513, baseLap: 98.5, type: "mixed" },
  { round: 18, gp: "Mexico City GP", country: "Mexico", circuit: "Mexico City", date: "Sunday, 7 November 2021", laps: 71, lengthKm: 4.304, baseLap: 77.8, type: "mixed" },
  { round: 19, gp: "São Paulo GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 14 November 2021", laps: 71, lengthKm: 4.309, baseLap: 71.9, type: "mixed" },
  { round: 20, gp: "Qatar GP", country: "Qatar", circuit: "Lusail", date: "Sunday, 21 November 2021", laps: 57, lengthKm: 5.380, baseLap: 83.2, type: "high" },
  { round: 21, gp: "Saudi Arabian GP", country: "Saudi Arabia", circuit: "Jeddah", date: "Sunday, 5 December 2021", laps: 50, lengthKm: 6.174, baseLap: 90.7, type: "street" },
  { round: 22, gp: "Abu Dhabi GP", country: "Abu Dhabi", circuit: "Yas Marina", date: "Sunday, 12 December 2021", laps: 58, lengthKm: 5.281, baseLap: 86.1, type: "mixed" },
];

const CALENDAR_2024 = [
  { round: 1, gp: "Bahrain GP", country: "Bahrain", circuit: "Sakhir", date: "Saturday, 2 March 2024", laps: 57, lengthKm: 5.412, baseLap: 91.5, type: "mixed" },
  { round: 2, gp: "Saudi Arabian GP", country: "Saudi Arabia", circuit: "Jeddah", date: "Saturday, 9 March 2024", laps: 50, lengthKm: 6.174, baseLap: 88.2, type: "street" },
  { round: 3, gp: "Australian GP", country: "Australia", circuit: "Melbourne", date: "Sunday, 24 March 2024", laps: 58, lengthKm: 5.278, baseLap: 77.5, type: "street" },
  { round: 4, gp: "Japanese GP", country: "Japan", circuit: "Suzuka", date: "Sunday, 7 April 2024", laps: 53, lengthKm: 5.807, baseLap: 89.2, type: "high" },
  { round: 5, gp: "Chinese GP", country: "China", circuit: "Shanghai", date: "Sunday, 21 April 2024", laps: 56, lengthKm: 5.451, baseLap: 95.1, type: "mixed" },
  { round: 6, gp: "Miami GP", country: "United States", circuit: "Miami", date: "Sunday, 5 May 2024", laps: 57, lengthKm: 5.412, baseLap: 88.6, type: "street" },
  { round: 7, gp: "Emilia Romagna GP", country: "Italy", circuit: "Imola", date: "Sunday, 19 May 2024", laps: 63, lengthKm: 4.909, baseLap: 76.2, type: "high" },
  { round: 8, gp: "Monaco GP", country: "Monaco", circuit: "Monte Carlo", date: "Sunday, 26 May 2024", laps: 78, lengthKm: 3.337, baseLap: 71.8, type: "street" },
  { round: 9, gp: "Canadian GP", country: "Canada", circuit: "Montreal", date: "Sunday, 9 June 2024", laps: 70, lengthKm: 4.361, baseLap: 73.1, type: "power", wetChance: 0.9 },
  { round: 10, gp: "Spanish GP", country: "Spain", circuit: "Catalunya", date: "Sunday, 23 June 2024", laps: 66, lengthKm: 4.657, baseLap: 73.4, type: "high" },
  { round: 11, gp: "Austrian GP", country: "Austria", circuit: "Red Bull Ring", date: "Sunday, 30 June 2024", laps: 71, lengthKm: 4.318, baseLap: 65.5, type: "power" },
  { round: 12, gp: "British GP", country: "Great Britain", circuit: "Silverstone", date: "Sunday, 7 July 2024", laps: 52, lengthKm: 5.891, baseLap: 86.9, type: "high", wetChance: 0.9 },
  { round: 13, gp: "Hungarian GP", country: "Hungary", circuit: "Hungaroring", date: "Sunday, 21 July 2024", laps: 70, lengthKm: 4.381, baseLap: 76.8, type: "high" },
  { round: 14, gp: "Belgian GP", country: "Belgium", circuit: "Spa-Francorchamps", date: "Sunday, 28 July 2024", laps: 44, lengthKm: 7.004, baseLap: 105.0, type: "power", wetChance: 0.85 },
  { round: 15, gp: "Dutch GP", country: "Netherlands", circuit: "Zandvoort", date: "Sunday, 25 August 2024", laps: 72, lengthKm: 4.259, baseLap: 71.1, type: "high", wetChance: 0.35 },
  { round: 16, gp: "Italian GP", country: "Italy", circuit: "Monza", date: "Sunday, 1 September 2024", laps: 53, lengthKm: 5.793, baseLap: 80.5, type: "power" },
  { round: 17, gp: "Azerbaijan GP", country: "Azerbaijan", circuit: "Baku", date: "Sunday, 15 September 2024", laps: 51, lengthKm: 6.003, baseLap: 102.6, type: "street" },
  { round: 18, gp: "Singapore GP", country: "Singapore", circuit: "Marina Bay", date: "Sunday, 22 September 2024", laps: 62, lengthKm: 4.940, baseLap: 90.8, type: "street" },
  { round: 19, gp: "United States GP", country: "United States", circuit: "Austin", date: "Sunday, 20 October 2024", laps: 56, lengthKm: 5.513, baseLap: 93.4, type: "mixed" },
  { round: 20, gp: "Mexico City GP", country: "Mexico", circuit: "Mexico City", date: "Sunday, 27 October 2024", laps: 71, lengthKm: 4.304, baseLap: 77.2, type: "mixed" },
  { round: 21, gp: "São Paulo GP", country: "Brazil", circuit: "Interlagos", date: "Sunday, 3 November 2024", laps: 69, lengthKm: 4.309, baseLap: 71.5, type: "mixed", wetChance: 0.95 },
  { round: 22, gp: "Las Vegas GP", country: "United States", circuit: "Las Vegas", date: "Saturday, 23 November 2024", laps: 50, lengthKm: 6.201, baseLap: 93.6, type: "street" },
  { round: 23, gp: "Qatar GP", country: "Qatar", circuit: "Lusail", date: "Sunday, 1 December 2024", laps: 57, lengthKm: 5.419, baseLap: 82.0, type: "high" },
  { round: 24, gp: "Abu Dhabi GP", country: "Abu Dhabi", circuit: "Yas Marina", date: "Sunday, 8 December 2024", laps: 58, lengthKm: 5.281, baseLap: 84.1, type: "mixed" },
];

const BUILTIN_CALENDARS_BY_YEAR = {
  "2007": CALENDAR_2007,
  "2008": CALENDAR_2008,
  "2009": CALENDAR_2009,
  "2010": CALENDAR_2010,
  "2012": CALENDAR_2012,
  "2021": CALENDAR_2021,
  "2024": CALENDAR_2024,
};

const OFFLINE_STANDINGS_FALLBACK = {
  "2024": [
    { pos: 1, driver: "Max Verstappen", team: "Red Bull Racing", points: 437, wins: 9 },
    { pos: 2, driver: "Lando Norris", team: "McLaren", points: 374, wins: 4 },
    { pos: 3, driver: "Charles Leclerc", team: "Ferrari", points: 356, wins: 3 },
    { pos: 4, driver: "Oscar Piastri", team: "McLaren", points: 292, wins: 2 },
    { pos: 5, driver: "Carlos Sainz", team: "Ferrari", points: 290, wins: 2 },
    { pos: 6, driver: "George Russell", team: "Mercedes", points: 245, wins: 2 },
    { pos: 7, driver: "Lewis Hamilton", team: "Mercedes", points: 223, wins: 2 },
    { pos: 8, driver: "Sergio Pérez", team: "Red Bull Racing", points: 152, wins: 0 },
    { pos: 9, driver: "Fernando Alonso", team: "Aston Martin", points: 70, wins: 0 },
    { pos: 10, driver: "Pierre Gasly", team: "Alpine", points: 42, wins: 0 },
  ],
  "2023": [
    { pos: 1, driver: "Max Verstappen", team: "Red Bull Racing", points: 575, wins: 19 },
    { pos: 2, driver: "Sergio Pérez", team: "Red Bull Racing", points: 285, wins: 2 },
    { pos: 3, driver: "Lewis Hamilton", team: "Mercedes", points: 234, wins: 0 },
    { pos: 4, driver: "Fernando Alonso", team: "Aston Martin", points: 206, wins: 0 },
    { pos: 5, driver: "Charles Leclerc", team: "Ferrari", points: 206, wins: 0 },
    { pos: 6, driver: "Lando Norris", team: "McLaren", points: 205, wins: 0 },
    { pos: 7, driver: "Carlos Sainz", team: "Ferrari", points: 200, wins: 1 },
    { pos: 8, driver: "George Russell", team: "Mercedes", points: 175, wins: 0 },
  ],
  "2022": [
    { pos: 1, driver: "Max Verstappen", team: "Red Bull Racing", points: 454, wins: 15 },
    { pos: 2, driver: "Charles Leclerc", team: "Ferrari", points: 308, wins: 3 },
    { pos: 3, driver: "Sergio Pérez", team: "Red Bull Racing", points: 305, wins: 2 },
    { pos: 4, driver: "George Russell", team: "Mercedes", points: 275, wins: 1 },
    { pos: 5, driver: "Carlos Sainz", team: "Ferrari", points: 246, wins: 1 },
    { pos: 6, driver: "Lewis Hamilton", team: "Mercedes", points: 240, wins: 0 },
    { pos: 7, driver: "Lando Norris", team: "McLaren", points: 122, wins: 0 },
  ],
  "2021": [
    { pos: 1, driver: "Max Verstappen", team: "Red Bull Racing", points: 395.5, wins: 10 },
    { pos: 2, driver: "Lewis Hamilton", team: "Mercedes", points: 387.5, wins: 8 },
    { pos: 3, driver: "Valtteri Bottas", team: "Mercedes", points: 226, wins: 1 },
    { pos: 4, driver: "Sergio Pérez", team: "Red Bull Racing", points: 190, wins: 1 },
    { pos: 5, driver: "Carlos Sainz", team: "Ferrari", points: 164.5, wins: 0 },
    { pos: 6, driver: "Lando Norris", team: "McLaren", points: 160, wins: 0 },
    { pos: 7, driver: "Charles Leclerc", team: "Ferrari", points: 159, wins: 0 },
    { pos: 8, driver: "Daniel Ricciardo", team: "McLaren", points: 115, wins: 1 },
    { pos: 9, driver: "Pierre Gasly", team: "AlphaTauri", points: 110, wins: 0 },
    { pos: 10, driver: "Fernando Alonso", team: "Alpine", points: 81, wins: 0 },
  ],
  "2018": [
    { pos: 1, driver: "Lewis Hamilton", team: "Mercedes", points: 408, wins: 11 },
    { pos: 2, driver: "Sebastian Vettel", team: "Ferrari", points: 320, wins: 5 },
    { pos: 3, driver: "Kimi Räikkönen", team: "Ferrari", points: 251, wins: 1 },
    { pos: 4, driver: "Max Verstappen", team: "Red Bull Racing", points: 249, wins: 2 },
    { pos: 5, driver: "Valtteri Bottas", team: "Mercedes", points: 247, wins: 0 },
    { pos: 6, driver: "Daniel Ricciardo", team: "Red Bull Racing", points: 170, wins: 2 },
  ],
  "2016": [
    { pos: 1, driver: "Nico Rosberg", team: "Mercedes", points: 385, wins: 9 },
    { pos: 2, driver: "Lewis Hamilton", team: "Mercedes", points: 380, wins: 10 },
    { pos: 3, driver: "Daniel Ricciardo", team: "Red Bull Racing", points: 256, wins: 1 },
    { pos: 4, driver: "Sebastian Vettel", team: "Ferrari", points: 212, wins: 0 },
    { pos: 5, driver: "Max Verstappen", team: "Red Bull Racing", points: 204, wins: 1 },
    { pos: 6, driver: "Kimi Räikkönen", team: "Ferrari", points: 186, wins: 0 },
  ],
  "2010": [
    { pos: 1, driver: "Sebastian Vettel", team: "Red Bull Racing", points: 256, wins: 5 },
    { pos: 2, driver: "Fernando Alonso", team: "Ferrari", points: 252, wins: 5 },
    { pos: 3, driver: "Mark Webber", team: "Red Bull Racing", points: 242, wins: 4 },
    { pos: 4, driver: "Lewis Hamilton", team: "McLaren", points: 240, wins: 3 },
    { pos: 5, driver: "Jenson Button", team: "McLaren", points: 214, wins: 2 },
    { pos: 6, driver: "Felipe Massa", team: "Ferrari", points: 144, wins: 0 },
  ],
  "2008": [
    { pos: 1, driver: "Lewis Hamilton", team: "McLaren", points: 98, wins: 5 },
    { pos: 2, driver: "Felipe Massa", team: "Ferrari", points: 97, wins: 6 },
    { pos: 3, driver: "Kimi Räikkönen", team: "Ferrari", points: 75, wins: 2 },
    { pos: 4, driver: "Robert Kubica", team: "BMW Sauber", points: 75, wins: 1 },
    { pos: 5, driver: "Fernando Alonso", team: "Renault", points: 61, wins: 2 },
    { pos: 6, driver: "Nick Heidfeld", team: "BMW Sauber", points: 60, wins: 0 },
    { pos: 7, driver: "Heikki Kovalainen", team: "McLaren", points: 53, wins: 1 },
    { pos: 8, driver: "Sebastian Vettel", team: "Toro Rosso", points: 35, wins: 1 },
  ],
  "2007": [
    { pos: 1, driver: "Kimi Räikkönen", team: "Ferrari", points: 110, wins: 6 },
    { pos: 2, driver: "Lewis Hamilton", team: "McLaren", points: 109, wins: 4 },
    { pos: 3, driver: "Fernando Alonso", team: "McLaren", points: 109, wins: 4 },
    { pos: 4, driver: "Felipe Massa", team: "Ferrari", points: 94, wins: 3 },
    { pos: 5, driver: "Nick Heidfeld", team: "BMW Sauber", points: 61, wins: 0 },
    { pos: 6, driver: "Robert Kubica", team: "BMW Sauber", points: 39, wins: 0 },
  ],
};

function inferYearFromQuestion(question) {
  const yrMatch = question.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
  if (yrMatch) return yrMatch[1];
  const lower = question.toLowerCase();
  if (lower.includes("brawn")) return "2009";
  if (lower.includes("schumacher") && lower.includes("ferrari")) return "2006";
  if (lower.includes("senna") && lower.includes("prost")) return "1989";
  if (lower.includes("verstappen") && lower.includes("hamilton")) return "2021";
  if (lower.includes("hamilton")) return "2021";
  if (lower.includes("norris") || lower.includes("piastri")) return "2024";
  if (lower.includes("leclerc")) return "2022";
  if (lower.includes("vettel") && lower.includes("ferrari")) return "2018";
  if (lower.includes("rosberg")) return "2016";
  if (lower.includes("alonso")) return "2012";
  return "2021";
}

function isFileProtocol() {
  return typeof window !== "undefined" && window.location && window.location.protocol === "file:";
}

function inferFocalDriver(question, standings) {
  const lower = String(question || "").toLowerCase();
  // 1. Contextual shared-surname resolution (handles "Schumacher stayed at Ferrari in 2007" -> Michael!)
  if (typeof resolveSharedSurname === "function") {
    const yr = inferYearFromQuestion(question);
    const resolved = resolveSharedSurname(question, yr);
    if (resolved && resolved.driver) return resolved.driver;
    if (resolved && resolved.ambiguous) return null;
  }
  // 2. Exact full-name match in live/built-in standings
  if (standings && standings.length) {
    const exactFull = standings.find((d) => lower.includes(d.driver.toLowerCase()));
    if (exactFull) return exactFull.driver;
    // Word-boundary unique surname match ONLY (never blindly take first hit if multiple match!)
    const surnameMatches = standings.filter((d) => {
      const last = d.driver.split(" ").pop();
      if (!last || last.length < 3) return false;
      return new RegExp(`\\b${last.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower);
    });
    if (surnameMatches.length === 1) return surnameMatches[0].driver;
  }
  // 3. Exact full-name or unique surname match in known driver tables
  const allKnown = [...new Set([...Object.keys(DRIVER_SKILL), ...Object.keys(typeof KNOWN_DRIVER_ERAS !== "undefined" ? KNOWN_DRIVER_ERAS : {})])];
  const exactKnown = allKnown.find((n) => lower.includes(n.toLowerCase()));
  if (exactKnown) return exactKnown;
  const knownSurnameHits = allKnown.filter((n) => {
    const last = n.split(" ").pop();
    if (!last || last.length < 3) return false;
    return new RegExp(`\\b${last.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower);
  });
  if (knownSurnameHits.length === 1) return knownSurnameHits[0];
  // 4. NEVER fall back to a random driver (standings[1] / Alonso)!
  return null;
}

function inferTargetTeam(question, teams) {
  const lower = String(question || "").toLowerCase();
  const teamHits = [
    ["red bull", "Red Bull Racing"],
    ["ferrari", "Ferrari"],
    ["mclaren", "McLaren"],
    ["mercedes", "Mercedes"],
    ["brawn", "Brawn GP"],
    ["renault", "Renault"],
    ["alpine", "Alpine"],
    ["aston martin", "Aston Martin"],
    ["williams", "Williams"],
    ["lotus", "Lotus"],
    ["sauber", "Sauber"],
    ["alfa", "Alfa Romeo"],
    ["alphatauri", "AlphaTauri"],
    ["toro rosso", "Toro Rosso"],
    ["spyker", "Spyker"],
    ["super aguri", "Super Aguri"],
    ["force india", "Force India"],
    ["racing point", "Racing Point"],
    ["haas", "Haas"],
    ["hrt", "HRT"],
    ["marussia", "Marussia"],
    ["caterham", "Caterham"],
    ["manor", "Manor"],
    ["virgin", "Virgin Racing"],
    ["benetton", "Benetton"],
    ["toyota", "Toyota"],
    ["minardi", "Minardi"],
    ["jordan", "Jordan"],
    ["tyrrell", "Tyrrell"],
    ["brabham", "Brabham"],
    ["ligier", "Ligier"],
    ["prost", "Prost"],
    ["arrows", "Arrows"],
    ["jaguar", "Jaguar"],
    ["stewart", "Stewart"],
    ["bmw sauber", "BMW Sauber"],
    ["honda", "Honda"],
  ];
  for (const [key, label] of teamHits) {
    if (lower.includes(key)) {
      const liveMatch = (teams || []).find((t) => t.toLowerCase().includes(key));
      return liveMatch || label;
    }
  }
  return null;
}

async function fetchWikipediaResearch(question, year, intent = "general") {
  const sources = [];
  const cleaned = expandDriverSearchTerm(
    String(question || "")
      .replace(/\b(what if|never existed|never raced|in formula one|in f1|at all)\b/gi, "")
      .replace(/[?!.]+/g, "")
      .replace(/\s+/g, " ")
      .trim()
  );
  const query = intent === "removal" || intent === "career_removal"
    ? `${cleaned} Formula One`.slice(0, 120)
    : `${cleaned || question} ${year} Formula One`.slice(0, 120);
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=8&format=json&origin=*`;
    const res = await fetch(searchUrl);
    if (!res.ok) return sources;
    const data = await res.json();
    const yrStr = String(year || "");
    const rawHits = (data.query && data.query.search) || [];
    // Strictly drop off-topic wrong-year championship/season pages!
    const filtered = rawHits.filter((hit) => {
      if (!yrStr || intent === "career_removal") return true;
      const title = String(hit.title || "");
      const hasWrongYear = /\b(19[5-9]\d|20[0-2]\d)\b/.test(title) && !title.includes(yrStr);
      return !hasWrongYear;
    });
    const hits = filtered.sort((a, b) => {
      const aYear = yrStr && String(a.title).includes(yrStr) ? 2 : 0;
      const bYear = yrStr && String(b.title).includes(yrStr) ? 2 : 0;
      return bYear - aYear;
    });
    for (const hit of hits.slice(0, 3)) {
      const cleanSnippet = decodeHtmlEntities(String(hit.snippet || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
      sources.push({
        title: hit.title,
        snippet: cleanSnippet,
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(hit.title.replace(/ /g, "_"))}`,
      });
    }
    // Enrich top hit with crisp REST summary if available
    if (sources[0]) {
      try {
        const sumRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(sources[0].title.replace(/ /g, "_"))}`);
        if (sumRes.ok) {
          const sum = await sumRes.json();
          if (sum.extract) {
            const clean = decodeHtmlEntities(sum.extract).replace(/\s+/g, " ").trim();
            sources[0].snippet = clean.length > 260 ? clean.slice(0, 260).replace(/\s+\S*$/, "") + "…" : clean;
          }
        }
      } catch (_) {}
    }
  } catch (_) {}
  return sources;
}

async function researchScenarioWeb(question) {
  const intent = classifyWhatIfQuestion(question);
  const year = inferYearFromQuestion(question);
  let standings = [];
  let calendar = [];
  let jolpicaLive = false;
  let fileProtocolBlocked = false;
  let jolpicaError = null;

  try {
    const [sPaged, rPaged] = await Promise.all([
      fetchJolpicaPaged(`/${year}/driverstandings.json`, (mr) => {
        const list = mr && mr.StandingsTable && mr.StandingsTable.StandingsLists && mr.StandingsTable.StandingsLists[0];
        return (list && list.DriverStandings) || [];
      }),
      fetchJolpicaPaged(`/${year}.json`, (mr) => (mr && mr.RaceTable && mr.RaceTable.Races) || []),
    ]);

    if (sPaged.rows && sPaged.rows.length) {
      standings = sPaged.rows.map((d, idx) => ({
        pos: Number(d.position) || idx + 1,
        driver: `${d.Driver.givenName} ${d.Driver.familyName}`,
        team: (d.Constructors && d.Constructors[0] && d.Constructors[0].name) || "Independent",
        points: Number(d.points) || 0,
        wins: Number(d.wins) || 0,
      }));
      jolpicaLive = true;
    }

    if (rPaged.rows && rPaged.rows.length) {
      calendar = rPaged.rows.map((r, idx) => ({
        round: Number(r.round) || idx + 1,
        gp: r.raceName.replace("Grand Prix", "GP"),
        country: (r.Circuit && r.Circuit.Location && r.Circuit.Location.country) || "GP",
        circuit: (r.Circuit && r.Circuit.circuitName) || "Circuit",
        date: r.date || `${year}`,
        laps: 56,
        lengthKm: 5.2,
        baseLap: 88.0 + (idx % 5) * 3.1,
        type: idx % 3 === 0 ? "high" : idx % 3 === 1 ? "power" : "mixed",
        wetChance: /brit|belg|japan|brazil|malay|germ/i.test(r.raceName) ? 0.35 : 0.12,
      }));
    }
  } catch (err) {
    jolpicaError = err ? String(err.message || err) : "Could not reach Jolpica.";
    if (isFileProtocol()) fileProtocolBlocked = true;
  }

  // Always keep clean FULL_SEASON_GRIDS entry list (e.g. 2007 = 22 cars, NOT 26 mid-season substitutes!)
  // and enrich each driver's REAL points/wins from live Jolpica when available.
  const fullGrid = expandFullSeasonStandings(year);
  const hasRealStandings = Boolean(jolpicaLive || fullGrid || OFFLINE_STANDINGS_FALLBACK[year] || year === "2012");
  if (fullGrid) {
    if (jolpicaLive && standings.length) {
      const liveMap = new Map(standings.map((d) => [d.driver.toLowerCase(), d]));
      fullGrid.forEach((d) => {
        const hit = liveMap.get(d.driver.toLowerCase());
        if (hit) {
          d.points = hit.points;
          d.wins = hit.wins;
        }
      });
    }
    standings = fullGrid;
  } else if (!standings.length) {
    if (OFFLINE_STANDINGS_FALLBACK[year]) {
      standings = OFFLINE_STANDINGS_FALLBACK[year].map((d) => ({ ...d }));
    } else if (year === "2012") {
      standings = REAL_2012_STANDINGS.map((d, idx) => ({
        pos: idx + 1,
        driver: d.driver,
        team: d.team,
        points: d.points,
        wins: d.wins,
      }));
    }
  }

  // Estimate relative car power from real live standings points using the SAME general formula
  if (jolpicaLive && !FULL_SEASON_GRIDS[year] && standings.length) {
    const teamPts = {};
    standings.forEach((d) => { teamPts[d.team] = (teamPts[d.team] || 0) + (Number(d.points) || 0); });
    const maxTP = Math.max(1, ...Object.values(teamPts));
    standings.forEach((d) => {
      if (d.carPower === undefined) {
        d.carPower = computeDerivedCarPower(teamPts[d.team] || 0, maxTP);
      }
      if (d.teamRealPts === undefined) d.teamRealPts = teamPts[d.team] || 0;
    });
  }

  const effectiveYear = year;
  let calendarUnavailable = false;
  let detectedRoundCount = calendar.length || null;
  if (!calendar.length) {
    if (BUILTIN_CALENDARS_BY_YEAR[effectiveYear]) {
      calendar = BUILTIN_CALENDARS_BY_YEAR[effectiveYear];
      detectedRoundCount = calendar.length;
    } else {
      detectedRoundCount = await resolveSeasonRoundCountFromWiki(effectiveYear);
      calendar = [];
      calendarUnavailable = true;
    }
  }

  let weakerTeams = [];
  if (FULL_SEASON_GRIDS[effectiveYear]) {
    weakerTeams = FULL_SEASON_GRIDS[effectiveYear].teams
      .slice()
      .sort((a, b) => a.carPower - b.carPower)
      .slice(0, 5)
      .map((t) => ({
        team: t.team,
        carPower: t.carPower,
        realPts: t.realPts,
        reason: `Real ${effectiveYear} constructor total: ${t.realPts} pts.`,
      }));
  } else if (SEASON_WEAKER_TEAMS[effectiveYear]) {
    weakerTeams = SEASON_WEAKER_TEAMS[effectiveYear].slice();
  }
  if (jolpicaLive && Number(effectiveYear) >= 1958) {
    try {
      const cPaged = await fetchJolpicaPaged(`/${effectiveYear}/constructorstandings.json`, (mr) => {
        const cList = mr && mr.StandingsTable && mr.StandingsTable.StandingsLists && mr.StandingsTable.StandingsLists[0];
        return (cList && cList.ConstructorStandings) || [];
      });
      const cs = cPaged.rows || [];
      if (cs.length >= 4) {
        weakerTeams = cs.slice(-5).reverse().map((c, idx) => ({
          team: c.Constructor.name,
          carPower: 36 + idx * 7,
          realPts: Number(c.points) || 0,
          reason: `Finished P${c.position} in ${effectiveYear} Constructors (${c.points} pts).`,
        }));
      }
    } catch (_) {}
  }

  const wikiSources = await fetchWikipediaResearch(question, effectiveYear, intent);
  const teams = [...new Set(standings.map((d) => d.team))];
  const focalDriver = inferFocalDriver(question, standings);
  const focalEntry = standings.find((d) => d.driver === focalDriver);
  let oldTeam = focalEntry ? focalEntry.team : null;
  if (!oldTeam && typeof DRIVER_LAST_TEAMS !== "undefined") {
    const career = SHARED_DRIVER_CAREERS.find((c) => c.driver === focalDriver);
    if (career && career.lastTeam) oldTeam = career.lastTeam;
  }
  // NEVER offer the driver's current team as a destination!
  if (oldTeam && intent !== "stay_keep_seat") {
    weakerTeams = weakerTeams.filter((t) => t.team.toLowerCase() !== oldTeam.toLowerCase());
  }
  const explicitTarget = inferTargetTeam(question, teams);
  const targetTeam = intent === "removal" ? oldTeam : explicitTarget;

  return {
    question,
    intent,
    year: effectiveYear,
    hasRealStandings,
    calendarUnavailable,
    detectedRoundCount,
    fileProtocolBlocked,
    jolpicaError,
    standings,
    calendar,
    teams,
    weakerTeams,
    focalDriver,
    oldTeam,
    targetTeam,
    explicitTarget,
    swapApplied: false,
    replacementDriver: null,
    displacedDriver: null,
    newTeammate: null,
    destinationCarPower: null,
    destinationRealTeamPts: null,
    jolpicaLive,
    wikiSources,
  };
}

function buildSmartFallbackQuestions(question, research) {
  const top3 = research.standings.slice(0, 3);
  const rival = research.standings.find((d) => d.driver !== research.focalDriver) || top3[1] || top3[0];
  const third = research.standings.find((d) => d.driver !== research.focalDriver && d.driver !== (rival && rival.driver)) || top3[2] || top3[0];
  const topTeam = research.targetTeam;
  const srcLine = research.jolpicaLive
    ? `Live ${research.year} FIA standings`
    : `${research.year} baseline data`;
  const wikiLine = research.wikiSources[0] ? ` + Wikipedia "${research.wikiSources[0].title}"` : "";

  if (research.intent === "rule") {
    return {
      title: question.length > 62 ? `${question.slice(0, 62)}…` : question,
      preview: `${srcLine}${wikiLine}. Tailor how this rule change reshapes the ${research.year} engineering battle before simulating all ${research.calendar.length} rounds.`,
      engineLabel: "Research Engine",
      questions: [
        {
          id: "q1",
          prompt: `Which team reads the new rule best at Round 1 of ${research.year}?`,
          options: [
            { label: `${top3[0] ? top3[0].team : topTeam} nails the loophole`, sub: "Immediate pace advantage before rivals copy it.", effect: "focal_up" },
            { label: `${third ? third.team : "Chasing pack"} catches up fast`, sub: "Mid-season aero/strategy leap flips the title fight.", effect: "team_surge" },
            { label: "Field stays tight and even", sub: "Drivers decide the difference rather than the rulebook.", effect: "neutral" },
          ],
        },
        {
          id: "q2",
          prompt: `What happens to pit-stop & strategy risk under "${question.slice(0, 38)}"?`,
          options: [
            { label: "Safe, clean execution", sub: "Few blunders — pure car and driver speed wins.", effect: "clean" },
            { label: "Aggressive undercuts pay off", sub: "Wild pit calls shuffle the top 6 regularly.", effect: "chaos" },
            { label: "Standard race-day attrition", sub: "Normal balance of strategy hits and misses.", effect: "neutral" },
          ],
        },
        {
          id: "q3",
          prompt: `How does this rule treat ${top3[0] ? top3[0].driver : "the leader"} vs ${rival ? rival.driver : "their rival"}?`,
          options: [
            { label: `Suits ${rival ? rival.driver : "the challenger"}`, sub: "Helps the hunter attack every Sunday.", effect: "team_surge" },
            { label: "Amplifies wet-race chaos", sub: "Bigger gaps whenever track grip changes.", effect: "wet_up" },
            { label: "Neutral effect on driving style", sub: "Let pace and consistency settle the score.", effect: "neutral" },
          ],
        },
      ],
    };
  }

  if (research.intent === "incident") {
    return {
      title: question.length > 62 ? `${question.slice(0, 62)}…` : question,
      preview: `${srcLine}${wikiLine}. Set how cleanly the turning point plays out across the ${research.year} calendar.`,
      engineLabel: "Research Engine",
      questions: [
        {
          id: "q1",
          prompt: `How strongly does this turning point boost ${research.focalDriver}'s ${research.year} run?`,
          options: [
            { label: "Huge momentum swing", sub: `${research.focalDriver} converts the break into peak form.`, effect: "focal_up" },
            { label: "One-race points shift only", sub: "The rest of the season plays out normally.", effect: "neutral" },
            { label: "Triggers extra team tension", sub: `Pressure spills into mistakes against ${rival ? rival.driver : "rivals"}.`, effect: "drama_up" },
          ],
        },
        {
          id: "q2",
          prompt: `How strict are stewards & team reliability for the rest of ${research.year}?`,
          options: [
            { label: "Clean racing, zero DNFs", sub: "No extra retirements spoil the finale.", effect: "clean" },
            { label: "High-drama penalties & crashes", sub: "Late-season incidents keep multiple drivers alive.", effect: "chaos" },
            { label: "Balanced historic luck", sub: "Normal share of failures and breaks.", effect: "neutral" },
          ],
        },
        {
          id: "q3",
          prompt: `What shapes the title decider between ${research.focalDriver} and ${rival ? rival.driver : "the pack"}?`,
          options: [
            { label: "Chasing team upgrade push", sub: `${rival ? rival.team : "Rivals"} find fresh pace late in the year.`, effect: "team_surge" },
            { label: "Unpredictable finale skies", sub: "Variable weather reshuffles the top 5.", effect: "wet_up" },
            { label: "Pure dry pace showdown", sub: "Fastest combo over the full calendar wins.", effect: "neutral" },
          ],
        },
      ],
    };
  }

  if (research.intent === "removal") {
    return {
      title: question.length > 62 ? `${question.slice(0, 62)}…` : question,
      preview: `Removing ${research.focalDriver} from the ${research.year} grid (${srcLine}). Answer these 3 questions before simulating all ${research.calendar.length} rounds without them.`,
      engineLabel: "Research Engine",
      questions: [
        {
          id: "q1",
          prompt: `Who fills ${research.focalDriver}'s open seat at ${topTeam}?`,
          options: [
            { label: "Rising young star", sub: "Fast rookie steps straight into the top car.", effect: "focal_up" },
            { label: "Experienced teammate leads", sub: `${topTeam} backs its existing #2 driver.`, effect: "neutral" },
            { label: "No replacement (smaller grid)", sub: "Only the remaining contenders battle for the title.", effect: "drama_up" },
          ],
        },
        {
          id: "q2",
          prompt: `How does ${rival ? rival.driver : "the runner-up"} handle leading ${research.year} without ${research.focalDriver}?`,
          options: [
            { label: "Dominates comfortably", sub: "Clean reliability and minimal mistakes.", effect: "clean" },
            { label: "Realistic season battle", sub: "Normal mix of strategy swings and DNFs.", effect: "neutral" },
            { label: "Wide-open chaos", sub: "Multiple teams trade wins and big crashes.", effect: "chaos" },
          ],
        },
        {
          id: "q3",
          prompt: `Does ${third ? third.team : "the chasing team"} close the gap on ${rival ? rival.team : "the leader"}?`,
          options: [
            { label: `${third ? third.driver : "A dark horse"} surges late`, sub: "Mid-season upgrade turns it into a 3-way fight.", effect: "team_surge" },
            { label: "Wet races scramble the order", sub: "Extra rain swings shake up the championship.", effect: "wet_up" },
            { label: "Cars follow historic pace", sub: "Let the natural calendar decide everything.", effect: "neutral" },
          ],
        },
      ],
    };
  }

  const focalEntry = research.standings.find((d) => d.driver === research.focalDriver);
  const alreadyAtTeam = !research.swapApplied && Boolean(focalEntry && focalEntry.team === topTeam);
  const sameTeamMate = research.standings.find((d) => d.team === topTeam && d.driver !== research.focalDriver);
  const isWeakCarMove = Boolean(research.swapApplied && research.destinationCarPower !== null && research.destinationCarPower < 65);
  const thirdLabel = third ? `${third.driver} (${third.team}) joins` : "Dark horses join";

  // Weak / backmarker car: DO NOT ask about a title showdown! Ask about points & teammate!
  if (isWeakCarMove) {
    const mateName = research.newTeammate || (sameTeamMate ? sameTeamMate.driver : "their teammate");
    return {
      title: `${research.focalDriver} at ${topTeam} (${research.year})`,
      preview: `${research.focalDriver} moves from ${research.oldTeam} to ${topTeam} (real ${research.year} constructor total: ${research.destinationRealTeamPts !== null ? research.destinationRealTeamPts : "—"} pts). ${research.replacementDriver} replaces them at ${research.oldTeam}; ${research.displacedDriver} loses their seat at ${topTeam}. Full ${research.standings.length}-car grid, ${research.calendar.length} rounds.`,
      engineLabel: `Weak-Car Sim · 1,000 Monte Carlo Seasons`,
      questions: [
        {
          id: "q1",
          prompt: `How clearly does ${research.focalDriver} beat ${topTeam} teammate ${mateName} in ${research.year}?`,
          options: [
            { label: `Clear #1 over ${mateName}`, sub: "Out-qualifies and extracts every tenth from the weak chassis.", effect: "focal_up" },
            { label: "Even teammate battle", sub: `Shares upgrades and setup fairly with ${mateName}.`, effect: "neutral" },
            { label: "Struggles adapting", sub: "Unpredictable handling costs confidence early on.", effect: "drama_up" },
          ],
        },
        {
          id: "q2",
          prompt: `How does ${topTeam} survive ${research.year} development and reliability?`,
          options: [
            { label: "Bulletproof finish rate", sub: "Finishes races cleanly to pick up attrition points.", effect: "clean" },
            { label: "One-off upgrade push", sub: "Tries to jump into lower-midfield contention late.", effect: "team_surge" },
            { label: "High-risk chaos setup", sub: "Unreliable — either DNFs or sneaks a freak result.", effect: "chaos" },
          ],
        },
        {
          id: "q3",
          prompt: `What is ${research.focalDriver}'s realistic ${research.year} target in the ${topTeam}?`,
          options: [
            { label: `Beat ${mateName} & steal a point`, sub: "Real goal: outscore their teammate and sneak top-10/top-8.", effect: "neutral" },
            { label: "Chase wet-race chaos", sub: "Extra rain gives backmarkers a shot at freak points (Maldonado 2012 style).", effect: "wet_up" },
            { label: "Survive pure attrition", sub: "Wait for retirements and late Safety Cars to open doors.", effect: "chaos" },
          ],
        },
      ],
    };
  }

  if (alreadyAtTeam) {
    return {
      title: question.length > 62 ? `${question.slice(0, 62)}…` : question,
      preview: `${srcLine}${wikiLine}. Answer these 3 ${research.year} scenario questions for ${research.focalDriver} (${topTeam}) before simulating all ${research.calendar.length} rounds.`,
      engineLabel: "Rule-Based Research Engine",
      questions: [
        {
          id: "q1",
          prompt: `How does ${research.focalDriver} handle high-pressure calls at ${topTeam} in ${research.year}?`,
          options: [
            { label: "Decisive strategy calls", sub: "Pit timing and tyre calls nail key moments.", effect: "focal_up" },
            { label: sameTeamMate ? `Balanced vs ${sameTeamMate.driver}` : "Balanced team orders", sub: sameTeamMate ? `Equal setup & priority alongside teammate ${sameTeamMate.driver}.` : "Standard weekend execution inside the team.", effect: "neutral" },
            { label: "Costly missed chances", sub: "Aggressive gambles backfire in key races.", effect: "drama_up" },
          ],
        },
        {
          id: "q2",
          prompt: `How hard does ${topTeam}'s engineering team push ${research.year} development?`,
          options: [
            { label: "Major upgrade package", sub: "Big mid-season aero gain closes every gap.", effect: "team_surge" },
            { label: "Reliability-first focus", sub: "Fewer mechanical DNFs across the calendar.", effect: "clean" },
            { label: "Aggressive gamble", sub: "Peaky car — lightning fast or retires.", effect: "chaos" },
          ],
        },
        {
          id: "q3",
          prompt: `What kind of battle unfolds against title rival ${rival ? `${rival.driver} (${rival.team})` : "the field"}?`,
          options: [
            { label: "Tight head-to-head sprint", sub: "Normal balance of dry speed & strategy.", effect: "neutral" },
            { label: "Unpredictable wet classics", sub: "Rain reshuffles podiums at key venues.", effect: "wet_up" },
            { label: "Wild multi-team brawl", sub: `${thirdLabel} the fight.`, effect: "chaos" },
          ],
        },
      ],
    };
  }

  return {
    title: question.length > 62 ? `${question.slice(0, 62)}…` : question,
    preview: `${srcLine}${wikiLine}. Answer these 3 tailored questions for ${research.focalDriver} moving to ${topTeam} before simulating all ${research.calendar.length} rounds.`,
    engineLabel: "Rule-Based Research Engine",
    questions: [
      {
        id: "q1",
        prompt: `How cleanly does ${research.focalDriver} settle inside ${topTeam} for ${research.year}?`,
        options: [
          { label: "Instant #1 backing", sub: "Car setup and pit priority built around them.", effect: "focal_up" },
          { label: "Equal status shootout", sub: sameTeamMate ? `Shares top equipment fairly with teammate ${sameTeamMate.driver}.` : `Balanced seat alongside ${topTeam}'s existing driver.`, effect: "neutral" },
          { label: "Tense garage rivalry", sub: "Internal politics cost key points and momentum.", effect: "drama_up" },
        ],
      },
      {
        id: "q2",
        prompt: `How hard does ${topTeam}'s engineering team push ${research.year} development?`,
        options: [
          { label: "Major upgrade package", sub: "Big mid-season aero gain closes every gap.", effect: "team_surge" },
          { label: "Reliability-first focus", sub: "Fewer mechanical DNFs across the calendar.", effect: "clean" },
          { label: "Aggressive gamble", sub: "Peaky car — lightning fast or retires.", effect: "chaos" },
        ],
      },
      {
        id: "q3",
        prompt: `What kind of title showdown emerges vs rival ${rival ? `${rival.driver} (${rival.team})` : "the field"}?`,
        options: [
          { label: "Tight head-to-head sprint", sub: "Normal balance of dry speed & strategy.", effect: "neutral" },
          { label: "Unpredictable wet classics", sub: "Rain reshuffles podiums at key venues.", effect: "wet_up" },
          { label: "Wild multi-team brawl", sub: `${thirdLabel} the fight.`, effect: "chaos" },
        ],
      },
    ],
  };
}

const VALID_AI_EFFECTS = ["focal_up", "team_surge", "drama_up", "clean", "chaos", "wet_up", "neutral"];

function validateAndRepairQuestions(parsed, question, research) {
  const fallback = buildSmartFallbackQuestions(question, research);
  const reqYear = String(research.year);
  const typedYears = new Set((String(question).match(/\b(19|20)\d{2}\b/g) || []));
  const isPredictionQuiz = (txt) => /(how would this affect|most likely to|what do you think|predict|would likely retain|in future seasons|would not have any)/i.test(txt);
  const mentionsOtherYear = (txt) => {
    const yrs = txt.match(/\b(19|20)\d{2}\b/g) || [];
    return yrs.some((y) => y !== reqYear && !typedYears.has(y));
  };
  const talksAboutDeleted = (txt) => {
    if (research.intent !== "removal") return false;
    const last = research.focalDriver.split(" ").pop();
    return new RegExp(`${last}.*(adapt|perform|score|win|settle)`, "i").test(txt);
  };

  const rawQs = Array.isArray(parsed && parsed.questions) ? parsed.questions : [];
  const seenOptionSets = new Set();
  const repaired = [0, 1, 2].map((idx) => {
    const q = rawQs[idx];
    const fbQ = fallback.questions[idx];
    if (!q || !q.prompt || !Array.isArray(q.options) || q.options.length < 2) return fbQ;
    const promptText = String(q.prompt).trim();
    if (promptText.length < 10 || isPredictionQuiz(promptText) || mentionsOtherYear(promptText) || talksAboutDeleted(promptText)) {
      return fbQ;
    }

    const optSig = q.options.map((o) => String((o && o.label) || "").trim().toLowerCase()).sort().join("|");
    if (!optSig || seenOptionSets.has(optSig)) return fbQ;
    seenOptionSets.add(optSig);

    const usedEffects = new Set();
    const opts = q.options.slice(0, 3).map((o, oi) => {
      const label = String((o && o.label) || "").trim();
      const sub = String((o && o.sub) || "").trim();
      if (!label || isPredictionQuiz(label) || mentionsOtherYear(label)) {
        return fbQ.options[oi] || fbQ.options[0];
      }
      let effect = String((o && o.effect) || "neutral").trim();
      if (!VALID_AI_EFFECTS.includes(effect)) effect = fbQ.options[oi] ? fbQ.options[oi].effect : "neutral";
      if (usedEffects.has(effect)) {
        effect = VALID_AI_EFFECTS.find((e) => !usedEffects.has(e)) || effect;
      }
      usedEffects.add(effect);
      return { label, sub: sub || (fbQ.options[oi] ? fbQ.options[oi].sub : ""), effect };
    });

    while (opts.length < 3) opts.push(fbQ.options[opts.length]);
    return { id: q.id || `q${idx + 1}`, prompt: promptText, options: opts };
  });

  const cleanTitle = parsed && parsed.title && !mentionsOtherYear(String(parsed.title))
    ? String(parsed.title).trim()
    : fallback.title;
  const cleanPreview = parsed && parsed.preview && !mentionsOtherYear(String(parsed.preview))
    ? String(parsed.preview).trim()
    : `Choose 3 simulation rules for ${research.year} before all ${research.calendar.length} rounds run.`;

  return { title: cleanTitle, preview: cleanPreview, questions: repaired };
}

async function askOllamaForQuestions(question, research, onCriticStage) {
  const topStandings = research.standings
    .slice(0, 5)
    .map((d) => `${d.driver} (${d.team}) ${d.points}p`)
    .join(", ");
  const intentHint = research.intent === "removal"
    ? `DELETED DRIVER: ${research.focalDriver} does NOT exist in ${research.year}. Ask about the empty seat & rivals.`
    : research.intent === "rule"
    ? "RULE CHANGE: Ask which team nails the rule, pit/strategy risk, and pace balance."
    : research.intent === "incident"
    ? "INCIDENT: Ask about the exact race turning point, stewards/reliability, and title momentum."
    : "Ask 3 concrete SETTING knobs the user chooses to control this simulation.";

  // Tight 1-shot JSON example gives small 3B models dramatically higher quality + speed!
  const systemPrompt = [
    `You configure a Formula 1 counterfactual simulator for year ${research.year} ONLY.`,
    "Ask 3 SETTING questions (user decides how the world works). NEVER ask quiz questions like 'Who is most likely?' or 'How would this affect?'.",
    `Do NOT mention any year other than ${research.year}.`,
    'Output COMPACT single-line valid JSON (NO indentation, NO newlines) matching this shape:',
    '{"title":"Short Title","preview":"One short line.","questions":[{"id":"q1","prompt":"Short question?","options":[{"label":"Choice 1","sub":"Short effect.","effect":"focal_up"},{"label":"Choice 2","sub":"Short effect.","effect":"neutral"},{"label":"Choice 3","sub":"Short effect.","effect":"chaos"}]}]}',
    "Allowed effect values: focal_up, team_surge, drama_up, clean, chaos, wet_up, neutral. Use 3 distinct effects per question.",
  ].join("\n");

  const draftRaw = await callOllamaChat([
    { role: "system", content: systemPrompt },
    { role: "user", content: `Scenario: "${question}" | Year: ${research.year} | Top 5: ${topStandings}. ${intentHint}` },
  ], true, 120000);

  const draft = parseLooseJson(draftRaw);
  if (!draft || !Array.isArray(draft.questions) || draft.questions.length < 2) {
    throw new Error("Ollama returned incomplete questions");
  }

  let finalParsed = draft;
  const criticModel = aiStatus.criticModel || aiStatus.activeModel;
  const hasSecondModel = criticModel && criticModel !== aiStatus.activeModel;
  const usedDualLabel = hasSecondModel
    ? `${aiStatus.activeModel} + ${criticModel}`
    : `${aiStatus.activeModel}`;

  if (hasSecondModel) {
    if (typeof onCriticStage === "function") onCriticStage(criticModel);
    try {
      const base = aiConfig.endpoint.replace(/\/+$/, "");
      const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = ctrl ? window.setTimeout(() => ctrl.abort(), 90000) : null;
      const res = await fetch(`${base}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        ...(ctrl ? { signal: ctrl.signal } : {}),
        body: JSON.stringify({
          model: criticModel,
          stream: false,
          keep_alive: "30m",
          format: "json",
          options: { temperature: 0.3, num_ctx: 1536, num_predict: 300 },
          messages: [
            { role: "system", content: `F1 Historian Critic. Ensure all 3 questions stay in ${research.year}, use real names, and are direct simulation settings (no quiz questions). ${systemPrompt}` },
            { role: "user", content: `Scenario: "${question}". Draft: ${JSON.stringify(draft)}` },
          ],
        }),
      });
      if (timer) window.clearTimeout(timer);
      if (res.ok) {
        const cData = await res.json();
        const refined = parseLooseJson((cData.message && cData.message.content) || cData.response || "");
        if (refined && Array.isArray(refined.questions) && refined.questions.length >= 2) {
          finalParsed = refined;
        }
      }
    } catch (_) {}
  }

  const clean = validateAndRepairQuestions(finalParsed, question, research);
  return {
    title: clean.title,
    preview: clean.preview,
    engineLabel: `Ollama · ${usedDualLabel}`,
    questions: clean.questions,
  };
}

async function askOllamaForVerdict(question, research, simResult, answerSummary) {
  const top5 = simResult.standings
    .slice(0, 5)
    .map((s) => `${s.pos} ${s.driver} (${s.team}) ${s.points} pts, ${s.wins}W`)
    .join("; ");
  const wikiCtx = research.wikiSources[0] ? `${research.wikiSources[0].title}: ${research.wikiSources[0].snippet.slice(0, 200)}` : "";

  const raw = await callOllamaChat([
    {
      role: "system",
      content:
        "You are a crisp Formula 1 broadcast journalist. Return ONLY valid JSON with keys: headline (short punchy editorial headline), analysis (2-3 lively sentences explaining why the simulated champion won based on the user's choices), didYouKnow (1 accurate real F1 fact from the era), realism (string like '82%'). Never invent fake URLs.",
    },
    {
      role: "user",
      content: `What-If: "${question}" (${research.year})\nUser Decisions: ${answerSummary}\nSimulated Final Standings: ${top5}\nReal Context: ${wikiCtx}`,
    },
  ], true, 35000);

  const parsed = parseLooseJson(raw);
  return {
    headline: String(parsed.headline || `${simResult.champion.driver} rewrites ${research.year}`),
    analysis: String(parsed.analysis || ""),
    didYouKnow: String(parsed.didYouKnow || ""),
    realism: String(parsed.realism || "78%"),
    model: `Ollama · ${aiStatus.activeModel}`,
  };
}

// Fast 1,000-season Monte Carlo simulator where CAR PACE dominates driver skill (90% / 10%)
// WITHOUT touching DRIVER_SKILL values! Includes rare freak-weekend upsets (Maldonado 2012 style).
function runMonteCarloTeamSwap(research, answers, runs = 1000) {
  const effects = new Set((answers || []).map((a) => a.effect));
  const focalUp = effects.has("focal_up");
  const teamSurge = effects.has("team_surge");
  const dramaUp = effects.has("drama_up");
  const isClean = effects.has("clean");
  const isChaos = effects.has("chaos");
  const wetUp = effects.has("wet_up");

  const ptsTable = Number(research.year) <= 2009 ? POINTS_2009 : POINTS_2010;
  const maxPts = Math.max(1, ...research.standings.map((d) => d.points));
  const forcedPower = research.forcedCarPowerByDriver || {};

  const grid = research.standings.map((d) => {
    const isFocal = d.driver === research.focalDriver;
    const baseCar = forcedPower[d.driver] !== undefined
      ? forcedPower[d.driver]
      : (d.carPower !== undefined ? d.carPower : Math.round(50 + (d.points / maxPts) * 45));
    const car = Math.max(28, Math.min(98, baseCar + (isFocal && teamSurge ? 7 : 0)));
    const skill = DRIVER_SKILL[d.driver] || 76;
    const basePace = car * 0.9 + skill * 0.1 + (isFocal && focalUp ? 1.8 : 0) - (isFocal && dramaUp ? 1.6 : 0);
    return { driver: d.driver, team: d.team, car, skill, basePace };
  });

  const focalIdx = grid.findIndex((g) => g.driver === research.focalDriver);
  const mateIdx = grid.findIndex((g) => g.team === research.targetTeam && g.driver !== research.focalDriver);
  const n = grid.length;
  const nRounds = research.calendar.length;
  const rng = makeRng(20270000 + Number(research.year) * 31);

  let totalPts = 0;
  let bestPts = -1;
  let scoredSeasons = 0;
  let totalPosSum = 0;
  let beatMateCount = 0;
  let totalPodiums = 0;
  let totalWins = 0;

  const raceNoise = isChaos ? 4.8 : 3.2;
  const dnfRate = isClean ? 0.045 : isChaos ? 0.13 : 0.09;
  const upsetChance = wetUp ? 0.032 : 0.014;

  const scores = new Float64Array(n);
  const seasonPts = new Float64Array(n);
  const seasonWins = new Int16Array(n);
  const seasonPods = new Int16Array(n);
  const order = Array.from({ length: n }, (_, i) => i);

  for (let run = 0; run < runs; run++) {
    seasonPts.fill(0);
    seasonWins.fill(0);
    seasonPods.fill(0);

    for (let r = 0; r < nRounds; r++) {
      const half = Boolean(research.calendar[r] && research.calendar[r].halfPoints);
      const isWet = rng() < (wetUp ? 0.35 : (research.calendar[r] && research.calendar[r].wetChance) || 0.14);
      const wetBoost = isWet ? 1.8 : 1.0;

      for (let i = 0; i < n; i++) {
        if (rng() < dnfRate) {
          scores[i] = -999;
        } else {
          const g1 = (rng() + rng() + rng() - 1.5) * 2.0;
          let s = grid[i].basePace + g1 * raceNoise * wetBoost;
          if (rng() < upsetChance) s += 16 + rng() * 12; // rare Maldonado-Spain-2012 freak spike!
          scores[i] = s;
        }
      }
      order.sort((a, b) => scores[b] - scores[a]);
      for (let p = 0; p < ptsTable.length && p < n; p++) {
        const idx = order[p];
        if (scores[idx] < -500) break;
        const pts = half ? ptsTable[p] * 0.5 : ptsTable[p];
        seasonPts[idx] += pts;
        if (p === 0) seasonWins[idx]++;
        if (p < 3) seasonPods[idx]++;
      }
    }

    if (focalIdx >= 0) {
      const fp = seasonPts[focalIdx];
      totalPts += fp;
      if (fp > bestPts) bestPts = fp;
      if (fp > 0) scoredSeasons++;
      totalPodiums += seasonPods[focalIdx];
      totalWins += seasonWins[focalIdx];

      let rank = 1;
      for (let i = 0; i < n; i++) {
        if (i !== focalIdx && (seasonPts[i] > fp || (seasonPts[i] === fp && seasonWins[i] > seasonWins[focalIdx]))) rank++;
      }
      totalPosSum += rank;
      if (mateIdx >= 0 && (fp > seasonPts[mateIdx] || (fp === seasonPts[mateIdx] && seasonWins[focalIdx] >= seasonWins[mateIdx]))) {
        beatMateCount++;
      }
    }
  }

  return {
    runs,
    avgPts: Math.round((totalPts / runs) * 100) / 100,
    bestPts: Math.round(bestPts * 10) / 10,
    scoredPct: Math.round((scoredSeasons / runs) * 1000) / 10,
    avgPos: Math.round((totalPosSum / runs) * 10) / 10,
    beatMatePct: mateIdx >= 0 ? Math.round((beatMateCount / runs) * 1000) / 10 : null,
    totalPodiums,
    totalWins,
    teamRealPts: research.destinationRealTeamPts,
    gridSize: n,
  };
}

function buildAISimulatedSeason(research, answers, seed) {
  const effects = new Set(answers.map((a) => a.effect));
  const focalUp = effects.has("focal_up");
  const teamSurge = effects.has("team_surge");
  const dramaUp = effects.has("drama_up");
  const isClean = effects.has("clean");
  const isChaos = effects.has("chaos");
  const wetUp = effects.has("wet_up");

  const maxPts = Math.max(1, ...research.standings.map((d) => d.points));
  const basePool = research.intent === "removal"
    ? research.standings.filter((d) => d.driver !== research.focalDriver)
    : research.standings;

  const forcedPower = research.forcedCarPowerByDriver || {};
  const entries = basePool.map((d) => {
    const baseRating = d.carPower !== undefined ? d.carPower : 50 + (d.points / maxPts) * 45;
    const isFocal = research.intent !== "removal" && d.driver === research.focalDriver;
    const teamName = isFocal ? (research.targetTeam || d.team) : d.team;
    let carPower;
    if (forcedPower[d.driver] !== undefined) {
      carPower = Math.max(28, Math.min(98, forcedPower[d.driver] + (teamSurge && isFocal ? 7 : 0)));
    } else if (isFocal && teamName !== d.team) {
      carPower = Math.min(97, Math.max(40, baseRating + (teamSurge ? 7 : 0)));
    } else {
      carPower = Math.min(98, Math.max(30, baseRating));
    }
    const skill = DRIVER_SKILL[d.driver] || 76;
    return {
      driver: d.driver,
      team: teamName,
      carPower: Math.round(carPower),
      skill,
    };
  });

  const calendar = research.calendar.map((r) => ({
    ...r,
    wetChance: wetUp ? Math.min(0.8, (r.wetChance || 0.15) + 0.3) : r.wetChance || 0.15,
  }));

  const qLower = String(research.question || "").toLowerCase();
  const winsEveryWet = /won every wet|wins every wet|all wet races/.test(qLower);
  const winsEveryPole = /(won|win|convert|converted).*(every|all).*(pole)|from pole|pole.*win/.test(qLower);
  const noDnfsInPrompt = /(zero|no|without)\s+(dnfs?|retirements?)/.test(qLower);

  const isOld10Pts = Number(research.year) <= 2009;
  const sim = simulateSeason({
    calendar,
    pointsTable: isOld10Pts ? POINTS_2009 : POINTS_2010,
    entries,
    drama: isChaos || dramaUp ? "chaotic" : "realistic",
    seed,
    seasonYear: research.year,
    noDnfs: isClean || noDnfsInPrompt,
    noErrors: isClean,
    carWeight: research.swapApplied ? 0.90 : null,
  });

  if (research.swapApplied) {
    sim.monteCarlo = runMonteCarloTeamSwap(research, answers, 1000);
  }

  // Honor explicit scenario rules ("won every race on pole", "won every wet race") directly in rounds & standings!
  if ((winsEveryWet || winsEveryPole) && research.intent !== "removal" && research.focalDriver) {
    const ptsMap = {};
    const winsMap = {};
    const podsMap = {};
    const dnfsMap = {};
    sim.standings.forEach((s) => { ptsMap[s.driver] = 0; winsMap[s.driver] = 0; podsMap[s.driver] = 0; dnfsMap[s.driver] = 0; });
    const ptsTable = isOld10Pts ? POINTS_2009 : POINTS_2010;
    sim.roundResults.forEach((r) => {
      const hitWet = winsEveryWet && r.isWet;
      const hitPole = winsEveryPole && r.poleFull === research.focalDriver;
      if (hitWet || hitPole) {
        const idx = r.classification.findIndex((c) => c.driver === research.focalDriver);
        if (idx > 0 || (idx === 0 && r.classification[0].dnf)) {
          const [moved] = r.classification.splice(idx, 1);
          moved.dnf = false;
          moved.laps = r.laps;
          moved.status = hitPole ? "Winner (Pole→Win Rule)" : "Winner (Wet Sweep Rule)";
          r.classification.unshift(moved);
          // Re-sort remaining classified drivers ahead of DNFs and reassign points cleanly
          const restAlive = r.classification.slice(1).filter((c) => !c.dnf);
          const restDnf = r.classification.slice(1).filter((c) => c.dnf);
          r.classification = [moved, ...restAlive, ...restDnf];
          r.classification.forEach((c, i) => {
            if (!c.dnf) { c.pos = i + 1; c.points = i < ptsTable.length ? ptsTable[i] : 0; }
            else { c.points = 0; }
          });
          r.winnerFull = moved.driver;
          r.winner = moved.driver.split(" ").pop();
          r.winnerTeam = moved.team;
          const p2 = r.classification[1];
          const p3 = r.classification[2];
          r.p2Full = p2 ? p2.driver : "—";
          r.p2 = p2 ? p2.driver.split(" ").pop() : "—";
          r.p2Team = p2 ? p2.team : "";
          r.p3Full = p3 ? p3.driver : "—";
          r.p3 = p3 ? p3.driver.split(" ").pop() : "—";
          r.p3Team = p3 ? p3.team : "";
          r.story = hitPole
            ? `Pole-to-win rule! ${r.winner} converts pole into victory at ${r.gp}.`
            : `Wet-race sweep! ${r.winner} wins ${r.gp} under your what-if rule.`;
        }
      }
      r.classification.forEach((c, i) => {
        if (ptsMap[c.driver] !== undefined) {
          ptsMap[c.driver] += Number(c.points) || 0;
          if (c.dnf) dnfsMap[c.driver] += 1;
          else {
            if (i === 0) winsMap[c.driver] += 1;
            if (i < 3) podsMap[c.driver] += 1;
          }
        }
      });
    });
    sim.standings = sim.standings
      .map((s) => ({ ...s, points: ptsMap[s.driver], wins: winsMap[s.driver], podiums: podsMap[s.driver], dnfs: dnfsMap[s.driver] }))
      .sort((a, b) => b.points - a.points || b.wins - a.wins || b.poles - a.poles)
      .map((s, i) => ({ ...s, pos: `P${i + 1}` }));
  }

  return sim;
}

function streamTextInto(el, fullText, speedMs = 16) {
  if (!el) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = fullText;
    el.classList.remove("ai-verdict-cursor");
    return;
  }
  const words = String(fullText || "").split(" ");
  let i = 0;
  el.textContent = "";
  el.classList.add("ai-verdict-cursor");
  const timer = window.setInterval(() => {
    el.textContent += (i === 0 ? "" : " ") + words[i];
    i += 1;
    if (i >= words.length) {
      window.clearInterval(timer);
      el.classList.remove("ai-verdict-cursor");
    }
  }, speedMs);
}

function openAISettingsDialog() {
  let dialog = document.querySelector(".ai-settings-dialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.className = "ai-settings-dialog";
    document.body.appendChild(dialog);
  }

  const renderDialog = (msg = "") => {
    const modelOptions = aiStatus.models.length
      ? aiStatus.models.map((m) => `<option value="${escapeHtml(m)}" ${m === aiConfig.model ? "selected" : ""}>${escapeHtml(m)}</option>`).join("")
      : `<option value="${escapeHtml(aiConfig.model)}">${escapeHtml(aiConfig.model)} (pull in Ollama)</option>`;

    dialog.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px;">
        <div>
          <span class="kicker" style="margin-bottom:2px;">100% Free Local AI</span>
          <h2 class="panel-title" style="font-size:1.55rem;margin-bottom:0;">Ollama / Qwen Setup</h2>
        </div>
        <button type="button" class="lab-icon-btn" id="ai-dlg-close" aria-label="Close">×</button>
      </div>
      <p style="color:var(--text-secondary);font-size:0.92rem;margin-bottom:12px;">
        Status: <strong style="color:${aiStatus.connected ? "#22c55e" : "var(--gold-soft)"};">${aiStatus.connected ? `Connected (${aiStatus.models.length} model${aiStatus.models.length === 1 ? "" : "s"} found)` : "Not detected — Research Engine active"}</strong>
      </p>

      <label class="ai-field-label" for="ai-mode-sel">Engine Mode</label>
      <select id="ai-mode-sel" class="ai-custom-input" style="margin-top:0;">
        <option value="auto" ${aiConfig.mode === "auto" ? "selected" : ""}>Auto (Use Ollama if running, else Web Research)</option>
        <option value="ollama" ${aiConfig.mode === "ollama" ? "selected" : ""}>Local Ollama / Qwen Only</option>
        <option value="research" ${aiConfig.mode === "research" ? "selected" : ""}>Built-in Web Research Engine (no install)</option>
      </select>

      <label class="ai-field-label" for="ai-url-inp">Ollama Local Endpoint</label>
      <input id="ai-url-inp" class="ai-custom-input" style="margin-top:0;" value="${escapeHtml(aiConfig.endpoint)}" placeholder="http://localhost:11434" />

      <label class="ai-field-label" for="ai-model-sel">Model (Qwen recommended)</label>
      <select id="ai-model-sel" class="ai-custom-input" style="margin-top:0;">${modelOptions}</select>

      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">
        <button type="button" class="primary-run-btn" id="ai-test-btn">Save &amp; Test Connection</button>
      </div>
      ${msg ? `<p class="archive-status" style="margin-top:10px;">${escapeHtml(msg)}</p>` : ""}

      <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border);">
        <div class="ai-field-label" style="margin-top:0;">Quick Free Setup (Windows PowerShell)</div>
        <div class="ai-code-box"><code>winget install Ollama.Ollama</code><button type="button" class="ai-copy-btn" data-copy="winget install Ollama.Ollama">Copy</button></div>
        <div class="ai-code-box"><code>ollama pull qwen2.5:3b</code><button type="button" class="ai-copy-btn" data-copy="ollama pull qwen2.5:3b">Copy</button></div>
        <div class="ai-code-box"><code>$env:OLLAMA_ORIGINS="*"; ollama serve</code><button type="button" class="ai-copy-btn" data-copy='$env:OLLAMA_ORIGINS="*"; ollama serve'>Copy</button></div>
        <p style="color:var(--text-muted);font-size:0.82rem;margin-top:8px;">
          Zero cost, zero API keys, runs privately on your laptop only. <strong>Security note:</strong> Never expose port 11434 to the public internet. Visitors on a hosted site automatically use the verified rule-based engine.
        </p>
      </div>
    `;

    dialog.querySelector("#ai-dlg-close").onclick = () => dialog.close();
    dialog.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy).catch(() => {});
        btn.textContent = "Copied!";
        window.setTimeout(() => { btn.textContent = "Copy"; }, 1200);
      };
    });
    dialog.querySelector("#ai-test-btn").onclick = async () => {
      aiConfig.mode = dialog.querySelector("#ai-mode-sel").value;
      aiConfig.endpoint = dialog.querySelector("#ai-url-inp").value.trim() || DEFAULT_AI_CONFIG.endpoint;
      aiConfig.model = dialog.querySelector("#ai-model-sel").value;
      saveAIConfig();
      const st = await probeOllama(2200);
      renderDialog(st.connected ? `Connected to Ollama! Active model: ${st.activeModel}` : "Still offline — run the 3 PowerShell commands below, then click Test again.");
    };
  };

  renderDialog();
  if (typeof dialog.showModal === "function") dialog.showModal();
}

async function openCareerRemovalStudio(question, key, savedState) {
  const era = CAREER_ERAS[key];
  const st = savedState || {
    seatId: era.seatOptions[0].id,
    teamStrength: "balanced", // "dominant" | "balanced" | "rivals"
    variance: "realistic", // "realistic" | "wild"
    seed: Math.floor(Math.random() * 90000) + 1000,
  };

  await probeOllama(1000);
  const wikiSources = await fetchWikipediaResearch(era.name, "", "career_removal");
  const wlPrev = document.getElementById("wlResults");
  if (wlPrev) wlPrev.hidden = true;
  document.body.classList.remove("wl-has-result");

  const sourcesHtml = wikiSources.length
    ? `<details class="ai-sources-box" open>
        <summary>Live Web Context (${wikiSources.length} Wikipedia)</summary>
        <div class="ai-source-list">${wikiSources.map((s) => `<a class="ai-source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(s.title)} &nearr;</strong><span>${escapeHtml(s.snippet)}</span></a>`).join("")}</div>
      </details>`
    : "";

  const renderForm = () => {
    resultArea.innerHTML = `
      <section class="setup-card ai-studio-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">Multi-Era Timeline Erasure &middot; ${era.span}</span>
            <h2 class="panel-title" style="margin-bottom:4px;">What if ${escapeHtml(era.name)} never existed?</h2>
          </div>
          <button type="button" class="ai-status-chip" id="ai-open-settings">
            <span class="ai-dot-inline ${aiStatus.connected ? "is-live" : ""}"></span>
            ${aiStatus.connected ? escapeHtml(aiStatus.activeModel) : "Connect Ollama"}
          </button>
        </div>
        <p class="panel-summary">
          Erasing <strong>${escapeHtml(era.name)}</strong> removes <strong>${era.titlesLost} World Championship${era.titlesLost === 1 ? "" : "s"}</strong> and reshapes every single title fight across <strong>${era.seasons.length} key seasons (${era.span})</strong>.
        </p>

        ${sourcesHtml}

        <div class="ai-q-card" style="--q-i:0">
          <div class="setup-q">1. Who inherits ${escapeHtml(era.name)}'s seat at ${escapeHtml(era.team)}?</div>
          <div class="option-grid">
            ${era.seatOptions.map((o) => `
              <button type="button" class="option-btn ${st.seatId === o.id ? "is-selected" : ""}" data-cr-seat="${o.id}">
                <span class="option-title">${escapeHtml(o.label)}</span>
                <span class="option-sub">${escapeHtml(o.sub)}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="ai-q-card" style="--q-i:1">
          <div class="setup-q">2. How strong is ${escapeHtml(era.team)} without ${escapeHtml(era.name)}'s feedback?</div>
          <div class="option-grid">
            <button type="button" class="option-btn ${st.teamStrength === "dominant" ? "is-selected" : ""}" data-cr-str="dominant">
              <span class="option-title">Car stays dominant</span>
              <span class="option-sub">Engineers carry the momentum — the replacement fights for every title.</span>
            </button>
            <button type="button" class="option-btn ${st.teamStrength === "balanced" ? "is-selected" : ""}" data-cr-str="balanced">
              <span class="option-title">Closer title battles</span>
              <span class="option-sub">Real runners-up trade championships down to the finale.</span>
            </button>
            <button type="button" class="option-btn ${st.teamStrength === "rivals" ? "is-selected" : ""}" data-cr-str="rivals">
              <span class="option-title">Rivals take over the era</span>
              <span class="option-sub">Without a generational anchor, chasing teams steal most crowns.</span>
            </button>
          </div>
        </div>

        <div class="ai-q-card" style="--q-i:2">
          <div class="setup-q">3. How wild should the alternate history be?</div>
          <div class="option-grid">
            <button type="button" class="option-btn ${st.variance === "realistic" ? "is-selected" : ""}" data-cr-var="realistic">
              <span class="option-title">Historically grounded</span>
              <span class="option-sub">Closely tracks each season's real runner-up &amp; car pace.</span>
            </button>
            <button type="button" class="option-btn ${st.variance === "wild" ? "is-selected" : ""}" data-cr-var="wild">
              <span class="option-title">Butterfly-effect chaos</span>
              <span class="option-sub">Big driver moves create shock champions across multiple eras.</span>
            </button>
          </div>
        </div>

        <div class="setup-footer">
          <span class="live-summary">${era.seasons.length} key seasons (${era.span}) &middot; ${era.titlesLost} titles up for grabs</span>
          <button type="button" class="primary-run-btn ready" id="cr-run-btn">Rewrite ${era.span} History &rarr;</button>
        </div>
      </section>
    `;

    document.getElementById("ai-open-settings").onclick = openAISettingsDialog;
    resultArea.querySelectorAll("[data-cr-seat]").forEach((b) => { b.onclick = () => { st.seatId = b.dataset.crSeat; renderForm(); }; });
    resultArea.querySelectorAll("[data-cr-str]").forEach((b) => { b.onclick = () => { st.teamStrength = b.dataset.crStr; renderForm(); }; });
    resultArea.querySelectorAll("[data-cr-var]").forEach((b) => { b.onclick = () => { st.variance = b.dataset.crVar; renderForm(); }; });
    document.getElementById("cr-run-btn").onclick = () => renderCareerRemovalResult(question, era, st, wikiSources);
  };

  resultArea.hidden = false;
  hero.classList.add("has-result");
  renderForm();
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function renderCareerRemovalResult(question, era, st, wikiSources) {
  const rng = makeRng(st.seed);
  const seat = era.seatOptions.find((o) => o.id === st.seatId) || era.seatOptions[0];
  const repName = seat.label.replace(/\s+(stays|promoted|leads|joins).*$/i, "").replace(/\/.*$/, "").trim();
  const titleCounts = {};

  const rows = era.seasons.map((s) => {
    const candidates = [...new Set([repName, ...s.rivals])].filter((n) => n && n !== era.name && !n.includes("No clear"));
    const scored = candidates.map((name, idx) => {
      let score = 90 - idx * 6 + (rng() - 0.5) * (st.variance === "wild" ? 24 : 9);
      if (name === s.realRunner) score += 7;
      if (name === repName) {
        score += st.teamStrength === "dominant" ? 9 : st.teamStrength === "rivals" ? -7 : 2;
      }
      if (s.realChamp !== era.name && name === s.realChamp) score += 10;
      return { name, score };
    }).sort((a, b) => b.score - a.score);

    const newChamp = scored[0].name;
    const newRunner = scored[1] ? scored[1].name : s.realRunner;
    titleCounts[newChamp] = (titleCounts[newChamp] || 0) + 1;
    const flipped = newChamp !== s.realChamp;
    return { ...s, newChamp, newRunner, flipped };
  });

  const board = Object.entries(titleCounts).sort((a, b) => b[1] - a[1]);
  const flippedCount = rows.filter((r) => r.flipped).length;

  lastScenario = {
    year: era.span,
    standings: board.map(([driver, wins], i) => ({
      pos: `P${i + 1}`, driver, team: "Rewritten Titles", points: wins, wins, poles: "—", podiums: "—", fl: "—", dnfs: "—",
    })),
    rounds: [],
  };

  resultArea.innerHTML = `
    <article class="result-card ai-studio-card">
      <span class="kicker">Rewritten F1 History &middot; ${era.span}</span>
      <h2 class="panel-title">A World Without ${escapeHtml(era.name)}</h2>
      <p class="panel-summary"><strong>${flippedCount} of ${rows.length}</strong> key championships changed hands. Seat plan: <strong>${escapeHtml(seat.label)}</strong>.</p>

      <div class="champion-box">
        <div class="champ-left">
          ${renderDriverAvatar(board[0][0], "", "lg")}
          <div>
            <div class="champion-label">Biggest Winner of This Timeline</div>
            <div class="champion-name">${escapeHtml(board[0][0])}</div>
            <div class="champion-team">${board[0][1]} rewritten title${board[0][1] === 1 ? "" : "s"} in this span</div>
          </div>
        </div>
        <div class="champion-stats">
          <div class="champion-pts">${flippedCount}</div>
          <div class="champion-sub">titles flipped</div>
        </div>
      </div>

      <div id="cr-verdict-box" class="ai-verdict-box" style="margin-bottom:22px;">
        <span class="kicker" style="margin-bottom:2px;">Historian Summary &middot; ${aiStatus.connected && aiConfig.mode !== "research" ? escapeHtml(aiStatus.activeModel) : "Timeline Analysis"}</span>
        <p class="ai-verdict-copy" id="cr-verdict-text">In a timeline without ${escapeHtml(era.name)}, ${board.map(([n, c]) => `${n} (${c} title${c === 1 ? "" : "s"})`).join(", ")} define the ${era.span} era. Choosing "${escapeHtml(seat.label)}" reshaped ${flippedCount} championship outcome${flippedCount === 1 ? "" : "s"}.</p>
      </div>

      <div class="section-heading">
        <span>Year-by-Year Alternate Timeline</span>
        <span class="section-sub">${era.span} World Championships</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Year</th><th>Real Champion</th><th>New Champion</th><th>Runner-Up</th><th>Domino Effect</th></tr></thead>
          <tbody>
            ${rows.map((r) => `
              <tr>
                <td><strong>${r.year}</strong></td>
                <td>${escapeHtml(r.realChamp)}</td>
                <td class="${r.flipped ? "delta-pos" : ""}"><strong><button type="button" class="wl-driver-btn" data-driver="${WL.driverId(r.newChamp)}" data-name="${escapeHtml(r.newChamp)}">${escapeHtml(r.newChamp)}</button></strong>${r.flipped ? " ★" : ""}</td>
                <td>${escapeHtml(r.newRunner)}</td>
                <td class="story-cell">${escapeHtml(r.note)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="result-actions">
        <div class="lab-inline-actions">
          <button type="button" class="primary-run-btn" id="cr-reroll-btn">Re-roll Alternate Timeline</button>
          <button type="button" class="secondary-btn" id="cr-edit-btn">Change Answers</button>
        </div>
      </div>
    </article>
  `;

  document.getElementById("cr-reroll-btn").onclick = () => { st.seed = (st.seed + 1997) % 999991; renderCareerRemovalResult(question, era, st, wikiSources); };
  document.getElementById("cr-edit-btn").onclick = () => openCareerRemovalStudio(question, findCareerRemovalKey(question), st);
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  // Stream real Qwen/Ollama editorial essay if connected
  if (aiStatus.connected && aiConfig.mode !== "research") {
    const vEl = document.getElementById("cr-verdict-text");
    const facts = rows.map((r) => `${r.year}: real ${r.realChamp} -> new ${r.newChamp} (runner-up ${r.newRunner})`).join("; ");
    try {
      await WL.stream(aiStatus.activeModel, [
        { role: "system", content: "You are a crisp Formula 1 historian. Use ONLY the facts provided. Under 130 words. Explain how removing the driver reshaped the era." },
        { role: "user", content: `Question: "${question}". Seat: ${seat.label}. Results: ${facts}` },
      ], (text) => { if (vEl) vEl.textContent = text; });
    } catch (_) {}
  }
}

// Shared Actual vs What-If Horizontal Points Bars (DESIGN.md tokens)
function buildPointsComparisonBars(items, title = "Actual vs What-If Points") {
  if (!Array.isArray(items) || !items.length) return "";
  const maxPts = Math.max(1, ...items.map((x) => Math.max(Number(x.actual) || 0, Number(x.whatIf) || 0)));
  const fmt = (n) => Number.isInteger(n) ? String(n) : Number(n).toFixed(1).replace(/\.0$/, "");
  const rows = items.map((x) => {
    const a = Number(x.actual) || 0;
    const w = Number(x.whatIf) || 0;
    const diff = Number((w - a).toFixed(1));
    const aPct = a > 0 ? Math.max(15, Math.round((a / maxPts) * 1000) / 10) : 0;
    const wPct = w > 0 ? Math.max(15, Math.round((w / maxPts) * 1000) / 10) : 0;
    const diffTxt = diff > 0 ? `+${fmt(diff)}` : diff < 0 ? `${fmt(diff)}` : "0";
    const diffCls = diff > 0 ? "aim-pos" : diff < 0 ? "aim-neg" : "aim-flat";
    return `<div class="pbar-row">
      <div class="pbar-driver">
        ${typeof renderDriverAvatar === "function" ? renderDriverAvatar(x.driver, x.team || "", "sm") : ""}
        <div class="pbar-meta"><strong>${escapeHtml(x.driver)}</strong><small>${escapeHtml(x.team || "")}</small></div>
      </div>
      <div class="pbar-tracks">
        <div class="pbar-track"><div class="pbar-fill is-whatif" style="width:${wPct}%"><span>${fmt(w)}</span></div></div>
        <div class="pbar-track"><div class="pbar-fill is-actual" style="width:${aPct}%"><span>${fmt(a)}</span></div></div>
      </div>
      <div class="pbar-delta ${diffCls}">${diffTxt}</div>
    </div>`;
  }).join("");
  return `<section class="pbar-panel" aria-label="${escapeAttr(title)}">
    <div class="pbar-head">
      <span>${escapeHtml(title)}</span>
      <span class="pbar-legend"><i class="lg-whatif"></i>What-If <i class="lg-actual"></i>Actual</span>
    </div>
    <div class="pbar-list">${rows}</div>
  </section>`;
}

// =========================================================
// 17. EXACT FACT-DELTA PROOF ENGINE ("AI MODE")
//     Starts from REAL historical standings & race results,
//     applies ONLY the exact requested swaps (zero double-
//     counting!), shows step-by-step proof tables, live
//     toggles, Constructors impact, & optional Ollama story.
// =========================================================
const EXACT_FACT_DATASETS = {
  lando2024: {
    id: "lando2024",
    year: 2024,
    focalDriver: "Lando Norris",
    focalTeam: "McLaren",
    rivalDriver: "Max Verstappen",
    rivalTeam: "Red Bull Racing",
    title: "2024 Exact Fact-Delta Analysis · Lando Norris",
    baseDrivers: [
      { driver: "Max Verstappen", team: "Red Bull Racing", points: 437, wins: 9 },
      { driver: "Lando Norris", team: "McLaren", points: 374, wins: 4 },
      { driver: "Charles Leclerc", team: "Ferrari", points: 356, wins: 3 },
      { driver: "Oscar Piastri", team: "McLaren", points: 292, wins: 2 },
      { driver: "Carlos Sainz", team: "Ferrari", points: 290, wins: 2 },
      { driver: "George Russell", team: "Mercedes", points: 245, wins: 2 },
      { driver: "Lewis Hamilton", team: "Mercedes", points: 223, wins: 2 },
      { driver: "Sergio Pérez", team: "Red Bull Racing", points: 152, wins: 0 },
      { driver: "Fernando Alonso", team: "Aston Martin", points: 70, wins: 0 },
      { driver: "Pierre Gasly", team: "Alpine", points: 42, wins: 0 },
    ],
    baseConstructors: {
      McLaren: 666,
      Ferrari: 652,
      "Red Bull Racing": 589,
      Mercedes: 468,
    },
    poles: [
      {
        id: "esp",
        race: "Spain",
        actual: "NOR P2 (19, FL) / VER P1 (25)",
        hyp: "NOR P1 (26, FL) / VER P2 (18)",
        realPos: 2,
        gain: 7,
        deltas: { "Lando Norris": 7, "Max Verstappen": -7 },
        winSteal: "Max Verstappen",
        notes: "VER loses P1→P2 (−7 pts, −1 win)",
      },
      {
        id: "hun",
        race: "Hungary",
        actual: "NOR P2 (18) / VER P5 (10)",
        hyp: "NOR P1 (25) / VER P5 (10)",
        realPos: 2,
        gain: 7,
        deltas: { "Lando Norris": 7, "Oscar Piastri": -7 },
        winSteal: "Oscar Piastri",
        notes: "PIA loses P1→P2 (−7 pts, −1 win)",
      },
      {
        id: "ned",
        race: "Netherlands",
        actual: "NOR P1 (26, FL)",
        hyp: "Already won",
        realPos: 1,
        gain: 0,
        deltas: {},
        winSteal: null,
        notes: "Converted pole to victory",
      },
      {
        id: "ita",
        race: "Italy (Monza)",
        actual: "NOR P3 (16, FL) / VER P6 (8)",
        hyp: "NOR P1 (26, FL) / VER P6 (8)",
        realPos: 3,
        gain: 10,
        deltas: { "Lando Norris": 10, "Charles Leclerc": -7, "Oscar Piastri": -3 },
        winSteal: "Charles Leclerc",
        notes: "LEC −7 (−1W), PIA −3",
      },
      {
        id: "sgp",
        race: "Singapore",
        actual: "NOR P1 (25)",
        hyp: "Already won",
        realPos: 1,
        gain: 0,
        deltas: {},
        winSteal: null,
        notes: "Converted pole to victory",
      },
      {
        id: "usa",
        race: "United States",
        actual: "NOR P4 (12) / VER P3 (15)",
        hyp: "NOR P1 (25) / VER P4 (12)",
        realPos: 4,
        gain: 13,
        deltas: { "Lando Norris": 13, "Charles Leclerc": -7, "Carlos Sainz": -3, "Max Verstappen": -3 },
        winSteal: "Charles Leclerc",
        notes: "LEC −7 (−1W), SAI −3, VER −3",
      },
      {
        id: "bra",
        race: "São Paulo (Wet)",
        actual: "NOR P6 (8) / VER P1 (26, FL)",
        hyp: "NOR P1 (25) / VER P2 (19, FL)",
        realPos: 6,
        gain: 17,
        alsoWet: true,
        deltas: { "Lando Norris": 17, "Max Verstappen": -7, "Pierre Gasly": -3, "George Russell": -2, "Charles Leclerc": -2 },
        winSteal: "Max Verstappen",
        notes: "VER −7 (−1W), GAS −3, RUS −2, LEC −2 (Ocon P2→P3 −3)",
        extraTeamDeltas: { Alpine: -3 },
      },
      {
        id: "adh",
        race: "Abu Dhabi",
        actual: "NOR P1 (25)",
        hyp: "Already won",
        realPos: 1,
        gain: 0,
        deltas: {},
        winSteal: null,
        notes: "Converted pole to victory",
      },
    ],
    extraWet: [
      {
        id: "can",
        race: "Canada (Wet)",
        actual: "NOR P2 (18) / VER P1 (25)",
        hyp: "NOR P1 (25) / VER P2 (18)",
        realPos: 2,
        gain: 7,
        deltas: { "Lando Norris": 7, "Max Verstappen": -7 },
        winSteal: "Max Verstappen",
        notes: "VER loses P1→P2 (−7 pts, −1 win)",
      },
      {
        id: "gbr",
        race: "Great Britain (Wet)",
        actual: "NOR P3 (15) / VER P2 (18)",
        hyp: "NOR P1 (25) / VER P3 (15)",
        realPos: 3,
        gain: 10,
        deltas: { "Lando Norris": 10, "Lewis Hamilton": -7, "Max Verstappen": -3 },
        winSteal: "Lewis Hamilton",
        notes: "HAM −7 (−1W), VER −3",
      },
    ],
  },
};

function matchExactFactQuery(question) {
  const q = String(question || "").toLowerCase();
  const is2024 = q.includes("2024") || (!/\b(19[5-9]\d|20[0-2]\d)\b/.test(q) && (q.includes("norris") || q.includes("lando")));
  const isLando = q.includes("lando") || q.includes("norris");
  const wantPoles = /pole|qualif/.test(q);
  const wantWet = /wet|rain|silverstone|canada|s[aã]o paulo|brazil/.test(q);

  if (is2024 && isLando && (wantPoles || wantWet)) {
    return {
      key: "lando2024",
      wantPoles,
      wantWet,
    };
  }
  return null;
}

function computeExactFactDelta(ds, selectedPoleIds, selectedWetIds) {
  const driverMap = {};
  ds.baseDrivers.forEach((d) => {
    driverMap[d.driver] = { ...d, basePoints: d.points, baseWins: d.wins, delta: 0, winDelta: 0 };
  });
  const constructorMap = { ...ds.baseConstructors };
  const teamByDriver = {};
  ds.baseDrivers.forEach((d) => { teamByDriver[d.driver] = d.team; });

  const appliedPoles = [];
  const appliedWet = [];
  let poleGain = 0;
  let wetGain = 0;
  let rivalPoleLoss = 0;
  let rivalWetLoss = 0;

  const applyRace = (race, bucket) => {
    if (race.realPos === 1) return;
    if (bucket === "pole") {
      appliedPoles.push(race);
      poleGain += race.gain;
      rivalPoleLoss += race.deltas[ds.rivalDriver] || 0;
    } else {
      appliedWet.push(race);
      wetGain += race.gain;
      rivalWetLoss += race.deltas[ds.rivalDriver] || 0;
    }
    driverMap[ds.focalDriver].wins += 1;
    driverMap[ds.focalDriver].winDelta += 1;
    if (race.winSteal && driverMap[race.winSteal]) {
      driverMap[race.winSteal].wins -= 1;
      driverMap[race.winSteal].winDelta -= 1;
    }
    Object.keys(race.deltas).forEach((name) => {
      const diff = race.deltas[name];
      if (driverMap[name]) {
        driverMap[name].points += diff;
        driverMap[name].delta += diff;
      }
      const team = teamByDriver[name];
      if (team && constructorMap[team] !== undefined) {
        constructorMap[team] += diff;
      }
    });
    if (race.extraTeamDeltas) {
      Object.keys(race.extraTeamDeltas).forEach((t) => {
        if (constructorMap[t] !== undefined) constructorMap[t] += race.extraTeamDeltas[t];
      });
    }
  };

  ds.poles.forEach((r) => {
    if (selectedPoleIds.has(r.id)) applyRace(r, "pole");
  });
  ds.extraWet.forEach((r) => {
    if (selectedWetIds.has(r.id)) applyRace(r, "wet");
  });

  const standings = Object.values(driverMap).sort((a, b) => b.points - a.points || b.wins - a.wins);
  const constructors = Object.keys(constructorMap)
    .map((team) => ({
      team,
      base: ds.baseConstructors[team],
      points: constructorMap[team],
      delta: constructorMap[team] - ds.baseConstructors[team],
    }))
    .sort((a, b) => b.points - a.points);

  return {
    standings,
    constructors,
    poleGain,
    wetGain,
    rivalPoleLoss,
    rivalWetLoss,
    appliedPoles,
    appliedWet,
  };
}

async function openExactFactDeltaLab(question, match) {
  const ds = EXACT_FACT_DATASETS[match.key];
  const selectedPoles = new Set(match.wantPoles ? ds.poles.filter((r) => r.realPos !== 1).map((r) => r.id) : []);
  const selectedWet = new Set(match.wantWet ? ds.extraWet.map((r) => r.id) : []);
  // If user asked ONLY for wet races (not poles), still include São Paulo once!
  if (!match.wantPoles && match.wantWet) {
    ds.poles.filter((r) => r.alsoWet).forEach((r) => selectedPoles.add(r.id));
  }

  const render = () => {
    const res = computeExactFactDelta(ds, selectedPoles, selectedWet);
    const champ = res.standings[0];
    const runner = res.standings[1];
    const margin = champ.points - runner.points;
    const nor = res.standings.find((d) => d.driver === ds.focalDriver);
    const ver = res.standings.find((d) => d.driver === ds.rivalDriver);
    const mcl = res.constructors.find((c) => c.team === "McLaren");
    const saoActive = selectedPoles.has("bra");
    const totalRacesFlipped = res.appliedPoles.length + res.appliedWet.length;

    const poleButtons = ds.poles.map((r) => {
      const locked = r.realPos === 1;
      const active = selectedPoles.has(r.id);
      const badge = locked ? "Already won" : `P${r.realPos}→P1 (+${r.gain})`;
      return `<button type="button" class="aim-pill ${active ? "is-on" : ""} ${locked ? "is-locked" : ""}" data-aim-pole="${r.id}" ${locked ? "disabled" : ""}>
        <span>${escapeHtml(r.race)}</span>
        <small>${badge}</small>
      </button>`;
    }).join("");

    const wetButtons = ds.extraWet.map((r) => {
      const active = selectedWet.has(r.id);
      return `<button type="button" class="aim-pill ${active ? "is-on" : ""}" data-aim-wet="${r.id}">
        <span>${escapeHtml(r.race)}</span>
        <small>P${r.realPos}→P1 (+${r.gain})</small>
      </button>`;
    }).join("");

    const poleRows = ds.poles.filter((r) => r.realPos !== 1).map((r) => {
      const on = selectedPoles.has(r.id);
      const vLoss = r.deltas[ds.rivalDriver] || 0;
      return `<tr class="${on ? "aim-row-on" : "aim-row-off"}">
        <td><strong>${escapeHtml(r.race)}</strong>${r.alsoWet ? ' <span class="aim-tag">Also Wet</span>' : ""}</td>
        <td>${escapeHtml(r.actual)}</td>
        <td>${on ? escapeHtml(r.hyp) : "Unchanged"}</td>
        <td class="aim-pos">${on ? "+" + r.gain : "0"}</td>
        <td class="aim-neg">${on && vLoss ? vLoss : "0"}</td>
        <td>${escapeHtml(on ? r.notes : "Toggle on to apply")}</td>
      </tr>`;
    }).join("");

    const wetRows = ds.extraWet.map((r) => {
      const on = selectedWet.has(r.id);
      const vLoss = r.deltas[ds.rivalDriver] || 0;
      return `<tr class="${on ? "aim-row-on" : "aim-row-off"}">
        <td><strong>${escapeHtml(r.race)}</strong></td>
        <td>${escapeHtml(r.actual)}</td>
        <td>${on ? escapeHtml(r.hyp) : "Unchanged"}</td>
        <td class="aim-pos">${on ? "+" + r.gain : "0"}</td>
        <td class="aim-neg">${on && vLoss ? vLoss : "0"}</td>
        <td>${escapeHtml(on ? r.notes : "Toggle on to apply")}</td>
      </tr>`;
    }).join("");

    const standingsRows = res.standings.map((d, idx) => {
      const deltaTxt = d.delta > 0 ? `+${d.delta}` : d.delta < 0 ? `${d.delta}` : "0";
      const deltaCls = d.delta > 0 ? "aim-pos" : d.delta < 0 ? "aim-neg" : "aim-flat";
      return `<tr>
        <td><strong>P${idx + 1}</strong></td>
        <td><span class="driver-cell">${renderDriverAvatar(d.driver, d.team, "sm")}<strong><button type="button" class="wl-driver-btn" data-driver="${escapeAttr(WL.driverId(d.driver))}" data-name="${escapeAttr(d.driver)}">${escapeHtml(d.driver)}</button></strong></span></td>
        <td>${escapeHtml(d.team)}</td>
        <td class="pts-cell">${d.points}</td>
        <td class="${deltaCls}">${deltaTxt}</td>
        <td>${d.wins}${d.winDelta ? ` <small class="${deltaCls}">(${d.winDelta > 0 ? "+" : ""}${d.winDelta})</small>` : ""}</td>
      </tr>`;
    }).join("");

    const ctorHtml = res.constructors.map((c) => {
      const dTxt = c.delta > 0 ? `+${c.delta}` : c.delta < 0 ? `${c.delta}` : "0";
      const dCls = c.delta > 0 ? "aim-pos" : c.delta < 0 ? "aim-neg" : "aim-flat";
      return `<div class="aim-ctor-card">
        <span class="aim-ctor-team">${escapeHtml(c.team)}</span>
        <strong class="aim-ctor-pts">${c.points}</strong>
        <span class="aim-ctor-diff ${dCls}">${dTxt} vs real (${c.base})</span>
      </div>`;
    }).join("");

    resultArea.innerHTML = `
      <article class="result-card aim-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">Exact Fact-Delta Mode &middot; 2024 Official Results</span>
            <h2 class="panel-title" style="margin-bottom:4px;">${escapeHtml(champ.driver)} wins 2024 by ${margin} points</h2>
          </div>
          <span class="aim-verified-badge">${totalRacesFlipped} race${totalRacesFlipped === 1 ? "" : "s"} flipped &middot; 0 fake data</span>
        </div>

        <p class="aim-lead">
          <strong>${escapeHtml(question)}</strong> &mdash; Starting from real 2024 totals (VER <strong>437</strong>, NOR <strong>374</strong>):
          <strong>Lando Norris</strong> reaches <strong>${nor.points} pts (${nor.wins} wins)</strong> vs
          <strong>Max Verstappen</strong> on <strong>${ver.points} pts (${ver.wins} wins)</strong>.
          ${saoActive ? "<em>São Paulo is counted once only (no double-counting as both pole &amp; wet).</em>" : ""}
        </p>

        <div class="aim-kpi-grid">
          <div class="aim-kpi aim-kpi-win">
            <div class="aim-kpi-head">${renderDriverAvatar(champ.driver, champ.team, "sm")}<span>New Champion</span></div>
            <strong>${escapeHtml(champ.driver)}</strong>
            <small>${champ.points} pts &middot; ${champ.wins} wins</small>
          </div>
          <div class="aim-kpi">
            <span>Lando Delta</span>
            <strong class="aim-pos">+${res.poleGain + res.wetGain}</strong>
            <small>+${res.poleGain} poles &middot; +${res.wetGain} extra wet</small>
          </div>
          <div class="aim-kpi">
            <span>Max Delta</span>
            <strong class="aim-neg">${res.rivalPoleLoss + res.rivalWetLoss}</strong>
            <small>${res.rivalPoleLoss} poles &middot; ${res.rivalWetLoss} extra wet</small>
          </div>
          <div class="aim-kpi">
            <span>McLaren Constructors</span>
            <strong>${mcl ? mcl.points : 666}</strong>
            <small>${mcl && mcl.delta >= 0 ? "+" : ""}${mcl ? mcl.delta : 0} vs real 666</small>
          </div>
        </div>

        ${buildPointsComparisonBars(res.standings.slice(0, 5).map((d) => ({ driver: d.driver, team: d.team, actual: d.basePoints, whatIf: d.points })), "Top 5: Actual vs What-If Points")}

        <div class="aim-toggle-group">
          <div class="section-heading" style="margin-top:4px;">
            <span>Toggle Pole &amp; Wet Swaps Live</span>
            <span class="section-sub">Click any race to flip it on/off</span>
          </div>
          <div class="aim-pill-row">${poleButtons}${wetButtons}</div>
          <div class="aim-presets">
            <button type="button" class="wl-btn" data-aim-preset="poles">Poles only (428–420)</button>
            <button type="button" class="wl-btn" data-aim-preset="wet">Wet only (408–420)</button>
            <button type="button" class="wl-btn" data-aim-preset="both">Poles + Wet (445–410)</button>
            <button type="button" class="wl-btn" data-aim-preset="real">Reset to Real 2024</button>
          </div>
        </div>

        <div class="section-heading">
          <span>1. Converting Lando's 8 Real Pole Positions</span>
          <span class="section-sub">3 already won (NED, SGP, ADH) &middot; 5 flippable</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Grand Prix</th><th>Actual (NOR / VER)</th><th>Hypothetical</th><th>NOR Gain</th><th>VER Loss</th><th>Impact</th></tr></thead>
            <tbody>${poleRows}</tbody>
          </table>
        </div>

        <div class="section-heading">
          <span>2. Remaining Rain-Affected Races in 2024</span>
          <span class="section-sub">São Paulo already counted above when toggled</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Grand Prix</th><th>Actual (NOR / VER)</th><th>Hypothetical</th><th>NOR Gain</th><th>VER Loss</th><th>Impact</th></tr></thead>
            <tbody>${wetRows}</tbody>
          </table>
        </div>

        <div class="section-heading">
          <span>Updated 2024 Top-10 Standings</span>
          <span class="section-sub">Click any driver name for career stats</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Pts</th><th>+/−</th><th>Wins</th></tr></thead>
            <tbody>${standingsRows}</tbody>
          </table>
        </div>

        <div class="section-heading">
          <span>Constructors' Championship Impact</span>
          <span class="section-sub">Real 2024 vs flipped totals</span>
        </div>
        <div class="aim-ctor-grid">${ctorHtml}</div>

        <div class="aim-ai-box" id="aim-ollama-box" ${aiStatus.connected ? "" : "hidden"}>
          <div class="kicker" style="margin-bottom:4px;">AI-written story, not fact &middot; Local Ollama (${escapeHtml(aiStatus.activeModel || "Ollama")})</div>
          <p id="aim-ollama-text" class="ai-verdict-copy">Analyzing the verified numbers...</p>
        </div>

        <div class="aim-followups">
          <span class="wl-lab-label">Follow up:</span>
          <button type="button" class="chip" data-aim-fu="archive2024">Browse real 2024 Archive</button>
          <button type="button" class="chip" data-aim-fu="alonso2012">What if Alonso won 2012?</button>
          <button type="button" class="chip" data-aim-fu="lab2021">Flip 2021 Title Fight</button>
          <button type="button" class="chip" data-aim-fu="lab2008">Flip 2008 Title Fight</button>
        </div>
      </article>
    `;

    resultArea.querySelectorAll("[data-aim-pole]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.aimPole;
        if (selectedPoles.has(id)) selectedPoles.delete(id);
        else selectedPoles.add(id);
        render();
      };
    });
    resultArea.querySelectorAll("[data-aim-wet]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.aimWet;
        if (selectedWet.has(id)) selectedWet.delete(id);
        else selectedWet.add(id);
        render();
      };
    });
    resultArea.querySelectorAll("[data-aim-preset]").forEach((btn) => {
      btn.onclick = () => {
        const mode = btn.dataset.aimPreset;
        selectedPoles.clear();
        selectedWet.clear();
        if (mode === "poles" || mode === "both") {
          ds.poles.filter((r) => r.realPos !== 1).forEach((r) => selectedPoles.add(r.id));
        }
        if (mode === "wet" || mode === "both") {
          ds.extraWet.forEach((r) => selectedWet.add(r.id));
          selectedPoles.add("bra");
        }
        render();
      };
    });
    resultArea.querySelectorAll("[data-aim-fu]").forEach((btn) => {
      btn.onclick = () => {
        const f = btn.dataset.aimFu;
        if (f === "archive2024") openRealArchiveWizard("2024");
        else if (f === "alonso2012") openAlonso2012Wizard();
        else if (f === "lab2021" && typeof WL !== "undefined" && WL.openLab) WL.openLab(2021, document.getElementById("wlLabBody"));
        else if (f === "lab2008" && typeof WL !== "undefined" && WL.openLab) WL.openLab(2008, document.getElementById("wlLabBody"));
      };
    });

    resultArea.hidden = false;
    hero.classList.add("has-result");
    if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
  };

  render();
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  // Optional live Ollama commentary using ONLY verified exact math (zero hallucination!)
  if (aiStatus.connected && aiConfig.mode !== "research") {
    const res = computeExactFactDelta(ds, selectedPoles, selectedWet);
    const champ = res.standings[0];
    const runner = res.standings[1];
    const nor = res.standings.find((d) => d.driver === ds.focalDriver);
    const ver = res.standings.find((d) => d.driver === ds.rivalDriver);
    const mcl = res.constructors.find((c) => c.team === "McLaren");
    const vEl = document.getElementById("aim-ollama-text");
    const facts = `Real 2024: VER 437 (9W), NOR 374 (4W), McLaren 666. Exact swap applied (${res.appliedPoles.length} lost poles, ${res.appliedWet.length} extra wet races; São Paulo counted once): NOR ${nor.points} (${nor.wins}W, +${res.poleGain + res.wetGain}), VER ${ver.points} (${ver.wins}W, ${res.rivalPoleLoss + res.rivalWetLoss}), champion ${champ.driver} by ${champ.points - runner.points} pts, McLaren Constructors ${mcl ? mcl.points : 666}.`;
    try {
      await WL.stream(aiStatus.activeModel, [
        { role: "system", content: "You are a sharp Formula 1 analyst. Use ONLY the exact numbers in FACTS. Never invent numbers. Under 110 words." },
        { role: "user", content: `Question: "${question}"\nFACTS: ${facts}` },
      ], (text) => { if (vEl) vEl.textContent = text; });
    } catch (_) {
      const box = document.getElementById("aim-ollama-box");
      if (box) box.hidden = true;
    }
  }
}

const SINGLE_RACE_FLIPS = {
  norris_russia_2021: {
    year: 2021,
    totalRounds: 22,
    round: 15,
    gp: "Russian GP (Sochi)",
    date: "26 September 2021",
    winner: "Lando Norris",
    winnerTeam: "McLaren",
    headline: "Lando Norris takes his first F1 win — and Max Verstappen actually widens his 2021 lead!",
    realStory: "Norris started on pole in Sochi and led late on slick tyres as rain hit. Staying out cost him P1 — he slid off and finished P7 (+1 fastest lap = 7 pts) while Lewis Hamilton took his 100th win.",
    whatIfNote: "This swaps only Round 15 of the 22-round 2021 season (ignoring knock-on effects across the final 7 races).",
    baseStandings: [
      { driver: "Max Verstappen", team: "Red Bull Racing", points: 395.5, wins: 10 },
      { driver: "Lewis Hamilton", team: "Mercedes", points: 387.5, wins: 8 },
      { driver: "Valtteri Bottas", team: "Mercedes", points: 226, wins: 1 },
      { driver: "Sergio Pérez", team: "Red Bull Racing", points: 190, wins: 1 },
      { driver: "Carlos Sainz", team: "Ferrari", points: 164.5, wins: 0 },
      { driver: "Lando Norris", team: "McLaren", points: 160, wins: 0 },
      { driver: "Charles Leclerc", team: "Ferrari", points: 159, wins: 0 },
      { driver: "Daniel Ricciardo", team: "McLaren", points: 115, wins: 1 },
      { driver: "Pierre Gasly", team: "AlphaTauri", points: 110, wins: 0 },
      { driver: "Fernando Alonso", team: "Alpine", points: 81, wins: 0 },
    ],
    raceChanges: [
      { driver: "Lando Norris", team: "McLaren", before: "P7 (6 + 1 FL = 7)", after: "P1 (25 + 1 FL = 26)", delta: 19, winDelta: 1 },
      { driver: "Lewis Hamilton", team: "Mercedes", before: "P1 (25)", after: "P2 (18)", delta: -7, winDelta: -1 },
      { driver: "Max Verstappen", team: "Red Bull Racing", before: "P2 (18)", after: "P3 (15)", delta: -3, winDelta: 0 },
      { driver: "Carlos Sainz", team: "Ferrari", before: "P3 (15)", after: "P4 (12)", delta: -3, winDelta: 0 },
      { driver: "Daniel Ricciardo", team: "McLaren", before: "P4 (12)", after: "P5 (10)", delta: -2, winDelta: 0 },
      { driver: "Valtteri Bottas", team: "Mercedes", before: "P5 (10)", after: "P6 (8)", delta: -2, winDelta: 0 },
      { driver: "Fernando Alonso", team: "Alpine", before: "P6 (8)", after: "P7 (6)", delta: -2, winDelta: 0 },
    ],
    sources: [
      { title: "2021 Russian Grand Prix (Wikipedia)", url: "https://en.wikipedia.org/wiki/2021_Russian_Grand_Prix" },
      { title: "2021 Formula One World Championship (Wikipedia)", url: "https://en.wikipedia.org/wiki/2021_Formula_One_World_Championship" },
    ],
  },
};

// Live Jolpica-driven Single-Race Flip definitions (zero guessed/AI results!)
const JOLPICA_SINGLE_RACE_FLIPS = {
  hamilton_abu_dhabi_2021: {
    key: "hamilton_abu_dhabi_2021",
    label: "Hamilton wins Abu Dhabi 2021",
    year: 2021,
    driverId: "hamilton",
    driverName: "Lewis Hamilton",
    targetPos: 1,
    gpMatch: /abu dhabi/i,
    isAssumption: false,
    note: "Moves Lewis Hamilton to P1 using real official 2021 Abu Dhabi GP results from Jolpica and shifts every displaced driver down 1 position (with 2021 fastest-lap top-10 bonus rule).",
  },
  massa_singapore_2008: {
    key: "massa_singapore_2008",
    label: "Massa wins Singapore 2008",
    year: 2008,
    driverId: "massa",
    driverName: "Felipe Massa",
    targetPos: 1,
    gpMatch: /singapore/i,
    isAssumption: false,
    note: "Moves Felipe Massa to P1 using real official 2008 Singapore GP results from Jolpica and recalculates using the 2008 10-8-6-5-4-3-2-1 points system.",
  },
  vettel_germany_2018: {
    key: "vettel_germany_2018",
    label: "Vettel wins Germany 2018",
    year: 2018,
    driverId: "vettel",
    driverName: "Sebastian Vettel",
    targetPos: 1,
    gpMatch: /german/i,
    isAssumption: false,
    note: "Moves Sebastian Vettel from his real retirement to P1 using real official 2018 German GP results from Jolpica (2018 25-18-15-12-10-8-6-4-2-1 points, no FL bonus).",
  },
  leclerc_monaco_2022: {
    key: "leclerc_monaco_2022",
    label: "Leclerc wins Monaco 2022",
    year: 2022,
    driverId: "leclerc",
    driverName: "Charles Leclerc",
    targetPos: 1,
    gpMatch: /monaco/i,
    isAssumption: false,
    note: "Moves Charles Leclerc to P1 using real official 2022 Monaco GP results from Jolpica (2022 points + fastest-lap top-10 bonus rule).",
  },
  alonso_suzuka_2012: {
    key: "alonso_suzuka_2012",
    label: "Alonso P5 at Suzuka 2012",
    year: 2012,
    driverId: "alonso",
    driverName: "Fernando Alonso",
    targetPos: 5,
    gpMatch: /japan/i,
    isAssumption: true,
    note: "Assumption: Fernando Alonso retired on Lap 1 at Suzuka 2012, so finishing P5 is an assumed counterfactual outcome. Real race results & standings come straight from Jolpica (2012 25-18-15-12-10-8-6-4-2-1 points).",
  },
};

function getSeasonPointsTable(year) {
  const y = Number(year);
  if (y >= 2010) return [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
  if (y >= 2003) return [10, 8, 6, 5, 4, 3, 2, 1];
  if (y >= 1991) return [10, 6, 4, 3, 2, 1];
  if (y >= 1961) return [9, 6, 4, 3, 2, 1];
  if (y === 1960) return [8, 6, 4, 3, 2, 1];
  return [8, 6, 4, 3, 2];
}

function seasonHasFastestLapBonus(year) {
  const y = Number(year);
  return (y >= 2019 && y <= 2024) || (y >= 1950 && y <= 1959);
}

function computeJolpicaRaceFlip(results, driverId, targetPos, year) {
  const ptsTable = getSeasonPointsTable(year);
  const flRule = seasonHasFastestLapBonus(year);
  const y = Number(year);
  const isClassified = (r) => /^\d+$/.test(String(r.positionText || ""));

  // Snapshot real points/pos straight from Jolpica results
  const orig = results.map((r, idx) => ({
    driverId: r.Driver.driverId,
    name: `${r.Driver.givenName} ${r.Driver.familyName}`,
    team: (r.Constructor && r.Constructor.name) || "—",
    origPos: isClassified(r) ? Number(r.position) : null,
    origPosText: r.positionText,
    origPts: Number(r.points) || 0,
    isFL: Boolean(r.FastestLap && String(r.FastestLap.rank) === "1"),
    classified: isClassified(r),
    idx,
  }));

  const targetEntry = orig.find((r) => r.driverId === driverId);
  if (!targetEntry) return null;

  // Build new finishing order: remove target driver, insert at targetPos among classified drivers
  const othersClassified = orig.filter((r) => r.driverId !== driverId && r.classified).sort((a, b) => a.origPos - b.origPos);
  const othersUnclassified = orig.filter((r) => r.driverId !== driverId && !r.classified);

  const clampedIdx = Math.max(0, Math.min(targetPos - 1, othersClassified.length));
  const newClassified = othersClassified.slice();
  newClassified.splice(clampedIdx, 0, targetEntry);

  const scoreForPos = (pos1, isFL) => {
    let pts = pos1 >= 1 && pos1 <= ptsTable.length ? ptsTable[pos1 - 1] : 0;
    if (flRule && isFL) {
      // 2019-2024: only if finishing top 10; 1950-1959: any driver
      if (y <= 1959 || pos1 <= 10) pts += 1;
    }
    return pts;
  };

  const changes = [];
  const deltas = {};
  const winDeltas = {};

  newClassified.forEach((entry, i) => {
    const newPos = i + 1;
    const newPts = scoreForPos(newPos, entry.isFL);
    const delta = Number((newPts - entry.origPts).toFixed(2));
    const oldWin = entry.origPos === 1 ? 1 : 0;
    const newWin = newPos === 1 ? 1 : 0;
    const winDelta = newWin - oldWin;
    deltas[entry.driverId] = delta;
    winDeltas[entry.driverId] = winDelta;

    if (delta !== 0 || entry.driverId === driverId || entry.origPos !== newPos) {
      changes.push({
        driverId: entry.driverId,
        driver: entry.name,
        team: entry.team,
        origPos: entry.origPos,
        origPosText: entry.origPos ? `P${entry.origPos}` : entry.origPosText,
        newPos,
        newPosText: `P${newPos}`,
        origPts: entry.origPts,
        newPts,
        delta,
        winDelta,
        isTarget: entry.driverId === driverId,
        isFL: entry.isFL && flRule,
      });
    }
  });

  // Unclassified drivers remain 0 pts / unchanged (no change)
  othersUnclassified.forEach((entry) => {
    if (entry.origPts !== 0) {
      deltas[entry.driverId] = 0;
    }
  });

  return { changes, deltas, winDeltas, ptsTable, flRule, targetOrig: targetEntry };
}

function matchSingleRaceFlip(question) {
  const q = String(question || "").toLowerCase();
  if ((q.includes("norris") || q.includes("lando")) && (q.includes("russia") || q.includes("sochi")) && q.includes("2021")) {
    return "norris_russia_2021";
  }
  if ((q.includes("hamilton") || q.includes("lewis")) && q.includes("abu dhabi") && q.includes("2021")) {
    return "hamilton_abu_dhabi_2021";
  }
  if ((q.includes("massa") || q.includes("felipe")) && q.includes("singapore") && q.includes("2008")) {
    return "massa_singapore_2008";
  }
  if ((q.includes("vettel") || q.includes("sebastian") || q.includes("seb")) && (q.includes("german") || q.includes("hockenheim")) && q.includes("2018")) {
    return "vettel_germany_2018";
  }
  if ((q.includes("leclerc") || q.includes("charles")) && q.includes("monaco") && q.includes("2022")) {
    return "leclerc_monaco_2022";
  }
  if ((q.includes("alonso") || q.includes("fernando")) && (q.includes("suzuka") || q.includes("japan")) && q.includes("2012")) {
    return "alonso_suzuka_2012";
  }
  return null;
}

async function openJolpicaSingleRaceFlip(question, specKey) {
  const spec = JOLPICA_SINGLE_RACE_FLIPS[specKey];
  if (!spec) return;

  resultArea.innerHTML = `
    <article class="result-card aim-card">
      <div class="ai-head-row">
        <div>
          <span class="kicker">Loading Real Jolpica F1 Data &middot; ${spec.year}</span>
          <h2 class="panel-title" style="margin-bottom:4px;">${escapeHtml(spec.label)}</h2>
        </div>
        <span class="aim-verified-badge">Live API &middot; Zero guesses</span>
      </div>
      <p class="aim-lead">Fetching official ${spec.year} race results and championship standings from <strong>Jolpica F1 API</strong>...</p>
    </article>
  `;
  resultArea.hidden = false;
  hero.classList.add("has-result");
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  try {
    const [calData, standData] = await Promise.all([
      fetchJolpica(`/${spec.year}/`),
      fetchJolpica(`/${spec.year}/driverstandings/`),
    ]);
    const races = (calData.MRData && calData.MRData.RaceTable && calData.MRData.RaceTable.Races) || [];
    const raceMeta = races.find((r) => spec.gpMatch.test(r.raceName));
    if (!raceMeta) throw new Error(`Round not found in Jolpica ${spec.year} calendar.`);

    const resData = await fetchJolpica(`/${spec.year}/${raceMeta.round}/results/`);
    const raceObj = resData.MRData && resData.MRData.RaceTable && resData.MRData.RaceTable.Races && resData.MRData.RaceTable.Races[0];
    const results = (raceObj && raceObj.Results) || [];
    if (!results.length) throw new Error(`Race results unavailable for ${spec.year} Round ${raceMeta.round}.`);

    const flip = computeJolpicaRaceFlip(results, spec.driverId, spec.targetPos, spec.year);
    if (!flip) throw new Error(`${spec.driverName} not found in ${raceMeta.raceName} classification.`);

    const standList =
      standData.MRData &&
      standData.MRData.StandingsTable &&
      standData.MRData.StandingsTable.StandingsLists &&
      standData.MRData.StandingsTable.StandingsLists[0];
    const rawStandings = (standList && standList.DriverStandings) || [];
    if (!rawStandings.length) throw new Error(`Season standings unavailable for ${spec.year}.`);

    const before = rawStandings.map((d) => ({
      driverId: d.Driver.driverId,
      driver: `${d.Driver.givenName} ${d.Driver.familyName}`,
      team: (d.Constructors && d.Constructors[0] && d.Constructors[0].name) || "—",
      points: Number(d.points) || 0,
      wins: Number(d.wins) || 0,
      pos: Number(d.position),
    }));

    const after = before
      .map((d) => {
        const delta = flip.deltas[d.driverId] || 0;
        const winDelta = flip.winDeltas[d.driverId] || 0;
        return {
          ...d,
          beforePoints: d.points,
          beforePos: d.pos,
          points: Number((d.points + delta).toFixed(2)),
          wins: d.wins + winDelta,
          delta,
          winDelta,
        };
      })
      .sort((a, b) => b.points - a.points || b.wins - a.wins)
      .map((d, idx) => ({ ...d, pos: idx + 1, posMove: d.beforePos - (idx + 1) }));

    const top10After = after.slice(0, 10);
    const champChanged = before[0].driverId !== after[0].driverId;
    const oldGap = Number((before[0].points - before[1].points).toFixed(1));
    const newGap = Number((after[0].points - after[1].points).toFixed(1));
    const targetAfter = after.find((d) => d.driverId === spec.driverId);

    const barsHtml = typeof buildPointsComparisonBars === "function"
      ? buildPointsComparisonBars(top10After.slice(0, 5).map((d) => ({
          driver: d.driver,
          team: d.team,
          actual: d.beforePoints,
          whatIf: d.points,
        })))
      : "";

    const changeRows = flip.changes
      .filter((c) => c.delta !== 0 || c.isTarget)
      .slice(0, 14)
      .map((c) => {
        const cls = c.delta > 0 ? "aim-pos" : c.delta < 0 ? "aim-neg" : "aim-flat";
        const flNote = c.isFL ? " +FL" : "";
        return `<tr>
          <td><span class="driver-cell">${renderDriverAvatar(c.driver, c.team, "sm")}<strong>${escapeHtml(c.driver)}</strong></span></td>
          <td>${escapeHtml(c.team)}</td>
          <td>${escapeHtml(c.origPosText)} (${c.origPts} pts${flNote})</td>
          <td><strong>${escapeHtml(c.newPosText)} (${c.newPts} pts${flNote})</strong></td>
          <td class="${cls}">${c.delta > 0 ? "+" : ""}${c.delta}${c.winDelta ? ` <small>(${c.winDelta > 0 ? "+" : ""}${c.winDelta}W)</small>` : ""}</td>
        </tr>`;
      }).join("");

    const standingRows = top10After.map((d) => {
      const dCls = d.delta > 0 ? "aim-pos" : d.delta < 0 ? "aim-neg" : "aim-flat";
      const move = d.posMove > 0 ? `<span class="aim-pos">&uarr;${d.posMove}</span>` : d.posMove < 0 ? `<span class="aim-neg">&darr;${Math.abs(d.posMove)}</span>` : `<span class="aim-flat">&mdash;</span>`;
      return `<tr>
        <td><strong>P${d.pos}</strong> ${move}</td>
        <td><span class="driver-cell">${renderDriverAvatar(d.driver, d.team, "sm")}<strong><button type="button" class="wl-driver-btn" data-driver="${escapeAttr(d.driverId)}" data-name="${escapeAttr(d.driver)}">${escapeHtml(d.driver)}</button></strong></span></td>
        <td>${escapeHtml(d.team)}</td>
        <td>${d.beforePoints}</td>
        <td class="pts-cell">${d.points}</td>
        <td class="${dCls}">${d.delta > 0 ? "+" : ""}${d.delta}</td>
        <td>${d.wins}</td>
      </tr>`;
    }).join("");

    const assumptionBanner = spec.isAssumption
      ? `<div class="setup-note" style="margin-bottom:14px;"><strong>Assumption:</strong> ${escapeHtml(spec.note)}</div>`
      : "";

    const flipPills = Object.values(JOLPICA_SINGLE_RACE_FLIPS).map((s) =>
      `<button type="button" class="chip" data-jrf-go="${s.key}">${escapeHtml(s.label)}</button>`
    ).join("");

    resultArea.innerHTML = `
      <article class="result-card aim-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">${spec.isAssumption ? "Assumption &middot; " : ""}Jolpica Single-Race Flip &middot; ${spec.year} Round ${raceMeta.round} of ${races.length}</span>
            <h2 class="panel-title" style="margin-bottom:4px;">${champChanged ? `${escapeHtml(after[0].driver)} becomes ${spec.year} champion!` : `${escapeHtml(after[0].driver)} stays ${spec.year} champion`}</h2>
          </div>
          <span class="aim-verified-badge">Live Jolpica &middot; ${escapeHtml(flip.ptsTable.join("-"))}</span>
        </div>

        ${assumptionBanner}

        <p class="aim-lead">
          <strong>${escapeHtml(spec.label)}</strong> &mdash; ${escapeHtml(spec.note)}
          ${spec.isAssumption ? "" : `Real ${raceMeta.raceName} classification fetched directly from Jolpica (ignoring knock-on effects across other rounds).`}
        </p>

        <div class="aim-kpi-grid">
          <div class="aim-kpi aim-kpi-win">
            <div class="aim-kpi-head">${renderDriverAvatar(after[0].driver, after[0].team, "sm")}<span>${spec.year} Champion</span></div>
            <strong>${escapeHtml(after[0].driver)}</strong>
            <small>${after[0].points} pts (${after[0].wins}W)${champChanged ? ` · replaced ${before[0].driver}` : ""}</small>
          </div>
          <div class="aim-kpi">
            <span>Title Margin (Before &rarr; After)</span>
            <strong>${oldGap} &rarr; ${newGap}</strong>
            <small>${after[0].driver} vs ${after[1].driver}</small>
          </div>
          <div class="aim-kpi">
            <span>${escapeHtml(spec.driverName)}</span>
            <strong class="${targetAfter && targetAfter.delta >= 0 ? "aim-pos" : "aim-neg"}">${targetAfter && targetAfter.delta > 0 ? "+" : ""}${targetAfter ? targetAfter.delta : 0} pts</strong>
            <small>${targetAfter ? `${targetAfter.beforePoints} → ${targetAfter.points} (P${targetAfter.beforePos} → P${targetAfter.pos})` : "not available"}</small>
          </div>
          <div class="aim-kpi">
            <span>Points System Used</span>
            <strong>${spec.year}</strong>
            <small>${flip.flRule ? "Includes FL +1 bonus rule" : "No FL bonus point"}</small>
          </div>
        </div>

        ${barsHtml}

        <div class="section-heading">
          <span>${escapeHtml(raceMeta.raceName)} &mdash; Position &amp; Points Shifts</span>
          <span class="section-sub">${escapeHtml(raceMeta.date || String(spec.year))} &middot; Real Jolpica classification</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Driver</th><th>Team</th><th>Actual</th><th>What-If</th><th>Swing</th></tr></thead>
            <tbody>${changeRows}</tbody>
          </table>
        </div>

        <div class="section-heading">
          <span>${spec.year} Standings &mdash; Before vs After (${races.length} Rounds)</span>
          <span class="section-sub">Sorted by points, then wins countback</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Before</th><th>After</th><th>+/−</th><th>Wins</th></tr></thead>
            <tbody>${standingRows}</tbody>
          </table>
        </div>

        <div class="aim-followups">
          <span class="wl-lab-label">More flips:</span>
          ${flipPills}
          <button type="button" class="chip" data-jrf-russia="1">Norris Russia 2021</button>
        </div>
        <p class="wl-note" style="margin-top:10px;margin-bottom:0;">Data source: Jolpica F1 API. Portraits: Wikipedia / Wikimedia Commons (SVG helmet fallback when unavailable).</p>
      </article>
    `;

    resultArea.querySelectorAll("[data-jrf-go]").forEach((btn) => {
      btn.onclick = () => openJolpicaSingleRaceFlip(JOLPICA_SINGLE_RACE_FLIPS[btn.dataset.jrfGo].label, btn.dataset.jrfGo);
    });
    const rBtn = resultArea.querySelector("[data-jrf-russia]");
    if (rBtn) rBtn.onclick = () => openSingleRaceFlipLab("What if Norris won Russia 2021?", "norris_russia_2021");
    if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
  } catch (err) {
    resultArea.innerHTML = `
      <article class="result-card aim-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">Live Data Unavailable &middot; ${spec.year}</span>
            <h2 class="panel-title" style="margin-bottom:4px;">${escapeHtml(spec.label)}</h2>
          </div>
          <span class="aim-verified-badge" style="color:var(--wl-alert);border-color:var(--wl-alert);">Not available</span>
        </div>
        <p class="aim-lead">
          Real official <strong>Jolpica F1 API</strong> data could not be loaded right now (${escapeHtml(err.message)}).
          Per lab rules, <strong>no results or standings were guessed from AI or memory</strong>.
        </p>
        <div class="aim-followups">
          <button type="button" class="primary-run-btn" id="jrf-retry-btn">Retry Live Jolpica Fetch</button>
          <button type="button" class="chip" id="jrf-open-archive">Open Real F1 Archive (${spec.year})</button>
        </div>
      </article>
    `;
    const retry = document.getElementById("jrf-retry-btn");
    if (retry) retry.onclick = () => openJolpicaSingleRaceFlip(question, specKey);
    const arc = document.getElementById("jrf-open-archive");
    if (arc) arc.onclick = () => openRealArchiveWizard(String(spec.year));
  }
}

function verifyAIVerdict(text, expectedChamp, expectedRounds) {
  const t = String(text || "");
  if (!t || t.trim().length < 20) return false;
  const champLast = String(expectedChamp || "").split(" ").pop();
  if (champLast && !new RegExp(champLast, "i").test(t)) return false;
  const roundMentions = t.match(/\b(\d{1,2})\s*(?:rounds?|races?)\b/gi) || [];
  for (const m of roundMentions) {
    const n = Number((m.match(/\d+/) || [0])[0]);
    if (n >= 10 && n <= 30 && n !== Number(expectedRounds)) return false;
  }
  return true;
}

async function openSingleRaceFlipLab(question, key) {
  const data = SINGLE_RACE_FLIPS[key];
  if (!data) return;
  const deltas = {};
  const winDeltas = {};
  data.raceChanges.forEach((c) => {
    deltas[c.driver] = c.delta;
    winDeltas[c.driver] = c.winDelta;
  });

  const before = data.baseStandings.map((d, i) => ({ ...d, pos: i + 1 }));
  const after = data.baseStandings
    .map((d) => ({
      ...d,
      points: d.points + (deltas[d.driver] || 0),
      wins: d.wins + (winDeltas[d.driver] || 0),
      delta: deltas[d.driver] || 0,
      winDelta: winDeltas[d.driver] || 0,
    }))
    .sort((a, b) => b.points - a.points || b.wins - a.wins)
    .map((d, i) => {
      const oldPos = before.find((b) => b.driver === d.driver).pos;
      return { ...d, pos: i + 1, posMove: oldPos - (i + 1) };
    });

  const oldGap = (before[0].points - before[1].points).toFixed(1).replace(/\.0$/, "");
  const newGap = (after[0].points - after[1].points).toFixed(1).replace(/\.0$/, "");

  const changeRows = data.raceChanges.map((c) => {
    const cls = c.delta > 0 ? "aim-pos" : "aim-neg";
    return `<tr>
      <td><span class="driver-cell">${renderDriverAvatar(c.driver, c.team, "sm")}<strong>${escapeHtml(c.driver)}</strong></span></td>
      <td>${escapeHtml(c.team)}</td>
      <td>${escapeHtml(c.before)}</td>
      <td><strong>${escapeHtml(c.after)}</strong></td>
      <td class="${cls}">${c.delta > 0 ? "+" : ""}${c.delta}${c.winDelta ? ` <small>(${c.winDelta > 0 ? "+" : ""}${c.winDelta}W)</small>` : ""}</td>
    </tr>`;
  }).join("");

  const standingRows = after.map((d) => {
    const oldP = before.find((b) => b.driver === d.driver);
    const dCls = d.delta > 0 ? "aim-pos" : d.delta < 0 ? "aim-neg" : "aim-flat";
    const move = d.posMove > 0 ? `<span class="aim-pos">&uarr;${d.posMove}</span>` : d.posMove < 0 ? `<span class="aim-neg">&darr;${Math.abs(d.posMove)}</span>` : `<span class="aim-flat">&mdash;</span>`;
    return `<tr>
      <td><strong>P${d.pos}</strong> ${move}</td>
      <td><span class="driver-cell">${renderDriverAvatar(d.driver, d.team, "sm")}<strong><button type="button" class="wl-driver-btn" data-driver="${escapeAttr(WL.driverId(d.driver))}" data-name="${escapeAttr(d.driver)}">${escapeHtml(d.driver)}</button></strong></span></td>
      <td>${escapeHtml(d.team)}</td>
      <td>${oldP.points}</td>
      <td class="pts-cell">${d.points}</td>
      <td class="${dCls}">${d.delta > 0 ? "+" : ""}${d.delta}</td>
      <td>${d.wins}</td>
    </tr>`;
  }).join("");

  resultArea.innerHTML = `
    <article class="result-card aim-card">
      <div class="ai-head-row">
        <div>
          <span class="kicker">Single-Race Flip &middot; ${data.year} Round ${data.round} of ${data.totalRounds}</span>
          <h2 class="panel-title" style="margin-bottom:4px;">${escapeHtml(data.headline)}</h2>
        </div>
        <span class="aim-verified-badge">Exact 1-race math &middot; ${data.totalRounds} rounds</span>
      </div>

      <p class="aim-lead">
        <strong>${escapeHtml(question)}</strong> &mdash; ${escapeHtml(data.realStory)}
        <em>${escapeHtml(data.whatIfNote)}</em>
      </p>

      <div class="aim-kpi-grid">
        <div class="aim-kpi aim-kpi-win">
          <div class="aim-kpi-head">${renderDriverAvatar(after[0].driver, after[0].team, "sm")}<span>${data.year} Champion</span></div>
          <strong>${escapeHtml(after[0].driver)}</strong>
          <small>${after[0].points} pts (${after[0].wins}W)</small>
        </div>
        <div class="aim-kpi">
          <span>Title Margin (Before &rarr; After)</span>
          <strong>${oldGap} &rarr; ${newGap}</strong>
          <small>Max actually gains cushion vs Lewis</small>
        </div>
        <div class="aim-kpi">
          <span>${escapeHtml(data.winner)}</span>
          <strong class="aim-pos">+19 pts</strong>
          <small>P6 (160) &rarr; P5 (179), +1 win</small>
        </div>
        <div class="aim-kpi">
          <span>Lewis Hamilton</span>
          <strong class="aim-neg">&minus;7 pts</strong>
          <small>387.5 &rarr; 380.5 (&minus;1 win)</small>
        </div>
      </div>

      ${buildPointsComparisonBars(after.slice(0, 5).map((d) => {
        const oldP = before.find((b) => b.driver === d.driver);
        return { driver: d.driver, team: d.team, actual: oldP ? oldP.points : d.points, whatIf: d.points };
      }), "Top 5: Actual vs What-If Points")}

      <div class="section-heading">
        <span>${escapeHtml(data.gp)} &mdash; Before vs After</span>
        <span class="section-sub">${escapeHtml(data.date)}</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Driver</th><th>Team</th><th>Actual Result</th><th>Hypothetical</th><th>Pts Swing</th></tr></thead>
          <tbody>${changeRows}</tbody>
        </table>
      </div>

      <div class="section-heading">
        <span>Final ${data.year} Top-10 Standings (After ${data.totalRounds} Rounds)</span>
        <span class="section-sub">Before &rarr; After comparison</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Before</th><th>After</th><th>+/−</th><th>Wins</th></tr></thead>
          <tbody>${standingRows}</tbody>
        </table>
      </div>

      <div class="aim-ai-box" id="srf-ollama-box" ${aiStatus.connected ? "" : "hidden"}>
        <div class="kicker" style="margin-bottom:4px;">AI-written story, not fact &middot; Local Ollama (${escapeHtml(aiStatus.activeModel || "")})</div>
        <p id="srf-ollama-text" class="ai-verdict-copy">Writing story from verified numbers...</p>
      </div>

      <details class="ai-sources-box" open style="margin-bottom:14px;">
        <summary>Sources actually used (${data.sources.length} Wikipedia pages)</summary>
        <div class="ai-source-list">
          ${data.sources.map((s) => `<a class="ai-source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(s.title)} &nearr;</strong><span>Official ${data.year} results &amp; standings reference</span></a>`).join("")}
        </div>
      </details>

      <div class="aim-followups">
        <span class="wl-lab-label">Try next:</span>
        <button type="button" class="chip" data-srf-fu="lab2021">Open 2021 Title-Fight Lab</button>
        <button type="button" class="chip" data-srf-fu="lando2024">Lando 2024 Poles + Wet</button>
        <button type="button" class="chip" data-srf-fu="archive2021">Real 2021 Archive</button>
      </div>
    </article>
  `;

  resultArea.querySelectorAll("[data-srf-fu]").forEach((btn) => {
    btn.onclick = () => {
      const f = btn.dataset.srfFu;
      if (f === "lab2021" && typeof WL !== "undefined" && WL.openLab) WL.openLab(2021, document.getElementById("wlLabBody"));
      else if (f === "lando2024") openAIStudio("what if lando norris won every race he was on pole on in 2024? (plus every wet race)");
      else if (f === "archive2021") openRealArchiveWizard("2021");
    };
  });

  resultArea.hidden = false;
  hero.classList.add("has-result");
  if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  // Verified local-only Ollama story with guard!
  if (aiStatus.connected && aiConfig.mode !== "research") {
    const vEl = document.getElementById("srf-ollama-text");
    const fallbackStory = `In this 1-race what-if across the ${data.totalRounds}-round ${data.year} season, Lando Norris keeps slicks under control at Sochi for his maiden win (+19 pts, jumping to P5). Max Verstappen stays champion on 392.5 pts and widens his margin over Lewis Hamilton (380.5) from 8 to 12 points.`;
    const facts = `2021 had ${data.totalRounds} rounds. Swapping only Russia (Round 15): Lando Norris P7->P1 (+19 pts, +1W, now 179 pts P5), Lewis Hamilton P1->P2 (-7 pts, -1W, now 380.5 pts P2), Max Verstappen P2->P3 (-3 pts, now 392.5 pts P1). Champion remains Max Verstappen by 12 points (up from 8).`;
    try {
      let latest = "";
      await WL.stream(aiStatus.activeModel, [
        { role: "system", content: "You are an F1 writer. Write a short story using ONLY FACTS. Do not change the champion or round count. Under 95 words." },
        { role: "user", content: `Question: "${question}"\nFACTS: ${facts}` },
      ], (text) => { latest = text; if (vEl) vEl.textContent = text; });
      if (!verifyAIVerdict(latest, after[0].driver, data.totalRounds) && vEl) {
        vEl.textContent = fallbackStory;
      }
    } catch (_) {
      if (vEl) vEl.textContent = fallbackStory;
    }
  }
}

// Phase 6: Input normalization, typo repair, shared-surname disambiguation & safety cap
const SHARED_SURNAMES = {
  schumacher: ["Michael Schumacher", "Ralf Schumacher", "Mick Schumacher"],
  verstappen: ["Max Verstappen", "Jos Verstappen"],
  piquet: ["Nelson Piquet", "Nelson Piquet Jr."],
  senna: ["Ayrton Senna", "Bruno Senna"],
  hill: ["Graham Hill", "Damon Hill", "Phil Hill"],
  villeneuve: ["Gilles Villeneuve", "Jacques Villeneuve"],
  rosberg: ["Keke Rosberg", "Nico Rosberg"],
  sainz: ["Carlos Sainz Jr.", "Carlos Sainz Sr."],
};

// Career context for resolving shared surnames cleanly by era, team, and wording
const SHARED_DRIVER_CAREERS = [
  { surname: "schumacher", driver: "Michael Schumacher", first: "michael", teams: ["ferrari", "mercedes", "benetton", "jordan"], eras: [[1991, 2006], [2010, 2012]], lastTeam: "Ferrari" },
  { surname: "schumacher", driver: "Ralf Schumacher", first: "ralf", teams: ["toyota", "williams", "jordan"], eras: [[1997, 2007]], lastTeam: "Toyota" },
  { surname: "schumacher", driver: "Mick Schumacher", first: "mick", teams: ["haas"], eras: [[2021, 2022]], lastTeam: "Haas" },
  { surname: "verstappen", driver: "Max Verstappen", first: "max", teams: ["red bull", "toro rosso"], eras: [[2015, 2026]], lastTeam: "Red Bull Racing" },
  { surname: "verstappen", driver: "Jos Verstappen", first: "jos", teams: ["benetton", "simtek", "footwork", "tyrrell", "stewart", "arrows", "minardi"], eras: [[1994, 2003]], lastTeam: "Minardi" },
  { surname: "hill", driver: "Graham Hill", first: "graham", teams: ["brm", "lotus", "brabham", "embassy"], eras: [[1958, 1975]], lastTeam: "Embassy Hill" },
  { surname: "hill", driver: "Phil Hill", first: "phil", teams: ["ferrari", "cooper", "ats"], eras: [[1958, 1964]], lastTeam: "Cooper" },
  { surname: "hill", driver: "Damon Hill", first: "damon", teams: ["williams", "brabham", "arrows", "jordan"], eras: [[1992, 1999]], lastTeam: "Jordan" },
  { surname: "rosberg", driver: "Keke Rosberg", first: "keke", teams: ["williams", "mclaren", "fittipaldi", "wolf"], eras: [[1978, 1986]], lastTeam: "McLaren" },
  { surname: "rosberg", driver: "Nico Rosberg", first: "nico", teams: ["williams", "mercedes"], eras: [[2006, 2016]], lastTeam: "Mercedes" },
  { surname: "senna", driver: "Ayrton Senna", first: "ayrton", teams: ["mclaren", "lotus", "toleman", "williams"], eras: [[1984, 1994]], lastTeam: "Williams" },
  { surname: "senna", driver: "Bruno Senna", first: "bruno", teams: ["hrt", "renault", "lotus", "williams"], eras: [[2010, 2012]], lastTeam: "Williams" },
  { surname: "piquet", driver: "Nelson Piquet", first: "nelson", teams: ["brabham", "williams", "lotus", "benetton"], eras: [[1978, 1991]], lastTeam: "Benetton" },
  { surname: "piquet", driver: "Nelson Piquet Jr.", first: "junior", teams: ["renault"], eras: [[2008, 2009]], lastTeam: "Renault" },
  { surname: "villeneuve", driver: "Gilles Villeneuve", first: "gilles", teams: ["ferrari", "mclaren"], eras: [[1977, 1982]], lastTeam: "Ferrari" },
  { surname: "villeneuve", driver: "Jacques Villeneuve", first: "jacques", teams: ["williams", "bar", "renault", "sauber", "bmw"], eras: [[1996, 2006]], lastTeam: "BMW Sauber" },
  { surname: "sainz", driver: "Carlos Sainz Jr.", first: "carlos", teams: ["toro rosso", "renault", "mclaren", "ferrari", "williams"], eras: [[2015, 2026]], lastTeam: "Ferrari" },
];

const KNOWN_TEAM_ERAS = {
  minardi: { name: "Minardi", eras: [[1985, 2005]], successor: "AlphaTauri", successorNote: "it last raced in 2005 before becoming Toro Rosso and later AlphaTauri" },
  spyker: { name: "Spyker", eras: [[2007, 2007]], successor: "Force India", successorNote: "it only raced in 2007 before becoming Force India" },
  "super aguri": { name: "Super Aguri", eras: [[2006, 2008]], successor: "Honda", successorNote: "it left F1 during the 2008 season" },
  brawn: { name: "Brawn GP", eras: [[2009, 2009]], successor: "Mercedes", successorNote: "it only raced in 2009 before becoming Mercedes" },
  benetton: { name: "Benetton", eras: [[1986, 2001]], successor: "Alpine", successorNote: "it last raced in 2001 before becoming Renault and later Alpine" },
  jordan: { name: "Jordan", eras: [[1991, 2005]], successor: "Aston Martin", successorNote: "it last raced in 2005 before becoming Midland, Force India, and Aston Martin" },
  toyota: { name: "Toyota", eras: [[2002, 2009]], successor: "Haas", successorNote: "it left F1 after the 2009 season" },
  "bmw sauber": { name: "BMW Sauber", eras: [[2006, 2009]], successor: "Sauber", successorNote: "BMW withdrew after 2009" },
  "toro rosso": { name: "Toro Rosso", eras: [[2006, 2019]], successor: "AlphaTauri", successorNote: "it was renamed AlphaTauri for 2020" },
  alphatauri: { name: "AlphaTauri", eras: [[2020, 2023]], successor: "Toro Rosso", successorNote: "it raced as AlphaTauri from 2020 to 2023" },
  "force india": { name: "Force India", eras: [[2008, 2018]], successor: "Aston Martin", successorNote: "it became Racing Point in 2018 and Aston Martin in 2021" },
  hrt: { name: "HRT", eras: [[2010, 2012]], successor: "Haas", successorNote: "it folded after the 2012 season" },
  marussia: { name: "Marussia", eras: [[2012, 2015]], successor: "Haas", successorNote: "it left F1 after 2016 as Manor" },
  caterham: { name: "Caterham", eras: [[2012, 2014]], successor: "Haas", successorNote: "it folded after the 2014 season" },
  virgin: { name: "Virgin Racing", eras: [[2010, 2011]], successor: "Haas", successorNote: "it became Marussia in 2012" },
  haas: { name: "Haas", eras: [[2016, 2026]], successor: "Williams", successorNote: "Haas entered F1 in 2016" },
  alpine: { name: "Alpine", eras: [[2021, 2026]], successor: "Renault", successorNote: "Renault became Alpine in 2021" },
  mercedes: { name: "Mercedes", eras: [[1954, 1955], [2010, 2026]], successor: "McLaren", successorNote: "Mercedes returned as a works team in 2010" },
  "red bull": { name: "Red Bull Racing", eras: [[2005, 2026]], successor: "Ferrari", successorNote: "Red Bull Racing entered F1 in 2005" },
  "aston martin": { name: "Aston Martin", eras: [[1959, 1960], [2021, 2026]], successor: "Force India", successorNote: "Aston Martin returned to F1 in 2021" },
};

const KNOWN_DRIVER_ERAS = {
  "Max Verstappen": { eras: [[2015, 2026]], altYear: 2021 },
  "Ayrton Senna": { eras: [[1984, 1994]], altYear: 1990 },
  "Michael Schumacher": { eras: [[1991, 2006], [2010, 2012]], altYear: 2006 },
  "Ralf Schumacher": { eras: [[1997, 2007]], altYear: 2007 },
  "Mick Schumacher": { eras: [[2021, 2022]], altYear: 2021 },
  "Lewis Hamilton": { eras: [[2007, 2026]], altYear: 2013 },
  "Fernando Alonso": { eras: [[2001, 2018], [2021, 2026]], altYear: 2010 },
  "Sebastian Vettel": { eras: [[2007, 2022]], altYear: 2012 },
  "Lando Norris": { eras: [[2019, 2026]], altYear: 2024 },
  "Charles Leclerc": { eras: [[2018, 2026]], altYear: 2022 },
  "Alain Prost": { eras: [[1980, 1993]], altYear: 1990 },
  "Nigel Mansell": { eras: [[1980, 1995]], altYear: 1992 },
};

// Official real-world snapshot used for "Real history" vs "Your timeline" comparison
const REAL_HISTORY_SNAPSHOTS = {
  "2007": {
    champion: "Kimi Räikkönen", championTeam: "Ferrari", championPts: 110,
    drivers: {
      "Kimi Räikkönen": { pos: 1, team: "Ferrari", mate: "Felipe Massa" },
      "Lewis Hamilton": { pos: 2, team: "McLaren", mate: "Fernando Alonso" },
      "Fernando Alonso": { pos: 3, team: "McLaren", mate: "Lewis Hamilton" },
      "Felipe Massa": { pos: 4, team: "Ferrari", mate: "Kimi Räikkönen" },
      "Ralf Schumacher": { pos: 16, team: "Toyota", mate: "Jarno Trulli" },
      "Michael Schumacher": { pos: "Retired", team: "Retired after 2006", mate: "—" },
    },
  },
  "2008": {
    champion: "Lewis Hamilton", championTeam: "McLaren", championPts: 98,
    drivers: {
      "Lewis Hamilton": { pos: 1, team: "McLaren", mate: "Heikki Kovalainen" },
      "Felipe Massa": { pos: 2, team: "Ferrari", mate: "Kimi Räikkönen" },
      "Kimi Räikkönen": { pos: 3, team: "Ferrari", mate: "Felipe Massa" },
      "Sebastian Vettel": { pos: 8, team: "Toro Rosso", mate: "Sébastien Bourdais" },
    },
  },
  "2010": {
    champion: "Sebastian Vettel", championTeam: "Red Bull Racing", championPts: 256,
    drivers: {
      "Sebastian Vettel": { pos: 1, team: "Red Bull Racing", mate: "Mark Webber" },
      "Fernando Alonso": { pos: 2, team: "Ferrari", mate: "Felipe Massa" },
      "Mark Webber": { pos: 3, team: "Red Bull Racing", mate: "Sebastian Vettel" },
      "Lewis Hamilton": { pos: 4, team: "McLaren", mate: "Jenson Button" },
      "Jenson Button": { pos: 5, team: "McLaren", mate: "Lewis Hamilton" },
      "Felipe Massa": { pos: 6, team: "Ferrari", mate: "Fernando Alonso" },
      "Kimi Räikkönen": { pos: "Sabbatical", team: "No 2010 F1 seat", mate: "—" },
    },
  },
  "2012": {
    champion: "Sebastian Vettel", championTeam: "Red Bull Racing", championPts: 281,
    drivers: {
      "Sebastian Vettel": { pos: 1, team: "Red Bull Racing", mate: "Mark Webber" },
      "Fernando Alonso": { pos: 2, team: "Ferrari", mate: "Felipe Massa" },
      "Kimi Räikkönen": { pos: 3, team: "Lotus", mate: "Romain Grosjean" },
      "Lewis Hamilton": { pos: 4, team: "McLaren", mate: "Jenson Button" },
    },
  },
  "2021": {
    champion: "Max Verstappen", championTeam: "Red Bull Racing", championPts: 395.5,
    drivers: {
      "Max Verstappen": { pos: 1, team: "Red Bull Racing", mate: "Sergio Pérez" },
      "Lewis Hamilton": { pos: 2, team: "Mercedes", mate: "Valtteri Bottas" },
      "Valtteri Bottas": { pos: 3, team: "Mercedes", mate: "Lewis Hamilton" },
      "Sergio Pérez": { pos: 4, team: "Red Bull Racing", mate: "Max Verstappen" },
    },
  },
};

function yearInEras(year, eras) {
  const y = Number(year);
  return (eras || []).some(([a, b]) => y >= a && y <= b);
}

// Resolve shared surnames using first name, team clue, stay/retirement wording, AND season overlap
function resolveSharedSurname(question, yearOverride = null) {
  const lower = String(question || "").toLowerCase();
  const yrMatch = lower.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
  const year = yearOverride !== null ? Number(yearOverride) : (yrMatch ? Number(yrMatch[1]) : null);
  const isStayPrompt = /(stayed at|stayed with|stays at|never left|never retired|kept his seat)/.test(lower);

  for (const surname of Object.keys(SHARED_SURNAMES)) {
    if (!new RegExp(`\\b${surname}\\b`, "i").test(lower)) continue;
    const pool = SHARED_DRIVER_CAREERS.filter((c) => c.surname === surname);
    if (!pool.length) continue;

    // 1. Explicit first name wins immediately
    const byFirst = pool.find((c) => new RegExp(`\\b${c.first}\\b`, "i").test(lower));
    if (byFirst) return { driver: byFirst.driver, reason: "first_name" };

    // 2. Score using era overlap (dominant!), team clue, and stay/retirement clue
    const scored = pool.map((c) => {
      let score = 0;
      const inEra = year ? yearInEras(year, c.eras) : false;
      const teamHit = c.teams.some((t) => lower.includes(t));
      if (inEra) score += 10;
      if (teamHit && (inEra || isStayPrompt || !year)) score += 5;
      else if (teamHit) score += 1;
      // "Schumacher stayed at Ferrari in 2007" -> Michael retired from Ferrari after 2006!
      if (isStayPrompt && year && c.eras.some(([, end]) => year === end + 1)) {
        if (!c.lastTeam || lower.includes(c.lastTeam.toLowerCase()) || teamHit) score += 12;
      }
      if (c.lastTeam && lower.includes(c.lastTeam.toLowerCase().split(" ")[0]) && (inEra || isStayPrompt || !year)) score += 2;
      return { c, score };
    }).sort((a, b) => b.score - a.score);

    if (scored[0].score > 0 && (!scored[1] || scored[0].score > scored[1].score)) {
      return { driver: scored[0].c.driver, reason: "context" };
    }
    return { ambiguous: true, surname, candidates: SHARED_SURNAMES[surname] };
  }
  return null;
}

function checkScenarioPossibility(question, year, intent) {
  const lower = String(question || "").toLowerCase();
  const y = Number(year);
  if (!Number.isFinite(y) || y < 1950 || y > 2026) return null;

  // Check defunct / absent teams
  for (const [key, info] of Object.entries(KNOWN_TEAM_ERAS)) {
    if (!new RegExp(`\\b${key.replace(/\s+/g, "\\s+")}\\b`, "i").test(lower)) continue;
    if (!yearInEras(y, info.eras)) {
      const driverName = inferFocalDriver(question, []) || "a driver";
      const shortD = driverName === "a driver" ? "a driver" : driverName.split(" ").pop();
      const suggestionPrompt = driverName === "a driver"
        ? `What if Verstappen drove for ${info.successor} in ${y}?`
        : `What if ${shortD} drove for ${info.successor} in ${y}?`;
      return {
        title: `${info.name} did not race in ${y}`,
        message: `${info.name} did not race in ${y} (${info.successorNote}).`,
        suggestionLabel: `Try: ${driverName} at ${info.successor} (${y})`,
        suggestionPrompt,
      };
    }
  }

  // Check unavailable drivers (allow "stay/never retired" 1 year after final season!)
  const isStayPrompt = intent === "stay_keep_seat" || /(stayed at|never left|never retired|did not retire|didn't retire)/.test(lower);
  const resolved = resolveSharedSurname(question, y);
  const explicitDriver = (resolved && resolved.driver) || Object.keys(KNOWN_DRIVER_ERAS).find((n) => lower.includes(n.toLowerCase()));
  if (explicitDriver && KNOWN_DRIVER_ERAS[explicitDriver]) {
    const dInfo = KNOWN_DRIVER_ERAS[explicitDriver];
    const inEra = yearInEras(y, dInfo.eras);
    const justRetired = isStayPrompt && dInfo.eras.some(([, end]) => y === end + 1);
    if (!inEra && !justRetired) {
      const firstYear = dInfo.eras[0][0];
      const lastYear = dInfo.eras[dInfo.eras.length - 1][1];
      const reason = y < firstYear
        ? `${explicitDriver} had not debuted in Formula One in ${y} (raced from ${firstYear} to ${lastYear}).`
        : `${explicitDriver} was not racing in Formula One in ${y} (last raced in ${lastYear}).`;
      const altPrompt = `What if ${explicitDriver} won the ${dInfo.altYear} championship?`;
      return {
        title: `${explicitDriver} wasn't on the ${y} grid`,
        message: reason,
        suggestionLabel: `Try: ${explicitDriver} in ${dInfo.altYear}`,
        suggestionPrompt: altPrompt,
      };
    }
  }
  return null;
}

function normalizeQuestionInput(raw) {
  let q = String(raw || "").replace(/\s+/g, " ").trim();
  const truncated = q.length > 280;
  if (truncated) q = q.slice(0, 280).trim();
  // Repair common F1 typos without silently changing meaning
  const typos = [
    [/\bhamlton\b/gi, "Hamilton"],
    [/\bverstapen\b/gi, "Verstappen"],
    [/\balonzo\b/gi, "Alonso"],
    [/\bfarrari\b/gi, "Ferrari"],
    [/\bmclarn\b/gi, "McLaren"],
    [/\bleclarc\b/gi, "Leclerc"],
    [/\bvetel\b/gi, "Vettel"],
    [/\bschumacer\b/gi, "Schumacher"],
    [/\braikonen\b/gi, "Räikkönen"],
  ];
  typos.forEach(([re, fix]) => { q = q.replace(re, fix); });
  return { text: q, truncated };
}

function detectAmbiguousSurname(question) {
  const res = resolveSharedSurname(question);
  if (res && res.ambiguous) {
    return { surname: res.surname, candidates: res.candidates };
  }
  return null;
}

function showClarifyingQuestion(title, body, options) {
  resultArea.innerHTML = `
    <section class="setup-card ai-studio-card">
      <span class="kicker">Quick clarification</span>
      <h2 class="panel-title">${escapeHtml(title)}</h2>
      <p class="panel-summary">${escapeHtml(body)}</p>
      <div class="aim-followups" style="border-top:0;padding-top:0;">
        ${(options || []).map((o) => `<button type="button" class="chip" data-cl-opt="${escapeAttr(o.prompt)}">${escapeHtml(o.label)}</button>`).join("")}
      </div>
    </section>
  `;
  resultArea.querySelectorAll("[data-cl-opt]").forEach((btn) => {
    btn.onclick = () => {
      input.value = btn.dataset.clOpt;
      openAIStudio(btn.dataset.clOpt);
    };
  });
  resultArea.hidden = false;
  hero.classList.add("has-result");
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function simulateCalibratedGridMonteCarlo(grid, calendar, year, opts = {}) {
  const runs = opts.runs || 1000;
  const ptsTable = getSeasonPointsTable(year);
  const flRule = year >= 2019 && year <= 2024;
  const n = grid.length;
  const nRounds = calendar.length;
  const rng = makeRng(opts.seed || (20271229 + Number(year) * 101));

  const focalIdx = opts.focalDriver ? grid.findIndex((g) => g.driver === opts.focalDriver) : -1;
  const mateIdx = opts.focalDriver && focalIdx >= 0
    ? grid.findIndex((g) => g.team === grid[focalIdx].team && g.driver !== opts.focalDriver)
    : -1;
  const repIdx = opts.replacementDriver ? grid.findIndex((g) => g.driver === opts.replacementDriver) : -1;

  const dnfRate = opts.dnfRate !== undefined ? opts.dnfRate : (Number(year) >= 2020 ? 0.095 : 0.13);
  const driverWeight = opts.driverWeight !== undefined ? opts.driverWeight : 0.45;
  const raceNoise = opts.raceNoise !== undefined ? opts.raceNoise : 6.4;
  const upsetChance = opts.upsetChance !== undefined ? opts.upsetChance : 0.02;

  const sumPts = new Float64Array(n);
  const sumWins = new Float64Array(n);
  const sumPods = new Float64Array(n);
  const sumRank = new Float64Array(n);
  const champCounts = new Int32Array(n);
  const focalAllPts = focalIdx >= 0 ? new Float32Array(runs) : null;
  let focalScored = 0;
  let focalBeatMate = 0;
  let focalWins = 0;
  let focalPods = 0;

  // General skill lookup: drivers missing from Neil's 2009-2010 DRIVER_SKILL table get a neutral era baseline
  // adjusted only by their observed season teammate gap (if supplied) — ZERO hardcoded outcomes!
  const seasonAvgSkill = 86;
  const teamBase = grid.map((g) => {
    const knownSkill = DRIVER_SKILL[g.driver];
    const teamMateOffset = g.teammateGap || 0;
    const skill = knownSkill !== undefined ? knownSkill : Math.max(76, Math.min(95, seasonAvgSkill + teamMateOffset));
    const bonus = opts.driverBoosts && opts.driverBoosts[g.driver] ? opts.driverBoosts[g.driver] : 0;
    const carBoost = opts.teamBoosts && opts.teamBoosts[g.team] ? opts.teamBoosts[g.team] : 0;
    // Slightly stronger teammate-gap influence when we have real qualifying/points spread
    return (g.carPower + carBoost) + (skill - 86) * driverWeight + teamMateOffset * 0.85 + bonus;
  });

  const scores = new Float64Array(n);
  const seasonPts = new Float64Array(n);
  const seasonWins = new Int16Array(n);
  const seasonPods = new Int16Array(n);
  const order = Array.from({ length: n }, (_, i) => i);

  for (let run = 0; run < runs; run++) {
    seasonPts.fill(0);
    seasonWins.fill(0);
    seasonPods.fill(0);

    for (let r = 0; r < nRounds; r++) {
      const half = Boolean(calendar[r] && calendar[r].halfPoints);
      const isWet = rng() < ((calendar[r] && calendar[r].wetChance) || 0.14);
      const wetMult = isWet ? 1.65 : 1.0;

      for (let i = 0; i < n; i++) {
        if (rng() < dnfRate) {
          scores[i] = -999;
        } else {
          const g1 = (rng() + rng() + rng() - 1.5) * 2.0;
          let s = teamBase[i] + g1 * raceNoise * wetMult;
          if (rng() < upsetChance) s += 12 + rng() * 11;
          scores[i] = s;
        }
      }

      order.sort((a, b) => scores[b] - scores[a]);
      let flAwarded = false;
      for (let p = 0; p < ptsTable.length && p < n; p++) {
        const idx = order[p];
        if (scores[idx] < -500) break;
        const pts = half ? ptsTable[p] * 0.5 : ptsTable[p];
        seasonPts[idx] += pts;
        if (p === 0) seasonWins[idx]++;
        if (p < 3) seasonPods[idx]++;
        if (flRule && !flAwarded && rng() < 0.22) {
          seasonPts[idx] += 1;
          flAwarded = true;
        }
      }
    }

    const ranked = Array.from({ length: n }, (_, i) => i).sort(
      (a, b) => seasonPts[b] - seasonPts[a] || seasonWins[b] - seasonWins[a]
    );
    champCounts[ranked[0]]++;
    for (let rank = 0; rank < n; rank++) {
      const idx = ranked[rank];
      sumPts[idx] += seasonPts[idx];
      sumWins[idx] += seasonWins[idx];
      sumPods[idx] += seasonPods[idx];
      sumRank[idx] += rank + 1;
    }

    if (focalIdx >= 0) {
      const fp = seasonPts[focalIdx];
      focalAllPts[run] = fp;
      if (fp > 0) focalScored++;
      focalWins += seasonWins[focalIdx];
      focalPods += seasonPods[focalIdx];
      if (mateIdx >= 0) {
        const fRank = ranked.indexOf(focalIdx);
        const mRank = ranked.indexOf(mateIdx);
        if (fp > seasonPts[mateIdx] || (fp === seasonPts[mateIdx] && seasonWins[focalIdx] > seasonWins[mateIdx]) || (fp === seasonPts[mateIdx] && seasonWins[focalIdx] === seasonWins[mateIdx] && fRank < mRank)) {
          focalBeatMate++;
        }
      }
    }
  }

  const standings = grid.map((g, i) => ({
    driver: g.driver,
    team: g.team,
    avgPts: Math.round((sumPts[i] / runs) * 10) / 10,
    avgWins: Math.round((sumWins[i] / runs) * 10) / 10,
    avgPods: Math.round((sumPods[i] / runs) * 10) / 10,
    avgPos: Math.round((sumRank[i] / runs) * 10) / 10,
    champPct: Math.round((champCounts[i] / runs) * 1000) / 10,
  })).sort((a, b) => b.avgPts - a.avgPts || b.avgWins - a.avgWins);

  let focalStats = null;
  if (focalIdx >= 0) {
    focalAllPts.sort();
    focalStats = {
      driver: grid[focalIdx].driver,
      team: grid[focalIdx].team,
      p10: Math.round(focalAllPts[Math.floor(runs * 0.1)] * 10) / 10,
      median: Math.round(focalAllPts[Math.floor(runs * 0.5)] * 10) / 10,
      p90: Math.round(focalAllPts[Math.floor(runs * 0.9)] * 10) / 10,
      best: Math.round(focalAllPts[runs - 1] * 10) / 10,
      avgPts: Math.round((sumPts[focalIdx] / runs) * 10) / 10,
      avgPos: Math.round((sumRank[focalIdx] / runs) * 10) / 10,
      scoredPct: Math.round((focalScored / runs) * 1000) / 10,
      champPct: Math.round((champCounts[focalIdx] / runs) * 1000) / 10,
      beatMatePct: mateIdx >= 0 ? Math.round((focalBeatMate / runs) * 1000) / 10 : null,
      mateName: mateIdx >= 0 ? grid[mateIdx].driver : null,
      mateAvgPts: mateIdx >= 0 ? Math.round((sumPts[mateIdx] / runs) * 10) / 10 : null,
      repName: repIdx >= 0 ? grid[repIdx].driver : null,
      repTeam: repIdx >= 0 ? grid[repIdx].team : null,
      repAvgPts: repIdx >= 0 ? Math.round((sumPts[repIdx] / runs) * 10) / 10 : null,
      repAvgPos: repIdx >= 0 ? Math.round((sumRank[repIdx] / runs) * 10) / 10 : null,
      winsIn1000: focalWins,
      podsIn1000: focalPods,
    };
  }

  return { runs, year, nRounds, gridSize: n, champion: standings[0], standings, focalStats };
}

function buildImmediateSwapState(research, question) {
  const year = research.year;
  const isBackmarker = research.intent === "backmarker_move";
  const isStay = research.intent === "stay_keep_seat";
  const oldTeam = research.oldTeam;
  const teamPowerMap = {};
  (FULL_SEASON_GRIDS[year]?.teams || []).forEach((t) => { teamPowerMap[t.team] = { carPower: t.carPower, realPts: t.realPts }; });
  (research.standings || []).forEach((d) => {
    if (!teamPowerMap[d.team]) teamPowerMap[d.team] = { carPower: d.carPower || 65, realPts: d.teamRealPts !== undefined ? d.teamRealPts : null };
  });

  // Handle "stay / never joined" counterfactuals sensibly!
  if (isStay) {
    const lowerQ = String(question || "").toLowerCase();
    const namedTeam = research.explicitTarget;
    // "Hamilton never joined Mercedes in 2013" -> stays at McLaren, Mercedes seat filled by Schumacher!
    if (/(never joined|did not join|didn't join)/.test(lowerQ) && namedTeam) {
      const stayedTeam = (year === "2013" && research.focalDriver === "Lewis Hamilton") ? "McLaren"
        : (oldTeam && oldTeam.toLowerCase() !== namedTeam.toLowerCase() ? oldTeam : null);
      if (!stayedTeam) return null;
      const destDrivers = research.standings.filter((d) => d.team === stayedTeam).map((d) => d.driver);
      // Who loses their seat at stayedTeam? Pick the newcomer / lower-form seat (labelled as assumption)
      const droppedDriver = (year === "2013" && stayedTeam === "McLaren") ? "Sergio Pérez"
        : (destDrivers.length >= 2 ? destDrivers[1] : destDrivers[0] || null);
      const reps = getReplacementCandidates(year, namedTeam, research.standings, research.focalDriver);
      return {
        year, question, isBackmarker: false, isStay: true,
        focalDriver: research.focalDriver,
        focalStays: true,
        oldTeam: namedTeam,
        destTeam: stayedTeam,
        droppedDriver,
        droppedReason: year === "2013" && droppedDriver === "Sergio Pérez"
          ? "Assumption: McLaren never signs Pérez for 2013 because Hamilton stays."
          : `Assumption: loses the ${stayedTeam} seat based on ${year} contract/form.`,
        replacementDriver: reps[0] ? reps[0].driver : null,
        replacementStays: Boolean(reps[0] && reps[0].stays),
        replacementReason: reps[0] ? reps[0].reason : "",
        reliabilityMode: "normal",
        statusMode: "equal",
        devMode: "steady",
        teamChoices: [],
        repChoices: reps.map((r) => r.driver),
        repMeta: reps,
        destSeatChoices: destDrivers,
        baseStandings: research.standings,
        calendar: research.calendar,
        teamPowerMap,
        wikiSources: research.wikiSources || [],
        jolpicaLive: research.jolpicaLive,
      };
    }

    // "Schumacher stayed at Ferrari in 2007" -> stays at Ferrari, Räikkönen loses the 2007 Ferrari seat!
    const stayTeam = namedTeam || oldTeam;
    if (!stayTeam) return null;
    const stayDrivers = research.standings.filter((d) => d.team === stayTeam).map((d) => d.driver);
    const droppedDriver = (year === "2007" && stayTeam === "Ferrari" && research.focalDriver === "Michael Schumacher")
      ? "Kimi Räikkönen"
      : (stayDrivers.filter((d) => d !== research.focalDriver)[1] || stayDrivers.find((d) => d !== research.focalDriver) || null);
    const droppedReason = (year === "2007" && droppedDriver === "Kimi Räikkönen")
      ? "Assumption: Ferrari keeps Schumacher instead of bringing in Räikkönen for 2007 (Massa remains teammate)."
      : `Assumption: ${droppedDriver || "second driver"} loses the ${stayTeam} seat based on ${year} contract/form.`;
    return {
      year, question, isBackmarker: false, isStay: true,
      focalDriver: research.focalDriver,
      focalStays: true,
      oldTeam: null,
      destTeam: stayTeam,
      droppedDriver,
      droppedReason,
      replacementDriver: null,
      replacementStays: false,
      replacementReason: "",
      reliabilityMode: "normal",
      statusMode: "equal",
      devMode: "steady",
      teamChoices: [],
      repChoices: [],
      repMeta: [],
      destSeatChoices: stayDrivers,
      baseStandings: research.standings,
      calendar: research.calendar,
      teamPowerMap,
      wikiSources: research.wikiSources || [],
      jolpicaLive: research.jolpicaLive,
    };
  }

  const weakList = (research.weakerTeams || []).filter((t) => !oldTeam || t.team.toLowerCase() !== oldTeam.toLowerCase());
  const defaultTeam = isBackmarker
    ? (weakList[0] ? weakList[0].team : null)
    : (research.explicitTarget || null);
  if (!defaultTeam) return null;

  const destDrivers = research.standings.filter((d) => d.team === defaultTeam).map((d) => d.driver);
  // Sensible seat-loss choice based on contracts & form, always labelled as an assumption
  const droppedDefault = (year === "2010" && defaultTeam === "Red Bull Racing")
    ? "Mark Webber"
    : (destDrivers.length >= 2 ? destDrivers[1] : destDrivers[0] || null);
  const droppedReason = (year === "2010" && droppedDefault === "Mark Webber")
    ? "Assumption: Webber was on a rolling 1-year contract while Vettel was Red Bull's long-term lead driver."
    : `Assumption: ${droppedDefault || "second driver"} loses the ${defaultTeam} seat based on ${year} contracts and form.`;

  const reps = getReplacementCandidates(year, oldTeam, research.standings, research.focalDriver);
  const firstRep = reps[0] || null;

  return {
    year, question, isBackmarker, isStay: false,
    focalDriver: research.focalDriver,
    focalStays: false,
    oldTeam,
    destTeam: defaultTeam,
    droppedDriver: droppedDefault,
    droppedReason,
    replacementDriver: firstRep ? firstRep.driver : null,
    replacementStays: Boolean(firstRep && firstRep.stays),
    replacementReason: firstRep ? firstRep.reason : "",
    reliabilityMode: "normal",
    statusMode: "equal",
    devMode: "steady",
    teamChoices: isBackmarker ? weakList.map((w) => w.team) : [],
    repChoices: reps.map((r) => r.driver),
    repMeta: reps,
    destSeatChoices: destDrivers,
    baseStandings: research.standings,
    calendar: research.calendar,
    teamPowerMap,
    wikiSources: research.wikiSources || [],
    jolpicaLive: research.jolpicaLive,
  };
}

function runInstantSwapSimulation(st) {
  const destInfo = st.teamPowerMap[st.destTeam] || { carPower: st.isBackmarker ? 40 : 88, realPts: null };
  const oldInfo = st.oldTeam ? (st.teamPowerMap[st.oldTeam] || { carPower: 90, realPts: null }) : null;

  // Build full grid: remove dropped driver and ensure focal driver sits in EXACTLY ONE car
  const focalWasOnGrid = st.baseStandings.some((d) => d.driver === st.focalDriver);
  let grid = st.baseStandings
    .filter((d) => d.driver !== st.droppedDriver && d.driver !== st.focalDriver)
    .map((d) => {
      const tp = st.teamPowerMap[d.team];
      return { driver: d.driver, team: d.team, carPower: tp ? tp.carPower : (d.carPower || 65), teammateGap: d.teammateGap || 0 };
    });

  // Put focal driver in destination/stay team (NEVER duplicates!)
  const focalBase = st.baseStandings.find((d) => d.driver === st.focalDriver);
  grid.push({ driver: st.focalDriver, team: st.destTeam, carPower: destInfo.carPower, teammateGap: (focalBase && focalBase.teammateGap) || 0 });

  // Fill old team seat ONLY with a free agent / reserve (NEVER steals an active race driver!)
  if (st.replacementDriver && st.oldTeam && oldInfo) {
    const alreadyRacing = grid.some((d) => d.driver === st.replacementDriver);
    if (!alreadyRacing) {
      grid.push({ driver: st.replacementDriver, team: st.oldTeam, carPower: oldInfo.carPower });
    }
  } else if (!focalWasOnGrid && st.droppedDriver && !st.isStay) {
    // Safety net: keep car count intact if focal entered from retirement
  }

  // Deduplicate by driver name as hard invariant (never put same driver in two cars!)
  const seenDrivers = new Set();
  grid = grid.filter((g) => {
    if (seenDrivers.has(g.driver)) return false;
    seenDrivers.add(g.driver);
    return true;
  });

  const dnfRate = st.reliabilityMode === "bulletproof" ? 0.045 : st.reliabilityMode === "fragile" ? 0.165 : (Number(st.year) >= 2020 ? 0.095 : 0.13);
  const driverBoosts = {};
  if (st.statusMode === "leader") driverBoosts[st.focalDriver] = 1.8;
  else if (st.statusMode === "tension") driverBoosts[st.focalDriver] = -1.6;
  const teamBoosts = {};
  if (st.devMode === "upgrade") teamBoosts[st.destTeam] = st.isBackmarker ? 8 : 3.5;

  const mc = simulateCalibratedGridMonteCarlo(grid, st.calendar, st.year, {
    runs: 1000,
    focalDriver: st.focalDriver,
    replacementDriver: st.replacementDriver,
    dnfRate,
    upsetChance: st.devMode === "wet_chaos" ? 0.036 : 0.015,
    driverBoosts,
    teamBoosts,
    seed: 20270000 + Number(st.year) * 73,
  });

  return { mc, destInfo, oldInfo, grid };
}

function setRunButtonBusy(busy, label = "Run Season") {
  const btn = document.querySelector(".simulate-btn");
  if (!btn) return;
  btn.disabled = Boolean(busy);
  btn.textContent = busy ? label : "Run Season";
  btn.setAttribute("aria-busy", busy ? "true" : "false");
}

function buildLightsBarHtml(statusText = "Loading scenario…") {
  return `
    <div class="f1-lights-wrap" role="status" aria-live="polite">
      <div class="f1-lights" aria-hidden="true">
        <span class="f1-light is-on l1"></span>
        <span class="f1-light is-on l2"></span>
        <span class="f1-light is-on l3"></span>
        <span class="f1-light is-on l4"></span>
        <span class="f1-light is-on l5"></span>
      </div>
      <span class="f1-lights-label">${escapeHtml(statusText)}</span>
    </div>
  `;
}

function buildTryAnotherButtonHtml() {
  return `<button type="button" class="secondary-btn wf-try-another" data-wf-reset="1">Try another what-if</button>`;
}

function wireTryAnotherButtons(scope = resultArea) {
  scope.querySelectorAll("[data-wf-reset]").forEach((btn) => {
    btn.onclick = () => {
      input.value = "";
      input.focus();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  });
}

function teamAccentColor(teamName) {
  return TEAM_COLORS[teamName] || "#5d5850";
}

async function renderInstantWhatIfResult(st) {
  const { mc, destInfo } = runInstantSwapSimulation(st);

  // Rank everyone by ONE single championship measure (title %, tie-broken by avg points)
  // so headline, podium, comparison, and driver rows ALWAYS agree!
  const rankedByTitle = mc.standings.slice().sort(
    (a, b) => b.champPct - a.champPct || b.avgPts - a.avgPts || b.avgWins - a.avgWins
  );
  const rankOf = (name) => rankedByTitle.findIndex((d) => d.driver === name) + 1;
  const entryOf = (name) => rankedByTitle.find((d) => d.driver === name) || null;
  const shortName = (full) => String(full || "").split(" ").pop();

  const champ = rankedByTitle[0];
  const runner = rankedByTitle[1];
  const isCloseFight = runner && (
    Math.abs(champ.champPct - runner.champPct) <= 10 ||
    Math.abs(champ.avgPts - runner.avgPts) <= (Number(st.year) <= 2009 ? 4 : 10)
  );

  const focalRank = rankOf(st.focalDriver);
  const fs = mc.focalStats;
  const mateRank = fs.mateName ? rankOf(fs.mateName) : null;
  const repRank = st.replacementDriver ? rankOf(st.replacementDriver) : null;

  // Step 8: Headline ALWAYS leads with the driver the user asked about, then the likely champion!
  let headline = "";
  let standfirst = "";
  if (st.isBackmarker) {
    const freq = fs.scoredPct >= 60 ? "scores points most seasons" : fs.scoredPct >= 20 ? "sometimes sneaks into the points" : fs.scoredPct >= 2 ? "rarely scores points" : "almost never scores points";
    headline = `${st.focalDriver} finishes around P${focalRank} and ${freq} at ${st.destTeam}.`;
    standfirst = `${champ.driver} (${champ.team}) is the most likely ${st.year} champion. ${destInfo.realPts === 0 ? `In real life ${st.destTeam} scored zero points in ${st.year}.` : `In real life ${st.destTeam} scored ${destInfo.realPts} point${destInfo.realPts === 1 ? "" : "s"} in ${st.year}.`}`;
  } else if (isCloseFight && (champ.driver === st.focalDriver || runner.driver === st.focalDriver)) {
    const rival = champ.driver === st.focalDriver ? runner : champ;
    headline = `${st.focalDriver} fights for the ${st.year} title — nearly level with ${shortName(rival.driver)}.`;
    standfirst = `${st.focalDriver} places P${focalRank} at ${st.destTeam} alongside ${fs.mateName || "their teammate"}, over a full ${mc.nRounds}-round season (${mc.gridSize} cars).`;
  } else if (champ.driver === st.focalDriver) {
    headline = `${st.focalDriver} leads the ${st.year} title race at ${st.destTeam}.`;
    standfirst = `In this estimate across ${mc.nRounds} rounds (${mc.gridSize} cars), ${shortName(st.focalDriver)} finishes P1 ahead of ${runner.driver} (${runner.team}).`;
  } else if (isCloseFight) {
    headline = `${st.focalDriver} finishes around P${focalRank} at ${st.destTeam}; ${shortName(champ.driver)} and ${shortName(runner.driver)} fight for the title.`;
    standfirst = `With ${st.focalDriver} at ${st.destTeam} in ${st.year}, the championship stays too close to call between ${champ.driver} and ${runner.driver}.`;
  } else {
    headline = `${st.focalDriver} finishes around P${focalRank} at ${st.destTeam}; ${champ.driver} is the most likely champion.`;
    standfirst = `${champ.team} holds the edge over ${mc.nRounds} rounds (${mc.gridSize} cars) in this model estimate.`;
  }

  // Step 14: Top 3 podium with large driver photos & thick team color stripes
  const podOrder = [rankedByTitle[1], rankedByTitle[0], rankedByTitle[2]].filter(Boolean);
  const podiumHtml = podOrder.map((d) => {
    const p = rankOf(d.driver);
    const tc = teamAccentColor(d.team);
    return `
      <div class="wf-pod-slot p${p}" data-season-year="${escapeAttr(st.year)}" style="border-top: 5px solid ${tc};">
        <span class="wf-pod-pos">P${p}</span>
        <span class="driver-avatar lg" data-driver-photo="${escapeAttr(d.driver)}" data-photo-year="${escapeAttr(st.year)}" title="${escapeAttr(d.driver)}" style="border-bottom: 2px solid ${tc};">${buildDriverHelmetSvg(d.driver, d.team, false)}</span>
        <span class="photo-year-badge" data-photo-year-badge="${escapeAttr(d.driver)}|${escapeAttr(st.year)}" hidden></span>
        <strong class="wf-pod-name">${escapeHtml(d.driver)}</strong>
        <span class="wf-pod-team">${typeof renderTeamLogoBadge === "function" ? renderTeamLogoBadge(d.team, st.year) : escapeHtml(d.team)}</span>
      </div>
    `;
  }).join("");

  // Step 15: Side-by-side "Real history" vs "Your timeline" comparison
  const realSnap = REAL_HISTORY_SNAPSHOTS[String(st.year)] || null;
  const realDriverSnap = realSnap && realSnap.drivers ? realSnap.drivers[st.focalDriver] : null;
  const liveTop = st.jolpicaLive && st.baseStandings && st.baseStandings.length
    ? st.baseStandings.slice().sort((a, b) => (a.pos || 999) - (b.pos || 999))[0]
    : null;
  const liveFocal = st.jolpicaLive && st.baseStandings
    ? st.baseStandings.find((d) => d.driver === st.focalDriver) || null
    : null;
  const liveMate = liveFocal && st.baseStandings
    ? st.baseStandings.find((d) => d.team === liveFocal.team && d.driver !== liveFocal.driver) || null
    : null;
  const realChampText = realSnap
    ? `${realSnap.champion} (${realSnap.championTeam})`
    : (liveTop ? `${liveTop.driver} (${liveTop.team})` : "Not available");
  const realDriverPos = realDriverSnap
    ? (typeof realDriverSnap.pos === "number" ? `P${realDriverSnap.pos} · ${realDriverSnap.team}` : `${realDriverSnap.pos} (${realDriverSnap.team})`)
    : (liveFocal ? `P${liveFocal.pos || "—"} · ${liveFocal.team}` : "Not available");
  const realMate = realDriverSnap ? realDriverSnap.mate : (liveMate ? liveMate.driver : "—");
  const yourChampText = isCloseFight
    ? `Close fight: ${shortName(champ.driver)} / ${shortName(runner.driver)}`
    : `${champ.driver} (${champ.team})`;

  const compareHtml = `
    <div class="wf-compare">
      <div class="wf-compare-col is-real">
        <span class="wf-compare-kicker">Real history (${escapeHtml(st.year)})</span>
        <div class="wf-compare-item"><span>Champion</span><strong>${escapeHtml(realChampText)}</strong></div>
        <div class="wf-compare-item"><span>${escapeHtml(shortName(st.focalDriver))}</span><strong>${escapeHtml(realDriverPos)}</strong></div>
        <div class="wf-compare-item"><span>Teammate</span><strong>${escapeHtml(realMate)}</strong></div>
      </div>
      <div class="wf-compare-col is-sim">
        <span class="wf-compare-kicker">Your timeline (${escapeHtml(st.year)})</span>
        <div class="wf-compare-item"><span>Champion</span><strong>${escapeHtml(yourChampText)}</strong></div>
        <div class="wf-compare-item"><span>${escapeHtml(shortName(st.focalDriver))}</span><strong>P${focalRank} · ${escapeHtml(st.destTeam)}</strong></div>
        <div class="wf-compare-item"><span>Teammate</span><strong>${escapeHtml(fs.mateName || "—")}</strong></div>
      </div>
    </div>
  `;

  // Step 6 & Step 13: Driver summary rows with thick team-color stripe + team name + "stays" wording
  const focalRole = st.focalStays ? `Stays at ${st.destTeam}` : "Moved driver";
  const focalNote = st.isBackmarker
    ? (fs.scoredPct >= 20 ? `Occasionally scores at ${st.destTeam}` : `Rarely scores at ${st.destTeam}`)
    : (isCloseFight && (champ.driver === st.focalDriver || runner.driver === st.focalDriver)
        ? `In a close title fight at ${st.destTeam}`
        : `Races for ${st.destTeam}`);

  const summaryRows = [
    { role: focalRole, driver: st.focalDriver, team: st.destTeam, note: focalNote, tag: focalRank > 0 ? `P${focalRank}` : "—", isChamp: !isCloseFight && champ.driver === st.focalDriver },
  ];
  if (fs.mateName) {
    summaryRows.push({
      role: "Teammate",
      driver: fs.mateName,
      team: st.destTeam,
      note: (mateRank > 0 && focalRank > 0 ? mateRank > focalRank : (fs.beatMatePct !== null && fs.beatMatePct >= 60))
        ? `Usually finishes behind ${shortName(st.focalDriver)}`
        : (mateRank > 0 && focalRank > 0 ? mateRank < focalRank : (fs.beatMatePct !== null && fs.beatMatePct <= 40))
          ? `Usually finishes ahead of ${shortName(st.focalDriver)}`
          : `Closely matched with ${shortName(st.focalDriver)}`,
      tag: mateRank > 0 ? `P${mateRank}` : "—",
      isChamp: !isCloseFight && champ.driver === st.mateName,
    });
  }
  if (st.droppedDriver) {
    summaryRows.push({
      role: `Loses ${st.destTeam} seat`,
      driver: st.droppedDriver,
      team: st.destTeam,
      note: st.droppedReason || `Assumption: without a confirmed ${st.year} race seat.`,
      tag: "Out",
      isChamp: false,
    });
  }
  if (st.replacementDriver && st.oldTeam) {
    const repRole = st.replacementStays
      ? `Stays at ${st.oldTeam}`
      : `Takes ${shortName(st.focalDriver)}'s ${st.oldTeam} seat`;
    summaryRows.push({
      role: repRole,
      driver: st.replacementDriver,
      team: st.oldTeam,
      note: st.replacementReason || `No other ${st.year} race seat held; steps into ${st.oldTeam}.`,
      tag: repRank > 0 ? `P${repRank}` : "—",
      isChamp: !isCloseFight && champ.driver === st.replacementDriver,
    });
  } else if (st.oldTeam && !st.focalStays) {
    summaryRows.push({
      role: `Open ${st.oldTeam} seat`,
      driver: "Not available",
      team: st.oldTeam,
      note: `No verified non-racing ${st.year} replacement is listed; no fake placeholder added.`,
      tag: "—",
      isChamp: false,
    });
  }
  [champ, ...(isCloseFight ? [runner] : [])].forEach((c) => {
    if (!c) return;
    if (!summaryRows.some((r) => r.driver === c.driver)) {
      summaryRows.push({
        role: isCloseFight ? "Title contender" : "Most likely champion",
        driver: c.driver,
        team: c.team,
        note: isCloseFight ? `Nearly level at the top for ${c.team}` : `Leads the field for ${c.team}`,
        tag: `P${rankOf(c.driver)}`,
        isChamp: !isCloseFight && c.driver === champ.driver,
      });
    }
  });

  const summaryRowsHtml = summaryRows.map((r) => {
    const tc = teamAccentColor(r.team);
    return `
      <div class="wf-summary-row ${r.isChamp ? "is-champ" : ""}" style="border-left: 5px solid ${tc};">
        <span class="wf-summary-role">${escapeHtml(r.role)}</span>
        <span class="wf-summary-driver">
          <span class="driver-avatar sm" data-driver-photo="${escapeAttr(r.driver)}" data-photo-year="${escapeAttr(st.year)}" title="${escapeAttr(r.driver)}" style="border-bottom: 2px solid ${tc};">${buildDriverHelmetSvg(r.driver, r.team, false)}</span>
          <span>
            <strong>${escapeHtml(r.driver)}</strong>
            <span class="wf-team-tag">${typeof renderTeamLogoBadge === "function" ? renderTeamLogoBadge(r.team, st.year) : escapeHtml(r.team)}</span>
            <small>${escapeHtml(r.note)}</small>
          </span>
        </span>
        <span class="wf-summary-tag">${escapeHtml(r.tag)}</span>
      </div>
    `;
  }).join("");

  const repRoleLabel = st.replacementStays
    ? `Stays at ${st.oldTeam}: ${st.replacementDriver}`
    : `Takes ${shortName(st.focalDriver)}'s ${st.oldTeam} seat: ${st.replacementDriver || "Reserve"}`;

  const assumptions = st.isBackmarker
    ? [
        { id: "team", label: `Team: ${st.destTeam} (${st.droppedDriver} loses seat)`, reason: `Assumption: chosen from ${st.year}'s slowest constructors.` },
        { id: "reliability", label: `Reliability: ${st.reliabilityMode}`, reason: "Backmarkers mostly score when cars finish clean." },
        { id: "dev", label: `Upsets & pace: ${st.devMode === "wet_chaos" ? "More wet chaos" : st.devMode === "upgrade" ? "Mid-season upgrade" : "Realistic pace"}`, reason: "Controls wet-weather and Safety Car surprises." },
      ]
    : [
        ...(st.replacementDriver && st.oldTeam ? [{ id: "rep", label: repRoleLabel, reason: st.replacementReason || `No active ${st.year} race seat held.` }] : []),
        { id: "status", label: `Garage status: ${st.statusMode}`, reason: `Sets priority between ${shortName(st.focalDriver)} and ${shortName(fs.mateName || "their teammate")}.` },
        { id: "dev", label: `Development: ${st.devMode === "wet_chaos" ? "More wet chaos" : st.devMode === "upgrade" ? "Aero upgrade push" : "Steady real pace"}`, reason: `Adjusts ${st.destTeam} pace across the ${mc.nRounds}-round season.` },
      ];

  const assumptionHtml = assumptions.map((a) => `
    <div class="wf-assumption">
      <div class="wf-assumption-text">
        <strong>${escapeHtml(a.label)}</strong>
        <small>${escapeHtml(a.reason)}</small>
      </div>
      <button type="button" class="wl-btn wf-change-btn" data-wf-change="${a.id}">Change</button>
    </div>
  `).join("");

  const rowsHtml = rankedByTitle.map((d, i) => `
    <tr>
      <td>P${i + 1}</td>
      <td><span class="driver-cell" style="border-left:4px solid ${teamAccentColor(d.team)};padding-left:8px;">${renderDriverAvatar(d.driver, d.team, "sm")}<strong>${escapeHtml(d.driver)}</strong></span></td>
      <td>${escapeHtml(d.team)}</td>
      <td class="pts-cell">${d.avgPts}</td>
      <td>P${d.avgPos}</td>
      <td>${d.champPct}%</td>
    </tr>
  `).join("");

  const sourceLine = st.jolpicaLive
    ? `Live Jolpica (${st.year}, ${mc.gridSize} cars, ${mc.nRounds} rounds)`
    : `Built-in real ${st.year} full grid (${mc.gridSize} cars, ${mc.nRounds} rounds)${st.wikiSources.length ? ` + ${st.wikiSources.length} matching Wikipedia` : ""}`;

  resultArea.innerHTML = `
    <article class="result-card wf-card wf-frontpage">
      <div class="wf-top-meta">
        <span class="kicker">Rough estimate &middot; ${escapeHtml(st.year)} season (${mc.nRounds} rounds, ${mc.gridSize} cars)</span>
        ${buildTryAnotherButtonHtml()}
      </div>
      <h2 class="panel-title wf-headline wf-hero-headline">${escapeHtml(headline)}</h2>
      <p class="aim-lead wf-standfirst">${escapeHtml(standfirst)} <span class="wf-rough-note">Rough model estimate — real seasons can differ.</span></p>

      <div class="wf-podium">${podiumHtml}</div>

      ${compareHtml}

      <div class="wf-summary-list">${summaryRowsHtml}</div>

      <div class="wf-assumptions-box">
        <div class="section-heading" style="margin-top:0;">
          <span>Assumptions</span>
          <span class="section-sub">Click Change to re-run</span>
        </div>
        ${assumptionHtml}
      </div>

      <details class="mc-details">
        <summary>See the numbers</summary>
        <div class="mc-details-body">
          <span class="mc-estimate-tag">Estimates from this app's model (1,000 simulated seasons) — not what definitely would have happened.</span>
          <span><strong>${escapeHtml(st.focalDriver)} points range (10th–90th percentile):</strong> ${fs.p10} to ${fs.p90} pts (median ${fs.median}, avg ${fs.avgPts}, best ${fs.best})</span>
          <span><strong>Scored points in:</strong> ${fs.scoredPct}% of seasons &middot; <strong>Title chance:</strong> ${fs.champPct}% &middot; <strong>Beat teammate:</strong> ${fs.beatMatePct !== null ? fs.beatMatePct + "%" : "not available"}</span>
          <span><strong>Podiums / Wins across 1,000 runs:</strong> ${fs.podsIn1000} / ${fs.winsIn1000}</span>
          <span><strong>Real ${escapeHtml(st.year)} ${escapeHtml(st.destTeam)} total:</strong> ${destInfo.realPts !== null ? destInfo.realPts + " pts" : "not available"}</span>
          <span><strong>Full grid verified:</strong> ${mc.gridSize} unique drivers (no duplicates)</span>
          <div class="table-scroll" style="margin-top:8px;">
            <table class="data-table">
              <thead><tr><th>Rank</th><th>Driver</th><th>Team</th><th>Avg Pts</th><th>Avg Finish</th><th>Title %</th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
      </details>

      <div class="aim-ai-box" id="wf-ollama-box">
        <div class="kicker" style="margin-bottom:4px;">AI-written explanation, not fact</div>
        <p id="wf-ollama-text" class="ai-verdict-copy">${aiStatus.connected && aiConfig.mode !== "research" ? "Writing a short explanation (8s limit)..." : "Ollama is off — the calculated estimate above is complete without AI."}</p>
      </div>

      <p class="wl-note" style="margin-top:12px;margin-bottom:0;"><strong>Sources used:</strong> ${escapeHtml(sourceLine)}. Portraits: Wikipedia / Wikimedia Commons (SVG helmet fallback when unavailable).</p>
    </article>
  `;

  wireTryAnotherButtons(resultArea);
  resultArea.querySelectorAll("[data-wf-change]").forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.wfChange;
      const cycle = (arr, cur) => arr[(arr.indexOf(cur) + 1) % arr.length];
      if (id === "team" && st.teamChoices.length > 1) {
        st.destTeam = cycle(st.teamChoices, st.destTeam);
        const seats = st.baseStandings.filter((d) => d.team === st.destTeam).map((d) => d.driver);
        st.droppedDriver = seats.length >= 2 ? seats[1] : seats[0] || null;
        st.droppedReason = `Assumption: ${st.droppedDriver} loses the ${st.destTeam} seat based on ${st.year} form.`;
      } else if (id === "rep" && st.repChoices.length > 1) {
        st.replacementDriver = cycle(st.repChoices, st.replacementDriver);
        const meta = (st.repMeta || []).find((m) => m.driver === st.replacementDriver);
        st.replacementStays = Boolean(meta && meta.stays);
        st.replacementReason = meta ? meta.reason : "";
      } else if (id === "reliability") {
        st.reliabilityMode = cycle(["normal", "bulletproof", "fragile"], st.reliabilityMode);
      } else if (id === "status") {
        st.statusMode = cycle(["equal", "leader", "tension"], st.statusMode);
      } else if (id === "dev") {
        st.devMode = cycle(["steady", "upgrade", "wet_chaos"], st.devMode);
      }
      renderInstantWhatIfResult(st);
    };
  });

  resultArea.hidden = false;
  hero.classList.add("has-result");
  setRunButtonBusy(false);
  if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
  resultArea.scrollIntoView({ behavior: "smooth", block: "start" });

  // Strict 8-second timeout on Ollama explanation — NEVER hangs loading forever!
  if (aiStatus.connected && aiConfig.mode !== "research") {
    const vEl = document.getElementById("wf-ollama-text");
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = ctrl && typeof setTimeout === "function" ? setTimeout(() => ctrl.abort(), 8000) : null;
    const facts = `${st.focalDriver} (${st.focalStays ? "stays at" : "moves to"} ${st.destTeam}) in ${st.year} (${mc.nRounds} rounds, ${mc.gridSize} cars). ${st.droppedDriver || "A driver"} loses the ${st.destTeam} seat. Headline: ${headline}`;
    try {
      let latest = "";
      await WL.stream(aiStatus.activeModel, [
        { role: "system", content: "Write 2 short plain English sentences explaining this F1 estimate. Never repeat the word FACTS and never invent numbers, drivers, teams, or events." },
        { role: "user", content: facts },
      ], (txt) => {
        const cleaned = String(txt || "").replace(/^\s*(?:FACTS|SUMMARY|ANSWER)\s*:\s*/i, "").trim();
        latest = cleaned;
        if (vEl && !/^FACTS:/i.test(txt || "")) vEl.textContent = cleaned;
      }, ctrl ? ctrl.signal : undefined);
      if (!latest || /\bFACTS\s*:/i.test(latest) || !verifyAIVerdict(latest, isCloseFight ? shortName(champ.driver) : champ.driver, mc.nRounds)) {
        if (vEl) vEl.textContent = "AI explanation unavailable right now (Ollama output did not match the calculated results).";
      }
    } catch (_) {
      if (vEl) vEl.textContent = "AI explanation unavailable right now (Ollama is off or timed out). The calculated estimate above still stands.";
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }
}

async function openAIStudio(initialQuestion = "") {
  const norm = normalizeQuestionInput(initialQuestion);
  const question = norm.text;
  if (norm.truncated) {
    reply.textContent = "Note: your question was shortened to 280 characters.";
  }
  if (question) {
    const srfKey = matchSingleRaceFlip(question);
    if (srfKey && JOLPICA_SINGLE_RACE_FLIPS[srfKey]) {
      await openJolpicaSingleRaceFlip(question, srfKey);
      return;
    }
    if (srfKey) {
      await openSingleRaceFlipLab(question, srfKey);
      return;
    }
    const exactMatch = matchExactFactQuery(question);
    if (exactMatch) {
      await openExactFactDeltaLab(question, exactMatch);
      return;
    }
    const ambig = detectAmbiguousSurname(question);
    if (ambig) {
      showClarifyingQuestion(
        `Which ${ambig.surname[0].toUpperCase() + ambig.surname.slice(1)} do you mean?`,
        `More than one F1 driver shares that surname. Pick the one you meant (or add a year like 2021):`,
        ambig.candidates.map((name) => ({
          label: name,
          prompt: question.replace(new RegExp(`\\b${ambig.surname}\\b`, "i"), name),
        }))
      );
      return;
    }
    // Step 7: Check impossible teams / unavailable drivers BEFORE fetching or simulating!
    const chkYear = inferYearFromQuestion(question);
    const chkIntent = classifyWhatIfQuestion(question);
    const impossible = checkScenarioPossibility(question, chkYear, chkIntent);
    if (impossible) {
      resultArea.innerHTML = `
        <section class="setup-card ai-studio-card wf-error-card">
          <span class="kicker">Not possible in ${escapeHtml(chkYear)}</span>
          <h2 class="panel-title">${escapeHtml(impossible.title)}</h2>
          <p class="panel-summary">${escapeHtml(impossible.message)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <button type="button" class="secondary-btn wf-try-suggest" data-imp-try="${escapeAttr(impossible.suggestionPrompt)}">${escapeHtml(impossible.suggestionLabel)}</button>
            ${buildTryAnotherButtonHtml()}
          </div>
        </section>
      `;
      const tryBtn = resultArea.querySelector("[data-imp-try]");
      if (tryBtn) tryBtn.onclick = () => { input.value = tryBtn.dataset.impTry; openAIStudio(tryBtn.dataset.impTry); };
      wireTryAnotherButtons(resultArea);
      resultArea.hidden = false;
      hero.classList.add("has-result");
      setRunButtonBusy(false);
      resultArea.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }
  if (question && classifyWhatIfQuestion(question) === "career_removal") {
    const crKey = findCareerRemovalKey(question);
    if (crKey) {
      await openCareerRemovalStudio(question, crKey);
      return;
    }
  }
  if (!question) {
    resultArea.innerHTML = `
      <section class="setup-card ai-studio-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">Free AI Counterfactual Studio</span>
            <h2 class="panel-title" style="margin-bottom:4px;">Ask History Anything</h2>
          </div>
          <button type="button" class="ai-status-chip" id="ai-open-settings">
            <span class="ai-dot-inline ${aiStatus.connected ? "is-live" : ""}"></span>
            ${aiStatus.connected ? escapeHtml(aiStatus.activeModel) : "Connect Ollama / Qwen"}
          </button>
        </div>
        <p class="panel-summary">
          Searches <strong>Wikipedia + official Jolpica F1 data</strong> live, asks 3 custom follow-up questions (with <strong>Qwen / Ollama</strong> when running!), then simulates every round and streams a race-historian verdict.
        </p>
        <div class="setup-step">
          <div class="setup-q">Try a wild what-if prompt</div>
          <div class="option-grid">
            <button type="button" class="option-btn" data-ai-try="What if Hamilton joined Ferrari in 2015?"><span class="option-title">Hamilton at Ferrari (2015)</span><span class="option-sub">Live 2015 standings + Wikipedia context.</span></button>
            <button type="button" class="option-btn" data-ai-try="What if Massa won the 2008 championship?"><span class="option-title">Massa 2008 World Title</span><span class="option-sub">Rewrite Interlagos &amp; Singapore.</span></button>
            <button type="button" class="option-btn" data-ai-try="What if Verstappen moved to Mercedes in 2021?"><span class="option-title">Verstappen at Mercedes (2021)</span><span class="option-sub">Hamilton vs Verstappen in equal Silver Arrows.</span></button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">
            <input type="text" class="ai-custom-input" style="flex:1;min-width:220px;margin-top:0;" id="ai-prompt-box" placeholder="Type any F1 what-if (1950–2026)..." />
            <button type="button" class="primary-run-btn ready" id="ai-launch-btn">Research &amp; Ask Me &rarr;</button>
          </div>
        </div>
      </section>
    `;
    resultArea.hidden = false;
    hero.classList.add("has-result");
    resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
    document.getElementById("ai-open-settings").onclick = openAISettingsDialog;
    resultArea.querySelectorAll("[data-ai-try]").forEach((b) => {
      b.onclick = () => { input.value = b.dataset.aiTry; openAIStudio(b.dataset.aiTry); };
    });
    const pBox = document.getElementById("ai-prompt-box");
    const launch = () => { if (pBox.value.trim()) { input.value = pBox.value.trim(); openAIStudio(pBox.value.trim()); } };
    document.getElementById("ai-launch-btn").onclick = launch;
    pBox.addEventListener("keydown", (e) => { if (e.key === "Enter") launch(); });
    return;
  }

  // Stage 1: Live Research & Thinking Theatre
  const stages = [
    { id: "parse", label: "Parsing scenario, intent & era clues", status: "active", badge: "Running" },
    { id: "jolpica", label: "Querying official F1 standings & calendar (Jolpica API)", status: "pending", badge: "Waiting" },
    { id: "wiki", label: "Searching live web context (Wikipedia API)", status: "pending", badge: "Waiting" },
    { id: "llm", label: "Agent 1 (Strategist) drafting unique questions", status: "pending", badge: "Waiting" },
    { id: "critic", label: "Agent 2 (Historian Critic) reviewing & removing filler", status: "pending", badge: "Waiting" },
  ];

  const renderThinking = (headline, sub, sourcesHtml = "") => {
  resultArea.innerHTML = `
    <section class="setup-card ai-studio-card">
      ${buildLightsBarHtml("Loading season data…")}
      <div class="ai-head-row">
        <div>
          <span class="kicker">Live Research Pipeline</span>
          <h2 class="panel-title" style="font-size:1.7rem;margin-bottom:0;">${escapeHtml(question)}</h2>
        </div>
        <button type="button" class="ai-status-chip" id="ai-open-settings">
          <span class="ai-dot-inline ${aiStatus.connected ? "is-live" : ""}"></span>
          ${aiStatus.connected ? escapeHtml(aiStatus.activeModel) : "Setup Ollama"}
        </button>
      </div>

      <div class="ai-think-hero" data-state="research">
        <div class="ai-orb" aria-hidden="true">
          <div class="ai-orb-ring r1"></div>
          <div class="ai-orb-ring r2"></div>
          <div class="ai-orb-ring r3"></div>
          <div class="ai-orb-core"></div>
        </div>
        <div>
          <div class="ai-think-label">Active Telemetry</div>
          <div class="ai-think-text">${escapeHtml(headline)}</div>
          <div class="ai-think-sub">${escapeHtml(sub)}</div>
        </div>
      </div>

      <div class="ai-stage-list">
        ${stages.map((s) => `
          <div class="ai-stage-item ${s.status === "active" ? "is-active" : s.status === "done" ? "is-done" : s.status === "warn" ? "is-warn" : ""}">
            <span>${escapeHtml(s.label)}</span>
            <span class="ai-stage-badge">${escapeHtml(s.badge)}</span>
          </div>`).join("")}
      </div>
      ${sourcesHtml}
    </section>
  `;
    const sb = document.getElementById("ai-open-settings");
    if (sb) sb.onclick = openAISettingsDialog;
  };

  resultArea.hidden = false;
  hero.classList.add("has-result");
  setRunButtonBusy(true, "Simulating…");
  renderThinking("Decoding your counterfactual…", "Detecting season era, key drivers, and teams.");
  resultArea.scrollIntoView({ behavior: "smooth", block: "start" });

  await aiSleep(320);
  stages[0].status = "done"; stages[0].badge = "Done ✓";
  stages[1].status = "active"; stages[1].badge = "Fetching";
  renderThinking("Checking Ollama & official F1 records…", "Pulling real standings and race calendar.");

  await probeOllama(1400);
  const research = await researchScenarioWeb(question);
  stages[1].status = research.jolpicaLive ? "done" : "warn";
  stages[1].badge = research.jolpicaLive ? `${research.year} Live ✓` : "Baseline";
  stages[2].status = research.wikiSources.length ? "done" : "warn";
  stages[2].badge = research.wikiSources.length ? `${research.wikiSources.length} Web Hits ✓` : "Offline";
  stages[3].status = "active"; stages[3].badge = "Thinking";
  renderThinking(
    aiStatus.connected && aiConfig.mode !== "research"
      ? `Thinking with ${aiStatus.activeModel}…`
      : "Synthesizing web research into questions…",
    `Found ${research.standings.length} drivers and ${research.calendar.length} rounds for ${research.year}.`
  );

  // Guard 1: Honest error if this season's real calendar/round count is unavailable (NEVER default to 20!)
  if (research.calendarUnavailable || !research.calendar.length) {
    setRunButtonBusy(false);
    const fileMsg = research.fileProtocolBlocked
      ? `Open this app from a local server to load ${research.year} from Jolpica: run npx serve . inside the project folder and open http://localhost:3000.`
      : `Jolpica did not return ${research.year} race data right now, so I did not guess a round count.`;
    resultArea.innerHTML = `
      <section class="setup-card ai-studio-card wf-error-card">
        <span class="kicker">Season Data Unavailable &middot; ${escapeHtml(research.year)}</span>
        <h2 class="panel-title">Could not load the ${escapeHtml(research.year)} season</h2>
        <p class="panel-summary">${escapeHtml(fileMsg)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <button type="button" class="simulate-btn" data-retry-season="${escapeAttr(question)}">Retry ${escapeHtml(research.year)}</button>
          ${buildTryAnotherButtonHtml()}
        </div>
      </section>
    `;
    const rb = resultArea.querySelector("[data-retry-season]");
    if (rb) rb.onclick = () => openAIStudio(rb.dataset.retrySeason);
    wireTryAnotherButtons(resultArea);
    return;
  }

  // Guard 2: Unrecognized prompt OR missing driver — never silently guess a driver or team!
  if (research.intent === "unknown") {
    setRunButtonBusy(false);
    showUnrecognizedWhatIf(question);
    return;
  }
  if (!research.focalDriver && research.intent !== "rule") {
    setRunButtonBusy(false);
    showClarifyingQuestion(
      "Which driver did you mean?",
      "I couldn't spot a specific F1 driver in your question. Pick one below or add their full name:",
      [
        { label: "Alonso at Red Bull (2010)", prompt: "What if Alonso signed for Red Bull in 2010?" },
        { label: "Hamilton at a 2007 backmarker", prompt: "what if Hamilton started on a shit team in 2007?" },
        { label: "Schumacher stayed at Ferrari (2007)", prompt: "What if Schumacher stayed at Ferrari in 2007?" },
      ]
    );
    return;
  }

  if (FULL_SEASON_GRIDS[research.year] && (research.intent === "backmarker_move" || research.intent === "move" || research.intent === "stay_keep_seat")) {
    if (research.intent === "move" && research.explicitTarget && research.oldTeam && research.explicitTarget.toLowerCase() === research.oldTeam.toLowerCase()) {
      setRunButtonBusy(false);
      showClarifyingQuestion(
        `${research.focalDriver} already drove for ${research.oldTeam} in ${research.year}`,
        `Pick a different team or season so there's actually a move to simulate:`,
        [
          { label: `${research.focalDriver} at a backmarker (${research.year})`, prompt: `what if ${research.focalDriver} drove for a bad team in ${research.year}?` },
          { label: "Alonso at Red Bull (2010)", prompt: "what if Alonso joined Red Bull in 2010?" },
          { label: "Norris wins Russia 2021", prompt: "what if Norris won Russia 2021?" },
        ]
      );
      return;
    }
    const swapState = buildImmediateSwapState(research, question);
    if (swapState) {
      await renderInstantWhatIfResult(swapState);
      return;
    }
  }
  if (research.jolpicaLive && research.standings.length && (research.intent === "backmarker_move" || research.intent === "move" || research.intent === "stay_keep_seat")) {
    const swapState = buildImmediateSwapState(research, question);
    if (swapState) {
      await renderInstantWhatIfResult(swapState);
      return;
    }
  }
  setRunButtonBusy(false);

  // Named team move: run immediately using real replacement (NO fake placeholder, NO interview!)
  if (research.intent === "move" && !research.explicitTarget) {
    showClarifyingQuestion(
      `Which team should ${research.focalDriver} join in ${research.year}?`,
      "Pick a destination team so I can run the simulation immediately:",
      (research.weakerTeams || []).slice(0, 3).map((t) => ({
        label: `${t.team}`,
        prompt: `What if ${research.focalDriver} joined ${t.team} in ${research.year}?`,
      }))
    );
    return;
  }

  // Decide defaults automatically and run immediately (Item 8 — NO interview questions!)
  const autoSwapState = buildImmediateSwapState(
    research.intent === "move" ? research : { ...research, intent: "stay_keep_seat", explicitTarget: research.oldTeam || (research.standings[0] && research.standings[0].team) },
    question
  );
  if (autoSwapState && research.calendar.length && research.standings.length) {
    await renderInstantWhatIfResult(autoSwapState);
    return;
  }
  showUnrecognizedWhatIf(question);
}

function getReplacementCandidates(year, oldTeam, standings, focalDriver) {
  // HARD RULE (Item 6): A replacement must NOT hold a race seat that season,
  // and we NEVER invent a placeholder like "Reserve Driver"!
  const activeRaceSeats = new Set((standings || []).map((d) => String(d.driver || "").toLowerCase()));
  const curated = (SEAT_REPLACEMENTS[year] && SEAT_REPLACEMENTS[year][oldTeam]) || [];
  return curated.filter((c) => {
    if (c.driver === focalDriver) return false;
    return !activeRaceSeats.has(c.driver.toLowerCase());
  });
}

function applyTeamSwapToResearch(research, chosenTeamObj, replacementName, displacedName) {
  const oldTeam = research.oldTeam;
  const maxPts = Math.max(1, ...research.standings.map((d) => d.points));
  const focalEntry = research.standings.find((d) => d.driver === research.focalDriver);
  const oldTeamPower = focalEntry && focalEntry.carPower !== undefined
    ? focalEntry.carPower
    : Math.round(68 + (focalEntry ? (focalEntry.points / maxPts) * 26 : 20));
  const newTeamPower = Number(chosenTeamObj.carPower) || 40;

  // Identify existing 2 drivers at the new weak team
  const newTeamDrivers = research.standings.filter((d) => d.team === chosenTeamObj.team);
  const droppedDriver = displacedName
    || (newTeamDrivers.length >= 2 ? newTeamDrivers[1].driver : newTeamDrivers[0] ? newTeamDrivers[0].driver : null);
  const keptTeammate = newTeamDrivers.find((d) => d.driver !== droppedDriver);

  // Build updated full grid guaranteeing EXACTLY 2 race drivers per team!
  const updatedStandings = research.standings
    .filter((d) => d.driver !== droppedDriver)
    .map((d) => {
      if (d.driver === research.focalDriver) {
        return { ...d, team: chosenTeamObj.team, carPower: newTeamPower };
      }
      return { ...d };
    });

  const forcedCarPowerByDriver = {
    [research.focalDriver]: newTeamPower,
  };
  if (keptTeammate) {
    forcedCarPowerByDriver[keptTeammate.driver] = newTeamPower;
  }

  if (replacementName) {
    const existingRep = updatedStandings.find((d) => d.driver === replacementName);
    if (existingRep) {
      existingRep.team = oldTeam || existingRep.team;
      existingRep.carPower = oldTeamPower;
    } else {
      updatedStandings.push({
        pos: updatedStandings.length + 1,
        driver: replacementName,
        team: oldTeam || "Independent",
        points: 0,
        wins: 0,
        carPower: oldTeamPower,
      });
    }
    forcedCarPowerByDriver[replacementName] = oldTeamPower;
  }

  updatedStandings.forEach((d) => {
    if (d.team === oldTeam && d.driver !== replacementName && d.carPower === undefined) {
      forcedCarPowerByDriver[d.driver] = oldTeamPower;
    }
  });

  return {
    ...research,
    intent: "move",
    standings: updatedStandings,
    targetTeam: chosenTeamObj.team,
    oldTeam,
    replacementDriver: replacementName,
    displacedDriver: droppedDriver,
    newTeammate: keptTeammate ? keptTeammate.driver : null,
    destinationCarPower: newTeamPower,
    destinationRealTeamPts: chosenTeamObj.realPts !== undefined ? chosenTeamObj.realPts : null,
    swapApplied: true,
    forcedCarPowerByDriver,
  };
}

function openTeamSwapPicker(question, research) {
  const weakOptions = (research.weakerTeams || []).filter(
    (t) => !research.oldTeam || t.team.toLowerCase() !== research.oldTeam.toLowerCase()
  );
  if (!weakOptions.length) {
    resultArea.innerHTML = `
      <section class="setup-card ai-studio-card">
        <span class="kicker">Team Data Unavailable &middot; ${escapeHtml(research.year)}</span>
        <h2 class="panel-title">Couldn't load weaker teams for ${escapeHtml(research.year)}</h2>
        <p class="panel-summary">No real ${escapeHtml(research.year)} constructor list is available right now. No teams were guessed.</p>
      </section>
    `;
    resultArea.hidden = false;
    hero.classList.add("has-result");
    return;
  }

  const replacements = getReplacementCandidates(research.year, research.oldTeam, research.standings, research.focalDriver);
  let pickedTeamIdx = 0;
  let pickedRepIdx = 0;
  let pickedDropIdx = 1;

  const drawPicker = () => {
    const chosenTeam = weakOptions[pickedTeamIdx];
    const chosenRep = replacements[pickedRepIdx];
    const teamSeats = research.standings.filter((d) => d.team === chosenTeam.team);
    if (pickedDropIdx >= teamSeats.length) pickedDropIdx = Math.max(0, teamSeats.length - 1);
    const chosenDrop = teamSeats[pickedDropIdx];

    const teamButtons = weakOptions.map((t, i) => `
      <button type="button" class="option-btn ${i === pickedTeamIdx ? "is-selected" : ""}" data-sw-team="${i}">
        <span class="option-title">${escapeHtml(t.team)}</span>
        <span class="option-sub">${escapeHtml(t.reason)}</span>
      </button>
    `).join("");

    const dropButtons = teamSeats.map((d, i) => `
      <button type="button" class="option-btn ${i === pickedDropIdx ? "is-selected" : ""}" data-sw-drop="${i}">
        <span class="option-title">${escapeHtml(d.driver)}</span>
        <span class="option-sub">Loses their ${escapeHtml(chosenTeam.team)} seat so every team keeps exactly 2 drivers.</span>
      </button>
    `).join("");

    const repButtons = replacements.map((r, i) => `
      <button type="button" class="option-btn ${i === pickedRepIdx ? "is-selected" : ""}" data-sw-rep="${i}">
        <span class="option-title">${escapeHtml(r.driver)}</span>
        <span class="option-sub">${escapeHtml(r.reason)}</span>
      </button>
    `).join("");

    resultArea.innerHTML = `
      <section class="setup-card ai-studio-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">Team Move Picker &middot; ${escapeHtml(research.year)} (${research.calendar.length} rounds &middot; ${research.standings.length}-car grid)</span>
            <h2 class="panel-title" style="margin-bottom:4px;">Pick ${escapeHtml(research.focalDriver)}'s weaker team</h2>
          </div>
          <span class="aim-verified-badge">${escapeHtml(research.focalDriver)}: ${escapeHtml(research.oldTeam || "—")} &rarr; ${escapeHtml(chosenTeam.team)}</span>
        </div>
        <p class="panel-summary">
          <strong>${escapeHtml(question)}</strong> &mdash; Every team stays at <strong>exactly 2 race drivers</strong> after the swap. (${escapeHtml(research.oldTeam)} is excluded because it's already their team.)
        </p>

        <div class="setup-step">
          <div class="setup-q">1. Which weaker ${escapeHtml(research.year)} team does ${escapeHtml(research.focalDriver)} join?</div>
          <div class="option-grid">${teamButtons}</div>
        </div>

        <div class="setup-step">
          <div class="setup-q">2. Who loses their seat at ${escapeHtml(chosenTeam.team)}?</div>
          <div class="option-grid">${dropButtons}</div>
        </div>

        <div class="setup-step">
          <div class="setup-q">3. Who takes the vacated ${escapeHtml(research.oldTeam || "old")} seat? (Realistically available in ${escapeHtml(research.year)})</div>
          <div class="option-grid">${repButtons}</div>
        </div>

        <div class="setup-footer">
          <span class="live-summary">
            ${escapeHtml(research.focalDriver)} &rarr; <strong>${escapeHtml(chosenTeam.team)}</strong> (${chosenDrop ? `${escapeHtml(chosenDrop.driver)} out` : "seat swap"}) &middot;
            ${escapeHtml(chosenRep.driver)} &rarr; <strong>${escapeHtml(research.oldTeam || "old seat")}</strong> &middot;
            ${research.calendar.length} rounds
          </span>
          <button type="button" class="primary-run-btn ready" id="sw-confirm-btn">Continue to Scenario Questions &rarr;</button>
        </div>
      </section>
    `;

    resultArea.querySelectorAll("[data-sw-team]").forEach((btn) => {
      btn.onclick = () => { pickedTeamIdx = Number(btn.dataset.swTeam); pickedDropIdx = 1; drawPicker(); };
    });
    resultArea.querySelectorAll("[data-sw-drop]").forEach((btn) => {
      btn.onclick = () => { pickedDropIdx = Number(btn.dataset.swDrop); drawPicker(); };
    });
    resultArea.querySelectorAll("[data-sw-rep]").forEach((btn) => {
      btn.onclick = () => { pickedRepIdx = Number(btn.dataset.swRep); drawPicker(); };
    });
    document.getElementById("sw-confirm-btn").onclick = () => {
      const swappedResearch = applyTeamSwapToResearch(research, chosenTeam, chosenRep.driver, chosenDrop ? chosenDrop.driver : null);
      const qPack = buildSmartFallbackQuestions(question, swappedResearch);
      renderAIInterview(question, swappedResearch, qPack);
    };

    resultArea.hidden = false;
    hero.classList.add("has-result");
    if (typeof hydrateVisibleDriverPortraits === "function") hydrateVisibleDriverPortraits();
  if (typeof hydrateVisibleCommonsMedia === "function") hydrateVisibleCommonsMedia();
  };

  drawPicker();
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showUnrecognizedWhatIf(question) {
  resultArea.innerHTML = `
    <section class="setup-card ai-studio-card">
      <span class="kicker">Needs a clearer prompt</span>
      <h2 class="panel-title">I couldn't understand that what-if yet</h2>
      <p class="panel-summary">
        I didn't silently fall back to the driver's real team. Try phrasing it as a <strong>team move</strong> (e.g. a named team or "backmarker/bad team"), a <strong>single-race flip</strong>, a <strong>driver removal</strong>, or a <strong>title fight</strong>.
      </p>
      <div class="aim-followups" style="border-top:0;padding-top:0;">
        <button type="button" class="chip" data-uk-try="what if Hamilton started on a shit team in 2007?">Hamilton at a 2007 backmarker</button>
        <button type="button" class="chip" data-uk-try="What if Alonso signed for Red Bull in 2010?">Alonso at Red Bull (2010)</button>
        <button type="button" class="chip" data-uk-try="What if Norris won Russia 2021?">Norris wins Russia 2021</button>
        <button type="button" class="chip" data-uk-try="What if Alonso finishes 5th at Suzuka 2012?">Alonso P5 at Suzuka 2012</button>
      </div>
    </section>
  `;
  resultArea.querySelectorAll("[data-uk-try]").forEach((btn) => {
    btn.onclick = () => { input.value = btn.dataset.ukTry; openAIStudio(btn.dataset.ukTry); };
  });
  resultArea.hidden = false;
  hero.classList.add("has-result");
}

function renderAIInterview(question, research, qPack) {
  const answers = qPack.questions.map((q) => ({
    prompt: q.prompt,
    label: q.options[0] ? q.options[0].label : "Standard",
    effect: q.options[0] ? q.options[0].effect : "neutral",
    custom: "",
  }));

  const sourcesHtml = research.wikiSources.length
    ? `
      <details class="ai-sources-box" open>
        <summary>Sources actually used (${research.wikiSources.length} matching Wikipedia + ${research.jolpicaLive ? "Jolpica F1 API" : "Local Baseline"})</summary>
        <div class="ai-source-list">
          ${research.wikiSources.map((s) => `<a class="ai-source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(s.title)} &nearr;</strong><span>${escapeHtml(s.snippet)}</span></a>`).join("")}
        </div>
      </details>`
    : `<div class="ai-sources-box"><span style="color:var(--text-muted);font-size:0.86rem;">No live Wikipedia snippets returned right now — using ${research.jolpicaLive ? "live Jolpica F1 data" : "built-in historic baseline"}.</span></div>`;

  const renderCards = () => {
    resultArea.innerHTML = `
      <section class="setup-card ai-studio-card">
        <div class="ai-head-row">
          <div>
            <span class="kicker">AI Interview &middot; ${escapeHtml(qPack.engineLabel)}</span>
            <h2 class="panel-title" style="margin-bottom:4px;">${escapeHtml(qPack.title)}</h2>
          </div>
          <button type="button" class="ai-status-chip" id="ai-open-settings">
            <span class="ai-dot-inline ${aiStatus.connected ? "is-live" : ""}"></span>
            ${aiStatus.connected ? escapeHtml(aiStatus.activeModel) : "Connect Ollama"}
          </button>
        </div>

        <div class="ai-engine-banner">
          <span>${escapeHtml(qPack.preview)}</span>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${aiStatus.connected && aiConfig.mode !== "research" ? `<button type="button" class="wl-btn" id="ai-rewrite-q-btn" style="padding:5px 12px;min-height:32px;font-size:0.8rem;">Ask ${escapeHtml(aiStatus.activeModel)} to rewrite</button>` : ""}
            <strong style="color:var(--cyan);font-family:var(--font-mono);white-space:nowrap;">${research.year} &middot; ${research.calendar.length} ROUNDS</strong>
          </div>
        </div>

        ${sourcesHtml}

        ${qPack.questions.map((q, qi) => `
          <div class="ai-q-card" style="--q-i:${qi}">
            <div class="setup-q">${qi + 1}. ${escapeHtml(q.prompt)}</div>
            <div class="option-grid">
              ${q.options.map((o, oi) => `
                <button type="button" class="option-btn ${answers[qi].label === o.label && !answers[qi].custom ? "is-selected" : ""}" data-qi="${qi}" data-oi="${oi}">
                  <span class="option-title">${escapeHtml(o.label)}</span>
                  <span class="option-sub">${escapeHtml(o.sub)}</span>
                </button>`).join("")}
            </div>
            <input type="text" class="ai-custom-input" data-qcustom="${qi}" value="${escapeHtml(answers[qi].custom)}" placeholder="Or type your own twist for this question (optional)..." />
          </div>`).join("")}

        <div class="setup-footer">
          <span class="live-summary">${research.intent === "removal" ? `${escapeHtml(research.focalDriver)} removed from ${research.year} grid` : `${escapeHtml(research.focalDriver)} &rarr; ${escapeHtml(research.targetTeam)}`} &middot; ${research.calendar.length} rounds queued</span>
          <button type="button" class="primary-run-btn ready" id="ai-run-sim-btn">Simulate Full Season &rarr;</button>
        </div>
      </section>
    `;

    document.getElementById("ai-open-settings").onclick = openAISettingsDialog;
    const rewriteBtn = document.getElementById("ai-rewrite-q-btn");
    if (rewriteBtn) {
      rewriteBtn.onclick = async () => {
        rewriteBtn.disabled = true;
        rewriteBtn.textContent = "Asking Qwen…";
        try {
          const customPack = await askOllamaForQuestions(question, research);
          renderAIInterview(question, research, customPack);
        } catch (_) {
          rewriteBtn.disabled = false;
          rewriteBtn.textContent = "Try Qwen again";
        }
      };
    }
    resultArea.querySelectorAll("[data-qi]").forEach((btn) => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.qi);
        const opt = qPack.questions[qi].options[Number(btn.dataset.oi)];
        answers[qi].label = opt.label;
        answers[qi].effect = opt.effect;
        answers[qi].custom = "";
        renderCards();
      };
    });
    resultArea.querySelectorAll("[data-qcustom]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const qi = Number(inp.dataset.qcustom);
        answers[qi].custom = inp.value;
      });
    });
    document.getElementById("ai-run-sim-btn").onclick = () => runAISimulationTheatre(question, research, qPack, answers, Math.floor(Math.random() * 90000) + 1000);
  };

  renderCards();
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function runAISimulationTheatre(question, research, qPack, answers, seed) {
  const sim = buildAISimulatedSeason(research, answers, seed);
  const total = sim.roundResults.length;

  resultArea.innerHTML = `
    <section class="setup-card ai-studio-card">
      <div class="ai-think-hero">
        <div class="ai-orb" aria-hidden="true">
          <div class="ai-orb-ring r1"></div>
          <div class="ai-orb-ring r2"></div>
          <div class="ai-orb-ring r3"></div>
          <div class="ai-orb-core"></div>
        </div>
        <div>
          <div class="ai-think-label">Deep Season Simulation</div>
          <div class="ai-think-text" id="ai-ticker-title">Simulating Round 1 of ${total}…</div>
          <div class="ai-think-sub" id="ai-ticker-sub">Computing qualifying, wet grip, strategy &amp; mechanical reliability.</div>
        </div>
      </div>

      <div class="ai-sim-ticker">
        <div class="ai-progress-track"><div class="ai-progress-fill" id="ai-sim-bar"></div></div>
        <div class="ai-ticker-meta">
          <span id="ai-ticker-gp">Preparing grid…</span>
          <span id="ai-ticker-leader" style="color:var(--gold-soft);">Leader: —</span>
        </div>
      </div>
    </section>
  `;
  resultArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  const stepDelay = Math.max(55, Math.min(115, Math.floor(1900 / Math.max(1, total))));
  for (let i = 0; i < total; i += 1) {
    const r = sim.roundResults[i];
    const bar = document.getElementById("ai-sim-bar");
    const tTitle = document.getElementById("ai-ticker-title");
    const tGp = document.getElementById("ai-ticker-gp");
    const tLead = document.getElementById("ai-ticker-leader");
    if (bar) bar.style.width = `${Math.round(((i + 1) / total) * 100)}%`;
    if (tTitle) tTitle.textContent = `Simulating Round ${i + 1} of ${total}…`;
    if (tGp) tGp.textContent = `${r.round} ${r.gp} — Winner: ${r.winnerFull}`;
    if (tLead && r.championshipAfter && r.championshipAfter[0]) {
      const lead = r.championshipAfter[0];
      tLead.textContent = `Leader: ${lead.driver} (${lead.points} pts)`;
    }
    await aiSleep(stepDelay);
  }

  const answerSummary = answers.map((a) => `${a.prompt}: ${a.custom || a.label}`).join(" | ");
  let verdict = {
    headline: `${sim.standings[0].driver} claims the rewritten ${research.year} title`,
    analysis: `Across all ${total} simulated rounds, ${sim.standings[0].driver} (${sim.standings[0].team}) collected ${sim.standings[0].points} points and ${sim.standings[0].wins} wins under your scenario rules, finishing ahead of ${sim.standings[1] ? `${sim.standings[1].driver} (${sim.standings[1].points} pts)` : "the chasing pack"}.`,
    didYouKnow: research.wikiSources[0] ? research.wikiSources[0].snippet : `${research.year} featured ${total} rounds across the official Formula 1 calendar.`,
    realism: research.jolpicaLive ? "Live-Anchored" : "Simulated",
    model: "Research Synthesis Engine",
  };

  if (aiStatus.connected && aiConfig.mode !== "research") {
    const tSub = document.getElementById("ai-ticker-sub");
    if (tSub) tSub.textContent = `Writing editorial race report with ${aiStatus.activeModel}…`;
    try {
      const llmVerdict = await askOllamaForVerdict(question, research, sim, answerSummary);
      verdict = {
        headline: llmVerdict.headline || verdict.headline,
        analysis: llmVerdict.analysis || verdict.analysis,
        didYouKnow: llmVerdict.didYouKnow || verdict.didYouKnow,
        realism: llmVerdict.realism || verdict.realism,
        model: llmVerdict.model,
      };
    } catch (_) {}
  }

  const scenarioObj = {
    year: research.year,
    title: qPack.title,
    gridLine: `<strong>Scenario:</strong> ${escapeHtml(research.focalDriver)} &rarr; ${escapeHtml(research.targetTeam)} &nbsp;·&nbsp; <strong>Engine:</strong> ${escapeHtml(verdict.model)} &nbsp;·&nbsp; <strong>Data:</strong> ${research.jolpicaLive ? "Live Jolpica + Wikipedia" : "Baseline"}`,
    summary: `Full ${total}-round simulation driven by your answers and ${escapeHtml(research.year)} baseline standings. Click any round for the Race Report tab.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    didYouKnow: verdict.didYouKnow,
    editAction: () => renderAIInterview(question, research, qPack),
    rerollAction: () => runAISimulationTheatre(question, research, qPack, answers, (seed + 2917) % 999991),
  };

  showScenario(scenarioObj);

  // Inject streamed AI Verdict card right at the top of the result card
  const card = resultArea.querySelector(".result-card");
  if (card) {
    const box = document.createElement("div");
    box.className = "ai-verdict-box";
    box.innerHTML = `
      <span class="kicker" style="margin-bottom:2px;">AI-written story, not fact &middot; ${escapeHtml(verdict.model)}</span>
      <div class="ai-verdict-headline">${escapeHtml(verdict.headline)}</div>
      <p class="ai-verdict-copy" id="ai-verdict-stream"></p>
      <div class="ai-verdict-meta">
        <span>Realism: <strong>${escapeHtml(verdict.realism)}</strong></span>
        <span>Rounds: <strong>${total}</strong></span>
        <span>Sources: <strong>${research.wikiSources.length} Web + ${research.jolpicaLive ? "Jolpica API" : "Local"}</strong></span>
      </div>
    `;
    const champBox = card.querySelector(".champion-box");
    if (champBox) champBox.before(box);
    else card.prepend(box);
    streamTextInto(box.querySelector("#ai-verdict-stream"), verdict.analysis, 26);
  }
}

// Silent startup probe so the status dot lights up automatically if Ollama is already running
probeOllama(1200);

/* === WL: season shape ===
{ id:'2010-alo-rbr', label:'Alonso at Red Bull', year:2010,
  drivers:{ alonso:{ name:'Fernando Alonso', code:'ALO' } },
  rounds:[ { n:1, name:'Bahrain',
    results:[ { id:'alonso', team:'Red Bull', grid:3, quali:3, pos:1, status:'Finished', points:25 } ] } ] }
   pos = null means not classified. team is per result, so seat swaps work. */
const WL = window.WL || (window.WL = {});

function getHistoricalRules(year) {
  const y = Number(year);
  const scale = getSeasonPointsTable(y);
  const hasConstructors = y >= 1958;
  const flBonus = seasonHasFastestLapBonus(y);
  const flTop10Only = y >= 2019 && y <= 2024;
  let bestOf = null;
  if (y >= 1950 && y <= 1953) bestOf = 4;
  else if (y >= 1954 && y <= 1957) bestOf = 5;
  else if (y === 1958 || y === 1960) bestOf = 6;
  else if (y === 1959 || y === 1961 || y === 1962) bestOf = 5;
  else if (y >= 1963 && y <= 1965) bestOf = 6;
  else if (y === 1966) bestOf = 5;
  else if (y === 1967) bestOf = 9;
  else if (y === 1968 || y === 1969) bestOf = 10;
  else if (y >= 1981 && y <= 1990) bestOf = 11;
  const hasSplitHalves = y === 1967 || (y >= 1970 && y <= 1980);
  const sprintEra = y >= 2021;
  return {
    year: y,
    scale,
    hasConstructors,
    flBonus,
    flTop10Only,
    bestOf,
    hasSplitHalves,
    sprintEra,
    summary: !hasConstructors
      ? `${y}: ${scale.join("-")} (+1 FL), best ${bestOf} count, no Constructors' title.`
      : `${y}: ${scale.join("-")}${flBonus ? (flTop10Only ? " (+1 FL top 10)" : " (+1 FL)") : ""}${bestOf ? `, best ${bestOf} count` : hasSplitHalves ? ", split-half dropped scores apply" : ""}${sprintEra ? ", Sprint weekends" : ""}.`,
  };
}

WL.totals = function (season, upTo = Infinity) {
  const y = Number(season && season.year) || 2024;
  const rules = getHistoricalRules(y);
  const d = {}, c = {};
  const driverRoundScores = {};
  (season.rounds || []).filter(r => r.n <= upTo).forEach(r => (r.results || []).forEach(x => {
    if (x.status && /disqualif|excluded/i.test(x.status) && !x.points) return;
    const pts = Number(x.points) || 0;
    d[x.id] = d[x.id] || { key: x.id, pts: 0, rawPts: 0, places: [] };
    d[x.id].rawPts += pts;
    if (x.pos) d[x.id].places[x.pos] = (d[x.id].places[x.pos] || 0) + 1;
    driverRoundScores[x.id] = driverRoundScores[x.id] || [];
    driverRoundScores[x.id].push(pts);
    if (rules.hasConstructors && x.team) {
      c[x.team] = c[x.team] || { key: x.team, pts: 0, places: [] };
      c[x.team].pts += pts;
      if (x.pos) c[x.team].places[x.pos] = (c[x.team].places[x.pos] || 0) + 1;
    }
  }));
  Object.keys(d).forEach(id => {
    if (rules.bestOf && upTo === Infinity) {
      const top = (driverRoundScores[id] || []).slice().sort((a, b) => b - a).slice(0, rules.bestOf);
      d[id].pts = Number(top.reduce((s, v) => s + v, 0).toFixed(2));
    } else {
      d[id].pts = Number(d[id].rawPts.toFixed(2));
    }
  });
  Object.keys(c).forEach(k => { c[k].pts = Number(c[k].pts.toFixed(2)); });
  const rank = obj => Object.values(obj).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    for (let p = 1; p <= 30; p++) {            // countback: wins, then 2nds...
      const diff = (b.places[p] || 0) - (a.places[p] || 0);
      if (diff) return diff;
    }
    return 0;
  });
  return { drivers: rank(d), teams: rules.hasConstructors ? rank(c) : [], hasConstructors: rules.hasConstructors, rules };
};
/* === WL: charts === */
WL.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
WL.el = function (tag, attrs = {}, parent) {
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};
WL.tip = function (node, text) {
  let box = document.getElementById('wlTip');
  if (!box) { box = Object.assign(document.createElement('div'), { id: 'wlTip', className: 'wl-tip', hidden: true }); document.body.appendChild(box); }
  const show = (x, y) => {
    box.textContent = text; box.hidden = false;
    box.style.left = Math.max(8, Math.min(x + 12, innerWidth - box.offsetWidth - 8)) + 'px';
    box.style.top = Math.max(8, y - box.offsetHeight - 8) + 'px';
  };
  node.setAttribute('tabindex', '0');
  node.setAttribute('aria-label', text);
  node.addEventListener('pointermove', e => show(e.clientX, e.clientY));
  node.addEventListener('focus', () => { const r = node.getBoundingClientRect(); show(r.x, r.y); });
  ['pointerleave', 'blur'].forEach(ev => node.addEventListener(ev, () => { box.hidden = true; }));
};

/* 1. Championship worm: solid = what-if, dashed = real history */
WL.worm = function (host, actual, sim, ids) {
  host.innerHTML = '';
  const W = 760, H = 340, L = 40, R = 48, T = 12, B = 28;
  const series = s => id => s.rounds.map(r => (WL.totals(s, r.n).drivers.find(d => d.key === id) || { pts: 0 }).pts);
  const lines = ids.map(id => ({ id, sim: series(sim)(id), act: series(actual)(id) }));
  const max = Math.max(10, ...lines.flatMap(l => [...l.sim, ...l.act]));
  const n = sim.rounds.length;
  const x = i => L + (n < 2 ? 0 : i * (W - L - R) / (n - 1));
  const y = v => H - B - v * (H - T - B) / max;
  const svg = WL.el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'wl-svg wl-wide', role: 'group', 'aria-label': 'Championship points by round' }, host);
  for (let i = 0; i <= 4; i++) {
    const v = Math.round(max * i / 4);
    WL.el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'wl-grid-line' }, svg);
    WL.el('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = v;
  }
  sim.rounds.forEach((r, i) => { WL.el('text', { x: x(i), y: H - 8, 'text-anchor': 'middle' }, svg).textContent = r.n; });
  const path = a => a.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
  lines.forEach((l, k) => {
    const color = [ 'var(--wl-sim)', 'var(--wl-title)', 'var(--wl-alert)', 'var(--wl-text)' ][k % 4];
    const code = (sim.drivers[l.id] || {}).code || l.id;
    if (actual !== sim) WL.el('path', { d: path(l.act), class: 'wl-line wl-actual', stroke: color }, svg);
    WL.el('path', { d: path(l.sim), class: 'wl-line', stroke: color }, svg);
    WL.el('text', { x: x(n - 1) + 8, y: y(l.sim[n - 1]) + 4 + (k % 2 ? 8 : -4), style: `fill:${color}` }, svg).textContent = code;
  });
  sim.rounds.forEach((r, i) => {
    const hit = WL.el('rect', { x: x(i) - (W - L - R) / Math.max(1, n - 1) / 2, y: T, width: (W - L - R) / Math.max(1, n - 1), height: H - T - B, fill: 'transparent' }, svg);
    WL.tip(hit, `R${r.n} ${r.name}\n` + lines.map(l => `${(sim.drivers[l.id] || {}).code || l.id}  ${l.sim[i]}${actual !== sim ? ` (real ${l.act[i]})` : ''}`).join('\n'));
  });
};

/* 2. Constructor battle bars: thick = what-if, thin grey = real */
WL.bars = function (host, actual, sim) {
  if (!WL.totals(sim).hasConstructors) {
    host.innerHTML = `<p class="wl-note">Constructors' Championship was not awarded before 1958 (${sim.year}).</p>`;
    return;
  }
  // McLaren was excluded from the 2007 constructors' championship
  const hasReal = actual !== sim;
  const legal = list => sim.year === 2007 ? list.filter(t => t.key !== 'McLaren') : list;
  const now = legal(WL.totals(sim).teams), was = legal(WL.totals(actual).teams);
  const max = Math.max(1, ...now.map(t => t.pts), ...was.map(t => t.pts));
  host.innerHTML = now.map((t, i) => {
    const old = (was.find(o => o.key === t.key) || { pts: 0 }).pts, d = +(t.pts - old).toFixed(1);
    return `<div class="wl-bar-row" title="${WL.esc(t.key)}: ${t.pts} pts${hasReal ? `, real history ${old}` : ''}">
      <span>${i + 1}. ${WL.esc(t.key)}</span>
      <div><div class="wl-bar" style="width:${100 * t.pts / max}%;background:var(--wl-sim)"></div>
      ${hasReal ? `<div class="wl-bar wl-ghost" style="width:${100 * old / max}%"></div>` : ''}</div>
      <span class="wl-num">${t.pts}${hasReal ? `<br><small>${d > 0 ? '+' : ''}${d || '±0'}</small>` : ''}</span></div>`;
  }).join('');
};

/* 3. Dumbbell: hollow dot = qualifying, filled dot = finish */
WL.dumbbell = function (host, season, roundN) {
  host.innerHTML = '';
  const targetRound = season.rounds.find(r => r.n === roundN) || season.rounds[0];
  if (!targetRound) { host.textContent = 'No qualifying data for this round.'; return; }
  const rows = targetRound.results
    .filter(r => r.quali || r.grid).sort((a, b) => (a.pos || 99) - (b.pos || 99));
  if (!rows.length) { host.textContent = 'No qualifying data for this round.'; return; }
  const size = Math.max(20, ...rows.map(r => Math.max(r.quali || r.grid, r.pos || 0)));
  const W = 420, row = 22, L = 46, R = 46, H = rows.length * row + 28;
  const x = p => L + (p - 1) * (W - L - R) / (size - 1);
  const svg = WL.el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'wl-svg', role: 'group', 'aria-label': 'Qualifying position against finishing position' }, host);
  [1, 5, 10, 15, size].forEach(p => {
    WL.el('line', { x1: x(p), x2: x(p), y1: 16, y2: H, class: 'wl-grid-line' }, svg);
    WL.el('text', { x: x(p), y: 11, 'text-anchor': 'middle' }, svg).textContent = 'P' + p;
  });
  rows.forEach((r, i) => {
    const q = r.quali || r.grid, cy = 28 + i * row, code = (season.drivers[r.id] || {}).code || r.id;
    const gain = r.pos ? q - r.pos : null;
    const color = gain === null ? 'var(--wl-alert)' : gain > 0 ? 'var(--wl-sim)' : gain < 0 ? 'var(--wl-title)' : 'var(--wl-muted)';
    const g = WL.el('g', {}, svg);
    WL.el('rect', { x: 0, y: cy - row / 2, width: W, height: row, fill: 'transparent' }, g);
    WL.el('text', { x: 4, y: cy + 4 }, g).textContent = code;
    if (r.pos) {
      WL.el('line', { x1: x(q), x2: x(r.pos), y1: cy, y2: cy, stroke: color, 'stroke-width': 3 }, g);
      WL.el('circle', { cx: x(r.pos), cy, r: 5, fill: color }, g);
    }
    WL.el('circle', { cx: x(q), cy, r: 5, fill: 'var(--wl-surface)', stroke: color, 'stroke-width': 2 }, g);
    WL.el('text', { x: W - 4, y: cy + 4, 'text-anchor': 'end', style: `fill:${color}` }, g).textContent =
      gain === null ? 'DNF' : (gain > 0 ? '+' : '') + gain;
    WL.tip(g, `${code}: qualified P${q}, ${r.pos ? 'finished P' + r.pos : r.status}`);
  });
};

/* Page assembly: call this once per simulation */
WL.render = function (actual, sim, shouldFocus = false) {
  WL.current = { actual, sim };
  const host = document.getElementById('wlResults');
  if (!host) return;
  const now = WL.totals(sim).drivers, was = WL.totals(actual).drivers;
  const name = id => WL.esc((sim.drivers[id] || {}).name || id);
  const champ = now[0], gap = +(champ.pts - (now[1] ? now[1].pts : 0)).toFixed(1);
  const changed = sim.rounds.reduce((c, r, i) => c + (JSON.stringify(r.results) !== JSON.stringify((actual.rounds[i] || {}).results) ? 1 : 0), 0);
  host.hidden = false;
  document.body.classList.add('wl-has-result');
  const hasReal = actual !== sim;
  host.innerHTML = `
    <header class="wl-headline"><h2 tabindex="-1">${name(champ.key)} ${hasReal ? (champ.key === was[0].key ? 'keeps' : 'takes') : 'wins'} the ${sim.year} title</h2>
      <p>${WL.esc(sim.label)}${hasReal ? ` · real champion: ${name(was[0].key)}` : ' · baseline not cached yet (open a Title Lab or Real Archive for real comparison)'}</p></header>
    <div class="wl-stats">
      <div class="wl-stat"><b>${champ.pts}</b><span>champion's points</span></div>
      <div class="wl-stat"><b>${gap}</b><span>winning margin</span></div>
      <div class="wl-stat"><b>${hasReal ? changed : '—'}</b><span>${hasReal ? 'rounds changed' : 'real diff pending'}</span></div></div>
    <div class="wl-grid">
      <section class="wl-card"><h3>Title race, round by round${hasReal ? ' (dashed = real)' : ''}</h3><div class="wl-scroll" id="wlWorm"></div></section>
      <section class="wl-card wl-half"><h3>Constructors</h3><div id="wlBars"></div></section>
      <section class="wl-card wl-half"><h3>Qualifying vs finish <select id="wlRound" aria-label="Round"></select></h3><div id="wlDumb"></div></section>
    </div>`;
  WL.worm(document.getElementById('wlWorm'), actual, sim, now.slice(0, 4).map(d => d.key));
  WL.bars(document.getElementById('wlBars'), actual, sim);
  const sel = document.getElementById('wlRound');
  sim.rounds.forEach(r => sel.add(new Option(`R${r.n} ${r.name}`, r.n)));
  sel.onchange = () => WL.dumbbell(document.getElementById('wlDumb'), sim, +sel.value);
  sel.onchange();
  if (shouldFocus) {
    const h2 = host.querySelector('.wl-headline h2');
    if (h2 && typeof h2.focus === 'function') h2.focus();
  }
};
/* === WL: saved timelines === */
WL.KEY = 'wl.timelines.v1';
WL.saved = () => { try { return JSON.parse(localStorage.getItem(WL.KEY)) || []; } catch (e) { return []; } };
WL.store = list => { try { localStorage.setItem(WL.KEY, JSON.stringify(list)); return true; } catch (e) { return false; } };
WL.save = function (season) {
  const list = WL.saved();
  list.unshift({ savedAt: Date.now(), season });
  return WL.store(list.slice(0, 8));           // newest 8 keeps storage small
};
WL.compare = function (a, b) {
  const A = WL.totals(a).drivers, B = WL.totals(b).drivers;
  const ids = [...new Set([...A, ...B].map(d => d.key))];
  const get = (l, id) => (l.find(d => d.key === id) || { pts: 0 }).pts;
  return ids.map(id => ({ id, a: get(A, id), b: get(B, id), diff: +(get(B, id) - get(A, id)).toFixed(1) }))
    .sort((x, y) => y.b - x.b);
};

/* === WL: Jolpica loader (routes through shared queued, backed-off fetchJolpica) === */
WL.API = 'https://api.jolpi.ca/ergast/f1';
WL.queue = Promise.resolve();
WL.get = async function (path) {
  const data = await fetchJolpica(path);
  return data.MRData;
};
WL.pages = async function (path) {
  const { rows } = await fetchJolpicaPaged(
    path,
    (mr) => (mr.RaceTable && mr.RaceTable.Races) || [],
    (races) => races.reduce((sum, r) => sum + ((r.Results && r.Results.length) || 0) + ((r.SprintResults && r.SprintResults.length) || 0), 0)
  );
  return rows;
};
WL.loadSeason = async function (year) {
  const season = { id: 'real-' + year, label: year + ' real history', year, drivers: {}, rounds: [] };
  const add = (races, field, isSprint) => races.forEach(race => {
    const n = +race.round;
    let round = season.rounds.find(r => r.n === n);
    if (!round) season.rounds.push(round = { n, name: race.raceName.replace(' Grand Prix', ''), results: [] });
    race[field].forEach(x => {
      const id = x.Driver.driverId;
      season.drivers[id] = { name: `${x.Driver.givenName} ${x.Driver.familyName}`, code: x.Driver.code || x.Driver.familyName.slice(0, 3).toUpperCase() };
      let row = round.results.find(r => r.id === id);
      if (isSprint) { if (row) row.sprint = (row.sprint || 0) + +x.points, row.points += +x.points; return; }
      const classified = /^\d+$/.test(x.positionText);
      round.results.push({ id, team: x.Constructor.name, grid: +x.grid || null, quali: null,
        pos: classified ? +x.position : null, status: x.status, points: +x.points });
    });
  });
  add(await WL.pages(`/${year}/results.json`), 'Results');
  if (year >= 2021) add(await WL.pages(`/${year}/sprint.json`), 'SprintResults', true);
  season.rounds.sort((a, b) => a.n - b.n);
  return season;
};

/* === WL: title-fight labs === */
WL.SCALE = y => getSeasonPointsTable(y);
/* Move one driver to newPos in one round and re-score only that round */
WL.flip = function (season, { round, id, pos }) {
  const out = JSON.parse(JSON.stringify(season));
  const r = out.rounds.find(x => x.n === round);
  if (!r) return out;
  const scale = WL.SCALE(out.year);
  const bonus = new Map();                     // fastest-lap point etc. stays with its owner
  r.results.forEach(x => bonus.set(x.id, x.points - (x.sprint || 0) - (scale[x.pos - 1] || 0)));
  const me = r.results.find(x => x.id === id);
  if (!me) return out;
  const order = r.results.filter(x => x.pos && x.id !== id).sort((a, b) => a.pos - b.pos);
  if (pos) order.splice(pos - 1, 0, me); else { me.pos = null; me.status = 'Retired (what-if)'; me.points = me.sprint || 0; }
  if (pos) me.status = 'Finished';
  order.forEach((x, i) => {
    x.pos = i + 1;
    const extra = scale[i] ? (bonus.get(x.id) > 0 && out.year >= 2019 ? bonus.get(x.id) : 0) : 0;
    x.points = (scale[i] || 0) + extra + (x.sprint || 0);
  });
  return out;
};
WL.LABS = {
  2007: [ { label: 'Hamilton stays out of the China gravel and finishes 2nd', round: 16, id: 'hamilton', pos: 2 },
          { label: 'No gearbox glitch: Hamilton takes 5th in Brazil', round: 17, id: 'hamilton', pos: 5 } ],
  2008: [ { label: "Massa's engine survives Hungary", round: 11, id: 'massa', pos: 1 },
          { label: 'Clean pit stop for Massa in Singapore', round: 15, id: 'massa', pos: 1 },
          { label: 'Hamilton keeps the Spa win', round: 13, id: 'hamilton', pos: 1 } ],
  2016: [ { label: "Hamilton's engine holds in Malaysia", round: 16, id: 'hamilton', pos: 1 },
          { label: 'Rosberg retires in Japan', round: 17, id: 'rosberg', pos: null } ],
  2021: [ { label: "Verstappen's tyre holds in Baku", round: 6, id: 'max_verstappen', pos: 1 },
          { label: 'Verstappen survives Silverstone and wins', round: 10, id: 'max_verstappen', pos: 1 },
          { label: 'Verstappen stays ahead in Abu Dhabi', round: 22, id: 'max_verstappen', pos: 1 } ]
};
WL.openLab = async function (year, host) {
  if (!host) return;
  host.textContent = 'Loading the ' + year + ' season…';
  let real;
  try { real = await WL.loadSeason(year); }
  catch (e) { host.textContent = 'Could not load the season. ' + e.message; return; }
  const on = new Set();
  host.innerHTML = '';
  WL.LABS[year].forEach((card, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'wl-btn', textContent: card.label });
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      on.has(i) ? on.delete(i) : on.add(i);
      b.setAttribute('aria-pressed', on.has(i));
      const sim = [...on].reduce((s, k) => WL.flip(s, WL.LABS[year][k]), real);
      sim.label = on.size ? on.size + ' moment(s) changed' : real.label;
      WL.render(real, sim);
    };
    host.appendChild(b);
  });
  WL.render(real, real, true);
};

/* === WL: driver drawer === */
WL.openDriver = async function (id, name, opener) {
  let d = document.getElementById('wlDrawer');
  if (!d) { d = Object.assign(document.createElement('dialog'), { id: 'wlDrawer', className: 'wl-drawer' }); document.body.appendChild(d); }
  const avatarHtml = typeof renderDriverAvatar === 'function' ? renderDriverAvatar(name, '', 'lg') : '';
  d.innerHTML = `<form method="dialog"><button class="wl-btn">Close</button></form><div class="wl-drawer-head">${avatarHtml}<h3>${WL.esc(name)}</h3></div><div id="wlCareer">Loading career…</div>`;
  d.onclose = () => opener && opener.focus();
  if (!d.open && typeof d.showModal === 'function') d.showModal();
  if (typeof hydrateVisibleDriverPortraits === 'function') hydrateVisibleDriverPortraits();
  const box = d.querySelector('#wlCareer'), base = `/drivers/${encodeURIComponent(id)}`;
  try {
    const paths = ['/results', '/results/1', '/results/2', '/results/3', '/grid/1/results'];
    const [starts, p1, p2, p3, poles] = await Promise.all(paths.map(p => WL.get(`${base}${p}.json?limit=1`).then(m => +m.total)));
    box.innerHTML = [['Race entries', starts], ['Wins', p1], ['Podiums', p1 + p2 + p3], ['Starts from P1', poles]]
      .map(([k, v]) => `<div class="wl-stat"><b>${v}</b><span>${k}</span></div>`).join('');
  } catch (e) { box.textContent = 'Career data is unavailable. ' + e.message; }
};

/* === WL: saved timelines panel + driver click === */
WL.savedPanel = function (host) {
  if (!host) return;
  const list = WL.saved();
  host.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;">
      <button type="button" class="wl-btn" data-wl="save">Save this timeline</button>
      ${list.length ? `<button type="button" class="wl-btn" data-wl="clear">Clear saved (${list.length})</button>` : ''}
    </div>
    ${list.map((t, i) => `<label style="display:block"><input type="checkbox" value="${i}"> ${WL.esc(t.season.label)} (${new Date(t.savedAt).toLocaleDateString()})</label>`).join('')}
    <p class="wl-note" aria-live="polite"></p><div class="wl-scroll"></div>`;
  const note = host.querySelector('p'), out = host.querySelector('.wl-scroll');
  host.querySelector('[data-wl="save"]').onclick = () => {
    if (!WL.current) { note.textContent = 'Run a simulation first.'; return; }
    if (WL.save(WL.current.sim)) WL.savedPanel(host); else note.textContent = 'This browser blocked saving.';
  };
  const clearBtn = host.querySelector('[data-wl="clear"]');
  if (clearBtn) {
    clearBtn.onclick = () => {
      WL.store([]);
      WL.savedPanel(host);
    };
  }
  host.onchange = () => {
    const picks = [...host.querySelectorAll('input:checked')].map(c => list[+c.value].season);
    out.innerHTML = ''; note.textContent = '';
    if (picks.length > 2) { note.textContent = 'Select exactly 2 timelines to compare.'; return; }
    if (picks.length !== 2) return;
    const [a, b] = picks;
    if (a.year !== b.year) { note.textContent = 'Pick two timelines from the same season.'; return; }
    out.innerHTML = `<table class="wl-table"><tr><th>Driver</th><th>${WL.esc(a.label)}</th><th>${WL.esc(b.label)}</th><th>Change</th></tr>${
      WL.compare(a, b).slice(0, 10).map(r => `<tr><td>${WL.esc((b.drivers[r.id] || a.drivers[r.id]).name)}</td><td>${r.a}</td><td>${r.b}</td><td>${r.diff > 0 ? '+' : ''}${r.diff}</td></tr>`).join('')}</table>`;
  };
};
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-driver]');
  if (b) WL.openDriver(b.dataset.driver, b.dataset.name || b.textContent.trim(), b);
});
/* === WL: AI choreography === */
WL.OLLAMA = 'http://localhost:11434';
WL.calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
WL.stream = async function (model, messages, onText, signal) {
  const base = (typeof aiConfig !== 'undefined' && aiConfig.endpoint ? aiConfig.endpoint : WL.OLLAMA).replace(/\/+$/, '');
  const res = await fetch(base + '/api/chat', { method: 'POST', signal,
    body: JSON.stringify({ model, messages, stream: true, options: { temperature: 0.6 } }) });
  if (!res.ok) throw new Error('Ollama ' + res.status);
  const reader = res.body.getReader(), dec = new TextDecoder();
  let buf = '', full = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split('\n'); buf = lines.pop();
    for (const line of lines) {
      if (!line.trim()) continue;
      const part = JSON.parse(line);
      if (part.error) throw new Error(part.error);
      full += (part.message && part.message.content) || '';
      onText(full);
    }
  }
  return full;
};
WL.facts = function (actual, sim) {
  const tot = WL.totals(sim);
  const top = s => WL.totals(s).drivers.slice(0, 3).map(d => {
    const wins = (d.places && d.places[1]) || 0;
    return `${(s.drivers[d.key] || {}).name || d.key} ${d.pts} pts (${wins}W)`;
  }).join(', ');
  const teams = tot.teams.slice(0, 2).map(t => `${t.key} ${t.pts} pts`).join(' vs ');
  const margin = +(tot.drivers[0].pts - (tot.drivers[1] ? tot.drivers[1].pts : 0)).toFixed(1);
  if (actual === sim) {
    return `Season ${sim.year} (${sim.rounds.length} rounds). Winning margin: ${margin} pts. Top 3 drivers: ${top(sim)}. Constructors: ${teams}.`;
  }
  return `Season ${sim.year}. Real top 3: ${top(actual)}. What-if top 3: ${top(sim)}. Margin: ${margin} pts. Constructors: ${teams}.`;
};
WL.ticker = function (host, sim, signal) {        // resolves when finished or skipped
  const ids = WL.totals(sim).drivers.slice(0, 2).map(d => d.key);
  const line = r => {
    const t = WL.totals(sim, r.n).drivers;
    return `R${r.n} ${r.name}: ` + ids.map(id => `${(sim.drivers[id] || {}).code || id} ${(t.find(d => d.key === id) || { pts: 0 }).pts}`).join('  |  ');
  };
  return new Promise(resolve => {
    let i = 0, timer;
    const finish = () => { clearTimeout(timer); if (sim.rounds.length) host.textContent = line(sim.rounds[sim.rounds.length - 1]); resolve(); };
    const step = () => {
      if (i >= sim.rounds.length) return finish();
      host.textContent = line(sim.rounds[i++]);
      timer = setTimeout(step, Math.min(220, 3500 / sim.rounds.length));
    };
    if (signal) signal.addEventListener('abort', finish, { once: true });
    WL.calm() || (signal && signal.aborted) ? finish() : step();
  });
};

/* === WL: adapter & wiring === */
WL.DRIVER_IDS = {
  'Fernando Alonso': 'alonso',
  'Sebastian Vettel': 'vettel',
  'Mark Webber': 'webber',
  'Lewis Hamilton': 'hamilton',
  'Jenson Button': 'button',
  'Rubens Barrichello': 'barrichello',
  'Kimi Räikkönen': 'raikkonen',
  'Robert Kubica': 'kubica',
  'Nico Rosberg': 'rosberg',
  'Felipe Massa': 'massa',
  'Michael Schumacher': 'michael_schumacher',
  'Nick Heidfeld': 'heidfeld',
  'Vitaly Petrov': 'petrov',
  'Adrian Sutil': 'sutil',
  'Giancarlo Fisichella': 'fisichella',
  'Heikki Kovalainen': 'kovalainen',
  'Jarno Trulli': 'trulli',
  'Sébastien Buemi': 'buemi',
  'Vitantonio Liuzzi': 'liuzzi',
  'Jaime Alguersuari': 'alguersuari',
  'Kamui Kobayashi': 'kobayashi',
  'Nico Hülkenberg': 'hulkenberg',
  'Timo Glock': 'glock',
  'Bruno Senna': 'bruno_senna',
  'Lucas di Grassi': 'grassi',
  'Pedro de la Rosa': 'rosa',
  'Karun Chandhok': 'chandhok',
  'Sakon Yamamoto': 'yamamoto',
  'Christian Klien': 'klien',
  'Sébastien Bourdais': 'bourdais',
  'Nelson Piquet Jr.': 'piquet_jr',
  'Romain Grosjean': 'grosjean',
  'Kazuki Nakajima': 'nakajima',
  'Luca Badoer': 'badoer',
  'Max Verstappen': 'max_verstappen',
};

WL.driverId = function (name) {
  if (!name) return 'unknown';
  if (WL.DRIVER_IDS[name]) return WL.DRIVER_IDS[name];
  return String(name)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
};

WL.fromScenario = function (scenario) {
  const year = Number(scenario.year) || 2010;
  const drivers = {};
  const registerDriver = (name) => {
    const id = WL.driverId(name);
    if (!drivers[id]) {
      const meta = (typeof DRIVER_META !== 'undefined' && DRIVER_META[name]) || {};
      drivers[id] = {
        name,
        code: meta.code || String(name).split(' ').pop().slice(0, 3).toUpperCase(),
      };
    }
    return id;
  };

  const rounds = (scenario.rounds || []).map((r, idx) => {
    const qMap = {};
    (r.qualifying || []).forEach(q => { qMap[q.driver] = q.pos; });
    const results = (r.classification || []).map(c => {
      const id = registerDriver(c.driver);
      const isClassified = !c.dnf && typeof c.pos === 'number';
      return {
        id,
        team: c.team || 'Independent',
        grid: typeof c.grid === 'number' ? c.grid : null,
        quali: qMap[c.driver] != null ? qMap[c.driver] : null,
        pos: isClassified ? c.pos : null,
        status: c.status || (isClassified ? 'Finished' : 'Retired'),
        points: Number(c.points) || 0,
      };
    });
    return { n: r.roundNum || idx + 1, name: String(r.gp || ('Round ' + (idx + 1))).replace(/ GP$/, ''), results };
  });

  const sim = {
    id: `${year}-${String(scenario.title || 'sim').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    label: scenario.title || `${year} Simulation`,
    year,
    drivers,
    rounds,
  };

  // Use cached real Jolpica results if already fetched in this browser; otherwise default to sim
  let actual = sim;
  try {
    const cacheKey = `wl.api./${year}/results.json?limit=100&offset=0`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const data = JSON.parse(cached);
      const races = (data && data.RaceTable && data.RaceTable.Races) || [];
      if (races.length) {
        const aDrivers = {};
        const aRounds = races.map(race => ({
          n: +race.round,
          name: race.raceName.replace(' Grand Prix', ''),
          results: race.Results.map(x => {
            const id = x.Driver.driverId;
            aDrivers[id] = { name: `${x.Driver.givenName} ${x.Driver.familyName}`, code: x.Driver.code || x.Driver.familyName.slice(0, 3).toUpperCase() };
            return {
              id,
              team: x.Constructor.name,
              grid: +x.grid || null,
              quali: null,
              pos: /^\d+$/.test(x.positionText) ? +x.position : null,
              status: x.status,
              points: +x.points,
            };
          }),
        }));
        actual = { id: 'real-' + year, label: year + ' real history', year, drivers: aDrivers, rounds: aRounds };
      }
    }
  } catch (_) {}

  return { actual, sim };
};

// Wrap showScenario cleanly without modifying any existing mode function
const _wlOrigShowScenario = showScenario;
showScenario = function (scenario) {
  _wlOrigShowScenario(scenario);
  // Make driver names in the standings table clickable buttons for the Career Drawer
  const area = document.getElementById('result-area');
  if (area) {
    area.querySelectorAll('.driver-cell strong').forEach(el => {
      if (el.dataset.driverBound === '1') return;
      const fullName = el.textContent.trim();
      const id = WL.driverId(fullName);
      el.dataset.driverBound = '1';
      el.innerHTML = `<button type="button" class="wl-driver-btn" data-driver="${WL.esc(id)}" data-name="${WL.esc(fullName)}">${WL.esc(fullName)}</button>`;
    });
  }
  if (area && scenario && scenario.monteCarlo) {
    const mc = scenario.monteCarlo;
    const summaryEl = area.querySelector('.panel-summary');
    if (summaryEl && !area.querySelector('.mc-details')) {
      const box = document.createElement('details');
      box.className = 'mc-details';
      box.innerHTML = `<summary>See the numbers</summary>
        <div class="mc-details-body">
          <span class="mc-estimate-tag">Estimates from this app's model (${mc.runs.toLocaleString()} simulated seasons &middot; ${mc.gridSize}-car full grid)</span>
          <span><strong>Average points:</strong> ${mc.avgPts} pts &middot; <strong>Best season:</strong> ${mc.bestPts} pts</span>
          <span><strong>Real ${escapeHtml(scenario.year)} team total:</strong> ${mc.teamRealPts !== null ? mc.teamRealPts + ' pts' : 'not available'}</span>
          <span><strong>Scored points in:</strong> ${mc.scoredPct}% of seasons &middot; <strong>Average finish:</strong> P${mc.avgPos}</span>
          ${mc.beatMatePct !== null ? `<span><strong>Beat teammate in:</strong> ${mc.beatMatePct}% of seasons</span>` : ''}
          <span><strong>Rare upsets across ${mc.runs.toLocaleString()} runs:</strong> ${mc.totalPodiums} podiums, ${mc.totalWins} wins</span>
        </div>`;
      summaryEl.after(box);
    }
  }
  if (scenario && Array.isArray(scenario.rounds) && scenario.rounds.length) {
    const { actual, sim } = WL.fromScenario(scenario);
    WL.render(actual, sim, false);
  }
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.ds-results').forEach(el => { el.hidden = true; });
  }
});

// Wire the 4 Title-Fight Lab buttons (2007, 2008, 2016, 2021)
const _wlLabButtons = document.querySelectorAll('[data-wl-lab]');
_wlLabButtons.forEach(btn => {
  btn.setAttribute('aria-pressed', 'false');
  btn.addEventListener('click', () => {
    _wlLabButtons.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    const yr = +btn.dataset.wlLab;
    const body = document.getElementById('wlLabBody') || document.getElementById('wlLabs');
    WL.openLab(yr, body);
  });
});

// Initialize Saved Timelines panel once on load
WL.savedPanel(document.getElementById('wlSaved'));

// Enhance AI Studio simulation reveal with WL.ticker, WL.stream, Stop button & orb states
const _wlOrigRunAISim = runAISimulationTheatre;
function buildPlainMonteCarloCopy(mc, driver, team, year) {
  if (!mc) return "";
  let freqWord = "almost never score points";
  if (mc.scoredPct >= 75) freqWord = "score points in most seasons";
  else if (mc.scoredPct >= 35) freqWord = "score points in roughly half of seasons";
  else if (mc.scoredPct >= 10) freqWord = "occasionally sneak into the points";
  else if (mc.scoredPct >= 1) freqWord = "rarely score points";
  const roughFinish = `around P${Math.round(mc.avgPos)}`;
  const reason = mc.teamRealPts === 0
    ? `the ${year} ${team} was a true backmarker that scored zero points in real life`
    : mc.avgPos >= 13
    ? `the ${year} ${team} car was much slower than the frontrunners`
    : `car pace drives most results across a full season`;
  return `In this app's model, ${driver} would ${freqWord} in the ${year} ${team} and usually finish ${roughFinish}, because ${reason}.`;
}

runAISimulationTheatre = async function (question, research, qPack, answers, seed) {
  const stop = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const sim = buildAISimulatedSeason(research, answers, seed);
  const scenarioLabel = research.intent === 'removal'
    ? `${escapeHtml(research.focalDriver)} removed from ${research.year} grid`
    : `${escapeHtml(research.focalDriver)} &rarr; ${escapeHtml(research.targetTeam)}`;
  const mc = sim.monteCarlo;
  const plainMc = mc ? buildPlainMonteCarloCopy(mc, research.focalDriver, research.targetTeam, research.year) : '';
  const scenarioObj = {
    year: research.year,
    title: qPack.title,
    gridLine: `<strong>Scenario:</strong> ${scenarioLabel}${research.replacementDriver ? ` (${escapeHtml(research.replacementDriver)} &rarr; ${escapeHtml(research.oldTeam)}; ${escapeHtml(research.displacedDriver || '')} out)` : ''} &nbsp;·&nbsp; <strong>Data:</strong> ${research.jolpicaLive ? 'Live Jolpica + Wikipedia' : `Full ${research.year} Grid (${sim.standings.length} cars)`}`,
    summary: plainMc || `Full ${sim.roundResults.length}-round simulation driven by your answers.`,
    champion: sim.standings[0],
    standings: sim.standings,
    rounds: sim.roundResults,
    monteCarlo: mc,
    didYouKnow: research.wikiSources[0] ? research.wikiSources[0].snippet : `${research.year} featured ${sim.roundResults.length} rounds.`,
    editAction: () => renderAIInterview(question, research, qPack),
    rerollAction: () => runAISimulationTheatre(question, research, qPack, answers, (seed + 2917) % 999991),
  };

  const preWlSim = WL.fromScenario(scenarioObj).sim;
  resultArea.innerHTML = `
    <section class="setup-card ai-studio-card">
      <div class="ai-head-row">
        <span class="kicker" style="margin:0;">AI Counterfactual Reveal</span>
        <button type="button" class="wl-stop-btn" id="wlStopBtn">Stop</button>
      </div>
      <div class="ai-think-hero" id="wlOrbWrap" data-state="sim">
        <div class="ai-orb" aria-hidden="true">
          <div class="ai-orb-ring r1"></div>
          <div class="ai-orb-ring r2"></div>
          <div class="ai-orb-ring r3"></div>
          <div class="ai-orb-core"></div>
        </div>
        <div>
          <div class="ai-think-label">Simulating ${sim.roundResults.length} Rounds</div>
          <div class="ai-think-text" id="wlTickerLine">Starting round ticker…</div>
          <div class="ai-think-sub">JavaScript computes every number; Qwen only tells the story.</div>
        </div>
      </div>
    </section>
  `;
  const stopBtn = document.getElementById('wlStopBtn');
  if (stopBtn && stop) stopBtn.onclick = () => stop.abort();
  const orb = document.getElementById('wlOrbWrap');
  const tickerEl = document.getElementById('wlTickerLine');
  resultArea.hidden = false;
  hero.classList.add('has-result');

  await WL.ticker(tickerEl, preWlSim, stop ? stop.signal : undefined);
  showScenario(scenarioObj);
  const { actual, sim: wlSim } = WL.fromScenario(scenarioObj);
  const wlHeadline = document.querySelector('#wlResults .wl-headline h2');
  if (wlHeadline && typeof wlHeadline.focus === 'function') wlHeadline.focus();

  // Inject streamed verdict inside #wlResults (OUTSIDE aria-live!) and announce once via #wlAnnounce
  const wlHost = document.getElementById('wlResults');
  let verdictEl = null;
  let stopVerdictBtn = null;
  if (wlHost) {
    const box = document.createElement('div');
    box.className = 'ai-verdict-box';
    box.style.marginTop = '16px';
    box.innerHTML = `
      <div class="ai-head-row" style="margin-bottom:6px;">
        <span class="kicker" style="margin:0;">${escapeHtml(aiStatus.connected && aiConfig.mode !== 'research' ? `AI-written story, not fact · Local Ollama (${aiStatus.activeModel})` : 'Rule-Based Summary (Not AI)')}</span>
        <button type="button" class="wl-stop-btn" id="wlStopVerdict">Stop</button>
      </div>
      <p class="ai-verdict-copy" id="wlVerdictText">${aiStatus.connected && aiConfig.mode !== 'research' ? `Writing verdict with ${escapeHtml(aiStatus.activeModel)}…` : ''}</p>
    `;
    wlHost.prepend(box);
    verdictEl = box.querySelector('#wlVerdictText');
    stopVerdictBtn = box.querySelector('#wlStopVerdict');
    if (stopVerdictBtn && stop) stopVerdictBtn.onclick = () => stop.abort();
  }

  const fallbackVerdict = `Across all ${wlSim.rounds.length} rounds of ${wlSim.year}, ${sim.standings[0].driver} (${sim.standings[0].team}) finishes P1 on ${sim.standings[0].points} points with ${sim.standings[0].wins} wins. This is a rule-based what-if scenario built from your chosen conditions.`;
  if (orb) orb.dataset.state = 'done';

  if (verdictEl) {
    if (aiStatus.connected && aiConfig.mode !== 'research' && !(stop && stop.signal.aborted)) {
      try {
        let streamedText = '';
        await WL.stream(aiStatus.activeModel, [
          { role: 'system', content: 'You are an F1 writer. Use only the numbers in FACTS. Under 150 words. Say this is an AI-written what-if story, not fact.' },
          { role: 'user', content: 'FACTS: ' + WL.facts(actual, wlSim) },
        ], text => { streamedText = text; verdictEl.textContent = text; }, stop ? stop.signal : undefined);
        if (typeof verifyAIVerdict === 'function' && !verifyAIVerdict(streamedText, sim.standings[0].driver, wlSim.rounds.length)) {
          verdictEl.textContent = fallbackVerdict;
        }
      } catch (e) {
        if (e.name !== 'AbortError') verdictEl.textContent = fallbackVerdict;
      }
    } else {
      verdictEl.textContent = fallbackVerdict;
    }
  }
  if (stopVerdictBtn) stopVerdictBtn.remove();
  const announce = document.getElementById('wlAnnounce');
  if (announce) announce.textContent = 'Verdict ready';
};

// =========================================================
// 16. LANDO 2024: REAL 8 POLES -> 8 WINS CALCULATOR
//     Built by Neil for Hack Club Clanker!
// =========================================================
const LANDO_2024_POLES = [
  { race: "Spanish GP", realPos: 2, gain: 7, verLoss: 7, lecLoss: 0, piaLoss: 0, saiLoss: 0 },
  { race: "Hungarian GP", realPos: 2, gain: 7, verLoss: 0, lecLoss: 0, piaLoss: 7, saiLoss: 0 },
  { race: "Dutch GP", realPos: 1, gain: 0, verLoss: 0, lecLoss: 0, piaLoss: 0, saiLoss: 0 },
  { race: "Italian GP", realPos: 3, gain: 10, verLoss: 0, lecLoss: 7, piaLoss: 3, saiLoss: 0 },
  { race: "Singapore GP", realPos: 1, gain: 0, verLoss: 0, lecLoss: 0, piaLoss: 0, saiLoss: 0 },
  { race: "United States GP", realPos: 4, gain: 13, verLoss: 3, lecLoss: 7, piaLoss: 0, saiLoss: 3 },
  { race: "Sao Paulo GP", realPos: 6, gain: 17, verLoss: 7, lecLoss: 2, piaLoss: 0, saiLoss: 0 },
  { race: "Abu Dhabi GP", realPos: 1, gain: 0, verLoss: 0, lecLoss: 0, piaLoss: 0, saiLoss: 0 },
];

const LANDO_2024_BASE = [
  { driver: "Max Verstappen", team: "Red Bull Racing", points: 437, wins: 9 },
  { driver: "Lando Norris", team: "McLaren", points: 374, wins: 4 },
  { driver: "Charles Leclerc", team: "Ferrari", points: 356, wins: 3 },
  { driver: "Oscar Piastri", team: "McLaren", points: 292, wins: 2 },
  { driver: "Carlos Sainz", team: "Ferrari", points: 290, wins: 2 },
];

function calculateLando2024(selectedSet) {
  let nor = { ...LANDO_2024_BASE[1] };
  let ver = { ...LANDO_2024_BASE[0] };
  let lec = { ...LANDO_2024_BASE[2] };
  let pia = { ...LANDO_2024_BASE[3] };
  let sai = { ...LANDO_2024_BASE[4] };

  LANDO_2024_POLES.forEach((race, index) => {
    if (!selectedSet.has(index) || race.realPos === 1) return;
    nor.points += race.gain;
    nor.wins += 1;
    ver.points -= race.verLoss;
    lec.points -= race.lecLoss;
    pia.points -= race.piaLoss;
    sai.points -= race.saiLoss;
    if (race.verLoss === 7) ver.wins -= 1;
    if (race.lecLoss === 7) lec.wins -= 1;
    if (race.piaLoss === 7) pia.wins -= 1;
  });

  return [ver, nor, lec, pia, sai].sort((a, b) => b.points - a.points);
}

function openLando2024PoleLab() {
  const area = document.getElementById("result-area");
  const heroBox = document.querySelector(".hero");
  const picked = new Set([0, 1, 3, 5, 6]);

  function draw() {
    const table = calculateLando2024(picked);
    const champ = table[0];
    const gap = Math.abs(table[0].points - table[1].points);

    const buttonsHtml = LANDO_2024_POLES.map((r, i) => {
      const active = picked.has(i) ? "is-selected" : "";
      const info = r.realPos === 1 ? "Already won P1!" : "P" + r.realPos + " -> P1 (+" + r.gain + " pts)";
      return '<button type="button" class="option-btn ' + active + '" data-ln="' + i + '">'
        + '<span class="option-title">' + r.race + '</span>'
        + '<span class="option-sub">' + info + '</span></button>';
    }).join("");

    const rowsHtml = table.map((d, i) => {
      return "<tr><td>P" + (i + 1) + "</td><td><strong>" + d.driver + "</strong></td>"
        + "<td>" + d.team + "</td><td class=\"pts-cell\">" + d.points + "</td>"
        + "<td>" + d.wins + "</td></tr>";
    }).join("");

    area.innerHTML = '<article class="result-card">'
      + '<span class="kicker">2024 Real Pole-to-Win Calculator</span>'
      + '<h2 class="panel-title">What if Lando converted his 8 poles?</h2>'
      + '<p class="panel-summary"><strong>' + champ.driver + '</strong> wins 2024 by <strong>' + gap + ' points</strong>! Toggle any race below.</p>'
      + '<div class="option-grid" style="margin-bottom:20px;">' + buttonsHtml + '</div>'
      + '<div class="table-scroll"><table class="data-table">'
      + '<thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Pts</th><th>Wins</th></tr></thead>'
      + '<tbody>' + rowsHtml + '</tbody></table></div></article>';

    area.querySelectorAll("[data-ln]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.ln);
        if (picked.has(idx)) picked.delete(idx);
        else picked.add(idx);
        draw();
      };
    });
    area.hidden = false;
    if (heroBox) heroBox.classList.add("has-result");
    area.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  draw();
}

(function addLandoButton() {
  const bar = document.querySelector(".wl-lab-bar");
  if (!bar || document.getElementById("lando-2024-btn")) return;
  const btn = document.createElement("button");
  btn.id = "lando-2024-btn";
  btn.type = "button";
  btn.className = "wl-btn";
  btn.textContent = "Lando 2024 (8 Poles)";
  btn.onclick = openLando2024PoleLab;
  bar.appendChild(btn);
})();

/* =========================================================
   COMMONS MEDIA ENGINE: FREE-LICENSE ERA LOGOS,
   SEASON-CORRECT DRIVER PHOTOS & CREDITS PAGE
   (Wikimedia Commons API only — zero non-free/fair-use files!)
   ========================================================= */
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const COMMONS_CACHE_KEY = "f1wi_commons_media_v3";
const COMMONS_MEM = new Map();
const COMMONS_INFLIGHT = new Set();
let commonsCacheReady = false;

function loadCommonsCache() {
  if (commonsCacheReady) return;
  commonsCacheReady = true;
  try {
    const raw = localStorage.getItem(COMMONS_CACHE_KEY);
    if (!raw) return;
    const obj = JSON.parse(raw);
    Object.keys(obj || {}).forEach((k) => {
      if (obj[k] && typeof obj[k] === "object") COMMONS_MEM.set(k, obj[k]);
    });
  } catch (_) {}
}

function saveCommonsCache() {
  try {
    const obj = {};
    COMMONS_MEM.forEach((v, k) => { obj[k] = v; });
    const raw = JSON.stringify(obj);
    if (raw.length < 3500000) localStorage.setItem(COMMONS_CACHE_KEY, raw);
  } catch (_) {}
}

function stripMetaHtml(val) {
  return String(val || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

// Strict free-license verifier — rejects fair-use, non-free, NC, ND, or unknown licenses!
function isFreeCommonsLicense(ext) {
  if (!ext || typeof ext !== "object") return false;
  const shortName = stripMetaHtml(ext.LicenseShortName && ext.LicenseShortName.value);
  const lic = stripMetaHtml(ext.License && ext.License.value);
  const terms = stripMetaHtml(ext.UsageTerms && ext.UsageTerms.value);
  const combo = `${shortName} ${lic} ${terms}`.toLowerCase();
  if (!combo.trim()) return false;
  if (/(fair use|non-free|all rights reserved|no derivatives|\bnc\b|\bnd\b|non-commercial|noncommercial|permission only)/i.test(combo)) {
    return false;
  }
  return /(public domain|\bpd[- ]|\bcc0\b|creative commons|cc[- ]by|\bgfdl\b|\bfal\b|attribution)/i.test(combo);
}

// Extract ONLY a confirmed year (explicit 1950-2026 in title FIRST so e.g. "_USA_2006.jpg"
// is NEVER mislabelled by a later upload/EXIF date -> then DateTimeOriginal -> DateTime).
function extractCommonsYear(ext, fileTitle) {
  const tm = String(fileTitle || "").match(/(?:^|[^0-9])(19[5-9]\d|20[0-2]\d)(?:[^0-9]|$)/);
  if (tm) return Number(tm[1]);
  const candidates = [
    stripMetaHtml(ext && ext.DateTimeOriginal && ext.DateTimeOriginal.value),
    stripMetaHtml(ext && ext.DateTime && ext.DateTime.value),
  ];
  for (const c of candidates) {
    const m = c.match(/\b(19[5-9]\d|20[0-2]\d)\b/);
    if (m) return Number(m[1]);
  }
  return null;
}

function extractCommonsCreditFields(page, kind, subject, confirmedYear, targetYear) {
  const ii = page && page.imageinfo && page.imageinfo[0];
  const ext = (ii && ii.extmetadata) || {};
  const author = stripMetaHtml(ext.Artist && ext.Artist.value) || stripMetaHtml(ext.Credit && ext.Credit.value) || "Not stated on Commons";
  const license = stripMetaHtml(ext.LicenseShortName && ext.LicenseShortName.value) || "Free license (Wikimedia Commons)";
  const titleClean = String(page.title || "").replace(/^File:/i, "");
  const sourceUrl = ii && ii.descriptionurl ? ii.descriptionurl : `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || "")}`;
  const thumb = (ii && (ii.thumburl || ii.url)) || "";
  const y = confirmedYear !== undefined ? confirmedYear : extractCommonsYear(ext, titleClean);
  let matchType = "unconfirmed_year";
  if (kind === "driver") {
    if (y !== null && targetYear && Number(y) === Number(targetYear)) matchType = "same_season";
    else if (y !== null) matchType = "nearest_year";
  } else if (kind === "logo") {
    matchType = "logo";
  }
  return {
    kind,
    name: subject,
    targetYear: targetYear ? Number(targetYear) : null,
    year: y,
    matchType,
    thumb,
    author: author.slice(0, 120),
    license: license.slice(0, 80),
    title: titleClean,
    sourceUrl,
  };
}

function textNamesDriver(haystack, driverName) {
  const h = stripMetaHtml(haystack).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const parts = String(driverName || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter(Boolean);
  if (!parts.length) return false;
  const last = parts[parts.length - 1];
  const first = parts[0];
  if (parts.length >= 2 && h.includes(first) && h.includes(last)) return true;
  if (parts.length === 1 && last.length >= 4 && h.includes(last)) return true;
  return false;
}

async function queryCommonsFiles(searchTerm, thumbWidth = 240, limit = 10) {
  const url = `${COMMONS_API}?action=query&generator=search&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=${thumbWidth}&format=json&origin=*&gsrsearch=${encodeURIComponent(searchTerm)}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return Object.values((data.query && data.query.pages) || {});
}

async function fetchCommonsDriverPhoto(driverName, year) {
  loadCommonsCache();
  const y = Number(year) || null;
  const key = `driver:${driverName}|${y || "any"}`;
  if (COMMONS_MEM.has(key)) return COMMONS_MEM.get(key);

  const queries = y
    ? [`${driverName} ${y}`, `${driverName} ${y} Formula One`, `${driverName} portrait`, driverName]
    : [`${driverName} portrait`, driverName];
  const validCandidates = [];
  const rejectTitleRe = /\b(logo|map|circuit|track|flag|trophy|signature|autograph|chart|diagram|telemetry|standings|grid|poster|ticket|helmet only|engine|gearbox|crash|wreck|grave|memorial|ferrari world|museum|exhibition|wax|statue|plaque|arena|stadium|air race|pylon|applied|shop|store|book|cover|car only)\b/i;

  for (const q of queries) {
    try {
      const pages = await queryCommonsFiles(q, 240, 12);
      for (const p of pages) {
        const ii = p && p.imageinfo && p.imageinfo[0];
        if (!ii || !ii.url) continue;
        if (!/^image\/(jpeg|png|webp)$/i.test(ii.mime || "")) continue;
        const ext = ii.extmetadata || {};
        if (!isFreeCommonsLicense(ext)) continue;
        const titleClean = String(p.title || "").replace(/^File:/i, "");
        if (rejectTitleRe.test(titleClean)) continue;
        const surname = driverName.split(" ").pop().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const titleNorm = titleClean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        // Require the FILE TITLE ITSELF to name the driver's surname (blocks theme-park / car-only shots!)
        if (!surname || !titleNorm.includes(surname)) continue;
        const metaText = `${titleClean} ${stripMetaHtml(ext.ImageDescription && ext.ImageDescription.value)} ${stripMetaHtml(ext.Categories && ext.Categories.value)}`;
        // NEVER guess who is in a photo from their face! Must be named in title/description/categories.
        if (!textNamesDriver(metaText, driverName)) continue;
        const pYear = extractCommonsYear(ext, titleClean);
        validCandidates.push(extractCommonsCreditFields(p, "driver", driverName, pYear, y));
      }
      if (y && validCandidates.some((c) => c.year === y)) break;
    } catch (_) {}
  }

  let chosen = null;
  if (validCandidates.length) {
    validCandidates.sort((a, b) => {
      const aDiff = a.year !== null && y ? Math.abs(a.year - y) : (a.year !== null ? 50 : 999);
      const bDiff = b.year !== null && y ? Math.abs(b.year - y) : (b.year !== null ? 50 : 999);
      return aDiff - bDiff;
    });
    chosen = validCandidates[0];
  } else {
    chosen = { kind: "driver", name: driverName, targetYear: y, year: null, matchType: "placeholder", thumb: "", author: "", license: "", title: "", sourceUrl: "" };
  }
  COMMONS_MEM.set(key, chosen);
  saveCommonsCache();
  return chosen;
}

const TEAM_LOGO_ALIASES = {
  "Red Bull Racing": "Red Bull Racing logo",
  "Red Bull": "Red Bull Racing logo",
  "Ferrari": "Scuderia Ferrari logo",
  "McLaren": "McLaren logo",
  "Mercedes": "Mercedes-Benz logo",
  "Mercedes GP": "Mercedes-AMG Petronas logo",
  "Williams": "Williams Racing logo",
  "Renault": "Renault logo",
  "Alpine": "Alpine F1 logo",
  "Alpine F1 Team": "Alpine F1 logo",
  "Aston Martin": "Aston Martin logo",
  "AlphaTauri": "Scuderia AlphaTauri logo",
  "Toro Rosso": "Scuderia Toro Rosso logo",
  "Sauber": "Sauber Motorsport logo",
  "Alfa Romeo": "Alfa Romeo logo",
  "Haas": "Haas F1 Team logo",
  "Haas F1 Team": "Haas F1 Team logo",
  "Lotus": "Team Lotus logo",
  "Lotus F1": "Lotus F1 Team logo",
  "Lotus Racing": "Team Lotus logo",
  "Benetton": "Benetton Formula logo",
  "Brawn GP": "Brawn GP logo",
  "Force India": "Force India logo",
  "Toyota": "Toyota F1 logo",
  "Honda": "Honda F1 logo",
  "BMW Sauber": "BMW Sauber logo",
  "Minardi": "Minardi logo",
  "Jordan": "Jordan Grand Prix logo",
  "Spyker": "Spyker F1 logo",
  "Super Aguri": "Super Aguri logo",
  "Caterham": "Caterham F1 logo",
  "Marussia": "Marussia F1 logo",
  "HRT": "HRT Formula 1 logo",
  "Virgin Racing": "Virgin Racing logo",
  "Brabham": "Brabham logo",
  "Tyrrell": "Tyrrell Racing logo",
  "BRM": "British Racing Motors logo",
  "Cooper": "Cooper Car Company logo",
  "Maserati": "Maserati logo",
};

async function fetchCommonsTeamLogo(teamName, year) {
  loadCommonsCache();
  const y = Number(year) || null;
  const key = `logo:${teamName}|${y || "any"}`;
  if (COMMONS_MEM.has(key)) return COMMONS_MEM.get(key);

  const coreWord = String(teamName || "").replace(/\b(f1|team|racing|scuderia|gp|motorsport)\b/gi, "").trim().toLowerCase();
  const baseQuery = TEAM_LOGO_ALIASES[teamName] || `${teamName} logo`;
  const queries = y ? [`${baseQuery} ${y}`, baseQuery] : [baseQuery];
  const validLogos = [];

  const rejectLogoRe = /\b(arena|stadium|air race|airrace|pylon|applied|techno|museum|ferrari world|wpf1|car|chassis|helmet|driver|grand prix|gp_|circuit|track|flag|shop|store|dealer|showroom|building|truck|bus|shirt|cap|hat|mug)\b/i;

  for (const q of queries) {
    try {
      const pages = await queryCommonsFiles(q, 160, 12);
      for (const p of pages) {
        const ii = p && p.imageinfo && p.imageinfo[0];
        if (!ii || !ii.url) continue;
        // Prefer clean SVG/PNG logos — reject random JPG photographs (stadiums, pylons, buildings)!
        if (!/^image\/(svg\+xml|png)$/i.test(ii.mime || "")) continue;
        const ext = ii.extmetadata || {};
        if (!isFreeCommonsLicense(ext)) continue;
        const titleClean = String(p.title || "").replace(/^File:/i, "");
        if (rejectLogoRe.test(titleClean)) continue;
        const titleLower = titleClean.toLowerCase();
        // Title itself must contain logo/wordmark/emblem/badge AND the core team word
        if (!/(logo|wordmark|emblem|badge|crest)/i.test(titleLower)) continue;
        if (coreWord && coreWord.length >= 3 && !titleLower.includes(coreWord.split(" ")[0])) continue;
        const lYear = extractCommonsYear(ext, titleClean);
        // STRICT ERA CHECK: NEVER show a future logo (e.g. 2018 logo on 2013!) or stale logo (>4 years old)!
        if (y && lYear !== null) {
          if (lYear > y || y - lYear > 4) continue;
        }
        const fnYears = (titleClean.match(/(?:^|[^0-9])(19[5-9]\d|20[0-2]\d)(?:[^0-9]|$)/g) || []).map((s) => Number(s.replace(/\D/g, "")));
        if (y && fnYears.length && !fnYears.some((fy) => fy <= y && y - fy <= 4)) continue;
        validLogos.push(extractCommonsCreditFields(p, "logo", teamName, lYear, y));
      }
      if (validLogos.length) break;
    } catch (_) {}
  }

  let chosen = null;
  if (validLogos.length) {
    validLogos.sort((a, b) => {
      const aDiff = a.year !== null && y ? Math.abs(a.year - y) : 50;
      const bDiff = b.year !== null && y ? Math.abs(b.year - y) : 50;
      return aDiff - bDiff;
    });
    chosen = validLogos[0];
  } else {
    chosen = { kind: "logo", name: teamName, targetYear: y, year: null, matchType: "text_badge", thumb: "", author: "", license: "", title: "", sourceUrl: "" };
  }
  COMMONS_MEM.set(key, chosen);
  saveCommonsCache();
  return chosen;
}

function renderTeamLogoBadge(teamName, year = null) {
  const safeTeam = escapeAttr(teamName);
  const safeYear = escapeAttr(year || "");
  const tc = TEAM_COLORS[teamName] || "#5d5850";
  loadCommonsCache();
  const key = `logo:${teamName}|${Number(year) || "any"}`;
  const cached = COMMONS_MEM.get(key);
  if (cached && cached.thumb) {
    const titleTip = cached.year ? `${teamName} logo (${cached.year}, ${cached.license})` : `${teamName} logo (${cached.license})`;
    return `<span class="team-logo-wrap" data-team-logo="${safeTeam}" data-logo-year="${safeYear}" style="--tc:${tc};"><span class="team-logo-slot"><img class="team-logo-img" src="${escapeAttr(cached.thumb)}" alt="${safeTeam} logo" title="${escapeAttr(titleTip)}" loading="lazy" decoding="async" /></span><span>${escapeHtml(teamName)}</span></span>`;
  }
  return `<span class="team-logo-wrap" data-team-logo="${safeTeam}" data-logo-year="${safeYear}" style="--tc:${tc};"><span class="team-text-badge" style="border-left-color:${tc};">${escapeHtml(teamName)}</span></span>`;
}

function applyCommonsDriverPhoto(el, info) {
  if (!el || !info || !info.thumb) return;
  const svg = el.querySelector("svg");
  let img = el.querySelector("img");
  if (!img) {
    img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.style.objectPosition = "center 20%";
    img.alt = info.name;
    img.onload = () => { if (svg) svg.style.display = "none"; };
    img.onerror = () => { img.remove(); if (svg) svg.style.display = "block"; };
    el.insertBefore(img, el.firstChild);
  }
  img.src = info.thumb;
  if (info.year) {
    el.title = info.matchType === "same_season"
      ? `${info.name} (${info.year} · ${info.license})`
      : `${info.name} — Photo from ${info.year} (${info.license})`;
  }
  // Show visible "Photo from [year]" badge ONLY when confirmed year differs from target season!
  const badgeKey = `${info.name}|${info.targetYear || ""}`;
  document.querySelectorAll("[data-photo-year-badge]").forEach((b) => {
    if (b.getAttribute("data-photo-year-badge") !== badgeKey) return;
    if (info.matchType === "nearest_year" && info.year) {
      b.textContent = `Photo from ${info.year}`;
      b.hidden = false;
    } else if (info.matchType === "same_season" && info.year) {
      b.textContent = `${info.year}`;
      b.hidden = false;
    } else {
      b.hidden = true;
    }
  });
}

function applyCommonsTeamLogo(wrap, info) {
  if (!wrap || !info || !info.thumb) return;
  const team = wrap.getAttribute("data-team-logo") || info.name;
  const titleTip = info.year ? `${team} logo (${info.year}, ${info.license})` : `${team} logo (${info.license})`;
  wrap.innerHTML = `<span class="team-logo-slot"><img class="team-logo-img" src="${escapeAttr(info.thumb)}" alt="${escapeAttr(team)} logo" title="${escapeAttr(titleTip)}" loading="lazy" decoding="async" /></span><span>${escapeHtml(team)}</span>`;
}

function hydrateVisibleCommonsMedia() {
  if (typeof document === "undefined" || typeof fetch !== "function") return;
  loadCommonsCache();
  // Season-correct driver photos (visible elements only!)
  document.querySelectorAll("[data-driver-photo][data-photo-year]").forEach((el) => {
    const name = el.getAttribute("data-driver-photo");
    const year = el.getAttribute("data-photo-year");
    if (!name || !year) return;
    const key = `driver:${name}|${year}`;
    const cached = COMMONS_MEM.get(key);
    if (cached) {
      if (cached.thumb) applyCommonsDriverPhoto(el, cached);
      return;
    }
    if (COMMONS_INFLIGHT.has(key)) return;
    COMMONS_INFLIGHT.add(key);
    fetchCommonsDriverPhoto(name, year).then((info) => {
      if (info && info.thumb) applyCommonsDriverPhoto(el, info);
    }).finally(() => COMMONS_INFLIGHT.delete(key));
  });

  // Era-matched team logos (visible elements only!)
  document.querySelectorAll("[data-team-logo]").forEach((wrap) => {
    const team = wrap.getAttribute("data-team-logo");
    const year = wrap.getAttribute("data-logo-year") || "";
    if (!team) return;
    const key = `logo:${team}|${Number(year) || "any"}`;
    const cached = COMMONS_MEM.get(key);
    if (cached) {
      if (cached.thumb) applyCommonsTeamLogo(wrap, cached);
      return;
    }
    if (COMMONS_INFLIGHT.has(key)) return;
    COMMONS_INFLIGHT.add(key);
    fetchCommonsTeamLogo(team, year).then((info) => {
      if (info && info.thumb) applyCommonsTeamLogo(wrap, info);
    }).finally(() => COMMONS_INFLIGHT.delete(key));
  });
}

function openCreditsStudio() {
  loadCommonsCache();
  const entries = Array.from(COMMONS_MEM.values());
  const drivers = entries.filter((e) => e.kind === "driver");
  const logos = entries.filter((e) => e.kind === "logo");
  const sameSeason = drivers.filter((d) => d.matchType === "same_season").length;
  const nearestYear = drivers.filter((d) => d.matchType === "nearest_year").length;
  const placeholders = drivers.filter((d) => d.matchType === "placeholder").length;
  const logoHits = logos.filter((l) => l.thumb).length;
  const badgeOnly = logos.filter((l) => !l.thumb).length;

  const rowsHtml = entries.filter((e) => e.thumb).map((e) => `
    <tr>
      <td><img class="credits-thumb ${e.kind === "logo" ? "is-logo" : ""}" src="${escapeAttr(e.thumb)}" alt="${escapeAttr(e.name)}" loading="lazy" /></td>
      <td><strong>${escapeHtml(e.name)}</strong><br/><span style="font-size:0.78rem;color:var(--text-muted);">${e.kind === "logo" ? "Team logo" : "Driver photo"}${e.targetYear ? ` · for ${e.targetYear}` : ""}</span></td>
      <td>${e.year ? escapeHtml(String(e.year)) : "Not confirmed"}</td>
      <td>${escapeHtml(e.author || "Not stated")}</td>
      <td>${escapeHtml(e.license || "—")}</td>
      <td><a href="${escapeAttr(e.sourceUrl)}" target="_blank" rel="noopener noreferrer">Commons &nearr;</a></td>
    </tr>
  `).join("");

  resultArea.innerHTML = `
    <article class="result-card wf-card">
      <div class="wf-top-meta">
        <span class="kicker">Wikimedia Commons · Free Licenses Only</span>
        ${typeof buildTryAnotherButtonHtml === "function" ? buildTryAnotherButtonHtml() : ""}
      </div>
      <h2 class="panel-title wf-headline">Image &amp; Logo Credits</h2>
      <p class="aim-lead">Only public-domain or freely licensed files from Wikimedia Commons are loaded. Non-free Wikipedia, team-website, and F1.com files are never used. Unofficial fan project, not affiliated with F1 or any team.</p>

      <div class="credits-stats-row">
        <div class="credits-stat"><strong>${sameSeason}</strong>same-season photos</div>
        <div class="credits-stat"><strong>${nearestYear}</strong>nearest-year photos</div>
        <div class="credits-stat"><strong>${placeholders}</strong>helmet placeholders</div>
        <div class="credits-stat"><strong>${logoHits}</strong>verified logos</div>
        <div class="credits-stat"><strong>${badgeOnly}</strong>text badges</div>
      </div>

      ${rowsHtml ? `
        <div class="table-scroll">
          <table class="credits-table">
            <thead><tr><th>Preview</th><th>Subject</th><th>Confirmed Year</th><th>Author</th><th>Licence</th><th>Source</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      ` : `<p class="panel-summary">No images cached yet. Run a what-if or open a season in the Real F1 Archive to load thumbnails on demand.</p>`}

      <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="secondary-btn" id="credits-clear-btn">Clear media cache</button>
      </div>
    </article>
  `;
  const clr = document.getElementById("credits-clear-btn");
  if (clr) {
    clr.onclick = () => {
      COMMONS_MEM.clear();
      try { localStorage.removeItem(COMMONS_CACHE_KEY); } catch (_) {}
      openCreditsStudio();
    };
  }
  if (typeof wireTryAnotherButtons === "function") wireTryAnotherButtons(resultArea);
  resultArea.hidden = false;
  hero.classList.add("has-result");
  resultArea.scrollIntoView({ behavior: "smooth", block: "start" });
}

(function wireCreditsFooter() {
  const btn = document.getElementById("credits-open-btn");
  if (btn) btn.addEventListener("click", openCreditsStudio);
})();

/* =========================================================
   HELMET VAULT (Mode 09) — Uses window.HELMET_VAULT_DATA
   Free Wikimedia Commons photos only; no shop/auction images;
   never estimates value; manual sales labelled by hand date.
   ========================================================= */
let hvFilter = "all";
let hvSearch = "";
const HV_SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function formatHvMoney(price, currency) {
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(price);
  } catch (_) {
    return `${currency} ${Number(price).toLocaleString()}`;
  }
}

function getHvActiveForSale(helmet) {
  const now = Date.now();
  return (helmet.forSaleNow || []).filter((item) => {
    if (item.sold === true || item.gone === true) return false;
    if (typeof item.price !== "number" || item.price <= 0) return false;
    if (item.itemType !== helmet.itemType) return false;
    const ts = Date.parse(item.lastConfirmed || "");
    if (!Number.isFinite(ts)) return false;
    return now - ts <= HV_SEVEN_DAYS_MS;
  });
}

function getHvPhotoHtml(helmet, isDetail = false) {
  const boxCls = isDetail ? "hv-photo-box is-detail" : "hv-photo-box";
  if (helmet.commonsPhoto && helmet.commonsPhoto.url) {
    const p = helmet.commonsPhoto;
    return `
      <div class="${boxCls}" data-hv-photo="${escapeAttr(helmet.id)}">
        <img src="${escapeAttr(p.url)}" alt="${escapeAttr(helmet.driver + " — " + helmet.name)}" loading="lazy" decoding="async" />
      </div>
      ${isDetail ? `<p class="wl-note" style="margin-top:-8px;">Photo: <a href="${escapeAttr(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons &nearr;</a> &middot; Author: ${escapeHtml(p.author || "Not stated")} &middot; Licence: ${escapeHtml(p.license || "Free license")}</p>` : ""}
    `;
  }
  return `
    <div class="${boxCls}" data-hv-photo="${escapeAttr(helmet.id)}">
      <strong>No free photo available yet</strong>
      <span>Only public-domain / CC Wikimedia Commons photos are used.</span>
    </div>
  `;
}

async function lazyFetchHvCommonsPhoto(helmet) {
  if (!helmet || helmet.commonsPhoto || !helmet.commonsQuery || typeof fetch !== "function") return null;
  if (typeof queryCommonsFiles !== "function" || typeof isFreeCommonsLicense !== "function") return null;
  try {
    const pages = await queryCommonsFiles(helmet.commonsQuery, 320, 8);
    const surname = helmet.driver.split(" ").pop().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const p of pages) {
      const ii = p && p.imageinfo && p.imageinfo[0];
      if (!ii || !ii.url || !/^image\/(jpeg|png|webp)$/i.test(ii.mime || "")) continue;
      const ext = ii.extmetadata || {};
      if (!isFreeCommonsLicense(ext)) continue;
      const titleClean = String(p.title || "").replace(/^File:/i, "");
      const titleNorm = titleClean.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (!titleNorm.includes(surname) || !/helmet/i.test(titleNorm)) continue;
      const info = {
        url: ii.thumburl || ii.url,
        author: stripMetaHtml(ext.Artist && ext.Artist.value) || stripMetaHtml(ext.Credit && ext.Credit.value) || "Not stated on Commons",
        license: stripMetaHtml(ext.LicenseShortName && ext.LicenseShortName.value) || "Free license (Wikimedia Commons)",
        sourceUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(p.title || "")}`,
        title: titleClean,
      };
      helmet.commonsPhoto = info;
      return info;
    }
  } catch (_) {}
  return null;
}

function hydrateVisibleHvPhotos(helmets) {
  helmets.forEach((h) => {
    if (h.commonsPhoto) return;
    const key = `hv:${h.id}`;
    if (COMMONS_INFLIGHT.has(key)) return;
    COMMONS_INFLIGHT.add(key);
    lazyFetchHvCommonsPhoto(h).then((info) => {
      if (!info) return;
      document.querySelectorAll(`[data-hv-photo="${h.id}"]`).forEach((box) => {
        box.innerHTML = `<img src="${escapeAttr(info.url)}" alt="${escapeAttr(h.driver + " — " + h.name)}" loading="lazy" decoding="async" />`;
      });
    }).finally(() => COMMONS_INFLIGHT.delete(key));
  });
}

function openHelmetDetail(helmetId) {
  const data = window.HELMET_VAULT_DATA;
  const h = data && (data.helmets || []).find((x) => x.id === helmetId);
  if (!h) { openHelmetVault(); return; }

  const activeSales = getHvActiveForSale(h);
  const sale = h.lastKnownSale;
  const lastSaleHtml = sale
    ? `
      <div class="hv-sale-box">
        <strong>Last known sale (${escapeHtml(sale.itemType)})</strong>
        <span><strong>${escapeHtml(formatHvMoney(sale.price, sale.currency))}</strong> &middot; ${escapeHtml(sale.date)}</span>
        <span>${escapeHtml(sale.seller)} &mdash; ${escapeHtml(sale.itemLabel || h.name)}</span>
        <span><a href="${escapeAttr(sale.url)}" target="_blank" rel="noopener noreferrer">Source link &nearr;</a>${sale.manual ? ` &middot; <em>Checked by hand on ${escapeHtml(sale.checkedByHandDate || data.checkedByHandDate || "2026-12-30")}</em>` : ""}</span>
      </div>`
    : `<div class="hv-sale-box"><strong>Last known sale (${escapeHtml(h.itemType)})</strong><span>No public sale found.</span></div>`;

  const forSaleHtml = activeSales.length
    ? activeSales.map((item) => `
      <div class="hv-sale-box">
        <strong>For sale now (${escapeHtml(item.itemType)})</strong>
        <span><strong>${escapeHtml(formatHvMoney(item.price, item.currency))}</strong> &middot; Confirmed ${escapeHtml(String(item.lastConfirmed).slice(0, 10))}</span>
        <a href="${escapeAttr(item.url)}" target="_blank" rel="noopener noreferrer">View listing &nearr;</a>
      </div>`).join("")
    : `<p class="wl-note"><strong>For sale now:</strong> No verified active listing confirmed in the last 7 days.</p>`;

  const factsHtml = (h.facts || []).map((f) =>
    `<li>${escapeHtml(f.text)} <a href="${escapeAttr(f.url)}" target="_blank" rel="noopener noreferrer">Source &nearr;</a></li>`
  ).join("");

  resultArea.innerHTML = `
    <article class="result-card wf-card">
      <div class="wf-top-meta">
        <button type="button" class="secondary-btn" id="hv-back-btn">&larr; Back to Helmet Vault</button>
        <span class="hv-badge ${h.kind === "special" ? "is-special" : ""}">${escapeHtml(h.kind)} &middot; ${escapeHtml(h.itemType)}</span>
      </div>
      <span class="kicker">${escapeHtml(h.driver)} &middot; ${escapeHtml(h.seasonOrRace)}</span>
      <h2 class="panel-title wf-headline">${escapeHtml(h.name)}</h2>
      <p class="aim-lead">${escapeHtml(h.story)}</p>
      ${getHvPhotoHtml(h, true)}
      <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:8px;"><strong>Designer / painter:</strong> ${escapeHtml(h.designer || "Not stated")}</p>
      <div class="section-heading" style="margin-top:14px;"><span>Two rare &amp; fun facts</span></div>
      <ul class="hv-facts-list">${factsHtml}</ul>
      ${lastSaleHtml}
      ${forSaleHtml}
      <p class="hv-disclaimer">Last checked ${escapeHtml(String(data.lastChecked || "not available").replace("T", " ").slice(0, 16))} UTC. Check availability and authenticity before buying. Values are never estimated.</p>
    </article>
  `;
  document.getElementById("hv-back-btn").onclick = openHelmetVault;
  resultArea.hidden = false;
  hero.classList.add("has-result");
  hydrateVisibleHvPhotos([h]);
  resultArea.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openHelmetVault() {
  const data = window.HELMET_VAULT_DATA;
  if (!data || !Array.isArray(data.helmets)) {
    resultArea.innerHTML = `<section class="setup-card"><h2 class="panel-title">Helmet Vault data not loaded</h2><p class="panel-summary">Check that <code>helmets-data.js</code> is present next to <code>index.html</code>.</p></section>`;
    resultArea.hidden = false;
    return;
  }

  const renderGrid = () => {
    const q = hvSearch.trim().toLowerCase();
    const filtered = data.helmets.filter((h) => {
      if (hvFilter !== "all" && h.kind !== hvFilter) return false;
      if (q && !(`${h.driver} ${h.name} ${h.seasonOrRace}`).toLowerCase().includes(q)) return false;
      return true;
    });

    const gridEl = document.getElementById("hv-grid-host");
    if (!gridEl) return;
    if (!filtered.length) {
      gridEl.innerHTML = `<p class="panel-summary">No helmets match that search and filter.</p>`;
      return;
    }
    gridEl.innerHTML = filtered.map((h) => `
      <button type="button" class="hv-card" data-hv-open="${escapeAttr(h.id)}">
        ${getHvPhotoHtml(h, false)}
        <div class="hv-card-body">
          <div class="hv-badges">
            <span class="hv-badge ${h.kind === "special" ? "is-special" : ""}">${escapeHtml(h.kind)}</span>
            <span class="hv-badge">${escapeHtml(h.itemType)}</span>
          </div>
          <span class="hv-card-title">${escapeHtml(h.driver)}: ${escapeHtml(h.name)}</span>
          <span class="hv-card-meta">${escapeHtml(h.seasonOrRace)}</span>
          <span class="hv-card-meta">${h.lastKnownSale ? `Last known sale: ${escapeHtml(formatHvMoney(h.lastKnownSale.price, h.lastKnownSale.currency))}` : "No public sale found"}</span>
        </div>
      </button>
    `).join("");
    gridEl.querySelectorAll("[data-hv-open]").forEach((btn) => {
      btn.onclick = () => openHelmetDetail(btn.dataset.hvOpen);
    });
    hydrateVisibleHvPhotos(filtered.slice(0, 12));
  };

  const sourcesRows = (data.sources || []).map((s) => `
    <tr>
      <td><strong>${escapeHtml(s.name)}</strong></td>
      <td>${s.mode === "automatic" ? "Automatic (allowed API)" : "Manual only"}</td>
      <td>${escapeHtml(s.status || "—")}${s.lastError ? ` (${escapeHtml(s.lastError)})` : ""}</td>
      <td>${escapeHtml(s.reason || "")}</td>
    </tr>
  `).join("");

  resultArea.innerHTML = `
    <section class="setup-card wf-card">
      <div class="wf-top-meta">
        <span class="kicker">Helmet Vault &middot; 10 Legends</span>
        ${typeof buildTryAnotherButtonHtml === "function" ? buildTryAnotherButtonHtml() : ""}
      </div>
      <h2 class="panel-title wf-headline">Iconic F1 Helmets, Stories &amp; Sales</h2>
      <p class="aim-lead">Real designs with cited sources, strictly free Wikimedia Commons photos (or honest placeholders), and verified completed sales only. Never estimates what a helmet is worth.</p>

      <div class="hv-toolbar">
        <input type="text" class="hv-search" id="hv-search" placeholder="Search driver, race, or design…" value="${escapeAttr(hvSearch)}" aria-label="Search helmets" />
        <div class="hv-filter-group" role="group" aria-label="Filter helmet type">
          <button type="button" class="wl-btn" data-hv-filter="all" aria-pressed="${hvFilter === "all"}">All</button>
          <button type="button" class="wl-btn" data-hv-filter="usual" aria-pressed="${hvFilter === "usual"}">Usual</button>
          <button type="button" class="wl-btn" data-hv-filter="special" aria-pressed="${hvFilter === "special"}">Special</button>
        </div>
      </div>

      <div class="hv-grid" id="hv-grid-host"></div>

      <details class="mc-details" style="margin-top:20px;">
        <summary>Update sources &amp; automation policy</summary>
        <div class="mc-details-body">
          <div class="table-scroll">
            <table class="credits-table">
              <thead><tr><th>Source</th><th>Update Mode</th><th>Status</th><th>Why</th></tr></thead>
              <tbody>${sourcesRows}</tbody>
            </table>
          </div>
        </div>
      </details>

      <p class="hv-disclaimer">Last checked ${escapeHtml(String(data.lastChecked || "not available").replace("T", " ").slice(0, 16))} UTC &middot; Manual sale records checked by hand on ${escapeHtml(data.checkedByHandDate || "2026-12-30")}. Check availability and authenticity before buying.</p>
    </section>
  `;

  const sInp = document.getElementById("hv-search");
  if (sInp) sInp.addEventListener("input", () => { hvSearch = sInp.value; renderGrid(); });
  resultArea.querySelectorAll("[data-hv-filter]").forEach((btn) => {
    btn.onclick = () => {
      hvFilter = btn.dataset.hvFilter;
      resultArea.querySelectorAll("[data-hv-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderGrid();
    };
  });
  if (typeof wireTryAnotherButtons === "function") wireTryAnotherButtons(resultArea);
  renderGrid();
  resultArea.hidden = false;
  hero.classList.add("has-result");
  resultArea.scrollIntoView({ behavior: "smooth", block: "start" });
}

   

