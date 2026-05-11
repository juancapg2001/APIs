/* =============================
   SportsDB Explorer — app.js
   ============================= */

const API = 'https://www.thesportsdb.com/api/v1/json/123';

// ─── Estado de idioma ───────────────────────────────────
let lang = 'es';

const i18n = {
  es: {
    title:       '🏆 Explorador de Deportistas',
    subtitle:    'Busca tu atleta favorito en cualquier deporte',
    placeholder: 'Escribe un nombre... ej: Messi, LeBron...',
    btnSearch:   'Buscar',
    btnRandom:   'Aleatorio',
    btnClear:    'Limpiar',
    langBtn:     '🌐 English',
    loading:     'Buscando atleta...',
    noResult:    'No se encontró ningún deportista con ese nombre.',
    noDesc:      'Sin descripción disponible.',
    labelNation: 'Nacionalidad',
    labelBorn:   'Nacimiento',
    labelHeight: 'Altura',
    labelWeight: 'Peso',
    labelPos:    'Posición',
    labelTeam:   'Equipo',
    labelStatus: 'Estado',
    labelSport:  'Deporte',
    labelGender: 'Género',
    labelInsta:  '📸 Instagram',
    labelTwit:   '🐦 Twitter',
    labelFb:     '👍 Facebook',
    labelYt:     '▶️ YouTube',
    labelWeb:    '🌐 Web',
    active:      'Activo',
    retired:     'Retirado',
    male:        'Masculino',
    female:      'Femenino',
  },
  en: {
    title:       '🏆 Athletes Explorer',
    subtitle:    'Search your favourite athlete in any sport',
    placeholder: 'Type a name... eg: Messi, LeBron...',
    btnSearch:   'Search',
    btnRandom:   'Random',
    btnClear:    'Clear',
    langBtn:     '🌐 Español',
    loading:     'Searching athlete...',
    noResult:    'No athlete found with that name.',
    noDesc:      'No description available.',
    labelNation: 'Nationality',
    labelBorn:   'Born',
    labelHeight: 'Height',
    labelWeight: 'Weight',
    labelPos:    'Position',
    labelTeam:   'Team',
    labelStatus: 'Status',
    labelSport:  'Sport',
    labelGender: 'Gender',
    labelInsta:  '📸 Instagram',
    labelTwit:   '🐦 Twitter',
    labelFb:     '👍 Facebook',
    labelYt:     '▶️ YouTube',
    labelWeb:    '🌐 Website',
    active:      'Active',
    retired:     'Retired',
    male:        'Male',
    female:      'Female',
  }
};

function t(key) { return i18n[lang][key] || key; }

// ─── Lista de deportistas aleatorios ───────────────────
const RANDOM_ATHLETES = [
  'Lionel Messi','Cristiano Ronaldo','LeBron James','Michael Jordan',
  'Serena Williams','Roger Federer','Rafael Nadal','Novak Djokovic',
  'Usain Bolt','Michael Phelps','Tiger Woods','Kobe Bryant',
  'Muhammad Ali','Pelé','Diego Maradona','Zinedine Zidane',
  'Ronaldo Nazario','Neymar','Kylian Mbappe','Erling Haaland',
  'Stephen Curry','Kevin Durant','Giannis Antetokounmpo','Luka Doncic',
  'Virat Kohli','Sachin Tendulkar','Lewis Hamilton','Max Verstappen',
  'Simone Biles','Katie Ledecky','Naomi Osaka','Carlos Alcaraz',
  'Vinicius Junior','Pedri','Bukayo Saka','Jude Bellingham',
  'Patrick Mahomes','Tom Brady','Wayne Gretzky','Sidney Crosby',
  'Mike Tyson','Floyd Mayweather','Conor McGregor','Anderson Silva'
];

// ─── Fondo animado ─────────────────────────────────────
const BG_ITEMS = [
  '⚽','🏀','🎾','🏈','⚾','🏐','🏉','🎱','🏓','🏸','🥊','🏊','🚴','🏋️',
  '⛷️','🤸','🏇','🤺','🥋','🏄','GOAL!','SLAM!','ACE!','KO!','WIN!',
  '⚡','🔥','💥','🌟','🏅','🥇','🎯','🏆','💪','🎽'
];

function initBg() {
  const bg = document.getElementById('bgAnimation');
  for (let i = 0; i < 38; i++) {
    const el = document.createElement('span');
    el.className = 'float-item';
    el.textContent = BG_ITEMS[Math.floor(Math.random() * BG_ITEMS.length)];
    el.style.left     = Math.random() * 100 + 'vw';
    el.style.fontSize = (1.4 + Math.random() * 1.8) + 'rem';
    const dur = 8 + Math.random() * 14;
    const delay = -(Math.random() * dur);
    el.style.animationDuration = dur + 's';
    el.style.animationDelay   = delay + 's';
    bg.appendChild(el);
  }
}
initBg();

// ─── Cambio de idioma ──────────────────────────────────
function toggleLang() {
  lang = lang === 'es' ? 'en' : 'es';
  applyLang();
}

function applyLang() {
  document.getElementById('mainTitle').textContent     = t('title');
  document.getElementById('mainSubtitle').textContent  = t('subtitle');
  document.getElementById('searchInput').placeholder   = t('placeholder');
  document.getElementById('btnSearch').textContent     = t('btnSearch');
  document.getElementById('btnRandom').textContent     = t('btnRandom');
  document.getElementById('btnClear').textContent      = t('btnClear');
  document.getElementById('langBtn').textContent       = t('langBtn');
  document.getElementById('loadingText').textContent   = t('loading');
}

// ─── Utilidades DOM ────────────────────────────────────
function showLoader(v)  { document.getElementById('loader').classList.toggle('active', v); }
function showError(msg) {
  const el = document.getElementById('errorMsg');
  el.textContent = msg;
  el.classList.toggle('active', !!msg);
}
function showCard(html) {
  const el = document.getElementById('resultCard');
  el.innerHTML = html;
  el.classList.add('active');
}
function hideCard() {
  const el = document.getElementById('resultCard');
  el.classList.remove('active');
  el.innerHTML = '';
}

// ─── Sugerencias autocomplete ──────────────────────────
let suggestTimer = null;

async function onSearchInput() {
  const q = document.getElementById('searchInput').value.trim();
  clearSuggestions();
  if (q.length < 2) return;
  clearTimeout(suggestTimer);
  suggestTimer = setTimeout(() => fetchSuggestions(q), 280);
}

async function fetchSuggestions(q) {
  try {
    const res  = await fetch(`${API}/searchplayers.php?p=${encodeURIComponent(q)}`);
    const data = await res.json();
    const list = data.player || [];
    renderSuggestions(list.slice(0, 7));
  } catch { /* silencioso */ }
}

function renderSuggestions(list) {
  const box = document.getElementById('suggestions');
  box.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'suggestion-item';
    div.innerHTML = `
      <img src="${p.strThumb || p.strCutout || 'https://www.thesportsdb.com/images/media/player/thumb/no_player.jpg'}"
           alt="" onerror="this.src='https://www.thesportsdb.com/images/media/player/thumb/no_player.jpg'" />
      <div>
        <div class="sug-name">${p.strPlayer}</div>
        <div class="sug-sport">${p.strSport || ''} ${p.strNationality ? '· ' + p.strNationality : ''}</div>
      </div>`;
    div.addEventListener('click', () => {
      document.getElementById('searchInput').value = p.strPlayer;
      clearSuggestions();
      renderPlayer(p);
    });
    box.appendChild(div);
  });
}

function clearSuggestions() {
  document.getElementById('suggestions').innerHTML = '';
}

// Cerrar sugerencias al clickar fuera
document.addEventListener('click', e => {
  if (!e.target.closest('.search-section')) clearSuggestions();
});

// Enter para buscar
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') { clearSuggestions(); searchPlayer(); }
});

// ─── Búsqueda principal ────────────────────────────────
async function searchPlayer() {
  const q = document.getElementById('searchInput').value.trim();
  if (!q) return;
  clearSuggestions();
  hideCard();
  showError('');
  showLoader(true);

  try {
    const res  = await fetch(`${API}/searchplayers.php?p=${encodeURIComponent(q)}`);
    const data = await res.json();
    showLoader(false);

    if (!data.player || data.player.length === 0) {
      showError(t('noResult'));
      return;
    }
    renderPlayer(data.player[0]);
  } catch (err) {
    showLoader(false);
    showError('⚠️ Error de conexión con la API.');
    console.error(err);
  }
}

// ─── Jugador aleatorio ─────────────────────────────────
async function randomPlayer() {
  const name = RANDOM_ATHLETES[Math.floor(Math.random() * RANDOM_ATHLETES.length)];
  document.getElementById('searchInput').value = name;
  await searchPlayer();
}

// ─── Limpiar ───────────────────────────────────────────
function clearResults() {
  document.getElementById('searchInput').value = '';
  hideCard();
  showError('');
  clearSuggestions();
}

// ─── Render de tarjeta del jugador ────────────────────
async function renderPlayer(p) {
  // 2ª llamada: lookupplayer devuelve la biografía y más datos
  try {
    const res2  = await fetch(`${API}/lookupplayer.php?id=${p.idPlayer}`);
    const data2 = await res2.json();
    if (data2.players && data2.players[0]) p = { ...p, ...data2.players[0] };
  } catch { /* usa los datos que ya tenemos */ }

  const NO_IMG = 'https://www.thesportsdb.com/images/media/player/thumb/no_player.jpg';
  const img    = p.strThumb || p.strCutout || p.strFanart1 || NO_IMG;

  // Descripción: intenta todos los campos de bio
  const desc = p.strDescriptionEN || p.strDescriptionES || p.strBiography
            || p.strDescriptionDE || p.strDescriptionFR || null;

  const status = p.strStatus === 'Active'  ? t('active')
               : p.strStatus === 'Retired' ? t('retired')
               : (p.strStatus || null);

  const gender = p.strGender === 'Male'   ? t('male')
               : p.strGender === 'Female' ? t('female')
               : (p.strGender || null);

  // Tags
  const tags = [
    p.strSport        ? `<span class="tag tag-sport">🏅 ${p.strSport}</span>` : '',
    p.strPosition     ? `<span class="tag tag-pos">📍 ${p.strPosition}</span>` : '',
    p.strTeam         ? `<span class="tag tag-team">🏟 ${p.strTeam}</span>` : '',
    p.strBirthLocation? `<span class="tag tag-born">📍 ${p.strBirthLocation}</span>` : '',
    status            ? `<span class="tag tag-status">${status}</span>` : '',
  ].join('');

  // Redes sociales
  const socials = [
    p.strInstagram ? `<a class="social-link" href="https://instagram.com/${p.strInstagram}" target="_blank">${t('labelInsta')}</a>` : '',
    p.strTwitter   ? `<a class="social-link" href="https://twitter.com/${p.strTwitter}"     target="_blank">${t('labelTwit')}</a>` : '',
    p.strFacebook  ? `<a class="social-link" href="https://facebook.com/${p.strFacebook}"   target="_blank">${t('labelFb')}</a>` : '',
    p.strYoutube   ? `<a class="social-link" href="${p.strYoutube}"   target="_blank">${t('labelYt')}</a>` : '',
    p.strWebsite   ? `<a class="social-link" href="${p.strWebsite}"   target="_blank">${t('labelWeb')}</a>` : '',
  ].filter(Boolean).join('');

  // Stats
  const statsData = [
    { l: t('labelNation'), v: p.strNationality || null },
    { l: t('labelBorn'),   v: p.dateBorn       || null },
    { l: t('labelHeight'), v: p.strHeight       || null },
    { l: t('labelWeight'), v: p.strWeight       || null },
    { l: t('labelGender'), v: gender },
    { l: 'Signing',        v: p.strSigning      || null },
    { l: 'Wage',           v: p.strWage         || null },
    { l: 'Agent',          v: p.strAgent        || null },
  ].filter(s => s.v);

  const statsHTML = statsData.map(s => `
    <div class="stat-box">
      <span class="stat-label">${s.l}</span>
      <span class="stat-value">${s.v}</span>
    </div>`).join('');

  // Fanart / banner
  const fanart = p.strFanart1 || p.strFanart2 || p.strFanart3 || null;

  showCard(`
    ${fanart ? `<div class="fanart-wrap"><img class="fanart" src="${fanart}" alt="fanart"/></div>` : ''}
    <div class="player-header">
      <div class="player-img-wrap">
        <img class="player-img" src="${img}" alt="${p.strPlayer}"
             onerror="this.src='${NO_IMG}'" />
        ${p.strSport ? `<span class="player-sport-badge">${p.strSport}</span>` : ''}
      </div>
      <div class="player-info">
        <div class="player-name">${p.strPlayer}</div>
        <div class="player-nation">${p.strNationality || ''} ${p.strTeam ? '· ' + p.strTeam : ''}</div>
        <div class="player-tags">${tags}</div>
        ${socials ? `<div class="social-links">${socials}</div>` : ''}
      </div>
    </div>
    ${desc
      ? `<div class="player-desc">${desc}</div>`
      : `<div class="player-desc no-desc">${t('noDesc')}</div>`
    }
    ${statsHTML ? `<div class="stats-grid">${statsHTML}</div>` : ''}
  `);
}