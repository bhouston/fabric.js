/**
 * Calculations of the filters for one color channel, without the pixel arrays.
 * A channel is a number from 0 to 255. The pixel array rounds and clamps each result.
 */

/**
 * The gain of the contrast filter
 * @requires contrast >= -255 && contrast <= 255
 * @ensures neutral: contrast !== 0 || result === 1
 */
export function contrastFactor(contrast: number): number {
  return (259 * (contrast + 255)) / (255 * (259 - contrast));
}

/**
 * A channel with more or less contrast. Middle grey stays
 * @requires factor >= 0 && factor <= 1000 && channel >= 0 && channel <= 255
 * @ensures grey: channel !== 128 || result === 128
 */
export function applyContrast(channel: number, factor: number): number {
  const distance = channel - 128;
  /** @assert channel !== 128 || distance === 0 */
  const change = factor * distance;
  /** @assert channel !== 128 || change === 0 */
  return change + 128;
}

/**
 * The opposite of a channel
 * @requires channel >= 0 && channel <= 255
 * @ensures range: result >= 0 && result <= 255
 * @ensures black: channel !== 0 || result === 255
 * @ensures white: channel !== 255 || result === 0
 */
export function invertChannel(channel: number): number {
  return 255 - channel;
}

/**
 * The mean of the channels
 * @requires r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255
 * @ensures black: r !== 0 || g !== 0 || b !== 0 || result === 0
 * @ensures white: r !== 255 || g !== 255 || b !== 255 || result === 255
 */
export function averageOf(r: number, g: number, b: number): number {
  const sum = r + g + b;
  /** @assert (r !== 0 || g !== 0 || b !== 0 || sum === 0) && (r !== 255 || g !== 255 || b !== 255 || sum === 765) */
  return sum / 3;
}

/**
 * The mean of the lightest and darkest channel
 * @requires r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255
 * @ensures range: result >= 0 && result <= 255
 * @ensures grey: r !== g || g !== b || result === r
 */
export function lightnessOf(r: number, g: number, b: number): number {
  return (Math.min(r, g, b) + Math.max(r, g, b)) / 2;
}

/**
 * The perceived brightness of a color
 * @requires r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255
 * @ensures black: r !== 0 || g !== 0 || b !== 0 || result === 0
 */
export function luminosityOf(r: number, g: number, b: number): number {
  return 0.21 * r + 0.72 * g + 0.07 * b;
}

/**
 * The change of a channel for saturation and vibrance. The strongest channel stays
 * @requires channel >= 0 && channel <= max && max <= 255 && Math.abs(adjust) <= 1000
 * @ensures strongest: channel !== max || result === 0
 * @ensures less: adjust < 0 || result >= 0
 * @ensures more: adjust > 0 || result <= 0
 */
export function saturationChange(
  channel: number,
  max: number,
  adjust: number,
): number {
  if (max === channel) {
    return 0;
  }
  const difference = max - channel;
  /** @assert difference > 0 */
  return difference * adjust;
}

/**
 * The strength of the vibrance filter for a color. Grey colors change most
 * @requires max >= 0 && max <= 255 && average >= 0 && average <= 255 && Math.abs(adjust) <= 1000
 * @ensures grey: max !== average || result === 0
 */
export function vibranceAmount(
  max: number,
  average: number,
  adjust: number,
): number {
  const difference = Math.abs(max - average);
  /** @assert max !== average || difference === 0 */
  const part = (difference * 2) / 255;
  /** @assert max !== average || part === 0 */
  return part * adjust;
}

/**
 * Whether a color is near a reference color, for each channel
 * @ensures inside: result === (r > lowR && r < highR && g > lowG && g < highG && b > lowB && b < highB)
 */
export function isInColorRange(
  r: number,
  g: number,
  b: number,
  lowR: number,
  lowG: number,
  lowB: number,
  highR: number,
  highG: number,
  highB: number,
): boolean {
  return (
    r > lowR && g > lowG && b > lowB && r < highR && g < highG && b < highB
  );
}

/**
 * The offset of the sampled pixel, or of the closest pixel between the first and the last one
 * @requires first <= last && !Number.isNaN(offset)
 * @ensures range: first <= result && result <= last
 * @ensures kept: offset < first || offset > last || result === offset
 */
export function clampOffset(
  offset: number,
  first: number,
  last: number,
): number {
  return offset < first ? first : offset > last ? last : offset;
}

/**
 * The offset of the first byte of a pixel
 * @numeric int
 * @requires x >= 0 && x < width && width <= 100000 && y >= 0 && y <= 10000
 * @ensures aligned: result % 4 === 0
 * @ensures row: result >= y * width * 4 && result < (y + 1) * width * 4
 */
export function pixelOffset(x: number, y: number, width: number): number {
  return (y * width + x) * 4;
}

/**
 * Whether a pixel is in the image
 * @ensures inside: result === (x >= 0 && x < width && y >= 0 && y < height)
 * @requires !Number.isNaN(x) && !Number.isNaN(y) && !Number.isNaN(width) && !Number.isNaN(height)
 */
export function isInImage(
  x: number,
  y: number,
  width: number,
  height: number,
): boolean {
  return !(y < 0 || y >= height || x < 0 || x >= width);
}

/**
 * The end of a block of pixels, inside the image
 * @requires start >= 0 && start < size && size <= 100000 && blocksize >= 1 && blocksize <= 100000
 * @ensures inside: result <= size
 * @ensures progress: result > start
 */
export function blockEnd(
  start: number,
  blocksize: number,
  size: number,
): number {
  return Math.min(start + blocksize, size);
}

/**
 * The blend mode multiply for one channel
 * @requires channel >= 0 && channel <= 255 && other >= 0 && other <= 255
 * @ensures white: other !== 255 || channel !== 255 || result === 255
 * @ensures black: other !== 0 || result === 0
 */
export function multiplyChannel(channel: number, other: number): number {
  const product = channel * other;
  /** @assert (other !== 0 || product === 0) && (other !== 255 || channel !== 255 || product === 65025) */
  return product / 255;
}

/**
 * The blend mode screen for one channel
 * @requires channel >= 0 && channel <= 255 && other >= 0 && other <= 255
 * @ensures white: other !== 255 || result === 255
 */
export function screenChannel(channel: number, other: number): number {
  const rest = 255 - other;
  /** @assert other !== 255 || rest === 0 */
  const product = (255 - channel) * rest;
  /** @assert other !== 255 || product === 0 */
  return 255 - product / 255;
}

/**
 * The blend mode overlay for one channel
 * @requires channel >= 0 && channel <= 255 && other >= 0 && other <= 255
 * @ensures black: other !== 0 || result === 0
 * @ensures white: other !== 255 || result === 255
 */
export function overlayChannel(channel: number, other: number): number {
  if (other < 128) {
    const product = 2 * channel * other;
    /** @assert other !== 0 || product === 0 */
    return product / 255;
  }
  const rest = 255 - other;
  /** @assert other !== 255 || rest === 0 */
  const product = 2 * (255 - channel) * rest;
  /** @assert other !== 255 || product === 0 */
  return 255 - product / 255;
}

/**
 * The blend mode exclusion for one channel
 * @requires channel >= 0 && channel <= 255 && other >= 0 && other <= 255
 * @ensures black: other !== 0 || result === channel
 */
export function exclusionChannel(channel: number, other: number): number {
  const product = 2 * other * channel;
  /** @assert other !== 0 || product === 0 */
  return other + channel - product / 255;
}

/**
 * The blend mode tint for one channel. The color is already multiplied with its opacity
 * @requires channel >= 0 && channel <= 255 && other >= 0 && other <= 255 && rest >= 0 && rest <= 1
 * @ensures opaque: rest !== 0 || result === other
 * @ensures transparent: rest !== 1 || other !== 0 || result === channel
 */
export function tintChannel(
  channel: number,
  other: number,
  rest: number,
): number {
  const part = channel * rest;
  /** @assert (rest !== 0 || part === 0) && (rest !== 1 || part === channel) */
  return other + part;
}

/**
 * The part of the blur that the shorter side of the image gets
 * @requires aspectRatio > 0 && aspectRatio < Infinity
 * @ensures range: result > 0 && result <= 1
 * @ensures square: aspectRatio !== 1 || result === 1
 */
export function blurScaleOf(horizontal: boolean, aspectRatio: number): number {
  if (horizontal) {
    if (aspectRatio > 1) {
      return 1 / aspectRatio;
    }
  } else if (aspectRatio < 1) {
    return aspectRatio;
  }
  return 1;
}

/**
 * The size of an image after scaling
 * @requires size >= 0 && size <= 100000 && scale >= 0 && scale <= 1000
 * @ensures whole: Number.isInteger(result) && result >= 0
 * @ensures same: scale !== 1 || !Number.isInteger(size) || result === size
 */
export function scaledSize(size: number, scale: number): number {
  const scaled = size * scale;
  /** @assert scaled >= 0 && (scale !== 1 || scaled === size) */
  return Math.round(scaled);
}

/**
 * The number of pixels on each side of the center that the Lanczos filter reads
 * @requires lobes >= 0 && lobes <= 100 && scale >= 0.0001 && scale <= 10000
 * @ensures whole: Number.isInteger(result) && result >= 0
 * @ensures covers: result >= lobes / scale
 */
export function lanczosWindow(lobes: number, scale: number): number {
  return Math.ceil(lobes / scale);
}
