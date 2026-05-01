import { motion } from 'motion/react';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { allProducts } from '../data/products';
import React, { useEffect, useState } from 'react';

export default function InquiryPage() {
  const { id } = useParams();
  const product = id ? allProducts.find(p => p.id === Number(id)) : null;
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <main className="pt-32 pb-24 min-h-screen bg-sand">
      <Helmet>
        <title>Inquire | AeroKron</title>
        <meta name="description" content="Contact AeroKron for inquiries about our timepieces, service, or highly bespoke commissions." />
      </Helmet>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <Link to={product ? `/product/${product.id}` : "/collection"} className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink/50 hover:text-pine transition-colors mb-12">
          <ArrowLeft size={16} /> {product ? "Back to Product" : "Back to Collection"}
        </Link>
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif text-forest mb-6"
          >
            {product ? "Inquire About This Piece" : "General Inquiry"}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-lg text-ink/70 font-light"
          >
            {product 
              ? "Our concierges are available to discuss availability, specifications, and acquisition details." 
              : "Contact our dedicated team for any questions regarding our collections or services."}
          </motion.p>
        </div>

        <div className={`grid grid-cols-1 ${product ? 'lg:grid-cols-5 gap-16' : 'max-w-2xl mx-auto'}`}>
          {/* Product Preview */}
          {product && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="aspect-[4/5] bg-sand-dark overflow-hidden p-6 relative flex flex-col justify-end">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent"></div>
                <div className="relative z-10 text-sand">
                  <span className="text-xs uppercase tracking-[0.2em] mb-2 block">{product.category}</span>
                  <h3 className="font-serif text-2xl mb-1">{product.name}</h3>
                  <p className="text-sm font-light opacity-80">{product.price}</p>
                </div>
              </div>
              <div className="bg-sand-dark p-6 border border-pine/10">
                <div className="flex items-start gap-4 text-forest mb-4">
                  <Clock size={20} className="mt-1" />
                  <div>
                    <h4 className="text-sm font-medium uppercase tracking-wider mb-1">Concierge Service</h4>
                    <p className="text-sm font-light text-ink/70">Expect a tailored response from our specialists within 24 hours.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: product ? 20 : 0, y: product ? 0 : 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={product ? "lg:col-span-3" : ""}
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12 px-6 bg-sand-dark/50 border border-pine/10">
                <CheckCircle size={48} className="text-pine" />
                <div>
                  <h3 className="text-2xl font-serif text-forest mb-2">Inquiry Received</h3>
                  <p className="text-ink/70 font-light">
                    Thank you for reaching out. One of our concierges will review your request and contact you within 24 hours.
                  </p>
                </div>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-pine uppercase tracking-widest text-xs font-medium hover:text-forest transition-colors mt-4"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-xs uppercase tracking-widest text-forest font-medium">First Name *</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      required 
                      className="w-full bg-transparent border-b border-pine/20 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:border-forest transition-colors rounded-none"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-xs uppercase tracking-widest text-forest font-medium">Last Name *</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      required 
                      className="w-full bg-transparent border-b border-pine/20 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:border-forest transition-colors rounded-none"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-forest font-medium">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full bg-transparent border-b border-pine/20 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:border-forest transition-colors rounded-none"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs uppercase tracking-widest text-forest font-medium">Phone Number (Optional)</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-transparent border-b border-pine/20 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:border-forest transition-colors rounded-none"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-forest font-medium">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-transparent border-b border-pine/20 py-3 text-ink placeholder:text-ink/30 focus:outline-none focus:border-forest transition-colors resize-none rounded-none"
                    placeholder={product ? `I am interested in acquiring the ${product.name}. Please provide more information.` : "How can we assist you?"}
                    defaultValue={product ? `I am interested in acquiring the ${product.name}. Please provide more information.` : ""}
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-forest text-sand py-4 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-pine transition-colors">
                  Send Inquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
