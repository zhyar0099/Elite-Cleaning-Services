import { useState } from "react";
import { Link } from "wouter";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useContent } from "@/context/ContentContext";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { get } = useContent();

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <div className="bg-[#0f172a] text-white text-center py-2 text-sm font-medium z-50 relative w-full">
        <a href="tel:+14036717175" className="hover:text-primary transition-colors inline-block">
          {get("announcement")}
        </a>
      </div>
      <header className="sticky top-0 left-0 right-0 z-40 bg-white shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src={`${import.meta.env.BASE_URL}images/card-logo.png`}
                alt="S&J Elite Cleaning Services Logo"
                className="h-14 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-tight text-slate-900 tracking-tight">
                  S&J Elite
                </span>
                <span className="text-xs font-semibold text-primary tracking-wider uppercase">
                  Cleaning Services
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <div className="flex gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-[15px] font-semibold text-slate-700 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </nav>

            {/* Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 rounded-lg bg-slate-100 text-slate-900"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-slate-800 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                  <a href="tel:+14036717175" className="flex items-center gap-3 text-slate-700 p-3 bg-slate-50 rounded-xl">
                    <div className="bg-primary/10 p-2 rounded-full text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="font-medium">(403) 671-7175</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
