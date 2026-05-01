import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { stats } from "@/lib/data"

export function StatsSection() {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef as React.RefObject<Element>)

  return (
    <div ref={statsRef} className="border-b-[2.5px] border-black grid grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`relative flex flex-col items-center justify-center py-10 px-8 text-center overflow-hidden group ${i < 3 ? "border-r-[2.5px] border-black" : ""}`}
        >
          <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-400" style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }} />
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
        </div>
      ))}
    </div>
  )
}
