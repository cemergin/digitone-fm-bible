# Chapter 7 — Parameter locks and performance

Make individual sequencer steps change brightness, switch presets or reshape a note already sounding. Compare parameter locks with live knob moves, then perform a pattern with both programmed accents and one change you make by hand.

## Put a bright accent on one bass step

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 2.00**.
- **SYN 2.** Set **A LEV 32**.
- **Sequencer.** On a 16-step pattern, put **A3** on trigs **1, 5, 9, 13**. In grid recording, hold trig **9** and turn **SYN 2 · knob D** to **49**.

Press **[PLAY]** and listen for the brighter note on beat three.

**What the controls do.** A **parameter lock** is a value stored on a single step. In grid recording, hold trig 9 while turning **A LEV** to give that hit its own setting. Turn the same knob with no trig held to change the track’s default. The locked step keeps its stored value.

<span aria-hidden="true">🎵</span> **Where it fits.** A parameter lock gives beat three extra edge without changing the other notes. Move the accent to an offbeat when you want the bass to answer the drum pulse.

### Loop while you tweak

**114 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 5, 9, 13 | A3 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Which hit will keep its bite as you lower the track’s A LEV? Leave the A LEV 49 lock on trig 9 and turn A LEV down with no trig held.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>Trig 9 should keep its programmed value. If all hits move together, enter grid recording and check the lock on trig 9.</p>
</details>

[Try the full comparison in 049](#049--give-one-step-its-own-brightness) · [Go to the final build](#perform-a-pattern-with-programmed-and-live-accents)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Start from the [Chapter 1 patch](01-fm-fundamentals.md#shared-starting-patch) on a spare pattern.

Unless stated otherwise, use ALGO 2 at X, A RATIO 2.00, A LEV 32, A ATK 0, A DEC 23, A END 4 and ATRG ON. Use A3 at fixed velocity and 100 BPM.

In grid recording, hold a trig while turning the control to give that step its own value. [Elektron manual, pp. 50–56](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=50)

## 049 — Give one step its own brightness

A parameter lock stores a setting on an individual step. Give one note extra modulation and hear how it marks the beat.

<span aria-hidden="true">👂</span> **Listen.** Count **one, two, three, four** against a one-bar, 16-step pattern at **100 BPM** and **1X** speed. Steps **1, 5, 9 and 13** fall on those four beats. The goal is for beat three to stand out while you keep tapping the same pulse.

<span aria-hidden="true">🧰</span> **Set up.** Build the plain loop first.

1. Press **[RECORD]** for grid recording. On a spare 16-step pattern, use **TRIG 1** to set **NOTE A3**, **VEL 80** and **LEN 1/8** as your track defaults. Add note trigs at **1, 5, 9 and 13**. Play one pass with **SYN 2 · D · A LEV 32** on the track.
2. Stay in grid recording. Open **SYN 2**. Hold trig **9**, turn knob **D** to **49**, then release the trig.
3. Press **[PLAY]**. Hold trig **9** briefly to check it shows **49** with the locked parameter highlighted. Release the trig to see the track value **32**.

<span aria-hidden="true">👂</span> **Listen for.** Step 9 should sound brighter than its neighbors at the same pitch and velocity. If every step changes, restore the track value to **32** and set **49** again while holding only trig **9**. If the difference is hard to hear, mute the backing parts and compare the four notes alone.

<span aria-hidden="true">🎛️</span> **Experiment.** Turn the track value of A LEV to 20 without holding a trig. Compare step 9 with the others. Hold step 9 and press the A LEV encoder to remove only that lock, then restore the original track value.

<span aria-hidden="true">🎵</span> **Use it.** Put the brighter accent on one offbeat of a short bass pattern. Use the lowest useful locked value and note which step carries it.

## 050 — Change a held note with a lock trig

A lock trig can change a parameter without starting a new note. Use one inside a held sound to create a timed change in color.

<span aria-hidden="true">👂</span> **Listen.** Hear a whole note with steady brightness. Tap the midpoint so you can recognize when a change occurs without another note onset.

<span aria-hidden="true">🧰</span> **Set up.** Use ADSR, high AMP sustain, A LEV 34 and ATRG OFF. On a 16-step track, place a note on step 1 with a length of 14 steps.

Open the MULTI-MODE filter with TYPE at its low-pass endpoint, then place a lock trig on step 9 with [FUNC] + [TRIG]. Lock FLTR FREQ lower on step 9 and keep FLTR ENV at zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare moving the cutoff via the lock trig with replacing step 9 with a second note trig carrying the same cutoff. Hear the extra attack in the second version.

If the cutoff move feels too sharp, use a less extreme value or add a second lock trig between steps 9 and 14.

<span aria-hidden="true">🎵</span> **Use it.** Place an opening or closing movement in a long tone underneath a short bass answer. Leave a gap where the movement can be heard clearly.

## 051 — Switch timbre with a preset lock

A preset lock lets one trig call up a different sound. Use it to make a reply while the surrounding notes use the main patch.

<span aria-hidden="true">👂</span> **Listen.** Play the same note on the bass and mallet patches. Listen for how long you can still hum the pitch after each hit. This gives you a quick way to tell the two presets apart once they share a track. [Bass](ii-instruments-pilot.md#081--fm-bass-with-a-clean-tail) · [Mallet](ii-instruments-pilot.md#073--wooden-mallet)

<span aria-hidden="true">🧰</span> **Set up.** Save your two original patches and add both to the project’s preset pool. Load the bass on the track. Place equal notes on steps 1, 5, 9 and 13.

In grid recording, hold step 13 and turn LEVEL/DATA to choose the mallet from the pool. Use a shared note in the two patches’ practical range, such as C4. [Elektron manual, preset pool and locks, pp. 29–30 and 50–51](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=50)

<span aria-hidden="true">🎛️</span> **Experiment.** Level-match the two presets by ear. Swap which trig uses the mallet while leaving the rhythm fixed. Compare with a version using only an A DEC parameter lock on the bass patch.

<span aria-hidden="true">🎵</span> **Use it.** Make a single-track motif with a bass foundation and two mallet replies. Save a screenshot or written list showing the two pool presets and the positions that use each.

## 052 — Make a repeatable variation over two cycles

Trig conditions let a sound appear on selected passes through a pattern. Make an audible change that returns on a predictable cycle.

<span aria-hidden="true">👂</span> **Listen.** Play a two-bar phrase with a stable anchor, then imagine one short answer that occurs only on the second repeat.

<span aria-hidden="true">🧰</span> **Set up.** On a 16-step track place unconditional notes on steps 1 and 9. Add a short note on step 13 with COND 2:2 and an A LEV lock of 50. Keep all note trigs at their normal probability for this test. Listen over four cycles and mark when the answer plays.

<span aria-hidden="true">🎛️</span> **Experiment.** Switch the step to 1:2. Compare the first four cycles again after stopping and restarting. Then remove the condition and use the TRIG page probability control at about 50% on that step.

Observe the difference between a repeatable cycle and a chance event over several loops.

<span aria-hidden="true">🎵</span> **Use it.** Keep a predictable variation for a section break. Add a separate chance note only where its presence or absence leaves the next bar readable.

## 053 — Place a timbre event slightly off the grid

Microtiming can move a timbre change a little ahead of or behind the grid. Compare whether it feels like anticipation or a late accent.

<span aria-hidden="true">👂</span> **Listen.** Tap the beat over the loop from 049. Notice whether the bright note lands under one of your taps or between them. Keep tapping while you move the accent.

<span aria-hidden="true">🧰</span> **Set up.** At step 9, keep the A LEV lock and adjust the note trig’s micro timing slightly later using the trig held with the right arrow. Record with timing centered, a small positive displacement, and the matching negative displacement. Write down the display values.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat with A LEV at the track value to hear timing alone. Restore the lock and compare which placement emphasizes the accent. Keep onset spacing large enough to avoid confusion with neighboring hits.

<span aria-hidden="true">🎵</span> **Use it.** Put the brighter reply just ahead of or behind the beat in a two-track pattern. Keep the anchor on the grid and document the offset you used.

## 054 — Record a knob move and compare it with a live take

Record a knob move into the sequencer and perform the same movement by hand. Listen for what becomes more repeatable.

<span aria-hidden="true">👂</span> **Listen.** Listen to your held phrase from 050 and notice where an adjustable sweep might make the sound feel less static.

<span aria-hidden="true">🧰</span> **Set up.** Duplicate the pattern. Enter live recording with [RECORD] held and [PLAY], then turn the low-pass FREQ knob over one bar. Exit recording and play the loop. In the grid, inspect which steps received locks. Use a spare pattern so unplanned recording can be discarded.

<span aria-hidden="true">🎛️</span> **Experiment.** On a second duplicate, replay the same approximate move by hand with live recording disabled. Compare the timing and repeatability. If the recorded move jumps too far between steps, re-record more gradually or adjust the most audible locks by hand.

<span aria-hidden="true">🎵</span> **Use it.** Keep the recorded contour as a repeatable verse movement. Perform the larger live version once as a transition into another pattern.

## 055 — Carry a tweak between patterns

Give two patterns a shared starting point so a tweak feels like part of the transition. Listen for an unintended jump when the pattern changes.

<span aria-hidden="true">👂</span> **Listen.** Listen to two patterns that use related sounds. Note whether a simple cutoff change should reset at the boundary or carry into the next pattern.

<span aria-hidden="true">🧰</span> **Set up.** Use two copied patterns with the same original kit and a slightly different pitch sequence. Keep their tone controls free of locks for this comparison.

In Perform Kit mode, enabled with [FUNC] + [PRESET/KIT], turn FREQ to a darker value on pattern A, then switch to pattern B. Check the flashing P indicator and compare the carried tone.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore the current pattern’s kit with [PRESET/KIT] + [NO]. Disable Perform Kit mode and cross the same boundary again without saving the previous changes to the kit. Write down which controls followed the pattern and which behavior you heard.

<span aria-hidden="true">🎵</span> **Use it.** Perform four alternating passes of the two patterns. Carry one change across the first transition, then use a deliberate reset to mark the final return.

## 056 — Perform a pattern with fixed and live accents

Combine a repeatable programmed accent with a change you make live. The listener should be able to follow the pattern through both versions.

<span aria-hidden="true">👂</span> **Listen.** Choose one lock from 049, a version of the two-cycle answer from 052 and a hand move from 054. Hear all three in isolation and decide which should remain most prominent.

<span aria-hidden="true">🧰</span> **Set up.** At 100 BPM build a four-bar performance with a fixed track, a briefer answer and one live filter control. Use at least one note-level lock and write down its step. Leave the last bar free of planned changes until you rehearse.

<span aria-hidden="true">🎛️</span> **Experiment.** Record the pattern once with the knob untouched and once with the live move. Compare the section boundary with and without that added gesture. Reduce the number of competing locks if the difference is hard to hear.

<span aria-hidden="true">🎵</span> **Use it.** Give a second performer only the pattern and a short cue sheet. Ask them to repeat the piece, including where to start the live move and where to return to the saved sound.

## Perform a pattern with programmed and live accents

Build the four-hit loop from **049**. Give one note an **A LEV** lock and use a preset lock on a reply. On a long note, add a lock trig to move the filter without a new attack. Microtime one change and use a trig condition so a reply returns every second pass.

Record an eight-bar take with one hand-performed knob move. Switch patterns while keeping one sound or accent recognizable. Replay the sequence without touching the controls and mark which changes are stored in the pattern.

### Check your result

**At the instrument.** Stop and restart the pattern. The locked accent should repeat in the same place. A hand movement should only recur if you perform or record it again. If a lock is missing, hold that trig and check the stored value.

<span aria-hidden="true">🎵</span> **In the music.** Play a take with one planned live move. Keep the fixed pulse easy to follow while the live accent marks the phrase.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Move the lock to a step between beats and make one hand-played change on a later pass. On replay, listen for the programmed accent to return in the same place.

**Chapter assignment.** Submit the two takes and a marked step grid. Identify the parameters stored on the pattern, the preset assigned to a single step and the control that was changed by hand.
