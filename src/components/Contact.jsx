
import { useState } from 'react'
import {
  Mail,
  Github,
  Linkedin,
  Send,
  MapPin
} from 'lucide-react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const emailAddress = 'shuvankarbhadra005@gmail.com'

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio message from ${form.name}`
    )

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )

    window.location.href =
      `mailto:${emailAddress}?subject=${subject}&body=${body}`
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="section-container">

      <div className="reveal">

        <h2 className="section-heading">
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <p className="section-subtitle">
          Have a project or opportunity? Let's connect.
        </p>

        <div className="grid gap-12 md:grid-cols-2">

          <div className="space-y-7">

            <h3 className="text-2xl font-bold">
              Let's work together!
            </h3>

            <p className="leading-8 text-slate-600 dark:text-slate-400">
              I'm always interested in discussing
              software development, new technologies
              and opportunities to build meaningful
              applications.
            </p>

            <div className="flex items-center gap-4">
              <Mail className="text-cyan-500" size={24} />
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <a
                  href={`mailto:${emailAddress}`}
                  className="font-semibold hover:text-cyan-500"
                >
                  {emailAddress}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-cyan-500" size={24} />
              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="font-semibold">Bangladesh</p>
              </div>
            </div>

            <div className="flex gap-5 pt-3">

              <a
                href="https://github.com/shuvonkar005/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-cyan-500"
              >
                <Github size={26} />
              </a>

              <a
                href="https://www.linkedin.com/in/shuvonkar-bhadra-b669b6153/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-cyan-500"
              >
                <Linkedin size={26} />
              </a>

            </div>

          </div>

          <form
            onSubmit={handleSubmit}
            className="portfolio-card space-y-5"
          >

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-300 bg-transparent p-3 outline-none focus:border-cyan-500 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-slate-300 bg-transparent p-3 outline-none focus:border-cyan-500 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Message
              </label>

              <textarea
                name="message"
                required
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-slate-300 bg-transparent p-3 outline-none focus:border-cyan-500 dark:border-slate-700"
              />
            </div>

            <button
              type="submit"
              className="primary-btn w-full"
            >
              Send Message <Send size={18} />
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact
