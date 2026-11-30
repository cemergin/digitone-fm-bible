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

const loopHeading = document.querySelector('#loop-while-you-tweak');
if (loopHeading) {
  const setup = loopHeading.nextElementSibling;
  const grid = setup?.nextElementSibling;
  const timing = setup?.textContent.match(/(\d+) BPM · LENGTH (\d+) · SPEED (1X|1\/2X)/);
  if (timing && grid?.matches('table')) {
    addTimingPreview(grid, Number(timing[1]), Number(timing[2]), timing[3] === '1/2X' ? 2 : 4);
  }
}

function addTimingPreview(table, bpm, length, stepsPerBeat) {
  const notes = Array.from({length}, () => new Set());
  for (const row of table.tBodies[0].rows) {
    const [trigs, note] = Array.from(row.cells, cell => cell.textContent).slice(-3);
    for (const trig of trigs.split(',')) {
      const step = Number(trig);
      if (!Number.isInteger(step) || step < 1 || step > notes.length) return;
      notes[step - 1].add(note);
    }
  }

  const preview = document.createElement('div');
  preview.className = 'timing-preview';
  preview.innerHTML = `<div class="preview-controls">
    <button type="button" class="button">Preview timing</button>
    <label>Preview step <span class="preview-count" aria-hidden="true"></span><input type="range" min="1" value="1"></label>
  </div><div class="preview-grid" aria-hidden="true"></div>`;
  const button = preview.querySelector('button');
  const slider = preview.querySelector('input');
  const count = preview.querySelector('.preview-count');
  const display = preview.querySelector('.preview-grid');
  slider.max = length;
  display.style.setProperty('--steps', Math.min(length, 16));
  display.style.setProperty('--phone-steps', length > 9 ? 8 : length);
  const tiles = notes.map((pitches, index) => {
    const tile = document.createElement('div');
    tile.className = 'preview-step';
    tile.dataset.hit = pitches.size > 0;
    const number = document.createElement('span');
    number.textContent = index + 1;
    const note = document.createElement('strong');
    note.textContent = [...pitches].join(' · ');
    tile.append(number, note);
    return tile;
  });
  display.append(...tiles);
  table.before(preview);

  const stepTime = 60000 / bpm / stepsPerBeat;
  let step = 0;
  let frame = null;
  let startedAt;

  function showStep(index) {
    tiles[step].classList.remove('is-current');
    step = index;
    tiles[step].classList.add('is-current');
    slider.value = step + 1;
    slider.setAttribute('aria-valuetext', 'Step ' + (step + 1) + ', ' + ([...notes[step]].join(', ') || 'rest'));
    count.textContent = (step + 1) + ' / ' + length;
  }

  function tick(now) {
    const elapsed = Math.max(0, now - startedAt);
    const index = Math.floor(elapsed / stepTime) % length;
    if (index !== step) showStep(index);
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = null;
    button.textContent = 'Preview timing';
  }

  button.addEventListener('click', () => {
    if (frame !== null) {
      pause();
      return;
    }
    startedAt = performance.now() - step * stepTime;
    frame = requestAnimationFrame(tick);
    button.textContent = 'Pause preview';
  });
  slider.addEventListener('input', () => {
    pause();
    showStep(Number(slider.value) - 1);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame !== null) pause();
  });
  showStep(0);
}
