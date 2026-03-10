import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="py-12 px-4 border-t border-border"
      style={{ background: "oklch(0.07 0.02 240)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <div className="font-display font-bold text-xl text-foreground">
              Shivaji Gunnala
            </div>
            <div className="font-sans text-sm text-muted-foreground mt-1">
              Aspiring Software Developer
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              data-ocid="footer.github.link"
              href="https://github.com/Shivaji-G"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              data-ocid="footer.linkedin.link"
              href="https://www.linkedin.com/in/shivaji-gunnala-a627b2381"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              data-ocid="footer.email.link"
              href="mailto:shivajigunnala09@gmail.com"
              className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          <div className="text-xs text-muted-foreground font-sans text-center space-y-1">
            <div>© {year} Shivaji Gunnala. All rights reserved.</div>
            <div>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
