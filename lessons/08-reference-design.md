# Chapter 8 — Designing from a reference

Learn to describe a sound before rebuilding it. Pick out the attack, pitch, tail or movement that makes it recognizable, then test your FM Tone patch in a mix. Finish with settings someone else can follow to reproduce the gesture.

## Make a wooden hit for a gap in the groove

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 3.00**.
- **SYN 2.** Set operator A to **ATK 0 · DEC 18 · END 0 · LEV 28**.
- **SYN 3.** Set **ATRG ON**.
- **AMP.** Set **ATK 1 · DEC 45 · SUS 0**.

Tap **C5**. Listen for a sharp knock and a short pitched tail.

**What the controls do.** The two **DEC** controls shape different parts of the sound. Raising **SYN 2 · A DEC** makes the bright edge linger. Raising **AMP DEC** lets the note’s volume fall more slowly. With **AMP SUS 0**, the sound can fade away even if you keep holding the key.

<span aria-hidden="true">🎵</span> **Where it fits.** The short A envelope gives you a dry strike, and the AMP decay gives it a little pitched wood-like body. Put one hit in a gap in the bassline and listen for a clear strike followed by a quick fade.

### Loop while you tweak

**100 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 11 | C5 | 1/8 |
| 15 | G5 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** Will a shorter AMP DEC make the strike easier or harder to identify? Shorten it over one pass, then return to 45. Leave the operator settings fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>A shorter decay clears room after the strike. If the pickup loses its pitched body, lengthen AMP DEC until you can hear both the click and its brief tail.</p>
</details>

[Try the full comparison in 057](#057--describe-the-attack-before-touching-the-patch) · [Go to the final build](#make-a-patch-from-a-sound-you-can-describe)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch) unless specified. Use original notes or gestures in your exports.

Compare an exposed note before putting it in a pattern. For historical attributions, use the linked sources and record what they actually identify.

## 057 — Describe the attack before touching the patch

Describe the first instant of a hit before choosing controls. A sharp click over a short ring is a target you can test by ear.

<span aria-hidden="true">👂</span> **Listen.** Replay the wooden mallet from exercise 073. Name three things in order: the first click, the note after it, and how quickly that note fades. Use those three clues to judge the version you build.

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 at X, C 1.00, A 3.00, A LEV 28, ATK 0, DEC 18, END 0 and ATRG ON. Play C5 with short AMP decay, low sustain and a gate longer than the decay. Compare the shape of this original sound with the audible mallet role.

<span aria-hidden="true">🎛️</span> **Experiment.** Double only the operator decay approximately and make two dry takes. Restore it and double AMP decay instead. Decide which change contradicts your written description most clearly.

<span aria-hidden="true">🎵</span> **Use it.** Use three sparse accents in a bar over a held chord. Leave an unaccompanied hit so the target articulation can be heard.

**Optional references.** [Janet Jackson’s “When I Think of You”](../reference/classic-songs.md#janet-jackson--when-i-think-of-you-1986)

## 058 — Match a hollow tone at two strengths

A hollow tone should keep its identity at more than one playing strength. Match the shape, then decide how much extra brightness the stronger hit needs.

<span aria-hidden="true">👂</span> **Listen.** Use a held clean sine and a brighter reed-like version of the same note. Choose one that could sit behind a melody without hiding it.

<span aria-hidden="true">🧰</span> **Set up.** Select ALGO 2 X. Set C 1.00, A 2.00, A LEV 23, A ATK 12 and ATRG OFF. Use F5 at a held gate and gentle AMP attack. Increase A LEV to 41 and compare the upper partials while preserving the same pitch and envelope.

<span aria-hidden="true">🎛️</span> **Experiment.** Use the 23 and 41 values as two points on a velocity comparison, either by locking matched trigs or choosing a modest A LEV velocity destination. Give the underlying note time to settle and match recording gain.

<span aria-hidden="true">🎵</span> **Use it.** Write an original two-note call and play it at two strengths. Use the stronger version only when it will remain clear beside the other parts.

**Optional references.** [Tina Turner’s track](../reference/classic-songs.md#tina-turner--whats-love-got-to-do-with-it-1984)

## 059 — Recreate a role in a mix

A sound’s role in the mix can matter more than its solo resemblance to another patch. Give a held part and a short answer room to do different jobs.

<span aria-hidden="true">👂</span> **Listen.** Hold a quiet chord and place two short replies in its gaps. Compare how long each stays in front of the mix.

<span aria-hidden="true">🧰</span> **Set up.** Start with [the piano](ii-instruments-pilot.md#065--electric-piano) on one track and [a short mallet](ii-instruments-pilot.md#073--wooden-mallet) on another. At 90 BPM play a quiet held tone and two upper strikes.

Start with F4 and F5 so their relation can be compared.

<span aria-hidden="true">🎛️</span> **Experiment.** Move the mallet to the register of the piano, then restore pitch and adjust the relative gain only. Listen to where each voice occupies space in the mix. Keep one control pass with both patches playing at similar level.

<span aria-hidden="true">🎵</span> **Use it.** Write two held chords and a short answering figure. Keep the space the contrast needs while changing the original pitches and rhythm.

**Optional references.** [Level 42 analysis](../reference/classic-songs.md#level-42--running-in-the-family-1987)

## 060 — Translate a simple DX7 preparation into FM Tone

A simple FM pair can be rebuilt on more than one instrument. Match the ratio first and use your ear to match the modulation amount.

<span aria-hidden="true">👂</span> **Listen.** Play the clean carrier from 001, then raise A LEV using 002. Listen for the bright edge that appears over the same pitch.

<span aria-hidden="true">🧰</span> **Set up.** Use the in-guide listening lab as your source. Set ratio 2.000 and index 1.20.

1. On the Digitone II, set ALGO 2 · MIX −64 · RATIO C 1.00 · RATIO A 2.00.
2. Set A LEV 30 and hold A4.
3. If you have a DX7 or a software editor handy, use a single carrier and modulator as a second source.

<span aria-hidden="true">🎛️</span> **Experiment.** Vary the receiving A LEV around 30 before changing its ratio. Compare the first two or three audible partials and the level of the held note. Translate the source control by audible effect, keeping each instrument’s numeric scale in its notes.

<span aria-hidden="true">🎵</span> **Use it.** Play an original two-bar response on the Digitone II and keep one held note exposed so you can compare it with the source tone. Name the part of the contour that transferred and one thing you would rebuild differently if more operators were available.

**Optional references.** [Massey’s reading path](../reference/core-books.md#howard-massey--the-complete-dx7)

## 061 — Study a spatial gesture in a recording

Create a sense of travel by changing stereo position while the pitch stays fixed. Compare it with a pass that adds a small change in tone.

<span aria-hidden="true">👂</span> **Listen.** Make a steady held note first. On the moving take, listen for the sound to travel laterally while the pitch stays fixed. Describe position and loudness separately.

<span aria-hidden="true">🧰</span> **Set up.** On ALGO 2 X, set C 1.00, A 2.00, A LEV 25 and ATRG OFF. Make four long dry notes with AMP PAN −30, −10, +10 and +30. Record a second pass with the same settings and add a small A LEV rise to the middle notes.

<span aria-hidden="true">🎛️</span> **Experiment.** Listen in stereo and mono. Keep the scale and note lengths fixed and compare what survives without the lateral cue. If timbre seems to imply more or less travel, write down the moments where your impression changes.

<span aria-hidden="true">🎵</span> **Use it.** Place the movement before a short unrelated chord as an entrance cue. Use the weaker version when it should remain in the background.

**Optional references.** [Chowning’s *Turenas*](https://www.youtube.com/watch?v=mqIPWGwrbng) · [Chowning’s account of the work](https://econtact.ca/12_2/ChowningJo_Zelli.html)

## 062 — Use a contrasting material cue

A hard strike and a soft ring can suggest different materials even at the same pitch. Change one cue at a time to hear which does the work.

<span aria-hidden="true">👂</span> **Listen.** Replay your mallet. Listen for which clue tells you what it might be made of. Compare the first strike with the ringing sound that follows.

<span aria-hidden="true">🧰</span> **Set up.** Make two FM Tone plucks on separate tracks. Keep ALGO 2 X, C 1.00, A LEV 38, ATK 0, DEC 20, END 4 and ATRG ON. Use A 2.00 for one and near 1.41 for the other. Match AMP settings and input pitch.

<span aria-hidden="true">🎛️</span> **Experiment.** Give both the same short gate first. Lengthen the decay on one version without changing the ratios. Listen at matched output level. Write down how much of the change in apparent material depends on the envelope.

<span aria-hidden="true">🎵</span> **Use it.** Arrange a short dry strike and a longer ring as a call and response. Use a different rhythm from your reference and keep the activity of the two sounds separate.

**Optional references.** [the cymbal synthesis reading](https://www.soundonsound.com/techniques/synthesizing-realistic-cymbals)

## 063 — Check the change in context

A convincing change in isolation may be hard to hear in a full pattern. Compare two versions in context and keep the change you can pick out.

<span aria-hidden="true">👂</span> **Listen.** Choose a role for the sound you picked in exercises 057–062. Play it once by itself and once behind another part. Listen for the one feature you need to keep audible in both versions.

<span aria-hidden="true">🧰</span> **Set up.** Take a dry mono or stereo reference recording of your original patch at A4. Set up an eight-bar pattern with at least one steady reference track. Duplicate it.

In the copy, change just one relevant control, such as A END on a sustained note, or MIX for a different path.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the solo and full-pattern versions of both takes. Keep output level steady. Write down any observation that holds in solo but does not hold in the full arrangement, then adjust one level or control to make the comparison clearer.

<span aria-hidden="true">🎵</span> **Use it.** Choose a sparse foreground occurrence and a quieter in-context occurrence for the patch. Confirm the part changes role when the other tracks enter.

## 064 — Prepare a reproducible listening study

A recipe is useful when someone can rebuild it and hear the same result. Save one dry comparison and write down the settings that make it repeatable.

<span aria-hidden="true">👂</span> **Listen.** Choose a short gesture from a named recording, instrument demo or your own recording. State where it occurs and the one audible behavior you want to reproduce.

<span aria-hidden="true">🧰</span> **Set up.** Write the model, machine, teaching OS, algorithm, ratios, envelope values, NOTE, velocity, gate, and whether the recording is dry. Create a dry copy at fixed gain. Then rebuild once from the written settings in a spare pattern.

Keep the two takes available for comparison.

<span aria-hidden="true">🎛️</span> **Experiment.** Exchange the settings with a second listener or wait and reproduce the patch yourself without viewing the original preset. Record any mismatch. Separate measured values, listening observations and any model or preset attribution from sources.

<span aria-hidden="true">🎵</span> **Use it.** Use the patch in an original eight-bar performance. Keep a clear occurrence of the reproduced gesture and write where it begins.

## Make a patch from a sound you can describe

Pick a dry strike, hollow held note or spatial cue from this chapter. Name the attack, pitch, ending and musical role in a sentence. Build a pass that matches the attack first, then change one control to match the tail or movement.

Record both in isolation and inside the same four bars. Choose the version that serves the role, then rebuild it on a spare track from your settings. If the original sounds closer only at a different level, match gain and compare again.

### Check your result

**At the instrument.** Rebuild one gesture from your notes on a spare track. Play both at the same level and say which part of the attack, pitch or tail you can still distinguish.

<span aria-hidden="true">🎵</span> **In the music.** Drop both versions into the same musical space. Keep the one that serves the role you described, and write one change you made after hearing it with the other part.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Place the hit behind a different bassline. Describe what you want the hit to add, then adjust either its decay or its timing and listen for that change in context.

**Chapter assignment.** Submit the original cue or credited listening URL, the patch sheet, a dry comparison and your arrangement. Mark which control or source claim would still need confirmation on another instrument or on a different firmware version.
