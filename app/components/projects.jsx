"use client"
import ProjectCard from "../components/projectCard"
import projectData from "./project_data"

function Projects({ featured = false }) {
  const projects = (featured ? projectData.slice(0, 5) : projectData).map((item, index) => (
    <ProjectCard
      key={item.url}
      data={item}
      index={index}
    />
  ))

  return (
    <section className={`mx-auto w-full max-w-6xl px-6 ${featured ? "" : "mt-10"} py-12 lg:px-12`}>
      {featured && (
        <header className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-white/10 pb-5">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-gold">Selected work</p>
            <h2 className="mt-2 text-3xl text-white md:text-4xl">My projects</h2>
          </div>
          <a
            className="text-sm text-white/70 transition hover:text-gold"
            href="/projects"
          >
            Browse all projects <span aria-hidden="true">-&gt;</span>
          </a>
        </header>
      )}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects}</div>
    </section>
  )
}

export default Projects
