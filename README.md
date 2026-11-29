# The FM Bible

A hands-on FM synthesis course for the Elektron Digitone II. Start with a sine wave, learn to hear what each operator does, and build sounds you can put in a pattern. [Open the course on GitHub Pages](https://cemergin.github.io/digitone-fm-bible/)

## Start here

1. Open the [two-operator listening lab](demos/fm-listening-lab.html) in a browser. It plays original synthesized examples and works offline.
2. Set up a [practice track](reference/digitone-ii.md#practice-track), then work through [Chapter 1's eight FM Tone lessons](lessons/01-fm-fundamentals.md).
3. Continue with [Chapter 2 on feedback and waveform](lessons/02-feedback.md), [instrument studies](CURRICULUM.md#volume-ii--instruments-and-musical-vocabulary), and [experimental sound design](CURRICULUM.md#volume-iii--experimental-sound-design).
4. Work through [FM Drum fundamentals](lessons/25-percussion-foundations.md), then work through the [Rhythm Laboratory](CURRICULUM.md#volume-iv--the-rhythm-laboratory) to the full FM Drum capstone.
5. Consult the [OS 1.12 machine reference](reference/digitone-ii.md), [research bibliography](reference/bibliography.md), and [curriculum](CURRICULUM.md) as you go.

The [20-exercise pilot](CURRICULUM.md#pilot-v01) is available as a shorter path through the four volumes. The [curriculum](CURRICULUM.md) links all four volumes and 256 exercises, from basic operators and recorded listening studies to cinematic sound and the FM Drum orchestra. All Digitone II recipes target OS 1.12 and are **awaiting hardware testing**. The listening lab uses an idealized two-sine phase-modulation model.

Use the [practice sequence](CURRICULUM.md#how-to-practice) when you want to turn a patch recipe into an ear-training and arrangement session. Each chapter has a **Check your result** section.

## Contributing a hardware check

Start with a spare pattern. Record the exercise ID, machine, OS, input note and length, synth settings, any filter or AMP changes, and what you heard against the expected result. For comparisons, use the same note, velocity, and recording gain in both takes. Include an original dry recording or a patch export you have permission to share. A second reader should be able to recreate the result from the written settings.

## Research and listening

- [Study Guide resource index](reference/study-guide-resources.md)
- [Video studies and timestamped follow-alongs](reference/video-studies.md)
- [Academic and cinematic sound-design sources](reference/academic-and-cinematic.md)
- [Two core FM books](reference/core-books.md)
- [Interactive lesson notes](reference/interactive-lessons.md)
- [Classic FM song studies](reference/classic-songs.md)
- [FM history and classic patches](reference/fm-history-and-patches.md)

## Build the site

Install `site/requirements.txt` with Python 3.9 or later, then run `python3 site/build.py`. Open `dist/index.html` or serve `dist/` over HTTP. GitHub Pages uses the same build and publishes the generated files. Practice progress is saved in the reader's browser.
