# Chapter 23 — Generative synthesis

Make a bass pattern whose first note comes back every time and whose reply can change. Then try layers with different lengths and listen for the moment their starting points meet again. Record two passes and see if you can hear the same anchor in both.

## Make a bass phrase that changes its answer

Load the [clean-tail bass from exercise 081](ii-instruments-pilot.md#081--fm-bass-with-a-clean-tail).

- **Sequencer.** Set **LENGTH 16**. Put **A3** on trig **1**, **C4** on **7**, and **E4** on **12**.
- **TRIG 1.** Hold each trig to set **PROB**. Use **100%** on **1**, **35%** on **7**, and **65%** on **12**.

Let the pattern play eight times. Tap along with the first note.

**What the controls do.** **TRIG 1 · PROB** is the chance that a trig fires on each pass. **100%** fires every time when there’s no condition blocking it. **35%** can miss or play several times in a row. Use a **COND** such as **1:2** when the hit needs a scheduled cycle.

<span aria-hidden="true">🎵</span> **Where it fits.** The first note gives the listener a reliable downbeat while the replies come and go. Use the same trick on a mallet or hat part when you want variation without losing the pulse.

### Loop while you tweak

**102 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1 | A3 | 1/8 |
| 7 | C4 | 1/8 |
| 12 | E4 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Which events can you count on in eight passes? Use the three PROB settings in the recipe, then tap step 1 and count passes where each reply occurs.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The A3 should return every pass. The two replies can appear or drop out. Eight passes can show variation, though the counts need more time to approximate the programmed percentages.</p>
</details>

[Try the full comparison in 177](#177--give-chance-a-fixed-anchor) · [Go to the final build](#make-two-takes-of-a-groove-that-can-vary-on-its-own)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [browser rhythm lab](../labs.html) to sketch event spacing, then program the hardware.

Work at 96 BPM unless stated. A cycle in the following exercises starts when the sequencer begins at step 1. [Elektron manual, pattern timing and trig conditions](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## 177 — Give chance a fixed anchor

Keep a reliable accent while another layer happens only on some cycles. The fixed pulse should make the changing part easier to follow.

<span aria-hidden="true">👂</span> **Listen.** Tap along with an unconditional downbeat and hear how optional replies change the space afterward.

<span aria-hidden="true">🧰</span> **Set up.** Use the [clean-tail bass](ii-instruments-pilot.md#081--fm-bass-with-a-clean-tail) at A3 on step 1 with PROB 100%. Add C4 and E4 on steps 7 and 12 with PROB 35% and 65% and unrestricted conditions. Use short gates.

<span aria-hidden="true">🎛️</span> **Experiment.** Log eight loops with the track playing on its own. Set both reply probabilities to 100% and compare the repeated phrase. Use the log to describe variety without expecting an exact randomized order.

<span aria-hidden="true">🎵</span> **Use it.** Keep one reply optional and use its absence to leave room for another instrument.

## 178 — Alternate deterministic replies

Use trig conditions to alternate between two replies. Listen for a pattern that changes predictably each time it comes around.

<span aria-hidden="true">👂</span> **Listen.** Tap the first note of the loop from 177. Keep tapping through two passes and listen for which events could mark the start or end of the longer phrase.

<span aria-hidden="true">🧰</span> **Set up.** Use the same notes and steps. Set both reply probabilities to 100% and put 1:2 on step 7 and 2:2 on step 12. Start from a stopped pattern, and record at least four complete loops.

<span aria-hidden="true">🎛️</span> **Experiment.** Move the second reply to step 7 on a second track so the rhythms match while pitch alternates. Compare rhythmic and melodic changes independently.

<span aria-hidden="true">🎵</span> **Use it.** Let the two-loop phrase sit under a longer held tone. Keep the fixed accent audible.

## 179 — Change when cycles realign

Patterns with different lengths eventually share an onset again. Listen for that return and count how many steps it takes.

<span aria-hidden="true">👂</span> **Listen.** Tap a 16-step pulse while repeating a shorter rhythm. Note where a once-familiar accent moves.

<span aria-hidden="true">🧰</span> **Set up.** Use per-track length with equal scale and a master length long enough for the comparison. Keep the bass track at length 16 and set the second track to 12. Use a wood hit on steps 1 and 8 of that shorter track. Start both together.

<span aria-hidden="true">🎛️</span> **Experiment.** Predict the first shared cycle start after playback begins, then verify by recording at least 48 steps. Compare a copy with both lengths at 16. For the comparison set master length to 48 or longer so a master restart does not arrive early.

<span aria-hidden="true">🎵</span> **Use it.** Put a quiet answer on the shorter track and reserve its most conspicuous return for the first realignment.

## 180 — Hear the effect of one displaced onset

Move just one hit off its expected place. Hear how that small displacement changes the feel of an otherwise steady pattern.

<span aria-hidden="true">👂</span> **Listen.** Sketch a distributed rhythm in the lab. Compare its spacing to the same number of hits collected at one end of the bar.

<span aria-hidden="true">🧰</span> **Set up.** Use a bright short patch at G5. At 16 steps place hits on 1, 4, 7, 10 and 13. Use equal gate and velocity. Copy the pattern and move the step 10 hit to step 11.

<span aria-hidden="true">🎛️</span> **Experiment.** Record against an unvarying quarter-note bass and compare the gaps with and without the displaced hit. Move only that hit in a third version.

<span aria-hidden="true">🎵</span> **Use it.** Choose the spacing that leaves one useful pause for a slower layer. Keep the number of events constant.

## 181 — Randomize color while fixing the rhythm

Vary the sound of a hit while keeping its placement steady. The pulse should stay recognizable even when successive trigs have different colors.

<span aria-hidden="true">👂</span> **Listen.** Hear whether the listener can keep time when three strikes of the same pitch have noticeably different brightness.

<span aria-hidden="true">🧰</span> **Set up.** Use [139](18-material-sounds.md#139--put-weight-into-a-stone-knock) on four evenly spaced steps. Assign a random LFO to A LEV in HOLD mode with depth near +8 and tempo-relative SPD 24 and MULT ×4 so there is time for the free-running LFO to change between hits.

Keep all trigs unconditional. Use a midrange base value so modulation has room in both directions.

<span aria-hidden="true">🎛️</span> **Experiment.** Record the held random voice and a copy with depth zero. If values change too little, increase speed, then compare with a deeper setting. Check whether every beat remains clearly audible.

<span aria-hidden="true">🎵</span> **Use it.** Put one short stable sound against this varying layer so the groove has a recognizable anchor.

## 182 — Add a variation by hand

Keep one variation available to trigger by hand. Bring it in when it helps the phrase and compare it with the repeating version.

<span aria-hidden="true">👂</span> **Listen.** Learn the repeating phrase from 178 so you can recognize when a manual action changes it.

<span aria-hidden="true">🧰</span> **Set up.** Use both replies from that exercise, plus a one-beat accent on a third track from [117](15-fm-tone-percussion.md#117--add-a-hard-stick-like-transient). Set the accent’s condition to FILL.

Record four loops without activating FILL, then a pass with the accent enabled for one loop.

<span aria-hidden="true">🎛️</span> **Experiment.** Hear the fill on an odd cycle and an even cycle. Note how the fixed accents and different replies affect its prominence.

<span aria-hidden="true">🎵</span> **Use it.** Use exactly one fill as a section cue and record the loop on which it occurs.

## 183 — Make variation audible on two time scales

Make one change easy to hear within a bar and another clear over several cycles. Give the slow change enough time to emerge.

<span aria-hidden="true">👂</span> **Listen.** Compare 179’s moving alignment and 181’s changing color. Hear which change can be recognized within a single loop.

<span aria-hidden="true">🧰</span> **Set up.** Use the 16-step anchor and 12-step reply from 179. Apply 181’s shallow color modulation to the reply only. Keep its playback level below the anchor.

<span aria-hidden="true">🎛️</span> **Experiment.** Record a version with the same cycle lengths and no LFO, then one with LFO and both lengths 16. Compare each pass against the version with both mechanisms.

<span aria-hidden="true">🎵</span> **Use it.** Introduce one mechanism first and the second later. End on a shared cycle start with the anchor exposed.

## 184 — Document a generative performance

Record two runs of the same generative pattern. List the events that recur reliably and the ones that can differ from take to take.

<span aria-hidden="true">👂</span> **Listen.** Identify one event that repeats on schedule and one that can change between recordings of 183.

<span aria-hidden="true">🧰</span> **Set up.** Record at least 48 steps with different lengths from 179, the optional reply from 177 and the manual accent from 182. Use separate tracks for these roles. Make a table of clock settings, trig conditions and probability.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat from the same stopped state. Verify scheduled events against your table, then note the optional events you actually heard in both takes.

<span aria-hidden="true">🎵</span> **Use it.** Mark the moment when you would transition to a new section in each take. Arrange the performance so that the transition still works if every optional event is absent.

## Make two takes of a groove that can vary on its own

Start with a reliable **A3** downbeat and two alternating replies. Give a second track a different length and count when the two first steps meet. Add a probable hit, then use a condition or a manual fill for a different kind of variation.

On one layer vary color while keeping its trigs fixed. Place one hit slightly off the grid only if the change has a musical job. Record two passes, mark the point you can find in both and identify what changed between them.

### Check your result

**At the instrument.** Restart and count the cycles until your two anchors meet again. If the point changes from take to take, check which conditions are deterministic and which use chance.

<span aria-hidden="true">🎵</span> **In the music.** Compare two performances by ear. There should be one predictable point you can identify in both and one reply that differs.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Use the same idea on a hat or mallet track. Give one entrance a dependable trig and check twice that you can find the beat when the replies change.

**Chapter assignment.** Deliver two recordings and the settings table. Identify the fixed anchor, cycle realignment, optional event and manual cue.
