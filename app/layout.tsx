import type { Metadata } from "next"
import { Orbitron, Share_Tech_Mono } from "next/font/google"
import "./globals.css"

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
})

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400"],
})

export const metadata: Metadata = {
  title: "STARK_OS // J.A.R.V.I.S.",
  description: "Stark Industries Tactical Interface",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${shareTechMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
