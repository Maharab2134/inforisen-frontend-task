import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { storyData } from '../data/landingData';
import { RevealSection, GlowButton } from './MotionPrimitives';

export default function CryptoHighlight() {
  return (
    <section id="story" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#FF6B00]/10 blur-[140px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealSection className="lg:col-span-6">
            <div className="flex items-center gap-1.5 mb-2.5 text-white/80">
              <span className="text-[8px] text-white/40">✦</span>
              <span className="text-[10px] text-white/60">✦</span>
              <span className="text-sm text-white">✦</span>
              <span className="text-[10px] text-white/60">✦</span>
              <span className="text-[8px] text-white/40">✦</span>
            </div>

            <div className="inline-flex items-center px-3.5 py-1 rounded-md border border-[#FF6B00]/30 bg-[#1B120C]/85 text-[#FF7A18] text-[11px] font-medium mb-4">
              {storyData.badge}
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-[36px] font-bold text-white mb-6 tracking-tight">
              {storyData.title}{' '}
              <span className="text-[#FF7A18]">{storyData.highlight}</span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed mb-7 max-w-2xl">
              {storyData.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <GlowButton href="#signup" icon={Lock} iconPosition="left">
              {storyData.cta}
            </GlowButton>
          </RevealSection>

          <RevealSection delay={0.15} className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-[264px] h-[264px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] flex items-center justify-center">
              {[1, 0.84, 0.68, 0.52].map((scale, i) => (
                <div
                  key={scale}
                  style={{ width: `${scale * 100}%`, height: `${scale * 100}%` }}
                  className={`absolute rounded-full border ${
                    i % 2 === 0 ? 'border-[#FF6B00]/22' : 'border-[#FF6B00]/10'
                  }`}
                />
              ))}

              <motion.div
                animate={{ y: [-7, 7, -7] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-32 h-32 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full bg-[#FF6B00] flex items-center justify-center shadow-[0_0_75px_rgba(255,107,0,0.45)]"
              >
                <span className="text-[60px] sm:text-[82px] md:text-[92px] font-black text-white select-none -rotate-12 leading-none">
                  ₿
                </span>
              </motion.div>

              <svg
                viewBox="0 0 80 48"
                className="absolute top-6 right-6 sm:right-10 w-14 h-9 text-[#FF7A18]"
                fill="none"
              >
                <path
                  d="M74 14C62 32 48 34 42 22C38 14 46 10 52 16C58 22 44 40 12 28"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M19 22L10 28L17 36"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <svg
                viewBox="0 0 80 48"
                className="absolute bottom-6 left-6 sm:left-10 w-14 h-9 text-[#FF7A18]"
                fill="none"
              >
                <path
                  d="M6 12C18 32 32 34 38 22C42 14 34 10 28 16C22 22 36 42 70 30"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M62 24L72 30L64 38"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
