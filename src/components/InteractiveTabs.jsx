import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Rocket, Target, CheckCircle2 } from 'lucide-react';
import { platformTabsData } from '../data/landingData';
import { SectionHeader, RevealSection, GlowButton } from './MotionPrimitives';
import { PlatformTabIcon, SocialBrandTile } from './BrandIcons';
import showcaseWoman from '../assets/showcase-woman.png';

export default function InteractiveTabs() {
  const [activeId, setActiveId] = useState(platformTabsData[0].id);
  const currentTab =
    platformTabsData.find((tab) => tab.id === activeId) || platformTabsData[0];

  const rowOne = platformTabsData.slice(0, 6);
  const rowTwo = platformTabsData.slice(6);

  const renderTab = (tab) => {
    const isActive = tab.id === activeId;
    return (
      <button
        key={tab.id}
        type="button"
        onClick={() => setActiveId(tab.id)}
        className={`relative px-4 py-2.5 rounded-lg text-xs font-medium transition-colors border flex-1 min-w-[120px] flex items-center justify-center ${
          isActive
            ? 'text-white border-[#FF8A00]/65'
            : 'text-[#D1D5DB] border-[#FF7A18]/20 bg-[#0B0B0D] hover:border-[#FF6B00]/50 hover:text-white'
        }`}
      >
        {isActive && (
          <motion.span
            layoutId="activeTabPill"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="absolute inset-0 rounded-lg bg-orange-gradient shadow-[0_0_22px_rgba(255,107,0,0.48)]"
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          <PlatformTabIcon id={tab.id} className="w-3 h-3" />
          <span className="truncate">{tab.name}</span>
        </span>
      </button>
    );
  };

  return (
    <section id="platforms" className="relative py-20 sm:py-24 overflow-hidden bg-[#0A0A0C]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-10">
          <SectionHeader
            badge="SMM Panel Services"
            title="Our Affordable"
            highlight="SMM Panel Services"
            titleSuffix="for Your Brand Success"
            subtitle="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing."
          />
        </RevealSection>

        <RevealSection delay={0.1} className="mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 lg:hidden">
            {platformTabsData.map(renderTab)}
          </div>
          <div className="hidden lg:block space-y-2.5">
            <div className="grid grid-cols-6 gap-2.5">
              {rowOne.map(renderTab)}
            </div>
            <div className="grid grid-cols-7 gap-2.5">
              {rowTwo.map(renderTab)}
            </div>
          </div>
        </RevealSection>

        <div className="rounded-2xl border border-[#FF6B00]/25 bg-[#0D0D11]/95 p-6 sm:p-10 shadow-card relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(255,107,0,0.14),transparent_55%)]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10"
            >
              <div className="lg:col-span-5 relative flex items-center justify-center min-h-[250px] sm:min-h-[270px]">
                <div className="relative w-56 h-56 sm:w-[272px] sm:h-[272px] flex items-center justify-center">
                  <div className="absolute inset-4 rounded-3xl bg-gradient-to-tr from-[#FF6B00]/25 to-transparent border border-[#FF6B00]/25" />

                  <img
                    src={showcaseWoman}
                    alt={currentTab.name}
                    className="relative z-10 w-52 sm:w-60 h-auto object-contain [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
                  />

                  <motion.div
                    animate={{ y: [-6, 6, -6] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute right-0 top-5 z-20"
                  >
                    <SocialBrandTile
                      id={currentTab.id}
                      className="w-16 h-16 rounded-full border-2 border-white/30"
                      iconSize="w-7 h-7"
                    />
                  </motion.div>

                  <motion.div
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute left-0 top-10 z-20 w-11 h-11 rounded-xl bg-rose-500/90 flex items-center justify-center text-white shadow-lg rotate-[-12deg]"
                  >
                    <Heart className="w-5 h-5 fill-white" />
                  </motion.div>

                  <div className="absolute left-2 bottom-3 z-20 w-10 h-10 rounded-full bg-[#1C1410] border border-[#FF6B00]/45 flex items-center justify-center text-[#FF7A18]">
                    <Target className="w-5 h-5" />
                  </div>
                  <div className="absolute right-3 bottom-4 z-20 w-10 h-10 rounded-full bg-[#1C1410] border border-[#FF6B00]/45 flex items-center justify-center text-[#FF7A18]">
                    <Rocket className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold text-[#FF7A18]">
                  {currentTab.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed max-w-xl">
                  {currentTab.description}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {currentTab.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] text-[#E5E7EB]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7A18]" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <GlowButton href="#services">{currentTab.cta}</GlowButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <RevealSection delay={0.15} className="mt-10 text-center">
          <GlowButton href="#services">View More Services &amp; Prices</GlowButton>
        </RevealSection>
      </div>
    </section>
  );
}
