import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { PROFILE } from "@/constants/profile";
import { NAV_LINKS } from "@/constants/nav";

const SOCIALS = [
  { label: "GitHub", href: PROFILE.socials.github, icon: Github },
  { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: Linkedin },
  { label: "LeetCode", href: PROFILE.socials.leetcode, icon: SiLeetcode },
  { label: "Email", href: PROFILE.socials.email, icon: Mail },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-10 pb-14 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Let&apos;s build something <span className="text-gradient">worth shipping.</span>
            </p>
            <a
              href={PROFILE.socials.email}
              className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-foreground"
            >
              {PROFILE.email}
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="grid size-10 place-items-center rounded-full ring-1 ring-white/10 text-muted transition-colors hover:text-foreground hover:ring-white/25"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/5 py-8 font-mono text-xs text-muted"
        >
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-white/5 py-6 font-mono text-[11px] text-muted-2 sm:flex-row sm:items-center">
          <p>
            © {year} {PROFILE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
          <p>Designed and developed from Rajkot, India.</p>
        </div>
      </div>
    </footer>
  );
}
