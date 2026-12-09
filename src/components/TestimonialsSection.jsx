import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonialsData } from '../data/landingData';
import { SectionHeader, RevealSection } from './MotionPrimitives';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevPeek = testimonialsData[(activeIndex + 3) % testimonialsData.length];
  const centerLeft = testimonialsData[activeIndex % testimonialsData.length];
  const centerRight = testimonialsData[(activeIndex + 1) % testimonialsData.length];
  const nextPeek = testimonialsData[(activeIndex + 2) % testimonialsData.length];

  const renderCard = (item, variant) => {
    const isDimmed = variant === 'peek';

    return (
      <div className={`flex flex-col ${isDimmed ? 'opacity-30 pointer-events-none select-none' : ''}`}>
        <div
          className={`relative rounded-2xl p-6 sm:p-7 flex-1 transition-all ${
            isDimmed
              ? 'bg-[#08080A] border border-white/10'
              : 'bg-[#0B0B0F] border border-[#FF6B00]/35 shadow-[0_8px_32px_rgba(255,107,0,0.08)]'
          }`}
        >
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-white text-white" />
            ))}
          </div>

          <p className="text-xs sm:text-[13px] text-[#D1D5DB] leading-relaxed">
            {item.quote}
          </p>

          <div className="absolute -bottom-2 left-8 w-4 h-4 rotate-45 bg-[#0B0B0F] border-r border-b border-[#FF6B00]/30" />
        </div>

        <div className="mt-5 ml-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#FF7A18] p-[2px] shrink-0 overflow-hidden shadow-[0_0_12px_rgba(255,107,0,0.3)]">
            <div className="w-full h-full rounded-full bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] flex items-end justify-center overflow-hidden">
              <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
                <circle cx="20" cy="15" r="7" fill="#1F2937" />
                <path d="M7 38 C7 28, 33 28, 33 38 Z" fill="#111827" />
              </svg>
            </div>
          </div>
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#FF7A18]">
              {item.name}
            </p>
            <p className="text-[11px] text-[#9CA3AF]">{item.role}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="testimonials" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-8 w-80 h-80 rounded-full bg-[#FF6B00]/15 blur-[130px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-12">
          <SectionHeader
            badge="Testimonial"
            title="Client feedback on our"
            highlight="Cheap SMM Panel Services"
            subtitle="Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on the positive impacts we've made on our clients."
          />
        </RevealSection>
      </div>

      {/* Dui pashe dimmed card peek korano hoyeche full-bleed carousel feel er jonno */}
      <div className="relative w-full overflow-hidden">
        <div className="max-w-[1840px] mx-auto px-4 flex items-stretch justify-center gap-6">
          <div className="hidden xl:block w-[420px] shrink-0 -ml-48">
            {renderCard(prevPeek, 'peek')}
          </div>

          <motion.div
            key={activeIndex}
            initial={{ opacity: 0.7, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="w-full max-w-[1328px] grid grid-cols-1 md:grid-cols-2 gap-6 shrink-0"
          >
            {renderCard(centerLeft, 'active')}
            {renderCard(centerRight, 'active')}
          </motion.div>

          <div className="hidden xl:block w-[420px] shrink-0 -mr-48">
            {renderCard(nextPeek, 'peek')}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 mt-10">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          {testimonialsData.map((item, idx) => {
            const active = idx <= activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className="group relative flex-1 py-2 flex items-center"
              >
                <span
                  className={`block w-full h-1 rounded-full transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#22C55E] via-[#FACC15] to-[#FF7A18]'
                      : 'bg-white/15 group-hover:bg-white/30'
                  }`}
                />
                {idx === activeIndex && (
                  <span className="absolute right-0 w-3 h-3 rounded-full bg-[#FF7A18] ring-2 ring-[#000000] shadow-[0_0_10px_#FF7A18]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
