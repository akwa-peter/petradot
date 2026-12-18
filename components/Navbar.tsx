"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { Container, buttonStyles } from "./ui";

const navItems = [
  { name: "Services", href: "/#services" },
  { name: "Products", href: "/products" },
  { name: "Work", href: "/#work" },
  { name: "Clients", href: "/#clients" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    !href.includes("#") && pathname.replace(/\/$/, "") === href;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                isActive(item.href)
                  ? "pb-1 text-accent shadow-[inset_0_-2px_0_var(--color-accent)]"
                  : "text-ink hover:text-accent"
              }
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className={`${buttonStyles.ink} min-h-11 px-5 py-3 text-[15px] max-md:hidden`}
        >
          Request a quote
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-stone md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
        </button>
      </Container>

      {isOpen && (
        <nav aria-label="Mobile" className="border-t border-line md:hidden">
          <Container className="flex flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex min-h-11 items-center border-b border-line py-3 font-medium ${
                  isActive(item.href) ? "text-accent" : "text-ink"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className={`${buttonStyles.ink} my-4`}
            >
              Request a quote
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
