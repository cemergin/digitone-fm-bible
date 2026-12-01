# Chapter 18 — Glass, stone and imagined materials

Suggest glass, stone, wood or metal with the way a sound strikes, scrapes and rings. Change the onset and the resonance separately to hear which cue identifies the material. Build three contrasting gestures and place them in a short scene.

## Make a glass hit you can damp

Load the [glass strike from exercise 137](iii-experimental-pilot.md#137--glass-strike-and-glass-haze).

- **AMP.** Set **SUS 0 · DEC 50** and play **C6**.
- Shorten **AMP DEC** to **20** and leave the SYN pages alone.

Play **C6** again. Hear how much sooner the ring stops.

**What the controls do.** **AMP DEC** sets how long the track takes to fall to its sustain level. With **SUS 0**, that level is silent. Shorten **AMP DEC** to cut off the ring sooner without changing the oscillator settings that give it a glassy edge.

<span aria-hidden="true">🎵</span> **Where it fits.** The bright strike stays similar, while the shorter AMP tail suggests something touching the glass to stop its ring. Alternate the two versions for an open and damped percussion part.

### Loop while you tweak

**92 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 17 | C6 | 1/4 |
| 11, 27 | G5 | 1/4 |

<span aria-hidden="true">🎛️</span> **Try it.** Will damping change the beginning of the strike or the part after it? Compare AMP DEC 50 and 20, leaving SYN alone.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The initial glass strike should stay recognizable while the ring ends sooner. If both cuts sound alike, listen to the lowest note with more space after it.</p>
</details>

[Try the full comparison in 138](#138--dampen-the-glass-after-the-strike) · [Go to the final build](#make-a-short-scene-from-three-different-materials)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Begin with [the starting patch](01-fm-fundamentals.md#shared-starting-patch). Keep the dry comparisons level matched.

Complete [137, Glass strike and glass haze](iii-experimental-pilot.md#137--glass-strike-and-glass-haze). Andy Farnell’s *Designing Sound* uses analysis of the sound-producing event to guide what must be synthesized.

To play a hollow ring as a melody, try the [key-tracked comb tube](../reference/fm-building-blocks.md#tracked-comb-tube).

Here the impact, audible resonances and damping are separately adjustable. [MIT Press](https://mitpress.mit.edu/9780262014410/designing-sound/)

## 138 — Dampen the glass after the strike

Dampen a glass-like sound right after its strike. Shorten the ring enough to feel the damping while the onset still says glass.

<span aria-hidden="true">👂</span> **Listen.** Tap a sturdy glass lightly with a fingernail, then repeat with a finger resting against its side. Compare the tails at similar strike strength.

<span aria-hidden="true">🧰</span> **Set up.** Copy 137. Leave A settings intact and use AMP DEC 20 on one copy and 50 on the other. Set SUS 0 and hold each gate through its decay. Use the same MIDI note and velocity.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore equal AMP decays and shorten only A DEC on one copy. Determine whether a reduction in brightness alone sounds like the damping you heard.

<span aria-hidden="true">🎵</span> **Use it.** Alternate ring and mute in a two-bar phrase. Give one undamped note enough room to ring in full.

## 139 — Put weight into a stone knock

Give a knock weight by leaving a low body under a short, hard front. Compare it with a brighter strike to hear what suggests stone.

<span aria-hidden="true">👂</span> **Listen.** Compare a light knock on a hard surface with 137. Hear the width of the initial sound and how much stable pitch remains afterward.

<span aria-hidden="true">🧰</span> **Set up.** Set A3, A ratio 2.50, A LEV 56, A DEC 10, A END 0, ATRG ON and AMP DEC 23, SUS 0. Keep both attacks fast and the pitch still. Add FLTR 1 MULTI-MODE low-pass with ENV and RESO zero. Compare FREQ open and near 73.

<span aria-hidden="true">🎛️</span> **Experiment.** Copy the patch and move only the input note up an octave. Match levels and compare how much of the impression of mass comes from the lower pitch and how much comes from the cutoff.

<span aria-hidden="true">🎵</span> **Use it.** Sequence a heavy knock and a lighter answer. Use the two registers at equal rhythmic spacing before adding any swing.

## 140 — Give wood a short hollow resonance

Put a compact hollow ring under a wooden strike. Choose a resonance that settles quickly enough to keep the hit feeling dry.

<span aria-hidden="true">👂</span> **Listen.** Revisit the [wooden mallet](ii-instruments-pilot.md#073--wooden-mallet). Identify how quickly a dominant pitch emerges after the strike.

<span aria-hidden="true">🧰</span> **Set up.** Work on A4. Save the filter settings once you can hear the hollow band.

1. Set A RATIO 3.00 · LEV 30 · DEC 14 · END 2 and turn ATRG ON.
2. Set AMP DEC 32 · SUS 0. Add COMB− on FLTR 1 with ENV 0 and low filter FDBK.
3. Between strikes, move FREQ slowly until the source has an audible hollow ring. Record the FREQ and FDBK values.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare with COMB+ tuned into a similar register. Return to COMB− and drop its feedback to near zero. Keep oscillator FDBK unchanged.

<span aria-hidden="true">🎵</span> **Use it.** Use a plain version and resonant copy as a response pair. Place one exposed strike before an empty beat.

## 141 — Give a metal object two ringing bands

Build a metal strike that rings in two bands. Listen for both bands to come from the same impact while they fade at different rates.

<span aria-hidden="true">👂</span> **Listen.** Ring a key or a piece of cutlery and listen for one strong tone and a quieter higher band. Compare with the lab’s **Metallic** example.

<span aria-hidden="true">🧰</span> **Set up.** Use 137 on one track at G5. Copy it to a second at D♯6, move A ratio near 1.62 and AMP DEC to 33. Set the second track lower in level and trigger the two together. Start with pan centered.

<span aria-hidden="true">🎛️</span> **Experiment.** Silence the higher track, then bring it back with its decay extended past the lower layer. Ask a listener when it starts sounding like two strikes.

<span aria-hidden="true">🎵</span> **Use it.** Make three strikes in which the weight of the high band increases while the timing and lowest pitch stay fixed.

## 142 — Give a surface a continuing scrape

Build a scrape that keeps chattering after it starts. Use repeated texture to suggest continuing motion across the surface.

<span aria-hidden="true">👂</span> **Listen.** Rub paper against a textured surface once slowly, then quickly. Describe how pulse spacing and brightness change.

<span aria-hidden="true">🧰</span> **Set up.** Hold C5 for about one second per pass.

1. Set A ratio near 1.79 · A LEV 50 · ATRG OFF. Use AMP ATK 8 with medium sustain.
2. Assign a triangle LFO to A LEV. Set MODE TRIG · FADE 0 · SPD 25 · tempo-relative MULT ×4 · DEP +15.
3. Use light FX OVER in POST and write down its setting.

<span aria-hidden="true">🎛️</span> **Experiment.** Double the LFO speed while keeping the note and duration fixed. Compare with drive at zero. If each cycle reads as a discrete event, shorten the gate or increase the multiplier and listen again.

<span aria-hidden="true">🎵</span> **Use it.** Alternate a single stone hit with a scrape that suggests travel across the same surface.

## 143 — Join an impact to an unrelated tail

Join an impact to the tail of a different sound. The timing should make them feel like a single gesture even if their materials clash.

<span aria-hidden="true">👂</span> **Listen.** Audition the stone and metal patches independently and identify their strongest cues.

<span aria-hidden="true">🧰</span> **Set up.** Program one hit of 139 on the first track and blend the higher voice from 141 on a second track. Give the second layer AMP ATK 12 and DEC 48. Start both on step 1 at 100 BPM and the tail about 6 dB below the impact in your recorder.

<span aria-hidden="true">🎛️</span> **Experiment.** Microtime the tail later by a small step. Compare the two timing versions in mono. If the layers separate, reduce the offset until they read as one object again.

<span aria-hidden="true">🎵</span> **Use it.** Give the resulting invented object a name and use it twice with different force. Keep at least one measurable feature unchanged between the two hits.

## 144 — Build a three-material cue

Use three distinct material cues in one short scene. Give each one enough space for its strike and tail to reveal what it is.

<span aria-hidden="true">👂</span> **Listen.** Play a randomized set of your recorded wood, stone and glass examples. Ask someone what separates them before naming the materials.

<span aria-hidden="true">🧰</span> **Set up.** At 96 BPM place short patterns for 138, 139 and 140 on three tracks. Use the same reference rhythm and set each to similar perceived level with FX off. Save that version before assigning note and envelope variations to individual trigs.

<span aria-hidden="true">🎛️</span> **Experiment.** Match the first hit of each material to the same register by ear and repeat the blind comparison. Annotate which cues still survive.

<span aria-hidden="true">🎵</span> **Use it.** Arrange a four-bar scene in which a performer strikes, drags and releases a surface. Make two recognizably different materials audible with effects bypassed.

## Make a short scene from three different materials

Use the glass strike and damped copy from **137–138**, a wood or stone hit from **139–140**, and a metal ring or scrape from **141–142**. In four bars, leave each material alone before layering two of them. Match the dry hit levels before adjusting tails.

Repeat one strike with a different tail, as in **143**, and decide whether it still suggests the same object. Listen once without reading the labels and mark where the apparent material changes.

### Check your result

**At the instrument.** Record two versions of the same strike with different rings. Describe the suggested material from the sound alone. If both versions suggest the same thing, change the decay before adding another layer.

<span aria-hidden="true">🎵</span> **In the music.** Arrange the gestures with enough room for their contrasting tails. Check whether the change of material still reads without a label.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Use the damped hit where a second sound enters soon after and the open hit where there is room to ring. Swap their positions to hear which placement reads better.

**Chapter assignment.** Deliver three isolated material gestures and the scene. Log the controls for strike strength, decay and resonance, plus the most important cue from your listening comparison.
