# Chapter 17 — Drones

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Use the [Chapter 1 starting patch](01-fm-fundamentals.md#shared-starting-patch). Start with fixed velocity and no sends. The [drone pilot, 129](iii-experimental-pilot.md#129--a-drone-with-an-audible-center) establishes a steady pitch under a changing layer.

## 130 — Hold pitch while the spectrum changes

**Listen.** In the [listening lab](../demos/fm-listening-lab.html), keep ratio 2.00 and move index slowly from zero to medium. Identify what remains fixed while the sound opens up.

**Reconstruct.** Hold MIDI 45. Set A ratio 2.00, A LEV 28 and ATRG OFF. Assign a sine LFO to A LEV at SPD 8, tempo-relative MULT ×1, FREE and DEP +12. Hold long enough to hear the full range. Use a slower setting if the motion feels like a tremolo.

**Experiment.** Copy the take and apply similar slow motion to AMP VOL with A LEV fixed. Match the playback levels and describe where you first hear each type of change.

**Apply.** Give a held note an opening and a middle without adding any other note or manual pitch movement.

## 131 — Let two close tones beat

**Listen.** Compare a dry sine on its own and two sines together. Tap the slow pulse you hear in the second version.

**Reconstruct.** Use two copies of the starting patch on MIDI 57 at center pan. Start with each track about 6 dB below the level of the original solo sine. Match the tracks by ear if you have no meter. Leave the first at exact pitch. Use SYN 4 C offset on the second and increase it by the smallest practical amount until you hear a slow fluctuation. Compare with the second track soloed.

**Experiment.** Double the offset and time five audible peaks. Then transpose both notes up an octave with the same relative offset. Compare beating rate and perceived pitch.

**Apply.** Set a slow beat against a written rest in an upper voice. Save the two C settings and record the approximate beats per second.

## 132 — Place motion above a low anchor

**Listen.** Play the low sine first, then bring in the higher branch. Check whether you can keep humming the low pitch as the upper layer changes.

**Reconstruct.** Keep a sine at MIDI 40. On a second track at MIDI 64 use A ratio 2.00, A LEV 38 and a slow triangle LFO on A LEV with depth +10. On the upper track raise FLTR 2 BASE from zero until the lowest part of that layer recedes. Leave WDTH wide.

**Experiment.** Lower the upper track an octave while preserving the relative level. Compare the clarity of the low anchor with BASE open and raised.

**Apply.** Write a four-bar entrance in which the upper layer becomes active while the anchor remains legible at low playback level.

**Optional references.** [*Stria*](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

## 133 — Change the ratio family over a long note

**Listen.** Compare lab ratios 1.50 and 1.62 at the same moderate index. Describe the stability of the implied pitch and the spacing of prominent peaks.

**Reconstruct.** At MIDI 52 use A LEV 34, ATRG OFF and ratio 1.50. Make a second held recording with A ratio as close to 1.62 as the hardware allows, using SYN 4 A offset where needed. Document both displayed settings. Keep the carrier fixed.

**Experiment.** Make an eight-second slow handover between these two recordings with input level matched. Compare overlap with a short gap. Pay attention to any beating heard only during overlap.

**Apply.** Give a drone two related registers, keeping one family of ratios per register. Use one deliberate overlap as a section boundary. [IRCAM analysis of ratio organization in *Stria*](https://ressources.ircam.fr/en/analyses/stria)

## 134 — Align and separate two slow cycles

**Listen.** Listen to 130 twice, counting the seconds between its brightest points. Hear that recurring peak as a rhythmic cue.

**Reconstruct.** On a copy of 130 at MIDI 57, assign LFO 2 to FLTR 1 FREQ. Use MULTI-MODE low-pass, with ENV 0, RESO 0 and the base FREQ set to slightly darken the patch. Use the same sine waveform, speed and multiplier as LFO 1, set both modes to TRIG and start both phases at zero. Set cutoff depth near +8 and hold a note.

**Experiment.** Compare this reset pair with LFO 2 set to SPD 11 and FREE, using the same gate and depths. Mark the times of three obvious changes in the second take.

**Apply.** Alternate a repeatable swell with one whose bright peaks drift. Leave each passage open long enough to hear at least two peaks.

## 135 — Fade a drone without losing the pitch early

**Listen.** Turn down playback on a recording of 132. Identify the layer that becomes inaudible first.

**Reconstruct.** Sequence two sustained notes for that patch and record separated track passes. Start the upper layer dropping in level four seconds before the low layer, then render a take with the fade order reversed. Use four-second fades in both takes.

**Experiment.** Compare those recordings with a single equal fade on the stereo mix. Mark the perceived ending and the last moment when you can identify the low note.

**Apply.** Use the fade order that supports a new part entering on the same low note. Give the listener time to decide whether the note belongs to the outgoing or incoming sound.

## 136 — Sustain a minute of changing attention

**Listen.** In your one-minute version, listen through once and mark where your attention shifts. A slow change in density or register can be enough.

**Reconstruct.** Start with the low anchor and upper layer from 132. In a 60-second recording, leave the anchor alone for at least five seconds, introduce the upper layer, bring in the close-pitch beating from 131 for the middle and clear it before the ending. Use a continuous held MIDI gate or record long parts separately for assembly.

**Experiment.** Record a second pass with the beating layer entering ten seconds later. Keep every other entrance and exit fixed. Ask someone to mark when the density changes.

**Apply.** Submit the preferred continuous take with a short timeline of its changes in register, beating and brightness.

**Optional references.** [*Stria*](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

**Chapter assignment.** Deliver the one-minute drone and an annotated timeline. Include one matched comparison showing how you preserved a steady pitch through a change in sound.
