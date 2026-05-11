/* ═══════════════════════════════════════════════════
   PLAYER.CARD — ui.js
   i18n · partículas · chips aleatorios · logo nav
   ═══════════════════════════════════════════════════ */

/* ── I18N ─────────────────────────────────────────── */
const i18n = {
  es: {
    hint:        'Busca cualquier jugador del mundo',
    examples:    '✨ Ejemplos rápidos',
    random:      'Jugador aleatorio',
    newSearch:   'Nueva búsqueda',
    tabBio:      'Bio',
    tabTrophies: 'Trofeos',
    tabHistory:  'Historial',
    loading:     'Cargando datos...',
    placeholder: 'Ej: Messi, Mbappé, Yamal...',
  },
  en: {
    hint:        'Search any player in the world',
    examples:    '✨ Quick examples',
    random:      'Random player',
    newSearch:   'New search',
    tabBio:      'Bio',
    tabTrophies: 'Trophies',
    tabHistory:  'History',
    loading:     'Loading data...',
    placeholder: 'E.g.: Messi, Mbappé, Yamal...',
  }
};
let currentLang = 'es';

function applyLang(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) el.textContent = i18n[lang][key];
  });
  document.getElementById('searchInput').placeholder = i18n[lang].placeholder;
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang)
  );
}

document.getElementById('langToggle').addEventListener('click', e => {
  const btn = e.target.closest('.lang-btn');
  if (btn) applyLang(btn.dataset.lang);
});

/* ── PARTICLES ────────────────────────────────────── */
const particleContainer = document.getElementById('particles');
if (particleContainer) {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${Math.random() * 3 + 1}px;
        height: ${Math.random() * 3 + 1}px;
        animation-duration: ${Math.random() * 14 + 8}s;
        animation-delay: ${Math.random() * 12}s;
        background: ${['#e0ff4f','#5af0c4','#ff6b6b','#ffffff'][Math.floor(Math.random() * 4)]};
      `;
      particleContainer.appendChild(p);
    }
}

/* ── EXAMPLE PLAYERS (RANDOMIZADOS) ───────────────── */
const UI_EXAMPLES = [
  { emoji: '⚽', name: 'Lionel Messi',              sport: 'Fútbol'       },
  { emoji: '🏀', name: 'LeBron James',              sport: 'Baloncesto'  },
  { emoji: '🚴', name: 'Tadej Pogačar',             sport: 'Ciclismo'    },
  { emoji: '🏎️', name: 'Max Verstappen',           sport: 'F1'          },
  { emoji: '🤸', name: 'Simone Biles',              sport: 'Gimnasia'    },
  { emoji: '🏈', name: 'Tom Brady',                 sport: 'NFL'         },
  { emoji: '🎾', name: 'Novak Djokovic',            sport: 'Tenis'       },
  { emoji: '⚽', name: 'Cristiano Ronaldo',         sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Cristian Carracedo',        sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Diego Maradona',            sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Kylian Mbappé',             sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Erling Haaland',            sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Luka Modrić',               sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Robert Lewandowski',        sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Karim Benzema',             sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Neymar Jr.',                sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Vinícius Jr.',              sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Jude Bellingham',           sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Vinicius Lopes',            sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Raphinha',                  sport: 'Fútbol'      },
  { emoji: '🏀', name: 'Stephen Curry',             sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Kevin Durant',              sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Giannis Antetokounmpo',     sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Nikola Jokić',              sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Joel Embiid',               sport: 'Baloncesto'  },
  { emoji: '🏈', name: 'Patrick Mahomes',           sport: 'NFL'         },
  { emoji: '🏈', name: 'Josh Allen',                sport: 'NFL'         },
  { emoji: '🏈', name: 'Travis Kelce',              sport: 'NFL'         },
  { emoji: '🏈', name: 'Jerry Rice',                sport: 'NFL'         },
  { emoji: '🏈', name: 'Jim Brown',                 sport: 'NFL'         },
  { emoji: '🎾', name: 'Rafael Nadal',              sport: 'Tenis'       },
  { emoji: '🎾', name: 'Roger Federer',             sport: 'Tenis'       },
  { emoji: '🎾', name: 'Serena Williams',           sport: 'Tenis'       },
  { emoji: '🎾', name: 'Iga Świątek',               sport: 'Tenis'       },
  { emoji: '🎾', name: 'Carlos Alcaraz',            sport: 'Tenis'       },
  { emoji: '🏌️', name: 'Tiger Woods',               sport: 'Golf'        },
  { emoji: '🏊', name: 'Michael Phelps',            sport: 'Natación'    },
  { emoji: '🏊', name: 'Katie Ledecky',             sport: 'Natación'    },
  { emoji: '🤸', name: 'Simone Biles',              sport: 'Gimnasia'    },
  { emoji: '🏃', name: 'Usain Bolt',                sport: 'Atletismo'   },
  { emoji: '🏃', name: 'Mo Farah',                  sport: 'Atletismo'   },
  { emoji: '🏀', name: 'Kobe Bryant',               sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Michael Jordan',            sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Magic Johnson',             sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Pau Gasol',                 sport: 'Baloncesto'  },
  { emoji: '🏀', name: 'Tim Duncan',                sport: 'Baloncesto'  },
  { emoji: '⚽', name: 'Lionel Messi',              sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Cristiano Ronaldo',         sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Luka Modrić',               sport: 'Fútbol'      },
  { emoji: '⚽', name: 'Robert Lewandowski',        sport: 'Fútbol'      }
];

// Función para mezclar el array (Shuffle)
function shuffleArray(array) {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

function buildExamples() {
  const row = document.getElementById('examplesRow');
  if (!row) return;
  row.innerHTML = '';
  
  // Mezclamos y cogemos 6 diferentes cada vez
  const randomSelection = shuffleArray(UI_EXAMPLES).slice(0, 6);
  
  randomSelection.forEach(ex => {
    const chip = document.createElement('button');
    chip.className = 'example-chip';
    chip.innerHTML = `<span>${ex.emoji}</span>${ex.name}`;
    chip.addEventListener('click', () => {
      document.getElementById('searchInput').value = ex.name;
      if (typeof window.searchPlayer === 'function') window.searchPlayer(ex.name);
    });
    row.appendChild(chip);
  });
}

// Ejecutar al cargar
buildExamples();

// Botón de Jugador Aleatorio (usa toda la lista)
document.getElementById('randomBtn').addEventListener('click', () => {
  const randomSelection = shuffleArray(UI_EXAMPLES).slice(0, 50);
  const pick = randomSelection[0]; // elige uno de esos 6 aleatorios

  document.getElementById('searchInput').value = pick.name;
  if (typeof window.searchPlayer === 'function') window.searchPlayer(pick.name);
});

/* ── LOGO → HOME ──────────────────────────────────── */
document.getElementById('logoHome').addEventListener('click', () => {
  document.getElementById('playerPage').classList.add('hidden');
  document.getElementById('searchWrapper').classList.remove('hidden');
  // Opcional: refrescar ejemplos al volver a casa
  buildExamples();
});