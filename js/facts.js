// js/facts.js — Did You Know? — polished, intuitive fact viewer
// Live APIs with hardcoded fallbacks — never breaks, always shows something interesting

// ═══════════════════════════════════════════════════════════
// HARDCODED FALLBACK POOLS (used if APIs fail)
// ═══════════════════════════════════════════════════════════

const WORLD_FACTS = [
  "Russia spans 11 time zones, more than any other country.",
  "Canada has more lakes than the rest of the world combined.",
  "Vatican City is the smallest country — only 0.44 sq km.",
  "The Sahara Desert is roughly the size of the entire United States.",
  "Australia is wider than the Moon (Moon: 3,474 km, Australia: 4,000 km).",
  "Iceland has no mosquitoes at all.",
  "Bhutan measures 'Gross National Happiness' instead of GDP alone.",
  "The Amazon Rainforest produces about 20% of the world's oxygen.",
  "France was still using guillotines when Star Wars premiered in 1977.",
  "There are more stars in the universe than grains of sand on Earth's beaches.",
  "Antarctica is the largest desert in the world.",
  "The Pacific Ocean is larger than all of Earth's landmasses combined.",
  "Africa is the only continent that lies in all four hemispheres.",
  "Mount Everest grows about 4 mm taller every year.",
  "The Nile River flows through 11 different countries.",
  "Only two countries have non-rectangular flags: Nepal and Switzerland.",
  "Finland has the most heavy-metal bands per capita in the world.",
  "The oldest living tree is over 5,000 years old (bristlecone pine, California).",
  "Tokyo is the most populous metro area on Earth — over 37 million people.",
  "The Dead Sea is so salty that humans float effortlessly on its surface.",
  "The world's shortest war lasted just 38 minutes (Anglo-Zanzibar, 1896).",
  "Norway has a town called Hell — and it regularly freezes over in winter.",
  "Singapore has more than 60 rooftop swimming pools.",
  "The Statue of Liberty was originally intended for Egypt.",
  "Japan has more than 6,800 islands.",
];

const NUMBER_FACTS = [
  "0 is the only integer that is neither positive nor negative.",
  "The number 4 is the only number in English whose letter count equals its value.",
  "42 is famously 'the Answer to the Ultimate Question of Life' in Hitchhiker's Guide.",
  "The number 7 is considered lucky in many Western cultures.",
  "A googol is 1 followed by 100 zeros — more than atoms in the observable universe.",
  "Pi (3.14159…) has been calculated to over 62 trillion digits.",
  "The number 13 is considered unlucky in Western cultures but lucky in Italy.",
  "A number is divisible by 3 if the sum of its digits is divisible by 3.",
  "The largest known prime number has over 24 million digits.",
  "In binary, 42 is written as 101010.",
  "The Fibonacci sequence appears throughout nature — in flower petals, pinecones, and galaxies.",
  "There are exactly 1,000,000 seconds in about 11.5 days.",
  "The number 1729 is called the 'Hardy-Ramanujan number' — smallest number expressible as sum of two cubes in two different ways.",
  "The number 6 is a 'perfect number' — its divisors (1, 2, 3) sum to itself.",
  "Zero was invented independently in India, ancient Mesopotamia, and by the Mayans.",
  "There are 86,400 seconds in a day.",
  "The average human blinks about 20,000 times per day.",
  "One million dollars in $100 bills weighs roughly 10 kg (22 lbs).",
  "The number 8 is considered extremely lucky in Chinese culture.",
  "A 'jiffy' is an actual unit of time — 1/100th of a second.",
  "The number 111,111,111 × 111,111,111 = 12,345,678,987,654,321 — a beautiful palindrome.",
  "There are more possible chess positions than atoms in the observable universe.",
  "The word 'hundred' comes from an Old Norse word meaning 120.",
  "A 'baker's dozen' is 13 because bakers added an extra loaf to avoid punishment for short-weighing.",
  "The number 40 appears more than any other number in the Bible.",
];

const YEAR_FACTS = [
  "In 1969, humans landed on the Moon for the first time (Apollo 11, July 20).",
  "In 1989, the World Wide Web was invented by Tim Berners-Lee at CERN.",
  "In 1215, the Magna Carta was signed in England, limiting royal power.",
  "In 1776, the United States declared independence from Britain.",
  "In 1492, Christopher Columbus reached the Americas.",
  "In 1945, World War II ended with the surrender of Japan.",
  "In 1963, Martin Luther King Jr. delivered his 'I Have a Dream' speech.",
  "In 1989, the Berlin Wall fell, ending decades of division in Germany.",
  "In 1928, Alexander Fleming discovered penicillin by accident.",
  "In 1903, the Wright Brothers made the first successful powered flight.",
  "In 1440, Johannes Gutenberg invented the printing press.",
  "In 79 AD, Mount Vesuvius erupted, burying the city of Pompeii.",
  "In 1957, the Soviet Union launched Sputnik, the first artificial satellite.",
  "In 1953, Watson and Crick discovered the double-helix structure of DNA.",
  "In 1969, Woodstock was held in New York — over 400,000 people attended.",
  "In 1990, the Hubble Space Telescope was launched into orbit.",
  "In 1859, Charles Darwin published 'On the Origin of Species'.",
  "In 1969, ARPANET — the precursor to the internet — sent its first message.",
  "In 1783, the Montgolfier brothers launched the first hot-air balloon flight.",
  "In 1955, Rosa Parks refused to give up her bus seat, sparking the civil rights movement.",
  "In 1876, Alexander Graham Bell patented the telephone.",
  "In 1969, Neil Armstrong said 'That's one small step for man, one giant leap for mankind.'",
  "In 1912, the Titanic sank on its maiden voyage after hitting an iceberg.",
  "In 1969, the first ATM opened in New York City.",
  "In 1877, Thomas Edison invented the phonograph — the first sound recording device.",
];

// ═══════════════════════════════════════════════════════════
// API FETCHERS (with fallbacks)
// ═══════════════════════════════════════════════════════════

// 🎲 Useless Facts — Live API (very reliable)
async function fetchUselessFact() {
  try {
    const res = await fetch(
      `https://uselessfacts.jsph.pl/api/v2/facts/random?_=${Date.now()}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { text: data.text, icon: "🎲", source: "Useless Facts (Live)" };
  } catch (err) {
    console.warn("Useless Facts API failed, using local pool:", err.message);
    const pool = [
      "A group of flamingos is called a 'flamboyance'.",
      "Honey never spoils — archaeologists have found 3,000-year-old honey still edible.",
      "Bananas are berries, but strawberries are not.",
      "The Eiffel Tower can grow about 15 cm taller in summer due to metal expansion.",
      "A crocodile cannot stick its tongue out.",
      "The unicorn is the national animal of Scotland.",
      "Cows have best friends and get stressed when separated from them.",
    ];
    return {
      text: pool[Math.floor(Math.random() * pool.length)],
      icon: "🎲",
      source: "Fun Facts Almanac"
    };
  }
}

// 🌍 World — Local curated pool (always works)
async function fetchWorldFact() {
  const pick = WORLD_FACTS[Math.floor(Math.random() * WORLD_FACTS.length)];
  return { text: pick, icon: "🌍", source: "World Almanac" };
}

// 📜 History — Wikipedia "On This Day" (Live, reliable)
async function fetchHistoryFact() {
  try {
    const today = new Date();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${mm}/${dd}`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const events = data.events || [];
    if (!events.length) throw new Error("No events for today");
    const ev = events[Math.floor(Math.random() * events.length)];
    return {
      text: `On this day in ${ev.year}: ${ev.text}`,
      icon: "📜",
      source: "Wikipedia · On This Day (Live)",
    };
  } catch (err) {
    console.warn("Wikipedia API failed, using local history pool:", err.message);
    // Fallback pool of interesting historical events
    const pool = [
      "In 1969, humans first walked on the Moon during the Apollo 11 mission.",
      "In 1989, the Berlin Wall fell after standing for 28 years.",
      "In 1215, the Magna Carta was signed, laying the foundation for constitutional law.",
      "In 1963, Martin Luther King Jr. delivered his 'I Have a Dream' speech.",
      "In 1989, Tim Berners-Lee proposed what would become the World Wide Web.",
    ];
    return {
      text: pool[Math.floor(Math.random() * pool.length)],
      icon: "📜",
      source: "Historical Almanac",
    };
  }
}

// 📅 Year — Live API with hardcoded fallback
async function fetchYearFact() {
  try {
    const year = 1000 + Math.floor(Math.random() * 1024);
    const url = `https://numbersapi.com/${year}/year?_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    // Guard against empty/HTML responses
    if (!text || text.length < 10 || text.includes("<html")) {
      throw new Error("Invalid API response");
    }
    return { text, icon: "📅", source: "Numbers API · Year (Live)" };
  } catch (err) {
    console.warn("Numbers API (Year) failed, using local pool:", err.message);
    const pick = YEAR_FACTS[Math.floor(Math.random() * YEAR_FACTS.length)];
    return { text: pick, icon: "📅", source: "Historical Almanac" };
  }
}

// 🎬 Movie Trivia — Live API (Open Trivia DB)
async function fetchMovieTrivia() {
  try {
    const res = await fetch(
      `https://opentdb.com/api.php?amount=1&category=11&type=multiple&_=${Date.now()}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const q = data.results?.[0];
    if (!q) throw new Error("No movie trivia returned");
    return {
      text: decodeHTMLEntities(q.question),
      answer: decodeHTMLEntities(q.correct_answer),
      icon: "🎬",
      source: "Open Trivia · Film (Live)",
      isTrivia: true,
    };
  } catch (err) {
    console.warn("Movie Trivia API failed, using local pool:", err.message);
    const pool = [
      { q: "Which 1994 Tom Hanks film features the line 'Life is like a box of chocolates'?", a: "Forrest Gump" },
      { q: "Who directed the 1994 film 'Pulp Fiction'?", a: "Quentin Tarantino" },
      { q: "In which movie does a character say 'May the Force be with you'?", a: "Star Wars" },
      { q: "Which animated film features a lion cub named Simba?", a: "The Lion King" },
      { q: "Who played the Joker in 'The Dark Knight' (2008)?", a: "Heath Ledger" },
      { q: "What year was the first 'Toy Story' movie released?", a: "1995" },
      { q: "Which movie is set on a sinking ocean liner in 1912?", a: "Titanic" },
    ];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return {
      text: pick.q,
      answer: pick.a,
      icon: "🎬",
      source: "Movie Trivia Almanac",
      isTrivia: true,
    };
  }
}

// 🔢 Numbers — Live API with hardcoded fallback
async function fetchNumberFact() {
  try {
    const num = Math.floor(Math.random() * 1000);
    const url = `https://numbersapi.com/${num}/trivia?_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    // Guard against empty/HTML responses
    if (!text || text.length < 10 || text.includes("<html")) {
      throw new Error("Invalid API response");
    }
    return { text, icon: "🔢", source: "Numbers API (Live)" };
  } catch (err) {
    console.warn("Numbers API failed, using local pool:", err.message);
    const pick = NUMBER_FACTS[Math.floor(Math.random() * NUMBER_FACTS.length)];
    return { text: pick, icon: "🔢", source: "Numbers Almanac" };
  }
}

// ✨ Surprise Me — tries all categories in random order
async function fetchRandom() {
  const pool = ["useless", "world", "history", "year", "movie", "number"];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  for (const key of shuffled) {
    try {
      return await FACT_SOURCES[key].fetch();
    } catch (err) {
      console.warn(`Random pick "${key}" failed, trying next…`, err.message);
    }
  }
  return fetchWorldFact(); // absolute last resort
}

// ═══════════════════════════════════════════════════════════
// SOURCE MAP
// ═══════════════════════════════════════════════════════════
const FACT_SOURCES = {
  random:  { label: "✦ Surprise Me",   icon: "✨", fetch: fetchRandom },
  useless: { label: "🎲 Random",       icon: "🎲", fetch: fetchUselessFact },
  world:   { label: "🌍 World",        icon: "🌍", fetch: fetchWorldFact },
  history: { label: "📜 History",      icon: "📜", fetch: fetchHistoryFact },
  year:    { label: "📅 Year",         icon: "📅", fetch: fetchYearFact },
  movie:   { label: "🎬 Movie Trivia", icon: "🎬", fetch: fetchMovieTrivia },
  number:  { label: "🔢 Numbers",      icon: "🔢", fetch: fetchNumberFact },
};

// ═══════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════
let activeFactCat  = "random";
let isFactFetching = false;
let factCount      = 0;
let currentFact    = null;
let recentFacts    = []; // avoid immediate repeats

// ═══════════════════════════════════════════════════════════
// DOM HOOKS
// ═══════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  const factBtn   = document.getElementById("fact-btn");
  const factModal = document.getElementById("fact-modal");
  const closeBtn  = factModal?.querySelector('[data-close="fact-modal"]');
  const newBtn    = document.getElementById("fact-new");
  const copyBtn   = document.getElementById("fact-copy");
  const shareBtn  = document.getElementById("fact-share");
  const revealBtn = document.getElementById("fact-reveal");
  const tabsWrap  = document.getElementById("fact-tabs");

  if (!factBtn || !factModal) {
    console.warn("Facts: button or modal not found in DOM");
    return;
  }

  factBtn.addEventListener("click", () => openFacts());
  closeBtn?.addEventListener("click", () => closeFacts());
  factModal.addEventListener("click", (e) => {
    if (e.target === factModal) closeFacts();
  });

  newBtn?.addEventListener("click", () => {
    animateButton(newBtn);
    loadFact();
  });

  copyBtn?.addEventListener("click", () => copyFact());
  shareBtn?.addEventListener("click", () => shareFact());
  revealBtn?.addEventListener("click", () => revealAnswer());

  tabsWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest(".fact-tab");
    if (!btn) return;
    tabsWrap.querySelectorAll(".fact-tab").forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
    activeFactCat = btn.dataset.cat;
    loadFact();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
    const open   = !factModal.classList.contains("hidden");

    if (!typing && e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      open ? closeFacts() : openFacts();
    }
    if (open) {
      if (e.key === "Escape") closeFacts();
      if (e.key === " " || e.key === "ArrowRight") {
        e.preventDefault();
        loadFact();
      }
    }
  });
});

// ═══════════════════════════════════════════════════════════
// OPEN / CLOSE
// ═══════════════════════════════════════════════════════════
function openFacts() {
  document.getElementById("fact-modal").classList.remove("hidden");
  if (!currentFact) loadFact();
}
function closeFacts() {
  document.getElementById("fact-modal").classList.add("hidden");
}

// ═══════════════════════════════════════════════════════════
// LOAD FACT
// ═══════════════════════════════════════════════════════════
async function loadFact() {
  if (isFactFetching) return;
  isFactFetching = true;

  const loading   = document.getElementById("fact-loading");
  const card      = document.getElementById("fact-card");
  const textEl    = document.getElementById("fact-text");
  const iconEl    = document.getElementById("fact-icon");
  const srcEl     = document.getElementById("fact-source");
  const revealBtn = document.getElementById("fact-reveal");

  loading.classList.remove("hidden");
  card.classList.add("hidden");
  revealBtn.classList.add("hidden");

  const source = FACT_SOURCES[activeFactCat] || FACT_SOURCES.random;

  try {
    let result;
    let attempts = 0;
    do {
      result = await source.fetch();
      attempts++;
    } while (recentFacts.includes(result.text) && attempts < 3);

    recentFacts.push(result.text);
    if (recentFacts.length > 5) recentFacts.shift();

    currentFact = result;
    iconEl.textContent = result.icon || source.icon;
    srcEl.textContent  = `✦ via ${result.source}`;

    if (result.isTrivia && result.answer) {
      textEl.textContent = result.text;
      revealBtn.classList.remove("hidden");
      revealBtn.textContent = "👁 Reveal Answer";
      revealBtn.dataset.answer = result.answer;
    } else {
      textEl.textContent = result.text;
    }

    factCount++;
    const countEl = document.getElementById("fact-count-num");
    if (countEl) countEl.textContent = factCount;

    loading.classList.add("hidden");
    card.classList.remove("hidden");
    card.classList.remove("fact-fade");
    void card.offsetWidth;
    card.classList.add("fact-fade");
  } catch (err) {
    console.error("Fact fetch failed completely:", err);
    iconEl.textContent = "⚠";
    textEl.textContent = "Couldn't fetch a fact right now. Try another category!";
    srcEl.textContent  = "";
    loading.classList.add("hidden");
    card.classList.remove("hidden");
  } finally {
    isFactFetching = false;
  }
}

// ═══════════════════════════════════════════════════════════
// REVEAL / COPY / SHARE
// ═══════════════════════════════════════════════════════════
function revealAnswer() {
  const btn    = document.getElementById("fact-reveal");
  const textEl = document.getElementById("fact-text");
  const answer = btn.dataset.answer;
  if (!answer) return;
  textEl.textContent = `${currentFact.text}\n\n🎬 Answer: ${answer}`;
  btn.classList.add("hidden");
}

async function copyFact() {
  if (!currentFact) return;
  const text = currentFact.isTrivia && currentFact.answer
    ? `${currentFact.text}\n\nAnswer: ${currentFact.answer}\n\n— via ${currentFact.source}`
    : `${currentFact.text}\n\n— via ${currentFact.source}`;
  try {
    await navigator.clipboard.writeText(text);
    showFactToast("📋 Copied to clipboard!");
  } catch {
    showFactToast("⚠ Couldn't copy");
  }
}

async function shareFact() {
  if (!currentFact) return;
  const text = currentFact.isTrivia && currentFact.answer
    ? `Did you know?\n${currentFact.text}\n\nAnswer: ${currentFact.answer}`
    : `Did you know?\n${currentFact.text}\n\n— ${currentFact.source}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Did You Know?", text });
    } catch {}
  } else {
    try {
      await navigator.clipboard.writeText(text);
      showFactToast("🔗 Copied! Ready to paste anywhere");
    } catch {
      showFactToast("⚠ Share not supported");
    }
  }
}

// ═══════════════════════════════════════════════════════════
// TOAST + ANIMATION HELPERS
// ═══════════════════════════════════════════════════════════
function showFactToast(msg) {
  const modal = document.getElementById("fact-modal");
  const old   = document.getElementById("fact-toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.id = "fact-toast";
  toast.className = "fact-toast";
  toast.textContent = msg;
  modal.querySelector(".modal-content").appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 2200);
}

function animateButton(btn) {
  btn.classList.add("fact-btn-pulse");
  setTimeout(() => btn.classList.remove("fact-btn-pulse"), 500);
}

// ═══════════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════════
function decodeHTMLEntities(str = "") {
  const tmp = document.createElement("textarea");
  tmp.innerHTML = str;
  return tmp.value;
}