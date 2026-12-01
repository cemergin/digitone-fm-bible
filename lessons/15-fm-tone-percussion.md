# Chapter 15 — Percussion with FM Tone

Turn FM Tone into a percussion kit. Separate the pitched body, hard onset and metallic ring, then compare how FM Tone and FM Drum handle one rhythmic role. Finish with three sounds you can tell apart in a groove.

## Make a pitched electronic tom

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A** near **1.41**.
- **SYN 2.** Set operator A to **ATK 0 · DEC 15 · END 0 · LEV 30**.
- **SYN 3.** Set **ATRG ON**.
- **AMP.** Set **ATK 2 · DEC 45 · SUS 0**.

Tap **A3**, then **E4**. Hum the pitch left after the rough edge fades.

**What the controls do.** The fractional **A ratio** gives the strike overtones that can sound rough or bell-like. **A DEC** sets how long that rough edge hangs on with **ATRG ON**. **AMP DEC** sets how long you can hear the follow-through after that edge fades.

<span aria-hidden="true">🎵</span> **Where it fits.** The modulation makes the first part of the hit rougher. The cleaner tail lets you tune the tom and play a two-note fill.

### Loop while you tweak

**110 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 11 | A3 | 1/8 |
| 7, 14 | E4 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Will a shorter A DEC make the tom easier to tune by ear? Compare 15 and 8 with fixed AMP settings and hum the last two notes.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At 8, the rough edge should fade sooner so the two pitches are easier to follow. If both hits already sound clean, restore 15 and listen to the first instant of the higher hit.</p>
</details>

[Try the full comparison in 114](#114--make-a-pitched-tom-from-an-envelope) · [Go to the final build](#build-a-three-voice-fm-tone-kit)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start with [113, FM Tone kick](ii-instruments-pilot.md#113--fm-tone-kick) and keep the [FM Drum kick](iv-fm-drum-pilot.md#201--deep-sub-kick) for comparison.

Unless specified, restore the [dry starting patch](01-fm-fundamentals.md#shared-starting-patch) and use AMP ADSR with a fast attack, sustain 0 and a gate longer than the intended hit. Match playback levels when comparing attacks.

## 114 — Make a pitched tom from an envelope

Give a synthetic tom an attack that falls away into a clear pitch. The ringing part should make the drum usable at more than one note.

<span aria-hidden="true">👂</span> **Listen.** Hear the short attack of the FM Tone kick, then follow the pitch that remains. Keep the new drum ringing long enough to hear a clearer note.

<span aria-hidden="true">🧰</span> **Set up.** At A3 use ALGO 2 X, C 1.00, A near 1.41, LEV 30, A DEC 15, END 0 and ATRG ON. Set AMP DEC 45. Record an exposed note and compare the same settings at E4.

<span aria-hidden="true">🎛️</span> **Experiment.** Raise A END to 15 for a separate take. Compare which is easier to tune by ear from its tail. Shorten AMP DEC before changing the input note if adjacent hits overlap.

<span aria-hidden="true">🎵</span> **Use it.** Use A3 and E4 as low and high answers to the kick in 113. Alter decay on only the lower hit.

**Optional references.** [Reid’s pitched percussion study](https://www.soundonsound.com/techniques/synthesizing-percussion)

## 115 — Make a bright closed hat

Make a closed hat from a short metallic edge. Trim the tail so the hit marks time without smearing the next subdivision.

<span aria-hidden="true">👂</span> **Listen.** Listen for a pitched ring and a wider metallic edge. Change the decay so you can tell which part lingers after the hit.

<span aria-hidden="true">🧰</span> **Set up.** On ALGO 2 at Y use B1 around 2.00, B2 around 5.00 and B LEV 85. Set B DEC 15, END 0 and BTRG ON. Play E6 with AMP DEC 16. Keep FDBK at zero first, then increase it slightly to change the B2 modulation source.

Remove excess low energy with the base-width filter if needed.

<span aria-hidden="true">🎛️</span> **Experiment.** Hold the same note and compare two neighboring B2 ratios. Then compare with a longer AMP decay, leaving the ratio unchanged. Check whether the sound still reads as percussion at the longer tail.

<span aria-hidden="true">🎵</span> **Use it.** Add one open accent by extending only AMP decay on an offbeat. Keep the other trigs short.

**Optional references.** [cymbal work](https://www.soundonsound.com/techniques/synthesizing-realistic-cymbals)

## 116 — Add a feedback branch to a snare-like hit

Use feedback to add a rough layer around the pitched part of a snare. Hear the two layers separately before deciding on their balance.

<span aria-hidden="true">👂</span> **Listen.** Listen for the low pitched body first. Then bring in the rough attack and check whether both parts remain distinguishable.

<span aria-hidden="true">🧰</span> **Set up.** On track one use ALGO 2 X at C4, A 1.00, LEV 18, DEC 12, END 0, ATRG ON and AMP DEC 28. On track two use ALGO 1 X at C6 with A 3.00, LEV 40, DEC 11 and ATRG ON. Keep its B LEV zero.

Increase SYN 1 FDBK cautiously to roughen the A branch, and shorten the second track’s AMP DEC to about 15.

<span aria-hidden="true">🎛️</span> **Experiment.** Audition the two tracks separately. Bring the upper track in at a low level and compare a version with zero feedback at the same overall level. This patch uses a rough oscillator branch to fill an attack role.

<span aria-hidden="true">🎵</span> **Use it.** Align both tracks on one backbeat. Move the upper sound slightly later on a second backbeat and compare the resulting articulation.

**Optional references.** [snare synthesis reading](https://www.soundonsound.com/techniques/practical-snare-drum-synthesis)

## 117 — Add a hard stick-like transient

A very short upper component can make a hit sound like it was struck with a stick. Keep the body audible once that edge fades.

<span aria-hidden="true">👂</span> **Listen.** Compare a dry wooden knock with a harder, shorter tap. Listen after the click to find which one leaves enough tone to suggest wood. [Wooden mallet](ii-instruments-pilot.md#073--wooden-mallet)

<span aria-hidden="true">🧰</span> **Set up.** Play G5 with ALGO 2 X, C 1.00, A 4.00, LEV 38, A DEC 10, END 0 and ATRG ON. Start AMP DEC 13. On a copy use COMB− with low feedback for a brief secondary ring.

<span aria-hidden="true">🎛️</span> **Experiment.** Remove the comb and raise HARM slightly on the negative side to brighten C. Compare at similar apparent loudness. Use the cleaner attack if the ring obscures adjacent notes.

<span aria-hidden="true">🎵</span> **Use it.** Add three stick hits to a sparse phrase and give just the last one the comb tail.

## 118 — Hear two pitches as one metallic hit

Blend two pitches into one bell-like hit. Choose a balance that keeps the sound unified while you can still pick out the interval.

<span aria-hidden="true">👂</span> **Listen.** Hear the individual pitches, then the combined bright accent. Aim for a single cowbell-like strike with a recognizable interval inside it.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 with one carrier at C 1.00 and the other at a nearby independent B1 ratio, such as 1.50. Play E5. Keep A LEV and B LEV at zero for the first comparison so each direct carrier tap is plain.

Set AMP DEC 20 and compare X, Y and center. Add A 2.00 and A LEV 18 on a second take.

<span aria-hidden="true">🎛️</span> **Experiment.** Change B1 to the closest available ratio just above or below 1.50. Match output level and compare the blend for pitch stability and beating.

<span aria-hidden="true">🎵</span> **Use it.** Use the dry accent on the longest gap in a kick-and-hat pattern. Move it off the grid once and keep the comparison.

**Optional references.** [TR-808 sound guide](https://www.roland.com/global/promos/roland_tr-808/)

## 119 — Compare FM Tone with FM Drum on the same rhythmic role

Build a sound for the same rhythmic role on both FM Tone and FM Drum. Compare how each machine lets you control the attack and body.

<span aria-hidden="true">👂</span> **Listen.** Use the closed hat in 115 and the [FM Drum hat](iv-fm-drum-pilot.md#205--metallic-hi-hat). Hear how the tails differ in pitch focus and texture.

<span aria-hidden="true">🧰</span> **Set up.** Program identical eighth notes on two spare tracks. Use the 115 patch on FM Tone and 205 on FM Drum. Solo one at a time and match perceived output strength. For FM Drum, compare a version with the noise branch muted, then restore its original level.

<span aria-hidden="true">🎛️</span> **Experiment.** Shorten only FM Tone AMP DEC and only FM Drum NDEC in separate passes. Find which parts of each sound can be shortened independently.

<span aria-hidden="true">🎵</span> **Use it.** Use both machines in one pattern. Give the cleaner short hit the regular pulse and the rougher sound an occasional answer.

## 120 — Assemble a three-voice FM Tone kit

Give three FM Tone drum voices different jobs in one pattern. Check that you can pick out each voice with the others playing.

<span aria-hidden="true">👂</span> **Listen.** Solo the low kick, paired snare and short hat from this chapter. Judge each against the brief role it needs inside a beat.

<span aria-hidden="true">🧰</span> **Set up.** Set one kick voice from 113, the two-layer snare from 116 and the hat from 115. At 108 BPM start with kick on 1 and 9, snare on 5 and 13 and hat on alternate sixteenths. Treat the two snare tracks as a single audible voice.

<span aria-hidden="true">🎛️</span> **Experiment.** Record a dry loop, then shorten one tail that masks the next hit. Make a separate comparison with one FM Drum replacement at matched level.

<span aria-hidden="true">🎵</span> **Use it.** Write four bars with a fill and one exposed drum hit for each of the three voices. Capture a dry recording.

## Build a three-voice FM Tone kit

Make a low body from **113**, a metallic short hit from **115**, and a snare-like strike from **116** or **117**. Put them on separate tracks. On a 16-step pattern place the kick at **1 and 9**, the strike at **5 and 13**, and the short hit at **3, 7, 11 and 15**.

Pitch the last hit as a fill or add the second ringing tone from **118**. Substitute one FM Drum version on the same steps and compare how each machine controls the attack and body. Save the kit whose three roles survive at similar levels.

### Check your result

**At the instrument.** Mute the body or strike layer in turn and listen for the role that disappears. Recombine them at similar playback level to check that the difference was audible on its own.

<span aria-hidden="true">🎵</span> **In the music.** Play all three sounds in a groove. Leave one gap in which the shortest or quietest sound can be heard clearly.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Put a two-note tom fill before a kick. Shorten the second tom’s tail if it covers the return of the kick.

**Chapter assignment.** Deliver the FM Tone kit and a matched comparison with one FM Drum version. Record the machines, algorithm, note, body and attack settings, and name one behavior that was easier to control on each machine.
