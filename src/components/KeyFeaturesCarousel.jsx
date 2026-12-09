import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Layers,
  Timer,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { keyFeaturesList } from '../data/landingData';
import { getCustomIcon } from '../data/iconImages';
import { SectionHeader, RevealSection } from './MotionPrimitives';

const featureIcons = {
  cpu: Cpu,
  layers: Layers,
  timer: Timer,
  shieldCheck: ShieldCheck,
};

export default function KeyFeaturesCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCards = [0, 1, 2].map(
    (offset) => keyFeaturesList[(startIndex + offset) % keyFeaturesList.length]
  );

  const prev = () =>
    setStartIndex((i) => (i - 1 + keyFeaturesList.length) % keyFeaturesList.length);
  const next = () =>
    setStartIndex((i) => (i + 1) % keyFeaturesList.length);

  return (
    <section id="features" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-10 w-80 h-80 rounded-full bg-[#FF6B00]/15 blur-[130px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-12">
          <SectionHeader
            badge="Key Features"
            title="Key Features of"
            highlight="Our SMM Panel"
            subtitle="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
          />
        </RevealSection>

        <AnimatePresence mode="wait">
          <motion.div
            key={startIndex}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
          >
            {visibleCards.map((item) => {
              const Icon = featureIcons[item.icon] || Cpu;
              const customSrc = getCustomIcon(item.icon);
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className="card-glass rounded-2xl border border-[#FF6B00]/25 p-6 sm:p-7 flex flex-col justify-between min-h-[250px]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#181512] border border-[#FF6B00]/45 flex items-center justify-center text-[#FF7A18] mb-5 shadow-[0_0_18px_rgba(255,107,0,0.18)] overflow-hidden">
                      {customSrc ? (
                        <img src={customSrc} alt={item.title} className="w-7 h-7 object-contain" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[#FF7A18] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous features"
            className="p-1.5 text-[#9CA3AF] hover:text-[#FF7A18] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {keyFeaturesList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setStartIndex(idx)}
                className={`h-1 rounded-full transition-all ${
                  idx === startIndex ? 'w-6 bg-[#FF7A18]' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next features"
            className="p-1.5 text-[#9CA3AF] hover:text-[#FF7A18] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
