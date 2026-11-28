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


## 005 — Predict a reflected sideband

**Listen.** In the [listening lab](../demos/fm-listening-lab.html), set ratio to 2.000 and index to 0.20. Before pressing play, write the first-order signed frequencies for a 220 Hz carrier and 440 Hz modulator. They are −220 and 660 Hz. When you inspect the result, find the components at 220 and 660 Hz. For the lab’s initial phase convention, the negative-frequency sine reflects with a sign change. Its contribution combines with the carrier at 220 Hz.

**Reconstruct.** Use the starting patch at MIDI 57. Set A RATIO 2.00. Play held notes with A LEV 0, 20 and 45. Record them dry. If your recorder has a spectrum display, inspect the middle of each held note to minimize effects from its opening or release. Mark the nearest peaks to 220, 440, 660 and 1100 Hz. Use the notation convention in [002](#002--hear-the-modulation-depth) for the mathematical prediction. [Chowning, reflected side frequencies](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

**Experiment.** Keep the same settings and move RATIO A from 2.00 to a nearby offset value. Predict which frequencies stop coinciding before measuring. Listen for beating or a change in how sharply the note seems to sit on pitch. Report the observed peaks separately from the ideal model.

**Apply.** Write an answer to the bassline in 001. Hold a single note at the clean ratio first. Change only the A ratio on the last answer, and leave enough space to hear the new beating before the bass returns.

## 006 — Find an implied pitch

**Listen.** Compare the lab at ratios 1.000 and 0.400 with index 0.20, then increase index toward 1.0. In the 0.400 example, a 220 Hz carrier and an 88 Hz modulator both divide into multiples of 44 Hz. That lowest frequency can be much weaker than the nearest sidebands at shallow modulation. Hum the pitch the tone suggests and check your answer against a sine. A low pitch can be implied by the pattern of upper partials.

**Reconstruct.** Restore the shared patch. Set RATIO C 5.00 and RATIO A 2.00. Play MIDI 57 to scale the example up by five. With A LEV at zero you should hear the high carrier, approximately 1100 Hz. Raise A LEV gradually. The first predicted sideband pair is 660 and 1540 Hz, with a candidate at 220 Hz two orders below the carrier. If using a spectrum analyzer, compare the level of the lower peak with those of the first pair. [Chowning and Bristow reading path, Chapter 5](../reference/core-books.md#john-chowning-and-david-bristow--fm-theory-and-applications)

**Experiment.** Compare the suggested pitch when played alone with the same patch next to a steady sine at MIDI 57 on another track. Bring the second track in quietly after two held beats. Match output level between the dry comparison recordings. Note whether the bass reference clarifies pitch or simply adds another useful layer.

**Apply.** Build a four-note line that can carry the melody for the first bar, then introduce the low sine on the next bar as a separate register. Leave the lead notes and their durations identical in both bars. Decide where the lower note actually strengthens the phrase.

## 007 — Compare the two outputs of an algorithm

**Listen.** Watch Elektron's MIX demonstration and follow the paths from each audible output back to the operators driving it. Listen to the separate endpoints before comparing the middle. [Elektron FM Tone walkthrough, 3:33](https://www.youtube.com/watch?v=Tzsi-p_Inag&t=213s)

**Reconstruct.** Use ALGO 2 and MIDI 57. Keep the starting patch at X and set A RATIO 1.00 and A LEV 26. Set RATIO B so B1 is 1.00 and B2 is 2.00. Start B LEV at 70 with BTRG OFF. On a held note, audition X, Y, and the center of MIX. At Y, check that changing B LEV alters the B path before adjusting filters. Save the two endpoints as separate reference takes.

**Experiment.** Change A LEV alone while listening fully at X, then while listening fully at Y. Repeat on B LEV. Use the result to identify the independent paths and to decide which endpoint needs more room in the arrangement. Listen for changes in level as well as color when you combine them.

**Apply.** Sequence the same three notes twice. Use X in the first phrase, Y in the response, and a value near the center on the final note. Lock the settings to the trigs so the performance repeats exactly. Compare the result with a take that uses the center position throughout.

## 008 — Keep a timbre playable across registers

**Listen.** In [ChrisLody’s scaling demonstration](https://www.youtube.com/watch?v=dA1bphMfIDs&t=172s), focus on the relative brightness of the high notes before and after the modulator is scaled. Use it as an ear reference for a separate FM Tone test.

**Reconstruct.** Restore the shared patch, raise A LEV to 38 and set RATIO A 2.00. Play MIDI 45, 57, 69 and 81 at the same velocity, two beats each. Save a dry take with the SYN 4 key-tracking amounts at zero. Set SYN 4 KEY TRACK A to a modest positive value and repeat the take. Increase that value until high notes darken enough to hear the difference. Keep track filter key tracking and preset velocity modulation at zero during this comparison. [Elektron OS 1.12 manual, Appendix A.2.1](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Experiment.** Return KEY TRACK A to zero. Brighten the upper notes through positive A-LEV parameter locks and then tame the result with filter cutoff. Compare this subtractive approach with the previous version, where the operator generates fewer upper partials in the first place. Match levels and write down which version sounds more even to you across the four notes.

**Apply.** Adapt the phrase in 004 for two octaves of performance. Add the lowest useful amount of key tracking, then remove any redundant cutoff locks. Put the low version and one upper answer in the same pattern, using the same note lengths and velocity.

**Chapter assignment.** Render the bassline from 001 and the phrase from 004 together. Preserve enough space to hear the bass octave and the phrase's long attack. Submit the settings and a dry take, then describe which parameter changes pitch, which changes partial placement, and which shapes brightness in time.

**Finish the chapter.** Include one departure from the clean ratio or one change of X/Y balance. Name the point in the recording where that change is clearest, then replay the phrase in a second register and note any compensation you made.
