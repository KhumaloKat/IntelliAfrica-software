"""Diagrams for Module 5 — Show operations."""

from __future__ import annotations

import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "module-05", "assets")
NAVY = (13, 20, 28, 255)
NAVY_MID = (21, 32, 44, 255)
NAVY_SOFT = (28, 42, 58, 255)
GOLD = (245, 166, 35, 255)
WHITE = (244, 247, 251, 255)
MUTED = (183, 194, 206, 255)
RED = (196, 64, 64, 255)
W, H = 1920, 1080


def font(size, bold=False):
    name = "arialbd.ttf" if bold else "arial.ttf"
    for path in (
        os.path.join(os.environ.get("WINDIR", "C:\\Windows"), "Fonts", name),
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ):
        if os.path.isfile(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def new():
    im = Image.new("RGBA", (W, H), NAVY)
    return im, ImageDraw.Draw(im)


def rr(d, box, fill, r=28):
    d.rounded_rectangle(box, radius=r, fill=fill)


def save(im, name):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    im.convert("RGB").save(path, "PNG")
    print("wrote", path)


def heading(d, title, sub):
    d.text((80, 48), title.upper(), fill=GOLD, font=font(28, True))
    d.text((80, 100), sub, fill=WHITE, font=font(48, True))


def operator_scan():
    im, d = new()
    heading(d, "Operator scan", "What the Live seat watches after takeoff")
    panes = [
        (80, 220, "UAV list", "IDs, RTK+, errors,\nmissing birds"),
        (500, 220, "3D / map", "Hull vs pads,\nlive colour"),
        (920, 220, "CONN / Server", "LED, RTK CONN,\nclock sync"),
        (1340, 220, "Clocks", "Time to zero,\nshow vs local"),
    ]
    for x, y, t, b in panes:
        rr(d, (x, y, x + 380, y + 520), NAVY_MID)
        d.text((x + 36, y + 40), t, fill=GOLD, font=font(32, True))
        d.text((x + 36, y + 140), b, fill=WHITE, font=font(28))
    save(im, "operator-scan.png")


def rehearsal_loop():
    im, d = new()
    heading(d, "Rehearsal ladder", "Prove the workflow before a paid night")
    steps = [
        ("1", "virtual_uavs", "Mapping, upload,\nabort language"),
        ("2", "Lights-only", "Programme vs\nsolid override"),
        ("3", "Partial fleet", "Spares, remap,\nre-upload"),
        ("4", "Full dress", "Clock + music +\ncrew calls"),
    ]
    for i, (n, t, b) in enumerate(steps):
        x = 80 + i * 460
        rr(d, (x, 280, x + 420, 820), NAVY_MID)
        d.ellipse((x + 36, 320, x + 116, 400), fill=GOLD)
        d.text((x + 58, 334), n, fill=NAVY, font=font(36, True))
        d.text((x + 36, 440), t, fill=WHITE, font=font(32, True))
        d.text((x + 36, 530), b, fill=MUTED, font=font(26))
        if i < 3:
            d.polygon(
                [(x + 430, 540), (x + 454, 560), (x + 430, 580)],
                fill=GOLD,
            )
    save(im, "rehearsal-ladder.png")


def abort_tree():
    im, d = new()
    heading(d, "Hold and abort", "Think twice, then press once")
    boxes = [
        (80, 240, 560, 460, GOLD, NAVY, "HOLD", "Suspend / Resume (Pro)\nFreezes the show clock.\nInteractive holds only."),
        (680, 240, 1160, 460, GOLD, NAVY, "PREFERRED ABORT", "Collective RTH (Pro)\nUses baked CRTH plans.\nCollision-aware if planned."),
        (1280, 240, 1840, 460, RED, WHITE, "LAST RESORT", "HALT / Sidekick kill\nMotors off = crash by design.\nIndependent radio, not Wi-Fi."),
        (80, 520, 560, 760, NAVY_SOFT, WHITE, "AUTOPILOT RTH", "Straight home.\nUnsafe on a dense swarm."),
        (680, 520, 1160, 760, NAVY_SOFT, WHITE, "LAND HERE", "Fleet or selection.\nNeeds a clear pad."),
        (1280, 520, 1840, 760, NAVY_SOFT, WHITE, "RECOVERY", "Disarm, remap, re-upload.\nDo not re-authorize a mixed fleet."),
    ]
    for x1, y1, x2, y2, fill, ink, t, b in boxes:
        rr(d, (x1, y1, x2, y2), fill if fill != GOLD else (90, 66, 24, 255))
        if fill == GOLD:
            rr(d, (x1, y1, x2, y2), (90, 66, 24, 255))
            d.rounded_rectangle((x1, y1, x2, y2), radius=28, outline=GOLD, width=4)
        if fill == RED:
            rr(d, (x1, y1, x2, y2), (80, 24, 28, 255))
            d.rounded_rectangle((x1, y1, x2, y2), radius=28, outline=RED, width=4)
        d.text((x1 + 36, y1 + 28), t, fill=GOLD if fill != RED else (255, 180, 180, 255), font=font(26, True))
        d.text((x1 + 36, y1 + 88), b, fill=WHITE, font=font(24))
    save(im, "abort-tree.png")


def clock_lights():
    im, d = new()
    heading(d, "Three clocks of a show", "Lights, telemetry, and time must agree")
    cols = [
        (80, "LIGHTS", "Studio programme on.\nSolid override for ident.\nOff on the pad if required."),
        (680, "TELEMETRY", "UAV-INF: RTK+, errors.\nCONN LED green.\nNo yellow upload icons."),
        (1280, "SHOW CLOCK", "Local time or SMPTE.\nAuto vs RC start switch.\nLaptop clock vs GPS."),
    ]
    for x, t, b in cols:
        rr(d, (x, 240, x + 560, 820), NAVY_MID)
        d.text((x + 40, 290), t, fill=GOLD, font=font(34, True))
        d.text((x + 40, 400), b, fill=WHITE, font=font(28))
    save(im, "clock-lights-telemetry.png")


def design_to_site():
    im, d = new()
    heading(d, "Design file to site", ".skyc is not a show until the pads match")
    steps = [
        "Studio .skyc",
        "Server up\nLive green",
        "Origin +\nheading",
        "Map +\napprove pads",
        "Upload\nall green",
        "Authorize\nclock zero",
    ]
    for i, t in enumerate(steps):
        x = 70 + i * 310
        rr(d, (x, 360, x + 280, 720), NAVY_MID)
        d.ellipse((x + 20, 400, x + 88, 468), fill=GOLD)
        d.text((x + 40, 412), str(i + 1), fill=NAVY, font=font(28, True))
        d.text((x + 24, 500), t, fill=WHITE, font=font(26, True))
        if i < 5:
            d.polygon([(x + 286, 530), (x + 308, 548), (x + 286, 566)], fill=GOLD)
    save(im, "design-to-site.png")


def crew_roles():
    im, d = new()
    heading(d, "Crew seats", "One commander. Everyone else supports.")
    roles = [
        ("Live commander", "Checklist, authorize,\nhold / abort."),
        ("Server / RTK", "skybrushd, CONN,\ncorrections."),
        ("Pad / mapping", "IDs, headings,\nspares."),
        ("Safety / Sidekick", "Independent kill,\nsite perimeter."),
        ("Show / music", "Clock cue,\nlights, MC."),
        ("Scribe", "Times, faults,\nwhat was pressed."),
    ]
    for i, (t, b) in enumerate(roles):
        r, c = divmod(i, 3)
        x, y = 80 + c * 610, 240 + r * 380
        rr(d, (x, y, x + 570, y + 340), NAVY_MID)
        d.text((x + 36, y + 40), t, fill=GOLD, font=font(32, True))
        d.text((x + 36, y + 130), b, fill=WHITE, font=font(28))
    save(im, "crew-roles.png")


def workflow_review():
    im, d = new()
    heading(d, "Show-night spine", "Same order every time")
    rows = [
        "1  Load .skyc   ·   2  Environment   ·   3  Adapt / CRTH",
        "4  Assign + approve pads   ·   5  Upload until green",
        "6  Geofence + lights   ·   7  SHOW mode + safety",
        "8  Authorize   ·   9  Clock zero   ·   10  Fly / abort / recover",
    ]
    for i, t in enumerate(rows):
        y = 260 + i * 180
        rr(d, (80, y, 1840, y + 150), NAVY_MID)
        d.text((120, y + 48), t, fill=WHITE, font=font(32, True))
    save(im, "workflow-review.png")


if __name__ == "__main__":
    operator_scan()
    rehearsal_loop()
    abort_tree()
    clock_lights()
    design_to_site()
    crew_roles()
    workflow_review()
