"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Clock, CheckCircle2, MoreHorizontal, Bell } from "lucide-react";
import Link from "next/link";

export default function ClientDashboardClient({ projects }: { projects: any[] }) {
  const activeProjectsCount = projects.filter(p => ['PENDING', 'IN_PROGRESS', 'IN_REVIEW'].includes(p.status)).length;
  const inReviewCount = projects.filter(p => p.status === 'IN_REVIEW').length;

  return (
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Client Dashboard</h1>
            <p className="text-muted-foreground">Welcome back. You have {inReviewCount} projects awaiting review.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="icon" className="rounded-full">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="premium" asChild><Link href="/hire">Post New Brief</Link></Button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Active Projects</span>
                <Video className="w-4 h-4 text-primary" />
              </div>
              <span className="text-3xl font-bold">{activeProjectsCount}</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Total Spent</span>
                <span className="text-sm text-muted-foreground font-medium">USD</span>
              </div>
              <span className="text-3xl font-bold">$0</span>
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground border-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-primary-foreground/80">Pending Actions</span>
                <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold">{inReviewCount} Review{inReviewCount !== 1 && 's'}</span>
              <p className="text-sm text-primary-foreground/70 mt-1">
                {inReviewCount > 0 ? "Drafts are ready for feedback" : "No pending actions"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Projects List */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
            <CardDescription>Track the status of your project briefs and deliverables.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.length === 0 ? (
                <p className="text-sm text-muted-foreground">No projects found. Post a brief to get started!</p>
              ) : projects.map((project) => (
                <div key={project.id} className="flex flex-col md:flex-row items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4 w-full md:w-auto mb-4 md:mb-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${project.status === 'COMPLETED' ? 'bg-green-500/10 text-green-500' : project.status === 'IN_REVIEW' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'}`}>
                      {project.status === 'COMPLETED' ? <CheckCircle2 className="w-5 h-5" /> : project.status === 'IN_REVIEW' ? <Clock className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-base">{project.brand || project.name} Brief</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        Turnaround: {project.speed} <span className="w-1 h-1 rounded-full bg-border inline-block"></span> {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between w-full md:w-auto gap-6">
                    <Badge variant={project.status === 'COMPLETED' ? 'success' : project.status === 'IN_REVIEW' ? 'warning' : 'secondary'}>
                      {project.status.replace("_", " ")}
                    </Badge>
                    <span className="font-semibold">{project.budget}</span>
                    <Button variant="ghost" size="icon" onClick={() => alert("Project options opened")}>
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
