import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { getAuthSecret } from "@/lib/auth/secret";

const { auth } = NextAuth({
  ...authConfig,
  secret: getAuthSecret() || "missing-auth-secret",
});

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isStudentArea = pathname.startsWith("/student");
  const isAdminArea = pathname.startsWith("/admin");
  const isInstructorArea = pathname.startsWith("/instructor");
  const isEmployerArea = pathname.startsWith("/employer");

  if (!isStudentArea && !isAdminArea && !isInstructorArea && !isEmployerArea) {
    return NextResponse.next();
  }

  const role = req.auth?.user?.role;
  if (!req.auth?.user || !role) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = `callbackUrl=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminArea && role !== "ADMIN") {
    const nextPath =
      role === "INSTRUCTOR" ? "/instructor" : role === "EMPLOYER" ? "/employer" : "/student/dashboard";
    return NextResponse.redirect(new URL(nextPath, req.nextUrl));
  }

  if (isInstructorArea && role !== "INSTRUCTOR" && role !== "ADMIN") {
    return NextResponse.redirect(
      new URL(role === "EMPLOYER" ? "/employer" : "/student/dashboard", req.nextUrl),
    );
  }

  if (isEmployerArea && role !== "EMPLOYER") {
    const nextPath = role === "ADMIN" ? "/admin/employers" : role === "INSTRUCTOR" ? "/instructor" : "/student/dashboard";
    return NextResponse.redirect(new URL(nextPath, req.nextUrl));
  }

  if (isStudentArea && role !== "STUDENT") {
    const nextPath =
      role === "INSTRUCTOR" ? "/instructor" : role === "EMPLOYER" ? "/employer" : "/admin/dashboard";
    return NextResponse.redirect(new URL(nextPath, req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/student/:path*", "/admin/:path*", "/instructor/:path*", "/employer/:path*"],
};
