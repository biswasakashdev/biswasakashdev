import Link from "next/link";
import { cn } from "@/lib/utils";
import { Mail, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/biswasakashdev",
    icon: FaGithub,
    ariaLabel: "GitHub",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/akash-biswas199",
    icon: FaLinkedin,
    ariaLabel: "LinkedIn",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/akashbiswas5190",
    icon: FaInstagram,
    ariaLabel: "Instagram",
  },
  {
    name: "Email",
    href: "mailto:akashbiswas5190@gmail.com",
    icon: Mail,
    ariaLabel: "Email",
  },
] as const;

const footerLinks = {
  About: [
    { name: "About Me", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Career", href: "/career" },
  ],
  Connect: [
    { name: "GitHub", href: "https://github.com/biswasakashdev" },
    { name: "LinkedIn", href: "https://linkedin.com/in/akash-biswas199" },
    { name: "Email", href: "mailto:akashbiswas5190@gmail.com" },
  ],
} as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-lg"
              aria-label="Home"
            >
              <span className="font-mono text-primary">AB</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Building distributed systems, cloud-native applications, and
              agentic AI systems. Currently exploring LangChain and LangGraph
              for intelligent agents.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className={cn(
                    "text-muted-foreground transition-colors hover:text-foreground",
                    "h-5 w-5 flex items-center justify-center",
                  )}
                >
                  <social.icon aria-hidden="true" />
                  <ExternalLink className="sr-only" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="About links">
            <h3 className="font-semibold">About</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.About.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect links">
            <h3 className="font-semibold">Connect</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.Connect.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold">Tech Stack</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "TypeScript",
                "JavaScript",
                "Python",
                "Go",
                "Rust",
                "Java",
                "React",
                "Next.js",
                "Node.js",
                "FastAPI",
                "Spring",
                "AWS",
                "Docker",
                "Kubernetes",
                "PostgreSQL",
                "MySQL",
                "Redis",
                "LangChain",
                "LangGraph",
              ].map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2 py-1 rounded border bg-muted/50 text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t pt-8 md:flex-row md:justify-between">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} Akash Biswas. Built with Next.js, Tailwind CSS, and
            shadcn/ui.
          </p>
          <p className="text-sm text-muted-foreground text-center md:text-right">
            Deployed on GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  );
}
