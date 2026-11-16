import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export type AdminActor = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
};

export async function requireStudent() {
  const session = await auth();
  if (!session?.user || !session.user.id) {
    redirect("/login?callbackUrl=/student/dashboard");
  }
  if (session.user.role === "ADMIN") {
    redirect("/admin/dashboard");
  }
  if (session.user.role === "INSTRUCTOR") {
    redirect("/instructor");
  }
  if (session.user.role === "EMPLOYER") {
    redirect("/employer");
  }
  return session;
}

export async function requireInstructor() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/instructor");
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) {
    redirect("/student/dashboard");
  }
  if (user.role === "EMPLOYER") {
    redirect("/employer");
  }
  if (user.role !== "INSTRUCTOR" && user.role !== "ADMIN") {
    redirect("/student/dashboard");
  }
  return user;
}

export async function requireEmployer() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/employer");
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user || user.role !== "EMPLOYER") {
    redirect(user?.role === "ADMIN" ? "/admin/employers" : "/student/dashboard");
  }
  return user;
}

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/admin/dashboard");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true },
  });

  if (!user) {
    redirect("/login?callbackUrl=/admin/dashboard");
  }

  if (user.role === "INSTRUCTOR") {
    redirect("/instructor");
  }
  if (user.role === "EMPLOYER") {
    redirect("/employer");
  }
  if (user.role !== "ADMIN") {
    redirect("/student/dashboard");
  }

  return {
    session,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: "ADMIN" as const,
    },
  };
}

export async function assertAdmin(): Promise<
  | { ok: true; user: AdminActor }
  | { ok: false; unauthenticated: true }
  | { ok: false; unauthenticated: false }
> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, unauthenticated: true };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true },
  });

  if (!user || user.role !== "ADMIN") {
    return { ok: false, unauthenticated: false };
  }

  return {
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: "ADMIN",
    },
  };
}
