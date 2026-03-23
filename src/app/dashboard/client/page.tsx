import { prisma } from "@/lib/prisma";
import ClientDashboardClient from "./client-page";

export const revalidate = 0;

export default async function ClientDashboard() {
  // Fetching all projects for now since complete auth is not wired
  // In a real app we would filter by: where: { userId: session.user.id }
  const projects = await prisma.projectBrief.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10
  });

  return <ClientDashboardClient projects={projects} />;
}
