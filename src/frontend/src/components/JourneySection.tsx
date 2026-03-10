import { useInView } from "@/hooks/useInView";

const timeline = [
  {
    title: "C++ Fundamentals",
    desc: "Mastered variables, loops, functions, and control flow — the building blocks of every C++ program.",
    status: "Completed",
    phase: "Phase 1",
  },
  {
    title: "Object-Oriented Programming",
    desc: "Learned classes, objects, inheritance, and polymorphism to write structured, reusable code.",
    status: "Completed",
    phase: "Phase 2",
  },
  {
    title: "Data Structures",
    desc: "Studying arrays, linked lists, stacks, queues, and trees to manage and organize data efficiently.",
    status: "In Progress",
    phase: "Phase 3",
  },
  {
    title: "Algorithms",
    desc: "Exploring sorting, searching, recursion, and algorithmic thinking to solve problems optimally.",
    status: "In Progress",
    phase: "Phase 4",
  },
  {
    title: "Advanced DSA",
    desc: "Binary trees, graphs, dynamic programming — the next milestone in the journey to mastery.",
    status: "Up Next",
    phase: "Phase 5",
  },
];

const statusColor: Record<string, string> = {
  Completed: "oklch(0.42 0.18 155)",
  "In Progress": "oklch(0.45 0.22 240)",
  "Up Next": "#7a88aa",
};

const statusBg: Record<string, string> = {
  Completed: "oklch(0.42 0.18 155 / 0.12)",
  "In Progress": "oklch(0.45 0.22 240 / 0.12)",
  "Up Next": "#e8ecf4",
};

export function JourneySection() {
  const [ref, inView] = useInView();

  return (
    <section
      id="journey"
      className="py-24 px-4"
      style={{ background: "#eef1fb" }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`animate-on-scroll${inView ? " in-view" : ""}`}
        >
          <div className="mb-6">
            <h2
              className="font-display text-4xl font-bold mb-3"
              style={{ color: "#1a2040" }}
            >
              Learning Journey
            </h2>
            <div
              className="w-12 h-1 rounded-full"
              style={{ background: "oklch(0.50 0.22 240)" }}
            />
          </div>
          <p
            className="font-sans max-w-xl mb-12 leading-relaxed"
            style={{ color: "#5a6380" }}
          >
            Building strong foundations in C++ and DSA through consistent daily
            practice, one concept at a time.
          </p>

          <div className="relative">
            <div
              className="absolute left-4 top-0 bottom-0 w-px"
              style={{ background: "#c5ccdf" }}
            />
            <div className="space-y-8 pl-12">
              {timeline.map((entry, i) => (
                <div
                  key={entry.title}
                  className="relative"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "none" : "translateY(16px)",
                    transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms`,
                  }}
                >
                  <div
                    className="absolute top-1.5 w-4 h-4 rounded-full"
                    style={{
                      background: statusColor[entry.status],
                      border: "2px solid #eef1fb",
                      left: "-2.15rem",
                    }}
                  />
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-xs font-sans"
                        style={{ color: "#7a88aa" }}
                      >
                        {entry.phase}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-sans font-medium"
                        style={{
                          background: statusBg[entry.status],
                          color: statusColor[entry.status],
                        }}
                      >
                        {entry.status}
                      </span>
                    </div>
                    <h3
                      className="font-display font-semibold"
                      style={{ color: "#1a2040" }}
                    >
                      {entry.title}
                    </h3>
                    <p
                      className="font-sans text-sm leading-relaxed"
                      style={{ color: "#5a6380" }}
                    >
                      {entry.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-14 rounded-xl p-6 text-center"
            style={{ background: "#dde6f8", border: "1px solid #c2cfe8" }}
          >
            <p
              className="font-display text-lg font-semibold italic"
              style={{ color: "#1a2a60" }}
            >
              &ldquo;Every expert was once a beginner. Consistent practice is
              the key to mastery.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
