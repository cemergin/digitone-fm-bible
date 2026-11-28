'use strict';

const grouping = document.querySelector('#grouping');
const steps = document.querySelector('#rhythm-steps');
const playButton = document.querySelector('#rhythm-play');
const stopButton = document.querySelector('#rhythm-stop');
const status = document.querySelector('#rhythm-status');
const patterns = {
  shortFirst: ['dum', 'rest', 'tek', 'rest', 'tek', 'rest', 'dum', 'rest', 'tek'],
  longFirst: ['dum', 'rest', 'rest', 'tek', 'rest', 'tek', 'rest', 'dum', 'tek'],
  even: Array(9).fill('tek'),
};
const strokes = ['rest', 'dum', 'tek'];
const labels = { rest: '·', dum: 'D', tek: 'T' };
const tempo = document.querySelector('#rhythm-tempo');
const groupStarts = { shortFirst: [0, 2, 4, 6], longFirst: [0, 3, 5, 7] };
tempo.addEventListener('input', () => {
  document.querySelector('#rhythm-tempo-value').value = tempo.value + ' BPM';
});
let pattern = [...patterns.shortFirst];
let audio;
let sounds;
let timer;
let nextTime;
let nextStep;
let playing = false;
const playingSources = new Set();
const animationTimers = new Set();

function showPattern() {
  for (const [index, step] of [...steps.children].entries()) {
    const stroke = pattern[index];
    step.dataset.stroke = stroke;
    const groupStart = groupStarts[grouping.value]?.includes(index) ?? false;
    step.classList.toggle('group-start', groupStart);
    step.setAttribute('aria-label', 'Step ' + (index + 1) + ', ' + stroke + (groupStart ? ', group start' : ''));
    step.lastElementChild.textContent = labels[stroke];
  }
}
function highlight(index) {
  for (const [position, step] of [...steps.children].entries()) {
    if (position === index) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  }
}
for (let index = 0; index < 9; index += 1) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'step';
  const count = document.createElement('span');
  count.textContent = index + 1;
  const letter = document.createElement('span');
  button.append(count, letter);
  steps.append(button);
  button.addEventListener('click', () => {
    pattern[index] = strokes[(strokes.indexOf(pattern[index]) + 1) % strokes.length];
    grouping.value = 'custom';
    showPattern();
  });
}
grouping.addEventListener('change', () => {
  if (patterns[grouping.value]) pattern = [...patterns[grouping.value]];
  showPattern();
});
showPattern();

function drumBuffer(stroke) {
  const frames = Math.ceil(audio.sampleRate * .24);
  const buffer = audio.createBuffer(1, frames, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  const low = stroke === 'dum';
  const base = low ? 102 : 310;
  let phase = 0;
  let seed = 173;
  let previousNoise = 0;
  for (let index = 0; index < frames; index += 1) {
    const time = index / audio.sampleRate;
    phase += (2 * Math.PI / audio.sampleRate) * (base + 48 * Math.exp(-time / .012));
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    const attack = Math.min(1, time / .003);
    const body = Math.sin(phase) * Math.exp(-time / (low ? .058 : .021));
    const edge = (noise - previousNoise) * Math.exp(-time / .018);
    samples[index] = attack * (.14 * body + (low ? .012 : .055) * edge);
    previousNoise = noise;
  }
  return buffer;
}

function sound(stroke, time) {
  if (stroke === 'rest') return;
  const source = audio.createBufferSource();
  source.buffer = sounds[stroke];
  source.connect(audio.destination);
  playingSources.add(source);
  source.onended = () => {
    source.disconnect();
    playingSources.delete(source);
  };
  source.start(time);
}

function schedule() {
  while (nextTime < audio.currentTime + .1) {
    const position = nextStep;
    if (nextTime >= audio.currentTime) {
      sound(pattern[position], nextTime);
      const animation = setTimeout(() => {
        animationTimers.delete(animation);
        if (playing) highlight(position);
      }, (nextTime - audio.currentTime) * 1000);
      animationTimers.add(animation);
    }
    nextTime += 30 / Number(tempo.value);
    nextStep = (position + 1) % pattern.length;
  }
}

playButton.addEventListener('click', async () => {
  playButton.disabled = true;
  try {
    audio ??= new AudioContext();
    await audio.resume();
    sounds ??= { dum: drumBuffer('dum'), tek: drumBuffer('tek') };
    playing = true;
    status.textContent = 'Playing.';
    stopButton.disabled = false;
    nextTime = audio.currentTime + .06;
    nextStep = 0;
    schedule();
    timer = setInterval(schedule, 25);
  } catch {
    playButton.disabled = false;
    status.textContent = 'Audio could not start in this browser.';
  }
});

stopButton.addEventListener('click', () => {
  playing = false;
  clearInterval(timer);
  for (const animation of animationTimers) clearTimeout(animation);
  animationTimers.clear();
  for (const source of playingSources) source.stop();
  highlight(-1);
  stopButton.disabled = true;
  playButton.disabled = false;
  status.textContent = 'Stopped.';
});
