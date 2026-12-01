# Chapter 14 — Yamaha and classic FM architecture

Read classic Yamaha patches as a set of jobs, such as a low body, a bright strike and a second pitched layer. Translate those jobs into Digitone II routes and envelopes. Document one translation and the audible choices you made.

## Make an octave-layered key sound

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO B 2.00 / 3.00**.
- **SYN 2.** Set **A LEV 20 · B LEV 70**.

Hold **A4** at **SYN 1 · MIX −64**. Turn MIX to **−32** and replay to hear the upper layer join.

**What the controls do.** The two numbers under **RATIO B** are **B1 / B2**. In **ALGO 2**, you hear **B1** at Y and **B2** reshapes it. **B1 2.00** sets that carrier an octave up. Moving **MIX** toward Y brings its layer into the sound.

<span aria-hidden="true">🎵</span> **Where it fits.** X gives the lower body and Y adds an upper layer. That division is a useful way to translate a more complex Yamaha voice into two audible jobs on the Digitone II.

### Loop while you tweak

**98 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | A4 | 1/4 |
| 9 | C5 | 1/4 |
| 13 | E5 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** At what point will the higher layer become audible? Compare MIX −64 and −32 on the same phrase. Keep the other settings fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At −64 you hear the lower X body. At −32 the Y layer should begin to add an upper pitch. If it overwhelms the lower phrase, return partway toward −64.</p>
</details>

<span aria-hidden="true">🎛️</span> **In the browser.** Choose **Parallel pairs** under **Algorithm**, turn on **Hold notes**, and play a key. Follow the arrows from B and D to **OUT**. Predict which branch will remain when D goes quiet. Select D, lower its **Carrier level** to 0, then bring it back up to check by ear. [FM Synth Studio](../synth.html)

[Try the full comparison in 105](#105--read-a-six-operator-algorithm-as-musical-roles) · [Go to the final build](#translate-a-key-sound-into-two-digitone-roles)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. A Yamaha instrument or compatible software editor is useful for comparisons. Use a legitimate copy of a voice when examining published presets.

The Digitone recipes are original, and all begin dry from the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch) unless specified.

For the DX7 side, use the [operating manual](https://data.yamaha.com/files/download/other_assets/9/333979/DX7E1.pdf), [Yamaha’s six-operator guide](https://usa.yamaha.com/files/download/other_assets/1/319421/plg100dx.pdf), or the [Massey reading path](../reference/core-books.md#howard-massey--the-complete-dx7).

## 105 — Read a six-operator algorithm as musical roles

Read a Yamaha diagram by asking what each audible branch contributes. Translate the jobs of its outputs into the two paths you can hear on the Digitone II.

<span aria-hidden="true">👂</span> **Listen.** Listen for three musical jobs in a patch, a low body, a pitched detail, and an upper attack. Then try giving two Digitone paths more than one of those jobs.

<span aria-hidden="true">🧰</span> **Set up.** Sketch three separate outputs from the source layout (Yamaha algorithm 28). One branch uses two operators and ends at 1. A longer branch ends at 3. Operator 6 sounds on its own.

Use the two Digitone branches below to cover the low and high roles. On Digitone II use ALGO 2, C/B1 1.00/2.00, A 1.00 and B2 3.00. Set A LEV 20 and B LEV 70. Heard at A4, X can provide a lower body and Y an upper layer.

<span aria-hidden="true">🎛️</span> **Experiment.** Isolate both ends, then build a third simple sine on another track. Compare the steady blend with the sine removed. Use ALGO 4 at X on a separate copy if the nesting in the longer branch matters more than having independent outputs.

<span aria-hidden="true">🎵</span> **Use it.** Write a two-bar held theme and use a diagram to identify which source roles your two-track version preserves.

**Optional references.** [DX7 sound samples](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 106 — Translate an envelope by its shape in time

Copy the timing of a classic sound’s brightness contour. Use the moment it becomes audible, its peak and its tail as three points to match.

<span aria-hidden="true">👂</span> **Listen.** Replay the swell from Chapter 4. The target is a soft start, a later brightness peak, and a quieter colored tail. Mark those three moments on your recording.

<span aria-hidden="true">🧰</span> **Set up.** Use the Chapter 4 swell as your timing reference. If a DX7-style note is already available to you, you can compare it afterward. On Digitone II use A4, ALGO 2 X, A 2.00, LEV 42, ATK 22, DEC 33, END 8 and ATRG ON.

Use AMP ATK 3 and high sustain. Compare the two recordings by when the sound starts, when the brightness peaks and what remains after the peak.

<span aria-hidden="true">🎛️</span> **Experiment.** Match the time of the brightening by ear or a spectrogram. Change A ATK and A DEC separately. Adjust AMP only after the timbre movement is close enough to compare.

<span aria-hidden="true">🎵</span> **Use it.** Repeat the gesture on a short and a long note in the same phrase. Record the time of each audible stage and the Digitone II values that set it. Log a second instrument’s settings separately if you used one.

**Optional references.** [core books](../reference/core-books.md)

## 107 — Compare a fixed-frequency operator with a ratio

A ratio normally keeps a modulator in step with pitch. Change the ratio from note to note to approximate a modulator that stays near the same frequency.

<span aria-hidden="true">👂</span> **Listen.** Compare one pair that transposes together with a pair whose modulator stays near 440 Hz as the note changes. The Digitone steps below reproduce both on two chosen notes.

<span aria-hidden="true">🧰</span> **Set up.** On FM Tone, use ALGO 2 X, C 1.00 and A LEV 28. Compare A4 and A5 at A 2.00, then lock A 1.00 on the higher note to approximate the same constant modulator frequency on those two notes.

<span aria-hidden="true">🎛️</span> **Experiment.** Add E5 to the phrase. Find the nearest A ratio to keep the modulator near 440 Hz. Compare against a ratio-tracked take with A always at 2.00 and document the effects of the available display resolution.

<span aria-hidden="true">🎵</span> **Use it.** Use the programmed approximation only on the three documented notes. Add a final untracked note to hear how the fixed-ratio voice behaves outside that case.

**Optional references.** [Massey’s chapters 6 and 7](../reference/core-books.md#howard-massey--the-complete-dx7)

## 108 — Map a six-operator key sound to two branches

Give one branch the electric key’s short bite and the other its lower body. Solo the two branches to check that each is doing its job.

<span aria-hidden="true">👂</span> **Listen.** Replay the electric-key patch from 066 and focus on two moments: the brief tine bite and the softer note after it. Those are the two cues to carry into your Digitone version.

<span aria-hidden="true">🧰</span> **Set up.** In ALGO 2 set C/B1 1.00/1.00, A 2.00 and B2 7.00 or the nearest available setting. Use A LEV 26, DEC 40, END 8 and ATRG ON. Set B LEV 75, DEC 13, END 0 and BTRG ON. Start MIX near X and add the Y branch at C5.

Its direct B1 output can remain audible after the upper modulation fades.

<span aria-hidden="true">🎛️</span> **Experiment.** Audition X and Y separately. Compare a second preset using only one pair and a shorter high-ratio attack. Match playback level to see which version works better on close voicings.

<span aria-hidden="true">🎵</span> **Use it.** Record one soft chord and one bright response. Document how many voices or branches are used for the strike and the held body.

**Optional references.** [Lavengood’s electric-piano analysis](https://doi.org/10.1525/jpms.2019.313009)

## 109 — Compare a TX81Z-style attack on a sine architecture

Build the pointed attack of a classic bass with the tools FM Tone gives you. Use its clean low tail as the feature the translation needs to preserve.

<span aria-hidden="true">👂</span> **Listen.** Play a low note and listen for a pointed start over a stable pitch. Check whether you can still hum that pitch once the pointed sound fades. [Clean-tail bass](ii-instruments-pilot.md#081--fm-bass-with-a-clean-tail)

<span aria-hidden="true">🧰</span> **Set up.** At D3 choose ALGO 2, C and B1 at 1.00, A 1.00 and B2 2.00. Use A LEV 18, B LEV 79, B DEC 19, B END 0, BTRG ON and FDBK 0. Blend a little Y into the cleaner X branch. Save a short dry note.

<span aria-hidden="true">🎛️</span> **Experiment.** Add a little FDBK, which acts on B2 with this algorithm. Compare it with a larger B LEV and zero feedback at similar loudness. If a TX81Z or suitable editor is available, compare its waveform change as a separate control.

<span aria-hidden="true">🎵</span> **Use it.** Sequence alternating eighth and quarter-note gates. Choose the version whose same low note remains clearest across the different gates.

**Optional references.** [Yamaha FM history](https://usa.yamaha.com/products/contents/music_production/synth_50th/history/chapter002.html)

## 110 — Translate keyboard scaling as a contour

Treat keyboard scaling as a change that follows note range. Compare lower and higher notes at the same playing strength so you can hear the change.

<span aria-hidden="true">👂</span> **Listen.** Play a low note and a high one, then compare them again with scaling. Judge level before judging brightness.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 X, C 1.00, A 2.00 and A LEV 38. Record A3, A4, A5 and A6 at equal velocity with SYN 4 KEY TRACK A first at 0 and then at a moderate positive value. If a source patch is available, note its original breakpoint and left and right slopes.

<span aria-hidden="true">🎛️</span> **Experiment.** Match just the two registers that matter to your phrase. Use one parameter lock on a high note if the general scaling cannot reach the desired point. Document which values belong to the patch and which are step-specific.

<span aria-hidden="true">🎵</span> **Use it.** Record a two-register excerpt from your own phrase and label the controls needed to reproduce both ends of the scale.

**Optional references.** [ChrisLody’s scaling demonstration](https://www.youtube.com/watch?v=dA1bphMfIDs&t=172s)

## 111 — Use an FM voice and a separate attack sample comparison

Pair a sustained FM note with a short, separately timed strike. Hear how moving that small event changes the identity of the whole note.

<span aria-hidden="true">👂</span> **Listen.** Compare a clearly separated short attack and a held tone. Listen for whether the attack gives the held body an identity of its own.

<span aria-hidden="true">🧰</span> **Set up.** Build a held FM body with C5, A 2.00, A LEV 20 and ATRG OFF. Record an original short tap and align it to the FM onset in an external recorder or DAW. Keep the tap low.

Compare the blend with a Digitone-only substitute using the [short pick study](13-plucked-and-bowed.md#098--leave-a-bright-pick-edge) on a second track.

<span aria-hidden="true">🎛️</span> **Experiment.** Move the tap slightly later and compare the perceived onset. In the FM-only version make the same comparison using the second track’s micro timing. Note what each route gives you independently. This compares layering strategies.

<span aria-hidden="true">🎵</span> **Use it.** Use the same note to make two original cues, one led by the attack and one led by the body. List which tools each version required.

**Optional references.** [Yamaha on the SY77](https://usa.yamaha.com/products/contents/music_production/synth_50th/history/chapter003.html)

## 112 — Document a translation that another player can repeat

Pick one feature that needs to survive a patch translation. Write down enough detail for another player to rebuild both the sound and the comparison.

<span aria-hidden="true">👂</span> **Listen.** Pick either the bright strike of 066 or the clean bass tail of 081. Name the one audible feature you want a second patch to preserve.

<span aria-hidden="true">🧰</span> **Set up.** Sketch the source routing and build a dry OS 1.12 version using a matching route where possible. For a reliable two-operator starting point use ALGO 2 X, C 1.00, A near the source ratio, and moderate A LEV.

Use the course patch you chose as your source. Record it and your new patch at the same three notes and two velocities. An available six-operator source can also serve as the reference.

<span aria-hidden="true">🎛️</span> **Experiment.** Disable one modulator or output branch at a time on copies of the patches. Verify that your most important cue depends on the control you selected. Document any change that needs a different algorithm or an extra track.

<span aria-hidden="true">🎵</span> **Use it.** Use the translated patch in an original eight-bar cue. Save the instrument and firmware, source title and evidence scope, numeric settings and two dry examples.

**Optional references.** [classic patch studies](../reference/fm-history-and-patches.md#six-patch-studies)

## Translate a key sound into two Digitone roles

Use the tine and body from **066** or a Yamaha voice you already know. Sketch which path should carry each job. Build the lower body at X and the brighter layer at Y using **105** and **108**, then compare the timing of each envelope.

Play the same three notes at two velocities. Try the fixed-frequency approximation from **107** on a copy, and adjust key tracking if the high notes are too strong. Write down which parts of the original sound you can reproduce and which you deliberately simplified.

### Check your result

**At the instrument.** Solo each Digitone branch and name its job. If the attack and body cannot be heard separately, return to X and Y in isolation before blending.

<span aria-hidden="true">🎵</span> **In the music.** Use the translation in a short phrase. Write which musical cue survived the translation and which one you chose to simplify.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Use the upper layer to mark a phrase ending. Solo the branches when you revise it and say which branch is responsible for the change you want.

**Chapter assignment.** Submit the route sketch, recordings, target cues and audible trade-offs for your translation. Identify the course patch or six-operator source you used and the original changes you made.
