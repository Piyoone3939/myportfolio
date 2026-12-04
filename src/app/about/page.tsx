"use client";

import SectionContainer from "@/components/layout/SectionContainer";
import Skills from "@/components/Skills";
import { profile } from "@/data/portfolio";
import { motion } from "framer-motion";
import BackLink from "@/components/sketch/BackLink";
import SectionHeading from "@/components/sketch/SectionHeading";
import SketchBg from "@/components/sketch/SketchBg";
import { Piyo } from "@/components/sketch/Piyo";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <BackLink href="/">HOME</BackLink>

      <SectionContainer id="about" className="pt-32 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <SectionHeading as="h1" label="hello!" title={<>ABOUT <span className="text-muted/50">ME</span></>} seed={15} />

          <div className="grid md:grid-cols-[1fr_320px] gap-12 text-lg leading-relaxed">
            <div>
              <p className="mb-6">{profile.introduction}</p>
              <p className="text-muted">
                As a student engineer, I am constantly exploring new technologies and methodologies to build better software.
                My focus is not just on writing code, but on creating solutions that solve real-world problems with elegance and efficiency.
              </p>
            </div>

            {/* 名刺のようなメモ */}
            <div className="relative isolate p-6 rotate-2 self-start">
              <SketchBg fill="var(--paper-card)" shadow seed={16} />
              <span className="tape left-1/2 -translate-x-1/2" style={{ rotate: "-3deg" }} />
              <Piyo mood="idle" sw={10} className="w-16 h-16 mb-3" />
              <div className="space-y-5">
                <div>
                  <h3 className="font-hand text-xl text-accent">location</h3>
                  <p>{profile.location}</p>
                </div>
                <div>
                  <h3 className="font-hand text-xl text-accent">email</h3>
                  <p className="break-all">
                    <a href={`mailto:${profile.contact.email}`} className="hover:marker">
                      {profile.contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </SectionContainer>

      <Skills />
    </div>
  );
}
