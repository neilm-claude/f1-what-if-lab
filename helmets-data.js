/* =========================================================
   F1 WHAT-IF LAB — HELMET VAULT DATA (helmets-data.js)
   Auto-updated by scripts/update-helmets.mjs (Wikimedia Commons API only).
   Manual auction/sale records are labelled "Checked by hand on [date]".
   Never contains invented helmets, stories, prices, or non-free photos.
   ========================================================= */
window.HELMET_VAULT_DATA = {
  "schemaVersion": 1,
  "lastChecked": "2027-01-02T13:40:56.245Z",
  "checkedByHandDate": "2026-12-30",
  "sources": [
    {
      "id": "wikimedia-commons",
      "name": "Wikimedia Commons MediaWiki API",
      "url": "https://commons.wikimedia.org/w/api.php",
      "mode": "automatic",
      "status": "ok",
      "reason": "Official public API; allows polite automated reads with a descriptive User-Agent header. Free-license files only (CC0 / PD / CC BY / CC BY-SA / GFDL / FAL).",
      "lastError": null,
      "lastGoodAt": "2027-01-02T13:40:56.245Z"
    },
    {
      "id": "rm-sothebys",
      "name": "RM Sotheby's",
      "url": "https://rmsothebys.com/",
      "mode": "manual",
      "status": "manual",
      "reason": "Terms of Use restrict automated scraping and pages sit behind bot protection; verified completed sales are entered by hand only."
    },
    {
      "id": "bonhams",
      "name": "Bonhams",
      "url": "https://www.bonhams.com/",
      "mode": "manual",
      "status": "manual",
      "reason": "Terms of Use restrict automated data harvesting; verified auction notes are entered by hand only."
    },
    {
      "id": "f1-authentics",
      "name": "F1 Authentics",
      "url": "https://www.f1authentics.com/",
      "mode": "manual",
      "status": "manual",
      "reason": "Commercial e-commerce site with scraping restrictions; kept manual only."
    }
  ],
  "helmets": [
    {
      "id": "senna-usual",
      "driver": "Ayrton Senna",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Yellow, Green & Blue Brazilian Flag",
      "seasonOrRace": "1984–1994 (core design)",
      "designer": "Sid Mosca",
      "story": "Painted by Brazilian custom artist Sid Mosca using Brazil's flag colours. Bright yellow made Senna easy to spot from the stands and in heavy rain spray, and he kept the core layout across his entire F1 career.",
      "facts": [
        {
          "text": "Senna kept the same Sid Mosca design across Bell, Rheos, Shoei, and Arai helmets.",
          "url": "https://en.wikipedia.org/wiki/Ayrton_Senna"
        },
        {
          "text": "Sid Mosca also painted helmets for Brazilian champions Emerson Fittipaldi and Nelson Piquet.",
          "url": "https://en.wikipedia.org/wiki/Sid_Mosca"
        }
      ],
      "commonsQuery": "Ayrton Senna helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Ayrton_Senna_1989_helmet_front_2015_Honda_F1_Exposition.jpg/330px-Ayrton_Senna_1989_helmet_front_2015_Honda_F1_Exposition.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Morio",
        "license": "CC BY-SA 3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ayrton_Senna_1989_helmet_front_2015_Honda_F1_Exposition.jpg",
        "title": "Ayrton Senna 1989 helmet front 2015 Honda F1 Exposition.jpg"
      },
      "lastKnownSale": {
        "price": 162000,
        "currency": "EUR",
        "date": "2019-02-06",
        "seller": "RM Sotheby's Paris (Rétromobile)",
        "itemLabel": "1990 Rheos race-used helmet gifted to Angelo Parrilla",
        "itemType": "race-worn",
        "url": "https://rmsothebys.com/",
        "manual": true,
        "checkedByHandDate": "2026-12-30"
      },
      "forSaleNow": []
    },
    {
      "id": "senna-1994-bell",
      "driver": "Ayrton Senna",
      "kind": "special",
      "itemType": "race-worn",
      "name": "1994 Williams Bell Helmet",
      "seasonOrRace": "1994 season",
      "designer": "Sid Mosca",
      "story": "Updated with Williams sponsor branding for 1994 while retaining the iconic yellow shell with horizontal green and navy stripes.",
      "facts": [
        {
          "text": "Switched back to a Bell shell for the 1994 season with Williams.",
          "url": "https://en.wikipedia.org/wiki/Ayrton_Senna"
        },
        {
          "text": "A 1994 era Bell helmet with provenance sold at Bonhams Goodwood for £52,500.",
          "url": "https://www.bonhams.com/"
        }
      ],
      "commonsQuery": "Ayrton Senna 1994 helmet",
      "commonsPhoto": null,
      "lastKnownSale": {
        "price": 52500,
        "currency": "GBP",
        "date": "Date not confirmed",
        "seller": "Bonhams (Goodwood Festival of Speed)",
        "itemLabel": "1994 Bell era helmet",
        "itemType": "race-worn",
        "url": "https://www.bonhams.com/",
        "manual": true,
        "checkedByHandDate": "2026-12-30"
      },
      "forSaleNow": []
    },
    {
      "id": "schumacher-usual",
      "driver": "Michael Schumacher",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Ferrari Red & Star Design",
      "seasonOrRace": "2000–2006 / 2010–2012",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Painted by longtime designer Jens Munser, Schumacher moved away from his white Benetton design to an all-red Ferrari scheme starting in 2000 so he stood out inside the red cockpit.",
      "facts": [
        {
          "text": "Jens Munser Designs painted helmets for both Michael and later Mick Schumacher.",
          "url": "https://en.wikipedia.org/wiki/Michael_Schumacher"
        },
        {
          "text": "His 2003 Schuberth Ferrari title-season helmet sold for $120,000 USD at RM Sotheby's in September 2023.",
          "url": "https://rmsothebys.com/"
        }
      ],
      "commonsQuery": "Michael Schumacher Ferrari helmet",
      "commonsPhoto": null,
      "lastKnownSale": {
        "price": 120000,
        "currency": "USD",
        "date": "2023-09",
        "seller": "RM Sotheby's (Full Throttle Collection)",
        "itemLabel": "2003 Schuberth Scuderia Ferrari race-worn helmet",
        "itemType": "race-worn",
        "url": "https://rmsothebys.com/",
        "manual": true,
        "checkedByHandDate": "2026-12-30"
      },
      "forSaleNow": []
    },
    {
      "id": "schumacher-spa-2011",
      "driver": "Michael Schumacher",
      "kind": "special",
      "itemType": "race-worn",
      "name": "20th Anniversary Gold Helmet",
      "seasonOrRace": "2011 Belgian GP (Spa)",
      "designer": "Jens Munser Designs (JMD)",
      "story": "To mark 20 years since his 1991 Formula 1 debut at Spa-Francorchamps, Schumacher wore a special gold-leaf Schuberth helmet with career milestones.",
      "facts": [
        {
          "text": "Spa was the exact circuit where Schumacher made his F1 debut for Jordan in 1991.",
          "url": "https://en.wikipedia.org/wiki/2011_Belgian_Grand_Prix"
        },
        {
          "text": "Created with 21-carat gold leaf over his signature JMD star layout.",
          "url": "https://en.wikipedia.org/wiki/Michael_Schumacher"
        }
      ],
      "commonsQuery": "Michael Schumacher 2011 Belgian helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "schumacher-brazil-2012",
      "driver": "Michael Schumacher",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Final Race Farewell Helmet",
      "seasonOrRace": "2012 Brazilian GP (Interlagos)",
      "designer": "Jens Munser Designs (JMD)",
      "story": "For his final F1 Grand Prix in Brazil, Schumacher carried a farewell message across his helmet: 'Life is about passions. THANK YOU for sharing mine.'",
      "facts": [
        {
          "text": "Brazil 2012 was Schumacher's 308th and final Formula 1 race weekend.",
          "url": "https://en.wikipedia.org/wiki/2012_Brazilian_Grand_Prix"
        },
        {
          "text": "Limited-edition 1:1 JMD collector replicas were numbered to 308 pieces to match his race starts.",
          "url": "https://en.wikipedia.org/wiki/Michael_Schumacher"
        }
      ],
      "commonsQuery": "Michael Schumacher 2012 Brazil helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Michael_Schumacher_2012_Brazilian_GP_helmet_front-left_2019_Michael_Schumacher_Private_Collection.jpg/330px-Michael_Schumacher_2012_Brazilian_GP_helmet_front-left_2019_Michael_Schumacher_Private_Collection.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Morio",
        "license": "CC BY-SA 4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Michael_Schumacher_2012_Brazilian_GP_helmet_front-left_2019_Michael_Schumacher_Private_Collection.jpg",
        "title": "Michael Schumacher 2012 Brazilian GP helmet front-left 2019 Michael Schumacher Private Collection.jpg"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "schumacher-benetton-1994",
      "driver": "Michael Schumacher",
      "kind": "special",
      "itemType": "race-worn",
      "name": "1994 Benetton Championship Shell",
      "seasonOrRace": "1994 season",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Before his Ferrari red era, Schumacher wore a crisp white base ringed with the black, red, and gold colours of the German flag and a blue top panel with white stars.",
      "facts": [
        {
          "text": "Schumacher won his first World Drivers' Championship in 1994 wearing this layout.",
          "url": "https://en.wikipedia.org/wiki/1994_Formula_One_World_Championship"
        },
        {
          "text": "Sold in RM Sotheby's Full Throttle online sale (September 2023) for $79,200 USD.",
          "url": "https://rmsothebys.com/"
        }
      ],
      "commonsQuery": "Michael Schumacher 1994 helmet",
      "commonsPhoto": null,
      "lastKnownSale": {
        "price": 79200,
        "currency": "USD",
        "date": "2023-09",
        "seller": "RM Sotheby's (Full Throttle Collection)",
        "itemLabel": "1994 Bell Benetton race-worn helmet",
        "itemType": "race-worn",
        "url": "https://rmsothebys.com/",
        "manual": true,
        "checkedByHandDate": "2026-12-30"
      },
      "forSaleNow": []
    },
    {
      "id": "prost-usual",
      "driver": "Alain Prost",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Tricolore White, Blue & Red",
      "seasonOrRace": "1980–1993",
      "designer": "Alain Prost / team painters",
      "story": "A clean white shell wrapped with sharp blue and red bands evoking the French tricolour, matching 'The Professor's' neat, calculated driving style.",
      "facts": [
        {
          "text": "Prost kept a remarkably consistent white-blue-red motif across McLaren, Ferrari, Renault, and Williams.",
          "url": "https://en.wikipedia.org/wiki/Alain_Prost"
        },
        {
          "text": "A 1984 McLaren Dallas GP race-worn helmet sold via Bonhams for £72,000.",
          "url": "https://www.bonhams.com/"
        }
      ],
      "commonsQuery": "Alain Prost helmet",
      "commonsPhoto": null,
      "lastKnownSale": {
        "price": 72000,
        "currency": "GBP",
        "date": "Date not confirmed",
        "seller": "Bonhams",
        "itemLabel": "1984 Dallas GP McLaren race-worn helmet",
        "itemType": "race-worn",
        "url": "https://www.bonhams.com/",
        "manual": true,
        "checkedByHandDate": "2026-12-30"
      },
      "forSaleNow": []
    },
    {
      "id": "prost-monza-1990",
      "driver": "Alain Prost",
      "kind": "special",
      "itemType": "race-worn",
      "name": "1990 Ferrari Italian GP Helmet",
      "seasonOrRace": "1990 Italian GP (Monza)",
      "designer": "Team Ferrari / Arai",
      "story": "Modified with Scuderia Ferrari styling for Prost's first Monza start in red, where he finished runner-up behind Ayrton Senna.",
      "facts": [
        {
          "text": "Prost finished P2 in the 1990 Italian Grand Prix for Ferrari.",
          "url": "https://en.wikipedia.org/wiki/1990_Italian_Grand_Prix"
        },
        {
          "text": "Offered and sold through Bonhams for $74,160 USD.",
          "url": "https://www.bonhams.com/"
        }
      ],
      "commonsQuery": "Alain Prost 1990 Ferrari helmet",
      "commonsPhoto": null,
      "lastKnownSale": {
        "price": 74160,
        "currency": "USD",
        "date": "Date not confirmed",
        "seller": "Bonhams",
        "itemLabel": "1990 Italian GP Ferrari race-worn helmet",
        "itemType": "race-worn",
        "url": "https://www.bonhams.com/",
        "manual": true,
        "checkedByHandDate": "2026-12-30"
      },
      "forSaleNow": []
    },
    {
      "id": "lauda-usual",
      "driver": "Niki Lauda",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Classic Red & White AGV",
      "seasonOrRace": "1974–1985",
      "designer": "AGV / Niki Lauda",
      "story": "A stark, minimal red shell with white side lettering — simple, practical, and instantly identifiable during Lauda's Ferrari and McLaren championship runs.",
      "facts": [
        {
          "text": "Lauda switched from Bell to AGV before joining Ferrari in 1974.",
          "url": "https://en.wikipedia.org/wiki/Niki_Lauda"
        },
        {
          "text": "His fiery 1976 Nürburgring crash exposed how oversized single-shell helmets could come off in violent impacts.",
          "url": "https://en.wikipedia.org/wiki/1976_German_Grand_Prix"
        }
      ],
      "commonsQuery": "Niki Lauda helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Niki_Lauda_helmet_Museo_Ferrari.jpg/330px-Niki_Lauda_helmet_Museo_Ferrari.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Morio",
        "license": "CC BY-SA 3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Niki_Lauda_helmet_Museo_Ferrari.jpg",
        "title": "Niki Lauda helmet Museo Ferrari.jpg"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "lauda-nurburgring-1976",
      "driver": "Niki Lauda",
      "kind": "special",
      "itemType": "race-worn",
      "name": "1976 German GP AGV Crash Helmet",
      "seasonOrRace": "1976 German GP (Nürburgring)",
      "designer": "AGV X1",
      "story": "The fire-scarred helmet torn off Lauda's head during his Lap 2 crash at the Nürburgring. Four fellow drivers pulled him from the burning Ferrari; he returned to race just 40 days later.",
      "facts": [
        {
          "text": "Scheduled for Bonhams Miami (May 4, 2024) with a $50,000–$60,000 estimate, then withdrawn before sale due to ownership/legal questions — NOT sold.",
          "url": "https://www.bonhams.com/"
        },
        {
          "text": "Lauda had pushed drivers to boycott the Nürburgring weekend over safety fears.",
          "url": "https://en.wikipedia.org/wiki/1976_German_Grand_Prix"
        }
      ],
      "commonsQuery": "Niki Lauda 1976 helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "hunt-usual",
      "driver": "James Hunt",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Black Wellington College Stripes",
      "seasonOrRace": "1973–1979",
      "designer": "James Hunt",
      "story": "Jet-black helmet crossed with crisp blue, yellow, and red bands copied directly from the tie/ribbon colours of his school, Wellington College.",
      "facts": [
        {
          "text": "Hunt wore the simple black Wellington-stripe layout from Hesketh through his 1976 McLaren title season.",
          "url": "https://en.wikipedia.org/wiki/James_Hunt"
        },
        {
          "text": "He famously added cheeky personal slogans like 'Sex — Breakfast of Champions' on his race overalls rather than his helmet.",
          "url": "https://en.wikipedia.org/wiki/James_Hunt"
        }
      ],
      "commonsQuery": "James Hunt helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Helmet-James-Hunt-byRundvald.png/330px-Helmet-James-Hunt-byRundvald.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Rundvald",
        "license": "CC BY-SA 4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Helmet-James-Hunt-byRundvald.png",
        "title": "Helmet-James-Hunt-byRundvald.png"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "hamilton-usual",
      "driver": "Lewis Hamilton",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Bright Yellow Karting Roots",
      "seasonOrRace": "2007–2013 (yellow era) / neon era",
      "designer": "Bell / JMD / Raidon",
      "story": "Originally picked bright yellow in karting so his father Anthony could instantly spot him on track. Over time Hamilton evolved it through white, purple, and neon yellow.",
      "facts": [
        {
          "text": "Hamilton revived his 2007 rookie yellow look for a special throwback at Silverstone.",
          "url": "https://en.wikipedia.org/wiki/Lewis_Hamilton"
        },
        {
          "text": "His yellow palette is partly inspired by childhood hero Ayrton Senna.",
          "url": "https://en.wikipedia.org/wiki/Lewis_Hamilton"
        }
      ],
      "commonsQuery": "Lewis Hamilton helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "hamilton-lauda-2019",
      "driver": "Lewis Hamilton",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Niki Lauda Tribute",
      "seasonOrRace": "2019 Monaco GP",
      "designer": "Bell / Mercedes",
      "story": "Worn days after the passing of Mercedes non-executive chairman Niki Lauda, recreating Lauda's classic red-and-white scheme with subtle stars and dates.",
      "facts": [
        {
          "text": "Hamilton defended against Max Verstappen on worn tyres to win the 2019 Monaco GP wearing this tribute.",
          "url": "https://en.wikipedia.org/wiki/2019_Monaco_Grand_Prix"
        },
        {
          "text": "The rear carried the message 'Niki, you will always be missed'.",
          "url": "https://en.wikipedia.org/wiki/Niki_Lauda"
        }
      ],
      "commonsQuery": "Lewis Hamilton 2019 Monaco helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "hamilton-pride-2021",
      "driver": "Lewis Hamilton",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Progress Pride Helmet",
      "seasonOrRace": "2021 Qatar & Saudi Arabian GPs",
      "designer": "Bell",
      "story": "A black helmet swept with the Progress Pride flag colours across the rear and crown, worn as a public statement supporting LGBTQ+ rights.",
      "facts": [
        {
          "text": "Hamilton won both the 2021 Qatar GP and 2021 Saudi Arabian GP wearing this design.",
          "url": "https://en.wikipedia.org/wiki/2021_Qatar_Grand_Prix"
        },
        {
          "text": "Carried the words 'We Stand Together' across the back shell.",
          "url": "https://en.wikipedia.org/wiki/Lewis_Hamilton"
        }
      ],
      "commonsQuery": "Lewis Hamilton 2021 helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Jenson_Button_and_Lewis_Hamilton%27s_racing_helmets_and_overalls_%284795006428%29.jpg/330px-Jenson_Button_and_Lewis_Hamilton%27s_racing_helmets_and_overalls_%284795006428%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Ben Sutherland from Crystal Palace, London, UK",
        "license": "CC BY 2.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jenson_Button_and_Lewis_Hamilton%27s_racing_helmets_and_overalls_(4795006428).jpg",
        "title": "Jenson Button and Lewis Hamilton's racing helmets and overalls (4795006428).jpg"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "vettel-usual",
      "driver": "Sebastian Vettel",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "White with German Flag Stripe",
      "seasonOrRace": "2015–2022 (Ferrari & Aston Martin)",
      "designer": "Jens Munser Designs (JMD)",
      "story": "After switching designs dozens of times at Red Bull, Vettel settled on a clean minimalist white shell split by an offset German flag stripe.",
      "facts": [
        {
          "text": "The FIA introduced a rule limiting drivers to one main helmet design per season starting in 2015.",
          "url": "https://en.wikipedia.org/wiki/Sebastian_Vettel"
        },
        {
          "text": "Painted throughout his career by Jens Munser Designs.",
          "url": "https://en.wikipedia.org/wiki/Sebastian_Vettel"
        }
      ],
      "commonsQuery": "Sebastian Vettel helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Sebastian_Vettel_2010_Japanese_GP_helmet_Suzuka_RacingTheater.jpg/330px-Sebastian_Vettel_2010_Japanese_GP_helmet_Suzuka_RacingTheater.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Morio",
        "license": "CC BY-SA 3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sebastian_Vettel_2010_Japanese_GP_helmet_Suzuka_RacingTheater.jpg",
        "title": "Sebastian Vettel 2010 Japanese GP helmet Suzuka RacingTheater.jpg"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "vettel-led-2012",
      "driver": "Sebastian Vettel",
      "kind": "special",
      "itemType": "race-worn",
      "name": "LED Night-Race Helmet",
      "seasonOrRace": "2012 Singapore GP",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Built with tiny battery-powered LED lights embedded in the top panel so the helmet subtly glowed under the Marina Bay floodlights.",
      "facts": [
        {
          "text": "Vettel went on to win the 2012 Singapore Grand Prix.",
          "url": "https://en.wikipedia.org/wiki/2012_Singapore_Grand_Prix"
        },
        {
          "text": "Later helmet rules restricted glowing electronics on active shells.",
          "url": "https://en.wikipedia.org/wiki/Sebastian_Vettel"
        }
      ],
      "commonsQuery": "Sebastian Vettel 2012 Singapore helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "vettel-schumi-2020",
      "driver": "Sebastian Vettel",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Michael Schumacher Tribute",
      "seasonOrRace": "2020 Eifel GP (Nürburgring)",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Blended Vettel's white base and German stripe with Michael Schumacher's 2006 red design to honour his childhood hero as Hamilton tied Schumacher's 91 wins.",
      "facts": [
        {
          "text": "Ran at the Nürburgring during the 2020 Eifel Grand Prix.",
          "url": "https://en.wikipedia.org/wiki/2020_Eifel_Grand_Prix"
        },
        {
          "text": "Both drivers shared Jens Munser as their longtime helmet painter.",
          "url": "https://en.wikipedia.org/wiki/Sebastian_Vettel"
        }
      ],
      "commonsQuery": "Sebastian Vettel 2020 helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "vettel-ferrari-2020",
      "driver": "Sebastian Vettel",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Danke Ferrari Farewell",
      "seasonOrRace": "2020 Abu Dhabi GP",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Mirror-chrome helmet celebrating six seasons with Scuderia Ferrari, featuring 'Grazie Ragazzi' and Italian flag details.",
      "facts": [
        {
          "text": "Marked Vettel's final Grand Prix with Ferrari before moving to Aston Martin for 2021.",
          "url": "https://en.wikipedia.org/wiki/2020_Abu_Dhabi_Grand_Prix"
        },
        {
          "text": "Listed dates of every one of Vettel's 14 wins for Ferrari.",
          "url": "https://en.wikipedia.org/wiki/Sebastian_Vettel"
        }
      ],
      "commonsQuery": "Sebastian Vettel 2020 Abu Dhabi helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "alonso-usual",
      "driver": "Fernando Alonso",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Asturian Blue, Yellow & Red",
      "seasonOrRace": "2001–2026 (core palette)",
      "designer": "Bell / MDM",
      "story": "Built around the bright sky blue, yellow, and red colours of Asturias in northern Spain, topped with two silver arrows that Alonso carried from his karting days.",
      "facts": [
        {
          "text": "The blue and yellow come directly from the flag of Alonso's home region, Asturias.",
          "url": "https://en.wikipedia.org/wiki/Fernando_Alonso"
        },
        {
          "text": "Alonso adapted the base finish across Renault, McLaren, Ferrari, Alpine, and Aston Martin.",
          "url": "https://en.wikipedia.org/wiki/Fernando_Alonso"
        }
      ],
      "commonsQuery": "Fernando Alonso helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Fernando_Alonso_2000_helmet_left_2017_Museo_Fernando_Alonso.jpg/330px-Fernando_Alonso_2000_helmet_left_2017_Museo_Fernando_Alonso.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Morio",
        "license": "CC BY-SA 4.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fernando_Alonso_2000_helmet_left_2017_Museo_Fernando_Alonso.jpg",
        "title": "Fernando Alonso 2000 helmet left 2017 Museo Fernando Alonso.jpg"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "alonso-samurai",
      "driver": "Fernando Alonso",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Japanese Samurai Tribute",
      "seasonOrRace": "Japanese GP (Suzuka)",
      "designer": "Bell / Japanese motif",
      "story": "Draws on Japanese samurai symbolism and Alonso's well-known admiration for samurai philosophy (Hagakure), pairing metallic accents with warrior motifs.",
      "facts": [
        {
          "text": "Alonso even had a samurai tattoo referencing the Hagakure across his back.",
          "url": "https://en.wikipedia.org/wiki/Fernando_Alonso"
        },
        {
          "text": "Worn at Suzuka, one of his favourite circuits on the calendar.",
          "url": "https://en.wikipedia.org/wiki/Suzuka_International_Racing_Course"
        }
      ],
      "commonsQuery": "Fernando Alonso Japan helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "raikkonen-usual",
      "driver": "Kimi Räikkönen",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "Annual Iceman Variant",
      "seasonOrRace": "2001–2009 / 2012–2021",
      "designer": "Uffe Tagström / Bell",
      "story": "Sharp angular red, black, white, and silver sweeps carrying his 'Iceman' nickname and racing number 7.",
      "facts": [
        {
          "text": "Räikkönen intentionally changed his helmet design every single year so he could tell the year of old photos just by looking at the helmet.",
          "url": "https://en.wikipedia.org/wiki/Kimi_R%C3%A4ikk%C3%B6nen"
        },
        {
          "text": "He raced under permanent number 7 from 2014 until retirement in 2021.",
          "url": "https://en.wikipedia.org/wiki/Kimi_R%C3%A4ikk%C3%B6nen"
        }
      ],
      "commonsQuery": "Kimi Raikkonen helmet",
      "commonsPhoto": {
        "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Kimi_Raikkonen_2009_helmet_Museo_Ferrari.jpg/330px-Kimi_Raikkonen_2009_helmet_Museo_Ferrari.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "author": "Morio",
        "license": "CC BY-SA 3.0",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kimi_Raikkonen_2009_helmet_Museo_Ferrari.jpg",
        "title": "Kimi Raikkonen 2009 helmet Museo Ferrari.jpg"
      },
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "raikkonen-abu-dhabi-2021",
      "driver": "Kimi Räikkönen",
      "kind": "special",
      "itemType": "race-worn",
      "name": "2021 Farewell Helmet",
      "seasonOrRace": "2021 Abu Dhabi GP",
      "designer": "Uffe Tagström / Bell",
      "story": "Clean throwback design for his final Formula 1 weekend with Alfa Romeo, closing out a 21-season career and 349 race starts.",
      "facts": [
        {
          "text": "Abu Dhabi 2021 was Räikkönen's final Formula 1 Grand Prix.",
          "url": "https://en.wikipedia.org/wiki/2021_Abu_Dhabi_Grand_Prix"
        },
        {
          "text": "Räikkönen held the all-time F1 starts record at the time of his retirement.",
          "url": "https://en.wikipedia.org/wiki/Kimi_R%C3%A4ikk%C3%B6nen"
        }
      ],
      "commonsQuery": "Kimi Raikkonen 2021 helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "verstappen-usual",
      "driver": "Max Verstappen",
      "kind": "usual",
      "itemType": "race-worn",
      "name": "White Base & Dutch Lion",
      "seasonOrRace": "2019–2026",
      "designer": "Jens Munser Designs (JMD) / Schuberth",
      "story": "Transitioned from dark blue Red Bull tones to a crisp white shell crowned by a roaring Dutch lion whose forehead incorporates Verstappen's stylized 'MV' logo.",
      "facts": [
        {
          "text": "The Dutch lion motif first appeared on Verstappen's helmet in 2016.",
          "url": "https://en.wikipedia.org/wiki/Max_Verstappen"
        },
        {
          "text": "He added gold star details across the back to mark each World Drivers' Championship title.",
          "url": "https://en.wikipedia.org/wiki/Max_Verstappen"
        }
      ],
      "commonsQuery": "Max Verstappen helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "verstappen-arigato-2021",
      "driver": "Max Verstappen",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Honda 'Arigato' Farewell",
      "seasonOrRace": "2021 Abu Dhabi GP",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Clean white-and-red tribute thanking engine partner Honda for their Red Bull partnership, featuring Japanese characters on the back.",
      "facts": [
        {
          "text": "Verstappen clinched his first Formula 1 World Championship in Abu Dhabi 2021.",
          "url": "https://en.wikipedia.org/wiki/2021_Abu_Dhabi_Grand_Prix"
        },
        {
          "text": "Paired with Red Bull's earlier white Honda tribute livery from the 2021 Turkish GP.",
          "url": "https://en.wikipedia.org/wiki/2021_Turkish_Grand_Prix"
        }
      ],
      "commonsQuery": "Max Verstappen 2021 Abu Dhabi helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    },
    {
      "id": "verstappen-zandvoort-delft",
      "driver": "Max Verstappen",
      "kind": "special",
      "itemType": "race-worn",
      "name": "Delftware Dutch GP Special",
      "seasonOrRace": "Dutch GP (Zandvoort)",
      "designer": "Jens Munser Designs (JMD)",
      "story": "Blue-and-white floral ceramic pattern paying tribute to traditional Delftware Dutch pottery for his home race at Zandvoort.",
      "facts": [
        {
          "text": "Delft Blue pottery has been made in the Netherlands since the 17th century.",
          "url": "https://en.wikipedia.org/wiki/Delftware"
        },
        {
          "text": "Verstappen also wore Dutch orange fan-edition helmets at home and European races.",
          "url": "https://en.wikipedia.org/wiki/Max_Verstappen"
        }
      ],
      "commonsQuery": "Max Verstappen Zandvoort helmet",
      "commonsPhoto": null,
      "lastKnownSale": null,
      "forSaleNow": []
    }
  ]
};
