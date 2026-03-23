"use client";

import { useState } from "react";
import { featuredEditors, editorNiches } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, Star, Clock, Video, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ExploreEditors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNiches, setSelectedNiches] = useState<string[]>([editorNiches[0]]);
  const [selectedTurnarounds, setSelectedTurnarounds] = useState<string[]>(['48 Hours']);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const toggleNiche = (niche: string) => {
    setSelectedNiches(prev => 
      prev.includes(niche) ? prev.filter(n => n !== niche) : [...prev, niche]
    );
  };

  const toggleTurnaround = (time: string) => {
    setSelectedTurnarounds(prev => 
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setIsLoadingMore(false);
      alert("No more editors match your current filters.");
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-24 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Explore Elite Editors</h1>
          <p className="text-muted-foreground text-lg">Browse our curated pool of top 1% video talent.</p>
        </div>
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search skills, niches..." 
              className="pl-10" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="shrink-0 gap-2">
            <Filter className="w-4 h-4" /> Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="hidden lg:block space-y-8">
          <div>
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Specialty / Niche</h3>
            <div className="flex flex-col gap-3">
              {editorNiches.map((niche) => {
                const isSelected = selectedNiches.includes(niche);
                return (
                  <label key={niche} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleNiche(niche)}>
                    <div className={cn(
                      "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                      isSelected ? 'bg-primary border-primary' : 'border-input group-hover:border-primary'
                    )}>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />}
                    </div>
                    <span className="text-sm font-medium">{niche}</span>
                  </label>
                );
              })}
            </div>
          </div>
          
          <div className="pt-6 border-t border-border">
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Turnaround Time</h3>
            <div className="flex flex-col gap-3">
              {['24 Hours', '48 Hours', '3-5 Days', '1+ Week'].map((t) => {
                const isSelected = selectedTurnarounds.includes(t);
                return (
                  <label key={t} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleTurnaround(t)}>
                    <div className={cn(
                      "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                      isSelected ? 'bg-primary border-primary' : 'border-input group-hover:border-primary'
                    )}>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />}
                    </div>
                    <span className="text-sm font-medium">{t}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredEditors.map((editor) => (
              <Card key={editor.id} className="overflow-hidden group flex flex-col hover:border-primary/50 transition-colors">
                <Link href={`/editors/${editor.id}`} className="absolute inset-0 z-10 hidden" aria-label={`View ${editor.name}'s profile`}></Link>
                <div className="relative h-48 bg-muted overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={editor.image} alt={editor.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className="bg-background/80 backdrop-blur-md text-foreground border-border">{editor.niche}</Badge>
                  </div>
                </div>
                <CardContent className="p-5 flex flex-col flex-1 relative z-20">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link href={`/editors/${editor.id}`} className="hover:text-primary transition-colors">
                        <h3 className="font-bold text-lg">{editor.name}</h3>
                      </Link>
                      <div className="flex items-center gap-1 text-sm text-amber-500 font-medium">
                        <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                        <span>{editor.rating}</span>
                        <span className="text-muted-foreground">({editor.reviews})</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-3">{editor.bio}</p>
                  
                  <div className="mt-auto space-y-4">
                    <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                      <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md">
                        <Video className="w-3.5 h-3.5" />
                        {editor.tools[0]}
                      </div>
                      <div className="flex items-center gap-1 bg-secondary px-2 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5" />
                        {editor.turnaround}
                      </div>
                    </div>
                    <Button className="w-full font-semibold" asChild>
                      <Link href={`/editors/${editor.id}`}>View Profile</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" disabled={isLoadingMore} onClick={handleLoadMore}>
              {isLoadingMore ? "Loading..." : "Load More Editors"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
