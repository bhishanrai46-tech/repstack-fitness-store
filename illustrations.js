// Product illustrations (original artwork). viewBox 0 0 200 150.
// Shared gradients are defined once in index.html (#gMetal, #gBlack, ...).
window.ILLUS = (() => {
  const shadow = (cx, rx, cy = 134) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="7" fill="url(#gShadow)"/>`;
  const shine = (x, y, w, h, r = 3, o = 0.18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" opacity="${o}"/>`;

  const stack = (x) => `
    <rect x="${x}" y="36" width="46" height="86" rx="14" fill="url(#gBlack)"/>
    ${[8, 17, 26, 35].map((d) => `<path d="M${x + d} 39v80" stroke="#5f656e" stroke-width="2"/>`).join("")}
    <rect x="${x + 2}" y="48" width="42" height="7" rx="3" fill="url(#gAccent)"/>
    ${shine(x + 4, 42, 5, 72)}`;

  const tub = (body, label, lid) => `
    ${shadow(100, 46)}
    <rect x="58" y="30" width="84" height="16" rx="5" fill="${lid}"/>
    <path d="M60 44h80l-3 82a8 8 0 0 1-8 7H71a8 8 0 0 1-8-7z" fill="${body}"/>
    <rect x="63" y="66" width="74" height="38" rx="4" fill="${label}"/>
    <rect x="70" y="74" width="40" height="7" rx="3" fill="#fff" opacity=".9"/>
    <rect x="70" y="86" width="56" height="4" rx="2" fill="#fff" opacity=".55"/>
    <rect x="70" y="93" width="30" height="4" rx="2" fill="#fff" opacity=".55"/>
    ${shine(66, 48, 6, 78)}`;

  return {
    dumbbell: `${shadow(100, 82)}${stack(20)}${stack(134)}
      <rect x="64" y="70" width="72" height="16" rx="8" fill="url(#gMetal)"/>
      <path d="M74 72v12M82 72v12M90 72v12M98 72v12M106 72v12M114 72v12M122 72v12" stroke="#8a939d" stroke-width="1.5"/>`,

    kettlebell: `${shadow(100, 54)}
      <path d="M70 74C62 22 138 22 130 74" fill="none" stroke="url(#gIron)" stroke-width="15" stroke-linecap="round"/>
      <circle cx="100" cy="92" r="42" fill="url(#gIron)"/>
      <rect x="74" y="124" width="52" height="9" rx="3" fill="#1b1e22"/>
      <circle cx="100" cy="96" r="15" fill="url(#gAccent)"/>
      <text x="100" y="101" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" fill="#fff">ADJ</text>
      <ellipse cx="82" cy="74" rx="9" ry="18" fill="#fff" opacity=".14" transform="rotate(-30 82 74)"/>`,

    band: `${shadow(100, 80)}
      <path d="M40 60C70 140 130 140 160 60" fill="none" stroke="#e8421a" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 60C75 125 125 125 160 60" fill="none" stroke="#f5b400" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 60C80 110 120 110 160 60" fill="none" stroke="#2f9e5b" stroke-width="7" stroke-linecap="round"/>
      <path d="M40 60C85 95 115 95 160 60" fill="none" stroke="#1f5fd6" stroke-width="7" stroke-linecap="round"/>
      <g><rect x="18" y="36" width="20" height="40" rx="9" fill="url(#gBlack)" transform="rotate(-20 28 56)"/>${shine(22, 40, 4, 28, 2, 0.2)}</g>
      <rect x="162" y="36" width="20" height="40" rx="9" fill="url(#gBlack)" transform="rotate(20 172 56)"/>
      <circle cx="40" cy="60" r="5" fill="url(#gMetal)"/><circle cx="160" cy="60" r="5" fill="url(#gMetal)"/>`,

    bar: `${shadow(100, 86)}
      <rect x="14" y="38" width="14" height="70" rx="4" fill="#d9c3a0"/><rect x="172" y="38" width="14" height="70" rx="4" fill="#d9c3a0"/>
      <rect x="24" y="56" width="152" height="12" rx="6" fill="url(#gMetal)"/>
      <rect x="46" y="52" width="34" height="20" rx="10" fill="url(#gBlack)"/>
      <rect x="120" y="52" width="34" height="20" rx="10" fill="url(#gBlack)"/>
      <path d="M24 62l10 30h10l-4-30M176 62l-10 30h-10l4-30" fill="url(#gBlack)"/>
      ${shine(48, 55, 30, 3, 1.5, 0.25)}${shine(122, 55, 30, 3, 1.5, 0.25)}`,

    bench: `${shadow(100, 84)}
      <path d="M40 120l14-36h70l14 36" fill="none" stroke="url(#gMetal)" stroke-width="7" stroke-linecap="round"/>
      <path d="M118 86l30-44" stroke="url(#gMetal)" stroke-width="7" stroke-linecap="round"/>
      <rect x="30" y="72" width="96" height="16" rx="7" fill="url(#gBlack)"/>
      <rect x="122" y="30" width="16" height="64" rx="7" fill="url(#gBlack)" transform="rotate(34 130 62)"/>
      <rect x="32" y="116" width="34" height="8" rx="4" fill="#2a2d33"/><rect x="120" y="116" width="34" height="8" rx="4" fill="#2a2d33"/>
      ${shine(36, 75, 84, 3, 1.5, 0.22)}`,

    pushup: `${shadow(100, 86)}
      <path d="M16 96l24-34h120l24 34z" fill="#2a2d33"/>
      <path d="M16 96h168v10H16z" fill="#1b1e22"/>
      ${[[48, 70, "#e8421a"], [72, 70, "#1f5fd6"], [128, 70, "#1f5fd6"], [152, 70, "#e8421a"], [60, 84, "#2f9e5b"], [140, 84, "#2f9e5b"], [86, 84, "#f5b400"], [114, 84, "#f5b400"]]
        .map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="${c}"/>`).join("")}
      <rect x="40" y="46" width="26" height="12" rx="6" fill="url(#gBlack)"/><path d="M44 58l-2 12M62 58l2 12" stroke="#1b1e22" stroke-width="5"/>
      <rect x="134" y="46" width="26" height="12" rx="6" fill="url(#gBlack)"/><path d="M138 58l-2 12M156 58l2 12" stroke="#1b1e22" stroke-width="5"/>`,

    belt: `${shadow(100, 74)}
      <ellipse cx="100" cy="82" rx="74" ry="36" fill="none" stroke="#3a2b20" stroke-width="22"/>
      <ellipse cx="100" cy="82" rx="74" ry="36" fill="none" stroke="#5a4232" stroke-width="16"/>
      <path d="M36 70a74 36 0 0 1 128 0" fill="none" stroke="#fff" stroke-width="2" opacity=".18" stroke-dasharray="4 4"/>
      <rect x="84" y="104" width="34" height="26" rx="4" fill="url(#gMetal)"/>
      <rect x="90" y="110" width="22" height="14" rx="2" fill="#5a4232"/>`,

    rope: `${shadow(100, 80)}
      <path d="M52 52C40 150 160 150 148 52" fill="none" stroke="#2a2d33" stroke-width="3"/>
      <rect x="42" y="20" width="18" height="44" rx="8" fill="url(#gBlack)" transform="rotate(-12 51 42)"/>
      <rect x="140" y="20" width="18" height="44" rx="8" fill="url(#gBlack)" transform="rotate(12 149 42)"/>
      <rect x="45" y="58" width="12" height="7" rx="2" fill="url(#gMetal)" transform="rotate(-12 51 61)"/>
      <rect x="143" y="58" width="12" height="7" rx="2" fill="url(#gMetal)" transform="rotate(12 149 61)"/>
      ${shine(46, 24, 4, 34, 2, 0.22)}`,

    bike: `${shadow(100, 84)}
      <circle cx="58" cy="96" r="30" fill="url(#gMetal)"/><circle cx="58" cy="96" r="22" fill="#c9d0d7"/><circle cx="58" cy="96" r="6" fill="#5f656e"/>
      <path d="M58 96L100 52h14M100 52l26 66M80 74h40" fill="none" stroke="url(#gBlack)" stroke-width="9" stroke-linecap="round"/>
      <path d="M30 126h140" stroke="#2a2d33" stroke-width="8" stroke-linecap="round"/>
      <path d="M126 118l-6 8M58 126v-0" stroke="#2a2d33" stroke-width="8"/>
      <path d="M60 46l-4 26" stroke="#2a2d33" stroke-width="7" stroke-linecap="round"/>
      <path d="M48 40h24" stroke="url(#gBlack)" stroke-width="9" stroke-linecap="round"/>
      <path d="M118 38l6 18" stroke="#2a2d33" stroke-width="7"/><rect x="108" y="30" width="34" height="11" rx="5" fill="url(#gBlack)"/>
      <circle cx="100" cy="88" r="6" fill="url(#gAccent)"/>`,

    tread: `${shadow(100, 90, 128)}
      <path d="M14 104l30-34h142l-28 34z" fill="#2a2d33"/>
      <path d="M26 100l24-26h124l-22 26z" fill="#3e434b"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${54 + i * 20} 76l-${20 - i * 0} 22" stroke="#4d535c" stroke-width="1.5"/>`).join("")}
      <path d="M14 104h144v10H14z" fill="#1b1e22"/><path d="M158 104l28-34v10l-28 34z" fill="#111316"/>
      <rect x="30" y="104" width="40" height="5" rx="2" fill="url(#gAccent)"/>
      <rect x="120" y="70" width="30" height="5" rx="2" fill="#7cd4ff" opacity=".8"/>`,

    row: `${shadow(100, 92)}
      <path d="M22 112h150" stroke="url(#gMetal)" stroke-width="8" stroke-linecap="round"/>
      <path d="M60 112v14M150 112v14" stroke="#2a2d33" stroke-width="6"/>
      <circle cx="40" cy="84" r="28" fill="url(#gBlack)"/><circle cx="40" cy="84" r="20" fill="#2a2d33"/>
      ${[0, 45, 90, 135].map((a) => `<path d="M40 84l${(16 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(16 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" stroke="#5f656e" stroke-width="3"/>`).join("")}
      <path d="M58 64l20-26" stroke="#2a2d33" stroke-width="6" stroke-linecap="round"/><rect x="70" y="26" width="26" height="18" rx="3" fill="#1b1e22"/><rect x="73" y="29" width="20" height="12" rx="1" fill="#7cd4ff" opacity=".8"/>
      <rect x="112" y="96" width="30" height="12" rx="5" fill="url(#gBlack)"/>
      <rect x="64" y="100" width="20" height="8" rx="3" fill="url(#gAccent)"/>`,

    watch: `${shadow(100, 42)}
      <path d="M80 18h40l-4 34H84zM84 98h32l4 34H80z" fill="url(#gBlack)"/>
      <rect x="66" y="44" width="68" height="62" rx="18" fill="url(#gMetal)"/>
      <rect x="71" y="49" width="58" height="52" rx="14" fill="#101215"/>
      <text x="100" y="74" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="15" fill="#fff">8,412</text>
      <path d="M80 86h8l4-6 5 12 4-8h19" fill="none" stroke="#ff5a2b" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="134" y="66" width="5" height="16" rx="2" fill="#8a939d"/>`,

    gun: `${shadow(100, 60)}
      <path d="M44 40h88a20 20 0 0 1 0 40H44a20 20 0 0 1 0-40z" fill="url(#gBlack)"/>
      <path d="M86 78h28l-6 52H92z" fill="url(#gBlack)"/>
      <rect x="148" y="48" width="18" height="24" rx="4" fill="#3e434b"/>
      <circle cx="176" cy="60" r="14" fill="url(#gAccent)"/>
      <circle cx="58" cy="60" r="7" fill="#2f9e5b" opacity=".9"/>
      ${shine(48, 44, 96, 5, 2.5, 0.16)}${shine(92, 84, 5, 40, 2, 0.12)}`,

    roller: `${shadow(100, 86)}
      <rect x="26" y="52" width="148" height="64" rx="0" fill="url(#gAccent)"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${36 + i * 22}" y="${i % 2 ? 60 : 70}" width="14" height="${i % 2 ? 48 : 28}" rx="3" fill="#b8320f" opacity=".45"/>`).join("")}
      <ellipse cx="26" cy="84" rx="12" ry="32" fill="#c73a14"/><ellipse cx="26" cy="84" rx="5" ry="14" fill="#2a2d33"/>
      <ellipse cx="174" cy="84" rx="12" ry="32" fill="#ff8a5c"/>
      ${shine(30, 58, 140, 6, 3, 0.25)}`,

    boot: `${shadow(86, 46)}
      <clipPath id="legClip"><path d="M48 12H100C101 38 97 52 95 62C101 80 99 96 91 108L92 116C112 117 124 123 124 132H62L64 108C55 92 53 76 57 62C52 48 48 34 48 12Z"/></clipPath>
      <path d="M48 12H100C101 38 97 52 95 62C101 80 99 96 91 108L92 116C112 117 124 123 124 132H62L64 108C55 92 53 76 57 62C52 48 48 34 48 12Z" fill="url(#gBlack)"/>
      <g clip-path="url(#legClip)">${[28, 44, 60, 76, 92].map((y) => `<path d="M40 ${y}h70" stroke="#6b717a" stroke-width="2.5"/>`).join("")}
        <rect x="54" y="12" width="7" height="100" fill="#fff" opacity=".12"/></g>
      <path d="M48 16h52" stroke="url(#gAccent)" stroke-width="5"/>
      <path d="M100 26c22 0 24 26 46 28" fill="none" stroke="#3e434b" stroke-width="4"/>
      <rect x="134" y="50" width="38" height="66" rx="9" fill="url(#gMetal)"/><rect x="141" y="59" width="24" height="17" rx="3" fill="#101215"/>
      <circle cx="153" cy="96" r="8" fill="url(#gAccent)"/>`,

    vplate: `${shadow(100, 90, 128)}
      <path d="M18 100l20-36h124l20 36z" fill="url(#gBlack)"/>
      <path d="M18 100h164v14H18z" fill="#15171a"/>
      <path d="M44 72h112l10 20H34z" fill="#3e434b"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${52 + i * 16} 74l-4 16" stroke="#4d535c" stroke-width="1.5"/>`).join("")}
      <rect x="84" y="102" width="32" height="8" rx="2" fill="#7cd4ff" opacity=".85"/>
      <path d="M40 66C30 30 60 26 60 46M160 66c10-36-20-40-20-20" fill="none" stroke="#e8421a" stroke-width="4" stroke-linecap="round"/>`,

    ball: `${shadow(70, 34)}${shadow(140, 40)}
      <circle cx="70" cy="104" r="28" fill="url(#gAccent)"/>${shine(56, 86, 10, 10, 5, 0.3)}
      <path d="M118 92a20 20 0 1 1 0 34 20 20 0 1 1 0-34" fill="url(#gBlue)"/>
      <circle cx="122" cy="108" r="20" fill="url(#gBlue)"/><circle cx="158" cy="108" r="20" fill="url(#gBlue)"/>
      <rect x="122" y="96" width="36" height="24" fill="url(#gBlue)"/>${shine(112, 94, 10, 8, 4, 0.3)}`,

    gymball: `${shadow(100, 58)}
      <circle cx="100" cy="76" r="58" fill="url(#gBlue)"/>
      <path d="M48 64c30 14 74 14 104 0" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/>
      <ellipse cx="78" cy="48" rx="20" ry="12" fill="#fff" opacity=".28" transform="rotate(-28 78 48)"/>`,

    mat: `${shadow(100, 86, 132)}
      <path d="M58 104h124l-14 24H44z" fill="url(#gTeal)"/>
      <rect x="18" y="60" width="96" height="44" rx="0" fill="url(#gTeal)"/>
      <ellipse cx="18" cy="82" rx="10" ry="22" fill="#2e8f86"/>
      <ellipse cx="114" cy="82" rx="10" ry="22" fill="#4fb3a8"/>
      <path d="M114 82m-6 0a6 13 0 1 0 12 0a6 13 0 1 0-12 0" fill="none" stroke="#2e8f86" stroke-width="2"/>
      <rect x="44" y="56" width="10" height="52" rx="2" fill="#1b1e22" opacity=".85"/><rect x="80" y="56" width="10" height="52" rx="2" fill="#1b1e22" opacity=".85"/>
      ${shine(22, 64, 88, 5, 2.5, 0.25)}`,

    block: `${shadow(100, 70)}
      <path d="M36 56l52-22 76 20-52 24z" fill="#b8a6f7"/>
      <path d="M36 56v52l76 24V78z" fill="url(#gPurple)"/>
      <path d="M112 78l52-24v52l-52 26z" fill="#5a3bc4"/>
      <path d="M140 66c18 30 18 50 0 62" fill="none" stroke="#e7dcc8" stroke-width="7"/>
      <rect x="134" y="98" width="14" height="10" rx="2" fill="url(#gMetal)"/>`,

    wheel: `${shadow(100, 80)}
      <rect x="18" y="68" width="164" height="12" rx="6" fill="url(#gMetal)"/>
      <rect x="14" y="64" width="40" height="20" rx="10" fill="url(#gBlack)"/><rect x="146" y="64" width="40" height="20" rx="10" fill="url(#gBlack)"/>
      <circle cx="100" cy="74" r="50" fill="url(#gBlack)"/><circle cx="100" cy="74" r="36" fill="#3e434b"/>
      <circle cx="100" cy="74" r="14" fill="url(#gAccent)"/>
      <path d="M58 52a50 50 0 0 1 30-26" fill="none" stroke="#fff" stroke-width="4" opacity=".18" stroke-linecap="round"/>`,

    tub: tub("url(#gBlack)", "url(#gAccent)", "#1b1e22"),
    jar: tub("#f3f4f6", "url(#gBlue)", "#d7dbe0"),

    bottle: `${shadow(100, 36)}
      <rect x="74" y="16" width="52" height="22" rx="6" fill="url(#gBlack)"/>
      <rect x="92" y="8" width="16" height="10" rx="3" fill="#2a2d33"/>
      <path d="M72 38h56l-4 90a6 6 0 0 1-6 6H82a6 6 0 0 1-6-6z" fill="#cfe6ff" opacity=".75"/>
      <path d="M75 84h50l-1 44a6 6 0 0 1-6 6H82a6 6 0 0 1-6-6z" fill="#e9d9c2"/>
      <circle cx="100" cy="74" r="12" fill="none" stroke="url(#gMetal)" stroke-width="3"/>
      ${[52, 62, 72].map((y) => `<path d="M118 ${y}h6" stroke="#6b8fb3" stroke-width="2"/>`).join("")}
      ${shine(80, 42, 5, 84, 2, 0.5)}`,

    drop: `${shadow(100, 70)}
      <g transform="rotate(-14 70 80)"><rect x="54" y="28" width="30" height="100" rx="4" fill="#f5b400"/><rect x="54" y="28" width="30" height="10" fill="#d99c00"/><rect x="60" y="60" width="18" height="30" rx="2" fill="#fff" opacity=".8"/></g>
      <g><rect x="86" y="24" width="30" height="104" rx="4" fill="url(#gAccent)"/><rect x="86" y="24" width="30" height="10" fill="#b8320f"/><rect x="92" y="58" width="18" height="30" rx="2" fill="#fff" opacity=".8"/></g>
      <g transform="rotate(14 132 80)"><rect x="118" y="28" width="30" height="100" rx="4" fill="url(#gBlue)"/><rect x="118" y="28" width="30" height="10" fill="#164aa8"/><rect x="124" y="60" width="18" height="30" rx="2" fill="#fff" opacity=".8"/></g>`,

    bag: `${shadow(100, 86)}
      <path d="M70 52c0-26 60-26 60 0" fill="none" stroke="#1b1e22" stroke-width="8"/>
      <rect x="18" y="50" width="164" height="76" rx="34" fill="url(#gBlack)"/>
      <path d="M40 54v68M160 54v68" stroke="#4d535c" stroke-width="2"/>
      <rect x="132" y="80" width="40" height="30" rx="6" fill="#3e434b"/>
      <path d="M52 56h96" stroke="url(#gMetal)" stroke-width="3"/>
      <rect x="86" y="92" width="28" height="7" rx="3" fill="url(#gAccent)"/>
      ${shine(30, 58, 140, 6, 3, 0.14)}`,

    glove: `${shadow(82, 50)}${shadow(150, 32)}
      <path d="M46 132V96L36 74V42a7 7 0 0 1 14 0v20V30a7 7 0 0 1 14 0v32V26a7 7 0 0 1 14 0v36V32a7 7 0 0 1 14 0v46l10-10a8 8 0 0 1 12 10l-22 28v26z" fill="url(#gBlack)"/>
      <rect x="44" y="104" width="62" height="16" rx="3" fill="url(#gAccent)"/>
      <path d="M36 42h14M50 30h14M64 26h14M78 32h14" stroke="#1b1e22" stroke-width="7" stroke-linecap="round"/>
      <circle cx="150" cy="108" r="24" fill="#1f5fd6"/><circle cx="150" cy="108" r="10" fill="#164aa8"/><circle cx="150" cy="108" r="4" fill="#0e2f6b"/>
      <path d="M150 84v-0" stroke="#fff"/><rect x="142" y="80" width="22" height="8" rx="2" fill="#e7dcc8"/>`,

    buds: `${shadow(100, 80)}
      <rect x="66" y="78" width="68" height="50" rx="22" fill="url(#gBlack)"/>
      <path d="M66 100h68" stroke="#5f656e" stroke-width="2"/><circle cx="100" cy="114" r="3" fill="#2f9e5b"/>
      <g><path d="M40 30c-18 4-22 30-6 40" fill="none" stroke="url(#gBlack)" stroke-width="7" stroke-linecap="round"/><circle cx="46" cy="56" r="16" fill="url(#gBlack)"/><circle cx="50" cy="56" r="7" fill="url(#gAccent)"/></g>
      <g><path d="M160 30c18 4 22 30 6 40" fill="none" stroke="url(#gBlack)" stroke-width="7" stroke-linecap="round"/><circle cx="154" cy="56" r="16" fill="url(#gBlack)"/><circle cx="150" cy="56" r="7" fill="url(#gAccent)"/></g>`,

    scale: `${shadow(100, 80)}
      <path d="M26 104l18-40h112l18 40z" fill="#f3f4f6" stroke="#d7dbe0" stroke-width="2"/>
      <path d="M26 104h148v14H26z" fill="#d7dbe0"/>
      <path d="M52 70h96l12 26H40z" fill="url(#gMetal)"/>
      <rect x="78" y="106" width="44" height="9" rx="2" fill="#101215"/>
      <text x="100" y="114" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="8" fill="#7cd4ff">250 g</text>
      <ellipse cx="100" cy="66" rx="26" ry="8" fill="#e8421a"/><ellipse cx="100" cy="62" rx="22" ry="12" fill="#ff7a45"/>
      <path d="M100 50v-6" stroke="#2f9e5b" stroke-width="3" stroke-linecap="round"/>`,
  };
})();
