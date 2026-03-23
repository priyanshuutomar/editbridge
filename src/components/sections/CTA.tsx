"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary z-0"></div>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-0"></div>
      
      <div className="absolute -top-[25%] -right-[10%] w-[50%] h-[150%] bg-white/10 blur-[100px] rounded-full rotate-12 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-primary-foreground/5 p-8 md:p-16 rounded-[2.5rem] border border-primary-foreground/10 backdrop-blur-xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-primary-foreground">
            Stop editing.<br/>Start growing.
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 text-balance max-w-xl mx-auto">
            Offload your entire post-production pipeline to a dedicated elite editor today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg bg-white text-primary hover:bg-white/90 w-full sm:w-auto font-bold group" asChild>
              <Link href="/hire">
                Post your first project 
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 w-full sm:w-auto" asChild>
              <Link href="/editors">Browse Editors</Link>
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/50 mt-6 flex items-center justify-center gap-2">
            No credit card required to post a brief.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
