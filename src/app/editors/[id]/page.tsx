import { featuredEditors } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Clock, Video, CheckCircle2, ShieldCheck, PlayCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function EditorProfile({ params }: { params: { id: string } }) {
  const editor = featuredEditors.find((e) => e.id === params.id) || featuredEditors[0];
  
  if (!editor) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Profile Header */}
      <div className="h-64 md:h-80 bg-gradient-to-r from-blue-900 via-indigo-900 to-violet-900 relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative -mt-24">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-card rounded-3xl border border-border shadow-md p-6 md:p-8 mb-8 relative">
              <div className="flex flex-col sm:flex-row gap-6 sm:items-end -mt-16 sm:-mt-20 mb-6">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl border-4 border-card overflow-hidden bg-muted shrink-0 isolate z-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={editor.image} alt={editor.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{editor.name}</h1>
                    <Badge variant="success" className="gap-1 h-6"><ShieldCheck className="w-3.5 h-3.5" /> Verified Elite</Badge>
                  </div>
                  <p className="text-xl text-muted-foreground">{editor.niche} Specialist</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 py-6 border-y border-border mb-8">
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground mb-1">Rating</span>
                  <div className="flex items-center gap-1.5 font-bold">
                    <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                    <span className="text-lg">{editor.rating}</span>
                    <span className="text-sm font-normal text-muted-foreground">({editor.reviews} reviews)</span>
                  </div>
                </div>
                <div className="w-px h-10 bg-border hidden sm:block"></div>
                <div className="flex flex-col">
                  <span className="text-sm text-muted-foreground mb-1">Standard Turnaround</span>
                  <div className="flex items-center gap-1.5 font-bold text-lg">
                    <Clock className="w-5 h-5 text-primary" />
                    {editor.turnaround}
                  </div>
                </div>
              </div>

              <h2 className="text-xl font-bold mb-4">About Me</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {editor.bio} Working with top-tier creators requires an inherent understanding of pacing, audience retention metrics, and brand alignment. I specialize in crafting cuts that feel native to the platforms you publish on. You supply the raw footage, and I'll deliver a polished, high-retention masterpiece.
              </p>

              <h2 className="text-xl font-bold mb-4">Software & Toolkit</h2>
              <div className="flex flex-wrap gap-3">
                {editor.tools.map((tool) => (
                  <Badge key={tool} variant="secondary" className="px-4 py-2 text-sm font-medium border border-border">
                    <Video className="w-4 h-4 mr-2 text-primary" /> {tool}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Portfolio Grid */}
            <h2 className="text-2xl font-bold mb-6">Recent Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="group relative aspect-video bg-muted rounded-2xl overflow-hidden cursor-pointer border border-border">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <PlayCircle className="w-12 h-12 text-white/80 group-hover:scale-110 group-hover:text-white transition-all shadow-xl rounded-full" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-white font-medium text-sm drop-shadow-md">Project Reference {i}</span>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/10 backdrop-blur-md">1.2M Views</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="w-full md:w-96 shrink-0">
            <div className="sticky top-24 space-y-6">
              <Card className="border-primary/50 shadow-lg premium-shadow">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-2">Request to Hire</h3>
                  <p className="text-muted-foreground mb-6">Skip the marketplace and request {editor.name.split(" ")[0]} directly for your project.</p>
                  
                  <div className="flex items-baseline gap-2 mb-8 pb-6 border-b border-border">
                    <span className="text-4xl font-black">{editor.priceRange.split(' - ')[0]}</span>
                    <span className="text-muted-foreground">starting price</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-medium text-sm">Direct priority matching</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-medium text-sm">Secure milestone payouts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-medium text-sm">Money-back guarantee</span>
                    </li>
                  </ul>

                  <Button size="lg" className="w-full mb-3 text-base h-12" variant="premium" asChild>
                    <Link href={`/hire?editor=${editor.id}`}>Continue Validation</Link>
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">You won't be charged yet.</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h4 className="font-bold mb-4">Availability</h4>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 shrink-0"></div>
                    <span className="text-sm font-medium">Currently accepting new projects (1 slot remaining this week)</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
