# FM sound design cheat sheet

Give the sound three jobs. **Strike** gets your attention. **Body** carries the note or weight. **Tail and movement** give it a ring, a bloom, or a sense of space. Start with the job that makes the sound recognizable. Add the others one at a time.

[Plucked](#plucked) · [Metallic](#metallic) · [Impact](#impact) · [Electric piano](#electric-piano) · [More building blocks](#more-building-blocks) · [Layer a pluck, body, and bloom](#layer-a-pluck-body-and-bloom)

## Pick a route

| What you want to build | Where to do it on Digitone II |
| --- | --- |
| **A pitched sound whose brightness changes over time** | Use **FM Tone, ALGO 2, MIX −64 (X)**. **C** is the carrier you hear. **A** adds color. Set **A LEV** for how much color you get and **A DEC** for how quickly it fades with **ATRG ON**. Use **AMP** to shape the volume of the whole note. |
| **Two pitched colors in one patch** | In **ALGO 2**, **A → C → X** and **B2 → B1 → Y** are separate paths. Listen to each end of **MIX** before blending. Both paths share the track’s AMP envelope. At these direct outputs, turning a modulation envelope down can leave the underlying carrier ringing. |
| **A hit with separate weight, click, or noise** | Use **FM Drum**. **SYN 3 · LEV/DEC** shape the pitched body. **SYN 4 · TRAN/TLEV** choose and set the level of the initial hit. **NLEV** adds noise. The noise and transient share a filter and an envelope. |
| **Layers with independent volume shapes, pitch, or timing** | Use separate tracks. Copy the note to both to align the starts. Move one trig later if you want its layer to enter after the first. Adjust **AMP** and track level separately. |

**Start dry.** Use the [FM Tone starting patch](../lessons/01-fm-fundamentals.md#shared-starting-patch) for the three pitched sounds below and the [FM Drum starting patch](../lessons/iv-fm-drum-pilot.md#shared-starting-patch) for the impact. Keep the other settings from the starting patch. The settings are Digitone II OS 1.12 display values and still need hardware testing. [Elektron manual, Appendices A.2 and B.3–B.5](https://elektron.se/wp-content/uploads/2025/03/Digitone-2-User-Manual_ENG_OS1.10_250320.pdf) · [OS 1.12 machine reference](digitone-ii.md)

## Plucked

<span aria-hidden="true">🧰</span> **Set up.** Play **E5**.

- **SYN 1–3.** Set **RATIO A 3.00**, then operator A **ATK 0 · DEC 17 · END 0 · LEV 33**, and **ATRG ON**.
- **AMP.** Set **ATK 2 · DEC 44 · SUS 0 · REL 18**.

<span aria-hidden="true">👂</span> **Listen.** Hold the key long enough to hear the quick pick give way to a quieter pitched tail.

<span aria-hidden="true">🎛️</span> **Interact.** Raise **A DEC** for a pick that stays bright longer. Raise **AMP DEC** for a longer body. Change one at a time. [Picked string lesson](../lessons/13-plucked-and-bowed.md#make-a-picked-string-sound)

## Metallic

<span aria-hidden="true">🧰</span> **Set up.** Play **A5**.

- **SYN 1.** Set **RATIO A** near **1.41**. Use **SYN 4 · A RATIO OFFSET** for fine adjustment if needed.
- **SYN 2–3.** Set operator A **ATK 0 · DEC 32 · END 5 · LEV 45** and **ATRG ON**.
- **AMP.** Keep the attack fast and set **DEC 52 · SUS 0**.

<span aria-hidden="true">👂</span> **Listen.** Let the hit ring. Try to hum the pitch through the shimmer.

<span aria-hidden="true">🎛️</span> **Interact.** Compare **RATIO A 2.00** with **1.41**. At the fractional ratio, lower **A LEV** if the ring makes the note hard to follow. Leave **AMP DEC** fixed so you can compare the color at the same duration. [Metallic ratio lesson](../lessons/10-mallets-and-bells.md#076--use-an-inharmonic-ratio-without-losing-the-phrase)

## Impact

<span aria-hidden="true">🧰</span> **Set up.** Play **C3** on FM Drum.

- **SYN 1.** Set **STIM 13 · SDEP 18** for the pitch drop.
- **SYN 3.** Set body **DEC 41 · LEV 90** for the thud.
- **SYN 4.** Use **TRAN** to choose a short click. Set **TLEV 20 · NDEC 20 · NLEV 0**.

<span aria-hidden="true">👂</span> **Listen.** Hear the crack first, then the low thud. Turn **TLEV** to **0** to hear the thud by itself, then restore **20**.

<span aria-hidden="true">🎛️</span> **Interact.** Raise **SDEP** for a more obvious pitch drop. For a sandy edge, raise **NLEV** a little and keep **NDEC** short. If the impact swallows the next hit, shorten body **DEC** first. [Click and body lesson](../lessons/25-percussion-foundations.md#194--build-a-click-and-a-body-separately)

## Electric piano

<span aria-hidden="true">🧰</span> **Set up.** Play **C5**.

- **SYN 1–3.** Set **RATIO A 2.00**, then operator A **ATK 0 · DEC 22 · END 4 · LEV 49**, and **ATRG ON**.
- **AMP.** Set **ATK 2 · DEC 53 · SUS 44 · REL 25**.

<span aria-hidden="true">👂</span> **Listen.** Hold the key and hear the bright metal tap fade into a softer tone. Then play two short higher notes to hear how the same patch answers a chord.

<span aria-hidden="true">🎛️</span> **Interact.** Raise **A DEC** for a longer tine sound. For a more expressive patch, map velocity to **A LEV** so stronger hits brighten the strike. [Electric piano lesson](../lessons/09-electric-keys.md#make-an-electric-piano-answer) · [Velocity setup](../lessons/09-electric-keys.md#067--give-velocity-two-different-jobs)

## More building blocks

| Add this | Start here | Use it for |
| --- | --- | --- |
| **Click or mallet tap** | Use **FM Drum · TRAN/TLEV** for a click. For a pitched mallet tap, try **FM Tone · RATIO A 3.00**, short **A DEC**, and **END 0**. [Wooden mallet](../lessons/ii-instruments-pilot.md#073--wooden-mallet) | A shorter, clearer attack on a kick, key, or bass. |
| **Pitch snap** | On **FM Drum · SYN 1**, keep **STIM** short and bring up **SDEP**. Hum the tail before and after so you can tune the body. [Tuned kick](../lessons/25-percussion-foundations.md#193--tune-a-sine-kick-by-its-tail) | A kick with punch, an electronic tom, or a longer falling zap. |
| **Breath, scrape, or dust** | Bring up **FM Drum · NLEV** with a short **NDEC** for dust. Lengthen **NDEC** for a rush, then narrow **BASE/WDTH** by ear. [Noise burst](../lessons/25-percussion-foundations.md#195--shape-a-noise-burst) | Air before a reed sound or grit above an impact. |
| **Sine sub** | On a separate FM Tone track at **MIX −64**, use **C 1.00 · A LEV 0**. Play the same note or go down an octave. [Sine carrier](../lessons/01-fm-fundamentals.md#001--hear-the-carrier) | Extra low weight under a sound whose main character sits higher. |
| **Hollow reed or bass** | Use **FM Tone · C 1.00 · A 2.00** and bring up **A LEV** gradually. Use a low **A END** with **ATRG ON** if you want the buzz mainly at the start. [Ratio comparison](../lessons/01-fm-fundamentals.md#003--hear-what-the-ratio-changes) | A round bass with bite, or a hollow held reed tone. |
| **Octave layer** | In **FM Tone ALGO 2**, set **RATIO B 2.00 / 3.00** and bring Y in from **MIX −64** toward **−32**. [Layered keys](../lessons/14-classic-fm-architecture.md#make-an-octave-layered-key-sound) | A brighter layer over the same melody, especially on a phrase ending. |
| **Feedback grit** | In **FM Tone ALGO 2**, listen at Y with **MIX +63** and use **B LEV 70**. Compare **FDBK 0** and **24** at similar loudness. [Feedback stab](../lessons/02-feedback.md#make-a-gritty-synth-stab) | An extra edge on a stab, bass accent, or noisy hit. |
| **Second ring** | Blend a pitched, higher Y branch under X, or duplicate a dry strike on another track and add **COMB−** with low filter feedback. [Metal bar](../lessons/10-mallets-and-bells.md#077--make-a-pitched-metal-bar-from-two-decay-lengths) · [Hollow resonance](../lessons/18-material-sounds.md#140--give-wood-a-short-hollow-resonance) | Bell overtones, a hollow shell, or the sound of a struck object ringing. |
| **Late bloom** | Let the main note start, then increase **ADEL** or slow **A ATK** on FM Tone. Hold the note long enough to hear the change. [Envelope lesson](../lessons/04-envelopes.md#025--separate-the-onset-of-sound-from-the-onset-of-brightness) | A reed that opens after the note starts, or a pad that brightens behind a pluck. |
| **Slow motion** | In **MOD**, try a slow sine LFO with a small depth on **A LEV**. Keep the carrier ratio steady. [Moving drone](../lessons/17-drones.md#make-a-drone-that-breathes-at-one-pitch) | Brightness that rises and falls while the pitch stays put. |
| **Beating and shimmer** | Play the same clean note on two tracks. Move **SYN 4 · C RATIO OFFSET** slightly on one until their combined level pulses slowly. [Close-tone beating](../lessons/17-drones.md#131--let-two-close-tones-beat) | A held pad or metal ring with motion you can hear even in mono. |
| **A tail in space** | Start dry and raise the delay or reverb send a little. Cut the send back until the next attack stays clear. [Delay lesson](../lessons/20-moving-atmospheres.md#158--let-a-delay-repeat-a-change-in-tone) | A quiet echo after a pluck or a room around an isolated impact. |

## Layer a pluck, body, and bloom

1. **Strike.** Build the pluck above on track 1 and play **E5**. Keep its **AMP SUS 0** so it falls away even while you hold the note.
2. **Body.** On track 2, start from the clean FM Tone patch at X with **A LEV 0**. Put **E5** on the same trig. Set **AMP ATK 12 · SUS 55 · REL 24** and bring this track up quietly beneath the pluck.
3. **Bloom.** On track 2, set **RATIO A 2.00**, then set **SYN 2 · A ATK 12 · DEC 32 · END 0 · LEV 28** and **SYN 3 · ATRG ON · ADEL 28**. Give both trigs a half-note **LEN**. Listen for the click, then the note, then a little brightness arriving over it.

<span aria-hidden="true">🎵</span> **Make music.** Put the pluck on every note of a short phrase and add the bloom track only to the last note. If the bloom swallows the pluck, lower the second track. If you can’t hear it arrive, lengthen its note or temporarily solo it before setting the final balance.
