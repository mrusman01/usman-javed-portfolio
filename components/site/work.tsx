"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ExternalLink, Lock } from "lucide-react"
import { projects } from "@/lib/site-data"
import { Reveal } from "./reveal"

export function Work() {
  return (
    <section id="work" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="text-sm font-medium text-brand">Selected work</span>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Real problems, shipped solutions.
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-muted-foreground">
            A few of the products I've built end to end — from architecture to production deployment.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-brand/5 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                    <p className="mt-1 text-sm text-brand">{project.tagline}</p>
                  </div>
                  {project.liveUrl ? (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/60 hover:text-brand"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  ) : (
                    <span
                      title="Client project under NDA"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground"
                    >
                      <Lock className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="font-medium text-foreground">Problem</dt>
                    <dd className="mt-1 text-muted-foreground">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">What I built</dt>
                    <dd className="mt-1 text-muted-foreground">{project.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Outcome</dt>
                    <dd className="mt-1 text-muted-foreground">{project.outcome}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm">
                  {project.liveUrl ? (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand hover:underline"
                    >
                      View live →
                    </Link>
                  ) : (
                    <span className="text-muted-foreground">Code private — client project (NDA)</span>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
