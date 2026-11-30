# Volume II — Instruments and musical vocabulary

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Rebuild the [Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch) for each exercise.

Use the same track level, note and velocity within each comparison. The recipes retain algorithm 2, the X endpoint and an inactive B group. Values below change the A group unless labeled otherwise.

## 065 — Electric piano

Electric keys often have a bright strike and a softer tone underneath. Use the operator envelope to let the first part fade while the body holds.

<span aria-hidden="true">👂</span> **Listen.** The target is a brief tine-like strike over a softer held tone. Keep a note down and listen for a crisp front and a rounder middle.

<span aria-hidden="true">🧰</span> **Set up.** Use A4 and set RATIO A to 2.00. Set ATRG ON, ATK 0, LEV 46, DEC 31 and END 7. Give AMP a fast attack, a decay that is longer than the bright strike, medium sustain and short release.

Hold the note for two beats. A's triggered envelope supplies the changing tine color and the AMP envelope supplies the longer decay.

<span aria-hidden="true">🎛️</span> **Experiment.** Duplicate the patch and set END to 0. Compare how much tone remains behind the attack. Restore END 7 and give A a modest positive velocity modulation via the preset's Velocity menu destination for SYN 2 A LEV.

Compare input velocities 55, 85 and 110. Adjust the modulation depth until soft notes stay smooth and hard notes speak clearly.

<span aria-hidden="true">🎵</span> **Use it.** At 90 BPM, alternate two held chords with short upper-register answers. Use the hardest velocity on a single answer note. If the chord becomes too strident, reduce the velocity depth before changing the whole patch.

**Optional references.** [Yamaha on Sakamoto's FM instruments](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-50th/anecdotes/011.html)

## 073 — Wooden mallet

Give a dry mallet a clear strike followed by a short pitched ring. The tail should end before the next hit needs the same space.

<span aria-hidden="true">👂</span> **Listen.** Aim for a hard mallet strike with just enough pitched resonance to identify the note before it stops.

<span aria-hidden="true">🧰</span> **Set up.** Use C5. Set RATIO A to 3.00, ATRG ON, ATK 0, LEV 24, DEC 15 and END 0. On AMP use a fast attack, zero sustain, and a short decay that remains audible after the A envelope settles. Use a longer gate than the AMP decay.

The higher modulator ratio provides the momentary strike around the simpler pitched tail.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare A ratios 2.00 and 3.00 while leaving the AMP envelope fixed. Then double AMP decay and repeat. Note which pair of settings still suggests a small bar rather than a bell. Listen in two octaves before saving.

<span aria-hidden="true">🎵</span> **Use it.** Sequence a one-bar ostinato with six notes and turn it into a two-voice round by delaying a copy by two eighth notes. Shorten the two voices independently until their attacks remain distinct.

**Optional references.** [Yamaha DX7 sound examples](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 081 — FM bass with a clean tail

Keep the low note simple once the attack passes. The goal is a bass that speaks clearly at the start and holds its pitch in the groove.

<span aria-hidden="true">👂</span> **Listen.** Aim for a bass with enough upper edge to mark the start and a lower tone that remains clear after the edge fades.

<span aria-hidden="true">🧰</span> **Set up.** Start at C3. Set RATIO A to 1.00, ATK 0, ATRG ON, LEV 43, DEC 20 and END 5. Use full AMP sustain and a short release. Start with one-quarter-note gates at 108 BPM. The short A envelope adds a buzz over a carrier that anchors the low note.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare A LEV 25 and 55. Then set END to 20 for a second take at each level. Make one recording for headphones and check the same recording on a small speaker. Keep the amount of tail brightness that preserves the rhythm on both.

<span aria-hidden="true">🎵</span> **Use it.** Program a syncopated two-bar riff on C3, G3 and A♯3. Leave a gap after the longest note. Lock one larger LEV accent per bar and use the same DEC for both accents.

**Optional references.** [Yamaha on the FM bass in “G.T.”](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-50th/anecdotes/011.html)

## 089 — Brass-like swell

Let a held note start plainly and open into a brighter brass tone. Listen for the change in color before adding more track level.

<span aria-hidden="true">👂</span> **Listen.** Aim for a note that starts plainly and opens into a brass-like tone. The rise should be audible during the held note.

<span aria-hidden="true">🧰</span> **Set up.** At E5, use RATIO A 1.00, ATRG OFF, A ATK 35, LEV 46, DEC 30 and END 0. Use an AMP attack faster than A's attack and a short release. Hold for two seconds. The note should get brighter after it becomes audible because the operator attack is slower than the AMP attack.

<span aria-hidden="true">🎛️</span> **Experiment.** Set A ATK to 0 while keeping AMP unchanged. Compare the onset, then restore A ATK 35 and lengthen the AMP attack until both move together. Record both versions at the same level once they settle.

<span aria-hidden="true">🎵</span> **Use it.** Alternate a sustained brass-like answer with two short notes. Pick note lengths that let the held notes reach the bright stage while the short notes stay softer.

**Optional references.** [Chowning, 1973, brass example](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

## 113 — FM Tone kick

Build a kick around a short, bright first instant and a low body. Follow the smooth tail to check that the kick still has weight.

<span aria-hidden="true">👂</span> **Listen.** Compare the attack and low tail in [exercise 201](iv-fm-drum-pilot.md#201--deep-sub-kick). For the first test, mute its noise and transient levels. Listen for the pitch sweep and note which part of the hit it affects most.

<span aria-hidden="true">🧰</span> **Set up.** Use A2 and a gate longer than the hit. Set RATIO A 2.00, A ATK 0, ATRG ON, LEV 50, DEC 11 and END 0. Set AMP to a fast attack, zero sustain and a decay long enough to leave an audible tail. Start at AMP DEC 42.

The opening partials provide impact and the C oscillator keeps the tail centered near 55 Hz.

<span aria-hidden="true">🎛️</span> **Experiment.** Turn A LEV to zero, then back to 50. Compare this brightness change with the audible pitch movement produced by the dedicated sweep in 201. Try the FM Tone patch with two AMP decay settings to tune its length without changing the opening color.

<span aria-hidden="true">🎵</span> **Use it.** Put the FM Tone kick and the FM Drum kick on separate tracks with identical trigs. Solo one track at a time and match the apparent strength of the hits. Choose a version for the main pattern and bring the other in on the last beat of every fourth bar.

**Volume assignment.** Build an eight-bar arrangement with the electric piano, bass and one kick. Make the kick and bass clear enough to hear separately before introducing the mallet or brass voice for a two-bar answer.
