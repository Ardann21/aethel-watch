import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { allProducts } from '../data/products';

export default function CollectionPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts = allProducts.filter(product => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Limited Edition') return product.tag === 'Limited Edition';
    return product.category === activeFilter;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-sand">
      <Helmet>
        <title>Collection | AeroKron</title>
        <meta name="description" content="Explore our collection of mechanical and automatic aerospace titanium watches." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl text-forest mb-6"
          >
            The Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-ink/70 font-light leading-relaxed text-lg"
          >
            Discover our complete repertoire of timepieces. Every piece is an invitation to pause, appreciate, and carry a fragment of nature’s quiet majesty on your wrist.
          </motion.p>
        </div>

        {/* Filters (UI Only) */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mb-16 border-y border-pine/10 py-6 text-sm uppercase tracking-widest font-medium"
        >
          {['All', 'Automatic', 'Quartz', 'Limited Edition'].map(filter => (
            <button 
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`${activeFilter === filter ? 'text-forest border-b-2 border-forest' : 'text-ink/50 hover:text-ink'} pb-1 transition-colors cursor-pointer`}
            >
              {filter === 'All' ? 'All Timepieces' : filter}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-10">
          {filteredProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (index % 3) * 0.15, duration: 0.6 }}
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
    </main>
  );
}
