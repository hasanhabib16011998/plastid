import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  const directLinks = [
    { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin, external: true },
    { label: "GitHub", href: SITE_CONFIG.socials.github, external: true },
    { label: "Upwork", href: SITE_CONFIG.socials.upwork, external: true },
    { label: "Fiverr", href: SITE_CONFIG.socials.fiverr, external: true },
    { label: "WhatsApp", href: SITE_CONFIG.whatsappUrl, external: true },
    { label: "Email", href: `mailto:${SITE_CONFIG.email}`, external: false },
  ];

  return (
    <footer className="relative border-t border-edge/80 bg-obsidian/90 pt-14 pb-8">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Brand & Bio */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="font-display inline-flex items-center gap-2 text-2xl font-bold text-ink"
            >
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_hsl(110,75%,60%)]" />
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              <span className="font-medium text-ink">
                {SITE_CONFIG.fullName} — {SITE_CONFIG.roleLine}
              </span>{" "}
              ({SITE_CONFIG.location}).
            </p>
          </div>

          {/* Center: Quick Nav Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-accent uppercase">
              Quick Nav
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Direct Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-wider text-accent uppercase">
              Direct Links
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {directLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="rounded-full border border-edge bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-edge/60 pt-6 text-xs text-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights
            reserved.
          </p>
          <p>
            Built with Next.js App Router, Tailwind CSS &amp; AI-SEO (
            <a
              href="/llms.txt"
              className="text-accent underline-offset-4 hover:underline"
            >
              llms.txt
            </a>
            )
          </p>
        </div>
      </div>
    </footer>
  );
}
