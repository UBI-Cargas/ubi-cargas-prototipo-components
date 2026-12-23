/* ==========================================================================
   UBI CARGAS — BIBLIOTECA SVG AUTORAL DE VEÍCULOS (15) E CARROCERIAS (18)
   Silhuetas laterais limpas com proporções coerentes e contagem fiel de eixos.
   Identidade UBI Estrada: #164B35 · #287D50 · #F2BD38 · #E4EFE7
   ========================================================================== */

window.UBI = window.UBI || {};

window.UBI.VehicleVectors = (function () {
  function wheels(xs, y = 33, r = 3.2) {
    return xs.map((x) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="#222b26"/><circle cx="${x}" cy="${y}" r="1.2" fill="#edf0eb"/>`
    ).join('');
  }

  function wrapVeh(inner, w = 84, h = 38) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 96 42" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }

  function wrapBody(inner, w = 78, h = 36) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 88 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }

  // Cabine padrão caminhão/cavalo (lado direito = frente)
  const cabLight = (x = 62) => `
    <path d="M${x} 16h12l6 7v9H${x}V16Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M${x + 4} 18.5h7l4 4.5H${x + 4}v-4.5Z" fill="#ffffff" stroke="#164b35" stroke-width="1.1"/>
    <rect x="${x + 17}" y="27" width="2.5" height="2" rx="0.6" fill="#f2bd38"/>
  `;

  const cabHeavy = (x = 73) => `
    <path d="M${x} 11h11l5 7v14H${x}V11Z" fill="#164b35" stroke="#164b35" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M${x + 3.5} 14h6.5l3.8 5.2H${x + 3.5}V14Z" fill="#ffffff"/>
    <rect x="${x + 13.8}" y="26.5" width="2.4" height="2.2" rx="0.6" fill="#f2bd38"/>
  `;

  const VEHICLES = {
    // LEVES (6)
    'Furgão (até 650 kg)': () => wrapVeh(`
      <path d="M22 17h36l12 6 4 2v7H22V17Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M54 19h5l8 4H54v-4Z" fill="#ffffff" stroke="#164b35" stroke-width="1.1"/>
      <line x1="50" y1="17" x2="50" y2="32" stroke="#287d50" stroke-width="1.1"/>
      <rect x="71" y="27.5" width="2.5" height="2" rx="0.5" fill="#f2bd38"/>
      ${wheels([34, 62], 33, 3.3)}
    `),
    'Picape aberta': () => wrapVeh(`
      <path d="M18 22h28v10H18V22Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M46 15h14l8 7h8v10H46V15Z" fill="#d7e7dc" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M49 17.5h9.5l5.5 4.5H49v-4.5Z" fill="#ffffff" stroke="#164b35" stroke-width="1.1"/>
      <rect x="73" y="27" width="2.5" height="2" rx="0.5" fill="#f2bd38"/>
      ${wheels([31, 64], 33, 3.3)}
    `),
    'VUC': () => wrapVeh(`
      <rect x="18" y="12" width="40" height="20" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      ${cabLight(58)}
      ${wheels([32, 68], 33, 3.3)}
    `),
    'Van': () => wrapVeh(`
      <path d="M16 12h48l10 8 4 3v9H16V12Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M56 14.5h6.5l7.5 6H56v-6Z" fill="#ffffff" stroke="#164b35" stroke-width="1.1"/>
      <line x1="52" y1="12" x2="52" y2="32" stroke="#287d50" stroke-width="1.1"/>
      <rect x="75" y="27" width="2.5" height="2" rx="0.5" fill="#f2bd38"/>
      ${wheels([30, 65], 33, 3.3)}
    `),
    '3/4': () => wrapVeh(`
      <rect x="14" y="11" width="46" height="21" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="28" y1="11" x2="28" y2="32" stroke="#b9cebf" stroke-width="1"/>
      <line x1="44" y1="11" x2="44" y2="32" stroke="#b9cebf" stroke-width="1"/>
      ${cabLight(60)}
      ${wheels([28, 70], 33, 3.3)}
    `),
    'Toco': () => wrapVeh(`
      <rect x="10" y="10" width="53" height="22" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="10" y1="25" x2="63" y2="25" stroke="#287d50" stroke-width="1.1"/>
      ${cabLight(63)}
      ${wheels([26, 73], 33, 3.4)}
    `),

    // MÉDIOS (2)
    'Truck': () => wrapVeh(`
      <rect x="8" y="10" width="57" height="22" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="8" y1="25" x2="65" y2="25" stroke="#287d50" stroke-width="1.1"/>
      ${cabLight(65)}
      ${wheels([20, 28, 75], 33, 3.3)}
    `),
    'Bitruck': () => wrapVeh(`
      <rect x="8" y="10" width="57" height="22" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="8" y1="25" x2="65" y2="25" stroke="#287d50" stroke-width="1.1"/>
      ${cabLight(65)}
      ${wheels([19, 27, 68, 76], 33, 3.2)}
    `),

    // PESADOS (7)
    'Carreta': () => wrapVeh(`
      <rect x="6" y="10" width="64" height="20" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="6" y1="30" x2="88" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(72)}
      ${wheels([14, 21, 28, 71, 82], 33.5, 3)}
    `),
    'Carreta LS': () => wrapVeh(`
      <rect x="5" y="10" width="66" height="20" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="5" y1="30" x2="89" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(73)}
      ${wheels([13, 20, 27, 66, 73, 83], 33.5, 2.9)}
    `),
    'Vanderléia': () => wrapVeh(`
      <rect x="5" y="10" width="66" height="20" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="5" y1="30" x2="89" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(73)}
      ${wheels([12, 23, 34, 66, 73, 83], 33.5, 2.9)}
    `),
    'Bitrem': () => wrapVeh(`
      <rect x="4" y="11" width="32" height="19" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.5"/>
      <rect x="38" y="11" width="33" height="19" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.5"/>
      <line x1="4" y1="30" x2="90" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(74)}
      ${wheels([11, 18, 43, 50, 67, 74, 84], 33.5, 2.75)}
    `),
    'Carreta 4º eixo': () => wrapVeh(`
      <rect x="5" y="10" width="67" height="20" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="5" y1="30" x2="90" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(74)}
      ${wheels([11, 18, 25, 34, 67, 74, 84], 33.5, 2.75)}
    `),
    'Bitrenzão': () => wrapVeh(`
      <rect x="3" y="11" width="33" height="19" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.5"/>
      <rect x="38" y="11" width="34" height="19" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.5"/>
      <line x1="3" y1="30" x2="91" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(75)}
      ${wheels([9, 15, 21, 43, 49, 55, 68, 74, 85], 33.8, 2.5)}
    `),
    'Rodotrem': () => wrapVeh(`
      <rect x="3" y="11" width="31" height="19" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.5"/>
      <line x1="34" y1="26" x2="40" y2="26" stroke="#164b35" stroke-width="1.6"/>
      <rect x="40" y="11" width="32" height="19" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.5"/>
      <line x1="3" y1="30" x2="91" y2="30" stroke="#164b35" stroke-width="1.5"/>
      ${cabHeavy(75)}
      ${wheels([9, 15, 29, 36, 46, 52, 68, 74, 85], 33.8, 2.45)}
    `)
  };

  const BODYWORKS = {
    // ABERTAS (5)
    'Caçamba': () => wrapBody(`
      <path d="M10 11h54l8 16H14L10 11Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="25" y1="11" x2="27" y2="27" stroke="#287d50" stroke-width="1.2"/>
      <line x1="42" y1="11" x2="44" y2="27" stroke="#287d50" stroke-width="1.2"/>
      <line x1="58" y1="11" x2="60" y2="27" stroke="#287d50" stroke-width="1.2"/>
      <line x1="12" y1="28.5" x2="76" y2="28.5" stroke="#164b35" stroke-width="1.6"/>
      ${wheels([24, 34, 66], 32, 3)}
    `),
    'Grade Baixa': () => wrapBody(`
      <rect x="10" y="20" width="64" height="8" rx="1" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="26" y1="20" x2="26" y2="28" stroke="#287d50" stroke-width="1.2"/>
      <line x1="42" y1="20" x2="42" y2="28" stroke="#287d50" stroke-width="1.2"/>
      <line x1="58" y1="20" x2="58" y2="28" stroke="#287d50" stroke-width="1.2"/>
      <path d="M10 20V14h3v6" fill="#164b35"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Graneleiro': () => wrapBody(`
      <rect x="10" y="12" width="64" height="16" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="10" y1="20" x2="74" y2="20" stroke="#287d50" stroke-width="1.2"/>
      <line x1="26" y1="12" x2="26" y2="28" stroke="#287d50" stroke-width="1.2"/>
      <line x1="42" y1="12" x2="42" y2="28" stroke="#287d50" stroke-width="1.2"/>
      <line x1="58" y1="12" x2="58" y2="28" stroke="#287d50" stroke-width="1.2"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Plataforma': () => wrapBody(`
      <rect x="10" y="24" width="66" height="4.5" rx="1" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="10" y1="13" x2="10" y2="25" stroke="#164b35" stroke-width="2.2"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Prancha': () => wrapBody(`
      <path d="M8 27h48l6-7h16v4H63l-6 7H8v-4Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      ${wheels([18, 26, 34], 33, 2.8)}
    `),

    // FECHADAS (4)
    'Baú': () => wrapBody(`
      <rect x="10" y="9" width="64" height="19" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="15" y1="14" x2="69" y2="14" stroke="#b9cebf" stroke-width="1"/>
      <line x1="15" y1="23" x2="69" y2="23" stroke="#b9cebf" stroke-width="1"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Baú Frigorífico': () => wrapBody(`
      <rect x="12" y="9" width="62" height="19" rx="1.5" fill="#e6f2f7" stroke="#164b35" stroke-width="1.6"/>
      <rect x="7" y="11" width="5" height="9" rx="1" fill="#164b35"/>
      <path d="M43 13v10M38 18h10M39.5 14.5l7 7M46.5 14.5l-7 7" stroke="#1c6282" stroke-width="1.3" stroke-linecap="round"/>
      ${wheels([23, 32, 66], 32, 3)}
    `),
    'Baú Refrigerado': () => wrapBody(`
      <rect x="12" y="9" width="62" height="19" rx="1.5" fill="#edf6f2" stroke="#164b35" stroke-width="1.6"/>
      <rect x="7" y="11" width="5" height="8" rx="1" fill="#287d50"/>
      <circle cx="43" cy="18.5" r="4.2" stroke="#287d50" stroke-width="1.3"/>
      <path d="M43 15.5v6M40 18.5h6" stroke="#287d50" stroke-width="1.2"/>
      ${wheels([23, 32, 66], 32, 3)}
    `),
    'Sider': () => wrapBody(`
      <rect x="10" y="9" width="64" height="19" rx="1.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <path d="M18 11v15M28 11v15M38 11v15M48 11v15M58 11v15M66 11v15" stroke="#287d50" stroke-width="1.1" stroke-dasharray="2 1.5"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),

    // ESPECIAIS (9)
    'Apenas Cavalo': () => wrapBody(`
      <line x1="18" y1="27" x2="54" y2="27" stroke="#164b35" stroke-width="2.2"/>
      <path d="M26 24h12v3H26v-3Z" fill="#287d50"/>
      <path d="M50 11h14l6 8v9H50V11Z" fill="#164b35" stroke="#164b35" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M54 14h8l4.5 5.5H54V14Z" fill="#ffffff"/>
      <rect x="66.5" y="23" width="2.8" height="2" rx="0.5" fill="#f2bd38"/>
      ${wheels([26, 36, 62], 31.5, 3.2)}
    `),
    'Bug Porta Container': () => wrapBody(`
      <rect x="12" y="10" width="60" height="15" rx="1" fill="#e4efe7" stroke="#164b35" stroke-width="1.5" stroke-dasharray="3 2"/>
      <rect x="10" y="25" width="66" height="3.5" rx="0.8" fill="#164b35"/>
      ${wheels([22, 30, 66], 32, 3)}
    `),
    'Cavaqueira': () => wrapBody(`
      <path d="M10 10h64v18H10V10Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <path d="M10 15h64M10 21h64M22 10v18M34 10v18M46 10v18M58 10v18" stroke="#287d50" stroke-width="1"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Cegonheiro': () => wrapBody(`
      <line x1="10" y1="27" x2="74" y2="27" stroke="#164b35" stroke-width="2"/>
      <line x1="12" y1="16" x2="72" y2="16" stroke="#164b35" stroke-width="1.6"/>
      <line x1="14" y1="16" x2="14" y2="27" stroke="#164b35" stroke-width="1.5"/>
      <line x1="42" y1="16" x2="42" y2="27" stroke="#164b35" stroke-width="1.5"/>
      <line x1="70" y1="16" x2="70" y2="27" stroke="#164b35" stroke-width="1.5"/>
      <rect x="18" y="10" width="16" height="5" rx="2" fill="#f2bd38" stroke="#164b35" stroke-width="1"/>
      <rect x="48" y="10" width="16" height="5" rx="2" fill="#e4efe7" stroke="#164b35" stroke-width="1"/>
      <rect x="20" y="20" width="16" height="5" rx="2" fill="#e4efe7" stroke="#164b35" stroke-width="1"/>
      ${wheels([24, 33, 64], 32, 2.8)}
    `),
    'Gaiola': () => wrapBody(`
      <rect x="10" y="10" width="64" height="18" rx="1.2" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <path d="M18 10v18M26 10v18M34 10v18M42 10v18M50 10v18M58 10v18M66 10v18M10 19h64" stroke="#287d50" stroke-width="1.1"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Hopper': () => wrapBody(`
      <path d="M10 10h64v10l-12 8h-12l-8-6-8 6H22l-12-8V10Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6" stroke-linejoin="round"/>
      <line x1="42" y1="10" x2="42" y2="22" stroke="#287d50" stroke-width="1.2"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Munck': () => wrapBody(`
      <rect x="10" y="22" width="46" height="6" rx="1" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <path d="M58 27V16l10-7 8 5" stroke="#164b35" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="76" y1="14" x2="76" y2="20" stroke="#f2bd38" stroke-width="1.8"/>
      ${wheels([22, 31, 64], 32, 3)}
    `),
    'Silo': () => wrapBody(`
      <path d="M12 13c0-3 4-4 8-4h44c4 0 8 1 8 4v6c0 3-4 4-8 4l-6 5H26l-6-5c-4 0-8-1-8-4v-6Z" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <line x1="30" y1="9" x2="30" y2="26" stroke="#287d50" stroke-width="1.1"/>
      <line x1="54" y1="9" x2="54" y2="26" stroke="#287d50" stroke-width="1.1"/>
      ${wheels([22, 31, 66], 32, 3)}
    `),
    'Tanque': () => wrapBody(`
      <rect x="10" y="11" width="64" height="15" rx="7.5" fill="#e4efe7" stroke="#164b35" stroke-width="1.6"/>
      <rect x="30" y="8.5" width="6" height="2.5" rx="0.6" fill="#164b35"/>
      <rect x="48" y="8.5" width="6" height="2.5" rx="0.6" fill="#164b35"/>
      <line x1="14" y1="27.5" x2="70" y2="27.5" stroke="#164b35" stroke-width="1.5"/>
      ${wheels([22, 31, 66], 32, 3)}
    `)
  };

  function vehicle(name, w = 84, h = 38) {
    const key = VEHICLES[name] ? name : (name === 'Furgão' ? 'Furgão (até 650 kg)' : 'Carreta');
    return VEHICLES[key](w, h).replace('width="84" height="38"', `width="${w}" height="${h}"`);
  }

  function bodywork(name, w = 78, h = 36) {
    const fn = BODYWORKS[name] || BODYWORKS['Graneleiro'];
    return fn(w, h).replace('width="78" height="36"', `width="${w}" height="${h}"`);
  }

  function formatCap(capKg) {
    if (!capKg) return '';
    if (capKg < 1000) return `até ${capKg} kg`;
    const t = capKg / 1000;
    return `${Number.isInteger(t) ? t : String(t).replace('.', ',')} t`;
  }

  return { vehicle, bodywork, formatCap };
})();
