'use strict';

const routingMode = document.querySelector('#routing-mode');
const routingPath = document.querySelector('#routing-path');
const routingDepth = document.querySelector('#routing-depth');
const routingMix = document.querySelector('#routing-mix');
const routingPlay = document.querySelector('#routing-play');
const routingStop = document.querySelector('#routing-stop');
const routingStatus = document.querySelector('#routing-status');
let routingAudio;
let currentTone;

function routingSample(phase, serial, depth, mix) {
  const b1 = Math.sin(phase * 1.5 + depth * Math.sin(phase * 2.5));
  const a = Math.sin(phase * 2 + (serial ? .85 * b1 : 0));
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

function buildRoutingBuffer(audio, serial, depth, mix) {
  const sampleCount = Math.round(audio.sampleRate * 1.5);
  const buffer = audio.createBuffer(1, sampleCount, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < sampleCount; index += 1) {
    const time = index / audio.sampleRate;
    const fade = Math.min(1, time / .015, (sampleCount - index - 1) / (audio.sampleRate * .04));
    samples[index] = .12 * fade * routingSample(2 * Math.PI * 220 * time, serial, depth, mix);
  }
  return buffer;
}

for (const control of [routingMode, routingDepth, routingMix]) {
  control.addEventListener('input', showRouting);
}
showRouting();

routingPlay.addEventListener('click', async () => {
  routingPlay.disabled = true;
  try {
    routingAudio ??= new AudioContext();
    await routingAudio.resume();
    const source = routingAudio.createBufferSource();
    source.buffer = buildRoutingBuffer(
      routingAudio, routingMode.value === 'serial', Number(routingDepth.value), Number(routingMix.value) / 100
    );
    const gain = routingAudio.createGain();
    source.connect(gain).connect(routingAudio.destination);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      currentTone = undefined;
      routingPlay.disabled = false;
      routingStop.disabled = true;
      routingStatus.textContent = 'Ready.';
    };
    source.start();
    currentTone = { source, gain };
    routingStop.disabled = false;
    routingStatus.textContent = 'Playing. Changes apply to the next tone.';
  } catch {
    routingPlay.disabled = false;
    routingStatus.textContent = 'Audio could not start in this browser.';
  }
});

routingStop.addEventListener('click', () => {
  if (!currentTone) return;
  const { source, gain } = currentTone;
  const now = routingAudio.currentTime;
  gain.gain.setTargetAtTime(0, now, .006);
  source.stop(now + .03);
  routingStop.disabled = true;
});
