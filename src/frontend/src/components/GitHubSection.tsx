import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";
import { Github } from "lucide-react";

export function GitHubSection() {
  const [ref, inView] = useInView();

  return (
    <section id="github" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref}
          className={`animate-on-scroll${inView ? " in-view" : ""} relative rounded-2xl border border-border overflow-hidden`}
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.60 0.22 240 / 0.12) 0%, oklch(0.09 0.02 240) 70%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle, oklch(0.60 0.22 240 / 0.4) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 text-center py-16 px-6">
            <div className="flex justify-center mb-6">
              <div
                className="p-5 rounded-2xl"
                style={{ background: "oklch(0.60 0.22 240 / 0.15)" }}
              >
                <Github size={48} style={{ color: "oklch(0.65 0.20 240)" }} />
              </div>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Check Out My Code
            </h2>
            <p className="font-sans text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
              Browse my repositories to see C++ projects, DSA practice programs,
              and more. All code is open and available for reference.
            </p>
            <Button
              data-ocid="github.profile.button"
              size="lg"
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold px-8"
            >
              <a
                href="https://github.com/Shivaji-G"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit GitHub Profile →
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
