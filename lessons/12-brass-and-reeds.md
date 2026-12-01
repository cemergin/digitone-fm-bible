# Chapter 12 — Brass and reeds

Use the operator envelopes to give brass and reed patches a stab, a breath-like start or a slow bloom. Listen for when the note becomes audible and when its color finishes opening. Arrange two wind phrases with different attacks.

## Make a short synth-brass hit

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Keep **RATIO A 1.00**.
- **SYN 2.** Set operator A to **ATK 6 · DEC 20 · END 12 · LEV 48**.
- **SYN 3.** Set **ATRG ON**.
- **AMP.** Set **ATK 2 · SUS 62 · REL 16**.

Play a low note, leave a gap, then tap a short **E5** as an answer.

**What the controls do.** **A ATK** shapes the rise of brightness. Increase it for a slower opening. **AMP ATK** shapes how quickly you hear the note at all. With AMP set fast, you can hear the brass body before the brighter edge reaches its peak.

<span aria-hidden="true">🎵</span> **Where it fits.** The fast AMP opening makes the note speak quickly, while the A envelope gives it a brassy front. Use the hit as a reply or a short chord accent.

### Loop while you tweak

**92 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | G4 | 1/8 |
| 3, 5 | A4 | 1/8 |
| 9 | A4 | 1/4 |
| 15 | G5 | 1/8 |
| 17 | F♯5 | 1/8 |
| 19 | E5 | 1/8 |
| 23 | D5 | 1/4 |

<span aria-hidden="true">🎛️</span> **Try it.** Will the short repeated notes give brightness enough time to rise? Compare A ATK 6 and 16. Leave AMP untouched and listen to the A4s before the longer D5.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At 16, the brightness builds more slowly. It should be easier to hear that rise on the held D5 than on the closest A4s. Lengthen one gate to check if the change seems absent.</p>
</details>

The pitches follow the opening of the Kastamonu version of “Çanakkale İçinde,” with a new rhythm for this loop. The TRT score credits İhsan Ozanoğlu as the source and Muzaffer Sarısözen as the collector and transcriber. [TRT repertoire score 461](https://notaarsivleri.com/NotaMuzik/canakkale_icinde_aynali_carsi.pdf)

[Try the full comparison in 090](#090--make-a-short-brass-stab) · [Go to the final build](#arrange-a-wind-duet-with-two-different-entrances)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Build [089, Brass-like swell](ii-instruments-pilot.md#089--brass-like-swell) first.

For these original voice studies use the [dry starting patch](01-fm-fundamentals.md#shared-starting-patch), ALGO 2 at X, C 1.00 and B LEV zero unless stated.

Keep velocity and level consistent during comparisons. [Chowning’s wind examples](https://web.uvic.ca/~aschloss/course_mat/MU307/MUS307_MATERIALS/Chowning_FM.pdf) · [Gordon Reid on brass attacks](https://www.soundonsound.com/techniques/synthesizing-brass-instruments)

## 090 — Make a short brass stab

Make a brass stab with a firm front and a quickly defined pitch. Compare it with the slower swell from the previous exercise.

<span aria-hidden="true">👂</span> **Listen.** Compare the quicker attack you build here with the slower bloom in 089. Listen for when each note feels fully formed.

<span aria-hidden="true">🧰</span> **Set up.** Play E5 with A 1.00, LEV 48, ATK 6, DEC 20, END 12 and ATRG ON. Set AMP ADSR with a quick attack, sustain 62 and short release. Use an eighth-note gate followed by a longer test gate.

<span aria-hidden="true">🎛️</span> **Experiment.** Set A ATK 0, then 18. Hold AMP settings fixed. Compare which attack remains articulated at a short gate and how much brightness survives on a long note.

<span aria-hidden="true">🎵</span> **Use it.** Write two chord stabs with a rest after each. Give the second a longer gate to expose the decay of the brighter edge.

**Optional references.** [DX7 examples](https://usa.yamaha.com/musical-instruments/keyboards/explore/synth-chronology/modal/modal-dx7.html)

## 091 — Give a held reed a hollow center

Make a held reed tone with a hollow center and enough upper color to feel alive. Find an edge that does not obscure the pitch.

<span aria-hidden="true">👂</span> **Listen.** Hear the difference between even-plus-odd and odd-heavy partial placement using ratios 1.000 and 2.000 in the [spectrum lab](../demos/fm-listening-lab.html). Use the latter as a cue for a hollow reed color.

<span aria-hidden="true">🧰</span> **Set up.** Play D5 with A 2.00, LEV 30 and ATRG OFF. Use A ATK 12, short AMP attack and high sustain. Keep HARM and FDBK off. Compare the exposed note with A 1.00 at the same LEV.

<span aria-hidden="true">🎛️</span> **Experiment.** Return A to 2.00. Try LEV 20, 35 and 50, then use a slightly closed low-pass cutoff to soften only the top end. Compare the tone at D4 and D6.

<span aria-hidden="true">🎵</span> **Use it.** Give the hollow version a held role and the 1.00 version a short answer. Keep the first note of both phrases at the same pitch.

## 092 — Put a breath-like gesture before the sustain

A brief breath-like sound can identify the attack before the main tone arrives. Keep it short enough that the reed stays in front.

<span aria-hidden="true">👂</span> **Listen.** Listen for a short breath-like layer that appears ahead of the steady reed tone and disappears while the note continues.

<span aria-hidden="true">🧰</span> **Set up.** In ALGO 2 set C and B1 to 1.00 and A and B2 to 2.00 and near 1.41 respectively. Set A LEV 22 and ATRG OFF. Set B LEV 84, B DEC 15, B END 0 and BTRG ON. At C5, move MIX a small amount from X toward Y.

This creates a pitched, bright disturbance that decays in timbre. B1’s direct Y tap can still add tone after the disturbance.

<span aria-hidden="true">🎛️</span> **Experiment.** Reduce the Y blend until the effect is apparent only in exposed attacks. Compare B DEC 15 and 30 without changing A or AMP. Record X alone for reference.

<span aria-hidden="true">🎵</span> **Use it.** Use the blended onset on one isolated low note and retain the quieter X version inside a chord.

**Optional references.** [Bristow’s workshop](https://www.muzines.co.uk/articles/dave-bristow-on-the-yamaha-dx7/6076)

## 093 — Let velocity change brass color

Use velocity to brighten a brass strike as you play harder. Compare it with a volume-only change at the same pitch.

<span aria-hidden="true">👂</span> **Listen.** Play the same note with two velocities. Compare how much harder the strike sounds and how much louder the held body becomes.

<span aria-hidden="true">🧰</span> **Set up.** Use 090 with A LEV reduced to 28. In the preset VELOCITY MOD menu assign A LEV a modest positive depth. Sequence F5 at velocities 50, 80 and 110 with equal gates and AMP settings.

<span aria-hidden="true">🎛️</span> **Experiment.** Disable the assignment and compare, then assign AMP VOL in a separate copy. Match playback level to check which version changed tone more clearly.

<span aria-hidden="true">🎵</span> **Use it.** Make a repeated-note brass phrase with one soft lead-in, one accent and one return to the soft tone.

**Optional references.** [velocity comparison](https://www.youtube.com/watch?v=dA1bphMfIDs&t=388s)

## 094 — Build a wider section from two pitches in unison

Blend two same-pitch branches into a wider brass sound. Listen for how long it takes the second branch to become noticeable.

<span aria-hidden="true">👂</span> **Listen.** Give the low and high branches different amounts of space. Listen for the hold length that lets the upper one take the foreground.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 with C/B1 1.00/1.00 and A/B2 1.00/2.00. Set A LEV 37, B LEV 72, both gated, and blend a little Y into X. Start at D5. Compare DTUN 0 and a low-to-moderate setting, which offsets A and B2.

On a two-track alternative, use one stable patch and one gently detuned whole voice panned slightly away.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the two approaches in mono. Note whether the right kind of motion comes from altered modulation ratios or from two voice layers at slightly different pitches.

<span aria-hidden="true">🎵</span> **Use it.** Put the more stable version under a melody and expose the wider one alone at a phrase boundary.

**Optional references.** [documented DX7 recording](../reference/fm-history-and-patches.md#pop-film-and-club-music)

## 095 — Separate a spectral swell from a filter sweep

A brighter swell can come from extra modulation or an opening filter. Time the two versions similarly and listen to how their color changes.

<span aria-hidden="true">👂</span> **Listen.** Try to hear when the first bright tone arrives. Compare a swell made by increasing modulation with one made by opening a filter. [Brass swell](ii-instruments-pilot.md#089--brass-like-swell) · [Filter motion](06-filters-gain-effects.md#042--open-a-filter-in-either-direction)

<span aria-hidden="true">🧰</span> **Set up.** Make two copies of the same E5 patch. Set A RATIO 1.00 and A LEV 46, with high AMP sustain.

1. On the first copy, use gated A with ATK 35 and leave the filter open.
2. On the second copy, set A ATK 0. Use the MULTI-MODE low-pass endpoint with the cutoff lowered and moderate positive ENV.
3. Raise the second copy’s filter ATK until the two swells take about the same time.

<span aria-hidden="true">🎛️</span> **Experiment.** Match the sustained levels and compare both with a short gate. Restore the long gate and check which version’s timbre changes more across an octave.

<span aria-hidden="true">🎵</span> **Use it.** Use one mechanism on a held brass answer and the other to ease a quieter sustained layer into the arrangement.

## 096 — Arrange two wind phrases with distinct attacks

Give one wind phrase a fast attack and another a slower bloom. Arrange them so each entrance has space to register.

<span aria-hidden="true">👂</span> **Listen.** Compare your sharper brass stab and hollow reed. Identify the places each sound leaves space for another line.

<span aria-hidden="true">🧰</span> **Set up.** At 96 BPM place 090 on one track and 091 on another. Let the first play two offbeat stabs and the second a longer answer. Use the same D5 first so you can hear the difference at a common pitch.

<span aria-hidden="true">🎛️</span> **Experiment.** Exchange the gates without changing either preset. Then restore the original gates and make a take with each part shifted in register. Decide which cues survive the exchange.

<span aria-hidden="true">🎵</span> **Use it.** Write eight bars with a clear front-to-back handoff. Save one exposed note per voice at the same level and pitch.

## Arrange a wind duet with two different entrances

At **100 BPM**, play a short **E5–G5** brass answer and leave a full beat before a held **D5** reed. Give the held note the breath layer from **092**. Compare the swell from A’s envelope with one from the filter.

Give just one brass hit the brighter velocity response from **093**. Try the wider same-note blend from **094** on the last note. Keep the version in which the short stop, breath and later bloom all remain clear against the bass.

### Check your result

**At the instrument.** Hold a wind note long enough for both loudness and tone to settle. Describe which changed first. If the bloom disappears on short notes, lengthen one gate to find it.

<span aria-hidden="true">🎵</span> **In the music.** Put a fast stab next to a slower wind phrase. Leave a gap or lower the backing part where the slow rise needs room.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Put one fast wind accent before a slower sustained reply. Change only the second note’s envelope if the two entrances feel alike.

**Chapter assignment.** Submit the two phrases and note which events come from AMP, modulation depth, routing or filtering. Identify the reference cues that shaped each original patch.
