const API_KEY = "bd5e378503939ddaee76f12ad7a97608";

const CITIES = ["Tokyo","New York","London","Paris","Sydney","Mumbai","Dubai","Singapore","Cairo","Toronto"];

const POKEMON_MAP = {
  Clear: {
    name:"Pikachu", type:"Electric", emoji:"⚡",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    cry:"Pika pika!",
    desc:"Sunny skies! Pikachu charges up in the bright sunlight.",
    typeColor:"#F9BF3B", textColor:"#7B5E00",
    bg:"linear-gradient(135deg,#FFF9C4 0%,#FFE082 50%,#FFD54F 100%)"
  },
  Rain: {
    name:"Vaporeon", type:"Water", emoji:"💧",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png",
    cry:"Vaporeon!",
    desc:"Rainy weather! Vaporeon dances joyfully in the droplets.",
    typeColor:"#2E86C1", textColor:"#1A5276",
    bg:"linear-gradient(135deg,#D6EAF8 0%,#AED6F1 50%,#85C1E9 100%)"
  },
  Drizzle: {
    name:"Squirtle", type:"Water", emoji:"🌧️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
    cry:"Squirtle!",
    desc:"Light drizzle! Squirtle enjoys the gentle patter of rain.",
    typeColor:"#2874A6", textColor:"#1B4F72",
    bg:"linear-gradient(135deg,#EBF5FB 0%,#D6EAF8 50%,#AED6F1 100%)"
  },
  Thunderstorm: {
    name:"Raichu", type:"Electric", emoji:"⛈️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/26.png",
    cry:"Raichu!",
    desc:"Thunderstorm alert! Raichu crackles with fierce electric energy.",
    typeColor:"#D68910", textColor:"#784212",
    bg:"linear-gradient(135deg,#FDFEFE 0%,#D5D8DC 50%,#808B96 100%)"
  },
  Snow: {
    name:"Lapras", type:"Ice", emoji:"❄️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png",
    cry:"Lapras!",
    desc:"Snowy day! Lapras glides gracefully across the frosty plains.",
    typeColor:"#1A8DCC", textColor:"#154360",
    bg:"linear-gradient(135deg,#EBF5FB 0%,#D6EAF8 50%,#AED6F1 100%)"
  },
  Clouds: {
    name:"Pidgeot", type:"Flying", emoji:"☁️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/18.png",
    cry:"Pidgeot!",
    desc:"Cloudy skies! Pidgeot soars majestically through the overcast.",
    typeColor:"#616A6B", textColor:"#2C3E50",
    bg:"linear-gradient(135deg,#F2F3F4 0%,#D5D8DC 50%,#BDC3C7 100%)"
  },
  Mist: {
    name:"Gengar", type:"Ghost", emoji:"🌫️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png",
    cry:"Gengar!",
    desc:"Misty atmosphere! Gengar lurks eerily in the shrouded air.",
    typeColor:"#6C3483", textColor:"#4A235A",
    bg:"linear-gradient(135deg,#E8DAEF 0%,#D2B4DE 50%,#A569BD 100%)"
  },
  Fog: {
    name:"Haunter", type:"Ghost", emoji:"🌁",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/93.png",
    cry:"Haunter!",
    desc:"Dense fog! Haunter drifts silently through the thick mist.",
    typeColor:"#7D3C98", textColor:"#512E5F",
    bg:"linear-gradient(135deg,#EDE7F6 0%,#CE93D8 50%,#AB47BC 100%)"
  },
  Haze: {
    name:"Misdreavus", type:"Ghost", emoji:"🌁",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/200.png",
    cry:"Misdreavus!",
    desc:"Hazy skies! Misdreavus drifts dreamily through the murky air.",
    typeColor:"#7D3C98", textColor:"#512E5F",
    bg:"linear-gradient(135deg,#EDE7F6 0%,#CE93D8 50%,#AB47BC 100%)"
  },
  Smoke: {
    name:"Koffing", type:"Poison", emoji:"💨",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/109.png",
    cry:"Koffing!",
    desc:"Smoky air! Koffing floats through polluted skies contentedly.",
    typeColor:"#6C3483", textColor:"#4A235A",
    bg:"linear-gradient(135deg,#D7DBDD 0%,#BDC3C7 50%,#ABB2B9 100%)"
  },
  Dust: {
    name:"Flygon", type:"Dragon", emoji:"🌪️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
    cry:"Flygon!",
    desc:"Dusty winds! Flygon whips up powerful desert sandstorms.",
    typeColor:"#1E8449", textColor:"#145A32",
    bg:"linear-gradient(135deg,#FDEBD0 0%,#FAD7A0 50%,#F0B27A 100%)"
  },
  Sand: {
    name:"Flygon", type:"Dragon", emoji:"🌪️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/330.png",
    cry:"Flygon!",
    desc:"Sandstorm! Flygon emerges from the swirling desert winds.",
    typeColor:"#D68910", textColor:"#784212",
    bg:"linear-gradient(135deg,#FDEBD0 0%,#FAD7A0 50%,#F0B27A 100%)"
  },
  Ash: {
    name:"Charizard", type:"Fire", emoji:"🌋",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
    cry:"Charizard!",
    desc:"Volcanic ash! Charizard erupts with scorching fiery power.",
    typeColor:"#C0392B", textColor:"#7B241C",
    bg:"linear-gradient(135deg,#FDEDEC 0%,#F1948A 50%,#E74C3C 100%)"
  },
  Squall: {
    name:"Lugia", type:"Flying", emoji:"🌊",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/249.png",
    cry:"Lugia!",
    desc:"Squall incoming! Lugia commands the turbulent ocean winds.",
    typeColor:"#2874A6", textColor:"#1B4F72",
    bg:"linear-gradient(135deg,#D6EAF8 0%,#AED6F1 50%,#5DADE2 100%)"
  },
  Tornado: {
    name:"Rayquaza", type:"Dragon", emoji:"🌪️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png",
    cry:"Rayquaza!",
    desc:"Tornado warning! Rayquaza descends from the sky with terrifying force.",
    typeColor:"#1D8348", textColor:"#0B5345",
    bg:"linear-gradient(135deg,#D5F5E3 0%,#A9DFBF 50%,#52BE80 100%)"
  },
  Hot: {
    name:"Charizard", type:"Fire", emoji:"🔥",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
    cry:"Charizard!",
    desc:"Scorching heat! Charizard blazes triumphantly under the intense sun.",
    typeColor:"#C0392B", textColor:"#7B241C",
    bg:"linear-gradient(135deg,#FDEDEC 0%,#F1948A 50%,#E74C3C 100%)"
  },
  Default: {
    name:"Eevee", type:"Normal", emoji:"🌤️",
    sprite:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
    cry:"Eevee!",
    desc:"Mild conditions! Eevee happily enjoys this pleasant weather.",
    typeColor:"#808B96", textColor:"#2C3E50",
    bg:"linear-gradient(135deg,#F9F9F9 0%,#E8E8E8 50%,#D0D0D0 100%)"
  }
};

function getPokemon(main, temp) {
  if (temp > 35) return POKEMON_MAP.Hot;
  return POKEMON_MAP[main] || POKEMON_MAP.Default;
}

function windDir(deg) {
  return ["N","NE","E","SE","S","SW","W","NW"][Math.round(deg/45)%8];
}

// Build chips
const chipsEl = document.getElementById('chips');
CITIES.forEach(c => {
  const btn = document.createElement('button');
  btn.className = 'chip';
  btn.textContent = c;
  btn.onclick = () => { document.getElementById('city-input').value = c; doSearch(); };
  chipsEl.appendChild(btn);
});

// Enter key
document.getElementById('city-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') doSearch();
});

function show(id) {
  ['loading','error-card','weather-card','intro'].forEach(i => {
    const el = document.getElementById(i);
    if (i === 'weather-card') {
      el.classList.remove('show');
      el.style.display = 'none';
    } else {
      el.style.display = 'none';
    }
  });
  const target = document.getElementById(id);
  if (id === 'weather-card') {
    target.style.display = 'block';
    requestAnimationFrame(() => target.classList.add('show'));
  } else {
    target.style.display = 'block';
  }
}

async function doSearch() {
  const city = document.getElementById('city-input').value.trim();
  if (!city) return;

  show('loading');

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'City not found');
    }
    const d = await res.json();
    renderWeather(d);
  } catch(err) {
    document.getElementById('error-msg').textContent =
      err.message === 'city not found' ? 'City not found! Try another location.' : err.message;
    show('error-card');
  }
}

function renderWeather(d) {
  const poke = getPokemon(d.weather[0].main, d.main.temp);

  // Background
  document.body.style.setProperty('--bg', poke.bg);
  document.body.style.setProperty('--type-color', poke.typeColor);
  updateParticles(poke.typeColor);

  // Location
  document.getElementById('country-label').textContent = `📍 ${d.sys.country}`;
  document.getElementById('city-label').textContent = d.name;

  // Type badge
  const badge = document.getElementById('type-badge');
  badge.textContent = `${poke.emoji} ${poke.type}`;
  badge.style.background = poke.typeColor + '22';
  badge.style.color = poke.typeColor;

  // Sprite
  document.getElementById('poke-sprite').src = poke.sprite;
  document.getElementById('poke-sprite').alt = poke.name;

  // Cry
  document.getElementById('cry-bubble').textContent = poke.cry;

  // Temp
  document.getElementById('temp-val').textContent = `${Math.round(d.main.temp)}°`;
  document.getElementById('temp-val').style.color = poke.typeColor;

  // Feels like
  document.getElementById('feels-like').textContent = `Feels like ${Math.round(d.main.feels_like)}°C`;

  // Desc pill
  document.getElementById('desc-pill').textContent = `${poke.name} says: ${d.weather[0].description}`;
  document.getElementById('desc-pill').style.color = poke.textColor;

  // Dex blurb
  const blurb = document.getElementById('dex-blurb');
  blurb.textContent = `🏷️ ${poke.name} — ${poke.desc}`;
  blurb.style.background = poke.typeColor + '18';
  blurb.style.color = poke.textColor;
  blurb.style.borderLeftColor = poke.typeColor;

  // Stats
  document.getElementById('s-humidity').textContent = `${d.main.humidity}%`;
  document.getElementById('s-wind').textContent = `${Math.round(d.wind.speed)}m/s`;
  document.getElementById('s-max').textContent = `${Math.round(d.main.temp_max)}°`;
  document.getElementById('s-min').textContent = `${Math.round(d.main.temp_min)}°`;
  document.getElementById('s-pressure').textContent = `${d.main.pressure}`;
  document.getElementById('s-vis').textContent = d.visibility ? `${(d.visibility/1000).toFixed(1)}km` : 'N/A';

  // Color stat values
  document.querySelectorAll('.stat-val').forEach(el => el.style.color = poke.typeColor);

  // Pokédex rows
  document.getElementById('d-poke').textContent = poke.name;
  document.getElementById('d-type').textContent = poke.type;
  document.getElementById('d-cond').textContent = d.weather[0].main;
  document.getElementById('d-wind').textContent = d.wind.deg !== undefined ? windDir(d.wind.deg) : 'N/A';
  document.getElementById('d-cloud').textContent = d.clouds ? `${d.clouds.all}%` : 'N/A';
  document.getElementById('d-updated').textContent = new Date(d.dt*1000).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});

  show('weather-card');
}

/* ── Background particle canvas ── */
let particles = [];
let particleColor = '#F9BF3B';
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function updateParticles(color) {
  particleColor = color;
  particles = Array.from({length:28}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 2,
    vx: (Math.random()-0.5)*0.5,
    vy: (Math.random()-0.5)*0.5,
    alpha: Math.random()*0.5+0.2
  }));
}
updateParticles('#F9BF3B');

function animateParticles() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = particleColor + Math.floor(p.alpha*255).toString(16).padStart(2,'0');
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();
