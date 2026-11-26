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
    select: { name: true, email: true, isEmailVerified: true, role: true, image: true },
  });

  return (
    <section className="lp-dash">
      <div className="lp-panel student-summary-panel">
            <div className="student-summary-copy">
              <h3>Your account</h3>
              <p>
                <strong>Name:</strong> {user?.name ?? session.user.name}
              </p>
              <p>
                <strong>Email:</strong> {user?.email ?? session.user.email}
              </p>
              <p>
                <strong>Role:</strong> Student
              </p>
              <p>
                <span
                  className={`verify-status-badge ${user?.isEmailVerified ? "is-verified" : "is-pending"}`}
                >
                  {user?.isEmailVerified ? "Email verified" : "Email not verified"}
                </span>
              </p>
            </div>
            <ProfilePhotoField
              image={user?.image ?? null}
              name={user?.name ?? session.user.name ?? ""}
            />
      </div>
    </section>
  );
}
