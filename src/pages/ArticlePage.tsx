import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { journalEntries } from '../data/journal';

export default function ArticlePage() {
  const { id } = useParams();
  const article = journalEntries.find(entry => entry.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <main className="pt-32 pb-20 px-6 text-center">
        <Helmet><title>Article Not Found | AeroKron</title></Helmet>
        <h1 className="text-4xl font-serif text-forest mb-4">Article Not Found</h1>
        <Link to="/journal" className="text-pine hover:underline">Return to Journal</Link>
      </main>
    );
  }

  // Format content to handle line breaks
  const paragraphs = article.content.split('\n\n');

  return (
    <main className="pt-24 pb-32">
      <Helmet>
        <title>{article.title} | AeroKron</title>
        <meta name="description" content={article.excerpt} />
      </Helmet>
      <article className="max-w-4xl mx-auto px-6">
        <Link 
          to="/journal" 
          className="inline-flex items-center text-ink/60 hover:text-forest transition-colors mb-12 group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Journal
        </Link>
        
        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6 text-sm"
          >
            <span className="text-pine font-medium tracking-wide uppercase">{article.category}</span>
            <span className="h-1 w-1 rounded-full bg-ink/20"></span>
            <span className="text-ink/60">{article.date}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif text-forest mb-6"
          >
            {article.title}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-ink/70 font-light max-w-2xl mx-auto"
          >
            {article.excerpt}
          </motion.p>
        </header>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="aspect-video w-full bg-sand-dark mb-16 overflow-hidden"
        >
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="prose prose-lg px-6 md:px-12 max-w-3xl mx-auto prose-p:text-ink/80 prose-p:font-light prose-p:leading-relaxed"
        >
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-6">{paragraph}</p>
          ))}
        </motion.div>
      </article>
    </main>
  );
}
