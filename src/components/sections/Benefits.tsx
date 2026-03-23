"use client";

import { CheckCircle2, XOctagon } from "lucide-react";
import { motion } from "framer-motion";

export function Benefits() {
  return (
    <section className="py-24 bg-background" id="benefits">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">EditBridge vs Standard Marketplaces</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Why risking your channel's growth on random freelancers is a bad idea.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Competitors */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-secondary border border-border"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                <XOctagon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Generic Marketplaces</h3>
            </div>
            
            <ul className="space-y-4">
              {[
                "Hundreds of low-effort portfolio bids",
                "Unpredictable quality and missed deadlines",
                "Communication barriers and ghosting",
                "Zero accountability from the platform",
                "Requires you to be the project manager"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-destructive/50 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* EditBridge */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 premium-shadow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle2 className="w-32 h-32" />
            </div>
            <div className="flex items-center gap-3 mb-8 relative z-10">
              <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">The EditBridge Way</h3>
            </div>
            
            <ul className="space-y-4 relative z-10">
              {[
                "Curated top 1% of video editing talent",
                "Instant matching based on exact niche",
                "Guaranteed turnaround times",
                "Fully managed dashboard and invoicing",
                "We handle the Q&A so you just review"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 font-medium">
                  <CheckCircle2 className="mt-0.5 w-5 h-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
