/**
 * Calculations of the filters for one color channel, without the pixel arrays.
 * A channel is a number from 0 to 255. The pixel array rounds and clamps each result.
 */

/**
 * The gain of the contrast filter
 */
export function contrastFactor(contrast: number): number {
  return (259 * (contrast + 255)) / (255 * (259 - contrast));
}

/**
 * A channel with more or less contrast. Middle grey stays
 */
export function applyContrast(channel: number, factor: number): number {
  const distance = channel - 128;
  const change = factor * distance;
  return change + 128;
}

/**
 * The opposite of a channel
 */
export function invertChannel(channel: number): number {
  return 255 - channel;
}

/**
 * The mean of the channels
 */
export function averageOf(r: number, g: number, b: number): number {
  const sum = r + g + b;
  return sum / 3;
}

/**
 * The mean of the lightest and darkest channel
 */
export function lightnessOf(r: number, g: number, b: number): number {
  const sum = Math.min(r, g, b) + Math.max(r, g, b);
  return sum / 2;
}

/**
 * The perceived brightness of a color
 */
export function luminosityOf(r: number, g: number, b: number): number {
  return 0.21 * r + 0.72 * g + 0.07 * b;
}

/**
 * The change of a channel for saturation and vibrance. The strongest channel stays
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
  return difference * adjust;
}

/**
 * The strength of the vibrance filter for a color. Grey colors change most
 */
export function vibranceAmount(
  max: number,
  average: number,
  adjust: number,
): number {
  const difference = Math.abs(max - average);
  const part = (difference * 2) / 255;
  return part * adjust;
}

/**
 * Whether a color is near a reference color, for each channel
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
 */
export function pixelOffset(x: number, y: number, width: number): number {
  return (y * width + x) * 4;
}

/**
 * Whether a pixel is in the image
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
 */
export function multiplyChannel(channel: number, other: number): number {
  const product = channel * other;
  return product / 255;
}

/**
 * The blend mode screen for one channel
 */
export function screenChannel(channel: number, other: number): number {
  const rest = 255 - other;
  const product = (255 - channel) * rest;
  return 255 - product / 255;
}

/**
 * The blend mode overlay for one channel
 */
export function overlayChannel(channel: number, other: number): number {
  if (other < 128) {
    const product = 2 * channel * other;
    return product / 255;
  }
  const rest = 255 - other;
  const product = 2 * (255 - channel) * rest;
  return 255 - product / 255;
}

/**
 * The blend mode exclusion for one channel
 */
export function exclusionChannel(channel: number, other: number): number {
  const product = 2 * other * channel;
  return other + channel - product / 255;
}

/**
 * The blend mode tint for one channel. The color is already multiplied with its opacity
 */
export function tintChannel(
  channel: number,
  other: number,
  rest: number,
): number {
  const part = channel * rest;
  return other + part;
}

/**
 * The part of the blur that the shorter side of the image gets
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
 */
export function scaledSize(size: number, scale: number): number {
  const scaled = size * scale;
  return Math.round(scaled);
}

/**
 * The number of pixels on each side of the center that the Lanczos filter reads
 */
export function lanczosWindow(lobes: number, scale: number): number {
  return Math.ceil(lobes / scale);
}
