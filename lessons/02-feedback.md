# Chapter 2 — Feedback and waveform

Make one plain FM Tone note sound smooth, sharp or rough. **FDBK** feeds an operator’s signal back into itself. **HARM** changes oscillator shape. Hear how each changes a short note, then give three versions of that note a job in an eight-bar hook.

## Make a gritty synth stab

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO B 1.00 / 2.00** and **MIX +63** to hear output Y.
- **SYN 2.** Set **B LEV 70**.

Tap **A4** twice at **SYN 1 · FDBK 0**, then twice at **24**.

**What the controls do.** **FDBK** sends the marked operator’s output back into itself. In **ALGO 2** that operator is **B2**, so listen at **Y** to hear the change. Turning FDBK up usually adds edge. **B LEV** changes the B operators’ envelope levels together, with a different response for B1 and B2.

<span aria-hidden="true">🎵</span> **Where it fits.** In ALGO 2, B2 feeds back into itself and modulates B1 at Y. The higher setting gives the stab a rougher front. Use it for the last hit in a synth hook.

### Loop while you tweak

**116 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 5, 9 | A4 | 1/16 |
| 13 | C5 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** Will FDBK change the opening edge enough to identify the rougher hit by ear? Loop at FDBK 0, then 24. Keep HARM fixed and bring the louder pass down to a similar level before comparing.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At 24, listen for a grainier edge. If the two sound alike, check that you are listening at Y (MIX +63) and that B LEV is up.</p>
</details>

[Try the full comparison in 009](#009--feedback-as-a-waveform-control) · [Go to the final build](#build-an-eight-bar-hook-from-three-attacks)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start from the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch).

## 009 — Feedback as a waveform control

FDBK feeds part of an operator’s output back into itself. Raise it from zero and listen for the starting wave to acquire a rougher edge.

<span aria-hidden="true">👂</span> **Listen.** Hold a note at a comfortable level and focus on its steady middle. Start at zero feedback and lower your monitoring level before trying higher settings.

<span aria-hidden="true">🧰</span> **Set up.** Start from the Chapter 1 patch and play **A4** on each pass.

1. On **SYN 1**, confirm **ALGO 2**, **HARM 0** and **DTUN 0**. Set **RATIO B** to **B1 1.00 / B2 2.00**. The small loop on the algorithm diagram marks B2 as the operator receiving feedback.
2. On **SYN 2**, set **A LEV 24** and **B LEV 70**. On **SYN 3**, leave **ATRG** and **BTRG** off so the tone holds while you play.
3. On **SYN 1 · H**, set **MIX −64** for X. Play the same note at **FDBK 0**, **24** and **55** with knob **G**. Then set **MIX +63** for Y and repeat the three feedback values.

<span aria-hidden="true">👂</span> **Listen for.** X should change very little because its A → C pair does not use B2. At Y, B2 feeds B1. As you raise FDBK, listen for a rougher, more complex edge over the held pitch. If Y barely changes, check **B LEV 70** and **MIX +63**.

<span aria-hidden="true">🎛️</span> **Experiment.** At Y, compare **FDBK 0** with the clearest higher setting from your first pass. Then return FDBK to **0** and compare **HARM 0** and **+5** while you stay at Y.

Compare which control gives the cleaner attack at matched levels. On this machine HARM adds fixed partials to selected operators, while FDBK returns the marked operator's own signal to its input.

<span aria-hidden="true">🎵</span> **Use it.** Make an eight-bar hook with three feedback settings. Establish the clean note, introduce a brighter accent on the last step of alternate bars, then use the roughest setting once before returning to the clean note.

Leave overdrive at zero and decide whether the feedback accent reads at the same apparent loudness as the clean one.

**Optional references.** [Exploring FM Tone](https://www.youtube.com/watch?v=Tzsi-p_Inag) · [Elektron OS 1.12 manual, Appendix A.2.1 and B.2](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## 010 — Hear a carrier before and after HARM

Negative HARM changes the carrier waveform. With A quiet, you can hear upper tones appear directly above the carrier’s pitch.

<span aria-hidden="true">👂</span> **Listen.** Play Chapter 1’s clean sine. Compare it with a negative HARM setting and listen for upper tones above the same fundamental.

<span aria-hidden="true">🧰</span> **Set up.** Start from Chapter 1's patch and play A4. Keep A LEV, B LEV and FDBK at zero. At the X endpoint compare HARM 0, −5 and −12. If you use a spectrum analyzer, capture the middle of each held take. Mark the number of clear partials you can see below 2 kHz.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat with HARM +5 and +12, keeping the modulation amounts at zero. In this routing and with the X tap in isolation, the positive settings act on operators outside the audible path or with zero modulation into C.

Raise A LEV to 25 and repeat to hear what changes once that route has influence.

<span aria-hidden="true">🎵</span> **Use it.** Make a restrained two-bar lead. Keep the carrier pure for bar one and lock one negative HARM setting on bar two's last note. Balance the accent by ear using the track or trig level if needed.

**Optional references.** [Elektron OS 1.12 manual, Appendix B.6](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## 011 — Change the waveform of the modulator

Positive HARM changes the shape of the wave doing the modulation. Keep the ratio fixed to hear how wave shape changes the color around the same note.

<span aria-hidden="true">👂</span> **Listen.** Keep the note and ratio fixed. As you raise positive HARM, listen for a change in the buzz or grain around the note.

<span aria-hidden="true">🧰</span> **Set up.** At ALGO 2 and MIX fully at X, play A4. Keep RATIO C at 1.00 and RATIO A at 2.00. Set A LEV to 25, ATRG OFF, B LEV to zero and FDBK to zero. Compare HARM 0, +5 and +12 while holding each note.

Only A modulates the audible C path in this setup. Positive HARM can also affect B1 in other routings.

<span aria-hidden="true">🎛️</span> **Experiment.** Return HARM to 0 and adjust A LEV by ear until the note feels about as bright as one of your positive-HARM takes. Keep both recordings. See whether the sustained pitches, overtone balance and roughness tell you which one used the changed waveform.

<span aria-hidden="true">🎵</span> **Use it.** Save a clean version and a colored version of a one-note rhythmic response. Place them on alternating bars and restrict their lengths to one beat. Use the quieter setting that still reads clearly.

**Optional references.** [Waveform comparison](https://www.youtube.com/watch?v=wqc8rZnzTVI&t=812s)

## 012 — Feedback before a short envelope

A brief burst of modulation can make feedback easiest to hear at the strike. Let the envelope fall and check whether the held sound becomes simpler.

<span aria-hidden="true">👂</span> **Listen.** At the MIX endpoint where feedback was easiest to hear in [009](#009--feedback-as-a-waveform-control), tap the same note four times. Turn feedback up after the second hit. Compare the first instant of each tap with the part that follows.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 1 at X, with C and A ratios 1.00. Here operator A receives feedback and sends its enveloped signal to C. Set A ATK 0, DEC 22, END 0 and ATRG ON. Set A LEV near 45 and B LEV to zero.

Leave AMP on a longer decay or sustained gate. Compare FDBK 0 and 35 on identical trigs. [Elektron OS 1.12 manual, Appendices A.2.1 and B.3](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

<span aria-hidden="true">🎛️</span> **Experiment.** Keep feedback fixed and increase the A END to 12. Check how much of the brighter edge remains on the held portion. If the tail becomes noisy, lower FDBK or END and compare the two adjustments one at a time.

<span aria-hidden="true">🎵</span> **Use it.** Build a two-note low-register figure with a short bite and a soft tail. Lock a raised END on its final note so that the tail becomes the accent.

## 013 — Compare source feedback with overdrive

Feedback reshapes an oscillator inside the patch. Overdrive affects the track signal farther downstream. Compare the edges they add to the same note.

<span aria-hidden="true">👂</span> **Listen.** Compare roughness at the attack and in the held part of the note. Feedback changes the oscillator signal, while overdrive affects the track signal downstream.

<span aria-hidden="true">🧰</span> **Set up.** Keep the patch, endpoint and note from 009. Pick a modest A or B modulation level that gives enough upper partials to hear both processes. Make a dry reference with FDBK and overdrive at zero.

Record one take with FDBK at 35 and overdrive at zero. Then return FDBK to zero and raise track overdrive gradually to a clearly audible setting. Leave the filter open for this comparison.

<span aria-hidden="true">🎛️</span> **Experiment.** Level-match the recordings. Reduce the low-pass cutoff and compare both again. For the overdrive take, change its routing around the filter and record the result. Check whether the quiet gaps, attack and tail change independently.

<span aria-hidden="true">🎵</span> **Use it.** Use one process for the basic bass sound and the other for a short timbral turn. Record them at the same overall level and decide which change still reads under a drum track.

**Optional references.** [Elektron OS 1.12 manual, FX parameters and Appendix B](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## 014 — A louder attack or a brighter attack

Louder and brighter attacks can both feel more emphatic. Compare their effects at similar playback levels to hear which change is doing the work.

<span aria-hidden="true">👂</span> **Listen.** On the [bright-attack example](../demos/fm-listening-lab.html), hear the upper partials fall away while the note remains audible. Compare it with a steady-index tone at a similar volume.

<span aria-hidden="true">🧰</span> **Set up.** Use C4 and the dry ALGO 2 patch at X.

1. Set A RATIO 2.00, A LEV 40, A ATK 0, A DEC 26, A END 6 and ATRG ON.
2. Play the first version at full AMP sustain.
3. For the second version, lower AMP sustain and set a short decay you can hear. Keep velocity the same.

<span aria-hidden="true">🎛️</span> **Experiment.** Return AMP to full sustain, then turn ATRG OFF. Use a long note to hear the change when modulation holds. Compare the three takes by ear or with a waveform and spectrogram.

An overall peak and a burst of high-frequency energy can occur together. Use the controlled takes to hear what each contributes to the perceived strike.

<span aria-hidden="true">🎵</span> **Use it.** Build a phrase in which the first accent comes from level and the second from brightness. For the level accent use AMP VOL or velocity with no timbre assignment. For the brighter accent lock A LEV. Match the attacks by ear so the two effects remain recognizable.

## 015 — Oscillator phase and retriggered attacks

Phase is where a note starts in the oscillator’s cycle. Resetting it can make the first few cycles of repeated hits more consistent.

**What the controls do.** **SYN 3 · PHRT** chooses which oscillators restart at a known point in their wave cycle. **ALL** restarts all of them and **OFF** lets their phases continue. **ARST** controls whether A’s envelope resets on a retrigger. Try PHRT with hits spaced apart and use ARST to compare hits close enough for an envelope to still be moving.

<span aria-hidden="true">👂</span> **Listen.** Play eight notes at the same pitch, gate and velocity. Listen to the first instant of each hit. A phase reset changes the oscillator’s starting angle at each trig.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 at X, C4 and RATIO A 2.00. Set A ATK 0, DEC 18, LEV 44 and END 0, then switch ATRG and ARST ON. Use the same short AMP settings throughout.

Give the note a complete release before the next trig, and record eight hits at PHRT ALL and eight with PHRT OFF. Use the same level and set FDBK and HARM to zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare PHRT C to PHRT ALL, then set PHRT ALL and change ARST alone. The latter comparison is most revealing with close notes whose operator envelopes can overlap.

If voices alternate or the hit origin is hard to see, repeat the test on a single track and check the start of the dry waveforms.

<span aria-hidden="true">🎵</span> **Use it.** Use the more consistent attack on a short pitched percussion rhythm. Try the alternate phase behavior on a separate copy of the pattern. Write down which one you would keep for a pulse and which for a texture.

**Optional references.** [Elektron OS 1.12 manual, PHRT in Appendix A.2.1](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## 016 — Arrange three brightness controls

Use HARM, FDBK and the envelope to make three recognizable versions of one patch. Give each version a distinct job in the hook.

<span aria-hidden="true">👂</span> **Listen.** Replay your clean, feedback and waveform takes at similar loudness. Give each one a short description, such as “rough beginning” or “bright all the way through.” Use those descriptions to pick three sounds for the hook.

<span aria-hidden="true">🧰</span> **Set up.** Return to the patch from 009 at the endpoint you chose. Make three related versions. Use HARM for a persistent waveform change, FDBK for the self-modulated color, and a short modulation envelope for a bright transient.

Keep pitch and AMP as consistent as possible. Use the negative side of HARM only when C is audible in the routing you selected.

<span aria-hidden="true">🎛️</span> **Experiment.** Hold the same note through all three versions. Repeat at the MIDI note an octave higher and pick the cleanest register for each. If two versions sound too similar, change the decay on one and leave the other controls fixed.

<span aria-hidden="true">🎵</span> **Use it.** Write an eight-bar hook with the same notes in bars 1–2 and 7–8. In the middle four bars, introduce the three colors one at a time. Return to the original clean version at the end.

## Build an eight-bar hook from three attacks

Save three takes of the same **A3–C4–E4** motif. Keep two takes at Y in ALGO 2 with the B pair set up. Use **FDBK 0** for one and **24** for the next. Use X for the third, turn **FDBK 0**, and start with **HARM −5**. Match playback level so each change is recognizable by tone.

Use the clean take in bars **1–2**, the feedback take for replies in **3–4**, and the reshaped carrier in **5–6**. On a spare copy compare the feedback attack with overdrive, then shorten the modulation envelope or change **PHRT** on a repeated accent. Return to the clean patch in **7–8**.

### Check your result

**At the instrument.** Compare HARM and FDBK at roughly equal loudness. Mark the first instant or sustained part where each change is easiest to recognize. If the FDBK difference disappears, recheck which operator receives feedback and which MIX tap you are hearing.

<span aria-hidden="true">🎵</span> **In the music.** Listen to your hook from beginning to end. The three versions should share an identity, while the roughest version enters at a clear point in the phrase.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Use the rough version as an occasional accent in a different phrase. If it draws attention all the time, reduce the feedback or use it on fewer hits.

**Chapter assignment.** Submit the hook and three short dry comparisons at equal gain. Identify the oscillator receiving feedback, say which operator HARM changed in your routing, and mark where the envelope changed the attack without requiring a filter sweep.
