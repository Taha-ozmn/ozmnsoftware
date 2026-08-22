/** Shared cinematic palette — brighter luminous harmony */
export const palette = {
  bg: '#101a2c',
  bgElevated: '#18263c',
  text: '#f7fbff',
  muted: '#a8b8cc',
  sky: '#6ed2ff',
  aqua: '#4aebc8',
  ice: '#c4e9ff',
  cobalt: '#5b8dff',
  warm: '#ffc27a',
  surface: '#1a2940',
  emissiveHero: '#2a6a9a',
  emissiveWeb: '#246a88',
  emissiveEco: '#1a7a6c',
  emissiveMobile: '#2a5a9a',
  emissiveCta: '#3a6a9a',
} as const;

export function lerpColor(a: string, b: string, t: number) {
  const pa = hexToRgb(a);
  const pb = hexToRgb(b);
  const r = Math.round(pa.r + (pb.r - pa.r) * t);
  const g = Math.round(pa.g + (pb.g - pa.g) * t);
  const bl = Math.round(pa.b + (pb.b - pa.b) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}
