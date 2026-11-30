const embeddedShows = [
  {
    title: "Fall Winter 2026-27",
    season: "FW 2026",
    year: 2026,
    era: "fausto",
    feature: "newest",
    videoId: "ZXRAy3GylXI",
    source: "Official Roberto Cavalli",
    mood: "Nero Carnale, black gloss, body-conscious drama, and after-dark glamour.",
    tags: ["Fausto Puglisi", "Milan", "Womenswear", "Official"]
  },
  {
    title: "Spring Summer 2026",
    season: "SS 2026",
    year: 2025,
    era: "fausto",
    feature: "puglisi",
    videoId: "tfPVNeBoQlI",
    source: "Official Roberto Cavalli",
    mood: "Molten gold, fluid dresses, lamé denim, and a sunlit Cavalli heat shimmer.",
    tags: ["Fausto Puglisi", "Milan", "Womenswear", "Official"]
  },
  {
    title: "Fall Winter 2025-26",
    season: "FW 2025",
    year: 2025,
    era: "fausto",
    feature: "puglisi",
    videoId: "pPPcMtQUB0M",
    source: "Fashion Feed",
    mood: "Pompeii Future: volcanic texture, ash-dark tailoring, fake fur, and burnished surfaces.",
    tags: ["Fausto Puglisi", "Pompeii", "Milan", "Full show"]
  },
  {
    title: "Spring Summer 2025",
    season: "SS 2025",
    year: 2024,
    era: "fausto",
    feature: "puglisi",
    videoId: "a4lkfamdc48",
    source: "Official Roberto Cavalli",
    mood: "Views From Zancle, sea light, island heat, and archive supermodel finale energy.",
    tags: ["Fausto Puglisi", "Archive looks", "Official"]
  },
  {
    title: "Fall Winter 2024-25",
    season: "FW 2024",
    year: 2024,
    era: "fausto",
    feature: "puglisi",
    videoId: "WGtgw7WuDa4",
    source: "FF Channel",
    mood: "Marble references, smoky outerwear, velvet, leather, and ancient-city romance.",
    tags: ["Fausto Puglisi", "Marble", "Milan", "Full show"]
  },
  {
    title: "Spring Summer 2024",
    season: "SS 2024",
    year: 2023,
    era: "fausto",
    feature: "puglisi",
    videoId: "XXgZ0Pp8b1w",
    source: "Official Roberto Cavalli",
    mood: "Paradise: wild prints, refined ease, and a softer tropical current.",
    tags: ["Fausto Puglisi", "Paradise", "Official"]
  },
  {
    title: "Fall Winter 2023-24",
    season: "FW 2023",
    year: 2023,
    era: "fausto",
    feature: "puglisi",
    videoId: "0GxHRJ3MQHY",
    source: "Official Roberto Cavalli",
    mood: "American Southwest muses, devore, denim, fake furs, and free-spirit sensuality.",
    tags: ["Fausto Puglisi", "Southwest", "Official"]
  },
  {
    title: "Fall Winter 2022-23",
    season: "FW 2022",
    year: 2022,
    era: "fausto",
    feature: "puglisi",
    videoId: "GPgbg6liHt0",
    source: "Official Roberto Cavalli",
    mood: "A restart chapter with street energy, Italian glamour, and high-shine attitude.",
    tags: ["Fausto Puglisi", "Milan", "Official"]
  },
  {
    title: "Spring Summer 2022",
    season: "SS 2022",
    year: 2021,
    era: "fausto",
    feature: "puglisi",
    videoId: "-JjD-DY9ihk",
    source: "FF Channel",
    mood: "Fausto Puglisi's first major Cavalli runway chapter: animal flags, body heat, and sharp revival energy.",
    tags: ["Fausto Puglisi", "Milan", "Full show"]
  },
  {
    title: "Fall 2022 Menswear",
    season: "FW 2022",
    year: 2022,
    era: "menswear",
    feature: "puglisi",
    videoId: "hXtlUN9ddnE",
    source: "FF Channel",
    mood: "Menswear chapter with hardware, leather, chains, and Puglisi's maximal confidence.",
    tags: ["Menswear", "Fausto Puglisi", "Full show"]
  },
  {
    title: "Spring Summer 2019",
    season: "SS 2019",
    year: 2018,
    era: "modern",
    feature: "archive",
    videoId: "uPLuBbw0oxs",
    source: "FF Channel",
    mood: "Paul Surridge period: cleaner lines, Cavalli sensuality, and a more edited hand.",
    tags: ["Paul Surridge", "Modern", "Full show"]
  },
  {
    title: "Fall Winter 2018",
    season: "FW 2018",
    year: 2018,
    era: "modern",
    feature: "archive",
    videoId: "_CCC17MQ6ZI",
    source: "FF Channel",
    mood: "Surridge's debut runway chapter after joining the house.",
    tags: ["Paul Surridge", "Milan", "Full show"]
  },
  {
    title: "Spring Summer 2015",
    season: "SS 2015",
    year: 2014,
    era: "modern",
    feature: "archive",
    videoId: "H0nY5qTDA1c",
    source: "FF Channel",
    mood: "Late founder-era Cavalli: skin, slink, embellishment, and rock-luxe momentum.",
    tags: ["Founder era", "Milan", "Full show"]
  },
  {
    title: "Fall Winter 2014 Menswear",
    season: "FW 2014",
    year: 2014,
    era: "menswear",
    feature: "archive",
    videoId: "jdIjhb9Pc00",
    source: "Roberto Cavalli / YouTube embed",
    mood: "Daniele Cavalli-linked menswear period with ornate rock tailoring.",
    tags: ["Menswear", "Archive", "Full show"]
  },
  {
    title: "Spring Summer 2011",
    season: "SS 2011",
    year: 2010,
    era: "archive",
    feature: "archive",
    videoId: "bgcg81TeX8A",
    source: "Style.com / Vogue",
    mood: "A widely referenced Cavalli show from the Style.com runway video era.",
    tags: ["Style.com", "Vogue", "Archive"]
  },
  {
    title: "Spring Summer 2005",
    season: "SS 2005",
    year: 2004,
    era: "archive",
    feature: "archive",
    videoId: "qgLusv-it54",
    source: "FBK1976",
    mood: "A celebrity-archive favorite, packed with print, skin, and Cavalli's Y2K peak.",
    tags: ["Y2K", "Archive", "Full show"]
  },
  {
    title: "Spring Summer 2004",
    season: "SS 2004",
    year: 2003,
    era: "archive",
    feature: "archive",
    videoId: "iZo98V1kr5A",
    source: "Fashion Channel",
    mood: "Devon Aoki-era runway memory: floaty, loud, glamorous, and print-heavy.",
    tags: ["Y2K", "Archive", "Runway footage"]
  },
  {
    title: "Fall Winter 2000",
    season: "FW 2000",
    year: 2000,
    era: "archive",
    feature: "archive",
    videoId: "ztOaWEAZVqI",
    source: "Fashion Channel",
    mood: "The archive lane: jeans, lace-up bodies, pop-star afterlife, and Cavalli's turn-of-century heat.",
    tags: ["Y2K", "Archive", "Runway footage"]
  }
];

const fashionChannelEmbeds = {
  "mainline:FW 2026": "dnx7QX9Q1lY",
  "mainline:SS 2026": "cMMsnF7-zvY",
  "mainline:SS 2027": "NxFOF1qwjlk",
  "mainline:SS 2025": "uIFaTmJTe3I",
  "mainline:SS 2024": "dlFon7TLFEA",
  "mainline:SS 2023": "3q0p5_fmyyM",
  "mainline:FW 2023": "WkVFBbIrIiU",
  "mainline:SS 2022": "i8EIxhQd6-o",
  "mainline:FW 2022": "IVS6hvjp2ZI",
  "mainline:SS 2019": "jwjOgH80ShU",
  "mainline:FW 2018": "IskvwXZF7LE",
  "mainline:SS 2018": "tI0S7aKZKJk",
  "mainline:SS 2017": "_R9fnZ5t0wA",
  "mainline:FW 2016": "ocSdkaBGyHE",
  "mainline:FW 2015": "Z1pafZq72Uo",
  "mainline:SS 2015": "ybLjVV7hmus",
  "mainline:FW 2014": "qssv72mvUB8",
  "mainline:SS 2014": "xbfEeplpeTo",
  "mainline:FW 2013": "JvfNUi4Gv4o",
  "mainline:SS 2013": "qc-ext-KYY4",
  "mainline:FW 2012": "Y-Q6KKNqvjE",
  "mainline:SS 2012": "yNSIKOqsAbM",
  "mainline:SS 2011": "pz3ojUwevms",
  "mainline:FW 2011": "SsFs96iAC7Q",
  "mainline:SS 2010": "-cNnEH3sLow",
  "mainline:FW 2010": "gne3S3fjnLg",
  "mainline:FW 2009": "0uOTYBJwHVc",
  "mainline:SS 2009": "6q9ty7k6yqo",
  "mainline:FW 2008": "27gW_DKpzHY",
  "mainline:SS 2008": "M6uzAZ1SUk0",
  "mainline:FW 2007": "ti2pP-VGoSM",
  "mainline:SS 2007": "zKkGLjjWnzg",
  "mainline:FW 2006": "shTkRR1VSyI",
  "mainline:SS 2006": "L9Lr5-KkNz8",
  "mainline:FW 2005": "NrQIejadZFw",
  "mainline:SS 2005": "2sWuqEvtixM",
  "mainline:SS 2004": "iZo98V1kr5A",
  "mainline:FW 2004": "0zxfQ5OxK-s",
  "mainline:FW 2003": "hT-N1D4Ijxw",
  "mainline:SS 2003": "RwRUBEOE-5w",
  "mainline:SS 2002": "IOtPDNoP1TQ",
  "mainline:FW 2002": "lMSymP2Mfmo",
  "mainline:FW 2001": "yVWgt0_ZLzE",
  "mainline:SS 2001": "aGI7veVIhb0",
  "mainline:FW 2000": "ztOaWEAZVqI",
  "mainline:SS 2000": "aZ2V1nNG6D0",
  "mainline:FW 1999": "wMlFU_vQbVc",
  "mainline:SS 1999": "yf2oF7eyxnU",
  "mainline:FW 1998": "zqtzDJCgmw8",
  "mainline:SS 1998": "ARdH12dgSmM",
  "mainline:FW 1997": "wfgjlNSXI7A",
  "mainline:SS 1997": "opptzHSp3Os",
  "mainline:FW 1995": "QO6OxFfOYDo",
  "menswear:SS 2019": "VbMWyP9dC2o",
  "menswear:FW 2015": "ikmZ-JrgI1M",
  "menswear:FW 2014": "5_iSmd0k1xE",
  "menswear:SS 2013": "dZ7zFM-dvrg",
  "menswear:SS 2012": "GEBcTJdC2Qo",
  "menswear:FW 2011": "354G17iyOTU",
  "menswear:SS 2011": "UplYI29yHVw",
  "menswear:FW 2010": "eCYEifMk0B4",
  "menswear:SS 2010": "cmcIDiLSnd0",
  "menswear:FW 2009": "eAuSUYFU62E",
  "menswear:SS 2009": "Dhe5eUlry3Q",
  "menswear:FW 2008": "P4WY6Mbe0tY",
  "menswear:SS 2008": "FX1uIx6_1CU",
  "menswear:FW 2007": "nKvYZ__n9jQ",
  "menswear:SS 2007": "dvb19D-HJIM",
  "menswear:FW 2006": "x3cke14jvGw",
  "menswear:FW 2005": "ItU6trwlHa0",
  "menswear:SS 2005": "d2e7FKxGR4Q",
  "menswear:FW 2004": "6mZ87MJeQdc",
  "menswear:SS 2004": "OKtEdEOCNWc",
  "menswear:FW 2003": "xoktl5CfORE",
  "menswear:SS 2003": "qBEhRJTjkTk",
  "menswear:FW 2001": "j_U91KyrC1c",
  "just:FW 2013": "thufSeInJaI",
  "just:SS 2013": "-z3AftRdAy4",
  "just:SS 2012": "Qnc7P6AwM5o",
  "just:FW 2011": "nmsAWEwDGCw",
  "just:SS 2011": "QVoq3tUU9cc",
  "just:FW 2010": "oTayMjKj8gg",
  "just:SS 2010": "SauYJHCJN88",
  "just:SS 2009": "dDmPhM1155k",
  "just:FW 2008": "GZATgQi0NTg",
  "just:SS 2008": "y5hS7KpUBn0",
  "just:FW 2007": "cTJAzflSIwk",
  "just:SS 2007": "vvpjJQQ41SM",
  "just:FW 2006": "FlzSog5mShc",
  "just:SS 2006": "J1bpcyuldHQ",
  "just:FW 2005": "HxpTEIbnfAo",
  "just:SS 2005": "ijBe9ckVjD8",
  "just:FW 2004": "Wvrt11p5wZg",
  "just:SS 2004": "UMgJU4L8S-A"
};

const fashionChannelRunwayExtras = [
  ["hIJibEjzoOs", "Roberto Cavalli Fall Winter 1997-98, Part 4"],
  ["0zxfQ5OxK-s", "Roberto Cavalli Fall 2004"],
  ["d9mnmZHGfGs", "Roberto Cavalli Spring Summer 2008 Menswear, Part 1"],
  ["JZ_S6lLrghk", "Roberto Cavalli Fall Winter 1998-99, Part 4"],
  ["_dLzD_B8JGI", "Roberto Cavalli Spring Summer 1997, Part 3"],
  ["2sWuqEvtixM", "Roberto Cavalli Spring Summer 2005, Part 2"],
  ["wfgjlNSXI7A", "Roberto Cavalli Fall Winter 1997-98"],
  ["xoktl5CfORE", "Roberto Cavalli Fall Winter 2003-04 Menswear"],
  ["ti2pP-VGoSM", "Roberto Cavalli Fall Winter 2007-08, Part 1"],
  ["27gW_DKpzHY", "Roberto Cavalli Fall Winter 2008-09"],
  ["--gxVyqfkgw", "Just Cavalli Fall Winter 2005-06, Part 1"],
  ["R2jNE6MMEw0", "Roberto Cavalli Fall Winter 1998-99, Part 3"],
  ["taW_UE3LiTw", "Roberto Cavalli Fall Winter 2001-02, Part 3"],
  ["Hlv-rbc7kL4", "Roberto Cavalli Fall Winter 2003-04, Part 2"],
  ["GDknXeHG9hY", "Roberto Cavalli Spring Summer 2005 Menswear, Part 3"],
  ["QO6OxFfOYDo", "Roberto Cavalli Fall Winter 1994-95"],
  ["CM4vSvsXg7w", "Roberto Cavalli Fall Winter 2001-02, Part 2"],
  ["JvfNUi4Gv4o", "Roberto Cavalli Fall Winter 2013-14"],
  ["0K8SvuX7sas", "Roberto Cavalli Fall Winter 1997-98, Part 5"],
  ["ZsFNjwyrlN8", "Roberto Cavalli Fall 2006"],
  ["HW2gZOhes5U", "Roberto Cavalli Fall Winter 2003-04 Menswear, Part 2"],
  ["TJxuxRIxlnE", "Roberto Cavalli Fall Winter 2001-02, Part 1"],
  ["tPDRhIOS_1c", "Roberto Cavalli Spring Summer 2002, Part 3"],
  ["WsV0G8VWRpk", "Roberto Cavalli Spring Summer 1997, Part 6"],
  ["O0jARRv0le0", "Roberto Cavalli Fall 1998"],
  ["gX16Z8TIrBA", "Roberto Cavalli Spring Summer 2012 Menswear, Part 1"],
  ["fENpx6cvjc4", "Roberto Cavalli Spring Summer 1997, Part 1"],
  ["S3fFrKVq50I", "Roberto Cavalli Spring Summer 1997, Part 5"],
  ["6ZZ-tk--Z-w", "Roberto Cavalli Spring Summer 2003, Part 2"],
  ["Li3HUPqRhg8", "Roberto Cavalli Spring Summer 2003 Menswear, Part 2"],
  ["rNwsWLU17i4", "Roberto Cavalli Spring Summer 2012, Part 2"],
  ["EvNClm2ZL5I", "Roberto Cavalli Fall Winter 2010-11 Menswear, Part 2"],
  ["3okLq1uQFiU", "Roberto Cavalli Spring Summer 2008, Part 1"],
  ["jKnf_Y34OA8", "Roberto Cavalli Spring Summer 2008, Part 2"],
  ["RJSrMW1BjeM", "Roberto Cavalli Fall Winter 2013-14 Menswear Presentation"],
  ["Y7pY_6xbtt0", "Roberto Cavalli Fall Winter 2007-08 Menswear, Part 1"],
  ["sC3BbhWnLXM", "Roberto Cavalli Fall Winter 2007-08, Part 3"],
  ["rRvNdvlmdT4", "Roberto Cavalli Fall Winter 2010-11 Menswear, Part 3"],
  ["LStX3QdHwfk", "Roberto Cavalli Fall 2001"],
  ["zpI1vTnVfpE", "Roberto Cavalli Spring Summer 1998, Part 5"],
  ["Rr3Lhljfvvg", "Roberto Cavalli Fall Winter 2001-02 Menswear, Part 2"],
  ["1lM6FyHLWR8", "Roberto Cavalli Fall 2007"],
  ["jkPWA2JLJTA", "Roberto Cavalli Spring Summer 2014"],
  ["T2blma79vqk", "Roberto Cavalli Fall Winter 2014-15"],
  ["mcy6GGUr7Tw", "Roberto Cavalli Fall Winter 1998-99, Part 2"],
  ["18DQT-ZO0og", "Roberto Cavalli Fall 2004 Alternate Runway"],
  ["VqOhj1zKv50", "Roberto Cavalli Fall Winter 2003-04 Menswear, Part 3"],
  ["x3cke14jvGw", "Roberto Cavalli Fall Winter 2006-07 Menswear, Part 1"],
  ["YlcOZfDqkf8", "Roberto Cavalli Fall 2004 Vintage Edit"],
  ["TNEdqIyNssA", "Roberto Cavalli Spring Summer 2014 HD"],
  ["5HaDP0o4uqg", "Roberto Cavalli Fall 2008 Vintage Edit"],
  ["BTRthDfzZiI", "Roberto Cavalli Spring Summer 2024"],
  ["uK7CcFW7Yz8", "Roberto Cavalli Fall Winter 2005-06"],
  ["-KK6SA1l0Vo", "Roberto Cavalli Spring Summer 2005 Pret-a-Porter"],
  ["E6SVTbFIQdo", "Roberto Cavalli Spring 2000"],
  ["7V3HJsQkKV8", "Roberto Cavalli Fall Winter 2010-11, Part 3"],
  ["WgG2viwAcV8", "Roberto Cavalli Spring Summer 2012, Part 1"],
  ["UgifPQTQOuc", "Roberto Cavalli Spring Summer 1997, Part 2"],
  ["7_Nk1uWE1sQ", "Roberto Cavalli Fall Winter 2003-04, Part 1"],
  ["6-rLGzHXogs", "Roberto Cavalli Fall Winter 2006-07 Menswear, Part 2"],
  ["f6VAWWXVDas", "Roberto Cavalli Fall Winter 2001-02 Menswear, Part 3"],
  ["1H-KOP5Wp5c", "Roberto Cavalli Spring Summer 2008 Menswear, Part 2"],
  ["yaWI90DEHWQ", "Roberto Cavalli Fall Winter 1999-2000"],
  ["uy41eJM1zmo", "Roberto Cavalli Fall Winter 1998-99, Part 1"],
  ["LeSsDJoHVhM", "Roberto Cavalli Fall Winter 2006-07"],
  ["Agfu7RYmhHc", "Roberto Cavalli Fall 2000-01 Menswear"],
  ["nymBOI6q6m4", "Roberto Cavalli Spring Summer 2002, Part 1"],
  ["mzGIskRJsLI", "Roberto Cavalli Spring Summer 2001 Menswear"],
  ["4lhMABEsCYw", "Roberto Cavalli Spring Summer 2000 Menswear"],
  ["Pr1TWjK5hKg", "Roberto Cavalli Spring Summer 2001, Part 4"],
  ["3p-6MlQZHuM", "Roberto Cavalli Fall Winter 2007-08 Menswear, Part 2"],
  ["MVBMNJN0U_0", "Roberto Cavalli Spring Summer 2010 Milan"],
  ["lMSymP2Mfmo", "Roberto Cavalli Fall Winter 2002-03"],
  ["nz3JShW0Jz0", "Just Cavalli Spring Summer 2008, Part 1"],
  ["hXaS8XA-2lM", "Roberto Cavalli Fall 2003"],
  ["BVth9KYasK8", "Roberto Cavalli Spring 2005"],
  ["UxqdacVj7NE", "Just Cavalli Spring Summer 2008, Part 3"],
  ["2u08T6AfLF4", "Roberto Cavalli Fall Winter 2003-04"],
  ["gwv6JqJMp7k", "Roberto Cavalli Fall 2004 Runway"],
  ["gsH6IqIOrTo", "Just Cavalli Fall 2003"],
  ["OIziur-mxT8", "Just Cavalli Fall Winter 2003-04"],
  ["K1Bap_QZabw", "Just Cavalli Spring Summer 2012, Part 2"]
];

const archiveMoods = {
  mainline: "Mainline Roberto Cavalli runway archive entry: animalia, denim, devore, leather, and high-glamour house codes.",
  menswear: "Roberto Cavalli menswear archive entry: rock tailoring, ornate surface, leather, print, and sharp Milan attitude.",
  just: "Just Cavalli archive entry: younger Cavalli energy, print clash, denim, party dresses, and Y2K-adjacent styling.",
  resort: "Roberto Cavalli resort archive entry: vacation glamour, printed silk, easy eveningwear, and saturated Cavalli color.",
  prefall: "Roberto Cavalli pre-fall archive entry: transitional glamour, outerwear, sensual print, and house-signature ornament."
};

function eraForMainline(year) {
  if (year >= 2021) {
    return "fausto";
  }

  if (year >= 2016) {
    return "modern";
  }

  return "archive";
}

function twoSeasonShows(startYear, endYear, line, era, mood, tags) {
  const entries = [];
  for (let year = endYear; year >= startYear; year -= 1) {
    const resolvedEra = typeof era === "function" ? era(year) : era;

    entries.push({
      title: `${line} Fall Winter ${year}-${String(year + 1).slice(-2)}`,
      season: `FW ${year}`,
      year,
      era: resolvedEra,
      feature: "archive",
      videoId: "",
      source: "Archive index",
      mood,
      tags
    });

    entries.push({
      title: `${line} Spring Summer ${year}`,
      season: `SS ${year}`,
      year: year - 1,
      era: resolvedEra,
      feature: "archive",
      videoId: "",
      source: "Archive index",
      mood,
      tags
    });
  }

  return entries;
}

function singleSeasonShows(startYear, endYear, line, seasonPrefix, era, mood, tags) {
  const entries = [];
  for (let year = endYear; year >= startYear; year -= 1) {
    const resolvedEra = typeof era === "function" ? era(year) : era;

    entries.push({
      title: `${line} ${seasonPrefix} ${year}`,
      season: `${seasonPrefix} ${year}`,
      year,
      era: resolvedEra,
      feature: "archive",
      videoId: "",
      source: "Archive index",
      mood,
      tags
    });
  }

  return entries;
}

function inferredArchiveKey(show) {
  const title = show.title.toLowerCase();
  const line = show.tags.includes("Menswear")
    ? "menswear"
    : title.includes("just cavalli")
      ? "just"
      : title.includes("resort")
        ? "resort"
        : title.includes("pre-fall")
          ? "prefall"
          : "mainline";

  return `${line}:${show.season}`;
}

function buildFullArchive(seedShows) {
  const candidates = [
    ...twoSeasonShows(
      1995,
      2027,
      "Roberto Cavalli",
      eraForMainline,
      archiveMoods.mainline,
      ["Roberto Cavalli", "Womenswear", "Archive"]
    ),
    ...twoSeasonShows(
      2003,
      2017,
      "Roberto Cavalli Menswear",
      "menswear",
      archiveMoods.menswear,
      ["Roberto Cavalli", "Menswear", "Archive"]
    ),
    ...twoSeasonShows(
      2004,
      2018,
      "Just Cavalli",
      "just",
      archiveMoods.just,
      ["Just Cavalli", "Womenswear", "Archive"]
    ),
    ...twoSeasonShows(
      2007,
      2015,
      "Just Cavalli Menswear",
      "menswear",
      archiveMoods.just,
      ["Just Cavalli", "Menswear", "Archive"]
    ),
    ...singleSeasonShows(
      2008,
      2027,
      "Roberto Cavalli",
      "Resort",
      "resort",
      archiveMoods.resort,
      ["Roberto Cavalli", "Resort", "Archive"]
    ),
    ...singleSeasonShows(
      2009,
      2026,
      "Roberto Cavalli",
      "Pre-Fall",
      "resort",
      archiveMoods.prefall,
      ["Roberto Cavalli", "Pre-Fall", "Archive"]
    )
  ];

  const archive = [...seedShows];
  const usedKeys = new Set(seedShows.map(inferredArchiveKey));

  for (const candidate of candidates) {
    const key = inferredArchiveKey(candidate);
    if (usedKeys.has(key)) {
      continue;
    }

    archive.push(candidate);
    usedKeys.add(key);

    if (archive.length === 160) {
      break;
    }
  }

  return archive;
}

const shows = buildFullArchive(embeddedShows);

shows.forEach((show) => {
  const fashionChannelId = fashionChannelEmbeds[inferredArchiveKey(show)];
  if (!fashionChannelId) {
    return;
  }

  show.videoId = fashionChannelId;
  show.source = "Fashion Channel";
  show.tags = [...new Set([...show.tags, "Fashion Channel", "Playable"])];
});

const usedVideoIds = new Set(shows.map((show) => show.videoId).filter(Boolean));
const remainingEmbeds = fashionChannelRunwayExtras.filter(([videoId]) => !usedVideoIds.has(videoId));

shows.filter((show) => !show.videoId).forEach((show, index) => {
  const [videoId, title] = remainingEmbeds[index];
  const yearMatch = title.match(/(?:19|20)\d{2}/);

  show.title = title;
  show.videoId = videoId;
  show.season = "Fashion Channel";
  show.year = yearMatch ? Number(yearMatch[0]) : show.year;
  show.source = "Fashion Channel";
  show.mood = "Verified Fashion Channel runway archive upload.";
  show.tags = ["Fashion Channel", "Runway archive", "Playable"];
});

const state = {
  era: "all",
  query: "",
  activeShow: shows.find((show) => show.videoId) || shows[0]
};

const grid = document.querySelector("#show-grid");
const resultCount = document.querySelector("#result-count");
const player = document.querySelector("#runway-player");
const playerTitle = document.querySelector("#player-title");
const playerNote = document.querySelector("#player-note");
const playerEra = document.querySelector("#player-era");
const search = document.querySelector("#search");
const filterButtons = [...document.querySelectorAll(".filter-pill")];
const copyButton = document.querySelector("#copy-link");
const savedEmbeds = JSON.parse(localStorage.getItem("cavalliflix-video-embeds") || "{}");

function showKey(show) {
  return [show.title, show.season, show.year]
    .join("|")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function extractYouTubeId(value) {
  const input = value.trim();
  const directId = input.match(/^[a-zA-Z0-9_-]{11}$/);
  if (directId) {
    return input;
  }

  const patterns = [
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return "";
}

function videoIdFor(show) {
  return show.videoId || savedEmbeds[showKey(show)] || "";
}

function saveEmbed(show, videoId) {
  savedEmbeds[showKey(show)] = videoId;
  localStorage.setItem("cavalliflix-video-embeds", JSON.stringify(savedEmbeds));
}

function youtubeUrl(show) {
  const videoId = videoIdFor(show);
  if (videoId) {
    return `https://www.youtube.com/watch?v=${videoId}`;
  }

  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${show.title} full show`)}`;
}

function thumbnail(show) {
  const videoId = videoIdFor(show);
  return videoId
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : "";
}

function matches(show) {
  const query = state.query.trim().toLowerCase();
  const eraMatch = state.era === "all" || show.era === state.era;
  const text = [show.title, show.season, show.year, show.mood, show.source, ...show.tags]
    .join(" ")
    .toLowerCase();

  return eraMatch && (!query || text.includes(query));
}

function setPlayer(show) {
  state.activeShow = show;
  playerTitle.textContent = show.title;
  playerNote.textContent = `${show.mood} Source: ${show.source}.`;
  playerEra.textContent = `${show.season} / ${show.year}`;

  const videoId = videoIdFor(show);
  if (videoId) {
    player.src = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
    return;
  }

  player.src = "";
  playerTitle.textContent = `${show.title}: archive footage search`;
  playerNote.textContent = `${show.mood} No stable direct YouTube embed is verified for this mapped archive entry yet. Use Search to find available footage.`;
}

function renderCard(show) {
  const card = document.createElement("article");
  const videoId = videoIdFor(show);
  card.className = `show-card${videoId ? "" : " needs-footage"}`;

  const tags = show.tags.map((tag) => `<span>${tag}</span>`).join("");
  const thumb = thumbnail(show);
  const poster = thumb
    ? `<img src="${thumb}" alt="${show.title} runway video thumbnail" loading="lazy">`
    : "";

  card.innerHTML = `
    <div class="poster">
      ${poster}
      <span class="badge">${show.season}</span>
    </div>
    <div class="card-body">
      <div>
        <h3>${show.title}</h3>
        <p>${show.mood}</p>
      </div>
      <div class="tags">${tags}</div>
      <div class="card-actions">
        <button type="button" data-action="${videoId ? "watch" : "add"}">${videoId ? "Watch" : "Add embed"}</button>
        <a href="${youtubeUrl(show)}" target="_blank" rel="noreferrer">${videoId ? "Open" : "Search"}</a>
      </div>
    </div>
  `;

  const play = card.querySelector("button");
  play.addEventListener("click", () => {
    if (!videoIdFor(show)) {
      const value = prompt(`Paste a YouTube link or video ID for:\n${show.title}`);
      if (!value) {
        return;
      }

      const nextVideoId = extractYouTubeId(value);
      if (!nextVideoId) {
        alert("That does not look like a valid YouTube link or 11-character video ID.");
        return;
      }

      saveEmbed(show, nextVideoId);
      render();
      setStats();
    }

    setPlayer(show);
    document.querySelector(".watch-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  return card;
}

function render() {
  const filtered = shows.filter(matches);
  grid.replaceChildren(...filtered.map(renderCard));
  resultCount.textContent = state.era === "all" && !state.query.trim()
    ? `All ${shows.length} shows loaded`
    : `${filtered.length} of ${shows.length} shows showing`;
}

function setStats() {
  const embedded = shows.filter((show) => videoIdFor(show)).length;
  const years = new Set(shows.map((show) => show.season)).size;

  document.querySelector("#stat-total").textContent = shows.length;
  document.querySelector("#stat-embedded").textContent = embedded;
  document.querySelector("#stat-years").textContent = years;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.era = button.dataset.era;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

document.querySelectorAll(".spotlight").forEach((button) => {
  button.addEventListener("click", () => {
    const target = shows.find((show) => show.feature === button.dataset.feature && show.videoId)
      || shows.find((show) => show.feature === button.dataset.feature)
      || shows[0];
    setPlayer(target);
    document.querySelector(".watch-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

search.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

copyButton.addEventListener("click", async () => {
  const url = youtubeUrl(state.activeShow);
  try {
    await navigator.clipboard.writeText(url);
    copyButton.title = "Copied";
    copyButton.setAttribute("aria-label", "Copied video link");
    setTimeout(() => {
      copyButton.title = "Copy video link";
      copyButton.setAttribute("aria-label", "Copy video link");
    }, 1400);
  } catch {
    window.open(url, "_blank", "noreferrer");
  }
});

setStats();
setPlayer(state.activeShow);
render();
