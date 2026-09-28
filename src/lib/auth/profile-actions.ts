"use server";

import { revalidatePath } from "next/cache";
import { requireStudent } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";

export type ProfilePhotoState = {
  error: string;
};

const MAX_DATA_URL_LENGTH = 900_000;
const ALLOWED_PREFIXES = [
  "data:image/jpeg;base64,",
  "data:image/jpg;base64,",
  "data:image/png;base64,",
  "data:image/webp;base64,",
];

function isAllowedDataUrl(value: string) {
  return ALLOWED_PREFIXES.some((prefix) =>
    value.toLowerCase().startsWith(prefix),
  );
}

export async function updateStudentProfileImage(
  formData: FormData,
): Promise<ProfilePhotoState> {
  const session = await requireStudent();
  const remove = String(formData.get("remove") ?? "") === "1";

  if (remove) {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { image: null },
    });
    revalidatePath("/student/dashboard");
    revalidatePath("/student/account");
    return { error: "" };
  }

  const raw = formData.get("image");
  const image = typeof raw === "string" ? raw.trim() : "";

  if (!image || !isAllowedDataUrl(image) || image.length > MAX_DATA_URL_LENGTH) {
    return { error: "Choose a JPG, PNG, or WebP picture under 1 MB." };
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { image },
  });
  revalidatePath("/student/dashboard");
  revalidatePath("/student/account");
  return { error: "" };
}
