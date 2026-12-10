// Shared by the app and scripts/gen-token-keys.mjs, so prices and quiz ids match the Supabase tables.

// Stable id for a list of questions: the server stores the answer key under the same id.
export const qhash = (qs: { q: string }[]): string => {
  let h = 0x811c9dc5;
  const s = qs.map((x) => x.q).join('\u0001');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return 'q' + h.toString(36) + '-' + qs.length;
};

// Profile items and their prices in tokens (0 = free).
export const TOKEN_ITEMS: Record<string, number> = {
  'b-violet': 0, 'b-ocean': 0, 'b-mint': 0, 'b-sunset': 0,
  'b-sakura': 60, 'b-aurora': 90, 'b-galaxy': 120, 'b-gold': 150, 'b-photo': 200,
  'b-midnight': 0, 'b-peach': 40, 'b-forest': 40, 'b-mono': 60, 'b-glacier': 80, 'b-lava': 80, 'b-emerald': 100, 'b-cyber': 140, 'b-nebula': 170,
  'f-none': 0, 'f-ring': 0, 'f-ice': 60, 'f-gold': 90, 'f-neon': 120, 'f-fire': 150, 'f-rainbow': 220,
  'f-emerald': 60, 'f-sakura': 80, 'f-shadow': 100, 'f-pulse': 130, 'f-holo': 180,
  'n-none': 0, 'n-glow': 60, 'n-grad': 100, 'n-gold': 140,
  'n-ocean': 80, 'n-sunset': 80, 'n-ice': 90, 'n-neon': 120, 'n-chrome': 160, 'n-rainbow': 180,
  'e-none': 0, 'e-snow': 80, 'e-spark': 120,
  'e-rain': 70, 'e-stars': 90, 'e-bubbles': 90, 'e-petals': 110, 'e-fireflies': 130, 'e-aurora': 140,
};

// Shortest time (minutes) a mock test can take before the server pays for it.
export const MOCK_MIN: Record<string, number> = { mini: 10, full1: 30, ielts: 6, ielts2: 6, writing: 8 };
