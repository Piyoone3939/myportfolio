import { portfolioData } from "@/data/portfolio";
import SectionContainer from "./layout/SectionContainer";
import SketchBg from "./sketch/SketchBg";
import { Doodle } from "./sketch/Doodles";

const pencil = ["var(--blue)", "var(--green)", "var(--red)"];

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <SectionContainer id="skills" className="max-w-full">
      <div className="md:px-10 lg:px-20 grid md:grid-cols-[300px_1fr] gap-12">
        <div>
          <span className="font-hand text-xl text-accent mb-1 block -rotate-2">expertise</span>
          <h2 className="font-display text-5xl md:text-6xl mb-6 flex items-end gap-3">
            Skills <Doodle name="pencil" className="w-12 h-12 mb-1" seed={10} />
          </h2>
          <p className="text-muted text-lg leading-relaxed">私が習得している技術スタックと、各領域におけるスキルセットです。</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skills.map((group, gi) => (
            <div
              key={group.category}
              className="sketch-card relative isolate p-7"
              style={{ rotate: `${(gi - 1) * 0.7}deg` }}
            >
              <SketchBg fill="var(--paper-card)" shadow="var(--line)" seed={110 + gi} />
              <h3 className="font-display text-2xl mb-6 inline-block marker">{group.category}</h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((item, i) => (
                  <span key={item} className="relative isolate px-3 py-1 text-sm">
                    <SketchBg
                      shape={i % 3 === 0 ? "circle" : "rect"}
                      stroke={pencil[gi % pencil.length]}
                      strokeWidth={1.2}
                      roughness={1.6}
                      inset={0}
                      seed={120 + gi * 20 + i}
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
