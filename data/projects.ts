export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  service: string;
  serviceSlug: string;
  category: string;
  year: string;
  thumbnail: string;
  hero: string;
  gallery: string[];
  video?: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
}

export interface ServiceData {
  title: string;
  slug: string;
  shortDescription: string;
  about: string;
  heroImage: string;
  projectCount: number;
  clients: string[];
  workflow: { step: string; title: string; description: string }[];
  deliverables: string[];
  tools: { name: string; img: string }[];
  featuredProjectSlugs: string[];
}

export const services: ServiceData[] = [
  {
    title: "Photography",
    slug: "photography",
    shortDescription: "Professional commercial photography for modern brands.",
    about:
      "Great photography is the cornerstone of every powerful brand. We blend technical precision with artistic vision to create images that stop the scroll, communicate value instantly, and make your brand unforgettable — whether for e-commerce, editorials, or campaigns.",
    heroImage: "/Portofolio/Bhava3.jpg",
    projectCount: 15,
    clients: ["Bhava", "Al Zein", "Local Designer", "Golf Club"],
    workflow: [
      { step: "01", title: "Discover", description: "We learn your brand story, target audience, and visual goals." },
      { step: "02", title: "Research", description: "Moodboard curation, location scouting, and reference gathering." },
      { step: "03", title: "Concept", description: "Shot list, styling direction, and creative brief finalized." },
      { step: "04", title: "Production", description: "Professional shoot day with expert lighting and direction." },
      { step: "05", title: "Delivery", description: "Retouched, color-graded finals delivered in all required formats." },
    ],
    deliverables: [
      "Retouched High-Resolution Images",
      "Web-Optimized JPEGs",
      "Color-Graded Selects",
      "RAW Files (optional)",
      "Product Cut-outs",
      "License for Commercial Use",
    ],
    tools: [
      { name: "Photoshop", img: "/Software/PS.png" },
      { name: "Lightroom", img: "/Software/PS.png" },
      { name: "Illustrator", img: "/Software/AI.png" },
    ],
    featuredProjectSlugs: ["bhava", "editorial-fashion", "golf"],
  },
  {
    title: "Video Production",
    slug: "video-production",
    shortDescription: "Cinematic video content that tells your brand story.",
    about:
      "From concept to final cut, we produce cinematic videos that move people. Our production team handles everything — scripting, shooting, editing, sound design, and color grading — so you get a polished final product that performs across every platform.",
    heroImage: "/Portofolio/7.png",
    projectCount: 20,
    clients: ["Al Zein Katering", "Attack On Day", "Golf Club", "Tech Startup"],
    workflow: [
      { step: "01", title: "Discover", description: "Brief session to understand goals, tone, and target platforms." },
      { step: "02", title: "Research", description: "Scriptwriting, storyboarding, and location research." },
      { step: "03", title: "Concept", description: "Shot list, casting, and production schedule locked." },
      { step: "04", title: "Production", description: "Filming day(s) with professional crew and equipment." },
      { step: "05", title: "Delivery", description: "Editing, sound design, color grade, and delivery in all formats." },
    ],
    deliverables: [
      "Final Edited Video (4K)",
      "Platform-Specific Cuts (Reels, TikTok, YouTube)",
      "Thumbnail Design",
      "Subtitle / Caption File",
      "Raw Footage Archive",
      "Color Graded Master",
    ],
    tools: [
      { name: "Adobe Premiere", img: "/Software/PR.png" },
      { name: "After Effects", img: "/Software/AE.png" },
      { name: "CapCut", img: "/Software/CC.png" },
      { name: "Blender", img: "/Software/Blender.png" },
    ],
    featuredProjectSlugs: ["al-zein", "attack-on-day", "product-launch"],
  },
  {
    title: "Brand Visual Identity",
    slug: "brand-visual-identity",
    shortDescription: "Distinctive brand identities that speak before you do.",
    about:
      "Your brand is not just a logo — it's a complete language. We craft comprehensive visual identity systems: logos, color palettes, typography, and design systems that express who you are with consistency, confidence, and character across every touchpoint.",
    heroImage: "/Portofolio/Poster1.png",
    projectCount: 12,
    clients: ["Creative Hub", "City Council", "Fashion Brand", "Tech Startup"],
    workflow: [
      { step: "01", title: "Discover", description: "Brand audit, competitor analysis, and target audience research." },
      { step: "02", title: "Research", description: "Moodboard creation and brand positioning strategy." },
      { step: "03", title: "Concept", description: "Initial logo concepts and visual direction presented." },
      { step: "04", title: "Production", description: "Full identity system built across all brand assets." },
      { step: "05", title: "Delivery", description: "Brand guidelines document and all files packaged and delivered." },
    ],
    deliverables: [
      "Primary & Secondary Logo",
      "Brand Color Palette",
      "Typography System",
      "Brand Guidelines PDF",
      "Business Card Design",
      "Social Media Templates",
    ],
    tools: [
      { name: "Illustrator", img: "/Software/AI.png" },
      { name: "Photoshop", img: "/Software/PS.png" },
      { name: "Figma", img: "/Software/Figma.png" },
    ],
    featuredProjectSlugs: ["rebrand-studio", "festival-posters", "social-growth"],
  },
  {
    title: "Website UI/UX",
    slug: "website-uiux",
    shortDescription: "Beautiful, conversion-focused websites and app interfaces.",
    about:
      "We design digital experiences that feel as good as they look. From landing pages to complex web applications, our UI/UX process is rooted in user research, interaction design principles, and a relentless attention to visual detail — resulting in interfaces users love.",
    heroImage: "/Portofolio/2.png",
    projectCount: 10,
    clients: ["Sparring", "Finance Startup", "Tech Startup", "Local Designer"],
    workflow: [
      { step: "01", title: "Discover", description: "User research, stakeholder interviews, and goal definition." },
      { step: "02", title: "Research", description: "Competitive analysis, user flows, and wireframe sketches." },
      { step: "03", title: "Concept", description: "High-fidelity mockups and interactive prototypes." },
      { step: "04", title: "Production", description: "Full design handoff with annotated components and design system." },
      { step: "05", title: "Delivery", description: "Figma files, design tokens, and developer-ready specs." },
    ],
    deliverables: [
      "UX Research Report",
      "User Flows & Sitemaps",
      "Wireframes",
      "High-Fidelity Mockups",
      "Interactive Prototype",
      "Design System & Components",
    ],
    tools: [
      { name: "Figma", img: "/Software/Figma.png" },
      { name: "Illustrator", img: "/Software/AI.png" },
      { name: "Photoshop", img: "/Software/PS.png" },
    ],
    featuredProjectSlugs: ["uiux-sparring", "fintech-dashboard", "rebrand-studio"],
  },
  {
    title: "Social Media Management",
    slug: "social-media-management",
    shortDescription: "Strategic content and community management that grows your audience.",
    about:
      "Consistent, high-quality social media presence is the new storefront. We handle everything: content strategy, copywriting, graphic design, short-form video, scheduling, and analytics reporting — so your brand shows up powerfully every single day.",
    heroImage: "/Portofolio/A.png",
    projectCount: 18,
    clients: ["Fashion Brand", "Tasty Treats", "Al Zein Katering", "Creative Hub"],
    workflow: [
      { step: "01", title: "Discover", description: "Audit of existing channels, audience analysis, and goal setting." },
      { step: "02", title: "Research", description: "Trend research, competitor content audit, and niche positioning." },
      { step: "03", title: "Concept", description: "Content pillars, posting schedule, and visual theme defined." },
      { step: "04", title: "Production", description: "Monthly content creation: graphics, captions, and videos." },
      { step: "05", title: "Delivery", description: "Scheduled posts, community management, and monthly report." },
    ],
    deliverables: [
      "Monthly Content Calendar",
      "Feed Graphics & Reels",
      "Story Templates",
      "Captions & Hashtags",
      "Community Management",
      "Monthly Analytics Report",
    ],
    tools: [
      { name: "Photoshop", img: "/Software/PS.png" },
      { name: "Illustrator", img: "/Software/AI.png" },
      { name: "CapCut", img: "/Software/CC.png" },
      { name: "After Effects", img: "/Software/AE.png" },
    ],
    featuredProjectSlugs: ["social-growth", "food-brand-social", "attack-on-day"],
  },
];

export const projects: Project[] = [
  // Video Production
  {
    id: "vp-1",
    slug: "al-zein",
    title: "Al Zein Katering Promo",
    client: "Al Zein Katering",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2023",
    thumbnail: "/Portofolio/3.png",
    hero: "/Portofolio/3.png",
    gallery: ["/Portofolio/1.png", "/Portofolio/2.png"],
    description:
      "A cinematic promotional video to highlight the premium quality of Al Zein Katering.",
    challenge:
      "The client needed to stand out in a saturated market and appeal to high-end events.",
    solution:
      "We focused on macro shots of the food preparation process with dynamic lighting and an upbeat soundtrack.",
    results: "Increased inquiries by 40% and a boost in social media engagement.",
  },
  {
    id: "vp-2",
    slug: "golf",
    title: "Golf Club Highlight",
    client: "Local Golf Club",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2023",
    thumbnail: "/Portofolio/Golf2.jpg",
    hero: "/Portofolio/Golf2.jpg",
    gallery: ["/Portofolio/Golf4.jpg", "/Portofolio/3.png"],
    description: "Highlight reel of the annual golf tournament.",
    challenge: "Capturing fast-paced action across a large 18-hole course.",
    solution:
      "Utilized drones and multiple ground cameras to ensure no moment was missed.",
    results:
      "The video was shared widely among participants, increasing next year's signups.",
  },
  {
    id: "vp-3",
    slug: "attack-on-day",
    title: "Attack on Day Event",
    client: "Event Organizer",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2023",
    thumbnail: "/Portofolio/7.png",
    hero: "/Portofolio/7.png",
    gallery: ["/Portofolio/5.png", "/Portofolio/6.png"],
    description: "Full coverage of the Attack on Day music festival.",
    challenge: "Low light conditions and massive crowds.",
    solution: "Used specialized low-light lenses and strategic camera placements.",
    results: "Generated 100k+ views on social media within the first week.",
  },
  {
    id: "vp-4",
    slug: "product-launch",
    title: "Product Launch Video",
    client: "Tech Startup",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2024",
    thumbnail: "/Portofolio/8.png",
    hero: "/Portofolio/8.png",
    gallery: ["/Portofolio/9.png"],
    description: "Launch video for a new consumer tech product.",
    challenge: "Explaining complex features in an engaging 60-second video.",
    solution: "Combined 3D animation with live-action lifestyle shots.",
    results: "Over 50k pre-orders generated from the video campaign.",
  },

  // Social Media Management
  {
    id: "sm-1",
    slug: "social-growth",
    title: "Organic Growth Campaign",
    client: "Fashion Brand",
    service: "Social Media Management",
    serviceSlug: "social-media-management",
    category: "Social",
    year: "2024",
    thumbnail: "/Portofolio/11.png",
    hero: "/Portofolio/11.png",
    gallery: ["/Portofolio/10.png", "/Portofolio/A.png"],
    description:
      "A comprehensive organic growth strategy focusing on Instagram and TikTok.",
    challenge: "The brand had a stagnant follower base and low engagement.",
    solution:
      "Implemented a 30-day content challenge with daily interactive stories and reels.",
    results: "Grew following by 25k and increased engagement rate by 300%.",
  },
  {
    id: "sm-2",
    slug: "food-brand-social",
    title: "Food Brand Social Revival",
    client: "Tasty Treats",
    service: "Social Media Management",
    serviceSlug: "social-media-management",
    category: "Social",
    year: "2023",
    thumbnail: "/Portofolio/C.png",
    hero: "/Portofolio/C.png",
    gallery: ["/Portofolio/1.png"],
    description: "Complete revamp of the social media presence for a local bakery.",
    challenge: "Inconsistent posting schedule and poor photo quality.",
    solution:
      "Created a content calendar and established a consistent visual theme.",
    results: "Doubled local foot traffic attributed to social media.",
  },

  // Photography
  {
    id: "ph-1",
    slug: "bhava",
    title: "Bhava Perfume Shoot",
    client: "Bhava",
    service: "Photography",
    serviceSlug: "photography",
    category: "Photo",
    year: "2024",
    thumbnail: "/Portofolio/Bhava3.jpg",
    hero: "/Portofolio/Bhava3.jpg",
    gallery: ["/Portofolio/2.png", "/Portofolio/3.png"],
    description: "Product photography for Bhava's new perfume line.",
    challenge: "Capturing the essence and luxury of the scent visually.",
    solution:
      "Used creative lighting and elegant props to convey a premium feel.",
    results: "Images were featured in multiple lifestyle magazines.",
  },
  {
    id: "ph-2",
    slug: "editorial-fashion",
    title: "Editorial Fashion Shoot",
    client: "Local Designer",
    service: "Photography",
    serviceSlug: "photography",
    category: "Photo",
    year: "2023",
    thumbnail: "/Portofolio/4.png",
    hero: "/Portofolio/4.png",
    gallery: ["/Portofolio/5.png"],
    description: "An editorial shoot for a rising local fashion designer.",
    challenge: "Finding unique locations that complement the avant-garde designs.",
    solution: "Scouted industrial and brutalist architectural locations.",
    results:
      "The lookbook helped the designer secure a spot in a major fashion week.",
  },

  // Brand Visual Identity
  {
    id: "br-1",
    slug: "rebrand-studio",
    title: "Studio Rebrand",
    client: "Creative Hub",
    service: "Brand Visual Identity",
    serviceSlug: "brand-visual-identity",
    category: "Brand",
    year: "2023",
    thumbnail: "/Portofolio/Poster1.png",
    hero: "/Portofolio/Poster1.png",
    gallery: ["/Portofolio/17.png"],
    description:
      "A complete visual identity overhaul for a creative co-working space.",
    challenge: "The old brand felt corporate and uninspiring.",
    solution:
      "Developed a vibrant, modular identity system that reflects creativity and collaboration.",
    results: "Increased membership applications by 60% post-rebrand.",
  },

  // Graphic Design (under Brand Visual Identity)
  {
    id: "gd-1",
    slug: "festival-posters",
    title: "Summer Festival Posters",
    client: "City Council",
    service: "Brand Visual Identity",
    serviceSlug: "brand-visual-identity",
    category: "Design",
    year: "2024",
    thumbnail: "/Portofolio/17.png",
    hero: "/Portofolio/17.png",
    gallery: ["/Portofolio/Poster1.png"],
    description: "A series of illustrative posters for the annual summer festival.",
    challenge: "Appealing to a diverse demographic across the city.",
    solution:
      "Created colorful, inclusive illustrations that highlight different aspects of the festival.",
    results:
      "Record attendance at the festival, with posters becoming collector's items.",
  },

  // Website UI/UX
  {
    id: "ux-1",
    slug: "uiux-sparring",
    title: "E-Commerce App Redesign",
    client: "Sparring",
    service: "Website UI/UX",
    serviceSlug: "website-uiux",
    category: "UX",
    year: "2024",
    thumbnail: "/Portofolio/2.png",
    hero: "/Portofolio/2.png",
    gallery: ["/Portofolio/1.png", "/Portofolio/3.png"],
    description:
      "Redesigning the mobile shopping experience to increase conversions.",
    challenge: "High cart abandonment rate on mobile devices.",
    solution:
      "Simplified the checkout process to a single page and improved product imagery.",
    results: "Reduced cart abandonment by 25% and increased mobile sales by 40%.",
  },
  {
    id: "ux-2",
    slug: "fintech-dashboard",
    title: "Fintech Web Dashboard",
    client: "Finance Startup",
    service: "Website UI/UX",
    serviceSlug: "website-uiux",
    category: "UX",
    year: "2023",
    thumbnail: "/Portofolio/4.png",
    hero: "/Portofolio/4.png",
    gallery: ["/Portofolio/5.png"],
    description: "Creating an intuitive dashboard for managing personal investments.",
    challenge: "Displaying complex financial data without overwhelming the user.",
    solution: "Implemented customizable widgets and clear data visualization.",
    results: "Achieved a 95% user satisfaction rating during beta testing.",
  },
];
