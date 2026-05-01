"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Reusable BentoItem for the Brutalist theme.
interface BentoItemProps {
  className?: string;
  children: React.ReactNode;
}

export const BentoItem = ({ className = "", children }: BentoItemProps) => {
  return (
    <div className={`bento-item ${className}`}>
      <div className="content-wrapper h-full">
        {children}
      </div>
    </div>
  );
};

// Project Bento Card with image support
interface ProjectBentoItemProps {
  project: {
    id: number;
    name: string;
    category: string;
    image: string;
    description: string;
    url?: string;
  };
  className?: string;
}

export const ProjectBentoItem = ({ 
  project, 
  className = "" 
}: ProjectBentoItemProps) => {
  return (
    <BentoItem className={className}>
      <div className="h-full flex flex-col group relative overflow-hidden bg-white border-[2.5px] border-black">
        {/* Image Section */}
        <div className="relative overflow-hidden flex-1 min-h-0">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.05] transition-all duration-700 ease-out"
          />
          {/* Category Badge */}
          <div className="absolute top-4 left-4 bg-black text-white px-2.5 py-1 text-[9px] font-mono font-bold tracking-widest uppercase z-20">
            {project.category}
          </div>
          {/* Hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content Section */}
        <div className="p-5 border-t-[2.5px] border-black relative">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-display font-black text-xl leading-none tracking-tight uppercase group-hover:text-accent transition-colors duration-300">
              {project.name}
            </h3>
            {project.url && (
              <Link
                href={project.url}
                target="_blank"
                className="text-zinc-300 hover:text-accent transition-colors duration-200 flex-shrink-0"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            )}
          </div>
          <p className="font-mono text-[12px] text-zinc-500 leading-relaxed">
            {project.description}
          </p>
          
          {/* View Project Link */}
          {project.url && (
            <Link
              href={project.url}
              target="_blank"
              className="inline-flex items-center gap-1.5 mt-3 text-[10px] font-mono font-bold uppercase tracking-[0.18em] hover:text-accent transition-colors duration-200 group/link"
            >
              <span className="relative">
                View Project
                <span className="absolute -bottom-px left-0 w-0 h-px bg-accent group-hover/link:w-full transition-all duration-300" />
              </span>
              <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-px group-hover/link:-translate-y-px transition-transform" />
            </Link>
          )}
        </div>

        {/* Bottom accent bar */}
        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent group-hover:w-full transition-all duration-700 ease-out" />
      </div>
    </BentoItem>
  );
};

export default BentoItem;
