"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const BouncyCardsFeatures = () => {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-16 md:py-24 text-slate-900 dark:text-white">
      <div className="relative z-10 mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:px-8">
        <h2 className="max-w-lg text-4xl font-bold md:text-5xl">
          Technical
          <span className="text-[#334cec]"> Stack</span>
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="whitespace-nowrap rounded-full bg-[#334cec] px-6 py-3 font-medium text-white shadow-lg shadow-[#334cec]/20 transition-all hover:bg-[#2939c7] hover:shadow-xl hover:shadow-[#334cec]/30"
        >
          View Resume
        </motion.button>
      </div>
      <div className="mb-4 grid grid-cols-12 gap-4">
        <BounceCard className="col-span-12 md:col-span-4">
          <CardTitle>LLM Integration</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg] shadow-lg shadow-slate-900/40">
            <LogoRow 
              logos={[
                "https://svgl.app/library/openai.svg",
                "https://svgl.app/library/claude-ai-icon.svg",
                "https://svgl.app/library/anthropic_black.svg",
                "https://svgl.app/library/groq.svg"
              ]}
            />
            <span className="block text-center font-semibold text-white mt-4">
              OpenAI, Claude, Custom Models
            </span>
          </div>
        </BounceCard>
        <BounceCard className="col-span-12 md:col-span-8">
          <CardTitle>React & Next.js</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-blue-900 to-blue-950 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg] shadow-lg shadow-blue-950/40">
            <LogoRow 
              logos={[
                "https://svgl.app/library/react_light.svg",
                "https://svgl.app/library/vercel.svg",
                "https://svgl.app/library/tailwindcss.svg",
                "https://svgl.app/library/framer.svg",
                "https://svgl.app/library/javascript.svg"
              ]}
            />
            <span className="block text-center font-semibold text-white mt-4">
              Full-stack web development
            </span>
          </div>
        </BounceCard>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <BounceCard className="col-span-12 md:col-span-8">
          <CardTitle>Backend Development</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-green-900 to-green-950 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg] shadow-lg shadow-green-950/40">
            <LogoRow 
              logos={[
                "https://svgl.app/library/nodejs.svg",
                "https://svgl.app/library/expressjs.svg",
                "https://svgl.app/library/postgresql.svg",
                "https://svgl.app/library/docker.svg"
              ]}
            />
            <span className="block text-center font-semibold text-white mt-4">
              APIs, Databases, DevOps
            </span>
          </div>
        </BounceCard>
        <BounceCard className="col-span-12 md:col-span-4">
          <CardTitle>TypeScript</CardTitle>
          <div className="absolute bottom-0 left-4 right-4 top-32 translate-y-8 rounded-t-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-4 transition-transform duration-[250ms] group-hover:translate-y-4 group-hover:rotate-[2deg] shadow-lg shadow-slate-950/40">
            <LogoRow 
              logos={[
                "https://svgl.app/library/typescript.svg",
                "https://svgl.app/library/zod.svg",
                "https://svgl.app/library/prisma.svg"
              ]}
            />
            <span className="block text-center font-semibold text-white mt-4">
              Type-safe development
            </span>
          </div>
        </BounceCard>
      </div>
    </section>
  );
};

const BounceCard = ({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) => {
  return (
    <motion.div
      whileHover={{ scale: 0.97, rotate: "-1deg" }}
      className={cn(
        "group relative min-h-[300px] cursor-pointer overflow-hidden rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg dark:border-slate-700/50 dark:bg-slate-900",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

const LogoRow = ({ logos }: { logos: string[] }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center items-center">
      {logos.map((logo, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="relative w-8 h-8 md:w-10 md:h-10"
        >
          <Image
            src={logo}
            alt={`Logo ${index}`}
            fill
            className="object-contain"
            unoptimized
          />
        </motion.div>
      ))}
    </div>
  );
};

const CardTitle = ({ children }: { children: ReactNode }) => {
  return (
    <h3 className="mx-auto text-center text-3xl font-bold text-slate-900 dark:text-white">{children}</h3>
  );
};