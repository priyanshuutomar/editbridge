"use client";

import { motion } from "framer-motion";
import { FileText, Users, TrendingUp } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <FileText className="w-8 h-8 text-blue-500" />,
      title: "1. Submit Project Brief",
      desc: "Tell us about your channel, niche, and editing style. Upload your raw footage securely."
    },
    {
      icon: <Users className="w-8 h-8 text-violet-500" />,
      title: "2. Get Matched",
      desc: "We assign the perfect specialized editor from our vetted talent pool within hours, not days."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-500" />,
      title: "3. Review & Grow",
      desc: "Receive a polished cut, request revisions via our dashboard, and publish faster than ever."
    }
  ];

  return (
    <section className="py-24 bg-secondary/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">How it works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Skip the endless searching and bidding. Our managed process is designed purely for speed and quality.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-[15%] left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-green-500/20 z-0"></div>
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              className="relative z-10 flex flex-col items-center text-center p-6 bg-background rounded-2xl shadow-sm border border-border"
            >
              <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-6 premium-shadow">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
