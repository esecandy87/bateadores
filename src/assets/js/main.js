// Scripts comunes a toda la web
(function () {
  const API = '/api';

  // === 1. NAVEGACIÓN: menú móvil y desplegables ===
  const toggle = document.getElementById('mobileNavToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('active');
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  const groups = document.querySelectorAll('.nav-group');
  groups.forEach((g) => {
    const btn = g.querySelector('.nav-group-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !g.classList.contains('open');
      groups.forEach((o) => { o.classList.remove('open'); o.querySelector('.nav-group-btn').setAttribute('aria-expanded', 'false'); });
      g.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', () => groups.forEach((g) => g.classList.remove('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') groups.forEach((g) => g.classList.remove('open')); });

  // === 2. CONTADOR DE VISITAS (cuentakilómetros) ===
  // Cuenta una visita por navegador y día; el número se guarda en el servidor (api/contador.php).
  const counterEls = document.querySelectorAll('[data-counter]');
  const signEls = document.querySelectorAll('[data-signatures]');
  const pad = (n) => String(n).padStart(6, '0');
  if (counterEls.length) {
    const today = new Date().toISOString().slice(0, 10);
    const counted = localStorage.getItem('bateadores_visita') === today;
    fetch(`${API}/contador${counted ? "" : "?sumar=1"}`, { method: counted ? 'GET' : 'POST' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        localStorage.setItem('bateadores_visita', today);
        counterEls.forEach((el) => (el.textContent = pad(d.visitas)));
        signEls.forEach((el) => (el.textContent = pad(d.firmas ?? 0)));
      })
      .catch(() => {
        counterEls.forEach((el) => { el.textContent = '------'; el.title = 'Contador no disponible en esta vista previa'; });
      });
  }

  // === 3. PERSONAJES: ficha ampliada ===
  const charCards = document.querySelectorAll('.char-card');
  const charModal = document.getElementById('charModal');
  if (charCards.length && charModal) {
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalRole = document.getElementById('modalRole');
    const modalDesc = document.getElementById('modalDesc');
    const modalStats = document.getElementById('modalStats');
    const modalClose = document.getElementById('modalClose');
    let lastFocus = null;
    const close = () => { charModal.classList.remove('active'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };

    charCards.forEach((card) => {
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      const open = () => {
        lastFocus = card;
        modalTitle.textContent = card.dataset.name;
        modalRole.textContent = card.dataset.role;
        modalDesc.textContent = card.dataset.desc;
        const img = card.querySelector('.char-img-container');
        if (img) modalImage.innerHTML = img.innerHTML;
        modalStats.innerHTML = '';
        (card.dataset.stats || '').split('|').forEach((stat) => {
          const [name, value] = stat.split(':').map((s) => s && s.trim());
          if (!name || !value) return;
          const row = document.createElement('div');
          row.className = 'stat-row';
          row.innerHTML = '<span class="stat-name"></span><div class="stat-bar-container"><div class="stat-bar"></div></div><span class="stat-val"></span>';
          row.querySelector('.stat-name').textContent = name;
          row.querySelector('.stat-bar').style.width = `${parseInt(value, 10)}%`;
          row.querySelector('.stat-val').textContent = `${parseInt(value, 10)}/100`;
          modalStats.appendChild(row);
        });
        charModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus();
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    if (modalClose) modalClose.addEventListener('click', close);
    charModal.addEventListener('click', (e) => { if (e.target === charModal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && charModal.classList.contains('active')) close(); });
  }

  // === 4. LIBRO DE VISITAS (cafetería) ===
  const messagesList = document.getElementById('messagesList');
  const guestbookForm = document.getElementById('guestbookForm');
  if (messagesList) {
    const characters = [
      { name: 'Punch (パンチ)', text: '¡Guau! (Traducción: quiero más melon soda y una siesta al sol).', date: '1985-04-12' },
      { name: 'Bárbara Ochoa (Minami Asakura)', text: '¡Bienvenidos al Viento del Sur! Espero que os gusten el café y los bollos de mi padre. ¡Ánimo al equipo en el próximo partido!', date: '1985-05-20' },
      { name: 'Carlos Alvarado (Tatsuya Uesugi)', text: 'Bárbara, ¿me pones unos espaguetis? Apúntalo en la cuenta de César...', date: '1985-06-15' },
      { name: 'César Alvarado (Kazuya Uesugi)', text: 'Carlos, entrena más duro, que el entrenador está mirando. Bárbara, el café está delicioso, como siempre.', date: '1985-06-16' },
      { name: 'Darío Olariza (Kōtarō Matsudaira)', text: '¡Hoy toca doble sesión de bateo! Traed mucha agua, que hará calor.', date: '1986-07-02' },
    ];
    const status = document.getElementById('guestbookStatus');
    const setStatus = (t) => { if (status) status.textContent = t; };

    const render = (messages) => {
      messagesList.innerHTML = '';
      messages.forEach((msg) => {
        const item = document.createElement('article');
        item.className = 'guestbook-item' + (msg.character ? ' official' : '');
        const head = document.createElement('div');
        head.className = 'guestbook-item-header';
        const name = document.createElement('span');
        name.className = 'guestbook-name';
        name.textContent = msg.name;
        if (msg.character) {
          const b = document.createElement('span');
          b.className = 'guest-badge';
          b.textContent = 'Personaje';
          name.append(' ', b);
        }
        const date = document.createElement('time');
        date.className = 'guestbook-date';
        date.dateTime = msg.date;
        date.textContent = new Date(msg.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
        head.append(name, date);
        const text = document.createElement('p');
        text.className = 'guestbook-text';
        text.textContent = msg.text;
        item.append(head, text);
        messagesList.appendChild(item);
      });
    };
    const withCharacters = (list) => [...list, ...characters.map((c) => ({ ...c, character: true })).reverse()];

    let online = false;
    fetch(`${API}/libro`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { online = true; render(withCharacters(d.mensajes)); })
      .catch(() => {
        render(withCharacters([]));
        setStatus('El libro de visitas necesita el servidor de la web (PHP). En esta vista previa solo se ven los mensajes de los personajes.');
      });

    if (guestbookForm) {
      guestbookForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(guestbookForm);
        if (!String(fd.get('nombre')).trim() || !String(fd.get('mensaje')).trim()) return;
        if (!online) { setStatus('Ahora mismo no se pueden guardar firmas: el servidor no responde.'); return; }
        const btn = guestbookForm.querySelector('button[type=submit]');
        btn.disabled = true;
        setStatus('Enviando tu firma...');
        fetch(`${API}/libro`, { method: 'POST', body: fd })
          .then((r) => r.json().then((d) => (r.ok ? d : Promise.reject(d))))
          .then((d) => {
            render(withCharacters(d.mensajes));
            guestbookForm.reset();
            setStatus('¡Gracias por firmar en el libro de la Minami-kaze!');
          })
          .catch((err) => setStatus((err && err.error) || 'No se pudo guardar la firma. Inténtalo más tarde.'))
          .finally(() => { btn.disabled = false; });
      });
    }
  }
})();

// === 5. REPRODUCTORES BAJO DEMANDA (Spotify / Facebook) ===
// Un botón con data-embed="spotify:track:ID", "youtube:ID" o "facebook:URL" carga el reproductor solo al pulsarlo.
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-embed]');
  if (!btn) return;
  const [kind, ...rest] = btn.dataset.embed.split(':');
  const value = rest.join(':');
  const iframe = document.createElement('iframe');
  iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  iframe.loading = 'lazy';
  iframe.title = btn.dataset.title || 'Reproductor';
  if (kind === 'spotify') {
    const [type, id] = value.split(':');
    iframe.src = `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
    iframe.className = 'embed-spotify';
  } else if (kind === 'youtube') {
    // youtube-nocookie: YouTube no pone cookies hasta que el visitante pulsa reproducir
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(value)}?autoplay=1&rel=0`;
    iframe.className = 'embed-video';
    iframe.allowFullscreen = true;
  } else if (kind === 'facebook') {
    iframe.src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(value)}&show_text=false`;
    iframe.className = 'embed-video';
    iframe.allowFullscreen = true;
  }
  btn.replaceWith(iframe);
});
