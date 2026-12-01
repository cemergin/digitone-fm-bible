# Chapter 19 — Machines and mechanical gestures

Make a motor gather speed, a latch close and a servo settle into position. Use rhythm and pitch to suggest each action, then listen for when a timing change makes the same sound feel like a different movement. Combine three related timbres into a machine cycle.

## Make a motor accelerate into a cue

Load the [mechanical gesture from exercise 145](iii-experimental-pilot.md#145--a-mechanical-gesture).

- **SYN 1.** Set **RATIO A 2.00**. On **SYN 2**, set **A LEV 44**.
- **MOD.** Keep the triangle LFO on **SYN 4 · A RATIO OFFSET**. Set **MODE TRIG · MULT ×4** and keep the depth shallow.

Hold **C4** at **SPD 12**, then replay at **36**. Listen for a faster pulse on the same note.

**What the controls do.** **MODE TRIG** restarts the LFO when you play a note. At the same **MULT**, raising **SPD** from 12 to 36 runs that cycle faster. Here **DEST** moves A’s ratio, so small **DEP** gives moving overtones while the carrier’s ratio stays put.

<span aria-hidden="true">🎵</span> **Where it fits.** The pulse speeds up but the note stays in place. Put the faster version just before a transition to suggest a machine getting up to speed.

### Loop while you tweak

**94 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 17 | C4 | 1/2 |

<span aria-hidden="true">🎛️</span> **Try it.** Will the faster LFO make the cue sound higher or make the pulse repeat faster? Compare SPD 12 and 36 and hum the underlying note as you count pulses.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>More pulses should fit into the second held note at 36. The underlying carrier pitch should remain recognizable. If each pulse seems like a large pitch sweep, lower the LFO depth.</p>
</details>

[Try the full comparison in 146](#146--accelerate-a-pulse-while-holding-pitch) · [Go to the final build](#make-a-machine-start-move-misfire-and-stop)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start with [the Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch), then complete [145, A mechanical gesture](iii-experimental-pilot.md#145--a-mechanical-gesture).

Sketch what moves, what clicks into place and what keeps ringing. [Ben Burtt interview on designing sound for *WALL·E*](https://editorial.rottentomatoes.com/article/exclusive-ben-burtts-walle-sound-masterclass/)

## 146 — Accelerate a pulse while holding pitch

Speed up the pulse without transposing the note. The faster repetition should suggest acceleration even though the underlying pitch stays fixed.

<span aria-hidden="true">👂</span> **Listen.** Hold the motor note and tap along with its repeated pulse. Hum the pitch underneath. Keep those two jobs separate when you compare speeds.

<span aria-hidden="true">🧰</span> **Set up.** Copy 145 on C4. Set RATIO A 2.00, A LEV 44 and an AMP gate covering most of a bar. Use a triangle LFO in TRIG mode on SYN 4 A ratio offset, with shallow positive depth. At tempo-relative MULT ×4, try SPD 12, 24 and 36 on three evenly spaced long trigs.

<span aria-hidden="true">🎛️</span> **Experiment.** Play the locks backward and compare the implied motion. Record a third take with only DEP rising. Describe how much motion remains without faster cycling.

<span aria-hidden="true">🎵</span> **Use it.** Arrange a steady four-beat pulse followed by a distinct start-up using only the speed changes.

## 147 — Put weight behind a mechanical latch

A short click can suggest a latch, and a lower hit gives it weight. Compare both layers together and decide how far apart they can be.

<span aria-hidden="true">👂</span> **Listen.** Close a metal or plastic latch gently and listen for the initial click and the object behind it settling.

<span aria-hidden="true">🧰</span> **Set up.** Put the [stick-like transient](15-fm-tone-percussion.md#117--add-a-hard-stick-like-transient) on track 1 at C6. On track 2 use D3, A ratio 2.00, LEV 23, DEC 15, END 0, ATRG ON and AMP DEC 25 with SUS 0.

Trigger both layers together and reduce track 2 until the click is distinct.

<span aria-hidden="true">🎛️</span> **Experiment.** Delay the low hit by the smallest positive microtiming increment. Compare simultaneous and delayed versions. Increase the delay to find where the object seems to perform two actions.

<span aria-hidden="true">🎵</span> **Use it.** Use both versions at the end of different machine cycles. Give the looser latch one empty step after the strike.

## 148 — Make a servo overshoot and settle

Let a pitch move briefly past its destination before settling. The overshoot should make the servo feel like it has momentum.

<span aria-hidden="true">👂</span> **Listen.** Compare a fixed pitch and a quick movement that briefly passes its eventual resting pitch. Mark where your ear hears the destination.

<span aria-hidden="true">🧰</span> **Set up.** At E4 use A ratio 2.00, LEV 28 and ATRG OFF. Sequence steps 1, 2 and 4 with E4, A4 and G4 at 112 BPM. Let each gate run until just before the next onset. Keep the final gate longer and set AMP ATK fast enough to hear the steps.

<span aria-hidden="true">🎛️</span> **Experiment.** Replace the middle **A4** with **G4** and keep all timing. Compare the original overshoot with the version that reaches G4 directly. If the stepped sound is too obvious, shorten the middle gate and use a slightly slower AMP attack on step 4.

<span aria-hidden="true">🎵</span> **Use it.** Put the gesture on a fill that feels like an arm correcting its position. Keep the arrival time identical in both versions.

## 149 — Let a misfire disturb a loop

Make a repeated action predictable, then introduce one misfire. Keep enough of the original shape for the broken event to sound related.

<span aria-hidden="true">👂</span> **Listen.** Repeat 146 at a fixed speed. Identify the moment when the steady mechanical pulse starts to feel predictable.

<span aria-hidden="true">🧰</span> **Set up.** At 100 BPM use a 16-step pattern with the pulse on steps 1, 5, 9 and 13. Lock step 13 to A LEV 56 and a shorter note length, then set its trig condition to 2:4.

Add a quieter unconditional normal pulse on another track at that position if you want the beat to remain audible every loop.

<span aria-hidden="true">🎛️</span> **Experiment.** Run four complete loops twice. Compare with the accent every time. Check whether the recurring disturbance is recognizable without counting along.

<span aria-hidden="true">🎵</span> **Use it.** Use the misfire as a cue for the first entry of a second machine track. Leave the timing of the fixed pulse alone.

## 150 — Separate a motor from its room

Keep the motor itself identifiable as you add room sound. Compare a source that stays close with the same source pushed back in space.

<span aria-hidden="true">👂</span> **Listen.** Play the dry motor from 146. Imagine cutting its power. Decide which part should stop first and whether any ring should remain after it stops.

<span aria-hidden="true">🧰</span> **Set up.** Program two long motor notes and leave a bar empty afterward. Record dry, then set moderate FX REV send and repeat with the same gates. Use a reverb decay short enough that the gap still ends in near silence. Capture the whole tail.

<span aria-hidden="true">🎛️</span> **Experiment.** Put a shorter gate on the last note but preserve the send. Compare the audible motor cutoff with the end of the room response.

<span aria-hidden="true">🎵</span> **Use it.** Put a dry latch on the next bar after the room has decayed. Try moving the latch earlier and choose the placement that suggests the clearest relationship between the two actions.

## 151 — Give a mechanical voice two inflections

Give one mechanical sound two expressive contours. Listen for the pitch movement that makes one version feel like a different reaction.

<span aria-hidden="true">👂</span> **Listen.** Compare two bends from the same mechanical patch. Listen for the change in contour that makes the second sound feel like a reaction.

<span aria-hidden="true">🧰</span> **Set up.** Use the patch from 148. At 100 BPM play **G4 → C5** as a rise and **C5 → G4** as a fall. Give each figure a short first note and a long second note. Add a SYN 2 A LEV lock of 40 on each arrival, with the preceding value at 28.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare with that brighter lock moved to the first note. Play the pair for someone and ask which sound feels more hesitant. Keep the two takes at similar level.

<span aria-hidden="true">🎵</span> **Use it.** Use the falling and rising inflections as answers to two mechanical gestures. Save the same sound preset for both reactions.

**Optional references.** [Interview](https://editorial.rottentomatoes.com/article/exclusive-ben-burtts-walle-sound-masterclass/)

## 152 — Compose a single machine cycle

Combine a start, a sustained action and a stop into one machine cycle. Leave gaps so each stage has time to register.

<span aria-hidden="true">👂</span> **Listen.** Compare the latch, motor and servo in isolation. Label the one feature that makes each easy to identify.

<span aria-hidden="true">🧰</span> **Set up.** At 100 BPM sequence a four-bar cycle. Use 147 near the start, 146 for motion and 148 to settle. Leave at least one beat of silence at the end. Record the components and their combined pattern.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep the overall timing and swap the latch and servo. Ask whether the implied action still has a clear beginning and end. Preserve both versions and note which timing cues changed.

<span aria-hidden="true">🎵</span> **Use it.** Make a second cycle with one misfire from 149 and an altered reaction from 151. Use reverb only where it helps identify which actions share a space.

## Make a machine start, move, misfire and stop

Begin with the latch from **147**. Bring in the motor from **145–146** slowly and raise its LFO speed over three hits. Add the servo overshoot from **148** just after the motor is established, then place a single misfire between two regular actions.

Give the motor one room treatment and the latch a drier attack. Use a short expressive rise or fall from **151** as a reply. End by cutting the motion and letting the tail settle. Change a timing gap if two supposed stages sound like one.

### Check your result

**At the instrument.** Play the machine cue twice. Change only the gaps between hits. If you cannot tell which sounds form one action, cluster their onsets before changing their pitches.

<span aria-hidden="true">🎵</span> **In the music.** Listen for a clear start, movement and stop. Remove a detail if you cannot follow all three stages.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Use the faster version to cue a transition in a different pattern. Keep the pitch and place the change where the listener has room to hear the acceleration.

**Chapter assignment.** Deliver the two machine cycles with a cue sheet identifying each layer and its onset. Explain which timing edit most changed the implied action.
