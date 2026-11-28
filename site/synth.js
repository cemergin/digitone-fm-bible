'use strict';

const operatorNames = ['A', 'B', 'C', 'D'];
const output = 4;
const routes = {
  pair: { title: 'Two-operator pair', destinations: [3, 3, 3, 4], enabled: [true, false, false, true] },
  chain: { title: 'Four-operator chain', destinations: [1, 2, 3, 4] },
  parallel: { title: 'Parallel pairs', destinations: [1, 4, 3, 4] },
  fan: { title: 'Three modulators, one carrier', destinations: [3, 3, 3, 4] },
  split: { title: 'Two carriers with one modulated', destinations: [1, 2, 4, 4] },
  additive: { title: 'Four carriers', destinations: [4, 4, 4, 4] },
};
const harmonics = {
  sine: [1, 0, 0, 0, 0],
  triangle: [8 / Math.PI ** 2, 0, -8 / (9 * Math.PI ** 2), 0, 8 / (25 * Math.PI ** 2)],
  square: [4 / Math.PI, 0, 4 / (3 * Math.PI), 0, 4 / (5 * Math.PI)],
  saw: [2 / Math.PI, -1 / Math.PI, 2 / (3 * Math.PI), -1 / (2 * Math.PI), 2 / (5 * Math.PI)],
};
const presets = {
  basic: { title: 'Init · sine pair', route: 'pair', ratios: [2, 1, 1, 1], amounts: [1.4, 0, 0, .8] },
  keys: { title: 'Electric keys', route: 'parallel', ratios: [3, 1, 1, 1], amounts: [2.4, .25, .65, .68], decays: [.16, .18, .45, .75], sustain: [.05, .2, .26, .55] },
  bell: { title: 'Metal bell', route: 'fan', ratios: [1.41, 2.76, 4.28, 1], amounts: [1.9, 1.1, .55, .8], decays: [.55, .19, .09, 1.4], sustain: [.12, 0, 0, .2] },
  bass: { title: 'Hollow bass', route: 'chain', ratios: [2, .5, 2, 1], amounts: [.48, .7, 2.4, .85], decays: [.2, .3, .18, .7], sustain: [.4, .6, .25, .8] },
  organ: { title: 'Additive organ', route: 'additive', ratios: [4, 3, 2, 1], amounts: [.1, .16, .22, .65] },
};
const keyCodes = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK', 'KeyO', 'KeyL', 'KeyP', 'Semicolon'];
const keyHints = 'AWSEDFTGYHUJKOLP;';
const noteNames = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const byId = id => document.getElementById(id);
const patch = byId('patch');
const algorithm = byId('algorithm');
const tabs = byId('operator-tabs');
const nodes = byId('nodes');
const pathText = byId('path-text');
const destination = byId('destination');
const status = byId('voice-status');
const keyboard = byId('keyboard');
const hold = byId('hold');
const clear = byId('clear');
const volume = byId('volume');
const ranges = ['ratio', 'amount', 'decay', 'sustain'];
const editorFields = ['shape', 'enabled', ...ranges];
const held = new Map();
const latched = new Set();
let keyGrid = [];
let baseNote = 48;
let selected = 0;
let operators;
let audio;
let startingAudio;

function oscillator(phase, weights) {
  let wave = 0;
  for (let i = 0; i < weights.length; i += 1) {
    if (weights[i] !== 0) wave += Math.sin(phase * (i + 1)) * weights[i];
  }
  return wave;
}

function loadPatch(name) {
  const preset = presets[name];
  const route = routes[preset.route];
  algorithm.value = preset.route;
  operators = operatorNames.map((_, i) => ({
    shape: 'sine',
    ratio: preset.ratios[i],
    amount: preset.amounts[i],
    decay: preset.decays?.[i] ?? .45,
    sustain: preset.sustain?.[i] ?? 1,
    destination: route.destinations[i],
    enabled: route.enabled?.[i] ?? true,
  }));
  refreshPatch();
}

function makeOptions(select, entries) {
  select.replaceChildren(...entries.map(([value, title]) => new Option(title, value)));
}

makeOptions(patch, [...Object.entries(presets).map(([name, item]) => [name, item.title]), ['custom', 'Custom']]);
makeOptions(algorithm, [...Object.entries(routes).map(([name, item]) => [name, item.title]), ['custom', 'Custom']]);

function selectOperator(i) {
  selected = i;
  refreshEditor();
}

for (const [i, name] of operatorNames.entries()) {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.textContent = name;
  tab.append(document.createElement('small'));
  tab.addEventListener('click', () => selectOperator(i));
  tabs.append(tab);

  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = name;
  node.addEventListener('click', () => selectOperator(i));
  nodes.append(node);
}

function setDestination(i, target) {
  const op = operators[i];
  op.destination = target;
  if (target === output) op.amount = Math.min(1, op.amount);
}

algorithm.addEventListener('change', () => {
  const route = routes[algorithm.value];
  if (!route) return;
  operators.forEach((op, i) => {
    setDestination(i, route.destinations[i]);
    op.enabled = route.enabled?.[i] ?? true;
    if (op.amount === 0 && op.enabled) op.amount = op.destination === output ? .4 : 1;
  });
  patch.value = 'custom';
  refreshPatch();
});

patch.addEventListener('change', () => {
  if (presets[patch.value]) loadPatch(patch.value);
});

destination.addEventListener('change', () => {
  setDestination(selected, Number(destination.value));
  patch.value = 'custom';
  algorithm.value = 'custom';
  refreshPatch();
});

for (const field of editorFields) {
  const control = byId(field);
  control.addEventListener('input', () => {
    if (field === 'enabled') operators[selected].enabled = control.checked;
    else if (field === 'shape') operators[selected].shape = control.value;
    else operators[selected][field] = Number(control.value);
    patch.value = 'custom';
    if (field === 'enabled') drawSignal();
    if (ranges.includes(field)) updateRange(field, operators[selected][field]);
    else refreshEditor();
    sendPatch();
  });
}

function updateRange(field, value) {
  byId(field).value = value;
  byId(field + '-value').value = value.toFixed(2) + (field === 'decay' ? ' s' : '');
}

function refreshEditor() {
  const edit = operators[selected];
  byId('operator-name').textContent = operatorNames[selected];
  byId('shape').value = edit.shape;
  byId('enabled').checked = edit.enabled;
  makeOptions(destination, [...operatorNames.slice(selected + 1).map((name, i) => [selected + 1 + i, 'Operator ' + name]), [output, 'Output']]);
  destination.value = edit.destination;
  const carrier = edit.destination === output;
  byId('amount-label').textContent = carrier ? 'Carrier level' : 'Modulation depth';
  byId('amount').max = carrier ? 1 : 5;
  for (const field of ranges) updateRange(field, edit[field]);
  for (const [i, button] of Array.from(tabs.children).entries()) {
    const role = operators[i].destination === output ? 'Carrier' : 'Modulator';
    button.setAttribute('aria-pressed', String(i === selected));
    button.querySelector('small').textContent = operators[i].enabled ? role : 'Muted';
    nodes.children[i].setAttribute('aria-pressed', String(i === selected));
  }
  drawModel();
}

function pathPositions() {
  const depths = Array(5).fill(0);
  for (let i = output - 1; i >= 0; i -= 1) depths[i] = 1 + depths[operators[i].destination];
  const max = Math.max(...depths);
  return depths.map((depth, i) => {
    const row = depths.slice(0, i).filter(other => other === depth).length;
    const count = depths.filter(other => other === depth).length;
    return { x: 92 - depth * 78 / max, y: (row + 1) * 100 / (count + 1) };
  });
}

function drawSignal() {
  const positions = pathPositions();
  const edges = operators.map((op, i) => {
    const from = positions[i];
    const to = positions[op.destination];
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const center = (from.x + to.x) / 2;
    line.setAttribute('d', 'M ' + (from.x + 4) + ' ' + from.y + ' C ' + center + ' ' + from.y + ' ' + center + ' ' + to.y + ' ' + (to.x - 5.5) + ' ' + to.y);
    line.setAttribute('class', op.enabled ? 'connection' : 'connection muted');
    const node = nodes.children[i];
    node.style.left = from.x + '%';
    node.style.top = from.y + '%';
    node.dataset.role = op.destination === output ? 'carrier' : 'modulator';
    node.dataset.muted = String(!op.enabled);
    node.setAttribute('aria-label', 'Operator ' + operatorNames[i] + ', ' + node.dataset.role + (op.enabled ? '' : ', muted'));
    return line;
  });
  byId('connections').replaceChildren(...edges);
  pathText.textContent = operators.map((op, i) => operatorNames[i] + ' → ' + (operatorNames[op.destination] ?? 'OUT') + (op.enabled ? '' : ' (muted)')).join(' · ');
}

function refreshPatch() {
  drawSignal();
  refreshEditor();
  sendPatch();
}

function sendPatch() {
  audio?.node.port.postMessage({ type: 'patch', operators });
}

function noteLabel(note) {
  return noteNames[note % 12] + (Math.floor(note / 12) - 1);
}

function renderKeyboard() {
  let whites = 0;
  keyGrid = Array.from({ length: 25 }, (_, offset) => {
    const label = noteLabel(baseNote + offset);
    const black = label.includes('♯');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = black ? 'key black' : 'key white';
    button.setAttribute('aria-label', label);
    button.dataset.offset = offset;
    button.textContent = keyHints[offset] ?? (offset % 12 === 0 ? label : '');
    if (black) button.style.left = whites * 100 / 15 + '%';
    else whites += 1;
    return button;
  });
  keyboard.replaceChildren(...keyGrid);
  byId('octave').value = noteLabel(baseNote) + '–' + noteLabel(baseNote + 24);
  byId('octave-down').disabled = baseNote === 24;
  byId('octave-up').disabled = baseNote === 72;
  showKeys();
}

function showKeys() {
  const notes = new Set([...held.values(), ...latched]);
  keyGrid.forEach((key, i) => { key.dataset.playing = String(notes.has(baseNote + i)); });
  clear.disabled = notes.size === 0;
  status.textContent = notes.size ? [...notes].sort((a, b) => a - b).map(noteLabel).join(' · ') : 'Ready to play.';
}

function releaseAll() {
  held.clear();
  latched.clear();
  audio?.node.port.postMessage({ type: 'release' });
  showKeys();
}

function noteOff(token) {
  const note = held.get(token);
  if (note === undefined) return;
  held.delete(token);
  if (hold.getAttribute('aria-pressed') === 'true') latched.add(note);
  if (!latched.has(note) && ![...held.values()].includes(note)) {
    audio?.node.port.postMessage({ type: 'off', note });
  }
  showKeys();
}

async function noteOn(token, note) {
  if (held.has(token)) return;
  const alreadyPlaying = latched.has(note) || [...held.values()].includes(note);
  held.set(token, note);
  showKeys();
  if (alreadyPlaying) return;
  try {
    const engine = await startAudio();
    if (latched.has(note) || [...held.values()].includes(note)) engine.node.port.postMessage({ type: 'on', note });
  } catch {
    releaseAll();
    status.textContent = 'Audio could not start in this browser.';
  }
}

hold.addEventListener('click', () => {
  const enabled = hold.getAttribute('aria-pressed') === 'false';
  hold.setAttribute('aria-pressed', String(enabled));
  if (!enabled) {
    for (const note of latched) {
      if (![...held.values()].includes(note)) audio?.node.port.postMessage({ type: 'off', note });
    }
    latched.clear();
  }
  showKeys();
});
clear.addEventListener('click', releaseAll);
for (const [id, shift] of [['octave-down', -12], ['octave-up', 12]]) {
  byId(id).addEventListener('click', () => {
    releaseAll();
    baseNote += shift;
    renderKeyboard();
  });
}

keyboard.addEventListener('pointerdown', event => {
  const key = event.target.closest('.key');
  if (!key || (event.pointerType === 'mouse' && event.button !== 0)) return;
  key.setPointerCapture(event.pointerId);
  noteOn('pointer-' + event.pointerId, baseNote + Number(key.dataset.offset));
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  keyboard.addEventListener(type, event => noteOff('pointer-' + event.pointerId));
}
keyboard.addEventListener('click', event => {
  const key = event.target.closest('.key');
  if (!key || event.detail !== 0) return;
  const token = 'button-' + key.dataset.offset;
  noteOn(token, baseNote + Number(key.dataset.offset));
  setTimeout(() => noteOff(token), 350);
});
window.addEventListener('keydown', event => {
  const offset = keyCodes.indexOf(event.code);
  if (offset < 0 || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
  if (event.target.closest?.('input, select, textarea, [contenteditable]')) return;
  event.preventDefault();
  noteOn(event.code, baseNote + offset);
});
window.addEventListener('keyup', event => noteOff(event.code));
window.addEventListener('blur', releaseAll);

function installProcessor() {
  const tau = 2 * Math.PI;
  const glide = 1 - Math.exp(-1 / (.008 * sampleRate));
  const attack = 1 - Math.exp(-1 / (.006 * sampleRate));
  const release = 1 - Math.exp(-1 / (.075 * sampleRate));

  class Instrument extends AudioWorkletProcessor {
    constructor() {
      super();
      this.voices = new Map();
      this.operators = [];
      this.port.onmessage = ({ data }) => {
        if (data.type === 'patch') this.setPatch(data.operators);
        if (data.type === 'on') this.startNote(data.note);
        if (data.type === 'off') this.stopNote(data.note);
        if (data.type === 'release') this.voices.forEach(voice => { voice.released = true; });
      };
    }

    setPatch(patch) {
      patch.forEach((settings, i) => {
        const wave = harmonics[settings.shape];
        const sends = Array.from({ length: 5 }, (_, target) => target === settings.destination && settings.enabled ? settings.amount : 0);
        const previous = this.operators[i];
        this.operators[i] = {
          ...settings, wave, sends,
          rate: previous?.rate ?? settings.ratio,
          weights: previous?.weights ?? [...wave],
          levels: previous?.levels ?? [...sends],
          decayRate: Math.exp(-1 / (settings.decay * sampleRate)),
        };
      });
    }

    startNote(note) {
      const current = this.voices.get(note);
      if (current && !current.released) return;
      if (!current && this.voices.size >= 12) {
        const oldestRelease = [...this.voices].find(([, voice]) => voice.released);
        this.voices.delete(oldestRelease?.[0] ?? this.voices.keys().next().value);
      }
      this.voices.set(note, {
        step: tau * 440 * 2 ** ((note - 69) / 12) / sampleRate,
        phase: current?.phase ?? [0, 0, 0, 0],
        life: [1, 1, 1, 1],
        signals: new Float64Array(5),
        level: current?.level ?? 0,
        released: false,
      });
    }

    stopNote(note) {
      const voice = this.voices.get(note);
      if (voice) voice.released = true;
    }

    tickVoice(voice) {
      const signals = voice.signals;
      signals.fill(0);
      for (let i = 0; i < this.operators.length; i += 1) {
        const op = this.operators[i];
        voice.life[i] *= op.decayRate;
        const env = op.sustain + (1 - op.sustain) * voice.life[i];
        const wave = oscillator(voice.phase[i] + signals[i], op.weights) * env;
        for (let dest = i + 1; dest < signals.length; dest += 1) signals[dest] += wave * op.levels[dest];
        voice.phase[i] = (voice.phase[i] + voice.step * op.rate) % tau;
      }
      if (voice.released) voice.level *= 1 - release;
      else voice.level += (1 - voice.level) * attack;
      return signals[4] * voice.level;
    }

    process(_inputs, [channels]) {
      const samples = channels[0];
      for (let i = 0; i < samples.length; i += 1) {
        for (const op of this.operators) {
          op.rate += (op.ratio - op.rate) * glide;
          for (let j = 0; j < 5; j += 1) {
            op.weights[j] += (op.wave[j] - op.weights[j]) * glide;
            op.levels[j] += (op.sends[j] - op.levels[j]) * glide;
          }
        }
        let value = 0;
        for (const [note, voice] of this.voices) {
          value += this.tickVoice(voice);
          if (voice.released && voice.level < .0002) this.voices.delete(note);
        }
        samples[i] = .55 * Math.tanh(value * .42);
      }
      return true;
    }
  }

  registerProcessor('fm-studio', Instrument);
}

function startAudio() {
  if (audio) {
    if (audio.context.state !== 'running') return audio.context.resume().then(() => audio);
    return Promise.resolve(audio);
  }
  startingAudio ??= initializeAudio().catch(error => {
    startingAudio = undefined;
    throw error;
  });
  return startingAudio;
}

async function initializeAudio() {
  const context = new AudioContext();
  try {
    await context.resume();
    const module = 'const harmonics = ' + JSON.stringify(harmonics) + ';' + oscillator.toString() + ';(' + installProcessor.toString() + ')();';
    await context.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(module));
    const node = new AudioWorkletNode(context, 'fm-studio', { numberOfInputs: 0, outputChannelCount: [1] });
    const gain = context.createGain();
    gain.gain.value = Number(volume.value) / 100;
    const analyser = context.createAnalyser();
    analyser.fftSize = 4096;
    analyser.smoothingTimeConstant = .7;
    node.connect(gain).connect(analyser).connect(context.destination);
    audio = {
      context, node, gain, analyser,
      wave: new Float32Array(analyser.fftSize),
      spectrum: new Float32Array(analyser.frequencyBinCount),
    };
    node.port.postMessage({ type: 'patch', operators });
    analyse();
    return audio;
  } catch (error) {
    await context.close();
    throw error;
  }
}

volume.addEventListener('input', () => {
  audio?.gain.gain.setTargetAtTime(Number(volume.value) / 100, audio.context.currentTime, .01);
});

function canvasPlot(id) {
  const canvas = byId(id);
  const density = window.devicePixelRatio || 1;
  const width = Math.floor(canvas.clientWidth * density);
  const height = Math.floor(canvas.clientHeight * density);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = '#384738';
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();
  return { ctx, width, height };
}

function trace(id, value, color) {
  const { ctx, width, height } = canvasPlot(id);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6 * (window.devicePixelRatio || 1);
  ctx.beginPath();
  for (let i = 0; i <= 280; i += 1) {
    const x = i * width / 280;
    const y = value(i / 280) * height;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function drawModel() {
  const shape = harmonics[operators[selected].shape];
  trace('model', position => .5 - .36 * oscillator(position * 2 * Math.PI, shape), '#efaa7a');
}

function drawOutput() {
  if (!audio) {
    canvasPlot('wave');
    canvasPlot('spectrum');
    return;
  }
  const { analyser, context, wave, spectrum } = audio;
  analyser.getFloatTimeDomainData(wave);
  const span = Math.min(wave.length / 2, Math.round(context.sampleRate * .025));
  let start = wave.length - 2 * span;
  while (start < wave.length - span - 1 && !(wave[start] <= 0 && wave[start + 1] > 0)) start += 1;
  trace('wave', position => .5 - .95 * wave[start + Math.round(position * span)], '#b6d39b');

  analyser.getFloatFrequencyData(spectrum);
  const last = Math.floor(5000 * analyser.fftSize / context.sampleRate);
  trace('spectrum', position => 1 - Math.max(0, Math.min(1, (spectrum[Math.round(position * last)] + 95) / 70)), '#efaa7a');
}

function analyse() {
  drawOutput();
  requestAnimationFrame(analyse);
}

window.addEventListener('resize', () => {
  drawModel();
  if (!audio) drawOutput();
});
loadPatch('basic');
renderKeyboard();
drawOutput();
