'use strict';

const routingMode = document.querySelector('#routing-mode');
const routingPath = document.querySelector('#routing-path');
const routingDepth = document.querySelector('#routing-depth');
const routingMix = document.querySelector('#routing-mix');
const routingPlay = document.querySelector('#routing-play');
const routingStop = document.querySelector('#routing-stop');
const routingStatus = document.querySelector('#routing-status');
let routingAudio;
let processorLoaded = false;
let currentTone;

function routingSample(phase, serial, depth, mix) {
  const b1 = Math.sin(phase * 1.5 + depth * Math.sin(phase * 2.5));
  const a = Math.sin(phase * 2 + serial * .85 * b1);
  const c = Math.sin(phase + 1.3 * a);
  return (1 - mix) * c + mix * b1;
}

function showRouting() {
  routingPath.textContent = routingMode.value === 'serial'
    ? 'X: B2 → B1 → A → C\nY: B2 → B1'
    : 'X: A → C\nY: B2 → B1';
  document.querySelector('#routing-depth-value').value = Number(routingDepth.value).toFixed(2);
  const mix = Number(routingMix.value);
  document.querySelector('#routing-mix-value').value = 'X ' + (100 - mix) + '% · Y ' + mix + '%';
}

function routingSettings() {
  return {
    serial: Number(routingMode.value === 'serial'),
    depth: Number(routingDepth.value),
    mix: Number(routingMix.value) / 100,
  };
}

async function loadProcessor(context) {
  const module = `
    ${routingSample.toString()}
    const step = 2 * Math.PI * 220 / sampleRate;

    class RoutingTone extends AudioWorkletProcessor {
      static get parameterDescriptors() {
        return ['serial', 'depth', 'mix'].map(name => ({ name, defaultValue: 0 }));
      }

      constructor() {
        super();
        this.phase = 0;
      }

      process(_inputs, [output], { serial, depth, mix }) {
        const samples = output[0];
        for (let i = 0; i < samples.length; i += 1) {
          samples[i] = .12 * routingSample(
            this.phase,
            serial.length === 1 ? serial[0] : serial[i],
            depth.length === 1 ? depth[0] : depth[i],
            mix.length === 1 ? mix[0] : mix[i]
          );
          this.phase = (this.phase + step) % (4 * Math.PI);
        }
        return true;
      }
    }

    registerProcessor('fm-bible-routing', RoutingTone);
  `;
  await context.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(module));
}

for (const control of [routingMode, routingDepth, routingMix]) {
  control.addEventListener('input', () => {
    showRouting();
    if (!currentTone) return;
    const now = routingAudio.currentTime;
    for (const [name, value] of Object.entries(routingSettings())) {
      currentTone.source.parameters.get(name).setTargetAtTime(value, now, .012);
    }
  });
}
showRouting();

routingPlay.addEventListener('click', async () => {
  routingPlay.disabled = true;
  try {
    routingAudio ??= new AudioContext();
    await routingAudio.resume();
    if (!processorLoaded) {
      await loadProcessor(routingAudio);
      processorLoaded = true;
    }
    const source = new AudioWorkletNode(routingAudio, 'fm-bible-routing', {
      numberOfInputs: 0,
      outputChannelCount: [1],
      parameterData: routingSettings(),
    });
    const gain = routingAudio.createGain();
    gain.gain.value = 0;
    source.connect(gain).connect(routingAudio.destination);
    gain.gain.setTargetAtTime(1, routingAudio.currentTime, .005);
    currentTone = { source, gain };
    routingStop.disabled = false;
    routingStatus.textContent = 'Playing. Changes take effect as you listen.';
  } catch {
    routingPlay.disabled = false;
    routingStatus.textContent = 'Audio could not start in this browser.';
  }
});

routingStop.addEventListener('click', () => {
  if (!currentTone) return;
  const { source, gain } = currentTone;
  currentTone = undefined;
  gain.gain.setTargetAtTime(0, routingAudio.currentTime, .005);
  setTimeout(() => {
    source.disconnect();
    gain.disconnect();
  }, 40);
  routingPlay.disabled = false;
  routingStop.disabled = true;
  routingStatus.textContent = 'Stopped.';
});
