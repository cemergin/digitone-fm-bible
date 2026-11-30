from dataclasses import dataclass
from html import escape
from pathlib import Path
import re
import shutil
from urllib.parse import urlsplit, urlunsplit

from markdown import Markdown
from markdown.extensions.toc import TocExtension

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
VOLUMES = (
    ("FM foundations", "Hear how operators, ratios and envelopes shape a note."),
    ("Instruments", "Build keys, bass, mallets, brass and a kick."),
    ("Experiments", "Make drones, mechanical gestures and patterns that evolve."),
    ("Rhythm laboratory", "Shape kicks, hats, hand drums and granular percussion."),
)
EXERCISE = re.compile(r"^(#{1,2}) (\d{3}) — (.+)$", re.MULTILINE)
LESSON_HEADING = re.compile(r'(<h[12] id="[^"]+">(\d{3}) — [^\n]+?</h[12]>)\n<p>([^\n]+)</p>')
CHAPTER_HEADING = re.compile(r"# Chapter (\d+) — (.+)")
SPECTRUM_LESSONS = {"001", "002", "003", "004", "005", "006", "014", "089", "137", "145"}
PILOT_IDS = {
    "001", "002", "003", "004", "009", "065", "073", "081", "089", "113",
    "129", "137", "145", "153", "185", "192", "201", "205", "217", "239",
}


@dataclass
class Exercise:
    number: str
    title: str
    source: Path
    anchor: str

    @property
    def volume(self):
        return (int(self.number) - 1) // 64 + 1

    @property
    def href(self):
        return self.source.relative_to(ROOT).with_suffix(".html").as_posix() + "#" + self.anchor


@dataclass
class Chapter:
    number: int
    title: str
    source: Path

    @property
    def href(self):
        return self.source.relative_to(ROOT).with_suffix(".html").as_posix()


def slug(text, separator="-"):
    return re.sub(r"[^\w -]", "", text.lower()).replace(" ", separator)


def convert_links(html):
    def replace(match):
        raw_url = match[1]
        parsed = urlsplit(raw_url)
        if parsed.scheme or parsed.netloc or not parsed.path.endswith(".md"):
            return match[0]
        route = Path(parsed.path).with_suffix(".html").as_posix()
        if raw_url.startswith("../"):
            route = "../" + route.removeprefix("../")
        return 'href="' + urlunsplit(("", "", route, parsed.query, parsed.fragment)) + '"'

    return re.sub(r'href="([^"]+)"', replace, html)


def shell(title, body, *, base="", extra_script=""):
    full_title = "The FM Bible" if not title else f"{escape(title)} · The FM Bible"
    scripts = f'<script src="{base}app.js" defer></script>'
    if extra_script:
        scripts += f'<script src="{base}{extra_script}" defer></script>'
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A hands-on course in FM synthesis for the Elektron Digitone II.">
<title>{full_title}</title>
<link rel="stylesheet" href="{base}style.css">
{scripts}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap nav">
<a class="brand" href="{base}index.html"><span class="brand-icon" aria-hidden="true">∿</span> FM BIBLE</a>
<nav aria-label="Main">
<a href="{base}index.html#lessons">Lessons</a><a href="{base}reference/fm-building-blocks.html">Building blocks</a><a href="{base}labs.html">Labs</a><a href="{base}reference/classic-songs.html">Songs</a><a href="{base}library.html">Library</a><a href="{base}CURRICULUM.html">Roadmap</a>
</nav>
</div></header>
<main id="main">{body}</main>
<footer class="wrap footer"><span>The FM Bible · Digitone II study guide</span><a href="https://github.com/cemergin/digitone-fm-bible">Source on GitHub</a></footer>
</body>
</html>
"""


def library(references):
    entries = []
    for source in references:
        title = source.read_text().splitlines()[0].removeprefix("# ")
        href = source.relative_to(ROOT).with_suffix(".html").as_posix()
        entries.append(f'<li><a href="{href}">{escape(title)}</a></li>')
    return shell("Library", f"""<div class="wrap prose"><p class="eyebrow">Read and listen</p><h1>Research library</h1>
<p>Find listening guides, synthesis research and the Digitone II controls used in the lessons.</p>
<ul class="library-list">{"".join(entries)}</ul></div>""")


def chapter_picker(chapters):
    groups = []
    for volume, (title, _) in enumerate(VOLUMES, 1):
        entries = "".join(
            f'<li><a href="{chapter.href}"><span class="mono">{chapter.number:02}</span> '
            f'{escape(chapter.title)}</a></li>'
            for chapter in chapters if (chapter.number - 1) // 8 + 1 == volume
        )
        groups.append(f'<section><h3>{escape(title)}</h3><ol>{entries}</ol></section>')
    return ('<details class="chapter-picker" id="chapter-picker"><summary>Choose a chapter</summary>'
            f'<div class="chapter-groups">{"".join(groups)}</div></details>')


def chapter_navigation(neighbors, label):
    previous, following = neighbors
    links = ['<a class="chapter-all" href="../index.html#chapter-picker">All chapters</a>']
    for chapter, relation, caption in (
        (previous, "prev", "← Previous chapter"),
        (following, "next", "Next chapter →"),
    ):
        if chapter:
            link = (f'<a class="chapter-{relation}" rel="{relation}" href="../{chapter.href}">'
                    f'<span>{caption}</span><strong>{chapter.number}. {escape(chapter.title)}</strong></a>')
            if relation == "prev":
                links.insert(0, link)
            else:
                links.append(link)
    return f'<nav class="chapter-nav" aria-label="{label}">{"".join(links)}</nav>'


def home(exercises, chapters):
    sections = []
    for volume, (title, description) in enumerate(VOLUMES, 1):
        items = [item for item in exercises if item.volume == volume]
        if not items:
            continue
        search_context = f"{title} {description}" if volume == 4 else title
        rows = "".join(
            f'<li data-pilot="{str(item.number in PILOT_IDS).lower()}" '
            f'data-search="{escape(f"{item.number} {item.title} {search_context}", quote=True)}">'
            f'<a href="{item.href}"><span class="mono lesson-id">{item.number}</span>'
            f'<span>{escape(item.title)}</span><span class="completion" data-check="{item.number}" aria-label="Complete" hidden>✓</span></a></li>'
            for item in items
        )
        sections.append(f'<section class="volume"><p class="eyebrow">Volume {volume}</p>'
                        f'<h3>{title}</h3><p>{description}</p><ul>{rows}</ul></section>')
    return shell("", f"""<section class="wrap hero">
<div><p class="eyebrow">Elektron Digitone II · Study guide</p>
<h1>The FM<br>Bible<span>.</span></h1>
<p class="deck">Learn to hear what each operator does. Start with a sine wave and work toward instruments, rhythms and longer pieces.</p>
<div class="actions"><a class="button primary" href="{exercises[0].href}">Start with a sine</a><a class="button" href="labs.html">Open the labs</a></div>
</div>
<div class="scope"><div class="scope-label"><span>02 / SINE OPERATORS</span><span>220 Hz</span></div>
<canvas id="hero-wave" width="900" height="440" aria-hidden="true"></canvas>
<div class="scope-foot"><label for="hero-index">Modulation index <output id="hero-value" for="hero-index">1.20</output></label>
<input type="range" id="hero-index" min="0" max="5" step=".05" value="1.2">
<p>Change the shape here. Hear it in the <a href="demos/fm-listening-lab.html">listening lab</a>.</p></div></div>
</section>
<section class="wrap course" id="lessons">
<div class="course-heading"><div><p class="eyebrow">Practice course</p><h2>Lessons</h2></div>
<p class="mono" data-progress data-total="{len(exercises)}">{len(exercises)} exercises</p></div>
{chapter_picker(chapters)}
<div class="course-filters"><div><label for="lesson-filter">Find a lesson</label>
<input id="lesson-filter" type="search" placeholder="Try bass, feedback or drum" autocomplete="off"></div>
<label class="pilot-filter"><input id="pilot-filter" type="checkbox"> Show the 20-exercise pilot</label></div>
<p id="filter-empty" role="status" hidden>No matching lessons.</p>
<div class="volume-grid">{"".join(sections)}</div>
<p class="hardware">Recipes target Digitone II OS 1.12 and await hardware testing. The <a href="CURRICULUM.html">full roadmap</a> lays out 256 exercises.</p>
</section>""")


LAB_PAGES = (
    ("labs.html", "All labs"),
    ("synth.html", "Synth Studio"),
    ("demos/fm-listening-lab.html", "Two-operator"),
    ("routing.html", "Operator routing"),
    ("rhythm.html", "Rhythm"),
)


def lab_navigation(current, base=""):
    links = []
    for path, label in LAB_PAGES:
        active = ' aria-current="page"' if path == current else ""
        links.append(f'<a href="{base}{path}"{active}>{label}</a>')
    return '<nav class="lab-navigation" aria-label="Switch labs">' + "".join(links) + "</nav>"


def add_lab_chrome(html, current, base=""):
    if 'href="labs.css"' not in html:
        html = html.replace("</head>", f'<link rel="stylesheet" href="{base}labs.css">\n</head>')
    return html.replace("<!-- LAB NAV -->", lab_navigation(current, base))



def labs():
    return shell("Labs", """<div class="wrap prose">
<!-- LAB NAV --><h1>FM labs</h1>
<p>Explore a signal or a rhythm in the browser before programming the hardware patch.</p>
<section class="lab-card"><h2>FM Synth Studio</h2><p>Play a keyboard, patch four operators, and watch the sound change in real time.</p>
<a class="button primary" href="synth.html">Play the FM synth</a></section>
<section class="lab-card"><h2>FM exploration lab</h2><p>Compare carrier shapes, ratio and index while listening and watching the live waveform.</p>
<a class="button primary" href="demos/fm-listening-lab.html">Open the FM exploration lab</a></section>
<section class="lab-card"><h2>Parallel and serial routing</h2><p>Listen to two independent operator pairs or one cascade. Change the output mix and test where the upstream modulator is audible.</p>
<a class="button primary" href="routing.html">Open the routing lab</a></section>
<section class="lab-card"><h2>Accents in 9/8</h2><p>Compare evenly spaced eighth notes with two accent groupings. Toggle steps to hear your own dum and tek pattern.</p>
<a class="button primary" href="rhythm.html">Open the rhythm lab</a></section>
</div>""")


def render_markdown(source, total, neighbors=None):
    content = source.read_text()
    title = content.splitlines()[0].removeprefix("# ")
    parser = Markdown(extensions=["tables", "fenced_code", TocExtension(slugify=slug)])
    html = convert_links(parser.convert(content))
    base = "../" if source.parent != ROOT else ""
    if source.parent.name == "lessons":
        html = LESSON_HEADING.sub(
            lambda match: (match[1] + f'<p class="exercise-intro">{match[3]}</p>'
                           + practice_controls(match[2], base)), html
        )
    if neighbors is not None:
        heading, _, paragraphs = html.partition("\n<p>")
        intro, _, body = paragraphs.partition("</p>")
        before_loop, loop, practice_body = body.partition('<h3 id="loop-while-you-tweak">')
        if loop:
            body = ('<section class="chapter-starter">' + before_loop + '</section>'
                    + loop + practice_body)
        html = (f'{heading}\n<p class="chapter-intro">{intro}</p>'
                + chapter_navigation(neighbors, "Chapter navigation")
                + body + chapter_navigation(neighbors, "Continue through the course"))
    progress = f'<p class="mono" data-progress data-total="{total}"></p>' if source.parent.name == "lessons" else ""
    chapter_class = " chapter-page" if neighbors is not None else ""
    return shell(title, f'<article class="wrap prose{chapter_class}">{progress}{html}</article>', base=base)


def practice_controls(number, base):
    activity = ""
    if number in SPECTRUM_LESSONS:
        activity = f'<a href="{base}demos/fm-listening-lab.html">Try it in the spectrum lab</a>'
    elif number in {"017", "019", "020"}:
        activity = f'<a href="{base}routing.html">Compare the operator paths</a>'
    elif number == "217":
        activity = f'<a href="{base}rhythm.html">Play the 9/8 pattern</a>'
    return (f'<p class="practice-controls"><button class="practice" type="button" data-lesson="{number}" '
            f'aria-pressed="false">Mark as practiced</button>{activity}</p>')


def verify_links():
    id_pattern = re.compile(r'\bid="([^"]+)"')
    link_pattern = re.compile(r'\b(?:href|src)="([^"]+)"')
    ids = {path: set(id_pattern.findall(path.read_text())) for path in DIST.rglob("*.html")}
    for path in ids:
        for raw_url in link_pattern.findall(path.read_text()):
            parsed = urlsplit(raw_url)
            if parsed.scheme or parsed.netloc:
                continue
            target = (path.parent / parsed.path).resolve() if parsed.path else path
            if not target.is_file():
                raise ValueError(f"{path.relative_to(DIST)} has missing file {raw_url}")
            if parsed.fragment and target in ids and parsed.fragment not in ids[target]:
                raise ValueError(f"{path.relative_to(DIST)} has missing anchor {raw_url}")


def build():
    lessons = sorted((ROOT / "lessons").glob("*.md"))
    references = sorted((ROOT / "reference").glob("*.md"))
    chapters = []
    for source in lessons:
        heading = CHAPTER_HEADING.fullmatch(source.read_text().splitlines()[0])
        if heading:
            chapters.append(Chapter(int(heading[1]), heading[2], source))
    chapters.sort(key=lambda chapter: chapter.number)
    if [chapter.number for chapter in chapters] != list(range(1, 33)):
        raise ValueError("The course must have chapters 1–32 in order.")
    neighbors = {
        chapter.source: (previous, following)
        for chapter, previous, following in zip(chapters, [None, *chapters[:-1]], [*chapters[1:], None])
    }
    exercises = sorted(
        (Exercise(number, title, source, slug(f"{number} — {title}"))
         for source in lessons for _, number, title in EXERCISE.findall(source.read_text())),
        key=lambda exercise: exercise.number,
    )
    identifiers = [item.number for item in exercises]
    if len(identifiers) != len(set(identifiers)):
        raise ValueError("Exercise numbers must be unique.")
    if PILOT_IDS - set(identifiers):
        raise ValueError("The 20-exercise pilot is missing an exercise.")
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    for source in [ROOT / "README.md", ROOT / "CURRICULUM.md", *lessons, *references]:
        output = DIST / source.relative_to(ROOT).with_suffix(".html")
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(render_markdown(source, len(exercises), neighbors.get(source)))
    for filename in ("style.css", "app.js", "rhythm.js", "routing.js", "synth.css", "synth.js", "labs.css"):
        shutil.copyfile(ROOT / "site" / filename, DIST / filename)
    rhythm_content = (ROOT / "site" / "rhythm.html").read_text()
    (DIST / "demos").mkdir(exist_ok=True)
    demo = (ROOT / "demos/fm-listening-lab.html").read_text()
    demo_path = "demos/fm-listening-lab.html"
    demo = re.sub(r'<nav aria-label="Labs">.*?</nav>', "<!-- LAB NAV -->", demo, count=1)
    (DIST / demo_path).write_text(add_lab_chrome(demo, demo_path, "../"))
    for filename in ("routing.html", "synth.html"):
        page = (ROOT / "site" / filename).read_text()
        (DIST / filename).write_text(add_lab_chrome(page, filename))
    for filename, html in (
        ("index.html", home(exercises, chapters)),
        ("labs.html", add_lab_chrome(labs(), "labs.html")),
        ("library.html", library(references)),
        ("rhythm.html", add_lab_chrome(shell("Accents in 9/8", rhythm_content, extra_script="rhythm.js"), "rhythm.html")),
    ):
        (DIST / filename).write_text(html)
    verify_links()
    print(f"Built and checked {len(list(DIST.rglob('*.html')))} pages and {len(exercises)} exercises.")


if __name__ == "__main__":
    build()
