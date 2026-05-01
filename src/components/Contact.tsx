import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-sand">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-5xl text-forest mb-6"
            >
              Inquire
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-ink/70 leading-relaxed font-light mb-12 max-w-md"
            >
              Whether you are seeking consultation on a specific timepiece, require bespoke service, or simply wish to learn more about our atelier, our concierges are at your service.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-sm font-light uppercase tracking-widest text-ink/80"
            >
              <div>
                <span className="block text-forest font-medium tracking-[0.2em] mb-1">Email</span>
                concierge@aethelwatches.com
              </div>
              <div>
                <span className="block text-forest font-medium tracking-[0.2em] mb-1">Atelier</span>
                1042 Evergreen Way, Portland, OR
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-sand-dark p-8 md:p-12 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  key="successMessage"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center text-center space-y-6 h-full py-12"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    <CheckCircle size={64} className="text-forest mb-2" />
                  </motion.div>
                  <h3 className="font-serif text-2xl text-forest">Inquiry Received</h3>
                  <p className="text-ink/70 font-light leading-relaxed max-w-sm">
                    Thank you for your interest. A concierge will review your request and contact you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 border-b border-forest text-forest pb-1 uppercase tracking-widest text-xs hover:text-pine hover:border-pine transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="contactForm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-forest font-medium">First Name</label>
                      <input type="text" className="bg-transparent border-b border-pine/30 py-2 outline-none focus:border-forest transition-colors font-light placeholder:text-pine/30" placeholder="Jane" required disabled={isSubmitting} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-widest text-forest font-medium">Last Name</label>
                      <input type="text" className="bg-transparent border-b border-pine/30 py-2 outline-none focus:border-forest transition-colors font-light placeholder:text-pine/30" placeholder="Doe" required disabled={isSubmitting} />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-forest font-medium">Email Address</label>
                    <input type="email" className="bg-transparent border-b border-pine/30 py-2 outline-none focus:border-forest transition-colors font-light placeholder:text-pine/30" placeholder="jane@example.com" required disabled={isSubmitting} />
                  </div>

                   <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-forest font-medium">Interest</label>
                    <select className="bg-transparent border-b border-pine/30 py-2 outline-none focus:border-forest transition-colors font-light text-ink/80" disabled={isSubmitting}>
                      <option value="collection">The Heritage Collection</option>
                      <option value="bespoke">Bespoke Commission</option>
                      <option value="service">Service & Repair</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-forest font-medium">Message</label>
                    <textarea rows={4} className="bg-transparent border-b border-pine/30 py-2 outline-none focus:border-forest transition-colors font-light placeholder:text-pine/30 resize-none" placeholder="How may we assist you?" required disabled={isSubmitting}></textarea>
                  </div>

                  <button type="submit" disabled={isSubmitting} className="flex items-center justify-center gap-3 w-full bg-forest text-sand py-4 uppercase tracking-[0.2em] text-xs font-semibold hover:bg-pine transition-colors disabled:opacity-70">
                    {isSubmitting ? "Sending..." : "Send Inquiry"} {!isSubmitting && <Send size={16} />}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
