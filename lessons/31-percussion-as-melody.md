# Chapter 31 — Percussion as melody

Tune FM Drum for bass, melody and chords. Listen past the attack to check the stable pitch, then control how long each note rings into the next. Write an eight-bar section with a melodic line, a bass and a pitched background.

## Make a melody from a drum voice

Load the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch).

- **SYN 1.** Set **SDEP 0** for a steady pitch.
- **SYN 2.** Set operator A to **RATIO 2.00 · MOD 41 · DEC 16 · END 0**.
- **SYN 3.** Set the body to **DEC 62 · LEV 80**.

Play **C5, G5, E5, D5** at one beat per note. Listen for the pitch after each strike.

**What the controls do.** **A MOD** sets how much operator A reshapes the drum body. Turning it up can give the strike more bite. **SYN 3 · DEC** controls how long the pitched body lasts. With **SDEP 0**, you can judge the note without a sweep pulling it at the start.

<span aria-hidden="true">🎵</span> **Where it fits.** The short modulation burst sounds like a strike, but the body keeps a stable pitch. Use it as a melody over a kit with shorter tails.

### Loop while you tweak

**108 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | C5 | 1/8 |
| 5 | G5 | 1/8 |
| 9 | E5 | 1/8 |
| 13 | D5 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Can you make the strike brighter and still hum all four notes? Raise A MOD a little while the pitch sweep stays off. Return to 41 to compare.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>A little extra modulation should sharpen the strike. If the melody becomes harder to hum or its notes blur, return toward 41 and listen again.</p>
</details>

[Try the full comparison in 241](#241--give-a-struck-electric-key-sound-a-stable-tail) · [Go to the final build](#write-a-melodic-section-entirely-with-drum-voices)

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch). Check tuning after the sweep has settled.

Compare against the same MIDI notes on an unmodulated sine. Extend both gate and body DEC when measuring a tail, then restore the intended settings.

## 241 — Give a struck electric-key sound a stable tail

Give an FM Drum key sound a bright first instant and a stable note afterward. Follow the tail to check the tuning.

<span aria-hidden="true">👂</span> **Listen.** In the [electric keys study](09-electric-keys.md), hear how bright the tines are at onset compared with the pitch that follows.

<span aria-hidden="true">🧰</span> **Set up.** On C5 set SDEP 0, body DEC 62 and LEV 80. Set A ratio 2.00, MOD 41, DEC 16 and END 0. Add no noise. Sequence C5, G5, E5 and D5 with one beat per note.

<span aria-hidden="true">🎛️</span> **Experiment.** Increase A DEC to 32 and compare at matched level. Give the highest note a shallow A MOD lock and hear how it changes the phrase’s accent.

<span aria-hidden="true">🎵</span> **Use it.** Write a dry melody and answer it with the same rhythm one octave down. Adjust the high-voice bright edge by ear.

## 242 — Make a metallic bass that tracks the notes

Use a metallic attack over a bass that tracks the notes you play. Make sure the higher edge still leaves a clear low pitch.

<span aria-hidden="true">👂</span> **Listen.** In [210](27-modern-electronic-percussion.md#210--turn-a-long-sub-kick-into-a-tuned-bass), find the point when the bass line sounds pitched even without a separate bass part.

<span aria-hidden="true">🧰</span> **Set up.** Set body DEC 57 and LEV 89 at C3. Use SDEP 4, STIM 9, and A ratio near 1.41 with MOD 33, DEC 22 and END 4. Check that the tail still identifies the note. Compare C3, D♯3 and G3 against the sine reference.

<span aria-hidden="true">🎛️</span> **Experiment.** Double A END. Check whether the melody is still clear against a higher track. If necessary, lower A MOD without changing the carrier.

<span aria-hidden="true">🎵</span> **Use it.** Put the bass on two syncopated figures and give the longer note the cleanest tail.

## 243 — Play a moving line on an FM Drum marimba

Play a short melody on an FM Drum mallet patch. Balance the dry strike with enough ring for each note to carry its pitch.

<span aria-hidden="true">👂</span> **Listen.** Tap the same pitch with a dry mallet and a hollow hit. Listen just after each strike and choose the one whose tail gives you the clearer note. [Mallets](10-mallets-and-bells.md) · [Hollow block](29-acoustic-materials.md#226--give-a-temple-block-like-hit-a-distinct-cavity)

<span aria-hidden="true">🧰</span> **Set up.** At G4 set body DEC 40, LEV 84, SDEP 0, A ratio 4.00, MOD 27, DEC 12 and END 2. Sequence G4, D5, E5 and B4. Lock a shorter body DEC on the highest note and check pitch with the dry reference.

<span aria-hidden="true">🎛️</span> **Experiment.** Try ratio 3.00 with all envelopes fixed. Compare how the attack balances against the main pitch at both ends of the melody.

<span aria-hidden="true">🎵</span> **Use it.** Use a bright high answer after a lower motif. Keep a decay short enough for quick notes to remain distinct.

## 244 — Put an acid-like motion on an articulated line

Give a repeated pitched line a moving filter accent. Listen for extra edge on selected trigs while the melody stays put.

<span aria-hidden="true">👂</span> **Listen.** Play a repeated note with one brighter cutoff setting. Listen for an accent that changes color at the same pitch.

<span aria-hidden="true">🧰</span> **Set up.** Use G3 with a brighter OP.C waveform, body DEC 42, LEV 75 and SDEP 0. Add MULTI-MODE low-pass with FREQ near 54, RESO 35, ENV +20, ATK 0, short DEC and SUS 0. Keep FLT.T enabled on note trigs. Sequence four MIDI notes and keep A/B MOD at zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Lock FLTR FREQ higher on one trig and change A MOD alone on a copy using an A ratio of 2.00. Record the differences at similar loudness.

<span aria-hidden="true">🎵</span> **Use it.** Set two accent types against a plain pulse. Leave the sustained note on a lower, less resonant setting.

**Optional references.** [FM acid comparison](https://www.youtube.com/watch?v=uYVsS_X17bM&t=322s)

## 245 — Give a hollow pluck a melodic job

Use a resonant pluck as a melodic voice. Keep its hollow ring short enough to let the next note through.

<span aria-hidden="true">👂</span> **Listen.** Compare plain and hollow bodies in 226 while focusing on how reliably each carries pitch.

<span aria-hidden="true">🧰</span> **Set up.** Copy 226, use C5, E5 and G5 and extend body DEC to 31. Lower COMB− feedback until the recognizable note survives at each played pitch. Record the filter’s FREQ and feedback. Keep SDEP zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Extend the motif an octave with FREQ fixed. Compare a second pass with a FREQ lock adjusted by ear on the highest trig. If the resonance competes with the melody, lower feedback and retain more of the dry attack.

<span aria-hidden="true">🎵</span> **Use it.** Assign the pluck one note in an answering position or move it through the whole motif. Choose the clearer arrangement.

## 246 — Make percussion sing after the attack

Let a percussion hit sing after its first instant. Extend the stable part of the tone and listen for where it starts feeling melodic.

<span aria-hidden="true">👂</span> **Listen.** In a longer struck sound, find the time when the ear switches from hearing a strike to following pitch.

<span aria-hidden="true">🧰</span> **Set up.** At A4 use body DEC 76, LEV 82, A ratio 2.00, MOD 24, DEC 15, END 5 and SDEP 0. Keep a long gate, no sends, and add a gentle sine LFO to A MOD in FREE mode with slow SPD and depth +7.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare with the LFO routed to AMP PAN at the same measured cycle length. Keep the sequence and the brightness at onset comparable.

<span aria-hidden="true">🎵</span> **Use it.** Let one note remain as a quiet singing trail when a shorter patch takes over the melody.

## 247 — Voice a chord with three percussive lanes

Give three percussive tracks different notes of a chord. Balance their attacks and make enough room to hear the three pitches together.

<span aria-hidden="true">👂</span> **Listen.** Audition the three notes of a chord separately and together. Identify which attack draws attention first.

<span aria-hidden="true">🧰</span> **Set up.** Load 241 on three lanes at C4, G4 and E5. Set body DEC 62, 45 and 35 respectively. Trigger simultaneously and use lower A MOD and playback gain on the top lane. Keep all gates long enough for the decays.

<span aria-hidden="true">🎛️</span> **Experiment.** Microtime the top note later and compare with the simultaneous version. Ask whether the same harmony reads as a chord, an arpeggio or a chord plus reply.

<span aria-hidden="true">🎵</span> **Use it.** Alternate aligned and staggered entrances to let percussion carry chord changes without another instrument.

## 248 — Turn repeated hits into a pitched bed

Use repeated pitched hits to build a nearly continuous bed. Adjust the spacing and tails until you hear an atmosphere as well as a rhythm.

<span aria-hidden="true">👂</span> **Listen.** Compare the individual strokes of a drum and the held pitch from 246. Listen for the point where repeated attacks begin to feel continuous.

<span aria-hidden="true">🧰</span> **Set up.** Use two copies of 246 with no LFO at A3 and E4 and body DEC 81. Stagger their trigs on alternating eighths at 90 BPM, use long gates and keep each track quiet. Compare with a version at quarter-note spacing.

<span aria-hidden="true">🎛️</span> **Experiment.** Raise A MOD on one lane and repeat. If the bed starts to sound like foreground strikes, reduce A MOD or lengthen the repeat spacing and compare.

<span aria-hidden="true">🎵</span> **Use it.** Bring this pitched bed in under a short, clearly articulated melody. Fade one voice as the melody moves into its register.

## Write a melodic section entirely with drum voices

Use **242** for the bass and **243** or **245** for a four-note reply. In the first bar, let the bass and melody play with short gaps. In the second, lengthen one tail and compare its settled pitch to a clean sine.

Add a chord from **247** and a quiet background from **248** in later bars. Try a filter accent on one lead note or let a single percussion tail sing. Keep the bass, lead and bed easy to follow when all three overlap.

### Check your result

**At the instrument.** Tune the stable tail against a clean sine. If the attack makes the note hard to judge, lengthen the decay temporarily and return it afterward.

<span aria-hidden="true">🎵</span> **In the music.** Play the melody, bass and background together. Shorten one layer if it hides another part’s pitch or clutters the next onset.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Move the melody to a different register. Use a clean tone to check its settled pitches, then set the attack brightness that makes the new register easiest to hear.

**Chapter assignment.** Deliver an eight-bar melody, bass and pitched background, all made in FM Drum. Include dry tuning checks, the notes and gate lengths, and a short explanation of what gives each voice its role.
