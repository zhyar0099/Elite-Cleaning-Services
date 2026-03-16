import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useContent } from "@/context/ContentContext";

export function AboutUs() {
  const { get } = useContent();

  return (
    <section id="about" className="relative py-32 flex items-center justify-center">
      <div className="absolute inset-0 z-0 bg-slate-900">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <img
          src={`${import.meta.env.BASE_URL}images/join-us-bg.png`}
          alt="Join Us Background"
          className="w-full h-full object-cover opacity-80"
        />
      </div>
      <div className="container mx-auto px-4 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-10 drop-shadow-lg leading-tight">
            {get("aboutus_title")}
          </h2>
          <Button
            size="lg" variant="outline"
            className="text-lg px-10 py-6 border-2 border-white text-slate-900 bg-white hover:bg-slate-100 hover:text-primary transition-colors font-bold rounded-full"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            {get("aboutus_btn")}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
