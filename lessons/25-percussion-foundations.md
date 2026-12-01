# Chapter 25 — Percussion fundamentals

Build the pitched body, noise and transient of an FM Drum sound one part at a time. Listen to what each part contributes, then use pitch sweep, reset and wavefolding to change the attack and tail. Make a kit with three sounds that stay distinct in a pattern.

## Make a tunable sine kick

Load the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch).

- **SYN 1.** Set **STIM 13 · SDEP 18** for the pitch sweep.
- **SYN 3.** Set the body to **DEC 52 · LEV 90**.
- **SYN 4.** Leave **NLEV** and **TLEV** at **0** so you hear the body by itself.

Play **C3** on beats one and three.

**What the controls do.** **STIM** sets the duration of the pitch sweep. **SDEP** sets how far the pitch moves. Turn **SDEP** to **0** to hear the body without a sweep. Use **SYN 3 · DEC** to lengthen the thud while you tune it.

<span aria-hidden="true">🎵</span> **Where it fits.** The sweep gives the front of the kick its shape. The tail settles near the note you selected, so you can check it against a bass. Use **SDEP 0** as a quick control when tuning.

### Loop while you tweak

**112 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 9 | C3 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** Can you hear the same settled note with and without a sweep? Change SDEP 18 to 0 and back. Leave the note and body DEC fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The attack should curve into the pitch with SDEP 18. At 0 the pitched body is easier to identify. If the pitch is still hard to hear, temporarily lengthen body DEC.</p>
</details>

[Try the full comparison in 193](#193--tune-a-sine-kick-by-its-tail) · [Go to the final build](#make-a-three-sound-kit-from-fm-drums-building-blocks)

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Begin each exercise with the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch) and use G3, a fixed velocity and a gate long enough for the full hit to sound, unless specified.

On SYN 3, DEC and LEV control the body. On SYN 4, NDEC and NLEV control the noise branch and TLEV controls the chosen transient’s level.

Start with the track filter wide open and effects off. [Elektron OS 1.12 manual, pp. 93–96](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=93)

## 193 — Tune a sine kick by its tail

Tune a kick by the steady part of its tail after the pitch sweep. Listen there to check which note will sit under the bass.

<span aria-hidden="true">👂</span> **Listen.** Listen past the kick’s initial drop. Hum the low note after the pitch stops moving. That settled part is what you compare when you tune the kick. [Deep sub kick](iv-fm-drum-pilot.md#201--deep-sub-kick)

<span aria-hidden="true">🧰</span> **Set up.** Play **C3** with the FM Drum starting patch. Keep the filter open and the effects off so the comparison exposes the body.

| Screen | Starting values |
| --- | --- |
| **SYN 1** | **TUNE** centered · **OP.C** sine · **FOLD 0** · **FDBK 0** · **STIM 13** · **SDEP 0** |
| **SYN 2** | **A MOD 0** · **B MOD 0** |
| **SYN 3** | **PH.C 0** · **HOLD 0** · **DEC 52** · **LEV 90** |
| **SYN 4** | **NLEV 0** · **TLEV 0** |

1. Listen to the tail with **SDEP 0**. If it is too brief to tune, lengthen **SYN 3 · DEC** temporarily.
2. Compare **SYN 1 · SDEP 18** and **36** at **STIM 13**. Use the same note, velocity and recording gain in each pass.
3. Compare the last portion of each hit with the first take, or hold a clean **C3** sine on a spare track and compare them in turn. Restore **DEC 52** if you extended it.

<span aria-hidden="true">👂</span> **Listen for.** A stronger sweep should change the opening more than the settled note. If you hear a pitch disagreement only at the start, wait for the tail before adjusting **TUNE**. Use the stronger sweep when the kick needs a clearer attack and the gentler one when its pitched body should blend with the bass.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep the chosen SDEP and change STIM from 13 to 28. Note whether you hear a longer slide and whether the final pitch remains the same. Shorten body DEC first if the tail overlaps the next hit.

<span aria-hidden="true">🎵</span> **Use it.** Use three short kicks and a longer final kick in a four-beat phrase. Maintain one note pitch throughout and change only duration on the last trig.

## 194 — Build a click and a body separately

Build the click and low body as separate parts of the kick. Bring up the click only far enough to make the onset clear.

<span aria-hidden="true">👂</span> **Listen.** Compare the first instant of the kick with what is left near the end. The opening click should be identifiable without hiding the pitched body.

<span aria-hidden="true">🧰</span> **Set up.** Start from 193 with SDEP 18, STIM 13 and body DEC 41. Set NLEV to 0, NDEC 20, BASE 0 and WDTH fully open. Use TRAN to choose a short, click-like transient. Record TLEV 0, 20 and 45. Then set body LEV to 0 briefly so you can hear the chosen transient alone.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore the matched body level. Raise BASE until the click thins or changes texture and compare it with the unfiltered click at similar level. Keep the body controls fixed.

<span aria-hidden="true">🎵</span> **Use it.** Give a kick a quiet click by default. Lock a brighter or louder transient onto one accented trig and listen to both with the rest of the pattern.

**Optional references.** [FM Drum walkthrough](https://www.youtube.com/watch?v=Tpt5ucR32-w)

## 195 — Shape a noise burst

Use the noise layer to make a brief hiss or a longer rush. Compare how its length and brightness change the kind of hit you hear.

<span aria-hidden="true">👂</span> **Listen.** Compare a soft hiss and a tight tick in isolation. Hear how much identifiable pitch remains after the start.

<span aria-hidden="true">🧰</span> **Set up.** Set body LEV and TLEV to 0. Set NLEV 70, NHLD 0, NDEC 14, BASE 0, WDTH fully open and use the smooth end of GRAN. Turn NRST ON and NRM OFF. Record the burst and compare NDEC 14 and 38 at the same level.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep NDEC 14 and increase NHLD to hear a held segment before decay. Return it to zero and use BASE and WDTH to narrow the branch. Compare noise duration and spectral brightness separately.

<span aria-hidden="true">🎵</span> **Use it.** Set up three notes on one track using the same pitch. Give every other trig a slightly longer noise tail to imply an opening movement.

## 196 — Make metallic resonance with an operator pair

Combine two operators to make the ring of a metal strike. Keep enough of the body to hear where that ring begins.

<span aria-hidden="true">👂</span> **Listen.** Compare a plain pitched strike with a more metallic one. Try humming the note after each attack and listen for the point where the ring makes its pitch harder to place. [Optional sideband lab](../demos/fm-listening-lab.html)

<span aria-hidden="true">🧰</span> **Set up.** Use one note, G♯4, for the ratio comparison.

1. Start with ALGO 1, C and A/B sine, and zero sweep. Set body LEV 85 · HOLD 0 · DEC 35. Keep TLEV and NLEV at 0.
2. Keep B MOD 0. Set A MOD 38 · DEC 23 · END 6.
3. Play G♯4 at A RATIO 2.00, then at the nearest available value to 1.41. Write down the value the screen shows.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore the ratio you preferred, then compare A END 0 and 12 at the same A DEC. Hear whether the metal impression is mostly in the attack or present into the ring.

<span aria-hidden="true">🎵</span> **Use it.** Use the short metallic sound to answer a clean kick. Move the answer up a few notes only after locking in an envelope that remains clear.

## 197 — Suggest a hollow membrane

A hollow membrane has a pitched body that lasts beyond the strike. Use a short sweep and listen for a rounded, drum-like tail.

<span aria-hidden="true">👂</span> **Listen.** Aim for a low, hollow stroke with a short, quiet edge. Listen for how long the body stays clear after the rough part fades.

<span aria-hidden="true">🧰</span> **Set up.** Set G3, C sine, STIM 18, SDEP 10, body HOLD 0, DEC 45 and LEV 90. Keep B MOD 0 and use A RATIO near 1.41, A MOD 20, A DEC 20 and END 0. Leave TLEV and NLEV at 0. Compare with the same patch at A MOD 0.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore A MOD 20 and compare body DEC 26 and 53. Then add a little noise with NLEV near 12 and short NDEC. Keep noise low enough that you can still hear the body’s pitch come forward.

<span aria-hidden="true">🎵</span> **Use it.** Put one strongly pitched stroke on a downbeat and the shorter version in an answering position. Keep the register fixed for the first pass and vary only body decay.

**Optional references.** [Ibi Malik’s doum demonstration](https://darbuka.org/play/the-doum/)

## 198 — Make an attack repeat

A drum can start differently every time if its phase or noise starts differently. Compare repeated hits with reset on and off.

<span aria-hidden="true">👂</span> **Listen.** Play four identical hits and listen to the leading edge. Note differences in the rest of the tail separately from the attack.

<span aria-hidden="true">🧰</span> **Set up.** Use a C sine, SDEP and FOLD 0, body LEV 65, body DEC 24, NLEV 28, NHLD 0 and NDEC 20. Keep NRM and TLEV at zero. Compare eight equal trigs with PH.C 0 and NRST ON against eight with PH.C OFF and NRST ON, then eight with PH.C 0 and NRST OFF.

Leave enough silence for the previous hit to die out. [Elektron manual, p. 95](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=95)

<span aria-hidden="true">🎛️</span> **Experiment.** With PH.C fixed at 0, compare NRST settings with body LEV set briefly to zero. Restore the body, mute noise and compare displayed phase 0 and 90 on the same sine. Listen at matched gain.

<span aria-hidden="true">🎵</span> **Use it.** Use the most consistent version for a fixed repeating pulse. Annotate the phase setting and noise reset separately in your recipe.

## 199 — Add variation with fixed accents

Let some details vary while keeping the main accents in place. The listener should still know where the beat is on each pass.

<span aria-hidden="true">👂</span> **Listen.** Hear the repeatable patch at the end of 198. Decide what should vary in repeated hits and what must remain steady for the pattern to feel anchored.

<span aria-hidden="true">🧰</span> **Set up.** Make four equal trigs at 100 BPM on steps 1, 5, 9 and 13.

1. Keep PH.C at 0. Set NLEV 25 · NDEC 19 and body LEV 70 · DEC 27.
2. Record one dry pass with NRST ON, so the noise starts the same way on each hit.
3. Switch NRST OFF and record the same trigs again. Keep the other settings fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Keep NRST OFF and lock body DEC to 35 on only step 13. Listen for seeded variation versus the intentional last-hit accent. If they compete, lower NLEV or narrow the noise with WDTH.

<span aria-hidden="true">🎵</span> **Use it.** Make a bar where the principal accent lands reliably in the same place. Let only the low-level texture vary between passes.

## 200 — Fold the body and keep the noise separate

Use wavefolding to change the pitched body and listen to the noise by itself. Compare what each layer adds before you blend them.

<span aria-hidden="true">👂</span> **Listen.** Compare a rounded body and a bright edge. In a kick or tom the extra edge can change perceived strength even with the same note and decay.

<span aria-hidden="true">🧰</span> **Set up.** On A3 use C sine, SDEP 0, body DEC 34, body LEV 82, A and B MOD 0, TLEV 0 and NLEV 0. Record with FOLD 0, then increase FOLD gradually to a clear difference and write the value.

Restore FOLD 0, set body LEV 0, and add noise at NLEV 55, NDEC 24. Repeat both FOLD settings on the noise-only patch to hear what stays the same. [Elektron manual, p. 94](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=94)

<span aria-hidden="true">🎛️</span> **Experiment.** Blend the branches and match level between the zero-fold and folded takes. Compare adding body tones with FOLD and raising the noise level instead. Keep all downstream effects off.

<span aria-hidden="true">🎵</span> **Use it.** Use one folded body as a contrasting hit in a three-sound drum pattern. Leave the two other voices dry and simple so the difference is audible.

## Make a three-sound kit from FM Drum’s building blocks

Tune a **C3** sine kick by its tail, then add a short click from **194**. Build a separate noise hit from **195** and a pitched metal or hollow hit from **196–197**. Use the same gain for each solo comparison.

In four bars, keep phase and noise resets consistent in the first two. Change one reset or add wavefolding to a single accent in the last two. The click, noise and body should each have a place you can hear.

### Check your result

**At the instrument.** Solo the pitched body, noise and transient. Name what disappears when you turn off each part. If the click masks the body, lower TLEV and compare again.

<span aria-hidden="true">🎵</span> **In the music.** Play the three sounds in four bars. A dark body, a noise-led hit and a short transient-led hit should remain distinguishable at similar playback levels.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Tune the kick against a bass note that it will share in a groove. Restore enough sweep to hear the kick’s onset and check that the two tails still agree.

**Chapter assignment.** Build a short three-voice kit with a pitched body, a noise-dominant sound and a transient-led hit. Submit a four-bar pattern and exposed takes of each branch. Include the reset settings and one clear comparison at matched playback level.
