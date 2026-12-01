# Chapter 1 — The two-operator instrument

Start with one audible oscillator, the carrier, and hear what changes when you add a modulator. You’ll learn which Digitone II controls move the pitch, add upper tones, and shape brightness over time. Put those changes to work in a bassline and an answering phrase.

## Make a hollow bass pluck

Load the [shared FM Tone patch](#shared-starting-patch).

- **SYN 1.** Set **RATIO A 2.00**.
- **SYN 2.** Set operator A to **ATK 0 · DEC 16 · END 0 · LEV 40**.
- **SYN 3.** Turn **ATRG ON** so the brightness envelope starts with each note.

Play **A3, A3, C4** as short notes. Leave space after the last one.

**What the controls do.** **RATIO A 2.00** makes A run twice as fast as the played note. **A LEV** sets how strongly A reshapes the carrier. With **ATRG ON**, **A DEC** sets how long that color takes to fall to **A END**. At **END 0**, the added color falls away and the carrier can still be heard.

<span aria-hidden="true">🎵</span> **Where it fits.** The 1:2 carrier-to-modulator ratio gives the bass a hollow edge. The A envelope lets that edge drop away, so the low note is still clear. Use the last note as a short reply after a kick.

### Loop while you tweak

**108 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 7 | A3 | 1/8 |
| 11 | C4 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Will the bass change pitch or just get brighter? Keep the notes fixed and alternate A LEV 25 and 40 over two passes. Hum the low note before checking.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At 40 the attack should have more bite. The tail should settle on the same note. If the pitch really jumps, check that you turned A LEV rather than RATIO C.</p>
</details>

<span aria-hidden="true">🎛️</span> **In the browser.** Choose **Equal ratios** and press **Play tone**. Take **Modulation index** from 0 to 1.20 with playback running. Listen for the extra edge, then look for new lines beside the original 220 Hz line in **Predicted partial amplitudes**. [FM exploration lab](../demos/fm-listening-lab.html)

[Try the full comparison in 003](#003--hear-what-the-ratio-changes) · [Go to the final build](#build-a-bassline-with-three-kinds-of-movement)

For more patches you can build from a strike, body, and tail, use the [FM sound design cheat sheet](../reference/fm-sound-design-cheat-sheet.md).

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Set up a [practice track](../reference/digitone-ii.md#practice-track) and open the [listening lab](../demos/fm-listening-lab.html) for the software comparisons.

## Shared starting patch

On an empty audio track, load **FM TONE** with **[FUNC] + [SYN]**. Press **[SYN]** repeatedly to reach the numbered page. The encoder letters below follow the screen. **A–D** are the top row and **E–H** are the bottom row. For example, **SYN 2 · knob D · LEV (A) = 32** means turn the fourth encoder on the top row. The A in parentheses is the operator name.

| Screen | A–D, left to right | E–H, left to right |
| --- | --- | --- |
| **FM Tone (1/4)** | **ALGO 2** · **RATIO C 1.00** · **RATIO A 1.00** · **RATIO B 1.00/1.00** | **HARM 0** · **DTUN 0** · **FDBK 0** · **MIX −64 (X)** |
| **FM Tone (2/4)** | **A ATK 0** · **A DEC 32** · **A END 0** · **A LEV 0** | **B ATK 0** · **B DEC 32** · **B END 0** · **B LEV 0** |
| **FM Tone (3/4)** | **ADEL 0** · **ATRG OFF** · **ARST ON** · **PHRT ALL** | **BDEL 0** · **BTRG OFF** · **BRST ON** · unused |
| **FM Tone (4/4)** | **RATIO OFFSET C, A, B1, B2 all 0** | unused · **KEY TRACK A, B1, B2 all 0** |

On **[AMP]**, set **MODE ADSR**, **ATK 2**, **DEC 40**, **SUS 127**, **REL 24**, and **RSET ON**. Keep your listening level comfortable and use the [dry-track setup](../reference/digitone-ii.md#practice-track).

Save this patch so each exercise can start from it. The values are display settings. The guide uses [Digitone II note names](../reference/digitone-ii.md#note-names-in-this-guide), where middle C is **C5**.

For comparisons, press **[KEYBOARD]** and hold **A4** for about two seconds on each pass. Use **[+] / [−]** in Keyboard mode to switch octaves. This A is near **220 Hz**, the pitch used in the browser lab.

At **MIX −64**, you hear **A → C → X**. Operator C supplies the audible tone, and **LEV (A)** controls how much A reshapes it. The B pair reaches the other end of MIX. [Digitone II manual, Appendices A.2.1 and B](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=89)

## 001 — Hear the carrier

The carrier is the oscillator you hear directly. Double its ratio to hear an octave jump from the same key.

<span aria-hidden="true">🧰</span> **Set up.** Use the starting patch and hold A4.

1. Confirm **SYN 2 · D · LEV (A) = 0**. Play the note once.
2. On **SYN 1**, turn knob **B** from **RATIO C 1.00** to **2.00**.
3. Replay the same trig. Return **RATIO C** to **1.00** after the comparison.

<span aria-hidden="true">👂</span> **Listen for.** The second note should be an octave higher and keep the same smooth, sine-like shape. With Digitone II **A4** as the starting note, that is about **220 Hz → 440 Hz** in standard tuning. If it sounds buzzy, check **HARM 0**, **FDBK 0**, **A LEV 0**, and **MIX −64**.

<span aria-hidden="true">🎛️</span> **In the browser lab.** In the lab select **Sine carrier**. Listen for a stable pitch and inspect the one line at 220 Hz.

<span aria-hidden="true">🎛️</span> **Experiment.** Leave C at **1.00** and set **SYN 1 · C · RATIO A** to **1.00**, **2.00**, then **3.00**. Replay the same note at each stop with **A LEV 0**. The same pitch and tone across all three passes tells you that A has no audible effect at zero level.

<span aria-hidden="true">🎵</span> **Use it.** Make a two-bar bassline so you can hear the octave in music.

1. On a spare pattern, press **[TEMPO]** and set **110 BPM**. Open **[FUNC] + [PAGE]**, choose **PER PATTERN**, then set **LENGTH 32** and **SPEED 1X**. Each 16-step page is one bar here. Count the four beats on trigs **1, 5, 9 and 13**.
2. Press **[RECORD]** for grid recording. On each page, add a note trig at **1** and **7**. On **TRIG 1**, hold each trig to set **NOTE A3** on 1 and **NOTE C4** on 7. Use **VEL 80** and **LEN 1/8** for all four notes. Press **[PAGE]** to reach the second bar and leave the other trigs empty.
3. Play the plain loop. On page 2, open **SYN 1** and hold trig **7** while you turn knob **B** to **RATIO C 2.00**. Replay. The C on page 2 should jump an octave, then the loop should return to the original low pitch.

If every note jumps, return the track’s **RATIO C** to **1.00** without holding a trig. Then repeat the lock while holding only page 2’s trig **7**. [Optional sequencer reference, §§10.3, 10.11–10.12](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=43)


## 002 — Hear the modulation depth

Modulation depth sets how strongly A reshapes the carrier. Raise A LEV in steps and listen for a smooth note to acquire an edge.

<span aria-hidden="true">🧰</span> **Set up.** Restore the starting patch. On **SYN 2 · D · LEV (A)**, enter **0**, **24**, then **48**. Replay the same two-second note after each change. Leave **SYN 3 · B · ATRG OFF** so each color stays audible while the key is held.

<span aria-hidden="true">👂</span> **Listen for.** Start with a smooth tone at **0**. At **24**, listen for an edge that sits on top of the note. At **48**, listen for a denser buzz. Focus on that edge at similar playback levels.

If all three sound like a sine, make sure you changed the top-row **LEV (A)** and that **MIX** is at **−64**.

<span aria-hidden="true">🎛️</span> **In the browser lab.** Select **Equal ratios**. Compare index 0, 0.8 and 2.4 at the same playback volume. Listen for new partials. At indices near 2.4, the ideal carrier component approaches a zero of its coefficient. A sideband reflected onto the carrier frequency can still contribute energy there.

<span aria-hidden="true">🎛️</span> **Experiment.** Try the same three steps an octave up. Write down where the sound crosses from a gentle change to an overly bright one. List the device setting you used separately from the lab index. FM Tone LEV has its own scale.

<span aria-hidden="true">🎵</span> **Use it.** Program the brighter accents on beats two and four.

1. Set the track’s A LEV to 24. In a 16-step loop, place short A3 notes on trigs 1, 5, 9 and 13.
2. Hold trigs 5 and 13 one at a time and set SYN 2 · knob D · A LEV to 48.
3. Play the loop with a snare. Reduce the locked value until you can hear both parts.

The ideal sine pair is described by `sin(2π f_c t + I sin(2π f_m t))`. Before negative-frequency reflection, components occur at `f_c + n f_m` for integer `n`, and their signed coefficients depend on `I` through Bessel functions. [Chowning, 1973, equations 1–2 and reflected side frequencies](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

## 003 — Hear what the ratio changes

The ratio is the speed of the modulator relative to the carrier. Change that relationship and listen for a hollow pitched tone to turn more bell-like.

<span aria-hidden="true">🧰</span> **Set up.** Set **SYN 2 · D · LEV (A) = 32** and leave **RATIO C 1.00**. On **SYN 1 · C**, play once at **RATIO A 1.00** and once at **2.00**. For the third take, return A to **1.00** and use **SYN 4 · B · A RATIO OFFSET ≈ +0.414**.

If your starting ratio runs out of offset travel, choose the closest larger or smaller **RATIO A** first, then fine-tune with the offset. Write down both displayed values.

<span aria-hidden="true">👂</span> **Listen for.** The 2.00 pair may sound hollow or square-like. The near-1.414 pair should add a bell-like color and may make the base pitch harder to hum. If the third take still sounds like the first, verify the A offset and give the note time to settle.

<span aria-hidden="true">🎛️</span> **In the browser lab.** Compare **Odd partials** (C:A = 1:2) and **Metallic** (C:A approximately 1:1.414). At 220 Hz with a 440 Hz modulator, the first sideband pair falls at signed frequencies −220 and 660 Hz.

Reflection maps the negative component to 220 Hz with a phase change. The other candidate frequencies land on odd multiples of 220 Hz, giving a square-like color at suitable depths.

<span aria-hidden="true">🎛️</span> **Experiment.** Return **RATIO A** to **2.00** and compare **A RATIO OFFSET 0** with a value near **+0.020**. Listen for beating or closely spaced spectral components. For a control, try 1:1.5 in the lab.

Fractional ratios can still lie on a common harmonic grid. At 220 and 330 Hz that grid is 110 Hz, and its perceived fundamental depends on the partials that are actually present.

<span aria-hidden="true">🎵</span> **Use it.** Make a question-and-answer pattern. Use the 1:2 sound for the question and the near-1:1.41 sound for the reply. Match the strength of the two phrases by ear before listening to the full loop. [Chowning, 1973, carrier-to-modulator ratios and reflected side frequencies](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

## 004 — Put brightness on an envelope

A sound can stay audible after its bright attack fades. Shape brightness with the A envelope and keep AMP in charge of the note’s overall level.

<span aria-hidden="true">🧰</span> **Set up.** Restore the starting patch and keep AMP unchanged. Compare these two passes on the same held note.

| Pass | SYN 2 top row · ATK / DEC / END / LEV | SYN 3 · B · ATRG |
| --- | --- | --- |
| Bright strike | **0 / 32 / 0 / 48** | **ON** |
| Held brightness | **0 / 32 / 0 / 48** | **OFF** |

<span aria-hidden="true">👂</span> **Listen for.** With **ATRG ON**, the note starts bright and settles toward the clean carrier even while you hold the key. With **ATRG OFF**, the bright color holds until note-off. Compare the middle of each note. The track AMP still sets how long the whole sound stays audible.

<span aria-hidden="true">🎛️</span> **In the browser lab.** Select **Bright attack**. Hear the opening modulation fade as you hold the note. Use **Equal ratios** for a steady comparison at the same ratio. In the hardware test the AMP envelope will stay fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Return ATRG to ON. Compare A DEC 16 and 54, then compare A END 0 and 20 at a fixed DEC. DEC changes the time spent moving toward END, while END changes the amount of modulation heard after the decay.

If the comparison is hard to hear, temporarily lengthen the AMP gate and release.

<span aria-hidden="true">🎵</span> **Use it.** Try one **A4** trig at the start of each of four bars, at **110 BPM** with **LEN 1/2**. Hold each trig in grid recording as you set its envelope values. Keep **ATRG ON** and make bar 1 a strike with **A ATK 0 / DEC 16 / END 0**.

In bar 2, raise **END** to **20** for a brighter tail. In bar 3, try **ATK 36 / DEC 54 / END 8** to let brightness arrive after the note starts. Return to bar 1 settings in bar 4.

This gives you a key-like strike, a brighter sustain, and a swell from one patch. If bar 3 sounds the same as bar 1, hold the bar 3 note longer so the slow rise can finish. [Compare three jobs for envelopes](04-envelopes.md#three-jobs-for-an-envelope)


## 005 — Predict a reflected sideband

In the FM calculation, a sideband can fall below zero. It contributes to the corresponding positive frequency and can reinforce or weaken a component already there.

<span aria-hidden="true">👂</span> **Listen.** In the [listening lab](../demos/fm-listening-lab.html), set ratio to 2.000 and index to 0.20. The carrier is 220 Hz and the modulator is 440 Hz. Before playing, work out carrier minus modulator and carrier plus modulator, then unfold the calculation below.

When you inspect the result, find the components at 220 and 660 Hz. For the lab’s initial phase convention, the negative-frequency sine reflects with a sign change. Its contribution combines with the carrier at 220 Hz.

<details>
<summary>Check the first pair</summary>
<p>220 − 440 = −220 Hz and 220 + 440 = 660 Hz. The next step explains why a negative frequency can affect the sound at a positive frequency.</p>
</details>

<span aria-hidden="true">🧰</span> **Set up.** Use the starting patch at A4. Set A RATIO 2.00. Play held notes with A LEV 0, 20 and 45. Record them dry. If your recorder has a spectrum display, inspect the middle of each held note to minimize effects from its opening or release.

Mark the nearest peaks to 220, 440, 660 and 1100 Hz. Use the notation convention in [002](#002--hear-the-modulation-depth) for the mathematical prediction. [Chowning, reflected side frequencies](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

<span aria-hidden="true">👂</span> **Listen for.** In the ideal 1:2 model, **660 Hz** is a useful marker for modulation, and **440 Hz** is a useful control because the ideal pair produces odd multiples of 220 Hz. Hardware peak levels can differ.

If you have no analyzer, compare the smooth baseline with the new hollow buzz.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep **RATIO A 2.00**, then change only **SYN 4 · B · A RATIO OFFSET** from **0** to a value near **+0.020**. Predict which frequencies stop coinciding before measuring.

Listen for beating or a change in how sharply the note seems to sit on pitch. Report the observed peaks separately from the ideal model.

<span aria-hidden="true">🎵</span> **Use it.** Write an answer to the bassline in 001. Hold a single note at the clean ratio first. Change only the A ratio on the last answer, and leave enough space to hear the new beating before the bass returns.

## 006 — Find an implied pitch

A group of high tones can suggest a low note even when the low component is weak. Listen for the difference between the highest obvious tone and the note you would hum.

**What the controls do.** **RATIO C 5.00** puts the audible carrier at five times the played note. **RATIO A 2.00** sets the spacing between the new frequencies that appear as you raise **A LEV**. The ratios follow the note, so playing in a different key moves this whole frequency pattern together.

<span aria-hidden="true">👂</span> **Listen.** Play ratio 1.000 and then 0.400 in the lab at index 0.20. Try humming the lowest pitch you think you hear. Raise the index toward 1.0 and check whether that hummed pitch changes. At ratio 0.400, the carrier and modulator are 220 Hz and 88 Hz, both multiples of 44 Hz.

That lowest frequency can be much weaker than the nearest sidebands at shallow modulation. Hum the pitch the tone suggests and check your answer against a sine. A low pitch can be implied by the pattern of upper partials.

<span aria-hidden="true">🧰</span> **Set up.** Restore the shared patch. Set RATIO C 5.00 and RATIO A 2.00. Play A4 to scale the example up by five. With A LEV at zero you should hear the high carrier, approximately 1100 Hz. Raise A LEV gradually.

The first predicted sideband pair is **660 Hz and 1540 Hz**. With the **1100 Hz** carrier between them, you get the **3rd, 5th, and 7th harmonics of 220 Hz**. That pattern can suggest **220 Hz**. As you turn **A LEV** up, FM can also produce an actual sideband there. Check the spectrum to see whether it is present or try the clean-carrier comparison to hear the two effects separately. [Clean-carrier comparison](21-psychoacoustics.md#loop-while-you-tweak) · [Chowning and Bristow reading path, Chapter 5](../reference/core-books.md#john-chowning-and-david-bristow--fm-theory-and-applications)

<span aria-hidden="true">👂</span> **Listen for.** The sound starts high and plain at **A LEV 0**. New lower tones or a lower pitch you can hum are evidence that the added partials are influencing what you hear. A definite octave or new bass note is optional.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the suggested pitch when played alone with the same patch next to a steady sine at A4 on another track. Bring the second track in quietly after two held beats. Match output level between the dry comparison recordings.

Note whether the bass reference clarifies pitch or simply adds another useful layer.

<span aria-hidden="true">🎵</span> **Use it.** Build a four-note line that can carry the melody for the first bar, then introduce the low sine on the next bar as a separate register. Leave the lead notes and their durations identical in both bars. Decide where the lower note actually strengthens the phrase.

## 007 — Compare the two outputs of an algorithm

X and Y are points where an FM Tone algorithm sends sound to the output. Solo each end of MIX to hear which operator pair you are changing.

<span aria-hidden="true">👂</span> **Listen.** Follow the two paths on the Digitone II screen. X carries C and Y carries B1. Hear each endpoint first, then listen for both colors in the middle.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 and A4. Keep the starting patch at X and set A RATIO 1.00 and A LEV 26. Set RATIO B so B1 is 1.00 and B2 is 2.00. Start B LEV at 70 with BTRG OFF. On a held note, audition X, Y, and the center of MIX.

At Y, check that changing B LEV alters the B path before adjusting filters. Save the two endpoints as separate reference takes.

<span aria-hidden="true">👂</span> **Listen for.** **MIX −64** isolates X, **0** blends the two taps, and **+63** isolates Y. X should respond to **SYN 2 · D · LEV (A)**. Y should respond to **SYN 2 · H · LEV (B)**. If the endpoints are hard to distinguish, temporarily set one branch’s LEV to **0**, then restore it.

<span aria-hidden="true">🎛️</span> **Experiment.** Change A LEV alone while listening fully at X, then while listening fully at Y. Repeat on B LEV. Use the result to identify the independent paths and to decide which endpoint needs more room in the arrangement.

Listen for changes in level as well as color when you combine them.

<span aria-hidden="true">🎵</span> **Use it.** Sequence the same three notes twice. Use X in the first phrase, Y in the response, and a value near the center on the final note. Lock the settings to the trigs so the performance repeats exactly. Compare the result with a take that uses the center position throughout.

**Optional references.** [Elektron FM Tone walkthrough, 3:33](https://www.youtube.com/watch?v=Tzsi-p_Inag&t=213s)

## 008 — Keep a timbre playable across registers

**Higher KEY TRACK A means less A modulation on higher notes.** Think of the number as how strongly the Digitone backs off A as you play up the keyboard.

- **KEY TRACK A 0** gives every key the same A modulation level when the other settings are fixed. The note and its operators still transpose as you play.
- **KEY TRACK A 24 or 48** makes the modulation level fall as the notes go up. The higher setting makes that drop stronger.

<span aria-hidden="true">👂</span> **Listen.** Compare **A6 at KEY TRACK A 0** with **A6 at 48**. Hum the same A in both passes and listen for the brighter edge to recede at 48. Then repeat the comparison on A3.

<span aria-hidden="true">🧰</span> **Set up.** Restore the shared patch, raise A LEV to 38 and set RATIO A 2.00. Play A3, A4, A5 and A6 at the same velocity, two beats each. Save a dry take with the SYN 4 key-tracking amounts at zero.

Set **SYN 4 · F · KEY TRACK A = 24** and repeat the take. Compare with **48** if the difference is subtle. Record the setting you keep.

Keep filter **KEY.T** and preset velocity modulation at zero during this comparison. Filter **KEY.T** behaves differently. Raising it raises the filter cutoff as you play higher notes. [Digitone II key-tracking controls](../reference/digitone-ii.md#key-tracking-controls) · [Elektron OS 1.12 manual, p. 93](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=93)

<span aria-hidden="true">👂</span> **Listen for.** Compare the highest note against itself in the two takes. With key tracking enabled, the high notes should lose more edge than the low ones. A useful result is a high answer that stays clear without becoming piercing.

<span aria-hidden="true">🎛️</span> **Experiment.** Return KEY TRACK A to zero. Brighten the upper notes through positive A-LEV parameter locks and then tame the result with filter cutoff.

Compare this subtractive approach with the previous version, where the operator generates fewer upper partials in the first place. Match levels and write down which version sounds more even to you across the four notes.

<span aria-hidden="true">🎵</span> **Use it.** Adapt the phrase in 004 for two octaves of performance. Add the lowest useful amount of key tracking, then remove any redundant cutoff locks. Put the low version and one upper answer in the same pattern, using the same note lengths and velocity.

**Optional references.** [ChrisLody’s scaling demonstration](https://www.youtube.com/watch?v=dA1bphMfIDs&t=172s)

## Build a bassline with three kinds of movement

At **110 BPM**, make a four-bar bass phrase on the pluck. Use **A3 and C4** on steps **1 and 7** in each bar. In bar 1, lock one **C RATIO 2.00** octave. In bar 2, leave C at **1.00** and lock **A LEV 48** on the reply. In bar 3, lengthen the last note and give A **ATK 36** so the brightness arrives late.

In bar 4, try a brief near-**1.41** A ratio or a Y reply after setting up the B pair from **007**. Replay the phrase an octave higher and use the smallest KEY TRACK A change that keeps it comfortable. You should hear a pitch jump, a change in tone, and a later bloom as distinct events.

### Check your result

**At the instrument.** Replay the octave version and the brighter version at the same listening level. Hum the low pitch through both. If both changes sound like a pitch jump, return A LEV to 0 for your carrier comparison.

<span aria-hidden="true">🎵</span> **In the music.** Play the bass and answer together. The octave accent should be audible, and the later brightening should still have a place to emerge. Shorten a competing note before raising either track.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Move the brighter attack to the last note of a different bassline. Listen for whether it still reads as an accent when that note has a different pitch.

**Chapter assignment.** Render the bassline from 001 and the phrase from 004 together. Preserve enough space to hear the bass octave and the phrase's long attack.

Submit the settings and a dry take, then describe which parameter changes pitch, which changes partial placement, and which shapes brightness in time.

**Finish the chapter.** Include one departure from the clean ratio or one change of X/Y balance. Name the point in the recording where that change is clearest, then replay the phrase in a second register and note any compensation you made.
