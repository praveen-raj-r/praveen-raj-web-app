import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import projects from "@/data/projects-detail";
import { formatDuration, formatRange } from "@/lib/dates";
import Texture from "@/components/app/texture";

const PROJECTS_URL = "https://praveen-raj.vercel.app/projects";
const DESCRIPTION =
  "Frontend and full-stack projects by Praveen Raj, built with React, Next.js and TypeScript.";

export const metadata: Metadata = {
  title: "Projects — Praveen Raj",
  description: DESCRIPTION,
  alternates: { canonical: PROJECTS_URL },
  openGraph: {
    type: "website",
    url: PROJECTS_URL,
    siteName: "Praveen Raj",
    title: "Projects — Praveen Raj",
    description: DESCRIPTION,
    images: [{ url: "/og", width: 1200, height: 630 }],
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen relative before:content-[''] before:absolute before:inset-0 before:-z-50 before:bg-[url('/header-gradient.svg'),url('/footer-gradient.svg')] before:bg-no-repeat before:bg-position-[top_center,bottom_center] before:bg-size-[1400px] font-inter text-[#22242C] dark:text-white">
      <div className="max-w-2xl mx-auto px-4 py-16 md:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-black/50 dark:text-white/40 hover:text-black dark:hover:text-white transition mb-12"
        >
          <ArrowLeft className="size-3.5" />
          Back to portfolio
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-light tracking-[-1.5px] font-Fraunces mb-3">
            Projects
          </h1>
          <p className="text-lg text-black/50 dark:text-white/50 leading-relaxed">
            {DESCRIPTION}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-start gap-5 hover:opacity-90 transition-opacity"
            >
              {project.icon && (
                <Image
                  src={project.icon}
                  alt={project.title}
                  width={64}
                  height={64}
                  className="rounded-2xl size-16 shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-base md:text-lg tracking-[-0.3px] leading-snug mb-1">
                  {project.title}
                </h2>
                <p className="text-sm text-black/50 dark:text-white/50 leading-relaxed">
                  {project.tagline}
                </p>
                <p className="text-xs text-black/40 dark:text-white/30 mt-1">
                  {formatRange(project.start, project.end)} ·{" "}
                  {formatDuration(project.start, project.end)}
                </p>
              </div>
              <ArrowRight className="size-4 text-black/30 dark:text-white/20 shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
      <Texture />
    </main>
  );
}
