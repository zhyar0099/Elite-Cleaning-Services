import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 bg-white p-3 rounded-2xl w-max">
              <img
                src={`${import.meta.env.BASE_URL}images/logo.png`}
                alt="S&J Elite Cleaning Services Logo"
                className="h-10 w-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none text-slate-900">
                  S&J Elite
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Delivering premium, reliable, and thorough cleaning services for homes and businesses. Your satisfaction is our top priority.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Residential Cleaning</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Commercial Cleaning</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Deep Cleaning</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Move In/Out</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> About Us</a></li>
              <li><a href="#why-us" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Get in Touch</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="tel:+14036717175" className="flex items-start gap-3 hover:text-white transition-colors group">
                  <div className="mt-0.5 bg-white/10 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="mt-1">+1 (403) 671-7175</span>
                </a>
              </li>
              <li>
                <a href="mailto:sj.elitecleaning@gmail.com" className="flex items-start gap-3 hover:text-white transition-colors group">
                  <div className="mt-0.5 bg-white/10 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="mt-1 break-all">sj.elitecleaning@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 bg-white/10 p-2 rounded-full">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="mt-1">Serving the local area with dedicated staff.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} S&J Elite Cleaning Services. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
