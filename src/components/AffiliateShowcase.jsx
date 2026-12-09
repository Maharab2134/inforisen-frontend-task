import { motion } from 'framer-motion';
import { Lock, Share2, Users, SlidersHorizontal } from 'lucide-react';
import { affiliateData } from '../data/landingData';
import { RevealSection, GlowButton } from './MotionPrimitives';
import heroWoman from '../assets/hero-woman.png';

export default function AffiliateShowcase() {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden">
      <div className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#FF6B00]/16 blur-[130px]" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealSection className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-1.5 text-white/80">
              <span className="text-[8px] text-white/40">✦</span>
              <span className="text-[10px] text-white/60">✦</span>
              <span className="text-sm text-white">✦</span>
              <span className="text-[10px] text-white/60">✦</span>
              <span className="text-[8px] text-white/40">✦</span>
            </div>

            <div className="inline-flex items-center px-3.5 py-1 rounded-md border border-[#FF6B00]/30 bg-[#1B120C]/85 text-[#FF7A18] text-[11px] font-medium">
              {affiliateData.badge}
            </div>

            <h2 className="font-mono text-2xl sm:text-3xl font-bold leading-snug text-white">
              {affiliateData.title}{' '}
              <span className="text-[#FF7A18]">{affiliateData.highlight}</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed max-w-xl">
              {affiliateData.description}
            </p>

            <p className="text-xs font-medium text-[#E5E7EB]">
              {affiliateData.note}
            </p>

            <div className="pt-2">
              <GlowButton href="#signup" icon={Lock} iconPosition="left">
                {affiliateData.cta}
              </GlowButton>
            </div>
          </RevealSection>

          <RevealSection delay={0.15} className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-[280px] sm:w-[350px] h-80 sm:h-96 flex items-end justify-center">
              <div className="absolute bottom-6 w-52 sm:w-64 h-60 sm:h-72 rounded-3xl bg-gradient-to-br from-[#FF8A00] to-[#D94E00] shadow-[0_0_50px_rgba(255,107,0,0.3)]" />

              <img
                src={heroWoman}
                alt="Inforisen affiliate partner"
                className="relative z-10 w-[232px] sm:w-[272px] h-auto object-contain [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
              />

              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-0 sm:right-2 top-8 z-20 p-3 rounded-2xl border border-[#FF6B00]/35 bg-[#141418]/90 backdrop-blur-md shadow-xl flex items-center gap-2"
              >
                <div className="w-9 h-9 rounded-xl bg-orange-gradient flex items-center justify-center text-white">
                  <Share2 className="w-4 h-4" />
                </div>
                <div className="text-[10px]">
                  <p className="font-bold text-white">Child Panel</p>
                  <p className="text-[#FF7A18]">High Margin API</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 sm:left-2 bottom-4 z-20 px-4 py-3 rounded-2xl border border-white/15 bg-[#12181B]/95 backdrop-blur-md shadow-2xl flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-[#FF6B00] flex items-center justify-center text-white shadow-[0_0_16px_rgba(255,107,0,0.5)]">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div className="text-[11px]">
                  <p className="font-semibold text-white flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#FF7A18]" /> Reseller Ready
                  </p>
                  <p className="text-[#9CA3AF]">Instant Setup</p>
                </div>
              </motion.div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
