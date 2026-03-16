import { Mail, Phone, MapPin } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export function Footer() {
  const { get } = useContent();
  const phone = get("footer_phone");
  const email = get("footer_email");

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center justify-center gap-6 mb-8">
          <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-white transition-colors text-lg font-medium">
            <Mail className="w-5 h-5" />
            {email}
          </a>
          <a href={`tel:${phone.replace(/\D/g, "")}`} className="flex items-center gap-3 hover:text-white transition-colors text-lg font-medium">
            <Phone className="w-5 h-5" />
            {phone}
          </a>
          <div className="flex items-center gap-3 text-lg font-medium text-slate-400">
            <MapPin className="w-5 h-5 text-teal-400" />
            {get("footer_location")}
          </div>
        </div>
        <div className="border-t border-slate-800/50 pt-8 mt-8">
          <p className="text-sm text-slate-500">
            S&J Elite Cleaning Services © {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
