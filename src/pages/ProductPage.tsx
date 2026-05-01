import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { allProducts } from '../data/products';
import { useEffect, useState } from 'react';

export default function ProductPage() {
  const { id } = useParams();
  const product = allProducts.find(p => p.id === Number(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrentImageIndex(0);
  }, [id]);

  if (!product) {
    return (
      <main className="pt-32 pb-24 min-h-screen bg-sand flex items-center justify-center">
        <Helmet><title>Product Not Found | AeroKron</title></Helmet>
        <div className="text-center">
          <h1 className="font-serif text-3xl text-forest mb-4">Product Not Found</h1>
          <Link to="/collection" className="text-pine uppercase tracking-widest text-sm hover:underline">
            Return to Collection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-24 min-h-screen bg-sand">
      <Helmet>
        <title>{product.name} | AeroKron</title>
        <meta name="description" content={product.description} />
      </Helmet>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Link to="/collection" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink/50 hover:text-pine transition-colors mb-12">
          <ArrowLeft size={16} /> Back to Collection
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="relative aspect-[4/5] bg-sand-dark overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[currentImageIndex]} 
                  alt={`${product.name} detail ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              {product.images.length > 1 && (
                <>
                  <button 
                    onClick={() => setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-sand/80 text-forest opacity-0 group-hover:opacity-100 transition-opacity hover:bg-sand"
                    aria-label="Previous image"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button 
                    onClick={() => setCurrentImageIndex((prev) => (prev + 1) % product.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-sand/80 text-forest opacity-0 group-hover:opacity-100 transition-opacity hover:bg-sand"
                    aria-label="Next image"
                  >
                    <ArrowRight size={20} />
                  </button>
                </>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`aspect-square bg-sand-dark overflow-hidden ${currentImageIndex === i ? 'ring-2 ring-forest' : 'opacity-60 hover:opacity-100 transition-opacity'}`}
                  >
                    <img 
                      src={img} 
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-32 self-start"
          >
            {product.tag && (
              <span className="inline-block bg-sand-dark px-3 py-1 text-xs uppercase tracking-wider text-forest font-medium border border-pine/10 mb-6">
                {product.tag}
              </span>
            )}
            <h1 className="font-serif text-5xl md:text-6xl text-forest mb-4">
              {product.name}
            </h1>
            <p className="text-ink/50 text-sm font-light uppercase tracking-widest mb-8">
              {product.price}
            </p>
            
            <p className="text-ink/80 leading-relaxed font-light mb-12 text-lg">
              {product.fullDescription}
            </p>

            <div className="mb-12">
              <h3 className="text-sm uppercase tracking-[0.2em] text-forest font-medium mb-6 border-b border-pine/10 pb-2">
                Technical Specifications
              </h3>
              <ul className="space-y-4">
                {product.specs.map((spec, i) => (
                  <li key={i} className="flex justify-between text-sm font-light">
                    <span className="text-ink/60">{spec.label}</span>
                    <span className="text-forest text-right">{spec.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link to={`/inquire/${product.id}`} className="flex items-center justify-center gap-3 w-full bg-forest text-sand py-4 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-pine transition-colors">
              Inquire About This Piece <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
