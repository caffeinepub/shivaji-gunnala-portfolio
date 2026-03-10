import { useInView } from "@/hooks/useInView";
import {
  BookOpen,
  Code2,
  GitBranch,
  GitCommit,
  Github,
  Layers,
  Lightbulb,
  Zap,
} from "lucide-react";

const skills = [
  { icon: Code2, name: "C++", desc: "Systems programming language" },
  {
    icon: GitBranch,
    name: "Data Structures",
    desc: "Arrays, lists, trees, graphs",
  },
  { icon: Zap, name: "Algorithms", desc: "Sorting, searching, optimization" },
  {
    icon: Lightbulb,
    name: "Problem Solving",
    desc: "Analytical & logical thinking",
  },
  {
    icon: Layers,
    name: "Object-Oriented Programming",
    desc: "Classes, inheritance, polymorphism",
  },
  { icon: GitCommit, name: "Git", desc: "Version control fundamentals" },
  { icon: Github, name: "GitHub", desc: "Open source & collaboration" },
  { icon: BookOpen, name: "Programming Concepts", desc: "Core CS foundations" },
];

export function SkillsSection() {
  const [ref, inView] = useInView();

  return (
    <section
      id="skills"
      className="py-24 px-4"
      style={{ background: "oklch(0.085 0.02 240)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`animate-on-scroll${inView ? " in-view" : ""}`}
        >
          <div className="mb-12">
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              Technical Skills
            </h2>
            <div
              className="w-12 h-1 rounded-full"
              style={{ background: "oklch(0.60 0.22 240)" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="skill-card rounded-xl border border-border bg-card p-5 cursor-default"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "none" : "translateY(16px)",
                    transition: `opacity 0.5s ease ${i * 50}ms, transform 0.5s ease ${i * 50}ms, box-shadow 0.25s ease`,
                  }}
                >
                  <div
                    className="mb-3 p-2 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.60 0.22 240 / 0.15)" }}
                  >
                    <Icon size={20} style={{ color: "oklch(0.65 0.20 240)" }} />
                  </div>
                  <div className="font-display font-semibold text-foreground text-sm mb-1">
                    {skill.name}
                  </div>
                  <div className="text-xs text-muted-foreground font-sans">
                    {skill.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
