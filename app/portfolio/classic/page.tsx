"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { ScrollNavigationMenu } from "@/components/ui/scroll-navigation-menu"
import { BrutalButton } from "@/components/brutal-button"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import Hero from "@/components/hero"
import { ProjectsBento } from "@/components/projects-bento"

// ─── Data ─────────────────────────────────────────────────────────────────────
const stats = [
  { value: "20+", label: "Products Shipped",  sub: "across AI, SaaS & design" },
  { value: "5",   label: "Tech Stacks",        sub: "React · Node · Postgres · more" },
  { value: "3",   label: "Years Building",     sub: "full-stack, end to end" },
  { value: "∞",   label: "Problems Solved",    sub: "and counting" },
]

const skills = ["REACT", "NEXT.JS", "TYPESCRIPT", "AI/ML", "NODE.JS", "POSTGRESQL", "TAILWIND", "FIGMA"]

// ─── useInView ────────────────────────────────────────────────────────────────
function useInView(ref: React.RefObject<Element>, threshold = 0.1) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect() }
    }, { threshold })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, threshold])
  return inView
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ClassicPortfolio() {
  const [mounted, setMounted]           = useState(false)
  const statsRef                        = useRef<HTMLDivElement>(null)
  const statsInView                     = useInView(statsRef as React.RefObject<Element>)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Back to home */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-black text-white font-mono text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors"
        >
          <ArrowUpRight className="w-4 h-4 rotate-[270deg]" />
          Back
        </Link>
      </div>

      <ScrollNavigationMenu />

      <Hero />

      {/* ═════════════════════════════════════════════════════════════════════
          BENTO PROJECTS GRID
      ═════════════════════════════════════════════════════════════════════ */}
      <ProjectsBento />

      {/* ═════════════════════════════════════════════════════════════════════
          ABOUT
      ═════════════════════════════════════════════════════════════════════ */}
      <section id="about" className="border-b-[2.5px] border-black">
        <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr]">
          <div className="border-r-[2.5px] border-black p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-4 h-[2px] bg-accent" />
              <p className="font-mono text-[9px] tracking-[0.28em] text-zinc-400 uppercase">/002 — About</p>
            </div>
            <h2 className="font-display font-black text-3xl xl:text-4xl uppercase leading-[1.05] tracking-tight">
              The Person<br />Behind<br /><span className="text-accent">the Pixels</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <Badge 
                  key={s} 
                  variant="outline" 
                  className="rounded-none border-zinc-200 text-zinc-500 font-mono text-[8px] tracking-widest uppercase px-2 py-1 hover:border-accent hover:text-accent transition-colors duration-200"
                >
                  {s}
                </Badge>
              ))}
            </div>
          </div>

          <div className="p-8 lg:p-12 lg:pl-16">
            <blockquote className="relative mb-12 pl-5 border-l-[3px] border-accent">
              <p className="font-display font-black text-2xl xl:text-3xl leading-tight tracking-tight text-black max-w-2xl">
                Great software should feel{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">inevitable</span>
                  <span className="absolute bottom-1 left-0 right-0 h-[3px] bg-accent/40" />
                </span>
                {" "}— not just functional.
              </p>
            </blockquote>

            <div className="space-y-5 max-w-2xl">
              <p className="font-mono text-[13px] text-zinc-600 leading-[1.9]">
                I&apos;m Drew — a developer who doesn&apos;t separate engineering from design. After shipping 20+
                products across AI, SaaS, gaming, and productivity, I&apos;ve learned one thing: the best
                interfaces aren&apos;t built, they&apos;re <strong className="text-black font-bold relative inline-block">
                  orchestrated
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent/30" />
                </strong>.
              </p>
              <p className="font-mono text-[13px] text-zinc-600 leading-[1.9]">
                My sweet spot is agentic systems — the kind that anticipate user intent, adapt in real-time,
                and actually deliver. From AI-powered design critique tools to voice-first workspaces, I turn
                complex ideas into experiences people reach for by habit.
              </p>
              <p className="font-mono text-[13px] text-zinc-600 leading-[1.9]">
                Fast without being sloppy. Opinionated without being rigid. Every project gets the same
                obsessive attention to craft — whether it&apos;s a tight SaaS MVP or a full AI-integrated product experience.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t-[2.5px] border-black flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                Open to full-time, freelance &amp; collaboration
              </p>
              <BrutalButton variant="outline" href="mailto:drew@example.com" external={false} className="px-5 h-10 text-[10px]">
                Get in touch <ArrowUpRight className="w-3.5 h-3.5" />
              </BrutalButton>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats bar ───────────────────────────────────────────────────────── */}
      <div ref={statsRef} className="border-b-[2.5px] border-black grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`relative flex flex-col items-center justify-center py-10 px-8 text-center overflow-hidden group ${i < 3 ? "border-r-[2.5px] border-black" : ""}`}
          >
            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }} />
            <span
              className="relative z-10 font-display font-black text-5xl xl:text-6xl leading-none tracking-tight group-hover:text-white transition-colors duration-300"
              style={{
                transition: `opacity 0.6s ease ${i * 90}ms, transform 0.6s ease ${i * 90}ms, color 0.3s`,
                opacity: statsInView ? 1 : 0,
                transform: statsInView ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {s.value}
            </span>
            <span className="relative z-10 font-mono text-[9px] text-zinc-400 uppercase tracking-[0.22em] mt-2 group-hover:text-white/50 transition-colors duration-300">
              {s.label}
            </span>
            {/* Hover accent line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent group-hover:w-12 transition-all duration-500 ease-out" />
          </div>
        ))}
      </div>

      {/* ═════════════════════════════════════════════════════════════════════
          CONTACT
      ═════════════════════════════════════════════════════════════════════ */}
      <section id="contact">
        <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr]">
          <div className="border-r-[2.5px] border-black p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-4 h-[2px] bg-accent" />
              <p className="font-mono text-[9px] tracking-[0.28em] text-zinc-400 uppercase">/004 — Contact</p>
            </div>
            <h2 className="font-display font-black text-3xl xl:text-4xl uppercase leading-[1.05] tracking-tight">
              Let&apos;s Build<br />Something<br /><span className="text-accent">Great</span>
            </h2>
          </div>

          <div className="p-8 lg:p-12 lg:pl-16">
            <p className="font-mono text-[13px] text-zinc-600 leading-[1.9] max-w-xl mb-10">
              Have a sharp idea that needs a developer who gives a damn about detail?
              I move fast, communicate clearly, and don&apos;t ship garbage. Let&apos;s talk.
            </p>

            <div className="space-y-3 max-w-md mb-10">
              {[
                { label: "Email",     value: "drew@example.com",   href: "mailto:drew@example.com",              ext: false },
                { label: "GitHub",    value: "@drewsephski",        href: "https://github.com/drewsephski",       ext: true  },
                { label: "Instagram", value: "@drew.sepeczi",       href: "https://instagram.com/drew.sepeczi",   ext: true  },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.ext ? "_blank" : undefined}
                  className="relative flex items-center justify-between p-5 border-[2.5px] border-black hover:bg-black hover:text-white transition-all duration-200 group hover:shadow-[4px_4px_0px_0px_#e8321a] hover:-translate-x-[2px] hover:-translate-y-[2px] overflow-hidden"
                >
                  <div className="relative z-10">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 mb-0.5 group-hover:text-white/40">{item.label}</p>
                    <p className="font-display font-bold text-base uppercase tracking-tight">{item.value}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  {/* Hover accent background */}
                  <span className="absolute inset-0 bg-accent/10 translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                </Link>
              ))}
            </div>

            <BrutalButton variant="primary" href="mailto:drew@example.com" external={false} className="px-10 h-14 text-[13px]">
              Start a Project
              <ArrowRight className="w-5 h-5" />
            </BrutalButton>
          </div>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────────────────────── */}
      <footer className="border-t-[2.5px] border-black bg-black text-white">
        <div className="px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[9px] text-white/30 uppercase tracking-widest">
            © {new Date().getFullYear()} Drew Sepeczi — Built with Next.js &amp; shadcn/ui
          </p>
          <div className="flex items-center gap-5">
            <Link href="https://github.com/drewsephski" target="_blank" className="text-white/30 hover:text-accent transition-colors duration-200 group">
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </Link>
            <Link href="https://instagram.com/drew.sepeczi" target="_blank" className="text-white/30 hover:text-accent transition-colors duration-200 group">
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
