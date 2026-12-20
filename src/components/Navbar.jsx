
import { useState } from 'react'
import {
  Sun,
  Moon,
  Menu,
  X
} from 'lucide-react'

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-lg dark:border-slate-800 dark:bg-[#0b1120]/90">

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <a href="#home" className="text-2xl font-extrabold">
          Dev<span className="text-cyan-500">Portfolio.</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-cyan-500 dark:text-slate-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="rounded-full border border-slate-300 p-2 hover:text-cyan-500 dark:border-slate-700"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            className="md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-[#0b1120] md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium hover:text-cyan-500"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  )
}

export default Navbar
