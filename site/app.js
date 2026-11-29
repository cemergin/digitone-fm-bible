'use strict';

const storageKey = 'fm-bible-practice-v1';
const practice = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) saved.forEach(id => practice.add(id));
} catch {
  // Practice remains available for the current visit if storage is unavailable.
}

const buttons = [...document.querySelectorAll('[data-lesson]')];
function updateProgress() {
  for (const button of buttons) {
    const finished = practice.has(button.dataset.lesson);
    button.setAttribute('aria-pressed', String(finished));
    button.textContent = finished ? 'Practiced' : 'Mark as practiced';
  }
  for (const marker of document.querySelectorAll('[data-check]')) {
    marker.hidden = !practice.has(marker.dataset.check);
  }
  for (const label of document.querySelectorAll('[data-progress]')) {
    label.textContent = practice.size + ' of ' + label.dataset.total + ' practiced';
  }
}
for (const button of buttons) {
  button.addEventListener('click', () => {
    const id = button.dataset.lesson;
    if (practice.has(id)) practice.delete(id);
    else practice.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...practice]));
    } catch {
      // State still updates on this page.
    }
    updateProgress();
  });
}
updateProgress();

const chapterPicker = document.querySelector('#chapter-picker');
if (chapterPicker) {
  const openChapterPicker = () => {
    if (location.hash === '#chapter-picker') chapterPicker.open = true;
  };
  openChapterPicker();
  window.addEventListener('hashchange', openChapterPicker);
}

const filter = document.querySelector('#lesson-filter');
if (filter) {
  const pilotFilter = document.querySelector('#pilot-filter');
  function filterLessons() {
    const terms = filter.value.toLowerCase().trim().split(/\s+/);
    const volumes = [...document.querySelectorAll('.volume')];
    for (const volume of volumes) {
      const rows = [...volume.querySelectorAll('[data-search]')];
      for (const row of rows) {
        const matchesText = terms.every(term => row.dataset.search.toLowerCase().includes(term));
        const matchesPath = !pilotFilter.checked || row.dataset.pilot === 'true';
        row.hidden = !matchesText || !matchesPath;
      }
      volume.hidden = rows.every(row => row.hidden);
    }
    document.querySelector('#filter-empty').hidden = volumes.some(volume => !volume.hidden);
  }
  filter.addEventListener('input', filterLessons);
  pilotFilter.addEventListener('change', filterLessons);
  filterLessons();
}

const wave = document.querySelector('#hero-wave');
if (wave) {
  const control = document.querySelector('#hero-index');
  const output = document.querySelector('#hero-value');
  const context = wave.getContext('2d');
  function drawWave() {
    const index = Number(control.value);
    output.value = index.toFixed(2);
    const { width, height } = wave;
    context.fillStyle = '#171a15';
    context.fillRect(0, 0, width, height);
    context.strokeStyle = '#30382c';
    context.lineWidth = 1;
    context.beginPath();
    for (let x = 45; x < width; x += 45) {
      context.moveTo(x, 0);
      context.lineTo(x, height);
    }
    for (let y = 44; y < height; y += 44) {
      context.moveTo(0, y);
      context.lineTo(width, y);
    }
    context.stroke();
    context.strokeStyle = '#d5f46a';
    context.lineWidth = 3;
    context.beginPath();
    for (let x = 0; x < width; x += 1) {
      const phase = 2 * Math.PI * 3 * x / (width - 1);
      const sample = Math.sin(phase + index * Math.sin(phase));
      const y = height * (.5 - .31 * sample);
      if (x === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
  }
  control.addEventListener('input', drawWave);
  drawWave();
}
