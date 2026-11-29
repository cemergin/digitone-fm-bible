# Chapter 31 — Percussion as melody

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch). Check tuning after the sweep has settled. Compare against the same MIDI notes on an unmodulated sine. Extend both gate and body DEC when measuring a tail, then restore the intended settings.

## 241 — Give a struck electric-key sound a stable tail

**Listen.** In the [electric keys study](09-electric-keys.md), hear how bright the tines are at onset compared with the pitch that follows.

**Reconstruct.** On MIDI 60 set SDEP 0, body DEC 62 and LEV 80. Set A ratio 2.00, MOD 41, DEC 16 and END 0. Add no noise. Sequence MIDI 60, 67, 64 and 62 with one beat per note.

**Experiment.** Increase A DEC to 32 and compare at matched level. Give the highest note a shallow A MOD lock and hear how it changes the phrase’s accent.

**Apply.** Write a dry melody and answer it with the same rhythm one octave down. Adjust the high-voice bright edge by ear.

## 242 — Make a metallic bass that tracks the notes

**Listen.** In [210](27-modern-electronic-percussion.md#210--turn-a-long-sub-kick-into-a-tuned-bass), find the point when the bass line sounds pitched even without a separate bass part.

**Reconstruct.** Set body DEC 57 and LEV 89 at MIDI 36. Use SDEP 4, STIM 9, and A ratio near 1.41 with MOD 33, DEC 22 and END 4. Check that the tail still identifies the note. Compare MIDI 36, 39 and 43 against the sine reference.

**Experiment.** Double A END. Check whether the melody is still clear against a higher track. If necessary, lower A MOD without changing the carrier.

**Apply.** Put the bass on two syncopated figures and give the longer note the cleanest tail.

## 243 — Play a moving line on an FM Drum marimba

**Listen.** Compare the dry pitch of the [mallet study](10-mallets-and-bells.md) and the hollow material in [226](29-acoustic-materials.md#226--give-a-temple-block-like-hit-a-distinct-cavity).

**Reconstruct.** At MIDI 55 set body DEC 40, LEV 84, SDEP 0, A ratio 4.00, MOD 27, DEC 12 and END 2. Sequence MIDI 55, 62, 64 and 59. Lock a shorter body DEC on the highest note and check pitch with the dry reference.

**Experiment.** Try ratio 3.00 with all envelopes fixed. Compare how the attack balances against the main pitch at both ends of the melody.

**Apply.** Use a bright high answer after a lower motif. Keep a decay short enough for quick notes to remain distinct.

## 244 — Put an acid-like motion on an articulated line

**Listen.** Play a repeated note with one brighter cutoff setting. Listen for an accent that changes color at the same pitch.

**Reconstruct.** Use MIDI 43 with a brighter OP.C waveform, body DEC 42, LEV 75 and SDEP 0. Add MULTI-MODE low-pass with FREQ near 54, RESO 35, ENV +20, ATK 0, short DEC and SUS 0. Keep FLT.T enabled on note trigs. Sequence four MIDI notes and keep A/B MOD at zero.

**Experiment.** Lock FLTR FREQ higher on one trig and change A MOD alone on a copy using an A ratio of 2.00. Record the differences at similar loudness.

**Apply.** Set two accent types against a plain pulse. Leave the sustained note on a lower, less resonant setting.

**Optional references.** [FM acid comparison](https://www.youtube.com/watch?v=uYVsS_X17bM&t=322s)

## 245 — Give a hollow pluck a melodic job

**Listen.** Compare plain and hollow bodies in 226 while focusing on how reliably each carries pitch.

**Reconstruct.** Copy 226, use MIDI 60, 64 and 67 and extend body DEC to 31. Lower COMB− feedback until the recognizable note survives at each played pitch. Record the filter’s FREQ and feedback. Keep SDEP zero.

**Experiment.** Extend the motif an octave with FREQ fixed. Compare a second pass with a FREQ lock adjusted by ear on the highest trig. If the resonance competes with the melody, lower feedback and retain more of the dry attack.

**Apply.** Assign the pluck one note in an answering position or move it through the whole motif. Choose the clearer arrangement.

## 246 — Make percussion sing after the attack

**Listen.** In a longer struck sound, find the time when the ear switches from hearing a strike to following pitch.

**Reconstruct.** At MIDI 57 use body DEC 76, LEV 82, A ratio 2.00, MOD 24, DEC 15, END 5 and SDEP 0. Keep a long gate, no sends, and add a gentle sine LFO to A MOD in FREE mode with slow SPD and depth +7.

**Experiment.** Compare with the LFO routed to AMP PAN at the same measured cycle length. Keep the sequence and the brightness at onset comparable.

**Apply.** Let one note remain as a quiet singing trail when a shorter patch takes over the melody.

## 247 — Voice a chord with three percussive lanes

**Listen.** Audition the three notes of a chord separately and together. Identify which attack draws attention first.

**Reconstruct.** Load 241 on three lanes at MIDI 48, 55 and 64. Set body DEC 62, 45 and 35 respectively. Trigger simultaneously and use lower A MOD and playback gain on the top lane. Keep all gates long enough for the decays.

**Experiment.** Microtime the top note later and compare with the simultaneous version. Ask whether the same harmony reads as a chord, an arpeggio or a chord plus reply.

**Apply.** Alternate aligned and staggered entrances to let percussion carry chord changes without another instrument.

## 248 — Turn repeated hits into a pitched bed

**Listen.** Compare the individual strokes of a drum and the held pitch from 246. Listen for the point where repeated attacks begin to feel continuous.

**Reconstruct.** Use two copies of 246 with no LFO at MIDI 45 and 52 and body DEC 81. Stagger their trigs on alternating eighths at 90 BPM, use long gates and keep each track quiet. Compare with a version at quarter-note spacing.

**Experiment.** Raise A MOD on one lane and repeat. If the bed starts to sound like foreground strikes, reduce A MOD or lengthen the repeat spacing and compare.

**Apply.** Bring this pitched bed in under a short, clearly articulated melody. Fade one voice as the melody moves into its register.

**Chapter assignment.** Deliver an eight-bar melody, bass and pitched background, all made in FM Drum. Include dry tuning checks, the notes and gate lengths, and a short explanation of what gives each voice its role.
