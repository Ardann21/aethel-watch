import { motion } from 'motion/react';
import { Shield, Cog, Droplets } from 'lucide-react';

export default function Craftsmanship() {
  const features = [
    {
      icon: <Cog size={32} className="text-earth-dark mb-6" />,
      title: "Swiss Precision",
      desc: "Each timepiece is powered by an ultra-reliable Swiss kinetic movement, meticulously calibrated to ensure unparalleled accuracy."
    },
    {
      icon: <Shield size={32} className="text-earth-dark mb-6" />,
      title: "Enduring Materials",
      desc: "Forged from aerospace-grade titanium and domed sapphire crystal, crafted to withstand the elements while maintaining a feather-light feel."
    },
    {
      icon: <Droplets size={32} className="text-earth-dark mb-6" />,
      title: "Element Resistant",
      desc: "Sealed to perfection with a 10 ATM rating, ensuring your timepiece stays pristine whether you're caught in a storm or diving into the deep."
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-sand-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-earth uppercase tracking-[0.2em] text-sm font-semibold mb-4"
          >
            The Atélier
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-forest"
          >
            Uncompromising Craftsmanship
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {features.map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center text-center"
            >
              {feat.icon}
              <h3 className="font-serif text-2xl text-forest mb-4">{feat.title}</h3>
              <p className="text-ink/70 font-light leading-relaxed max-w-sm">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
