import { portfolioData } from "@/data/portfolio";
import { Github, Twitter } from "lucide-react";
import { Scribble } from "./sketch/Doodles";
import { Piyo } from "./sketch/Piyo";

export default function Footer() {
  const { profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12">
      <div className="absolute top-0 left-4 right-4 md:left-8 md:right-8"><Scribble className="block w-full h-2 opacity-40" seed={31} color="var(--ink)" /></div>
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
        <p className="flex items-center gap-3 text-muted text-center md:text-left order-2 md:order-1">
          <Piyo mood="sleep" sw={12} className="w-10 h-10" />
          <span className="font-hand text-lg">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </span>
        </p>

        <div className="flex gap-6 order-1 md:order-2">
          <a href={profile.contact.github} target="_blank" rel="noreferrer" className="text-muted hover:text-accent hover:-rotate-12 transition">
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href={profile.contact.twitter} target="_blank" rel="noreferrer" className="text-muted hover:text-accent hover:rotate-12 transition">
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
