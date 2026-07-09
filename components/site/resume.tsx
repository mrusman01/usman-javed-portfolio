import Link from "next/link"
import { Download, GraduationCap, MapPin } from "lucide-react"
import { education, experience, profile, skills } from "@/lib/site-data"
import { Reveal } from "./reveal"

export function Resume() {
  return (
    <section id="resume" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-sm font-medium text-brand">Experience</span>
              <h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                3+ years, three companies, one focus: shipping.
              </h2>
            </div>
            <div className="flex gap-3">
              <Link
                href="/resume"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/60 hover:text-brand"
              >
                View full resume
              </Link>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-transform hover:scale-105"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          {/* Timeline */}
          <div className="relative space-y-10 border-l border-border pl-8">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.08}>
                <div className="relative">
                  <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2 border-brand bg-background" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-foreground">{job.company}</h3>
                    <span className="text-sm text-muted-foreground">{job.period}</span>
                  </div>
                  <p className="text-sm font-medium text-brand">{job.role}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {job.location}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {job.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-pretty text-muted-foreground">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}

            <Reveal delay={experience.length * 0.08}>
              <div className="relative">
                <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2 border-border bg-background" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                    <GraduationCap className="h-4 w-4 text-brand" />
                    {education.school}
                  </h3>
                  <span className="text-sm text-muted-foreground">{education.period}</span>
                </div>
                <p className="text-sm font-medium text-brand">{education.degree}</p>
                <p className="mt-1 text-xs text-muted-foreground">{education.location}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Coursework: {education.coursework.join(", ")}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Skills */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-foreground">Skills</h3>
              <div className="mt-6 space-y-6">
                {skills.map((group) => (
                  <div key={group.category}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {group.category}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-muted px-2.5 py-1 text-xs text-foreground/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
                <p>{profile.location}</p>
                <a href={`mailto:${profile.email}`} className="mt-1 block hover:text-brand">
                  {profile.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
