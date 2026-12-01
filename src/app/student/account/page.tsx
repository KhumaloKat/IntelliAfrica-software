import { requireStudent } from "@/lib/auth/guards";
import { ProfilePhotoField } from "@/components/student/ProfilePhotoField";
import { prisma } from "@/lib/db";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Account",
  description: `${site.name} student account.`,
};

export default async function StudentAccountPage() {
  const session = await requireStudent();
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, isEmailVerified: true, image: true },
  });

  const name = user?.name ?? session.user.name ?? "";
  const email = user?.email ?? session.user.email ?? "";

  return (
    <section className="lp-dash">
      <header className="lp-welcome">
        <p className="lp-hello">Your account</p>
        <p className="lp-lead">This is the profile used for your IntelliAfrica learner record.</p>
      </header>
      <div className="lp-panel student-summary-panel">
        <div className="student-summary-copy">
          <p>
            <strong>Name</strong>
            <span>{name || "—"}</span>
          </p>
          <p>
            <strong>Email</strong>
            <span>{email || "—"}</span>
          </p>
          <p>
            <strong>Email status</strong>
            <span>
              {user?.isEmailVerified
                ? "Confirmed"
                : "Not confirmed yet. You can still use the portal. We may ask you to confirm this address later."}
            </span>
          </p>
        </div>
        <ProfilePhotoField image={user?.image ?? null} name={name} />
      </div>
    </section>
  );
}
