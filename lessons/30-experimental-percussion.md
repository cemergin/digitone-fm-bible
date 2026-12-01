# Chapter 30 — Experimental percussion

Turn familiar drum ingredients into electrical bursts, machine impacts and falling fragments. Use grain, retrigs and tail timing to make some sounds ring and others break apart. Arrange an eight-bar texture that moves between those extremes.

## Make a clean hit break into digital fragments

Load the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch).

- **SYN 2.** Set operator A to **RATIO 2.00 · MOD 55 · DEC 18 · END 0**.
- **SYN 3.** Set the body to **DEC 30 · LEV 78**.
- **SYN 4.** Set **NLEV 24 · NDEC 15**.
- **FX.** Set **SR.RT POST**. Start with **SRR 0**.

Repeat **A♯4** as you raise **SRR**. Leave a gap between hits to hear the tail break up.

**What the controls do.** Turning **SRR** up reduces the audio sample rate and can add a gritty or broken sound. **SR.RT POST** puts it after the selected filter machine. **PRE** puts it before that filter, so you can use the filter to tame some of the new edge.

<span aria-hidden="true">🎵</span> **Where it fits.** Rate reduction breaks up the tail while the hit still has a recognizable start. Use it as an industrial reply, and leave one step empty afterward so the fragments are exposed.

### Loop while you tweak

**126 BPM · LENGTH 16 · SPEED 1X.** [Set up the loop](../CURRICULUM.md#run-a-practice-loop).

| Trig | NOTE | LEN |
| --- | --- | --- |
| 3, 11, 15 | A♯4 | 1/16 |

<span aria-hidden="true">🎛️</span> **Try it.** Where will rate reduction first become obvious, on the hit or in the space after it? Raise SRR from zero and leave the patch and trig placements alone.

<details>
<summary><span aria-hidden="true">👂</span> What to listen for</summary>
<p>Listen first for changes in the tail, especially after the isolated hits. Choose a setting where you hear the fragments and can still place the next attack.</p>
</details>

[Try the full comparison in 233](#233--break-a-stable-strike-into-digital-fragments) · [Go to the final build](#make-an-impact-that-turns-into-a-texture)

**Machine and firmware** Digitone II FM Drum, OS 1.12. **Recipe status** Awaiting hardware testing. Begin with the [FM Drum starting patch](iv-fm-drum-pilot.md#shared-starting-patch). Leave room around a strike to hear its tail.

Complete [239, Particle snare](iv-fm-drum-pilot.md#239--particle-snare) to hear the GRAN control before combining it with effects.

## 233 — Break a stable strike into digital fragments

Use digital processing to break up a previously steady strike. Leave enough of the onset to hear what the fragments came from.

<span aria-hidden="true">👂</span> **Listen.** Play the same strike first at full sample rate, then with SRR raised. Listen separately to the first click and the tail to find where the digital breakup becomes obvious. [Rate-reduction comparison](27-modern-electronic-percussion.md#216--fracture-a-cymbal-with-rate-reduction)

<span aria-hidden="true">🧰</span> **Set up.** At A♯4 set body DEC 30 and LEV 78, A ratio 2.00, MOD 55, DEC 18 and END 0. Add NLEV 24 and NDEC 15. Set FX SR.RT POST. Increase SRR gradually until fragments stand out and record the value.

<span aria-hidden="true">🎛️</span> **Experiment.** Restore SRR to its full-rate setting and lower FX BR instead. Compare both at matched output level, then try moving only SRR to PRE with FLTR 1 low-pass partly closed.

<span aria-hidden="true">🎵</span> **Use it.** Alternate the smooth and broken version, preserving the pitch and timing of the original accents.

## 234 — Suggest a heavy mechanism falling in stages

Build a falling machine gesture from several distinct impacts. Let their timing and pitch suggest one heavy action.

<span aria-hidden="true">👂</span> **Listen.** Listen for three separate thuds getting closer together. The target is one falling mechanism whose final hit sounds heavier than the first. [Machine-cycle study](19-mechanical-gestures.md#152--compose-a-single-machine-cycle)

<span aria-hidden="true">🧰</span> **Set up.** Use [212](27-modern-electronic-percussion.md#212--turn-a-pitch-sweep-into-an-electro-zap) on F5, G4 and G3 at steps 1, 3 and 4. Use SDEP 24 on all trigs and lock body DEC 21, 28 and 46 respectively. Put the last hit about 3 dB louder in the recording.

<span aria-hidden="true">🎛️</span> **Experiment.** Equalize the spacing in another run. Compare the impression of acceleration and identify where the falling pitch reads most clearly.

<span aria-hidden="true">🎵</span> **Use it.** Use the gesture once and follow it with one quiet resonance that survives past the last impact.

## 235 — Give an imagined hand drum an unfamiliar skin

Give an imagined drum a familiar pitched body and an unfamiliar surface. Compare changes to the skin-like buzz while the main strike stays intact.

<span aria-hidden="true">👂</span> **Listen.** Listen for a pitched thud followed by a brief rough buzz. Hear the thud as the drum’s body and the buzz as the texture on its surface. [Membrane patch](25-percussion-foundations.md#197--suggest-a-hollow-membrane)

<span aria-hidden="true">🧰</span> **Set up.** Use 197 at A♯3. Set A ratio near 1.62, MOD 31, END 6. Set NLEV 32, BASE 43 and NDEC 28. Raise GRAN until you can just hear a coarse tail and record that value. Keep body DEC 42.

<span aria-hidden="true">🎛️</span> **Experiment.** Switch NRM ON, then compare A♯3 and A♯4 without changing any decay. Repeat with NRM OFF to separate what comes from the pitch-rooted noise.

<span aria-hidden="true">🎵</span> **Use it.** Make a pitch and duration contrast while preserving the same imagined material.

## 236 — Scatter a crystal hit into a widening tail

Start with a solid glassy hit, then let fragments spread away from it. The tail should feel like debris from the same event.

<span aria-hidden="true">👂</span> **Listen.** Compare the exposed strike in 232 with the layered version below. Listen for one solid impact followed by scattered fragments.

<span aria-hidden="true">🧰</span> **Set up.** Use that patch for one dry E6 strike. On two extra tracks use body LEV 0, NLEV 43, NDEC 17 and 26, BASE 55 and GRAN just beyond the point where individual grains become audible. Pan the noise tracks gently to opposite sides.

Place their onsets one and two sixteenths later than the strike at 112 BPM.

<span aria-hidden="true">🎛️</span> **Experiment.** Set the tails to the center and align them with the strike. Compare against the staggered version in stereo and mono at similar level.

<span aria-hidden="true">🎵</span> **Use it.** Use the spread once as a transition and the dry strike as a recognizable echo of the idea.

**Optional references.** [Numbers release](https://nmbrs.bandcamp.com/track/bipp)

## 237 — Turn clicks into a mechanical insect

Pack small clicks together until you hear a flutter. Use their rate and spacing to suggest an insect-like movement.

<span aria-hidden="true">👂</span> **Listen.** Compare countable ticks with hits packed close enough to sound like a flutter. Listen for the point where the rhythm becomes texture.

<span aria-hidden="true">🧰</span> **Set up.** Use [214](27-modern-electronic-percussion.md#214--make-the-briefest-useful-click) with TLEV 34 and add body LEV 22, DEC 10 and F6. At 106 BPM use brief retrigs on step 6 and again on step 12 with a faster rate. Keep the same hit level on both groups.

<span aria-hidden="true">🎛️</span> **Experiment.** Increase GRAN on a separate weak noise layer instead of speeding up the retrig. Compare rhythmic jitter with timbral jitter.

<span aria-hidden="true">🎵</span> **Use it.** Place three chirps between steady drums, retaining one group as a repeated signature.

**Optional references.** [Warp release](https://aphextwin.bandcamp.com/track/bucephalus-bouncing-ball)

## 238 — Put a rush before a hydraulic impact

Put an audible rush just before a heavy impact. Compare the two timings so the lead-in feels like part of one action.

<span aria-hidden="true">👂</span> **Listen.** Hear a short rush and a low closure as separate cues in an imagined pressure release.

<span aria-hidden="true">🧰</span> **Set up.** Sequence [195](25-percussion-foundations.md#195--shape-a-noise-burst) on step 3 with NDEC 37, BASE 38 and NLEV 52. Add [193](25-percussion-foundations.md#193--tune-a-sine-kick-by-its-tail) at step 5 with SDEP 11 and DEC 43.

Start at 98 BPM with both tracks dry and centered.

<span aria-hidden="true">🎛️</span> **Experiment.** Move the noise one step closer to the hit, then put it just after the hit. Compare which direction implies the pressure was released before or after contact.

<span aria-hidden="true">🎵</span> **Use it.** Use one short and one long lead-in across a mechanical four-bar phrase.

## 240 — Design a cymbal whose tail seems to break apart

Begin with a recognizable cymbal strike, then let the tail come apart. Leave space after the hit to hear the transition clearly.

<span aria-hidden="true">👂</span> **Listen.** Compare a smooth cymbal tail with the separate grains in the particle snare. Focus on when the tail changes behavior.

<span aria-hidden="true">🧰</span> **Set up.** Use [205](iv-fm-drum-pilot.md#205--metallic-hi-hat) with body DEC 29 and NDEC 53. Put a second layer on a later microtimed trig with body LEV 0, NLEV 50, NDEC 58, BASE 51 and GRAN strong enough to expose separate grains. Compare that layer alone before blending.

<span aria-hidden="true">🎛️</span> **Experiment.** Align the two trigs, then repeat the staggered take. Match initial strike levels and check whether a single continuous tail or an overt second event is heard.

<span aria-hidden="true">🎵</span> **Use it.** Use the most convincing version as the last strike of a phrase, leaving a full bar to hear the change in texture.

## Make an impact that turns into a texture

Build a short sequence that starts with a falling-machine hit or hydraulic impact. Use a glass-like strike or altered hand drum for the middle. Add an insect-like click or particle snare as the rhythm becomes denser.

Give the last cymbal version a tail that breaks into grains. Save a dry pass and an altered pass. Listen for three things in order: a solid hit, a recognizable ringing body, and a tail that starts to come apart.

### Check your result

**At the instrument.** Make two matched passes and change only the grain or the timing of the ring. Mark where the texture breaks into particles. If they vanish, leave more space after the strike.

<span aria-hidden="true">🎵</span> **In the music.** Use a clear ring near one end of the arrangement and a fragmented version near the other. Leave one transition exposed so you can hear the space between them.

<span aria-hidden="true">🎵</span> **Try it in a new part.** Put the fragmented hit before an unprocessed hit in a new groove. If the second hit disappears, lower SRR or give the first hit more space.

**Chapter assignment.** Arrange an eight-bar study that moves from clear ring to exposed grains. Deliver a dry pass and one altered pass, marking the time and settings of each transition.
