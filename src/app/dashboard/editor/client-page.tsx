"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Video, Clock, CheckCircle2, Wallet, Bell, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EditorDashboardClient({ assignments }: { assignments: any[] }) {
  const [isAvailable, setIsAvailable] = useState(true);

  const activeCount = assignments.filter(a => a.status === 'IN_PROGRESS').length;
  const reviewCount = assignments.filter(a => a.status === 'IN_REVIEW').length;
  const completedCount = assignments.filter(a => a.status === 'COMPLETED').length;

  return (
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Editor Hub</h1>
            <p className="text-muted-foreground">Welcome back. You have {activeCount} active assignments.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="icon" className="rounded-full">
              <Bell className="w-4 h-4" />
            </Button>
            <button onClick={() => setIsAvailable(!isAvailable)} className="focus:outline-none transition-transform hover:scale-105">
              <Badge variant={isAvailable ? "success" : "secondary"} className={cn("px-4 py-1.5 text-sm h-10 flex", isAvailable && "border-green-500/30")}>
                {isAvailable && <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>} 
                {isAvailable ? "Available for Work" : "Not Available"}
              </Badge>
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">In Progress</span>
                <Clock className="w-4 h-4 text-amber-500" />
              </div>
              <span className="text-3xl font-bold">{activeCount}</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">In Review</span>
                <Video className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-3xl font-bold">{reviewCount}</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">Completed (All time)</span>
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              </div>
              <span className="text-3xl font-bold">{completedCount}</span>
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-primary-foreground/80">Pending Payout</span>
                <Wallet className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold">$0</span>
              <p className="text-sm text-primary-foreground/70 mt-1">Clears soon</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Active Assignments List */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Active Assignments</CardTitle>
                <CardDescription>Upload drafts or final files securely via the portal.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No active assignments found.</p>
                  ) : assignments.map((project) => (
                    <div key={project.id} className="flex flex-col md:flex-row items-center justify-between p-4 border border-border rounded-xl bg-card">
                      <div className="flex items-center w-full md:w-auto mb-4 md:mb-0 gap-4">
                        <div className="w-2 h-12 rounded-full bg-blue-500 shrink-0"></div>
                        <div>
                          <h4 className="font-bold text-base">{project.brand || project.name}'s Project</h4>
                          <p className="text-sm text-muted-foreground">
                            Speed: {project.speed} &bull; Payout: {project.budget}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between w-full md:w-auto gap-4">
                        <Badge variant={project.status === 'IN_REVIEW' ? 'warning' : 'secondary'}>
                          {project.status === 'IN_REVIEW' ? 'Waiting on Client' : project.status.replace("_", " ")}
                        </Badge>
                        <Button 
                          onClick={() => alert("Upload dialog opened")} 
                          variant={project.status === 'IN_REVIEW' ? 'outline' : 'default'} 
                          size="sm" 
                          className="gap-2"
                        >
                          <Upload className="w-4 h-4" /> Upload
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-xl relative">
                  <div className="flex gap-1 mb-2">
                    {[1,2,3,4,5].map(s => <StarIcon key={s} />)}
                  </div>
                  <p className="text-sm italic text-muted-foreground">"Completely nailed the pacing. Minimal revisions needed!"</p>
                  <p className="text-xs font-semibold mt-2">- System Generated Demo</p>
                </div>
              </CardContent>
            </Card>

            <Button onClick={() => alert("Portfolio update dialog opened")} variant="outline" className="w-full justify-between">
              Update Portfolio Link <CheckCircle2 className="w-4 h-4 text-green-500" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-amber-500 fill-amber-500">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
