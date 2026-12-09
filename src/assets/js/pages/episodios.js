// Guía de episodios: filtros, buscador y televisor retro que reproduce el vídeo de Facebook
(function () {
  // --- Filtros y buscador ---
  const rows = [...document.querySelectorAll('.episode-row')];
  const buttons = document.querySelectorAll('.filter-btn');
  const search = document.getElementById('epSearch');
  let filter = 'all';
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  rows.forEach((r) => (r.dataset.text = norm(r.textContent)));
  const apply = () => {
    const q = norm(search.value.trim());
    rows.forEach((r) => {
      const ok = (filter === 'all' || r.dataset.category === filter) && (!q || r.dataset.text.includes(q));
      r.hidden = !ok;
    });
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    buttons.forEach((o) => o.classList.remove('active'));
    b.classList.add('active');
    filter = b.dataset.filter;
    apply();
  }));
  search.addEventListener('input', apply);

  // --- Televisor ---
  const screen = document.getElementById('tvScreen');
  const canvas = document.getElementById('tvStaticCanvas');
  const ctx = canvas.getContext('2d');
  const flash = document.getElementById('crtFlash');
  const led = document.getElementById('tvChannelLed');
  const powerBtn = document.getElementById('tvPowerBtn');
  const powerLed = document.getElementById('tvPowerLed');
  const info = document.getElementById('tvActiveEpisodeInfo');
  const infoTitle = document.getElementById('tvActiveTitle');
  const infoDesc = document.getElementById('tvActiveDesc');
  const fbLink = document.getElementById('tvFbLink');
  const playable = rows.filter((r) => r.querySelector('.fb-episode-btn'));
  let on = false;
  let current = null;
  let noise = null;

  const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
  const drawNoise = () => {
    const img = ctx.createImageData(canvas.width, canvas.height);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  };
  const startNoise = () => { stopNoise(); canvas.hidden = false; resize(); noise = setInterval(drawNoise, 60); };
  const stopNoise = () => { clearInterval(noise); noise = null; canvas.hidden = true; };
  const doFlash = () => { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); };

  const power = (state) => {
    on = state;
    powerBtn.classList.toggle('tv-on', on);
    powerLed.classList.toggle('active', on);
    led.classList.toggle('off', !on);
    led.textContent = on ? 'CH --' : 'OFF';
    if (on) { doFlash(); startNoise(); } else { stopNoise(); screen.innerHTML = ''; info.hidden = true; current = null; }
  };
  powerBtn.addEventListener('click', () => power(!on));

  const play = (num) => {
    const row = document.getElementById(`episodio-${num}`);
    const btn = row && row.querySelector('.fb-episode-btn');
    if (!btn) return;
    if (!on) power(true);
    current = num;
    led.textContent = `CH ${String(num).padStart(3, '0')}`;
    screen.innerHTML = '';
    startNoise();
    const url = btn.dataset.url;
    setTimeout(() => {
      if (!on || current !== num) return;
      stopNoise();
      // Facebook no deja insertar estos vídeos en otras webs: la tele muestra la carta de ajuste y un botón para verlo allí
      const card = document.createElement('div');
      card.className = 'tv-card';
      card.innerHTML = '<div class="tv-bars" aria-hidden="true"></div><p class="tv-card-ch"></p><p class="tv-card-title"></p><a class="tv-card-btn" target="_blank" rel="noopener">▶ Ver en Facebook</a>';
      card.querySelector('.tv-card-ch').textContent = 'CANAL ' + String(num).padStart(3, '0');
      card.querySelector('.tv-card-title').textContent = row.querySelector('.ep-title').textContent;
      card.querySelector('.tv-card-btn').href = url;
      screen.appendChild(card);
    }, 700);
    infoTitle.textContent = `Episodio ${num}: ${row.querySelector('.ep-title').textContent}`;
    infoDesc.textContent = row.querySelector('.ep-summary').textContent;
    fbLink.href = url;
    info.hidden = false;
    history.replaceState(null, '', `#episodio-${num}`);
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.fb-episode-btn');
    if (!btn) return;
    document.querySelector('.video-player-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    play(Number(btn.dataset.episode));
  });
  const step = (d) => {
    const nums = playable.map((r) => Number(r.querySelector('.fb-episode-btn').dataset.episode));
    const i = current ? nums.indexOf(current) : -1;
    play(nums[(i + d + nums.length) % nums.length]);
  };
  document.getElementById('tvPrev').addEventListener('click', () => step(-1));
  document.getElementById('tvNext').addEventListener('click', () => step(1));
  window.addEventListener('resize', () => { if (noise) resize(); });
})();
