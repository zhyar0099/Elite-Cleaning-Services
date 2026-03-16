import { motion } from "framer-motion";

const services = [
  "Residential Cleaning Services",
  "Commercial Cleaning Services",
  "Move-In/Move-Out Cleaning",
  "Post-Construction Cleaning",
  "Event Cleaning Services",
  "Pub/Restaurant Cleaning",
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 relative border-t border-slate-200/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Cleaning Services Offered
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            We provide comprehensive cleaning for homes, offices, warehouses, events, and post-construction sites.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-soft border border-slate-100 hover:shadow-xl transition-all duration-300 relative aspect-square flex items-end"
            >
              {/* Image Placeholder BG (we'll just use a gradient placeholder or a generic image styling since we only have two images available) */}
              <div className="absolute inset-0 bg-slate-200">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10" />
                 {/* For the placeholder, using the hero-bg or about-team so it isn't empty, tinted */}
                 <img 
                  src={`${import.meta.env.BASE_URL}images/about-team.png`} 
                  alt={service}
                  className="w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-700" 
                 />
              </div>
              
              <div className="relative z-20 p-6 w-full">
                <h3 className="text-xl sm:text-2xl font-bold text-white text-center">{service}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
