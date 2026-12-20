
import { GraduationCap, Target, Code } from 'lucide-react'

function About() {
  return (
    <section id="about" className="section-container">

      <div className="reveal">

        <h2 className="section-heading">
          About <span className="gradient-text">Me</span>
        </h2>

        <p className="section-subtitle">
          Get to know me and my development journey.
        </p>

        <div className="grid gap-10 md:grid-cols-2">

          <div>
            <h3 className="mb-4 text-2xl font-bold">
              Who I Am
            </h3>

            <p className="leading-8 text-slate-600 dark:text-slate-400">
              I am a passionate web developer interested
              in building practical and efficient software
              solutions. My development journey focuses
              on backend engineering with Python and Django,
              combined with interactive frontend development
              using React.
            </p>

            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-400">
              I enjoy learning new technologies, working
              with databases, developing REST APIs and
              creating applications that solve real-world
              problems.
            </p>
          </div>

          <div className="grid gap-5">

            <div className="portfolio-card">
              <GraduationCap className="mb-3 text-cyan-500" size={30} />
              <h3 className="font-bold">Education</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                B.Sc. (Engg.) in Computer Science and Engineering
              </p>
            </div>

            <div className="portfolio-card">
              <Code className="mb-3 text-cyan-500" size={30} />
              <h3 className="font-bold">Interests</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Full Stack Development, API Development,
                Database Management and Cloud Technologies.
              </p>
            </div>

            <div className="portfolio-card">
              <Target className="mb-3 text-cyan-500" size={30} />
              <h3 className="font-bold">Career Goal</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                To develop scalable software and continuously
                grow as a professional software engineer.
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>
  )
}

export default About
