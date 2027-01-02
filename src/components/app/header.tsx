"use client";

import Link from "next/link";
import Logo from "./logo";
import { Github, Instagram, Linkedin } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import MobileNav from "./mobile-nav";
import { useEffect, useState } from "react";
import { cn, handleScroll } from "@/lib/utils";

// The page's sections from top to bottom, including "blog", which the nav links to as "writing".
const SECTION_IDS = [
  "resume",
  "projects",
  "blog",
  "timeline",
  "tech-stack",
  "contact",
];

// Just below where handleScroll() leaves a section's top edge (200px).
const ACTIVE_LINE = 220;

const Header = () => {
  const [activeSection, setActiveSection] = useState("");

  const navItems: Array<{ id?: string; href?: string; label: string }> = [
    { id: "projects", label: "projects" },
    { id: "timeline", label: "timeline" },
    { id: "tech-stack", label: "tech stack" },
    { id: "resume", label: "resume" },
    { id: "contact", label: "contact" },
    { href: "/blog", label: "writing" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ✅ Highlight the last section that has reached the header
  useEffect(() => {
    const updateActiveSection = () => {
      let current = "";
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= ACTIVE_LINE) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className="max-w-187 mx-auto sticky top-0 z-50">
      <div className="pt-6 px-2">
        <div className="bg-white/70 dark:bg-[#120c1b4c] border border-black/10 dark:border-transparent px-7.5 py-4 rounded-[36px] flex justify-between backdrop-blur-[44px] shadow-[inset_0px_0px_8px_#ffffff14]">
          {/* ✅ Logo */}
          <Logo onClick={scrollToTop} />

          {/* ✅ Desktop Nav */}
          <div className="hidden min-[748px]:flex items-center max-h-10 ml-2 relative">
            <ul className="hidden min-[748px]:flex gap-3">
              {navItems.map((item) => (
                <li key={item.id ?? item.href}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={cn(
                        "text-sm capitalize font-semibold transition-all duration-300 text-nowrap",
                        activeSection === "blog"
                          ? "text-[#22242C] dark:text-white"
                          : "dark:text-white/50 dark:hover:text-white text-[#22242C]/75 hover:text-[#22242C]",
                      )}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleScroll(item.id!)}
                      className={cn(
                        "text-sm capitalize font-semibold transition-all duration-300 text-nowrap cursor-pointer",
                        activeSection === item.id
                          ? "text-[#22242C] dark:text-white opacity-100"
                          : "dark:text-white/50 dark:hover:text-white text-[#22242C]/75 hover:text-[#22242C]",
                      )}
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center max-h-10">
            <div className="flex items-center max-h-10 mr-3 border-r-[#22242C] dark:border-r-white border-r  pr-1">
              {[
                {
                  icon: Linkedin,
                  link: "https://www.linkedin.com/in/praveenraj-sde/",
                  id: "Linkedin",
                },
                {
                  icon: Github,
                  link: "https://github.com/praveen-raj-r",
                  id: "Github",
                },
                {
                  icon: Instagram,
                  link: "https://www.instagram.com/nameispraveenraj/",
                  id: "Instagram",
                },
              ].map((socialLink) => {
                const Icon = socialLink.icon;
                return (
                  <a
                    key={socialLink.id + "socialLinks-headr"}
                    href={socialLink.link}
                    target="_blank"
                    rel="noreferrer"
                    className="leading-0 py-0.5 px-3"
                  >
                    <Icon className="text-primary size-5 sm:size-4" />
                  </a>
                );
              })}
            </div>
            <ThemeToggle />
            <MobileNav />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Header;
