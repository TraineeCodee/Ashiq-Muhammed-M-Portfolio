import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const Hero = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const lastDrawnIndexRef = useRef(-1);
  const [images, setImages] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile/touch device on mount
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const effectiveFrameCount = isMobile ? 48 : 96;

  const getFrameUrl = (index) => {
    // If mobile, map 1-48 to even index frames (2, 4, ..., 96)
    const frameNum = isMobile ? index * 2 : index;
    const safeFrameNum = Math.min(96, Math.max(1, frameNum));
    return `${import.meta.env.BASE_URL}images/herosection/ezgif-frame-${safeFrameNum.toString().padStart(3, '0')}.webp`;
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const drawImage = (img) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete) return false;
    const context = canvas.getContext('2d');
    
    // Scale image to contain it within the canvas (fully visible, no cropping)
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    // Use Math.min to contain the image, and scale down slightly (0.85) to add padding/breathing room
    const ratio  = Math.min( hRatio, vRatio ) * 0.85;
    const centerShift_x = ( canvas.width - img.width*ratio ) / 2;
    const centerShift_y = ( canvas.height - img.height*ratio ) / 2;  
    
    context.clearRect(0,0,canvas.width, canvas.height);
    context.drawImage(img, 0,0, img.width, img.height,
                       centerShift_x,centerShift_y,img.width*ratio, img.height*ratio);  
    return true;
  };

  // Preload images progressively in batches
  useEffect(() => {
    const loadedImages = new Array(effectiveFrameCount);
    let isCancelled = false;

    const loadImage = (i) => {
      return new Promise((resolve) => {
        if (isCancelled) {
          resolve(null);
          return;
        }
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          if (isCancelled) {
            resolve(null);
            return;
          }
          loadedImages[i - 1] = img;
          
          // Draw if this is the active frame
          const currentProgress = scrollYProgress ? scrollYProgress.get() : 0;
          const expectedIndex = Math.min(effectiveFrameCount - 1, Math.floor(currentProgress * effectiveFrameCount));
          if (i - 1 === expectedIndex) {
            requestAnimationFrame(() => {
              const drawn = drawImage(img);
              if (drawn) lastDrawnIndexRef.current = expectedIndex;
            });
          }
          resolve(img);
        };
        img.onerror = () => {
          resolve(null);
        };
      });
    };

    const loadAllProgressively = async () => {
      // 1. Load the first frame immediately
      await loadImage(1);
      if (isCancelled) return;
      setImages([...loadedImages]);

      // 2. Load the rest in small batches of 6
      const batchSize = 6;
      for (let i = 2; i <= effectiveFrameCount; i += batchSize) {
        if (isCancelled) break;
        const promises = [];
        for (let j = 0; j < batchSize && (i + j) <= effectiveFrameCount; j++) {
          promises.push(loadImage(i + j));
        }
        await Promise.all(promises);
        if (isCancelled) break;
        setImages([...loadedImages]);
      }
    };

    loadAllProgressively();

    return () => {
      isCancelled = true;
    };
  }, [scrollYProgress, isMobile]);

  // When scroll changes, update canvas
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    
    // Calculate frame index (0 to effectiveFrameCount - 1)
    const frameIndex = Math.min(
      effectiveFrameCount - 1,
      Math.floor(latest * effectiveFrameCount)
    );

    if (lastDrawnIndexRef.current !== frameIndex) {
      requestAnimationFrame(() => {
        if (images[frameIndex]) {
          const drawn = drawImage(images[frameIndex]);
          if (drawn) {
            lastDrawnIndexRef.current = frameIndex;
          }
        }
      });
    }
  });

  // Initial draw and handle canvas resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Redraw current frame on resize
        if (images.length > 0) {
          const currentProgress = scrollYProgress.get();
          const frameIndex = Math.min(effectiveFrameCount - 1, Math.floor(currentProgress * effectiveFrameCount));
          if (images[frameIndex]) {
            drawImage(images[frameIndex]);
          }
        }
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Draw first frame if loaded
    if (images[0]) {
      drawImage(images[0]);
    }

    return () => window.removeEventListener('resize', handleResize);
  }, [images, scrollYProgress]);

  // Text Animations based on scroll progress
  
  // 1. Initial Title: Shows from 0% to 25% scroll, fades out by 35%
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.35], [0, -100]);
  const titleScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.2]);
  
  // 2. Subtitle Sequence: Fades in at 35%, visible till 65%, fades out by 75%
  const subtitleOpacity = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.75], [0, 1, 1, 0]);
  const subtitleScale = useTransform(scrollYProgress, [0.35, 0.55, 0.75], [0.8, 1, 1.2]);
  const subtitleY = useTransform(scrollYProgress, [0.35, 0.75], [50, -50]);

  // 3. Feature Sequence: Fades in at 75%, peaks at 90%, fades out by 100%
  const featureOpacity = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const featureY = useTransform(scrollYProgress, [0.75, 1], [100, -100]);
  const featureScale = useTransform(scrollYProgress, [0.75, 0.9, 1], [0.9, 1.1, 1.3]);

  return (
    <section id="home" ref={containerRef} style={{ height: '250vh', position: 'relative', backgroundColor: 'var(--bg-color)' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>
        {/* Canvas for the image sequence */}
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block', filter: 'drop-shadow(0 0 14px rgba(16, 185, 129, 0.4))' }} />
        
        {/* Overlay Text Content */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          
          {/* Initial Title */}
          <motion.div style={{ position: 'absolute', opacity: titleOpacity, y: titleY, scale: titleScale, textAlign: 'center', width: '90%', maxWidth: '800px' }}>
            <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 5.5rem)', fontWeight: 800, letterSpacing: '-2px', background: 'linear-gradient(to right, #F8FAFC, #94A3B8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1 }}>
              Ashiq Muhammed M
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.95rem, 1.5vw, 1.4rem)', marginTop: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll to experience</p>
          </motion.div>

          {/* Mid Scroll Text */}
          <motion.div style={{ position: 'absolute', opacity: subtitleOpacity, scale: subtitleScale, y: subtitleY, textAlign: 'center', width: '90%', maxWidth: '800px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', color: 'var(--accent-primary)', fontWeight: 700, textShadow: '0 0 30px rgba(var(--accent-primary-rgb), 0.45)', lineHeight: 1.1 }}>
              Unity Developer
            </h2>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 3.5rem)', color: 'var(--text-primary)', fontWeight: 400, marginTop: '0.5rem', lineHeight: 1.1 }}>
              & Graphic Designer
            </h2>
          </motion.div>

          {/* End Scroll Text */}
          <motion.div style={{ position: 'absolute', opacity: featureOpacity, y: featureY, scale: featureScale, textAlign: 'center', width: '90%', maxWidth: '800px' }}>
            <h2 style={{ fontSize: 'clamp(2.2rem, 5.5vw, 5rem)', color: 'var(--accent-secondary)', fontWeight: 800, textShadow: '0 0 40px rgba(var(--accent-secondary-rgb), 0.45)', lineHeight: 1.1 }}>
              The Vibe Coder
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.8vw, 1.6rem)', color: 'var(--text-primary)', marginTop: '1rem', fontWeight: 300, lineHeight: 1.4 }}>
              Bridging logic with creative visual systems.
            </p>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
