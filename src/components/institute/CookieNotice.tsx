"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "ia-cookie-choice";

export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setOpen(window.localStorage.getItem(STORAGE_KEY) !== "essential");
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) {
    return null;
  }

  return (
    <div className="ia-cookie" role="dialog" aria-labelledby="ia-cookie-title">
      <p id="ia-cookie-title">
        This site stores an essential preference for this notice, and a sign-in cookie when you use an
        account. No analytics or advertising cookies are set.{" "}
        <Link href="/cookies">Cookie notice</Link>
      </p>
      <button
        type="button"
        onClick={() => {
          try {
            window.localStorage.setItem(STORAGE_KEY, "essential");
          } catch {
            // The notice can still be dismissed for this view.
          }
          setOpen(false);
        }}
      >
        Essential only
      </button>
    </div>
  );
}
