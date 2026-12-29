import { motion, AnimatePresence } from 'framer-motion';
import { Snowflake } from 'lucide-react';

export default function WinterLoader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f6fbff] text-[#0b223d]"
        >
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#90D5FF] bg-white text-[#1b6fa8] shadow-[0_12px_32px_-12px_rgba(144,213,255,0.75)]"
            >
              <Snowflake className="h-8 w-8 stroke-[1.6]" aria-hidden="true" />
            </motion.div>

            <div className="text-center">
              <p className="font-display text-2xl font-medium tracking-tight text-[#0b223d]">
                Priya Kumari Patel
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.22em] text-[#1b6fa8] uppercase">
                Winter Portfolio
              </p>
            </div>

            <div className="h-1 w-44 overflow-hidden rounded-full bg-[#dcefff]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#90d5ff] via-[#5bb8f5] to-[#1b6fa8]"
              />
            </div>
            <span className="sr-only">Loading</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
