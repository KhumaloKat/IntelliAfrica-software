"""Build four Real Estate Infrastructure Inspection PPTX modules."""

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
ASSETS = os.path.join(ROOT, "assets")

ICE = RGBColor(0xFF, 0xFF, 0xFF)
CARD = RGBColor(0xF4, 0xF7, 0xFB)
ACCENT = RGBColor(0xD4, 0x8A, 0x12)
TEXT = RGBColor(0x0D, 0x14, 0x1C)
MUTED = RGBColor(0x4A, 0x5C, 0x68)
INK = RGBColor(0x0D, 0x14, 0x1C)

W = Inches(13.333)
H = Inches(7.5)

COURSE = "IntelliAfrica  ·  Real Estate Inspection"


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


def add_textbox(slide, l, t, w, h, text, size=18, bold=False, color=TEXT, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    set_run(run, text, size, bold, color)
    return box


def add_rich(slide, l, t, w, h, lines, size=15, color=TEXT, space_after=8, bullet=True):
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


def blank(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = ICE
    return slide


def header(slide, eyebrow, title):
    add_textbox(slide, 0.5, 0.26, 12.3, 0.28, eyebrow.upper(), 12, True, ACCENT)
    add_textbox(slide, 0.5, 0.52, 12.3, 0.62, title, 24, True, INK)


def fit_image(path, max_w, max_h):
    with Image.open(path) as im:
        iw, ih = im.size
    ar = iw / ih
    if ar > max_w / max_h:
        return max_w, max_w / ar
    return max_h * ar, max_h


def picture(slide, name, l, t, max_w, max_h, credit=""):
    path = os.path.join(ASSETS, name)
    w, h = fit_image(path, max_w, max_h)
    slide.shapes.add_picture(path, Inches(l), Inches(t), Inches(w), Inches(h))
    if credit:
        add_textbox(slide, l, t + h + 0.02, max_w, 0.28, credit, 9, False, MUTED)


def card(slide, l, t, w, h, fill=CARD):
    sh = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(l), Inches(t), Inches(w), Inches(h))
    sh.fill.solid()
    sh.fill.fore_color.rgb = fill
    sh.line.color.rgb = RGBColor(0xD0, 0xD7, 0xDE)
    sh.line.width = Pt(1)
    sh.adjustments[0] = 0.08
    return sh


def footer(slide, n, total, module):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.5), Inches(7.12), Inches(12.3), Inches(0.015))
    rgb_of(line, RGBColor(0x5A, 0x42, 0x18))
    add_textbox(slide, 0.5, 7.16, 5.4, 0.28, COURSE, 11, False, MUTED)
    add_textbox(slide, 5.4, 7.16, 5.2, 0.28, module, 11, False, MUTED, PP_ALIGN.CENTER)
    add_textbox(slide, 11.0, 7.16, 1.8, 0.28, f"{n:02d} / {total:02d}", 11, False, MUTED, PP_ALIGN.RIGHT)


def save_deck(prs, module, filename):
    total = len(prs.slides)
    for i, slide in enumerate(prs.slides, start=1):
        footer(slide, i, total, module)
    out = os.path.join(ROOT, filename)
    prs.save(out)
    print("Wrote", out, "slides", total)
    names = {
        "module-01-why-drones.pptx": "Module 1 Why drones SA inspection.pptx",
        "module-02-building-envelope.pptx": "Module 2 Roofs and facades.pptx",
        "module-03-site-infrastructure.pptx": "Module 3 Site infrastructure.pptx",
        "module-04-handover.pptx": "Module 4 Fly file handover.pptx",
    }
    desk = os.path.join(os.path.expanduser("~"), "Desktop", names[filename])
    courses = os.path.join(
        os.path.expanduser("~"),
        "Desktop",
        "221117328",
        "intelliafrica courses",
        names[filename],
    )
    os.makedirs(os.path.dirname(courses), exist_ok=True)
    for dest in (desk, courses):
        try:
            shutil.copy2(out, dest)
        except PermissionError:
            print("Could not overwrite (file may be open):", dest)
    return out


def new_prs():
    prs = Presentation()
    prs.slide_width = W
    prs.slide_height = H
    return prs


def split_slide(s, eyebrow, title, bullets, img, credit):
    header(s, eyebrow, title)
    add_rich(s, 0.5, 1.28, 6.35, 5.5, bullets, 15, TEXT, 9, True)
    picture(s, img, 7.05, 1.28, 5.7, 5.2, credit)


def build_module1():
    prs = new_prs()
    s = blank(prs)
    add_textbox(s, 0.55, 1.85, 6.5, 0.32, "COURSE  ·  REAL ESTATE INSPECTION", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.2, 6.6, 1.6, "Why drones, and what you are allowed to do", 36, True, INK)
    add_textbox(
        s,
        0.55,
        4.15,
        6.4,
        1.1,
        "Module 1 — South African property work is a commercial UAS job, not a listing selfie.",
        16,
        False,
        MUTED,
    )
    picture(
        s,
        "sa-erinvale-estate.jpg",
        7.15,
        1.15,
        5.6,
        5.5,
        "Erinvale Estate, Somerset West. Aerial Picture and Video / CC BY-SA 4.0",
    )

    s = blank(prs)
    header(s, "Course map", "Four modules, one inspection job")
    items = [
        ("01", "Allow", "Why fly, three briefs, Part 101 and 50 m."),
        ("02", "Envelope", "Roofs, facades, close visual."),
        ("03", "Plot", "Access, drainage, plant, context."),
        ("04", "Deliver", "Plan, occupied-site rules, file, hand over."),
    ]
    for i, (num, title, body) in enumerate(items):
        x = 0.5 + i * 3.2
        card(s, x, 1.35, 3.05, 5.25)
        if i == 0:
            b = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(1.35), Inches(3.05), Inches(5.25))
            b.fill.background()
            b.line.color.rgb = ACCENT
            b.line.width = Pt(1.75)
            b.adjustments[0] = 0.08
        add_textbox(s, x + 0.18, 1.55, 2.7, 0.4, num, 14, True, ACCENT)
        add_textbox(s, x + 0.18, 2.05, 2.7, 0.7, title, 22, True, INK)
        add_textbox(s, x + 0.18, 2.9, 2.7, 3.2, body, 15, False, MUTED)

    s = blank(prs)
    split_slide(
        s,
        "Outcomes",
        "By the end of this module you can",
        [
            "Name three client briefs: listing, due diligence, maintenance.",
            "Say why a drone is used — access, repeatability, a complete visual set — not because it is fashionable.",
            "Separate commercial Part 101 work from private / hobby flying.",
            "State the 50 m building rule and the need for owner permission.",
            "State what this course does not give you: RPL, UASOC, or the right to value a property.",
        ],
        "sa-johannesburg-aerial.jpg",
        "Johannesburg from the air. Dominique Lancastre / CC BY-SA 4.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 1",
        "Why drones are used for listing, due diligence, and maintenance",
        [
            "Roofs, valleys, and plant are often unsafe or slow from a ladder.",
            "One planned flight can cover envelope, yard, and access in a single set.",
            "The product is a structured visual file, not a marketing reel — unless the brief is listing photography, and then you still fly a method.",
            "Joburg, Cape Town, eThekwini, and estates all share the same physics: stand-off, overlap, and a written scope.",
        ],
        "sa-rosebank.jpg",
        "Rosebank, Johannesburg. Unsplash via Wikimedia (CC0).",
    )

    s = blank(prs)
    header(s, "Lesson 1", "Three briefs, one method")
    jobs = [
        ("Listing", "Clean, complete, honest. Show the property. Do not hide a failed valley behind a drone orbit."),
        ("Due diligence", "Buyer or funder wants defects visible. More stills, more notes, more limitations."),
        ("Maintenance", "Facilities want action: ponding, flashing, blocked downpipes, loose sheets."),
    ]
    for i, (t, b) in enumerate(jobs):
        y = 1.35 + i * 1.8
        card(s, 0.5, y, 12.3, 1.65)
        add_textbox(s, 0.75, y + 0.2, 11.8, 0.4, t, 18, True, ACCENT)
        add_textbox(s, 0.75, y + 0.7, 11.8, 0.75, b, 16, False, TEXT)

    s = blank(prs)
    header(s, "Lesson 2", "Buildings, grounds, and site services as one inspection set")
    add_rich(
        s,
        0.5,
        1.28,
        6.35,
        5.5,
        [
            "The house is not the whole asset. Drive, fence, tanks, and drainage sit on the same plot.",
            "A suburb street like Bryanston still has neighbour windows, trees, and a public edge.",
            "Fly the brief you were paid for. Do not collect the neighbour as a bonus.",
        ],
        16,
        TEXT,
        10,
        True,
    )
    picture(s, "sa-bryanston.jpg", 7.05, 1.28, 5.7, 5.45, "Bryanston, Johannesburg. Martie Swart / CC BY 2.0")

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "What this work is not: valuer, engineer, or building inspector",
        [
            "A registered valuer, structural engineer, or NHBRC inspector is a different professional.",
            "You record what the camera can see. You do not certify hidden structure, electrics, or damp.",
            "If a crack looks load-bearing, you escalate. You do not guess span tables from a hover.",
            "Write limitations on every pack: weather, trees, no interiors, no permission beyond the erf.",
        ],
        "sa-waterkloof.jpg",
        "Waterkloof Village, Pretoria. JMK / Wikimedia Commons (see file licence).",
    )

    s = blank(prs)
    header(s, "Lesson 4", "South Africa baseline: commercial vs private flying")
    add_rich(
        s,
        0.5,
        1.28,
        6.35,
        5.5,
        [
            "Paid property work is not a hobby. Typical stack: Air Service Licence, UASOC, Remote Pilot Licence, Certificate of Registration, UAS Letter of Approval, insurance.",
            "Train at a SACAA-approved ATO. This classroom does not issue those papers.",
            "Private use: no commercial gain, and only over property you own or have permission for.",
            "Source: caa.co.za/industry-information/uas/",
        ],
        15,
        TEXT,
        9,
        True,
    )
    picture(s, "sa-erinvale-mountains.jpg", 7.05, 1.28, 5.7, 5.45, "Erinvale and Hottentots Holland. SkyPixels / Wikimedia.")

    s = blank(prs)
    split_slide(
        s,
        "Lesson 4",
        "50 m from a building is a regulation, not a vibe",
        [
            "Part 101.05.14: do not operate a UA within 50 m laterally of a structure or building unless you hold a UASOC with Director approval, have the owner’s permission, and keep people on the ground safe.",
            "SACAA also: do not fly 50 m or closer to people, or over property without the owner’s permission.",
            "VLOS, daylight, pre-flight inspection. Controlled airspace and aerodromes are a separate plan.",
            "If you cannot get permission, you do not fly the envelope. You walk away or stay outside 50 m with a different brief.",
        ],
        "diagram-sa-50m-rule.png",
        "IntelliAfrica diagram from SACAA / Part 101 wording.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 4",
        "Privacy on occupied plots",
        [
            "Bo-Kaap, a complex, a township street: people live here. POPIA applies to identifiable persons.",
            "Do not hover at bedroom windows. Brief occupants. Fly elevations, not portraits.",
            "Neighbour consent is not automatic because the client paid you.",
            "A colourful facade is still a home. Close visual means the envelope, not the family.",
        ],
        "sa-bokaap-facades.jpg",
        "Bo-Kaap, Cape Town. Bernard Dupont / CC BY-SA 2.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 4",
        "The same method on different stock",
        [
            "Tile, thatch, IBR, and corrugated sheets all need a nadir pass and edge stills.",
            "Informal and subsidised housing is part of the South African stock. Same stand-off and community brief — not a fly-by for spectacle.",
            "Count structures, note services, do not treat people as scenery.",
            "If the community has not been told, you are not ready to launch.",
        ],
        "sa-soweto-roofs.jpg",
        "Soweto. Matt-80 / CC BY 2.0 — used as roof-stock context, not as a stunt shot.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Cape Town context",
        "Public open space is still a neighbour",
        [
            "Rondebosch Common-type edges: walkers, dogs, roads, mountain backdrop.",
            "Public-edge flying is Module 4. Here you already know the 50 m, permission, and privacy tests before anyone launches.",
            "Table Mountain in the background does not change the erf boundary.",
        ],
        "sa-rondebosch.jpg",
        "Rondebosch East Common, Cape Town. Discott / CC BY-SA 4.0",
    )

    s = blank(prs)
    header(s, "Practice", "Module 1 lab")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "Write a one-page brief for a Sandton cluster, a Cape Dutch homestead, and a township row: job type, permission path, 50 m, privacy.",
            "List the SACAA papers you would need for paid work. Mark which ones this course does not give you.",
            "On paper: draw 50 m from the main dwelling. Mark where you would stand, and who you would call before launch.",
            "Bring: that brief. No flying required for this module.",
        ],
        16,
        TEXT,
        10,
        True,
    )

    s = blank(prs)
    header(s, "Reference", "Keep these next to the deck")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "SACAA UAS: https://www.caa.co.za/industry-information/uas/",
            "Part 101.05.14: operations in the vicinity of property, structures and buildings.",
            "POPIA: identifiable people on an occupied plot.",
            "Photos on these slides are Wikimedia Commons (CC). Credit stays on the slide.",
        ],
        16,
        TEXT,
        10,
        True,
    )

    save_deck(prs, "Module 1  ·  Why drones", "module-01-why-drones.pptx")


def build_module2():
    prs = new_prs()
    s = blank(prs)
    add_textbox(s, 0.55, 1.9, 6.5, 0.32, "COURSE  ·  REAL ESTATE INSPECTION", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.25, 6.6, 1.5, "Roofs, facades, and the envelope", 36, True, INK)
    add_textbox(s, 0.55, 4.2, 6.4, 1.0, "Module 2 — what the camera must cover before you talk about condition.", 16, False, MUTED)
    picture(s, "sa-welgelegen.jpg", 7.15, 1.15, 5.6, 5.5, "Welgelegen Homestead, Mowbray. Wiki Loves Monuments / CC BY-SA")

    s = blank(prs)
    split_slide(
        s,
        "Outcomes",
        "By the end of this module you can",
        [
            "Order a capture: nadir grid, 45° oblique, then close stills.",
            "Name South African roof types you will actually meet: tile, IBR, corrugated, thatch.",
            "Plan four elevations plus junctions, not a random orbit.",
            "Write observed fact vs inferred cause. Escalate structure.",
        ],
        "diagram-capture-patterns.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 1",
        "Nadir roof grid, then 45° oblique, then close stills",
        [
            "Nadir: camera 90° down. Lawnmower or double grid over the roof plane.",
            "Oblique ~45°: edges, chimneys, gables, eaves — what nadir hides.",
            "Close visual: hover and stills of flashing, valleys, penetrations, HVAC.",
            "Overlap 70–85% only if the client asked for a stitch or mesh. A maintenance brief may be stills-first.",
        ],
        "diagram-roof-grid.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 1",
        "Hold offset from the ridge, not from sea level",
        [
            "A Cape homestead roof is not a flat warehouse. Gables hide valleys.",
            "Research on 3D roofs often cites GSD around 0.75–1.3 cm with high overlap. That is a mapping target, not a licence to inspect structure.",
            "Stop if trees, power, or people close the stand-off. Walk the rest from the ground if you must.",
        ],
        "sa-knorhoek.jpg",
        "Knorhoek Manor, Sir Lowry’s Pass. Wiki Loves Monuments / CC BY-SA 4.0",
    )

    s = blank(prs)
    header(s, "Lesson 2", "Valleys, flashing, penetrations, HVAC, chimneys, eaves")
    rows = [
        ("Covering", "Missing tiles, lifted IBR, rusted sheets, ponding, biological growth."),
        ("Water", "Valleys, gutters, downpipes, overflow staining on walls."),
        ("Penetrations", "Chimneys, vents, skylights, solar — flashing first."),
        ("Edges", "Eaves, barge, parapet, verge. Wind lifts here."),
    ]
    for i, (t, b) in enumerate(rows):
        r, c = divmod(i, 2)
        x, y = 0.5 + c * 6.4, 1.35 + r * 2.7
        card(s, x, y, 6.15, 2.5)
        add_textbox(s, x + 0.25, y + 0.25, 5.7, 0.5, t, 18, True, ACCENT)
        add_textbox(s, x + 0.25, y + 0.9, 5.7, 1.3, b, 16, False, TEXT)

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Corrugated and sheet roofs are not ‘simple’",
        [
            "Fasteners, laps, and rust lines matter more than a pretty orbit.",
            "Heat and UV age sheets. Note colour change only as a cue, not as a diagnosis.",
            "Same method as tile: nadir for the field, oblique for edges, stills for failed laps.",
            "Respect: this stock houses people. You are documenting an envelope.",
        ],
        "sa-soweto-roofs.jpg",
        "Soweto. Matt-80 / CC BY 2.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Heritage and Cape Dutch envelopes",
        [
            "Gables, thatch or tile, werf walls: extra stills at junctions.",
            "Heritage fabric can be a SAHRA issue. Do not touch. Photograph and hand over.",
            "Close visual without a ladder is the point. Do not ‘inspect’ by landing on the ridge.",
        ],
        "sa-welgelegen.jpg",
        "Welgelegen Homestead, Mowbray, Cape Town.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Four-elevation facade scan at a constant stand-off",
        [
            "Facade scan: vertical passes, camera facing the wall, overlap if you will mesh.",
            "Vendor methods often cite about 12–18 m off the wall. Adjust for trees and people.",
            "Openings: sills, seals, lintels, staining under windows.",
            "Junctions: roof-to-wall, balcony, expansion joints.",
        ],
        "diagram-facade-grid.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Colourful walls still need a grid",
        [
            "Bo-Kaap is a facade classroom: every elevation is different, streets are tight, occupants are present.",
            "Do not treat paint as the finding. Look at plaster, sills, and roof-to-wall.",
            "Cobbles and parked cars are ground hazards. VO or a walker if the street is live.",
        ],
        "sa-bokaap-context.jpg",
        "Bo-Kaap, Cape Town. Barry Haynes / CC BY-SA 4.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Close visual on a live street",
        [
            "Announce the hover. Keep time on any one window short.",
            "Occupied-site rules are taught in Module 4 before this is flown as a pack: 50 m, permission, privacy.",
            "If a child is in the yard, climb out and wait. The still can wait.",
        ],
        "sa-bokaap-facades.jpg",
        "Bo-Kaap. Bernard Dupont / CC BY-SA 2.0",
    )

    s = blank(prs)
    header(s, "Lesson 4", "Condition language: observed fact vs inferred cause")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "Write: ‘Staining below the south sill, 400 mm wide.’ Do not write: ‘Rising damp from a failed DPC’ unless you are that professional.",
            "Write: ‘Three sheets lifted at the west verge.’ Do not write: ‘Storm damage on 12 June’ unless you have evidence.",
            "Escalate: step-cracks at openings, sagging ridge, fresh movement, electrical scorch, suspected asbestos. Stop and name the right person.",
        ],
        17,
        TEXT,
        12,
        True,
    )

    s = blank(prs)
    split_slide(
        s,
        "Estates",
        "Many roofs, one permission problem",
        [
            "Erinvale-type estates: repeated roof types, HOA rules, golf / public edges.",
            "Map which erf you were hired for. Do not survey the neighbour’s solar array ‘while you are up’.",
            "Plant rooms and club roofs are Module 3 if they are in the brief.",
        ],
        "sa-erinvale-estate.jpg",
        "Erinvale Estate, Somerset West. DJI Phantom still. CC BY-SA 4.0",
    )

    s = blank(prs)
    header(s, "Practice", "Module 2 lab")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "On a printed aerial of a Cape homestead: mark nadir lines, 45° orbit, and six close-still targets.",
            "Write five observed notes and two that you would refuse to write (inference).",
            "List occupant calls before a Bo-Kaap-style street elevation.",
        ],
        17,
        TEXT,
        12,
        True,
    )

    s = blank(prs)
    header(s, "Reference", "Capture, not a certificate")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "Nadir + oblique + stills. Then stop talking like an engineer.",
            "arXiv 2504.02084 — rooftop 3D GSD/overlap research, not SA law.",
            "Heritage: photograph, do not intervene.",
        ],
        17,
        TEXT,
        12,
        True,
    )

    save_deck(prs, "Module 2  ·  Envelope", "module-02-building-envelope.pptx")


def build_module3():
    prs = new_prs()
    s = blank(prs)
    add_textbox(s, 0.55, 1.9, 6.5, 0.32, "COURSE  ·  REAL ESTATE INSPECTION", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.25, 6.6, 1.5, "Plot, access, and infrastructure", 34, True, INK)
    add_textbox(s, 0.55, 4.15, 6.4, 1.1, "Module 3 — the erf around the house is part of the asset.", 16, False, MUTED)
    picture(s, "sa-erinvale-mountains.jpg", 7.15, 1.15, 5.6, 5.5, "Erinvale and mountains. SkyPixels / Wikimedia")

    s = blank(prs)
    split_slide(
        s,
        "Outcomes",
        "By the end of this module you can",
        [
            "List site assets: access, boundary, water, services, outbuildings, context.",
            "Change the flight plan for an estate versus a single erf.",
            "Document neighbour edge and public road without collecting the public.",
            "Treat drainage and plant as inspection items, not background.",
        ],
        "diagram-site-assets.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 1",
        "Driveways, gates, fencing, drainage, external services",
        [
            "Drive width, turning, visitor parking, gate, pedestrian path.",
            "Surface failures, ponding at the entrance, broken kerbs.",
            "A listing brief still needs the approach. A due-diligence brief needs defects on it.",
        ],
        "sa-bryanston.jpg",
        "Bryanston street trees and access. Martie Swart / CC BY 2.0",
    )

    s = blank(prs)
    header(s, "Lesson 1", "Fence, wall, neighbour")
    add_rich(
        s,
        0.5,
        1.28,
        6.35,
        5.5,
        [
            "Boundary walls fail at the same physics as facades: cracks, lean, damp at the base.",
            "Do not overfly the neighbour to ‘get the whole wall’. Walk or stay on your erf.",
            "Electric fence, palisade, palisade + wall: note type, not brand.",
            "Servitudes and municipal pavements are context, not extra product unless hired.",
        ],
        15,
        TEXT,
        10,
        True,
    )
    picture(s, "sa-waterkloof.jpg", 7.05, 1.28, 5.7, 5.45, "Waterkloof Village, Pretoria. JMK")

    s = blank(prs)
    header(s, "Lesson 1", "Water on the plot")
    rows = [
        ("Roofs already done", "Now follow the downpipe to the ground."),
        ("Surface", "Channels, yard gulley, soakaway, stormwater to street."),
        ("Ponding", "After rain if you can. Else note stains and debris lines."),
        ("Estates", "Shared lakes and courses are HOA assets — in brief or out."),
    ]
    for i, (t, b) in enumerate(rows):
        r, c = divmod(i, 2)
        x, y = 0.5 + c * 6.4, 1.35 + r * 2.7
        card(s, x, y, 6.15, 2.5)
        add_textbox(s, x + 0.25, y + 0.3, 5.7, 0.5, t, 18, True, ACCENT)
        add_textbox(s, x + 0.25, y + 1.0, 5.7, 1.2, b, 16, False, TEXT)

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Outbuildings, plant, tanks, cables",
        [
            "External HVAC, geysers on roofs, solar inverters, JoJo tanks, gas cages.",
            "Overhead service lines are a flight hazard first, a photo second.",
            "Do not hover over a live transformer to ‘get a better angle’.",
            "Note: present / damaged / inaccessible. Not: ‘needs a plumber’.",
        ],
        "sa-erinvale-estate.jpg",
        "Estate plant and roofs from a DJI still. CC BY-SA 4.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Outbuildings on the same erf",
        [
            "Garage, store, cottage, staff rooms, lapa: same envelope method at smaller scale.",
            "A ‘cottage on the plot’ is often the due-diligence item the listing forgot.",
            "Count them. Photograph each roof. Do not skip the zinc lean-to.",
        ],
        "sa-knorhoek.jpg",
        "Estate homestead and werf. Knorhoek.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Context: trees, slope, neighbour edge, public road",
        [
            "Johannesburg aerial: density, trees, roads, other roofs in frame.",
            "Your job stops at the briefed boundary. Crop the set. Do not sell a suburb mosaic you were not hired to fly.",
            "Airspace and aerodromes near CBD / Rand Airport / FAOR are a planning item, not a surprise on site.",
        ],
        "sa-johannesburg-aerial.jpg",
        "Johannesburg. Dominique Lancastre / CC BY-SA 4.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Public edge and open space",
        [
            "Commons, parks, school fields: people. SACAA 50 m from people still applies.",
            "A pretty mountain shot is not the deliverable unless the brief is marketing.",
            "Document the edge that affects the erf: stormwater from the road, informal path, taxi stop.",
        ],
        "sa-rondebosch.jpg",
        "Rondebosch East Common. Discott / CC BY-SA 4.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Rosebank-type mixed fabric",
        [
            "Offices, retail, and flats share air. Permissions multiply.",
            "Your client may own one floor’s terrace and none of the street.",
            "Write who owns the roof you are about to grid.",
        ],
        "sa-rosebank.jpg",
        "Rosebank, Johannesburg. CC0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 4",
        "How the flight plan changes on an estate vs a single erf",
        [
            "Estate: HOA access, shared roads, golf or green belt, repeated typologies.",
            "Single erf: neighbour windows closer, one gate, one client.",
            "Complex: many units, one roofscape. Label buildings on a plan before you fly.",
            "Get the site plan first. Guessing unit 12 from the air is how you hand over the wrong roof.",
        ],
        "sa-erinvale-mountains.jpg",
        "Somerset West estate in landscape. SkyPixels",
    )

    s = blank(prs)
    header(s, "Checklist", "Site pass — say it out loud")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "Access photographed. Gate and turning noted.",
            "Boundary walked or flown from your side only.",
            "Downpipes followed to discharge.",
            "Tanks, HVAC, solar, cables listed.",
            "Outbuildings counted and roofed.",
            "Context stills: road, neighbour edge, trees that block the envelope.",
        ],
        17,
        TEXT,
        10,
        True,
    )

    s = blank(prs)
    header(s, "Practice", "Module 3 lab")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "On an Erinvale-style aerial: outline one erf, HOA road, and a neighbour roof you will not photograph.",
            "Write a site-asset list for a Pretoria cluster with a dam in view — what is in scope?",
            "Draw stormwater from ridge to street on a simple section.",
        ],
        17,
        TEXT,
        12,
        True,
    )

    s = blank(prs)
    header(s, "Reference", "The plot is not filler")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "If it is on the title or in the brief, it is in the set.",
            "If it is a person or a neighbour roof, it is out — unless they signed.",
        ],
        18,
        TEXT,
        12,
        True,
    )

    save_deck(prs, "Module 3  ·  Site", "module-03-site-infrastructure.pptx")


def build_module4():
    prs = new_prs()
    s = blank(prs)
    add_textbox(s, 0.55, 1.9, 6.5, 0.32, "COURSE  ·  REAL ESTATE INSPECTION", 13, True, ACCENT)
    add_textbox(s, 0.55, 2.25, 6.6, 1.5, "Fly, file, and hand over", 38, True, INK)
    add_textbox(s, 0.55, 4.15, 6.4, 1.1, "Module 4 — occupied-site practice plus the client pack.", 16, False, MUTED)
    picture(s, "sa-bokaap-context.jpg", 7.15, 1.15, 5.6, 5.5, "Bo-Kaap, Cape Town. Barry Haynes / CC BY-SA 4.0")

    s = blank(prs)
    split_slide(
        s,
        "Outcomes",
        "By the end of this module you can",
        [
            "Build a mission plan: lines, stand-off, weather, abort, VO.",
            "Brief occupants, neighbours, and security before launch.",
            "Keep POPIA and public-edge rules in the same sentence as the flight.",
            "Hand over a pack: scope, stills, notes, limitations — not a valuation.",
        ],
        "diagram-handover.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 1",
        "Mission plan for the plot: lines, stand-off, weather, abort",
        [
            "Site plan, erf number, what is in the brief.",
            "Airspace, aerodrome distance, weather, sun on the facade you care about.",
            "Batteries, lost-link, and where you will land if a child runs out.",
            "Nadir / oblique / stills written as a sequence, not ‘we’ll see’.",
        ],
        "diagram-capture-patterns.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 1",
        "Complexes and estates",
        [
            "HOA or body corporate in writing. Access hours. No-fly over the pool at braai time.",
            "Label buildings on a print. Upload folders named by unit, not DJI_0047.",
            "If two pilots, one commander. One person says abort.",
        ],
        "sa-erinvale-estate.jpg",
        "Erinvale Estate. CC BY-SA 4.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Permissions, neighbours, and public-edge flying",
        [
            "Owner or lawful occupier. Body corporate. HOA. Municipal land if you need it.",
            "50 m from buildings: UASOC approval path + owner permission + ground safety.",
            "No paper, no envelope flight. Marketing ‘just a few shots’ is still commercial if you are paid.",
        ],
        "diagram-sa-50m-rule.png",
        "IntelliAfrica / Part 101.05.14",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Neighbours and the street",
        [
            "Tell the neighbour if the facade pass looks into their yard.",
            "Public road: SACAA distance from people and from the road still matters.",
            "Bryanston jacarandas are pretty and they hide wires. Walk first.",
        ],
        "sa-bryanston.jpg",
        "Bryanston. Martie Swart / CC BY 2.0",
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 2",
        "Privacy on a Cape street",
        [
            "POPIA: if a person is identifiable, you processed personal information.",
            "Crop people out of the handover where you can. Do not publish a child’s face in a listing pack.",
            "Short hovers. No audio. No ‘tracking’ a resident down the hill.",
        ],
        "sa-bokaap-facades.jpg",
        "Bo-Kaap. Bernard Dupont / CC BY-SA 2.0",
    )

    s = blank(prs)
    header(s, "Lesson 2", "Safety around buildings")
    rows = [
        ("VLOS", "If the roof hides the aircraft, you need a VO or a different stand-off."),
        ("Wind / Cape SE", "Abort early. A cheap still is better than a hull in a pool."),
        ("People", "Yard, domestic workers, contractors. Land and wait."),
        ("Cables", "Look up before takeoff. Suburban Johannesburg is a wire forest."),
    ]
    for i, (t, b) in enumerate(rows):
        r, c = divmod(i, 2)
        x, y = 0.5 + c * 6.4, 1.35 + r * 2.7
        card(s, x, y, 6.15, 2.5)
        add_textbox(s, x + 0.25, y + 0.3, 5.7, 0.5, t, 18, True, ACCENT)
        add_textbox(s, x + 0.25, y + 1.0, 5.7, 1.2, b, 16, False, TEXT)

    s = blank(prs)
    split_slide(
        s,
        "Lesson 3",
        "Organising imagery and condition notes",
        [
            "Folders: 01-nadir, 02-oblique, 03-close, 04-site, 05-context.",
            "Name stills by elevation and defect, not only by time.",
            "Keep a contact sheet. The client will not scroll 900 frames.",
        ],
        "diagram-handover.png",
        "IntelliAfrica diagram.",
    )

    s = blank(prs)
    header(s, "Lesson 3", "Notes that survive a lawyer")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "Date, weather, pilot, aircraft, erf, brief type.",
            "Observed notes keyed to file names.",
            "Limitations: not inspected, no access, tree cover, no interiors.",
            "Escalations listed as questions for a qualified person — not as findings of cause.",
        ],
        17,
        TEXT,
        10,
        True,
    )

    s = blank(prs)
    split_slide(
        s,
        "Lesson 4",
        "Handover: scope, limitations, and a clear client file",
        [
            "Scope letter. Map with flight lines. Selected stills. Contact sheet. Notes. Limitations.",
            "Optional: orthomosaic or mesh if contracted and overlap was flown.",
            "Never: ‘safe to buy’, ‘no structural defects’, ‘NHBRC compliant’.",
        ],
        "sa-welgelegen.jpg",
        "Welgelegen Homestead — a complete envelope still is the product.",
    )

    s = blank(prs)
    header(s, "Review", "Say the whole job in one breath")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "Permission and Part 101 first. Then nadir, oblique, close visual on the envelope.",
            "Then the plot: access, water, plant, outbuildings, context.",
            "Then a file a client can keep. Then go home. Do not invent a valuation on the way.",
        ],
        18,
        TEXT,
        12,
        True,
    )

    s = blank(prs)
    split_slide(
        s,
        "Practice",
        "Module 4 lab",
        [
            "Write a launch brief for an occupied Bo-Kaap street: who you call, where you stand, abort.",
            "Build a dummy folder tree for a Waterkloof cluster of four roofs.",
            "Red-pen a handover that claims ‘no leaks’ from dry-weather stills.",
        ],
        "sa-waterkloof.jpg",
        "Waterkloof Village, Pretoria.",
    )

    s = blank(prs)
    header(s, "Course close", "Four modules")
    wrap = [
        ("1 Allow", "Brief and Part 101."),
        ("2 Envelope", "Roof and facade method."),
        ("3 Plot", "Access and services."),
        ("4 Deliver", "Occupied-site rules, then the client file."),
    ]
    for i, (t, b) in enumerate(wrap):
        x = 0.5 + i * 3.2
        card(s, x, 1.4, 3.05, 3.7)
        add_textbox(s, x + 0.18, 1.65, 2.7, 1.1, t, 20, True, ACCENT)
        add_textbox(s, x + 0.18, 2.9, 2.7, 1.8, b, 16, False, TEXT)
    add_textbox(
        s,
        0.5,
        5.3,
        12.3,
        1.4,
        "This course does not authorise public flying, replace a valuer or engineer, or issue a SACAA RPL or UASOC.",
        16,
        False,
        MUTED,
    )

    s = blank(prs)
    header(s, "Reference", "Keep the regulator next to the camera")
    add_rich(
        s,
        0.5,
        1.28,
        12.3,
        5.5,
        [
            "https://www.caa.co.za/industry-information/uas/",
            "Part 101.05.14 — 50 m from structures and buildings.",
            "POPIA — people in the frame.",
            "Photo credits remain on each slide (Wikimedia Commons).",
        ],
        17,
        TEXT,
        10,
        True,
    )

    save_deck(prs, "Module 4  ·  Handover", "module-04-handover.pptx")


if __name__ == "__main__":
    build_module1()
    build_module2()
    build_module3()
    build_module4()
    print("Copied four decks to Desktop and intelliafrica courses")
