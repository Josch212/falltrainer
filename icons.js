// ===== SVG ICON SYSTEM =====
// Alle Icons als inline-SVG im App-Farbschema
var APP_ICONS = (function() {
  "use strict";
  var P = "#7B4FA0"; // primary
  var PL = "#9B6FC0"; // primary-light
  var PK = "#F4D6E0"; // pink
  var MN = "#C8E6D4"; // mint
  var CR = "#F5C9B8"; // coral
  var YL = "#FFF3C4"; // yellow
  var TX = "#3D2A4F"; // text

  function sv(w, h, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%">' + inner + '</svg>';
  }

  var icons = {};

  // ===== STANDARD AVATARE =====
  icons.default = sv(40,40,
    '<circle cx="20" cy="20" r="18" fill="' + PL + '" opacity="0.15"/>' +
    '<path d="M20 32 C20 32 20 14 20 14" stroke="' + P + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M20 14 C16 10 12 14 16 18 M20 14 C24 10 28 14 24 18" stroke="' + P + '" stroke-width="2" fill="' + MN + '" stroke-linecap="round"/>' +
    '<ellipse cx="20" cy="33" rx="6" ry="2" fill="' + P + '" opacity="0.15"/>'
  );

  icons.brain = sv(40,40,
    '<path d="M20 8 C14 8 10 12 10 16 C8 17 7 20 8 23 C7 25 8 28 10 29 C11 32 14 34 18 34 C19 34 20 33 20 33 C20 33 21 34 22 34 C26 34 29 32 30 29 C32 28 33 25 32 23 C33 20 32 17 30 16 C30 12 26 8 20 8Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.8"/>' +
    '<path d="M20 12 L20 32 M14 16 Q17 20 14 24 M26 16 Q23 20 26 24" stroke="' + P + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
  );

  icons.lotus = sv(40,40,
    '<ellipse cx="20" cy="30" rx="14" ry="4" fill="' + PL + '" opacity="0.12"/>' +
    '<path d="M20 28 C20 28 14 22 14 16 C14 10 20 8 20 8 C20 8 26 10 26 16 C26 22 20 28 20 28Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M20 28 C20 28 8 24 8 18 C8 14 12 12 14 14" fill="' + CR + '" opacity="0.5" stroke="' + P + '" stroke-width="1"/>' +
    '<path d="M20 28 C20 28 32 24 32 18 C32 14 28 12 26 14" fill="' + CR + '" opacity="0.5" stroke="' + P + '" stroke-width="1"/>' +
    '<circle cx="20" cy="18" r="2.5" fill="' + P + '" opacity="0.3"/>'
  );

  icons.yin = sv(40,40,
    '<circle cx="20" cy="20" r="16" fill="none" stroke="' + P + '" stroke-width="1.8"/>' +
    '<path d="M20 4 A16 16 0 0 1 20 36 A8 8 0 0 0 20 20 A8 8 0 0 1 20 4Z" fill="' + P + '"/>' +
    '<circle cx="20" cy="12" r="2.5" fill="' + PK + '"/>' +
    '<circle cx="20" cy="28" r="2.5" fill="' + P + '"/>'
  );

  icons.meditation = sv(40,40,
    '<circle cx="20" cy="11" r="5" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M12 36 Q12 24 20 22 Q28 24 28 36" fill="' + PL + '" opacity="0.3" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M8 30 Q12 26 16 28 M32 30 Q28 26 24 28" stroke="' + P + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>'
  );

  icons.couch = sv(40,40,
    '<rect x="6" y="18" rx="3" width="28" height="10" fill="' + PL + '" opacity="0.25" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M6 18 Q6 14 10 14 L30 14 Q34 14 34 18" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<rect x="6" y="16" rx="2" width="6" height="12" fill="' + CR + '" stroke="' + P + '" stroke-width="1.2"/>' +
    '<line x1="10" y1="28" x2="10" y2="33" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="30" y1="28" x2="30" y2="33" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>'
  );

  icons.eye = sv(40,40,
    '<path d="M4 20 Q20 8 36 20 Q20 32 4 20Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="7" fill="' + PL + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="3.5" fill="' + P + '"/>' +
    '<circle cx="18" cy="18" r="1.5" fill="#fff" opacity="0.7"/>'
  );

  icons.butterfly = sv(40,40,
    '<path d="M20 12 Q10 6 6 14 Q4 22 12 26 Q16 28 20 24" fill="' + PK + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<path d="M20 12 Q30 6 34 14 Q36 22 28 26 Q24 28 20 24" fill="' + MN + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<line x1="20" y1="10" x2="20" y2="34" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="12" cy="16" r="2" fill="' + P + '" opacity="0.3"/>' +
    '<circle cx="28" cy="16" r="2" fill="' + P + '" opacity="0.3"/>'
  );

  icons.mirror = sv(40,40,
    '<ellipse cx="20" cy="16" rx="11" ry="13" fill="' + PL + '" opacity="0.12" stroke="' + P + '" stroke-width="1.8"/>' +
    '<ellipse cx="20" cy="16" rx="8" ry="10" fill="' + PK + '" opacity="0.4"/>' +
    '<rect x="18" y="28" rx="1" width="4" height="6" fill="' + P + '"/>' +
    '<rect x="14" y="33" rx="1" width="12" height="3" fill="' + P + '" opacity="0.6"/>'
  );

  icons.book = sv(40,40,
    '<path d="M8 8 L20 10 L32 8 L32 30 L20 32 L8 30Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<line x1="20" y1="10" x2="20" y2="32" stroke="' + P + '" stroke-width="1.5"/>' +
    '<line x1="12" y1="14" x2="18" y2="15" stroke="' + P + '" stroke-width="1" opacity="0.4"/>' +
    '<line x1="12" y1="18" x2="18" y2="19" stroke="' + P + '" stroke-width="1" opacity="0.4"/>' +
    '<line x1="22" y1="15" x2="28" y2="14" stroke="' + P + '" stroke-width="1" opacity="0.4"/>' +
    '<line x1="22" y1="19" x2="28" y2="18" stroke="' + P + '" stroke-width="1" opacity="0.4"/>'
  );

  icons.crystal = sv(40,40,
    '<circle cx="20" cy="18" r="12" fill="' + PL + '" opacity="0.1" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="18" r="8" fill="' + PK + '" opacity="0.3" stroke="' + P + '" stroke-width="1"/>' +
    '<path d="M16 18 L20 10 L24 18 L20 26Z" fill="' + PL + '" opacity="0.4" stroke="' + P + '" stroke-width="1"/>' +
    '<path d="M14 32 Q16 28 20 30 Q24 28 26 32" stroke="' + P + '" stroke-width="2" fill="none" stroke-linecap="round"/>'
  );

  icons.tree = sv(40,40,
    '<rect x="18" y="24" width="4" height="10" rx="1" fill="' + CR + '" stroke="' + P + '" stroke-width="1"/>' +
    '<circle cx="20" cy="16" r="10" fill="' + MN + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="15" cy="19" r="5" fill="' + MN + '" stroke="' + P + '" stroke-width="1"/>' +
    '<circle cx="25" cy="19" r="5" fill="' + MN + '" stroke="' + P + '" stroke-width="1"/>'
  );

  icons.star = sv(40,40,
    '<polygon points="20,4 24,15 36,15 27,22 30,34 20,27 10,34 13,22 4,15 16,15" fill="' + YL + '" stroke="' + P + '" stroke-width="1.5" stroke-linejoin="round"/>'
  );

  icons.heart = sv(40,40,
    '<path d="M20 34 C20 34 4 24 4 14 C4 8 10 4 16 8 L20 12 L24 8 C30 4 36 8 36 14 C36 24 20 34 20 34Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>'
  );

  icons.moon = sv(40,40,
    '<path d="M24 6 A14 14 0 1 0 24 34 A10 10 0 0 1 24 6Z" fill="' + YL + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="28" cy="10" r="1" fill="' + P + '" opacity="0.3"/>' +
    '<circle cx="32" cy="16" r="1.5" fill="' + P + '" opacity="0.2"/>'
  );

  icons.sun = sv(40,40,
    '<circle cx="20" cy="20" r="8" fill="' + YL + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<line x1="20" y1="4" x2="20" y2="9" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="20" y1="31" x2="20" y2="36" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="4" y1="20" x2="9" y2="20" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="31" y1="20" x2="36" y2="20" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="8" y1="8" x2="12" y2="12" stroke="' + P + '" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="28" y1="28" x2="32" y2="32" stroke="' + P + '" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="32" y1="8" x2="28" y2="12" stroke="' + P + '" stroke-width="1.5" stroke-linecap="round"/>' +
    '<line x1="12" y1="28" x2="8" y2="32" stroke="' + P + '" stroke-width="1.5" stroke-linecap="round"/>'
  );

  // ===== ACHIEVEMENT AVATARE =====
  icons.av_first = sv(40,40, // Küken
    '<ellipse cx="20" cy="24" rx="10" ry="10" fill="' + YL + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="16" r="7" fill="' + YL + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="17" cy="15" r="1.5" fill="' + TX + '"/><circle cx="23" cy="15" r="1.5" fill="' + TX + '"/>' +
    '<polygon points="20,18 18,20 22,20" fill="' + CR + '"/>' +
    '<path d="M16 10 Q20 4 24 10" stroke="' + P + '" stroke-width="1.5" fill="none"/>'
  );

  icons.av_ten = sv(40,40, // Stethoskop
    '<circle cx="20" cy="10" r="6" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M14 14 L14 24 Q14 32 20 32 Q26 32 26 24 L26 14" stroke="' + P + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="20" cy="32" r="4" fill="' + MN + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="32" r="1.5" fill="' + P + '"/>'
  );

  icons.av_half = sv(40,40, // Fuchs
    '<path d="M8 14 L14 6 L18 16Z" fill="' + CR + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<path d="M32 14 L26 6 L22 16Z" fill="' + CR + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<ellipse cx="20" cy="22" rx="12" ry="10" fill="' + CR + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M14 26 Q20 34 26 26" fill="white" stroke="' + P + '" stroke-width="1"/>' +
    '<circle cx="16" cy="20" r="2" fill="' + TX + '"/><circle cx="24" cy="20" r="2" fill="' + TX + '"/>' +
    '<polygon points="20,23 18,25 22,25" fill="' + TX + '"/>'
  );

  icons.av_all = sv(40,40, // Krone
    '<path d="M6 28 L10 12 L16 20 L20 8 L24 20 L30 12 L34 28Z" fill="' + YL + '" stroke="' + P + '" stroke-width="1.8"/>' +
    '<rect x="6" y="28" rx="2" width="28" height="5" fill="' + P + '" opacity="0.3"/>' +
    '<circle cx="10" cy="12" r="2" fill="' + P + '"/><circle cx="20" cy="8" r="2" fill="' + P + '"/><circle cx="30" cy="12" r="2" fill="' + P + '"/>'
  );

  icons.av_perfect1 = sv(40,40, // Zielscheibe
    '<circle cx="20" cy="20" r="15" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="10" fill="white" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="5" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="2" fill="' + P + '"/>'
  );

  icons.av_perfect10 = sv(40,40, // Zauberhut
    '<path d="M10 32 L20 6 L30 32Z" fill="' + PL + '" stroke="' + P + '" stroke-width="1.8"/>' +
    '<ellipse cx="20" cy="32" rx="14" ry="4" fill="' + P + '"/>' +
    '<circle cx="22" cy="14" r="2" fill="' + YL + '"/><circle cx="17" cy="20" r="1.5" fill="' + YL + '"/><circle cx="24" cy="22" r="1" fill="' + YL + '"/>'
  );

  icons.av_explorer = sv(40,40, // Globus
    '<circle cx="20" cy="20" r="14" fill="' + MN + '" opacity="0.3" stroke="' + P + '" stroke-width="1.8"/>' +
    '<ellipse cx="20" cy="20" rx="6" ry="14" fill="none" stroke="' + P + '" stroke-width="1.2"/>' +
    '<line x1="6" y1="20" x2="34" y2="20" stroke="' + P + '" stroke-width="1.2"/>' +
    '<path d="M8 13 Q20 16 32 13" stroke="' + P + '" stroke-width="1" fill="none"/>' +
    '<path d="M8 27 Q20 24 32 27" stroke="' + P + '" stroke-width="1" fill="none"/>'
  );

  icons.av_f0 = sv(40,40, // Detektiv-Lupe
    '<circle cx="18" cy="18" r="10" fill="' + PK + '" opacity="0.3" stroke="' + P + '" stroke-width="2"/>' +
    '<line x1="25" y1="25" x2="34" y2="34" stroke="' + P + '" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="16" cy="16" r="2" fill="' + P + '"/><circle cx="22" cy="16" r="1" fill="' + P + '" opacity="0.5"/>'
  );

  icons.av_f1 = sv(40,40, // Cocktailglas
    '<polygon points="14,8 26,8 22,20 18,20" fill="' + PK + '" opacity="0.4" stroke="' + P + '" stroke-width="1.5"/>' +
    '<line x1="20" y1="20" x2="20" y2="30" stroke="' + P + '" stroke-width="2"/>' +
    '<line x1="14" y1="30" x2="26" y2="30" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<line x1="14" y1="8" x2="26" y2="8" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="22" cy="12" r="1.5" fill="' + P + '" opacity="0.4"/>'
  );

  icons.av_f2 = sv(40,40, // Auge mit Wellen
    '<path d="M4 20 Q20 8 36 20 Q20 32 4 20Z" fill="' + PL + '" opacity="0.15" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="6" fill="' + PK + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="3" fill="' + P + '"/>' +
    '<path d="M6 8 Q10 12 14 8 M26 8 Q30 12 34 8" stroke="' + PL + '" stroke-width="1.5" fill="none"/>'
  );

  icons.av_f3 = sv(40,40, // Sinuswelle
    '<path d="M4 20 Q10 6 16 20 Q22 34 28 20 Q34 6 40 20" stroke="' + P + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="10" cy="12" r="3" fill="' + YL + '" stroke="' + P + '" stroke-width="1"/>' +
    '<circle cx="28" cy="28" r="3" fill="' + PK + '" stroke="' + P + '" stroke-width="1"/>'
  );

  icons.av_f4 = sv(40,40, // Schild
    '<path d="M20 4 L34 10 L34 20 Q34 32 20 38 Q6 32 6 20 L6 10Z" fill="' + MN + '" stroke="' + P + '" stroke-width="1.8"/>' +
    '<path d="M16 20 L19 24 L26 16" stroke="' + P + '" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  );

  icons.av_f5 = sv(40,40, // Waage
    '<line x1="20" y1="6" x2="20" y2="34" stroke="' + P + '" stroke-width="2"/>' +
    '<line x1="6" y1="14" x2="34" y2="14" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M6 14 L10 24 Q12 28 6 28 L2 28 Q-2 28 2 24Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.2"/>' +
    '<path d="M34 14 L38 24 Q40 28 34 28 L30 28 Q28 28 30 24Z" fill="' + MN + '" stroke="' + P + '" stroke-width="1.2"/>' +
    '<polygon points="16,34 24,34 20,30" fill="' + P + '"/>'
  );

  icons.av_f6 = sv(40,40, // Masken
    '<ellipse cx="14" cy="16" rx="9" ry="10" fill="' + YL + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<path d="M9 20 Q14 24 19 20" stroke="' + P + '" stroke-width="1.3" fill="none"/>' +
    '<circle cx="11" cy="14" r="1.5" fill="' + TX + '"/><circle cx="17" cy="14" r="1.5" fill="' + TX + '"/>' +
    '<ellipse cx="26" cy="22" rx="9" ry="10" fill="' + PK + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<path d="M21 26 Q26 22 31 26" stroke="' + P + '" stroke-width="1.3" fill="none"/>' +
    '<circle cx="23" cy="20" r="1.5" fill="' + TX + '"/><circle cx="29" cy="20" r="1.5" fill="' + TX + '"/>'
  );

  icons.av_f7 = sv(40,40, // Lineal / Maßband
    '<rect x="8" y="6" rx="2" width="8" height="28" fill="' + YL + '" stroke="' + P + '" stroke-width="1.5"/>' +
    '<line x1="8" y1="12" x2="12" y2="12" stroke="' + P + '" stroke-width="1"/>' +
    '<line x1="8" y1="18" x2="14" y2="18" stroke="' + P + '" stroke-width="1.2"/>' +
    '<line x1="8" y1="24" x2="12" y2="24" stroke="' + P + '" stroke-width="1"/>' +
    '<line x1="8" y1="30" x2="14" y2="30" stroke="' + P + '" stroke-width="1.2"/>' +
    '<path d="M22 14 Q26 10 30 14 L32 24 Q28 28 24 24Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<circle cx="27" cy="18" r="2" fill="' + P + '" opacity="0.3"/>'
  );

  icons.av_f8 = sv(40,40, // DNA Helix
    '<path d="M14 6 Q26 14 14 20 Q26 26 14 34" stroke="' + P + '" stroke-width="2" fill="none"/>' +
    '<path d="M26 6 Q14 14 26 20 Q14 26 26 34" stroke="' + PL + '" stroke-width="2" fill="none"/>' +
    '<line x1="14" y1="13" x2="26" y2="13" stroke="' + P + '" stroke-width="1" opacity="0.4"/>' +
    '<line x1="14" y1="20" x2="26" y2="20" stroke="' + P + '" stroke-width="1" opacity="0.4"/>' +
    '<line x1="14" y1="27" x2="26" y2="27" stroke="' + P + '" stroke-width="1" opacity="0.4"/>'
  );

  icons.av_f9 = sv(40,40, // Blitz
    '<polygon points="22,4 12,20 18,20 14,36 30,16 22,16 28,4" fill="' + YL + '" stroke="' + P + '" stroke-width="1.8" stroke-linejoin="round"/>'
  );

  // ===== TAB-BAR ICONS =====
  icons.tab_home = sv(24,24,
    '<path d="M4 12 L12 4 L20 12 L20 20 L14 20 L14 15 L10 15 L10 20 L4 20Z" fill="' + P + '" opacity="0.2" stroke="' + P + '" stroke-width="1.5" stroke-linejoin="round"/>'
  );
  icons.tab_cases = sv(24,24,
    '<path d="M5 4 L5 20 L19 20 L19 8 L15 4Z" fill="' + PK + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<line x1="8" y1="10" x2="16" y2="10" stroke="' + P + '" stroke-width="1" opacity="0.5"/>' +
    '<line x1="8" y1="14" x2="14" y2="14" stroke="' + P + '" stroke-width="1" opacity="0.5"/>'
  );
  icons.tab_games = sv(24,24,
    '<rect x="3" y="6" rx="3" width="18" height="12" fill="' + PL + '" opacity="0.2" stroke="' + P + '" stroke-width="1.3"/>' +
    '<circle cx="8" cy="12" r="2" fill="' + P + '" opacity="0.4"/>' +
    '<circle cx="16" cy="10" r="1.5" fill="' + P + '"/><circle cx="16" cy="14" r="1.5" fill="' + P + '"/>'
  );
  icons.tab_visual = sv(24,24,
    '<circle cx="12" cy="10" r="6" fill="' + PK + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<path d="M12 10 L12 4 M12 10 L16 8" stroke="' + P + '" stroke-width="1.3" fill="none"/>' +
    '<line x1="4" y1="20" x2="20" y2="20" stroke="' + P + '" stroke-width="1.3"/>' +
    '<rect x="5" y="16" width="3" height="4" fill="' + MN + '" stroke="' + P + '" stroke-width="0.8"/>' +
    '<rect x="9" y="14" width="3" height="6" fill="' + PK + '" stroke="' + P + '" stroke-width="0.8"/>' +
    '<rect x="13" y="15" width="3" height="5" fill="' + YL + '" stroke="' + P + '" stroke-width="0.8"/>'
  );
  icons.tab_profile = sv(24,24,
    '<circle cx="12" cy="8" r="4" fill="' + PK + '" stroke="' + P + '" stroke-width="1.3"/>' +
    '<path d="M4 20 Q4 14 12 14 Q20 14 20 20" fill="' + PL + '" opacity="0.25" stroke="' + P + '" stroke-width="1.3"/>'
  );

  // ===== LOCK ICON =====
  icons.lock = sv(24,24,
    '<rect x="5" y="10" rx="2" width="14" height="10" fill="' + P + '" opacity="0.3" stroke="' + P + '" stroke-width="1.5"/>' +
    '<path d="M8 10 L8 7 Q8 3 12 3 Q16 3 16 7 L16 10" fill="none" stroke="' + P + '" stroke-width="1.5"/>' +
    '<circle cx="12" cy="15" r="1.5" fill="' + P + '"/>'
  );

  return icons;
})();
