import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";

const FEATURE_DEFAULTS = [
  { imgKey: "why_reliable_img", local: "images/why-reliable.png", title: "Reliable Cleaning",               description: "At S&J Elite Cleaning Services, We Understand That Inviting Someone Into Your Home Or Business Requires Complete Trust. That's Why Reliability Is At The Heart Of Everything We Do. We Arrive On Time, We Communicate Clearly, And We Never Cut Corners — Because Your Peace Of Mind Matters To Us." },
  { imgKey: "why_staff_img",    local: "images/why-staff.png",    title: "Fully Employed Staff",             description: "Your home is in safe hands with our team of fully employed, uniformed, and professionally trained staff. Insured, background-checked." },
  { imgKey: "why_health_img",   local: "images/why-health.png",   title: "Health. Safety. Sparkling Results.", description: "We follow our Safe Cleaning System - designed to prioritize the health and safety of our customers and team." },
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Why choose S&J Cleaning Service?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURE_DEFAULTS.map((feature, index) => {
            const imgSrc = resolveImg(get(feature.imgKey), feature.local, base);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col text-center"
              >
                <div className="mb-6 overflow-hidden rounded-2xl shadow-lg border border-slate-100">
                  <img
                    src={imgSrc}
                    alt={feature.title}
                    className="w-full h-64 object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
