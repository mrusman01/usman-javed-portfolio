import Link from "next/link"
import { profile } from "@/lib/site-data"

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js and Tailwind CSS.
        </p>
        <div className="flex items-center gap-6">
          <Link href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            GitHub
          </Link>
          <a href={`mailto:${profile.email}`} className="hover:text-foreground">
            Email
          </a>
          <Link href="#top" className="hover:text-foreground">
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  )
}
