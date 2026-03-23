"use client";

import { motion } from "framer-motion";
import { featuredEditors, editorNiches } from "@/lib/dummy-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Clock, Video } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function EditorShowcase() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Elite talent, categorized.</h2>
            <p className="text-muted-foreground">We don't do "jack of all trades." We match you with specialists who already understand your exact format.</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/editors">View All Editors</Link>
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-12">
          {editorNiches.map((niche) => (
            <Badge key={niche} variant="secondary" className="px-4 py-2 text-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              {niche}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredEditors.map((editor, idx) => (
            <motion.div
              key={editor.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <Card className="overflow-hidden group cursor-pointer h-full flex flex-col">
                <div className="relative h-48 bg-muted overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={editor.image} alt={editor.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className="bg-background/80 backdrop-blur-md text-foreground border-border">{editor.niche}</Badge>
                  </div>
                </div>
                <CardContent className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{editor.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-amber-500 font-medium">
                        <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                        <span>{editor.rating}</span>
                        <span className="text-muted-foreground">({editor.reviews})</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">{editor.bio}</p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Video className="w-3.5 h-3.5" />
                      {editor.tools[0]}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {editor.turnaround}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
