import { useInView } from "@/hooks/useInView";

const lines = [
  { text: "// Shivaji Gunnala", type: "comment" },
  { text: "class Developer {", type: "code" },
  { text: '  string name = "Shivaji Gunnala";', type: "code" },
  { text: '  string degree = "B.Tech";', type: "code" },
  { text: '  string focus = "C++ & DSA";', type: "code" },
  { text: "", type: "code" },
  { text: "  vector<string> skills = {", type: "code" },
  { text: '    "C++", "Data Structures",', type: "string" },
  { text: '    "Algorithms", "OOP"', type: "string" },
  { text: "  };", type: "code" },
  { text: "", type: "code" },
  { text: "  string goal() {", type: "code" },
  { text: '    return "Build real-world solutions";', type: "code" },
  { text: "  }", type: "code" },
  { text: "};", type: "code" },
];

const highlights = [
  {
    icon: "\u{1F393}",
    title: "B.Tech Student",
    desc: "Engineering fundamentals",
  },
  { icon: "\u26A1", title: "C++ Learner", desc: "Systems & performance" },
  {
    icon: "\u{1F9E0}",
    title: "DSA Practitioner",
    desc: "Problem solving daily",
  },
];

const keywords = ["class", "string", "vector", "return", "public", "void"];

function highlightLine(text: string, type: string) {
  if (type === "comment") {
    return <span style={{ color: "oklch(0.55 0.01 240)" }}>{text}</span>;
  }
  if (type === "string") {
    return <span style={{ color: "oklch(0.72 0.18 155)" }}>{text}</span>;
  }
  let rest = text;
  for (const kw of keywords) {
    rest = rest.replace(
      new RegExp(`\\b${kw}\\b`, "g"),
      `\u00ABkw\u00BB${kw}\u00ABkw\u00BB`,
    );
  }
  rest = rest.replace(/"([^"]*)"/g, '\u00ABstr\u00BB"$1"\u00ABstr\u00BB');
  const parts = rest.split(
    /(\u00ABkw\u00BB[^\u00AB]+\u00ABkw\u00BB|\u00ABstr\u00BB[^\u00AB]+\u00ABstr\u00BB)/,
  );
  return (
    <>
      {parts.map((t, j) => {
        const key = `${j}-${t.slice(0, 8)}`;
        if (t.startsWith("\u00ABkw\u00BB")) {
          return (
            <span key={key} style={{ color: "oklch(0.60 0.22 240)" }}>
              {t.replaceAll("\u00ABkw\u00BB", "")}
            </span>
          );
        }
        if (t.startsWith("\u00ABstr\u00BB")) {
          return (
            <span key={key} style={{ color: "oklch(0.72 0.18 155)" }}>
              {t.replaceAll("\u00ABstr\u00BB", "")}
            </span>
          );
        }
        return (
          <span key={key} style={{ color: "oklch(0.85 0.005 240)" }}>
            {t}
          </span>
        );
      })}
    </>
  );
}

export function AboutSection() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`animate-on-scroll${inView ? " in-view" : ""}`}
        >
          <div className="mb-12">
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              About Me
            </h2>
            <div
              className="w-12 h-1 rounded-full"
              style={{ background: "oklch(0.60 0.22 240)" }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-4">
              <p className="font-sans text-muted-foreground leading-relaxed">
                Hi, I&apos;m{" "}
                <span className="text-foreground font-semibold">
                  Shivaji Gunnala
                </span>{" "}
                — a motivated B.Tech student with a passion for software
                development and logical thinking. I believe in the power of
                continuous learning and consistent practice to build real
                skills.
              </p>
              <p className="font-sans text-muted-foreground leading-relaxed">
                Currently, I&apos;m building a strong foundation in{" "}
                <span className="text-primary font-medium">C++</span> and{" "}
                <span className="text-primary font-medium">
                  Data Structures &amp; Algorithms
                </span>{" "}
                — the core building blocks of every great software engineer.
              </p>
              <p className="font-sans text-muted-foreground leading-relaxed">
                My long-term goal is to become a skilled software developer who
                solves real-world problems, contributes to meaningful projects,
                and keeps growing with every line of code written.
              </p>
            </div>

            <div
              className="rounded-xl border border-border overflow-hidden"
              style={{ background: "oklch(0.08 0.02 240)" }}
            >
              <div
                className="flex items-center gap-2 px-4 py-2.5 border-b border-border"
                style={{ background: "oklch(0.10 0.02 240)" }}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "oklch(0.55 0.22 25)" }}
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "oklch(0.75 0.18 80)" }}
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "oklch(0.65 0.18 155)" }}
                />
                <span className="ml-2 text-xs text-muted-foreground font-mono">
                  shivaji.cpp
                </span>
              </div>
              <pre className="p-4 text-sm font-mono leading-relaxed overflow-x-auto">
                {lines.map((line, i) => (
                  <div key={line.text || `empty-${i}`}>
                    {line.text === ""
                      ? "\u00a0"
                      : highlightLine(line.text, line.type)}
                  </div>
                ))}
              </pre>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-xl border border-border bg-card p-5 glow-border"
              >
                <div className="text-2xl mb-2">{h.icon}</div>
                <div className="font-display font-semibold text-foreground">
                  {h.title}
                </div>
                <div className="text-sm text-muted-foreground font-sans mt-1">
                  {h.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
