import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Github, Mail, MapPin, Phone } from "lucide-react"
import { education, experience, profile, skills } from "@/lib/site-data"
import { PrintButton } from "@/components/site/print-button"

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.role} — experience, skills, and education.`,
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background py-12 print:py-0">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="no-print mb-8 flex items-center justify-between">
          <Link
            href="/#resume"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <PrintButton />
        </div>

        <header className="border-b border-border pb-6 print:border-black print:pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground print:text-black">{profile.name}</h1>
          <p className="mt-1 text-lg text-brand print:text-black">{profile.role}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground print:text-black">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              {profile.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              {profile.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Github className="h-3.5 w-3.5" />
              {profile.githubHandle}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </div>
        </header>

        <section className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand print:text-black">Experience</h2>
          <div className="mt-4 space-y-6">
            {experience.map((job) => (
              <div key={job.company} className="print:break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-foreground print:text-black">
                    {job.company} — <span className="font-normal text-muted-foreground print:text-black">{job.role}</span>
                  </h3>
                  <span className="text-sm text-muted-foreground print:text-black">{job.period}</span>
                </div>
                <p className="text-xs text-muted-foreground print:text-black">{job.location}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground print:text-black">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 print:break-inside-avoid">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand print:text-black">Education</h2>
          <div className="mt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold text-foreground print:text-black">{education.school}</h3>
              <span className="text-sm text-muted-foreground print:text-black">{education.period}</span>
            </div>
            <p className="text-sm text-muted-foreground print:text-black">{education.degree}</p>
            <p className="mt-1 text-xs text-muted-foreground print:text-black">
              Coursework: {education.coursework.join(", ")}
            </p>
          </div>
        </section>

        <section className="mt-8 print:break-inside-avoid">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand print:text-black">Skills</h2>
          <div className="mt-4 space-y-2 text-sm">
            {skills.map((group) => (
              <p key={group.category} className="text-muted-foreground print:text-black">
                <span className="font-semibold text-foreground print:text-black">{group.category}: </span>
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
