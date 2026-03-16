import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-lg shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="S&J Elite Cleaning Services Logo"
              className="h-10 w-10 object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className={`font-display font-bold text-xl leading-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900 lg:text-slate-900'} tracking-tight`}>
                S&J Elite
              </span>
              <span className="text-xs font-semibold text-primary tracking-wider uppercase">
                Cleaning Services
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6 bg-white/50 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 shadow-soft">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 mr-4 text-slate-700 font-medium">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Phone className="w-4 h-4" />
              </div>
              <a href="tel:+14036717175" className="hover:text-primary transition-colors">
                +1 (403) 671-7175
              </a>
            </div>
            <Button
              className="hidden md:inline-flex"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get a Quote
            </Button>
            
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
                  <span className="font-medium">+1 (403) 671-7175</span>
                </a>
                <Button
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Book a Cleaning
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
