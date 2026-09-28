import { requireStudent } from "@/lib/auth/guards";

export default async function StudentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireStudent();
  return <div className="lms-area">{children}</div>;
}
