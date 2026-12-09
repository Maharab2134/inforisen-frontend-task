import { motion } from 'framer-motion';
import {
  Users,
  Settings,
  UserCheck,
  ClipboardList,
  PackageCheck,
  Ticket,
} from 'lucide-react';
import { statsSectionData } from '../data/landingData';
import { getCustomIcon } from '../data/iconImages';
import {
  RevealSection,
  StaggerContainer,
  StaggerItem,
  GlowButton,
} from './MotionPrimitives';

const iconMap = {
  users: Users,
  settings: Settings,
  userCheck: UserCheck,
  clipboard: ClipboardList,
  packageCheck: PackageCheck,
  ticket: Ticket,
};

function StatCard({ item }) {
  const Icon = iconMap[item.icon] || Users;
  const customSrc = getCustomIcon(item.icon);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className="card-warm-bottom rounded-xl px-6 py-7 text-center relative overflow-hidden group"
    >
      <div className="w-10 h-10 mx-auto mb-3.5 rounded-lg bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex items-center justify-center text-[#FF7A18] group-hover:scale-110 transition-transform overflow-hidden">
        {customSrc ? (
          <img src={customSrc} alt={item.label} className="w-6 h-6 object-contain" />
        ) : (
          <Icon className="w-5 h-5" />
        )}
      </div>
      <p className="text-[11px] font-medium text-[#9CA3AF] tracking-wide mb-1.5">
        {item.label}
      </p>
      <p className="text-xl sm:text-2xl font-extrabold text-[#FF7A18] tracking-tight">
        {item.value}
      </p>
    </motion.div>
  );
}

export default function StatsGrid() {
  const topRow = statsSectionData.metrics.slice(0, 4);
  const bottomRow = statsSectionData.metrics.slice(4);

  return (
    <section id="stats" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute -left-36 bottom-12 w-96 h-96 rounded-full bg-[#FF6B00]/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-36 bottom-12 w-96 h-96 rounded-full bg-[#FF6B00]/20 blur-[130px]" />

      <span className="hidden md:block absolute left-16 top-44 text-[#FF6B00]/45 text-lg select-none">✦</span>
      <span className="hidden md:block absolute left-[28%] top-56 text-[#FF6B00]/40 text-3xl select-none">✦</span>
      <span className="hidden md:block absolute right-14 top-28 text-[#FF6B00]/40 text-sm select-none">✦</span>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center px-3.5 py-1 rounded-md border border-[#FF6B00]/30 bg-[#1B120C]/80 text-[#FF7A18] text-[11px] font-medium mb-4">
              {statsSectionData.badge}
            </div>
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-[#FF7A18] mb-3 tracking-tight">
              {statsSectionData.title}
            </h2>
            <p className="font-mono text-lg sm:text-xl text-white/95 leading-relaxed">
              {statsSectionData.subHeadline}
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed mb-5">
              {statsSectionData.description}
            </p>
            <GlowButton href="#faq">{statsSectionData.ctaLabel}</GlowButton>
          </div>
        </RevealSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {topRow.map((item) => (
            <StaggerItem key={item.id}>
              <StatCard item={item} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-xl mx-auto mt-4 sm:mt-5">
          {bottomRow.map((item) => (
            <StaggerItem key={item.id}>
              <StatCard item={item} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <RevealSection delay={0.2} className="mt-10 text-center">
          <GlowButton href="#services">{statsSectionData.bottomCta}</GlowButton>
        </RevealSection>
      </div>
    </section>
  );
}
