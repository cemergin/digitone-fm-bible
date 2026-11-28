# 009 — Feedback as a waveform control

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start from the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch).

**Listen.** In Elektron's FM Tone walkthrough, listen for the change from a clear pitch to a brighter edge as feedback rises. Lower the track level before auditioning the upper part of the control's range. [Exploring FM Tone](https://www.youtube.com/watch?v=Tzsi-p_Inag)

**Reconstruct.** Use MIDI 57. Keep HARM and DTUN at zero. Set A LEV and B LEV to 45 and both envelopes to gated. With ALGO 2, inspect the small loop on the algorithm diagram to identify the operator receiving feedback. Sweep FDBK between 0, 24 and 55 at the X endpoint, then repeat at Y. Keep the endpoint where the change is most audible. You are hearing how recirculating an oscillator's output changes its waveform or the signal it uses to modulate the next operator. [Elektron OS 1.12 manual, Appendix A.2.1 and B.2](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Experiment.** At that endpoint, compare zero feedback with a clearly audible feedback setting. Then return FDBK to zero and change HARM instead. Try its negative side if listening at X and its positive side if listening at Y. Compare which control gives the cleaner attack at matched levels. On this machine HARM adds fixed partials to selected operators, while FDBK returns the marked operator's own signal to its input.

**Apply.** Make an eight-bar hook with three feedback settings. Establish the clean note, introduce a brighter accent on the last step of alternate bars, then use the roughest setting once before returning to the clean note. Leave overdrive at zero and decide whether the feedback accent reads at the same apparent loudness as the clean one.
