"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { editorNiches } from "@/lib/dummy-data";
import { CheckCircle2, ChevronRight, UploadCloud, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Project Details", "Editor Preferences", "Review & Match"];

export default function HireAnEditor() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brand: "",
    links: "",
    niche: "",
    brief: "",
    budget: "",
    speed: "",
    ongoing: true
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelect = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = async () => {
    // Basic validation
    if (currentStep === 0) {
      if (!formData.name || !formData.email || !formData.niche) {
        alert("Please fill in Name, Email, and select a Niche before continuing.");
        return;
      }
    }
    if (currentStep === 1) {
      if (!formData.budget || !formData.speed) {
        alert("Please select Budget Range and Turnaround Speed before continuing.");
        return;
      }
      setIsSubmitting(true);
      
      try {
        const res = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to post project brief");
        }
        
        setCurrentStep(2);
      } catch (err: any) {
        alert(err.message || "An error occurred");
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, 2));
  };
  
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Post a Project Brief</h1>
          <p className="text-muted-foreground text-lg">Tell us what you need. We'll match you with the top 1% of editors within hours.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Main Form Area */}
          <div className="flex-1">
            {/* Stepper Component */}
            <div className="flex items-center mb-12 relative">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-border -z-10 rounded-full"></div>
              {steps.map((step, idx) => {
                const isActive = currentStep === idx;
                const isCompleted = currentStep > idx;

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300",
                      isActive ? "bg-primary border-primary text-primary-foreground shadow-lg scale-110" : 
                      isCompleted ? "bg-primary border-primary text-primary-foreground" : "bg-card border-border text-muted-foreground"
                    )}>
                      {isCompleted ? <Check className="w-5 h-5" /> : idx + 1}
                    </div>
                    <span className={cn("mt-3 text-sm font-semibold hidden md:block", isActive || isCompleted ? "text-foreground" : "text-muted-foreground")}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>

            <Card className="border-border/50  premium-shadow">
              <CardContent className="p-8 md:p-12">
                <AnimatePresence mode="wait">
                  {currentStep === 0 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-8"
                    >
                      <h2 className="text-2xl font-bold">1. Personal & Brand Details</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name <span className="text-red-500">*</span></Label>
                          <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address <span className="text-red-500">*</span></Label>
                          <Input id="email" name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="brand">Brand / Channel Name</Label>
                          <Input id="brand" name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g. Acme Tech Reviews" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="links">Channel / Reference Links</Label>
                          <Input id="links" name="links" value={formData.links} onChange={handleChange} placeholder="youtube.com/c/yourchannel" />
                        </div>
                      </div>

                      <div className="pt-6 border-t border-border">
                        <h2 className="text-2xl font-bold mb-6">Project Concept</h2>
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <Label>Niche / Category <span className="text-red-500">*</span></Label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                              {editorNiches.map((niche) => (
                                <div 
                                  key={niche} 
                                  onClick={() => handleSelect('niche', niche)}
                                  className={cn(
                                    "border rounded-xl p-3 text-sm font-medium text-center cursor-pointer transition-colors",
                                    formData.niche === niche 
                                      ? "border-primary bg-primary/10 text-primary" 
                                      : "border-border hover:border-primary/50 hover:bg-primary/5"
                                  )}
                                >
                                  {niche.split(" ")[0]}
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label>Project Brief</Label>
                            <textarea 
                              name="brief"
                              value={formData.brief}
                              onChange={handleChange}
                              className="w-full h-32 rounded-xl border border-input bg-background/50 px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all" 
                              placeholder="Describe your vision, pacing requirements, or unique stylistic choices..."
                            ></textarea>
                          </div>

                          <div className="border border-dashed border-primary/30 rounded-2xl p-8 flex flex-col items-center justify-center bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors">
                            <UploadCloud className="w-10 h-10 text-primary mb-3" />
                            <p className="font-semibold text-sm">Upload Raw Footage or Assets</p>
                            <p className="text-xs text-muted-foreground mt-1">Drag and drop or click to browse</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 1 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-8"
                    >
                      <h2 className="text-2xl font-bold">2. Editor Preferences</h2>
                      
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <Label>Budget Range <span className="text-red-500">*</span></Label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {['$50 - $150', '$200 - $500', '$500+'].map((range) => (
                              <div 
                                key={range} 
                                onClick={() => handleSelect('budget', range)}
                                className={cn(
                                  "border rounded-xl p-4 text-center cursor-pointer font-medium transition-colors",
                                  formData.budget === range
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border hover:border-primary/50 hover:bg-primary/5"
                                )}
                              >
                                {range} / video
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label>Turnaround Speed required <span className="text-red-500">*</span></Label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {['24 Hours', '48 Hours', '1 Week'].map((speed) => (
                              <div 
                                key={speed}
                                onClick={() => handleSelect('speed', speed)}
                                className={cn(
                                  "border rounded-xl p-4 text-center cursor-pointer font-medium transition-colors",
                                  formData.speed === speed
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border hover:border-primary/50 hover:bg-primary/5"
                                )}
                              >
                                {speed}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label>Is this ongoing work?</Label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div 
                              onClick={() => handleSelect('ongoing', true)}
                              className={cn(
                                "border rounded-xl p-4 text-center cursor-pointer font-bold flex items-center justify-center gap-2",
                                formData.ongoing 
                                  ? "border-primary bg-primary/5" 
                                  : "border-border hover:bg-secondary"
                              )}
                            >
                              {formData.ongoing && <CheckCircle2 className="w-5 h-5 text-primary" />} Yes, Looking for long-term
                            </div>
                            <div 
                              onClick={() => handleSelect('ongoing', false)}
                              className={cn(
                                "border rounded-xl p-4 text-center cursor-pointer font-bold flex items-center justify-center gap-2",
                                !formData.ongoing 
                                  ? "border-primary bg-primary/5" 
                                  : "border-border hover:bg-secondary"
                              )}
                            >
                              {!formData.ongoing && <CheckCircle2 className="w-5 h-5 text-primary" />} No, Just a one-off project
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-8 text-center py-10"
                    >
                      <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h2 className="text-3xl font-bold">Brief Complete!</h2>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Your project brief looks amazing. Our matching algorithm will connect you to the perfect editor within 24 hours. Keep an eye on your email!
                      </p>
                      <div className="pt-6">
                        <Button variant="outline" onClick={() => {
                          setFormData({ name: "", email: "", brand: "", links: "", niche: "", brief: "", budget: "", speed: "", ongoing: true });
                          setCurrentStep(0);
                        }}>Post Another Project</Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {currentStep < 2 && (
                  <div className="flex justify-between mt-12 pt-6 border-t border-border">
                    <Button variant="ghost" type="button" onClick={prevStep} disabled={currentStep === 0 || isSubmitting} className={currentStep === 0 ? "opacity-0 pointer-events-none" : ""}>
                      Back
                    </Button>
                    
                    {currentStep === 0 ? (
                      <Button type="button" onClick={nextStep} variant="premium" className="px-8">
                        Continue <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button type="button" onClick={nextStep} variant="premium" disabled={isSubmitting} className="px-10 text-lg h-12">
                        {isSubmitting ? "Submitting..." : "Submit for Matching"}
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sticky Summary Sidebar */}
          <div className="w-full lg:w-96 shrink-0">
            <div className="sticky top-24">
              <Card className="bg-secondary/50 border-border">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-6 pb-4 border-b border-border">Brief Summary</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start text-sm">
                      <span className="text-muted-foreground font-medium">Niche</span>
                      <span className="font-semibold text-right max-w-[150px]">{formData.niche || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between items-start text-sm">
                      <span className="text-muted-foreground font-medium">Budget</span>
                      <span className="font-semibold text-right">{formData.budget || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between items-start text-sm">
                      <span className="text-muted-foreground font-medium">Speed</span>
                      <span className="font-semibold text-right">{formData.speed || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between items-start text-sm">
                      <span className="text-muted-foreground font-medium">Type</span>
                      <span className="font-semibold text-right">{formData.ongoing ? "Ongoing Work" : "One-off Project"}</span>
                    </div>
                    <div className="flex justify-between items-start text-sm">
                      <span className="text-muted-foreground font-medium">Files Attached</span>
                      <span className="font-semibold text-right text-primary">0 files</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border">
                    <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      We hold your funds in escrow until you approve the final video.
                    </div>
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
