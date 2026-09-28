"""Original diagrams for real-estate drone inspection (not copied from vendors)."""

from __future__ import annotations

import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "assets")
ICE = (255, 255, 255, 255)
CARD = (244, 247, 251, 255)
GOLD = (212, 138, 18, 255)
INK = (13, 20, 28, 255)
MUTED = (74, 92, 104, 255)
W, H = 1920, 1080


def font(size, bold=False):
    name = "arialbd.ttf" if bold else "arial.ttf"
    path = os.path.join(os.environ.get("WINDIR", "C:\\Windows"), "Fonts", name)
    if os.path.isfile(path):
        return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def new():
    return Image.new("RGBA", (W, H), ICE), ImageDraw.Draw(Image.new("RGBA", (W, H), ICE))


def canvas():
    im = Image.new("RGBA", (W, H), ICE)
    return im, ImageDraw.Draw(im)


def heading(d, eyebrow, title):
    d.text((80, 48), eyebrow.upper(), fill=GOLD, font=font(26, True))
    d.text((80, 100), title, fill=INK, font=font(44, True))


def save(im, name):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    im.convert("RGB").save(path, "PNG", optimize=True)
    print("wrote", path)


def capture_patterns():
    im, d = canvas()
    heading(d, "Capture patterns", "Nadir grid, then oblique, then close visual")
    boxes = [
        (80, 240, "1  NADIR", "Camera 90° down.\nLawnmower / double grid.\nOrthomosaic and roof map."),
        (680, 240, "2  OBLIQUE", "Camera ~45°.\nOrbit or four sides.\nEdges, chimneys, eaves."),
        (1280, 240, "3  CLOSE VISUAL", "Hover and zoom.\nFlashing, junctions, HVAC.\nStill frames for the file."),
    ]
    for x, y, t, b in boxes:
        d.rounded_rectangle((x, y, x + 560, 860), radius=28, fill=CARD, outline=(208, 215, 222, 255), width=2)
        d.text((x + 36, y + 50), t, fill=GOLD, font=font(32, True))
        d.text((x + 36, y + 160), b, fill=INK, font=font(28))
    save(im, "diagram-capture-patterns.png")


def roof_grid():
    im, d = canvas()
    heading(d, "Roof coverage", "Cross-hatch so gables and plant do not hide defects")
    d.rounded_rectangle((120, 260, 900, 980), radius=20, fill=CARD)
    d.polygon([(220, 520), (510, 300), (800, 520), (800, 900), (220, 900)], outline=GOLD, width=4)
    for i in range(5):
        y = 560 + i * 60
        d.line((260, y, 760, y), fill=GOLD, width=3)
    for i in range(5):
        x = 300 + i * 100
        d.line((x, 540, x, 880), fill=(245, 166, 35, 120), width=3)
    d.text((250, 920), "Double grid over the roof plane", fill=MUTED, font=font(22))
    d.rounded_rectangle((980, 260, 1840, 980), radius=20, fill=CARD)
    notes = [
        "Overlap commonly 70–85% if you will stitch.",
        "Hold a consistent offset above the ridge, not the ground.",
        "Then fly a 45° perimeter for parapets and flashing.",
        "Finish with stills of penetrations, valleys, and plant.",
        "GSD in the 0.75–1.3 cm class is a published research target for 3D roofs — not a licence to inspect structure.",
    ]
    d.text((1020, 300), "Field rules", fill=GOLD, font=font(30, True))
    y = 380
    for n in notes:
        d.text((1020, y), "•  " + n, fill=INK, font=font(22))
        y += 90
    save(im, "diagram-roof-grid.png")


def facade_grid():
    im, d = canvas()
    heading(d, "Facades", "Vertical scan at a constant stand-off")
    d.rounded_rectangle((140, 280, 620, 980), radius=16, fill=CARD)
    d.rectangle((220, 340, 540, 900), outline=GOLD, width=4)
    for r in range(4):
        for c in range(3):
            d.rectangle((260 + c * 80, 400 + r * 110, 310 + c * 80, 470 + r * 110), outline=MUTED, width=2)
    xs = [700, 780, 860]
    for i, x in enumerate(xs):
        d.line((x, 360, x, 920), fill=GOLD, width=4)
        d.ellipse((x - 16, 340 + i * 180, x + 16, 372 + i * 180), fill=GOLD)
    d.text((660, 940), "Up-and-down passes, camera facing the wall", fill=MUTED, font=font(22))
    d.rounded_rectangle((1040, 280, 1840, 980), radius=20, fill=CARD)
    lines = [
        "Plan all four elevations, plus junctions.",
        "Keep distance steady (vendor guides often cite ~12–18 m / 40–60 ft).",
        "Overlap 70–80% if the client wants a mesh.",
        "Look for cracks, missing sealant, stains under sills, loose panels.",
        "Do not hover at bedroom windows. Occupied sites need a brief.",
    ]
    d.text((1080, 320), "Envelope notes", fill=GOLD, font=font(30, True))
    y = 410
    for line in lines:
        d.text((1080, y), "•  " + line, fill=INK, font=font(22))
        y += 90
    save(im, "diagram-facade-grid.png")


def site_assets():
    im, d = canvas()
    heading(d, "Site infrastructure", "The plot is part of the inspection, not just the house")
    items = [
        ("Access", "Drive, gate, turning, visitor parking"),
        ("Boundary", "Fence, wall, neighbour edge"),
        ("Water", "Gutters, downpipes, surface drains"),
        ("Services", "Tanks, HVAC plant, meters, cables"),
        ("Outbuildings", "Garage, store, staff quarters"),
        ("Context", "Trees, slope, adjacent roads"),
    ]
    for i, (t, b) in enumerate(items):
        r, c = divmod(i, 3)
        x, y = 80 + c * 610, 250 + r * 380
        d.rounded_rectangle((x, y, x + 570, y + 340), radius=24, fill=CARD)
        d.text((x + 36, y + 40), t, fill=GOLD, font=font(32, True))
        d.text((x + 36, y + 130), b, fill=INK, font=font(26))
    save(im, "diagram-site-assets.png")


def sa_site_rule():
    im, d = canvas()
    heading(d, "Occupied sites (South Africa)", "Permission is not optional near buildings")
    d.rounded_rectangle((80, 240, 1840, 500), radius=24, fill=CARD)
    d.text((120, 280), "Part 101.05.14 — do not operate a UA within 50 m laterally of a structure or building unless:", fill=INK, font=font(26))
    d.text((120, 360), "you hold a UASOC and the Director has approved that operation, AND you have the owner’s permission,", fill=GOLD, font=font(24))
    d.text((120, 420), "AND you take measures to keep people on the ground safe.", fill=GOLD, font=font(24))
    cols = [
        (80, "Also confirm", "Air Service Licence for paid work.\nUASOC, RPL, C of R, UASLA, insurance."),
        (680, "Privacy", "POPIA and neighbour windows.\nDo not collect people as a by-product."),
        (1280, "This course", "Does not issue an RPL or UASOC.\nDoes not replace a valuer or engineer."),
    ]
    for x, t, b in cols:
        d.rounded_rectangle((x, 540, x + 560, 980), radius=24, fill=CARD)
        d.text((x + 36, 580), t, fill=GOLD, font=font(28, True))
        d.text((x + 36, 670), b, fill=INK, font=font(24))
    save(im, "diagram-sa-50m-rule.png")


def handover():
    im, d = canvas()
    heading(d, "Handover pack", "A listing set is not a structural certificate")
    items = [
        "Scope: listing / due diligence / maintenance — written.",
        "Site plan with flight lines and stand-off notes.",
        "Nadir roof set + oblique elevations + close stills.",
        "Condition notes: observed vs inferred. No hidden-defect claims.",
        "Limitations: weather, access, trees, no internal spaces.",
        "Escalate suspected structure, electrics, or damp to a qualified person.",
    ]
    for i, t in enumerate(items):
        y = 240 + i * 130
        d.rounded_rectangle((80, y, 1840, y + 110), radius=18, fill=CARD)
        d.text((120, y + 32), f"{i + 1}   {t}", fill=INK, font=font(28))
    save(im, "diagram-handover.png")


if __name__ == "__main__":
    capture_patterns()
    roof_grid()
    facade_grid()
    site_assets()
    sa_site_rule()
    handover()
