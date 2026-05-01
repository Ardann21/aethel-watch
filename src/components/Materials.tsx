import { motion } from 'motion/react';

const materials = [
  {
    title: "Aerospace Titanium",
    description: "Grade 5 titanium provides exceptional strength-to-weight ratio. Lighter than steel, completely hypoallergenic, and naturally resistant to corrosion.",
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Marine Bronze",
    description: "A living alloy that evolves with you. Our CuSn8 bronze develops a unique patina over time based on your environment and lifestyle.",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Sapphire Crystal",
    description: "Second only to diamond in hardness. Our double-domed sapphire crystals feature seven layers of anti-reflective coating for perfect clarity.",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Materials() {
  return (
    <section className="py-24 md:py-32 bg-sand-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16 md:flex justify-between items-end gap-8">
          <div className="max-w-2xl">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-earth uppercase tracking-[0.2em] text-sm font-semibold mb-4"
            >
              The Elements
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-forest mb-6"
            >
              Raw materials, <br/> refined for eternity.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-ink/70 font-light leading-relaxed max-w-sm mb-2"
          >
            We source only the finest elemental materials, chosen for their durability, 
            aesthetic depth, and ability to age gracefully alongside the wearer.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {materials.map((material, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-default"
            >
              <div className="aspect-square overflow-hidden mb-6 bg-sand">
                <img 
                  src={material.image} 
                  alt={material.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-serif text-2xl text-forest mb-3">{material.title}</h3>
              <p className="text-ink/70 font-light leading-relaxed text-sm">
                {material.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
