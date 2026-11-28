# Chapter 4 — Envelopes and retriggering

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Restore the [dry starting patch](01-fm-fundamentals.md#shared-starting-patch) before each lesson. Use MIDI 57, fixed velocity, and ALGO 2 at X unless specified. Keep a recording of the unmodified patch. Values are display settings. Time controls are compared on the instrument’s own scale. [Elektron OS 1.12 manual, pp. 60–62 and 90–93](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=90)

## 025 — Separate the onset of sound from the onset of brightness

**Listen.** In the [FM Tone walkthrough](https://www.youtube.com/watch?v=Tzsi-p_Inag&t=299s), hear the delay before modulation starts. Track the beginning of the note and the beginning of its brighter color as two events.

**Reconstruct.** Set A RATIO 2.00, A LEV 48, ATK 12, DEC 32, END 0, ATRG ON and ADEL 0. Use AMP ADSR with ATK 2, SUS 127 and REL 25. Hold a note for two seconds. Record it, change ADEL to 28 and repeat. In the delayed version, C should already be audible before the main brightness change.

**Experiment.** Keep ADEL 28 and play an eighth note followed by a half note. Compare which brightness events fit inside the audible note. Lengthen AMP REL and repeat to see whether a late event becomes audible again.

**Apply.** Place a short pickup before a long downbeat. Give the pickup a short ADEL and the downbeat a longer one. Keep velocity constant and let the change in timbre mark the downbeat.

## 026 — Put decay on the note-off event

**Listen.** Play a repeated note with alternating short and long gates. Listen for the same attack in both and ask when the color begins to relax.

**Reconstruct.** Set A RATIO 2.00, LEV 42, ATK 0, DEC 38 and END 5. Set ADEL 0 and AMP REL 54 so a tail remains audible after release. Record quarter-note and whole-note gates with ATRG ON, then record the identical gates with ATRG OFF. The gated operator sustains at the level set by LEV and begins its decay at note-off.

**Experiment.** With ATRG OFF, reduce AMP REL until the timbre decay becomes hard to hear. Restore the longer release and compare A DEC 15 and 45. Match these takes by the held level. Treat A DEC and AMP REL as two separate times.

**Apply.** Make a two-bar phrase with a long main note and two short answers. Use gated A for a color downshift on the main note's release and triggered A for the shorter answers, using a second preset if needed.

## 027 — Let two envelope endings establish different tails

**Listen.** In an electric-piano part, follow the early strike and what stays audible after it. Compare a sound that loses nearly all brightness with one that retains a small edge. [Sakamoto electric-piano study](ii-instruments-pilot.md#065--electric-piano)

**Reconstruct.** Use ALGO 2, A/C ratios 2.00/1.00, A LEV 50, ATK 0, DEC 25 and ATRG ON. Keep AMP SUS 127. Play one-second gates with A END 0, then 14, then 32. Save all three passes at the same recording gain.

**Experiment.** Pick one END value. On a copy, set AMP SUS lower and AMP DEC to a moderate value. Compare the quieter tail to a copy with the original AMP sustain and a lower A END. Judge brightness at matched playback level so the two controls have comparable conditions.

**Apply.** Use a low END for a short answering note and a higher END on the sustained harmony. Save two dry notes alongside the pattern so another listener can hear what the END lock changes.

## 028 — Restart an envelope during its attack

**Listen.** Use the [envelope reset cue](https://www.youtube.com/watch?v=9g-nnS-a3QM&t=1121s) before recording. Think of the second onset as a new event that can start from either zero or the current contour.

**Reconstruct.** Select MONO in Voice Setup. Set A RATIO 2.00, LEV 55, ATK 45, DEC 43, END 12, ATRG ON, ADEL 0 and PHRT ALL. Use AMP ADSR with a fast attack, high sustain and REL 45. Program a pair of equal notes at steps 1 and 3 of a 16-step pattern at 110 BPM, with each gate one sixteenth note. Record ARST ON and OFF. Keep AMP RSET fixed and adjust A ATK if necessary to make the second trig arrive while A is still rising.

**Experiment.** Widen the spacing until the timbre has settled by the second note. Repeat the ARST comparison once the contour has reached END. Then hold ARST fixed and compare AMP RSET ON and OFF to hear a reset of the loudness contour.

**Apply.** Build a three-hit figure with two close trigs and a later answer. Pick a reset setting that makes the first two feel connected or sharply separated.

## 029 — Use the two envelope groups as a staggered pair

**Listen.** In [Chapter 3](03-routing.md#017--follow-two-independent-paths), listen to the two endpoints alone. Hear how two attacks can be recognized even when their carrier pitches match.

**Reconstruct.** Use ALGO 2 with C/B1 ratios both 1.00, A 2.00 and B2 3.00. For A set LEV 45, ATK 0, DEC 21, END 0 and ATRG ON. For B set LEV 85, ATK 3, DEC 38, END 0, BTRG ON and BDEL 28. Use ADEL 0 and a sustained AMP gate. Record X, Y and MIX 0. At Y, B1 is tapped directly and the delayed B path changes its color.

**Experiment.** Set both delay controls to 0 and compare the blended note again. Restore BDEL and move MIX toward the branch with the delayed event. Pick a setting that preserves both events without letting the second dominate the note.

**Apply.** Build an eight-step pattern around that two-part gesture. Use the aligned version for one bar and the staggered version on the next bar using a different saved preset.

## 030 — Choose a gate-controlled or fixed drum length

**Listen.** Tap two notes with sharply different lengths. Compare the note’s duration against the decay you hear.

**Reconstruct.** Keep ALGO 2 at X. Set A RATIO 2.00, LEV 36, ATK 0, DEC 16, END 0 and ATRG ON. Set AMP MODE AHD, ATK 2, HOLD 23 and DEC 36. Play gates of one sixteenth and one half note. Repeat with HOLD set to NOTE. Fixed HOLD runs to its own endpoint, while NOTE lets note-off end the hold phase.

**Experiment.** With fixed HOLD back at 23, vary DEC at the same note length. Compare the last audible part of each hit. Then switch to ADSR and build the shortest comparable hit you can without changing the SYN pages.

**Apply.** Make a low pitched hit and a high answer. Use fixed hold for the repeating hit and a note-controlled gate for the answer. Add one extended gate and listen for which sound responds.

## 031 — Compare phase and envelope resets independently

**Listen.** Review [the phase reset exercise](02-feedback.md#015--oscillator-phase-and-retriggered-attacks). Hear which differences occur in the first instant and which persist farther into the note.

**Reconstruct.** Use the same mono two-note pattern as 028. Set A ATK 18, DEC 35, END 9, LEV 46 and ATRG ON. Keep HARM and FDBK zero. Record four takes combining PHRT ALL/OFF with ARST ON/OFF. Keep AMP RSET ON and all other settings fixed. Label every take with both switches.

**Experiment.** Compare two takes that differ only in PHRT, then two that differ only in ARST. If the phase difference is subtle, try a lower note and a faster AMP attack and compare again. Check the change in the first few cycles separately from the later timbre.

**Apply.** Choose settings for a hit that should repeat consistently and a phrase that should carry motion across trigs. Put them on separate tracks to hear how they interact.

## 032 — Compose accents from envelope changes

**Listen.** Compare the timing of three audible gestures from this chapter. Use one delayed brightening, one connected retrigger and one short fixed-length hit.

**Reconstruct.** At 108 BPM set up three tracks using the recipes from 025, 028 and 030. Keep them dry and begin with MIDI 45, 57 and 69, respectively. Give the fixed-length hit a repeating pulse, the connected pair a brief mid-bar appearance and the delayed track one held note every other bar.

**Experiment.** Record four bars, then duplicate the pattern. Move the accents using ADEL, ARST and AMP HOLD or gate length. Keep the trig positions and velocity identical. Compare whether a listener can hear a rhythmic change even though no onset was moved.

**Apply.** Join the two versions into an eight-bar pattern. Give the final delayed event a space to finish, then return to the plain pulse.

**Chapter assignment.** Submit a dry take and a short timeline showing note-on, note-off and the most audible envelope changes. Identify which shifts come from the operator envelopes and which come from AMP.
