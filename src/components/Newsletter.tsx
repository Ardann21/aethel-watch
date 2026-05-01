import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-forest text-sand relative border-b border-pine/30">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-5xl mb-6"
        >
          Join the Circle
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-sand/70 mb-10 font-light max-w-xl mx-auto"
        >
          Subscribe to receive occasional notes on new collections, limited editions, and stories from the workshop.
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row max-w-md mx-auto gap-4"
        >
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 bg-transparent border-b border-sand/30 py-3 px-2 text-sand placeholder:text-sand/40 outline-none focus:border-sand transition-colors font-light"
            required
          />
          <button 
            type="submit" 
            className="bg-sand text-forest px-8 py-3 uppercase tracking-widest text-xs font-semibold hover:bg-sage hover:text-sand transition-colors"
          >
            Subscribe
          </button>
        </motion.form>
      </div>
    </section>
  );
}
