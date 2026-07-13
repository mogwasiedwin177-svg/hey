import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxSectionProps {
  image: string;
  overlayOpacity?: number;
  tint?: string;
  children: React.ReactNode;
  className?: string;
  minHeight?: string;
}

export default function ParallaxSection({
  image,
  overlayOpacity = 0.72,
  tint,
  children,
  className = "",
  minHeight = "min-h-screen",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.0]);

  return (
    <section
      ref={ref}
      className={`parallax-section relative overflow-hidden ${minHeight} ${className}`}
    >
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y, scale }}
        aria-hidden
      >
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${image}')` }}
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(8,12,24,${Math.min(overlayOpacity + 0.08, 1)}) 0%, rgba(8,12,24,${overlayOpacity}) 30%, rgba(8,12,24,${overlayOpacity}) 70%, rgba(8,12,24,${Math.min(overlayOpacity + 0.12, 1)}) 100%)`,
        }}
        aria-hidden
      />

      {tint && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: tint }}
          aria-hidden
        />
      )}

      <div className="relative z-10 w-full h-full">{children}</div>
    </section>
  );
}
