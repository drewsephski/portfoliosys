import logosData from '@/logos.json'

// Export logos data
export const logos = logosData

// Tech name to logo title mapping
const techLogoMap: Record<string, string> = {
  "Next.js": "Next.js",
  "React": "React", 
  "TypeScript": "TypeScript",
  "Tailwind CSS": "Tailwind CSS",
  "Vite": "Vite",
  "Node.js": "Node.js",
  "Express": "Express.js",
  "Supabase": "Supabase",
  "MongoDB": "MongoDB",
  "n8n": "n8n",
  "OpenAI": "OpenAI",
  "Suno": "Suno",
  "Stripe": "Stripe",
  "Neon": "Neon",
  "Better Auth": "Better Auth",
  "Vercel AI SDK": "AI SDK",
  "Postgres": "PostgreSQL",
  "AI/ML": "OpenAI",
  "JavaScript": "JavaScript",
  "Vue": "Vue",
  "Angular": "Angular",
  "Svelte": "Svelte",
  "PostgreSQL": "PostgreSQL",
  "Docker": "Docker",
  "Claude": "Claude",
  "Framer": "Framer",
  "Zod": "Zod",
  "Prisma": "Prisma",
}

// Helper to get logo URL by tech name
export function getLogoUrl(techName: string): string | null {
  const logoTitle = techLogoMap[techName]
  if (!logoTitle) return null
  
  const logo = logos.find(l => l.title.toLowerCase() === logoTitle.toLowerCase())
  if (!logo) return null
  
  // Return light route if object, otherwise return string route
  if (typeof logo.route === 'string') {
    return logo.route
  }
  return logo.route.light
}

export const projects = [
  // AGENCY / TEMPLATE PROJECTS
  { id: 4,  name: "Phoenix Design",         category: "AI",           image: "/projects/phoenixdesign.png",     description: "AI-powered design system platform",         url: "https://phoenixdev.agency/demo", featured: true, techStack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI", "Supabase"], problemSolved: "Generative UI systems that reduce design iteration time by 80%" },
  { id: 2,  name: "ShipSpree",              category: "SaaS",         image: "/projects/shipspree-dark.png",     description: "Landing page for Phoenix Design agency",     url: "https://phoenixdev.agency/demo", techStack: ["Next.js", "TypeScript", "Tailwind CSS"], problemSolved: "Agency landing page showcasing AI-powered design services" },
  
  // VOICE AI PROJECTS
  { id: 1,  name: "VoxFlow",                category: "AI",           image: "/projects/voxflow.png",            description: "Voice AI agent template for SaaS startups",   url: "https://voxflow.netlify.app/", featured: true, techStack: ["React", "TypeScript", "Vapi", "OpenAI", "Node.js"], problemSolved: "Deploy enterprise-grade voice agents in minutes with 95%+ recognition accuracy across 50+ languages" },
  { id: 22, name: "AI SDK Shop",           category: "AI",           image: "/projects/aisdk.png",              description: "White-label voice agent UI for agencies",     url: "https://aisdk.shop/", techStack: ["React", "Next.js", "TypeScript", "Vercel AI SDK", "Stripe"], problemSolved: "Plug-and-play voice agent interface agencies can rebrand for clients" },
  
  // SCHEDULING / PRODUCTIVITY
  { id: 3,  name: "SlotFlow",               category: "Productivity",  image: "/projects/slotflow.png",           description: "AI-powered event coordination for groups",    url: "https://slotflow.fit/", featured: true, techStack: ["Next.js", "TypeScript", "Supabase", "n8n", "Stripe"], problemSolved: "Eliminates duplicate dishes and group chat chaos for potlucks and team events" },
  
  // SAAS STARTERS / BOILERPLATES
  { id: 20, name: "Better Auth Starter",    category: "SaaS",          image: "/projects/betterauth.png",        description: "Production-ready SaaS boilerplate",          url: "https://better-auth-stripe-starter.vercel.app/", featured: true, techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Better Auth", "Stripe"], problemSolved: "Complete auth + payments integration reducing SaaS setup time by 90%" },
  { id: 13, name: "GetCracked",             category: "SaaS",          image: "/projects/getcracked.png",         description: "Full-stack AI SaaS template with 50+ components", url: "https://getcracked.lol", techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Stripe", "OpenAI"], problemSolved: "Production-ready SaaS starter with team collaboration, referrals, and 50+ pre-built templates" },
  
  // AI TOOLS / MARKETPLACES
  { id: 21, name: "Prompt Market",          category: "AI",            image: "/projects/promptsh.png",           description: "Structured system prompt library",            url: "https://promptmarket.sh/", techStack: ["Next.js", "TypeScript", "OpenAI", "Stripe", "Supabase"], problemSolved: "Curated system prompts engineered for precision, freely shared with no noise" },
  { id: 19, name: "RoastMyUI",              category: "AI",            image: "/projects/roastmyui.png",          description: "AI design critique with brutal honesty",      url: "https://roastmyui.me", techStack: ["Next.js", "TypeScript", "OpenAI", "Vercel AI SDK"], problemSolved: "Zero-mercy AI design analysis that exposes UX problems LinkedIn is too fake to mention" },
  { id: 17, name: "UFC Analytics",          category: "AI",            image: "/projects/ufc.png",                description: "Fight prediction and analytics platform",     url: "https://ufc-predict.netlify.app", techStack: ["React", "TypeScript", "Node.js", "Python"], problemSolved: "87% prediction accuracy with real-time odds and comprehensive fighter statistics" },
  
  // TEMPLATE / DESIGN PROJECTS
  { id: 12, name: "EZ",                     category: "SaaS",          image: "/projects/ez.png",                 description: "UI template library with 100+ blocks",        url: "https://ez-ui.netlify.app", techStack: ["React", "Tailwind CSS", "TypeScript"], problemSolved: "Launch professional websites in minutes with 100+ pre-designed blocks and templates" },
  { id: 10, name: "Clean Fluid",            category: "Design",        image: "/projects/clean-fluid.png",        description: "Editorial-tech portfolio template",           url: "https://clean-fluid.vercel.app/", techStack: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"], problemSolved: "Organic fluid animations and editorial precision for creative portfolios" },
  { id: 11, name: "Neon Gen Z",             category: "Design",        image: "/projects/neon-genz.png",          description: "Brutalist design system with bold aesthetics", url: "https://neon-genz.vercel.app/", techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"], problemSolved: "Hard edges, bold colors, zero compromises—brutalist design system for the bold and chaotic" },
  
  // AGENCY / BUSINESS TOOLS
  { id: 16, name: "Andrew's Automations",   category: "SaaS",          image: "/projects/andrewsautomations.png", description: "AI-powered app marketplace",                  url: "https://drewsautomations.world", techStack: ["Next.js", "TypeScript", "Stripe"], problemSolved: "Curated collection of production-ready AI apps with auth and payments built-in" },
  { id: 8,  name: "Bento Portfolio",        category: "Productivity",  image: "/projects/bento.png",              description: "Bento-grid style personal portfolio",         url: "https://drewsepeczi.xyz", techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"], problemSolved: "Showcase work with a bento-grid aesthetic that stands out from standard portfolios" },
  
  // VOICE AI RECEPTIONIST
  { id: 14, name: "Relay Receptionist",     category: "SaaS",          image: "/projects/homeowner.png",          description: "24/7 AI receptionist for home service pros",  url: "https://home-owner-ai.vercel.app/", techStack: ["Next.js", "TypeScript", "Vapi", "OpenAI", "Google Calendar API"], problemSolved: "Never miss a call or lose a job—AI answers 24/7, books appointments instantly, syncs with calendar" },
  
  // RECRUITING TOOL
  { id: 5,  name: "RecruitBox",             category: "SaaS",          image: "/projects/recruit-box.png",        description: "Hiring on autopilot for modern agencies",      url: "https://recruit-box.vercel.app/", techStack: ["Next.js", "TypeScript", "OpenAI", "Supabase"], problemSolved: "Turn voice notes or Slack dumps into polished job descriptions and interview guides in under 5 seconds" },
  
  // RELATED / OTHER PROJECTS (lower priority)
  { id: 6,  name: "Astra",                  category: "AI",            image: "/projects/astra.png",              description: "Web development platform template",           url: "https://astra.motorcycles", techStack: ["Next.js", "TypeScript", "Clerk", "Stripe"], problemSolved: "Modern web dev template with Clerk auth and Stripe checkouts" },
  { id: 7,  name: "Cypher",                 category: "AI",            image: "/projects/cypher.png",             description: "Natural language to React components",        url: "https://codecypher.lol", techStack: ["Next.js", "TypeScript", "OpenAI"], problemSolved: "Generate React components from natural language prompts" },
  
  // ARCHIVED PROJECTS
  { id: 9,  name: "Linkify",                category: "SaaS",          image: "/projects/linkify.png",            description: "Link management platform (archived)",         archived: true },
]

export const categories = ["All", "AI", "SaaS", "Design", "Productivity"]

export const stats = [
  { value: "20+", label: "Products Shipped",  sub: "across AI, SaaS & design" },
  { value: "5+",   label: "Tech Stacks Mastered",        sub: "React · Node · Postgres · more" },
  { value: "3",   label: "Years Building",     sub: "full-stack, end to end" },
  { value: "50K+",   label: "Users Served",    sub: "across all platforms" },
]

export const skills = ["REACT", "NEXT.JS", "TYPESCRIPT", "AI/ML", "NODE.JS", "POSTGRESQL", "TAILWIND", "FIGMA"]
export const roles  = ["Full-Stack Dev", "UI/UX Engineer", "Agentic Systems", "Open Source"]
