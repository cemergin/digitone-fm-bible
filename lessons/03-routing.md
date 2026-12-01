# Chapter 3 — Parallel and serial routing

An FM Tone algorithm is a map of which operators affect one another and where you can hear the result. Listen at **X** and **Y**, the two places you can pick up sound in that map. Then use **MIX** to turn the same three notes into a call and answer.

## Make a lead that changes color mid-phrase

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Leave **RATIO C** and **RATIO A** at **1.00**. Set **RATIO B 1.00 / 2.00**.
- **SYN 2.** Set **A LEV 26 · B LEV 70**.

Play **A4, C5, E5** at **SYN 1 · MIX −64**. Switch to **+63** and play the same notes as the reply.

**What the controls do.** **MIX −64** is all **X** and **+63** is all **Y**. The knob blends the two signal paths through the middle. It leaves the notes and their ratios where you set them. In **ALGO 2**, the A and B modulation paths run independently.

<span aria-hidden="true">🎵</span> **Where it fits.** X and Y carry independent pairs in ALGO 2. Keep the notes the same and switch paths to make a reply that sounds like a different instrument.

### Loop while you tweak

**100 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 17 | A4 | 1/8 |
| 5, 21 | C5 | 1/8 |
| 9, 25 | E5 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Before switching, decide whether the second phrase will sound like the same voice. At MIX −64 play the first phrase. Move to +63 in the gap after step 9, then go back to −64 after step 25.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The notes are the same in both halves. At −64 you hear X. At +63 you hear Y, whose different operator settings should make it sound like a reply from a second voice. If they sound alike, check both MIX endpoints and B LEV.</p>
</details>

<span aria-hidden="true">🎛️</span> **In the browser.** Select **Parallel pairs**, set **Output mix** to 0 (X), and start the tone. Predict what happens when you move **B2 Modulation depth** from 0 to 2. Return it to 0, switch to **Serial chain**, and repeat at X. Listen for a change in the serial pass and check whether the arrows show a path from B2 to X. [Operator Routing Lab](../routing.html)

[Try the full comparison in 017](#017--follow-two-independent-paths) · [Go to the final build](#build-a-two-part-lead-with-a-routing-change)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Begin with the [Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch).

Use A4 at a fixed velocity, a held gate, and a dry output unless a lesson changes them. The [routing table](../reference/digitone-ii.md#fm-tone-algorithms) follows the diagram on page 107.

In the text below, an arrow between operators means modulation. An output tap sends audio to MIX.

## 017 — Follow two independent paths

Two independent operator pairs can create different timbres within one voice. Listen to each end of MIX before choosing how to blend the results.

<span aria-hidden="true">👂</span> **Listen.** Hear X and Y separately. At the middle setting, listen for the low body and upper layer together.

<span aria-hidden="true">🧰</span> **Set up.** Start with ALGO 2. You’ll record each output on its own.

1. Set C, A and B1 to 1.00. Set B2 to 2.00.
2. Set A LEV 26 and B LEV 70. Keep ATRG and BTRG OFF.
3. Record a note at MIX −64 (X), then at +63 (Y). In your notes, write A → C beside X and B2 → B1 beside Y.

<span aria-hidden="true">🎛️</span> **Experiment.** At X, raise A LEV to 50, then return it to 26. Repeat at Y. Test B LEV in the other direction. This tells you which control will affect each color after you blend them. If Y seems unchanged, compare B LEV 43 and 85, where the B2 level differs substantially.

<span aria-hidden="true">🎵</span> **Use it.** Program eight identical notes. Use X for the first four and Y for the second four. Change only MIX, then give the Y phrase a rest and see how the same patch starts to sound like two parts.

**Optional references.** [Exploring FM Tone, 3:33](https://www.youtube.com/watch?v=Tzsi-p_Inag&t=213s)

## 018 — A modulator that also reaches an output

In some algorithms, an operator can reshape another oscillator and reach an output itself. Solo the taps to hear those two jobs.

<span aria-hidden="true">👂</span> **Listen.** At the Y endpoint of algorithm 1, hear B1 as a tone. At X, listen for the effect B1 has on C. Use the same notes and gain in each comparison.

<span aria-hidden="true">🧰</span> **Set up.** Switch to ALGO 1. Keep C at 1.00, set B1 to 2.00, and leave A LEV at 0. Start B2 at 1.00 and B LEV at 43, where the manual’s graph shows B1 high and B2 near its minimum. At X, toggle B LEV between 0 and 43.

At Y, repeat the toggle. The dotted B1-to-Y tap goes around the B1 envelope, while its modulation path into C goes through the envelope.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep A LEV at zero and raise B LEV from 43 toward 85. Listen at Y as B2 increasingly modulates B1, then return to X and listen to the resulting change in the modulated carrier. Note how the single knob shifts two linked paths at the same time.

<span aria-hidden="true">🎵</span> **Use it.** Put a low held note at X and a short answer at Y on the next trig. Use B1’s octave ratio as part of the answer. Keep the note itself unchanged so the apparent octave comes from routing and ratio.

## 019 — Add modulation to a modulator

A serial chain lets one modulator reshape the next before it reaches the carrier. Change B2 at X and compare how much of that change gets through each routing.

<span aria-hidden="true">👂</span> **Listen.** At X, listen for the stage where changing B2 begins to affect the sound. In the parallel pair it feeds only the Y side. In the chain it can reach X through B1 and A.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 4 and MIX at X. The path runs B2 → B1 → A → C, with an additional B1 tap at Y. Set C and A ratios to 1.00, B1 to 2.00, and B2 to 3.00. Keep A LEV 32, comparable AMP gates and B LEV 0 for the first recording.

On later takes try B LEV 43, 85 and 112. Leave feedback off. These are positions on the B macro rather than independent operator levels.

<span aria-hidden="true">🎛️</span> **Experiment.** Return B LEV to 43, keep A LEV the same, and switch to ALGO 2 at X. Compare it with the ALGO 4 take and listen for which part of the modulation disappears when the A-to-C pair loses its upstream branch. Report any loudness difference alongside the timbre change.

<span aria-hidden="true">🎵</span> **Use it.** Put a simple pair on the first two bars of a held-note phrase. Use the serial patch as a separate preset for the last two bars. Give the more complex sound fewer notes so the spectrum can be heard.

**Optional references.** [Routing walkthrough, 4:30](https://www.youtube.com/watch?v=FilDXbQyhpg&t=270s)

## 020 — Separate the two ends of the B macro

The B LEV knob controls two operators together. At different positions it favors B1, B2 or both, so its effect depends on the algorithm.

<span aria-hidden="true">👂</span> **Listen.** A B LEV near 43 emphasizes B1 while B2 is still low. As you approach 85, B2 rises and B1 falls. Above 85, B2 stays high and B1 comes back. Use those three landmarks to hear the balance change.

<span aria-hidden="true">🧰</span> **Set up.** Set ALGO 4, MIX toward X, A LEV 34 and B1/B2 ratios 2.00/3.00. Use a slow, steady series of held notes. Take readings at B LEV 0, 43, 64, 85 and 127. Keep all other controls as in the starting patch. Write down which steps sound more sharply pitched or more diffuse.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat at Y. This tap hears B1 directly, including any modulation of it by B2. Look for a region where the X color changes more than the Y color. Use the band you hear in the manual’s graph to explain why a larger macro number can reduce part of the modulation.

<span aria-hidden="true">🎵</span> **Use it.** Program three accents in one phrase using three of your readings. Order them by audible brightness in your own recordings. Write down the order, which may differ from the knob values.

**Optional references.** [Elektron manual, p. 109](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=109)

## 021 — Send one envelope to several carriers

One A envelope can reshape several operators at once. Use the MIX endpoints to hear which combinations reach X and Y.

<span aria-hidden="true">👂</span> **Listen.** In algorithm 3, trace A to C, B2 and B1. C and B2 reach X and B1 reaches Y. Listen to how the same envelope changes the two taps.

<span aria-hidden="true">🧰</span> **Set up.** Select ALGO 3. Set C to 1.00, A to 2.00, B1 to 1.00 and B2 to 2.00. Set A LEV 40, ATK 0, DEC 27, END 0 and ATRG ON. Keep feedback at zero and audition X and Y on the same held note. Expect the A envelope to affect both taps.

<span aria-hidden="true">🎛️</span> **Experiment.** Change B2 from 2.00 to 3.00 and compare the two endpoints again. Check which tap gained or lost a direct tone. Then restore B2 and shorten A DEC. On both endpoints the shared modulation changes duration together.

<span aria-hidden="true">🎵</span> **Use it.** Use the patch for a question at X and an answer at Y. Give both the same pitch and envelope so the phrase is recognizable. Listen for the extra direct layer rather than treating the endpoints as two different notes.

**Optional references.** [Elektron manual, p. 107](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=107)

## 022 — Hear a direct tap and an enveloped tap

A solid tap uses the operator envelope to shape the level of that layer. Compare it with a direct tap while AMP stays open.

<span aria-hidden="true">👂</span> **Listen.** On algorithm 8, C’s dotted line goes straight to X and B1’s solid line uses the B envelope at Y. With AMP held open, hear whether the selected tap stays present or fades on its own.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 8, C ratio 1.00, B1 ratio 2.00 and B2 ratio 3.00. Keep HARM, FDBK and A LEV at zero. Set B LEV 43, B ATK 0, B DEC 20, B END 0 and BTRG ON. Hold the same note with full AMP sustain at X and then at Y.

Listen for the C tone that holds at X and the B1 voice that decays at Y.

<span aria-hidden="true">🎛️</span> **Experiment.** Set B END to 18 and try again at Y. Then lengthen B DEC while keeping AMP fixed. If an additional tone appears at X, check the B2 path shown in the diagram and verify that the B macro is still near the B1-dominant region.

<span aria-hidden="true">🎵</span> **Use it.** Put the held color and short color on the same note sequence. Use note-level MIX locks to introduce the short octave as a syncopation rather than writing a second melodic line.

**Optional references.** [Elektron manual, p. 107](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=107)

## 023 — Pick a path from a listening target

Give a sustained chord and a short reply different jobs. Choose the operator paths by how much space each sound leaves for the other.

<span aria-hidden="true">👂</span> **Listen.** Hold a chord and place a short note in its first quiet gap. Listen for the chord to keep supporting the response while the short note gets the foreground.

<span aria-hidden="true">🧰</span> **Set up.** Make a held pair and a bright pluck in ALGO 2. Follow 017 for the routing. Set A to a short triggered envelope at X, and leave B gated at Y with a softer modulation amount. Match the loudness at each endpoint by ear. This is an original two-color arrangement exercise.

<span aria-hidden="true">🎛️</span> **Experiment.** Try the same role split with ALGO 8. In that algorithm C has a direct X route and B1 has an enveloped Y route. Decide whether you now prefer the long color at X or at Y. Make the choice based on the tone each path can hold while the shorter sound decays.

<span aria-hidden="true">🎵</span> **Use it.** Make a two-bar chord and response. For a fair comparison, use the same pitches and rhythm with each algorithm. Record which routing made the short answer easiest to hear at a conservative level.

**Optional references.** [Level 42 recording and second-verse study](../reference/classic-songs.md#level-42--running-in-the-family-1987)

## 024 — Perform a change of foreground

Set up a patch that can put one timbre forward and another behind it. Use MIX during a phrase to make the handoff audible.

<span aria-hidden="true">👂</span> **Listen.** Replay the endpoint takes from 017, 018 and 022 at the same note and roughly the same loudness. Choose two you can identify by ear. Describe the clue for each, such as a short bite or a steady high tone.

<span aria-hidden="true">🧰</span> **Set up.** Save your two-color patch and make a four-bar pattern. Set MIX at the mellow end for bar one, near the middle for bar two, and at the brighter end for bar three. Use the mellow end again for bar four. Keep note velocity fixed during the first pass.

<span aria-hidden="true">🎛️</span> **Experiment.** Record a second pass using a sparse set of MIDI-trigger or sequencer locks to punctuate one bar, then compare it with changing MIX by hand on a held note. Document which behavior you used and where the second color became a new foreground.

<span aria-hidden="true">🎵</span> **Use it.** Use the pattern as an introduction, then bring in the bassline from Chapter 1. Choose a single point where the timbral handoff can be heard before the bass appears.

## Build a two-part lead with a routing change

Use the X pair for a low **A3–C4** question and the Y pair for a high **E5–G5** reply. Save an **ALGO 2** version with **MIX −64, 0, +63** available as locks. Try **B LEV 43, 70 and 85** on Y to choose how much B2 reaches the sound.

Copy the phrase to **ALGO 4** and vary B2 at X to hear the chain take over. On one separate answer, try **ALGO 8** and its enveloped B1 tap. Make an eight-bar arrangement in which you can point to the moment a different path takes the foreground.

### Check your result

**At the instrument.** Before touching MIX, point to the path each modulator takes to X or Y. Test one control at both ends and check your prediction. If both ends change unexpectedly, verify the algorithm and listen at the limits of MIX.

<span aria-hidden="true">🎵</span> **In the music.** Pause halfway through your arrangement and name the foreground sound. At the exchange point, the other timbre should take over without needing new notes.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Play a new phrase and use MIX to bring one held note forward. Check whether the timbre change marks that moment with the trigs untouched.

**Chapter assignment.** Turn the introduction into an eight-bar motif. Hand in one dry take, an annotated routing sketch, and the settings for X, Y and the intermediate blend.

Mark which audible taps respond to which envelope and name one control change whose effect depended on the algorithm.
