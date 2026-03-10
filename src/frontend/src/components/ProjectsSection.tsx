import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Prime Number Generator",
    desc: "C++ program using an efficient Sieve of Eratosthenes algorithm to generate all prime numbers up to a given limit.",
    tags: ["C++", "Algorithms"],
  },
  {
    title: "Student Grade Calculator",
    desc: "Console application that accepts student marks as input, computes grades, and displays a formatted result report.",
    tags: ["C++", "Logic"],
  },
  {
    title: "Number Guessing Game",
    desc: "Interactive terminal game where the user guesses a randomly generated number with higher/lower hints.",
    tags: ["C++", "OOP"],
  },
  {
    title: "Basic Data Structures Practice",
    desc: "Implementations of arrays, linked lists, stacks, and queues from scratch demonstrating core DSA concepts.",
    tags: ["C++", "DSA"],
  },
];

export function ProjectsSection() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`animate-on-scroll${inView ? " in-view" : ""}`}
        >
          <div className="mb-12">
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              Projects
            </h2>
            <div
              className="w-12 h-1 rounded-full"
              style={{ background: "oklch(0.60 0.22 240)" }}
            />
            <p className="text-muted-foreground font-sans mt-4 max-w-xl">
              Beginner projects that reflect my current learning in C++ and Data
              Structures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <div
                key={project.title}
                data-ocid={`projects.item.${i + 1}`}
                className="project-card rounded-xl border border-border bg-card p-6 flex flex-col justify-between"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateY(16px)",
                  transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms, box-shadow 0.25s ease`,
                }}
              >
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-sans"
                        style={{
                          background: "oklch(0.60 0.22 240 / 0.15)",
                          color: "oklch(0.70 0.18 240)",
                          border: "1px solid oklch(0.60 0.22 240 / 0.3)",
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button
                  data-ocid={`projects.github.button.${i + 1}`}
                  variant="ghost"
                  size="sm"
                  asChild
                  className="w-fit text-primary hover:text-primary hover:bg-primary/10 font-sans"
                >
                  <a
                    href="https://github.com/Shivaji-G"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub <ExternalLink size={13} className="ml-1.5" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
