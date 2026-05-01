import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "Where are Aethel watches manufactured?",
    a: "Every piece is designed and hand-assembled in our small atelier in the Pacific Northwest, bringing together Swiss movements with locally sourced organic materials."
  },
  {
    q: "What kind of warranty do you offer?",
    a: "We offer a 5-year mechanical warranty on all our timepieces. This covers any manufacturing defects or movement failures under normal use."
  },
  {
    q: "How should I care for my leather strap?",
    a: "Our vegetable-tanned straps will naturally patina over time. Keep them away from prolonged water submersion and treat them with a natural leather balm every 6 months."
  },
  {
    q: "Do you ship internationally?",
    a: "Yes, we ship worldwide via fully insured, tracked couriers. Please contact our concierge for specific shipping arrangements and details on international duties."
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-sand-dark">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-5xl text-forest mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border-b border-pine/20"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <h3 className="font-serif text-xl md:text-2xl text-forest">{faq.q}</h3>
                <ChevronDown 
                  className={`text-pine transition-transform duration-300 flex-shrink-0 ${openIndex === i ? 'rotate-180' : ''}`} 
                  size={24} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-ink/70 font-light leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
