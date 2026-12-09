// js/comics-reader.js

// Sinopsis oficiales de los 26 tomos de Touch
window.volumeSummaries = {
  1: "Tatsuya y Kazuya son hermanos gemelos muy distintos: Kazuya es el as ejemplar del equipo de béisbol y estudiante modelo, mientras que Tatsuya es perezoso pero esconde un talento físico innato. Ambos crecieron junto a Minami Asakura, su vecina, de quien están enamorados. Kazuya promete llevar a Minami al torneo nacional de Koshien.",
  2: "El equipo de béisbol de la secundaria Meisei comienza a prepararse. Tatsuya muestra destellos de su velocidad de lanzamiento jugando en partidos informales, pero prefiere no competir con su hermano. Minami se une como mánager del equipo, apoyando activamente el sueño de Koshien.",
  3: "Los chicos ingresan al Instituto Meisei. Kazuya se convierte de inmediato en el lanzador titular y estrella del equipo de preparatoria. Tatsuya decide unirse al club de boxeo para evitar competir en el béisbol, mientras Minami equilibra su rol de mánager y gimnasta rítmica.",
  4: "Se inicia el torneo de verano y Meisei avanza con Kazuya en el montículo. Tatsuya progresa rápidamente en el boxeo gracias a su agilidad natural, aunque sigue atento al béisbol. La presión sobre Kazuya aumenta a medida que se enfrentan a rivales más fuertes.",
  5: "Kazuya brilla con lanzamientos perfectos en el campeonato, pero su brazo comienza a dar muestras de fatiga por el sobreesfuerzo constante. Minami se preocupa por su salud, mientras Tatsuya observa la inmensa carga y responsabilidad que lleva su hermano sobre los hombros.",
  6: "Aparece Akio Nitta, el temible cuarto bateador del Instituto Sumi y gran rival de Kazuya. Comienza un intenso duelo táctico y psicológico entre ambos equipos por el pase a la final prefectural, mientras las tensiones románticas entre los tres protagonistas se intensifican.",
  7: "La tragedia golpea al Instituto Meisei. El día de la gran final prefectural, Kazuya sufre un trágico accidente de tráfico al salvar a un niño y fallece. Meisei pierde la final sin su as, dejando a Tatsuya y Minami sumidos en un inmenso dolor y con la promesa de Koshien rota.",
  8: "Tras la dolorosa pérdida de Kazuya, el club de béisbol queda desolado. Tatsuya decide colgar los guantes de boxeo e ingresar al equipo de béisbol para heredar el número 1 de su hermano, a pesar de la tristeza del equipo y el resentimiento inicial del receptor titular Koutaro.",
  9: "Tatsuya comienza su duro entrenamiento para adaptarse al montículo. Aunque posee una velocidad de lanzamiento devastadora, carece del control y la precisión de Kazuya. Koutaro empieza a ver el esfuerzo sincero de Tatsuya y acepta recibir sus lanzamientos.",
  10: "Tatsuya debuta como lanzador en partidos de práctica, sorprendiendo a todos por su velocidad bruta pero sufriendo con el descontrol. Minami lo apoya incondicionalmente, mientras Tatsuya lucha por encontrar su propio estilo de juego sin imitar la sombra de su hermano.",
  11: "Comienza el nuevo torneo y Meisei avanza liderado por Tatsuya. Akio Nitta observa con respeto y rivalidad el crecimiento de Tatsuya. Nitta reta a Tatsuya a un duelo directo en el plato, reconociendo en él a un digno y peligroso sucesor de Kazuya.",
  12: "Las habilidades de Tatsuya como lanzador de Meisei se consolidan, pero el equipo cae eliminado en las rondas clasificatorias. Tatsuya comprende la diferencia entre el talento bruto y la madurez táctica en el béisbol escolar de alto nivel.",
  13: "Minami destaca a nivel nacional en gimnasia rítmica, atrayendo la atención de los medios y creando cierta distancia física con Tatsuya. Yuka Nitta, la hermana menor de Akio, ingresa a Meisei como mánager asistente y muestra un interés travieso y directo por Tatsuya.",
  14: "Comienza el segundo año escolar para Tatsuya y Minami. El equipo de Meisei entrena duro bajo la supervisión del director, pero el club se prepara para recibir a un nuevo y misterioso entrenador que cambiará el destino y la disciplina del equipo.",
  15: "El entrenador Nishio cae enfermo y es sustituido temporalmente por Eijiro Kashiwaba. Kashiwaba impone de inmediato un régimen de entrenamiento tiránico, cruel y violento que lleva a los jugadores al límite del colapso físico y mental.",
  16: "Tatsuya y sus compañeros sufren bajo la implacable tiranía de Kashiwaba. Varios jugadores abandonan el club, pero Tatsuya decide resistir y liderar al resto para proteger el club, intuyendo que Kashiwaba oculta un profundo rencor del pasado.",
  17: "Se revela la historia familiar de Kashiwaba: su hermano mayor fue la estrella de Meisei mientras que él fue marginado y difamado, lo que generó su odio hacia el béisbol del instituto. Meisei avanza en el torneo de verano a pesar de la hostilidad del entrenador.",
  18: "Kashiwaba sigue entrenando al equipo con crueldad, buscando autodestruirlo, pero el equipo responde ganando partidos difíciles gracias a su increíble resistencia. Tatsuya afina su control de lanzamiento y domina a bateadores potentes.",
  19: "Meisei llega a las rondas finales del torneo de clasificación. La relación entre Tatsuya y Minami se vuelve más íntima pero cargada de melancolía por el recuerdo de Kazuya. El duelo final contra Sumi y Akio Nitta se aproxima en el horizonte.",
  20: "Tatsuya y Koutaro perfeccionan su química en el campo. Kashiwaba sufre problemas de visión debido a una antigua lesión, pero se niega a dejar el banquillo. El equipo se une para demostrarle que el béisbol puede ser limpio y noble.",
  21: "Comienzan los cuartos de final del torneo de verano. Tatsuya lanza de forma espectacular, demostrando que ya no es una sombra de su hermano menor, sino el verdadero as de Meisei. La expectación ante la final prefectural es máxima.",
  22: "En una semifinal sumamente reñida, Meisei se impone gracias al bateo oportuno de Tatsuya y la excelente defensa del equipo. Kashiwaba comienza a cambiar de actitud, conmovido por la lealtad y el esfuerzo desinteresado de sus jugadores.",
  23: "Llega el día de la gran final prefectural entre Meisei y el Instituto Sumi de Akio Nitta. Kashiwaba dirige al equipo con una estrategia brillante y justa por primera vez, reconciliándose con su propio pasado y con su hermano.",
  24: "La final es un enfrentamiento épico entrada tras entrada. Tatsuya lanza a su máxima velocidad histórica contra la demoledora fuerza de bateo de Nitta. Ninguno de los dos equipos da el brazo a torcer en un partido legendario.",
  25: "En las entradas finales del encuentro, Tatsuya realiza el lanzamiento definitivo para ponchar a Nitta, asegurando la victoria de Meisei y la clasificación para el torneo nacional de Koshien. La promesa hecha a Kazuya y Minami se cumple por fin.",
  26: "Con el billete a Koshien asegurado, Tatsuya declara abiertamente su amor a Minami con la famosa frase: \"Tatsuya ama a Asakura Minami, más que a nadie en este mundo\". El manga concluye cerrando un inolvidable ciclo de juventud, béisbol y amor."
};

// Estado de la aplicación del lector
let currentVolume = 1;
let currentPageIndex = 0;
let currentLanguage = 'en'; // 'en' por defecto, o 'es'
let volumePages = [];
let zoomLevel = 'fit'; // 'fit' o 'zoom'

document.addEventListener('DOMContentLoaded', () => {
  // Elementos del DOM
  const volumeSelect = document.getElementById('volumeSelect');
  const langSelects = document.getElementsByName('readerLang');
  const innerLangSelects = document.getElementsByName('innerReaderLang');
  const readerView = document.getElementById('readerView');
  const volumeInfoView = document.getElementById('volumeInfoView');
  
  // Elementos de la Ficha Informativa
  const infoTitle = document.getElementById('infoTitle');
  const infoCover = document.getElementById('infoCover');
  const infoSummary = document.getElementById('infoSummary');
  const btnStartReading = document.getElementById('btnStartReading');
  
  // Elementos del Visor
  const readerImage = document.getElementById('readerImage');
  const readerSpinner = document.getElementById('readerSpinner');
  const btnPrevPage = document.getElementById('btnPrevPage');
  const btnNextPage = document.getElementById('btnNextPage');
  const btnFirstPage = document.getElementById('btnFirstPage');
  const btnLastPage = document.getElementById('btnLastPage');
  const pageCounter = document.getElementById('pageCounter');
  const pageSlider = document.getElementById('pageSlider');
  const btnToggleView = document.getElementById('btnToggleView');
  const btnZoom = document.getElementById('btnZoom');
  
  // Tarjetas de Volumen (Grid superior)
  const volCardsGrid = document.getElementById('volCardsGrid');

  // Inicializar Grid de Tomos
  if (volCardsGrid && window.comicsCovers) {
    volCardsGrid.innerHTML = '';
    for (const i of Object.keys(window.comicsCovers || {}).map(Number)) {
      const card = document.createElement('div');
      card.className = 'vol-card card';
      card.innerHTML = `
        <div class="vol-card-img">
          <img src="${window.comicsCovers[i]}" alt="Portada del tomo ${i} del manga Touch de Mitsuru Adachi" loading="lazy">
        </div>
        <div class="vol-card-body">
          <h3 class="vol-card-title">Tomo ${i}</h3>
          <p class="vol-card-snippet">${window.volumeSummaries[i].substring(0, 75)}...</p>
          <button class="btn btn-secondary btn-sm" style="width: 100%; font-size: 0.85rem;">Leer Tomo</button>
        </div>
      `;
      card.addEventListener('click', () => {
        selectVolume(i);
        // Scroll suave al visor
        document.getElementById('mangaReaderContainer').scrollIntoView({ behavior: 'smooth' });
      });
      volCardsGrid.appendChild(card);
    }
  }

  // Cargar lista en el combo dropdown
  if (volumeSelect) {
    volumeSelect.innerHTML = '';
    for (const i of Object.keys(window.comicsCovers || {}).map(Number)) {
      const option = document.createElement('option');
      option.value = i;
      option.textContent = `Tomo ${i} - Sinopsis y Lectura`;
      volumeSelect.appendChild(option);
    }
    
    volumeSelect.addEventListener('change', (e) => {
      selectVolume(parseInt(e.target.value));
    });
  }

  // Cambio de Idioma Externo
  langSelects.forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentLanguage = e.target.value;
      syncLangRadios(currentLanguage, 'innerReaderLang');
      loadVolumeData(currentVolume, currentPageIndex);
    });
  });

  // Cambio de Idioma Interno (Visor)
  innerLangSelects.forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentLanguage = e.target.value;
      syncLangRadios(currentLanguage, 'readerLang');
      loadVolumeData(currentVolume, currentPageIndex);
    });
  });

  // Botón "Comenzar a leer" en la ficha
  if (btnStartReading) {
    btnStartReading.addEventListener('click', () => {
      switchToReader(true);
    });
  }

  // Alternar vista Ficha / Lector
  if (btnToggleView) {
    btnToggleView.addEventListener('click', () => {
      const isShowingReader = !readerView.classList.contains('hidden');
      switchToReader(!isShowingReader);
    });
  }

  // Controles de Paginación
  if (btnPrevPage) btnPrevPage.addEventListener('click', prevPage);
  if (btnNextPage) btnNextPage.addEventListener('click', nextPage);
  if (btnFirstPage) btnFirstPage.addEventListener('click', firstPage);
  if (btnLastPage) btnLastPage.addEventListener('click', lastPage);

  // Deslizador de Página
  if (pageSlider) {
    pageSlider.addEventListener('input', (e) => {
      currentPageIndex = parseInt(e.target.value);
      showPage(currentPageIndex);
    });
  }

  // Control de Zoom
  if (btnZoom && readerImage) {
    btnZoom.addEventListener('click', () => {
      if (zoomLevel === 'fit') {
        zoomLevel = 'zoom';
        readerImage.classList.add('zoomed');
        btnZoom.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm-3-5h6v2h-6z"/>
          </svg> Ajustar`;
      } else {
        zoomLevel = 'fit';
        readerImage.classList.remove('zoomed');
        btnZoom.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm-3-2h6v2h-6z"/>
          </svg> Zoom`;
      }
    });
  }

  // Control de Pantalla Completa
  const btnFullscreen = document.getElementById('btnFullscreen');
  if (btnFullscreen && readerView) {
    btnFullscreen.addEventListener('click', () => {
      toggleFullscreen(readerView);
    });
  }

  // Navegación haciendo clic en las mitades de la imagen
  if (readerImage) {
    readerImage.addEventListener('click', (e) => {
      // Ignorar si está en zoom para permitir scroll
      if (zoomLevel === 'zoom') return;
      
      const rect = readerImage.getBoundingClientRect();
      const x = e.clientX - rect.left; // Posición de clic en la imagen
      const halfWidth = rect.width / 2;
      
      if (x > halfWidth) {
        nextPage();
      } else {
        prevPage();
      }
    });
    
    // Al cargar la imagen, esconder el spinner
    readerImage.addEventListener('load', () => {
      if (readerSpinner) readerSpinner.style.display = 'none';
      readerImage.style.opacity = '1';
    });
    
    readerImage.addEventListener('error', () => {
      if (readerSpinner) readerSpinner.style.display = 'none';
      console.error("Error al cargar la página:", readerImage.src);
    });
  }

  // Navegación por teclado
  document.addEventListener('keydown', (e) => {
    // Solo si el visor del lector está visible
    const readerView = document.getElementById('readerView');
    if (readerView && !readerView.classList.contains('hidden')) {
      if (e.key === 'ArrowRight') {
        nextPage();
      } else if (e.key === 'ArrowLeft') {
        prevPage();
      } else if (e.key === 'Escape') {
        switchToReader(false);
      }
    }
  });

  // Inicializar seleccionando el Tomo 1
  selectVolume(1);
});

// Cambiar de vista Ficha / Visor
function switchToReader(showReader) {
  const readerView = document.getElementById('readerView');
  const volumeInfoView = document.getElementById('volumeInfoView');
  const btnToggleView = document.getElementById('btnToggleView');

  if (showReader) {
    if (volumeInfoView) volumeInfoView.classList.add('hidden');
    if (readerView) readerView.classList.remove('hidden');
    if (btnToggleView) btnToggleView.textContent = "Ver Ficha de Tomo";
    showPage(currentPageIndex);
  } else {
    if (readerView) readerView.classList.add('hidden');
    if (volumeInfoView) volumeInfoView.classList.remove('hidden');
    if (btnToggleView) btnToggleView.textContent = "Abrir Visor de Lectura";
  }
}

// Seleccionar volumen completo
function selectVolume(volumeNum) {
  currentVolume = volumeNum;
  currentPageIndex = 0;
  
  // Sincronizar select
  const volumeSelect = document.getElementById('volumeSelect');
  if (volumeSelect) volumeSelect.value = volumeNum;
  
  // Actualizar ficha informativa
  const infoTitle = document.getElementById('infoTitle');
  const infoCover = document.getElementById('infoCover');
  const infoSummary = document.getElementById('infoSummary');

  if (infoTitle) infoTitle.textContent = `Tomo ${volumeNum} — Sinopsis`;
  if (infoCover && window.comicsCovers) infoCover.src = window.comicsCovers[volumeNum];
  if (infoSummary && window.volumeSummaries) infoSummary.textContent = window.volumeSummaries[volumeNum];
  
  // Cargar datos de páginas e ir a la ficha por defecto
  loadVolumeData(volumeNum, 0);
  switchToReader(false);
}

// Cargar array de páginas
function loadVolumeData(volumeNum, startIdx) {
  if (window.comicsData && window.comicsData[currentLanguage]) {
    volumePages = window.comicsData[currentLanguage][volumeNum] || [];
  } else {
    volumePages = [];
  }
  
  // Configurar max del slider
  const pageSlider = document.getElementById('pageSlider');
  if (pageSlider) {
    pageSlider.max = volumePages.length > 0 ? volumePages.length - 1 : 0;
    pageSlider.value = startIdx;
  }
  
  currentPageIndex = startIdx;
  
  // Actualizar controles si el lector está visible
  const readerView = document.getElementById('readerView');
  if (readerView && !readerView.classList.contains('hidden')) {
    showPage(currentPageIndex);
  }
}

// Mostrar página en el visor
function showPage(index) {
  const readerImage = document.getElementById('readerImage');
  const readerSpinner = document.getElementById('readerSpinner');
  const pageCounter = document.getElementById('pageCounter');
  const pageSlider = document.getElementById('pageSlider');
  
  if (volumePages.length === 0) {
    if (readerImage) readerImage.src = '';
    if (pageCounter) pageCounter.textContent = 'Página 0 / 0';
    return;
  }
  
  if (index < 0) index = 0;
  if (index >= volumePages.length) index = volumePages.length - 1;
  currentPageIndex = index;

  // Mostrar spinner y bajar opacidad antes de cargar
  if (readerSpinner) readerSpinner.style.display = 'block';
  if (readerImage) {
    readerImage.style.opacity = '0.3';
    readerImage.src = volumePages[index];
  }
  
  // Actualizar contador y slider
  if (pageCounter) pageCounter.textContent = `Pág. ${index + 1} / ${volumePages.length}`;
  if (pageSlider) pageSlider.value = index;
  
  // Precargar la siguiente página asíncronamente
  if (index + 1 < volumePages.length) {
    const nextImg = new Image();
    nextImg.src = volumePages[index + 1];
  }
}

// Acciones de paginación
function nextPage() {
  if (currentPageIndex < volumePages.length - 1) {
    showPage(currentPageIndex + 1);
  } else {
    // Si llega al final del tomo, preguntar si pasar al siguiente tomo
    if (window.comicsCovers && window.comicsCovers[currentVolume + 1]) {
      if (confirm(`¡Has terminado el Tomo ${currentVolume}! ¿Quieres abrir el Tomo ${currentVolume + 1}?`)) {
        selectVolume(currentVolume + 1);
        switchToReader(true);
      }
    }
  }
}

function prevPage() {
  if (currentPageIndex > 0) {
    showPage(currentPageIndex - 1);
  } else {
    // Si llega al inicio del tomo, preguntar si pasar al tomo anterior
    if (currentVolume > 1) {
      if (confirm(`¿Quieres abrir la última página del Tomo ${currentVolume - 1}?`)) {
        currentVolume--;
        currentPageIndex = 0;
        // Cargar páginas del tomo anterior
        if (window.comicsData && window.comicsData[currentLanguage]) {
          const prevPages = window.comicsData[currentLanguage][currentVolume] || [];
          selectVolume(currentVolume);
          switchToReader(true);
          showPage(prevPages.length - 1);
        }
      }
    }
  }
}

function firstPage() {
  showPage(0);
}

function lastPage() {
  showPage(volumePages.length - 1);
}

// Controladores globales de Pantalla Completa
function toggleFullscreen(elem) {
  if (!document.fullscreenElement) {
    if (elem.requestFullscreen) {
      elem.requestFullscreen().catch(err => {
        toggleMockFullscreen(elem);
      });
    } else if (elem.webkitRequestFullscreen) { /* Safari / iOS */
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { /* IE11 */
      elem.msRequestFullscreen();
    } else {
      toggleMockFullscreen(elem);
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }
}

function toggleMockFullscreen(elem) {
  const btnFullscreen = document.getElementById('btnFullscreen');
  if (elem.classList.contains('mock-fullscreen')) {
    elem.classList.remove('mock-fullscreen');
    if (btnFullscreen) {
      btnFullscreen.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
        </svg> Pantalla Completa`;
    }
  } else {
    elem.classList.add('mock-fullscreen');
    if (btnFullscreen) {
      btnFullscreen.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
        </svg> Salir`;
    }
  }
}

// Sincronizar salida de fullscreen nativo
document.addEventListener('fullscreenchange', () => {
  const readerView = document.getElementById('readerView');
  const btnFullscreen = document.getElementById('btnFullscreen');
  if (readerView && btnFullscreen) {
    if (document.fullscreenElement === readerView) {
      btnFullscreen.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
        </svg> Salir`;
    } else {
      readerView.classList.remove('mock-fullscreen'); // Asegurar limpiar mock si sale de nativo
      btnFullscreen.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
        </svg> Pantalla Completa`;
    }
  }
});

// Función auxiliar para sincronizar estados de botones de idioma
function syncLangRadios(lang, radioName) {
  const radios = document.getElementsByName(radioName);
  radios.forEach(radio => {
    radio.checked = (radio.value === lang);
  });
}
