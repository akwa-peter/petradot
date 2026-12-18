import Link from "next/link";
import Logo from "./Logo";
import { Container } from "./ui";
import { CONTACT } from "@/lib/data";

const columns = [
  {
    title: "Services",
    links: [
      { name: "Mobile apps", href: "/#services" },
      { name: "UI/UX design", href: "/#services" },
      { name: "Backend & cloud", href: "/#services" },
    ],
  },
  {
    title: "Products",
    links: [
      { name: "POS terminals", href: "/products#pos" },
      { name: "Staff laptops", href: "/products#laptops" },
      { name: "Accessories", href: "/products#support" },
    ],
  },
];

const Footer = ({ compact = false }: { compact?: boolean }) => {
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <footer className="bg-ink text-[13px] text-on-ink-meta">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-7">
          <Logo onInk small />
          <span>
            © {year} Petradot · {CONTACT.city} · {CONTACT.email}
          </span>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-ink-rule bg-ink text-on-ink">
      <Container className="flex flex-wrap justify-between gap-12 pb-10 pt-14">
        <div className="flex flex-[1_1_260px] flex-col gap-3">
          <Logo onInk />
          <span className="max-w-[280px] text-sm">
            Software, POS terminals and business laptops. {CONTACT.city}.
          </span>
        </div>
        {columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-2.5 text-sm">
            <span className="font-semibold text-white">{col.title}</span>
            {col.links.map((link) => (
              <Link key={link.name} href={link.href} className="text-on-ink hover:text-white">
                {link.name}
              </Link>
            ))}
          </div>
        ))}
        <div className="flex flex-col gap-2.5 text-sm">
          <span className="font-semibold text-white">Contact</span>
          <a href={`mailto:${CONTACT.email}`} className="text-on-ink hover:text-white">
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneHref} className="text-on-ink hover:text-white">
            {CONTACT.phone}
          </a>
          <span>{CONTACT.city}</span>
        </div>
      </Container>
      <Container className="border-t border-ink-rule pb-8 pt-5 text-[13px] text-on-ink-meta">
        © {year} Petradot. All rights reserved.
      </Container>
    </footer>
  );
};

export default Footer;
