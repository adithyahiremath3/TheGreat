// recommender.js
// Requires mood-data.js to be loaded FIRST (exposes MOOD_DATA, TIMEPASS_ACTIVITIES, CHILL_GAMES)

let selectedMood = null;
let selectedChoice = null;

// ============ EMOJI MAPS ============
const MOOD_EMOJI = {
  happy: '😄', sad: '😢', romantic: '💖',
  excited: '🤩', chill: '😌', bored: '🥱',
  nostalgic: '🥲', anxious: '😰'
};

const CHOICE_EMOJI = {
  movie: '🎬', song: '🎵', food: '🍕',
  book: '📚', game: '🎮', activity: '🎨',
  riddle: '🧩', quote: '💬'
};

// ============ UTILITIES ============
function shuffle(arr) {
  return arr.slice().sort(() => Math.random() - 0.5);
}

function pickFive(arr) {
  if (!arr || arr.length === 0) return [];
  return shuffle(arr).slice(0, 5);
}

// Safely fetch a mood list from MOOD_DATA
function getMoodList(category, mood) {
  const key = (mood || '').toLowerCase();
  return (MOOD_DATA[category] && MOOD_DATA[category][key]) || [];
}

// ============ RESET / NAVIGATION ============
function resetRecommender() {
  selectedMood = null;
  selectedChoice = null;
  document.getElementById('rec-step-1').classList.remove('hidden');
  document.getElementById('rec-step-2').classList.add('hidden');
  document.getElementById('rec-results').classList.add('hidden');
}

document.querySelectorAll('[data-mood]').forEach(b => {
  b.addEventListener('click', () => {
    selectedMood = b.dataset.mood;
    document.getElementById('rec-step-1').classList.add('hidden');
    document.getElementById('rec-step-2').classList.remove('hidden');
  });
});

document.getElementById('rec-back').addEventListener('click', () => {
  document.getElementById('rec-step-2').classList.add('hidden');
  document.getElementById('rec-step-1').classList.remove('hidden');
});

document.getElementById('rec-restart').addEventListener('click', resetRecommender);

// ============ MAIN CHOICE HANDLER ============
document.querySelectorAll('[data-choice]').forEach(b => {
  b.addEventListener('click', () => {
    selectedChoice = b.dataset.choice;
    document.getElementById('rec-step-2').classList.add('hidden');
    document.getElementById('rec-results').classList.remove('hidden');
    document.getElementById('rec-results-list').innerHTML = "✨ Loading your magic... ✨";
    document.getElementById('rec-results-title').innerHTML =
      `${CHOICE_EMOJI[selectedChoice]} Top 5 ${selectedChoice}s for a ${MOOD_EMOJI[selectedMood]} ${selectedMood} mood`;

    let results = [];
    switch (selectedChoice) {
      case 'movie':    results = getMovies(selectedMood); break;
      case 'book':     results = getBooks(selectedMood); break;
      case 'song':     results = getSongs(selectedMood); break;
      case 'food':     results = getFoods(selectedMood); break;
      case 'game':     results = getGames(selectedMood); break;
      case 'activity': results = getActivities(selectedMood); break;
      case 'riddle':   results = getRiddles(selectedMood); break;
      case 'quote':    results = getQuotes(selectedMood); break;
    }
    renderResults(results, selectedChoice);
  });
});

// ============ RENDER ============
function renderResults(items, type) {
  const list = document.getElementById('rec-results-list');
  if (!items || items.length === 0) {
    list.innerHTML = "😕 No results found. Try again!";
    return;
  }
  const emoji = CHOICE_EMOJI[type] || '✨';
  list.innerHTML = items.map((it, i) => `
    <div class="rec-item">
      ${it.img ? `<img src="${it.img}" alt=""/>` : ''}
      <h4>${emoji} ${i + 1}. ${it.title}</h4>
      <p>${it.desc || ''}</p>
    </div>
  `).join('');
}

// ============ MOVIES (from MOOD_DATA.movies) ============
function getMovies(mood) {
  const pool = getMoodList('movies', mood);
  return pickFive(pool).map(m => ({
    title: `🎬 ${m.title}`,
    desc: `🌐 Language: ${m.language} • 📅 Year: ${m.year}`
  }));
}

// ============ BOOKS (from MOOD_DATA.books) ============
function getBooks(mood) {
  const pool = getMoodList('books', mood);
  return pickFive(pool).map(b => ({
    title: `📖 ${b.title}`,
    desc: `✍️ Author: ${b.author}`
  }));
}

// ============ SONGS (from MOOD_DATA.songs) ============
function getSongs(mood) {
  const pool = getMoodList('songs', mood);
  return pickFive(pool).map(s => ({
    title: `🎵 ${s.title}`,
    desc: `🎤 ${s.artist} • 🌐 ${s.language}`
  }));
}

// ============ FOODS (from MOOD_DATA.foods) ============
function getFoods(mood) {
  const pool = getMoodList('foods', mood);
  return pickFive(pool).map(f => ({
    title: `🍽️ ${f.name}`,
    desc: `😋 ${f.description}`
  }));
}

// ============ RIDDLES (from MOOD_DATA.riddles) ============
function getRiddles(mood) {
  const pool = getMoodList('riddles', mood);
  return pickFive(pool).map(r => ({
    title: `🧩 ${r.q}`,
    desc: `💡 Answer: <em>${r.a}</em>`
  }));
}

// ============ QUOTES (from MOOD_DATA.quotes) ============
function getQuotes(mood) {
  const pool = getMoodList('quotes', mood);
  return pickFive(pool).map(q => ({
    title: `💬 "${q.text}"`,
    desc: `— ${q.author}`
  }));
}

// ============ ACTIVITIES (from TIMEPASS_ACTIVITIES) ============
function getActivities(mood) {
  const key = (mood || '').toLowerCase();
  const pool = TIMEPASS_ACTIVITIES[key] || [];
  const emojis = ['🎨','✨','🌸','🌈','💫','🍀','🎭','🌟','🦋','☕'];
  return pickFive(pool).map((a, i) => ({
    title: `${emojis[i % emojis.length]} ${a.name}`,
    desc: a.description || ''
  }));
}

// ============ GAMES (from CHILL_GAMES) ============
function getGames(mood) {
  const key = (mood || '').toLowerCase();
  const pool = CHILL_GAMES[key] || [];
  return pickFive(pool).map(g => ({
    title: `🎮 ${g.name}`,
    desc: `🖥️ ${g.platform} • ${g.description}`
  }));
}