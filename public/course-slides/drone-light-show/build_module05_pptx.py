"""Build Module 5 — Show operations as an editable PPTX."""

from __future__ import annotations

import os
import shutil

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "module-05", "assets")
OUT = os.path.join(ROOT, "module-05-show-operations.pptx")

NAVY = RGBColor(0x0D, 0x14, 0x1C)
NAVY_MID = RGBColor(0x15, 0x20, 0x2C)
NAVY_SOFT = RGBColor(0x1C, 0x2A, 0x3A)
ACCENT = RGBColor(0xF5, 0xA6, 0x23)
TEXT = RGBColor(0xE8, 0xED, 0xF3)
MUTED = RGBColor(0xB7, 0xC2, 0xCE)
WHITE = RGBColor(0xF4, 0xF7, 0xFB)
INK = RGBColor(0x0D, 0x14, 0x1C)

W = Inches(13.333)
H = Inches(7.5)
TOTAL = 24


def rgb_of(shape, color):
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def set_run(run, text, size=18, bold=False, color=TEXT, font="Calibri"):
    run.text = text
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = font


def add_textbox(slide, l, t, w, h, text, size=18, bold=False, color=TEXT, align=PP_ALIGN.LEFT, font="Calibri"):
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    set_run(run, text, size, bold, color, font)
    return box


def add_rich(slide, l, t, w, h, lines, size=16, color=TEXT, space_after=8, bullet=False):
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = PP_ALIGN.LEFT
        p.space_after = Pt(space_after)
        run = p.add_run()
        set_run(run, ("•  " if bullet else "") + line, size, False, color)
    return box


def add_footer(slide, n):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(7.12), Inches(12.2), Inches(0.015))
    rgb_of(line, RGBColor(0x5A, 0x42, 0x18))
    add_textbox(slide, 0.55, 7.16, 4.6, 0.28, "IntelliAfrica  ·  Drone Light Show", 11, False, MUTED)
    add_textbox(slide, 5.1, 7.16, 5.5, 0.28, "Module 5  ·  Show operations", 11, False, MUTED, PP_ALIGN.CENTER)
    add_textbox(slide, 11.2, 7.16, 1.55, 0.28, f"{n:02d} / {TOTAL:02d}", 11, False, MUTED, PP_ALIGN.RIGHT)


def blank(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = NAVY
    return slide


def header(slide, eyebrow, title, lede=None):
    add_textbox(slide, 0.55, 0.28, 12.2, 0.3, eyebrow.upper(), 12, True, ACCENT)
    add_textbox(slide, 0.55, 0.55, 12.2, 0.65, title, 26, True, WHITE)
    if lede:
        add_textbox(slide, 0.55, 1.18, 12.2, 0.5, lede, 15, False, MUTED)


def fit_image(path, max_w, max_h):
    with Image.open(path) as im:
        iw, ih = im.size
    ar = iw / ih
    if ar > max_w / max_h:
        return max_w, max_w / ar
    return max_h * ar, max_h


def picture(slide, name, l, t, max_w, max_h):
    path = os.path.join(ASSETS, name)
    w, h = fit_image(path, max_w, max_h)
    return slide.shapes.add_picture(path, Inches(l), Inches(t), Inches(w), Inches(h))


def card(slide, l, t, w, h, fill=NAVY_MID):
    sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(l), Inches(t), Inches(w), Inches(h))
    rgb_of(sh, fill)
    sh.adjustments[0] = 0.08
    return sh


def copy_shared_assets():
    os.makedirs(ASSETS, exist_ok=True)
    shared = {
        os.path.join(ROOT, "module-03", "assets", "title-show.jpeg"): "title-show.jpeg",
        os.path.join(ROOT, "module-03", "assets", "live-checklist.png"): "live-checklist.png",
        os.path.join(ROOT, "module-03", "assets", "live-controls.png"): "live-controls.png",
        os.path.join(ROOT, "module-03", "assets", "show-flow.png"): "show-flow.png",
    }
    for src, name in shared.items():
        if os.path.isfile(src):
            shutil.copy2(src, os.path.join(ASSETS, name))


def build():
    copy_shared_assets()
    prs = Presentation()
    prs.slide_width = W
    prs.slide_height = H
    n = 0

    def next_slide():
        nonlocal n
        n += 1
        return blank(prs)

    s = next_slide()
    add_textbox(s, 0.55, 2.0, 6.4, 0.32, "COURSE  ·  DRONE LIGHT SHOW", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.35, 6.5, 1.5, "Show operations", 40, True, WHITE)
    add_textbox(
        s,
        0.55,
        4.05,
        6.4,
        0.95,
        "Module 5 — operator workflow, rehearsal and abort, lights and clock, then the site brief.",
        17,
        False,
        MUTED,
    )
    for i, (label, active) in enumerate(
        [("Studio", False), ("Protocol", False), ("Live", False), ("Server", False), ("Ops", True)]
    ):
        x = 0.55 + i * 1.15
        sh = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(5.2), Inches(1.05), Inches(0.38))
        rgb_of(sh, ACCENT if active else NAVY_SOFT)
        sh.adjustments[0] = 0.5
        add_textbox(s, x, 5.23, 1.05, 0.34, label, 11, True, INK if active else ACCENT, PP_ALIGN.CENTER)
    picture(s, "title-show.jpeg", 7.2, 1.2, 5.55, 5.4)

    s = next_slide()
    header(s, "Course map", "The file is designed. Tonight you run it.")
    items = [
        ("01–02", "Studio / Protocol", "A checked .skyc and named messages."),
        ("03–04", "Live / Server", "Console, radios, RTK, virtual flock."),
        ("05", "Operations", "Seats, rehearsal, abort, crew, clock."),
    ]
    for i, (num, title, body) in enumerate(items):
        x = 0.55 + i * 4.2
        card(s, x, 1.45, 4.0, 5.15)
        if i == 2:
            b = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.45), Inches(4.0), Inches(5.15))
            b.fill.background()
            b.line.color.rgb = ACCENT
            b.line.width = Pt(1.75)
            b.adjustments[0] = 0.08
        add_textbox(s, x + 0.22, 1.7, 3.55, 0.4, num, 14, True, ACCENT)
        add_textbox(s, x + 0.22, 2.2, 3.55, 1.1, title, 22, True, WHITE)
        add_textbox(s, x + 0.22, 3.5, 3.55, 2.6, body, 16, False, MUTED)

    s = next_slide()
    header(s, "Outcomes", "By the end of this module you can")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Sit the Live commander seat and walk the checklist without skipping red items.",
            "Rehearse with virtual UAVs, then name hold, abort, and recovery in the right order.",
            "Keep lights, UAV telemetry, and the show clock on the same night.",
            "Take a .skyc from Studio onto pads, mapping, upload, and authorize.",
            "Brief a crew and write contingencies before anyone clicks Authorize.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "title-show.jpeg", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lessons", "Six lessons, one show night")
    lessons = [
        ("01", "Live operator workflow"),
        ("02", "Rehearsal, hold, abort, recovery"),
        ("03", "Lights, telemetry, show clock"),
        ("04", "Design file to on-site execution"),
        ("05", "Crew briefings and contingencies"),
        ("06", "Practical workflow review"),
    ]
    for i, (num, title) in enumerate(lessons):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.4 + r * 2.7
        card(s, x, y, 4.0, 2.5)
        add_textbox(s, x + 0.22, y + 0.35, 3.55, 0.5, num, 16, True, ACCENT)
        add_textbox(s, x + 0.22, y + 1.0, 3.55, 1.1, title, 18, True, WHITE)

    s = next_slide()
    header(s, "Lesson 1", "Skybrush Live operator workflow")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Live is the commander console. One person owns Authorize, Suspend, CRTH, Land, and HALT.",
            "Other Live seats may watch. Authentication on Server splits who may command.",
            "Module 3 taught the buttons. This lesson is the cadence: scan, speak, then press.",
            "If the Server LED is red, you are not an operator yet — you are a spectator of a dead hub.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "live-checklist.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 1", "One commander, other seats watch")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Several Live clients can share one Server. Only one seat should own Authorize and abort.",
            "Observers: UAV list, 3D, CONN. They call problems. They do not press HALT.",
            "Authentication on Server is how you stop two people commanding the same flock.",
            "Sidekick is not a second Live. It is the independent radio if Live or Wi-Fi dies.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "operator-scan.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 1", "The scan after takeoff")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "UAV list: every mapped ID present, RTK+, no growing position error.",
            "Map / 3D: hull still matches the pads you approved.",
            "Server widget: green LED, RTK CONN, clock sync in the tooltip.",
            "Clocks panel: time to zero, and whether you are on auto or RC start.",
            "Call problems out loud. Do not silently click abort while the crew is watching the art.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "operator-scan.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 2", "Rehearsal before a paid night")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "virtual_uavs first: mapping, upload, authorize, and abort language with no airframes.",
            "Lights-only: Studio programme vs solid override vs off — confirm from the audience sightline.",
            "Partial fleet: power a subset, assign spares, re-upload failed icons.",
            "Dress rehearsal: clock + music + crew calls. Stop the show on purpose once.",
            "A rehearsal that never aborts has not rehearsed the hard part.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "rehearsal-ladder.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 2", "Hold — Suspend and Resume")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Suspend / Resume (Pro) slows and freezes the show clock. Interactive holds, not a kill.",
            "After Suspend, the Clocks panel can lie about show time. Trust the hold, then Resume on the commander’s call.",
            "Hold is for weather, a late cue, or a single bird you can isolate. It is not a substitute for CRTH.",
            "Practice the call: “Hold.” “Held.” “Resume on my mark.”",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "live-controls.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 2", "Abort and recovery")
    picture(s, "abort-tree.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Lesson 2", "Recovery is a new checklist, not a rewind")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "After Land or CRTH: count airframes, pull logs, do not re-arm a mixed upload.",
            "Remap if anyone swapped pads. Approve placement again — Live will not take that risk for you.",
            "Re-upload until every icon is green. A yellow bird is not “close enough.”",
            "Revoke authorize only works before start. After start, you abort, then start the checklist again.",
            "Write what was pressed and when. The scribe’s notes are the debrief.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "show-flow.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 3", "Lighting, telemetry, and the show clock")
    picture(s, "clock-lights-telemetry.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Lesson 3", "Lights are a show cue, not a decoration")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Play the Studio programme for the real show. That is SHOW-SETLIGHTS with the designed cue sheet.",
            "Solid override is for ident, pad checks, and rehearsal — one colour so mapping mistakes shout.",
            "Off on the ground if the venue asks, or if you need dark for RTK / compass work.",
            "Do not change light mode after authorize unless the brief says so. The audience sees the change first.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "title-show.jpeg", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 3", "Telemetry and clock must agree with music")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Start time: local clock, or SMPTE if a MIDI timecode device is on Server.",
            "Automatic start waits for clock zero. RC start is safer: press the show-start switch at zero.",
            "Outdoor birds sync on GPS. If the Live/Server laptop clock is wrong, formations miss the track.",
            "Watch UAV-INF and CONN while the clock runs down. A red RTK CONN before zero is a hold, not a hope.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "clock-lights-telemetry.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 4", "From design file to on-site execution")
    picture(s, "design-to-site.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Lesson 4", "The site must match the Blender file")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Same .skyc you validated. If the count does not match the aircraft you brought, stop.",
            "Origin, heading, altitude reference, RTK source — yellow hull on the pads.",
            "Adapt venue (Pro) only if trees, audience, or grid changed. Validate in Viewer before you fly the rewrite.",
            "Geofence on MAVLink 2. Upload until green. SHOW mode. Safety switch. Then authorize.",
            "This is execution of Modules 1–4, not a new product. Skip a red checklist item and you skip physics.",
        ],
        14,
        TEXT,
        9,
        bullet=True,
    )
    picture(s, "live-checklist.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 5", "Crew briefings")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Name the Live commander. Only that seat presses abort.",
            "Name Server/RTK, pad/mapping, Sidekick, show/music, and a scribe.",
            "Read the show length, max AHL, geofence, start method, and the hold call.",
            "Point at the independent kill path. If Live dies, Sidekick still has to work.",
            "This brief happens before power-on, not while the clock is at minus thirty.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "crew-roles.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Lesson 5", "Briefing agenda — read it out")
    agenda = [
        ("1  Seats", "Commander, Server/RTK, pads, Sidekick, music, scribe."),
        ("2  File", "Show title, drone count, duration, max AHL."),
        ("3  Start", "Auto clock or RC switch. Time cue with music."),
        ("4  Hold", "Who says Hold. Suspend then Resume on mark."),
        ("5  Abort", "CRTH first if planned. Land. HALT last."),
        ("6  Stop", "Weather, crowd, red CONN, mixed upload — do not authorize."),
    ]
    for i, (title, body) in enumerate(agenda):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.4 + r * 2.7
        card(s, x, y, 4.0, 2.5)
        add_textbox(s, x + 0.18, y + 0.25, 3.65, 0.55, title, 16, True, ACCENT)
        add_textbox(s, x + 0.18, y + 0.95, 3.65, 1.3, body, 15, False, TEXT)

    s = next_slide()
    header(s, "Lesson 5", "Contingency planning")
    rows = [
        ("Lost Live LED", "Do not invent a second commander. Sidekick / Server first."),
        ("RTK dies mid-show", "Hold if Pro suspend exists; otherwise CRTH or land per brief."),
        ("One bird out", "Sacrifice one rather than scatter the flock. Then recover."),
        ("Upload mixed green", "Do not authorize. Re-upload. Swap a spare."),
        ("Clock vs music", "RC start if laptop time is suspect. Do not guess zero."),
        ("Crowd / weather", "Hold or CRTH. Never HALT as a first thought."),
    ]
    for i, (title, body) in enumerate(rows):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.4 + r * 2.7
        card(s, x, y, 4.0, 2.5)
        add_textbox(s, x + 0.18, y + 0.2, 3.65, 0.7, title, 16, True, ACCENT)
        add_textbox(s, x + 0.18, y + 1.0, 3.65, 1.25, body, 14, False, TEXT)

    s = next_slide()
    header(s, "Lesson 6", "Practical Skybrush show workflow review")
    picture(s, "workflow-review.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Lesson 6", "Say it in one breath")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Studio exports .skyc. Protocol names SHOW, UAV, CLK, AUTH.",
            "Server owns radios, RTK, and every Live seat.",
            "Live walks ten checklist steps, then the coloured abort row.",
            "Operations: one commander, a rehearsed hold, a written abort, a clock that matches music.",
            "If you cannot say who presses HALT, you are not ready to authorize.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "design-to-site.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Practice", "Module 5 lab")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "On virtual_uavs: load a .skyc, map, upload, authorize, Suspend, Resume, then Land.",
            "Write a one-page crew brief: seats, start method, hold call, abort order, Sidekick owner.",
            "Walk a design-to-site table: file name, drone count, origin, heading, RTK, geofence.",
            "Time a dress-rehearsal clock against a music cue. Note laptop vs GPS risk.",
            "Debrief: what was pressed, when, and whether recovery restarted the checklist.",
        ],
        14,
        TEXT,
        9,
        bullet=True,
    )
    picture(s, "rehearsal-ladder.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Course close", "Five pieces, one show night")
    wrap = [
        ("Studio", "Author .skyc."),
        ("Protocol", "Name the messages."),
        ("Live", "Operator console."),
        ("Server", "Radios and RTK."),
        ("Ops", "Crew, clock, abort."),
    ]
    for i, (title, body) in enumerate(wrap):
        x = 0.45 + i * 2.55
        card(s, x, 1.45, 2.4, 3.6)
        add_textbox(s, x + 0.12, 1.65, 2.15, 0.7, title, 16, True, ACCENT)
        add_textbox(s, x + 0.12, 2.5, 2.15, 2.2, body, 15, False, TEXT)
    add_textbox(
        s,
        0.55,
        5.25,
        12.2,
        1.4,
        "This course still does not authorise public flying. Next real skill is a dry run with virtual UAVs, then a tiny outdoor grid under a proper site brief.",
        16,
        False,
        MUTED,
    )

    s = next_slide()
    header(s, "Reference", "Keep the Live tutorial next to this deck")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Show in 10 steps: docs.skybrush.io/public/skybrush-live-doc/latest/tutorials/show-in-10-steps/",
            "Show control panel, start time, mapping, upload, preflight, authorize.",
            "Server: docs.skybrush.io/public/skybrush-server-doc/latest/",
            "Studio: docs.skybrush.io/public/skybrush-studio-for-blender/latest/",
            "CollMot’s warning still stands: firmware, Live, and Server docs before you fly.",
        ],
        14,
        TEXT,
        9,
        bullet=True,
    )
    picture(s, "workflow-review.png", 7.1, 1.35, 5.65, 5.3)

    assert n == TOTAL, n
    for i, slide in enumerate(prs.slides, start=1):
        add_footer(slide, i)
    prs.save(OUT)
    print("Wrote", OUT, "slides", n)


if __name__ == "__main__":
    build()
    desktop = os.path.join(os.path.expanduser("~"), "Desktop", "Module 5 Show operations.pptx")
    courses = os.path.join(
        os.path.expanduser("~"),
        "Desktop",
        "221117328",
        "intelliafrica courses",
        "Module 5 Show operations.pptx",
    )
    shutil.copy2(OUT, desktop)
    os.makedirs(os.path.dirname(courses), exist_ok=True)
    shutil.copy2(OUT, courses)
    print("Copied to Desktop and course folder")
