"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  firstZodError,
  requireAdminActor,
  type AdminFormState,
} from "@/lib/admin/action-utils";
import {
  idSchema,
  teamMemberInputSchema,
  updateTeamMemberInputSchema,
} from "@/lib/admin/schemas";
import { slugifyName } from "@/lib/admin/slug";
import { prisma } from "@/lib/db";

function revalidateTeamPaths(memberId?: string) {
  revalidatePath("/team");
  revalidatePath("/admin/team");
  if (memberId) {
    revalidatePath(`/admin/team/${memberId}/edit`);
  }
}

function parseReportsToId(formData: FormData) {
  return String(formData.get("reportsToId") ?? "").trim();
}

function parseSlug(formData: FormData, name: string) {
  const fromForm = String(formData.get("slug") ?? "").trim();
  return fromForm || slugifyName(name);
}

async function reportsToWouldCycle(memberId: string, reportsToId: string | null) {
  if (!reportsToId) {
    return false;
  }
  if (reportsToId === memberId) {
    return true;
  }

  let currentId: string | null = reportsToId;
  const seen = new Set<string>([memberId]);

  while (currentId) {
    if (seen.has(currentId)) {
      return true;
    }
    seen.add(currentId);
    const parent: { reportsToId: string | null } | null = await prisma.teamMember.findUnique({
      where: { id: currentId },
      select: { reportsToId: true },
    });
    currentId = parent?.reportsToId ?? null;
  }

  return false;
}

export async function createTeamMember(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();

  const name = String(formData.get("name") ?? "");
  const kind = String(formData.get("kind") ?? "PERSON");
  const parsed = teamMemberInputSchema.safeParse({
    name,
    slug: parseSlug(formData, name),
    kind,
    role: formData.get("role") || (kind === "DEPARTMENT" ? "Department" : ""),
    image: String(formData.get("image") ?? ""),
    bio: String(formData.get("bio") ?? ""),
    sortOrder: formData.get("sortOrder") || "0",
    reportsToId: parseReportsToId(formData),
  });

  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  if (parsed.data.reportsToId) {
    const manager = await prisma.teamMember.findUnique({
      where: { id: parsed.data.reportsToId },
      select: { id: true },
    });
    if (!manager) {
      return { error: "Choose a valid manager.", fieldErrors: { reportsToId: "Invalid manager." } };
    }
  }

  try {
    const member = await prisma.teamMember.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        kind: parsed.data.kind,
        role: parsed.data.role,
        image: parsed.data.image,
        bio: parsed.data.bio || null,
        sortOrder: parsed.data.sortOrder,
        reportsToId: parsed.data.reportsToId ?? null,
      },
      select: { id: true },
    });
    revalidateTeamPaths(member.id);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "That slug is already in use.", fieldErrors: { slug: "Slug must be unique." } };
    }
    console.error("[createTeamMember]", error);
    return { error: "The team member could not be added. Please try again." };
  }

  redirect("/admin/team");
}

export async function updateTeamMember(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();

  const name = String(formData.get("name") ?? "");
  const kind = String(formData.get("kind") ?? "PERSON");
  const parsed = updateTeamMemberInputSchema.safeParse({
    memberId: formData.get("memberId"),
    name,
    slug: parseSlug(formData, name),
    kind,
    role: formData.get("role") || (kind === "DEPARTMENT" ? "Department" : ""),
    image: String(formData.get("image") ?? ""),
    bio: String(formData.get("bio") ?? ""),
    sortOrder: formData.get("sortOrder") || "0",
    reportsToId: parseReportsToId(formData),
  });

  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const existing = await prisma.teamMember.findUnique({
    where: { id: parsed.data.memberId },
    select: { id: true },
  });
  if (!existing) {
    return { error: "Team member could not be found." };
  }

  if (await reportsToWouldCycle(parsed.data.memberId, parsed.data.reportsToId)) {
    return {
      error: "A person cannot report to themselves or to someone in their own reporting line.",
      fieldErrors: { reportsToId: "This would create a loop." },
    };
  }

  try {
    await prisma.teamMember.update({
      where: { id: parsed.data.memberId },
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        kind: parsed.data.kind,
        role: parsed.data.role,
        image: parsed.data.image,
        bio: parsed.data.bio || null,
        sortOrder: parsed.data.sortOrder,
        reportsToId: parsed.data.reportsToId ?? null,
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "That slug is already in use.", fieldErrors: { slug: "Slug must be unique." } };
    }
    console.error("[updateTeamMember]", error);
    return { error: "The team member could not be updated. Please try again." };
  }

  revalidateTeamPaths(parsed.data.memberId);
  redirect("/admin/team");
}

export async function deleteTeamMember(formData: FormData) {
  await requireAdminActor();
  const memberId = idSchema.safeParse(formData.get("memberId"));
  if (!memberId.success) {
    return;
  }

  await prisma.teamMember.delete({ where: { id: memberId.data } });
  revalidateTeamPaths();
  redirect("/admin/team");
}
