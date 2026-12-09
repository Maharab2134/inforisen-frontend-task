import { footerColumns } from '../data/landingData';
import { SocialBrandTile } from './BrandIcons';

const socialItems = [
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'twitter', label: 'X' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'telegram', label: 'Telegram' },
];

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-0 overflow-hidden border-t border-white/10 bg-[#000000]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#FF6B00]/25">
          <div className="max-w-md">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight wordmark-outline mb-2 select-none">
              Inforisen
            </h3>
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#FF7A18] mb-2.5 md:text-right">
              Follow Us on Social Media
            </p>
            <div className="flex items-center gap-2">
              {socialItems.map((item) => (
                <a
                  key={item.id}
                  href="#platforms"
                  aria-label={item.label}
                  className="hover:-translate-y-0.5 transition-transform"
                >
                  <SocialBrandTile
                    id={item.id}
                    className="w-8 h-8 rounded-md"
                    iconSize="w-3.5 h-3.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-10">
          <div className="col-span-2 sm:col-span-1 space-y-4">
            <div>
              <h4 className="text-xs font-semibold text-[#FF7A18] mb-2">Address</h4>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#FF7A18] mb-1.5">Email</h4>
              <a
                href="mailto:info@dummy.com"
                className="text-xs text-[#9CA3AF] hover:text-white transition-colors"
              >
                info@dummy.com
              </a>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-semibold text-[#FF7A18] mb-3">
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#services"
                      className="text-xs text-[#9CA3AF] hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-4 pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9CA3AF] border-t border-white/5 text-center sm:text-left">
          <p>
            © Copyright 2026 Inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      <div className="relative pt-2 pb-4 overflow-hidden select-none">
        <div className="text-center">
          <span className="block text-[54px] sm:text-[120px] md:text-[165px] lg:text-[185px] font-extrabold leading-none tracking-tight wordmark-outline">
            Inforisen
          </span>
        </div>

        {/* Niche frosted horizontal louver glass shutter effect */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%] flex flex-col">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="flex-1 border-t border-white/[0.15] bg-white/[0.02] backdrop-blur-[2px]"
            />
          ))}
        </div>

        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-20 w-[520px] h-44 rounded-full bg-gradient-to-t from-white/75 via-[#FF8A00]/45 to-transparent blur-[42px]" />
      </div>
    </footer>
  );
}
