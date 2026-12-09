import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const RevealSection = ({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
}) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({ children, className = '', staggerDelay = 0.08 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.12 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 22 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SectionHeader = ({
  badge,
  title,
  highlight,
  titleSuffix = '',
  subtitle,
  showSparkles = true,
  align = 'center',
}) => {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'}>
      {showSparkles && isCentered && (
        <div className="flex items-center justify-center gap-1.5 mb-2.5 text-white/80">
          <span className="text-[8px] text-white/40">✦</span>
          <span className="text-[10px] text-white/60">✦</span>
          <span className="text-sm text-white">✦</span>
          <span className="text-[10px] text-white/60">✦</span>
          <span className="text-[8px] text-white/40">✦</span>
        </div>
      )}

      {badge && (
        <div className={`inline-flex items-center px-3.5 py-1 rounded-md border border-[#FF6B00]/30 bg-[#1B120C]/80 text-[#FF7A18] text-[11px] font-medium tracking-wide mb-4 ${isCentered ? 'mx-auto' : ''}`}>
          {badge}
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold tracking-tight leading-snug text-white">
        {title}{' '}
        {highlight && <span className="text-[#FF7A18]">{highlight}</span>}
        {titleSuffix && <span> {titleSuffix}</span>}
      </h2>

      {subtitle && (
        <p className={`mt-3 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed ${isCentered ? 'max-w-2xl mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export const GlowButton = ({
  children,
  variant = 'primary',
  icon: Icon = ArrowUpRight,
  iconPosition = 'right',
  className = '',
  onClick,
  href = '#signup',
}) => {
  const baseClass =
    variant === 'primary'
      ? 'btn-primary-orange text-white font-semibold'
      : 'btn-outline-warm text-[#FF7A18] font-medium';

  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer select-none ${baseClass} ${className}`}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-3.5 h-3.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-3.5 h-3.5" />}
    </motion.a>
  );
};
