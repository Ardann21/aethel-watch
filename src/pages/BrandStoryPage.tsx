import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const storySections = [
  {
    title: "1884: The Genesis",
    heading: "Born in the Valleys",
    text: "Our story begins in a snow-swept valley in the Swiss Jura mountains, where time itself seemed to stand still. It was here that our founder built the first Aethel workshop, dedicating his life to capturing the elusive essence of time in mechanical form. What started as a solitary pursuit of perfection soon grew into a legacy.",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/St_Imier.jpg"
  },
  {
    title: "The Workshop",
    heading: "Obsessive Craftsmanship",
    text: "Every Aethel timepiece passes through the hands of master watchmakers, some of whom represent the third generation of their family to work at our benches. We do not assemble; we craft. From the hand-chamfering of microscopic bridges to the flawless polishing of our cases, human touch remains our most crucial instrument.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Russian_finished_watch_movement.jpg"
  },
  {
    title: "The Elements",
    heading: "Forged from the Earth",
    text: "We source only the rarest and most durable materials: grade-5 titanium, 18-karat proprietary rose gold, and sapphire crystal so clear it seems to vanish. Our metallurgical lab continually pushes the boundaries of material science, ensuring that an Aethel watch is not just a timekeeper, but an enduring artifact.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Le_Locle%2C_usine_Tissot.JPG"
  },
  {
    title: "The Movement",
    heading: "The Beating Heart",
    text: "The soul of an Aethel is its movement. Our in-house calibers are feats of micro-engineering, comprising hundreds of perfectly interlocking components. We view the movement not merely as a mechanism, but as a kinetic sculpture that breathes life into the watch, beating with a steady, unyielding rhythm.",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/84/Self-winding_wristwatch_%28transparent_backside%29.jpg"
  },
  {
    title: "The Philosophy",
    heading: "Restrained Elegance",
    text: "We believe true luxury whispers, it does not shout. Our design language is defined by restraint, balance, and classical proportions. Stripping away the superfluous, we leave only what is essential, resulting in silhouettes that transcend temporary trends and remain visually arresting for generations.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/df/Cartier_Tank.jpg"
  },
  {
    title: "The Legacy",
    heading: "For the Next Generation",
    text: "An Aethel is never truly owned; it is safeguarded for the future. We build our timepieces to outlast their original wearers, engineering them to be heirlooms that carry stories across generations. When you wear an Aethel, you wear a continuous thread of history.",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Montre_squelette.jpg"
  }
];

export default function BrandStoryPage() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 pb-32">
      <Helmet>
        <title>Our Story | AeroKron</title>
        <meta name="description" content="Read about the heritage and relentless innovation behind AeroKron timepieces." />
      </Helmet>
      {/* Hero Section */}
      <section className="relative h-[70vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-sand-dark">
        <motion.div 
          style={{ y: yBg }}
          className="absolute inset-0 z-0 opacity-20"
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Calatrava1.jpg" 
            alt="Heritage Background" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 max-w-3xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-pine uppercase tracking-[0.2em] mb-4 text-sm font-medium"
          >
            Since 1884
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-forest mb-6"
          >
            The Pursuit of Eternity
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl text-ink/70 font-light"
          >
            Discover the legacy, craftsmanship, and unyielding philosophy behind every Aethel timepiece.
          </motion.p>
        </div>
      </section>

      {/* Story Sections */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-24 space-y-32">
        {storySections.map((section, index) => (
          <div 
            key={index} 
            className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}
          >
            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, x: index % 2 !== 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2 aspect-[4/5] bg-sand-dark overflow-hidden"
            >
              <img 
                src={section.image} 
                alt={section.heading}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Text */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full md:w-1/2 space-y-6"
            >
              <div className="flex items-center gap-4">
                <span className="h-[1px] w-12 bg-pine"></span>
                <p className="text-pine uppercase tracking-widest text-sm font-medium">Part 0{index + 1}</p>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-forest">{section.heading}</h2>
              <p className="text-lg text-ink/70 leading-relaxed font-light">
                {section.text}
              </p>
            </motion.div>
          </div>
        ))}
      </section>
    </main>
  );
}
