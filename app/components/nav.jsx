"use client"
import Link from "next/link"
import { signal } from "@preact/signals-react"
import { useSignals } from "@preact/signals-react/runtime"
import { Menu, X } from "lucide-react"

export const active = signal(false)

const toggle = () => {
  active.value = !active.value
}

export const closeNav = () => {
  if (active.value) {
    toggle()
  } else {
    return
  }
}

function Nav() {
  useSignals()

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-ink/90 px-5 backdrop-blur-md md:px-10">
      <Link
        href="/"
        onClick={closeNav}
        aria-label="Daniel, home"
      >
        <img
          className="w-16 md:w-20"
          alt="Daniel's logo"
          src="/Logo Files/For Web/png/White logo - no background.png"
        />
      </Link>
      <button
        type="button"
        onClick={toggle}
        aria-label={active.value ? "Close navigation" : "Open navigation"}
        aria-expanded={active.value}
        className="inline-flex h-10 w-10 items-center justify-center text-gold md:hidden"
      >
        {active.value ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div
        className={`absolute right-0 top-16 flex min-h-[calc(100vh-4rem)] w-[min(82vw,20rem)] flex-col gap-2 border-l border-white/10 bg-ink px-6 py-7 shadow-2xl transition-transform duration-300 md:static md:min-h-0 md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${active.value ? "translate-x-0" : "translate-x-full md:translate-x-0"}`}
      >
        <Link
          className="border-b border-white/10 py-4 text-sm uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-gold md:border-0 md:py-2"
          href="/projects"
          onClick={closeNav}
        >
          Projects
        </Link>
        <Link
          className="border-b border-white/10 py-4 text-sm uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-gold md:border-0 md:py-2"
          href="/#contact"
          onClick={closeNav}
        >
          Contact
        </Link>
        <Link
          className="py-4 text-sm uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-gold md:py-2"
          href="/#about"
          onClick={closeNav}
        >
          About
        </Link>
      </div>
    </nav>
  )
}

export default Nav
