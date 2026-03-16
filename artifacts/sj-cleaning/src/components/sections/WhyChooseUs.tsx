import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";

const FEATURES = [
  { imgKey: "why_reliable_img", titleKey: "why_reliable_title", descKey: "why_reliable_desc", local: "images/why-reliable.png" },
  { imgKey: "why_staff_img",    titleKey: "why_staff_title",    descKey: "why_staff_desc",    local: "images/why-staff.png" },
  { imgKey: "why_health_img",   titleKey: "why_health_title",   descKey: "why_health_desc",   local: "images/why-health.png" },
];

function resolveImg(val: string, local: string, base: string): string {
  if (val && (val.startsWith("http://") || val.startsWith("https://"))) return val;
  return `${base}${local}`;
}

export function WhyChooseUs() {
  const { get } = useContent();
  const base = import.meta.env.BASE_URL;

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            {get("whychoose_title")}
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURES.map((f, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: index * 0.1 }}
              className="flex flex-col text-center"
            >
              <div className="mb-6 overflow-hidden rounded-2xl shadow-lg border border-slate-100">
                <img
                  src={resolveImg(get(f.imgKey), f.local, base)}
                  alt={get(f.titleKey)}
                  className="w-full h-64 object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{get(f.titleKey)}</h3>
              <p className="text-slate-600 leading-relaxed">{get(f.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
