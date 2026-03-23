import { prisma } from "@/lib/prisma"
import AdminDashboardClient from "./client-page"

// Revalidate this page dynamically or set a short cache
export const revalidate = 0; 

export default async function AdminDashboard() {
  const pendingApplications = await prisma.editorApplication.findMany({
    where: { status: 'PENDING' },
    orderBy: { createdAt: 'desc' }
  });
  
  const pendingProjects = await prisma.projectBrief.findMany({
    where: { status: 'PENDING' },
    orderBy: { createdAt: 'desc' }
  });

  const activeProjectsCount = await prisma.projectBrief.count({
    where: { status: 'IN_PROGRESS' }
  });

  const activeEditorsCount = await prisma.editorApplication.count({
    where: { status: 'APPROVED' }
  });

  const totalRequestsCount = await prisma.projectBrief.count();

  return <AdminDashboardClient 
    pendingApplications={pendingApplications} 
    pendingProjects={pendingProjects}
    stats={{
      totalRequests: totalRequestsCount.toString(),
      activeEditors: activeEditorsCount.toString(),
      activeProjects: activeProjectsCount.toString(),
      monthlyRevenue: "$0.00" // Placeholder until payment schema goes live
    }}
  />
}
