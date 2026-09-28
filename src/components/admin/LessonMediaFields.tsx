"use client";

import { useState } from "react";

type LessonMediaFieldsProps = {
  mediaType?: "VIDEO" | "PDF_SLIDES";
  videoUrl?: string;
  pdfUrl?: string;
  pdfPageCount?: number | null;
};

export function LessonMediaFields({
  mediaType = "VIDEO",
  videoUrl = "",
  pdfUrl = "",
  pdfPageCount = null,
}: LessonMediaFieldsProps) {
  const [type, setType] = useState<"VIDEO" | "PDF_SLIDES">(mediaType);

  return (
    <>
      <label>
        Lesson media
        <select
          name="mediaType"
          value={type}
          onChange={(event) =>
            setType(event.target.value === "PDF_SLIDES" ? "PDF_SLIDES" : "VIDEO")
          }
        >
          <option value="VIDEO">Video</option>
          <option value="PDF_SLIDES">PDF slides</option>
        </select>
      </label>
      {type === "VIDEO" ? (
        <label>
          Video URL
          <input
            name="videoUrl"
            defaultValue={videoUrl}
            placeholder="/videos/example.mp4 or https://..."
          />
        </label>
      ) : (
        <>
          <label>
            PDF / slides URL (Cloudinary)
            <input
              name="pdfUrl"
              defaultValue={pdfUrl}
              placeholder="https://res.cloudinary.com/.../upload/.../slides.pdf"
              required
            />
          </label>
          <label>
            Number of pages
            <input
              name="pdfPageCount"
              type="number"
              min={1}
              max={500}
              defaultValue={pdfPageCount ?? 1}
              required
            />
          </label>
          <p className="admin-field-hint">
            Paste the Cloudinary PDF link. Students swipe left/right through each
            page as a slide.
          </p>
        </>
      )}
    </>
  );
}
