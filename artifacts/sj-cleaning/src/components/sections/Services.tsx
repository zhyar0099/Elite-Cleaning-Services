import { motion } from "framer-motion";

const services = [
  { name: "Residential Cleaning Services", image: "images/service-residential.png" },
  { name: "Commercial Cleaning Services", image: "images/service-commercial.png" },
  { name: "Move-In/Move-Out Cleaning", image: "images/service-moveinout.png" },
  { name: "Post-Construction Cleaning", image: "images/service-construction.png" },
  { name: "Event Cleaning Services", image: "images/service-event.png" },
  { name: "Pub/Restaurant Cleaning", image: "images/service-pub.png" },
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
            We provide comprehensive cleaning for homes, offices, warehouses, events, and post-construction sites — exclusively in Calgary, Alberta, Canada.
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
              <div className="absolute inset-0 bg-slate-200">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10" />
                 <img 
                  src={`${import.meta.env.BASE_URL}${service.image}`} 
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                 />
              </div>
              
              <div className="relative z-20 p-6 w-full">
                <h3 className="text-xl sm:text-2xl font-bold text-white text-center">{service.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
