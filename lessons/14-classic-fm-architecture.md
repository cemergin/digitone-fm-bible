# Chapter 14 — Yamaha and classic FM architecture

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. A Yamaha instrument or compatible software editor is useful for comparisons. Use a legitimate copy of a voice when examining published presets. The Digitone recipes are original, and all begin dry from the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch) unless specified. For the DX7 side, use the [operating manual](https://data.yamaha.com/files/download/other_assets/9/333979/DX7E1.pdf), [Yamaha’s six-operator guide](https://usa.yamaha.com/files/download/other_assets/1/319421/plg100dx.pdf), or the [Massey reading path](../reference/core-books.md#howard-massey--the-complete-dx7).

## 105 — Read a six-operator algorithm as musical roles

**Listen.** Follow one low body, one pitched detail and one upper attack in a Yamaha demonstration. [DX7 sound samples](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

**Reconstruct.** Trace Yamaha algorithm 28 in its six-operator guide. Identify the two-operator path ending at operator 1, the longer path ending at 3 and the independent oscillator at 6. On Digitone II use ALGO 2, C/B1 1.00/2.00, A 1.00 and B2 3.00. Set A LEV 20 and B LEV 70. Heard at MIDI 57, X can provide a lower body and Y an upper layer.

**Experiment.** Isolate both ends, then build a third simple sine on another track. Compare the steady blend with the sine removed. Use ALGO 4 at X on a separate copy if the nesting in the longer branch matters more than having independent outputs.

**Apply.** Write a two-bar held theme and use a diagram to identify which source roles your two-track version preserves.

## 106 — Translate an envelope by its shape in time

**Listen.** In the [core books](../reference/core-books.md), compare a DX7 rate-and-level voice description with a note you made in [Chapter 4](04-envelopes.md). Write the main level changes in the order you hear them.

**Reconstruct.** Record a soft-to-bright DX7-style held note where available. On Digitone II use MIDI 57, ALGO 2 X, A 2.00, LEV 42, ATK 22, DEC 33, END 8 and ATRG ON. Use AMP ATK 3 and high sustain. Compare the two recordings by when the sound starts, when the brightness peaks and what remains after the peak.

**Experiment.** Match the time of the brightening by ear or a spectrogram. Change A ATK and A DEC separately. Adjust AMP only after the timbre movement is close enough to compare.

**Apply.** Repeat the gesture on a short and a long note in the same phrase. Keep the source instrument’s rates and the receiving instrument’s values in separate columns.

## 107 — Compare a fixed-frequency operator with a ratio

**Listen.** Use the fixed-frequency reading in [Massey’s chapters 6 and 7](../reference/core-books.md#howard-massey--the-complete-dx7). Compare a modulator that transposes with the played note and one held at a constant frequency.

**Reconstruct.** On a DX7 or compatible editor, make one audible carrier at 1× and set a fixed modulator near 440 Hz. Compare MIDI 57 and 69 with a low-to-moderate modulator output. On FM Tone, use ALGO 2 X, C 1.00 and A LEV 28. Compare MIDI 57 and 69 at A 2.00, then lock A 1.00 on the higher note to approximate the same constant modulator frequency on those two notes.

**Experiment.** Add MIDI 64 to the phrase. Find the nearest A ratio to keep the modulator near 440 Hz. Compare against a ratio-tracked take with A always at 2.00 and document the effects of the available display resolution.

**Apply.** Use the programmed approximation only on the three documented notes. Add a final untracked note to hear how the fixed-ratio voice behaves outside that case.

## 108 — Map a six-operator key sound to two branches

**Listen.** Use [Lavengood’s electric-piano analysis](https://doi.org/10.1525/jpms.2019.313009) and your work in 066. Distinguish the brief bite from the lower, longer tone.

**Reconstruct.** In ALGO 2 set C/B1 1.00/1.00, A 2.00 and B2 7.00 or the nearest available setting. Use A LEV 26, DEC 40, END 8 and ATRG ON. Set B LEV 75, DEC 13, END 0 and BTRG ON. Start MIX near X and add the Y branch at MIDI 60. Its direct B1 output can remain audible after the upper modulation fades.

**Experiment.** Audition X and Y separately. Compare a second preset using only one pair and a shorter high-ratio attack. Match playback level to see which version works better on close voicings.

**Apply.** Record one soft chord and one bright response. Document how many voices or branches are used for the strike and the held body.

## 109 — Compare a TX81Z-style attack on a sine architecture

**Listen.** Use the [Lately Bass patch study](../reference/fm-history-and-patches.md#six-patch-studies) for a pointed attack over a stable low note. Yamaha’s TX81Z architecture offers alternate operator waveforms. [Yamaha FM history](https://usa.yamaha.com/products/contents/music_production/synth_50th/history/chapter002.html)

**Reconstruct.** At MIDI 38 choose ALGO 2, C and B1 at 1.00, A 1.00 and B2 2.00. Use A LEV 18, B LEV 79, B DEC 19, B END 0, BTRG ON and FDBK 0. Blend a little Y into the cleaner X branch. Save a short dry note.

**Experiment.** Add a little FDBK, which acts on B2 with this algorithm. Compare it with a larger B LEV and zero feedback at similar loudness. If a TX81Z or suitable editor is available, compare its waveform change as a separate control.

**Apply.** Sequence alternating eighth and quarter-note gates. Choose the version whose same low note remains clearest across the different gates.

## 110 — Translate keyboard scaling as a contour

**Listen.** Compare the low and high notes in [ChrisLody’s scaling demonstration](https://www.youtube.com/watch?v=dA1bphMfIDs&t=172s). Hear changes in tone separately from changes in volume.

**Reconstruct.** Use ALGO 2 X, C 1.00, A 2.00 and A LEV 38. Record MIDI 45, 57, 69 and 81 at equal velocity with SYN 4 KEY TRACK A first at 0 and then at a moderate positive value. If a source patch is available, note its original breakpoint and left and right slopes.

**Experiment.** Match just the two registers that matter to your phrase. Use one parameter lock on a high note if the general scaling cannot reach the desired point. Document which values belong to the patch and which are step-specific.

**Apply.** Record a two-register excerpt from your own phrase and label the controls needed to reproduce both ends of the scale.

## 111 — Use an FM voice and a separate attack sample comparison

**Listen.** In Yamaha’s history, see how the SY77 pairs Advanced FM with sample-based AWM2. Use the distinction between a short recorded attack and a continuing synthesized body as a listening question. [Yamaha on the SY77](https://usa.yamaha.com/products/contents/music_production/synth_50th/history/chapter003.html)

**Reconstruct.** Build a held FM body with MIDI 60, A 2.00, A LEV 20 and ATRG OFF. Record an original short tap and align it to the FM onset in an external recorder or DAW. Keep the tap low. Compare the blend with a Digitone-only substitute using the [short pick study](13-plucked-and-bowed.md#098--leave-a-bright-pick-edge) on a second track.

**Experiment.** Move the tap slightly later and compare the perceived onset. In the FM-only version make the same comparison using the second track’s micro timing. Note what each route gives you independently. This compares layering strategies.

**Apply.** Use the same note to make two original cues, one led by the attack and one led by the body. List which tools each version required.

## 112 — Document a translation that another player can repeat

**Listen.** Pick a legal source voice from the [classic patch studies](../reference/fm-history-and-patches.md#six-patch-studies). Decide whether the most important cue is attack, steady pitch, velocity response or release.

**Reconstruct.** Sketch the source routing and build a dry OS 1.12 version using a matching route where possible. For a reliable two-operator starting point use ALGO 2 X, C 1.00, A near the source ratio, and moderate A LEV. Record both at the same three notes and at two velocities.

**Experiment.** Disable one modulator or output branch at a time on copies of the patches. Verify that your most important cue depends on the control you selected. Document any change that needs a different algorithm or an extra track.

**Apply.** Use the translated patch in an original eight-bar cue. Save the instrument and firmware, source title and evidence scope, numeric settings and two dry examples.

**Chapter assignment.** Submit a translation sheet for one sourced six-operator voice, with the route sketch, recordings, target cues and audible compromises. State which parts of the source came from the manual or published evidence and which settings are your original interpretation.
