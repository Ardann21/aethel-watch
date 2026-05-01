import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allProducts } from '../data/products';

export default function Collection() {
  return (
    <section id="collection" className="py-24 md:py-32 bg-sand">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl text-forest mb-4"
            >
              The Heritage Collection
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-ink/70 leading-relaxed font-light"
            >
              Each timepiece is crafted not just to measure moments, but to honor the quiet beauty of the natural world.
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link 
              to="/collection"
              className="flex items-center gap-2 text-sm uppercase tracking-widest text-pine hover:text-forest transition-colors whitespace-nowrap"
            >
              View Entire Collection <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {allProducts.slice(0, 3).map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group flex flex-col"
            >
              <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden mb-6 bg-sand-dark">
                {product.tag && (
                  <div className="absolute top-4 left-4 z-10 bg-sand px-3 py-1 text-xs uppercase tracking-wider text-forest font-medium">
                    {product.tag}
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Quick view overlay */}
                <div className="absolute inset-0 bg-forest/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-8 text-center">
                   <p className="text-sand text-sm font-light leading-relaxed">
                     {product.description}
                   </p>
                </div>
              </Link>
              
              <div className="flex justify-between items-start">
                <div>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-serif text-2xl text-forest mb-1 hover:text-pine transition-colors">{product.name}</h3>
                  </Link>
                  <p className="text-ink/60 text-sm font-light uppercase tracking-widest">{product.price}</p>
                </div>
                <Link to={`/product/${product.id}`} className="w-10 h-10 rounded-full border border-pine/30 flex items-center justify-center text-pine group-hover:border-pine group-hover:bg-pine group-hover:text-sand transition-all">
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
