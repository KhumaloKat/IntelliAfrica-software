"""Build an editable widescreen PPTX from the Module 1 Studio slides."""

from __future__ import annotations

import os

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import nsmap
from pptx.util import Emu, Inches, Pt

ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "module-01", "assets")
OUT = os.path.join(ROOT, "module-01-skybrush-studio.pptx")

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
SLIDE_W = 13.333
SLIDE_H = 7.5


def rgb_of(shape, color: RGBColor):
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def set_run(run, text, size=18, bold=False, color=TEXT, font="Calibri"):
    run.text = text
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = font


def add_textbox(slide, l, t, w, h, text, size=18, bold=False, color=TEXT, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, font="Calibri"):
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    tf.auto_size = None
    try:
        tf._txBody.bodyPr.set("anchor", {MSO_ANCHOR.TOP: "t", MSO_ANCHOR.MIDDLE: "ctr", MSO_ANCHOR.BOTTOM: "b"}[anchor])
    except Exception:
        pass
    p = tf.paragraphs[0]
    p.alignment = align
    set_run(p.add_run() if p.runs else p.runs[0] if False else None, text, size, bold, color, font) if False else None
    if not p.runs:
        run = p.add_run()
    else:
        run = p.runs[0]
    set_run(run, text, size, bold, color, font)
    return box


def write_para(p, text, size=18, bold=False, color=TEXT, space_after=6, align=PP_ALIGN.LEFT, font="Calibri"):
    p.alignment = align
    p.space_after = Pt(space_after)
    run = p.add_run()
    set_run(run, text, size, bold, color, font)
    return p


def add_rich(slide, l, t, w, h, lines, size=18, color=TEXT, space_after=8, bullet=False, numbered=False):
    """lines: list of str or (text, bold)."""
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = PP_ALIGN.LEFT
        p.space_after = Pt(space_after)
        p.level = 0
        if bullet or numbered:
            pPr = p._p.get_or_add_pPr()
            bu = pPr.makeelement(
                "{http://schemas.openxmlformats.org/drawingml/2006/main}buFont",
                {},
            )
        text = line[0] if isinstance(line, tuple) else line
        bold = line[1] if isinstance(line, tuple) else False
        prefix = ""
        if numbered:
            prefix = f"{i + 1}.  "
        elif bullet:
            prefix = "•  "
        run = p.add_run()
        set_run(run, prefix + text, size, bold, color)
    return box


def add_footer(slide, n, total=29):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(7.12), Inches(12.2), Inches(0.015))
    rgb_of(line, RGBColor(0x5A, 0x42, 0x18))
    add_textbox(slide, 0.55, 7.16, 4.5, 0.28, "IntelliAfrica  ·  Drone Light Show", 11, False, MUTED)
    add_textbox(slide, 5.1, 7.16, 5.5, 0.28, "Module 1  ·  Skybrush Studio for Blender", 11, False, MUTED, PP_ALIGN.CENTER)
    add_textbox(slide, 11.2, 7.16, 1.55, 0.28, f"{n:02d} / {total:02d}", 11, False, MUTED, PP_ALIGN.RIGHT)


def blank(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = NAVY
    return slide


def header(slide, eyebrow, title, lede=None):
    add_textbox(slide, 0.55, 0.28, 12.2, 0.32, eyebrow.upper(), 12, True, ACCENT)
    add_textbox(slide, 0.55, 0.55, 12.2, 0.7, title, 28, True, WHITE)
    if lede:
        add_textbox(slide, 0.55, 1.22, 12.2, 0.55, lede, 16, False, MUTED)


def fit_image(path, max_w, max_h):
    with Image.open(path) as im:
        iw, ih = im.size
    ar = iw / ih
    box_ar = max_w / max_h
    if ar > box_ar:
        w = max_w
        h = max_w / ar
    else:
        h = max_h
        w = max_h * ar
    return w, h


def picture(slide, name, l, t, max_w, max_h):
    path = os.path.join(ASSETS, name)
    w, h = fit_image(path, max_w, max_h)
    return slide.shapes.add_picture(path, Inches(l), Inches(t), Inches(w), Inches(h))


def card(slide, l, t, w, h, fill=NAVY_MID):
    sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(l), Inches(t), Inches(w), Inches(h))
    rgb_of(sh, fill)
    sh.adjustments[0] = 0.08
    return sh


def callout(slide, l, t, w, h):
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(l), Inches(t), Inches(0.08), Inches(h))
    rgb_of(bar, ACCENT)
    body = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(l + 0.08), Inches(t), Inches(w - 0.08), Inches(h))
    rgb_of(body, NAVY_SOFT)
    return body


def build():
    prs = Presentation()
    prs.slide_width = W
    prs.slide_height = H
    total = 29

    # 1 title
    s = blank(prs)
    add_textbox(s, 0.55, 2.05, 6.3, 0.35, "COURSE  ·  DRONE LIGHT SHOW", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.4, 6.4, 1.7, "Skybrush Studio\nfor Blender", 40, True, WHITE)
    add_textbox(
        s,
        0.55,
        4.2,
        6.3,
        0.8,
        "Module 1 — design, validate, and export a show file before live playback.",
        18,
        False,
        MUTED,
    )
    for i, (label, active) in enumerate([("Studio", True), ("Protocol", False), ("Live", False), ("Server", False)]):
        x = 0.55 + i * 1.15
        sh = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(5.15), Inches(1.05), Inches(0.38))
        rgb_of(sh, ACCENT if active else NAVY_SOFT)
        sh.adjustments[0] = 0.5
        add_textbox(s, x, 5.18, 1.05, 0.34, label, 12, True, INK if active else ACCENT, PP_ALIGN.CENTER)
    picture(s, "image1.jpeg", 7.15, 1.15, 5.6, 5.5)
    add_footer(s, 1, total)

    # 2 course map
    s = blank(prs)
    header(s, "Course map", "Four parts of this programme", "We follow the Skybrush toolchain. This module is the design desk.")
    items = [
        ("01", "Studio for Blender", "Author formations, lights, takeoff, landing, and export .skyc.", True),
        ("02", "Protocol specification", "How show data and commands move between software and the fleet.", False),
        ("03", "Skybrush Live", "Operator console: upload, clock, rehearsal, abort, and recovery.", False),
        ("04", "Skybrush Server", "Backend that talks to the aircraft and keeps the fleet in sync.", False),
    ]
    for i, (num, title, body, active) in enumerate(items):
        x = 0.55 + i * 3.15
        card(s, x, 2.05, 3.0, 4.55, NAVY_MID)
        if active:
            border = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(2.05), Inches(3.0), Inches(4.55))
            border.fill.background()
            border.line.color.rgb = ACCENT
            border.line.width = Pt(1.5)
            border.adjustments[0] = 0.08
        add_textbox(s, x + 0.18, 2.25, 2.6, 0.35, num, 14, True, ACCENT)
        add_textbox(s, x + 0.18, 2.65, 2.6, 0.9, title, 20, True, WHITE)
        add_textbox(s, x + 0.18, 3.6, 2.6, 2.5, body, 15, False, MUTED)
    add_footer(s, 2, total)

    # 3 outcomes
    s = blank(prs)
    header(s, "Module 1 outcomes", "By the end of this module you can")
    add_rich(
        s,
        0.55,
        1.5,
        7.4,
        4.8,
        [
            "Name the hardware a Skybrush outdoor light-show drone needs.",
            "Install Skybrush Studio for Blender on the current LTS release.",
            "Explain takeoff grid, formations, storyboard, and transitions.",
            "Walk a show from empty scene to a checked .skyc file.",
        ],
        20,
        TEXT,
        16,
        bullet=True,
    )
    callout(s, 8.2, 1.6, 4.5, 3.4)
    add_textbox(s, 8.5, 1.8, 4.0, 0.4, "This module does not", 18, True, ACCENT)
    add_textbox(
        s,
        8.5,
        2.3,
        4.0,
        2.4,
        "Authorise public flying, replace aviation permissions, or replace Skybrush Live operator training. Design first. Fly later.",
        16,
        False,
        TEXT,
    )
    add_footer(s, 3, total)

    # 4 suite
    s = blank(prs)
    header(s, "Suite", "Where Studio sits in Skybrush")
    add_textbox(s, 0.55, 1.45, 7.3, 0.35, "Design and validation", 18, True, ACCENT)
    add_rich(
        s,
        0.55,
        1.85,
        7.3,
        1.8,
        [
            "Studio for Blender — design frontend (this module)",
            "Studio Server — planning backend (cloud community or local licence)",
            "Viewer — 3D review and client preview",
        ],
        16,
        TEXT,
        8,
        bullet=True,
    )
    add_textbox(s, 0.55, 3.7, 7.3, 0.35, "Execution (later modules)", 18, True, ACCENT)
    add_rich(
        s,
        0.55,
        4.1,
        7.3,
        2.0,
        [
            "Live — show management frontend",
            "Server — fleet-control backend",
            "Firmware — ArduCopter-based show firmware on the aircraft",
        ],
        16,
        TEXT,
        8,
        bullet=True,
    )
    callout(s, 8.15, 1.5, 4.55, 4.6)
    add_textbox(s, 8.45, 1.7, 4.05, 0.4, "Studio’s job", 18, True, ACCENT)
    add_textbox(
        s,
        8.45,
        2.2,
        4.05,
        2.6,
        "Turn a Blender scene into trajectories, lights, and notes packed as one .skyc file that Viewer and Live can open.",
        16,
        False,
        TEXT,
    )
    add_textbox(s, 8.45, 5.1, 4.05, 0.5, "Docs: docs.skybrush.io", 13, False, MUTED)
    add_footer(s, 4, total)

    # 5 system
    s = blank(prs)
    header(s, "Equipment", "A light-show drone is a system")
    add_textbox(
        s,
        0.55,
        1.4,
        6.5,
        1.1,
        "Outdoor Skybrush shows use aircraft that can run a modified ArduCopter firmware. Pre-built firmware exists for common autopilot boards; otherwise you compile and flash it.",
        15,
        False,
        MUTED,
    )
    add_textbox(s, 0.55, 2.55, 6.5, 0.35, "Required", 16, True, ACCENT)
    add_rich(
        s,
        0.55,
        2.9,
        6.5,
        2.4,
        [
            "Flight controller that runs ArduPilot (microSD slot, prefer 2 MB flash)",
            "Wi-Fi module (station mode) to the ground-station router",
            "GNSS receiver — RTK strongly recommended",
            "RC receiver",
            "Aerial RGB / RGBW light fixture",
        ],
        15,
        TEXT,
        6,
        bullet=True,
    )
    add_textbox(s, 0.55, 5.45, 6.5, 0.3, "Optional", 16, True, ACCENT)
    add_rich(s, 0.55, 5.75, 6.5, 0.6, ["SiK telemetry radio as a secondary link"], 15, TEXT, 4, bullet=True)
    picture(s, "image2.png", 7.3, 1.4, 5.5, 5.4)
    add_footer(s, 5, total)

    # 6 FC wifi
    s = blank(prs)
    header(s, "Equipment", "Flight controller and Wi-Fi")
    add_textbox(s, 0.55, 1.4, 6.6, 0.3, "Flight controller", 16, True, ACCENT)
    add_rich(
        s,
        0.55,
        1.75,
        6.6,
        1.7,
        [
            "Must run ArduPilot and store the show plus logs on microSD.",
            "2 MB flash (and extra RAM) is strongly recommended — LED driving is memory-heavy.",
            "Older 1 MB boards are a tight fit for Skybrush firmware.",
        ],
        15,
        TEXT,
        6,
        bullet=True,
    )
    add_textbox(s, 0.55, 3.55, 6.6, 0.3, "Wi-Fi", 16, True, ACCENT)
    add_rich(
        s,
        0.55,
        3.9,
        6.6,
        2.6,
        [
            "Each drone joins the ground-station router in station mode.",
            "Used to upload trajectories and stream MAVLink telemetry.",
            "Typical path: modified mavesp8266 on ESP8266. ESP32 if dual-band is required (official support still developing).",
            "4G/5G + VPN needs an onboard computer — autopilots cannot terminate VPN themselves.",
        ],
        14,
        TEXT,
        6,
        bullet=True,
    )
    picture(s, "image3.png", 7.4, 1.4, 5.4, 5.4)
    add_footer(s, 6, total)

    # 7 RTK
    s = blank(prs)
    header(s, "Equipment", "RTK GNSS — recommended outdoors")
    picture(s, "image4.jpeg", 0.55, 1.45, 5.7, 5.2)
    add_rich(
        s,
        6.5,
        1.5,
        6.3,
        5.1,
        [
            "Standard GNSS is often 2–3 m. RTK can reach about 1–10 cm when corrections are healthy.",
            "Tighter accuracy → cleaner visuals, smaller spacing, safer shows.",
            "You need an RTK-capable receiver on every drone and an RTK base (or other correction source) on the ground.",
            "A non-RTK base cannot generate corrections. A non-RTK rover cannot apply them.",
            "You can test without RTK, but you must open spacing and expect messier altitude.",
        ],
        16,
        TEXT,
        12,
        bullet=True,
    )
    add_footer(s, 7, total)

    # 8 RC
    s = blank(prs)
    header(s, "Equipment", "RC receiver — three jobs")
    add_rich(
        s,
        0.55,
        1.5,
        6.6,
        2.6,
        [
            "Test-fly and tune new or modified airframes.",
            "Start the show using the recommended Skybrush method.",
            "Provide a backup control path in an emergency.",
        ],
        20,
        TEXT,
        14,
        numbered=True,
    )
    add_textbox(
        s,
        0.55,
        4.4,
        6.6,
        1.5,
        "Binding one transmitter to many aircraft is an operational problem you plan for — it is not automatic.",
        16,
        False,
        MUTED,
    )
    picture(s, "image5.png", 7.4, 1.45, 5.4, 5.2)
    add_footer(s, 8, total)

    # 9 lights
    s = blank(prs)
    header(s, "Equipment", "Light fixtures Skybrush can drive")
    picture(s, "image6.png", 0.55, 1.35, 12.2, 2.15)
    fixtures = [
        ("image7.jpeg", "PWM RGB / RGBW", "Three or four servo outputs to a custom LED board."),
        ("image8.png", "NeoPixel (WS2812)", "One serial line. Needs a stronger MCU (typically STM32H7), RAM, and DMA."),
        ("image9.png", "I2C module", "External MCU (for example Arduino Nano) as an I2C LED driver."),
        ("image10.png", "Wi-Fi module LEDs", "ESP8266 / ESP32 firmware that handles MAVLink and the lights."),
    ]
    for i, (img, title, body) in enumerate(fixtures):
        x = 0.55 + i * 3.15
        card(s, x, 3.65, 3.0, 3.15)
        picture(s, img, x + 0.2, 3.8, 2.6, 1.15)
        add_textbox(s, x + 0.15, 5.05, 2.7, 0.55, title, 14, True, ACCENT)
        add_textbox(s, x + 0.15, 5.5, 2.7, 1.1, body, 12, False, MUTED)
    add_footer(s, 9, total)

    # 10 install
    s = blank(prs)
    header(s, "Software", "Install Studio for Blender")
    add_rich(
        s,
        0.55,
        1.4,
        6.6,
        5.2,
        [
            "Match Blender’s hardware guidance. You need a working internet connection.",
            "Install the current Blender LTS (check blender.org — the manual was written against 5.0 LTS).",
            "Download the Studio .zip from the Skybrush site. In Blender: Edit → Preferences → Add-ons → Install from Disk, then enable Skybrush Studio.",
            "Blender 4.2+: Edit → Preferences → System → Allow Online Access. Raise network timeout for large fleets (export is the slow step; default is 10 s).",
            "This academy uses the community cloud Studio Server. A professional licence can run a local server instead.",
        ],
        14,
        TEXT,
        10,
        numbered=True,
    )
    picture(s, "image12.png", 7.4, 1.4, 5.4, 2.4)
    picture(s, "image17.png", 7.4, 4.0, 5.4, 2.7)
    add_footer(s, 10, total)

    # 11 updates
    s = blank(prs)
    header(s, "Software", "Updates and online planning")
    add_textbox(s, 0.55, 1.4, 6.6, 0.35, "Why online access matters", 16, True, ACCENT)
    add_textbox(
        s,
        0.55,
        1.8,
        6.6,
        1.3,
        "Transition planning, formation decomposition, takeoff/landing planning, and export talk to Studio Server. Without network permission those operators fail.",
        15,
        False,
        TEXT,
    )
    add_textbox(s, 0.55, 3.2, 6.6, 0.35, "Updating the add-on", 16, True, ACCENT)
    add_rich(
        s,
        0.55,
        3.55,
        6.6,
        1.6,
        ["Disable the add-on", "Install the new zip", "Quit Blender completely", "Restart and re-enable"],
        16,
        TEXT,
        6,
        numbered=True,
    )
    add_textbox(
        s,
        0.55,
        5.4,
        6.6,
        1.2,
        "If it still misbehaves, uninstall fully and install again. Blender does not unload Python add-ons cleanly in-place.",
        14,
        False,
        MUTED,
    )
    picture(s, "image13.png", 7.4, 1.4, 5.4, 5.3)
    add_footer(s, 11, total)

    # 12 units
    s = blank(prs)
    header(s, "Key concepts", "Units, time, and coordinates")
    add_rich(
        s,
        0.55,
        1.4,
        7.3,
        3.3,
        [
            "1 Blender unit = 1 metre. Turn on metric units.",
            "Time is seconds. Use 25 FPS (not 24) so samples line up with typical 100 / 400 / 1000 Hz control loops. Output FPS must divide the scene FPS (25 → 5 is valid).",
            "Start the timeline at frame 0. Frame 0 is always t = 0 in the exported show, even if you export a sub-range.",
            "Blender time is relative. The real-world start clock is set later in Skybrush Live.",
        ],
        14,
        TEXT,
        8,
        bullet=True,
    )
    rows = [
        ("Blender", "Live / world"),
        ("(0, 0, 0)", "Show origin"),
        ("+X", "Front (show heading)"),
        ("+Y", "Left"),
        ("+Z", "Up"),
        ("Z = 0", "Ground"),
    ]
    table = s.shapes.add_table(len(rows), 2, Inches(8.1), Inches(1.45), Inches(4.7), Inches(2.7)).table
    for r, (a, b) in enumerate(rows):
        table.cell(r, 0).text = a
        table.cell(r, 1).text = b
        for c in range(2):
            cell = table.cell(r, c)
            cell.fill.solid()
            cell.fill.fore_color.rgb = ACCENT if r == 0 else NAVY_MID
            for p in cell.text_frame.paragraphs:
                p.alignment = PP_ALIGN.LEFT
                for run in p.runs:
                    run.font.size = Pt(12)
                    run.font.bold = r == 0
                    run.font.color.rgb = INK if r == 0 else TEXT
                    run.font.name = "Calibri"
    picture(s, "image18.jpeg", 0.55, 4.85, 12.2, 1.95)
    add_footer(s, 12, total)

    # 13 grid formations
    s = blank(prs)
    header(s, "Key concepts", "Takeoff grid, formations, transitions")
    cards = [
        ("Takeoff grid", "Drones start on the ground, usually 2–4 m apart. Offset every second row if you need extra separation. Create Takeoff Grid builds the Drones, Formations, and Templates collections — do not rename Formations."),
        ("Formations", "Static or animated shapes. Markers can be empties, mesh origins, or vertices in a group named Drones. Marker count must equal fleet size."),
        ("Transitions", "Studio Server plans the paths between formations. Typical duration 15–30 s. Storyboard entries must not overlap. Recalculate Transitions assigns drones to markers."),
    ]
    for i, (title, body) in enumerate(cards):
        x = 0.55 + i * 4.2
        card(s, x, 1.45, 4.0, 4.0)
        add_textbox(s, x + 0.22, 1.65, 3.55, 0.5, title, 18, True, ACCENT)
        add_textbox(s, x + 0.22, 2.2, 3.55, 3.0, body, 14, False, TEXT)
    add_textbox(
        s,
        0.55,
        5.6,
        12.2,
        1.15,
        "For static, non-staggered moves: straight lines, zero speed at both ends, and spacing that should stay near 0.7 × the tighter of the two formations. Dynamic / staggered moves do not get that distance guarantee yet.",
        14,
        False,
        MUTED,
    )
    add_footer(s, 13, total)

    # 14 storyboard rth lights
    s = blank(prs)
    header(s, "Key concepts", "Storyboard, RTH, lights")
    cards = [
        ("Storyboard", "The show clock: each entry has a start frame, duration, and formation. Purpose (Takeoff / Show / Land) is written into .skyc. On site, Live keeps Show formations and can rebuild takeoff and landing."),
        ("Return-to-home & land", "After the last artistic cue, RTH to ~10–20 m above the landing grid, then Land to Z = 0. Drones may land on a different pad than they left — that is intentional. Exact pad return is a licensed Smart RTH feature."),
        ("Lights", "One RGB colour per drone per frame. Bake colours on the LED material, then overlay parametric effects in the LEDs tab. Firmware maps that to RGB or RGBW on the fixture."),
    ]
    for i, (title, body) in enumerate(cards):
        x = 0.55 + i * 4.2
        card(s, x, 1.5, 4.0, 5.1)
        add_textbox(s, x + 0.22, 1.75, 3.55, 0.7, title, 18, True, ACCENT)
        add_textbox(s, x + 0.22, 2.5, 3.55, 3.8, body, 15, False, TEXT)
    add_footer(s, 14, total)

    # 15 five tabs
    s = blank(prs)
    header(s, "Studio UI", "Five tabs in the 3D Viewport sidebar", "Press N. Use Blender for modelling and animation. Use these tabs to turn the scene into a show.")
    add_rich(
        s,
        0.55,
        1.95,
        6.3,
        4.5,
        [
            "Skybrush — show type, origin, swarm, drone template",
            "Formations — grid, takeoff, RTH, land, storyboard",
            "LEDs — keyframed colour and parametric effects",
            "Pyro — optional launch triggers (licence-dependent)",
            "Safety & Export — proximity / speed / altitude checks and .skyc",
        ],
        16,
        TEXT,
        12,
        bullet=True,
    )
    picture(s, "image37.png", 7.05, 1.85, 5.75, 4.85)
    add_footer(s, 15, total)

    def two_shots(n, eyebrow, title, a, b):
        sl = blank(prs)
        header(sl, eyebrow, title)
        picture(sl, a[0], 0.55, 1.4, 6.0, 4.35)
        add_textbox(sl, 0.55, 5.85, 6.0, 0.95, a[1], 13, False, MUTED)
        picture(sl, b[0], 6.85, 1.4, 6.0, 4.35)
        add_textbox(sl, 6.85, 5.85, 6.0, 0.95, b[1], 13, False, MUTED)
        add_footer(sl, n, total)

    two_shots(
        16,
        "Studio UI",
        "Show panel and Swarm panel",
        ("image20.jpeg", "Show: indoor vs outdoor, optional lat / lon / heading baked into the file."),
        ("image21.jpeg", "Swarm: drone collection (default Drones), preferred acceleration, Sphere / Cone / custom template, radius before you build the grid."),
    )
    two_shots(
        17,
        "Studio UI",
        "Formations panel",
        ("image23.jpeg", "Create, update, and append formations. Create Takeoff Grid is the real project start."),
        ("image24.jpeg", "Rows, columns, count, spacing. Layered slots if several drones share one pad."),
    )

    # 18 takeoff rth land
    s = blank(prs)
    header(s, "Studio UI", "Takeoff, RTH, land")
    trio = [
        ("image25.jpeg", "Takeoff uses average vertical speed, not peak. Layered takeoff if pads are tight."),
        ("image26.jpeg", "RTH from the last formation to a hover above the landing grid."),
        ("image27.jpeg", "Land to Z = 0. Motor spindown delay spaces layers so nearby motors stop first."),
    ]
    for i, (img, cap) in enumerate(trio):
        x = 0.45 + i * 4.25
        picture(s, img, x, 1.4, 4.05, 4.15)
        add_textbox(s, x, 5.7, 4.05, 1.05, cap, 13, False, MUTED)
    add_footer(s, 18, total)

    two_shots(
        19,
        "Studio UI",
        "Storyboard and transitions",
        ("image22.jpeg", "Start, duration, purpose, auto vs manual mapping. Leave Auto / Synchronized until you know why you would change it."),
        ("image42.png", "After Recalculate Transitions, drones follow constraints during each formation window and blend between them."),
    )

    # 20 LEDs
    s = blank(prs)
    header(s, "Studio UI", "LEDs tab")
    add_rich(
        s,
        0.55,
        1.45,
        6.5,
        5.1,
        [
            "LED colour lives on the first material slot (usually named like “LED color of …”).",
            "Primary / secondary pickers do nothing until you Apply or Fade to.",
            "Apply = hard cut (two keyframes). Fade to = linear blend from the last key.",
            "Gradients across a selection paint the fleet in one action.",
            "Light Effects are parametric (ramp, image, or Python). They are not baked, so timing edits stay cheap, but playback is heavier.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "image31.jpeg", 7.3, 1.4, 5.5, 2.55)
    picture(s, "image32.jpeg", 7.3, 4.15, 5.5, 2.55)
    add_footer(s, 20, total)

    two_shots(
        21,
        "Studio UI",
        "Safety Check and Export",
        ("image35.jpeg", "Proximity (red), altitude (yellow), velocity (blue), acceleration (magenta). Distances are centre-to-centre — add propeller size yourself."),
        ("image36.jpeg", "Export to .skyc for Viewer and Live. Optional CSV and validation PDF. Trajectory and light FPS must divide scene FPS."),
    )
    two_shots(
        22,
        "Workflow",
        "1–2 · Sidebar, then takeoff grid",
        ("image38.png", "Set indoor/outdoor, origin if you know it, drone template, then move to Formations."),
        ("image39.png", "Create Takeoff Grid spawns the fleet, the first storyboard entry, and the collections Studio expects."),
    )
    two_shots(
        23,
        "Workflow",
        "3–4 · Automatic takeoff and formations",
        ("image40.png", "Takeoff writes a second storyboard entry. Use average climb rate; peak speed will be higher."),
        ("image41.png", "Static: empties or vertices. Animated: put the mesh in the formation (vertex group Drones) so the drones ride the animation."),
    )

    # 24 storyboard rth
    s = blank(prs)
    header(s, "Workflow", "5–7 · Storyboard, transitions, RTH")
    picture(s, "image43.png", 0.55, 1.4, 6.4, 4.4)
    add_textbox(
        s,
        0.55,
        5.9,
        6.4,
        0.85,
        "Leave 15–30 s between formations. Recalculate Transitions. Then RTH and Land at the end.",
        14,
        False,
        MUTED,
    )
    callout(s, 7.2, 1.45, 5.5, 5.15)
    add_textbox(s, 7.5, 1.7, 5.0, 0.4, "Marker count rule", 18, True, ACCENT)
    add_textbox(
        s,
        7.5,
        2.15,
        5.0,
        1.6,
        "Too few markers: add placeholders so spare drones have somewhere to go. Too many: Recalculate Transitions will refuse.",
        15,
        False,
        TEXT,
    )
    add_textbox(s, 7.5, 3.9, 5.0, 0.4, "Purpose field", 18, True, ACCENT)
    add_textbox(
        s,
        7.5,
        4.35,
        5.0,
        1.8,
        "Takeoff / Show / Land is not decoration. Live uses it when adapting the show on site.",
        15,
        False,
        TEXT,
    )
    add_footer(s, 24, total)

    two_shots(
        25,
        "Workflow",
        "8–10 · Lights, check, export",
        ("image44.png", "Paint after motion is stable. Gradients and Light Effects sit on top of the base colour."),
        ("image45.png", "Clear viewport warnings. Validate Trajectories needs Viewer running. Then Export to .skyc."),
    )

    # 26 sequence
    s = blank(prs)
    header(s, "Workflow", "Standard Studio sequence")
    steps = [
        "Configure Show and Swarm",
        "Create takeoff grid",
        "Add takeoff",
        "Design formations",
        "Build the storyboard",
        "Recalculate transitions",
        "Add RTH and landing",
        "Add LED programme",
        "Run safety checks",
        "Export .skyc",
    ]
    add_rich(
        s,
        0.55,
        1.45,
        6.0,
        4.7,
        [f"{i}. {text}" for i, text in enumerate(steps[:5], start=1)],
        22,
        TEXT,
        14,
    )
    add_rich(
        s,
        7.0,
        1.45,
        5.7,
        4.7,
        [f"{i}. {text}" for i, text in enumerate(steps[5:], start=6)],
        22,
        TEXT,
        14,
    )
    add_footer(s, 26, total)

    # Wait I already added both. Let me rewrite this section before add_footer... I already added footer.
    # I'll recreate slide 26 by editing the code BEFORE running. Let me fix the source now.

    # 27 blender
    s = blank(prs)
    header(s, "Studio in practice", "A finished design still lives in Blender")
    add_textbox(
        s,
        0.55,
        1.5,
        4.7,
        4.8,
        "The .skyc file is the handoff, not a replacement for the blend file. Keep the Blender project: that is where you edit formations, lights, and storyboard after a rehearsal note comes back from Live.",
        18,
        False,
        TEXT,
    )
    picture(s, "image46.jpeg", 5.5, 1.4, 7.3, 5.3)
    add_footer(s, 27, total)

    # 28 task
    s = blank(prs)
    header(s, "Practice", "Module 1 studio task")
    add_rich(
        s,
        0.55,
        1.45,
        7.5,
        5.2,
        [
            "Install Blender LTS + Studio, enable online access.",
            "Build a small outdoor grid (for example 4 × 4, 3 m spacing).",
            "Add takeoff, two formations (one static, one from a simple mesh), storyboard with ≥15 s transitions.",
            "Recalculate transitions, RTH, land.",
            "Apply a two-colour LED programme.",
            "Clear proximity / altitude / speed warnings for your limits.",
            "Export .skyc and open it in Viewer if you have it.",
        ],
        15,
        TEXT,
        8,
        numbered=True,
    )
    callout(s, 8.3, 1.55, 4.45, 3.6)
    add_textbox(s, 8.6, 1.75, 3.95, 0.4, "Bring to class", 18, True, ACCENT)
    add_textbox(
        s,
        8.6,
        2.25,
        3.95,
        2.5,
        "The .blend, the .skyc, and a short note of any safety warning you could not clear and why.",
        16,
        False,
        TEXT,
    )
    add_footer(s, 28, total)

    # 29 next
    s = blank(prs)
    header(s, "Next", "Module 1 closes · Module 2 opens the protocol")
    next_cards = [
        ("Done", "Studio for Blender", "Hardware picture, install, concepts, UI, and a file you can hand to Live.", False),
        ("Next", "Protocol specification", "What is inside the show definition and how commands and telemetry are specified.", True),
        ("Later", "Live and Server", "Operator console, show clock, and the backend that talks to the fleet.", False),
    ]
    for i, (num, title, body, active) in enumerate(next_cards):
        x = 0.55 + i * 4.2
        card(s, x, 1.5, 4.0, 3.9)
        if active:
            border = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.5), Inches(4.0), Inches(3.9))
            border.fill.background()
            border.line.color.rgb = ACCENT
            border.line.width = Pt(1.75)
            border.adjustments[0] = 0.08
        add_textbox(s, x + 0.25, 1.7, 3.5, 0.4, num.upper(), 13, True, ACCENT)
        add_textbox(s, x + 0.25, 2.15, 3.5, 0.8, title, 20, True, WHITE)
        add_textbox(s, x + 0.25, 3.05, 3.5, 2.0, body, 15, False, MUTED)
    add_textbox(
        s,
        0.55,
        5.65,
        12.2,
        1.0,
        "Reference: docs.skybrush.io/public/skybrush-studio-for-blender/latest/   ·   docs.skybrush.io/public/doc/latest/index.html",
        14,
        False,
        MUTED,
    )
    add_footer(s, 29, total)

    prs.save(OUT)
    print("Wrote", OUT, "slides", len(prs.slides))


if __name__ == "__main__":
    build()
