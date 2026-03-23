"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, ShieldCheck, Sparkles, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export default function JoinAsEditor() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    niche: "YouTube Tech & Gaming",
    rate: "",
    portfolio: "",
    masterpiece: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleTool = (tool: string) => {
    setSelectedTools(prev => 
      prev.includes(tool) ? prev.filter(t => t !== tool) : [...prev, tool]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, tools: selectedTools })
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit application");
      }
      
      setIsSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || "An error occurred");
      alert(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-primary via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-bold mb-8">
            <Sparkles className="w-4 h-4 text-amber-500" /> Currently accepting Top 1% applicants
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
            Stop pitching. <br className="hidden md:block"/>Start <span className="text-primary italic">creating.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 text-balance">
            Join the exclusive network of elite video editors. We bring you high-paying, verified clients who respect your art. You set the rate, we handle the payments and client management.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 max-w-3xl mx-auto text-left mb-12">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              <span className="font-semibold text-lg">Guaranteed Payouts</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              <span className="font-semibold text-lg">No Bidding Wars</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              <span className="font-semibold text-lg">Pre-vetted Clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-secondary/20 border-t border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12 premium-shadow">
            {isSuccess ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold">Application Received!</h2>
                <p className="text-muted-foreground max-w-md mx-auto text-lg">
                  Thank you for applying to EditBridge. We will manually review your portfolio and masterpiece link within 48 hours. Keep an eye on your inbox!
                </p>
                <div className="pt-6">
                  <Button variant="outline" onClick={() => setIsSuccess(false)}>Submit Another</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-10 text-center">
                  <h2 className="text-3xl font-bold mb-3">Editor Application</h2>
                  <p className="text-muted-foreground">This application takes ~5 minutes. We review portfolios manually within 48 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Section 1 */}
                  <div className="space-y-6 pb-8 border-b border-border">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-bold">1. Personal Info</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input name="name" value={formData.name} onChange={handleChange} placeholder="Jane Doe" required />
                      </div>
                      <div className="space-y-2">
                        <Label>Email Address</Label>
                        <Input name="email" value={formData.email} onChange={handleChange} type="email" placeholder="jane@example.com" required />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+1 (555) 000-0000" />
                      </div>
                      <div className="space-y-2">
                        <Label>Location / Timezone</Label>
                        <Input name="location" value={formData.location} onChange={handleChange} placeholder="EST (New York)" required />
                      </div>
                    </div>
                  </div>

                  {/* Section 2 */}
                  <div className="space-y-6 pb-8 border-b border-border">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-bold">2. Expertise & Toolkit</h3>
                    </div>
                    <div className="space-y-4">
                      <Label>Primary Niche / Specialty</Label>
                      <select 
                        name="niche"
                        value={formData.niche}
                        onChange={handleChange}
                        className="w-full h-12 rounded-xl border border-input bg-background/50 px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all appearance-none cursor-pointer"
                      >
                        <option>YouTube Tech & Gaming</option>
                        <option>Talking Head / Podcasts</option>
                        <option>TikTok / Reels Viral</option>
                        <option>Corporate / Ads</option>
                        <option>Documentary & Essays</option>
                      </select>
                    </div>
                    
                    <div className="space-y-4">
                      <Label>Software Used (Select all that apply)</Label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Final Cut Pro'].map((tool) => (
                          <div 
                            key={tool} 
                            onClick={() => toggleTool(tool)}
                            className={cn(
                              "border rounded-xl p-3 text-sm font-medium text-center cursor-pointer transition-colors",
                              selectedTools.includes(tool) 
                                ? "border-primary bg-primary/10 text-primary" 
                                : "border-border hover:bg-secondary text-foreground"
                            )}
                          >
                            {tool}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Expected Rate (per standard video)</Label>
                      <Input name="rate" value={formData.rate} onChange={handleChange} placeholder="e.g. $250" required />
                    </div>
                  </div>

                  {/* Section 3 */}
                  <div className="space-y-6 pb-8 border-b border-border">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      <h3 className="text-xl font-bold">3. Portfolio Proof</h3>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Portfolio Link (Website, Upwork, Twitter)</Label>
                      <Input name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="https://yourportfolio.com" required />
                    </div>

                    <div className="space-y-2">
                      <Label>Link your defining Masterpiece</Label>
                      <p className="text-xs text-muted-foreground mb-2">Paste a YouTube link to the single best video you've ever edited.</p>
                      <Input name="masterpiece" value={formData.masterpiece} onChange={handleChange} placeholder="https://youtube.com/watch?v=..." required />
                    </div>

                    <div className="border border-dashed border-primary/30 rounded-2xl p-8 flex flex-col items-center justify-center bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors mt-6">
                      <UploadCloud className="w-10 h-10 text-primary mb-3" />
                      <p className="font-semibold text-sm">Upload Resume or Rate Card (Optional)</p>
                      <p className="text-xs text-muted-foreground mt-1">PDF or Image</p>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="pt-4 text-center space-y-6">
                    <Button type="submit" disabled={isSubmitting} size="lg" variant="premium" className="w-full md:w-auto px-16 h-14 text-lg">
                      {isSubmitting ? "Submitting..." : "Submit Application"}
                    </Button>
                    <p className="text-xs text-muted-foreground max-w-md mx-auto">
                      By submitting this application, you agree to our Terms of Service and Privacy Policy. All portfolio material remains your intellectual property.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
