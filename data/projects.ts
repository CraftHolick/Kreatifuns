// ============================================================================
// HOW TO ADD YOUTUBE VIDEOS
// ============================================================================
// You can replace any video URL (like "/Portofolio/Video1.mp4") with a standard
// YouTube URL (e.g., "https://www.youtube.com/watch?v=dQw4w9WgXcQ" or 
// "https://youtu.be/dQw4w9WgXcQ").
// The application uses ReactPlayer to automatically handle YouTube embeds, 
// allowing them to play silently in the background or in fullscreen modals.
// ============================================================================

export const isVideoUrl = (url: string | undefined): boolean => {
  if (!url) return false;
  return url.endsWith('.mp4') ||
    url.endsWith('.mov') ||
    url.includes('youtube.com') ||
    url.includes('youtu.be');
};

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
    clients: ["Bhava", "Event Jewerly", "Golf Club"],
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
    heroImage: "https://youtube.com/shorts/6fnzWfg9v2Q?feature=share",
    projectCount: 20,
    clients: ["Sathva", "Bhava", "Mix Fuse", "Genesis"],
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
    clients: ["Nyegerin", "Genesis", "Bumi Charcoal","Craftholic"],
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
    heroImage: "/Portofolio/6.png",
    projectCount: 10,
    clients: ["Healink", "Vascoot", "Karya Makmur Prima", "Craftholic"],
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
    slug: "Genesis Auto Lamp",
    title: "Genesis Auto Lamp",
    client: "Genesis Auto Lamp",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2023",
    thumbnail: "https://youtube.com/shorts/6fnzWfg9v2Q?feature=share",
    hero: "https://youtube.com/shorts/6fnzWfg9v2Q?feature=share",
    gallery: [],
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
    slug: "Bhava",
    title: "Event Solo",
    client: "Bhava Event",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2023",
    thumbnail: "https://youtube.com/shorts/10GjkYLolR0?feature=share",
    hero: "https://youtube.com/shorts/10GjkYLolR0?feature=share",
    gallery: [],
    description: "Highlight reel of the annual golf tournament.",
    challenge: "Capturing fast-paced action across a large 18-hole course.",
    solution:
      "Utilized drones and multiple ground cameras to ensure no moment was missed.",
    results:
      "The video was shared widely among participants, increasing next year's signups.",
  },
  {
    id: "vp-3",
    slug: "MIX FUSE 2024",
    title: "Vidio Campaign",
    client: "MIX FUSE",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2023",
    thumbnail: "https://youtube.com/shorts/DcVNYbC-dC8?feature=share",
    hero: "https://youtube.com/shorts/DcVNYbC-dC8?feature=share",
    gallery: [],
    description: "Full campaign of the MIX FUSE 2024.",
    challenge: "Low light conditions and massive crowds.",
    solution: "Used specialized low-light lenses and strategic camera placements.",
    results: "Generated 100k+ views on social media within the first week.",
  },
  {
    id: "vp-4",
    slug: "product-launch",
    title: "Product Launch Video",
    client: "Sathva",
    service: "Video Production",
    serviceSlug: "video-production",
    category: "Video",
    year: "2024",
    thumbnail: "https://youtube.com/shorts/we-ciuFi6N4?feature=share",
    hero: "https://youtube.com/shorts/we-ciuFi6N4?feature=share",
    gallery: [],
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
    client: "Bhava",
    service: "Social Media Management",
    serviceSlug: "social-media-management",
    category: "Social",
    year: "2024",
    thumbnail: "/Portofolio/4.png",
    hero: "/Portofolio/4.png",
    gallery: ["/Portofolio/Bhava.jpg", "/Portofolio/A.png"],
    description:
      "A comprehensive organic growth strategy focusing on Instagram and TikTok.",
    challenge: "The brand had a stagnant follower base and low engagement.",
    solution:
      "Implemented a 30-day content challenge with daily interactive stories and reels.",
    results: "Grew following by 25k and increased engagement rate by 300%.",
  },
  {
    id: "sm-2",
    slug: "coffee-shop-social",
    title: "Coffee Shop Social",
    client: "Dusty Cafe",
    service: "Social Media Management",
    serviceSlug: "social-media-management",
    category: "Social",
    year: "2024",
    thumbnail: "/Portofolio/C.png",
    hero: "/Portofolio/C.png",
    gallery: ["/Portofolio/A.png", "/Portofolio/B.png"],
    description: "Complete revamp of the social media presence for a local bakery.",
    challenge: "Inconsistent posting schedule and poor photo quality.",
    solution:
      "Created a content calendar and established a consistent visual theme.",
    results: "Doubled local foot traffic attributed to social media.",
  },
  {
    id: "sm-3",
    slug: "food-social-media",
    title: "Food Social Media",
    client: "Catering Al Zein",
    service: "Social Media Management",
    serviceSlug: "social-media-management",
    category: "Social",
    year: "2024",
    thumbnail: "/Portofolio/18.png",
    hero: "/Portofolio/18.png",
    gallery: ["/Portofolio/1.png"],
    description: "Aesthetic and engaging social media posts to increase daily visits.",
    challenge: "Creating a warm and inviting digital presence.",
    solution: "Focusing on user-generated content and behind-the-scenes barista stories.",
    results: "A 40% increase in weekend visitors driven by Instagram campaigns.",
  },
  {
    id: "sm-4",
    slug: "tech-startup-social",
    title: "Tech Startup Growth",
    client: "Webiti",
    service: "Social Media Management",
    serviceSlug: "social-media-management",
    category: "Social",
    year: "2024",
    thumbnail: "/Portofolio/19.png",
    hero: "/Portofolio/19.png",
    gallery: ["/Portofolio/11.png"],
    description: "Building an authoritative voice on LinkedIn and Twitter.",
    challenge: "Translating complex tech features into digestible social content.",
    solution: "Developed educational infographics and short-form video explainers.",
    results: "Gained 10k engaged followers in the B2B tech space within 3 months.",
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
    year: "2025",
    thumbnail: "/Portofolio/Bhava3.jpg",
    hero: "/Portofolio/Bhava3.jpg",
    gallery: ["/Portofolio/Bhava.png", "/Portofolio/Bhava1.jpg"],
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
    year: "2025",
    thumbnail: "/Portofolio/Golf2.jpg",
    hero: "/Portofolio/Golf2.jpg",
    gallery: ["/Portofolio/Golf4.jpg", "/Portofolio/Golf2.jpg", "/Portofolio/Golf3.jpg",],
    description: "An editorial shoot for a rising local fashion designer.",
    challenge: "Finding unique locations that complement the avant-garde designs.",
    solution: "Scouted industrial and brutalist architectural locations.",
    results:
      "The lookbook helped the designer secure a spot in a major fashion week.",
  },
  {
    id: "ph-3",
    slug: "product-campaign",
    title: "Product Campaign",
    client: "Event Jewerly",
    service: "Photography",
    serviceSlug: "photography",
    category: "Photo",
    year: "2025",
    thumbnail: "/Portofolio/J1.jpg",
    hero: "/Portofolio/J1.jpg",
    gallery: ["/Portofolio/J1.jpg", "/Portofolio/J2.jpg", "/Portofolio/J3.jpg"],
    description: "Sleek and modern product photography for new gadgets.",
    challenge: "Highlighting the minimalist design while avoiding reflections.",
    solution: "Utilized softbox lighting techniques for a clean, matte finish.",
    results: "Images became the centerpiece of their main landing page.",
  },
  {
    id: "ph-4",
    slug: "perfume-photography",
    title: "Perfume Photography",
    client: "Bhava",
    service: "Photography",
    serviceSlug: "photography",
    category: "Photo",
    year: "2025",
    thumbnail: "/Portofolio/9.png",
    hero: "/Portofolio/9.png",
    gallery: ["/Portofolio/10.png", "/Portofolio/11.png"],
    description: "Mouth-watering shots for a new bakery menu.",
    challenge: "Making the food look appetizing and fresh in still images.",
    solution: "Used natural daylight styling and macro lenses to highlight textures.",
    results: "Dramatically improved menu click-through rates on delivery apps.",
  },

  // Brand Visual Identity
  {
    id: "br-1",
    slug: "Drink",
    title: "Drink Social Media",
    client: "Nyegerin",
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
    slug: "Logo Agency",
    title: "Logo",
    client: "Craftholic",
    service: "Brand Visual Identity",
    serviceSlug: "brand-visual-identity",
    category: "Design",
    year: "2024",
    thumbnail: "/Portofolio/20.png",
    hero: "/Portofolio/20.png",
    gallery: ["/Portofolio/Poster1.png"],
    description: "A series of illustrative posters for the annual summer festival.",
    challenge: "Appealing to a diverse demographic across the city.",
    solution:
      "Created colorful, inclusive illustrations that highlight different aspects of the festival.",
    results:
      "Record attendance at the festival, with posters becoming collector's items.",
  },
  {
    id: "br-2",
    slug: "Genesis",
    title: "Brand Merchendise",
    client: "Genesis Auto Lamp",
    service: "Brand Visual Identity",
    serviceSlug: "brand-visual-identity",
    category: "Brand",
    year: "2024",
    thumbnail: "/Portofolio/21.png",
    hero: "/Portofolio/21.png",
    gallery: ["/Portofolio/21.png",],
    description: "Modernizing a neighborhood cafe's brand.",
    challenge: "Keeping the nostalgic feel while appealing to younger demographics.",
    solution: "Created a retro-modern typography system with warm, earthy colors.",
    results: "Successfully repositioned the cafe as a premium local destination.",
  },
  {
    id: "br-3",
    slug: "Charcoal",
    title: "Logo",
    client: "Bumi Charcoal",
    service: "Brand Visual Identity",
    serviceSlug: "brand-visual-identity",
    category: "Design",
    year: "2024",
    thumbnail: "/Portofolio/22.png",
    hero: "/Portofolio/22.png",
    gallery: ["/Portofolio/22.png"],
    description: "Dynamic branding for a major tech and design conference.",
    challenge: "Creating an identity that looks futuristic but accessible.",
    solution: "Used bold geometric patterns and vibrant gradient overlays.",
    results: "The visual identity trended on design platforms and boosted ticket sales.",
  },

  // Website UI/UX
  {
    id: "ux-1",
    slug: "uiux-sparring",
    title: "Automotive Branding & Social Media",
    client: "Vascoot",
    service: "Website UI/UX",
    serviceSlug: "website-uiux",
    category: "UX",
    year: "2024",
    thumbnail: "/Portofolio/6.png",
    hero: "/Portofolio/6.png",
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
    slug: "Conveyor-dashboard",
    title: "Conveyor Web Dashboard",
    client: "Karya Makmur Prima",
    service: "Website UI/UX",
    serviceSlug: "website-uiux",
    category: "UX",
    year: "2023",
    thumbnail: "/Portofolio/23.png",
    hero: "/Portofolio/23.png",
    gallery: ["/Portofolio/5.png"],
    description: "Creating an intuitive dashboard for managing personal investments.",
    challenge: "Displaying complex financial data without overwhelming the user.",
    solution: "Implemented customizable widgets and clear data visualization.",
    results: "Achieved a 95% user satisfaction rating during beta testing.",
  },
  {
    id: "ux-3",
    slug: "Agency-website",
    title: "Agency Website",
    client: "Craftholic",
    service: "Website UI/UX",
    serviceSlug: "website-uiux",
    category: "UI",
    year: "2024",
    thumbnail: "/Portofolio/24.png",
    hero: "/Portofolio/24.png",
    gallery: ["/Portofolio/9.png"],
    description: "A sleek corporate website for a creative hub.",
    challenge: "Making a B2B site feel creative yet professional.",
    solution: "Used generous whitespace, micro-interactions, and premium typography.",
    results: "Reduced bounce rate by 35% and increased lead generation.",
  },
  {
    id: "ux-4",
    slug: "startup-dashboard",
    title: "Startup Dashboard",
    client: "Healink",
    service: "Website UI/UX",
    serviceSlug: "website-uiux",
    category: "UX",
    year: "2024",
    thumbnail: "/Portofolio/25.png",
    hero: "/Portofolio/25.png",
    gallery: ["/Portofolio/10.png"],
    description: "User experience optimization for a SaaS analytics tool.",
    challenge: "Users were dropping off during the complex onboarding process.",
    solution: "Redesigned onboarding with a step-by-step interactive walkthrough.",
    results: "Increased user retention in the first 7 days by 50%.",
  },
];
