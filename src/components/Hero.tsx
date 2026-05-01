import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const totalFrames = 192;
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnIndexRef = useRef<number>(-1);

  useEffect(() => {
    // Load first frame immediately
    const firstImg = new Image();
    firstImg.src = `/watch/00001.jpg`;
    firstImg.onload = () => {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        if (ctx) {
          drawImageProp(ctx, firstImg, 0, 0, canvasRef.current.width, canvasRef.current.height, window.innerWidth < 768 ? 0.45 : 0.5, 0.5);
          lastDrawnIndexRef.current = 0;
        }
      }
    };
    imagesRef.current[0] = firstImg;

    // Lazy load the rest to prevent blocking the initial render
    const loadRest = () => {
      for (let i = 2; i <= totalFrames; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(5, '0');
        img.src = `/watch/${paddedIndex}.jpg`;
        imagesRef.current[i - 1] = img;
      }
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadRest);
    } else {
      setTimeout(loadRest, 500);
    }
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!canvasRef.current) return;

    const frameIndex = Math.min(
      totalFrames - 1,
      Math.floor(latest * totalFrames)
    );

    if (frameIndex === lastDrawnIndexRef.current) return;

    const img = imagesRef.current[frameIndex];
    if (img && img.complete) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        drawImageProp(ctx, img, 0, 0, canvasRef.current.width, canvasRef.current.height, window.innerWidth < 768 ? 0.45 : 0.5, 0.5);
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
          totalFrames - 1,
          Math.floor(latest * totalFrames)
        );
        const img = imagesRef.current[frameIndex] || imagesRef.current[0];
        if (img && img.complete) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            drawImageProp(ctx, img, 0, 0, canvasRef.current.width, canvasRef.current.height, window.innerWidth < 768 ? 0.45 : 0.5, 0.5);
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

    const zoom = 1.05;
    nw *= zoom;
    nh *= zoom;

    cw = iw / (nw / w);
    ch = ih / (nh / h);

    cx = (iw - cw) * offsetX;
    cy = (ih - ch) * offsetY;

    if (cx < 0) cx = 0;
    if (cy < 0) cy = 0;
    if (cw > iw) cw = iw;
    if (ch > ih) ch = ih;

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, cx, cy, cw, ch, x, y, w, h);
  }

  return (
    <section ref={containerRef} className="relative h-[150vh] md:h-[200vh] w-full bg-sand">
      <div className="sticky top-[12vh] md:top-0 h-[65vh] md:h-screen w-full flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-sand-dark/10 via-transparent to-sand z-0 pointer-events-none"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20 pointer-events-none">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-earth-dark uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-6 drop-shadow-sm"
          >
            Nature's Precision
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-ink mb-8 leading-tight font-light drop-shadow-sm"
          >
            Timekeeping, <br />
            <span className="italic">reimagined.</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 pointer-events-auto"
          >
            <Link to="/collection" className="inline-block border border-pine text-pine bg-sand/80 backdrop-blur-sm px-10 py-4 uppercase tracking-widest text-sm hover:bg-pine hover:text-sand transition-colors duration-300">
              Explore the Collection
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
