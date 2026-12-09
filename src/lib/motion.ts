/**
 * Centralized Velmor Motion System
 * Designed for calm, crisp, Apple/Awwwards-grade fluidity across mobile, tablet, and desktop:
 * - Strong ease-out deceleration (zero sluggish ease-in, zero dizzying bounce)
 * - Short durations (160ms–380ms) and subtle 10–14px offsets
 * - Strict once-only viewport reveals (never blink/disappear when scrolling up)
 */

export const EASE_PREMIUM = [0.23, 1, 0.32, 1] as const;

export const MOTION_DURATION = {
  micro: 0.16,
  fast: 0.22,
  normal: 0.32,
  reveal: 0.4,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export const REVEAL_OFFSET_Y = 12;

export function getStaggerDelay(index: number, maxSteps = 3, stepSeconds = 0.045): number {
  return Math.min(index, maxSteps) * stepSeconds;
}
