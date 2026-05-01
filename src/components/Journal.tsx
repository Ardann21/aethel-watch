import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    title: "The Art of Patina: Bronze in Watchmaking",
    category: "Craftsmanship",
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?q=80&w=800&auto=format&fit=crop",
    date: "Oct 12, 2026"
  },
  {
    title: "Finding Stillness in the Modern Era",
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop",
    date: "Sep 28, 2026"
  }
];

export default function Journal() {
  return (
    <section id="journal" className="py-24 md:py-32 bg-sand">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
           <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl text-forest"
            >
              The Journal
            </motion.h2>
            <motion.a 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              href="#" 
              className="flex items-center gap-2 text-sm uppercase tracking-widest text-pine hover:text-forest transition-colors"
            >
              Read All Entries <ArrowRight size={16} />
            </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {articles.map((article, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/9] overflow-hidden mb-6">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center justify-between text-xs tracking-widest uppercase text-earth mb-3">
                <span>{article.category}</span>
                <span>{article.date}</span>
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl text-forest group-hover:text-pine transition-colors">
                {article.title}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
