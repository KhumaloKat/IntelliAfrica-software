import type { Metadata } from "next";
import Link from "next/link";
import { InstitutePage } from "@/components/institute/InstitutePage";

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
            If a page blocks you, use the <Link href="/contact">contact form</Link> with the page
            address and what you were trying to do. We will reply with a practical alternative while
            the page is corrected.
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
