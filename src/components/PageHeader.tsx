import { motion } from 'motion/react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1528] text-[#FAF8F3] border-b border-[#C69D4B]/20">
      {/* Subtle architectural line grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E4C886 1px, transparent 1px), linear-gradient(to bottom, #E4C886 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Subtle warm radial glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.16, 0.24, 0.16] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 right-0 w-[460px] h-[460px] rounded-full bg-[#C69D4B]/20 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-22">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-medium tracking-[0.22em] uppercase text-[#E4C886] mb-4"
        >
          {kicker}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white max-w-4xl leading-[1.08]"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-base sm:text-lg text-[#D5DCE6] max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
