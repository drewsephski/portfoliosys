"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Star, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { projects } from "@/lib/data"

// Tech logo mapping to SVGL API
const techLogos: Record<string, string> = {
  "Next.js": "next.js",
  "React": "react",
  "TypeScript": "typescript",
  "Tailwind CSS": "tailwindcss",
  "Vite": "vitejs",
  "Node.js": "node.js",
  "Express": "express",
  "Supabase": "supabase",
  "MongoDB": "mongodb",
  "n8n": "n8n",
  "OpenAI": "openai",
  "11 Labs": "elevenlabs",
  "Stripe": "stripe",
  "Neon": "neon",
}

interface FeaturedProjectProps {
  project: typeof projects[0]
  index: number
}

function TechLogo({ tech }: { tech: string }) {
  const logoKey = techLogos[tech]
  if (!logoKey) return null

  return (
    <div className="flex flex-col items-center gap-1.5 group/tech">
      <div className="w-10 h-10 rounded-lg bg-white/80 backdrop-blur-sm border border-black/10 flex items-center justify-center p-2 transition-all duration-300 group-hover/tech:border-accent/50 group-hover/tech:shadow-[0_0_20px_rgba(232,50,26,0.15)]">
        <img
          src={`https://api.svgl.app/svg/${logoKey}`}
          alt={tech}
          className="w-full h-full object-contain"
        />
      </div>
      <span className="text-[8px] font-mono uppercase tracking-wider text-zinc-500">{tech}</span>
    </div>
  )
}

function FeaturedProjectCard({ project, index }: FeaturedProjectProps) {
  const isLarge = index === 0 // First featured project gets larger treatment

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative ${isLarge ? "md:col-span-2 md:row-span-2" : ""}`}
    >
      <div className="h-full bg-white border-[2.5px] border-black overflow-hidden relative">
        {/* Glassmorphism overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

        {/* Main content grid */}
        <div className={`h-full grid ${isLarge ? "grid-rows-[1.2fr_0.8fr]" : "grid-rows-[1fr_auto]"}`}>
          {/* Hero Image Section */}
          <div className="relative overflow-hidden">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-[1.05]"
            />
            {/* Featured badge */}
            <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1.5 text-[9px] font-mono font-bold tracking-widest uppercase z-20 flex items-center gap-1.5 border-[2px] border-black shadow-[2px_2px_0px_0px_#000]">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </div>
            {/* Category badge */}
            <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-2.5 py-1 text-[9px] font-mono font-bold tracking-widest uppercase z-20">
              {project.category}
            </div>
            {/* Hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Info Section */}
          <div className="p-5 border-t-[2.5px] border-black">
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className={`font-display font-black leading-none tracking-tight uppercase ${isLarge ? "text-2xl md:text-3xl" : "text-xl"}`}>
                {project.name}
              </h3>
              {project.url && (
                <Link
                  href={project.url}
                  target="_blank"
                  className="text-zinc-300 hover:text-accent transition-colors duration-200"
                >
                  <ArrowUpRight className={`flex-shrink-0 ${isLarge ? "w-6 h-6" : "w-5 h-5"}`} />
                </Link>
              )}
            </div>
            <p className="font-mono text-[12px] text-zinc-500 mb-4 leading-relaxed">
              {project.description}
            </p>

            {/* Tech Stack Row */}
            {project.techStack && (
              <div className="flex flex-wrap gap-3 mb-4">
                {project.techStack.map((tech) => (
                  <TechLogo key={tech} tech={tech} />
                ))}
              </div>
            )}

            {/* Problem Solved Box */}
            {project.problemSolved && (
              <div className="bg-zinc-50 border-l-[3px] border-accent p-3 relative overflow-hidden group/problem">
                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <p className="font-mono text-[11px] text-zinc-600 leading-relaxed">
                    <span className="text-black font-bold">Solved:</span> {project.problemSolved}
                  </p>
                </div>
                {/* Animated accent on hover */}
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
        </div>

        {/* Bottom progress bar */}
        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent group-hover:w-full transition-all duration-700 ease-out" style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }} />

        {/* Cinematic glow effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-accent/10" />
        </div>
      </div>
    </motion.div>
  )
}

export function FeaturedProjects() {
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <div className="border-b-[2.5px] border-black">
      {/* Section Header */}
      <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr] border-b-[2.5px] border-black">
        <div className="border-r-[2.5px] border-black p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-4 h-[2px] bg-accent" />
            <p className="font-mono text-[9px] tracking-[0.28em] text-zinc-400 uppercase">/003 — Featured</p>
          </div>
          <h2 className="font-display font-black text-3xl xl:text-4xl uppercase leading-[1.05] tracking-tight">
            Flagship<br />Projects<br /><span className="text-accent">Showcase</span>
          </h2>
        </div>
        <div className="flex items-end p-8 lg:p-12">
          <p className="font-mono text-[13px] text-zinc-600 leading-relaxed max-w-md">
            Three deeply-engineered products demonstrating full-stack architecture, AI integration, and modern UI craft.
          </p>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l-[2.5px] border-black">
        {featuredProjects.map((project, index) => (
          <div
            key={project.id}
            className={`border-r-[2.5px] border-b-[2.5px] border-black ${
              index === 0 ? "md:col-span-2 lg:col-span-2" : ""
            }`}
          >
            <FeaturedProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </div>
  )
}
