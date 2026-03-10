import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useInView } from "@/hooks/useInView";
import { Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "shivajigunnala09@gmail.com",
    href: "mailto:shivajigunnala09@gmail.com",
    ocid: "contact.email.link",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Shivaji-G",
    href: "https://github.com/Shivaji-G",
    ocid: "contact.github.link",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/shivaji-gunnala",
    href: "https://www.linkedin.com/in/shivaji-gunnala-a627b2381",
    ocid: "contact.linkedin.link",
  },
];

export function ContactSection() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thanks! I'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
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
              Get In Touch
            </h2>
            <div
              className="w-12 h-1 rounded-full"
              style={{ background: "oklch(0.60 0.22 240)" }}
            />
            <p className="text-muted-foreground font-sans mt-4">
              Have a question or want to connect? Drop me a message.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    data-ocid={link.ocid}
                    className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors group"
                  >
                    <div
                      className="p-2 rounded-lg"
                      style={{ background: "oklch(0.60 0.22 240 / 0.15)" }}
                    >
                      <Icon
                        size={20}
                        style={{ color: "oklch(0.65 0.20 240)" }}
                      />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-sans">
                        {link.label}
                      </div>
                      <div className="text-sm font-sans font-medium text-foreground group-hover:text-primary transition-colors">
                        {link.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label
                  htmlFor="contact-name"
                  className="font-sans text-sm text-muted-foreground mb-1.5 block"
                >
                  Name
                </Label>
                <Input
                  id="contact-name"
                  data-ocid="contact.name.input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="bg-input border-border font-sans"
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-email"
                  className="font-sans text-sm text-muted-foreground mb-1.5 block"
                >
                  Email
                </Label>
                <Input
                  id="contact-email"
                  data-ocid="contact.email.input"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  required
                  className="bg-input border-border font-sans"
                />
              </div>
              <div>
                <Label
                  htmlFor="contact-message"
                  className="font-sans text-sm text-muted-foreground mb-1.5 block"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.message.textarea"
                  placeholder="Your message..."
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  required
                  className="bg-input border-border font-sans resize-none"
                />
              </div>
              <Button
                data-ocid="contact.submit.button"
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
