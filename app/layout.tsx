import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthProvider } from "@/contexts/auth-context"
import { ThemeProvider } from "@/components/theme-provider"
import { profile } from "@/lib/site-data"
import "./globals.css"

const siteUrl = "https://usmanjaved.dev"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Full-Stack Developer for Hire`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Usman Javed is a full-stack / MERN developer with 3+ years shipping production web and mobile apps for fintech, healthcare, and blockchain companies. Available for freelance and contract work.",
  keywords: [
    "full stack developer",
    "MERN stack developer",
    "React developer for hire",
    "Node.js developer",
    "freelance web developer Pakistan",
    "Usman Javed",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} — Full-Stack Developer for Hire`,
    description:
      "Full-stack developer with 3+ years shipping production web and mobile apps for fintech, healthcare, and blockchain companies.",
    siteName: `${profile.name} Portfolio`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${profile.name} — Full-Stack Developer` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Full-Stack Developer for Hire`,
    description:
      "Full-stack developer with 3+ years shipping production web and mobile apps for fintech, healthcare, and blockchain companies.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "Pakistan",
  },
  sameAs: [profile.github],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <Suspense fallback={null}>{children}</Suspense>
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
