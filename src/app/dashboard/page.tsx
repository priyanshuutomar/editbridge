import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User, Shield, Briefcase } from "lucide-react";

export default function DashboardIndex() {
  return (
    <div className="min-h-screen bg-secondary/30 pt-32 pb-24">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to EditBridge</h1>
        <p className="text-muted-foreground mb-12">Select your dashboard role to continue. (Demo Routing)</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:border-primary transition-all">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6">
                <User className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold mb-2">Client Portal</h2>
              <p className="text-sm text-muted-foreground mb-8">Manage active projects, review drafts, and hire editors.</p>
              <Button className="w-full" asChild>
                <Link href="/dashboard/client">View Client Dashboard</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary transition-all">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-violet-500/10 text-violet-500 flex items-center justify-center mb-6">
                <Briefcase className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold mb-2">Editor Portal</h2>
              <p className="text-sm text-muted-foreground mb-8">View assignments, submit drafts, and track your payouts.</p>
              <Button className="w-full" asChild>
                <Link href="/dashboard/editor">View Editor Dashboard</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:border-primary transition-all">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mb-6">
                <Shield className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold mb-2">Admin Portal</h2>
              <p className="text-sm text-muted-foreground mb-8">Match editors, approve applications, and view revenue metrics.</p>
              <Button className="w-full" asChild>
                <Link href="/dashboard/admin">View Admin Dashboard</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
