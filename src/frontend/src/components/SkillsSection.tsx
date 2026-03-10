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
      style={{ background: "#f5f7ff" }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`animate-on-scroll${inView ? " in-view" : ""}`}
        >
          <div className="mb-12">
            <h2
              className="font-display text-4xl font-bold mb-3"
              style={{ color: "oklch(0.15 0.02 240)" }}
            >
              Technical Skills
            </h2>
            <div
              className="w-12 h-1 rounded-full"
              style={{ background: "oklch(0.50 0.22 240)" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="skill-card rounded-xl p-5 cursor-default"
                  style={{
                    background: "#ffffff",
                    border: "1px solid #dde3f0",
                    boxShadow: "0 1px 4px rgba(100,120,200,0.08)",
                    opacity: inView ? 1 : 0,
                    transform: inView ? "none" : "translateY(16px)",
                    transition: `opacity 0.5s ease ${i * 50}ms, transform 0.5s ease ${i * 50}ms`,
                  }}
                >
                  <div
                    className="mb-3 p-2 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.50 0.22 240 / 0.12)" }}
                  >
                    <Icon size={20} style={{ color: "oklch(0.45 0.22 240)" }} />
                  </div>
                  <div
                    className="font-display font-semibold text-sm mb-1"
                    style={{ color: "#1a2040" }}
                  >
                    {skill.name}
                  </div>
                  <div
                    className="text-xs font-sans"
                    style={{ color: "#5a6380" }}
                  >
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
