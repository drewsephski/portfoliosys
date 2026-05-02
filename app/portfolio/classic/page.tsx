"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ArrowRight, Zap, Target, Code2 } from "lucide-react"
import { Badge, Card } from "@/components/retroui"
import { ProjectsBento } from "@/components/projects-bento"

// ─── Data ─────────────────────────────────────────────────────────────────────
const stats = [
  { value: "20+", label: "Products", sub: "Shipped", icon: Zap },
  { value: "5",   label: "Stacks",   sub: "Mastered", icon: Code2 },
  { value: "3",   label: "Years",    sub: "Building", icon: Target },
]

const skills = [
  "REACT", "NEXT.JS", "TYPESCRIPT", "AI/ML", "NODE.JS",
  "POSTGRESQL", "TAILWIND", "PYTHON", "SUPABASE", "FRAMER",
]

const contactLinks = [
  { label: "Email",     value: "drewsepeczi@gmail.com",       href: "mailto:drewsepeczi@gmail.com" },
  { label: "GitHub",    value: "@drewsephski",            href: "https://github.com/drewsephski" },
  { label: "Instagram", value: "@drew.sepeczi",           href: "https://instagram.com/drew.sepeczi" },
]

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="min-h-screen flex flex-col border-b-[2.5px] border-black" id="home">
      <div className="flex-1 grid lg:grid-cols-[1.5fr_1fr]">

        {/* ── Left column ──────────────────────────────────────────────────── */}
        <div className="flex flex-col justify-between p-8 lg:p-12 xl:p-16 border-r-[2.5px] border-black relative overflow-hidden">

          {/* Diagonal background stripe — decorative brutalist element */}
          <div
            className="absolute inset-0 pointer-events-none z-0 opacity-[0.03]"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, #0a0a0a 0px, #0a0a0a 2px, transparent 2px, transparent 24px)",
            }}
          />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-5 h-[2px] bg-accent" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase">Portfolio — 2025</span>
            </div>
            <div className="flex items-center gap-2 border-[2px] border-black px-3 py-1.5 bg-white shadow-[3px_3px_0px_0px_#0a0a0a]">
              <span className="w-2 h-2 bg-green-500 block" />
              <span className="font-mono text-[10px] tracking-wider uppercase font-bold">Available</span>
            </div>
          </div>

          {/* Name block */}
          <div className="relative z-10 py-8 lg:py-12">
            {/* DREW — with glitch */}
            <div className="relative overflow-visible">
              <h1
                className="glitch-parent font-display font-black uppercase tracking-tight leading-[0.88] text-black"
                style={{ fontSize: "clamp(3.8rem, 9vw, 8rem)" }}
                data-text="DREW"
              >
                DREW
              </h1>
            </div>

            {/* SEPECZI — accent fill */}
            <div className="relative">
              <h1
                className="font-display font-black uppercase tracking-tight leading-[0.88]"
                style={{
                  fontSize: "clamp(3.8rem, 9vw, 8rem)",
                  WebkitTextStroke: "3px #FF2D00",
                  color: "transparent",
                }}
              >
                SEPECZI
              </h1>
            </div>

            {/* Thick underline + role tag */}
            <div className="mt-5 flex items-center gap-4">
              <div className="h-[4px] w-28 bg-black" />
              <div className="bg-black text-white px-3 py-1">
                <span className="font-mono text-[9px] font-bold tracking-[0.22em] uppercase">
                  Dev &amp; Designer
                </span>
              </div>
              <div className="h-[4px] flex-1 bg-[#FF2D00]" />
            </div>
          </div>

          {/* Bio + CTAs */}
          <div className="relative z-10 space-y-7 max-w-lg">
            <p className="font-mono text-sm text-zinc-600 leading-relaxed border-l-[3px] border-[#FF2D00] pl-4">
              Developer &amp; designer building agentic systems — the kind that think, adapt, and ship. 20+ products across AI, SaaS, and productivity.
            </p>

            {/* CTA buttons — proper brutalist */}
            <div className="flex flex-wrap gap-4">
              <button
                className="btn-brutal btn-brutal-primary"
                onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              >
                View My Work
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                className="btn-brutal btn-brutal-yellow"
                onClick={() => window.open("https://github.com/drewsephski", "_blank")}
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                className="btn-brutal btn-brutal-secondary"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Hire Me
              </button>
            </div>

            <Link
              href="mailto:drewsepeczi@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-[#FF2D00] transition-colors duration-150 group"
            >
              <span className="w-3 h-[1.5px] bg-current transition-all duration-150 group-hover:w-5" />
              drewsepeczi@gmail.com
            </Link>
          </div>
        </div>

        {/* ── Right column ─────────────────────────────────────────────────── */}
        <div className="flex flex-col">

          {/* Photo */}
          <div className="flex-1 p-8 lg:p-12 border-b-[2.5px] border-black bg-zinc-50 flex items-center justify-center min-h-[380px] relative">

            {/* HIRE ME stamp — rotated brutalist badge */}
            <div className="absolute top-6 right-6 z-20 stamp-animate">
              <div
                className="w-[90px] h-[90px] border-[3px] border-[#FF2D00] flex items-center justify-center"
                style={{ transform: "rotate(-8deg)" }}
              >
                <div
                  className="w-[78px] h-[78px] border-[2px] border-[#FF2D00] flex items-center justify-center"
                >
                  <span
                    className="font-display font-black text-[#FF2D00] text-[11px] tracking-[0.12em] uppercase text-center leading-tight"
                  >
                    OPEN<br />TO<br />WORK
                  </span>
                </div>
              </div>
            </div>

            {/* Photo card */}
            <div className="relative w-full max-w-sm group">
              <div className="absolute inset-0 bg-[#FF2D00] translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-5 group-hover:translate-y-5" />
              <div className="absolute inset-0 bg-white border-[2.5px] border-black translate-x-2 translate-y-2" />
              <div className="relative border-[2.5px] border-black overflow-hidden aspect-[4/5] bg-white">
                <Image
                  src="/me/me.jpg"
                  alt="Drew Sepeczi"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                {/* Caption bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-black px-4 py-2.5 border-t-[2.5px] border-[#FF2D00] flex items-center justify-between">
                  <p className="font-mono text-[10px] text-white/70 uppercase tracking-wider">Drew Sepeczi</p>
                  <p className="font-mono text-[10px] text-[#FF2D00] uppercase tracking-wider">Developer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-3">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={[
                  "p-5 lg:p-6 border-black group cursor-default",
                  i < 2 ? "border-r-[2.5px]" : "",
                  "hover:bg-black transition-colors duration-150",
                ].join(" ")}
              >
                <stat.icon className="w-4 h-4 text-[#FF2D00] mb-3 group-hover:text-[#FFE500] transition-colors duration-150" />
                <div className="font-display font-black text-2xl lg:text-3xl text-black group-hover:text-white transition-colors duration-150">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mt-1 group-hover:text-zinc-400 transition-colors duration-150">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Skills marquee strip ──────────────────────────────────────────── */}
      <div className="border-t-[2.5px] border-black bg-black py-3 overflow-hidden">
        <div className="flex gap-0 marquee-track">
          {[...skills, ...skills].map((skill, i) => (
            <div key={i} className="flex items-center gap-0 whitespace-nowrap">
              <span className="font-mono text-[10px] text-white/50 uppercase tracking-[0.22em] px-6">
                {skill}
              </span>
              <span className="text-[#FF2D00] text-[10px] font-bold">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ClassicPortfolio() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Noise texture */}
      <div className="noise-overlay" />

      {/* Back nav */}
      <div className="fixed top-6 left-6 z-50">
        <Link href="/">
          <button className="btn-brutal btn-brutal-secondary" style={{ padding: "0.5rem 1rem", fontSize: "0.65rem" }}>
            ← Back
          </button>
        </Link>
      </div>

      <Hero />

      {/* ── Work ───────────────────────────────────────────────────────────── */}
      <section id="work">
        <ProjectsBento />
      </section>

      {/* ── About ──────────────────────────────────────────────────────────── */}
      <section id="about" className="border-b-[2.5px] border-black">
        <div className="grid lg:grid-cols-[420px_1fr]">
          <div className="border-r-[2.5px] border-black p-8 lg:p-12 bg-zinc-50">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-[2px] bg-[#FF2D00]" />
              <p className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">About</p>
            </div>
            <h2 className="font-display font-black text-3xl uppercase leading-none tracking-tight">
              Developer &amp;<br />Designer
            </h2>

            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="font-mono text-[9px] tracking-wider uppercase border-[2px] border-black px-2.5 py-1 bg-white hover:bg-black hover:text-white hover:border-black transition-all duration-120 cursor-default shadow-[2px_2px_0px_0px_#0a0a0a] hover:shadow-[2px_2px_0px_0px_#FF2D00]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-8 lg:p-12">
            {/* Pull quote */}
            <div className="border-[2.5px] border-black p-6 mb-8 relative bg-white shadow-[6px_6px_0px_0px_#FF2D00]">
              <div className="absolute -top-3 left-5 bg-[#FF2D00] px-2 py-0.5">
                <span className="font-mono text-[9px] font-bold text-white uppercase tracking-widest">Approach</span>
              </div>
              <p className="font-display font-bold text-xl lg:text-2xl leading-tight">
                Great software should feel <span className="text-[#FF2D00]">inevitable</span> — not just functional.
              </p>
            </div>

            <div className="space-y-4 max-w-2xl font-mono text-sm text-zinc-600 leading-relaxed">
              <p>
                I&apos;m Drew — a developer who doesn&apos;t separate engineering from design.
                After shipping 20+ products across AI, SaaS, and productivity, I&apos;ve learned
                that the best interfaces aren&apos;t built, they&apos;re{" "}
                <strong className="text-black">orchestrated</strong>.
              </p>
              <p>
                My focus is agentic systems that anticipate intent and adapt in real-time.
                From AI design tools to voice-first workspaces, I turn complex ideas into
                experiences people reach for by habit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────────────────────── */}
      <section id="contact" className="border-b-[2.5px] border-black">
        <div className="grid lg:grid-cols-[480px_1fr]">

          {/* Left label */}
          <div className="border-r-[2.5px] border-black p-8 lg:p-12 bg-black text-white relative overflow-hidden">
            {/* diagonal stripe */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.06]"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg, #ffffff 0px, #ffffff 2px, transparent 2px, transparent 20px)",
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-[2px] bg-[#FF2D00]" />
                <p className="font-mono text-[10px] tracking-widest text-white/40 uppercase">Contact</p>
              </div>
              <h2 className="font-display font-black text-4xl uppercase leading-none tracking-tight text-white">
                Let&apos;s<br />
                <span style={{ WebkitTextStroke: "2px #FF2D00", color: "transparent" }}>
                  Build
                </span>
                <br />Something.
              </h2>
            </div>
          </div>

          {/* Right content */}
          <div className="p-8 lg:p-12">
            <p className="font-mono text-sm text-zinc-600 leading-relaxed max-w-md mb-8 border-l-[3px] border-[#FFE500] pl-4">
              Have an idea that needs a developer who cares about detail?
              I move fast and don&apos;t ship garbage. Let&apos;s talk.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mb-10">
              {contactLinks.map((link) => (
                <Link key={link.label} href={link.href} target={link.label !== "Email" ? "_blank" : undefined}>
                  <div className="border-[2.5px] border-black p-4 bg-white shadow-[4px_4px_0px_0px_#0a0a0a] hover:shadow-[4px_4px_0px_0px_#FF2D00] hover:-translate-y-1 hover:bg-black hover:text-white transition-all duration-120 group">
                    <p className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider group-hover:text-zinc-500">
                      {link.label}
                    </p>
                    <p className="font-mono text-sm font-bold mt-2 group-hover:text-white">
                      {link.value}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <a href="mailto:drewsepeczi@gmail.com">
              <button className="btn-brutal btn-brutal-primary" style={{ fontSize: "0.7rem", padding: "0.875rem 2rem" }}>
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="bg-black text-white border-t-[3px] border-[#FF2D00]">
        <div className="px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">
            © {new Date().getFullYear()} Drew Sepeczi — Built with intent
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="https://github.com/drewsephski"
              target="_blank"
              className="font-mono text-[10px] text-white/40 hover:text-[#FF2D00] uppercase tracking-wider transition-colors duration-150"
            >
              GitHub
            </Link>
            <Link
              href="https://instagram.com/drew.sepeczi"
              target="_blank"
              className="font-mono text-[10px] text-white/40 hover:text-[#FF2D00] uppercase tracking-wider transition-colors duration-150"
            >
              Instagram
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}