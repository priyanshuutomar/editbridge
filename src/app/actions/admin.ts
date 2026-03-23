"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { checkAdminAuth } from "@/app/actions/auth"

export async function approveEditorApplication(id: string) {
  await checkAdminAuth();
  await prisma.editorApplication.update({
    where: { id },
    data: { status: 'APPROVED' }
  });
  revalidatePath('/dashboard/admin');
}

export async function deleteEditorApplication(id: string) {
  await checkAdminAuth();
  await prisma.editorApplication.delete({
    where: { id }
  });
  revalidatePath('/dashboard/admin');
}

export async function assignProjectManually(projectId: string) {
  await checkAdminAuth();
  await prisma.projectBrief.update({
    where: { id: projectId },
    data: { status: 'IN_PROGRESS' } // Or MATCHED
  });
  revalidatePath('/dashboard/admin');
}

export async function deleteProjectBrief(projectId: string) {
  await checkAdminAuth();
  await prisma.projectBrief.delete({
    where: { id: projectId }
  });
  revalidatePath('/dashboard/admin');
}
