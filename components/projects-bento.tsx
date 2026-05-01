"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects, categories } from "@/lib/data";

// SVGL SVG interface
interface SVGData {
  id: number;
  title: string;
  category: string | string[];
  route: string | { light: string; dark: string };
  url: string;
}

// Tech logo mapping - maps our tech names to SVGL search terms
const techSearchMap: Record<string, string> = {
  "Next.js": "next.js",
  "React": "react",
  "TypeScript": "typescript",
  "Tailwind CSS": "tailwindcss",
  "Vite": "vite",
  "Node.js": "node.js",
  "Express": "express",
  "Supabase": "supabase",
  "MongoDB": "mongodb",
  "n8n": "n8n",
  "OpenAI": "openai",
  "11 Labs": "elevenlabs",
  "Stripe": "stripe",
  "Neon": "neon",
  "AI/ML": "openai",
  "Postgres": "postgresql",
};

interface FeaturedProject {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
  url?: string;
  featured?: boolean;
  techStack?: string[];
  problemSolved?: string;
}

// Cache for SVG data
const svgCache = new Map<string, SVGData>();

function TechLogo({ tech }: { tech: string }) {
  const searchTerm = techSearchMap[tech] || tech.toLowerCase();
  
  // Initialize from cache if available
  const [svgData, setSvgData] = useState<SVGData | null>(() => {
    return svgCache.get(searchTerm) || null;
  });
  const [error, setError] = useState(false);

  useEffect(() => {
    // Skip if already cached
    if (svgCache.has(searchTerm)) {
      return;
    }

    // Fetch from SVGL API
    fetch(`https://api.svgl.app?search=${encodeURIComponent(searchTerm)}`)
      .then(res => res.json())
      .then((data: SVGData[]) => {
        if (data && data.length > 0) {
          svgCache.set(searchTerm, data[0]);
          setSvgData(data[0]);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true));
  }, [searchTerm]);

  if (error || !svgData) {
    return (
      <div className="flex flex-col items-center gap-1 group/tech">
        <div className="w-8 h-8 bg-zinc-100 border border-black/10 flex items-center justify-center p-1.5 transition-all duration-300 group-hover/tech:border-accent/50">
          <span className="text-[8px] font-mono uppercase text-zinc-400">{tech.slice(0, 2)}</span>
        </div>
      </div>
    );
  }

  // Get the SVG URL - handle both string and object (light/dark) routes
  const svgUrl = typeof svgData.route === 'string' 
    ? svgData.route 
    : svgData.route.light;

  return (
    <div className="flex flex-col items-center gap-1 group/tech" title={tech}>
      <div className="w-8 h-8 bg-white/80 backdrop-blur-sm border border-black/10 flex items-center justify-center p-1.5 transition-all duration-300 group-hover/tech:border-accent/50">
        <img
          src={svgUrl}
          alt={tech}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>
    </div>
  );
}

// Large Featured Bento Item
function FeaturedBentoItem({ project, index }: { project: FeaturedProject; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full"
    >
      <div className="h-full bg-white border-[2.5px] border-black overflow-hidden relative flex flex-col">
        {/* Hero Image Section */}
        <div className="relative overflow-hidden flex-1 min-h-[200px]">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-[1.05]"
          />
          {/* Category badge */}
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-2.5 py-1 text-[9px] font-mono font-bold tracking-widest uppercase z-20">
            {project.category}
          </div>
          {/* Hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Info Section */}
        <div className="p-6 border-t-[2.5px] border-black">
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="font-display font-black text-2xl md:text-3xl leading-none tracking-tight uppercase">
              {project.name}
            </h3>
            {project.url && (
              <Link
                href={project.url}
                target="_blank"
                className="text-zinc-300 hover:text-accent transition-colors duration-200"
              >
                <ArrowUpRight className="w-6 h-6 flex-shrink-0" />
              </Link>
            )}
          </div>
          <p className="font-mono text-[12px] text-zinc-500 mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack Row */}
          {project.techStack && (
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.map((tech) => (
                <TechLogo key={tech} tech={tech} />
              ))}
            </div>
          )}

          {/* Problem Solved Box */}
          {project.problemSolved && (
            <div className="bg-zinc-50 border-l-[3px] border-accent p-3 relative overflow-hidden group/problem">
              <p className="font-mono text-[11px] text-zinc-600 leading-relaxed">
                <span className="text-black font-bold">Impact:</span> {project.problemSolved}
              </p>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent group-hover/problem:w-full transition-all duration-500" />
            </div>
          )}

          {/* View Project Link */}
          {project.url && (
            <Link
              href={project.url}
              target="_blank"
              className="inline-flex items-center gap-1.5 mt-4 text-[10px] font-mono font-bold uppercase tracking-[0.18em] hover:text-accent transition-colors duration-200 group/link"
            >
              <span className="relative">
                View Project
                <span className="absolute -bottom-px left-0 w-0 h-px bg-accent group-hover/link:w-full transition-all duration-300" />
              </span>
              <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-px group-hover/link:-translate-y-px transition-transform" />
            </Link>
          )}
        </div>

        {/* Bottom progress bar */}
        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent group-hover:w-full transition-all duration-700 ease-out" />
      </div>
    </motion.div>
  );
}

// Standard Bento Item
function StandardBentoItem({ project, index }: { project: FeaturedProject; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full"
    >
      <div className="h-full bg-white border-[2.5px] border-black overflow-hidden relative flex flex-col">
        {/* Image Section */}
        <div className="relative overflow-hidden flex-1 min-h-[140px]">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-[1.05]"
          />
          {/* Category badge */}
          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm text-white px-2 py-0.5 text-[8px] font-mono font-bold tracking-widest uppercase z-20">
            {project.category}
          </div>
        </div>

        {/* Info Section */}
        <div className="p-4 border-t-[2.5px] border-black">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-display font-black text-lg leading-none tracking-tight uppercase group-hover:text-accent transition-colors duration-300">
              {project.name}
            </h3>
            {project.url && (
              <Link
                href={project.url}
                target="_blank"
                className="text-zinc-300 hover:text-accent transition-colors duration-200"
              >
                <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
              </Link>
            )}
          </div>
          <p className="font-mono text-[11px] text-zinc-500 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Bottom progress bar */}
        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent group-hover:w-full transition-all duration-700 ease-out" />
      </div>
    </motion.div>
  );
}

export function ProjectsBento() {
  const [activeFilter, setActiveFilter] = useState("All");
  
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  
  const filteredProjects = activeFilter === "All" 
    ? otherProjects 
    : otherProjects.filter(p => p.category === activeFilter);

  return (
    <section id="bento-work" className="border-b-[2.5px] border-black">
      {/* Section Header */}
      <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr] border-b-[2.5px] border-black">
        <div className="border-r-[2.5px] border-black p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-4 h-[2px] bg-accent" />
            <p className="font-mono text-[9px] tracking-[0.28em] text-zinc-400 uppercase">/003 — Bento Grid</p>
          </div>
          <h2 className="font-display font-black text-3xl xl:text-4xl uppercase leading-[1.05] tracking-tight">
            Foundation<br />Blocks<br /><span className="text-accent">Showcase</span>
          </h2>
        </div>
        <div className="flex items-end p-8 lg:p-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={[
                  "px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] border-[2px] transition-all duration-120",
                  activeFilter === cat
                    ? "bg-black text-white border-black shadow-[3px_3px_0px_0px_#e8321a]"
                    : "bg-white text-zinc-500 border-zinc-200 hover:border-black hover:text-black hover:shadow-[3px_3px_0px_0px_#0a0a0a] hover:translate-x-[-1px] hover:translate-y-[-1px]",
                ].join(" ")}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 opacity-40">({otherProjects.filter(p => p.category === cat).length})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(280px,auto)]">
        
        {/* Featured Item - Large (spans 2x2) */}
        {featuredProjects[0] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black md:col-span-2 md:row-span-2 p-4 bg-zinc-50/50">
            <FeaturedBentoItem project={featuredProjects[0]} index={0} />
          </div>
        )}

        {/* Second Featured - Medium Tall */}
        {featuredProjects[1] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black md:col-span-1 md:row-span-2 p-4 bg-zinc-50/50">
            <FeaturedBentoItem project={featuredProjects[1]} index={1} />
          </div>
        )}

        {/* Third Featured - Standard */}
        {featuredProjects[2] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black p-4 bg-zinc-50/50">
            <StandardBentoItem project={featuredProjects[2]} index={2} />
          </div>
        )}

        {/* Fourth Featured - Standard */}
        {featuredProjects[3] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black p-4 bg-zinc-50/50">
            <StandardBentoItem project={featuredProjects[3]} index={3} />
          </div>
        )}

        {/* Regular Projects - Grid Items */}
        {filteredProjects.map((project, index) => (
          <div 
            key={project.id} 
            className="border-r-[2.5px] border-b-[2.5px] border-black p-3 bg-white"
          >
            <StandardBentoItem project={project} index={index + 4} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsBento;
