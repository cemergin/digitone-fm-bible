'use strict';

const byId = id => document.getElementById(id);
const mode = byId('routing-mode');
const path = byId('routing-path');
const depth = byId('routing-depth');
const depthLabel = byId('routing-depth-label');
const ratio = byId('routing-ratio');
const mix = byId('routing-mix');
const shape = byId('routing-shape');
const play = byId('routing-play');
const stop = byId('routing-stop');
const hold = byId('routing-hold');
const status = byId('routing-status');
const keyboard = byId('routing-keyboard');
const names = ['B2', 'B1', 'A', 'C'];
const keyCodes = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK'];
const notes = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const models = {
  sine: [1, 0, 0, 0, 0],
  triangle: [.811, 0, -.090, 0, .032],
  square: [1.273, 0, .424, 0, .255],
  saw: [.637, -.318, .212, -.159, .127],
};
const pressed = new Map();
const latched = new Set();
let selected = 0;
let operators;
let drone = false;
let audio;
let startingAudio;

function resetOperators() {
  const ratios = [2.5, 1.5, 2, 1];
  const depths = [1.5, .85, 1.3, 0];
  operators = names.map((_, i) => ({ ratio: ratios[i], depth: depths[i], shape: 'sine' }));
  selectOperator(0);
  sendPatch();
}

function selectOperator(i) {
  selected = i;
  shape.value = operators[i].shape;
  ratio.value = operators[i].ratio;
  depth.value = operators[i].depth;
  byId('routing-operator').textContent = names[i];
  depthLabel.hidden = i === 3;
  for (const button of path.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.operator) === i));
  }
  showSettings();
}

function showSettings() {
  const serial = mode.value === 'serial';
  const descriptions = [
    'B2 modulates B1. B2 can reach X through the serial chain.',
    serial ? 'B1 feeds Y and modulates A.' : 'B1 feeds Y. Switch to Serial chain to hear its modulation of A.',
    'A modulates C at output X.',
    'C is the carrier for output X.',
  ];
  byId('routing-role').textContent = descriptions[selected];
  byId('routing-depth-value').value = Number(depth.value).toFixed(2);
  byId('routing-ratio-value').value = Number(ratio.value).toFixed(2) + '×';
  byId('routing-mix-value').value = 'X ' + (100 - Number(mix.value)) + '% · Y ' + mix.value + '%';
}

function showPaths() {
  const serial = mode.value === 'serial';
  const outputPaths = [serial ? [0, 1, 2, 3] : [2, 3], [0, 1]];
  byId('routing-topology').textContent = serial ? 'B1 also feeds A, so the B pair can influence X.' : 'Each pair reaches just one output.';
  path.replaceChildren(...outputPaths.map((indices, row) => {
    const line = document.createElement('div');
    for (const i of indices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = names[i];
      button.dataset.operator = i;
      button.setAttribute('aria-label', 'Edit operator ' + names[i]);
      button.setAttribute('aria-pressed', String(i === selected));
      button.addEventListener('click', () => selectOperator(i));
      const arrow = document.createElement('span');
      arrow.textContent = '→';
      arrow.setAttribute('aria-hidden', 'true');
      line.append(button, arrow);
    }
    const label = document.createElement('strong');
    label.textContent = row === 0 ? 'X' : 'Y';
    line.append(label);
    return line;
  }));
}

function patchSettings() {
  return { type: 'patch', serial: mode.value === 'serial', mix: Number(mix.value) / 100, operators };
}

function sendPatch() {
  audio?.node.port.postMessage(patchSettings());
}

mode.addEventListener('change', () => {
  showPaths();
  showSettings();
  sendPatch();
});
mix.addEventListener('input', () => {
  showSettings();
  sendPatch();
});
for (const [control, property] of [[depth, 'depth'], [ratio, 'ratio'], [shape, 'shape']]) {
  control.addEventListener('input', () => {
    operators[selected][property] = property === 'shape' ? control.value : Number(control.value);
    showSettings();
    sendPatch();
  });
}
byId('routing-reset').addEventListener('click', resetOperators);

function activeNotes() {
  return new Set([...pressed.values(), ...latched, ...(drone ? [57] : [])]);
}

function sendNotes() {
  const current = activeNotes();
  audio?.node.port.postMessage({ type: 'notes', notes: [...current] });
  for (const key of keyboard.children) key.dataset.playing = String(current.has(Number(key.dataset.note)));
  play.disabled = drone;
  stop.disabled = current.size === 0;
  status.textContent = current.size ? (drone ? 'Playing reference tone. ' : '') + [...current].sort((a, b) => a - b).map(noteName).join(' · ') : 'Ready to play.';
}

async function ensureAudio() {
  try {
    if (audio) {
      if (audio.context.state !== 'running') await audio.context.resume();
    } else {
      startingAudio ??= startEngine().catch(error => {
        startingAudio = undefined;
        throw error;
      });
      await startingAudio;
    }
    sendNotes();
  } catch {
    stopAll();
    status.textContent = 'Audio could not start in this browser.';
  }
}

function noteOn(token, note) {
  if (pressed.has(token)) return;
  pressed.set(token, note);
  sendNotes();
  ensureAudio();
}

function noteOff(token) {
  const note = pressed.get(token);
  if (note === undefined) return;
  pressed.delete(token);
  if (hold.getAttribute('aria-pressed') === 'true') latched.add(note);
  sendNotes();
}

function stopAll() {
  drone = false;
  pressed.clear();
  latched.clear();
  sendNotes();
}

play.addEventListener('click', () => {
  drone = true;
  sendNotes();
  ensureAudio();
});
stop.addEventListener('click', stopAll);
hold.addEventListener('click', () => {
  const enabled = hold.getAttribute('aria-pressed') === 'false';
  hold.setAttribute('aria-pressed', String(enabled));
  if (!enabled) latched.clear();
  sendNotes();
});

function noteName(note) {
  return notes[note % 12] + (Math.floor(note / 12) - 1);
}

function buildKeyboard() {
  let white = 0;
  keyCodes.forEach((code, i) => {
    const key = document.createElement('button');
    const note = 48 + i;
    const name = noteName(note);
    const black = name.includes('♯');
    key.type = 'button';
    key.className = black ? 'key black' : 'key white';
    key.dataset.note = note;
    key.setAttribute('aria-label', name);
    key.textContent = code.at(-1);
    if (black) key.style.left = white * 12.5 + '%';
    else white += 1;
    keyboard.append(key);
  });
}

keyboard.addEventListener('pointerdown', event => {
  const key = event.target.closest('.key');
  if (!key || (event.pointerType === 'mouse' && event.button !== 0)) return;
  key.setPointerCapture(event.pointerId);
  noteOn('pointer-' + event.pointerId, Number(key.dataset.note));
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  keyboard.addEventListener(type, event => noteOff('pointer-' + event.pointerId));
}
keyboard.addEventListener('click', event => {
  const key = event.target.closest('.key');
  if (!key || event.detail !== 0) return;
  const token = 'button-' + key.dataset.note;
  noteOn(token, Number(key.dataset.note));
  setTimeout(() => noteOff(token), 350);
});
window.addEventListener('keydown', event => {
  const offset = keyCodes.indexOf(event.code);
  if (offset < 0 || event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.target.closest?.('input, select, textarea, [contenteditable]')) return;
  event.preventDefault();
  if (!event.repeat) noteOn(event.code, 48 + offset);
});
window.addEventListener('keyup', event => noteOff(event.code));
window.addEventListener('blur', stopAll);

function installProcessor() {
  const tau = Math.PI * 2;
  const smooth = 1 - Math.exp(-1 / (.009 * sampleRate));
  const release = Math.exp(-1 / (.06 * sampleRate));

  function wave(phase, coefficients) {
    let value = 0;
    coefficients.forEach((weight, i) => {
      if (weight !== 0) value += weight * Math.sin(phase * (i + 1));
    });
    return value;
  }

  class RoutingTone extends AudioWorkletProcessor {
    constructor() {
      super();
      this.voices = new Map();
      this.settings = null;
      this.mix = 0;
      this.serial = 0;
      this.port.onmessage = ({ data }) => {
        if (data.type === 'patch') this.patch(data);
        if (data.type === 'notes') this.notes(data.notes);
      };
    }

    patch(data) {
      this.settings = data;
      if (this.operators) return;
      this.operators = data.operators.map(op => ({
        ratio: op.ratio, depth: op.depth, weights: [...models[op.shape]],
      }));
      this.serial = Number(data.serial);
      this.mix = data.mix;
    }

    notes(values) {
      const wanted = new Set(values);
      for (const [note, voice] of this.voices) voice.release = !wanted.has(note);
      for (const note of wanted) {
        if (this.voices.has(note)) continue;
        this.voices.set(note, {
          phase: new Float64Array(4), gain: 0, release: false,
          step: tau * 440 * 2 ** ((note - 69) / 12) / sampleRate,
        });
      }
    }

    advance() {
      this.serial += (Number(this.settings.serial) - this.serial) * smooth;
      this.mix += (this.settings.mix - this.mix) * smooth;
      this.operators.forEach((op, i) => {
        const next = this.settings.operators[i];
        op.ratio += (next.ratio - op.ratio) * smooth;
        op.depth += (next.depth - op.depth) * smooth;
        const model = models[next.shape];
        for (let j = 0; j < model.length; j += 1) op.weights[j] += (model[j] - op.weights[j]) * smooth;
      });
    }

    sample(voice) {
      const [b2, b1, a, c] = this.operators;
      const phases = voice.phase;
      const y = wave(phases[1] + b2.depth * wave(phases[0], b2.weights), b1.weights);
      const aWave = wave(phases[2] + this.serial * b1.depth * y, a.weights);
      const x = wave(phases[3] + a.depth * aWave, c.weights);
      this.operators.forEach((op, i) => { phases[i] = (phases[i] + voice.step * op.ratio) % tau; });
      voice.gain = voice.release ? voice.gain * release : voice.gain + (1 - voice.gain) * smooth;
      return voice.gain * ((1 - this.mix) * x + this.mix * y);
    }

    process(_inputs, [output]) {
      const samples = output[0];
      if (!this.settings || this.voices.size === 0) return true;
      for (let i = 0; i < samples.length; i += 1) {
        this.advance();
        let signal = 0;
        for (const [note, voice] of this.voices) {
          signal += this.sample(voice);
          if (voice.release && voice.gain < .0002) this.voices.delete(note);
        }
        samples[i] = Math.max(-.8, Math.min(.8, .12 * signal));
      }
      return true;
    }
  }
  registerProcessor('fm-bible-routing', RoutingTone);
}

async function startEngine() {
  const context = new AudioContext();
  try {
    await context.resume();
    const code = 'const models = ' + JSON.stringify(models) + '; (' + installProcessor.toString() + ')();';
    await context.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(code));
    const node = new AudioWorkletNode(context, 'fm-bible-routing', { numberOfInputs: 0, outputChannelCount: [1] });
    const analyser = context.createAnalyser();
    analyser.fftSize = 4096;
    node.connect(analyser).connect(context.destination);
    audio = {
      context, node, analyser, waveform: new Float32Array(analyser.fftSize),
      spectrum: new Float32Array(analyser.frequencyBinCount),
    };
    sendPatch();
    renderAnalysis();
  } catch (error) {
    await context.close();
    throw error;
  }
}

function drawTrace(id, sample, color) {
  const canvas = byId(id);
  const scale = window.devicePixelRatio || 1;
  const width = Math.round(canvas.clientWidth * scale);
  const height = Math.round(canvas.clientHeight * scale);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6 * scale;
  ctx.beginPath();
  for (let i = 0; i <= 260; i += 1) {
    const position = i / 260;
    const y = height * sample(position);
    if (i === 0) ctx.moveTo(0, y);
    else ctx.lineTo(width * position, y);
  }
  ctx.stroke();
}

function renderAnalysis() {
  const { analyser, context, waveform, spectrum } = audio;
  analyser.getFloatTimeDomainData(waveform);
  analyser.getFloatFrequencyData(spectrum);
  const span = Math.min(waveform.length / 2, Math.round(context.sampleRate * .025));
  let start = Math.max(0, waveform.length - span * 2);
  while (start < waveform.length - span - 1 && !(waveform[start] <= 0 && waveform[start + 1] > 0)) start += 1;
  const lastBin = Math.floor(5000 * analyser.fftSize / context.sampleRate);
  drawTrace('routing-wave', p => .5 - waveform[start + Math.round(p * span)], '#b6d39b');
  drawTrace('routing-spectrum', p => 1 - Math.max(0, Math.min(1, (spectrum[Math.round(p * lastBin)] + 95) / 70)), '#efaa7a');
  requestAnimationFrame(renderAnalysis);
}

showPaths();
resetOperators();
buildKeyboard();
drawTrace('routing-wave', () => .5, '#384738');
drawTrace('routing-spectrum', () => .98, '#384738');
