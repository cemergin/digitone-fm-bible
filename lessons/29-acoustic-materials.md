# Chapter 29 — Acoustic materials and tuned percussion

Give pitched percussion the feel of wood, metal, ceramic or glass. Build the strike and resonance separately, then listen for how much ring can overlap before the next note loses its shape. Arrange three contrasting materials in a short piece.

## Make a dry wooden timekeeper

Load the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch).

- **SYN 2.** Set operator A to **RATIO 3.00 · MOD 22 · DEC 10 · END 0**.
- **SYN 3.** Set the body to **DEC 13 · LEV 80**.
- Leave **SYN 1 · SDEP 0** and **SYN 4 · NLEV 0**.

Tap **C♯6** over a drum pulse. Listen for a short wooden knock.

**What the controls do.** FM Drum has an operator **DEC** on **SYN 2** and a body **DEC** on **SYN 3**. The first sets how long A’s added color takes to fade toward **END**. The second sets how long the pitched body takes to fade. Use the body control to shorten the wooden knock.

<span aria-hidden="true">🎵</span> **Where it fits.** The short body keeps the hit distinct even next to another attack. Use the wood sound as a timekeeper where a long metal ring would fill too much space.

### Loop while you tweak

**112 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 4, 7, 11, 13 | C♯6 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** How long can the wooden hit ring before trigs 11 and 13 start to run together? Raise body DEC gradually while keeping the A envelope fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>A little more body DEC should let you hear a pitched knock after the click. Back it off if the last pair starts to feel like one continuous sound.</p>
</details>

[Try the full comparison in 225](#225--make-a-dry-pair-of-wooden-claves) · [Go to the final build](#arrange-a-trio-of-materials-around-one-melody)

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Load the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch) for each recipe.

Compare on dry tracks and write down the displayed ratio whenever approximating a given value. The [material-sound chapter](18-material-sounds.md) offers an FM Tone comparison.

## 225 — Make a dry pair of wooden claves

Build two dry wooden clicks that mark time clearly. Keep the tail short enough for the spacing between hits to stand out.

<span aria-hidden="true">👂</span> **Listen.** Tap two wood objects and pick out the hard onset and the brief pitch after it.

<span aria-hidden="true">🧰</span> **Set up.** At C♯6 set SDEP 0, body LEV 80 and DEC 13. Use A ratio 3.00, MOD 22, DEC 10 and END 0. Leave noise off. Add a short TRAN at TLEV 14 if the onset needs emphasis.

<span aria-hidden="true">🎛️</span> **Experiment.** Lower MIDI pitch by five semitones and compare at the same decay. Restore pitch and extend only body DEC to 22.

<span aria-hidden="true">🎵</span> **Use it.** Use the drier hit for a timekeeping pulse and leave two exposed gaps where its role is clear.

## 226 — Give a temple-block-like hit a distinct cavity

Add a brief cavity-like resonance after a block strike. Listen for a rounded body emerging underneath the hard onset.

<span aria-hidden="true">👂</span> **Listen.** Play a dry knock and a version with a short hollow ring. Decide which one suggests a larger cavity. Listen after the first click so you can judge the ring itself. [Hollow wood recipe](18-material-sounds.md#140--give-wood-a-short-hollow-resonance)

<span aria-hidden="true">🧰</span> **Set up.** Copy 225 to D♯5 and set body DEC 24. Select FLTR 1 COMB−, ENV 0 and low filter FDBK. Raise FREQ until you find a short hollow resonance that remains near the pitch range of the source. Log FREQ and FDBK.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare COMB− with the dry hit at matched level, then check a higher note with the filter unchanged. Shorten the filter ring if it obscures the hit you wanted.

<span aria-hidden="true">🎵</span> **Use it.** Play a short exchange between 225 and 226 with their pitches kept about an octave apart.

## 227 — Give a wooden slit drum two related pitches

Tune two related pitches as if they came from the same wood. Let their shared attack make the connection clear.

<span aria-hidden="true">👂</span> **Listen.** Compare two strikes from the wood patch below. Listen for the same sense of material as the pitch changes.

<span aria-hidden="true">🧰</span> **Set up.** Use B3 and E4 with SDEP 0, body DEC 32 and LEV 84. Set A ratio 2.00, MOD 21, DEC 14 and END 2. Keep the noise branch muted and strike the two pitches with the same gate.

<span aria-hidden="true">🎛️</span> **Experiment.** Shorten the higher note’s body DEC to 23. Compare with unchanged decay and a reduction in A MOD. Keep a clear pair without making one hit sound like a different material.

<span aria-hidden="true">🎵</span> **Use it.** Put the two pitches in a dry call-and-response with an intentional empty beat.

**Optional references.** [Metropolitan Museum Journal](https://resources.metmuseum.org/resources/metpublications/pdf/The_Metropolitan_Museum_Journal_v_48_2013.pdf)

## 228 — Give a steel-pan-like tone a bright early ring

Use an early metallic ring to suggest a struck pan. Keep the note easy to identify once the brightest part fades.

<span aria-hidden="true">👂</span> **Listen.** Listen for a clear melodic pitch under the bright metal strike. The bright layer should recede before it competes with the next note.

<span aria-hidden="true">🧰</span> **Set up.** At G5 set body DEC 42, LEV 84 and SDEP 0. Use A ratio 2.00, MOD 34, DEC 18 and END 6. Use a second FM Drum track at G6 with body DEC 21 and LEV 29, no sweep or modulation. Align the attacks and keep noise muted.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare single and layered hits, then raise the second voice by a semitone. Decide where the attack becomes too detached from the main pitch.

<span aria-hidden="true">🎵</span> **Use it.** Write an original four-note melody. Transpose the upper attack layer with it and lower its level for the quieter notes.

**Optional references.** [Met object record](https://www.metmuseum.org/art/collection/search/503798) · [Folkways recordings](https://folkways.si.edu/new-york-city-global-beat-of-the-boroughs/world/music/album/smithsonian)

## 229 — Make a gong-like punctuation that decays into pitch

Give a gong-like hit a long decay that settles into pitch. Use its tail to mark the end of a pattern.

<span aria-hidden="true">👂</span> **Listen.** Listen to the gong-like ring by itself. Then place it at the end of a short loop. Check whether the long decay marks the end even without a new rhythm.

<span aria-hidden="true">🧰</span> **Set up.** At F♯3 set body DEC 82, LEV 88 and SDEP 5 with STIM 16. Use A ratio near 1.62, MOD 46, DEC 50 and END 9. Add low NLEV 12 and NDEC 15. Print the dry ringing sound before adding reverb.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare low A END and A END 20 across two full decays. Record which tail keeps a clearer pitch. Repeat at a lower level to see whether that remains the case in a mix.

<span aria-hidden="true">🎵</span> **Use it.** Place two strikes at different structural boundaries and leave enough room for one whole decay.

**Optional references.** [Indonesian Institute of the Arts performance, Smithsonian](https://asia.si.edu/explore-art-culture/audio/javanese-gamelan-music/)

## 230 — Suggest the release of a kalimba tine

Give a tiny release click and a pitched ring separate jobs. Their balance should suggest a plucked tine with very little extra noise.

<span aria-hidden="true">👂</span> **Listen.** Listen for a small click at release of the imagined tine and a longer, clean pitched ring. Compare how much each part contributes to the pluck.

<span aria-hidden="true">🧰</span> **Set up.** At D5 set body DEC 36 and LEV 77, STIM 8 and SDEP 3. Use A ratio 3.00, MOD 29, DEC 9 and END 1. Add a tiny short transient at TLEV 12 and leave NLEV zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Bypass the transient and contrast A DEC 9 and 20. Listen for the smallest gesture that still makes the note feel plucked.

<span aria-hidden="true">🎵</span> **Use it.** Make an interlocking pair of melodies in the same register and vary only the release click on one track.

**Optional references.** [Metropolitan Museum lamellaphone overview](https://www.metmuseum.org/de/perspectives/kalimba)

## 231 — Let a ceramic-like strike ring briefly

Build a hard ceramic-like strike with a brief, contained ring. Compare its decay with a longer metal sound.

<span aria-hidden="true">👂</span> **Listen.** Tap a sturdy ceramic cup gently and damp it with a hand. Describe the difference from glass and wood in your own recording.

<span aria-hidden="true">🧰</span> **Set up.** At C5 use SDEP 0, body DEC 29 and LEV 75, A ratio near 1.41, MOD 32, DEC 23 and END 5. Use no noise. Copy to a second, quieter lane at A5 with A MOD 14 and shorter body DEC 16.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the layers together against the lower lane alone. On a copy of the pair shorten both body decays while keeping A DEC fixed to simulate damping.

<span aria-hidden="true">🎵</span> **Use it.** Use the damped version in a steady pulse and the resonant version to mark a single opening in the rhythm.

## 232 — Let glass chimes overlap without losing shape

Let several chime notes ring into one another. Shorten or stagger them if the next strike loses its shape.

<span aria-hidden="true">👂</span> **Listen.** Return to [137](iii-experimental-pilot.md#137--glass-strike-and-glass-haze). Hear which of its bright partials can keep ringing under a second hit.

<span aria-hidden="true">🧰</span> **Set up.** Use C6, SDEP 0, body DEC 54 and LEV 70. Set A ratio near 1.41, MOD 36, DEC 32 and END 10. Program C6, D6 and A6 on three lanes with staggered entrances so the gates overlap. Use quieter levels on the upper voices.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the overlap with a take using body DEC 22 and the same timing. Reduce MOD on the highest voice if its brightness obscures the first hit.

<span aria-hidden="true">🎵</span> **Use it.** Arrange a chime ending with one exposed decay and no new sound over the last beat.

## Arrange a trio of materials around one melody

Choose dry wood for the pulse, a pitched metal or plucked tine for a short tune, and glass or a gong for the longest ring. Give each part a distinct entrance and leave the first long decay exposed.

Change one ratio or resonance to give the melody a clearer pitch. Add a ceramic or wood response to one gap and shorten one overlapping tail. If the next note becomes hard to place, thin the ring before raising the tune.

### Check your result

**At the instrument.** Hold each hit long enough to hear its last stable tone. If two materials sound alike, shorten one ring or alter its pitch relationship before increasing brightness.

<span aria-hidden="true">🎵</span> **In the music.** Layer two chosen materials, then bring in the third where its onset is exposed. Check that the melody or pulse remains legible.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Give the wooden part a metallic partner. Decide which should carry time and shorten the other voice if you stop hearing the wooden pulse.

**Chapter assignment.** Record three pitched materials and an eight-bar passage that uses distinct attack and resonance cues. Log the ratios, envelopes and any extra layers.
