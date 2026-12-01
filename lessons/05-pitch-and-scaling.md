# Chapter 5 — Pitch, ratios and key tracking

Play the same phrase as bass and lead. First move all the notes up an octave. Then change one operator’s ratio and hear what happens to the tone. When the high notes become too sharp, turn up **KEY TRACK A** to give them less modulation.

## Make a bass and lead from one patch

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO C 1.00 · RATIO A 2.00**.
- **SYN 2.** Set **A LEV 32**.

Play **A3–C4**, then the same phrase an octave up at **A4–C5**. Replay the low pair with **RATIO A 4.00**.

**What the controls do.** **RATIO C** changes how fast the audible carrier runs. **RATIO A** changes how fast its modulator runs. Going from **A 2.00** to **4.00** changes the pattern of overtones while C stays put. Moving the notes up an octave moves both operators together.

<span aria-hidden="true">🎵</span> **Where it fits.** The octave change moves the whole patch up, so it can serve as a lead. Changing A alone gives you a different bass color without moving the carrier’s pitch.

### Loop while you tweak

**104 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | A3 | 1/8 |
| 5 | C4 | 1/8 |
| 9 | A4 | 1/8 |
| 13 | C5 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Will the high answer still be an octave above the low one after a ratio change? Compare RATIO A 2.00 and 4.00 on the same loop. Hum each phrase after the bright edge settles.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The upper pair still answers an octave higher. A changes color while the carrier ratio stays fixed. If a new overtone steals your attention, listen at a lower A LEV to find the underlying note.</p>
</details>

[Try the full comparison in 033](#033--transpose-the-note-or-change-the-ratio) · [Go to the final build](#build-a-bass-patch-that-can-take-a-lead-break)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Reset to the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch) before each exercise.

Use A440 and follow the [Digitone II note names](../reference/digitone-ii.md#note-names-in-this-guide). Include MIDI numbers if you share notes with another instrument.

Use a held note at fixed velocity unless instructed otherwise. [Elektron OS 1.12 manual, pp. 89–93 and 107–109](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=93)

## 033 — Transpose the note or change the ratio

Transposing the note moves both oscillators together. Changing only A’s ratio moves the modulator relative to the carrier and changes the color.

<span aria-hidden="true">👂</span> **Listen.** In the [spectrum lab](../demos/fm-listening-lab.html), compare different modulator ratios above a fixed carrier. Listen for the difference between changing the brightness pattern and transposing a whole patch.

<span aria-hidden="true">🧰</span> **Set up.** Set RATIO C 1.00, A 2.00 and A LEV 32. Record A4 and A5. Return to A4, change only A to 4.00 and record again. Transposing the input doubles both oscillator frequencies, while changing only A doubles its frequency and changes its relationship to C.

<span aria-hidden="true">🎛️</span> **Experiment.** On A4, set C to 2.00 and A to 4.00. Compare this with the A5 take taken at C=1.00 and A=2.00. They have the same nominal oscillator frequencies. Keep key tracking, velocity modulation and offsets at zero.

Describe any measured or audible difference without attributing a cause until you can isolate it.

<span aria-hidden="true">🎵</span> **Use it.** Write a three-note answer. Play the reference note first, transpose the second note up an octave, then return to the reference note for the third and change only A. Compare the pitch jump with the timbral accent.

## 034 — Find a shared harmonic grid

Some fractional ratios still place partials at regular intervals. Listen for how that spacing makes one patch easier to hear as a stable pitch.

<span aria-hidden="true">👂</span> **Listen.** Compare the lab at modulator/carrier values 1.000, 1.500 and 1.414. Ask which tones give the impression of a stable pitch and which create a less settled color.

<span aria-hidden="true">🧰</span> **Set up.** Set C 1.00, A LEV 34, and play A4. Take dry recordings at A RATIO 1.00 and 1.50, then reach a setting near 1.41 with SYN 4 ratio offset if necessary. Write the actual ratio shown on the screen.

At 1.50 the carrier and modulator are near 220 and 330 Hz, which lie on a 110 Hz grid. The nearest suggested pitch is a perceptual result of the components that are actually strong.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat at A LEV 18 and 54. Check when the tone feels easier to tune by ear. Leave the same AMP sustain and midpoint recording window in each take. [Chowning’s treatment of complex spectra](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

<span aria-hidden="true">🎵</span> **Use it.** Use a grid-based ratio for a unison bass answer and the more brittle setting for punctuation. Keep the same gate and pitch and compare where each one fits around a chord.

## 035 — Move off an integer by degrees

A small offset moves partials away from simple integer relationships. Listen for when subtle movement turns into roughness.

<span aria-hidden="true">👂</span> **Listen.** Keep a sustained tone at C:A 1:2, then introduce a small offset. Listen for wavering or roughness before the tone sounds like a different pitch class.

<span aria-hidden="true">🧰</span> **Set up.** Set C 1.00, A 2.00 and A LEV 40. Play A4. Make takes with SYN 4 A ratio offset 0, one positive display increment and then five positive increments. Record the actual displayed offsets. Keep DTUN zero.

At zero offset, reflected and unreflected terms can coincide exactly. Offsetting one oscillator can separate them.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat the three takes at A5. Because the same ratio difference corresponds to a larger absolute frequency difference at the higher note, compare whether the same offsets still sound like slow beating. Then perform the comparison at lower A LEV.

<span aria-hidden="true">🎵</span> **Use it.** Use the lowest clearly audible offset on the final held note of a simple chord sequence. Record the unchanged version and confirm that the movement comes from the ratio edit.

## 036 — Keep two carriers in tune while detuning their modulation

Detune a modulator while leaving both carriers on the same pitch. The color can move between the two branches while the note stays recognizable.

<span aria-hidden="true">👂</span> **Listen.** Listen for even transposition when both operators move together. When only the modulator moves, listen for a new edge or beating around a familiar pitch.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 and play A4. Record the same note twice.

1. Set C and B1 to 1.00 and A and B2 to 2.00.
2. Set A LEV 32 · B LEV 68 · MIX 0.
3. Record at DTUN 0, then at 32. DTUN offsets A and B2, so both modulators can move while the carriers keep their base ratios.

<span aria-hidden="true">🎛️</span> **Experiment.** Return DTUN to 0. Apply a small offset separately to both A and C on the X branch. To preserve a carrier-to-modulator ratio of 1:2 at the new tuning, the change to A must be twice the change to C in ratio units.

Record the nearest available pair. Compare that result with the modulator-only change and return all offsets to zero.

<span aria-hidden="true">🎵</span> **Use it.** Use a small DTUN value for a held sound and a tighter version for its short rhythmic reply. Pick a setting that keeps the line recognizable when both tracks play.

**Optional references.** [ChrisLody’s parallel-stack demonstration](https://www.youtube.com/watch?v=gwkkqzth59Y&t=395s)

## 037 — Adapt brightness to note range

On **SYN 4**, turning **KEY TRACK A** up makes operator A’s modulation drop more as you play higher. At **0**, every key gets the same modulation level. Try the higher setting when the lead version of a patch sounds too sharp.

<span aria-hidden="true">👂</span> **Listen.** Play the low and high notes with key tracking at zero. After raising tracking, compare the high note with its earlier take. Listen especially to its brightness.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 at X with C 1.00, A 2.00, A LEV 45, and ATRG OFF. Set all SYN 4 key tracking controls to zero. Record C3, C4, C5, C6 and C7 with equal gates and velocity.

Set **SYN 4 · KEY TRACK A 24** and repeat the same five notes. Compare **C7 at 0** with **C7 at 24** before judging the whole phrase. Try **48** if you need a more obvious drop in the high note’s brightness.

<span aria-hidden="true">🎛️</span> **Experiment.** Choose the lowest and highest notes that will actually appear in your music. Compare them at equal apparent level before choosing the final A tracking value. Check one additional octave to see where the patch stops behaving as you intend.

<span aria-hidden="true">🎵</span> **Use it.** Write a phrase that jumps between bass and treble. Use one preset for all of it. Save the numeric tracking setting and a dry before-and-after take.

**Optional references.** [scaling demonstration](https://www.youtube.com/watch?v=dA1bphMfIDs&t=172s)

## 038 — Compare two different uses of key tracking

**SYN 4 · KEY TRACK A** applies more modulation roll-off as you go up the keyboard. **FLTR 2 · KEY.T** raises the filter cutoff as you go up. With a low-pass filter, that can let more of the bright edge through.

The preset’s **KEY TRACKING** menu is another control. Its **DEP** can go positive or negative, so you can choose the direction for an assigned parameter. [Digitone II key-tracking controls](../reference/digitone-ii.md#key-tracking-controls)

<span aria-hidden="true">👂</span> **Listen.** Play a low note and a high note at the same velocity. In each register, compare a softer FM source with a brighter source heard through a partly closed filter. Listen for which one keeps more of its bite at the start.

<span aria-hidden="true">🧰</span> **Set up.** On a copy of 037, set SYN 4 KEY TRACK A to 0. Select a low-pass mode and lower cutoff enough to soften the highest notes cleanly, with resonance and filter envelope depth zero.

Leave **FLTR 2 · KEY.T 0** for this comparison. In the preset’s **KEY TRACKING** menu, assign filter frequency with **DEP +8**. Compare **C4, C5, and C6**. Relative to the cutoff at middle C (**C5**), the assignment lowers cutoff below C5 and raises it above C5. [Elektron settings, pp. 38–39](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=38)

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat with negative depth. Compare either filter-controlled version with positive SYN 4 KEY TRACK A and open cutoff. Write down which operation changed the source modulation and which changed the filter. Keep velocity assignments off.

<span aria-hidden="true">🎵</span> **Use it.** Develop a bass and treble version of one ensemble patch. Use operator scaling for one version and a preset tracking assignment for the other. Document the reason for each choice in terms of the part it has to play.

## 039 — Separate note range from playing strength

Register and playing strength can both affect brightness. Compare one pitch at two velocities, then use the same velocity across different notes.

<span aria-hidden="true">👂</span> **Listen.** Repeat one note at soft and strong velocity. Listen for a change in color at the same pitch. Then replay your low and high takes from 037 at the same velocity.

<span aria-hidden="true">🧰</span> **Set up.** Use the X patch from 037 with A LEV 34 and choose one moderate SYN 4 A tracking setting. In the preset VELOCITY MOD menu assign SYN 2 A LEV with modest positive depth.

In the sequencer, test C4 and C6 at velocities 55 and 110, for four comparisons. Leave note length and AMP settings identical. [Elektron settings, p. 39](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=39)

<span aria-hidden="true">🎛️</span> **Experiment.** Remove the velocity assignment and repeat. Then restore it and remove SYN 4 tracking. Compare the four conditions as a two-by-two grid. Pick a depth that makes force audible without erasing the differences you wanted between registers.

<span aria-hidden="true">🎵</span> **Use it.** Program a hard low note and a soft high reply, then invert the velocities. Choose the version that serves the phrase best, and name which part of its contour came from key tracking.

**Optional references.** [ChrisLody’s velocity comparison](https://www.youtube.com/watch?v=dA1bphMfIDs&t=388s)

## 040 — Write a playable register map

Make a map of the settings that keep your patch playable in two registers. Test them in a phrase to hear what carries over.

<span aria-hidden="true">👂</span> **Listen.** Play a two-bar bass phrase an octave higher on the same preset. Identify the exact notes where its role becomes unclear because the color or pitch focus changes.

<span aria-hidden="true">🧰</span> **Set up.** Begin with C 1.00, A 2.00 and A LEV 38 from 037. Record one phrase at C3–C4 and a separate treble answer at C5–C6. Adjust SYN 4 KEY TRACK A to keep the treble within the desired tone range. Keep AMP and filter fixed for this first pass.

<span aria-hidden="true">🎛️</span> **Experiment.** On a copy change the A ratio to 1.00 while keeping the chosen tracking value. Compare all four registrations at matched levels and then in a full pattern.

If the treble answer still needs a different role, use a documented parameter lock at the first phrase boundary rather than changing all its notes.

<span aria-hidden="true">🎵</span> **Use it.** Combine the bass and treble phrase in eight bars. Leave two unaccompanied beats where the listener can hear the exact transition between registers.

## Build a bass patch that can take a lead break

Use one FM Tone patch for **C3–G3–A♯3**, then play the same contour two octaves higher. Compare integer ratios and one small SYN 4 offset. Add **DTUN** only if motion helps and choose a key-tracking amount that leaves the high notes clear.

Record the upper answer at matched velocity, then play one intentionally stronger note using a separate velocity assignment. Compare a copy that uses filter tracking to soften the high end. Keep the version whose pitch remains legible and whose bright accent is still intentional.

### Check your result

**At the instrument.** Play the same pitch in both takes before comparing how the high notes behave. If you cannot separate brightness from loudness, lower the louder playback take and listen again.

<span aria-hidden="true">🎵</span> **In the music.** Move the patch from bass to treble in one phrase. Keep enough character to recognize it in both places. Adjust key tracking only if the upper notes are getting in the way.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Move the high answer up another octave. Adjust key tracking if it gets harsh, then replay the original low notes to check that their attack survived.

**Chapter assignment.** Save the patch, the two dry phrases and the arranged version. Include a table with the note ranges, carrier and modulator ratios, any fine offsets and both kinds of key tracking used. Describe one A/B observation about the measured or heard pitch focus.
