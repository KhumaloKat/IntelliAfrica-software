"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { idSchema } from "@/lib/admin/schemas";
import { prisma } from "@/lib/db";

export async function setMessageStatus(formData: FormData) {
  await requireAdminActor();
  const id = idSchema.safeParse(formData.get("messageId"));
  const status = formData.get("status");
  if (!id.success || (status !== "NEW" && status !== "READ")) {
    return;
  }

  await prisma.contactMessage.update({
    where: { id: id.data },
    data: { status },
  });
  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  revalidatePath(`/admin/messages/${id.data}`);
}

export async function deleteMessage(formData: FormData) {
  await requireAdminActor();
  const id = idSchema.safeParse(formData.get("messageId"));
  if (!id.success) {
    return;
  }

  await prisma.contactMessage.delete({ where: { id: id.data } });
  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  redirect("/admin/messages");
}
