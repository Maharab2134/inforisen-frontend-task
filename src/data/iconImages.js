// src/assets/icons/ folder e png/jpg/webp/svg rakhle name match kore auto load hobe
const folderIcons = import.meta.glob('../assets/icons/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
});

const fileMap = Object.entries(folderIcons).reduce((acc, [path, src]) => {
  const fileName = path.split('/').pop()?.replace(/\.[^.]+$/, '').toLowerCase();
  if (fileName) acc[fileName] = src;
  return acc;
}, {});

const fileAliasMap = {
  'নগদ': 'nagad',
  'রকেট': 'rocket-pay',
  'উপায়': 'upay',
  'meghna pay': 'meghnapay',
  ssl: 'qcash',
  up: 'unionpay',
  mc: 'mastercard',
};

// Chaile ekhane direct image import ba URL diyeo override korte parba
export const customIconImages = {
  // Social & Platforms: facebook, instagram, linkedin, spotify, telegram, tiktok, youtube, twitter, soundcloud, threads, discord, traffic, shopee
  // Payments: VISA, MC, AMEX, UP, bKash, নগদ, রকেট, উপায়, SSL, OK, tap, Islamic, CellFin, MTB, citytouch, Dmoney, MCash, QCash, meghna pay, payStationLogo, epsLogo
  // Stats: users, settings, userCheck, clipboard, packageCheck, ticket
  // Key Features: cpu, layers, timer, shieldCheck
  // Advantages: star, barChart, rocket, dollarSign, creditCard, zap, headphones, refreshCw, globe
  // Trust Logos: Google, Trustpilot
};

export function getCustomIcon(key) {
  if (!key) return null;
  if (customIconImages[key]) return customIconImages[key];

  const normalized = String(key).toLowerCase();
  if (fileMap[normalized]) return fileMap[normalized];

  const alias = fileAliasMap[normalized];
  if (alias && fileMap[alias]) return fileMap[alias];

  return null;
}
