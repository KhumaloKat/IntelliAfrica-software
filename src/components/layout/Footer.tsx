import { site } from "@/lib/data";

export function Footer() {
  return (
    <div className="footer">
      <p>
        Copyright © {new Date().getFullYear()} {site.name}. All Rights Reserved.
        <br />
        Drone training, applications, and IT solutions.
      </p>
    </div>
  );
}
