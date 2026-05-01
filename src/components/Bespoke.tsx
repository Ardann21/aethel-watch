import { motion } from 'motion/react';

export default function Bespoke() {
  return (
    <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596541604085-f538e1217e65?q=80&w=2560&auto=format&fit=crop" 
          alt="Watchmaker working on timepiece" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-forest/80 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-2xl text-sand">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-earth uppercase tracking-[0.2em] text-sm font-semibold mb-6"
          >
            Bespoke Services
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl mb-8 leading-tight"
          >
            Your story, <br />
            <span className="italic">cast in time.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sand/80 font-light leading-relaxed text-lg mb-12"
          >
            We offer exclusive bespoke commissions for discerning collectors. From custom dial materials—meteorite, malachite, to petrified wood—to personalized caseback engravings, our master watchmakers will work closely with you to bring your singular vision to life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a href="#contact" className="inline-block border border-sand text-sand px-8 py-3 uppercase tracking-widest text-sm hover:bg-sand hover:text-forest transition-colors duration-300">
              Request a Consultation
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
