"use client";

import { useState } from "react";

type ShareCourseProps = {
  title: string;
};

export function ShareCourse({ title }: ShareCourseProps) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="course-studio-share" onClick={share}>
      <span aria-hidden="true">↗</span>
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
