import { site } from "@/lib/data";

export function Footer() {
  return (
    <div className="footer">
      <p>
        Copyright © {new Date().getFullYear()} {site.name}. All Rights Reserved.
        <br />
        Cloud and AI courses and professional training.
      </p>
    </div>
  );
}
