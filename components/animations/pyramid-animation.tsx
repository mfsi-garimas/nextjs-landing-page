'use client';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Pyramid() {
  const { scrollYProgress } = useScroll();
  const rawX = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [0, 200, -120, 200, -80, 0]
  );
  const rawY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [0, -80, 120, -150, 100, 0]
  );

  // const x = useSpring(rawX, { stiffness: 80, damping: 20 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });

  const scale = useTransform(scrollYProgress, [0,0.2, 0.5, 1], [1, 1.3, 1.8, 1]);
//   const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.2, 0.6, 0]);

  return (
      <motion.div
      className='d-none d-sm-block'
        style={{
          y,
          scale,
          opacity,
          position: 'fixed',
          top: '20%',
          left: '-10%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          backgroundImage: 'url("pyramid.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          pointerEvents: 'none',
        }}
      />

  );
}
