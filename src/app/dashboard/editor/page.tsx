import { prisma } from "@/lib/prisma";
import EditorDashboardClient from "./client-page";

export const revalidate = 0;

export default async function EditorDashboard() {
  // Simulating assigned projects by getting all IN_PROGRESS projects
  // In a real logged-in auth system, query `Assignments` filtered by editorId
  const assignments = await prisma.projectBrief.findMany({
    where: { 
      status: { in: ['IN_PROGRESS', 'IN_REVIEW', 'COMPLETED'] }
    },
    orderBy: { createdAt: 'desc' },
    take: 10
  });

  return <EditorDashboardClient assignments={assignments} />;
}
