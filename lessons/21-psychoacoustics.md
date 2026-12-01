# Chapter 21 — Psychoacoustic studies

Can you hear a low note when the synth plays only higher tones? Start there, then test why two close pitches can flutter and why one sound can cover another. Compare two versions at similar loudness, then use the clearer version in music.

## Make a low pitch seem to appear from high tones

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch) onto three tracks.

- **SYN 1.** Set **RATIO C** to **2.00**, **3.00**, and **4.00** on tracks one, two, and three.
- **SYN 2.** Keep **A LEV 0** on all three tracks so each plays a clean sine.

Trig **A3** on all three tracks at the same time. Try humming the low note that the tones suggest together.

**What the controls do.** **RATIO C** multiplies the pitch of the carrier. At **A LEV 0** the three tracks play clean tones at **2×, 3× and 4×** the played frequency. They move together when you change notes. Your ear may infer the lower pitch even though none of those tracks plays **1×**.

<span aria-hidden="true">🎵</span> **Where it fits.** The spacing of the upper tones can suggest a fundamental that the patch does not play directly. Try it quietly under a clean bass or use the upper cluster where you want a low-pitch impression with less actual low end.

### Loop while you tweak

**90 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Sound | Trig | NOTE | LEN |
| --- | --- | --- | --- |
| All three tracks | 1, 9 | A3 | 1/4 |

<span aria-hidden="true">🎛️</span> **Try it.** Which upper tone can you remove and still hum the low A? Predict first, then mute and restore one of the three tracks at a time. Keep the levels fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The upper tones are multiples of the same low A, so the complete group can suggest a note that no track plays directly. Results can vary with your speakers and with the pair you leave. Check against the same A3 played on a clean fourth track.</p>
</details>

[Try the full comparison in 161](#161--hear-a-pitch-whose-fundamental-is-absent) · [Go to the final build](#use-an-ear-test-to-fix-a-phrase)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use [the Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch), the [listening lab](../demos/fm-listening-lab.html) and a recorder.

Keep monitoring comfortable and randomize the order of comparisons. Match loudness by ear when the exercise calls for it and keep the unequalized recordings for comparison. [Curtis Roads, *The Computer Music Tutorial*](https://mitpress.mit.edu/9780262361545/the-computer-music-tutorial/)

## 161 — Hear a pitch whose fundamental is absent

A group of upper partials can imply a pitch whose lowest component is missing. Hum the note you hear and compare it with a sine.

<span aria-hidden="true">👂</span> **Listen.** In the lab use equal ratios and raise the index. Follow the lowest peak and sing the apparent pitch separately.

<span aria-hidden="true">🧰</span> **Set up.** Use three tracks at A3, with C ratios 2.00, 3.00 and 4.00 and A LEV zero. Trigger the tracks simultaneously at close levels. Keep the lowest 1.00 component absent. Record that chord and a separate sine at ratio 1.00 on the same MIDI note.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat with the 2.00 component muted. Compare which note you tend to hum against the 1.00 reference. Use an analyzer if available to check whether the reference frequency was present in the source recording.

<span aria-hidden="true">🎵</span> **Use it.** Use the composite as an upper-register voice and hand off to a real low anchor on the note you heard. [Experimental study of missing-fundamental pitch](https://asa.scitation.org/doi/10.1121/1.4973412)

## 162 — Hear low and midrange tones at comparable loudness

Low and middle notes can feel different in loudness even with similar settings. Match them by ear before comparing another part of their sound.

<span aria-hidden="true">👂</span> **Listen.** Alternate quiet equal-length low and middle notes from the starting sine patch. Judge loudness before looking at a meter.

<span aria-hidden="true">🧰</span> **Set up.** Record E3 and A5 with the same velocity, AMP settings and two-second gates. At a fixed playback level use a copy of the recordings and adjust the louder note down until the pair seems close. Write down both gains.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat at a quieter monitor setting. Compare the required gain trims. Use the ISO contours to interpret the general dependence on frequency and level. Your recordings include the influence of your playback chain. [ISO 226:2023](https://www.iso.org/standard/83117.html)

<span aria-hidden="true">🎵</span> **Use it.** Choose a relative level for a low anchor and midrange reply, then verify it at two playback levels.

## 163 — Hear when one layer masks another

One layer can hide another without being the loudest thing in the pattern. Introduce a competing tone and listen for the detail that disappears.

<span aria-hidden="true">👂</span> **Listen.** Pick a quiet exposed partial or short strike in a recording. Learn to identify it before layering.

<span aria-hidden="true">🧰</span> **Set up.** Put a sine on A5 at a low level. On another track use A4, A ratio 1.00 and A LEV 38, with a long dry gate. Trigger both together and raise the lower layer until the quiet tone becomes hard to follow. Keep all other settings fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Move the quiet note up three semitones and check whether it becomes easier to hear. Compare moving the note against darkening the lower layer with its cutoff.

<span aria-hidden="true">🎵</span> **Use it.** Give a short signal room inside a drone using the smallest tested change.

## 164 — Compare beating and roughness

Very close tones can beat in a way you can count. Move them farther apart and listen for the pulse to turn into roughness.

<span aria-hidden="true">👂</span> **Listen.** Listen for a flutter between two close tones. Start slow enough to tap each rise in loudness, then compare an interval where the pulses are harder to count. [Beating exercise](17-drones.md#131--let-two-close-tones-beat)

<span aria-hidden="true">🧰</span> **Set up.** Hold two dry centered sine tracks at A4. On the second track start with the tuned offset from 131, then try the unshifted A♯4 and B4 separately. Keep both track levels comparable.

<span aria-hidden="true">🎛️</span> **Experiment.** Make short recordings, randomize them and label each as pulsing, rough or two clearly separate notes. Replay an octave higher at comparable loudness.

<span aria-hidden="true">🎵</span> **Use it.** Use a slowly beating passage first and an audibly tighter or rougher transition second. Preserve a steady single-note return as a reference.

## 165 — Hear the attack change what the body suggests

A different attack can make the same body sound like it came from another object. Keep the tail similar and compare the material you imagine.

<span aria-hidden="true">👂</span> **Listen.** Compare the attack of the glass and wood studies, even when you cannot identify the exact material.

<span aria-hidden="true">🧰</span> **Set up.** Record 137 and [140](18-material-sounds.md#140--give-wood-a-short-hollow-resonance) at C5 using the same gate. In a recorder compare each full hit with an edited version starting after the first 30 ms.

Give the edit a few milliseconds of fade-in to prevent a new click.

<span aria-hidden="true">🎛️</span> **Experiment.** Randomize the two pairs. Have a listener group them by apparent material and record which two clips were most often confused.

<span aria-hidden="true">🎵</span> **Use it.** Choose a patch whose original attack is identifiable in a mix. Place a second version with its attack softened as a more distant reply.

## 166 — Group a pair through common timing

Hits that arrive together can sound like one event. Move one of them later and listen for the point where the pair separates.

<span aria-hidden="true">👂</span> **Listen.** Hear a bright pluck and a lower resonance in isolation before deciding how they might belong together.

<span aria-hidden="true">🧰</span> **Set up.** Put the [pick patch](13-plucked-and-bowed.md#098--leave-a-bright-pick-edge) on one track and the starting sine at C4 on another, both with short decays. Strike both on step 1 at 96 BPM.

Save versions with the lower track delayed by a small microtiming increment and by a whole step.

<span aria-hidden="true">🎛️</span> **Experiment.** Match the levels of each component while comparing. Ask when the events begin to sound like separate objects. Test that setting again with the higher sound quieter.

<span aria-hidden="true">🎵</span> **Use it.** Use one alignment for a fused accent and a second for a call-and-response gesture.

## 167 — Use suspense without filling every gap

A pause can make a listener expect the next sound. Leave deliberate space and listen for how the silence shapes the phrase.

<span aria-hidden="true">👂</span> **Listen.** Hear a repeating short sound at a fixed interval. Identify any gap that feels conspicuous before you hear the next note.

<span aria-hidden="true">🧰</span> **Set up.** Use [140](18-material-sounds.md#140--give-wood-a-short-hollow-resonance) at 100 BPM. Place a hit on each beat of a four-bar pattern, then remove beat 3 of bar 4 on a copy. Keep velocity, gate and effects fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Add the missing hit back at a very low level. Compare the quiet hit with silence under both sparse and busy backing tracks. Ask which gap would make a listener expect a new section.

<span aria-hidden="true">🎵</span> **Use it.** Use one omission to prepare the next section of a sound cue. Choose the entrance after hearing both the empty and quiet versions.

## 168 — Run a matched comparison someone else can repeat

Keep playback level and settings consistent while you vary one audible feature. Capture the comparison so someone else can check what you heard.

<span aria-hidden="true">👂</span> **Listen.** Pick one auditory question from this chapter and write a prediction before preparing the comparison.

<span aria-hidden="true">🧰</span> **Set up.** Record a pair at matched perceived level. Keep note pattern, release tails and playback setup fixed as far as the chosen question allows. Make a short comparison playlist with the order reversed on at least one pass.

<span aria-hidden="true">🎛️</span> **Experiment.** Ask a listener to describe or identify the difference before seeing the settings. Collect several short trials and keep their words separate from your interpretation.

<span aria-hidden="true">🎵</span> **Use it.** Make one arrangement decision using the result. Record the before and after and give the listener the same question again.

## Use an ear test to fix a phrase

Choose beating, masking or missing fundamental as the main event. Make two versions of the same short phrase, change only one setting and match their playback levels. Compare them in different orders and mark the time you hear it.

Put a soft backing part under both versions and see whether the change still reads. Use the timing idea from **166** or a gap from **167** if the main event gets lost. Keep the change that helps the listener follow the intended part.

### Check your result

**At the instrument.** Choose what you intend to hear before switching versions. Match their playback levels, repeat the comparison in a different order, and note any uncertainty.

<span aria-hidden="true">🎵</span> **In the music.** Use the clearer version in a phrase. State what changed in the listening test and what it solved in the music.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Move the three tracks up or down together by a few semitones. Check the new implied note against a clean reference and note where it becomes hardest to hear.

**Chapter assignment.** Deliver the pair, fixed playback conditions, trial order and observations. State which change made a practical difference in the arrangement.
