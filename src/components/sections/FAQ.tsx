"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How do you match me with an editor?",
    answer: "When you submit a project brief, our algorithm and human curators analyze your niche, required pacing, desired tools, and reference links. We then assign the project to the top-tier editor in our network who specializes exactly in what you need."
  },
  {
    question: "What if I don't like the first draft?",
    answer: "We offer built-in revision rounds. You can leave frame-accurate comments directly in our dashboard. The editor will address them promptly. If it's a fundamental mismatch, we assign a new editor at no cost."
  },
  {
    question: "How fast is the turnaround time?",
    answer: "Most standard YouTube videos and Shorts/Reels are returned within 48 hours. Long-form documentaries or highly complex motion graphics may take up to a week. You'll always know the guaranteed delivery date before we start."
  },
  {
    question: "Are these offshore or beginner freelancers?",
    answer: "No. EditBridge accepts only the top 1% of applicants. Our network consists of seasoned professionals who have edited for channels with millions of subscribers, leading SaaS companies, and top-tier agencies."
  },
  {
    question: "Can I do a test project first?",
    answer: "Absolutely. You can hire an editor for a single test video before committing to a monthly package. We want you to be 100% confident in the quality."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about the EditBridge managed experience.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            
            return (
              <div 
                key={idx} 
                className={cn(
                  "border rounded-2xl overflow-hidden transition-colors duration-200",
                  isOpen ? "border-primary/50 bg-primary/5" : "border-border bg-card hover:border-primary/30"
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <div className={cn("p-1.5 rounded-full transition-colors", isOpen ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
