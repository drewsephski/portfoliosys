import Link from "next/link"
import { BrutalButton } from "@/components/brutal-button"
import { ArrowUpRight, ArrowRight } from "lucide-react"

export function ContactSection() {
  return (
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
              { label: "Email",     value: "drewsepeczi@gmail.com",   href: "mailto:drewsepeczi@gmail.com",              ext: false },
              { label: "GitHub",    value: "@drewsephski",        href: "https://github.com/drewsephski",       ext: true  },
              { label: "Instagram", value: "@drew.sepeczi",       href: "https://instagram.com/drew.sepeczi",   ext: true  },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.ext ? "_blank" : undefined}
                className="flex items-center justify-between p-5 border-[2.5px] border-black hover:bg-black hover:text-white transition-all duration-180 group hover:shadow-[4px_4px_0px_0px_#e8321a] hover:-translate-x-[2px] hover:-translate-y-[2px]"
              >
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 mb-0.5 group-hover:text-white/40">{item.label}</p>
                  <p className="font-display font-bold text-base uppercase tracking-tight">{item.value}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            ))}
          </div>

          <BrutalButton variant="primary" href="mailto:drewsepeczi@gmail.com" external={false} className="px-10 h-14 text-[13px]">
            Start a Project
            <ArrowRight className="w-5 h-5" />
          </BrutalButton>
        </div>
      </div>
    </section>
  )
}
