"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";

const links = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Track Record", href: "#track-record" },
  { label: "About", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-900/95 backdrop-blur-sm border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-400 rounded-lg flex items-center justify-center">
              <span className="text-navy-900 font-bold text-sm">AS</span>
            </div>
            <span className="text-white font-serif font-bold text-xl">
              Apex Capital
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-navy-200 hover:text-gold-400 text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button href="#contact" size="sm">
              Schedule a Call
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-navy-900 border-t border-navy-800 px-4 pb-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-navy-200 hover:text-gold-400 transition-colors border-b border-navy-800"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4">
            <Button href="#contact" size="sm" className="w-full">
              Schedule a Call
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
