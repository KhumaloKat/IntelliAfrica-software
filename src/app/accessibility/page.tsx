import type { Metadata } from "next";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "IntelliAfrica aims for WCAG 2.2 AA on public pages and publishes a way to report a barrier.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <InstitutePage
      eyebrow="Accessibility"
      title="Using the public site"
      lead="Public pages aim for WCAG 2.2 AA: keyboard access, visible focus, labelled forms, and text that can be read without relying on colour alone. This is a target, not a certification."
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <p>
            A skip link at the start of each public page moves to the main content. The menu can be
            opened from the keyboard, and Escape closes it. Enquiry fields have visible labels, and
            a failed submission stays on the page with an error message.
          </p>
          <p>
            If a page blocks you, email{" "}
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> with the page address
            and what you were trying to do. We will reply with a practical alternative while the
            page is corrected.
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
