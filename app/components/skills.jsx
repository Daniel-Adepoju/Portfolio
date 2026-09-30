import useIntersection from "../components/useIntersection"

const capabilities = [
  {
    title: "Full-stack development",
    description:
      "Build complete web solutions, from accessible interfaces to APIs and backend services.",
  },
  {
    title: "Web applications",
    description:
      "Turn product ideas into useful, interactive experiences that work across devices.",
  },
  {
    title: "Data-backed features",
    description: "Connect interfaces to structured data and build useful, dynamic views.",
  },
  {
    title: "MCP integrations",
    description: "Connect AI assistants to tools and data through Model Context Protocol servers.",
  },
]

function Skills() {
  const capabilityCards = capabilities.map(({ title, description, tools }, index) => {
    return (
      <article
        className="skill-reveal border-t border-white/15 py-5"
        key={title}
        ref={useIntersection("slidein")}
      >
        {/* <p className="mb-3 text-xs text-gold">0{index + 1}</p> */}
        <h3 className="mb-2 text-xl text-white">{title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-white/55">{description}</p>
      </article>
    )
  })

  return (
    <section
      className="section-reveal grid gap-8 border-b border-white/10 pb-16 md:grid-cols-[0.7fr_1.3fr]"
      ref={useIntersection("show")}
    >
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-gold">Capabilities</p>
        <h2 className="mt-3 text-3xl text-white">What I can do</h2>
      </div>
      <div className="grid gap-x-8 sm:grid-cols-2">{capabilityCards}</div>
    </section>
  )
}

export default Skills
