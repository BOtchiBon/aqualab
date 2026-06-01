"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/products", label: "المنتجات" },
  { href: "/solutions", label: "الحلول" },
  { href: "/industries", label: "القطاعات" },
  { href: "/insights", label: "المعرفة" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      <div className="glass-light mx-4 mt-4 rounded-2xl shadow-sm md:mx-6">
        <div className="container-wide flex h-16 items-center justify-between md:h-20">
          <Logo size="md" className="me-2" />

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-charcoal transition-colors hover:bg-primary/5 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              href={getWhatsAppUrl()}
              external
              variant="ghost"
              size="sm"
              className="text-primary"
            >
              <MessageCircle className="h-4 w-4" />
              واتساب
            </Button>
            <Button href="/quote" variant="accent" size="sm">
              اطلب عرض سعر
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="القائمة"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300 lg:hidden",
            open ? "max-h-96 border-t border-primary/10" : "max-h-0"
          )}
        >
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium hover:bg-primary/5"
              >
                {link.label}
              </Link>
            ))}
            <Button
              href={getWhatsAppUrl()}
              external
              variant="ghost"
              size="sm"
              className="mt-2 justify-start"
            >
              واتساب
            </Button>
            <Button href="/quote" variant="accent" size="sm" className="mt-2">
              اطلب عرض سعر
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
