"""Build Module 4 — Skybrush Server as an editable PPTX."""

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
ASSETS = os.path.join(ROOT, "module-04", "assets")
OUT = os.path.join(ROOT, "module-04-skybrush-server.pptx")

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
        run = p.add_run()
        set_run(run, ("•  " if bullet else "") + line, size, False, color)
    return box


def add_code(slide, l, t, w, h, text, size=13):
    sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(l), Inches(t), Inches(w), Inches(h))
    rgb_of(sh, RGBColor(0x0A, 0x10, 0x16))
    sh.line.color.rgb = RGBColor(0x5A, 0x42, 0x18)
    sh.adjustments[0] = 0.04
    box = slide.shapes.add_textbox(Inches(l + 0.15), Inches(t + 0.12), Inches(w - 0.3), Inches(h - 0.2))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(text.strip("\n").split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.space_after = Pt(2)
        run = p.add_run()
        set_run(run, line if line else " ", size, False, CODE, "Consolas")
    return box


def add_footer(slide, n):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.55), Inches(7.12), Inches(12.2), Inches(0.015))
    rgb_of(line, RGBColor(0x5A, 0x42, 0x18))
    add_textbox(slide, 0.55, 7.16, 4.6, 0.28, "IntelliAfrica  ·  Drone Light Show", 11, False, MUTED)
    add_textbox(slide, 5.1, 7.16, 5.5, 0.28, "Module 4  ·  Skybrush Server", 11, False, MUTED, PP_ALIGN.CENTER)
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
    add_textbox(s, 0.55, 2.35, 6.5, 1.5, "Skybrush Server", 42, True, WHITE)
    add_textbox(
        s,
        0.55,
        4.05,
        6.4,
        0.9,
        "Module 4 — skybrushd, the process that owns radios, RTK, virtual birds, and every Live seat.",
        17,
        False,
        MUTED,
    )
    for i, (label, active) in enumerate(
        [("Studio", False), ("Protocol", False), ("Live", False), ("Server", True)]
    ):
        x = 0.55 + i * 1.2
        sh = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(5.2), Inches(1.1), Inches(0.38))
        rgb_of(sh, ACCENT if active else NAVY_SOFT)
        sh.adjustments[0] = 0.5
        add_textbox(s, x, 5.23, 1.1, 0.34, label, 12, True, INK if active else ACCENT, PP_ALIGN.CENTER)
    picture(s, "title-show.jpeg", 7.2, 1.2, 5.55, 5.4)

    s = next_slide()
    header(s, "Course map", "If Live is red, look here first")
    items = [
        ("01", "Studio", ".skyc already exists.", False),
        ("02", "Protocol", "Flockwave is what Live speaks.", False),
        ("03", "Live", "The console. Useless without a backend.", False),
        ("04", "Server", "skybrushd — hub for fleet, RTK, Sidekick.", True),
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
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Start skybrushd, find the log line for the config file, and open localhost:5000.",
            "Name the extensions Live actually needs: http_server, socketio, mavlink, rtk, virtual_uavs.",
            "Write a small-fleet mavlink network (UDP 14550 / 14555) and a unique MAV_SYSID rule.",
            "Point rtk at USB, tcp://, or ntrip:// and route corrections onto Wi-Fi or radio.",
            "Choose Sidekick versus a second mavlink serial connection — not both by accident.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "title-show.jpeg", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Role", "Middleware, not a GCS")
    add_rich(
        s,
        0.55,
        1.4,
        6.5,
        5.2,
        [
            "Live does not know your airframe type. Server translates Flockwave into MAVLink (and back).",
            "One server, many Live seats. Authentication partitions who may command.",
            "It also owns RTK bases, NTRIP, docks, weather, and Sidekick — CONN objects from Module 2.",
            "Deploy: same laptop as Live; or one dedicated box; or CollMot hardware with the licence already on it.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "live-architecture.png", 7.15, 1.35, 5.6, 5.3)

    s = next_slide()
    header(s, "Architecture", "The process is a hub of extensions")
    picture(s, "server-hub.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "Install", "skybrushd first, then Live")
    add_rich(
        s,
        0.55,
        1.4,
        6.5,
        5.2,
        [
            "Windows: .exe. Linux: tar.gz; binary bin/skybrushd. macOS: .pkg. Unsigned — allow in Security if Gatekeeper blocks.",
            "Do not need root at runtime — only enough rights for USB RTK and serial radios.",
            "Pro: copy skybrushd.cml into the Server folder. The log says whether the licence loaded.",
            "Start the server. Watch the log for the config path. Then start Live and wait for a green LED.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-install.png", 7.15, 1.35, 5.6, 5.3)

    s = next_slide()
    header(s, "Configuration", ".jsonc or .toml — then restart")
    add_rich(
        s,
        0.55,
        1.4,
        6.4,
        5.2,
        [
            "Default file is in the server root. The startup log prints the exact path.",
            "Override with -c path. --help lists the rest.",
            "Samples: etc/conf/skybrush-outdoor*.jsonc on GitHub.",
            "Edit the file only if you know the keys. Restart after every save.",
            "Or use the web UI, then Save (overwrite running file) or Export…",
        ],
        16,
        TEXT,
        10,
        bullet=True,
    )
    add_code(
        s,
        7.15,
        1.4,
        5.6,
        5.2,
        '{\n  "EXTENSIONS": {\n    "http_server": {\n      "host": ""\n    },\n    "mavlink": {\n      "enabled": true,\n      "networks": {\n        "mav": {\n          "connections": ["default"]\n        }\n      }\n    }\n  }\n}',
        13,
    )

    s = next_slide()
    header(s, "Web UI", "localhost:5000 is the extension desk")
    add_rich(
        s,
        0.55,
        1.4,
        6.4,
        5.2,
        [
            "Start the server, open a browser on that machine, press Configure.",
            "❌ disabled, ✔️ running. Click a row. Load / Unload / Reload after edits.",
            "http_server host default is 127.0.0.1. Empty string listens on all interfaces. Port 5000.",
            "If Live cannot see the server, ping :5000 before you blame the UAV radio.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-webui.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Extensions", "Flockwave EXT-* is this list")
    fams = [
        ("http_server", "Listen address and TLS."),
        ("socketio", "fw namespace for Live."),
        ("webui", "The :5000 configure page."),
        ("mavlink", "ArduPilot outdoor radios."),
        ("rtk", "USB, TCP, NTRIP corrections."),
        ("virtual_uavs", "Sim birds for class."),
        ("sidekick", "Pro fallback radio path."),
        ("auth", "Who may command."),
    ]
    for i, (code, body) in enumerate(fams):
        r, c = divmod(i, 4)
        x, y = 0.55 + c * 3.15, 1.4 + r * 2.6
        card(s, x, y, 3.0, 2.4)
        add_textbox(s, x + 0.18, y + 0.2, 2.65, 0.7, code, 16, True, ACCENT)
        add_textbox(s, x + 0.18, y + 1.0, 2.65, 1.1, body, 14, False, TEXT)

    s = next_slide()
    header(s, "mavlink", "Default outdoor pipe")
    add_rich(
        s,
        0.55,
        1.4,
        6.4,
        5.2,
        [
            "All ArduPilot outdoor show birds speak MAVLink. This extension is how Server hears them.",
            "connections: [\"default\"] means listen UDP 14550, broadcast 14555.",
            "System IDs are 8-bit. Plan on 250 unique MAV_SYSID values per network.",
            "Duplicate SYSID = two airframes sharing one identity.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-udp-ports.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Small fleet", "1–250 birds, one Wi-Fi, optional radio")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "connections: [\"default\", \"serial:COM6?baud=57600\"] — index 0 is Wi-Fi, index 1 is the radio.",
            "routing.show / rtk: [1] sends start and RTCM on the radio. Use [0, 1] for both.",
            "If Sidekick owns the radio, do not add this second COM line — enable the sidekick extension instead.",
            "Set http_server.host to \"\" so other Live seats can join.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "rc-receiver.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Larger fleets", "One network is not enough past ~250")
    picture(s, "server-mavlink-networks.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "id_offset", "Two APs, two ID spaces")
    add_rich(
        s,
        0.55,
        1.4,
        6.4,
        5.2,
        [
            "Medium outdoor (251–1000): separate mav1 / mav2, often separate AP IPs.",
            "Same UDP ports, different listen addresses so each AP carries a subset.",
            "id_offset: 250 on the second network so Live IDs stay unique.",
            "routing.rtk: [0] on each network so corrections follow that AP.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "pixhawk.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "RTK", "Corrections are a Server job")
    picture(s, "server-rtk-flow.png", 0.4, 1.22, 12.5, 5.55)

    s = next_slide()
    header(s, "rtk extension", "USB, preset, NTRIP, fixed ECEF")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "USB base: add_serial_ports baud list. exclude_serial_ports / exclude_non_rtk_base to clean Live’s RTK list.",
            "Static base: presets with title, source (tcp:// or serial://), format rtcm3.",
            "NTRIP: ntrip://[user[:pass]@]caster[:port]/mountpoint. Filter reject rtcm3/1007 so the radio is not flooded.",
            "fixed.position is ECEF metres, not lat/lon. register_beacons true shows the base on the Live map.",
        ],
        14,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "rtk-module.jpeg", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Sidekick", "Independent radio, not a second COM line in mavlink")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "If Live should drive Wi-Fi and a serial radio itself, add the serial URL under mavlink.connections.",
            "If Sidekick owns the fallback radio, enable the Pro sidekick extension and do not duplicate that COM port in mavlink.",
            "When Sidekick is connected, Server forwards RTCM, show start, RC override, time axis, lights.",
            "That is the independent kill path from Module 3. Server stitches Sidekick onto the same flock.",
        ],
        14,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-sidekick.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "virtual_uavs", "The classroom flock")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Simulated, not realistic. For mapping, upload, and abort drills — not performance proof.",
            "count (default 5), delay 0.2 s, arm_after_boot, add_noise.",
            "origin [lon, lat, alt m], orientation from North, takeoff_area grid/line/circle + spacing.",
            "Place virtual drones in Live after this extension is loaded.",
        ],
        14,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-virtual-grid.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "CONN", "What Live’s Server widget is actually watching")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "CONN-LIST is radios and correction streams (dgps, xbee…), not the list of Live operators.",
            "If RTK dies, CONN-INF can go red before UAV-INF positions smear.",
            "Clock sync in the Server tooltip is SYS-TIME / CLK health — wrong clock = late formations.",
            "Field rule: green Live LED, green RTK CONN, unique SYSIDs, then mapping.",
        ],
        14,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "live-architecture.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Troubleshooting", "Live LED is red — walk the hub")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "No :5000 — skybrushd not running, or http_server bound to the wrong host.",
            ":5000 OK, Live red — wrong URL/port, or host still 127.0.0.1 on another PC.",
            "No UAVs — mavlink off, wrong UDP, AP subnet, duplicate SYSID.",
            "No RTK+ — source URI, baud, NTRIP, or routing.rtk index.",
            "Upload dies — Wi-Fi, not Flockwave. Sidekick silent — COM claimed twice.",
        ],
        14,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-troubleshoot.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Indoor vs outdoor", "Different extensions, same process")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "This module used outdoor ArduPilot + MAVLink because that matches the equipment lesson.",
            "Indoor shows swap positioning (mocap / UWB) and often skip the rtk extension. Origin is the hall, not a GPS point.",
            "GitHub etc/conf has indoor samples and skybrush-outdoor*.jsonc. Start from a sample.",
            "virtual_uavs still works either way — use it before you change radios.",
        ],
        14,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-indoor-outdoor.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Show-night Server brief", "Before anyone clicks Authorize")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "skybrushd running, licence logged, config path known.",
            "http_server reachable from every Live seat you actually use.",
            "mavlink matches the AP plan; SYSID unique; id_offset if two nets.",
            "rtk source selected; routing.rtk correct.",
            "Sidekick XOR serial radio in mavlink — pick one owner.",
            "Unload virtual_uavs on a real show so fake IDs do not steal mapping.",
        ],
        14,
        TEXT,
        8,
        bullet=True,
    )
    picture(s, "flight-controller.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Practice", "Module 4 lab")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Start skybrushd. Copy the config path from the log. Open :5000.",
            "Enable virtual_uavs at count 16, grid, 3 m. Reload. Confirm Live sees 16 IDs.",
            "Set http_server.host to \"\" only if a second laptop must connect.",
            "On paper: draw mavlink.networks for 400 birds on two APs, including id_offset.",
            "Bring: exported .jsonc (or a :5000 screenshot) and the 400-bird sketch.",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-hub.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Course close", "Four pieces, one show night")
    wrap = [
        ("Studio", "Author and export .skyc."),
        ("Protocol", "Flockwave names the messages."),
        ("Live", "Operator checklist and abort."),
        ("Server", "Radios, RTK, sims, many seats."),
    ]
    for i, (title, body) in enumerate(wrap):
        y = 1.4 + i * 1.25
        card(s, 0.5, y, 6.4, 1.15)
        add_textbox(s, 0.7, y + 0.12, 6.0, 0.4, title, 16, True, ACCENT)
        add_textbox(s, 0.7, y + 0.52, 6.0, 0.5, body, 14, False, TEXT)
    picture(s, "live-architecture.png", 7.1, 1.35, 5.65, 5.3)

    s = next_slide()
    header(s, "Reference", "Keep these three manuals together")
    add_rich(
        s,
        0.5,
        1.35,
        6.4,
        5.3,
        [
            "Server: docs.skybrush.io/public/skybrush-server-doc/latest/",
            "Live: docs.skybrush.io/public/skybrush-live-doc/latest/",
            "Protocol: docs.skybrush.io/public/skybrush-protocol-spec/latest/",
            "Studio: docs.skybrush.io/public/skybrush-studio-for-blender/latest/",
            "Samples: Server repo etc/conf/skybrush-outdoor*.jsonc",
        ],
        15,
        TEXT,
        10,
        bullet=True,
    )
    picture(s, "server-webui.png", 7.1, 1.35, 5.65, 5.3)

    assert n == TOTAL, n
    for i, slide in enumerate(prs.slides, start=1):
        add_footer(slide, i)
    prs.save(OUT)
    print("Wrote", OUT, "slides", n)


if __name__ == "__main__":
    build()
    desktop = os.path.join(os.path.expanduser("~"), "Desktop", "Module 4 Skybrush Server.pptx")
    courses = os.path.join(
        os.path.expanduser("~"),
        "Desktop",
        "221117328",
        "intelliafrica courses",
        "Module 4 Skybrush Server.pptx",
    )
    shutil.copy2(OUT, desktop)
    os.makedirs(os.path.dirname(courses), exist_ok=True)
    shutil.copy2(OUT, courses)
    print("Copied to Desktop and course folder")
