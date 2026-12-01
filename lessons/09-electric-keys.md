# Chapter 9 — Electric keys

Build an electric piano with a bright tap at the start and a softer note underneath. That tap suggests the vibrating metal tine in a Rhodes. Make stronger playing change the brightness, the volume or both, then give a held chord and its short reply different responses.

## Make an electric-piano answer

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 2.00**.
- **SYN 2.** Set operator A to **ATK 0 · DEC 22 · END 4 · LEV 49**.
- **SYN 3.** Set **ATRG ON**.
- **AMP.** Set **ATK 2 · DEC 53 · SUS 44 · REL 25**.

Hold **C5**, then play **E5** and **G5** as short replies.

**What the controls do.** **A END 4** keeps a little modulation after the bright strike has faded. **AMP SUS 44** keeps the note audible while the key is held. After you let go, **AMP REL** controls how long the remaining sound takes to die away.

<span aria-hidden="true">🎵</span> **Where it fits.** The bright tine strike falls away while AMP leaves a softer body. Use the held note or chord as backing and the shorter pair as a reply. Save the patch before experimenting with velocity.

### Loop while you tweak

**96 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | C5 | 1/2 |
| 11 | E5 | 1/8 |
| 14 | G5 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Which part of the long C5 will change when you raise A DEC from 22 to 34? Keep AMP and velocity fixed. Compare the first part of C5 before listening to the reply.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The tine edge should linger longer at 34 while the body remains. If the longer edge masks the answer, move A DEC back toward 22.</p>
</details>

[Try the full comparison in 066](#066--separate-a-tine-attack-from-the-held-body) · [Go to the final build](#build-electric-keys-that-respond-to-how-you-play)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. For [065, Electric piano](ii-instruments-pilot.md#065--electric-piano), build the pilot patch and save a dry copy.

The remaining exercises start from that copy unless specified. Use ALGO 2 at X, middle-register input, and an open filter for the first pass. Enter numbers on the instrument display.

Use the preset’s [velocity modulation controls](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=39) for the assignments below.

## 066 — Separate a tine attack from the held body

Make the bright tine and the lower held note easy to hear separately. Compare whether shortening the operator envelope or AMP alters the strike more.

<span aria-hidden="true">👂</span> **Listen.** Hold the electric-piano C5. Listen for a bright strike at the start and a softer tone underneath it. Hum that softer tone as the strike fades to hear the two parts separately.

<span aria-hidden="true">🧰</span> **Set up.** Play C5. On the pilot patch use A LEV 49, A ATK 0, DEC 22 and END 4. Set AMP ADSR with ATK 2, DEC 53, SUS 44 and REL 25. Hold for two beats. First hear C alone with A LEV zero and then restore the full patch.

<span aria-hidden="true">🎛️</span> **Experiment.** Set A DEC to 38 without changing AMP. Restore A DEC and shorten AMP DEC instead. Compare how much of the bright attack precedes the quieter body at matched level.

<span aria-hidden="true">🎵</span> **Use it.** Play an open voicing followed by a short treble note. On the single note use a shorter A DEC than on the chord and listen for the gap that creates.

**Optional references.** [Rhodes MK8 demonstrations](https://rhodesmusic.com/rhodes-mk8/) · [DX7 timbre analysis](https://doi.org/10.1525/jpms.2019.313009)

## 067 — Give velocity two different jobs

Velocity can make the patch louder, brighter or both. Try each destination by itself so you can choose what stronger playing should do.

<span aria-hidden="true">👂</span> **Listen.** Play the same note softly and firmly. In one take the stronger note should get louder. In another it should grow brighter. Compare the two at matched playback level.

<span aria-hidden="true">🧰</span> **Set up.** Start with one patch and two copies. Keep **C5**, the gate, AMP settings and recording gain the same.

1. On **SYN 2**, set **A LEV 28 / DEC 25 / END 6**. On **SYN 3**, set **ATRG ON**.
2. Open **[FUNC] + [FLTR] → TRACK**. Set **VELOCITY TO VOL OFF** and clear other velocity assignments on the practice copies. Open **VELOCITY MOD** with **[YES]**.
3. On the first copy, select **SYN 2 · A LEV** with encoder **A** and confirm with **[YES]**. Set its depth with **E** to **+24**. Repeat on the second copy with **AMP VOL** as the sole destination, also at **+24**.
4. Make three equal **C5** trigs and set **TRIG 1 · VEL** on them to **50**, **78** and **110**. Use the sequencer to repeat the same playing strengths on both copies.

<span aria-hidden="true">👂</span> **Listen for.** On the A LEV copy, the stronger note should change color in its attack. On the AMP VOL copy, listen for a level change with a similar contour. Match the playback levels before comparing color. If both copies mostly get louder, check **VELOCITY TO VOL** and make sure each copy has only its intended assignment.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the softer and harder takes at matched playback level. Then restore their natural level differences and decide which response would make a chord playable across its full dynamic range.

<span aria-hidden="true">🎵</span> **Use it.** Use the brighter velocity response for a right-hand figure and the level response for a soft accompaniment. Play softly again after the accent so the response is clear.

**Optional references.** [velocity comparison](https://www.youtube.com/watch?v=dA1bphMfIDs&t=388s)

## 068 — Give a reed-like key a harsher strike

Give the keys a short rough edge that suggests a vibrating reed. Check how much of that edge remains when you hold the note.

<span aria-hidden="true">👂</span> **Listen.** Aim for a rough, reed-like bite at note-on. Hold the note and check how much of the edge remains in the tail.

<span aria-hidden="true">🧰</span> **Set up.** Use A4, C 1.00, A 1.00, A LEV 47, DEC 37 and END 12, with ATRG ON. Try HARM 0 and a small positive value with B muted. Keep the AMP envelope used in 066. Save the cleaner and rougher passes dry.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep the chosen source sound and close the low-pass cutoff slightly. Compare this with lowering A END at open cutoff. Check the rough attack and quieter held portion separately.

<span aria-hidden="true">🎵</span> **Use it.** Alternate soft chord stabs and a hard offbeat stab. Set the harder version by velocity or a lock on one control so the contour remains repeatable.

**Optional references.** [Yamaha reface CP audio examples](https://usa.yamaha.com/musical-instruments/keyboards/products/synthesizers/reface/)

## 069 — Make a short clav-like key

A clav-like sound needs a quick bite and room after each note. Shorten the tone until a syncopated part stays clear.

<span aria-hidden="true">👂</span> **Listen.** Listen for a clipped, bright note that stops soon enough to leave a gap for the next hit.

<span aria-hidden="true">🧰</span> **Set up.** Use A 2.00, A LEV 54, DEC 17, END 10 and ATRG ON. Set AMP ADSR to fast attack, DEC 31, low sustain and REL 11. On E5 compare staccato notes with longer gates. Keep track effects at zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare HARM +5 with HARM 0 at equal level. Try holding a note long enough for both envelope decays to finish. Decide whether the extra edge is useful in the attack or makes the tail too prominent.

<span aria-hidden="true">🎵</span> **Use it.** Write a two-bar syncopated chord part with alternating long and short gates. Use one lower A LEV lock where the line overlaps another lead.

**Optional references.** [Verse study](../reference/classic-songs.md#level-42--running-in-the-family-1987)

## 070 — Add a quiet octave branch to the strike

Blend a short upper octave into the lower body of the note. The octave should lift the strike without sounding like an extra melody.

<span aria-hidden="true">👂</span> **Listen.** Compare the first octave above a soft note with the note’s body. Listen for a brighter strike without a second melody.

<span aria-hidden="true">🧰</span> **Set up.** Start with ALGO 8.

1. On SYN 1, set C 1.00 and A 2.00. Set knob D · RATIO B to B1 2.00 / B2 1.00.
2. On SYN 2, set A LEV 30. On the bottom row, set B ATK 0 · DEC 14 · END 0 · LEV 43.
3. On SYN 3, set ATRG ON and knob F · BTRG ON.

Around **B LEV 43**, the shared macro favors B1 and leaves B2 low. Audition X and Y before bringing MIX from −64 toward center. At Y the B1 envelope shapes the audible octave.

<span aria-hidden="true">👂</span> **Listen for.** At **MIX +63 (Y)**, listen for the short pitched octave. At **−64 (X)**, check for the lower body. In the blend, the octave should read as part of the strike. If it sounds like another note, shorten **SYN 2 · F · B DEC** or move **MIX** back toward X.

<span aria-hidden="true">🎛️</span> **Experiment.** At a fixed MIX setting, compare **B DEC 14** and **32** while leaving the X settings unchanged. Then try **SYN 2 · E · B ATK 34** and **B DEC 54**. Hear how the octave can arrive after the body.

Use the short layer for a bright key strike and the slower one for a sustained chord that opens up.

<span aria-hidden="true">🎵</span> **Use it.** Use the brighter blend on the final chord of a phrase. Return to X on a short answer and document both MIX settings.

## 071 — Make one key preset work across a voicing

A single keys patch can become uneven as its notes spread across the keyboard. Use scaling and velocity to balance a low chord against its high notes.

<span aria-hidden="true">👂</span> **Listen.** Play a low note and the same note two octaves higher. Identify which register makes the attack seem too loud or too bright.

<span aria-hidden="true">🧰</span> **Set up.** Use 066 on A3, A4, A5 and A6 at equal velocity and gate. On SYN 4 compare KEY TRACK A 0 with a modest positive value. Leave preset key tracking and velocity assignments off on the first pass.

Select the lowest setting that softens the upper notes enough for the intended part.

<span aria-hidden="true">🎛️</span> **Experiment.** Play a low root and high third together. If the high key becomes too soft in color, back off A scaling before raising the entire track level. Repeat while playing one note of the chord harder.

<span aria-hidden="true">🎵</span> **Use it.** Voice a two-bar chord pattern to leave a space between the bass and upper answer. Save single-note references from two registers beside the full take.

## 072 — Arrange a soft chord and a bright answer

Use one patch for both a soft chord and a brighter reply. The two roles should be apparent from how you play the notes.

<span aria-hidden="true">👂</span> **Listen.** Choose one example with a clear sustained bed and one that leaves space after a short stab. Hear how long each role needs to remain audible before the other enters.

<span aria-hidden="true">🧰</span> **Set up.** Use 066 for held three-note voicings and 069 for single-note answers. At 90 BPM start with two voicings. Play **C4, G4 and E5** together, then **D4, A4 and F5** together. Use velocities around 60 for the chords and 90 for the answers, after checking their relative levels.

<span aria-hidden="true">🎛️</span> **Experiment.** Record one pass with velocity-to-volume and one with velocity-to-A-LEV on the answer. Keep the notes and gates fixed. Ask which performance makes the answer easier to follow without increasing level first.

<span aria-hidden="true">🎵</span> **Use it.** Arrange eight bars with one rest before the response, a single octave attack from 070, and a clear final release. Capture both a dry mix and an exposed pair of notes.

## Build electric keys that respond to how you play

At **90 BPM**, hold **C4–G4–E5** and answer with short **D5–F5** notes. Give the chords the soft body from **066** and use **067** to compare velocity-to-volume and velocity-to-brightness on two takes. Add the **070** octave layer to one short accent.

Try shorter **A DEC** for the reply and check the top notes using the scaling from **071**. Leave a gap after the strongest strike so you can hear if the tine decays before the next chord comes in.

### Check your result

**At the instrument.** Play one pitch softly and firmly, then compare the tails. If you are judging velocity-to-color, match the playback levels before deciding whether the stronger hit also got brighter.

<span aria-hidden="true">🎵</span> **In the music.** Keep a chord low enough to support a short answer. The answer should come forward from its attack or register even when you leave the track levels alone.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Play the same patch in a lower chord and a higher answer. Choose which one needs the longer tine edge and shorten the other if the two compete.

**Chapter assignment.** Deliver the chord-and-answer sketch with two velocity passes. List the roles of SYN A DEC, AMP decay, velocity assignment and key scaling, and identify one register where a small change made the part easier to play.
