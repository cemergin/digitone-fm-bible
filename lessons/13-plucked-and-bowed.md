# Chapter 13 — Plucked and bowed sounds

Use attack, decay and resonance to make the same notes read as plucked or bowed. Listen for the pitched tail after a pick and the slow arrival of brightness on a sustained note. Play one four-note phrase both ways and arrange the two versions together.

## Make a picked string sound

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 3.00**.
- **SYN 2.** Set operator A to **ATK 0 · DEC 17 · END 0 · LEV 33**.
- **SYN 3.** Set **ATRG ON**.
- **AMP.** Set **ATK 2 · DEC 44 · SUS 0 · REL 18**.

Play **E5–G5–B5** with a gap between notes so you can hear each pick.

**What the controls do.** **AMP SUS 0** lets the note die away after its decay, even with a key held. **AMP REL** only comes into play after the gate ends. To add a longer body to the pick, first compare **AMP DEC** with the same note length.

<span aria-hidden="true">🎵</span> **Where it fits.** The A envelope makes the pick edge disappear faster than the pitched body. Keep that separation for a plucked arpeggio that stays out of the way of a vocal or pad.

### Loop while you tweak

**104 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | A4 | 1/8 |
| 3 | A♯4 | 1/8 |
| 5 | A4 | 1/8 |
| 7 | G4 | 1/8 |
| 9 | F4 | 1/8 |
| 11 | E4 | 1/8 |
| 13 | F4 | 1/8 |
| 15 | G4 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** What lingers when you change A DEC from 17 to 30? Leave AMP DEC fixed. Replay the same folk phrase and listen just after the pick.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The pick color should fade faster at 17. At 30 it can linger into the pitched tail. For a bowed pass, follow the final build and use longer gates, such as 1/4 LEN at 1/2X.</p>
</details>

The notes come from the opening of the traditional “Kâtibim” (“Üsküdar’a Gideriken”), with even timing for this exercise. The written B♭ appears as A♯ on the Digitone. [School score](https://atasehirpirireisoo.meb.k12.tr/meb_iys_dosyalar/34/34/727392/dosyalar/2016_01/15055532_katibim.pdf)

[Try the full comparison in 097](#097--make-a-pluck-with-a-fading-attack) · [Go to the final build](#arrange-the-same-phrase-for-pick-and-bow)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch), ALGO 2 at X with C 1.00 and B LEV zero unless specified.

Build the contrasting attacks and tails on your Digitone II using the settings below.

## 097 — Make a pluck with a fading attack

Build a pluck whose bright strike gives way to a simpler tail. Use the A decay for the color and AMP for how long the note remains audible.

<span aria-hidden="true">👂</span> **Listen.** Aim for a bright plucked start that quickly gives way to a simpler pitched tail.

<span aria-hidden="true">🧰</span> **Set up.** At E5 set A 3.00, LEV 33, ATK 0, DEC 17, END 0 and ATRG ON. Set AMP ADSR with fast attack, DEC 44, SUS 0 and short release. Hold long enough for the dry tail to finish.

<span aria-hidden="true">🎛️</span> **Experiment.** Reduce A DEC while increasing AMP DEC. Compare with the inverse change at identical pitch. Label which recording retains a pitched tail with the least brightness.

<span aria-hidden="true">🎵</span> **Use it.** Make an arpeggiated answer with two short notes and one note left to decay beyond the next empty step.

**Optional references.** [Yamaha DX7 timbre demonstrations](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 098 — Leave a bright pick edge

Let a quick pick-like edge identify the start of the note. Keep a softer pitched body underneath so the phrase still has shape.

<span aria-hidden="true">👂</span> **Listen.** Aim for a bright pick edge with a quieter, smoother pitched body underneath. Hold the note long enough to hear the handoff.

<span aria-hidden="true">🧰</span> **Set up.** On G4 set A 2.00, LEV 49, ATK 0, DEC 12 and END 7 with ATRG ON. Use AMP DEC 48 and sustain 24. Compare HARM 0 and a small positive setting. Keep B muted and FDBK off.

<span aria-hidden="true">🎛️</span> **Experiment.** Shorten the gate before decreasing AMP release. Decide which change most clearly creates a muted pluck. Compare a lightly picked note by lowering velocity-to-A-LEV or applying a step lock.

<span aria-hidden="true">🎵</span> **Use it.** Sequence four notes on two strings’ worth of register, moving one accent from the highest to the lowest note.

**Optional references.** [Yamaha demonstrations](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 099 — Hear the body resonate after the pluck

A pluck can excite a resonant body that rings after the initial strike. Use the comb filter to hear that extra resonance against the dry patch.

<span aria-hidden="true">👂</span> **Listen.** Listen just after the pick fades. You should be able to hear the string-like note first and then a second, related ring. [Comb filter study](06-filters-gain-effects.md#045--make-a-comb-filter-ring-from-an-fm-impulse)

<span aria-hidden="true">🧰</span> **Set up.** Take 097 at A4 and use COMB− with ENV zero and low filter feedback. Tune FREQ until a hollow secondary ring can be heard. Compare the open and resonant takes at the same output level.

<span aria-hidden="true">🎛️</span> **Experiment.** Play an octave above and below the reference note. See when the extra resonant pitch becomes a distraction, and reduce filter feedback or choose another FREQ to support the range.

<span aria-hidden="true">🎵</span> **Use it.** Give a short motif one exposed tail and one damped answer. Write the filter machine name and FREQ in your recipe.

## 100 — Build a bowed onset in stages

Let the note become audible before its bowed brightness fully arrives. Shape AMP and A separately so the buildup has two audible stages.

<span aria-hidden="true">👂</span> **Listen.** Keep the AMP attack soft and listen for the tone to grow brighter after you can already hear its pitch.

<span aria-hidden="true">🧰</span> **Set up.** On A4 use A 1.00, LEV 43, ATK 35 and ATRG OFF. Start with AMP ATK 18, sustain high and modest REL. Hold for two seconds. Adjust A ATK by ear so the color continues developing after sound is audible.

<span aria-hidden="true">🎛️</span> **Experiment.** Set AMP ATK 0 without changing A and record the dry note. Then restore AMP and set A ATK 0. Compare which abrupt onset is more conspicuous.

<span aria-hidden="true">🎵</span> **Use it.** Give a low melody a shorter articulation and a higher answer a longer swell. Leave sustain clear enough for the note to settle.

**Optional references.** [Yamaha DX7 timbre demonstrations](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 101 — Add subtle movement to a bowed hold

A long bowed note needs some movement after its attack. Add a slow change that is easy to hear without pulling attention away from the pitch.

<span aria-hidden="true">👂</span> **Listen.** Hold a bowed note until the attack finishes. Listen for a small rise and fall in brightness while the note stays recognizable.

<span aria-hidden="true">🧰</span> **Set up.** Use 100 and add a sine LFO to A LEV with shallow depth and a slow speed. Start in FREE mode. Keep the waveform and pitch fixed during the comparison. Record a held note with the LFO off and on.

<span aria-hidden="true">🎛️</span> **Experiment.** Change to TRIG mode at the same speed and compare four equal notes. If the modulation becomes too conspicuous, reduce depth until it is easier to hear in the sustained tone than in the onset.

<span aria-hidden="true">🎵</span> **Use it.** Program a chord that keeps moving quietly while a pluck answers it. Give the chord enough time to expose at least one full cycle.

**Optional references.** [Digitone string study](https://www.youtube.com/watch?v=_E47MDz_iF4&t=681s)

## 102 — Add independent attacks to a string section

Give two string layers separate entrances. When they blend, you should hear a small second rise inside the sustained note.

<span aria-hidden="true">👂</span> **Listen.** Compare each branch by itself, then blend them. Listen for the point where the second branch becomes a distinct later entrance.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 with C/B1 1.00/1.00, A 1.00 and B2 2.00. At C5 set A LEV 40 and ATK 26, B LEV 76 and ATK 43. Leave both groups gated and use high AMP sustain. Record X, Y and a slightly X-weighted blend.

<span aria-hidden="true">🎛️</span> **Experiment.** Set both operator attacks to 26 and repeat. Reset to the staggered take and add a little BDEL on a separate copy. Identify when the second timbre feels like another entrance rather than part of one note.

<span aria-hidden="true">🎵</span> **Use it.** Use the wider blend on a held chord, then harden the entry of a single reply by returning to X alone.

**Optional references.** [Yamaha demonstrations](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 103 — Keep expression through note overlaps

Overlapping notes can change how the next attack behaves. Listen for a smoother connection between the notes when you change the reset or articulation.

<span aria-hidden="true">👂</span> **Listen.** Compare a bowed voice on perfectly separated notes and an overlap between them. Hear whether the second attack restarts the expressive contour.

<span aria-hidden="true">🧰</span> **Set up.** Use the 100 patch on a MONO track. Set A LEV 45, ATK 27 and ATRG OFF, with ADEL zero. At 90 BPM play G4 then C5, once with overlapping gates and once with a small gap. Keep PHRT and AMP settings fixed. Compare ARST ON and OFF on the separated phrase.

<span aria-hidden="true">🎛️</span> **Experiment.** Change AMP RSET alone and listen to the handoff. Make only one reset change at a time and note any difference between separated trigs and overlapped playing.

<span aria-hidden="true">🎵</span> **Use it.** Write a connected answer to the dry pluck. Record a separated take as a comparison.

## 104 — Turn four notes into a pluck and a swell

Play the same four pitches as a pluck and a swell. Use their different timing to give each version a natural place in the arrangement.

<span aria-hidden="true">👂</span> **Listen.** Compare the shortest and slowest notes you made in this chapter. Describe the time it takes for each to make its pitch and color clear.

<span aria-hidden="true">🧰</span> **Set up.** On two tracks use 097 and 100. Play G4, D5, C5 and E5 at the same tempo and velocity. Start with equal gates so you can hear the different patch response without editing the sequence.

<span aria-hidden="true">🎛️</span> **Experiment.** Give the pluck short gates and the swell longer ones. Try one reversed role in the middle of the phrase and compare at matched level.

<span aria-hidden="true">🎵</span> **Use it.** Use the pluck in the foreground for two bars, then hand the same notes to the swell. Leave the last sustained note exposed.

## Arrange the same phrase for pick and bow

Play **G4, D5, C5 and E5** on two copies. On one, use a sharp pick edge and short A decay, then add a brief comb ring. On the other, let AMP open before A brings in brightness and use the slow movement from **101**.

Play the bowed take with one overlap and one separated entry. Use the staggered layers from **102** on the last held note. Make a four-bar phrase where the pluck gives the pulse and the bow carries the sustained answer.

### Check your result

**At the instrument.** Play the pluck and bow on the same pitch at the same level. You should hear a brief bright start in one and a growing tone in the other.

<span aria-hidden="true">🎵</span> **In the music.** Alternate the two articulations using the same four notes. If the phrase feels crowded, shorten the pluck’s tail or move its entrance away from the swelling note.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Give the first half of a new phrase a pick and the last note a bow. Check whether the change in articulation is clear with both tracks at a similar level.

**Chapter assignment.** Deliver the same four-note phrase as a pluck and a swell, plus an arrangement that uses both. Annotate the attack, decay, sustain and motion controls that distinguish them.
