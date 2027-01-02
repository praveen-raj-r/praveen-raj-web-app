import { createServerSupabaseClient } from "@/lib/supabase-server";
import LandingPage from "@/views/landing-page";
import type { SectionConfig, ContentConfig } from "@/types/site-config";
import type { Metadata } from "next";

const BASE_URL = "https://praveen-raj.vercel.app";

// Set here, not in the layout, so other pages don't inherit the home canonical.
export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
};

// Tells search engines who this site is about and which profiles are the same person.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Praveen Raj",
      publisher: { "@id": `${BASE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Praveen Raj",
      alternateName: "Praveen Raj R",
      url: BASE_URL,
      jobTitle: "Frontend Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressCountry: "IN",
      },
      knowsAbout: ["React", "Next.js", "TypeScript", "Frontend engineering"],
      sameAs: [
        "https://github.com/praveen-raj-r",
        "https://www.linkedin.com/in/praveenraj-sde/",
        "https://www.instagram.com/nameispraveenraj/",
      ],
    },
  ],
};

export const revalidate = 300; // revalidate site config every 5 minutes

const DEFAULT_SECTIONS: SectionConfig = {
  intro: true,
  resumes: true,
  projects: true,
  timeline: true,
  tech_stack: true,
  blog: true,
  contact: true,
};

const DEFAULT_CONTENT: ContentConfig = {
  availability_visible: true,
  availability_text: "Open to work",
};

export default async function Home() {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase.from("site_config").select("key, value");
  const config = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <LandingPage
        sections={{ ...DEFAULT_SECTIONS, ...(config.sections as SectionConfig) }}
        content={{ ...DEFAULT_CONTENT, ...(config.content as ContentConfig) }}
      />
    </>
  );
}
