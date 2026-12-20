
import {
  Code2,
  Database,
  Layout,
  Cloud
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming & Backend',
    icon: Code2,
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Django', level: 85 },
      { name: 'Django REST Framework', level: 80 },
      { name: 'JavaScript', level: 75 },
    ],
  },
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: [
      { name: 'React.js', level: 80 },
      { name: 'Redux Toolkit', level: 75 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    title: 'Database Management',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', level: 80 },
      { name: 'MySQL', level: 75 },
      { name: 'Oracle SQL', level: 80 },
      { name: 'SQLite', level: 80 },
    ],
  },
  {
    title: 'Tools & Cloud',
    icon: Cloud,
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'AWS', level: 65 },
      { name: 'Linux', level: 70 },
      { name: 'Docker', level: 55 },
    ],
  },
]

function Skills() {
  return (
    <section id="skills" className="bg-slate-50 dark:bg-[#0e1728]">

      <div className="section-container">

        <div className="reveal">
          <h2 className="section-heading">
            My <span className="gradient-text">Skills</span>
          </h2>

          <p className="section-subtitle">
            Technologies and tools I work with.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">

          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <div key={group.title} className="portfolio-card reveal">

                <div className="mb-6 flex items-center gap-3">
                  <Icon className="text-cyan-500" size={28} />
                  <h3 className="text-lg font-bold">
                    {group.title}
                  </h3>
                </div>

                <div className="space-y-5">

                  {group.skills.map((skill) => (
                    <div key={skill.name}>

                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium">
                          {skill.name}
                        </span>

                        <span className="text-cyan-500">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="skill-track">
                        <div
                          className="skill-progress"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>

                    </div>
                  ))}

                </div>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default Skills
