import { motion } from 'framer-motion';
import { Lock, ArrowUpRight } from 'lucide-react';
import { howItWorksSteps } from '../data/landingData';
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  RevealSection,
  GlowButton,
} from './MotionPrimitives';

const mapNodes = [
  { cx: 290, cy: 145, r: 9 },
  { cx: 485, cy: 175, r: 8 },
  { cx: 615, cy: 120, r: 7 },
  { cx: 745, cy: 265, r: 10 },
  { cx: 365, cy: 405, r: 11 },
  { cx: 560, cy: 480, r: 8 },
  { cx: 695, cy: 525, r: 9 },
  { cx: 430, cy: 295, r: 6 },
];

function WorldMapBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 1000 660"
        className="w-[960px] max-w-none h-auto opacity-85"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="worldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7A18" stopOpacity="0.18" />
            <stop offset="65%" stopColor="#8C3B08" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="500" cy="330" r="320" fill="url(#worldGlow)" />

        {[175, 255, 340].map((r) => (
          <circle
            key={r}
            cx="500"
            cy="330"
            r={r}
            fill="none"
            stroke="#FF7A18"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
        ))}

        <g fill="#4D240B" fillOpacity="0.58">
          <path d="M135 160 L215 125 L295 140 L345 185 L325 235 L270 250 L245 295 L205 280 L175 235 L130 205 Z" />
          <path d="M265 320 L330 330 L375 385 L350 475 L315 555 L285 545 L275 450 L250 375 Z" />
          <path d="M445 135 L525 120 L575 145 L555 190 L485 205 L445 180 Z" />
          <path d="M450 225 L545 220 L600 280 L575 375 L540 465 L495 455 L475 365 L435 295 Z" />
          <path d="M580 125 L715 110 L835 145 L865 225 L795 295 L710 315 L645 275 L595 215 Z" />
          <path d="M740 375 L825 365 L865 425 L825 480 L745 455 Z" />
        </g>

        <path
          d="M290 145 Q 450 65 615 120"
          fill="none"
          stroke="#FF7A18"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <path
          d="M365 405 Q 530 365 695 525"
          fill="none"
          stroke="#FF7A18"
          strokeOpacity="0.2"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />

        {mapNodes.map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 2.2}
              fill="#FF7A18"
              fillOpacity="0.12"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="#D96818"
              fillOpacity="0.55"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function FeatureCards() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-24 overflow-hidden bg-[#000000]">
      <WorldMapBackdrop />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-14">
          <SectionHeader
            badge="How does SMM Panel Work?"
            title="Want To Start Placing Orders On Our Panel?"
            highlight="Follow These Easy Steps."
          />
        </RevealSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {howItWorksSteps.map((step) => (
            <StaggerItem key={step.numeral}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="diamond-pattern rounded-2xl border border-[#FF6B00]/25 hover:border-[#FF6B00]/55 p-6 sm:p-7 h-full flex gap-4 items-start transition-colors shadow-card"
              >
                <div className="w-7 h-7 rounded-md bg-orange-gradient text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_12px_rgba(255,107,0,0.45)]">
                  {step.numeral}
                </div>

                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#9CA3AF] leading-relaxed mb-5">
                    {step.description}
                  </p>

                  {step.featured ? (
                    <GlowButton href="#signup" icon={Lock} iconPosition="left">
                      {step.cta}
                    </GlowButton>
                  ) : (
                    <GlowButton href="#services" variant="outline" icon={ArrowUpRight}>
                      {step.cta}
                    </GlowButton>
                  )}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <RevealSection delay={0.15} className="mt-10 text-center">
          <GlowButton href="#signup">Get Started</GlowButton>
        </RevealSection>
      </div>
    </section>
  );
}
