"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoImage from "@/assets/images/logo.svg";
import Button from "@/components/Button";
import { useLenis } from "lenis/react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Features", href: "#features" },
  { label: "Integrations", href: "#integrations" },
  { label: "FAQs", href: "#faqs" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const lenis = useLenis();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Start the signup flow from any "Get Started" button.
  const goToSignup = () => {
    closeMenu();
    if (lenis) {
      lenis.scrollTo("#signup");
    } else {
      document.getElementById("signup")?.scrollIntoView();
    }
    document.getElementById("email")?.focus({ preventScroll: true });
  };

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header id="top" className="sticky top-0 z-50 w-full bg-neutral-950/80 py-3 backdrop-blur sm:py-4">
      <div className="container">
        <div className="flex items-center justify-between rounded-xl border border-white/15 px-3 py-2 sm:px-4 lg:rounded-full lg:px-6">
          {/* Logo */}
          <a href="#top" className="flex-shrink-0 rounded-full">
            <Image
              src={logoImage}
              alt="Layers logo"
              className="h-7 w-auto sm:h-8"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden select-none items-center gap-6 text-base font-semibold text-white lg:flex xl:gap-8">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onMouseEnter={() => setHoveredLink(href)}
                onMouseLeave={() => setHoveredLink(null)}
                onFocus={() => setHoveredLink(href)}
                onBlur={() => setHoveredLink(null)}
                className="relative rounded-md py-1 transition-colors duration-200 hover:text-lime-400"
              >
                {label}
                {hoveredLink === href && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-lime-400"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Actions & hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="primary"
              size="sm"
              className="hidden whitespace-nowrap lg:inline-flex"
              onClick={goToSignup}
            >
              Get Started
            </Button>

            <button
              onClick={toggleMenu}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-md transition hover:bg-white/10 lg:hidden"
              type="button"
            >
              {isOpen ? (
                <X size={24} className="text-white" aria-hidden="true" />
              ) : (
                <Menu size={24} className="text-white" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-2 select-none overflow-hidden rounded-xl border border-white/15 bg-neutral-950/95 px-4 py-2 backdrop-blur lg:hidden"
            >
              <ul className="flex flex-col">
                {navLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={closeMenu}
                      className="block rounded-lg px-2 py-3 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white/5 hover:text-lime-400"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="px-2 pb-3 pt-2">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={goToSignup}
                >
                  Get Started
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
