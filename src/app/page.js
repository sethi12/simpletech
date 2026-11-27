import FilmExperience from "@/components/film/FilmExperience";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description:
    "Discover professional payment terminals, POS systems, and merchant services designed to help Canadian businesses streamline checkout.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <FilmExperience />;
}
