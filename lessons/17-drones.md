# Chapter 17 — Drones

Keep a note recognizable while its spectrum shifts. Use fine offsets and slow modulation to hear beating, changes in brightness and motion above a steady low tone. Record a one-minute drone that changes without losing its center.

## Make a drone that breathes at one pitch

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 2.00**.
- **SYN 2.** Set **A LEV 28**.
- **SYN 3.** Set **ATRG OFF**.
- **MOD.** Assign a sine LFO to **A LEV** on SYN 2. Set **SPD 8 · MULT ×1 · MODE FREE · DEP +12**.

Hold **A3** until you hear the brightness rise and fall.

**What the controls do.** In **MOD**, **DEST** chooses what the LFO moves. **SPD** and **MULT** set its rate. **DEP** sets how far it moves the destination and **0** stops the movement. **FREE** keeps the cycle running through new notes. With **A LEV** as the destination, you are moving FM intensity.

<span aria-hidden="true">🎵</span> **Where it fits.** The LFO moves brightness while the note stays put. Slow it further if the movement feels like a beat. Use it as a backing tone behind a shorter melody.

### Loop while you tweak

**80 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | A3 | 1/1 |

<span aria-hidden="true">🎛️</span> **Try it.** What remains when the modulation stops? Start at LFO DEP 0, then try +12 while the same A3 is held. Leave the LFO destination and pitch fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At +12 the brightness should move while the note stays steady. If it sounds static, check that the destination is A LEV and allow a full pass to hear the movement. Use the empty second bar to hear the release.</p>
</details>

[Try the full comparison in 130](#130--hold-pitch-while-the-spectrum-changes) · [Go to the final build](#make-a-one-minute-drone-with-a-pitch-you-can-follow)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch). Start with fixed velocity and no sends.

The [drone pilot, 129](iii-experimental-pilot.md#129--a-drone-with-an-audible-center) establishes a steady pitch under a changing layer.

## 130 — Hold pitch while the spectrum changes

Hold the pitch still while changing how bright it sounds. Listen for motion without a clear upward or downward jump in pitch.

<span aria-hidden="true">👂</span> **Listen.** In the [listening lab](../demos/fm-listening-lab.html), keep the ratio at 2.000 and slowly raise the index from zero. Hum the pitch as the sound gets brighter. Check whether you can keep humming the same note.

<span aria-hidden="true">🧰</span> **Set up.** Hold A3. Set A ratio 2.00, A LEV 28 and ATRG OFF. Assign a sine LFO to A LEV at SPD 8, tempo-relative MULT ×1, FREE and DEP +12. Hold long enough to hear the full range. Use a slower setting if the motion feels like a tremolo.

<span aria-hidden="true">🎛️</span> **Experiment.** Copy the take and apply similar slow motion to AMP VOL with A LEV fixed. Match the playback levels and describe where you first hear each type of change.

<span aria-hidden="true">🎵</span> **Use it.** Give a held note an opening and a middle without adding any other note or manual pitch movement.

## 131 — Let two close tones beat

Two nearly matched pitches can produce a slow rise and fall in loudness called beating. Change their distance slightly and hear the pulse speed change.

<span aria-hidden="true">👂</span> **Listen.** Compare a dry sine on its own and two sines together. Tap the slow pulse you hear in the second version.

<span aria-hidden="true">🧰</span> **Set up.** Use two copies of the starting patch on A4 at center pan. Start with each track about 6 dB below the level of the original solo sine. Match the tracks by ear if you have no meter. Leave the first at exact pitch.

Use SYN 4 C offset on the second and increase it by the smallest practical amount until you hear a slow fluctuation. Compare with the second track soloed.

<span aria-hidden="true">🎛️</span> **Experiment.** Double the offset and time five audible peaks. Then transpose both notes up an octave with the same relative offset. Compare beating rate and perceived pitch.

<span aria-hidden="true">🎵</span> **Use it.** Set a slow beat against a written rest in an upper voice. Save the two C settings and record the approximate beats per second.

## 132 — Place motion above a low anchor

Give the lower layer a stable job and let the upper one move. Check whether you can follow the low pitch through the brightest part of the drone.

<span aria-hidden="true">👂</span> **Listen.** Play the low sine first, then bring in the higher branch. Check whether you can keep humming the low pitch as the upper layer changes.

<span aria-hidden="true">🧰</span> **Set up.** Keep a sine at E3. On a second track at E5 use A ratio 2.00, A LEV 38 and a slow triangle LFO on A LEV with depth +10. On the upper track raise FLTR 2 BASE from zero until the lowest part of that layer recedes. Leave WDTH wide.

<span aria-hidden="true">🎛️</span> **Experiment.** Lower the upper track an octave while preserving the relative level. Compare the clarity of the low anchor with BASE open and raised.

<span aria-hidden="true">🎵</span> **Use it.** Write a four-bar entrance in which the upper layer becomes active while the anchor remains legible at low playback level.

**Optional references.** [*Stria*](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

## 133 — Change the ratio family over a long note

Change the ratio over one long note. Compare how its partials group together before and after the change.

<span aria-hidden="true">👂</span> **Listen.** Compare lab ratios 1.50 and 1.62 at the same moderate index. Describe the stability of the implied pitch and the spacing of prominent peaks.

<span aria-hidden="true">🧰</span> **Set up.** At E4 use A LEV 34, ATRG OFF and ratio 1.50. Make a second held recording with A ratio as close to 1.62 as the hardware allows, using SYN 4 A offset where needed. Document both displayed settings. Keep the carrier fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Make an eight-second slow handover between these two recordings with input level matched. Compare overlap with a short gap. Pay attention to any beating heard only during overlap.

<span aria-hidden="true">🎵</span> **Use it.** Give a drone two related registers, keeping one family of ratios per register. Use one deliberate overlap as a section boundary. [IRCAM analysis of ratio organization in *Stria*](https://ressources.ircam.fr/en/analyses/stria)

## 134 — Align and separate two slow cycles

Two slow cycles can peak together or drift apart. Hear how their alignment changes the shape of a held sound.

<span aria-hidden="true">👂</span> **Listen.** Listen for a recurring bright peak in the drone from 130. Count the seconds between peaks, then try tapping in time with them. A slow change in tone can act like a beat.

<span aria-hidden="true">🧰</span> **Set up.** On a copy of 130 at A4, assign LFO 2 to FLTR 1 FREQ. Use MULTI-MODE low-pass, with ENV 0, RESO 0 and the base FREQ set to slightly darken the patch.

Use the same sine waveform, speed and multiplier as LFO 1, set both modes to TRIG and start both phases at zero. Set cutoff depth near +8 and hold a note.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare this reset pair with LFO 2 set to SPD 11 and FREE, using the same gate and depths. Mark the times of three obvious changes in the second take.

<span aria-hidden="true">🎵</span> **Use it.** Alternate a repeatable swell with one whose bright peaks drift. Leave each passage open long enough to hear at least two peaks.

## 135 — Fade a drone without losing the pitch early

Fade a drone while the listener can still tell what note it is. Balance the fading layers so the pitch remains present near the end.

<span aria-hidden="true">👂</span> **Listen.** Turn down playback on a recording of 132. Identify the layer that becomes inaudible first.

<span aria-hidden="true">🧰</span> **Set up.** Sequence two sustained notes for that patch and record separated track passes. Start the upper layer dropping in level four seconds before the low layer, then render a take with the fade order reversed. Use four-second fades in both takes.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare those recordings with a single equal fade on the stereo mix. Mark the perceived ending and the last moment when you can identify the low note.

<span aria-hidden="true">🎵</span> **Use it.** Use the fade order that supports a new part entering on the same low note. Give the listener time to decide whether the note belongs to the outgoing or incoming sound.

## 136 — Sustain a minute of changing attention

Record a minute of sustained sound with changes you can point to by time. Use small shifts in register, beating or color to maintain motion.

<span aria-hidden="true">👂</span> **Listen.** In your one-minute version, listen through once and mark where your attention shifts. A slow change in density or register can be enough.

<span aria-hidden="true">🧰</span> **Set up.** Start with the low anchor and upper layer from 132. In a 60-second recording, leave the anchor alone for at least five seconds, introduce the upper layer, bring in the close-pitch beating from 131 for the middle and clear it before the ending.

Use a continuous held MIDI gate or record long parts separately for assembly.

<span aria-hidden="true">🎛️</span> **Experiment.** Record a second pass with the beating layer entering ten seconds later. Keep every other entrance and exit fixed. Ask someone to mark when the density changes.

<span aria-hidden="true">🎵</span> **Use it.** Submit the preferred continuous take with a short timeline of its changes in register, beating and brightness.

**Optional references.** [*Stria*](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

## Make a one-minute drone with a pitch you can follow

Hold the low anchor from **129** and bring in a second note close enough to beat. Add a higher layer from **132** and use a slow A LEV LFO. Match or separate the LFO rates, then listen for the point where their cycles begin to drift.

About halfway through, alter the upper ratio or widen its range while you keep the low note fixed. Fade the moving layers first and let the anchor finish. Mark two changes you can hear without looking at the pattern.

### Check your result

**At the instrument.** Hum the steady pitch through the busiest part of the drone. If you lose it, turn down the moving layer or narrow its range before changing the anchor.

<span aria-hidden="true">🎵</span> **In the music.** Listen through the minute and mark two changes in attention. Keep the changes you can hear even at a quiet level.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Place the drone under a melody. Reduce the modulation depth if you lose the melody’s first note when the drone brightens.

**Chapter assignment.** Deliver the one-minute drone and an annotated timeline. Include one matched comparison showing how you preserved a steady pitch through a change in sound.
