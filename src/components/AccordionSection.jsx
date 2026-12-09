import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { RevealSection, GlowButton } from './MotionPrimitives';

export default function AccordionSection({
  id,
  badge,
  title,
  highlight,
  titleSuffix = '',
  subtitle,
  ctaLabel,
  ctaHref = '#signup',
  items,
  backgroundImage = null,
}) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  return (
    <section
      id={id}
      className="relative py-20 sm:py-24 overflow-hidden"
    >
      {backgroundImage ? (
        <>
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-left opacity-70 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_40%,rgba(225,29,72,0.22),transparent_45%),radial-gradient(circle_at_35%_65%,rgba(20,184,166,0.16),transparent_48%)] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050406]/45 via-[#060508]/78 to-[#000000]/94 pointer-events-none" />
        </>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
          fill="none"
        >
          {[0, 24, 48, 72, 96].map((offset) => (
            <path
              key={offset}
              d={`M-50 ${140 + offset} Q 320 ${20 + offset} 640 ${210 + offset} T 1280 ${120 + offset}`}
              stroke="#FF6B00"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          ))}
        </svg>
      )}

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <RevealSection className="lg:col-span-5">
            <div className="flex items-center gap-1.5 mb-2.5 text-white/80">
              <span className="text-[8px] text-white/40">✦</span>
              <span className="text-[10px] text-white/60">✦</span>
              <span className="text-sm text-white">✦</span>
              <span className="text-[10px] text-white/60">✦</span>
              <span className="text-[8px] text-white/40">✦</span>
            </div>

            {badge && (
              <div className="inline-flex items-center px-3.5 py-1 rounded-md border border-[#FF6B00]/30 bg-[#1B120C]/85 text-[#FF7A18] text-[11px] font-medium mb-4">
                {badge}
              </div>
            )}

            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-white leading-snug mb-3">
              <span className="text-[#FF7A18]">{title}</span>{' '}
              {highlight && <span className="text-white">{highlight}</span>}
              {titleSuffix && <span className="text-white"> {titleSuffix}</span>}
            </h2>

            {subtitle && (
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed mb-6 max-w-sm">
                {subtitle}
              </p>
            )}

            <GlowButton href={ctaHref}>{ctaLabel}</GlowButton>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-7 space-y-2.5">
            {items.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl overflow-hidden transition-colors border ${
                    isOpen
                      ? 'bg-orange-gradient border-[#FF8A00]/60 shadow-[0_10px_30px_rgba(255,107,0,0.28)]'
                      : 'bg-transparent border-transparent border-b border-b-white/10 hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left gap-4"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-white">
                      {item.title}
                    </span>

                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-white text-[#FF6B00]'
                          : 'bg-[#FF6B00] text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false} mode="wait">
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-xs sm:text-[13px] text-white/95 leading-relaxed">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
