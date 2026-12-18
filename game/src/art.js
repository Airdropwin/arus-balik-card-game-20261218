export function icon(suit, cls = '') {
  const paths = {
    ombak: '<path d="M4 20c7 0 5-12 14-12 10 0 8 13 18 13M4 29c7 0 7-7 13-7s8 7 19 7M5 35h30"/><path d="M17 8c-3 9 5 12 10 10"/>',
    angin: '<path d="M4 15h22c11 0 9-12 2-10M4 23h30M4 30h19c10 0 9 11 1 8"/><path d="m12 8-4 7 4 6"/>',
    karang: '<path d="M20 37V16m0 10L8 19V7m0 8L3 11m5 8 7-7V5m5 13L30 9V3m-1 12 8 3v8m-17 4 10-5v-7M11 37h19"/>',
    bintang: '<path d="m20 3 4 12 13 5-13 4-4 13-4-13L3 20l13-5Z"/><path d="m7 6 3 3m20 22 3 3M33 6l-3 3M10 31l-3 3"/>'
  };
  return `<svg class="suit-icon ${cls}" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[suit] || paths.ombak}</svg>`;
}
export function compass(cls = '') {
  return `<svg class="${cls}" viewBox="0 0 200 200" fill="none" aria-hidden="true"><circle cx="100" cy="100" r="91" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="100" r="80" stroke="currentColor" stroke-dasharray="1 9" stroke-width="4"/><circle cx="100" cy="100" r="62" stroke="currentColor" opacity=".35"/><path d="m100 12 14 73 74 15-74 14-14 74-15-74-73-14 73-15Z" stroke="currentColor"/><path d="m100 33 0 67 29-29ZM167 100h-67l29 29ZM100 167v-67l-29 29ZM33 100h67L71 71Z" fill="currentColor" opacity=".6"/><circle cx="100" cy="100" r="8" fill="currentColor"/></svg>`;
}
export function illustration(c) {
  const stars = '<path d="m22 24 2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm115 8 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>';
  const art = {
    ombak: '<path d="M-5 94Q17 69 37 89T80 87T124 84T172 85V130H-5Z" fill="currentColor" opacity=".20"/><path d="M-5 82Q20 52 43 77T87 77T136 72T172 80M-5 100Q20 70 43 95T87 95T136 90T172 98" stroke="currentColor" stroke-width="2" fill="none"/><path d="M39 82C38 35 82 26 89 48c4 13-11 23-22 17 26 1 26 28 57 16" stroke="currentColor" stroke-width="3" fill="none"/><path d="M60 76c0-20 18-25 22-18" stroke="currentColor" fill="none"/>',
    angin: '<path d="M35 100h95l-16 13H50Z" fill="currentColor"/><path d="M81 17v84M77 24 41 86h36ZM87 35v51h37Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity=".13"/><path d="M9 44h36q13 0 10-10M110 23h25q15 0 13 12M4 119q20-12 39 0t39 0t39 0t39 0" stroke="currentColor" stroke-width="1.6" fill="none"/>',
    karang: '<path d="M0 121q30-18 60-5t55-3t45 8" stroke="currentColor" fill="none"/><path d="M75 119V54m0 35L42 66V39m0 14L28 43m14 23 15-17V28m18 41 29-26V18m-2 36 26 9v21m-53 20 30-17V70m0 15 32-12V54" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="76" cy="23" r="9" stroke="currentColor" fill="none"/><circle cx="24" cy="92" r="3" fill="currentColor" opacity=".5"/>',
    bintang: '<circle cx="80" cy="65" r="39" stroke="currentColor" opacity=".4"/><circle cx="80" cy="65" r="49" stroke="currentColor" stroke-dasharray="1 7"/><path d="m80 12 11 40 42 13-42 11-11 41-11-41-42-11 42-13Z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity=".18"/><path d="m80 33 0 32 20-20Zm33 32H80l20 20ZM80 97V65L60 85ZM48 65h32L60 45Z" fill="currentColor" opacity=".6"/>'
  };
  // Card-specific ornaments keep the suit family recognizable without repeating identical art.
  const ornament = c.rarity === 'legendary' ? '<circle cx="80" cy="65" r="59" fill="none" stroke="currentColor" stroke-dasharray="3 5" opacity=".5"/>' : '';
  return `<svg viewBox="0 0 160 130" class="card-art" aria-hidden="true"><circle cx="80" cy="63" r="52" fill="currentColor" opacity=".05"/>${art[c.suit]}${ornament}<g fill="currentColor" opacity=".5">${stars}</g></svg>`;
}
export const scenery = `<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" class="sea-scene"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#092b36"/><stop offset=".65" stop-color="#125158"/><stop offset="1" stop-color="#062b35"/></linearGradient><radialGradient id="glow"><stop stop-color="#7ba593" stop-opacity=".30"/><stop offset="1" stop-color="#174b50" stop-opacity="0"/></radialGradient></defs><path d="M0 0h1440v900H0z" fill="url(#sky)"/><ellipse cx="1060" cy="310" rx="650" ry="430" fill="url(#glow)"/><g fill="#b8c4a1" opacity=".45"><circle cx="1170" cy="150" r="39"/></g><g fill="#082d36"><path d="m0 435 80-47 65 30 80-95 75 80 55-22 76 54Zm1010-6 85-46 48 18 108-83 80 89 109-30v80h-430Z"/></g><g fill="#062a34" opacity=".9" transform="translate(1180 406)"><path d="M0 20h115L99 41H25Z"/><path d="M54-77v98h-6V-77ZM43-66 2 9h41ZM62-62v71h43Z"/></g><g class="ocean-wave" fill="none" stroke="#79b8ac" stroke-width="1" opacity=".18"><path d="M-200 510q180-70 360 0t360 0t360 0t360 0t360 0M-200 550q180-70 360 0t360 0t360 0t360 0t360 0M-200 650q180-70 360 0t360 0t360 0t360 0t360 0M-200 800q180-70 360 0t360 0t360 0t360 0t360 0"/></g><g class="ocean-wave wave-two" stroke="#85c4b6" fill="none" opacity=".08"><path d="M-200 595q180 60 360 0t360 0t360 0t360 0t360 0M-200 745q180 60 360 0t360 0t360 0t360 0t360 0"/></g></svg>`;
