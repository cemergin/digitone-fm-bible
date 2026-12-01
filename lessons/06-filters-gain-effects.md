# Chapter 6 — Filters, gain and effects

Shape an FM Tone patch after synthesis with the Digitone II’s filters, drive and sends. Listen for the difference between reducing modulation and filtering away partials the patch already made. Record the same phrase dry, filtered and with a sense of space.

## Make a filtered answer for a bright lead

Load the [FM Tone starting patch](01-fm-fundamentals.md#shared-starting-patch).

- **SYN 1.** Set **RATIO A 2.00**.
- **SYN 2.** Set **A LEV 40**.
- **FLTR 1.** Choose **MULTI-MODE**. Set **TYPE** to low-pass and **RESO 0 · ENV 0**.

Play **A4–C5** at **FREQ 127**. Replay at **80** and lower the cutoff further if the notes still sound too bright.

**What the controls do.** With **TYPE** set to low-pass, turning **FREQ** down blocks more high frequencies. **RESO** adds a peak near the cutoff. **ENV** sets how much the filter envelope moves the cutoff. **ENV 0** keeps the cutoff fixed while the note plays.

<span aria-hidden="true">🎵</span> **Where it fits.** The low-pass filter removes upper partials from an already bright source. Use the darker take as a reply under a lead instead of lowering the whole track.

### Loop while you tweak

**108 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 1, 9 | A4 | 1/8 |
| 5, 13 | C5 | 1/8 |

<span aria-hidden="true">🎛️</span> **Try it.** Will the same phrase still be easy to follow with less top end? Move FLTR 1 FREQ from 127 toward 80. Leave A LEV and the notes fixed.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>The high edge should soften while the timing stays clear. Go back toward 127 if the reply becomes hard to make out.</p>
</details>

[Try the full comparison in 041](#041--remove-partials-or-change-how-they-are-made) · [Go to the final build](#build-a-dry-riff-filtered-reply-and-spatial-ending)

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [dry starting patch](01-fm-fundamentals.md#shared-starting-patch).

On a spare pattern set ALGO 2 at X, RATIO C 1.00, RATIO A 2.00, A LEV 40 and ATRG OFF. Start at A4 with a fixed gate and velocity. Keep the pattern’s master compressor and other tracks from changing the comparison.

Match level during playback when judging color or tone. [Elektron OS 1.12 manual, pp. 59–62 and 65–68](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=59)

## 041 — Remove partials or change how they are made

A filter tones down partials the patch already produces. Reducing modulation changes which partials the patch produces in the first place.

<span aria-hidden="true">👂</span> **Listen.** Listen to the bright test patch dry. In the two comparison takes, notice whether the upper edge is filtered away or changes shape as you reduce modulation.

<span aria-hidden="true">🧰</span> **Set up.** Select MULTI-MODE on FLTR 1 with TYPE at the low-pass endpoint. Set RESO and ENV to 0 and begin with FREQ fully open. Record the shared patch, then lower FREQ until the upper partials are clearly softer.

Keep the same gate and move A LEV downward on a copy with the filter open until the two altered notes sound comparably bright. Save the cutoff and LEV used.

<span aria-hidden="true">🎛️</span> **Experiment.** Compare both notes at matched playback level. If you have a spectrum analyzer, compare the first few peaks at the center of the held note. Test an octave higher and check whether either patch changes character faster across the keyboard.

<span aria-hidden="true">🎵</span> **Use it.** Use one version under a bass and the other above it in an eight-note phrase. Pick where to use the filter for space and where to use modulation depth for a change in tone.

**Optional references.** [FM acid comparison](https://www.youtube.com/watch?v=uYVsS_X17bM&t=322s)

## 042 — Open a filter in either direction

Filter envelope depth can open or close the cutoff as a note plays. Compare opposite settings and follow the direction of the change by ear.

<span aria-hidden="true">👂</span> **Listen.** Make a plain note with medium brightness and hear what happens when cutoff rises and falls. Keep the source patch stable before adding time variation.

<span aria-hidden="true">🧰</span> **Set up.** On FLTR 1 select MULTI-MODE at the low-pass end of TYPE, FREQ 60, RESO 16, ATK 0, DEC 35, SUS 0 and REL 20. Keep FLT.T enabled on the compared note trigs. Use ENV +28 for the first note and −28 for the next.

Keep FLTR 2 DEL at 0 and repeat the same pitch and velocity. Listen for whether the filter begins by opening or closing relative to the base setting.

<span aria-hidden="true">🎛️</span> **Experiment.** Set ENV +28 and raise FLTR 2 DEL from 0 to a modest value. Adjust AMP REL if the sweep is cut off. Compare the result with ADEL applied to a triggered A envelope in [025](04-envelopes.md#025--separate-the-onset-of-sound-from-the-onset-of-brightness).

<span aria-hidden="true">🎵</span> **Use it.** Build a pickup and answer using positive and negative filter motions. Match their apparent loudness and leave the A group gated throughout.

## 043 — Use the base-width filter to make room

The base-width filter lets you narrow a sound from the low or high end. Use it to make room for a second part without rebuilding the patch.

<span aria-hidden="true">👂</span> **Listen.** Find the lowest part of the held note and the upper edge of its attack. Removing one can make the other more conspicuous even when no new partial is created.

<span aria-hidden="true">🧰</span> **Set up.** Open FLTR 1 and set FLTR 2 BASE 0 and WDTH 127. Save a dry sustained note at A3. Keep WDTH 127 and raise BASE gradually until the lowest component recedes.

Restore BASE 0 and reduce WDTH to remove the higher part of the sound instead. Save the two settings. The base-width stage is independent of the selected filter machine.

<span aria-hidden="true">🎛️</span> **Experiment.** Move BASE and WDTH away from their open positions and make a third take with a narrow band. Add a second track playing a dry sine at the same input note. Start with the sine low in level and compare how much space each setting gives it.

<span aria-hidden="true">🎵</span> **Use it.** Build a bass and a reply over four bars. Leave the bass’s base-width stage open and raise BASE on the reply just enough for the bass pitch to remain clear.

## 044 — Change the filter response at the same cutoff

Two filter types can sound different even at the same cutoff setting. Listen for how much high-frequency edge gets through each one.

<span aria-hidden="true">👂</span> **Listen.** Compare how abruptly the upper edge changes when a cutoff passes through a bright note. Observe the difference between two low-pass slopes before introducing resonance.

<span aria-hidden="true">🧰</span> **Set up.** Start with the shared setup and sustain A4. Use LEGACY LP/HP in low-pass mode with ENV and RESO at 0. Move FREQ until the note darkens clearly.

Save the patch, then select LOWPASS 4 and tune FREQ by ear so a midrange partial has comparable level. Compare the remaining upper partials.

The documented slopes are 12 and 24 dB per octave respectively. [Elektron filter machines, pp. 102–103](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=102)

<span aria-hidden="true">🎛️</span> **Experiment.** Sweep both cutoff settings slowly over a similar audible range. Add a small amount of resonance as a second trial. Measure or hear the comparison around the cutoff as well as far above it.

<span aria-hidden="true">🎵</span> **Use it.** Use the gentler take to keep movement audible in a backing chord and the steeper one as an abrupt scene change. Record both with the same note pattern.

## 045 — Make a comb filter ring from an FM impulse

A comb filter can add a pitched ring to a brief FM hit. Give both sounds room so you can hear where the hit ends and the ring continues.

<span aria-hidden="true">👂</span> **Listen.** Use a brief, dry sound and listen just after the tap. The aim is to hear a new pitch ring on after the strike has faded. The wooden mallet is one source you can use. [Mallet patch](ii-instruments-pilot.md#073--wooden-mallet)

<span aria-hidden="true">🧰</span> **Set up.** Set A LEV 30, ATK 0, DEC 17, END 0 and ATRG ON. Use AMP ADSR with fast attack, short decay and modest sustain. Select COMB+ on FLTR 1 and begin with low filter FDBK and ENV 0.

Play short C5 notes and raise the filter FDBK in small steps until the retained ringing is audible. Use FREQ to choose a useful pitch.

Keep SYN 1 FDBK at 0. [Elektron comb filter controls, pp. 104–105](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf#page=104)

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat on COMB− and match the pitch or register by ear before comparing. Note whether the difference is in the attack, the ring or both. Return the filter FDBK down whenever the tail overwhelms the next hit.

<span aria-hidden="true">🎵</span> **Use it.** Use the short source as an exposed marker and the filtered version as a same-pitch answer. Keep one gap long enough to hear the ring decay.

## 046 — Place overdrive before or after cutoff

Drive can sit before or after the filter. Compare how much of the extra edge the filter removes and how much remains in the output.

<span aria-hidden="true">👂</span> **Listen.** Compare a brighter source and a filtered source at roughly the same level. Imagine adding harmonics to each before hearing the two signal orders.

<span aria-hidden="true">🧰</span> **Set up.** Return to MULTI-MODE at the low-pass end of TYPE with moderate cutoff, ENV 0 and RESO 0. Record one note at OVER 0. Increase FX OVER modestly, record with OD.RT PRE and repeat at POST without changing value.

PRE lets the filter attenuate part of the energy introduced by the track drive. POST can create new harmonics from the signal that leaves the filter.

<span aria-hidden="true">🎛️</span> **Experiment.** Match playback loudness and vary FREQ by the same display increment on both takes. Compare the first attack and the held center. Keep bit depth, SRR and sends at the dry values so only overdrive placement changes.

<span aria-hidden="true">🎵</span> **Use it.** Use the order that leaves more space in a held bass, then bring the more obvious tone in as a one-bar accent. Save both presets to perform the change reproducibly.

## 047 — Hear reduction before and after the filter

Rate reduction produces digital artifacts that can be softened by the filter. Compare the two positions to hear how exposed those artifacts become.

<span aria-hidden="true">👂</span> **Listen.** In a short bright sound, identify the pitched attack and the rougher high-frequency edge. Preserve those observations for the altered recordings.

<span aria-hidden="true">🧰</span> **Set up.** Use the source from 045, return to MULTI-MODE at the low-pass end of TYPE, and set filter cutoff moderately low with RESO and ENV 0. Leave OVER 0. Record the dry note and a version with moderate sample-rate reduction.

Keep that SRR value and compare SR.RT PRE and POST. Restore SRR, lower BR from its highest bit depth for a separate take and keep filter settings fixed.

<span aria-hidden="true">🎛️</span> **Experiment.** Repeat at C4 and C6. Compare the artifacts across pitch and over time. At matched output level, describe which take sounds grainier and which seems to introduce more stable or moving pitch components. Keep the results tied to the actual recordings.

<span aria-hidden="true">🎵</span> **Use it.** Use an unaltered hit as your reference pulse and a reduced version as an occasional reply. Check that the effect still reads when the rest of the pattern returns.

## 048 — Make a dry and a spatial reading

Give one phrase a dry, filtered and spatial treatment. Hold the playing constant so the comparison tells you what the processing changed.

<span aria-hidden="true">👂</span> **Listen.** Play the phrase dry once so you know its rhythm and tone. When you add space, listen for whether it seems to move farther away while you can still recognize that phrase. [Cinematic pass-by study](22-cinematic-sound.md#169--a-sound-passes-through-the-scene)

<span aria-hidden="true">🧰</span> **Set up.** Program a four-bar phrase on the dry starting patch at 96 BPM. Record it, then duplicate the pattern. Set one restrained DEL and REV send on the copy.

Mute the source at the end by leaving an empty segment or by ending the played notes, and capture the effect tail. Keep enough time between takes for the returns to settle.

<span aria-hidden="true">🎛️</span> **Experiment.** Make two more recordings with only one of the sends active. Match their playback levels as closely as possible. Compare whether each effect pushes the sound backward, fills a gap or competes with the notes after it.

<span aria-hidden="true">🎵</span> **Use it.** Build an eight-bar form with a dry opening, a filtered middle and a brief spatial ending. Use one lock or performance move for the transition. Include a clearly audible return to dry or enough silence to let the final send decay.

## Build a dry riff, filtered reply and spatial ending

Play **A3–C4–E4** as a three-note riff and record a dry take. Copy it twice. Use **FLTR 1** cutoff and **FLTR 2 BASE/WDTH** to make room on the second pass. Give the last pass a short **COMB** ring or reverb tail on the final note.

Try a positive or negative filter envelope on one note. Before choosing a rougher accent, compare **OVER** or **SRR** on either side of the filter. Match playback levels and keep the route that changes the edge without hiding the note.

### Check your result

**At the instrument.** Compare dry and processed versions at similar perceived loudness. Name one change you hear in the held tone and one you hear in the tail. Turn off one send or effect at a time if the cause is unclear.

<span aria-hidden="true">🎵</span> **In the music.** Play the phrase under a second part. Keep the version that creates space while preserving the original rhythm or tone you want the listener to follow.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Use the darker reply behind a second part. Open the filter only far enough to make its entrance easy to hear.

**Chapter assignment.** Deliver the phrase in dry, filtered and spatial versions at comparable playback level. Annotate the selected filter machine, BASE and WDTH, effect routing and sends. Explain one change that occurred at the source and one that occurred downstream.
