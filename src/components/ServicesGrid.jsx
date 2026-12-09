import { motion } from 'framer-motion';
import {
  Star,
  BarChart3,
  Rocket,
  DollarSign,
  CreditCard,
  Zap,
  Headphones,
  RefreshCw,
  Globe,
} from 'lucide-react';
import { advantagesGrid } from '../data/landingData';
import { getCustomIcon } from '../data/iconImages';
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  RevealSection,
  GlowButton,
} from './MotionPrimitives';

const iconMap = {
  star: Star,
  barChart: BarChart3,
  rocket: Rocket,
  dollarSign: DollarSign,
  creditCard: CreditCard,
  zap: Zap,
  headphones: Headphones,
  refreshCw: RefreshCw,
  globe: Globe,
};

export default function ServicesGrid() {
  return (
    <section id="services" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -left-44 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FF6B00]/18 blur-[140px]" />
      <div className="pointer-events-none absolute -right-44 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FF6B00]/18 blur-[140px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-14">
          <SectionHeader
            badge="The key Power"
            title="Advantages of Using"
            highlight="Our Top SMM Panels Services"
            subtitle="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
          />
        </RevealSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {advantagesGrid.map((item) => {
            const Icon = iconMap[item.icon] || Star;
            const customSrc = getCustomIcon(item.icon);
            const surfaceClass =
              item.warmEdge === 'top' ? 'card-warm-top' : 'card-warm-bottom';

            return (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className={`${surfaceClass} rounded-2xl p-6 sm:p-7 h-full flex flex-col`}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1A1614] border border-white/15 flex items-center justify-center text-[#FF7A18] mb-5 shadow-[0_4px_16px_rgba(0,0,0,0.4)] overflow-hidden">
                    {customSrc ? (
                      <img src={customSrc} alt={item.title} className="w-6 h-6 object-contain" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#FF7A18] mb-2.5">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <RevealSection delay={0.15} className="mt-10 text-center">
          <GlowButton href="#signup">Buy Now</GlowButton>
        </RevealSection>
      </div>
    </section>
  );
}
