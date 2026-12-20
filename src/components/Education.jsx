
import { GraduationCap, Briefcase, Award } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Science',
    //institution: 'UV Name',
    year: '2016 – 2020',
    //description: 'Department and academic achievements.',
    description: 'Computer Science and Engineering.',
  },
  {
    degree: 'Higher Secondary Certificate',
    //institution: 'College Name',
    year: '2016',
    //description: 'achievements.',
    description: 'Science.',
  },
]

const experience = [
  {
    role: 'Software / IT Professional',
    company: 'Fast IT',
    year: '2025 - Present',
    description:
      'Problem Solving and maintenance of develped software.',
  },
]

const training = [
  {
    title: 'Full Stack Web Development',
    provider: 'Web learners',
    year: '2024',
  },
]

function Education() {
  return (
    <section id="education" className="section-container">

      <div className="reveal">
        <h2 className="section-heading">
          Education & <span className="gradient-text">Experience</span>
        </h2>

        <p className="section-subtitle">
          My academic background and professional journey.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">

        <div className="reveal">

          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold">
            <GraduationCap className="text-cyan-500" />
            Education
          </h3>

          <div className="space-y-5">
            {education.map((item) => (
              <div key={item.degree} className="portfolio-card">

                <p className="text-sm font-semibold text-cyan-500">
                  {item.year}
                </p>

                <h4 className="mt-2 text-lg font-bold">
                  {item.degree}
                </h4>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {item.institution}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>

              </div>
            ))}
          </div>

        </div>

        <div className="reveal">

          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold">
            <Briefcase className="text-cyan-500" />
            Experience
          </h3>

          <div className="space-y-5">
            {experience.map((item) => (
              <div key={item.role} className="portfolio-card">

                <p className="text-sm font-semibold text-cyan-500">
                  {item.year}
                </p>

                <h4 className="mt-2 text-lg font-bold">
                  {item.role}
                </h4>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {item.company}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>

              </div>
            ))}
          </div>

          <h3 className="mb-5 mt-8 flex items-center gap-3 text-xl font-bold">
            <Award className="text-cyan-500" />
            Training & Certifications
          </h3>

          {training.map((item) => (
            <div key={item.title} className="portfolio-card">
              <h4 className="font-bold">{item.title}</h4>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {item.provider} · {item.year}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Education
