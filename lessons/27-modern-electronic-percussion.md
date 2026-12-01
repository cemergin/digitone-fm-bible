# Chapter 27 — Modern electronic percussion

Use waveshaping, delay and sample-rate reduction to push percussion into rougher territory. Compare each processed hit with its dry version and listen for what still marks its position in the beat. Build an eight-bar groove around one treated sound.

## Make a rough kick for a phrase ending

Copy the [short kick from exercise 202](26-iconic-drum-machines.md#202--give-a-short-kick-a-hard-leading-edge).

- **SYN 4.** Set **TLEV 0** to take out the separate click.
- **SYN 1.** Start at **FOLD 0**. Raise FOLD until you hear a distinct rough edge.

Tap **C3** before and after the change. Bring the two versions to a similar listening level, then use **FOLD 0** as the starting point for the dry track in the loop.

**What the controls do.** **FOLD** reshapes the pitched body to add overtones. It leaves FM Drum’s separate noise and transient branch alone. Turning **TLEV** off makes it easier to hear the roughness coming from the body.

<span aria-hidden="true">🎵</span> **Where it fits.** FOLD roughens the pitched body. Use the rough copy on the last hit of a phrase and the dry one for the main beat, so the change reads as an accent.

### Loop while you tweak

**136 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Sound | Trig | NOTE | LEN |
| --- | --- | --- | --- |
| Dry | 1, 5, 9 | C3 | 1/16 |
| Folded | 15 | C3 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** Can the last kick stand out at the same volume? On the copy at step 15, raise FOLD while the other kicks stay at FOLD 0. Bring the two versions to a similar listening level.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The last hit should develop a rougher body while remaining part of the same groove. Reduce FOLD if the low pitch becomes difficult to follow.</p>
</details>

[Try the full comparison in 209](#209--add-a-rough-edge-to-an-industrial-kick) · [Go to the final build](#make-an-eight-bar-groove-with-a-rough-edge-at-the-end)

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch) and [effects comparisons](06-filters-gain-effects.md).

Start dry and match playback loudness when comparing altered hits. Adjust track headroom before trying more drive.

## 209 — Add a rough edge to an industrial kick

Give an industrial kick a rougher surface without losing its low weight. Compare the processed attack with the dry hit at a similar level.

<span aria-hidden="true">👂</span> **Listen.** Compare a low kick with a version that has an audible midrange edge after the click.

<span aria-hidden="true">🧰</span> **Set up.** Use [202](26-iconic-drum-machines.md#202--give-a-short-kick-a-hard-leading-edge) with TLEV 0. Increase SYN 1 FOLD from zero until the body brightens. Save the exact value. Add MULTI-MODE low-pass, RESO 0 and ENV 0, and lower FREQ until the sharpest edge recedes.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore FOLD 0 and use moderate FX OVER in PRE at the same cutoff. Match the two output recordings and compare the sound immediately after onset.

<span aria-hidden="true">🎵</span> **Use it.** Put the rough kick on the last downbeat of an otherwise dry four-bar pattern.

## 210 — Turn a long sub kick into a tuned bass

Stretch a sub kick until its tail can carry a bass note. Tune the settled part to the pattern and leave room before the next note.

<span aria-hidden="true">👂</span> **Listen.** Listen past the pitch drop until the low tail settles. Use that part to compare your programmed notes with a tuner or a matching sine.

<span aria-hidden="true">🧰</span> **Set up.** Begin with [201](iv-fm-drum-pilot.md#201--deep-sub-kick) at C3. Use SDEP 14, STIM 10, DEC 70 and no noise. Check the steady tail against the source MIDI note, then program C3, G3, D♯3 and C3 over four bars.

<span aria-hidden="true">🎛️</span> **Experiment.** Shorten DEC on a note that overlaps the next entrance. Compare the original and edited bass against a quiet short kick. Keep the long tail’s pitch fixed as you change its duration.

<span aria-hidden="true">🎵</span> **Use it.** Use a long anchor at the phrase start and a short pitched answer under a syncopated drum.

**Optional references.** [Roland’s discussion of the 808 in hip-hop](https://articles.roland.com/retracing-the-roland-sound-in-hip-hop/)

## 211 — Make a fast kick keep space for the next beat

Shorten a kick until it fits a fast beat. Listen for when the next hit regains a clear onset while the first still has body.

<span aria-hidden="true">👂</span> **Listen.** At a fast tempo, follow the gap between a kick’s body and the next attack rather than judging the kick in isolation.

<span aria-hidden="true">🧰</span> **Set up.** Use 202 with SDEP 33 at 150 BPM. Program quarter notes and add an eighth-note pickup before beat 4. Set body DEC 30, add FX OVER in POST until the midrange is audible, and copy the pattern with body DEC 18 on the pickup.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare the shortened pickup with lower drive on that trig and the original decay. Match playback levels of the two loops.

<span aria-hidden="true">🎵</span> **Use it.** Save a long and short kick variant. Use the short one in the fastest part of a break.

## 212 — Turn a pitch sweep into an electro zap

Use a quick pitch sweep to turn a hit into a zap. Shape the tail so the sweep reads as a distinct gesture.

<span aria-hidden="true">👂</span> **Listen.** Listen to how quickly the 202 kick settles. Then hear the longer version as one descending gesture. Try to follow where its pitch starts and where it lands.

<span aria-hidden="true">🧰</span> **Set up.** Set C5, STIM 38, SDEP 57, body DEC 41 and LEV 74. Use A ratio 2.00 with MOD 28, DEC 17 and END 0. Keep NLEV and TLEV zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Halve STIM, and separately halve SDEP. Check which adjustment better retains the sharp attack while shortening the audible fall.

<span aria-hidden="true">🎵</span> **Use it.** Use the long sweep as a staggered response to a bass note, then use its short variant as a pickup.

## 213 — Leave a rimshot echo in a sparse groove

Give a rimshot room for a few audible echoes. Set the delay so the repeats answer the dry hit without swallowing the pulse.

<span aria-hidden="true">👂</span> **Listen.** Play the source by itself, then with repeats. Follow the original accent and check whether the repeats sound like a continuation of it. [Delay study](20-moving-atmospheres.md#158--let-a-delay-repeat-a-change-in-tone)

<span aria-hidden="true">🧰</span> **Set up.** Set G5, body DEC 14, LEV 48, A ratio 2.00, MOD 37, DEC 8 and END 0. Select a short hard transient at TLEV 20. At 110 BPM program one offbeat and set a synced delay near three sixteenths, with low feedback and moderate DEL send.

<span aria-hidden="true">🎛️</span> **Experiment.** Record the dry hit and the repeats. Change the delay filtering so successive hits become less prominent. Keep the time and source pitch fixed.

<span aria-hidden="true">🎵</span> **Use it.** Use the echoes across an empty beat. Leave one later rim hit dry to reset the sense of distance.

## 214 — Make the briefest useful click

Reduce a hit to the smallest attack that still reads in a groove. Let the surrounding parts show you how much click you actually need.

<span aria-hidden="true">👂</span> **Listen.** In a sparse pattern, find the quietest short sound that still marks the subdivision.

<span aria-hidden="true">🧰</span> **Set up.** Set body LEV and NLEV to 0. On SYN 4 audition three short TRAN options at TLEV 28 with BASE 0 and WDTH open. Keep the least pitched one. Set BASE near 50 and compare.

<span aria-hidden="true">🎛️</span> **Experiment.** Add a low body on a copy at C4 with LEV 18 and DEC 8. Match the level and compare whether the click survives under a separate bass.

<span aria-hidden="true">🎵</span> **Use it.** Place four quiet clicks at offbeat positions and increase TLEV on one without adding a new layer.

## 215 — Turn a snare into a metallic offbeat

Place a ringing metallic snare off the beat. Balance its ring so the accent catches your ear and leaves room for the next pulse.

<span aria-hidden="true">👂</span> **Listen.** Listen for the point where the new metal ring covers the snare’s pitched body or its burst of noise. Compare the parts separately if the combined hit is hard to read. [Snare](26-iconic-drum-machines.md#204--balance-the-noise-against-the-snare-body) · [Metal resonance](25-percussion-foundations.md#196--make-metallic-resonance-with-an-operator-pair)

<span aria-hidden="true">🧰</span> **Set up.** Start with 204 on B4, change A ratio to the nearest value to 1.41, set MOD 48 and END 12, and use body DEC 29. Set NLEV 46 and NDEC 18. Start with NRST ON.

<span aria-hidden="true">🎛️</span> **Experiment.** Raise GRAN gradually and record where you first hear distinct grains. Compare that setting to smooth noise at the same NLEV and play the hits against a dry kick.

<span aria-hidden="true">🎵</span> **Use it.** Place the metallic snare on the first offbeat of one bar. Repeat the normal snare on the next, keeping their midpoint levels close.

## 216 — Fracture a cymbal with rate reduction

Use rate reduction to break the surface of a cymbal sound. Compare the original ring with the more fragmented digital tail.

<span aria-hidden="true">👂</span> **Listen.** Listen past the first strike to the continuing cymbal ring. Compare that tail again when you add rate reduction.

<span aria-hidden="true">🧰</span> **Set up.** Begin with [205](iv-fm-drum-pilot.md#205--metallic-hi-hat), set NDEC 48 and body DEC 24, and record the longer version. On a copy set FX SRR to a moderate amount and use SR.RT POST. Keep FX OVER zero.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare SR.RT PRE and POST with a narrow low-pass setting and the same FX value. Note which creates the more conspicuous pitched artifacts and where they appear in the tail.

<span aria-hidden="true">🎵</span> **Use it.** Use the broken cymbal as the final beat of a groove with mostly clean hits.

**Optional references.** [Gordon Reid’s cymbal synthesis](https://www.soundonsound.com/techniques/synthesizing-realistic-cymbals)

## Make an eight-bar groove with a rough edge at the end

Use **210** for a tuned bass and choose either the short fast kick or the rough kick to sit above it. Add the smallest click that marks the pulse, then leave one gap for an echoed rimshot or pitch-swept zap.

Bring in the metallic snare or digital cymbal toward the end. Compare the full take with the same notes and trigs using a dry copy of your most processed hit. Shorten a tail if the original groove becomes hard to follow.

### Check your result

**At the instrument.** Compare the processed hit and its dry version at similar loudness. Identify the part of its onset or tail that changed. Save a dry copy before adjusting a second effect.

<span aria-hidden="true">🎵</span> **In the music.** Keep the same groove in both passes. If the treated hit no longer marks its intended position, shorten the effect tail or make room on the next step.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Move the folded kick to the start of the next phrase. Compare the two placements and choose where the rough hit best tells you a section changed.

**Chapter assignment.** Record an eight-bar groove around one treated hit and a matched version with that treatment bypassed. Provide the dry patch settings, control values and routing that distinguish them.
