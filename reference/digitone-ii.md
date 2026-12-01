# Digitone II machine reference

**Firmware baseline** Digitone II OS 1.12. Page numbers below refer to the printed page numbers in the English manual. [Elektron manual](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf) · [OS release notes](https://www.elektron.se/release-notes/digitone-ii)

## Practice track

1. Use an empty pattern and an unused audio track. Choose the track with **[TRK] + [TRIG 1–16]**. Use **[FUNC] + [SYN]**, select the synth category with **[LEFT]/[RIGHT]**, select **FM TONE** or **FM DRUM** with **[UP]/[DOWN]**, and press **[YES]**.
2. Press **[SYN]** repeatedly to cycle its pages, or use **[UP]/[DOWN]** inside the group. Press and hold the page key to see current values. In the recipes, **SYN 2** means page 2 of this group. Repeated labels such as **LEV** are identified by page and operator or branch.
3. For dry comparisons, use a low-pass filter with the cutoff open, filter envelope depth and resonance at zero, and the track's base-width filter open. Set overdrive, sample-rate reduction and the chorus, delay and reverb sends to zero. Set bit depth to its highest value (16 bits). Keep modulation depths at zero. Choose an AMP envelope that leaves time to hear the patch develop. Hold monitoring level, note length and velocity steady. [Elektron manual, §§9–12, 16 and A.1](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)


## Note names in this guide

Play the note name shown in the lesson. On the Digitone II, **[KEYBOARD]** lets you play the lit trig keys, and **[+] / [−]** shifts them by an octave. To check a sequenced note, hold its trig and read **NOTE** on the TRIG page.

A MIDI note number identifies the pitch sent by a controller or sequencer. Octave names vary between devices. Digitone II calls middle C **C5**, and many other instruments display the same pitch as **C4**. If the labels disagree, match the MIDI number.

| Digitone II display | MIDI note number | Common controller or DAW display |
| --- | --- | --- |
| C4 | 48 | C3 |
| G4 | 55 | G3 |
| A4 | 57 | A3 |
| C5 (middle C) | 60 | C4 |
| E5 | 64 | E4 |

[Elektron OS 1.12 manual, §§7.3, 8.4, and 8.5.1](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=24)

## FM Tone

FM Tone gives you four operators, C, A, B1 and B2, and eight algorithms. Follow the arrows on the screen to see which oscillator changes another oscillator's waveform and which oscillator reaches the audio mix. X and Y are two timbre taps inside a voice. MIX crossfades between them. The operator envelope affects a solid route to an output and leaves a dotted output route at its direct level. For the introductory A-to-C patch, select algorithm 2 and listen at the X end. The routes from C to X and B1 to Y run in parallel in this algorithm. [Elektron manual, Appendix B.3 and B.7](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf) · [Elektron FM Tone walkthrough](https://www.youtube.com/watch?v=Tzsi-p_Inag)

| SYN page | Controls | What to listen for |
| --- | --- | --- |
| 1 | ALGO, RATIO C/A/B, HARM, DTUN, FDBK, MIX | Change one variable. The C and A ratio knobs set pitch multipliers, while RATIO B steps through pairs of B1/B2 values. Negative HARM reshapes C and positive HARM reshapes A and B1. DTUN offsets A and B2. FDBK feeds the marked operator back into itself. |
| 2 | A and B ATK, DEC, END, LEV | Each group has its own envelope, with B1 and B2 sharing group B. LEV sets the modulation amount. END sets the level reached after decay. On a carrier path, routing determines when the operator envelope also changes audible level. |
| 3 | ADEL, ATRG, ARST, PHRT, BDEL, BTRG, BRST | DEL adds time before attack. TRG switches between note-on-triggered decay and decay after the note gate. RST affects what happens to the envelope on a retrigger. PHRT controls oscillator phase reset and offers OFF, ALL, C, A+B and A+B2. |
| 4 | Individual ratio offsets for C, A, B1, B2 and key tracking for A, B1, B2 | Use offsets for fine ratio changes. Positive key tracking reduces the affected modulation level as you play higher. Set both groups of controls to zero for clean comparisons. |

Treat LEV as an instrument setting. Use the listening lab's modulation index to reason about the spectrum of a simple pair, then find a comparable sound by ear on hardware. Leave B muted in single-pair exercises and raise A gradually. [Elektron manual, Appendix A.2.1 and B.4–B.6](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## Key-tracking controls

| Control | What happens as notes go higher |
| --- | --- |
| **FM Tone · SYN 4 · KEY TRACK A** | At **0**, the modulation level is the same for all keys. Raising the setting makes A’s modulation fall more as you go up the keyboard. The same rule applies to **KEY TRACK B1** and **B2**. |
| **FLTR 2 · KEY.T** | Higher settings make the selected filter’s cutoff rise more as you go up the keyboard. With a low-pass filter, the higher cutoff lets more high frequencies through. |
| **Preset · KEY TRACKING · DEP** | A positive depth raises the assigned parameter above **C5** and lowers it below **C5**. A negative depth reverses that direction. |

The FM Tone tracking controls scale modulation **level**. The operator ratios still determine how the oscillator frequencies follow the notes you play. [Elektron OS 1.12 manual, pp. 38–39, 60 and 93](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## FM Tone algorithms

Read these as signal paths. A dotted output tap sends the oscillator to MIX directly, while a solid tap applies its operator envelope. X and Y still share the track AMP envelope. The feedback column identifies the operator with the feedback loop on the diagram. [Elektron OS 1.12 manual, pp. 107 and 109](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=107)

| ALGO | Main modulation routes | X tap | Y tap | Feedback |
| --- | --- | --- | --- | --- |
| 1 | A and B1 feed C. B2 feeds B1. | C direct | B1 direct | A |
| 2 | A feeds C. B2 feeds B1 independently. | C direct | B1 direct | B2 |
| 3 | A fans out to C, B2 and B1. | C and B2 direct | B1 direct | A |
| 4 | B2 → B1 → A → C. | C direct | B1 direct | B2 |
| 5 | The linked B operators feed A, which feeds C. | C direct | A direct | B1 |
| 6 | A and B2 both feed C and B1. | C direct | B1 direct | A |
| 7 | A feeds C. B2 feeds B1 independently. | C direct plus A enveloped | B1 and B2 enveloped | A |
| 8 | A feeds C. B2 and B1 have their own audible paths. | C direct plus B2 enveloped | B1 enveloped | B1 |

On the SYN 2 B LEV control, B1 climbs to a peak around 43, falls toward 85, then climbs again. B2 climbs from around 43 to 85 and then stays high. Which movements are heard depends on which operators feed the selected tap, and whether those feeds use the envelope. Use the displayed ratios for B1/B2 and report the single B macro value. [Elektron OS 1.12 manual, p. 109](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=109)

## FM Drum

FM Drum provides a three-operator body with a pitch sweep, plus a second branch for noise and selected transients. The body has its own hold and decay. Wavefolding affects the body branch. Noise and transient levels feed a shared base-width filter and noise envelope. Elektron's block diagram shows a separate operator B path in algorithms 5–7. [Elektron manual, Appendix A.2.2](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf) · [Elektron FM Drum walkthrough](https://www.youtube.com/watch?v=Tpt5ucR32-w)

```text
Pitch sweep + three FM operators -> body shaping and wavefold -----+
                                                                   +-> track filter
Noise level + transient level ----> base-width and noise envelope -+
```

| SYN page | Controls | What to listen for |
| --- | --- | --- |
| 1 | TUNE, STIM, SDEP, ALGO, OP.C, OP.AB, FDBK, FOLD | Tune the body before adding sweep depth. STIM controls how long the sweep lasts. Compare oscillator waveforms, feedback and folding independently. |
| 2 | A and B RATIO, DEC, END, MOD | Choose intervals and set how hard each operator modulates. DEC and END set the changing component and the level it settles on. |
| 3 | HOLD, DEC, PH.C, LEV, NRST, NRM | Shape and balance the body. PH.C selects the phase reset or OFF. NRST repeats the noise seed. NRM uses C to ring-modulate noise. |
| 4 | NHLD, NDEC, TRAN, TLEV, BASE, WDTH, GRAN, NLEV | Shape the noise/transient branch. BASE and WDTH constrain its frequency band. GRAN changes grain density. NLEV and TLEV let you listen to noise and attack separately. |

For controlled A/B comparisons start with algorithm 1 and zero FDBK and FOLD. When the sweep or noise seems inaudible, isolate the relevant branch using SYN 3 body LEV and SYN 4 NLEV/TLEV before adjusting downstream filters. Body and noise DEC both offer an infinite endpoint. Select a finite value for drum comparisons. [Elektron manual, Appendix A.2.2](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## Sequencing the patches

In grid recording mode, hold the trig you want to edit and adjust a parameter to give that step a distinct value. Use this for accents, alternate decay times and hand-drum articulation. Keep a separate record of step-level pitch, velocity and other TRIG settings when sharing a pattern because the preset alone does not carry TRIG-page settings. [Elektron manual, §§10.12.1 and 11](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)
