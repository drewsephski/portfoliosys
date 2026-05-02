import { Badge } from "@/components/ui/badge"
import { BrutalButton } from "@/components/brutal-button"
import { ArrowUpRight } from "lucide-react"
import { skills } from "@/lib/data"

export function AboutSection() {
  return (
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
              <Badge key={s} variant="outline" className="rounded-none border-zinc-200 text-zinc-500 font-mono text-[8px] tracking-widest uppercase px-2 py-1">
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
                <span className="absolute bottom-1 left-0 right-0 h-[3px] bg-accent/35" />
              </span>
              {" "}— not just functional.
            </p>
          </blockquote>

          <div className="space-y-5 max-w-2xl">
            <p className="font-mono text-[13px] text-zinc-600 leading-[1.9]">
              I&apos;m Drew — a developer who doesn&apos;t separate engineering from design. After shipping 20+
              products across AI, SaaS, gaming, and productivity, I&apos;ve learned one thing: the best
              interfaces aren&apos;t built, they&apos;re <strong className="text-black font-bold">orchestrated</strong>.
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
            <BrutalButton variant="outline" href="mailto:drewsepeczi@gmail.com" external={false} className="px-5 h-10 text-[10px]">
              Get in touch <ArrowUpRight className="w-3.5 h-3.5" />
            </BrutalButton>
          </div>
        </div>
      </div>
    </section>
  )
}
