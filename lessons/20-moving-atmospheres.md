# Chapter 20 — Moving atmospheres

Keep one sound in place while other layers change in brightness, loudness and stereo position. Listen for which cues suggest distance and which survive in mono. Arrange a foreground event against a slowly moving background.

## Make a moving pad around a steady center

Set up two tracks so you can change their balance independently.

- **Moving track.** Load [atmosphere 153](iii-experimental-pilot.md#153--an-atmosphere-with-independent-motion) and play **C5**.
- **Center track.** Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch). Set **AMP ATK 30**, center **PAN**, and play **C4**.

Hold the two notes together. Start with the moving layer quiet and bring it up until you can hear it around the steady note.

**What the controls do.** **AMP ATK** changes how fast a sound fades in. Raising it on the center track makes that note enter more slowly. **PAN** sets left or right position and **0** keeps the track centered. Use track level to balance the two layers before changing their motion.

<span aria-hidden="true">🎵</span> **Where it fits.** Use the centered sine to keep the pitch grounded as the haze moves. Lower the moving track until you can hum the low note throughout. This makes a backing bed that leaves a stable center for a lead.

### Loop while you tweak

**76 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Sound | Trig | NOTE | LEN |
| --- | --- | --- | --- |
| Center | 1 | C4 | 1/1 |
| Haze | 5 | C5 | 1/2 |
| Center | 17 | G3 | 1/1 |
| Haze | 21 | G4 | 1/2 |

<span aria-hidden="true">🎛️</span> **Try it.** Can you hum both low notes when the haze is audible? Start with the haze track quiet and raise its level while the center track stays fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>A balance that works lets you follow C4 and G3 through both passes while the haze still moves around them. Turn the haze down if it hides the change of root.</p>
</details>

[Try the full comparison in 154](#154--keep-a-fixed-point-in-a-moving-bed) · [Go to the final build](#make-a-moving-background-that-gives-up-the-foreground)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Build the [atmosphere pilot, 153](iii-experimental-pilot.md#153--an-atmosphere-with-independent-motion) before starting.

Begin in stereo, then check the most important scene cues in mono. Chowning’s spatial research treats direction and distance as distinct variables. [AES paper](https://aes.org/publications/elibrary/elibrary-page/?id=2220)

## 154 — Keep a fixed point in a moving bed

Put a steady point inside a moving sound bed. Make it clear enough to find again after a brighter layer passes in front.

<span aria-hidden="true">👂</span> **Listen.** Hold the atmosphere through one complete left-right movement. Turn toward one speaker or switch to mono, then listen for a pitch you can still follow.

<span aria-hidden="true">🧰</span> **Set up.** Hold the haze layer on C5 and G5. On another track hold a centered sine on C4 from the [starting patch](01-fm-fundamentals.md#shared-starting-patch) with AMP ATK 30, long gate and no sends. Set the sine just loud enough to survive the movement of the haze.

<span aria-hidden="true">🎛️</span> **Experiment.** Copy the first LFO’s pan movement to the anchor and keep all other values. Compare both versions in stereo and mono at similar playback level.

<span aria-hidden="true">🎵</span> **Use it.** Use the fixed note to connect two different atmosphere chords. Keep it audible during the handover.

## 155 — Move one layer with cutoff and another with level

Move one layer through brightness and another through loudness. Hear how those two kinds of motion can coexist without feeling synchronized.

<span aria-hidden="true">👂</span> **Listen.** In a held atmosphere, distinguish the moment when it darkens from the moment when you lose track of its presence.

<span aria-hidden="true">🧰</span> **Set up.** Copy the 153 haze to two practice tracks and turn off both LFOs on each copy. On the first set MULTI-MODE low-pass with ENV and RESO at zero and use a sine LFO on FREQ with depth +10.

On the second use a sine LFO on AMP VOL with depth +10. Start both at the same tempo-relative speed and play each take alone before layering. Set the second track one octave higher.

<span aria-hidden="true">🎛️</span> **Experiment.** Swap the destinations between tracks and match overall playback levels. Compare your ability to hear the pitch and movement of each layer.

<span aria-hidden="true">🎵</span> **Use it.** Record a 16-second transition in which the lower layer remains audible and the higher one gradually becomes foreground.

## 156 — Establish nearness before widening

Use level and tone to establish a near sound before making it wider. Compare the sense of distance independently of left and right position.

<span aria-hidden="true">👂</span> **Listen.** Listen to the dry and reverberant versions of a sound with the stereo balance centered. Describe what makes either version feel closer.

<span aria-hidden="true">🧰</span> **Set up.** Put the haze on A4 with both LFO depths zero. Record a dry center version. Add moderate REV and reduce AMP VOL enough to make the direct sound recede. Hear this version at matched playback loudness. Preserve the pitch and hold time.

<span aria-hidden="true">🎛️</span> **Experiment.** Set both takes equally dry and compare centered and wider position using a separate, quieter sustained copy panned to the other side. Listen in mono for the cue that is most affected.

<span aria-hidden="true">🎵</span> **Use it.** Introduce the same pad as a close cue, then continue it in the background with space left for a new dry gesture.

## 157 — Give a slow layer a brief interruption

Put a short gap inside a sustained layer. Listen for an interruption that catches your attention while the larger atmosphere still feels continuous.

<span aria-hidden="true">👂</span> **Listen.** Follow a sustained recording from the pilot. Mark the shortest interruption you can recognize without losing the impression of continuity.

<span aria-hidden="true">🧰</span> **Set up.** Play 153 on C5, with reverb initially bypassed. On a second track program 139’s stone knock one octave above its starting pitch. Record 16 seconds and mute the atmosphere for half a beat around the knock using an audio edit or an equivalent planned control move.

<span aria-hidden="true">🎛️</span> **Experiment.** Make a control take with the knock preserved and the atmosphere continuous. Match the level of the knock and note whether the gap cues a new scene or simply exposes the hit.

<span aria-hidden="true">🎵</span> **Use it.** Place the interruption just before the midpoint. Let the returned layer have a different cutoff setting while keeping its pitch legible.

## 158 — Let a delay repeat a change in tone

Send a changing note into a delay and follow the detail that repeats. Make enough room around the source to hear the echo’s color.

<span aria-hidden="true">👂</span> **Listen.** Play a recording of a dry pluck several times in a row. Notice what makes each repeat seem connected to the original onset.

<span aria-hidden="true">🧰</span> **Set up.** Use the 137 strike on G5 with a gate long enough to hear the early decay. At 96 BPM set the delay to a short synced repeat and low feedback. Put moderate DEL on a single trig and leave the following bar empty.

On another copy lower A LEV before recording the trig and its repeats.

<span aria-hidden="true">🎛️</span> **Experiment.** Record the two wet takes and compare at equal level. Then alter the delay’s filter settings while keeping the bright source and repeat timing fixed. Decide which version gives the clearest contrast between the first hit and the decaying background.

<span aria-hidden="true">🎵</span> **Use it.** Put one affected strike between slow chord entrances. Leave space for its last audible repeat.

## 159 — Make several rates read as one atmosphere

Let several slow changes run at different rates. Balance them so they feel like one environment with independent motion inside it.

<span aria-hidden="true">👂</span> **Listen.** In a repeated chord from 153, mark when brightness, position and chord onset coincide.

<span aria-hidden="true">🧰</span> **Set up.** On a copy preserve LFO speeds 8 and 13 and assign LFO 3 to A LEV with a sine wave at SPD 5, the same tempo-relative multiplier and FREE mode. Use A LEV near 35 so the added depth can move both ways around the base setting.

Start depth near +6. Hold through at least two full cycles of the slowest movement.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare with all three speeds at 8 and all modes in TRIG for a repeated-gate version. Compare the largest recognizable peak in each take.

<span aria-hidden="true">🎵</span> **Use it.** Use drift in the background and a predictable peak to announce the last foreground entrance. Record the three destinations and measured cycle lengths.

## 160 — Move attention between foreground and atmosphere

Move the listener’s attention from a foreground sound to the background and back. Use an audible change in space or level to mark the handoff.

<span aria-hidden="true">👂</span> **Listen.** Use one recording from each of 154 and 158. Name the moment when an arrival takes attention away from the held sound.

<span aria-hidden="true">🧰</span> **Set up.** At 80 BPM use an eight-bar form. Start the centered anchor, introduce moving haze in bar 2, and place a single metallic foreground event in bars 4 and 6. Make the first hit dry and use the delay version on the second. Start clearing the background in bar 7.

<span aria-hidden="true">🎛️</span> **Experiment.** Make another pass with the order of the two foreground treatments reversed. Level match each initial strike where possible and ask which event felt farther away.

<span aria-hidden="true">🎵</span> **Use it.** Record the arrangement and a mono fold-down. Identify one transition carried by lateral position and one heard in both versions.

## Make a moving background that gives up the foreground

Start with a centered low note and a brighter moving pad. Put a cutoff LFO on one layer and pan or level movement on another. After four bars, interrupt the upper layer briefly, then send the next bright hit into delay.

Bring one foreground sound near by changing level or reverb before widening it. Record stereo and mono passes. An entrance and a distance change should still be audible when folded to mono, even if the width is gone.

### Check your result

**At the instrument.** Compare the same foreground cue in stereo and mono. Name the movement that survives mono. If distance depends entirely on pan, rebuild one pass with level or reverb changes.

<span aria-hidden="true">🎵</span> **In the music.** Let the background move while one foreground sound stays easy to follow. Bring the background forward once without obscuring the entrance of the lead sound.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Put a lead above the new balance. Bring the haze forward once and check whether the lead’s next entrance remains clear.

**Chapter assignment.** Deliver the atmosphere in stereo and mono with a timeline of foreground and background cues. Include one matched comparison that separates a position cue from an apparent-distance cue.
