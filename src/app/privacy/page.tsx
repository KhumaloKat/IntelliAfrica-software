import type { Metadata } from "next";
import { InstitutePage } from "@/components/institute/InstitutePage";
import { contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How IntelliAfrica handles enquiry, account and learner information, including consent and access requests.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <InstitutePage
      eyebrow="Privacy"
      title="How we handle personal information"
      lead="This notice describes the information this website collects and how to ask for access or correction. Company registration and tax numbers are published only after they are confirmed."
    >
      <section className="ia-section">
        <div className="container ia-prose">
          <h2>What we collect</h2>
          <p>
            An enquiry stores the name, email, organisation, country, phone number if you give one,
            the message, the extra fields on that form, and the fact that you agreed we may contact
            you. A student account stores the details you register with and the course progress
            recorded in My Learning.
          </p>
          <h2>Why we use it</h2>
          <p>
            We use enquiry details to reply, prepare a proposal, and keep a record of that
            conversation. We use account details to run the course a person is enrolled on. We do
            not add an address to a marketing list from the enquiry checkbox. A separate message
            would ask before any broader contact.
          </p>
          <h2>How long we keep it</h2>
          <p>
            Enquiry records stay while the conversation is active and for as long as needed to
            respond, quote, or meet a legal duty. Learner records stay while the account is open,
            and afterwards only where a training record still has to be kept. A fixed retention
            schedule will be published after legal review.
          </p>
          <h2>Asking about your information</h2>
          <p>
            To ask for access, correction, or deletion, email{" "}
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> or call {contactInfo.phone}.
            Say which request you are making and the email address you used. We may need to confirm
            that the request comes from you before we change a record.
          </p>
          <p>
            The office address shown on the contact page is the address we currently publish for
            correspondence. It is not presented here as a registered-office claim.
          </p>
        </div>
      </section>
    </InstitutePage>
  );
}
