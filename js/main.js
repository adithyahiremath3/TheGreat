// ============ STARRY SKY ============
const starsCanvas = document.getElementById('stars-canvas');
const sCtx = starsCanvas.getContext('2d');
const shootCanvas = document.getElementById('shooting-canvas');
const shCtx = shootCanvas.getContext('2d');
let stars = [], shootingStars = [];

function resize() {
  [starsCanvas, shootCanvas].forEach(c => {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  });
  initStars();
}

function initStars() {
  stars = [];
  const count = Math.floor((window.innerWidth * window.innerHeight) / 2500);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      r: Math.random() * 1.4 + 0.2,
      baseA: Math.random() * 0.8 + 0.2,
      a: Math.random(),
      s: (Math.random() * 0.015) + 0.003,
      dir: Math.random() > 0.5 ? 1 : -1,
      hue: Math.random() > 0.85 ? 'gold' : 'white'
    });
  }
}

function drawStars() {
  sCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  stars.forEach(st => {
    st.a += st.s * st.dir;
    if (st.a >= st.baseA || st.a <= 0.05) st.dir *= -1;

    if (st.r > 1) {
      const grad = sCtx.createRadialGradient(st.x, st.y, 0, st.x, st.y, st.r * 4);
      const color = st.hue === 'gold' ? '245,215,142' : '255,255,255';
      grad.addColorStop(0, `rgba(${color}, ${st.a * 0.6})`);
      grad.addColorStop(1, `rgba(${color}, 0)`);
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(st.x, st.y, st.r * 4, 0, Math.PI * 2);
      sCtx.fill();
    }

    sCtx.beginPath();
    sCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    sCtx.fillStyle = st.hue === 'gold'
      ? `rgba(245, 215, 142, ${st.a})`
      : `rgba(255, 255, 255, ${st.a})`;
    sCtx.fill();
  });
  requestAnimationFrame(drawStars);
}

// ============ SHOOTING STARS ============
function spawnShootingStar() {
  const startX = Math.random() * shootCanvas.width;
  const startY = Math.random() * (shootCanvas.height * 0.5);
  shootingStars.push({
    x: startX, y: startY,
    len: Math.random() * 80 + 60,
    speed: Math.random() * 8 + 6,
    angle: Math.PI / 4 + (Math.random() * 0.3 - 0.15),
    opacity: 1,
    trail: []
  });
}

function drawShootingStars() {
  shCtx.clearRect(0, 0, shootCanvas.width, shootCanvas.height);
  shootingStars.forEach((s, idx) => {
    s.x += Math.cos(s.angle) * s.speed;
    s.y += Math.sin(s.angle) * s.speed;
    s.opacity -= 0.008;

    const tailX = s.x - Math.cos(s.angle) * s.len;
    const tailY = s.y - Math.sin(s.angle) * s.len;
    const grad = shCtx.createLinearGradient(s.x, s.y, tailX, tailY);
    grad.addColorStop(0, `rgba(245, 215, 142, ${s.opacity})`);
    grad.addColorStop(1, `rgba(245, 215, 142, 0)`);

    shCtx.strokeStyle = grad;
    shCtx.lineWidth = 2;
    shCtx.lineCap = 'round';
    shCtx.beginPath();
    shCtx.moveTo(s.x, s.y);
    shCtx.lineTo(tailX, tailY);
    shCtx.stroke();

    shCtx.beginPath();
    shCtx.arc(s.x, s.y, 2, 0, Math.PI * 2);
    shCtx.fillStyle = `rgba(255, 245, 200, ${s.opacity})`;
    shCtx.fill();

    if (s.opacity <= 0 || s.x > shootCanvas.width || s.y > shootCanvas.height) {
      shootingStars.splice(idx, 1);
    }
  });
  requestAnimationFrame(drawShootingStars);
}

function shootLoop() {
  spawnShootingStar();
  setTimeout(shootLoop, Math.random() * 6000 + 3000);
}

window.addEventListener('resize', resize);
resize();
drawStars();
drawShootingStars();
shootLoop();

// ============ DATE & TIME ============
function updateDateTime() {
  const now = new Date();
  const dateOpts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date-day').textContent = now.toLocaleDateString('en-US', dateOpts);
  const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  document.getElementById('time').textContent = timeStr;
}
updateDateTime();
setInterval(updateDateTime, 1000);

// ============ MODAL HANDLING ============
document.querySelectorAll('.close').forEach(c => {
  c.addEventListener('click', () => {
    document.getElementById(c.dataset.close).classList.add('hidden');
  });
});

document.querySelectorAll('.modal').forEach(m => {
  m.addEventListener('click', e => {
    if (e.target === m) m.classList.add('hidden');
  });
});

// ============ RECOMMENDER TILE OPENS MODAL ============
const recTile = document.getElementById('recommender-tile');
if (recTile) {
  recTile.addEventListener('click', () => {
    document.getElementById('recommender-modal').classList.remove('hidden');
    if (typeof resetRecommender === 'function') resetRecommender();
  });
}

// ============ WEATHER MODAL ============
const weatherCard = document.getElementById('weather-card');
if (weatherCard) {
  weatherCard.addEventListener('click', () => {
    document.getElementById('weather-modal').classList.remove('hidden');
    if (typeof loadForecast === 'function') loadForecast();
  });
}

// ===== Google Search Bar =====
const searchForm = document.getElementById('google-search-form');
const searchInput = document.getElementById('google-search-input');

if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      // Open Google search in a new tab
      const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      window.open(googleUrl, '_blank');
      searchInput.value = ''; // clear after search
    }
  });
}

const placeholders = [
  "why is the sky blue?",
  "how to fold origami cranes",
  "best lo-fi playlists",
  "recipes for a rainy day",
  "meaning of life...",
  "cute cat videos",
  "how do stars form?",
  "easy DIY crafts"
];

if (searchInput) {
  searchInput.placeholder = placeholders[Math.floor(Math.random() * placeholders.length)];
}
