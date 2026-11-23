import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  XSocial,
} from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Phones & tablets", href: "#services" },
      { label: "Laptops & PCs", href: "#services" },
      { label: "AC & cooling", href: "#services" },
      { label: "Home appliances", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About FixMate", href: "#why-fixmate" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Become a technician", href: "#final-cta" },
      { label: "Sign in", href: "/sign-in" },
    ],
  },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "X", href: "https://x.com", Icon: XSocial },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line/70 bg-[#070c17]">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-3 sm:gap-10 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
          <div className="max-w-sm sm:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-4 text-[13px] leading-6 text-muted">
              Smart device and home appliance repair, with verified technicians
              you can check before you book.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-9 place-items-center rounded-lg border border-line bg-white/[0.02] text-muted transition-colors hover:border-brand/50 hover:bg-brand/10 hover:text-brand-soft"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-[13px] text-muted">
              <li>
                <a
                  href="mailto:support@fixmate.example"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-ink"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-soft/80" />
                  support@fixmate.example
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801700000000"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-ink"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-soft/80" />
                  +880 1700 000 000
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-soft/80" />
                Dhanmondi, Dhaka, Bangladesh
              </li>
            </ul>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/[0.07] px-3 py-1.5 text-[11px] text-success">
              <span className="size-1.5 rounded-full bg-success" />
              Support online · 8am–10pm
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line/60 pt-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FixMate. Design prototype with sample data.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#top" className="transition-colors hover:text-ink">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-ink">
              Terms
            </a>
            <a href="#top" className="transition-colors hover:text-ink">
              Warranty policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
