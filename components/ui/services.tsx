"use client";

import gsap from "gsap";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    color: "#000000",
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    title: "Full-Stack Development",
    description: "React, Next.js, Node.js, PostgreSQL",
  },
  {
    color: "#1a1a1a",
    src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    title: "AI Integration",
    description: "LLM APIs, Agentic Systems, Automation",
  },
  {
    color: "#262626",
    src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    title: "UI/UX Design",
    description: "Figma, Design Systems, Prototyping",
  },
  {
    color: "#333333",
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    title: "Product Strategy",
    description: "MVP Development, Feature Planning",
  },
];

const scaleAnimation = {
  closed: {
    scale: 0,
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] as const },
    x: "-50%",
    y: "-50%",
  },
  enter: {
    scale: 1,
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
    x: "-50%",
    y: "-50%",
  },
  initial: { scale: 0, x: "-50%", y: "-50%" },
};

export default function Services() {
  const [modal, setModal] = useState({ active: false, index: 0 });

  return (
    <section className="py-16 bg-white border-b border-black" id="services">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">/002 — SERVICES</p>
            <div className="w-8 h-px bg-accent" />
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tight uppercase">
              What I <span className="text-accent">Do</span>
            </h2>
          </div>
          <p className="max-w-md font-mono text-sm text-neutral-500 leading-relaxed">
            From concept to deployment, I deliver complete solutions that are fast, 
            reliable, and built to scale.
          </p>
        </div>
        
        <div className="relative">
          <div className="flex flex-col w-full">
            {services.map((service, index) => (
              <ServiceRow
                index={index}
                key={service.title}
                setModal={setModal}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
          <Modal modal={modal} services={services} />
        </div>
      </div>
    </section>
  );
}

function ServiceRow({ index, title, description, setModal }: { 
  index: number; 
  title: string; 
  description: string;
  setModal: (modal: { active: boolean; index: number }) => void;
}) {
  return (
    <div
      className="group flex w-full cursor-pointer items-center justify-between border-t border-black py-8 lg:py-10 transition-all duration-200 last:border-b hover:opacity-60"
      onMouseEnter={() => setModal({ active: true, index })}
      onMouseLeave={() => setModal({ active: false, index })}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
        <span className="font-mono text-[10px] text-zinc-400 tracking-widest">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl uppercase transition-all duration-300 group-hover:translate-x-3">
          {title}
        </h3>
      </div>
      <p className="font-mono text-xs text-zinc-400 uppercase tracking-widest hidden sm:block transition-all duration-300 group-hover:translate-x-3">
        {description}
      </p>
    </div>
  );
}

function Modal({ modal, services }: { 
  modal: { active: boolean; index: number }; 
  services: typeof import("./services").default.arguments;
}) {
  const { active, index } = modal;
  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalContainer.current || !cursor.current || !cursorLabel.current) return;
    
    // Move Container
    const xMoveContainer = gsap.quickTo(modalContainer.current, "left", {
      duration: 0.8,
      ease: "power3",
    });
    const yMoveContainer = gsap.quickTo(modalContainer.current, "top", {
      duration: 0.8,
      ease: "power3",
    });
    // Move cursor
    const xMoveCursor = gsap.quickTo(cursor.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    const yMoveCursor = gsap.quickTo(cursor.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    // Move cursor label
    const xMoveCursorLabel = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    const yMoveCursorLabel = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.45,
      ease: "power3",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const { pageX, pageY } = e;
      xMoveContainer(pageX);
      yMoveContainer(pageY);
      xMoveCursor(pageX);
      yMoveCursor(pageY);
      xMoveCursorLabel(pageX);
      yMoveCursorLabel(pageY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed flex h-64 w-80 sm:h-72 sm:w-96 items-center justify-center overflow-hidden bg-white z-50 shadow-2xl"
        initial="initial"
        ref={modalContainer}
        variants={scaleAnimation}
      >
        <div
          className="absolute h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ top: `${index * -100}%` }}
        >
          {services.map((service: typeof services[0]) => (
            <div
              className="flex h-full w-full items-center justify-center relative"
              key={service.title}
              style={{ backgroundColor: service.color }}
            >
              <Image
                alt={service.title}
                className="h-full w-full object-cover"
                height={400}
                src={service.src}
                width={600}
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed z-[60] flex h-20 w-20 items-center justify-center rounded-full bg-accent font-light text-sm text-white"
        initial="initial"
        ref={cursor}
        variants={scaleAnimation}
      />
      <motion.div
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed z-[60] flex h-20 w-20 items-center justify-center rounded-full bg-transparent font-light text-sm text-white"
        initial="initial"
        ref={cursorLabel}
        variants={scaleAnimation}
      >
        View
      </motion.div>
    </>
  );
}
