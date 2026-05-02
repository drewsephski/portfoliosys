"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { projects, categories, getLogoUrl } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogHeader,
} from "@/components/ui/dialog";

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
  archived?: boolean;
}

interface ProjectModalProps {
  project: FeaturedProject | null;
  isOpen: boolean;
  onClose: () => void;
}

function TechLogo({ tech }: { tech: string }) {
  const logoUrl = getLogoUrl(tech);

  if (!logoUrl) {
    return (
      <div className="flex flex-col items-center gap-1 group/tech">
        <div className="w-8 h-8 bg-zinc-100 border border-black/10 flex items-center justify-center p-1.5 transition-all duration-300 group-hover/tech:border-accent/50">
          <span className="text-[8px] font-mono uppercase text-zinc-400">{tech.slice(0, 2)}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-1 group/tech" title={tech}>
      <div className="w-8 h-8 bg-white/80 backdrop-blur-sm border border-black/10 flex items-center justify-center p-1.5 transition-all duration-300 group-hover/tech:border-accent/50">
        <Image
          src={logoUrl}
          alt={tech}
          width={20}
          height={20}
          className="w-full h-full object-contain"
          loading="lazy"
          unoptimized
        />
      </div>
    </div>
  );
}

// Project Modal Component
function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border-[3px] border-black rounded-none shadow-[8px_8px_0px_0px_#e8321a] p-0 bg-white">
        {/* Image Header */}
        <div className="relative h-48 md:h-64 border-b-[3px] border-black">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="inline-block bg-accent text-white px-3 py-1 text-[10px] font-mono font-bold tracking-widest uppercase mb-2">
              {project.category}
            </div>
            <h2 className="font-display font-black text-2xl md:text-3xl text-white uppercase tracking-tight">
              {project.name}
            </h2>
          </div>
        </div>

        <div className="p-6">
          <DialogHeader className="text-left mb-4">
            <p className="font-mono text-[14px] text-zinc-900 leading-relaxed font-medium">
              {project.description}
            </p>
          </DialogHeader>

          {/* Impact Section */}
          {project.problemSolved && (
            <div className="bg-zinc-50 border-l-[4px] border-accent p-4 mb-6">
              <p className="font-mono text-[13px] text-zinc-900 leading-relaxed">
                <span className="text-accent font-black uppercase tracking-wider">Impact:</span> <span className="font-medium">{project.problemSolved}</span>
              </p>
            </div>
          )}

          {/* Tech Stack */}
          {project.techStack && (
            <div className="mb-6">
              <h4 className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-zinc-900 mb-3">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 bg-white border-[2px] border-black px-3 py-2 shadow-[2px_2px_0px_0px_#0a0a0a]"
                  >
                    {getLogoUrl(tech) ? (
                      <Image
                        src={getLogoUrl(tech)!}
                        alt={tech}
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain"
                        unoptimized
                      />
                    ) : (
                      <span className="w-4 h-4 bg-zinc-200 flex items-center justify-center text-[8px] font-mono">
                        {tech.slice(0, 2)}
                      </span>
                    )}
                    <span className="font-mono text-[11px] font-bold text-zinc-900">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Archived Badge */}
          {project.archived && (
            <div className="bg-zinc-800 text-white px-4 py-2 mb-4 inline-block">
              <span className="font-mono text-[10px] uppercase tracking-wider">Archived Project</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            {project.url && !project.archived && (
              <Link
                href={project.url}
                target="_blank"
                className="inline-flex items-center gap-2 bg-accent text-white px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.15em] border-[2px] border-black shadow-[3px_3px_0px_0px_#0a0a0a] hover:shadow-[4px_4px_0px_0px_#0a0a0a] hover:-translate-y-0.5 transition-all"
              >
                <span>View Live Site</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 bg-white text-black px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.15em] border-[2px] border-black shadow-[3px_3px_0px_0px_#0a0a0a] hover:shadow-[4px_4px_0px_0px_#0a0a0a] hover:-translate-y-0.5 transition-all"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Large Featured Bento Item
function FeaturedBentoItem({ project, onOpenModal }: { project: FeaturedProject; onOpenModal: (project: FeaturedProject) => void }) {
  return (
    <div 
      className="group relative h-full cursor-pointer" 
      onClick={() => onOpenModal(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpenModal(project)}
    >
      {/* Brutalist 3D shadow layers */}
      <div className="absolute inset-0 bg-accent translate-x-2 translate-y-2 transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3" />
      <div className="absolute inset-0 bg-white border-[2.5px] border-black translate-x-1 translate-y-1" />
      
      <div className="h-full bg-white border-[2.5px] border-black overflow-hidden relative flex flex-col transition-transform duration-300 group-hover:-translate-y-1">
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
            {project.url && !project.archived && (
              <Link
                href={project.url}
                target="_blank"
                className="text-zinc-300 hover:text-accent transition-colors duration-200"
                onClick={(e) => e.stopPropagation()}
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

          {/* Action Row */}
          <div className="flex items-center gap-3 mt-4">
            {project.url && !project.archived && (
              <Link
                href={project.url}
                target="_blank"
                className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.18em] hover:text-accent transition-colors duration-200 group/link"
                onClick={(e) => e.stopPropagation()}
              >
                <span>View Project</span>
                <div className="relative w-4 h-4 overflow-hidden">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-4 group-hover/link:-translate-y-4" />
                  <ArrowUpRight className="w-4 h-4 absolute top-0 left-0 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover/link:translate-x-0 group-hover/link:translate-y-0" />
                </div>
              </Link>
            )}
          </div>
        </div>

        {/* Accent corner on hover */}
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-t-accent border-l-[40px] border-l-transparent transition-all duration-300 opacity-0 group-hover:opacity-100" />
      </div>
    </div>
  );
}

// Standard Bento Item
function StandardBentoItem({ project, onOpenModal }: { project: FeaturedProject; onOpenModal: (project: FeaturedProject) => void }) {
  return (
    <div 
      className="group relative h-full cursor-pointer" 
      onClick={() => onOpenModal(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpenModal(project)}
    >
      {/* Brutalist 3D shadow layers */}
      <div className="absolute inset-0 bg-accent translate-x-1.5 translate-y-1.5 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5" />
      <div className="absolute inset-0 bg-white border-[2.5px] border-black translate-x-0.5 translate-y-0.5" />
      
      <div className="h-full bg-white border-[2.5px] border-black overflow-hidden relative flex flex-col transition-transform duration-300 group-hover:-translate-y-1">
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
            <div className="flex items-center gap-1">
              {project.url && !project.archived && (
                <Link
                  href={project.url}
                  target="_blank"
                  className="text-zinc-300 hover:text-accent transition-colors duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
                </Link>
              )}
            </div>
          </div>
          <p className="font-mono text-[11px] text-zinc-500 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Accent corner on hover */}
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[32px] border-t-accent border-l-[32px] border-l-transparent transition-all duration-300 opacity-0 group-hover:opacity-100" />
      </div>
    </div>
  );
}

export function ProjectsBento() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(5);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project: FeaturedProject) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };
  
  const allFeaturedProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);
  
  // Filter featured projects by active category (only show on "All" or matching category)
  const featuredProjects = activeFilter === "All"
    ? allFeaturedProjects
    : allFeaturedProjects.filter(p => p.category === activeFilter);
  
  const filteredProjects = activeFilter === "All" 
    ? otherProjects 
    : otherProjects.filter(p => p.category === activeFilter);
  
  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMoreProjects = visibleCount < filteredProjects.length;

  return (
    <section id="bento-work" className="border-b-[2.5px] border-black">
      {/* Section Header */}
      <div className="grid lg:grid-cols-[420px_1fr] xl:grid-cols-[480px_1fr] border-b-[2.5px] border-black">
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
                onClick={() => {
                setActiveFilter(cat);
                setVisibleCount(10);
              }}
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
          <div className="border-r-[2.5px] border-b-[2.5px] border-black md:col-span-1 md:row-span-2 p-4 bg-zinc-50/50">
            <FeaturedBentoItem project={featuredProjects[0]} onOpenModal={handleOpenModal} />
          </div>
        )}

        {/* Second Featured - Medium Tall */}
        {featuredProjects[1] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black md:col-span-1 md:row-span-2 p-4 bg-zinc-50/50">
            <FeaturedBentoItem project={featuredProjects[1]} onOpenModal={handleOpenModal} />
          </div>
        )}

        {/* Third Featured - Standard */}
        {featuredProjects[2] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black p-4 bg-zinc-50/50">
            <StandardBentoItem project={featuredProjects[2]} onOpenModal={handleOpenModal} />
          </div>
        )}

        {/* Fourth Featured - Standard */}
        {featuredProjects[3] && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black p-4 bg-zinc-50/50">
            <StandardBentoItem project={featuredProjects[3]} onOpenModal={handleOpenModal} />
          </div>
        )}

        {/* Regular Projects - Grid Items */}
        {visibleProjects.map((project, index) => {
          // Skip the last project since it will be displayed as featured
          const isLastRegularProject = index === visibleProjects.length - 1;
          if (isLastRegularProject) return null;
          
          return (
            <div 
              key={project.id} 
              className="border-r-[2.5px] border-b-[2.5px] border-black p-3 bg-white"
            >
              <StandardBentoItem project={project} onOpenModal={handleOpenModal} />
            </div>
          );
        })}
        
        {/* Additional Featured Card - Last Regular Project */}
        {visibleProjects.length > 0 && (
          <div className="border-r-[2.5px] border-b-[2.5px] border-black md:col-span-1 md:row-span-2 p-4 bg-zinc-50/50">
            <FeaturedBentoItem project={visibleProjects[visibleProjects.length - 1]} onOpenModal={handleOpenModal} />
          </div>
        )}
        
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Load More Section */}
      {hasMoreProjects && (
        <div className="border-t-[2.5px] border-black p-8 lg:p-12 bg-zinc-50/30">
          <div className="flex flex-col items-center gap-4">
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.18em]">
              Showing {visibleProjects.length} of {filteredProjects.length} projects
            </p>
            <button
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="group relative"
            >
              {/* Brutalist shadow layers */}
              <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 transition-transform duration-200 group-hover:translate-x-3 group-hover:translate-y-3" />
              <div className="absolute inset-0 bg-white border-[2.5px] border-black translate-x-1 translate-y-1" />
              
              <div className="relative bg-white border-[2.5px] border-black px-8 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-[-1px] flex items-center gap-3">
                <span>Load More</span>
                <div className="relative w-4 h-4 overflow-hidden">
                  <ArrowUpRight className="w-4 h-4 rotate-90 transition-transform duration-300 group-hover:translate-y-4" />
                  <ArrowUpRight className="w-4 h-4 rotate-90 absolute top-0 left-0 -translate-y-4 transition-transform duration-300 group-hover:translate-y-0" />
                </div>
              </div>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectsBento;
