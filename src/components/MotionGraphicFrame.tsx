import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Layers } from 'lucide-react';

interface MotionGraphicFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ambient?: boolean;
  flowOverlay?: 'pipeline' | 'network';
  children?: ReactNode;
}

export function MotionGraphicFrame({
  src,
  alt,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  ambient = true,
  flowOverlay,
  children,
}: MotionGraphicFrameProps) {
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`group relative overflow-hidden bg-slate-100 ${className}`}
    >
      {!hasError ? (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.92, scale: 1.01 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <motion.img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            animate={
              ambient && !shouldReduceMotion
                ? {
                    scale: [1, 1.04, 1],
                    x: [0, -6, 0],
                    y: [0, -4, 0],
                  }
                : undefined
            }
            transition={
              ambient && !shouldReduceMotion
                ? {
                    duration: 14,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : undefined
            }
            className={`${imgClassName} transition-transform duration-300 ease-out group-hover:scale-[1.03] will-change-transform`}
          />
        </motion.div>
      ) : (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center text-slate-600">
          <Layers className="h-8 w-8 text-blue-700" aria-hidden="true" />
          <p className="mt-2 max-w-xs text-xs font-medium">{alt}</p>
        </div>
      )}

      {/* Architectural SVG motion-graphic vector overlay */}
      {flowOverlay === 'pipeline' && !shouldReduceMotion && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 120"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full opacity-75"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 36 L 130 36 L 175 68 L 400 68"
            fill="none"
            stroke="rgba(29, 78, 216, 0.32)"
            strokeWidth="1.5"
          />
          <motion.circle
            r="3.5"
            fill="#1D4ED8"
            initial={{ opacity: 0 }}
            animate={{
              cx: [12, 130, 175, 388],
              cy: [36, 36, 68, 68],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
          <motion.circle
            r="3"
            fill="#3B82F6"
            initial={{ opacity: 0 }}
            animate={{
              cx: [12, 130, 175, 388],
              cy: [36, 36, 68, 68],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: 3.4,
              delay: 1.7,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>
      )}

      {flowOverlay === 'network' && !shouldReduceMotion && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 120"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-75"
          preserveAspectRatio="none"
        >
          <path
            d="M 16 92 L 150 92 L 210 56 L 384 56"
            fill="none"
            stroke="rgba(30, 64, 175, 0.3)"
            strokeWidth="1.5"
          />
          <motion.circle
            r="3.5"
            fill="#1D4ED8"
            initial={{ opacity: 0 }}
            animate={{
              cx: [16, 150, 210, 384],
              cy: [92, 92, 56, 56],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </svg>
      )}

      {children}
    </div>
  );
}
