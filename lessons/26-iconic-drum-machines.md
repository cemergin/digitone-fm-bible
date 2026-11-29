# Chapter 26 — Iconic drum machines

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Begin each sound with the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch) unless an exercise names another starting point. Compare hits at fixed velocity. Roland’s originals provide listening targets for these FM patches. [TR-808 owner’s manual](https://cdn.roland.com/assets/media/pdf/TR-808_OM.pdf) · [TR-909 story](https://www.roland.com/uk/promos/roland-tr-909/) · [Kick pilot 201](iv-fm-drum-pilot.md#201--deep-sub-kick) · [Hat pilot 205](iv-fm-drum-pilot.md#205--metallic-hi-hat)

## 202 — Give a short kick a hard leading edge

**Listen.** Compare the attack of a TR-909-style bass drum with the ring in the 201 kick. Track the first instant where the low note is clear.

**Reconstruct.** Set MIDI 36, STIM 9, SDEP 46, body DEC 34 and LEV 88. Leave NLEV zero. Select a short click-like TRAN and compare TLEV 0 and 24. Keep the sustain gate long enough for the whole hit.

**Experiment.** Lengthen STIM to 20 at the same SDEP. Match loudness and determine whether pitch motion or the click best cuts through eighth-note hats.

**Apply.** Keep 201 for a long ending accent and use 202 for the repeated pulse.

## 203 — Build a pitched electronic snare

**Listen.** Listen for a short pitched body underneath a broader noise attack. Try each layer alone before balancing them.

**Reconstruct.** Set MIDI 55, STIM 8, SDEP 8, body DEC 22, LEV 72, A ratio 2.00, MOD 22, DEC 12 and END 0. Leave B, noise and transient muted. Compare the resulting tone with A MOD 0.

**Experiment.** Add a second starting-patch track at MIDI 64, with body DEC 16 and LEV 38, on the same trig. Compare aligned hits against one modest positive microtiming change on the higher layer.

**Apply.** Program a backbeat that uses the single body normally and the double body once at the turn of the phrase.

**Optional references.** [Gordon Reid’s snare synthesis demonstrations](https://www.soundonsound.com/techniques/practical-snare-drum-synthesis)

## 204 — Balance the noise against the snare body

**Listen.** Compare a sharply defined backbeat and one with a longer snare-wire tail. Refer to the TR-808 manual’s SNAPPY role.

**Reconstruct.** Start from the single-track 203 patch. Set NLEV 64, NDEC 29, NHLD 0 and BASE 38 with WDTH open. Keep TLEV 0 and GRAN smooth. Compare body-only, noise-only and combined recordings.

**Experiment.** Compare NDEC 15 and 38 while keeping the body fixed. Match perceived level before choosing the longer tail for a sparse pattern.

**Apply.** Use the shorter snare on a busy beat. Put the longer tail on the last backbeat with an empty space afterward.

## 206 — Make a two-pitch cowbell

**Listen.** Hear each dry pitch, then trigger both together. Aim for a short buzzy edge with both pitches still identifiable.

**Reconstruct.** Use two FM Drum tracks, MIDI 72 and 79. Keep SDEP and NLEV zero. Use the same brighter OP.C waveform on both, body DEC 22 and 17, and LEV 60 and 45 respectively. Trigger them together at center pan.

**Experiment.** Return both carriers to sine and compare at similar loudness. Restore the bright waveform and move the high tone down one semitone. Write the interval that leaves the two pitches distinguishable.

**Apply.** Make an offbeat reply after the snare, then save a simpler one-track version with only the low voice for the kit.

**Optional references.** [Roland’s TR-808 listening guide](https://articles.roland.com/listening-guide-the-future-is-still-808-ep-02-the-worldwide-takeover/)

## 207 — Tune a synthetic tom fill

**Listen.** Hear the pitch difference between high and low toms on the timing of a fill. Focus on the tails.

**Reconstruct.** Use MIDI 43, 48 and 55 with STIM 15, SDEP 18, body DEC 37 and LEV 85. Keep A ratio 2.00 with MOD 18, DEC 18, END 0. Turn noise and transient off.

**Experiment.** Reduce SDEP to 4 and compare how quickly the pitch becomes recognizable. Restore the sweep and shorten the highest hit’s body DEC to 23.

**Apply.** Put the three notes on the last three eighths of a four-bar phrase. Leave the bass drum clear on the next downbeat.

## 208 — Give a clap several short attacks

**Listen.** Listen for a compact burst of repeated hits and then a more diffuse hiss. The repetitions should read as one clap.

**Reconstruct.** Copy [195’s isolated noise](25-percussion-foundations.md#195--shape-a-noise-burst) across two tracks. Use NDEC 9, NLEV 58 and BASE 45 on the first and NDEC 24, NLEV 43 and BASE 36 on the second. At 112 BPM put both on beat 2. Add a repeated onset using the first track’s retrig function on that step. Start with a fast retrig rate and a short retrig length, or place three offsets in a recorder over the first 35 ms.

**Experiment.** Bypass the retrig and compare at matched peak level. Then move the tail slightly later and hear when it splits off into its own hit.

**Apply.** Use the dry clap with a snare on one backbeat and expose it alone on the other.

**Optional references.** [Roland TR-707 examples](https://www.roland.com/us/products/rc_tr-707/)

**Chapter assignment.** Build an eight-sound kit using 201–208 and play one eight-bar pattern. Export two bars of the kit with one voice at a time. Name the reference voices, note where you made an original adaptation, and record the selected carrier waveform or TRAN where used.
