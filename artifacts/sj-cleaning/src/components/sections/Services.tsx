import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";

const SERVICE_KEYS = [
  { nameKey: "services_name_residential",  imgKey: "services_residential_img", local: "images/service-residential.png" },
  { nameKey: "services_name_commercial",   imgKey: "services_commercial_img",  local: "images/service-commercial.png" },
  { nameKey: "services_name_moveinout",    imgKey: "services_moveinout_img",   local: "images/service-moveinout.png" },
  { nameKey: "services_name_construction", imgKey: "services_construction_img",local: "images/service-construction.png" },
  { nameKey: "services_name_event",        imgKey: "services_event_img",       local: "images/service-event.png" },
  { nameKey: "services_name_pub",          imgKey: "services_pub_img",         local: "images/service-pub.png" },
];

function resolveImg(val: string, local: string, base: string): string {
  if (val && (val.startsWith("http://") || val.startsWith("https://"))) return val;
  return `${base}${local}`;
}

export function Services() {
  const { get } = useContent();
  const base = import.meta.env.BASE_URL;

  return (
    <section id="services" className="py-24 bg-slate-50 relative border-t border-slate-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            {get("services_title")}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }} className="text-lg text-slate-600"
          >
            <p className="mb-4">{get("services_intro")}</p>
            <ul className="inline-flex flex-col items-start gap-2 text-base text-slate-700">
              {["services_list_1","services_list_2","services_list_3","services_list_4","services_list_5","services_list_6","services_list_7"].map(k => (
                get(k) ? <li key={k}>{get(k)}</li> : null
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {SERVICE_KEYS.map((s, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-soft border border-slate-100 hover:shadow-xl transition-all duration-300 relative aspect-square flex items-end"
            >
              <div className="absolute inset-0 bg-slate-200">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10" />
                <img
                  src={resolveImg(get(s.imgKey), s.local, base)}
                  alt={get(s.nameKey)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative z-20 p-6 w-full">
                <h3 className="text-xl sm:text-2xl font-bold text-white text-center">{get(s.nameKey)}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
