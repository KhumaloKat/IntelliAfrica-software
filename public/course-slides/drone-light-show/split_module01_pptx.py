"""Split the refined Module 1 PPTX into Equipment, Installation, and Studio decks."""

from __future__ import annotations

import re
import shutil
from copy import deepcopy
from pathlib import Path

from lxml import etree
from pptx import Presentation
from pptx.oxml.ns import qn

SRC = Path(
    r"C:\Users\Phora\Desktop\221117328\IntelliAfrica\public\course-slides\drone-light-show\module-01-skybrush-studio.pptx"
)
OUT_DIR = SRC.parent
COURSES = Path(r"C:\Users\Phora\Desktop\221117328\intelliafrica courses")
DESKTOP = Path(r"C:\Users\Phora\Desktop")

NSMAP = {"r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships"}


def delete_slide(prs: Presentation, index: int) -> None:
    sld_id_lst = prs.slides._sldIdLst
    sld_id = sld_id_lst[index]
    r_id = sld_id.get(qn("r:id"))
    prs.part.drop_rel(r_id)
    sld_id_lst.remove(sld_id)


def keep_slides(src: Path, dest: Path, keep: list[int]) -> int:
    """keep is 1-based slide numbers."""
    shutil.copy2(src, dest)
    prs = Presentation(dest)
    total = len(prs.slides)
    drop = [i for i in range(total) if (i + 1) not in keep]
    for i in reversed(drop):
        delete_slide(prs, i)
    renumber_footers(prs)
    prs.save(dest)
    return len(prs.slides)


def renumber_footers(prs: Presentation) -> None:
    total = len(prs.slides)
    pattern = re.compile(r"^\s*\d+\s*/\s*\d+\s*$")
    for n, slide in enumerate(prs.slides, start=1):
        for shape in slide.shapes:
            if not shape.has_text_frame:
                continue
            text = shape.text_frame.text.strip()
            if not pattern.match(text):
                continue
            # Replace first run that looks like a page number.
            for para in shape.text_frame.paragraphs:
                if not para.runs:
                    continue
                if pattern.match(para.text.strip()) or pattern.match(text):
                    para.runs[0].text = f"{n:02d} / {total:02d}"
                    for extra in para.runs[1:]:
                        extra.text = ""
                    break


def copy_out(src: Path, name: str) -> None:
    COURSES.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, COURSES / name)
    shutil.copy2(src, DESKTOP / name)


def main() -> None:
    parts = [
        (
            "01-equipment.pptx",
            "Module 1a Equipment.pptx",
            list(range(5, 10)),
        ),
        (
            "01-installation.pptx",
            "Module 1b Installation.pptx",
            list(range(10, 12)),
        ),
        (
            "01-skybrush-studio-for-blender.pptx",
            "Module 1c Skybrush Studio for Blender.pptx",
            list(range(1, 5)) + list(range(12, 33)),
        ),
    ]
    for file_name, friendly, keep in parts:
        dest = OUT_DIR / file_name
        count = keep_slides(SRC, dest, keep)
        copy_out(dest, friendly)
        print(f"{friendly}: {count} slides  keep={keep[0]}-{keep[-1] if keep[-1]-keep[0]+1==len(keep) else keep}")


if __name__ == "__main__":
    main()
