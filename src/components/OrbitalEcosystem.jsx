import { motion } from 'framer-motion';
import { orbitalPaymentNodes } from '../data/landingData';
import { SectionHeader, RevealSection, GlowButton } from './MotionPrimitives';
import { PaymentBrandMark } from './BrandIcons';

const ringConfig = {
  inner: { rx: 185, ry: 58 },
  middle: { rx: 300, ry: 96 },
  outer: { rx: 420, ry: 136 },
};

const nodeIconMap = {
  Amex: 'AMEX',
  Mastercard: 'MC',
  PayStation: 'SSL',
  bKash: 'bKash',
  Nagad: 'নগদ',
  Visa: 'VISA',
  UnionPay: 'UP',
  Upay: 'উপায়',
};

function OrbitBadge({ node, index }) {
  const { rx, ry } = ringConfig[node.ring];
  const rad = (node.angle * Math.PI) / 180;
  const rawX = 50 + ((Math.cos(rad) * rx) / 920) * 100;
  const xPercent = Math.max(8, Math.min(92, rawX));
  const yPercent = 50 + ((Math.sin(rad) * ry) / 330) * 100;

  return (
    <motion.div
      style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
      animate={{ y: [-5, 5, -5] }}
      transition={{
        duration: 3.4 + (index % 3) * 0.6,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: index * 0.25,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
    >
      <motion.div
        whileHover={{ scale: 1.15 }}
        title={node.name}
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center shadow-[0_0_26px_rgba(255,255,255,0.42)] border border-white/80 cursor-pointer select-none px-1.5"
      >
        <PaymentBrandMark id={nodeIconMap[node.name] || node.label} inOrbit />
      </motion.div>
    </motion.div>
  );
}

export default function OrbitalEcosystem() {
  return (
    <section id="payments" className="relative py-20 sm:py-24 overflow-hidden bg-[#000000]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-10">
          <SectionHeader
            badge="Payment Methods"
            title=""
            highlight="10+ Payment Methods Available"
            titleSuffix="For International User and Local Users"
            subtitle="Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPay — all accepted. Every transaction is verified through Pay Station and EPS gateways."
          />
          <div className="mt-6 text-center">
            <GlowButton href="#payment-partners">Create An Account</GlowButton>
          </div>
        </RevealSection>

        <RevealSection delay={0.1} className="relative w-full max-w-[920px] h-[220px] sm:h-[290px] md:h-[330px] mx-auto mt-6">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[95%] h-[88%] rounded-[50%] border border-white/[0.08] bg-[radial-gradient(ellipse_at_50%_18%,rgba(255,140,60,0.16)_0%,rgba(45,28,18,0.32)_55%,rgba(12,10,9,0.2)_85%)]" />
            <div className="absolute w-[68%] h-[62%] rounded-[50%] border border-white/[0.08] bg-[radial-gradient(ellipse_at_50%_18%,rgba(255,140,60,0.14)_0%,rgba(40,25,16,0.28)_60%,transparent_90%)]" />
            <div className="absolute w-[42%] h-[38%] rounded-[50%] border border-[#FF7A18]/20 bg-[radial-gradient(ellipse_at_50%_25%,rgba(255,130,50,0.2)_0%,rgba(30,18,10,0.25)_75%)]" />
          </div>

          <span className="absolute left-[22%] top-[46%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
          <span className="absolute left-[33%] top-[33%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
          <span className="absolute right-[44%] top-[31%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
          <span className="absolute right-[28%] top-[53%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
          <span className="absolute left-[49%] bottom-[42%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
          <span className="absolute left-[32%] bottom-[16%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
          <span className="absolute right-[40%] bottom-[15%] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />

          {orbitalPaymentNodes.map((node, index) => (
            <OrbitBadge key={node.name} node={node} index={index} />
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
