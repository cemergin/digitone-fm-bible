# Chapter 19 — Machines and mechanical gestures

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start with [the Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch), then complete [145, A mechanical gesture](iii-experimental-pilot.md#145--a-mechanical-gesture). Sketch what moves, what clicks into place and what keeps ringing. [Ben Burtt interview on designing sound for *WALL·E*](https://editorial.rottentomatoes.com/article/exclusive-ben-burtts-walle-sound-masterclass/)

## 146 — Accelerate a pulse while holding pitch

**Listen.** Follow the repeated pulse in 145. Tap its rate separately from the pitch of the base tone.

**Reconstruct.** Copy 145 on MIDI 48. Set RATIO A 2.00, A LEV 44 and an AMP gate covering most of a bar. Use a triangle LFO in TRIG mode on SYN 4 A ratio offset, with shallow positive depth. At tempo-relative MULT ×4, try SPD 12, 24 and 36 on three evenly spaced long trigs.

**Experiment.** Play the locks backward and compare the implied motion. Record a third take with only DEP rising. Describe how much motion remains without faster cycling.

**Apply.** Arrange a steady four-beat pulse followed by a distinct start-up using only the speed changes.

## 147 — Put weight behind a mechanical latch

**Listen.** Close a metal or plastic latch gently and listen for the initial click and the object behind it settling.

**Reconstruct.** Put the [stick-like transient](15-fm-tone-percussion.md#117--add-a-hard-stick-like-transient) on track 1 at MIDI 72. On track 2 use MIDI 38, A ratio 2.00, LEV 23, DEC 15, END 0, ATRG ON and AMP DEC 25 with SUS 0. Trigger both layers together and reduce track 2 until the click is distinct.

**Experiment.** Delay the low hit by the smallest positive microtiming increment. Compare simultaneous and delayed versions. Increase the delay to find where the object seems to perform two actions.

**Apply.** Use both versions at the end of different machine cycles. Give the looser latch one empty step after the strike.

## 148 — Make a servo overshoot and settle

**Listen.** Compare a fixed pitch and a quick movement that briefly passes its eventual resting pitch. Mark where your ear hears the destination.

**Reconstruct.** At MIDI 52 use A ratio 2.00, LEV 28 and ATRG OFF. Sequence steps 1, 2 and 4 with MIDI notes 52, 57 and 55 at 112 BPM. Let each gate run until just before the next onset. Keep the final gate longer and set AMP ATK fast enough to hear the steps.

**Experiment.** Replace the middle note with 55 and keep all timing. Compare the direction of the two gestures. If the stepped sound is too obvious, shorten the middle gate and use a slightly slower AMP attack on step 4.

**Apply.** Put the gesture on a fill that feels like an arm correcting its position. Keep the arrival time identical in both versions.

## 149 — Let a misfire disturb a loop

**Listen.** Repeat 146 at a fixed speed. Identify the moment when the steady mechanical pulse starts to feel predictable.

**Reconstruct.** At 100 BPM use a 16-step pattern with the pulse on steps 1, 5, 9 and 13. Lock step 13 to A LEV 56 and a shorter note length, then set its trig condition to 2:4. Add a quieter unconditional normal pulse on another track at that position if you want the beat to remain audible every loop.

**Experiment.** Run four complete loops twice. Compare with the accent every time. Check whether the recurring disturbance is recognizable without counting along.

**Apply.** Use the misfire as a cue for the first entry of a second machine track. Leave the timing of the fixed pulse alone.

## 150 — Separate a motor from its room

**Listen.** Play a dry motor gesture from 146. Identify the part of its sound that should stop when the mechanism stops.

**Reconstruct.** Program two long motor notes and leave a bar empty afterward. Record dry, then set moderate AMP REV send and repeat with the same gates. Use a reverb decay short enough that the gap still ends in near silence. Capture the whole tail.

**Experiment.** Put a shorter gate on the last note but preserve the send. Compare the audible motor cutoff with the end of the room response.

**Apply.** Put a dry latch on the next bar after the room has decayed. Try moving the latch earlier and choose the placement that suggests the clearest relationship between the two actions.

## 151 — Give a mechanical voice two inflections

**Listen.** In Burtt’s discussion of *WALL·E*, pick an example where a sound has a mechanical source and still suggests a reaction. Describe the contour that gives it expression. [Interview](https://editorial.rottentomatoes.com/article/exclusive-ben-burtts-walle-sound-masterclass/)

**Reconstruct.** Use the patch from 148. At 100 BPM use a rising interval 55 to 60 and a falling interval 60 to 55, each with the same short first gate and long second gate. Add a SYN 2 A LEV lock of 40 on each arrival, with the preceding value at 28.

**Experiment.** Compare with that brighter lock moved to the first note. Play the pair for someone and ask which sound feels more hesitant. Keep the two takes at similar level.

**Apply.** Use the falling and rising inflections as answers to two mechanical gestures. Save the same sound preset for both reactions.

## 152 — Compose a single machine cycle

**Listen.** Compare the latch, motor and servo in isolation. Label the one feature that makes each easy to identify.

**Reconstruct.** At 100 BPM sequence a four-bar cycle. Use 147 near the start, 146 for motion and 148 to settle. Leave at least one beat of silence at the end. Record the components and their combined pattern.

**Experiment.** Keep the overall timing and swap the latch and servo. Ask whether the implied action still has a clear beginning and end. Preserve both versions and note which timing cues changed.

**Apply.** Make a second cycle with one misfire from 149 and an altered reaction from 151. Use reverb only where it helps identify which actions share a space.

**Chapter assignment.** Deliver the two machine cycles with a cue sheet identifying each layer and its onset. Explain which timing edit most changed the implied action.
