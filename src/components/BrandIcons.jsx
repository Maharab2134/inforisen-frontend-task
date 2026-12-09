import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaTiktok,
  FaYoutube,
  FaXTwitter,
  FaSoundcloud,
  FaThreads,
  FaDiscord,
  FaGlobe,
  FaSpotify,
} from 'react-icons/fa6';
import { SiShopee } from 'react-icons/si';
import { getCustomIcon } from '../data/iconImages';
const socialBrandConfigs = {
  facebook: {
    Icon: FaFacebookF,
    bg: 'linear-gradient(145deg, #1E88FF 0%, #1877F2 60%, #0D5BD9 100%)',
    color: '#FFFFFF',
    label: 'Facebook',
  },
  instagram: {
    Icon: FaInstagram,
    bg: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
    color: '#FFFFFF',
    label: 'Instagram',
  },
  linkedin: {
    Icon: FaLinkedinIn,
    bg: 'linear-gradient(145deg, #0E76D8 0%, #0A66C2 100%)',
    color: '#FFFFFF',
    label: 'LinkedIn',
  },
  spotify: {
    Icon: FaSpotify,
    bg: 'linear-gradient(145deg, #25D865 0%, #1DB954 100%)',
    color: '#0A0A0D',
    label: 'Spotify',
  },
  telegram: {
    Icon: FaTelegram,
    bg: 'linear-gradient(145deg, #37B7F1 0%, #26A5E4 100%)',
    color: '#FFFFFF',
    label: 'Telegram',
  },
  tiktok: {
    Icon: FaTiktok,
    bg: 'linear-gradient(145deg, #1B1B22 0%, #09090C 100%)',
    color: '#FFFFFF',
    label: 'TikTok',
    tiktokGlow: true,
  },
  youtube: {
    Icon: FaYoutube,
    bg: 'linear-gradient(145deg, #FF2A2A 0%, #FF0000 100%)',
    color: '#FFFFFF',
    label: 'YouTube',
  },
  twitter: {
    Icon: FaXTwitter,
    bg: 'linear-gradient(145deg, #24242A 0%, #111115 100%)',
    color: '#FFFFFF',
    label: 'X (Twitter)',
  },
  soundcloud: {
    Icon: FaSoundcloud,
    bg: 'linear-gradient(145deg, #FF7700 0%, #FF4800 100%)',
    color: '#FFFFFF',
    label: 'SoundCloud',
  },
  threads: {
    Icon: FaThreads,
    bg: 'linear-gradient(145deg, #222229 0%, #0D0D10 100%)',
    color: '#FFFFFF',
    label: 'Threads',
  },
  discord: {
    Icon: FaDiscord,
    bg: 'linear-gradient(145deg, #6B77FF 0%, #5865F2 100%)',
    color: '#FFFFFF',
    label: 'Discord',
  },
  traffic: {
    Icon: FaGlobe,
    bg: 'linear-gradient(145deg, #FF8A00 0%, #FF6B00 100%)',
    color: '#FFFFFF',
    label: 'Traffic',
  },
  shopee: {
    Icon: SiShopee,
    bg: 'linear-gradient(145deg, #FF6633 0%, #EE4D2D 100%)',
    color: '#FFFFFF',
    label: 'Shopee',
  },
};

export function SocialBrandTile({ id, className = 'w-10 h-10 rounded-xl', iconSize = 'w-5 h-5' }) {
  const customSrc = getCustomIcon(id);
  if (customSrc) {
    return (
      <div className={`flex items-center justify-center overflow-hidden select-none ${className}`}>
        <img src={customSrc} alt={id} className="w-full h-full object-contain" />
      </div>
    );
  }

  const cfg = socialBrandConfigs[id] || socialBrandConfigs.facebook;
  const { Icon } = cfg;

  return (
    <div
      style={{ background: cfg.bg, color: cfg.color }}
      className={`flex items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.45)] border border-white/20 select-none ${className}`}
    >
      <Icon
        className={`${iconSize} ${cfg.tiktokGlow ? 'drop-shadow-[1px_1px_0_#FE2C55] drop-shadow-[-1px_-1px_0_#25F4EE]' : ''
          }`}
      />
    </div>
  );
}

export function PlatformTabIcon({ id, className = 'w-4 h-4' }) {
  const customSrc = getCustomIcon(id);
  if (customSrc) {
    return (
      <img src={customSrc} alt={id} className="w-5 h-5 rounded-md object-contain shrink-0" />
    );
  }

  const cfg = socialBrandConfigs[id] || socialBrandConfigs.facebook;
  const { Icon } = cfg;

  return (
    <span
      style={{ background: cfg.bg, color: cfg.color }}
      className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 shadow-sm"
    >
      <Icon className={className} />
    </span>
  );
}

export function PaymentBrandMark({ id, inOrbit = false }) {
  const customSrc = getCustomIcon(id);
  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt={id}
        className={
          inOrbit
            ? 'w-9 h-9 object-contain'
            : 'max-h-11 sm:max-h-12 max-w-[115px] sm:max-w-[132px] object-contain'
        }
      />
    );
  }

  switch (id) {
    case 'VISA':
      return (
        <div className="flex flex-col items-center leading-none">
          <span className="text-[15px] font-black italic tracking-tight text-[#1E5BB8]">
            <span className="text-[#F7B600]">V</span>ISA
          </span>
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-[#F7B600] to-[#1E5BB8] mt-0.5" />
        </div>
      );

    case 'MC':
      return (
        <div className="flex items-center">
          <span className="w-5 h-5 rounded-full bg-[#EB001B] inline-block" />
          <span className="w-5 h-5 rounded-full bg-[#F79E1B]/95 -ml-2 inline-block" />
        </div>
      );

    case 'AMEX':
      return inOrbit ? (
        <div className="w-8 h-8 rounded-[4px] bg-[#016FD0] flex flex-col items-center justify-center leading-[1.05] text-white font-extrabold text-[6.5px] tracking-tight shadow-inner">
          <span>AMERICAN</span>
          <span>EXPRESS</span>
        </div>
      ) : (
        <div className="flex flex-col items-center leading-[1.02] text-[#2574C7] font-extrabold text-[10px] tracking-tight">
          <span>AMERICAN</span>
          <span>EXPRESS</span>
        </div>
      );

    case 'UP':
      return (
        <div className="w-9 h-6 rounded-[4px] overflow-hidden flex items-center justify-center relative bg-gradient-to-r from-[#E21836] via-[#00447C] to-[#007B84] shadow-sm">
          <span className="text-[7.5px] font-extrabold italic text-white tracking-tight">
            UnionPay
          </span>
        </div>
      );

    case 'bKash':
      return (
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-extrabold text-[#E2136E] tracking-tight">
            বিকাশ
          </span>
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
            <path d="M2 6L13 10L7 17L2 6Z" fill="#E2136E" />
            <path d="M13 10L22 7L14 14L13 10Z" fill="#B80D58" />
            <path d="M7 17L14 14L10 21L7 17Z" fill="#F24B96" />
          </svg>
        </div>
      );

    case 'নগদ':
      return (
        <span className="text-[12px] font-extrabold text-[#F26522]">নগদ</span>
      );

    case 'রকেট':
      return (
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
            <path d="M14 3C18 4 20 7 19 11L11 19L5 13L13 5Z" fill="#9D34A8" />
            <circle cx="14" cy="9" r="1.8" fill="#FFFFFF" />
          </svg>
          <span className="text-[11px] font-extrabold text-[#A855F7]">রকেট</span>
        </div>
      );

    case 'উপায়':
      return (
        <div className="w-7 h-7 rounded-md bg-white border border-gray-200 flex flex-col items-center justify-center leading-none shadow-sm">
          <span className="text-[11px] font-black text-[#0064B1]">
            <span className="text-[#F5B400]">U</span>
          </span>
          <span className="text-[6px] font-bold text-[#0064B1]">উপায়</span>
        </div>
      );

    case 'SSL':
      return (
        <div className="flex items-center justify-center">
          <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
            <path d="M6 10C14 6 22 9 26 15" stroke="#0066B3" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M5 16C13 12 21 15 27 20" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M7 22C14 19 20 21 25 25" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'OK':
      return (
        <div className="flex items-center gap-0.5 font-black text-[#FACC15]">
          <span className="w-4 h-4 rounded-full bg-[#FACC15] text-[#111] flex items-center justify-center text-[9px]">
            ☺
          </span>
          <span className="text-xs tracking-tight">ok</span>
        </div>
      );

    case 'tap':
      return (
        <div className="w-7 h-7 rounded-md bg-[#16A34A] flex items-center justify-center p-0.5 shadow-sm">
          <span className="w-5 h-5 rounded-full bg-[#E11D48] text-white text-[8px] font-extrabold flex items-center justify-center">
            tap
          </span>
        </div>
      );

    case 'Islamic':
      return (
        <div className="px-2 py-1 rounded-[4px] bg-white flex items-center gap-1 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#059669]" />
          <span className="text-[8.5px] font-extrabold text-[#065F46] leading-none">
            Islamic
          </span>
        </div>
      );

    case 'CellFin':
      return (
        <div className="px-2 py-1 rounded-[4px] bg-white flex items-center gap-1 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#16A34A]" />
          <span className="text-[9.5px] font-black italic text-[#15803D] leading-none">
            Cell<span className="text-[#DC2626]">fin</span>
          </span>
        </div>
      );

    case 'MTB':
      return (
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
            <path d="M2 11L8 3L14 11H10L8 8L6 11H2Z" fill="#DC2626" />
          </svg>
          <span className="text-xs font-black tracking-tight text-[#DC2626]">MTB</span>
        </div>
      );

    case 'citytouch':
      return (
        <div className="w-7 h-7 rounded-md bg-[#DC2626] flex flex-col items-center justify-center overflow-hidden relative shadow-sm">
          <span className="w-4 h-4 rounded-full bg-white/95 -mt-2" />
          <span className="text-[6px] font-bold text-white leading-none mt-0.5">
            citytouch
          </span>
        </div>
      );

    case 'Dmoney':
      return (
        <div className="flex items-center gap-1">
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" fill="none">
            <path d="M10 3L13 10L10 15L7 10L10 3Z" fill="#FACC15" />
            <path d="M4 9L10 14L6 16L4 9Z" fill="#F59E0B" />
            <path d="M16 9L10 14L14 16L16 9Z" fill="#F59E0B" />
          </svg>
          <span className="text-[10px] font-bold text-[#E5E7EB]">Dmoney</span>
        </div>
      );

    case 'MCash':
      return (
        <span className="text-[11px] font-black italic tracking-tight text-[#4ADE80]">
          M<span className="text-[#22C55E]">Cash</span>
        </span>
      );

    case 'QCash':
      return (
        <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M5 9C11 6 16 8 19 12" stroke="#1D4ED8" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M4 13C10 10 15 12 19 16" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M6 17C11 15 15 16 18 19" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'meghna pay':
      return (
        <div className="flex flex-col items-center leading-[0.95]">
          <span className="text-[7px] font-bold text-[#38BDF8]">meghna</span>
          <span className="text-[12px] font-black text-[#0EA5E9]">pay</span>
        </div>
      );

    default:
      return (
        <span className="text-[11px] font-extrabold tracking-tight text-white/90">
          {id}
        </span>
      );
  }
}
