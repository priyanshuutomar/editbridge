import Link from "next/link";
import { Linkedin, Twitter, Instagram, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
                E
              </div>
              <span className="text-xl font-bold tracking-tight">EditBridge</span>
            </Link>
            <p className="text-muted-foreground mb-6 text-balance text-sm leading-relaxed">
              Hire the right editor, faster. The premium managed marketplace for top-tier video creators and editors.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/hire" className="hover:text-foreground transition-colors">Hire an Editor</Link></li>
              <li><Link href="/editors" className="hover:text-foreground transition-colors">Explore Editors</Link></li>
              <li><Link href="/#pricing" className="hover:text-foreground transition-colors">Pricing & Packages</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground transition-colors">Client Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Editors</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/join" className="hover:text-foreground transition-colors">Apply to Join</Link></li>
              <li><Link href="/#benefits" className="hover:text-foreground transition-colors">Editor Benefits</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground transition-colors">Editor Portal</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Community</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors inline-flex items-center">About Us <ArrowUpRight className="w-3 h-3 ml-1" /></Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} EditBridge. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
