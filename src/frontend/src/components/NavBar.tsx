import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

const ocids = [
  "nav.home.link",
  "nav.about.link",
  "nav.skills.link",
  "nav.projects.link",
  "nav.journey.link",
  "nav.github.link",
  "nav.contact.link",
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
      style={
        scrolled
          ? { backgroundColor: "oklch(0.07 0.02 240 / 0.92)" }
          : undefined
      }
    >
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-display font-bold text-white"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.60 0.22 240), oklch(0.75 0.18 220))",
          }}
        >
          SG
        </div>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <button
                type="button"
                data-ocid={ocids[i]}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-1.5 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-white/5"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            data-ocid="nav.resume.button"
            variant="outline"
            size="sm"
            asChild
            className="hidden sm:inline-flex border-primary/40 text-primary hover:bg-primary/10 hover:text-primary"
          >
            <a href="/resume.pdf">Download Resume</a>
          </Button>
          <button
            type="button"
            data-ocid="nav.menu.toggle"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="md:hidden fixed inset-0 top-16 backdrop-blur-xl flex flex-col items-center justify-center gap-6 z-40"
          style={{ backgroundColor: "oklch(0.07 0.02 240 / 0.98)" }}
        >
          {navLinks.map((link, i) => (
            <button
              type="button"
              key={link.href}
              data-ocid={ocids[i]}
              onClick={() => scrollTo(link.href)}
              className="text-2xl font-display font-semibold text-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </button>
          ))}
          <Button
            data-ocid="nav.resume.button"
            variant="outline"
            asChild
            className="mt-4 border-primary/40 text-primary hover:bg-primary/10"
          >
            <a href="/resume.pdf">Download Resume</a>
          </Button>
        </div>
      )}
    </header>
  );
}
