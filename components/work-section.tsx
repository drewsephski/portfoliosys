import { useState } from "react"
import { ProjectCard } from "@/components/project-card"
import { projects, categories } from "@/lib/data"

export function WorkSection() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered = activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter)

  return (
    <section id="work" className="border-b-[2.5px] border-black">
      <div className="grid lg:grid-cols-[280px_1fr] xl:grid-cols-[340px_1fr] border-b-[2.5px] border-black">
        <div className="border-r-[2.5px] border-black p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-4 h-[2px] bg-accent" />
            <p className="font-mono text-[9px] tracking-[0.28em] text-zinc-400 uppercase">/003 — Selected Work</p>
          </div>
          <h2 className="font-display font-black text-3xl xl:text-4xl uppercase leading-[1.05] tracking-tight">
            Projects<br />That<br /><span className="text-accent">Shipped</span>
          </h2>
        </div>
        <div className="flex items-end p-8 lg:p-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={[
                  "px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] border-[2px] transition-all duration-120",
                  activeFilter === cat
                    ? "bg-black text-white border-black shadow-[3px_3px_0px_0px_#e8321a]"
                    : "bg-white text-zinc-500 border-zinc-200 hover:border-black hover:text-black hover:shadow-[3px_3px_0px_0px_#0a0a0a] hover:translate-x-[-1px] hover:translate-y-[-1px]",
                ].join(" ")}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 opacity-40">({projects.filter(p => p.category === cat).length})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l-[2.5px] border-black">
        {filtered.map((project, i) => (
          <div key={project.id} className="border-r-[2.5px] border-b-[2.5px] border-black">
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
