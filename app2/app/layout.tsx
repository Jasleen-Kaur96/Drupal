import { DraftAlert } from "@/components/misc/DraftAlert"
import type { Metadata } from "next"
import type { ReactNode } from "react"

import "@/styles/globals.css"
import Header from "@/components/navigation/HeaderNav"

export const metadata: Metadata = {
  title: {
    default: "Next.js for Drupal",
    template: "%s | Next.js for Drupal",
  },
  description: "A Next.js site powered by a Drupal backend.",
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  // Layouts must accept a children prop.
  // This will be populated with nested layouts or pages
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <DraftAlert />
        <div className="">
          <Header/>
          <main className="pt-16">{children}</main>
        </div>
      </body>
    </html>
  )
}
