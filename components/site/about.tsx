import { about, process } from "@/lib/site-data"
import { Reveal } from "./reveal"

export function About() {
  return (
    <section id="process" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="text-sm font-medium text-brand">About</span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                The developer behind the code.
              </h2>
            </Reveal>
            <div className="mt-6 space-y-4">
              {about.bio.map((paragraph, i) => (
                <Reveal key={i} delay={0.1 + i * 0.05}>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <span className="text-sm font-medium text-brand">How I work</span>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">From idea to production.</h3>
            </Reveal>
            <ol className="mt-8 space-y-6">
              {process.map((item, i) => (
                <Reveal key={item.step} delay={0.1 + i * 0.08}>
                  <li className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand/40 text-sm font-semibold text-brand">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm text-pretty text-muted-foreground">{item.description}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
