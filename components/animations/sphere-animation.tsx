'use client';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function ScrollSphere() {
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

  const x = useSpring(rawX, { stiffness: 80, damping: 20 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.3, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.6, 0]);

  return (
      <motion.div
      className='d-none d-sm-block'
        style={{
          x,
          y,
          scale,
          rotate,
          opacity,
          position: 'fixed',
          top: '10%',
          right: '0%',
          transform: 'translate(-50%, -50%)',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          backgroundImage: 'url("/sphere.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          pointerEvents: 'none',
        }}
      />
  );
}
