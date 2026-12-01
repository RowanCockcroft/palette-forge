'use strict';
function normalizeHex(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
  if (!match) throw new Error('Expected a six-digit hex color');
  return match[1].toLowerCase();
}
function channels(hex) { const h = normalizeHex(hex); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
function hex(rgb) { return rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(color, target, amount) { return hex(channels(color).map((v, i) => v + (channels(target)[i] - v) * amount)); }
function shades(color) { return [0.95, 0.8, 0.6, 0.4, 0.2].map(a => mix(color, 'ffffff', a)).concat([normalizeHex(color)], [0.2, 0.4, 0.6, 0.8].map(a => mix(color, '000000', a))); }
function cssVariables(color) { return shades(color).map((shade, i) => '  --color-' + ((i + 1) * 100) + ': #' + shade + ';').join('\n'); }
function luminance(color) { return channels(color).map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0); }
function contrastRatio(a, b) { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); }
if (require.main === module) {
  try {
    const input = process.argv[2] || '3366cc';
    console.log(':root {\n' + cssVariables(input) + '\n}');
    console.log('\nShades:', shades(input));
    console.log('White text contrast:', contrastRatio(input, 'ffffff').toFixed(2));
    console.log('Black text contrast:', contrastRatio(input, '000000').toFixed(2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { normalizeHex, shades, cssVariables, contrastRatio };
