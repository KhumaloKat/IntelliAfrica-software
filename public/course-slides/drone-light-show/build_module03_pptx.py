"""Build Module 3 — Skybrush Live as an editable PPTX."""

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
ASSETS = os.path.join(ROOT, "module-03", "assets")
OUT = os.path.join(ROOT, "module-03-skybrush-live.pptx")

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
        prefix = "•  " if bullet else ""
        run = p.add_run()
        set_run(run, prefix + line, size, False, color)
    return box


def add_footer(slide, n):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(7.12), Inches(12.2), Inches(0.015))
    rgb_of(line, RGBColor(0x5A, 0x42, 0x18))
    add_textbox(slide, 0.55, 7.16, 4.6, 0.28, "IntelliAfrica  ·  Drone Light Show", 11, False, MUTED)
    add_textbox(slide, 5.1, 7.16, 5.5, 0.28, "Module 3  ·  Skybrush Live", 11, False, MUTED, PP_ALIGN.CENTER)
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
    n = 0

    def next_slide():
        nonlocal n
        n += 1
        return blank(prs)

    s = next_slide()
    add_textbox(s, 0.55, 2.0, 6.4, 0.32, "COURSE  ·  DRONE LIGHT SHOW", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.35, 6.5, 1.5, "Skybrush Live", 42, True, WHITE)
    add_textbox(
        s,
        0.55,
        4.05,
        6.4,
        0.9,
        "Module 3 — the operator console. Load a .skyc, place it on the map, upload, authorize, fly, abort.",
        17,
        False,
        MUTED,
    )
    for i, (label, active) in enumerate(
        [("Studio", False), ("Protocol", False), ("Live", True), ("Server", False)]
    ):
        x = 0.55 + i * 1.2
        sh = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(5.2), Inches(1.1), Inches(0.38))
        rgb_of(sh, ACCENT if active else NAVY_SOFT)
        sh.adjustments[0] = 0.5
        add_textbox(s, x, 5.23, 1.1, 0.34, label, 12, True, INK if active else ACCENT, PP_ALIGN.CENTER)
    picture(s, "title-show.jpeg", 7.2, 1.2, 5.55, 5.4)

    s = next_slide()
    header(s, "Course map", "Live is the Flockwave client you sit in", "Studio designed the file. Protocol named the messages. Live is where those messages get buttons.")
    items = [
        ("01", "Studio", "You already exported .skyc.", False),
        ("02", "Protocol", "SHOW-CFG, UAV-INF, AUTH…", False),
        ("03", "Live", "Checklist, map, UAV list, clocks, abort.", True),
        ("04", "Server", "The process Live must be connected to.", False),
    ]
    for i, (num, title, body, active) in enumerate(items):
        x = 0.55 + i * 3.15
        card(s, x, 1.9, 3.0, 4.6)
        if active:
            b = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.9), Inches(3.0), Inches(4.6))
            b.fill.background()
            b.line.color.rgb = ACCENT
            b.line.width = Pt(1.75)
            b.adjustments[0] = 0.08
        add_textbox(s, x + 0.18, 2.1, 2.65, 0.35, num, 14, True, ACCENT)
        add_textbox(s, x + 0.18, 2.5, 2.65, 0.7, title, 20, True, WHITE)
        add_textbox(s, x + 0.18, 3.3, 2.65, 2.8, body, 15, False, MUTED)

    s = next_slide()
    header(s, "Outcomes", "By the end of this module you can")
    add_rich(
        s,
        0.55,
        1.45,
        7.4,
        5.0,
        [
            "Install Live, start the bundled Server, and read the connection LED.",
            "Walk the Show control checklist from load to authorize without skipping red items.",
            "Place origin, heading, altitude reference, and RTK so the yellow hull matches the pads.",
            "Map every trajectory to a real drone and upload until every icon is green.",
            "Choose Suspend, Collective RTH, Land, or HALT for the situation — and know which ones collide.",
        ],
        17,
        TEXT,
        11,
        bullet=True,
    )
    callout(s, 8.2, 1.55, 4.55, 4.5)
    add_textbox(s, 8.5, 1.75, 4.05, 0.4, "This module does not", 18, True, ACCENT)
    add_textbox(
        s,
        8.5,
        2.25,
        4.05,
        3.4,
        "Authorise a public show, replace aviation permissions, or replace hands-on abort practice. A mid-air fleet abort is not trivia. Sacrificing one aircraft can be better than scattering hundreds.",
        16,
        False,
        TEXT,
    )

    s = next_slide()
    header(s, "What Live is", "Frontend for fleet control")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Live is the show-management frontend. It does not speak MAVLink to the airframes. It speaks Flockwave to Skybrush Server.",
            "Windows, Linux, or macOS as a desktop app, or in a browser from account.skybrush.io with a community or professional licence.",
            "Several Live clients can share one server, with authentication splitting who may command what.",
            "Sidekick is a companion app on an independent fallback radio. If Live or Wi-Fi dies, Sidekick is how you still HALT or LAND. Authorities that require an independent kill switch mean Sidekick, not a toolbar button.",
            "Practice without hardware: Server’s virtual_uavs extension. Docs: docs.skybrush.io/public/skybrush-live-doc/latest/",
        ],
        17,
        TEXT,
        11,
        bullet=True,
    )

    s = next_slide()
    header(s, "Architecture", "Live and Sidekick are both clients")
    picture(s, "live-architecture.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Install", "Live is always bundled with Server")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Simple field laptop: install Server and Live on the same machine. Many operators: Server on exactly one computer, Live on every console that will command.",
            "Windows: .exe installer. Linux Live is an AppImage (Ubuntu 24.04 AppArmor may block it). macOS: .dmg into Applications; Gatekeeper may need Open once. Server on macOS is unsigned — allow skybrushd in Security.",
            "Browser: log in at account.skybrush.io, launch Live under APPLICATIONS — not the demo, which only hits CollMot’s test server.",
            "Pro licence file skybrushd.cml goes in the Server folder. The Server log says whether it loaded.",
            "Start Server first. Live’s Server connection widget: auto-detect or URL / port / type. LED green = OK, yellow = warning, red = disconnected. Tooltip: version, clock sync, round-trip time.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )

    s = next_slide()
    header(s, "Show control", "A checklist, then a flight deck")
    picture(s, "live-checklist.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Checklist colours", "Do not click grey. Do not ignore red.")
    colours = [
        ("Blue", "The next suggested step. That is where you click."),
        ("Green", "Done and healthy. Leave it unless something changes on the field."),
        ("Yellow / red", "Warning or error. Fix mapping, RTK, heading, or altitude before you go on."),
        ("Grey", "Not available yet — a previous step is still open."),
    ]
    for i, (title, body) in enumerate(colours):
        y = 1.4 + i * 1.35
        card(s, 0.55, y, 12.2, 1.22)
        add_textbox(s, 0.8, y + 0.15, 2.6, 0.4, title, 18, True, ACCENT)
        add_textbox(s, 3.5, y + 0.2, 8.9, 0.85, body, 16, False, TEXT)

    s = next_slide()
    header(s, "Ten steps", "The operator spine")
    steps = [
        "1. Load .skyc",
        "2. Setup environment",
        "3. Adapt / plan CRTH (Pro, optional)",
        "4. Assign drones and approve pads",
        "5. Upload show data",
        "6. Geofence and lights",
        "7. Switch SHOW mode + safety switch",
        "8. Authorize start",
        "9. Clock zero — auto or RC",
        "10. Fly, watch UAV-INF, abort if needed",
    ]
    add_rich(s, 0.55, 1.4, 6.0, 5.3, steps[:5], 20, TEXT, 14)
    add_rich(s, 7.0, 1.4, 5.7, 5.3, steps[5:], 20, TEXT, 14)

    s = next_slide()
    header(s, "Step 1", "Load the .skyc")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "First checklist item loads a show from Studio (or another .skyc exporter).",
            "Online trial: Load from cloud. That icon is not on the desktop build.",
            "Success shows title, drone count, flight time, max AHL, minimum takeoff spacing, and a green LED.",
            "If the count does not match the aircraft you brought, stop. Do not invent mapping later.",
            "This is SHOW-SETCFG / SHOW-CFG from Module 2, with a file picker instead of JSON.",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )

    s = next_slide()
    header(s, "Step 2", "Setup environment — put Blender on the earth")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Outdoor shows need a geodetic origin and an orientation. Indoor origin is usually the positioning system.",
            "Ways to set it: right-click the map; drag / Alt-rotate the yellow convex hull; type lat/lon/heading; magic wand (fit to live drone positions, assuming they already face the designed heading); FILE→SHOW from the .skyc; MAP→SHOW or SHOW→MAP with the 50 m red/green axes.",
            "Ground heading: relative to north or to show +X. Magic compass averages headings in the field. Yellow/red in the UAV list means compass trouble or metal under the pads.",
            "Altitude: AMSL if RTK is healthy; AHL (relative) without RTK. Set AMSL reference to average drone AMSL if needed. ArduCopter: EK2_ALT_SOURCE / EK3_SRC1_POSZ — GPS with RTK, baro without.",
            "Pick the RTK source here or later in RTK Status. When it is right, yellow home triangles and a yellow hull appear. Enable Mission info layer and Zoom to Fit if they are missing.",
        ],
        15,
        TEXT,
        9,
        bullet=True,
    )

    s = next_slide()
    header(s, "Step 3", "Adapt and plan collective RTH (Pro)")
    add_rich(
        s,
        0.55,
        1.4,
        7.3,
        5.2,
        [
            "Optional, Pro, and ordered: Adapt venue first, then generate CRTH plans.",
            "Adapt when the real grid, trees, or audience sightline is not the Blender file. It rebuilds takeoff and RTH and keeps the art. Validate in Viewer before you fly the rewrite.",
            "Straight autopilot RTH on a swarm is straight lines into each other. Drones do not talk and have no mutual avoidance.",
            "CRTH plans pre-compute collision-free aborts at many timestamps. They take time — do this in prep, not after the music starts.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )
    callout(s, 8.1, 1.5, 4.65, 4.7)
    add_textbox(s, 8.4, 1.7, 4.15, 0.4, "Protocol link", 18, True, ACCENT)
    add_textbox(
        s,
        8.4,
        2.2,
        4.15,
        3.6,
        "Adapt is SHOW-ADAPT. CRTH plan is SHOW-CRTH-PLAN. Firing it later is SHOW-CRTH-START. Studio’s Takeoff / Show / Land purpose is why Live can rewrite the ends.",
        16,
        False,
        TEXT,
    )

    s = next_slide()
    header(s, "Step 4", "Assign drones — mapping is a crash surface")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "A good takeoff setup: right count, complete mapping, each aircraft on its pad, headings correct.",
            "Field order: mark pads to the Live grid, place drones facing the designed heading, power on, start RTK, wait for RTK+ and small error.",
            "Find optimal mapping clears old assignments and maps drones that are close to slots. Incomplete is allowed — far drones stay unmapped.",
            "Assign spares to empty slots keeps what you have and fills holes (late power-up, replacements, staggered boot of a large swarm).",
            "Virtual practice: Place virtual drones first. Missing / misplaced / misaligned rows have a select icon. You must manually approve placement. Live will not take that risk for you.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )

    s = next_slide()
    header(s, "Step 5", "Upload show data")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Upload show data opens the batch uploader. Press Start. Every drone icon must go green.",
            "You may close the dialog; progress continues on the checklist button.",
            "This is the Wi-Fi trajectory upload from Module 1 equipment — not Flockwave to the autopilot. Live asks Server; Server talks MAVLink.",
            "A yellow icon is not “close enough.” Re-upload that id. Do not authorize a mixed fleet.",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )

    s = next_slide()
    header(s, "Geofence and lights", "Soft limits before you arm")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Set the swarm geofence (auto from the hull or manual). Hard and bubble fences are extra shells.",
            "Fence upload needs MAVLink 2. A v1 link fails this step even if the map looks fine.",
            "Light control: off, play the Studio programme, or a solid override for ident and rehearsal.",
            "These are SHOW-SETLIGHTS and server geofence objects. Live is the form; Server does the radio.",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )

    s = next_slide()
    header(s, "Steps 6–8", "SHOW mode, safety switch, authorize")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Aircraft will not take off for the mission unless they are in SHOW mode — from the RC, at boot, or at authorization (see outdoor hardware setup).",
            "If the airframe has a safety switch, press it now.",
            "Authorize start of show is the last checklist click. After it, the panel becomes the big coloured buttons. Drones may lift at the scheduled clock. Press the same button again to revoke — only before start.",
            "Home position is rewritten to the pad: when SHOW prep finishes; every time you authorize in SHOW mode; once more just before takeoff. That keeps AHL near zero while you wait and gives RTH a real pad.",
            "This is SHOW-CFG start.authorized from Module 2.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )

    s = next_slide()
    header(s, "Start", "Clock zero is the trigger, not a Blender frame")
    picture(s, "show-flow.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Start methods", "Automatic versus RC")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Automatic: wait. The show clock runs to zero and they go.",
            "Manual RC: press the show-start switch when relative time is zero. That is one of the three RC jobs from the equipment lesson.",
            "After authorize, watch start info on the control panel. If the clock is wrong, formations will not match music — CLK from Module 2.",
            "During flight, 3D View shows live position and colour. After landing, save field notes and pull logs (Paplan later).",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )

    s = next_slide()
    header(s, "In show", "Two rows of buttons, two different risks")
    picture(s, "live-controls.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Abort language", "Think twice, then press once")
    rows = [
        ("Suspend / Resume (Pro)", "Slows and freezes the show clock. Interactive holds. Clocks panel will then lie about show time."),
        ("Collective RTH (Pro)", "Uses the plans you baked. Coordinated, collision-aware if the plan exists. Preferred swarm abort."),
        ("Autopilot RTH", "Straight home. Unsafe on a swarm. Broadcast or selected drones."),
        ("Land", "Land here. Fleet or selection."),
        ("HALT", "Global kill. Motors off in the air is a crash by design. Independent legal kill switch = Sidekick, not this button."),
        ("Wi-Fi warning", "Software ARM/DISARM/RTH/LAND/HALT need a stable link to every aircraft those buttons address."),
    ]
    for i, (title, body) in enumerate(rows):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.4 + r * 2.7
        card(s, x, y, 4.0, 2.5)
        add_textbox(s, x + 0.18, y + 0.15, 3.65, 0.7, title, 15, True, ACCENT)
        add_textbox(s, x + 0.18, y + 0.9, 3.65, 1.4, body, 13, False, TEXT)

    s = next_slide()
    header(s, "UAVs panel", "The list you stare at after takeoff")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Compressed view: many drones, little detail. List view: fewer rows, more columns. Sort by show id, physical id, battery, altitude.",
            "RSSI: RADIO_STATUS or, if configured, RTK packets in the last 5 s (10+ packets ≈ healthy). Green means the same thing everywhere in Live.",
            "Toolbar acts on the selection (unicast): flash lights five times to find a bird or prove the link. Power-off is an integrated kill — in flight it will crash that airframe.",
            "Heading and preflight columns are the same warnings you approved in takeoff setup. They can come back in the air.",
        ],
        17,
        TEXT,
        12,
        bullet=True,
    )

    s = next_slide()
    header(s, "Layout", "One operator, many screens")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Panels are movable and detachable. Typical field: Map + Show control on the main screen, UAV list on a second, 3D View if you have the GPU.",
            "Layers panel: Mission info for the yellow hull. Zoom to Fit after origin changes.",
            "Light control panel is SHOW-LIGHTS / SETLIGHTS — off, show programme, or override.",
            "Geofence: automatic or manual, plus hard and bubble fences. Upload uses MAVLink 2; a protocol mismatch fails the fence upload.",
            "Multiple Live seats: one person on mapping, one on lights, one with abort authority. AUTH from Module 2 is why that is possible.",
        ],
        17,
        TEXT,
        11,
        bullet=True,
    )

    s = next_slide()
    header(s, "Practice", "Module 3 studio / sim task")
    add_rich(
        s,
        0.55,
        1.4,
        7.5,
        5.2,
        [
            "Install Live + Server. Get the connection LED green.",
            "Enable virtual_uavs (or a tiny outdoor grid if you have aircraft and a site).",
            "Load your Module 1 .skyc. Setup environment. Place virtual drones. Find optimal mapping. Approve.",
            "Upload until green. Put them in SHOW mode. Authorize. Revoke. Authorize again. Watch home update.",
            "On paper: for a mid-show tree strike on one bird, which button, and why not fleet HALT.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )
    callout(s, 8.25, 1.5, 4.5, 4.6)
    add_textbox(s, 8.55, 1.7, 4.0, 0.4, "Bring to class", 18, True, ACCENT)
    add_textbox(
        s,
        8.55,
        2.2,
        4.0,
        3.5,
        "Screenshot of a green checklist (or the first red you could not clear), plus a written abort tree for Suspend / CRTH / Land / HALT.",
        16,
        False,
        TEXT,
    )

    s = next_slide()
    header(s, "Next", "Live closes · Server opens the backend")
    nxt = [
        ("Done", "Skybrush Live", "Checklist, origin, mapping, upload, authorize, abort language."),
        ("Next", "Skybrush Server", "skybrushd, extensions, radios, RTK, virtual UAVs, licence."),
        ("Together", "A show night", "Live is useless if Server is red. Server is silent without a client."),
    ]
    for i, (tag, title, body) in enumerate(nxt):
        x = 0.55 + i * 4.2
        card(s, x, 1.5, 4.0, 3.7)
        if i == 1:
            b = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.5), Inches(4.0), Inches(3.7))
            b.fill.background()
            b.line.color.rgb = ACCENT
            b.line.width = Pt(1.75)
            b.adjustments[0] = 0.08
        add_textbox(s, x + 0.22, 1.7, 3.55, 0.35, tag.upper(), 13, True, ACCENT)
        add_textbox(s, x + 0.22, 2.15, 3.55, 0.8, title, 20, True, WHITE)
        add_textbox(s, x + 0.22, 3.05, 3.55, 1.8, body, 15, False, MUTED)
    add_textbox(
        s,
        0.55,
        5.5,
        12.2,
        1.2,
        "Reference: docs.skybrush.io/public/skybrush-live-doc/latest/   ·   10-step tutorial under tutorials/skybrush-live-10-steps.html",
        14,
        False,
        MUTED,
    )

    assert n == TOTAL, n
    for i, slide in enumerate(prs.slides, start=1):
        add_footer(slide, i)
    prs.save(OUT)
    print("Wrote", OUT, "slides", n)


if __name__ == "__main__":
    build()
    desktop = os.path.join(os.path.expanduser("~"), "Desktop", "Module 3 Skybrush Live.pptx")
    courses = os.path.join(
        os.path.expanduser("~"),
        "Desktop",
        "221117328",
        "intelliafrica courses",
        "Module 3 Skybrush Live.pptx",
    )
    shutil.copy2(OUT, desktop)
    os.makedirs(os.path.dirname(courses), exist_ok=True)
    shutil.copy2(OUT, courses)
    print("Copied to Desktop and course folder")
