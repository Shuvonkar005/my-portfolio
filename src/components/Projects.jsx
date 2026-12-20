
import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Django Authentication System',
    category: 'Backend',
    description:
      'A custom authentication system using Django, email-based login, JWT authentication and REST APIs. Includes user registration, login, logout and profile management.',
    technologies: ['Python', 'Django', 'DRF', 'SimpleJWT', 'React'],
    github: 'https://github.com/Shuvonkar005/django-react-auth',
    live: '',
    number: '01',
  },
  {
    title: 'Student Management System',
    category: 'Full Stack',
    description:
      'A student CRUD application with REST API integration. Users can create, read, update and delete student records through a React frontend.',
    technologies: ['Django', 'DRF', 'React', 'Axios', 'Tailwind CSS'],
    github: 'https://github.com/Shuvonkar005/student-dashboard',
    live: '',
    number: '02',
  },
  {
    title: 'React Redux User Management',
    category: 'Frontend',
    description:
      'A React application using Redux Toolkit for centralized state management, asynchronous API calls and user data management.',
    technologies: ['React', 'Redux Toolkit', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/Shuvonkar005/student-dashboard-redux',
    live: '',
    number: '03',
  },
]

const categories = ['All', 'Backend', 'Frontend', 'Full Stack']

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(
        (project) => project.category === activeCategory
      )

  return (
    <section id="projects" className="bg-slate-50 dark:bg-[#0e1728]">

      <div className="section-container">

        <div className="reveal">
          <h2 className="section-heading">
            My <span className="gradient-text">Projects</span>
          </h2>

          <p className="section-subtitle">
            Some of the applications I have developed.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {filteredProjects.map((project) => (
            <div
              key={project.number}
              className="portfolio-card reveal flex flex-col"
            >

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10 text-xl font-bold text-cyan-500">
                {project.number}
              </div>

              <span className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-500">
                {project.category}
              </span>

              <h3 className="mb-3 text-xl font-bold">
                {project.title}
              </h3>

              <p className="mb-5 flex-grow text-sm leading-7 text-slate-600 dark:text-slate-400">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-5 border-t border-slate-200 pt-4 dark:border-slate-700">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold hover:text-cyan-500"
                >
                  <Github size={18} />
                  GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold hover:text-cyan-500"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects
