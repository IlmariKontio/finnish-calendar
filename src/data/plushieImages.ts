// Each month gets a unique cute plushie SVG illustration
// These are inline SVGs that can be rendered in the browser and converted to base64 for PDF

const plushieSvgs: Record<number, { svg: string; bgColor: string; label: string }> = {
  0: { // January - Penguin plushie
    bgColor: '#e0f2fe',
    label: 'Penguin',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#e0f2fe" rx="20"/>
      <ellipse cx="100" cy="120" rx="45" ry="55" fill="#1e293b"/>
      <ellipse cx="100" cy="125" rx="30" ry="40" fill="white"/>
      <circle cx="87" cy="100" r="5" fill="white"/><circle cx="113" cy="100" r="5" fill="white"/>
      <circle cx="88" cy="101" r="2.5" fill="#1e293b"/><circle cx="114" cy="101" r="2.5" fill="#1e293b"/>
      <polygon points="100,108 94,115 106,115" fill="#f97316"/>
      <ellipse cx="55" cy="120" rx="12" ry="25" fill="#1e293b" transform="rotate(-15 55 120)"/>
      <ellipse cx="145" cy="120" rx="12" ry="25" fill="#1e293b" transform="rotate(15 145 120)"/>
      <ellipse cx="85" cy="170" rx="12" ry="6" fill="#f97316"/>
      <ellipse cx="115" cy="170" rx="12" ry="6" fill="#f97316"/>
      <g fill="#93c5fd" opacity="0.8"><polygon points="100,18 101.5,22 105,22 102,24.5 103.5,28 100,26 96.5,28 98,24.5 95,22 98.5,22"/><polygon points="45,40 46.2,43 49,43 46.8,44.8 48,48 45,46 42,48 43.2,44.8 41,43 43.8,43"/><polygon points="155,30 156.2,33 159,33 156.8,34.8 158,38 155,36 152,38 153.2,34.8 151,33 153.8,33"/><polygon points="35,70 36,72.5 38.5,72.5 36.5,74 37.5,76.5 35,75 32.5,76.5 33.5,74 31.5,72.5 34,72.5"/><polygon points="165,60 166,62.5 168.5,62.5 166.5,64 167.5,66.5 165,65 162.5,66.5 163.5,64 161.5,62.5 164,62.5"/><polygon points="60,25 61,27 63,27 61.5,28.2 62.2,30 60,29 57.8,30 58.5,28.2 57,27 59,27"/></g>
    </svg>`,
  },
  1: { // February - Bear with heart
    bgColor: '#fce7f3',
    label: 'Love Bear',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#fce7f3" rx="20"/>
      <circle cx="72" cy="72" r="18" fill="#a16207"/>
      <circle cx="128" cy="72" r="18" fill="#a16207"/>
      <circle cx="72" cy="72" r="10" fill="#d4a056"/>
      <circle cx="128" cy="72" r="10" fill="#d4a056"/>
      <ellipse cx="100" cy="115" rx="42" ry="48" fill="#a16207"/>
      <ellipse cx="100" cy="125" rx="28" ry="25" fill="#d4a056"/>
      <circle cx="88" cy="100" r="4" fill="#1e293b"/>
      <circle cx="112" cy="100" r="4" fill="#1e293b"/>
      <ellipse cx="100" cy="110" rx="6" ry="4" fill="#1e293b"/>
      <path d="M94,116 Q100,122 106,116" stroke="#1e293b" fill="none" stroke-width="2"/>
      <path d="M100,130 C90,115 70,125 100,150 C130,125 110,115 100,130Z" fill="#ef4444"/>
    </svg>`,
  },
  2: { // March - Bunny with carrot
    bgColor: '#dcfce7',
    label: 'Spring Bunny',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#dcfce7" rx="20"/>
      <ellipse cx="82" cy="55" rx="12" ry="32" fill="white" stroke="#e5e7eb" stroke-width="1"/>
      <ellipse cx="82" cy="55" rx="6" ry="24" fill="#fecaca"/>
      <ellipse cx="118" cy="55" rx="12" ry="32" fill="white" stroke="#e5e7eb" stroke-width="1"/>
      <ellipse cx="118" cy="55" rx="6" ry="24" fill="#fecaca"/>
      <ellipse cx="100" cy="115" rx="38" ry="42" fill="white" stroke="#e5e7eb" stroke-width="1"/>
      <circle cx="100" cy="98" r="25" fill="white" stroke="#e5e7eb" stroke-width="1"/>
      <circle cx="90" cy="93" r="3.5" fill="#1e293b"/>
      <circle cx="110" cy="93" r="3.5" fill="#1e293b"/>
      <ellipse cx="100" cy="101" rx="4" ry="3" fill="#fda4af"/>
      <line x1="68" y1="98" x2="82" y2="100" stroke="#d1d5db" stroke-width="1"/>
      <line x1="68" y1="104" x2="82" y2="103" stroke="#d1d5db" stroke-width="1"/>
      <line x1="118" y1="100" x2="132" y2="98" stroke="#d1d5db" stroke-width="1"/>
      <line x1="118" y1="103" x2="132" y2="104" stroke="#d1d5db" stroke-width="1"/>
      <polygon points="140,130 148,160 132,160" fill="#f97316"/>
      <polygon points="136,155 148,160 132,160 140,158" fill="#22c55e"/>
    </svg>`,
  },
  3: { // April - Chick
    bgColor: '#fef9c3',
    label: 'Baby Chick',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#fef9c3" rx="20"/>
      <ellipse cx="100" cy="120" rx="40" ry="45" fill="#fbbf24"/>
      <circle cx="100" cy="88" r="28" fill="#fbbf24"/>
      <circle cx="90" cy="83" r="4" fill="#1e293b"/>
      <circle cx="110" cy="83" r="4" fill="#1e293b"/>
      <polygon points="100,90 93,98 107,98" fill="#f97316"/>
      <path d="M80,68 Q75,50 85,60" stroke="#fbbf24" fill="#fbbf24"/>
      <path d="M120,68 Q125,50 115,60" stroke="#fbbf24" fill="#fbbf24"/>
      <ellipse cx="60" cy="120" rx="15" ry="8" fill="#fbbf24" transform="rotate(-20 60 120)"/>
      <ellipse cx="140" cy="120" rx="15" ry="8" fill="#fbbf24" transform="rotate(20 140 120)"/>
      <ellipse cx="88" cy="165" rx="10" ry="5" fill="#f97316"/>
      <ellipse cx="112" cy="165" rx="10" ry="5" fill="#f97316"/>
      <path d="M95,95 Q100,100 105,95" stroke="#1e293b" fill="none" stroke-width="1.5"/>
    </svg>`,
  },
  4: { // May - Flower Cat
    bgColor: '#f0fdf4',
    label: 'Flower Cat',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#f0fdf4" rx="20"/>
      <polygon points="68,90 58,48 84,78" fill="#fb923c"/>
      <polygon points="132,90 142,48 116,78" fill="#fb923c"/>
      <polygon points="70,85 64,58 80,78" fill="#fda4af"/>
      <polygon points="130,85 136,58 120,78" fill="#fda4af"/>
      <ellipse cx="100" cy="115" rx="38" ry="42" fill="#fb923c"/>
      <circle cx="100" cy="92" r="26" fill="#fb923c"/>
      <ellipse cx="100" cy="100" rx="16" ry="10" fill="white"/>
      <circle cx="90" cy="87" r="4" fill="#1e293b"/>
      <circle cx="110" cy="87" r="4" fill="#1e293b"/>
      <ellipse cx="100" cy="95" rx="3" ry="2" fill="#fda4af"/>
      <line x1="100" y1="97" x2="100" y2="103" stroke="#1e293b" stroke-width="1"/>
      <line x1="65" y1="90" x2="50" y2="85" stroke="#1e293b" stroke-width="1"/>
      <line x1="65" y1="95" x2="48" y2="97" stroke="#1e293b" stroke-width="1"/>
      <line x1="135" y1="90" x2="150" y2="85" stroke="#1e293b" stroke-width="1"/>
      <line x1="135" y1="95" x2="152" y2="97" stroke="#1e293b" stroke-width="1"/>
      <circle cx="75" cy="60" r="12" fill="#f472b6"/>
      <circle cx="75" cy="60" r="5" fill="#fbbf24"/>
      <circle cx="125" cy="55" r="10" fill="#c084fc"/>
      <circle cx="125" cy="55" r="4" fill="#fbbf24"/>
    </svg>`,
  },
  5: { // June - Frog plushie
    bgColor: '#ecfdf5',
    label: 'Happy Frog',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#ecfdf5" rx="20"/>
      <circle cx="78" cy="72" r="16" fill="#4ade80"/>
      <circle cx="122" cy="72" r="16" fill="#4ade80"/>
      <circle cx="78" cy="70" r="6" fill="white"/>
      <circle cx="122" cy="70" r="6" fill="white"/>
      <circle cx="80" cy="70" r="3" fill="#1e293b"/>
      <circle cx="124" cy="70" r="3" fill="#1e293b"/>
      <ellipse cx="100" cy="110" rx="42" ry="38" fill="#4ade80"/>
      <ellipse cx="100" cy="115" rx="30" ry="20" fill="#86efac"/>
      <path d="M80,100 Q100,115 120,100" stroke="#1e293b" fill="none" stroke-width="2.5"/>
      <ellipse cx="62" cy="130" rx="12" ry="8" fill="#4ade80" transform="rotate(-10 62 130)"/>
      <ellipse cx="138" cy="130" rx="12" ry="8" fill="#4ade80" transform="rotate(10 138 130)"/>
      <circle cx="100" cy="95" r="2" fill="#16a34a"/>
      <circle cx="100" cy="95" r="1" fill="#1e293b"/>
      <circle cx="60" cy="50" r="5" fill="#fbbf24" opacity="0.6"/>
      <circle cx="145" cy="45" r="4" fill="#fbbf24" opacity="0.6"/>
    </svg>`,
  },
  6: { // July - Sun Bear
    bgColor: '#fff7ed',
    label: 'Sunny Bear',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#fff7ed" rx="20"/>
      <circle cx="100" cy="40" r="20" fill="#fbbf24"/>
      <line x1="100" y1="8" x2="100" y2="17" stroke="#fbbf24" stroke-width="3"/>
      <line x1="128" y1="16" x2="121" y2="23" stroke="#fbbf24" stroke-width="3"/>
      <line x1="72" y1="16" x2="79" y2="23" stroke="#fbbf24" stroke-width="3"/>
      <line x1="133" y1="40" x2="123" y2="40" stroke="#fbbf24" stroke-width="3"/>
      <line x1="67" y1="40" x2="77" y2="40" stroke="#fbbf24" stroke-width="3"/>
      <circle cx="75" cy="82" r="16" fill="#92400e"/>
      <circle cx="125" cy="82" r="16" fill="#92400e"/>
      <circle cx="75" cy="82" r="9" fill="#d4a056"/>
      <circle cx="125" cy="82" r="9" fill="#d4a056"/>
      <ellipse cx="100" cy="120" rx="40" ry="45" fill="#92400e"/>
      <ellipse cx="100" cy="128" rx="25" ry="22" fill="#d4a056"/>
      <circle cx="90" cy="108" r="3.5" fill="#1e293b"/>
      <circle cx="110" cy="108" r="3.5" fill="#1e293b"/>
      <ellipse cx="100" cy="116" rx="5" ry="3" fill="#1e293b"/>
      <path d="M95,122 Q100,127 105,122" stroke="#1e293b" fill="none" stroke-width="1.5"/>
    </svg>`,
  },
  7: { // August - Whale
    bgColor: '#e0f2fe',
    label: 'Baby Whale',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#e0f2fe" rx="20"/>
      <ellipse cx="95" cy="110" rx="55" ry="35" fill="#60a5fa"/>
      <ellipse cx="95" cy="118" rx="40" ry="18" fill="#bfdbfe"/>
      <path d="M148,100 Q170,80 160,110 Q155,120 148,115" fill="#60a5fa"/>
      <circle cx="70" cy="100" r="4" fill="#1e293b"/>
      <circle cx="70" cy="100" r="1.5" fill="white"/>
      <path d="M65,118 Q75,125 85,118" stroke="#1e293b" fill="none" stroke-width="1.5"/>
      <path d="M50,95 Q40,80 55,90" fill="#60a5fa"/>
      <ellipse cx="50" cy="70" rx="4" ry="8" fill="#93c5fd" opacity="0.6"/>
      <ellipse cx="55" cy="55" rx="3" ry="6" fill="#93c5fd" opacity="0.4"/>
      <ellipse cx="45" cy="58" rx="3" ry="5" fill="#93c5fd" opacity="0.5"/>
    </svg>`,
  },
  8: { // September - Fox
    bgColor: '#fef3c7',
    label: 'Autumn Fox',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#fef3c7" rx="20"/>
      <polygon points="70,80 55,45 82,70" fill="#ea580c"/>
      <polygon points="130,80 145,45 118,70" fill="#ea580c"/>
      <polygon points="70,80 62,55 78,72" fill="white"/>
      <polygon points="130,80 138,55 122,72" fill="white"/>
      <circle cx="100" cy="100" r="30" fill="#ea580c"/>
      <ellipse cx="100" cy="108" rx="18" ry="14" fill="white"/>
      <circle cx="90" cy="93" r="3.5" fill="#1e293b"/>
      <circle cx="110" cy="93" r="3.5" fill="#1e293b"/>
      <ellipse cx="100" cy="102" rx="4" ry="2.5" fill="#1e293b"/>
      <ellipse cx="100" cy="140" rx="35" ry="30" fill="#ea580c"/>
      <path d="M100,168 Q115,175 135,165" fill="white" stroke="#ea580c" stroke-width="1"/>
      <circle cx="50" cy="160" r="4" fill="#dc2626" opacity="0.4"/>
      <circle cx="155" cy="55" r="3" fill="#f59e0b" opacity="0.5"/>
      <circle cx="45" cy="45" r="3" fill="#dc2626" opacity="0.3"/>
    </svg>`,
  },
  9: { // October - Ghost plushie
    bgColor: '#f3e8ff',
    label: 'Cute Ghost',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#f3e8ff" rx="20"/>
      <path d="M60,110 Q60,55 100,55 Q140,55 140,110 L140,155 Q132,145 125,155 Q118,165 110,155 Q103,145 95,155 Q88,165 80,155 Q73,145 65,155 L60,155 Z" fill="white" stroke="#e5e7eb" stroke-width="1.5"/>
      <circle cx="85" cy="95" r="6" fill="#1e293b"/>
      <circle cx="115" cy="95" r="6" fill="#1e293b"/>
      <circle cx="87" cy="93" r="2" fill="white"/>
      <circle cx="117" cy="93" r="2" fill="white"/>
      <ellipse cx="100" cy="112" rx="5" ry="6" fill="#1e293b"/>
      <circle cx="80" cy="108" r="6" fill="#fecaca" opacity="0.5"/>
      <circle cx="120" cy="108" r="6" fill="#fecaca" opacity="0.5"/>
      <circle cx="50" cy="80" r="4" fill="#fbbf24" opacity="0.3"/>
      <circle cx="155" cy="70" r="3" fill="#c084fc" opacity="0.4"/>
      <circle cx="45" cy="140" r="5" fill="#c084fc" opacity="0.3"/>
    </svg>`,
  },
  10: { // November - Owl plushie
    bgColor: '#fef2f2',
    label: 'Cozy Owl',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#fef2f2" rx="20"/>
      <polygon points="80,68 72,45 90,62" fill="#92400e"/>
      <polygon points="120,68 128,45 110,62" fill="#92400e"/>
      <ellipse cx="100" cy="115" rx="38" ry="42" fill="#92400e"/>
      <circle cx="100" cy="92" r="28" fill="#92400e"/>
      <circle cx="85" cy="88" r="12" fill="#fef3c7"/>
      <circle cx="115" cy="88" r="12" fill="#fef3c7"/>
      <circle cx="85" cy="88" r="5" fill="#1e293b"/>
      <circle cx="115" cy="88" r="5" fill="#1e293b"/>
      <polygon points="100,96 96,104 104,104" fill="#f59e0b"/>
      <ellipse cx="100" cy="125" rx="20" ry="22" fill="#d4a056"/>
      <path d="M80,125 L85,130 L80,135 L85,140" stroke="#d4a056" fill="none" stroke-width="2"/>
      <path d="M120,125 L115,130 L120,135 L115,140" stroke="#d4a056" fill="none" stroke-width="2"/>
      <ellipse cx="60" cy="115" rx="15" ry="20" fill="#92400e" transform="rotate(-10 60 115)"/>
      <ellipse cx="140" cy="115" rx="15" ry="20" fill="#92400e" transform="rotate(10 140 115)"/>
    </svg>`,
  },
  11: { // December - Snowman plushie
    bgColor: '#eff6ff',
    label: 'Snowman',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#eff6ff" rx="20"/>
      <circle cx="100" cy="135" r="35" fill="white" stroke="#e5e7eb" stroke-width="1.5"/>
      <circle cx="100" cy="88" r="25" fill="white" stroke="#e5e7eb" stroke-width="1.5"/>
      <rect x="78" y="58" width="44" height="15" rx="3" fill="#1e293b"/>
      <rect x="85" y="45" width="30" height="18" rx="3" fill="#1e293b"/>
      <rect x="80" y="70" width="40" height="4" fill="#ef4444"/>
      <circle cx="90" cy="83" r="3" fill="#1e293b"/>
      <circle cx="110" cy="83" r="3" fill="#1e293b"/>
      <polygon points="100,89 96,99 104,99" fill="#f97316"/>
      <path d="M92,103 Q100,108 108,103" stroke="#1e293b" fill="none" stroke-width="1.5"/>
      <rect x="82" y="110" width="36" height="7" rx="3" fill="#ef4444"/>
      <circle cx="100" cy="124" r="2.5" fill="#1e293b"/>
      <circle cx="100" cy="135" r="2.5" fill="#1e293b"/>
      <circle cx="100" cy="146" r="2.5" fill="#1e293b"/>
      <line x1="65" y1="122" x2="45" y2="107" stroke="#92400e" stroke-width="3"/>
      <line x1="135" y1="122" x2="155" y2="107" stroke="#92400e" stroke-width="3"/>
      <circle cx="40" cy="50" r="2" fill="#93c5fd"/><circle cx="160" cy="40" r="2" fill="#93c5fd"/>
      <circle cx="35" cy="80" r="1.5" fill="#93c5fd"/><circle cx="165" cy="75" r="1.5" fill="#93c5fd"/>
    </svg>`,
  },
};

export function getPlushieSvg(month: number): string {
  return plushieSvgs[month]?.svg ?? plushieSvgs[0].svg;
}

export function getPlushieBgColor(month: number): string {
  return plushieSvgs[month]?.bgColor ?? '#f8fafc';
}

export async function svgToBase64Jpeg(svgString: string, width: number, height: number): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;

    // Fill white background (JPEG has no transparency)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    const img = new Image();
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.src = url;
  });
}

export async function preloadAllPlushies(width = 400, height = 400): Promise<Map<number, string>> {
  const result = new Map<number, string>();
  const promises = Array.from({ length: 12 }, async (_, i) => {
    const base64 = await svgToBase64Jpeg(getPlushieSvg(i), width, height);
    result.set(i, base64);
  });
  await Promise.all(promises);
  return result;
}
