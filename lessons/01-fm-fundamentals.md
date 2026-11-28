# Chapter 1 — The two-operator instrument

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Set up a [practice track](../reference/digitone-ii.md#practice-track) and open the [listening lab](../demos/fm-listening-lab.html) for the software comparisons.

## Shared starting patch

| Page | Settings |
| --- | --- |
| SYN 1 | ALGO 2, RATIO C 1.00, RATIO A 1.00, RATIO B 1.00/1.00, HARM 0, DTUN 0, FDBK 0, MIX fully toward X |
| SYN 2 | A ATK 0, DEC 32, END 0, LEV 0. B ATK 0, DEC 32, END 0, LEV 0. |
| SYN 3 | ADEL 0, BDEL 0, ATRG OFF, BTRG OFF, ARST and BRST ON, PHRT ALL |
| SYN 4 | All ratio offsets and key-tracking amounts at zero |
| AMP | ADSR, fast attack, full sustain, short release. Use a held note for comparisons unless instructed otherwise. |

The active modulation path is A → C → X. Group B has its own path in algorithm 2, and the X endpoint leaves that parallel voice out of the comparison. Use the same input note and velocity for A/B comparisons. For the theoretical examples use 220 Hz. A MIDI source can send note 57 for the same reference when tuned to A440. [Digitone II manual, Appendices A.2.1 and B](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=89)

## 001 — Hear the carrier

**Listen.** In the lab select **Sine carrier**. Listen for a stable pitch and inspect the one line at 220 Hz.

**Reconstruct.** Play the shared starting patch with A LEV at 0. Change RATIO C to 2.00 and play the same note again. The frequency doubles, so you hear an octave. Return C to 1.00 before the next lesson.

**Experiment.** Turn RATIO A through several settings with A LEV at 0. Compare with the audible change when you move C. If A changes the sound here, check that you are at the X endpoint and that HARM and FDBK are zero.

**Apply.** Write a two-bar bassline with two notes and one intentional rest. Duplicate the pattern and raise RATIO C to 2.00 on one step. Listen for the octave accent.

## 002 — Hear the modulation depth

**Listen.** Select **Equal ratios**. Compare index 0, 0.8 and 2.4 at the same playback volume. Listen for new partials. At indices near 2.4, the ideal carrier component approaches a zero of its coefficient. A sideband reflected onto the carrier frequency can still contribute energy there.

**Reconstruct.** Restore the starting patch. On successive held notes try A LEV 0, 24 and 48. Keep the gate open long enough to hear the sustained modulation. Roll back if the higher setting gets louder than the quiet patch, and compare at matched monitor or recording levels.

**Experiment.** Try the same three steps an octave up. Write down where the sound crosses from a gentle change to an overly bright one. List the device setting you used separately from the lab index. FM Tone LEV has its own scale.

**Apply.** Use A LEV 24 as the track sound. On beats two and four of a loop, lock a brighter value. Pick the lowest accent setting that you can still distinguish in context.

The ideal sine pair is described by `sin(2π f_c t + I sin(2π f_m t))`. Before negative-frequency reflection, components occur at `f_c + n f_m` for integer `n`, and their signed coefficients depend on `I` through Bessel functions. [Chowning, 1973, equations 1–2 and reflected side frequencies](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

## 003 — Hear what the ratio changes

**Listen.** Compare **Odd partials** (C:A = 1:2) and **Metallic** (C:A approximately 1:1.414). At 220 Hz with a 440 Hz modulator, the first sideband pair falls at signed frequencies −220 and 660 Hz. Reflection maps the negative component to 220 Hz with a phase change. The other candidate frequencies land on odd multiples of 220 Hz, giving a square-like color at suitable depths.

**Reconstruct.** Set A LEV to 32. Compare A at 1.00 and 2.00, leaving C at 1.00. Add a positive A ratio offset or use the A ratio selector to get close to 1.41. Record the displayed settings and listen for the change in pitch focus. Hold the note equally long each time.

**Experiment.** Compare 1:2 with a value just above it. Listen for beating or closely spaced spectral components. For a control, try 1:1.5 in the lab. Fractional ratios can still lie on a common harmonic grid. At 220 and 330 Hz that grid is 110 Hz, and its perceived fundamental depends on the partials that are actually present.

**Apply.** Make a question-and-answer pattern. Use the 1:2 sound for the question and the near-1:1.41 sound for the reply. Match the strength of the two phrases by ear before listening to the full loop. [Chowning, 1973, carrier-to-modulator ratios and reflected side frequencies](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

## 004 — Put brightness on an envelope

**Listen.** Select **Bright attack**. Hear the opening modulation fade as you hold the note. Use **Equal ratios** for a steady comparison at the same ratio. In the hardware test the AMP envelope will stay fixed.

**Reconstruct.** Restore the starting patch. Set A LEV 48, ATK 0, DEC 32, END 0 and ATRG ON. Play a held note and listen for a bright onset that falls toward the carrier tone. Duplicate the patch and set ATRG OFF. On the held note, the gated version keeps its sustain until release. Use the [operator-envelope reference](../reference/digitone-ii.md#fm-tone) to check the screen's A and B controls.

**Experiment.** Return ATRG to ON. Compare A DEC 16 and 54, then compare A END 0 and 20 at a fixed DEC. DEC changes the time spent moving toward END, while END changes the amount of modulation heard after the decay. If the comparison is hard to hear, temporarily lengthen the AMP gate and release.

**Apply.** Write a four-bar phrase with the same pitch sequence in all bars. Make bar 1 flicker only at onset, keep a brighter tail in bar 2, give bar 3 a slow attack, and bring back the first sound in bar 4. Log the three A-envelope settings you relied on to make the form audible.

**Chapter assignment.** Render the bassline from 001 and the phrase from 004 together. Preserve enough space to hear the bass octave and the phrase's long attack. Submit the settings and a dry take, then describe which parameter changes pitch, which changes partial placement, and which shapes brightness in time.
