// Generische Kreislauf-Diagramme (SVG) für die Auflösung bestimmter F4-Fälle.
// Ein Diagramm pro Typ, wird anhand von fall.diagramm_typ ausgewählt.

const DIAGRAMME = {
  angstkreislauf: () => `
<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-ak" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#7B4FA0"/>
    </marker>
  </defs>
  <line x1="160" x2="160" y1="70" y2="110" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-ak)"/>
  <line x1="225" x2="195" y1="135" y2="170" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-ak)"/>
  <line x1="195" x2="125" y1="230" y2="230" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-ak)"/>
  <line x1="95" x2="125" y1="170" y2="135" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-ak)"/>
  <line x1="95" x2="160" y1="170" y2="110" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-ak)"/>

  <circle cx="160" cy="48" r="42" fill="#D6E8F4"/>
  <text x="160" y="44" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Auslöser /</text>
  <text x="160" y="58" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Reiz</text>

  <circle cx="248" cy="155" r="42" fill="#F4D6E0"/>
  <text x="248" y="151" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Angstvolle</text>
  <text x="248" y="165" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Bewertung</text>

  <circle cx="195" cy="250" r="42" fill="#FFF3C4"/>
  <text x="195" y="246" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Körperliche</text>
  <text x="195" y="260" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Symptome</text>

  <circle cx="125" cy="250" r="42" fill="#F5C9B8"/>
  <text x="125" y="246" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Verstärkte</text>
  <text x="125" y="260" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Angst</text>

  <circle cx="72" cy="155" r="42" fill="#C8E6D4"/>
  <text x="72" y="151" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Vermeidung /</text>
  <text x="72" y="165" text-anchor="middle" font-size="11" font-family="Nunito" fill="#3D2A4F">Flucht</text>
</svg>`,

  zwangskreislauf: () => `
<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-zk" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#7B4FA0"/>
    </marker>
  </defs>
  <line x1="70" x2="155" y1="55" y2="55" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-zk)"/>
  <line x1="240" x2="240" y1="80" y2="125" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-zk)"/>
  <line x1="220" x2="100" y1="180" y2="180" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-zk)"/>
  <line x1="70" x2="70" y1="155" y2="80" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-zk)"/>

  <circle cx="40" cy="55" r="38" fill="#D6E8F4"/>
  <text x="40" y="51" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Zwangs-</text>
  <text x="40" y="63" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">gedanke</text>

  <circle cx="240" cy="55" r="38" fill="#F4D6E0"/>
  <text x="240" y="51" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Anspannung /</text>
  <text x="240" y="63" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Angst</text>

  <circle cx="240" cy="180" r="38" fill="#FFF3C4"/>
  <text x="240" y="176" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Zwangs-</text>
  <text x="240" y="188" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">handlung</text>

  <circle cx="40" cy="180" r="38" fill="#C8E6D4"/>
  <text x="40" y="176" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Kurzfristige</text>
  <text x="40" y="188" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Erleichterung</text>
</svg>`,

  belastung: () => `
<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-bl" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#7B4FA0"/>
    </marker>
  </defs>
  <line x1="78" x2="148" y1="60" y2="60" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-bl)"/>
  <line x1="232" x2="232" y1="60" y2="60" stroke="transparent"/>
  <line x1="160" x2="230" y1="60" y2="60" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-bl)"/>
  <line x1="190" x2="120" y1="125" y2="160" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-bl)"/>

  <circle cx="40" cy="60" r="38" fill="#F5C9B8"/>
  <text x="40" y="56" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Trauma /</text>
  <text x="40" y="68" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Belastung</text>

  <circle cx="155" cy="60" r="38" fill="#D6E8F4"/>
  <text x="155" y="56" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Intrusionen /</text>
  <text x="155" y="68" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Übererregung</text>

  <circle cx="270" cy="60" r="38" fill="#C8E6D4"/>
  <text x="270" y="56" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Vermeidung</text>
  <text x="270" y="68" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">von Reizen</text>

  <circle cx="120" cy="170" r="38" fill="#FFF3C4"/>
  <text x="120" y="166" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Aufrecht-</text>
  <text x="120" y="178" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">erhaltung</text>
</svg>`,

  somatisierung: () => `
<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow-sm" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#7B4FA0"/>
    </marker>
  </defs>
  <line x1="160" x2="160" y1="80" y2="118" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-sm)"/>
  <line x1="200" x2="240" y1="160" y2="160" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-sm)"/>
  <line x1="240" x2="160" y1="200" y2="225" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-sm)"/>
  <line x1="120" x2="160" y1="200" y2="160" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-sm)"/>
  <line x1="80" x2="120" y1="160" y2="160" stroke="#9B6FC0" stroke-width="2" stroke-dasharray="5,5" marker-end="url(#arrow-sm)"/>

  <circle cx="160" cy="48" r="38" fill="#D6E8F4"/>
  <text x="160" y="44" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Innere</text>
  <text x="160" y="56" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Anspannung</text>

  <circle cx="80" cy="160" r="38" fill="#F5C9B8"/>
  <text x="80" y="156" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Körperliches</text>
  <text x="80" y="168" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Symptom</text>

  <circle cx="160" cy="225" r="38" fill="#FFF3C4"/>
  <text x="160" y="221" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Angst um</text>
  <text x="160" y="233" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Gesundheit</text>

  <circle cx="240" cy="160" r="38" fill="#C8E6D4"/>
  <text x="240" y="156" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Arztbesuche /</text>
  <text x="240" y="168" text-anchor="middle" font-size="10" font-family="Nunito" fill="#3D2A4F">Kontrolle</text>
</svg>`
};

function renderDiagramm(typ) {
  const fn = DIAGRAMME[typ];
  return fn ? fn() : "";
}
