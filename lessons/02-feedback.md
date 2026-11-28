# Chapter 2 — Feedback and waveform

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start from the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch).

## 009 — Feedback as a waveform control

**Listen.** In Elektron's FM Tone walkthrough, listen for the change from a clear pitch to a brighter edge as feedback rises. Lower the track level before auditioning the upper part of the control's range. [Exploring FM Tone](https://www.youtube.com/watch?v=Tzsi-p_Inag)

**Reconstruct.** Use MIDI 57. Keep HARM and DTUN at zero. Set A LEV and B LEV to 45 and both envelopes to gated. With ALGO 2, inspect the small loop on the algorithm diagram to identify the operator receiving feedback. Sweep FDBK between 0, 24 and 55 at the X endpoint, then repeat at Y. Keep the endpoint where the change is most audible. You are hearing how recirculating an oscillator's output changes its waveform or the signal it uses to modulate the next operator. [Elektron OS 1.12 manual, Appendix A.2.1 and B.2](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Experiment.** At that endpoint, compare zero feedback with a clearly audible feedback setting. Then return FDBK to zero and change HARM instead. Try its negative side if listening at X and its positive side if listening at Y. Compare which control gives the cleaner attack at matched levels. On this machine HARM adds fixed partials to selected operators, while FDBK returns the marked operator's own signal to its input.

**Apply.** Make an eight-bar hook with three feedback settings. Establish the clean note, introduce a brighter accent on the last step of alternate bars, then use the roughest setting once before returning to the clean note. Leave overdrive at zero and decide whether the feedback accent reads at the same apparent loudness as the clean one.

## 010 — Hear a carrier before and after HARM

**Listen.** Play Chapter 1's sine. Then compare the same dry note with lower and higher settings on the negative side of HARM. Listen for upper tones above the same fundamental. Elektron's FM Tone appendix describes HARM as a way to add partials to the operator waveform. [Elektron OS 1.12 manual, Appendix B.6](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Reconstruct.** Start from Chapter 1's patch and play MIDI 57. Keep A LEV, B LEV and FDBK at zero. At the X endpoint compare HARM 0, −5 and −12. If you use a spectrum analyzer, capture the middle of each held take. Mark the number of clear partials you can see below 2 kHz.

**Experiment.** Repeat with HARM +5 and +12, keeping the modulation amounts at zero. In this routing and with the X tap in isolation, the positive settings act on operators outside the audible path or with zero modulation into C. Raise A LEV to 25 and repeat to hear what changes once that route has influence.

**Apply.** Make a restrained two-bar lead. Keep the carrier pure for bar one and lock one negative HARM setting on bar two's last note. Balance the accent by ear using the track or trig level if needed.

## 011 — Change the waveform of the modulator

**Listen.** At 13:32, Venus Theory moves from tuning the oscillator pair to changing the waveform used for modulation. Focus on which qualities change at the same pitch. [Waveform comparison](https://www.youtube.com/watch?v=wqc8rZnzTVI&t=812s)

**Reconstruct.** At ALGO 2 and MIX fully at X, play MIDI 57. Keep RATIO C at 1.00 and RATIO A at 2.00. Set A LEV to 25, ATRG OFF, B LEV to zero and FDBK to zero. Compare HARM 0, +5 and +12 while holding each note. Only A modulates the audible C path in this setup. Positive HARM can also affect B1 in other routings.

**Experiment.** Return HARM to 0 and adjust A LEV by ear until the note feels about as bright as one of your positive-HARM takes. Keep both recordings. See whether the sustained pitches, overtone balance and roughness tell you which one used the changed waveform.

**Apply.** Save a clean version and a colored version of a one-note rhythmic response. Place them on alternating bars and restrict their lengths to one beat. Use the quieter setting that still reads clearly.

## 012 — Feedback before a short envelope

**Listen.** Return to the more audible MIX endpoint from 009. On four separate notes compare feedback at zero and at a moderate setting with the same modulation amount. Follow the upper edge of each note through the attack.

**Reconstruct.** Choose an algorithm and endpoint whose screen diagram shows the feedback operator affecting the audible path through a modulation envelope. Check the path by toggling FDBK on a held note. Route the relevant A or B group with ATK 0, DEC 22, END 0 and its TRG switch ON. Set its LEV near 45. Leave AMP on a longer decay or sustained gate. Compare FDBK 0 and 35 on identical trigs. [Elektron OS 1.12 manual, Appendices A.2.1 and B.3](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Experiment.** Keep feedback fixed and increase the active group’s END to 12. Check how much of the brighter edge remains on the held portion. If the tail becomes noisy, lower FDBK or END and compare the two adjustments one at a time.

**Apply.** Build a two-note low-register figure with a short bite and a soft tail. Lock a raised END on its final note so that the tail becomes the accent.

## 013 — Compare source feedback with overdrive

**Listen.** A feedback change occurs inside the oscillator algorithm. Track overdrive acts on the audio after the synth source, with selectable routing around the filter. Listen for where each change is most audible in the attack and sustain. [Elektron OS 1.12 manual, FX parameters and Appendix B](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Reconstruct.** Keep the patch, endpoint and note from 009. Pick a modest A or B modulation level that gives enough upper partials to hear both processes. Make a dry reference with FDBK and overdrive at zero. Record one take with FDBK at 35 and overdrive at zero. Then return FDBK to zero and raise track overdrive gradually to a clearly audible setting. Leave the filter open for this comparison.

**Experiment.** Level-match the recordings. Reduce the low-pass cutoff and compare both again. For the overdrive take, change its routing around the filter and record the result. Check whether the quiet gaps, attack and tail change independently.

**Apply.** Use one process for the basic bass sound and the other for a short timbral turn. Record them at the same overall level and decide which change still reads under a drum track.

## 014 — A louder attack or a brighter attack

**Listen.** On the [bright-attack example](../demos/fm-listening-lab.html), hear the upper partials fall away while the note remains audible. Compare it with a steady-index tone at a similar volume.

**Reconstruct.** Use MIDI 48 and the dry ALGO 2 X patch. Set A RATIO 2.00, A LEV 40, A ATK 0, A DEC 26, A END 6 and ATRG ON. Play two versions at the same velocity. Leave AMP at full sustain in the first. In the second, lower AMP sustain and give its decay a short, audible slope.

**Experiment.** Return AMP to full sustain, then turn ATRG OFF. Use a long note to hear the change when modulation holds. Compare the three takes by ear or with a waveform and spectrogram. An overall peak and a burst of high-frequency energy can occur together. Use the controlled takes to hear what each contributes to the perceived strike.

**Apply.** Build a phrase in which the first accent comes from level and the second from brightness. For the level accent use AMP VOL or velocity with no timbre assignment. For the brighter accent lock A LEV. Match the attacks by ear so the two effects remain recognizable.

## 015 — Oscillator phase and retriggered attacks

**Listen.** Compare eight repeated notes at the same pitch, gate and velocity. Listen to the first instant of each hit. A phase reset sets the operator’s starting angle at the trig, which can change how repeatable a synthesized attack feels. [Elektron OS 1.12 manual, PHRT in Appendix A.2.1](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Reconstruct.** Use ALGO 2 at X, MIDI 48 and RATIO A 2.00. Set A ATK 0, DEC 18, LEV 44 and END 0, then switch ATRG and ARST ON. Use the same short AMP settings throughout. Give the note a complete release before the next trig, and record eight hits at PHRT ALL and eight with PHRT OFF. Use the same level and set FDBK and HARM to zero.

**Experiment.** Compare PHRT C to PHRT ALL, then set PHRT ALL and change ARST alone. The latter comparison is most revealing with close notes whose operator envelopes can overlap. If voices alternate or the hit origin is hard to see, repeat the test on a single track and check the start of the dry waveforms.

**Apply.** Use the more consistent attack on a short pitched percussion rhythm. Try the alternate phase behavior on a separate copy of the pattern. Write down which one you would keep for a pulse and which for a texture.

## 016 — Arrange three brightness controls

**Listen.** Gather your clean reference and strongest usable takes from 010, 012 and 013. Trim them to equal length and match their apparent levels. Sort them by what they do to the tail and by how quickly you hear the change at onset.

**Reconstruct.** Return to the patch from 009 at the endpoint you chose. Make three related versions. Use HARM for a persistent waveform change, FDBK for the self-modulated color, and a short modulation envelope for a bright transient. Keep pitch and AMP as consistent as possible. Use the negative side of HARM only when C is audible in the routing you selected.

**Experiment.** Hold the same note through all three versions. Repeat at the MIDI note an octave higher and pick the cleanest register for each. If two versions sound too similar, change the decay on one and leave the other controls fixed.

**Apply.** Write an eight-bar hook with the same notes in bars 1–2 and 7–8. In the middle four bars, introduce the three colors one at a time. Return to the original clean version at the end.

**Chapter assignment.** Submit the hook and three short dry comparisons at equal gain. Identify the oscillator receiving feedback, say which operator HARM changed in your routing, and mark where the envelope changed the attack without requiring a filter sweep.
