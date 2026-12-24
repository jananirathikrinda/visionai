// Curated library of aesthetic transparent SVG graphic stickers
// Designed for VisionAI's burgundy, blush, cream, sage & vintage journal palette.

export const STICKER_CATEGORIES = [
  'All',
  'Botanicals',
  'Butterflies',
  'Celestial',
  'Stamps & Labels',
  'Tape & Paper',
  'Doodles & Bows',
  'Film & Cozy',
]

export const AESTHETIC_STICKERS = [
  // ---- BOTANICALS ----
  {
    id: 'rose-sprig',
    name: 'Pressed Rose',
    category: 'Botanicals',
    defaultWidth: 88,
    defaultHeight: 112,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 128" fill="none">
      <path d="M51 118C50 92 48 68 50 42" stroke="#5d6b57" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M49 88C37 83 29 74 26 63C38 66 46 73 49 85" fill="#8b9c83" stroke="#5d6b57" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M50 74C63 69 72 60 76 49C64 52 55 59 50 71" fill="#9dad94" stroke="#5d6b57" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M49 54C39 50 32 45 28 38C39 40 46 45 49 52" fill="#8b9c83" stroke="#5d6b57" stroke-width="1.4" stroke-linejoin="round"/>
      <ellipse cx="50" cy="30" rx="18" ry="15" fill="#d89aa6" stroke="#7a3f4c" stroke-width="1.5"/>
      <path d="M36 28C39 17 50 13 59 18C67 23 65 36 54 40C44 43 36 37 36 28Z" fill="#e5b3bc" stroke="#7a3f4c" stroke-width="1.3"/>
      <path d="M42 29C44 22 52 20 56 25C59 29 55 35 49 35C44 35 42 32 42 29Z" fill="#c77b8a" stroke="#7a3f4c" stroke-width="1.2"/>
      <path d="M47 28C49 25 53 26 52 30" stroke="#7a3f4c" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'olive-branch',
    name: 'Olive Branch',
    category: 'Botanicals',
    defaultWidth: 96,
    defaultHeight: 112,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="none">
      <path d="M22 108C38 82 54 56 76 16" stroke="#5d6952" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M36 86C22 83 14 75 13 65C25 68 33 75 36 86Z" fill="#92a086" stroke="#5d6952" stroke-width="1.3"/>
      <path d="M40 80C54 83 64 78 69 68C57 68 47 72 40 80Z" fill="#a2af97" stroke="#5d6952" stroke-width="1.3"/>
      <path d="M49 65C35 61 28 52 28 42C39 46 47 54 49 65Z" fill="#88987c" stroke="#5d6952" stroke-width="1.3"/>
      <path d="M53 58C68 59 77 53 81 42C69 43 60 49 53 58Z" fill="#a2af97" stroke="#5d6952" stroke-width="1.3"/>
      <path d="M62 42C49 38 43 30 44 20C54 24 61 32 62 42Z" fill="#92a086" stroke="#5d6952" stroke-width="1.3"/>
      <path d="M67 34C79 34 88 27 89 17C78 20 71 26 67 34Z" fill="#88987c" stroke="#5d6952" stroke-width="1.3"/>
      <circle cx="48" cy="70" r="4.5" fill="#4a1724" opacity="0.82"/>
      <circle cx="62" cy="48" r="4" fill="#4a1724" opacity="0.82"/>
    </svg>`,
  },
  {
    id: 'daisy-cluster',
    name: 'Cream Daisy',
    category: 'Botanicals',
    defaultWidth: 92,
    defaultHeight: 92,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <g transform="translate(50 50)">
        <ellipse cx="0" cy="-26" rx="9" ry="18" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="0" cy="26" rx="9" ry="18" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="-26" cy="0" rx="18" ry="9" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="26" cy="0" rx="18" ry="9" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="-18" cy="-18" rx="9" ry="18" transform="rotate(-45 -18 -18)" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="18" cy="-18" rx="9" ry="18" transform="rotate(45 18 -18)" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="-18" cy="18" rx="9" ry="18" transform="rotate(45 -18 18)" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <ellipse cx="18" cy="18" rx="9" ry="18" transform="rotate(-45 18 18)" fill="#fffaf3" stroke="#d9c6b8" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="13" fill="#e6b867" stroke="#b88a3c" stroke-width="1.5"/>
        <circle cx="-4" cy="-3" r="1.5" fill="#b88a3c"/>
        <circle cx="4" cy="-2" r="1.5" fill="#b88a3c"/>
        <circle cx="0" cy="4" r="1.5" fill="#b88a3c"/>
      </g>
    </svg>`,
  },
  {
    id: 'tulip-stem',
    name: 'Blush Tulip',
    category: 'Botanicals',
    defaultWidth: 74,
    defaultHeight: 118,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 128" fill="none">
      <path d="M41 120C39 95 40 72 41 48" stroke="#627358" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M40 100C23 93 13 78 14 58C27 65 36 78 40 96Z" fill="#92a489" stroke="#627358" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M41 92C56 85 65 72 64 53C52 61 44 74 41 90Z" fill="#a2b298" stroke="#627358" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M26 32C24 20 31 12 40 10C49 12 56 20 54 32C52 44 46 50 40 50C34 50 28 44 26 32Z" fill="#e5b0ba" stroke="#7a3e4c" stroke-width="1.5"/>
      <path d="M31 32C31 20 36 14 40 10C44 14 49 20 49 32C49 42 45 49 40 49C35 49 31 42 31 32Z" fill="#f0c8cf" stroke="#7a3e4c" stroke-width="1.3"/>
    </svg>`,
  },
  {
    id: 'hibiscus-bloom',
    name: 'Sunset Bloom',
    category: 'Botanicals',
    defaultWidth: 96,
    defaultHeight: 96,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <g transform="translate(50 50)">
        <path d="M0-4C-14-18-24-34-10-40C4-46 18-32 10-8Z" fill="#f2b89a" stroke="#a65b4a" stroke-width="1.3"/>
        <path d="M4-2C20-16 38-20 42-4C46 12 28 20 8 8Z" fill="#f7c8a8" stroke="#a65b4a" stroke-width="1.3"/>
        <path d="M2 4C16 20 20 38 4 42C-12 46-20 28-8 8Z" fill="#e89a8e" stroke="#a65b4a" stroke-width="1.3"/>
        <path d="M-4 2C-22 14-40 14-42-2C-44-18-26-22-8-6Z" fill="#f4bfa2" stroke="#a65b4a" stroke-width="1.3"/>
        <circle cx="0" cy="0" r="10" fill="#a8434e" opacity="0.72"/>
        <path d="M0 0L14-18" stroke="#8a2c37" stroke-width="2" stroke-linecap="round"/>
        <circle cx="15" cy="-19" r="2.6" fill="#f4d27e"/>
        <circle cx="10" cy="-14" r="2" fill="#f4d27e"/>
        <circle cx="18" cy="-13" r="2" fill="#f4d27e"/>
      </g>
    </svg>`,
  },
  {
    id: 'eucalyptus',
    name: 'Eucalyptus',
    category: 'Botanicals',
    defaultWidth: 82,
    defaultHeight: 118,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 128" fill="none">
      <path d="M42 120C44 88 41 56 42 14" stroke="#5f7467" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="26" cy="96" rx="14" ry="10" transform="rotate(-18 26 96)" fill="#9ab0a3" stroke="#5f7467" stroke-width="1.3"/>
      <ellipse cx="58" cy="86" rx="14" ry="10" transform="rotate(18 58 86)" fill="#a8bdb0" stroke="#5f7467" stroke-width="1.3"/>
      <ellipse cx="27" cy="68" rx="13" ry="9" transform="rotate(-22 27 68)" fill="#a8bdb0" stroke="#5f7467" stroke-width="1.3"/>
      <ellipse cx="56" cy="56" rx="12" ry="9" transform="rotate(20 56 56)" fill="#9ab0a3" stroke="#5f7467" stroke-width="1.3"/>
      <ellipse cx="30" cy="40" rx="10" ry="7.5" transform="rotate(-25 30 40)" fill="#9ab0a3" stroke="#5f7467" stroke-width="1.3"/>
      <ellipse cx="52" cy="29" rx="9" ry="6.5" transform="rotate(24 52 29)" fill="#a8bdb0" stroke="#5f7467" stroke-width="1.3"/>
      <ellipse cx="42" cy="14" rx="6.5" ry="9" fill="#b4c8bc" stroke="#5f7467" stroke-width="1.3"/>
    </svg>`,
  },

  // ---- BUTTERFLIES ----
  {
    id: 'blush-butterfly',
    name: 'Blush Butterfly',
    category: 'Butterflies',
    defaultWidth: 96,
    defaultHeight: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 86" fill="none">
      <path d="M50 38C40 16 14 8 10 26C6 42 26 49 48 44Z" fill="#e6b6c0" stroke="#5c2836" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M50 38C60 16 86 8 90 26C94 42 74 49 52 44Z" fill="#e6b6c0" stroke="#5c2836" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M49 46C34 49 20 58 24 70C28 80 44 74 49 54Z" fill="#f2cfd6" stroke="#5c2836" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M51 46C66 49 80 58 76 70C72 80 56 74 51 54Z" fill="#f2cfd6" stroke="#5c2836" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="24" cy="28" r="3" fill="#fffaf5" opacity="0.8"/>
      <circle cx="76" cy="28" r="3" fill="#fffaf5" opacity="0.8"/>
      <path d="M50 28V66" stroke="#4a1724" stroke-width="3" stroke-linecap="round"/>
      <path d="M48 28C44 19 39 14 34 13" stroke="#4a1724" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M52 28C56 19 61 14 66 13" stroke="#4a1724" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'line-moth',
    name: 'Vintage Moth',
    category: 'Butterflies',
    defaultWidth: 104,
    defaultHeight: 74,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 78" fill="none">
      <path d="M55 34C40 16 14 14 8 28C4 39 20 48 52 43Z" fill="#efe2d2" stroke="#4a1724" stroke-width="1.6"/>
      <path d="M55 34C70 16 96 14 102 28C106 39 90 48 58 43Z" fill="#efe2d2" stroke="#4a1724" stroke-width="1.6"/>
      <path d="M53 45C36 48 22 57 26 67C32 74 47 68 53 53Z" fill="#e1ccb8" stroke="#4a1724" stroke-width="1.5"/>
      <path d="M57 45C74 48 88 57 84 67C78 74 63 68 57 53Z" fill="#e1ccb8" stroke="#4a1724" stroke-width="1.5"/>
      <circle cx="30" cy="31" r="5" stroke="#4a1724" stroke-width="1.3" fill="#c99c72" opacity="0.55"/>
      <circle cx="80" cy="31" r="5" stroke="#4a1724" stroke-width="1.3" fill="#c99c72" opacity="0.55"/>
      <path d="M55 22V62" stroke="#4a1724" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M53 22C47 13 42 10 38 11" stroke="#4a1724" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M57 22C63 13 68 10 72 11" stroke="#4a1724" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'gold-butterfly',
    name: 'Golden Wing',
    category: 'Butterflies',
    defaultWidth: 88,
    defaultHeight: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 88" fill="none">
      <g transform="rotate(-14 48 44)">
        <path d="M48 42C36 16 14 10 12 28C10 42 28 50 47 46Z" stroke="#9f7a44" stroke-width="1.8" fill="#f3e3c2" fill-opacity="0.72"/>
        <path d="M48 42C60 16 82 10 84 28C86 42 68 50 49 46Z" stroke="#9f7a44" stroke-width="1.8" fill="#f3e3c2" fill-opacity="0.72"/>
        <path d="M47 47C34 52 24 62 29 72C35 80 46 70 47 54Z" stroke="#9f7a44" stroke-width="1.6" fill="#e9cfa0" fill-opacity="0.72"/>
        <path d="M49 47C62 52 72 62 67 72C61 80 50 70 49 54Z" stroke="#9f7a44" stroke-width="1.6" fill="#e9cfa0" fill-opacity="0.72"/>
        <path d="M48 28V66" stroke="#7d5d30" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    </svg>`,
  },

  // ---- CELESTIAL ----
  {
    id: 'sparkles-cluster',
    name: 'Sparkle Cluster',
    category: 'Celestial',
    defaultWidth: 88,
    defaultHeight: 88,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <path d="M44 10C45 34 56 45 80 46C56 47 45 58 44 82C43 58 32 47 8 46C32 45 43 34 44 10Z" fill="#d9ad68" stroke="#8f6729" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M77 14C78 22 82 26 90 27C82 28 78 32 77 40C76 32 72 28 64 27C72 26 76 22 77 14Z" fill="#f0d399" stroke="#8f6729" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M75 64C76 70 79 73 85 74C79 75 76 78 75 84C74 78 71 75 65 74C71 73 74 70 75 64Z" fill="#e6be7c" stroke="#8f6729" stroke-width="1.1" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'crescent-moon',
    name: 'Crescent Moon',
    category: 'Celestial',
    defaultWidth: 86,
    defaultHeight: 86,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <path d="M64 14C44 16 29 33 29 53C29 73 45 89 65 89C71 89 77 88 82 85C75 91 65 95 54 95C31 95 12 76 12 52C12 29 30 10 53 10C57 10 61 11 64 14Z" fill="#f2deb1" stroke="#8e6c34" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M69 24C70 31 74 35 81 36C74 37 70 41 69 48C68 41 64 37 57 36C64 35 68 31 69 24Z" fill="#d9ad68"/>
      <circle cx="84" cy="56" r="2.6" fill="#8e6c34"/>
      <circle cx="62" cy="64" r="2" fill="#8e6c34"/>
    </svg>`,
  },
  {
    id: 'sunburst',
    name: 'Sunburst',
    category: 'Celestial',
    defaultWidth: 92,
    defaultHeight: 92,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
      <g stroke="#9d6d3b" stroke-width="1.7" stroke-linecap="round">
        <line x1="50" y1="8" x2="50" y2="24"/><line x1="50" y1="76" x2="50" y2="92"/>
        <line x1="8" y1="50" x2="24" y2="50"/><line x1="76" y1="50" x2="92" y2="50"/>
        <line x1="20" y1="20" x2="31" y2="31"/><line x1="69" y1="69" x2="80" y2="80"/>
        <line x1="80" y1="20" x2="69" y2="31"/><line x1="31" y1="69" x2="20" y2="80"/>
        <line x1="34" y1="12" x2="39" y2="24"/><line x1="61" y1="76" x2="66" y2="88"/>
        <line x1="66" y1="12" x2="61" y2="24"/><line x1="39" y1="76" x2="34" y2="88"/>
        <line x1="12" y1="34" x2="24" y2="39"/><line x1="76" y1="61" x2="88" y2="66"/>
        <line x1="12" y1="66" x2="24" y2="61"/><line x1="76" y1="39" x2="88" y2="34"/>
      </g>
      <circle cx="50" cy="50" r="19" fill="#f2d6a0" stroke="#9d6d3b" stroke-width="1.6"/>
    </svg>`,
  },
  {
    id: 'constellation',
    name: 'Star Line',
    category: 'Celestial',
    defaultWidth: 112,
    defaultHeight: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 72" fill="none">
      <polyline points="12,50 38,24 64,40 90,18 108,46" stroke="#7d4f5a" stroke-width="1.3" stroke-dasharray="3 3"/>
      <circle cx="12" cy="50" r="4" fill="#d9ad68"/>
      <path d="M38 14L40 22L48 24L40 26L38 34L36 26L28 24L36 22Z" fill="#4a1724"/>
      <circle cx="64" cy="40" r="3.8" fill="#d9ad68"/>
      <path d="M90 10L92 16L98 18L92 20L90 26L88 20L82 18L88 16Z" fill="#b87983"/>
      <circle cx="108" cy="46" r="3.5" fill="#d9ad68"/>
    </svg>`,
  },

  // ---- STAMPS & LABELS ----
  {
    id: 'postage-stamp',
    name: 'Postage Stamp',
    category: 'Stamps & Labels',
    defaultWidth: 96,
    defaultHeight: 116,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" fill="none">
      <path d="M8 8H92V112H8Z" fill="#fffaf3" stroke="#d5c2b2" stroke-width="3" stroke-dasharray="4 4"/>
      <rect x="14" y="14" width="72" height="92" fill="#f3e1df" stroke="#b87983" stroke-width="1.4"/>
      <rect x="21" y="21" width="58" height="58" fill="#e8cfd3" stroke="#965d6a" stroke-width="1"/>
      <path d="M50 32C42 40 36 48 36 56C36 64 42 70 50 70C58 70 64 64 64 56C64 48 58 40 50 32Z" fill="#fffaf3" opacity="0.72"/>
      <path d="M50 38V68" stroke="#7a3f4c" stroke-width="1.3"/>
      <text x="50" y="96" font-family="Georgia, serif" font-size="11" letter-spacing="2" fill="#4a1724" text-anchor="middle">DREAM</text>
      <text x="80" y="29" font-family="Georgia, serif" font-size="9" fill="#7a3f4c" text-anchor="end">25¢</text>
    </svg>`,
  },
  {
    id: 'wax-seal',
    name: 'Wax Seal',
    category: 'Stamps & Labels',
    defaultWidth: 82,
    defaultHeight: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" fill="none">
      <path d="M45 7C54 6 62 11 70 16C79 22 83 32 82 43C81 54 81 66 71 74C61 81 50 84 38 82C26 80 15 73 10 61C6 49 8 34 15 24C22 14 34 8 45 7Z" fill="#7a2638" stroke="#4a1724" stroke-width="1.6"/>
      <circle cx="45" cy="45" r="26" fill="#8d3044" stroke="#5b1b29" stroke-width="1.6"/>
      <circle cx="45" cy="45" r="21" stroke="#d89aa6" stroke-width="1" stroke-dasharray="2 2"/>
      <path d="M45 34C46 41 49 44 56 45C49 46 46 49 45 56C44 49 41 46 34 45C41 44 44 41 45 34Z" fill="#f3d5db"/>
    </svg>`,
  },
  {
    id: 'paper-label',
    name: 'Vintage Label',
    category: 'Stamps & Labels',
    defaultWidth: 132,
    defaultHeight: 62,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 66" fill="none">
      <path d="M12 6H128C128 11 132 15 136 15V51C132 51 128 55 128 60H12C12 55 8 51 4 51V15C8 15 12 11 12 6Z" fill="#f7eedf" stroke="#a88c6c" stroke-width="1.6"/>
      <rect x="13" y="13" width="114" height="40" stroke="#bfa78c" stroke-width="1"/>
      <text x="70" y="38" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#4a1724" text-anchor="middle">my vision</text>
    </svg>`,
  },
  {
    id: 'airmail-stamp',
    name: 'Postmark',
    category: 'Stamps & Labels',
    defaultWidth: 118,
    defaultHeight: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 72" fill="none">
      <circle cx="34" cy="36" r="24" stroke="#6c4952" stroke-width="1.5" opacity="0.82"/>
      <circle cx="34" cy="36" r="18" stroke="#6c4952" stroke-width="1" stroke-dasharray="2 2" opacity="0.82"/>
      <text x="34" y="34" font-family="Georgia, serif" font-size="7" letter-spacing="1.2" fill="#6c4952" text-anchor="middle">PARIS</text>
      <text x="34" y="44" font-family="Georgia, serif" font-size="6.5" fill="#6c4952" text-anchor="middle">2026</text>
      <path d="M58 22C74 18 86 26 102 22C112 20 118 22 122 23" stroke="#6c4952" stroke-width="1.2" opacity="0.72"/>
      <path d="M58 32C74 28 86 36 102 32C112 30 118 32 122 33" stroke="#6c4952" stroke-width="1.2" opacity="0.72"/>
      <path d="M58 42C74 38 86 46 102 42C112 40 118 42 122 43" stroke="#6c4952" stroke-width="1.2" opacity="0.72"/>
      <path d="M58 52C74 48 86 56 102 52C112 50 118 52 122 53" stroke="#6c4952" stroke-width="1.2" opacity="0.72"/>
    </svg>`,
  },
  {
    id: 'admit-ticket',
    name: 'Dream Ticket',
    category: 'Stamps & Labels',
    defaultWidth: 128,
    defaultHeight: 58,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 136 62" fill="none">
      <path d="M4 6H132V23C126 23 122 27 122 31C122 35 126 39 132 39V56H4V39C10 39 14 35 14 31C14 27 10 23 4 23Z" fill="#ecd5d9" stroke="#8a4c5b" stroke-width="1.6"/>
      <line x1="28" y1="12" x2="28" y2="50" stroke="#8a4c5b" stroke-width="1.1" stroke-dasharray="3 3"/>
      <line x1="108" y1="12" x2="108" y2="50" stroke="#8a4c5b" stroke-width="1.1" stroke-dasharray="3 3"/>
      <text x="68" y="29" font-family="Georgia, serif" font-size="8" letter-spacing="1.6" fill="#7a3f4c" text-anchor="middle">ADMIT ONE</text>
      <text x="68" y="42" font-family="Georgia, serif" font-weight="bold" font-size="11" fill="#4a1724" text-anchor="middle">DREAM LIFE</text>
    </svg>`,
  },

  // ---- TAPE & PAPER ----
  {
    id: 'blush-washi',
    name: 'Blush Washi Tape',
    category: 'Tape & Paper',
    defaultWidth: 126,
    defaultHeight: 36,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="none">
      <path d="M6 6L134 4L130 12L136 20L131 28L135 35L5 36L9 27L3 18L8 11Z" fill="#e9bcc6" fill-opacity="0.78" stroke="#c995a1" stroke-width="0.8"/>
      <path d="M12 14L124 12M10 26L126 24" stroke="#fffaf5" stroke-width="0.9" stroke-opacity="0.45" stroke-dasharray="6 5"/>
    </svg>`,
  },
  {
    id: 'kraft-washi',
    name: 'Kraft Tape',
    category: 'Tape & Paper',
    defaultWidth: 124,
    defaultHeight: 36,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="none">
      <path d="M5 7L133 5L137 14L131 22L136 33L7 35L3 24L9 15Z" fill="#d9be9f" fill-opacity="0.82" stroke="#b69878" stroke-width="0.9"/>
      <line x1="18" y1="6" x2="18" y2="34" stroke="#f6ecdf" stroke-opacity="0.35" stroke-width="1"/>
      <line x1="58" y1="5" x2="58" y2="34" stroke="#f6ecdf" stroke-opacity="0.35" stroke-width="1"/>
      <line x1="98" y1="5" x2="98" y2="33" stroke="#f6ecdf" stroke-opacity="0.35" stroke-width="1"/>
    </svg>`,
  },
  {
    id: 'sage-washi',
    name: 'Sage Gingham Tape',
    category: 'Tape & Paper',
    defaultWidth: 126,
    defaultHeight: 36,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" fill="none">
      <path d="M6 5L134 6L130 16L136 27L132 35L4 34L8 23L3 13Z" fill="#c7d5c6" fill-opacity="0.82" stroke="#96aa95" stroke-width="0.8"/>
      <path d="M24 5V34M44 5V34M64 5V34M84 5V34M104 5V34M124 6V35" stroke="#8aa189" stroke-opacity="0.4" stroke-width="4"/>
      <path d="M6 14H132M6 26H134" stroke="#8aa189" stroke-opacity="0.3" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'torn-note',
    name: 'Torn Note Paper',
    category: 'Tape & Paper',
    defaultWidth: 132,
    defaultHeight: 92,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 98" fill="none">
      <path d="M6 8L20 5L38 9L58 5L82 8L108 5L134 9L136 30L132 54L135 76L132 92L108 90L84 94L60 90L36 93L12 90L5 74L8 50L4 28Z" fill="#fffaf0" stroke="#dfd0be" stroke-width="1.3"/>
      <path d="M18 30H122M18 48H122M18 66H122M18 80H96" stroke="#d9c6b2" stroke-width="1"/>
      <path d="M52 2L88 0L86 12L50 13Z" fill="#e5c8a8" fill-opacity="0.72"/>
    </svg>`,
  },
  {
    id: 'grid-scrap',
    name: 'Grid Paper Scrap',
    category: 'Tape & Paper',
    defaultWidth: 120,
    defaultHeight: 92,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 98" fill="none">
      <path d="M4 6L24 4L48 7L72 4L98 6L124 4L122 36L125 66L122 93L96 90L66 94L34 91L6 93L4 60L7 32Z" fill="#f7f1e6" stroke="#d6c6b3" stroke-width="1.2"/>
      <path d="M22 6V91M40 6V91M58 6V92M76 6V92M94 6V91M112 6V91" stroke="#c8b6a2" stroke-opacity="0.45" stroke-width="0.9"/>
      <path d="M6 24H122M6 42H122M6 60H123M6 78H122" stroke="#c8b6a2" stroke-opacity="0.45" stroke-width="0.9"/>
    </svg>`,
  },
  {
    id: 'news-scrap',
    name: 'Newsprint Scrap',
    category: 'Tape & Paper',
    defaultWidth: 138,
    defaultHeight: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 148 74" fill="none">
      <path d="M4 9L24 5L52 9L82 4L114 8L144 6L142 30L145 52L141 68L112 65L80 69L44 66L10 69L5 48L7 26Z" fill="#ece6da" stroke="#c9bfb0" stroke-width="1.2"/>
      <rect x="14" y="16" width="54" height="5" fill="#70695f" opacity="0.65"/>
      <line x1="14" y1="28" x2="68" y2="28" stroke="#857d72" stroke-width="2" opacity="0.5"/>
      <line x1="14" y1="36" x2="62" y2="36" stroke="#857d72" stroke-width="2" opacity="0.5"/>
      <line x1="14" y1="44" x2="68" y2="44" stroke="#857d72" stroke-width="2" opacity="0.5"/>
      <line x1="14" y1="52" x2="56" y2="52" stroke="#857d72" stroke-width="2" opacity="0.5"/>
      <line x1="80" y1="18" x2="132" y2="18" stroke="#857d72" stroke-width="2" opacity="0.45"/>
      <line x1="80" y1="26" x2="128" y2="26" stroke="#857d72" stroke-width="2" opacity="0.45"/>
      <line x1="80" y1="34" x2="132" y2="34" stroke="#857d72" stroke-width="2" opacity="0.45"/>
      <line x1="80" y1="42" x2="122" y2="42" stroke="#857d72" stroke-width="2" opacity="0.45"/>
      <line x1="80" y1="50" x2="130" y2="50" stroke="#857d72" stroke-width="2" opacity="0.45"/>
    </svg>`,
  },

  // ---- DOODLES & BOWS ----
  {
    id: 'coquette-bow',
    name: 'Satin Ribbon Bow',
    category: 'Doodles & Bows',
    defaultWidth: 108,
    defaultHeight: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 88" fill="none">
      <path d="M55 38C36 16 12 10 10 26C8 42 28 46 53 40Z" fill="#e9b8c3" stroke="#7a3e4d" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M61 38C80 16 104 10 106 26C108 42 88 46 63 40Z" fill="#e9b8c3" stroke="#7a3e4d" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M52 42C44 56 32 68 24 80L38 74L48 80C51 67 54 55 57 42Z" fill="#df9fab" stroke="#7a3e4d" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M64 42C72 56 84 68 92 80L78 74L68 80C65 67 62 55 59 42Z" fill="#df9fab" stroke="#7a3e4d" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="50" y="33" width="16" height="14" rx="5" fill="#f3cfd6" stroke="#7a3e4d" stroke-width="1.6"/>
    </svg>`,
  },
  {
    id: 'line-bow',
    name: 'Minimal Bow',
    category: 'Doodles & Bows',
    defaultWidth: 96,
    defaultHeight: 68,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 74" fill="none">
      <path d="M52 32C32 10 10 12 12 28C14 40 34 40 50 34" stroke="#4a1724" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 32C72 10 94 12 92 28C90 40 70 40 54 34" stroke="#4a1724" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M49 36C44 48 36 58 28 66" stroke="#4a1724" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M55 36C60 48 68 58 76 66" stroke="#4a1724" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="52" cy="34" r="4" fill="#4a1724"/>
    </svg>`,
  },
  {
    id: 'hand-arrow',
    name: 'Curved Arrow',
    category: 'Doodles & Bows',
    defaultWidth: 102,
    defaultHeight: 54,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 58" fill="none">
      <path d="M10 42C30 16 66 12 98 28" stroke="#4a1724" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M84 12L101 29L80 35" stroke="#4a1724" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'heart-doodle',
    name: 'Sketch Heart',
    category: 'Doodles & Bows',
    defaultWidth: 74,
    defaultHeight: 72,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 78" fill="none">
      <path d="M40 66C18 52 10 38 12 24C14 14 26 10 36 18C38 20 39 22 40 24C41 22 42 20 44 18C54 10 66 14 68 24C70 38 62 52 40 66Z" fill="#e9b8c3" fill-opacity="0.45" stroke="#7a2c3e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'brush-swash',
    name: 'Brush Accent',
    category: 'Doodles & Bows',
    defaultWidth: 146,
    defaultHeight: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 46" fill="none">
      <path d="M8 24C28 12 66 10 108 14C132 16 146 18 152 22C144 30 116 36 74 34C42 32 18 32 8 24Z" fill="#fffaf3" fill-opacity="0.88" stroke="#e4d6c8" stroke-width="1"/>
    </svg>`,
  },

  // ---- FILM & COZY ----
  {
    id: 'film-strip',
    name: '35mm Film Strip',
    category: 'Film & Cozy',
    defaultWidth: 132,
    defaultHeight: 76,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 80" fill="none">
      <rect x="2" y="4" width="136" height="72" rx="4" fill="#2c2423"/>
      <rect x="10" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="28" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="46" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="64" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="82" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="100" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="118" y="9" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="10" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="28" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="46" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="64" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="82" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="100" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="118" y="65" width="8" height="6" rx="1.5" fill="#faf5f0"/>
      <rect x="10" y="21" width="54" height="38" rx="2" fill="#e8cfd3" fill-opacity="0.35"/>
      <rect x="74" y="21" width="54" height="38" rx="2" fill="#d9c6b2" fill-opacity="0.35"/>
    </svg>`,
  },
  {
    id: 'vintage-camera',
    name: 'Vintage Camera',
    category: 'Film & Cozy',
    defaultWidth: 96,
    defaultHeight: 74,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 80" fill="none">
      <rect x="10" y="22" width="84" height="48" rx="8" fill="#f7eedf" stroke="#4a1724" stroke-width="2"/>
      <path d="M30 22L36 12H62L68 22Z" fill="#e8d8c8" stroke="#4a1724" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="10" y="28" width="84" height="10" fill="#b87983" fill-opacity="0.35"/>
      <circle cx="52" cy="48" r="15" fill="#fffaf3" stroke="#4a1724" stroke-width="2"/>
      <circle cx="52" cy="48" r="9" fill="#4a1724" opacity="0.78"/>
      <circle cx="48" cy="44" r="3" fill="#fffaf3" opacity="0.75"/>
      <rect x="74" y="16" width="12" height="6" rx="2" fill="#4a1724"/>
      <circle cx="24" cy="33" r="3.5" fill="#d9ad68"/>
    </svg>`,
  },
  {
    id: 'coffee-cup',
    name: 'Latte Cup',
    category: 'Film & Cozy',
    defaultWidth: 86,
    defaultHeight: 82,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 88" fill="none">
      <path d="M32 14C28 20 36 22 32 28M46 10C42 16 50 18 46 24M60 14C56 20 64 22 60 28" stroke="#b8988d" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M68 42H75C81 42 84 46 84 51C84 56 80 60 74 60H67" stroke="#5b353c" stroke-width="2.4" fill="none"/>
      <path d="M18 36H68L64 66C63 72 58 76 52 76H34C28 76 23 72 22 66Z" fill="#fff8ef" stroke="#5b353c" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="43" cy="36" rx="25" ry="6" fill="#9c7356" stroke="#5b353c" stroke-width="1.8"/>
      <path d="M38 35C36 33 34 35 37 37C39 38 43 38 47 37C50 35 48 33 46 35Z" fill="#fff8ef" opacity="0.8"/>
      <ellipse cx="43" cy="78" rx="34" ry="5" fill="#e8d8c8" stroke="#5b353c" stroke-width="1.5"/>
    </svg>`,
  },
  {
    id: 'open-book',
    name: 'Journal Book',
    category: 'Film & Cozy',
    defaultWidth: 108,
    defaultHeight: 74,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 80" fill="none">
      <path d="M10 18C28 14 46 18 58 26C70 18 88 14 106 18V66C88 62 70 66 58 72C46 66 28 62 10 66Z" fill="#fffaf2" stroke="#5b353c" stroke-width="2" stroke-linejoin="round"/>
      <line x1="58" y1="26" x2="58" y2="72" stroke="#5b353c" stroke-width="1.8"/>
      <path d="M22 30C34 28 44 30 50 34M22 40C34 38 44 40 50 44M22 50C34 48 44 50 50 54" stroke="#c8b3a6" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M66 34C72 30 82 28 94 30M66 44C72 40 82 38 94 40M66 54C72 50 82 48 94 50" stroke="#c8b3a6" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'push-pin',
    name: 'Pearl Pushpin',
    category: 'Film & Cozy',
    defaultWidth: 52,
    defaultHeight: 52,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" fill="none">
      <ellipse cx="31" cy="33" rx="14" ry="12" fill="#4a1724" opacity="0.18"/>
      <circle cx="28" cy="27" r="14" fill="#d8b99c" stroke="#8a6c4f" stroke-width="1.4"/>
      <circle cx="23" cy="22" r="4.5" fill="#fff7ea" opacity="0.72"/>
    </svg>`,
  },
]

const dataUrlCache = new Map()

export function stickerSvgToDataUrl(svg) {
  if (!svg) return ''
  if (dataUrlCache.has(svg)) return dataUrlCache.get(svg)

  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  dataUrlCache.set(svg, url)
  return url
}

export function getStickerById(id) {
  return AESTHETIC_STICKERS.find(sticker => sticker.id === id) || null
}

export function getStickersByCategory(category) {
  if (!category || category === 'All') return AESTHETIC_STICKERS
  return AESTHETIC_STICKERS.filter(sticker => sticker.category === category)
}

export function loadSvgImageForExport(svg) {
  return new Promise(resolve => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = stickerSvgToDataUrl(svg)
  })
}
