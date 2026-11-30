# FM building blocks

Pick one job for the sound you want to add. A click can mark the beat, a sub can carry the weight, and a hollow ring can give the hit a shape. Get each part working by itself, then bring the parts together at low levels.

[Strike](#strike) · [Body](#body) · [Resonance](#resonance) · [Movement and space](#movement-and-space) · [Digitone II layers beyond FM](#digitone-ii-layers-beyond-fm) · [Starter recipes](fm-sound-design-cheat-sheet.md)

Use the [FM Tone starting patch](../lessons/01-fm-fundamentals.md#shared-starting-patch) or the [FM Drum starting patch](../lessons/iv-fm-drum-pilot.md#shared-starting-patch) as indicated. Values are starting points for Digitone II OS 1.12. The recipes are awaiting hardware testing.

## Strike

### Click

<span aria-hidden="true">🧰</span> **Set up.** On **FM Drum · SYN 4**, choose a short **TRAN** and start with **TLEV 20 · NDEC 20 · NLEV 0**. Temporarily set **SYN 3 · LEV 0** to hear the click by itself.

<span aria-hidden="true">👂</span> **Listen.** The hit should mark a point in time and clear quickly. <span aria-hidden="true">🎵</span> **Pair it with** the [sine sub](#sine-sub) for a kick with a clear front. [Click and body lesson](../lessons/25-percussion-foundations.md#194--build-a-click-and-a-body-separately)

### Pitched mallet tap

<span aria-hidden="true">🧰</span> **Set up.** On **FM Tone**, play **C5**. Use **SYN 1 · RATIO A 3.00**, **SYN 2 · A ATK 0 · DEC 15 · END 0 · LEV 24**, and **SYN 3 · ATRG ON**. Set **AMP SUS 0** and try **DEC 45**.

<span aria-hidden="true">👂</span> **Listen.** Hear a bright tap followed by a little pitch. <span aria-hidden="true">🎵</span> **Pair it with** a [tracked comb tube](#tracked-comb-tube) for a struck hollow object. [Wooden mallet lesson](../lessons/ii-instruments-pilot.md#073--wooden-mallet)

### Pitch snap

<span aria-hidden="true">🧰</span> **Set up.** On **FM Drum · SYN 1**, play **C3** and compare **SDEP 0** and **18** at **STIM 13**. Keep body decay fixed.

<span aria-hidden="true">👂</span> **Listen.** The first instant should bend into a low note you can hum. <span aria-hidden="true">🎵</span> **Pair it with** a [click](#click) to separate the beat from the weight. [Tune a sine kick](../lessons/25-percussion-foundations.md#193--tune-a-sine-kick-by-its-tail)

### Breath, scrape, or dust

<span aria-hidden="true">🧰</span> **Set up.** On **FM Drum**, turn body **LEV** and **TLEV** to 0. On **SYN 4**, try **NLEV 40** and compare **NDEC 14** and **38**. Use **BASE/WDTH** to narrow the sound if needed.

<span aria-hidden="true">👂</span> **Listen.** The short pass gives you dust or a tick. The longer one gives you a rush. <span aria-hidden="true">🎵</span> **Pair it with** a [hollow reed](#hollow-reed-or-bass) on a separate track to suggest breath before the note. [Shape a noise burst](../lessons/25-percussion-foundations.md#195--shape-a-noise-burst)

## Body

### Sine sub

<span aria-hidden="true">🧰</span> **Set up.** On **FM Tone, ALGO 2**, use **MIX −64 · C 1.00 · A LEV 0**. Play the same note as the main part or try an octave below it.

<span aria-hidden="true">👂</span> **Listen.** Hum the low note and make sure it clears before the next important bass or kick hit. <span aria-hidden="true">🎵</span> **Pair it with** [feedback grit](#feedback-grit) on a separate track to give a bass line a sharp top and a clean low end.

### Hollow reed or bass

<span aria-hidden="true">🧰</span> **Set up.** On the FM Tone starting patch, use **SYN 1 · C 1.00 · A 2.00** and raise **SYN 2 · A LEV** toward **30**. Try **A DEC 16 · A END 0 · ATRG ON** if you want the bite mainly at the start.

<span aria-hidden="true">👂</span> **Listen.** Keep the note easy to hum underneath the hollow edge. <span aria-hidden="true">🎵</span> **Pair it with** [late bloom](#late-bloom) for a reed that opens into a held note. [Ratio comparison](../lessons/01-fm-fundamentals.md#003--hear-what-the-ratio-changes)

### Octave layer

<span aria-hidden="true">🧰</span> **Set up.** On **FM Tone, ALGO 2**, set **SYN 1 · RATIO B 2.00 / 3.00** and **SYN 2 · B LEV 70**. Bring Y in from **MIX −64** toward **−32**.

<span aria-hidden="true">👂</span> **Listen.** Aim to hear an upper pitch while you can still hum the lower one. <span aria-hidden="true">🎵</span> **Pair it with** the [electric-piano patch](fm-sound-design-cheat-sheet.md#electric-piano) and bring it up only at a phrase ending. [Octave-layer lesson](../lessons/14-classic-fm-architecture.md#make-an-octave-layered-key-sound)

### Feedback grit

<span aria-hidden="true">🧰</span> **Set up.** On **FM Tone, ALGO 2**, use **MIX +63** and **RATIO B 1.00 / 2.00**. Set **B LEV 70**. Compare **SYN 1 · FDBK 0** and **24** at similar loudness.

<span aria-hidden="true">👂</span> **Listen.** Look for roughness you can hear even after matching the levels. <span aria-hidden="true">🎵</span> **Pair it with** a [sine sub](#sine-sub) and use the grit only on the last bass hit. [Feedback stab lesson](../lessons/02-feedback.md#make-a-gritty-synth-stab)

## Resonance

### Second ring

<span aria-hidden="true">🧰</span> **Set up.** Copy a short strike so you have one dry track and one ringing track. On the copy choose **FLTR 1 · COMB−**, set **ENV 0**, and bring up filter **FDBK** from a low setting. Sweep **FREQ** between hits.

<span aria-hidden="true">👂</span> **Listen.** Aim for a ring that feels like the same strike heard through a hollow body. <span aria-hidden="true">🎵</span> **Pair it with** a [pitched mallet tap](#pitched-mallet-tap). [Hollow resonance lesson](../lessons/18-material-sounds.md#140--give-wood-a-short-hollow-resonance)

### Tracked comb tube

Use **COMB−** as the resonator and a brief noise burst as the strike. **FLTR 2 · KEY.T** follows the note and affects the filter selected on **FLTR 1**. On COMB−, **FREQ** sets the resonant frequencies. Keep filter feedback low when setting the patch because high values can get loud. [Elektron manual, §11.6 and Appendix A.3.4](https://www.elektron.se/wp-content/uploads/2025/10/Digitone-2-User-Manual_ENG_OS1.10D_251022.pdf)

<span aria-hidden="true">🧰</span> **Set up.**

1. On **FM Drum**, set **SYN 3 · body LEV 0** and **SYN 4 · TLEV 0 · NLEV 40 · NDEC 14**. Use a long enough gate to hear what rings after the noise burst.
2. Press **[FUNC] + [SYN]**, move to the **FLTR** category, and select **COMB−**. On **FLTR 1**, set **ENV 0** and raise **FDBK** from low just until the ring is audible. On **FLTR 2**, start at **KEY.T 0**. Play **C5** repeatedly and move **FLTR 1 · FREQ** to tune the ring by ear. Compare it with a clean C5 on a spare track if you want a reference.
3. Raise **FLTR 2 · KEY.T** and alternate **C5** and **C6**. Adjust the tracking amount by ear, then check **G5**. If you need an exact note the tracking does not reach, hold that trig and lock **FLTR 1 · FREQ** to the value that sounds in tune.

<span aria-hidden="true">👂</span> **Listen.** At zero tracking, the same noise burst should produce roughly the same ring across the keys. With tracking up, the ring should rise on higher notes. Listen after the noise stops so you are tuning the tube sound itself.

<span aria-hidden="true">🎛️</span> **Interact.** With the same short strike, try **COMB+** and tune its ring again at **C5**. Listen for a more string-like resonance. On either version, lower filter **LPF** for a darker ring.

<span aria-hidden="true">🎵</span> **Make music.** Tap **C5, G5, C6** as a three-note answer. Layer a [pitched mallet tap](#pitched-mallet-tap) quietly above it for definition. Leave the last hit exposed so you hear the tube ring on.

### Beating and shimmer

<span aria-hidden="true">🧰</span> **Set up.** Play the same clean FM Tone note on two tracks at similar levels. Move **SYN 4 · C RATIO OFFSET** slightly on one copy.

<span aria-hidden="true">👂</span> **Listen.** Find the offset where you can count the swells as the tones combine. <span aria-hidden="true">🎵</span> **Pair it with** a [second ring](#second-ring) for an uneasily moving metal tail. [Close-tone beating lesson](../lessons/17-drones.md#131--let-two-close-tones-beat)

### A tail in space

<span aria-hidden="true">🧰</span> **Set up.** Play one dry hit. Raise its **delay or reverb send** a little and leave a gap after it.

<span aria-hidden="true">👂</span> **Listen.** See whether the tail suggests an echo or a room while the next dry attack stays clear. <span aria-hidden="true">🎵</span> **Pair it with** a [tracked comb tube](#tracked-comb-tube) to put a short hollow note in a larger space. [Delay lesson](../lessons/20-moving-atmospheres.md#158--let-a-delay-repeat-a-change-in-tone)

## Movement and space

### Late bloom

<span aria-hidden="true">🧰</span> **Set up.** On the FM Tone starting patch use **SYN 1 · RATIO A 2.00** and **SYN 2 · A ATK 12 · DEC 32 · END 0 · LEV 28**. On **SYN 3**, set **ATRG ON · ADEL 28** and hold the note.

<span aria-hidden="true">👂</span> **Listen.** Hear a plain note first and the brightness arriving after it. <span aria-hidden="true">🎵</span> **Pair it with** a pluck on a separate track. [Two-track walkthrough](fm-sound-design-cheat-sheet.md#layer-a-pluck-body-and-bloom)

### Carrier swell

<span aria-hidden="true">🧰</span> **Set up.** On **FM Tone**, choose **ALGO 8** and set **C 1.00 · RATIO B 2.00 / 3.00 · A LEV 0**. Set **B LEV 43 · B ATK 18 · B DEC 24 · B END 0 · BTRG ON**. Hold a note with **AMP SUS 127** and compare the two ends of **MIX**.

<span aria-hidden="true">👂</span> **Listen.** The direct C tap at X should stay steady. At Y, listen for the upper layer to rise and fall with the B envelope. <span aria-hidden="true">🎵</span> **Pair it with** a short pluck by blending a little Y into the held sound. [Direct and enveloped taps](../lessons/03-routing.md#022--hear-a-direct-tap-and-an-enveloped-tap)

### Slow motion

<span aria-hidden="true">🧰</span> **Set up.** On FM Tone, set **RATIO A 2.00 · A LEV 28 · ATRG OFF**. In **MOD**, send a sine LFO to **SYN 2 · A LEV** with **SPD 8 · MULT ×1 · MODE FREE · DEP +12**.

<span aria-hidden="true">👂</span> **Listen.** Brightness should rise and fall while the pitch stays put. <span aria-hidden="true">🎵</span> **Pair it with** the [octave layer](#octave-layer) and move only the lower branch so the top note stays steady. [Drone lesson](../lessons/17-drones.md#make-a-drone-that-breathes-at-one-pitch)

### Filter sweep

<span aria-hidden="true">🧰</span> **Set up.** Give an FM Tone note enough brightness to filter. Select **FLTR 1 · MULTI-MODE**, choose the low-pass end of **TYPE**, and try **FREQ 60 · RESO 16 · ATK 0 · DEC 35 · SUS 0 · ENV +28**. Keep **FLT.T** enabled and **FLTR 2 · DEL 0** for the comparison.

<span aria-hidden="true">👂</span> **Listen.** Swap **ENV +28** for **−28** and hear the two opposite motions from the same source. <span aria-hidden="true">🎵</span> **Pair it with** [feedback grit](#feedback-grit) to keep a stab bright at the front and clear space after it. [Filter envelope lesson](../lessons/06-filters-gain-effects.md#042--open-a-filter-in-either-direction)

## Digitone II layers beyond FM

Select these machines on a spare audio track from **[FUNC] + [SYN] → SYN**. Give the layer its own AMP envelope and track level so you can blend it with an FM voice.

### Wavetone pulse movement

<span aria-hidden="true">🧰</span> **Set up.** On **WAVETONE**, use **SYN 2 · TBL1 PRIM · MOD OFF**. On **SYN 1**, set **LEV2 0**, bring up **LEV1**, and choose the square wave with **WAV1**. Hold a note and compare **PD1** near center with a small move away from center.

<span aria-hidden="true">👂</span> **Listen.** Hear the body change from a broad square to a thinner pulse as its width changes. <span aria-hidden="true">🎛️</span> **Interact.** Assign a slow sine LFO to **PD1** at a small depth to keep that color moving. <span aria-hidden="true">🎵</span> **Pair it with** an [FM mallet tap](#pitched-mallet-tap) for an animated body under a clean strike. [Elektron manual, Appendix A.2.3](https://www.elektron.se/wp-content/uploads/2025/10/Digitone-2-User-Manual_ENG_OS1.10D_251022.pdf)

### Swarmer moving bed

<span aria-hidden="true">🧰</span> **Set up.** On **SWARMER**, set **TUNE 0**, choose a saw for **SWRM**, and start with **ANIM 0**. Hold a note and raise **MIX** until you can hear the swarm beside the main oscillator. Bring up **DET** slowly. Use an AMP attack slow enough for the bed to enter behind the lead.

<span aria-hidden="true">👂</span> **Listen.** Find the point where the layer feels wider while the note stays easy to follow. <span aria-hidden="true">🎛️</span> **Interact.** Raise **ANIM** a little to make the detuned voices move at different rates. <span aria-hidden="true">🎵</span> **Pair it with** a [late FM bloom](#late-bloom) or hold it through the last note of a pluck phrase. [Elektron manual, Appendix A.2.4](https://www.elektron.se/wp-content/uploads/2025/10/Digitone-2-User-Manual_ENG_OS1.10D_251022.pdf)
