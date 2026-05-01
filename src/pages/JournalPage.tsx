import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { journalEntries } from '../data/journal';

export default function JournalPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 pb-32">
      <Helmet>
        <title>Journal | AeroKron</title>
        <meta name="description" content="Discover thoughts, stories, and news about watchmaking, titanium, and luxury lifestyles." />
      </Helmet>
      {/* Header */}
      <section className="text-center px-6 max-w-3xl mx-auto mb-20">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-pine uppercase tracking-[0.2em] mb-4 text-sm font-medium"
        >
          Aethel Editorial
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl font-serif text-forest mb-6"
        >
          The Journal
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg text-ink/70 font-light"
        >
          Stories, guides, and insights from the world of fine watchmaking.
        </motion.p>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {journalEntries.map((entry, index) => (
            <motion.article 
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] bg-sand-dark mb-6 overflow-hidden">
                <img 
                  src={entry.image} 
                  alt={entry.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-pine font-medium tracking-wide uppercase">{entry.category}</span>
                <span className="text-ink/50">{entry.date}</span>
              </div>
              <h2 className="text-2xl font-serif text-forest mb-3 group-hover:text-pine transition-colors">
                {entry.title}
              </h2>
              <p className="text-ink/70 font-light mb-4 line-clamp-2">
                {entry.excerpt}
              </p>
              <Link 
                to={`/journal/${entry.id}`}
                className="flex w-fit items-center text-forest font-medium gap-2 group-hover:gap-4 transition-all"
              >
                <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-forest group-hover:after:w-full after:transition-all after:duration-300">
                  Read Article
                </span>
                <ArrowRight size={16} />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
