import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Menu, X } from 'lucide-react';
import { navLinks } from '../data/landingData';

function DesertSunToggle({ isDay, onToggle }) {
  const showSun = !isDay;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDay ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      title={isDay ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      className={`relative w-[64px] h-[32px] rounded-full overflow-hidden cursor-pointer select-none p-[3px] flex items-center transition-all duration-300 ${
        showSun
          ? 'border border-[#F6C873]/80 shadow-[0_0_18px_rgba(255,175,65,0.55)]'
          : 'border border-indigo-400/40 shadow-[0_0_16px_rgba(99,102,241,0.35)]'
      }`}
    >
      <svg
        viewBox="0 0 128 64"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="1">
            {showSun ? (
              <>
                <stop offset="0%" stopColor="#FFE6B3" />
                <stop offset="55%" stopColor="#F7BE5C" />
                <stop offset="100%" stopColor="#E49522" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#090D1A" />
                <stop offset="55%" stopColor="#171E38" />
                <stop offset="100%" stopColor="#282044" />
              </>
            )}
          </linearGradient>
        </defs>

        <rect width="128" height="64" fill="url(#skyGrad)" />

        {showSun ? (
          <>
            <path
              d="M36 18 L41 22 L46 18 M53 12 L57 15 L61 12"
              fill="none"
              stroke="#9C6014"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="72" cy="16" r="1.8" fill="#FDE68A" />
            <circle cx="90" cy="24" r="1.4" fill="#FFFFFF" opacity="0.85" />
            <circle cx="104" cy="14" r="2" fill="#FDE68A" opacity="0.9" />
            <circle cx="82" cy="32" r="1.2" fill="#FFFFFF" opacity="0.7" />
            <path
              d="M110 18 L112 22 L116 23 L112 24 L110 28 L108 24 L104 23 L108 22 Z"
              fill="#FEF3C7"
            />
          </>
        )}

        <path
          d="M0 39 Q 28 24 62 37 T 128 33 L 128 64 L 0 64 Z"
          fill={showSun ? '#F3B44B' : '#1E253F'}
        />
        <path
          d="M0 50 Q 42 36 80 49 T 128 45 L 128 64 L 0 64 Z"
          fill={showSun ? '#D37D16' : '#111629'}
        />

        <path
          d={
            showSun
              ? 'M26 51 L28 44 L31 43 L34 45 L36 40 L39 40 L38 51 M30 51 L30 46 M35 51 L35 46'
              : 'M86 51 L88 44 L91 43 L94 45 L96 40 L99 40 L98 51 M90 51 L90 46 M95 51 L95 46'
          }
          fill={showSun ? '#5E2D0C' : '#060811'}
        />
      </svg>

      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 460, damping: 28 }}
        className={`relative z-10 w-[26px] h-[26px] rounded-full flex items-center justify-center shadow-md ${
          showSun ? 'ml-auto bg-white' : 'mr-auto bg-[#E2E8F0]'
        }`}
      >
        {showSun ? (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden="true">
            <polygon
              points="12,5 16.5,6.9 19,12 16.5,17.1 12,19 7.5,17.1 5,12 7.5,6.9"
              fill="#EFA30A"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="12"
                y1="1.6"
                x2="12"
                y2="3.6"
                stroke="#EFA30A"
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${deg} 12 12)`}
              />
            ))}
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" aria-hidden="true">
            <path
              d="M15.5 4.5A7.5 7.5 0 1 0 19.5 16.5A6 6 0 0 1 15.5 4.5Z"
              fill="#1E293B"
            />
            <circle cx="9.5" cy="10.5" r="1" fill="#64748B" />
            <circle cx="12.5" cy="15.5" r="1.2" fill="#64748B" />
          </svg>
        )}
      </motion.span>
    </button>
  );
}

export default function Navbar({ isDay, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isDay
          ? scrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-black/10 shadow-sm'
            : 'bg-white/80 backdrop-blur-md border-b border-black/5'
          : scrolled
            ? 'bg-[#050506]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.65)]'
            : 'bg-[#050506]/85 backdrop-blur-md border-b border-white/[0.05]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-[72px] flex items-center justify-between">
        <a
          href="#home"
          className={`text-[19px] font-extrabold tracking-tight select-none ${
            isDay ? 'text-[#111827]' : 'text-white'
          }`}
        >
          Inforisen
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-[13px] font-normal transition-colors ${
                isDay
                  ? 'text-[#374151] hover:text-[#FF6B00]'
                  : 'text-[#E5E7EB] hover:text-[#FF7A18]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="#signup"
            className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors ${
              isDay
                ? 'text-[#111827] hover:text-[#FF6B00]'
                : 'text-white/95 hover:text-[#FF7A18]'
            }`}
          >
            <Lock className="w-3.5 h-3.5 text-[#9CA3AF]" />
            <span>Sign Up</span>
          </a>

          <DesertSunToggle isDay={isDay} onToggle={onToggleTheme} />
        </div>

        <div className="md:hidden flex items-center gap-3">
          <DesertSunToggle isDay={isDay} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`p-2 rounded-lg border ${
              isDay
                ? 'border-black/10 bg-gray-100 text-[#111827]'
                : 'border-white/10 bg-[#121216] text-white'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`md:hidden overflow-hidden backdrop-blur-xl border-b ${
              isDay
                ? 'bg-white/95 border-black/10'
                : 'bg-[#0B0B0F]/95 border-white/10'
            }`}
          >
            <div className="px-5 py-4 flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 text-sm font-medium ${
                    isDay
                      ? 'text-[#374151] hover:text-[#FF6B00]'
                      : 'text-[#D1D5DB] hover:text-[#FF7A18]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#signup"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg btn-primary-orange text-xs font-semibold text-white"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Sign Up</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
