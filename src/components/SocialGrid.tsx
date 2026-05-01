import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const socialImages = [
  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1585123334902-154dfae3e1c6?q=80&w=600&auto=format&fit=crop"
];

export default function SocialGrid() {
  return (
    <section className="py-24 bg-sand border-t border-pine/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center text-center mb-12">
          <Instagram size={24} className="text-earth mb-4" />
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-forest mb-3"
          >
            #AethelJourney
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-ink/70 font-light max-w-lg"
          >
            Discover how our community wears and experiences their timepieces across the globe. Follow us on Instagram.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {socialImages.map((src, i) => (
            <motion.a 
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative group overflow-hidden aspect-square block bg-sand-dark"
            >
              <img 
                src={src} 
                alt="Instagram post" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-forest/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram size={32} className="text-sand" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
