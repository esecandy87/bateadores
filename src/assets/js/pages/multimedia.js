// === Walkman: muestra el álbum elegido y su reproductor de Spotify ===
(function () {
  const select = document.getElementById('albumSelect');
  if (!select) return;
  const panels = document.querySelectorAll('.album-panel');
  const slot = document.getElementById('spotifySlot');
  const label = document.getElementById('cassetteAlbum');
  const track = document.getElementById('cassetteTrack');
  const reels = document.querySelectorAll('.cassette-reel');

  const show = (slug) => {
    let panel = null;
    panels.forEach((p) => { const on = p.dataset.slug === slug; p.hidden = !on; if (on) panel = p; });
    if (!panel) return;
    label.textContent = panel.dataset.title.toUpperCase().slice(0, 28);
    const own = panel.dataset.spotify;
    const alt = panel.dataset.spotifyAlt;
    const id = own || alt;
    slot.innerHTML = '';
    if (id) {
      track.textContent = own ? 'Escúchalo en Spotify' : 'Sus canciones, en una recopilación oficial';
      const iframe = document.createElement('iframe');
      iframe.src = `https://open.spotify.com/embed/album/${id}?utm_source=generator&theme=0`;
      iframe.title = `Reproductor de Spotify: ${panel.dataset.title}`;
      iframe.loading = 'lazy';
      iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      slot.appendChild(iframe);
      reels.forEach((r) => r.classList.add('spinning'));
    } else {
      track.textContent = 'Cinta sin reproductor: solo lista de pistas';
      reels.forEach((r) => r.classList.remove('spinning'));
      const p = document.createElement('p');
      p.className = 'spotify-missing';
      p.textContent = 'Este disco no está disponible en plataformas oficiales.';
      slot.appendChild(p);
    }
    if (history.replaceState) history.replaceState(null, '', `#album-${slug}`);
  };

  select.addEventListener('change', () => show(select.value));
  const fromHash = location.hash.startsWith('#album-') ? location.hash.slice(7) : null;
  if (fromHash && [...select.options].some((o) => o.value === fromHash)) select.value = fromHash;
  show(select.value);
})();
