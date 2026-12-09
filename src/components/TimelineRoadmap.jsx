import { motion } from 'framer-motion';
import { countryRoadmapData } from '../data/landingData';
import { SectionHeader, RevealSection } from './MotionPrimitives';

function CountryFlag({ code }) {
  if (code === 'USA') {
    return (
      <svg viewBox="0 0 36 24" className="w-11 h-7 rounded-[3px] shadow border border-white/15">
        <rect width="36" height="24" fill="#B22234" />
        {[2, 6, 10, 14, 18, 22].map((y) => (
          <rect key={y} y={y} width="36" height="2" fill="#FFFFFF" />
        ))}
        <rect width="16" height="13" fill="#3C3B6E" />
      </svg>
    );
  }
  if (code === 'India') {
    return (
      <svg viewBox="0 0 36 24" className="w-11 h-7 rounded-[3px] shadow border border-white/15">
        <rect width="36" height="8" fill="#FF9933" />
        <rect y="8" width="36" height="8" fill="#FFFFFF" />
        <rect y="16" width="36" height="8" fill="#138808" />
        <circle cx="18" cy="12" r="2.8" fill="none" stroke="#000080" strokeWidth="1" />
      </svg>
    );
  }
  if (code === 'Bangladesh') {
    return (
      <svg viewBox="0 0 36 24" className="w-11 h-7 rounded-[3px] shadow border border-white/15">
        <rect width="36" height="24" fill="#006A4E" />
        <circle cx="16" cy="12" r="6" fill="#F42A41" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 24" className="w-11 h-7 rounded-[3px] shadow border border-white/15">
      <rect width="36" height="24" fill="#FFFFFF" />
      <rect x="15" width="6" height="24" fill="#CF142B" />
      <rect y="9" width="36" height="6" fill="#CF142B" />
    </svg>
  );
}

function TimelineBracket({ side }) {
  const isLeft = side === 'left';
  const gradId = `bracket-${side}`;

  return (
    <svg
      viewBox="0 0 500 200"
      preserveAspectRatio="none"
      className="pointer-events-none hidden md:block absolute -inset-3 w-[calc(100%+18px)] h-[calc(100%+24px)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1={isLeft ? '0%' : '100%'}
          y1="50%"
          x2={isLeft ? '100%' : '0%'}
          y2="50%"
        >
          <stop offset="0%" stopColor="#FF7A18" stopOpacity="0" />
          <stop offset="65%" stopColor="#E58F3C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FF8A2B" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {isLeft ? (
        <path
          d="M 280 2 L 484 2 Q 498 2 498 16 L 498 184 Q 498 198 484 198 L 280 198"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.5"
        />
      ) : (
        <path
          d="M 220 2 L 16 2 Q 2 2 2 16 L 2 184 Q 2 198 16 198 L 220 198"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.5"
        />
      )}
    </svg>
  );
}

export default function TimelineRoadmap() {
  return (
    <section id="countries" className="relative py-20 sm:py-24 overflow-hidden bg-[#000000]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#4A2308]/55 via-[#1C0D04]/30 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-16 w-80 h-80 rounded-full bg-[#FF6B00]/16 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 w-80 h-80 rounded-full bg-[#FF6B00]/16 blur-[130px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-16">
          <SectionHeader
            badge="SMM Panel Provider"
            title="Best SMM Panel Provider"
            highlight="By Countries"
            subtitle="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions."
          />
        </RevealSection>

        <div className="relative max-w-[1160px] mx-auto">
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#FF7A18] via-[#D9F99D]/65 to-[#FF7A18]" />

          <div className="space-y-6 md:space-y-0">
            {countryRoadmapData.map((item, idx) => {
              const isLeft = item.side === 'left';

              return (
                <RevealSection
                  key={item.country}
                  delay={idx * 0.08}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  } ${idx > 0 ? 'md:-mt-8' : ''}`}
                >
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#FF7A18] shadow-[0_0_16px_#FF7A18] ring-4 ring-[#000000] z-20" />

                  <div
                    className={`hidden md:flex items-center absolute top-1/2 -translate-y-1/2 w-[7%] z-10 ${
                      isLeft ? 'right-1/2 mr-2 flex-row-reverse' : 'left-1/2 ml-2'
                    }`}
                  >
                    <span className="flex-1 border-t border-dotted border-white/50" />
                    <span
                      className={`w-0 h-0 border-y-[3px] border-y-transparent ${
                        isLeft
                          ? 'border-r-[5px] border-r-white/65'
                          : 'border-l-[5px] border-l-white/65'
                      }`}
                    />
                  </div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className={`relative w-full md:w-[42%] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <TimelineBracket side={item.side} />

                    <div className="relative rounded-xl border border-[#FF7A18]/25 bg-[#0D0C0B]/95 p-6 sm:p-8 shadow-card">
                      <h3 className="text-sm sm:text-base font-bold text-[#FF7A18] mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#B0B5BE] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </RevealSection>
              );
            })}
          </div>
        </div>

        <RevealSection delay={0.15} className="mt-16 max-w-2xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-[#12100E]/90 px-6 py-6 text-center shadow-card">
            <p className="text-[11px] sm:text-xs text-[#D1D5DB] leading-relaxed mb-4">
              These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the{' '}
              <span className="text-[#FF7A18] font-medium">
                UK, USA, India, and Bangladesh.
              </span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {countryRoadmapData.map((item) => (
                <motion.div
                  key={item.country}
                  whileHover={{ y: -2, scale: 1.05 }}
                  title={item.country}
                >
                  <CountryFlag code={item.country} />
                </motion.div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
