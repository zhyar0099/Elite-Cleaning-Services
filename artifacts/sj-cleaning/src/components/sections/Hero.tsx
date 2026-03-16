import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0 bg-slate-900">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55 z-10" />

        {/* Video */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setVideoLoaded(true)}
          style={{ opacity: videoLoaded ? 1 : 0, transition: "opacity 0.8s ease" }}
        >
          <source src={`${import.meta.env.BASE_URL}videos/hero-cleaning-video.mp4`} type="video/mp4" />
        </video>

        {/* Fallback image shown until video loads */}
        {!videoLoaded && (
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Professional cleaning service"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
      </div>

      {/* HERO CONTENT */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center flex flex-col items-center pt-32 pb-20 lg:pt-48 lg:pb-32">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white px-5 py-2 rounded-full text-sm font-semibold mb-6"
          >
            <MapPin className="w-4 h-4 text-teal-300" />
            Proudly Serving Calgary, Alberta, Canada
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 drop-shadow-lg"
          >
            S&J Elite Cleaning Services for Every Need
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl sm:text-2xl text-slate-100 font-bold mb-12 leading-relaxed drop-shadow-md max-w-3xl mx-auto"
          >
            Professional Cleaning for Move-in / Move-out, Post-Construction, Commercial, Residential / Office, Event Cleaning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              className="text-xl px-14 py-8 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform duration-300"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              BOOK NOW!
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
