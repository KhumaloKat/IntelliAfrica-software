"use client";

import { useRef, useState, useTransition, type ChangeEvent } from "react";
import { updateStudentProfileImage } from "@/lib/auth/profile-actions";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function loadImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that picture."));
    };
    image.src = url;
  });
}

async function toSquareJpeg(file: File, size = 400) {
  const image = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Could not prepare that picture.");
  }

  const edge = Math.min(image.width, image.height);
  const sx = (image.width - edge) / 2;
  const sy = (image.height - edge) / 2;
  context.drawImage(image, sx, sy, edge, edge, 0, 0, size, size);
  return canvas.toDataURL("image/jpeg", 0.86);
}

export function ProfilePhotoField({
  image,
  name,
}: {
  image: string | null;
  name: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(image);
  const [trackedImage, setTrackedImage] = useState(image);
  if (image !== trackedImage) {
    setTrackedImage(image);
    setPreview(image);
  }
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function pickFile() {
    inputRef.current?.click();
  }

  async function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    setError("");
    try {
      const dataUrl = await toSquareJpeg(file);
      setPreview(dataUrl);
      startTransition(async () => {
        const result = await updateStudentProfileImage(
          (() => {
            const formData = new FormData();
            formData.set("image", dataUrl);
            return formData;
          })(),
        );
        if (result.error) {
          setPreview(image);
          setError(result.error);
        }
      });
    } catch {
      setError("Choose a JPG, PNG, or WebP picture.");
    }
  }

  function removePhoto() {
    setError("");
    const previous = preview;
    setPreview(null);
    startTransition(async () => {
      const formData = new FormData();
      formData.set("remove", "1");
      const result = await updateStudentProfileImage(formData);
      if (result.error) {
        setPreview(previous);
        setError(result.error);
      }
    });
  }

  return (
    <div className="student-photo">
      <button
        type="button"
        className={`student-photo-frame${preview ? " has-image" : ""}`}
        onClick={pickFile}
        disabled={pending}
        aria-label={preview ? "Change profile picture" : "Add profile picture"}
        title={preview ? "Change photo" : "Add photo"}
      >
        {preview ? (
          <img src={preview} alt="" />
        ) : (
          <span aria-hidden="true">{initials(name) || "Add"}</span>
        )}
        <em>{pending ? "Saving..." : preview ? "Change" : "Add photo"}</em>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/jpg"
        hidden
        onChange={(event) => {
          void onFileChange(event);
        }}
      />
      {preview ? (
        <button
          type="button"
          className="student-photo-remove"
          onClick={removePhoto}
          disabled={pending}
        >
          Remove
        </button>
      ) : null}
      {error ? (
        <p className="student-photo-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
