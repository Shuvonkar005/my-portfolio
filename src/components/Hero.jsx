
import {
  Github,
  Linkedin,
  ArrowRight,
  Download
} from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center pt-24"
    >
      <div className="section-container grid items-center gap-12 md:grid-cols-2">

        <div className="reveal">

          <p className="mb-4 font-semibold text-cyan-500">
            HELLO, I'M
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Shuvonkar <br />
            <span className="gradient-text">
              Bhadra
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-slate-600 dark:text-slate-300">
            Full Stack Web Developer
          </h2>

          <p className="mt-5 max-w-lg leading-8 text-slate-600 dark:text-slate-400">
            I build modern, scalable and user-friendly
            web applications using Python, Django,
            React and modern web technologies.
            I enjoy solving real-world problems
            through technology.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a href="#contact" className="primary-btn">
              Hire Me <ArrowRight size={18} />
            </a>

            <a href="#projects" className="secondary-btn">
              View Projects
            </a>

          </div>

          <div className="mt-8 flex items-center gap-5">

            <a
              href="https://github.com/shuvonkar005/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-cyan-500"
            >
              <Github size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/shuvonkar-bhadra-b669b6153/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-cyan-500"
            >
              <Linkedin size={24} />
            </a>

          </div>

          <a
            href="/resume.pdf"
            download
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-500 hover:text-cyan-600"
          >
            <Download size={18} />
            Download CV
          </a>

        </div>

        <div className="reveal flex justify-center">

          <div className="relative">

            <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 opacity-30 blur-2xl" />

            <img
              src="/profile.jpg"
              alt="Professional profile"
              className="relative h-64 w-64 rounded-full border-4 border-cyan-500 object-cover shadow-2xl sm:h-80 sm:w-80"
            />

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
