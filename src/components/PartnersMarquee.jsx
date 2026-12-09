import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { trustPlatforms } from '../data/landingData';
import { getCustomIcon } from '../data/iconImages';
import { SectionHeader, StaggerContainer, StaggerItem, RevealSection } from './MotionPrimitives';

function PlatformLogo({ name }) {
  const customSrc = getCustomIcon(name);
  if (customSrc) {
    return <img src={customSrc} alt={name} className="h-9 w-auto object-contain" />;
  }

  if (name === 'Google') {
    return (
      <div className="text-2xl sm:text-3xl font-bold tracking-tight select-none">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </div>
    );
  }

  if (name === 'Trustpilot') {
    return (
      <div className="flex items-center justify-center gap-2 text-xl sm:text-2xl font-bold text-white select-none">
        <Star className="w-6 h-6 fill-[#00B67A] text-[#00B67A]" />
        <span>Trustpilot</span>
      </div>
    );
  }

  return (
    <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1877F2] select-none">
      facebook
    </div>
  );
}

export default function PartnersMarquee() {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden bg-gradient-to-b from-[#070709] via-[#1C120A]/75 to-[#070709]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,107,0,0.16)_0%,transparent_65%)]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-12">
          <SectionHeader badge="Why Choose Us" title="Why Users Choose Us?" />
        </RevealSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {trustPlatforms.map((item) => (
            <StaggerItem key={item.name}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="relative rounded-2xl border border-[#FF6B00]/30 bg-[#110D0A]/85 backdrop-blur-md px-6 py-9 text-center overflow-hidden shadow-card"
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,107,0,0.12)_0%,transparent_45%,rgba(255,107,0,0.08)_100%)]" />
                <div className="relative z-10 flex flex-col items-center gap-3.5">
                  <PlatformLogo name={item.name} />
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: item.stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#FF7A18] text-[#FF7A18]"
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-[#9CA3AF]">
                    {item.rating} • {item.reviews}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
