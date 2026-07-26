// js/news.js
// Top news from multiple free sources with search + category filtering + true refresh.

const NEWS_SOURCES = [
  { name: "BBC News",       category: "🌍 World",         rss: "http://feeds.bbci.co.uk/news/world/rss.xml" },
  { name: "Reuters",        category: "🌍 World",         rss: "https://feeds.reuters.com/reuters/topNews" },
  { name: "NPR",            category: "🌍 World",         rss: "https://feeds.npr.org/1004/rss.xml" },
  { name: "TechCrunch",     category: "💻 Tech",          rss: "https://techcrunch.com/feed/" },
  { name: "The Verge",      category: "💻 Tech",          rss: "https://www.theverge.com/rss/index.xml" },
  { name: "Wired",          category: "💻 Tech",          rss: "https://www.wired.com/feed/rss" },
  { name: "BBC Business",   category: "💼 Business",      rss: "http://feeds.bbci.co.uk/news/business/rss.xml" },
  { name: "ESPN",           category: "⚽ Sports",        rss: "https://www.espn.com/espn/rss/news" },
  { name: "BBC Sport",      category: "⚽ Sports",        rss: "http://feeds.bbci.co.uk/sport/rss.xml" },
  { name: "Hollywood Rep.", category: "🎬 Entertainment", rss: "https://www.hollywoodreporter.com/feed" },
  { name: "Variety",        category: "🎬 Entertainment", rss: "https://variety.com/feed/" },
  { name: "Science Daily",  category: "🔬 Science",       rss: "https://www.sciencedaily.com/rss/top/science.xml" },
  { name: "BBC Health",     category: "🏥 Health",        rss: "http://feeds.bbci.co.uk/news/health/rss.xml" },
];

const RSS_PROXY = "https://api.rss2json.com/v1/api.json?rss_url=";
const PER_SOURCE_LIMIT = 4;
const SOFT_CACHE_MINUTES = 10;         // reuse fetched news on modal reopen within 10 min
const AUTO_REFRESH_MINUTES = 30;       // silent auto-refresh interval
const RETURN_REFRESH_HOURS = 1;        // if tab regains focus after 1h, refresh
const NEW_DAY_CHECK_MINUTES = 5;       // how often we check "is it a new day?"

// ---------- State ----------
let allArticles = [];
let activeCategory = "all";
let searchQuery = "";
let lastFetched = 0;
let isFetching = false; // prevent overlapping fetches

// ---------- DOM Hooks ----------
document.addEventListener("DOMContentLoaded", () => {
  const newsBtn    = document.getElementById("news-btn");
  const newsModal  = document.getElementById("news-modal");
  const refreshBtn = document.getElementById("news-refresh");
  const closeBtn   = newsModal?.querySelector('[data-close="news-modal"]');
  const searchBox  = document.getElementById("news-search");
  const tabsWrap   = document.getElementById("news-tabs");

  if (!newsBtn || !newsModal) return;

  // Open modal
  newsBtn.addEventListener("click", () => openNews());

  // Close modal
  closeBtn?.addEventListener("click", () => closeNews());
  newsModal.addEventListener("click", (e) => {
    if (e.target === newsModal) closeNews();
  });

  // 🔁 REFRESH — force a real, cache-busting fetch
  refreshBtn?.addEventListener("click", () => {
    if (isFetching) return;
    animateRefreshButton(refreshBtn);
    loadNews(true); // force = true
  });

  // Search
  let searchTimer;
  searchBox?.addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = e.target.value.trim().toLowerCase();
      applyFilters();
    }, 200);
  });

  // Category tabs
  tabsWrap?.addEventListener("click", (e) => {
    const btn = e.target.closest(".news-tab");
    if (!btn) return;
    tabsWrap.querySelectorAll(".news-tab").forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    applyFilters();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if (!typing && e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      newsModal.classList.contains("hidden") ? openNews() : closeNews();
    }
    if (e.key === "Escape" && !newsModal.classList.contains("hidden")) {
      closeNews();
    }
  });

  // Start background timers
  startAutoRefreshTimers();
});

// ---------- Open / Close ----------
function openNews() {
  const modal = document.getElementById("news-modal");
  modal.classList.remove("hidden");
  const stale = Date.now() - lastFetched > SOFT_CACHE_MINUTES * 60 * 1000;
  if (!allArticles.length || stale) loadNews();
  else applyFilters();
}

function closeNews() {
  document.getElementById("news-modal").classList.add("hidden");
}

// ---------- Loader ----------
async function loadNews(forceRefresh = false) {
  if (isFetching) return;   // avoid overlapping calls
  isFetching = true;

  const loading   = document.getElementById("news-loading");
  const container = document.getElementById("news-container");
  const empty     = document.getElementById("news-empty");
  const updatedEl = document.getElementById("news-updated");

  // Show skeleton only on manual/first loads; keep silent during background refresh
  if (forceRefresh || !allArticles.length) {
    container.innerHTML = "";
    empty.classList.add("hidden");
    loading.style.display = "block";
    loading.innerHTML = `
      <div class="news-skeleton"></div>
      <div class="news-skeleton"></div>
      <div class="news-skeleton"></div>`;
  }

  if (updatedEl && forceRefresh) updatedEl.textContent = "Refreshing…";

  try {
    const results = await Promise.allSettled(
      NEWS_SOURCES.map((src) => fetchFromRSS(src, forceRefresh))
    );

    const fresh = results
      .filter((r) => r.status === "fulfilled")
      .flatMap((r) => r.value);

    if (!fresh.length) throw new Error("No articles fetched.");

    // Detect how many are new vs previous batch
    const prevUrls = new Set(allArticles.map((a) => a.url));
    const newCount = fresh.filter((a) => !prevUrls.has(a.url)).length;

    allArticles = fresh.sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
    );
    lastFetched = Date.now();

    updateTimestamp();
    pulseUpdated();
    applyFilters();

    if (forceRefresh) showRefreshToast(newCount);
  } catch (err) {
    console.error("News fetch failed:", err);
    loading.innerHTML = `
      <div class="news-error">
        <div class="empty-icon">⚠</div>
        <p>Couldn't load news right now.</p>
        <button class="back-btn" onclick="loadNews(true)">↻ Try again</button>
      </div>`;
  } finally {
    isFetching = false;
  }
}

// ---------- Filter + render ----------
function applyFilters() {
  const loading   = document.getElementById("news-loading");
  const container = document.getElementById("news-container");
  const empty     = document.getElementById("news-empty");
  loading.style.display = "none";

  let filtered = allArticles;
  if (activeCategory !== "all") {
    filtered = filtered.filter((a) => a.category === activeCategory);
  }
  if (searchQuery) {
    filtered = filtered.filter((a) =>
      (a.title + " " + (a.description || "")).toLowerCase().includes(searchQuery)
    );
  }
  filtered = filtered.slice(0, 15);

  if (!filtered.length) {
    container.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");
  renderNews(filtered);
}

// ---------- Fetch RSS (with cache busting) ----------
async function fetchFromRSS(source, forceRefresh = false) {
  // Cache-bust: append a random param when force-refreshing so proxies/browsers
  // can't return a stale response.
  const bust = forceRefresh ? `&_=${Date.now()}` : "";
  const url  = RSS_PROXY + encodeURIComponent(source.rss) + bust;

  const res = await fetch(url, {
    cache: forceRefresh ? "no-store" : "default",
    headers: forceRefresh ? { "Cache-Control": "no-cache" } : {},
  });
  if (!res.ok) throw new Error(`${source.name} HTTP ${res.status}`);

  const data = await res.json();
  if (data.status !== "ok" || !Array.isArray(data.items)) {
    throw new Error(`${source.name} returned no items`);
  }

  return data.items.slice(0, PER_SOURCE_LIMIT).map((item) => ({
    title:       item.title,
    description: stripHTML(item.description || "").slice(0, 180),
    url:         item.link,
    image:       item.thumbnail || item.enclosure?.link || extractImage(item.description),
    source:      source.name,
    category:    source.category,
    publishedAt: item.pubDate,
  }));
}

// ---------- Render ----------
function renderNews(articles) {
  const container = document.getElementById("news-container");
  container.innerHTML = articles
    .map((a, i) => {
      const date = a.publishedAt ? timeAgo(a.publishedAt) : "";
      const img = a.image
        ? `<img class="news-thumb" src="${a.image}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'news-thumb news-thumb-fallback',textContent:'✦'}))"/>`
        : `<div class="news-thumb news-thumb-fallback">✦</div>`;
      return `
        <a class="news-item" href="${a.url}" target="_blank" rel="noopener noreferrer">
          <span class="news-num">${String(i + 1).padStart(2, "0")}</span>
          ${img}
          <div class="news-text">
            <span class="news-cat">${escapeHTML(a.category)}</span>
            <h4>${escapeHTML(a.title)}</h4>
            ${a.description ? `<p>${escapeHTML(a.description)}${a.description.length >= 180 ? "…" : ""}</p>` : ""}
            <small>✦ ${escapeHTML(a.source)} ${date ? "• " + date : ""}</small>
          </div>
        </a>
      `;
    })
    .join("");
}

// ---------- Auto-refresh timers ----------
function startAutoRefreshTimers() {
  // 1) Every N minutes, silently pull fresh news
  setInterval(() => {
    if (!isFetching) {
      console.log("🔄 Auto-refreshing news…");
      loadNews(true);
    }
  }, AUTO_REFRESH_MINUTES * 60 * 1000);

  // 2) When user returns to the tab after being away
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    const hoursSince = (Date.now() - lastFetched) / (1000 * 60 * 60);
    if (lastFetched && hoursSince >= RETURN_REFRESH_HOURS && !isFetching) {
      console.log("🔄 Tab active again — refreshing news…");
      loadNews(true);
    }
  });

  // 3) Detect a new calendar day
  setInterval(() => {
    if (!lastFetched || isFetching) return;
    const last = new Date(lastFetched);
    const now  = new Date();
    if (last.toDateString() !== now.toDateString()) {
      console.log("🌅 New day — refreshing news…");
      loadNews(true);
    }
  }, NEW_DAY_CHECK_MINUTES * 60 * 1000);
}

// ---------- Small UX helpers ----------
function animateRefreshButton(btn) {
  btn.classList.add("spinning");
  setTimeout(() => btn.classList.remove("spinning"), 1000);
}

function pulseUpdated() {
  const el = document.getElementById("news-updated");
  if (!el) return;
  el.classList.remove("news-pulse");
  void el.offsetWidth; // restart animation
  el.classList.add("news-pulse");
  setTimeout(() => el.classList.remove("news-pulse"), 1500);
}

function showRefreshToast(newCount) {
  const modal = document.getElementById("news-modal");
  if (!modal || modal.classList.contains("hidden")) return;

  const old = document.getElementById("news-toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.id = "news-toast";
  toast.className = "news-toast";
  toast.textContent = newCount > 0
    ? `✨ ${newCount} new ${newCount === 1 ? "story" : "stories"} loaded`
    : `✓ Feed is up to date`;
  modal.querySelector(".modal-content").appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ---------- Utils ----------
function updateTimestamp() {
  const el = document.getElementById("news-updated");
  if (!el) return;
  el.textContent = "Updated " + timeAgo(new Date(lastFetched).toISOString());
}

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60)     return "just now";
  if (diff < 3600)   return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)  return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function stripHTML(str = "") {
  const tmp = document.createElement("div");
  tmp.innerHTML = str;
  return tmp.textContent || tmp.innerText || "";
}

function extractImage(html = "") {
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : "";
}

function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}