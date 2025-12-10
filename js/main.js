// Selección de elementos
const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const currentTimeEl = player.querySelector('.current-time');
const durationEl = player.querySelector('.duration');

/* -------------------------
 * Funciones
 * ------------------------- */

// Reproducir / Pausar video
function togglePlay() {
  const method = video.paused ? 'play' : 'pause';
  video[method]();
}

// Cambiar icono del botón
function updateButton() {
  toggle.textContent = video.paused ? '▶' : '❚❚';
}

// Saltar tiempo (data-skip)
function skip() {
  const skipValue = parseFloat(this.dataset.skip);
  video.currentTime += skipValue;
}

// Actualizar propiedades desde los sliders (volumen, velocidad)
function handleRangeUpdate() {
  video[this.name] = this.value;
}

// Actualizar barra de progreso
function handleProgress() {
  const percent = (video.currentTime / video.duration) * 100 || 0;
  progressBar.style.width = `${percent}%`;
  updateTimeDisplay();
}

// Ir a un punto del video al hacer click en la barra
function scrub(e) {
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

/**
 * Formatea segundos a mm:ss
 * @param {number} timeInSeconds
 */
function formatTime(timeInSeconds) {
  if (isNaN(timeInSeconds)) return '00:00';
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  const minStr = String(minutes).padStart(2, '0');
  const secStr = String(seconds).padStart(2, '0');
  return `${minStr}:${secStr}`;
}

// Actualizar el texto de tiempos (actual / duración)
function updateTimeDisplay() {
  currentTimeEl.textContent = formatTime(video.currentTime);
  durationEl.textContent = formatTime(video.duration);
}

// Atajo de teclado: espacio para play/pausa
function handleKeydown(e) {
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  }
}

/* -------------------------
 * Eventos
 * ------------------------- */

video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);
video.addEventListener('loadedmetadata', updateTimeDisplay);

toggle.addEventListener('click', togglePlay);

skipButtons.forEach(button => button.addEventListener('click', skip));

ranges.forEach(range => {
  range.addEventListener('input', handleRangeUpdate);
});

let mousedown = false;
progress.addEventListener('click', scrub);
progress.addEventListener('mousemove', e => mousedown && scrub(e));
progress.addEventListener('mousedown', () => (mousedown = true));
progress.addEventListener('mouseup', () => (mousedown = false));

window.addEventListener('keydown', handleKeydown);
