import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { heroData } from '../data/landingData';
import { SocialBrandTile } from './BrandIcons';
import heroWoman from '../assets/hero-woman.png';
import marsPlanet from '../assets/mars-planet.png';

function RibbedArchGlobe() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[82px] bottom-0 flex justify-center overflow-hidden">
      <div className="relative w-[960px] h-[960px] sm:w-[1120px] sm:h-[1120px] lg:w-[1220px] lg:h-[1220px] shrink-0 pt-10">
        {/* closest-side use kora hoyeche jate uporer arch clip na hoy */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle closest-side at 50% 48%, rgba(255, 118, 22, 0.34) 52%, rgba(165, 68, 10, 0.16) 74%, rgba(10, 6, 3, 0) 98%)',
          }}
        />

        <div
          className="absolute inset-[72px] sm:inset-[84px] lg:inset-[92px] rounded-full overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(168, 86, 32, 0.85) 0%, rgba(110, 52, 16, 0.45) 32%, transparent 62%)',
            WebkitMaskImage:
              'radial-gradient(circle closest-side, transparent 88.5%, black 89%, black 99%, transparent 100%)',
            maskImage:
              'radial-gradient(circle closest-side, transparent 88.5%, black 89%, black 99%, transparent 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,175,95,0.22) 0px, rgba(255,175,95,0.22) 52px, rgba(0,0,0,0.28) 52px, rgba(0,0,0,0.28) 104px)',
            }}
          />
        </div>

        <div
          className="absolute inset-[124px] sm:inset-[138px] lg:inset-[148px] rounded-full bg-[radial-gradient(circle_at_50%_28%,#1A1512_0%,#110F0E_48%,#0B0A0A_100%)] overflow-hidden shadow-[inset_0_24px_60px_rgba(0,0,0,0.85)]"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 52%, transparent 82%)',
            maskImage: 'linear-gradient(to bottom, black 52%, transparent 82%)',
          }}
        >
          <svg
            viewBox="0 0 1000 720"
            className="w-full h-full opacity-75"
            aria-hidden="true"
          >
            <defs>
              <pattern id="heroMicroDots" width="5" height="5" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.05" fill="#B57B4C" />
              </pattern>
              <mask id="worldContinentsMask">
                <rect width="1000" height="720" fill="black" />
                <g fill="white">
                  <path d="M265 42 C300 30, 345 45, 350 75 C355 100, 315 118, 285 105 C260 92, 245 58, 265 42 Z" />
                  <path d="M85 110 C155 82, 235 95, 275 135 C305 165, 290 215, 255 245 C220 272, 200 315, 175 300 C150 285, 130 240, 100 210 C65 178, 45 130, 85 110 Z" />
                  <path d="M175 335 C220 322, 270 355, 285 405 C298 448, 265 505, 235 565 C215 605, 190 590, 185 530 C180 475, 155 430, 152 385 C150 360, 158 342, 175 335 Z" />
                  <path d="M405 112 C445 78, 520 68, 585 88 C625 100, 620 142, 580 162 C540 180, 495 172, 455 186 C420 198, 385 172, 392 142 Z" />
                  <path d="M402 212 C465 190, 545 198, 592 232 C632 262, 650 308, 632 365 C612 428, 575 505, 535 518 C502 528, 482 475, 472 420 C462 368, 412 342, 392 292 C378 258, 382 225, 402 212 Z" />
                  <path d="M600 88 C695 68, 825 98, 895 168 C945 218, 925 298, 865 338 C812 372, 755 348, 718 312 C682 278, 642 308, 612 262 C582 218, 565 112, 600 88 Z" />
                  <path d="M775 412 C835 398, 895 432, 888 482 C880 525, 815 538, 775 502 C748 478, 745 424, 775 412 Z" />
                </g>
              </mask>
            </defs>
            <rect
              width="1000"
              height="720"
              fill="url(#heroMicroDots)"
              mask="url(#worldContinentsMask)"
              opacity="0.58"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HeroAnalyticsCard() {
  return (
    <motion.div
      animate={{ y: [-4, 4, -4] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className="hidden sm:block absolute left-4 lg:left-6 xl:left-10 bottom-[118px] z-[8] w-[220px] rounded-[14px] border border-white/70 bg-[#F8FAFC] text-[#111827] p-3.5 shadow-[0_24px_50px_rgba(0,0,0,0.65)] -rotate-[12deg]"
    >
      <div className="absolute -left-5 top-4 flex items-end gap-1 -rotate-12">
        <div className="w-4 h-9 rounded-t bg-[#FACC15] shadow-md" />
        <div className="w-4.5 h-13 rounded-t bg-gradient-to-t from-[#EA580C] to-[#FB923C] shadow-md" />
      </div>

      <div className="flex items-center gap-1.5 mb-2.5 pl-1">
        <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
        <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
        <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
      </div>

      <div className="grid grid-cols-3 gap-2 mb-2.5">
        <div className="col-span-2 rounded-lg bg-white p-2 border border-gray-200/80 shadow-sm">
          <svg viewBox="0 0 90 36" className="w-full h-8" fill="none">
            <path
              d="M4 30 C 20 30, 32 16, 48 18 C 64 20, 72 8, 86 5"
              stroke="#FF6B00"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="86" cy="5" r="3" fill="#FF6B00" />
          </svg>
        </div>
        <div className="rounded-lg bg-white p-1.5 border border-gray-200/80 shadow-sm flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-[5px] border-[#FF6B00] border-t-[#FDBA74]" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 items-center">
        <div className="col-span-2 rounded-md bg-white px-2 py-1.5 border border-gray-200/80 flex items-center justify-between text-[9px] font-bold text-gray-500">
          <span>&lt; &gt;</span>
          <div className="flex gap-1">
            <span className="w-4 h-1 rounded bg-gray-800" />
            <span className="w-2.5 h-1 rounded bg-[#FF6B00]" />
          </div>
        </div>
        <div className="rounded-md bg-white px-2 py-1.5 border border-gray-200/80 flex items-center justify-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
        </div>
      </div>
    </motion.div>
  );
}

function HeroGrowthBars() {
  const barHeights = [36, 54, 76, 102, 132, 166];

  return (
    <motion.div
      animate={{ y: [-4, 4, -4] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      className="hidden sm:flex flex-col items-end absolute right-2 lg:right-4 xl:right-8 bottom-[78px] z-[18] pointer-events-none"
    >
      <svg
        viewBox="0 0 300 185"
        className="w-[275px] h-[168px] -mb-[122px] mr-1 relative z-10 drop-shadow-[0_10px_20px_rgba(255,107,0,0.5)]"
        fill="none"
      >
        <defs>
          <linearGradient id="arrowGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#FFA24C" />
          </linearGradient>
        </defs>
        <path
          d="M14 166 L98 112 L144 122 L262 28"
          stroke="url(#arrowGrad)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M226 14 L286 10 L270 68 Z"
          fill="#FF8A2B"
          stroke="#FFB875"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex items-end gap-2">
        {barHeights.map((height) => (
          <div
            key={height}
            style={{ height }}
            className="w-5 sm:w-6 rounded-t-[5px] bg-gradient-to-b from-[#FFA34D] via-[#FF6B00] to-[#B33900] border-t-2 border-r border-white/40 shadow-[inset_3px_0_6px_rgba(255,255,255,0.28),0_10px_24px_rgba(255,107,0,0.4)]"
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[660px] lg:min-h-[740px] xl:min-h-[780px] pt-[92px] pb-10 flex items-center overflow-hidden bg-gradient-to-b from-[#040405] via-[#0B0A0A] to-[#171515]"    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_44%,rgba(4,4,5,0.9)_100%)] z-[1]" />

      <RibbedArchGlobe />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-4 py-4 lg:py-0"
          >
            <div className="inline-flex items-center px-3.5 py-1 rounded-[6px] border border-[#FF7A18]/35 bg-[#1B120C]/90 text-[#EA9353] text-[11px] font-medium tracking-wide">
              {heroData.badge}
            </div>

            <h1 className="text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold italic tracking-tight leading-[1.13] text-white">
              {heroData.titleStart} <br />
              <span className="text-[#F57E36]">{heroData.titleHighlight}</span> <br />
              <span>{heroData.titleEnd}</span>
            </h1>

            <div className="space-y-2.5 max-w-[460px] text-[13px] sm:text-[14px] text-[#C2C6CE] leading-[1.58]">
              <p>{heroData.description}</p>
              <p className="text-[#D1D5DB]">{heroData.offer}</p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <motion.a
                href="#signup"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-none min-w-[138px] sm:w-[166px] h-[44px] sm:h-[46px] rounded-[8px] btn-primary-orange text-white text-[13px] font-semibold"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{heroData.primaryCta}</span>
              </motion.a>

              <motion.a
                href="#signup"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center flex-1 sm:flex-none min-w-[144px] sm:w-[172px] h-[44px] sm:h-[46px] rounded-[8px] border border-[#FF7A18]/35 bg-[#0C0B0E]/80 hover:bg-[#FF6B00]/10 text-white text-[13px] font-medium transition-colors"
              >
                {heroData.secondaryCta}
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative flex flex-col items-center justify-end min-h-[500px] sm:min-h-[580px] lg:h-[680px]"
          >
            <img
              src={marsPlanet}
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-[135px] sm:top-[150px] w-[265px] h-[265px] sm:w-[355px] sm:h-[355px] rounded-full object-cover opacity-95 drop-shadow-[0_0_55px_rgba(255,107,0,0.4)] z-[5]"
            />

            <HeroAnalyticsCard />

            <div className="relative z-[12] w-[265px] sm:w-[355px] lg:w-[400px] mb-14">
              <img
                src={heroWoman}
                alt="Inforisen growth specialist"
                className="w-full h-auto object-contain [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] drop-shadow-[0_14px_32px_rgba(0,0,0,0.6)]"
              />
            </div>

            <HeroGrowthBars />

            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-30 -mt-24 mb-2 flex flex-col items-center max-w-full"
            >
              <div className="w-[224px] sm:w-[270px] h-[46px] sm:h-[54px] rounded-xl bg-gradient-to-b from-[#FF7B1F]/65 to-[#E05308]/65 backdrop-blur-md text-white font-bold text-[15px] sm:text-[18px] border border-[#FFA866]/30 shadow-[0_0_32px_rgba(255,107,0,0.4)] flex items-center justify-center -mb-4 relative z-10">
                Inforisen
              </div>

              <div className="px-3.5 sm:px-6 py-3.5 pt-6 sm:py-4 sm:pt-7 rounded-2xl border border-white/10 bg-[#1B1715]/80 backdrop-blur-xl flex items-center gap-2 sm:gap-3 shadow-[0_24px_54px_rgba(0,0,0,0.78)]">
                {heroData.floatingPlatforms.map((platform) => (
                  <motion.a
                    key={platform.id}
                    href="#platforms"
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={platform.label}
                  >
                    <SocialBrandTile
                      id={platform.id}
                      className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl"
                      iconSize="w-4 h-4 sm:w-5 sm:h-5"
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
