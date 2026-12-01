# Chapter 10 — Bells, mallets and metal

Build mallets, bells and pitched metal by shaping the strike and the ring separately. Listen for the point where a bright or irregular ring starts to hide the intended note. Combine three different decay shapes in a short round.

## Make a dark wooden mallet

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 3.00**.
- **SYN 2.** Set operator A to **ATK 0 · DEC 12 · END 0 · LEV 32**.
- **SYN 3.** Set **ATRG ON**.
- **AMP.** Set **ATK 1 · DEC 45 · SUS 0**.

Play **F5** and give it time to fade before you play it again.

**What the controls do.** **RATIO A 3.00** sets the spacing of the added overtones. **A DEC 12** gives that color a short life. **AMP DEC 45** controls the volume fade. If the mallet rings too long, shorten **AMP DEC**. If only the bright edge lasts too long, shorten **A DEC**.

<span aria-hidden="true">🎵</span> **Where it fits.** The color fades faster than the note’s level. Use that short strike to punctuate a chord without competing with the chord’s tail.

### Loop while you tweak

**104 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | F5 | 1/4 |
| 7 | C6 | 1/4 |
| 13 | F5 | 1/4 |
| 21 | E5 | 1/4 |

<span aria-hidden="true">🎛️</span> **Try it.** When you move A DEC from 12 to 28, which will last longer first, the click or the whole note? Keep AMP DEC fixed and listen in the gaps.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The bright edge should linger longer at 28. The pitched body can still outlast it. If the next hit feels crowded, return toward 12 or compare on the sparsest part of the loop.</p>
</details>

[Try the full comparison in 074](#074--strike-bright-and-decay-dark) · [Go to the final build](#arrange-a-round-from-a-strike-a-body-and-a-ring)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start with [073, Wooden mallet](ii-instruments-pilot.md#073--wooden-mallet).

For the rest of the chapter use the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch) at ALGO 2, MIX X, C 1.00 and B LEV 0 unless stated. Keep dry recordings at fixed velocity and comparable gain.

The audible color depends on ratio and depth together. [Chowning’s percussion examples](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf)

## 074 — Strike bright and decay dark

Start brightly and let the extra partials fade toward a darker body. Follow the change in brightness across one held note.

<span aria-hidden="true">👂</span> **Listen.** Tap a wooden mallet note, then try a version with a longer tail. Listen just after the click. Find the point where you start to hear a ring instead of a dry knock.

<span aria-hidden="true">🧰</span> **Set up.** On F5 set A 3.00, LEV 32, ATK 0, DEC 12, END 0 and ATRG ON. Use AMP ADSR, ATK 1, DEC 45, SUS 0 and a gate long enough for the note to fade. Record before changing the ratio.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep AMP fixed and record A DEC 12, 24 and 42. Match the overall strike strength and pick where the brief bright edge gives way to a ringing effect.

<span aria-hidden="true">🎵</span> **Use it.** Put the shortest bright attack on a sixteenth-note reply and the longer one in a phrase-ending gap.

**Optional references.** [DX7 MARIMBA and VIBE sound examples](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 075 — Keep a low fundamental under a bell strike

A bell can have a busy strike and a simpler pitch underneath. Keep that low tone audible while the upper partials ring.

<span aria-hidden="true">👂</span> **Listen.** Follow the two parts of the bell you build below. The strike identifies the hit, then a more stable pitch keeps ringing.

<span aria-hidden="true">🧰</span> **Set up.** In ALGO 2 set C/B1 1.00/2.00, A near 1.41, and B2 3.00. Use A LEV 42, DEC 22, END 0 and ATRG ON. Set B LEV around 74, B DEC 55, END 13 and BTRG ON. Use a sustained AMP gate with enough release for both branches, then audition X, Y and center.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the same blend at C4 and C6. Shorten B DEC if the high ring masks the return of the next note. Use the X-only take as your pitch reference.

<span aria-hidden="true">🎵</span> **Use it.** Give a low center note a traceable octave ring. Leave a full beat after it on the first pass and a shorter gap on the second.

**Optional references.** [Dexed bell demonstration](https://www.youtube.com/watch?v=u9nuZvxukNI&t=616s)

## 076 — Use an inharmonic ratio without losing the phrase

An inharmonic ratio can give a bell its irregular ring. Find how far you can push that color while the melody remains easy to follow.

<span aria-hidden="true">👂</span> **Listen.** In the [spectrum lab](../demos/fm-listening-lab.html), compare 2.000 and 1.414 at the same index. Listen for where the second tone stops behaving like a straightforward pitched voice.

<span aria-hidden="true">🧰</span> **Set up.** On A5 use A near 1.41, A LEV 45, ATK 0, DEC 32, END 5 and ATRG ON. Use a fast AMP attack, DEC 52 and SUS 0. Record one take, then compare A at 2.00 with all other settings fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore the fractional setting and lower A LEV progressively. Hear whether the carrier’s pitch comes forward without shortening the tail. Record the actual ratio available on the device.

<span aria-hidden="true">🎵</span> **Use it.** Play four repeated notes at steady pitch, with the less obvious pitch color on only the final one. Keep the whole figure recognizable as a single voice.

## 077 — Make a pitched metal bar from two decay lengths

Layer a quick bright impact with a higher resonance that takes longer to fade. Listen for both to feel like one pitched metal object.

<span aria-hidden="true">👂</span> **Listen.** Listen for a short bright strike and a higher ring that hangs over it. The strike should still feel like part of the note.

<span aria-hidden="true">🧰</span> **Set up.** In ALGO 2 set C/B1 1.00/2.00 and A/B2 2.00/3.00. Set A LEV 32, DEC 18, END 0 and ATRG ON. Set B LEV 70, DEC 42, END 4 and BTRG ON. Hold D5 with a longer AMP decay that ends in zero sustain. Mix a small amount of Y into X.

<span aria-hidden="true">🎛️</span> **Experiment.** Swap the approximate A and B decay times while leaving MIX and the carrier ratios fixed. Isolate the endpoints afterward to check which layer now reads as the strike and which one reads as the ringing tone.

<span aria-hidden="true">🎵</span> **Use it.** Write a three-note figure ending on a longer held note. Pick a balance that keeps the note recognizable after the upper response fades.

**Optional references.** [DX7 sound examples](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 078 — Give a struck tone an apparent change of material

Keep the strike similar while you change the ring. Hear whether the same hit begins to suggest a different material as its tail changes.

<span aria-hidden="true">👂</span> **Listen.** Keep the strike the same while you make two different rings. Decide which ring would make the sound feel wooden or metallic.

<span aria-hidden="true">🧰</span> **Set up.** Set C5, ALGO 2 X, A near 1.41, LEV 38, DEC 14, END 0 and ATRG ON. Keep a short AMP attack and a longer silent-ending decay. Duplicate the patch and replace the open filter with COMB−. Start with low filter feedback and tune FREQ for an audible hollow ring.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the open and comb-filtered sounds at matched level, then alter only the COMB FREQ. Record the filter machine and its display value. Keep the synth feedback at zero.

<span aria-hidden="true">🎵</span> **Use it.** Alternate a dry strike and a resonant answer on the same MIDI note. Use negative space to let the altered ring finish once.

**Optional references.** [Farnell’s sound-by-analysis approach](../reference/academic-and-cinematic.md#percussion-and-material-sound)

## 079 — Put two mallets in a stereo round

Spread two related mallet voices in stereo. Place the replies so each rhythm stays readable when they overlap.

<span aria-hidden="true">👂</span> **Listen.** Play each strike separately, then place them close together. Listen for the first spacing where the second hit covers the pitch of the first. [Wooden mallet](ii-instruments-pilot.md#073--wooden-mallet)

<span aria-hidden="true">🧰</span> **Set up.** Use two tracks. Pan the wooden take about −20 and the bell about +20. Play the same original four-note motif on both, offsetting the second voice by two eighth notes. Set a short AMP release on the first and a deliberately longer release on the other.

<span aria-hidden="true">🎛️</span> **Experiment.** Center both tracks and reduce the longer release until the figure is clear in mono. Restore the pan positions and compare whether stereo width changes the role of the second voice.

<span aria-hidden="true">🎵</span> **Use it.** Use the round for two bars, followed by a brief single-voice answer. Document the rhythmic offset and which voice supplies the ending resonance.

## 080 — Orchestrate strike, body and ring

Use three different durations so the strike, body and ring each have a role. Arrange them without letting the longest sound cover the shortest one.

<span aria-hidden="true">👂</span> **Listen.** Compare your shortest strike, strongest pitched body and longest ring. Choose three jobs for the sounds before deciding their levels.

<span aria-hidden="true">🧰</span> **Set up.** Use one bar at 105 BPM. Put each sound on its own track.

1. Use the patch from 074 for the body. Place A4 on trigs 1 and 9.
2. Use 073 for the strike. Place A5 on trig 5.
3. Use 076 for the ring. Place E5 on trig 13. Save a dry take with the sends off.

<span aria-hidden="true">🎛️</span> **Experiment.** Use the same notes but move the longest ring to step 1. Compare if the arrangement reads more clearly with space at its start or its end. Adjust one decay to reduce masking.

<span aria-hidden="true">🎵</span> **Use it.** Turn your preferred pass into a four-bar round with a distinct final ring and a full bar of captured tail.

## Arrange a round from a strike, a body and a ring

On three tracks, choose a dry wood hit, a lower pitched bell body and a longer metal ring. Trigger the same two- or three-note figure one beat later on each track. Use shorter **A DEC** for the wood and compare an integer and an offset ratio on the longer ring.

Pan the parts gently and check them again in mono. If the ring obscures the next pitch, shorten one decay before lowering the whole track. Save one exposed hit of each voice to check that their jobs remain distinct.

### Check your result

**At the instrument.** Tap along with the strikes, then try humming the pitches through the rings. If the ring hides the next hit, shorten it or leave a bigger gap.

<span aria-hidden="true">🎵</span> **In the music.** Put one brief sound before a longer one in your round. The two should still be identifiable after the other voices enter.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Give a short mallet the first note and a ringing sound the answer in a new phrase. Shorten the ring until the next entrance still reads clearly.

**Chapter assignment.** Deliver the three-voice study and three exposed hits. Annotate which layer controls initial color, which preserves pitch and which controls the last sound in the room.
