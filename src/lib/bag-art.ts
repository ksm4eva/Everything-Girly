import type { Product } from './catalog';
const colors: Record<string, {main: string; dark: string; rim: string}> = {
 fashion: {main:'#d81b60',dark:'#9e1145',rim:'#b81652'}, beauty:{main:'#ff6f43',dark:'#c94c24',rim:'#e05a31'}, jewelry:{main:'#d49b1a',dark:'#9c700d',rim:'#b88412'}, bags:{main:'#6a3de8',dark:'#4822b3',rim:'#582fce'}, skincare:{main:'#189e78',dark:'#0f6e53',rim:'#148766'}, lifestyle:{main:'#2d6cdf',dark:'#1d4ca6',rim:'#255cc4'}
};
export function bagArt(p: Product) {
const color = colors[p.category] ?? colors['fashion']!;
return `<svg class="bag-illustration" viewBox="0 0 240 240" role="img" aria-label="Everything Girly ${p.name} tote bag">
            <defs>
              <linearGradient id="bag-front-${p.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${color.main}" />
                <stop offset="70%" stop-color="${color.main}" />
                <stop offset="100%" stop-color="${color.dark}" />
              </linearGradient>
              <linearGradient id="bag-sheen-${p.id}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(255,255,255,0.22)" />
                <stop offset="40%" stop-color="rgba(255,255,255,0.03)" />
                <stop offset="100%" stop-color="rgba(0,0,0,0.14)" />
              </linearGradient>
            </defs>
            <!-- Soft grounded shadow -->
            <ellipse cx="120" cy="224" rx="92" ry="8" fill="rgba(53,13,23,0.18)" />
            <!-- Back strap handle (slightly darker for 3D depth) -->
            <path d="M84 74 C88 18, 152 18, 156 74 L147 74 C143 28, 97 28, 93 74 Z" fill="${color.dark}" opacity="0.88" />
            <!-- Front arched strap handle -->
            <path d="M84 74 C88 14, 152 14, 156 74 L146 74 C142 26, 98 26, 94 74 Z" fill="${color.main}" />
            <path d="M84 74 C88 14, 152 14, 156 74 L146 74 C142 26, 98 26, 94 74 Z" fill="url(#bag-sheen-${p.id})" />
            <!-- Main structured front-facing tote body -->
            <rect x="26" y="72" width="188" height="148" rx="2" fill="url(#bag-front-${p.id})" />
            <rect x="26" y="72" width="188" height="148" rx="2" fill="url(#bag-sheen-${p.id})" />
            <!-- Left & right vertical gusset piped seams -->
            <rect x="26" y="72" width="7" height="148" fill="${color.dark}" opacity="0.28" />
            <line x1="33" y1="72" x2="33" y2="220" stroke="rgba(255,255,255,0.22)" stroke-width="1" />
            <rect x="207" y="72" width="7" height="148" fill="${color.dark}" opacity="0.28" />
            <line x1="207" y1="72" x2="207" y2="220" stroke="rgba(255,255,255,0.22)" stroke-width="1" />
            <!-- Top reinforced hem band & faint stitching -->
            <rect x="26" y="72" width="188" height="18" fill="${color.dark}" opacity="0.14" />
            <line x1="26" y1="73" x2="214" y2="73" stroke="rgba(255,255,255,0.32)" stroke-width="1.2" />
            <line x1="33" y1="90" x2="207" y2="90" stroke="rgba(0,0,0,0.18)" stroke-width="1" stroke-dasharray="2.5 2.5" />
            <!-- Stitched handle attachment boxes -->
            <rect x="85" y="73" width="9" height="14" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="0.9" stroke-dasharray="1.5 1.5" />
            <rect x="146" y="73" width="9" height="14" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="0.9" stroke-dasharray="1.5 1.5" />
            <!-- Bottom crisp edge -->
            <line x1="26" y1="219" x2="214" y2="219" stroke="rgba(0,0,0,0.26)" stroke-width="1.8" />
            <!-- Everything Girly wordmark -->
            <text x="120" y="152" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="25" font-style="italic" font-weight="600" letter-spacing="1.2" fill="#faf2e8" opacity="0.96">everything</text>
            <text x="120" y="176" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="27" font-weight="700" letter-spacing="2.2" fill="#faf2e8" opacity="0.98">girly</text>
          </svg>`;
}
