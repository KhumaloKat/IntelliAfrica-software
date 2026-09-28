"""Build Module 2 — Skybrush Protocol Specification (Flockwave) as an editable PPTX."""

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
ASSETS = os.path.join(ROOT, "module-02", "assets")
OUT = os.path.join(ROOT, "module-02-protocol-specification.pptx")

NAVY = RGBColor(0x0D, 0x14, 0x1C)
NAVY_MID = RGBColor(0x15, 0x20, 0x2C)
NAVY_SOFT = RGBColor(0x1C, 0x2A, 0x3A)
ACCENT = RGBColor(0xF5, 0xA6, 0x23)
TEXT = RGBColor(0xE8, 0xED, 0xF3)
MUTED = RGBColor(0xB7, 0xC2, 0xCE)
WHITE = RGBColor(0xF4, 0xF7, 0xFB)
INK = RGBColor(0x0D, 0x14, 0x1C)
CODE = RGBColor(0xD6, 0xE4, 0xF0)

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
        text = line
        prefix = "•  " if bullet else ""
        run = p.add_run()
        set_run(run, prefix + text, size, False, color)
    return box


def add_code(slide, l, t, w, h, text, size=13):
    sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(l), Inches(t), Inches(w), Inches(h))
    rgb_of(sh, RGBColor(0x0A, 0x10, 0x16))
    sh.line.color.rgb = RGBColor(0x5A, 0x42, 0x18)
    sh.adjustments[0] = 0.04
    box = slide.shapes.add_textbox(Inches(l + 0.15), Inches(t + 0.12), Inches(w - 0.3), Inches(h - 0.2))
    tf = box.text_frame
    tf.word_wrap = True
    lines = text.strip("\n").split("\n")
    for i, line in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.space_after = Pt(2)
        run = p.add_run()
        set_run(run, line if line else " ", size, False, CODE, "Consolas")
    return box


def add_footer(slide, n):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(7.12), Inches(12.2), Inches(0.015))
    rgb_of(line, RGBColor(0x5A, 0x42, 0x18))
    add_textbox(slide, 0.55, 7.16, 4.6, 0.28, "IntelliAfrica  ·  Drone Light Show", 11, False, MUTED)
    add_textbox(slide, 5.1, 7.16, 5.5, 0.28, "Module 2  ·  Protocol specification", 11, False, MUTED, PP_ALIGN.CENTER)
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
    box_ar = max_w / max_h
    if ar > box_ar:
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

    # 1 title
    s = next_slide()
    add_textbox(s, 0.55, 2.0, 6.4, 0.32, "COURSE  ·  DRONE LIGHT SHOW", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.35, 6.5, 1.6, "Skybrush Protocol\nSpecification", 36, True, WHITE)
    add_textbox(
        s,
        0.55,
        4.15,
        6.4,
        0.85,
        "Module 2 — Flockwave: the JSON protocol between Skybrush Live and Skybrush Server.",
        17,
        False,
        MUTED,
    )
    for i, (label, active) in enumerate(
        [("Studio", False), ("Protocol", True), ("Live", False), ("Server", False)]
    ):
        x = 0.55 + i * 1.2
        sh = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(5.2), Inches(1.1), Inches(0.38))
        rgb_of(sh, ACCENT if active else NAVY_SOFT)
        sh.adjustments[0] = 0.5
        add_textbox(s, x, 5.23, 1.1, 0.34, label, 12, True, INK if active else ACCENT, PP_ALIGN.CENTER)
    picture(s, "title-show.jpeg", 7.2, 1.2, 5.55, 5.4)

    # 2 map
    s = next_slide()
    header(s, "Course map", "Where the protocol sits", "Studio produced a .skyc file. Live and Server need a common language to run it.")
    items = [
        ("01", "Studio", "Design trajectories and lights. Export .skyc.", False),
        ("02", "Protocol", "Flockwave JSON between clients and the server.", True),
        ("03", "Live", "Operator console that speaks Flockwave.", False),
        ("04", "Server", "Accepts clients and talks to the fleet.", False),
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

    # 3 outcomes
    s = next_slide()
    header(s, "Outcomes", "By the end of this module you can")
    add_rich(
        s,
        0.55,
        1.45,
        7.4,
        5.0,
        [
            "Name the actors: Flockwave client, server, objects, UAVs.",
            "Read a Flockwave envelope and tell request, response, and notification apart.",
            "Explain TCP, UDP, and Socket.IO as transports — and why UDP is not for secrets.",
            "Walk a .skyc from SHOW-SETCFG through the show clock to UAV-INF.",
            "Point to the UAV and SHOW message families Live will use on site.",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )
    callout(s, 8.2, 1.55, 4.55, 4.4)
    add_textbox(s, 8.5, 1.75, 4.05, 0.4, "Scope", 18, True, ACCENT)
    add_textbox(
        s,
        8.5,
        2.25,
        4.05,
        3.4,
        "This spec is client ↔ server only. Radio, MAVLink, and firmware on the aircraft are outside Flockwave. The server is assumed to already have UAV status from those links.",
        16,
        False,
        TEXT,
    )

    # 4 what is flockwave
    s = next_slide()
    header(s, "Flockwave", "A JSON protocol for a UAV flock")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.2,
        [
            "Official name: Flockwave. It is the protocol Skybrush Live (and other clients) use to talk to Skybrush Server.",
            "Many ground consoles can connect at once. The server relays commands and status for the airborne flock.",
            "Messages are JSON. You need the idea of TCP, HTTP, and WebSockets — not the whole RFC.",
            "RFC 2119 words (MUST, SHOULD, MAY) appear in the spec. Treat MUST as non-negotiable for anything that claims to be a Flockwave server.",
            "Reference: docs.skybrush.io/public/skybrush-protocol-spec/latest/",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )

    # 5 architecture
    s = next_slide()
    header(s, "Architecture", "Clients never talk Flockwave to the drones")
    picture(s, "protocol-architecture.png", 0.45, 1.25, 12.4, 5.55)

    # 6 actors
    s = next_slide()
    header(s, "Definitions", "Who is in the system")
    defs = [
        ("Client", "Live, a browser, a CLI, or a third-party app. Monitors the flock and sends commands via the server."),
        ("Server", "Headless. Accepts clients. Also holds radio, RTK, docks, weather, and other data sources."),
        ("Object", "Anything the server tracks: UAV, beacon, dock, weather station, control tower."),
        ("UAV", "A flock member with onboard computer, software, and a radio path the server understands."),
        ("Beacon", "Usually fixed. Broadcasts position. Does not fly the show."),
        ("Device", "A battery, LED, camera, or even a virtual software node under an object, exposing channels."),
    ]
    for i, (title, body) in enumerate(defs):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.4 + r * 2.7
        card(s, x, y, 4.0, 2.5)
        add_textbox(s, x + 0.2, y + 0.15, 3.6, 0.4, title, 18, True, ACCENT)
        add_textbox(s, x + 0.2, y + 0.6, 3.6, 1.7, body, 14, False, TEXT)

    # 7 envelope
    s = next_slide()
    header(s, "Envelope", "Every message wears the same wrapper")
    picture(s, "protocol-envelope.png", 0.4, 1.25, 12.5, 5.55)

    # 8 classes
    s = next_slide()
    header(s, "Message classes", "Request, response, notification")
    cols = [
        ("Request", "Client → server. MUST have a unique id. Do not reuse an id until the matching response arrives."),
        ("Response", "Server → client. Has its own id plus refs = the request id. Body or error, never both."),
        ("Notification", "Server → client, unsolicited. Has an id so duplicates can be dropped. Do not reply with refs."),
    ]
    for i, (title, body) in enumerate(cols):
        x = 0.55 + i * 4.2
        card(s, x, 1.45, 4.0, 5.15)
        add_textbox(s, x + 0.22, 1.65, 3.55, 0.55, title, 20, True, ACCENT)
        add_textbox(s, x + 0.22, 2.3, 3.55, 3.9, body, 16, False, TEXT)

    # 9 SYS-VER
    s = next_slide()
    header(s, "Example", "SYS-VER — is this a Flockwave server?")
    add_code(
        s,
        0.55,
        1.4,
        6.0,
        5.2,
        '{\n  "$fw.version": "1.0",\n  "id": "03a5ca70-9e69-11e5-8994-feff819cdc9f",\n  "body": {\n    "type": "SYS-VER"\n  }\n}',
        14,
    )
    add_code(
        s,
        6.8,
        1.4,
        6.0,
        5.2,
        '{\n  "$fw.version": "1.0",\n  "id": "41fc2e92-058b-4fa3-b30f-eec14db8ee39",\n  "refs": "03a5ca70-9e69-11e5-8994-feff819cdc9f",\n  "body": {\n    "type": "SYS-VER",\n    "name": "CollMot test server",\n    "software": "flockctrl-server",\n    "version": "4.17"\n  }\n}',
        13,
    )

    # 10 transport
    s = next_slide()
    header(s, "Transport", "Same JSON, three pipes")
    rows = [
        ("TCP", "One JSON object per line. Newlines inside strings are escaped, so a real newline is a message boundary. If parse fails, drop the chunk and resume after the next newline."),
        ("UDP", "One datagram = one message. Notifications are awkward: broadcast, or send to every host:port heard in the last X seconds. Keepalive SYS-PING about every 10 s if timeout is 60 s."),
        ("Socket.IO", "HTTP upgrade to WebSocket. Flockwave frames go on the fw namespace. Long-polling is the fallback. This is what Live typically uses."),
    ]
    for i, (title, body) in enumerate(rows):
        y = 1.4 + i * 1.8
        card(s, 0.55, y, 12.2, 1.65)
        add_textbox(s, 0.75, y + 0.15, 2.2, 0.4, title, 18, True, ACCENT)
        add_textbox(s, 3.1, y + 0.18, 9.4, 1.3, body, 15, False, TEXT)

    # 11 device tree
    s = next_slide()
    header(s, "Device tree", "Paths, not ad-hoc field names")
    picture(s, "protocol-device-tree.png", 0.4, 1.22, 12.5, 5.55)

    # 12 channels
    s = next_slide()
    header(s, "Channels", "What you can read or write on a device")
    chans = [
        ("Boolean", "On / off, reset pulses"),
        ("Numeric", "Voltage, RPM, load (IEEE-754 double)"),
        ("String", "Version, manufacturer, debug text"),
        ("Bytes", "Raw blobs, non-JSON payloads"),
        ("Color", "RGB / RGBA / RGBW bytes — LED shows"),
        ("Time", "UNIX seconds UTC"),
        ("Duration", "Uptime, remaining flight"),
        ("GPS", "lat/lon × 1e-7 deg, alt in mm"),
        ("XYZ", "Flat-Earth metres as floats"),
        ("Object", "Nested JSON"),
        ("Audio / video", "Usually a URL, stream separately"),
        ("R / W / RW", "Channels are typed and directional"),
    ]
    for i, (title, body) in enumerate(chans):
        r, c = divmod(i, 4)
        x, y = 0.55 + c * 3.15, 1.4 + r * 1.8
        card(s, x, y, 3.0, 1.65)
        add_textbox(s, x + 0.15, y + 0.15, 2.7, 0.45, title, 16, True, ACCENT)
        add_textbox(s, x + 0.15, y + 0.6, 2.7, 0.9, body, 13, False, TEXT)

    # 13 families
    s = next_slide()
    header(s, "Message types", "Families you will see in Live")
    fams = [
        ("SYS", "Version, ping, ports, time, close"),
        ("AUTH", "Who is this client"),
        ("CONN", "Radios, RTK streams — not Live sockets"),
        ("OBJ", "List everything the server knows"),
        ("UAV", "Status and flight commands"),
        ("SHOW", "Load, clock, lights, adapt, RTH"),
        ("CLK", "Show clock, GPS time, MTC"),
        ("DEV", "Read / write device channels"),
    ]
    for i, (code, body) in enumerate(fams):
        r, c = divmod(i, 4)
        x, y = 0.55 + c * 3.15, 1.45 + r * 2.55
        card(s, x, y, 3.0, 2.35)
        add_textbox(s, x + 0.18, y + 0.2, 2.65, 0.5, code, 22, True, ACCENT)
        add_textbox(s, x + 0.18, y + 0.8, 2.65, 1.3, body, 15, False, TEXT)

    # 14 UAV-INF
    s = next_slide()
    header(s, "UAV", "UAV-INF is the status heartbeat")
    add_rich(
        s,
        0.55,
        1.4,
        6.3,
        5.2,
        [
            "Request: ids of the UAVs you care about.",
            "Response maps each id to status or to an error — every requested id appears in one list or the other.",
            "The server also broadcasts UAV-INF as notifications when status changes. Live watches these after TAKEOFF, LAND, RTH, HALT.",
            "Status typically includes mode, GPS / XYZ position, errors, and debug crumbs.",
            "UAV-LIST and OBJ-LIST (filter: uav) are how you discover who is on the net before you query INF.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )
    add_code(
        s,
        7.05,
        1.4,
        5.7,
        5.2,
        '{\n  "type": "UAV-INF",\n  "ids": ["1", "17"]\n}\n\n{\n  "type": "UAV-INF",\n  "status": {\n    "1": { "mode": "pos", ... }\n  },\n  "error": {\n    "17": "unknown UAV"\n  }\n}',
        14,
    )

    # 15 UAV commands
    s = next_slide()
    header(s, "UAV commands", "What Live will send when you press the button")
    cmds = [
        ("UAV-TAKEOFF", "Unsupervised take-off. Watch UAV-INF flags."),
        ("UAV-LAND", "Unsupervised landing."),
        ("UAV-RTH", "Return to home for selected ids."),
        ("UAV-HOVER", "Hold position now."),
        ("UAV-HALT", "Immediate shutdown — emergency language."),
        ("UAV-MOTOR", "Motors on or off without leaving the pad."),
        ("UAV-FLY", "Go to a GPS coordinate."),
        ("UAV-SIGNAL", "Light or audio ident."),
        ("UAV-PREFLT", "Preflight checklist snapshot."),
        ("UAV-RST / SLEEP / WAKEUP", "Reboot and power states."),
        ("UAV-CALIB / TEST / VER", "Component test and versions."),
        ("All of these", "Are Flockwave. The radio packing is the server’s job."),
    ]
    for i, (title, body) in enumerate(cmds):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.35 + r * 1.4
        card(s, x, y, 4.0, 1.28)
        add_textbox(s, x + 0.15, y + 0.1, 3.7, 0.35, title, 14, True, ACCENT)
        add_textbox(s, x + 0.15, y + 0.48, 3.7, 0.7, body, 13, False, TEXT)

    # 16 show flow
    s = next_slide()
    header(s, "SHOW", "From .skyc to a live clock")
    picture(s, "protocol-show-flow.png", 0.4, 1.22, 12.5, 5.55)

    # 17 SHOW-CFG
    s = next_slide()
    header(s, "SHOW-CFG", "Authorization, mapping, duration")
    add_rich(
        s,
        0.55,
        1.4,
        6.2,
        5.2,
        [
            "SHOW-CFG reads the current show. SHOW-SETCFG writes it.",
            "start.authorized is the arming bit Live shows the operator.",
            "start.clock names which CLK the start time belongs to. time is UNIX seconds on that clock.",
            "mapping is show-slot → UAV id. null means an empty pad — same idea as spare markers in Studio.",
            "duration is the designed length in seconds, not wall-clock remaining.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )
    add_code(
        s,
        6.95,
        1.4,
        5.8,
        5.2,
        '{\n  "type": "SHOW-CFG",\n  "configuration": {\n    "start": {\n      "authorized": false,\n      "authorizationScope": "lights",\n      "clock": null,\n      "time": 1581881192,\n      "method": "auto",\n      "uavIds": ["01", "42"]\n    },\n    "mapping": ["01", "02", null, "05"],\n    "duration": 294\n  }\n}',
        13,
    )

    # 18 SHOW-ADAPT
    s = next_slide()
    header(s, "SHOW-ADAPT", "Why Studio marked Takeoff / Show / Land")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "On site the pad layout is never exactly the Blender grid. SHOW-ADAPT takes a base64 .skyc and rewrites takeoff, RTH, or a vertical shift.",
            "environment.location.origin is geodetic (the numbers Studio optionally baked in). orientation is degrees from true north — same convention as the Studio Show panel.",
            "The artistic Show segment stays. Takeoff and Land can be regenerated. That is why storyboard purpose was not decoration.",
            "Response returns a new .skyc plus takeoffLengthChange and rthLengthChange in seconds — the show clock moves when pads change.",
            "SHOW-CRTH-PLAN adds collision-free abort endings at many timestamps. SHOW-CRTH-START fires one of them mid-show.",
        ],
        17,
        TEXT,
        11,
        bullet=True,
    )

    # 19 more SHOW
    s = next_slide()
    header(s, "SHOW controls", "Lights, pause, collective RTH")
    more = [
        ("SHOW-LIGHTS / SETLIGHTS", "LED behaviour for the fleet: off, show programme, or a solid override."),
        ("SHOW-SUSPEND", "Hold the show clock. Drones should not keep flying the art."),
        ("SHOW-RESUME", "Continue from the suspended clock."),
        ("SHOW-CRTH-PLAN", "Bake alternate endings into the .skyc before you arm."),
        ("SHOW-CRTH-START", "Trigger an organised abort at a planned timestamp."),
        ("Remember", "These are server messages. The operator never types JSON — Live does."),
    ]
    for i, (title, body) in enumerate(more):
        r, c = divmod(i, 3)
        x, y = 0.55 + c * 4.2, 1.45 + r * 2.55
        card(s, x, y, 4.0, 2.4)
        add_textbox(s, x + 0.2, y + 0.2, 3.6, 0.7, title, 16, True, ACCENT)
        add_textbox(s, x + 0.2, y + 0.95, 3.6, 1.2, body, 14, False, TEXT)

    # 20 clocks
    s = next_slide()
    header(s, "CLK", "The show does not use Blender frame numbers on site")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "Studio time was relative. Frame 0 = t = 0 in the .skyc. Live binds that to a real clock via SHOW-CFG start.clock and start.time.",
            "CLK-LIST might return gps, mtc, system — GPS time, MIDI timecode, and the server clock.",
            "SYS-TIME reads or nudges the server UNIX clock. Do not confuse it with the show clock.",
            "If the clock is wrong, formations that looked perfect in Blender will fire late or early relative to music and pyro.",
            "Module 3 (Live) is where you actually pick the clock. This module is why that picker exists.",
        ],
        18,
        TEXT,
        12,
        bullet=True,
    )

    # 21 security
    s = next_slide()
    header(s, "Security", "Flockwave does not encrypt the JSON")
    add_rich(
        s,
        0.55,
        1.4,
        7.3,
        5.2,
        [
            "Put TLS in front of TCP or Socket.IO (stunnel or a reverse proxy). The protocol has no crypto of its own.",
            "UDP cannot be secured this way. Do not send AUTH credentials over UDP.",
            "AUTH-INF lists methods. AUTH-REQ / AUTH-RESP run them.",
            "basic is username:password in Base64. Easy to decode — TLS is required.",
            "jwt is a signed token (sub = user, exp = expiry). The server needs the issuer’s public key.",
            "Some methods are multi-step challenges. A session id lets you abandon one attempt and start another.",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )
    add_code(
        s,
        8.05,
        1.45,
        4.7,
        5.15,
        '{\n  "type": "AUTH-REQ",\n  "method": "basic",\n  "data": "dXNlcjpwYXNz"\n}\n\n{\n  "type": "AUTH-RESP",\n  "result": true,\n  "user": "user@show.local"\n}',
        13,
    )

    # 22 CONN
    s = next_slide()
    header(s, "CONN and OBJ", "The server’s other sockets")
    add_rich(
        s,
        0.55,
        1.4,
        12.2,
        5.3,
        [
            "CONN-LIST is radios and correction streams (examples in the spec: dgps, xbee). It is not the list of Live operators.",
            "If RTK dies, CONN-INF is how Live can show a red link before UAV-INF positions go sloppy — that is the hardware module talking to this protocol.",
            "OBJ-LIST with filter [\"uav\"] is the fleet. Without a filter you also see beacons, docks, weather.",
            "A show site is not only drones. Beacons and an RTK base are objects too.",
        ],
        18,
        TEXT,
        14,
        bullet=True,
    )

    # 23 practice
    s = next_slide()
    header(s, "Check", "Before you sit in Live")
    add_rich(
        s,
        0.55,
        1.4,
        7.5,
        5.2,
        [
            "On paper, sketch the envelope of a SYS-PING request and its ACK-style response (id vs refs).",
            "Given a Studio storyboard with Takeoff / Show / Land, write which SHOW message rebuilds the pads on site.",
            "Name three UAV messages you would expect after the operator hits Land.",
            "Explain in one sentence why Flockwave-over-UDP is the wrong place for AUTH-REQ basic.",
            "Open the spec and find SHOW-CFG. Match each field to a control you expect in Live next module.",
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
        "Your Module 1 .skyc plus a one-page map: which Flockwave messages will carry that file from Live to the server and back as UAV-INF.",
        16,
        False,
        TEXT,
    )

    # 24 next
    s = next_slide()
    header(s, "Next", "Protocol closes · Live opens the console")
    nxt = [
        ("Done", "Protocol", "Flockwave envelope, transports, UAV/SHOW/CLK, security."),
        ("Next", "Skybrush Live", "The client that sends these messages for you."),
        ("Then", "Skybrush Server", "The process that owns radios, RTK, and the flock."),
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
        add_textbox(s, x + 0.22, 2.15, 3.55, 0.7, title, 20, True, WHITE)
        add_textbox(s, x + 0.22, 2.95, 3.55, 1.9, body, 15, False, MUTED)
    add_textbox(
        s,
        0.55,
        5.5,
        12.2,
        1.2,
        "Reference: docs.skybrush.io/public/skybrush-protocol-spec/latest/   ·   docs.skybrush.io/public/doc/latest/index.html",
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
    desktop = os.path.join(os.path.expanduser("~"), "Desktop", "Module 2 Skybrush Protocol Specification.pptx")
    courses = os.path.join(
        os.path.expanduser("~"),
        "Desktop",
        "221117328",
        "intelliafrica courses",
        "Module 2 Skybrush Protocol Specification.pptx",
    )
    shutil.copy2(OUT, desktop)
    os.makedirs(os.path.dirname(courses), exist_ok=True)
    shutil.copy2(OUT, courses)
    print("Copied to Desktop and course folder")
