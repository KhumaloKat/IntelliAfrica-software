"""Fill the Canva property template with IntelliAfrica real-estate course text."""

from __future__ import annotations

import os
import shutil
from pptx import Presentation
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.util import Inches

ROOT = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "assets")
TEMPLATE = os.path.join(os.path.expanduser("~"), "Downloads", "Untitled design.pptx")
NSMAP = {
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
}
BLIP_EMBED = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed"

CHROME = {
    "Arowwai Industries": "IntelliAfrica",
    "Profile": "Brief",
    "About": "Envelope",
    "Categories": "Site",
    "Contact": "File",
    "2025": "2026",
}


def set_text(shape, text: str) -> None:
    tf = shape.text_frame
    tf.word_wrap = True
    first = True
    for para in tf.paragraphs:
        if first:
            if para.runs:
                para.runs[0].text = text
                for run in para.runs[1:]:
                    run.text = ""
            else:
                run = para.add_run()
                run.text = text
            first = False
        else:
            for run in para.runs:
                run.text = ""


def shape_text(shape) -> str:
    if not shape.has_text_frame:
        return ""
    return "\n".join(p.text.strip() for p in shape.text_frame.paragraphs if p.text.strip())


def apply_chrome(slide) -> None:
    for shape in slide.shapes:
        t = shape_text(shape)
        if t in CHROME:
            set_text(shape, CHROME[t])


def content_shapes(slide):
    header_cut = int(Inches(1.0))
    items = []
    for shape in slide.shapes:
        if not shape.has_text_frame:
            continue
        if shape.top is not None and shape.top < header_cut:
            continue
        t = shape_text(shape)
        if not t:
            continue
        items.append(shape)
    items.sort(key=lambda s: (int(s.top), int(s.left)))
    return items


def fill_shapes(slide, values: list[str]) -> None:
    boxes = content_shapes(slide)
    if len(boxes) != len(values):
        print(
            "  text box count",
            len(boxes),
            "values",
            len(values),
            [shape_text(b)[:24] for b in boxes],
        )
    for shape, value in zip(boxes, values):
        set_text(shape, value)


def replace_images(slide, paths: list[str]) -> None:
    used = set()
    i = 0
    for blip in slide._element.findall(".//{http://schemas.openxmlformats.org/drawingml/2006/main}blip"):
        rid = blip.get(BLIP_EMBED)
        if not rid or rid in used:
            continue
        used.add(rid)
        if i >= len(paths):
            return
        path = os.path.join(ASSETS, paths[i])
        if not os.path.isfile(path):
            i += 1
            continue
        image_part = slide.part.package.get_or_add_image_part(path)
        new_rid = slide.part.relate_to(image_part, RT.IMAGE)
        blip.set(BLIP_EMBED, new_rid)
        i += 1


def copy_out(src: str, filename: str, desktop_name: str) -> None:
    dest = os.path.join(ROOT, filename)
    shutil.copy2(src, dest)
    desk = os.path.join(os.path.expanduser("~"), "Desktop", desktop_name)
    courses = os.path.join(
        os.path.expanduser("~"),
        "Desktop",
        "221117328",
        "intelliafrica courses",
        desktop_name,
    )
    os.makedirs(os.path.dirname(courses), exist_ok=True)
    for target in (desk, courses):
        try:
            shutil.copy2(dest, target)
        except PermissionError:
            print("Could not overwrite (file may be open):", target)
    print("Wrote", dest)


MODULES = [
    {
        "file": "module-01-why-drones.pptx",
        "desktop": "Module 1 Why drones SA inspection.pptx",
        "images": {
            0: ["sa-erinvale-estate.jpg", "sa-bokaap-context.jpg", "sa-rosebank.jpg", "sa-johannesburg-aerial.jpg"],
            7: ["sa-erinvale-estate.jpg", "sa-soweto-roofs.jpg", "sa-bryanston.jpg", "sa-welgelegen.jpg"],
        },
        "slides": [
            [
                "IntelliAfrica",
                "Module 1 — why drones, and what you are allowed to do on a South African erf.",
                "Start here",
                "WHY FLY",
            ],
            [
                "What this module is for",
                "Name the brief, the SACAA papers, and the 50 m building rule before anyone unfolds an aircraft.",
                "Outcomes",
                "Three briefs: listing, due diligence, maintenance. Commercial Part 101 is not hobby flying. Owner permission and 50 m from buildings. This course does not issue an RPL or UASOC, and it does not make you a valuer.",
            ],
            [
                "Three briefs",
                "One capture method. Three different files at the end.",
                "01. Listing",
                "Clean, complete, honest. Show the property. Do not hide a failed valley behind a pretty orbit.",
                "02. Diligence / upkeep",
                "Buyers and facilities want defects visible: ponding, flashing, blocked downpipes, loose sheets. More stills, more notes, more limitations.",
            ],
            [
                "The 50 m rule",
                "Part 101.05.14 is not a vibe. It is how close you may fly to a structure.",
                "01 Permission",
                "Owner or lawful occupier in writing. Body corporate or HOA if that is who controls the site.",
                "02 UASOC path",
                "Holder of a UASOC with Director approval, and measures to keep people on the ground safe.",
                "Do not fly 50 m or closer to people, or over property without permission. VLOS, daylight, pre-flight inspection.",
            ],
            [
                "Occupied plots",
                "Bo-Kaap, a complex, a township street: people live here.",
                "01. Privacy",
                "POPIA applies to identifiable persons. Crop people out of the handover where you can. Do not publish a child’s face in a listing pack.",
                "02. Neighbours",
                "Neighbour consent is not automatic because the client paid you. Do not hover at bedroom windows.",
            ],
            [
                "Who this work is for",
                "Operators, facilities, and property staff — not a shortcut around other professions.",
                "The boundary",
                "You record what the camera can see. Escalate suspected structure, electrics, or damp. Do not certify hidden defects or write ‘safe to buy’.",
                "The operator",
                "Not a valuer",
            ],
            [
                "Practice",
                "Paper first. No flying required for this module.",
                "01",
                "Three briefs",
                "Write one page each for a Sandton cluster, a Cape homestead, and a township row: job type, permission, 50 m, privacy.",
                "02",
                "Draw 50 m",
                "On a plan, mark 50 m from the main dwelling, where you stand, and who you call before launch.",
            ],
            [
                "South African stock",
                "Estates, suburbs, heritage envelopes, and corrugated roofs all use the same method: stand-off, a written scope, and respect for occupants.",
            ],
            [
                "Keep these open",
                "Regulator first. Camera second.",
                "Does not replace a registered valuer, structural engineer, or building inspector. Does not authorise access to restricted sites.",
                "Email",
                "rpasInbox@caa.co.za",
                "rpasInbox@caa.co.za",
                "Website",
                "caa.co.za",
                "UAS / Part 101 pages",
                "Rule",
                "101.05.14 buildings",
                "POPIA on people",
            ],
            [
                "See you in Module 2",
                "Roofs, facades, and close visual stills — the envelope.",
                "NEXT",
                "The envelope",
            ],
        ],
    },
    {
        "file": "module-02-building-envelope.pptx",
        "desktop": "Module 2 Roofs and facades.pptx",
        "images": {
            0: ["sa-welgelegen.jpg", "sa-knorhoek.jpg", "sa-bokaap-facades.jpg", "sa-erinvale-estate.jpg"],
            7: ["sa-welgelegen.jpg", "sa-bokaap-facades.jpg", "sa-soweto-roofs.jpg", "sa-knorhoek.jpg"],
        },
        "slides": [
            [
                "IntelliAfrica",
                "Module 2 — roofs, facades, and the building envelope.",
                "Continue",
                "ROOFS",
            ],
            [
                "What the camera must cover",
                "Order the capture before you talk about condition.",
                "The sequence",
                "Nadir grid over the roof. Then a 45° oblique for edges, chimneys, and eaves. Then close stills of flashing, valleys, penetrations, and HVAC. Overlap 70–85% only if the client asked for a stitch.",
            ],
            [
                "Capture patterns",
                "Hold offset from the ridge, not from sea level. Cape gables hide valleys.",
                "01. Nadir + oblique",
                "Lawnmower or double grid on the roof plane, then a perimeter at about 45° so plant and parapets are not invisible.",
                "02. Close visual",
                "Hover and stills. Tile, IBR, corrugated, and thatch all need edge and fastener shots — not only a pretty orbit.",
            ],
            [
                "What you look for",
                "Write observed fact. Do not invent a storm date or a failed DPC.",
                "01 Covering",
                "Missing tiles, lifted IBR, rusted sheets, ponding, biological growth.",
                "02 Water + edges",
                "Valleys, gutters, downpipes, eaves, barge, parapet. Wind lifts at the verge.",
                "Staining below a sill is a note. ‘Rising damp’ is someone else’s job unless you are that professional.",
            ],
            [
                "Facades",
                "Four elevations, constant stand-off, junctions included.",
                "01. Grid the wall",
                "Vertical passes, camera facing the wall. Vendor methods often cite about 12–18 m off. Adjust for trees and people.",
                "02. Occupants",
                "Announce the hover. Keep time on any one window short. A colourful Bo-Kaap wall is still a home.",
            ],
            [
                "Heritage and sheet roofs",
                "Same physics. Different stills.",
                "Heritage note",
                "Cape Dutch gables and werf walls: extra stills at junctions. Photograph. Do not touch. SAHRA can be in play.",
                "Welgelegen / Knorhoek",
                "Corrugated stock",
            ],
            [
                "Practice",
                "Mark the flight on paper, then write the notes.",
                "01",
                "Flight lines",
                "On a homestead aerial: nadir lines, 45° orbit, and six close-still targets.",
                "02",
                "Language",
                "Five observed notes and two inferences you refuse to write.",
            ],
            [
                "Envelope on South African stock",
                "Tile, thatch, IBR, corrugated, estate repeats, tight Cape streets — one sequence.",
            ],
            [
                "Keep these open",
                "Capture is not a certificate.",
                "Escalate step-cracks, sagging ridge, fresh movement, electrical scorch, suspected asbestos. Stop and name the right person.",
                "Email",
                "rpasInbox@caa.co.za",
                "rpasInbox@caa.co.za",
                "Website",
                "docs / arXiv 2504.02084",
                "rooftop GSD research, not SA law",
                "Rule",
                "Observed vs inferred",
                "No hidden-defect claims",
            ],
            [
                "See you in Module 3",
                "The erf around the house: access, drainage, plant, context.",
                "NEXT",
                "The plot",
            ],
        ],
    },
    {
        "file": "module-03-site-infrastructure.pptx",
        "desktop": "Module 3 Site infrastructure.pptx",
        "images": {
            0: ["sa-erinvale-mountains.jpg", "sa-waterkloof.jpg", "sa-bryanston.jpg", "sa-rondebosch.jpg"],
            7: ["sa-erinvale-estate.jpg", "sa-waterkloof.jpg", "sa-johannesburg-aerial.jpg", "sa-rondebosch.jpg"],
        },
        "slides": [
            [
                "IntelliAfrica",
                "Module 3 — plot, access, and site infrastructure.",
                "Continue",
                "THE PLOT",
            ],
            [
                "The erf is part of the asset",
                "Drive, fence, tanks, and drainage sit on the same title as the house.",
                "Outcomes",
                "List site assets. Change the plan for an estate versus a single erf. Document the neighbour edge and the public road without collecting the public.",
            ],
            [
                "Access and boundary",
                "A listing still needs the approach. Diligence needs the defects on it.",
                "01. Access",
                "Drive width, turning, visitor parking, gate, pedestrian path. Ponding at the entrance, broken kerbs.",
                "02. Fence and neighbour",
                "Do not overfly the neighbour to ‘get the whole wall’. Electric fence, palisade, wall: note type, not brand.",
            ],
            [
                "Water and plant",
                "Follow the downpipe to the ground. Then look up for cables.",
                "01 Discharge",
                "Yard gulley, soakaway, stormwater to street. Ponding after rain if you can; else stains and debris lines.",
                "02 Plant",
                "HVAC, geysers, solar, JoJo tanks, gas cages. Overhead lines are a flight hazard first.",
                "Do not hover over a live transformer for a better angle. Note present / damaged / inaccessible — not ‘needs a plumber’.",
            ],
            [
                "Estate versus erf",
                "Get the site plan before you fly. Guessing unit 12 from the air is how you hand over the wrong roof.",
                "01. Estate / complex",
                "HOA roads, shared green belt, repeated typologies. Map which erf you were hired for.",
                "02. Outbuildings",
                "Garage, cottage, store, lapa: same envelope method at smaller scale. Do not skip the zinc lean-to.",
            ],
            [
                "Context",
                "Your job stops at the briefed boundary.",
                "What belongs in the set",
                "Road edge, trees that block the envelope, informal path, taxi stop if it affects the erf. Crop the suburb mosaic you were not hired to fly.",
                "City fabric",
                "Public edge",
            ],
            [
                "Practice",
                "Scope is a drawing, not a vibe.",
                "01",
                "Erinvale-style",
                "Outline one erf, the HOA road, and a neighbour roof you will not photograph.",
                "02",
                "Stormwater",
                "Draw water from ridge to street on a simple section.",
            ],
            [
                "South African sites",
                "Somerset West estates, Pretoria clusters, Joburg density, Cape commons — same checklist, different stand-off.",
            ],
            [
                "Keep these open",
                "If it is on the title or in the brief, it is in the set.",
                "If it is a person or a neighbour roof, it is out — unless they signed.",
                "Email",
                "rpasInbox@caa.co.za",
                "rpasInbox@caa.co.za",
                "Website",
                "caa.co.za UAS",
                "people and property distances",
                "Rule",
                "Walk first",
                "Wires in the trees",
            ],
            [
                "See you in Module 4",
                "Fly occupied sites, file the set, hand over without pretending to value.",
                "NEXT",
                "Fly and file",
            ],
        ],
    },
    {
        "file": "module-04-handover.pptx",
        "desktop": "Module 4 Fly file handover.pptx",
        "images": {
            0: ["sa-bokaap-context.jpg", "sa-bryanston.jpg", "sa-waterkloof.jpg", "sa-erinvale-estate.jpg"],
            7: ["sa-bokaap-facades.jpg", "sa-erinvale-estate.jpg", "sa-welgelegen.jpg", "sa-rosebank.jpg"],
        },
        "slides": [
            [
                "IntelliAfrica",
                "Module 4 — fly, file, and hand over on occupied sites.",
                "Continue",
                "HANDOVER",
            ],
            [
                "Plan before unfold",
                "Site plan, erf number, brief type, airspace, weather, sun on the facade you care about.",
                "The sequence",
                "Nadir, oblique, stills written down. Batteries, lost-link, and where you land if a child runs out. One commander if two pilots.",
            ],
            [
                "Permissions",
                "No paper, no envelope flight. ‘Just a few shots’ is still commercial if you are paid.",
                "01. Who signs",
                "Owner, occupier, body corporate, HOA. Municipal land if you need it. Access hours. No-fly over the pool at braai time.",
                "02. 50 m again",
                "UASOC approval path plus owner permission plus ground safety. Folders named by unit, not DJI_0047.",
            ],
            [
                "Street and privacy",
                "Bryanston jacarandas hide wires. Walk first.",
                "01 Neighbours",
                "Tell them if the facade pass looks into their yard. Public road: SACAA distance from people still applies.",
                "02 POPIA",
                "If a person is identifiable, you processed personal information. Short hovers. No tracking a resident down the hill.",
                "Cape SE wind: abort early. A cheap still is better than a hull in a pool.",
            ],
            [
                "The file",
                "Organise like a client pack, not a camera roll.",
                "01. Folders",
                "01-nadir, 02-oblique, 03-close, 04-site, 05-context. Name stills by elevation and defect.",
                "02. Notes",
                "Date, weather, pilot, aircraft, erf, brief. Observed notes keyed to file names. Limitations listed.",
            ],
            [
                "What the client receives",
                "A listing set is not a structural certificate.",
                "In the pack",
                "Scope letter. Map with flight lines. Selected stills. Contact sheet. Notes. Limitations. Optional mesh only if contracted and overlap was flown.",
                "Never write",
                "Never: safe to buy",
            ],
            [
                "Practice",
                "Red-pen a pack that over-claims.",
                "01",
                "Launch brief",
                "Occupied Bo-Kaap street: who you call, where you stand, abort.",
                "02",
                "Dummy tree",
                "Folder tree for a Waterkloof cluster of four roofs. Kill any line that says ‘no leaks’ from dry-weather stills.",
            ],
            [
                "The whole job",
                "Permission and Part 101 first. Envelope. Plot. Then a file a client can keep.",
            ],
            [
                "Keep these open",
                "Regulator beside the camera.",
                "This course does not authorise public flying, replace a valuer or engineer, or issue a SACAA RPL or UASOC.",
                "Email",
                "rpasInbox@caa.co.za",
                "rpasInbox@caa.co.za",
                "Website",
                "www.caa.co.za",
                "industry-information/uas",
                "Rule",
                "Part 101.05.14",
                "POPIA",
            ],
            [
                "Four modules, one erf",
                "Allow, envelope, plot, handover.",
                "THANK YOU",
                "IntelliAfrica",
            ],
        ],
    },
]


def build_module(spec: dict) -> None:
    work = os.path.join(ROOT, "_work_" + spec["file"])
    shutil.copy2(TEMPLATE, work)
    prs = Presentation(work)
    if len(prs.slides) != 10:
        raise SystemExit(f"Template should have 10 slides, found {len(prs.slides)}")
    for i, slide in enumerate(prs.slides):
        apply_chrome(slide)
        fill_shapes(slide, spec["slides"][i])
        if i in spec.get("images", {}):
            replace_images(slide, spec["images"][i])
    prs.save(work)
    copy_out(work, spec["file"], spec["desktop"])
    os.remove(work)


if __name__ == "__main__":
    if not os.path.isfile(TEMPLATE):
        raise SystemExit("Missing template: " + TEMPLATE)
    shutil.copy2(TEMPLATE, os.path.join(ASSETS, "canva-property-template.pptx"))
    for spec in MODULES:
        build_module(spec)
    test = os.path.join(ROOT, "_clone_test.pptx")
    if os.path.isfile(test):
        os.remove(test)
    print("Done")
