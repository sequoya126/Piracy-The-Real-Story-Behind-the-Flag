export const MINIMUM_CONTRAST_RATIO = 4.5

export function normalizeHex(colour: string): string | null {
  const value = colour.trim().toLowerCase()
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(value)
  if (short) {
    return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`
  }

  return /^#[0-9a-f]{6}$/.test(value) ? value : null
}

function channelToLinear(channel: number): number {
  const srgb = channel / 255
  return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

function relativeLuminance(hex: string): number {
  const normalised = normalizeHex(hex)
  if (!normalised) return 0

  const red = parseInt(normalised.slice(1, 3), 16)
  const green = parseInt(normalised.slice(3, 5), 16)
  const blue = parseInt(normalised.slice(5, 7), 16)

  return (
    0.2126 * channelToLinear(red) +
    0.7152 * channelToLinear(green) +
    0.0722 * channelToLinear(blue)
  )
}

export function contrastRatio(background: string, text: string): number {
  const first = relativeLuminance(background)
  const second = relativeLuminance(text)
  const lighter = Math.max(first, second)
  const darker = Math.min(first, second)
  return (lighter + 0.05) / (darker + 0.05)
}

export function hasSufficientContrast(
  background: string,
  text: string,
): boolean {
  return contrastRatio(background, text) >= MINIMUM_CONTRAST_RATIO
}
