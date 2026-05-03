"use client"

import Link from "next/link"

interface Project {
  id: number
  title: string
  subtitle: string
  description: string
  details: string[]
  url: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "High-Converting Shopify Website for Acme",
    subtitle: "Turn your store into a sales machine.",
    description:
      "I design and develop modern, high-performing Shopify websites built to capture attention, build trust, and convert visitors into paying customers. For Acme, the focus is simple: clean design, smooth user experience, and a storefront that actually drives revenue.",
    details: [
      "Custom Shopify design tailored to your brand",
      "Mobile-first, responsive layout",
      "Fast-loading pages for better user experience",
      "Optimized product pages that increase conversions",
      "Clean navigation and smooth checkout flow",
      "Integration of apps and features as needed",
    ],
    url: "https://acme-two-theta.vercel.app/",
  },
  {
    id: 2,
    title: "Modern Architecture Website",
    subtitle: "A clean, modern website built to let the work speak for itself.",
    description:
      "This project focuses on simplicity, space, and strong visuals—just like good architecture should. Instead of cluttering the screen, the layout gives each project room to breathe, so visitors can actually feel the design, not just scroll past it.",
    details: [
 ],
    url: "https://v0-mono-six.vercel.app/",
  },
]

export default function DynamicFrameLayout() {
  return (
    <div className="w-full">
      <div className="space-y-12 pb-12">
        {projects.map((project, index) => (
          <div key={project.id} className="group">
            <Link href={project.url} target="_blank" rel="noopener noreferrer">
              <div className="space-y-4 cursor-pointer">
                <div className="border-b border-white/10 pb-4 group-hover:border-white/30 transition-colors">
                  <h2 className="text-xl md:text-2xl text-white/90 group-hover:text-white transition-colors font-light tracking-tight leading-snug">
                    {project.title}
                  </h2>
                  <p className="text-sm md:text-base text-white/40 group-hover:text-white/60 transition-colors mt-2">
                    {project.subtitle}
                  </p>
                </div>

                <div className="space-y-4 text-white/50 text-sm md:text-base font-light">
                  <p className="leading-relaxed">{project.description}</p>

                  <div className="space-y-2 pt-2">
                    {index === 0 && (
                      <p className="text-white/50 font-medium">
                        This isn&apos;t just about making a site look good. It&apos;s about creating a seamless shopping journey that keeps customers engaged from the first click to checkout.
                      </p>
                    )}
                    {index === 1 && (
                      <p className="text-white/50 font-medium">
                        Smooth navigation, subtle animations, and a calm visual flow make the experience feel natural and premium without trying too hard.
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 pt-2">
                    <p className="text-white/70 text-xs md:text-sm font-semibold uppercase tracking-wide">
                      What {index === 0 ? "you get" : "this site focuses on"}:
                    </p>
                    <ul className="space-y-1 list-disc list-inside text-white/40">
                      {project.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </div>

                  {index === 0 && (
                    <p className="pt-3 text-white/50">
                      Every detail is crafted to make your store stand out in a crowded market while keeping performance and usability at the core.
                    </p>
                  )}
                  {index === 1 && (
                    <p className="pt-3 text-white/50">
                      The goal here wasn&apos;t to show off effects it was to build something that feels intentional, polished, and easy to explore. Perfect for architects or designers who want their work to stand out without unnecessary noise.
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <span className="inline-block text-white/40 group-hover:text-white/70 transition-colors text-sm font-light">
                    View Project →
                  </span>
                </div>
              </div>
            </Link>

            {index === 0 && <div className="mt-8 h-px bg-white/5" />}
          </div>
        ))}
      </div>
    </div>
  )
}

