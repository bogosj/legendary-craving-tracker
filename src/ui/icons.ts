import { PRISM_ICON_ROTATION_MS } from '../config/uiConfig.ts';
import type { LegendaryMinionId, RuneType } from '../state/types.ts';

const PRISM_COLORS: readonly RuneType[] = ['ice', 'poison', 'blood', 'moon', 'death', 'cosmic'];
let currentPrismColor: RuneType = PRISM_COLORS[Math.floor(Math.random() * PRISM_COLORS.length)];
let prismRotationStarted = false;
const preloadedPrismImages: HTMLImageElement[] = [];

function getPrismImageSrc(color: RuneType): string {
  return `./images/prism_${color}.webp`;
}

function ensurePrismRotationStarted() {
  if (prismRotationStarted || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  prismRotationStarted = true;

  for (const color of PRISM_COLORS) {
    const img = new Image();
    img.src = getPrismImageSrc(color);
    preloadedPrismImages.push(img);
  }

  window.setInterval(() => {
    const candidates = PRISM_COLORS.filter((c) => c !== currentPrismColor);
    currentPrismColor = candidates[Math.floor(Math.random() * candidates.length)];
    const nextSrc = getPrismImageSrc(currentPrismColor);

    document.querySelectorAll<HTMLImageElement>('img.wiki-prism-icon').forEach((img) => {
      img.src = nextSrc;
      img.dataset.prismColor = currentPrismColor;
    });
  }, PRISM_ICON_ROTATION_MS);
}

export function getPrismIconSvg(size = 20): string {
  ensurePrismRotationStarted();
  return `<img src="${getPrismImageSrc(currentPrismColor)}" data-prism-color="${currentPrismColor}" alt="Prism" title="Prism" width="${size}" height="${size}" class="wiki-prism-icon" style="image-rendering: pixelated; vertical-align: middle; object-fit: contain;" />`;
}

export function getRuneIconSvg(type: RuneType, size = 20): string {
  const imageMap: Record<RuneType, { src: string; alt: string }> = {
    ice: { src: './images/ice_rune.webp', alt: 'Ice Rune' },
    poison: { src: './images/poison_rune.webp', alt: 'Poison Rune' },
    blood: { src: './images/blood_rune.webp', alt: 'Blood Rune' },
    moon: { src: './images/moon_rune.webp', alt: 'Moon Rune' },
    death: { src: './images/death_rune.webp', alt: 'Death Rune' },
    cosmic: { src: './images/cosmic_rune.webp', alt: 'Cosmic Rune' },
  };

  const rune = imageMap[type];
  return `<img src="${rune.src}" alt="${rune.alt}" title="${rune.alt}" width="${size}" height="${size}" class="wiki-rune-icon wiki-rune-${type}" loading="lazy" style="image-rendering: pixelated; vertical-align: middle; object-fit: contain;" />`;
}

export function getWobularIconSvg(size = 20): string {
  return `<img src="./images/wobular.webp" alt="Wobular" title="Wobular" width="${size}" height="${size}" class="wiki-wobular-icon" loading="lazy" style="image-rendering: pixelated; vertical-align: middle; object-fit: contain;" />`;
}

export function getMinionBadgeIconSvg(minionId: LegendaryMinionId, size = 28): string {
  return `<img src="./images/${minionId}.webp" alt="${minionId}" title="${minionId}" width="${size}" height="${size}" class="wiki-minion-sprite wiki-minion-${minionId}" loading="lazy" style="image-rendering: pixelated; vertical-align: middle; object-fit: contain;" />`;
}
