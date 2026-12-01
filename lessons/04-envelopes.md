# Chapter 4 — Envelopes and retriggering

Make a note start softly and brighten after you can already hear its pitch. You’ll shape the whole note with **AMP**, time the brightness with an operator envelope, and decide when that envelope starts again. Use those choices to move an accent without moving its sequencer step.

## Make a reed swell that opens after the note starts

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 2.00**.
- **SYN 2.** Set operator A to **ATK 12 · DEC 32 · END 0 · LEV 48**.
- **SYN 3.** Set **ATRG ON · ADEL 28**.

Hold **A4** for two seconds. Listen for the low tone first and the bright edge after it.

**What the controls do.** **ADEL** is the wait before A’s envelope begins. **A ATK** controls how long the rise takes once it begins. **AMP ATK** controls how quickly the whole note gets louder. For a late bright edge over an already audible note, raise **ADEL** and keep **AMP ATK** short.

<span aria-hidden="true">🎵</span> **Where it fits.** AMP lets the low body in first. ADEL waits before the bright part begins. Try the same note with **ADEL 0** and use the delayed version as a pad entry behind a drum hit.

### Loop while you tweak

**96 BPM · LENGTH 32 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 17 | A4 | 1/2 |

<span aria-hidden="true">🎛️</span> **Try it.** Will ADEL move the start of the whole sound or the moment it brightens? Compare 0 and 28 on the same held notes. Keep the AMP settings fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>At 28 the quieter body should arrive first and brightness should follow. If they still seem simultaneous, lengthen the gate and listen to the middle of the note.</p>
</details>

<span aria-hidden="true">🎛️</span> **In the browser.** Choose **Bright attack**, keep the **Modulation index** fixed, and switch **Index envelope** between **Fast decay** and **Steady** with the tone playing. Listen for whether the brightness recedes after each attack or stays present. The spectrum shows the selected onset index, so use your ears and the live waveform to follow what happens after the attack. [FM exploration lab](../demos/fm-listening-lab.html)

[Try the full comparison in 025](#025--separate-the-onset-of-sound-from-the-onset-of-brightness) · [Go to the final build](#build-a-groove-whose-accents-arrive-inside-notes)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Restore the [dry starting patch](01-fm-fundamentals.md#shared-starting-patch) before each lesson.

Use A4, fixed velocity, and ALGO 2 at X unless specified. Keep a recording of the unmodified patch. Values are display settings. Time controls are compared on the instrument’s own scale. [Elektron OS 1.12 manual, pp. 60–62 and 90–93](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=90)

## Three jobs for an envelope

| What you want to hear | Where to make the change on Digitone II | Where it helps |
| --- | --- | --- |
| The whole sound arrives sharply or fades in | **AMP · ATK**, then **DEC / SUS / REL** for the rest of the contour. AMP follows the X/Y mix. | Give a pluck a clear onset or fade a pad in under another part. |
| The pitch is audible first, then new partials emerge | **ALGO 2 · MIX −64**, with **SYN 2 · A LEV / ATK** and **SYN 3 · ADEL**. A modulates C at X. | Put a reed-like bloom behind a clear note entrance or make a held bass brighten after the kick. |
| A second pitched layer strikes or blooms against a steady body | In **ALGO 8**, X can supply the C body and Y can supply the enveloped B1 layer. Use **SYN 2 · B ATK / DEC / END / LEV** and **SYN 3 · BTRG**. | Add a short octave to an electric-key strike, or fade in the octave while the lower note stays put. |

On the FM Tone algorithm diagram, a **solid line into X or Y** uses the operator envelope for the level of that tap. A **dotted line into X or Y** sends the carrier to the tap at its direct level.

The AMP envelope still shapes the whole note in either case. A carrier envelope can make an already pitched layer emerge or disappear. A modulator envelope changes the spectrum of the carrier it feeds. Some operators do both jobs in the same algorithm. [Optional manual detail, pp. 107–109](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=107)

## 025 — Separate the onset of sound from the onset of brightness

ADEL waits before the modulation envelope starts. Let the pitch arrive cleanly, then bring in a brighter layer later in the same held note.

<span aria-hidden="true">👂</span> **Listen.** Hold one key. Listen for the moment you first hear the pitch and the later moment the note gets brighter. Aim to hear both events within the same note.

<span aria-hidden="true">🧰</span> **Set up.** Keep the note long enough to hear the envelope open.

1. On SYN 1, turn knob C to set RATIO A 2.00.
2. On the top row of SYN 2, set ATK 12 · DEC 32 · END 0 · LEV 48. On SYN 3, set knob B · ATRG ON.
3. On AMP, set MODE ADSR · ATK 2 · DEC 40 · SUS 127 · REL 25.

Hold the same note for two seconds with **SYN 3 · A · ADEL = 0**, then with **ADEL = 28**.

<span aria-hidden="true">👂</span> **Listen for.** At **0**, the extra edge begins close to note-on. At **28**, hear the clean carrier before the brighter swell. If you miss the second event, lengthen the gate and confirm **A LEV 48**, **ATRG ON** and **MIX −64**.

This delayed entry can keep a pad or bass out of the way of another sound’s attack.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep ADEL 28 and play an eighth note followed by a half note. Compare which brightness events fit inside the audible note. Lengthen AMP REL and repeat to see whether a late event becomes audible again.

<span aria-hidden="true">🎵</span> **Use it.** Place a short pickup before a long downbeat. Give the pickup a short ADEL and the downbeat a longer one. Keep velocity constant and let the change in timbre mark the downbeat.

## 026 — Put decay on the note-off event

ATRG changes when A begins to decay. Compare a drop in brightness during a held note with one that begins after you let go.

<span aria-hidden="true">👂</span> **Listen.** Play a repeated note with alternating short and long gates. Listen for the same attack in both and ask when the color begins to relax.

<span aria-hidden="true">🧰</span> **Set up.** Set A RATIO 2.00, LEV 42, ATK 0, DEC 38 and END 5. Set ADEL 0 and AMP REL 54 so a tail remains audible after release. Record quarter-note and whole-note gates with ATRG ON, then record the identical gates with ATRG OFF.

The gated operator sustains at the level set by LEV and begins its decay at note-off.

<span aria-hidden="true">👂</span> **Listen for.** With **ATRG ON** the brightness should already be fading during a long gate. With **ATRG OFF**, listen just after you lift the key. If you hear only volume fall, keep **AMP REL 54** and increase **A DEC** before comparing again.

<span aria-hidden="true">🎛️</span> **Experiment.** With ATRG OFF, reduce AMP REL until the timbre decay becomes hard to hear. Restore the longer release and compare A DEC 15 and 45. Match these takes by the held level. Treat A DEC and AMP REL as two separate times.

<span aria-hidden="true">🎵</span> **Use it.** Make a two-bar phrase with a long main note and two short answers. Use gated A for a color downshift on the main note's release and triggered A for the shorter answers, using a second preset if needed.

## 027 — Let two envelope endings establish different tails

END sets how much modulation remains after decay. Give one note a clean tail and another a lingering edge with the same opening strike.

<span aria-hidden="true">👂</span> **Listen.** Hold an electric-piano note and listen past the strike. Compare a tail that becomes nearly smooth with one that retains a little brightness. [Electric-piano patch](ii-instruments-pilot.md#065--electric-piano)

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2, A/C ratios 2.00/1.00, A LEV 50, ATK 0, DEC 25 and ATRG ON. Keep AMP SUS 127. Play one-second gates with A END 0, then 14, then 32. Save all three passes at the same recording gain.

<span aria-hidden="true">👂</span> **Listen for.** All three attacks should start with a similar bite. The **END 0** tail should be the cleanest, and **32** should retain the most edge. This gives you a way to keep a chord present without making its first strike harder.

<span aria-hidden="true">🎛️</span> **Experiment.** Pick one END value. On a copy, set AMP SUS lower and AMP DEC to a moderate value. Compare the quieter tail to a copy with the original AMP sustain and a lower A END. Judge brightness at matched playback level so the two controls have comparable conditions.

<span aria-hidden="true">🎵</span> **Use it.** Use a low END for a short answering note and a higher END on the sustained harmony. Save two dry notes alongside the pattern so another listener can hear what the END lock changes.

## 028 — Restart an envelope during its attack

A second trig can arrive before the first envelope has finished rising. Change ARST and hear whether the rise restarts or carries on.

<span aria-hidden="true">👂</span> **Listen.** In a pair of close hits, listen for whether the second starts soft and grows again or carries on from the sound already in motion.

<span aria-hidden="true">🧰</span> **Set up.** Select MONO in Voice Setup. Set A RATIO 2.00, LEV 55, ATK 45, DEC 43, END 12, ATRG ON, ADEL 0 and PHRT ALL. Use AMP ADSR with a fast attack, high sustain and REL 45.

Program a pair of equal notes at steps 1 and 3 of a 16-step pattern at 110 BPM, with each gate one sixteenth note. Record ARST ON and OFF. Keep AMP RSET fixed and adjust A ATK if necessary to make the second trig arrive while A is still rising.

<span aria-hidden="true">👂</span> **Listen for.** Focus on the second trig. **ARST ON** should make a fresh rise easier to hear. **OFF** can carry the previous contour into the second hit. If both sound alike, put the trigs closer together or make **A ATK** slower.

<span aria-hidden="true">🎛️</span> **Experiment.** Widen the spacing until the timbre has settled by the second note. Repeat the ARST comparison once the contour has reached END. Then hold ARST fixed and compare AMP RSET ON and OFF to hear a reset of the loudness contour.

<span aria-hidden="true">🎵</span> **Use it.** Build a three-hit figure with two close trigs and a later answer. Pick a reset setting that makes the first two feel connected or sharply separated.

## 029 — Use the two envelope groups as a staggered pair

Delay one envelope while the other starts immediately. The combined tone can have an early edge and a later detail within the same note.

<span aria-hidden="true">👂</span> **Listen.** Play each output on its own at the same pitch. Listen for which output reaches full brightness first. The two attacks should be easy to tell apart before you blend them. [Two independent paths](03-routing.md#017--follow-two-independent-paths)

<span aria-hidden="true">🧰</span> **Set up.** Use ALGO 2 with C/B1 ratios both 1.00, A 2.00 and B2 3.00. For A set LEV 45, ATK 0, DEC 21, END 0 and ATRG ON. For B set LEV 85, ATK 3, DEC 38, END 0, BTRG ON and BDEL 28. Use ADEL 0 and a sustained AMP gate.

Record X, Y and MIX 0. At Y, B1 is tapped directly and the delayed B path changes its color.

<span aria-hidden="true">👂</span> **Listen for.** At **X (−64)**, listen for a single early bright event. At **Y (+63)**, listen for the later change in the B1 tone. **MIX 0** gives you a blend with an early edge and a late detail. This can give a soft mallet a second shimmer without adding another trig.

<span aria-hidden="true">🎛️</span> **Experiment.** Set both delay controls to 0 and compare the blended note again. Restore BDEL and move MIX toward the branch with the delayed event. Pick a setting that preserves both events without letting the second dominate the note.

<span aria-hidden="true">🎵</span> **Use it.** Build an eight-step pattern around that two-part gesture. Use the aligned version for one bar and the staggered version on the next bar using a different saved preset.

## 030 — Choose a gate-controlled or fixed drum length

A fixed hold can give a drum the same length across different gates. Compare it with a hold that ends when you release the note.

<span aria-hidden="true">👂</span> **Listen.** Tap two notes with sharply different lengths. Compare the note’s duration against the decay you hear.

<span aria-hidden="true">🧰</span> **Set up.** Keep ALGO 2 at X. Set A RATIO 2.00, LEV 36, ATK 0, DEC 16, END 0 and ATRG ON. Set AMP MODE AHD, ATK 2, HOLD 23 and DEC 36. Play gates of one sixteenth and one half note. Repeat with HOLD set to NOTE.

**What the controls do.** In **AMP MODE AHD**, **HOLD 23** uses a fixed time even if the key is released early. **HOLD NOTE** uses the held note to determine when the hold ends. **DEC** sets the fade that follows the hold.

<span aria-hidden="true">👂</span> **Listen for.** With **HOLD 23**, the short and long gates should sound much closer in duration. At **HOLD NOTE** their tails should begin at different times. This makes a fixed hold useful for a drum that should speak consistently at different programmed gate lengths.

<span aria-hidden="true">🎛️</span> **Experiment.** With fixed HOLD back at 23, vary DEC at the same note length. Compare the last audible part of each hit. Then switch to ADSR and build the shortest comparable hit you can without changing the SYN pages.

<span aria-hidden="true">🎵</span> **Use it.** Make a low pitched hit and a high answer. Use fixed hold for the repeating hit and a note-controlled gate for the answer. Add one extended gate and listen for which sound responds.

## 031 — Compare phase and envelope resets independently

PHRT resets the oscillator’s phase, and ARST resets A’s envelope. Listen at the very start for one effect and farther into the note for the other.

<span aria-hidden="true">👂</span> **Listen.** Replay several short notes at the same velocity. Compare the click or edge right at the start, then hold one note to hear whether the difference persists. [Phase reset exercise](02-feedback.md#015--oscillator-phase-and-retriggered-attacks)

<span aria-hidden="true">🧰</span> **Set up.** Use the same mono two-note pattern as 028. Set A ATK 18, DEC 35, END 9, LEV 46 and ATRG ON. Keep HARM and FDBK zero. Record four takes combining PHRT ALL/OFF with ARST ON/OFF. Keep AMP RSET ON and all other settings fixed. Label every take with both switches.

<span aria-hidden="true">👂</span> **Listen for.** At fast AMP attack, listen for a different click or leading edge when **PHRT** changes. Listen farther into the second hit for the effect of **ARST**. Start with the most exposed low note if the two changes are hard to separate.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare two takes that differ only in PHRT, then two that differ only in ARST. If the phase difference is subtle, try a lower note and a faster AMP attack and compare again. Check the change in the first few cycles separately from the later timbre.

<span aria-hidden="true">🎵</span> **Use it.** Choose settings for a hit that should repeat consistently and a phrase that should carry motion across trigs. Put them on separate tracks to hear how they interact.

## 032 — Compose accents from envelope changes

A note can feel accented after its actual trig. Build a rhythm whose bright points or tails change even when its steps stay in place.

<span aria-hidden="true">👂</span> **Listen.** Compare the timing of three audible gestures from this chapter. Use one delayed brightening, one connected retrigger and one short fixed-length hit.

<span aria-hidden="true">🧰</span> **Set up.** At 108 BPM set up three tracks using the recipes from 025, 028 and 030. Keep them dry and begin with A3, A4 and A5, respectively.

Give the fixed-length hit a repeating pulse, the connected pair a brief mid-bar appearance and the delayed track one held note every other bar.

<span aria-hidden="true">👂</span> **Listen for.** The trigs should feel differently accented while their timing stays the same. Look for a note whose bright point has moved later, a pair that now hangs together, and a hit with a longer or shorter audible tail.

<span aria-hidden="true">🎛️</span> **Experiment.** Record four bars, then duplicate the pattern. Move the accents using ADEL, ARST and AMP HOLD or gate length. Keep the trig positions and velocity identical. Compare whether a listener can hear a rhythmic change even though no onset was moved.

<span aria-hidden="true">🎵</span> **Use it.** Join the two versions into an eight-bar pattern. Give the final delayed event a space to finish, then return to the plain pulse.

### Try a carrier-layer envelope

Duplicate a dry track and use the [electric-key octave recipe](09-electric-keys.md#070--add-a-quiet-octave-branch-to-the-strike). At **ALGO 8 / MIX +63**, hold the same note and compare **SYN 2 · B ATK / DEC / END / LEV** at **0 / 14 / 0 / 43** and **34 / 54 / 0 / 43**, with **SYN 3 · F · BTRG ON**. Keep AMP unchanged.

The first pass gives a quick pitched accent. The second gives the octave time to arrive and fade. Blend back toward X until a low body is audible from the start. Use the quick version for impact and the slow version for a later harmonic layer.

## Build a groove whose accents arrive inside notes

Set **108 BPM**. On separate tracks put the fixed-length hit from **030** on beats **1 and 3**, the closely spaced pair from **028** around beat **2**, and a held note from **025** late in the bar. Make a second version with the same notes and trigs. Change **ADEL**, **ARST**, and **AMP HOLD** one at a time.

Add a short second carrier layer using **029** or **070** for the final reply. Try a longer **END** on a held note and compare what happens when you switch **ATRG**. The groove should seem to shift even though its trigs stay put.

### Check your result

**At the instrument.** Hold one note for two seconds. Mark when it becomes audible, when it brightens and what continues after release. If you cannot hear a late event, lengthen the gate before changing its depth.

<span aria-hidden="true">🎵</span> **In the music.** Keep all trigs where they are and replay your pattern. A listener should be able to point to an accent that moved or became clearer solely because you changed its envelope.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Keep an accompaniment pattern fixed and delay the brightness on just one accent. Listen for whether that accent lands later even though its trig stayed put.

**Chapter assignment.** Submit a dry take and a short timeline showing note-on, note-off and the most audible envelope changes. Identify which shifts come from the operator envelopes and which come from AMP.
