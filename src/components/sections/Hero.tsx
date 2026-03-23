"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";
import { PlayCircle, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-violet-500/10 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
          Now onboarding elite editors
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl mx-auto"
        >
          Hire the <span className="text-gradient">right editor</span>, faster.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-balance"
        >
          EditBridge is the premium managed marketplace where top-tier creators find the exact video editor for their niche, style, and budget without the endless bidding.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" variant="premium" className="w-full sm:w-auto" asChild>
            <Link href="/hire">Hire an Editor</Link>
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2" asChild>
            <Link href="/editors">
              <PlayCircle className="w-5 h-5" />
              See Editors in Action
            </Link>
          </Button>
        </motion.div>

        {/* Floating UI Elements / Trusted By */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="pt-10 border-t border-border/50 max-w-3xl mx-auto"
        >
          <p className="text-sm font-medium text-muted-foreground mb-6">Trusted by leading creators and brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using text logos for demonstration since external images might break without explicit paths */}
            <span className="text-xl font-bold font-serif">ACME Corp</span>
            <span className="text-xl font-black tracking-tighter">GLOW LABS</span>
            <div className="flex items-center gap-1 font-bold text-lg"><PlayCircle className="w-5 h-5"/> Creator Inc</div>
            <span className="text-xl font-semibold uppercase tracking-widest">Studios</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
