# Chapter 26 — Iconic drum machines

Build your own electronic drum kit from FM Drum. Give the kick a clean low body, the snare a balance of pitch and noise, and the higher hits distinct lengths and attacks. Put all eight sounds into one pattern.

## Make a short, hard kick for a drum kit

Load the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch).

- **SYN 1.** Set **STIM 9 · SDEP 46**.
- **SYN 3.** Set the body to **DEC 34 · LEV 88**.
- **SYN 4.** Keep **NLEV 0**, choose a short click with **TRAN**, and set **TLEV 24**.

Tap **C3**, then set **TLEV 0** and tap it again. Listen for the front of the hit.

**What the controls do.** **TRAN** selects the shape of the transient, the brief sound at the front of the kick. **TLEV** sets its level, and **0** mutes that part. The click and noise share a filter and envelope. Leave the body settings fixed to hear what the click adds.

<span aria-hidden="true">🎵</span> **Where it fits.** The low body supplies the weight. The short transient makes the kick easier to place in the beat. Use it under a busy hat rhythm when a longer kick blurs the subdivisions.

### Loop while you tweak

**124 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 5, 9, 13 | C3 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** Will turning up TLEV add a sharper leading edge or make the low body last longer? Compare TLEV 0 and 24 at similar playback levels.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At 24 the kick should speak sooner against the pulse while the body decay remains set to 34. Check TRAN and TLEV if the attacks sound the same.</p>
</details>

[Try the full comparison in 202](#202--give-a-short-kick-a-hard-leading-edge) · [Go to the final build](#build-a-full-electronic-kit-around-one-short-groove)

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Begin each sound with the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch) unless an exercise names another starting point.

Compare hits at fixed velocity. Roland’s originals provide listening targets for these FM patches. [TR-808 owner’s manual](https://cdn.roland.com/assets/media/pdf/TR-808_OM.pdf) · [TR-909 story](https://www.roland.com/uk/promos/roland-tr-909/) · [Kick pilot 201](iv-fm-drum-pilot.md#201--deep-sub-kick) · [Hat pilot 205](iv-fm-drum-pilot.md#205--metallic-hi-hat)

## 202 — Give a short kick a hard leading edge

Add a harder first instant to a short kick. Listen for a defined edge while the low body still carries the hit.

<span aria-hidden="true">👂</span> **Listen.** Tap the kick a few times. Listen for a short click at the start and the low note that follows. Compare that separation with the longer ring in the 201 kick.

<span aria-hidden="true">🧰</span> **Set up.** Set C3, STIM 9, SDEP 46, body DEC 34 and LEV 88. Leave NLEV zero. Select a short click-like TRAN and compare TLEV 0 and 24. Keep the sustain gate long enough for the whole hit.

<span aria-hidden="true">🎛️</span> **Experiment.** Lengthen STIM to 20 at the same SDEP. Match loudness and determine whether pitch motion or the click best cuts through eighth-note hats.

<span aria-hidden="true">🎵</span> **Use it.** Keep 201 for a long ending accent and use 202 for the repeated pulse.

## 203 — Build a pitched electronic snare

Start the snare with a short pitched body. Tune and shape that tone before adding the broader noisy part in the next exercise.

<span aria-hidden="true">👂</span> **Listen.** Listen for a short pitched body underneath a broader noise attack. Try each layer alone before balancing them.

<span aria-hidden="true">🧰</span> **Set up.** Set G4, STIM 8, SDEP 8, body DEC 22, LEV 72, A ratio 2.00, MOD 22, DEC 12 and END 0. Leave B, noise and transient muted. Compare the resulting tone with A MOD 0.

<span aria-hidden="true">🎛️</span> **Experiment.** Add a second starting-patch track at E5, with body DEC 16 and LEV 38, on the same trig. Compare aligned hits against one modest positive microtiming change on the higher layer.

<span aria-hidden="true">🎵</span> **Use it.** Program a backbeat that uses the single body normally and the double body once at the turn of the phrase.

**Optional references.** [Gordon Reid’s snare synthesis demonstrations](https://www.soundonsound.com/techniques/practical-snare-drum-synthesis)

## 204 — Balance the noise against the snare body

Blend noise with the snare’s pitched body. Bring up the noise until it provides the snap while you can still hear the drum underneath.

<span aria-hidden="true">👂</span> **Listen.** Compare a short snare that marks the beat with a version that leaves a long wash of noise. Listen for where the noise starts to cover the low body. The TR-808’s SNAPPY control is a historical parallel.

<span aria-hidden="true">🧰</span> **Set up.** Start from the single-track 203 patch. Set NLEV 64, NDEC 29, NHLD 0 and BASE 38 with WDTH open. Keep TLEV 0 and GRAN smooth. Compare body-only, noise-only and combined recordings.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare NDEC 15 and 38 while keeping the body fixed. Match perceived level before choosing the longer tail for a sparse pattern.

<span aria-hidden="true">🎵</span> **Use it.** Use the shorter snare on a busy beat. Put the longer tail on the last backbeat with an empty space afterward.

## 206 — Make a two-pitch cowbell

Blend two pitches closely enough to sound like one cowbell. Listen for the interval underneath the buzzy strike.

<span aria-hidden="true">👂</span> **Listen.** Hear each dry pitch, then trigger both together. Aim for a short buzzy edge with both pitches still identifiable.

<span aria-hidden="true">🧰</span> **Set up.** Use two FM Drum tracks, C6 and G6. Keep SDEP and NLEV zero. Use the same brighter OP.C waveform on both, body DEC 22 and 17, and LEV 60 and 45 respectively. Trigger them together at center pan.

<span aria-hidden="true">🎛️</span> **Experiment.** Return both carriers to sine and compare at similar loudness. Restore the bright waveform and move the high tone down one semitone. Write the interval that leaves the two pitches distinguishable.

<span aria-hidden="true">🎵</span> **Use it.** Make an offbeat reply after the snare, then save a simpler one-track version with only the low voice for the kit.

**Optional references.** [Roland’s TR-808 listening guide](https://articles.roland.com/listening-guide-the-future-is-still-808-ep-02-the-worldwide-takeover/)

## 207 — Tune a synthetic tom fill

Set the pitches of several toms so a fill has a clear contour. Keep their attacks related while the tails change note.

<span aria-hidden="true">👂</span> **Listen.** Hear the pitch difference between high and low toms on the timing of a fill. Focus on the tails.

<span aria-hidden="true">🧰</span> **Set up.** Use G3, C4 and G4 with STIM 15, SDEP 18, body DEC 37 and LEV 85. Keep A ratio 2.00 with MOD 18, DEC 18, END 0. Turn noise and transient off.

<span aria-hidden="true">🎛️</span> **Experiment.** Reduce SDEP to 4 and compare how quickly the pitch becomes recognizable. Restore the sweep and shorten the highest hit’s body DEC to 23.

<span aria-hidden="true">🎵</span> **Use it.** Put the three notes on the last three eighths of a four-bar phrase. Leave the bass drum clear on the next downbeat.

## 208 — Give a clap several short attacks

Make several rapid small attacks read as one clap. Follow the clustered onset into the more diffuse noise that trails it.

<span aria-hidden="true">👂</span> **Listen.** Listen for a compact burst of repeated hits and then a more diffuse hiss. The repetitions should read as one clap.

<span aria-hidden="true">🧰</span> **Set up.** Copy [195’s isolated noise](25-percussion-foundations.md#195--shape-a-noise-burst) across two tracks. Use NDEC 9, NLEV 58 and BASE 45 on the first and NDEC 24, NLEV 43 and BASE 36 on the second. At 112 BPM put both on beat 2.

Add a repeated onset using the first track’s retrig function on that step. Start with a fast retrig rate and a short retrig length, or place three offsets in a recorder over the first 35 ms.

<span aria-hidden="true">🎛️</span> **Experiment.** Bypass the retrig and compare at matched peak level. Then move the tail slightly later and hear when it splits off into its own hit.

<span aria-hidden="true">🎵</span> **Use it.** Use the dry clap with a snare on one backbeat and expose it alone on the other.

**Optional references.** [Roland TR-707 examples](https://www.roland.com/us/products/rc_tr-707/)

## Build a full electronic kit around one short groove

Use the low kick from **201** or hard kick from **202**, the pitched and noise-layered snare from **203–204**, and the metal hat from **205**. Start with a basic four-beat pattern so you can hear whether the kick and backbeat stay distinct.

Add the cowbell as a reply, use the tom pitches in a fill and put the clap on one exposed backbeat. In a second pass trade the kick version and open one hat. Keep the changes that help the beat read at matched playback levels.

### Check your result

**At the instrument.** Solo the kick and snare to check their tails, then add the hats. If the backbeat gets lost, reduce the hat’s ring or noise before changing the snare.

<span aria-hidden="true">🎵</span> **In the music.** Play the eight sounds in one pattern. Leave at least one place where the listener can hear a supporting voice without the kick or snare on top.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Add the short kick to a busy hat pattern. Lower TLEV if the kick’s click starts to compete with the hats.

**Chapter assignment.** Build an eight-sound kit using 201–208 and play one eight-bar pattern. Export two bars of the kit with one voice at a time. Name the reference voices, note where you made an original adaptation, and record the selected carrier waveform or TRAN where used.
