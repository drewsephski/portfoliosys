import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"
import { projects } from "@/lib/data"

interface ProjectCardProps {
  project: typeof projects[0]
  index: number
  isFeatured?: boolean
}

export function ProjectCard({ project, index, isFeatured = false }: ProjectCardProps) {
  return (
    <div
      className={`project-card group relative bg-white overflow-hidden ${
        isFeatured ? "featured-project" : ""
      }`}
      style={{ animationDelay: `${index * 55}ms` }}
    >
      <div className="relative overflow-hidden" style={{ paddingBottom: isFeatured ? "52%" : "62%" }}>
        <Image
          src={project.image}
          alt={project.name}
          fill
          className={`object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ${
            isFeatured ? "group-hover:scale-[1.03]" : "group-hover:scale-[1.04]"
          }`}
        />
        {/* Featured badge */}
        {isFeatured && (
          <div className="absolute top-3 left-3 bg-accent text-white px-2.5 py-1 text-[9px] font-mono font-bold tracking-widest uppercase z-10 flex items-center gap-1.5 border-[2px] border-black shadow-[2px_2px_0px_0px_#000]">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </div>
        )}
        <div className={`absolute top-3 ${isFeatured ? 'left-24' : 'left-3'} bg-black text-white px-2.5 py-1 text-[9px] font-mono font-bold tracking-widest uppercase z-10 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250`}>
          {project.category}
        </div>
        <div className="absolute bottom-3 right-3 font-mono text-[10px] text-white z-10 bg-black px-1.5 py-0.5 tracking-widest opacity-60">
          {String(index + 1).padStart(2, "0")}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      </div>

      <div className={`border-t-[2.5px] border-black ${isFeatured ? 'p-6' : 'p-5'}`}>
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h3 className={`font-display font-black leading-none tracking-tight uppercase ${
            isFeatured ? 'text-2xl' : 'text-xl'
          }`}>
            {project.name}
          </h3>
          {project.url && (
            <ArrowUpRight className={`text-zinc-200 group-hover:text-accent transition-colors duration-200 flex-shrink-0 mt-0.5 ${
              isFeatured ? 'w-6 h-6' : 'w-5 h-5'
            }`} />
          )}
        </div>
        <p className={`font-mono text-zinc-500 mb-5 leading-relaxed ${
          isFeatured ? 'text-[13px]' : 'text-[12px]'
        }`}>{project.description}</p>
        {project.url ? (
          <Link
            href={project.url}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.18em] hover:text-accent transition-colors duration-200 group/l"
          >
            <span className="relative">
              View Project
              <span className="absolute -bottom-px left-0 w-0 h-px bg-accent group-hover/l:w-full transition-all duration-300" />
            </span>
            <ArrowUpRight className="w-3 h-3 group-hover/l:translate-x-px group-hover/l:-translate-y-px transition-transform" />
          </Link>
        ) : (
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-300">Coming Soon</span>
        )}
      </div>

      {/* Progress bar with gradient for featured projects */}
      <div 
        className={`absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ${
          isFeatured ? 'bg-gradient-to-r from-accent to-accent-secondary' : 'bg-accent'
        }`} 
        style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }} 
      />
      
      {/* Secondary accent line for featured projects */}
      {isFeatured && (
        <div className="absolute bottom-0 right-0 h-[6px] w-0 group-hover:w-24 bg-accent-secondary/30 transition-all duration-700 delay-100" />
      )}
    </div>
  )
}
