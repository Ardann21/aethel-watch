import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

export default function BrandStory() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"]
  });

  const startFrame = 140;
  const endFrame = 192;
  const frameCount = endFrame - startFrame + 1;
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnIndexRef = useRef<number>(-1);

  useEffect(() => {
    // Load first frame immediately
    const firstImg = new Image();
    firstImg.src = `/watch2/0140.jpg`;
    firstImg.onload = () => {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
           drawImageProp(ctx, firstImg, 0, 0, canvasRef.current.width, canvasRef.current.height, 0.46);
           lastDrawnIndexRef.current = 0;
        }
      }
    };
    imagesRef.current[0] = firstImg;

    const loadRest = () => {
      for (let i = startFrame + 1; i <= endFrame; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(4, '0');
        img.src = `/watch2/${paddedIndex}.jpg`;
        imagesRef.current[i - startFrame] = img;
      }
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          loadRest();
          observer.disconnect();
        }
      });
      if (containerRef.current) {
        observer.observe(containerRef.current);
      }
      return () => observer.disconnect();
    } else {
      setTimeout(loadRest, 1000);
    }
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!canvasRef.current) return;
    
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(latest * frameCount)
    );
    
    if (frameIndex === lastDrawnIndexRef.current) return;
    
    const img = imagesRef.current[frameIndex];
    if (img && img.complete) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        drawImageProp(ctx, img, 0, 0, canvasRef.current.width, canvasRef.current.height, 0.46);
        lastDrawnIndexRef.current = frameIndex;
      }
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && canvasRef.current.parentElement) {
        canvasRef.current.width = canvasRef.current.parentElement.clientWidth;
        canvasRef.current.height = canvasRef.current.parentElement.clientHeight;
        const latest = scrollYProgress.get();
        const frameIndex = Math.min(
          frameCount - 1,
          Math.floor(latest * frameCount)
        );
        const img = imagesRef.current[frameIndex] || imagesRef.current[0];
        if (img && img.complete) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
             drawImageProp(ctx, img, 0, 0, canvasRef.current.width, canvasRef.current.height, 0.46);
             lastDrawnIndexRef.current = frameIndex;
          }
        }
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); 
    
    return () => window.removeEventListener('resize', handleResize);
  }, [scrollYProgress]);

  function drawImageProp(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number,
    offsetX: number = 0.5,
    offsetY: number = 0.5
  ) {
    if (arguments.length === 2) {
      x = y = 0;
      w = ctx.canvas.width;
      h = ctx.canvas.height;
    }

    if (offsetX < 0) offsetX = 0;
    if (offsetX > 1) offsetX = 1;
    if (offsetY < 0) offsetY = 0;
    if (offsetY > 1) offsetY = 1;

    let iw = img.width,
        ih = img.height,
        r = Math.min(w / iw, h / ih),
        nw = iw * r,   
        nh = ih * r,   
        cx, cy, cw, ch, ar = 1;

    if (nw < w) ar = w / nw;                             
    if (Math.abs(ar - 1) < 1e-14 && nh < h) ar = h / nh;  
    nw *= ar;
    nh *= ar;

    cw = iw / (nw / w);
    ch = ih / (nh / h);

    cx = (iw - cw) * offsetX;
    cy = (ih - ch) * offsetY;

    if (cx < 0) cx = 0;
    if (cy < 0) cy = 0;
    if (cw > iw) cw = iw;
    if (ch > ih) ch = ih;

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, cx, cy, cw, ch,  x, y, w, h);
  }

  return (
    <section ref={containerRef} id="story" className="py-24 md:py-32 bg-forest text-sand relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden ml-8 mt-8 bg-black">
              <canvas 
                ref={canvasRef} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-6 md:-bottom-10 -left-6 lg:-left-12 aspect-square w-28 md:w-64 border-4 md:border-8 border-forest bg-forest"
            >
              <img 
                src="/watch2/0192.jpg" 
                alt="Watch detail" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>

          <div className="lg:pl-8 mt-12 lg:mt-0">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-earth uppercase tracking-[0.2em] text-sm font-semibold mb-6"
            >
              Our Philosophy
            </motion.p>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight"
            >
              Rooted in tradition, <br className="hidden md:block"/>
              <span className="italic text-sage">inspired by earth.</span>
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-sand/80 font-light leading-relaxed text-lg"
            >
              <p>
                Founded in a small workshop surrounded by ancient woods, Aethel was born from a desire to bring the quiet, steadfast rhythm of nature to the wrist.
              </p>
              <p>
                We source materials that age beautifully—bronze that patinas, leather that softens, and obsidian that captures light. Every Aethel watch is assembled entirely by hand, ensuring that no two pieces are exactly alike.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <a href="/story" className="inline-block border-b border-sage text-sage pb-1 uppercase tracking-widest text-sm hover:text-sand hover:border-sand transition-colors">
                Read the Full Story
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
