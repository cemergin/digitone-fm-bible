# Volume III — Experimental sound design

**Machine and firmware** Digitone II FM Tone, OS 1.12. **Recipe status** Awaiting hardware testing. Begin each patch with the [Chapter 1 starting settings](01-fm-fundamentals.md#shared-starting-patch). Keep the B branch muted and MIX at X throughout. Values describe changes on the instrument display. For LFO assignments, open MOD, choose the destination by its parameter name and confirm with [YES]. [Elektron OS 1.12 manual, §§10–11 and Appendix D](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

## 129 — A drone with an audible center

**Listen.** In the first minutes of John Chowning's *Stria*, listen for tones that seem stationary while other pitches rise out of the texture. This exercise borrows that foreground/background relationship. [IRCAM recording](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

**Reconstruct.** Use two tracks playing MIDI 45. On the first, leave A LEV at 0 and give AMP a slow attack and full sustain. On the second, use RATIO A near 1.62, A LEV 32, ATRG OFF and slow AMP attack. Set MOD LFO 1 to sine, FREE, SPD 8, MULT ×1 in the tempo-relative group, FADE 0 and DEST SYN 2 A LEV. Start DEP near +10, then adjust SPD until a cycle lasts several seconds. Keep the moving track below the steady one.

**Experiment.** Solo the moving track and compare depths 0 and +10. Unsolo it, then transpose it up 12 semitones. Identify the note or partial your ear uses as an anchor in each version.

**Apply.** Record 32 seconds with an entry, a period of apparent stillness, and a fade. Keep the steady voice audible through all three stages. Use an external sustained MIDI note or retrigger the gate only as necessary for the recording.

## 137 — Glass strike and glass haze

**Listen.** Compare **Metallic** and **Bright attack** in the [listening lab](../demos/fm-listening-lab.html). Focus on the difference between uneven partial spacing and the way those partials fade.

**Reconstruct.** Use MIDI 72. Set RATIO A near 1.41, LEV 48, ATK 0, DEC 33, END 9 and ATRG ON. On AMP use fast attack, DEC around 50, SUS 0 and short release. Hold the note through the decay. The higher early modulation makes a clear attack, and the residual modulation keeps some glassy color in the tail.

**Experiment.** Compare that strike with a haze. Give the copy A ATK 38, DEC 55, and AMP a slow attack and medium sustain. Preserve the ratio and pitch. Try the same A envelope with AMP attack back at zero so you can isolate the effect of softening the loudness envelope.

**Apply.** Alternate one strike and one haze in a four-bar passage. Keep their note or chord the same. Let the shortest strike tell you where to place the longest gap.

## 145 — A mechanical gesture

**Listen.** Drag the [listening lab](../demos/fm-listening-lab.html) ratio from 1.8 to 2.2 and audition several points at the same index. Compare the lock-in near 2.00 with the rougher surrounding values.

**Reconstruct.** Use MIDI 48, RATIO A 2.00, A LEV 48, and ATRG OFF. Put a sine or triangle LFO on the SYN 4 ratio offset for A. Set MOD MODE TRIG, SPH 0, FADE 0 and a small positive DEP. Start SPD at 24 and MULT ×4 in the tempo-relative group. Hold a one-second note and increase DEP only until you can hear the partials splitting around the integer ratio.

**Experiment.** Reduce DEP to zero and play the same note. Restore depth and compare repeating TRIG mode with ONE mode. The former keeps the movement cycling, while ONE follows a single pass after each trig. If you hear several complete passes before the original note ends, use a lower SPD to hear the complete gesture in isolation.

**Apply.** Set three trigs with different note lengths at steps 1, 7 and 13 of a 16-step pattern. Use one change in LFO speed on the middle trig to suggest inertia. Record a dry pass and mark where the cycle seems to accelerate.

## 153 — An atmosphere with independent motion

**Listen.** In *Stria*, identify a passage where the sound seems to move in more than one way at once. Describe pitch density and apparent position separately. [IRCAM recording](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

**Reconstruct.** Use the haze from 137. Choose a low-pass filter with resonance and envelope depth at zero, then set cutoff so it gently darkens the held patch. Assign LFO 1 to filter frequency and LFO 2 to AMP pan. Use sine waves, FREE mode and FADE 0. Start at SPD values 8 and 13 with the same tempo-relative MULT ×1. Use small depths near +8 for cutoff and +12 for pan, reducing either if the center of the sound disappears.

**Experiment.** Listen with each depth at zero in turn. Restore both and set the two SPD values equal to compare synchronized and drifting movement. Adjust the faster LFO until the movement is audible on speakers without making the sustained chord hard to follow.

**Apply.** Make two 16-second passes with the same chord. In the first, let cutoff carry the motion. In the second, fade that motion down while letting pan move. Join the two passes on a held chord.

## 185 — A motif that changes on each repeat

**Listen.** Play a plain four-bar recording of the bass study in [081](ii-instruments-pilot.md#081--fm-bass-with-a-clean-tail). Tap the same anchor each time through. Then mute one answer note on alternate repeats and listen for how the phrase still holds together.

**Reconstruct.** Use the bass patch with a 16-step pattern at 96 BPM. Place notes at steps 1, 6 and 11, using MIDI 45, 48 and 52. Keep step 1 unconditional with PROB 100%. On step 6, lock the TRIG condition to 1:2. On step 11, lock it to 2:2. At step 15 add MIDI 55 with PROB 35% and leave its condition unrestricted. Keep all note lengths short enough to avoid overlap. [Elektron OS 1.12 manual, §10.12.3 and §11.2](https://www.elektron.se/media/2026/11/Digitone-2-User-Manual_ENG_OS1.12_261125.pdf)

**Experiment.** Restart and log the first eight loops. Step 6 should sound in odd-numbered loops, step 11 in even-numbered loops, and step 15 only in some loops. Set PROB on step 15 to 100% for an A/B version. Compare the phrasing without expecting any specific random sequence.

**Apply.** Add a steady answer on a second track every fourth beat. Record 16 loops and label the fixed anchor, alternating voice, and chance event. Check that the phrase remains recognizable when the chance event repeats.

## 192 — Score an entrance, a scene and an ending

**Listen.** In a 45-second excerpt of *Stria*, mark the first change of texture you can point to by time. Describe what moved first, such as a new register, more activity, or silence. [IRCAM recording](https://medias.ircam.fr/en/xd712a5_stria-john-chowning)

**Reconstruct.** At 80 BPM use three four-bar sections. In the first, introduce the steady voice from 129 on MIDI 45. In the second, keep that note and bring in the mechanical gesture from 145 on occasional offbeats. In the third, reduce the mechanical pattern to a single event, then let the glass haze from 137 enter and fade. For the Chapter 24 assignment, add the four trigs from 185 on a separate quiet track in bars 5–8, at this scene’s tempo. Start its first pattern cycle at bar 5 and mute the track at bar 9. Use three patterns or record separate passes into a recorder. Leave the final beat empty and capture the decay.

**Experiment.** Print one version with the entrance of the mechanical sound moved two beats earlier. Compare the versions with the same patch settings and loudness. Mark the first moment the listener can tell a new section has started.

**Apply.** Export the 36-second dry arrangement. If you added 185, record a second dry take with the same arrangement and probability settings. Log which optional trigs actually fired in each recording. Export a separate pass if you want to compare sends. Include an event list with section boundaries and patch IDs. Play the dry take for someone who has not seen the list, then compare the transitions they heard with the ones you intended.
