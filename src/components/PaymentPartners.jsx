import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { payStationMethods, epsMethods } from '../data/landingData';
import { RevealSection } from './MotionPrimitives';
import { PaymentBrandMark } from './BrandIcons';
import { getCustomIcon } from '../data/iconImages';

function GatewayPanel({ legend, methods, colsClass }) {
  return (
    <RevealSection>
      <div className="relative pt-6">
        <div className="rounded-2xl border border-[#FF7A18]/60 bg-[#030202] p-4 sm:p-9 pt-10 sm:pt-12 shadow-[0_0_40px_rgba(255,107,0,0.08)]">
          {/* Top-left border kete legend cutout bosano hoyeche */}
          <div className="absolute top-0 left-4 sm:left-14 bg-[#000000] px-3 sm:px-4 py-1 flex items-center gap-2 z-10">
            {legend}
          </div>

          <div className={`grid gap-3.5 sm:gap-4 ${colsClass}`}>
            {methods.map((method) => (
              <motion.div
                key={`${method.name}-${method.badge}`}
                whileHover={{ y: -2, scale: 1.03 }}
                title={method.name}
                className="h-[74px] sm:h-[86px] rounded-[10px] border border-white/[0.18] bg-[#060403] hover:border-[#FF7A18]/70 flex items-center justify-center px-3 transition-colors cursor-default relative overflow-hidden"
              >
                <svg
                  viewBox="0 0 180 90"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="tileWaveA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#A64B12" stopOpacity="0.22" />
                      <stop offset="50%" stopColor="#FF7A18" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#A64B12" stopOpacity="0.22" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M-20 75 C 25 25, 40 85, 85 35 C 125 -5, 145 75, 200 15"
                    fill="none"
                    stroke="url(#tileWaveA)"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M15 95 C 55 45, 85 95, 130 40 C 155 12, 175 45, 205 20"
                    fill="none"
                    stroke="#FF7A18"
                    strokeOpacity="0.1"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-center">
                  <PaymentBrandMark id={method.badge} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export default function PaymentPartners() {
  const payStationLogoSrc = getCustomIcon('payStationLogo');
  const epsLogoSrc = getCustomIcon('epsLogo');

  return (
    <section id="payment-partners" className="relative py-16 sm:py-20 overflow-hidden bg-[#000000]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-14">
        <GatewayPanel
          colsClass="grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
          legend={
            payStationLogoSrc ? (
              <img src={payStationLogoSrc} alt="Verified by Pay Station" className="h-12 sm:h-14 w-auto object-contain -mt-2" />
            ) : (
              <div>
                <p className="text-[10px] font-semibold text-white/90 leading-none mb-1">
                  Verified by
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-6 h-6 rounded-md bg-[#4C1D95]/45 border border-[#8B5CF6]/45 flex items-center justify-center text-[#A78BFA]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-lg font-extrabold text-[#5B4578] tracking-tight leading-none">
                    Pay <span className="text-[9px] font-normal text-[#7C6A94]">station</span>
                  </span>
                </div>
              </div>
            )
          }
          methods={payStationMethods}
        />

        <GatewayPanel
          colsClass="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
          legend={
            epsLogoSrc ? (
              <img src={epsLogoSrc} alt="Pay With EPS" className="h-6 sm:h-9 w-auto object-contain" />
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-bold text-[#0E7A5F]">Pay With</span>
                <div className="flex items-center gap-1">
                  <span className="flex flex-col gap-[3px]">
                    <span className="w-3.5 h-[3px] -skew-x-12 bg-[#E11D48] rounded-xs" />
                    <span className="w-3.5 h-[3px] -skew-x-12 bg-[#0E7A5F] rounded-xs" />
                    <span className="w-3.5 h-[3px] -skew-x-12 bg-[#E11D48] rounded-xs" />
                  </span>
                  <span className="text-xl sm:text-2xl font-black italic tracking-tight text-[#E11D48]">
                    EPS
                  </span>
                </div>
              </div>
            )
          }
          methods={epsMethods}
        />
      </div>
    </section>
  );
}
