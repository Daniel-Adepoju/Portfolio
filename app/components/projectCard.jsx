"use client"
import Link from "next/link"
import useIntersection from "../components/useIntersection"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const ProjectCard = ({ data, index }) => {
  console.log(data.url)
  return (
    <div
      suppressHydrationWarning
      ref={useIntersection("flip")}
      className="card-reveal group flex min-h-[330px] flex-col overflow-hidden border border-white/10 bg-ash transition duration-300 hover:-translate-y-1 hover:border-gold/60 rounded-lg"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10 bg-ink">
        <Image
          width={800}
          height={450}
          // unoptimized
          className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
          src={`https://image.thum.io/get/width/900/crop/650/${data.url}`}
          alt={`${data.name} project preview`}
        />

        <span className="absolute left-3 top-3 bg-ink/90 px-2 py-1 text-xs text-gold">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-xl text-white">{data.name}</h3>
          <Link
            target="_blank"
            rel="noreferrer"
            href={data.url}
            aria-label={`Open ${data.name}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-white/70 transition hover:border-gold hover:text-gold"
          >
            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />
          </Link>
        </div>
        <ul
          className="mt-auto flex flex-wrap gap-2"
          aria-label={`${data.name} technology stack`}
        >
          {data.stack.map((technology) => (
            <li
              key={technology}
              className="border border-white/10 px-2 py-1 text-xs text-white/60"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ProjectCard
