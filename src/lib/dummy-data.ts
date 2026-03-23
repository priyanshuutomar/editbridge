export const editorNiches = [
  "YouTube Tech & Gaming",
  "Talking Head / Podcasts",
  "Documentary-style",
  "Real Estate Tours",
  "Vlogs & Lifestyle",
  "TikTok / Reels Viral",
  "Corporate / Ads",
  "Wedding Cinematography"
];

export const featuredEditors = [
  {
    id: "ed_1",
    name: "Alex Rivera",
    niche: "YouTube Tech & Gaming",
    tools: ["Premiere Pro", "After Effects"],
    rating: 4.9,
    reviews: 142,
    priceRange: "$200 - $500",
    turnaround: "48 hours",
    image: "https://i.pravatar.cc/150?u=alex",
    bio: "Specializing in high-retention editing for tech reviewers and top-tier gaming channels. Fast pacing, clean graphics.",
  },
  {
    id: "ed_2",
    name: "Sarah Jenkins",
    niche: "Documentary-style",
    tools: ["DaVinci Resolve"],
    rating: 5.0,
    reviews: 89,
    priceRange: "$800 - $2000",
    turnaround: "1 week",
    image: "https://i.pravatar.cc/150?u=sarah",
    bio: "Cinematic color grading and deeply researched storytelling. Let's make your next 30-minute piece a masterpiece.",
  },
  {
    id: "ed_3",
    name: "David Chen",
    niche: "TikTok / Reels Viral",
    tools: ["CapCut", "Premiere Pro"],
    rating: 4.8,
    reviews: 310,
    priceRange: "$50 - $150",
    turnaround: "24 hours",
    image: "https://i.pravatar.cc/150?u=david",
    bio: "I know the scroll-stopping hooks. Alex Hormozi style captions, zoom blurs, and high-energy sound design.",
  },
  {
    id: "ed_4",
    name: "Emily Vance",
    niche: "Talking Head / Podcasts",
    tools: ["Final Cut Pro", "Descript"],
    rating: 4.9,
    reviews: 215,
    priceRange: "$300 - $800",
    turnaround: "3 days",
    image: "https://i.pravatar.cc/150?u=emily",
    bio: "Removing every single 'um' and 'uh' so you sound like an absolute authority. Multi-cam syncing expert.",
  }
];

export const testimonials = [
  {
    id: 1,
    client: "Marques B.",
    company: "Tech Creator",
    text: "EditBridge found me an editor who matched my exact pacing and style within 24 hours. I've doubled my upload rate."
  },
  {
    id: 2,
    client: "Jessica L.",
    company: "Founder, Glow Labs",
    text: "Instead of shifting through 100 bad Fiverr portfolios, EditBridge handed me the perfect motion graphics artist for our ads."
  },
  {
    id: 3,
    client: "Tom H.",
    company: "Podcast Host",
    text: "The managed experience is game-changing. I just drop my raw files in, and the matched editor delivers perfection."
  }
];

export const adminStats = {
  totalRequests: 1248,
  activeEditors: 312,
  activeProjects: 86,
  monthlyRevenue: "$45,200",
};

export const clientProjects = [
  {
    id: "proj_101",
    title: "October Vlogs Batch",
    editor: "Alex Rivera",
    status: "In Progress",
    dueDate: "Oct 24, 2026",
    budget: "$800",
  },
  {
    id: "proj_102",
    title: "SaaS Explainer Ad",
    editor: "Sarah Jenkins",
    status: "In Review",
    dueDate: "Oct 21, 2026",
    budget: "$1200",
  },
  {
    id: "proj_103",
    title: "10x Instagram Reels",
    editor: "David Chen",
    status: "Completed",
    dueDate: "Oct 15, 2026",
    budget: "$500",
  }
];

export const pricingPackages = [
  {
    name: "Starter",
    price: "$99",
    period: "/mo",
    description: "Perfect for new creators needing consistent shorts.",
    features: ["Up to 4 Shorts/Reels", "Basic Captions", "48h Turnaround", "1 Revision per video"],
    popular: false
  },
  {
    name: "Creator Pro",
    price: "$499",
    period: "/mo",
    description: "The sweet spot for established YouTube channels.",
    features: ["Up to 4 Long-form Videos", "Advanced Graphics", "Dedicated Editor", "Unlimited Revisions"],
    popular: true
  },
  {
    name: "Agency",
    price: "$1499",
    period: "/mo",
    description: "High volume output for agencies and brands.",
    features: ["Dedicated Full-time Editor", "Same-day Drafts", "Motion Graphics", "Account Manager"],
    popular: false
  }
];
