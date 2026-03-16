import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[85vh] flex items-center">
      {/* Background with dark overlay */}
      <div className="absolute inset-0 z-0 bg-slate-900">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Sparkling clean interior"
          className="w-full h-full object-cover object-center opacity-80"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center flex flex-col items-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 drop-shadow-lg"
          >
            S&J Elite Cleaning Services for Every Need
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl sm:text-2xl text-slate-100 font-bold mb-10 leading-relaxed drop-shadow-md max-w-3xl mx-auto"
          >
            Professional Cleaning for Move-in / Move-out, Post-Construction, Commercial, Residential / Office, Event Cleaning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              className="text-lg px-12 py-8 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              BOOK NOW!
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
