import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

const CODE_STRINGS = [
  "#include",
  "int main()",
  "{}",
  "[]",
  "O(n)",
  "DSA",
  "C++",
  "//",
  "cout<<",
  "while",
  "for",
  "class",
  "struct",
  "return 0",
  "void",
  "int",
  "bool",
  "nullptr",
  "vector",
  "std::",
  "#define",
  "O(log n)",
  "sort()",
  "push_back",
  "if else",
  "switch",
  "break",
  "continue",
  "sizeof",
  "new",
  "delete",
];

interface Particle {
  x: number;
  y: number;
  text: string;
  speed: number;
  opacity: number;
  size: number;
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        text: CODE_STRINGS[Math.floor(Math.random() * CODE_STRINGS.length)],
        speed: 0.2 + Math.random() * 0.4,
        opacity: 0.03 + Math.random() * 0.06,
        size: 10 + Math.random() * 8,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#7ab3f5";
        ctx.font = `${p.size}px 'JetBrains Mono', monospace`;
        ctx.fillText(p.text, p.x, p.y);
        p.y -= p.speed;
        if (p.y < -30) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
          p.text =
            CODE_STRINGS[Math.floor(Math.random() * CODE_STRINGS.length)];
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.60 0.22 240 / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="inline-block mb-4 px-3 py-1 rounded-full border border-primary/30 text-primary text-xs font-sans tracking-widest uppercase">
          B.Tech Student · Software Developer
        </div>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-4">
          <span className="gradient-text">Aspiring Software</span>
          <br />
          <span className="gradient-text">Developer</span>
        </h1>
        <p className="font-display text-xl sm:text-2xl text-muted-foreground mb-2 font-medium">
          C++ &amp; Data Structures Learner
        </p>
        <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
          B.Tech student currently learning C++ and Data Structures &amp;
          Algorithms, passionate about programming, problem solving, and
          improving coding skills every day.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            data-ocid="hero.work.button"
            size="lg"
            onClick={() => scrollTo("#projects")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold px-8"
          >
            View My Work
          </Button>
          <Button
            data-ocid="hero.contact.button"
            size="lg"
            variant="outline"
            onClick={() => scrollTo("#contact")}
            className="border-primary/40 text-primary hover:bg-primary/10 font-display font-semibold px-8"
          >
            Get In Touch
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-primary/60">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}
