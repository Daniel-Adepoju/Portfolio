"use client"
import { Mail, ArrowUpRight } from "lucide-react"
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa"

function Footer() {
  return (
    <footer
      id="contact"
      className="mt-auto border-t border-white/10 bg-ash px-6 py-10 md:px-12"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.25em] text-gold">Get in touch</p>
          <h2 className="text-3xl text-white">Have a project in mind?</h2>
          <a
            className="mt-3 inline-flex items-center gap-2 text-white/60 transition hover:text-white"
            href="mailto:theofficialubiquitous@gmail.com"
          >
            theofficialubiquitous@gmail.com{" "}
            <ArrowUpRight
              size={15}
              aria-hidden="true"
            />
          </a>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex items-center gap-2">
            <a
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-gold hover:text-gold"
              href="https://github.com/Daniel-Adepoju"
              target="_blank"
              rel="noreferrer"
              aria-label="Daniel on GitHub"
            >
              <Github
                size={19}
                aria-hidden="true"
              />
            </a>
            <a
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-gold hover:text-gold"
              href="https://www.linkedin.com/in/daniel-adepoju-a85b1338b/"
              target="_blank"
              rel="noreferrer"
              aria-label="Daniel on LinkedIn"
            >
              <Linkedin
                size={19}
                aria-hidden="true"
              />
            </a>
            <a
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition hover:border-gold hover:text-gold"
              href="mailto:theofficialubiquitous@gmail.com"
              aria-label="Email Daniel"
            >
              <Mail
                size={19}
                aria-hidden="true"
              />
            </a>
          </div>
          <p className="text-xs text-white/45">© {new Date().getFullYear()}.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
