"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, FileVideo, DollarSign, Activity, Settings, Plus, Check, Trash2, LogOut } from "lucide-react";
import { approveEditorApplication, assignProjectManually, deleteEditorApplication, deleteProjectBrief } from "@/app/actions/admin";
import { logoutAdmin } from "@/app/actions/auth";
import { useState } from "react";

export default function AdminDashboardClient({ pendingApplications, pendingProjects, stats }: any) {
  const [loadingApp, setLoadingApp] = useState<string | null>(null);
  const [loadingProj, setLoadingProj] = useState<string | null>(null);
  const [deletingApp, setDeletingApp] = useState<string | null>(null);
  const [deletingProj, setDeletingProj] = useState<string | null>(null);

  const handleApprove = async (id: string) => {
    setLoadingApp(id);
    await approveEditorApplication(id);
    setLoadingApp(null);
  };

  const handleAssign = async (id: string) => {
    setLoadingProj(id);
    await assignProjectManually(id);
    setLoadingProj(null);
  };

  const handleDeleteApp = async (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this application? This action cannot be undone.")) {
      try {
        setDeletingApp(id);
        await deleteEditorApplication(id);
      } catch (error) {
        console.error("Failed to delete application:", error);
        alert("Failed to delete application. Please try again.");
      } finally {
        setDeletingApp(null);
      }
    }
  };

  const handleDeleteProj = async (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this project request? This action cannot be undone.")) {
      try {
        setDeletingProj(id);
        await deleteProjectBrief(id);
      } catch (error) {
        console.error("Failed to delete project request:", error);
        alert("Failed to delete project request. Please try again.");
      } finally {
        setDeletingProj(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-secondary/20 pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Platform Admin</h1>
            <p className="text-muted-foreground">Overview of EditBridge operations and financials.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2" onClick={() => alert("System Setup opened")}>
              <Settings className="w-4 h-4" /> System Setup
            </Button>
            <Button className="gap-2" variant="premium" onClick={() => alert("Manual match interface opened")}>
              <Plus className="w-4 h-4" /> Manually Match Project
            </Button>
            <Button variant="destructive" className="gap-2" onClick={() => logoutAdmin()}>
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Total Requests</span>
                <Activity className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="text-3xl font-bold">{stats.totalRequests}</span>
              <p className="text-xs text-green-500 mt-2 font-medium">Real live data</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Active Editors</span>
                <Users className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="text-3xl font-bold">{stats.activeEditors}</span>
              <p className="text-xs text-green-500 mt-2 font-medium">Approved editors</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Active Projects</span>
                <FileVideo className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="text-3xl font-bold">{stats.activeProjects}</span>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-primary-foreground/80">Monthly Revenue (Gross)</span>
                <DollarSign className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold">{stats.monthlyRevenue}</span>
              <p className="text-xs text-green-400 mt-2 font-medium">Estimations</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Pending Editor Applications</CardTitle>
              <CardDescription>Review and vet incoming top 1% applicants.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApplications.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No pending applications.</p>
                ) : pendingApplications.map((app: any) => (
                  <div key={app.id} className="flex items-center justify-between p-4 border border-border rounded-xl bg-card">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold">
                        {app.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">{app.name}</h4>
                        <p className="text-xs text-muted-foreground">Niche: {app.niche}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => window.open(app.portfolio)}>Review</Button>
                      <Button 
                        size="sm" 
                        disabled={loadingApp === app.id || deletingApp === app.id}
                        className="bg-green-500 hover:bg-green-600 text-white rounded-md px-3" 
                        onClick={() => handleApprove(app.id)}
                      >
                        {loadingApp === app.id ? "..." : <Check className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={deletingApp === app.id || loadingApp === app.id}
                        className="rounded-md px-3"
                        onClick={() => handleDeleteApp(app.id)}
                      >
                        {deletingApp === app.id ? "..." : <Trash2 className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Needs Manual Match</CardTitle>
              <CardDescription>Projects that our algorithm flagged for manual assignment.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingProjects.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No pending projects.</p>
                ) : pendingProjects.map((proj: any) => (
                  <div key={proj.id} className="p-4 border border-amber-500/30 bg-amber-500/5 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="warning" className="bg-amber-500/20 text-amber-600 border-none">High Priority</Badge>
                      <span className="text-xs font-semibold">{proj.budget} Budget</span>
                    </div>
                    <h4 className="font-bold mb-1">{proj.brand || proj.name}'s Project</h4>
                    <p className="text-sm text-muted-foreground mb-4">{proj.brief ? proj.brief.slice(0, 100) + '...' : 'No brief provided.'}</p>
                    <div className="flex gap-2 w-full">
                      <Button 
                        size="sm" 
                        className="flex-1" 
                        disabled={loadingProj === proj.id || deletingProj === proj.id}
                        onClick={() => handleAssign(proj.id)}
                      >
                        {loadingProj === proj.id ? "Assigning..." : "Assign Editor Manually"}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        disabled={deletingProj === proj.id || loadingProj === proj.id}
                        onClick={() => handleDeleteProj(proj.id)}
                      >
                        {deletingProj === proj.id ? "..." : <Trash2 className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
