
import { Github, Linkedin, ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0e1728]">

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 sm:flex-row">

        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Shuvonkar Bhadra.
          All rights reserved.
        </p>

        <div className="flex items-center gap-5">

          <a
            href="https://github.com/shuvonkar005"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-cyan-500"
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/shuvonkar-bhadra-b669b6153/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-cyan-500"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-lg bg-cyan-600 p-2 text-white hover:bg-cyan-700"
          >
            <ArrowUp size={18} />
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
