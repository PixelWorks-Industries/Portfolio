"use client"

import { useState } from "react"
import DynamicFrameLayout from "../components/DynamicFrameLayout"
import { ppEditorialNewUltralightItalic, inter } from "./fonts"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  const [headerSize] = useState(1.2) // 120% is the default size
  const [textSize] = useState(0.8) // 80% is the default size

  return (
    <div
      className={`min-h-screen bg-[#141414] flex items-center justify-center p-8 ${ppEditorialNewUltralightItalic.variable} ${inter.variable}`}
    >
      <div className="w-full h-full flex flex-col md:flex-row items-start gap-8 md:gap-8">
        {/* Left Content */}
        <div className="w-full md:w-[260px] flex-shrink-0 flex flex-col justify-between h-full">
          <div className="flex flex-col gap-16">
            <h1
              className={`${ppEditorialNewUltralightItalic.className} text-4xl md:text-6xl font-light italic text-white/80 tracking-tighter leading-[130%]`}
              style={{ fontSize: `${4 * headerSize}rem` }}
            >
              Hi I&apos;m Saba
            </h1>
            <div
              className={`${inter.className} flex flex-col gap-12 text-white/50 text-sm font-light max-w-[300px]`}
              style={{ fontSize: `${0.875 * textSize}rem` }}
            >
              <div className="space-y-6">
                <div className="h-px bg-white/10 w-full" />
                <p>
                  I&apos;m a web developer with 2+ years of hands-on experience, backed by over 10+ years of professional graphic design expertise through our team. This unique blend allows me to build websites that don&apos;t just function smoothly, but also look sharp, modern, and aligned with real business goals.
                </p>
                <p>
                  I specialize in creating clean, responsive, and high-performing websites that help brands stand out and convert visitors into clients. From landing pages to full business websites, every project is built with attention to detail, user experience, and visual identity.
                </p>
                <p className="font-semibold text-white/70">What I bring to the table:</p>
                <ul className="list-disc list-inside space-y-2 text-white/50">
                  <li>Modern, responsive web development</li>
                  <li>Strong UI/UX backed by years of design experience</li>
                  <li>Fast-loading and optimized websites</li>
                  <li>Clean, scalable code with attention to performance</li>
                  <li>Clear communication and reliable delivery</li>
                </ul>
                <p>
                  Whether you need a fresh website or want to upgrade your current one, I focus on delivering results that not only look good but actually work for your business.
                </p>
                <div className="h-px bg-white/10 w-full" />
              </div>
            </div>
            <Link
              href="https://lumalabs.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 relative opacity-80 hover:opacity-100 transition-opacity"
            >
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/LumaLogo%201-MA3upjPymxFHKoHJgpdAUfZMeKGq3i.png"
                alt="Luma Logo"
                fill
                className="object-contain"
              />
            </Link>
          </div>
          <a
            href="https://www.upwork.com/freelancers/~0180678cd87e9c0fb8?mp_source=share"
            className="inline-block px-6 py-3 text-white/70 border border-white/20 rounded-full font-medium hover:bg-white/5 transition-colors text-center w-full max-w-[260px] text-sm mt-16"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hire Me
          </a>
        </div>

        {/* Right Content */}
        <div className="w-full md:flex-grow h-[60vh] md:h-[80vh]">
          <DynamicFrameLayout />
        </div>
      </div>
    </div>
  )
}

