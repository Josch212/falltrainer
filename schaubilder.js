// ===== SCHAUBILDER — Visuelle Konzepte =====
(function() {
  "use strict";

  // ===== DATEN =====
  var STRUKTUR_LEVELS = [
    {
      name: "Hohes Strukturniveau", sub: "Reife Abwehr", color: "#4F9D6E", colorLight: "#C8E6D4",
      desc: "Flexible, sozial verträgliche Mechanismen. Der Konflikt wird bewusster verarbeitet — Realitätsprüfung bleibt intakt.",
      items: [
        { name: "Verdrängung", kurz: "Bedrohliches wird ins Unbewusste geschoben", icon: "🫣" },
        { name: "Sublimierung", kurz: "Triebe fließen in sozial akzeptierte Kanäle (Sport, Kunst)", icon: "🎨" },
        { name: "Intellektualisierung", kurz: "Distanz durch theoretisches Betrachten", icon: "🎓" },
        { name: "Rationalisierung", kurz: "Logische Scheinerklärung für emotionale Entscheidungen", icon: "🧮" },
        { name: "Humor", kurz: "Konflikte werden durch Witz entschärft", icon: "😄" }
      ]
    },
    {
      name: "Mittleres Strukturniveau", sub: "Neurotische Abwehr", color: "#D9A23B", colorLight: "#FFF3C4",
      desc: "Der Konflikt wird teilweise verschoben oder umgewandelt. Die Realitätsprüfung ist eingeschränkt, aber vorhanden.",
      items: [
        { name: "Verschiebung", kurz: "Wut wandert auf sichereres Ziel (Chef → Hund)", icon: "➡️" },
        { name: "Reaktionsbildung", kurz: "Gefühle werden ins Gegenteil verkehrt", icon: "🔄" },
        { name: "Konversion", kurz: "Seelischer Konflikt → körperliches Symptom", icon: "🫀" },
        { name: "Regression", kurz: "Rückfall in kindliche Verhaltensmuster", icon: "👶" },
        { name: "Ungeschehen machen", kurz: "Magische Rituale gegen Angst", icon: "🔮" },
        { name: "Entwertung", kurz: "Andere abwerten um sich selbst zu schützen", icon: "👎" },
        { name: "Idealisierung", kurz: "Nur das Gute sehen — Schattenseiten ausblenden", icon: "✨" }
      ]
    },
    {
      name: "Niedriges Strukturniveau", sub: "Primitive Abwehr", color: "#D8617A", colorLight: "#F4D6E0",
      desc: "Archaische Mechanismen — die Grenze zwischen Selbst und Objekt verschwimmt. Realitätsprüfung stark beeinträchtigt.",
      items: [
        { name: "Spaltung", kurz: "Alles ist nur gut ODER nur böse — kein Dazwischen", icon: "⚔️" },
        { name: "Projektion", kurz: "Eigenes wird dem anderen zugeschrieben", icon: "🪞" },
        { name: "Projektive Identifikation", kurz: "Der andere MUSS so sein wie ich es brauche", icon: "🎯" },
        { name: "Verleugnung", kurz: "Realität wird emotional nicht wahrgenommen", icon: "🙈" },
        { name: "Autoaggression", kurz: "Aggression richtet sich gegen das eigene Selbst", icon: "💔" }
      ]
    }
  ];

  var BEZIEHUNGEN = [
    { von: "Spaltung", zu: "Idealisierung", erkl: "Spaltung erzeugt ein rein gutes Teilobjekt — das wird idealisiert." },
    { von: "Spaltung", zu: "Entwertung", erkl: "Das böse Teilobjekt der Spaltung wird entwertet." },
    { von: "Projektion", zu: "Projektive Identifikation", erkl: "Projektion + Kontrolle: der andere soll die projizierten Anteile auch wirklich leben." },
    { von: "Verdrängung", zu: "Konversion", erkl: "Was verdrängt wurde, sucht sich einen körperlichen Ausdruck." },
    { von: "Verdrängung", zu: "Verschiebung", erkl: "Verdrängtes taucht an anderer Stelle wieder auf — verschoben auf ein sichereres Ziel." },
    { von: "Reaktionsbildung", zu: "Ungeschehen machen", erkl: "Beide kehren Impulse um — Reaktionsbildung dauerhaft, Ungeschehen machen durch Rituale." },
    { von: "Autoaggression", zu: "Regression", erkl: "Selbstverletzung kann mit Rückfall in kindliches Hilflosigkeitserleben einhergehen." },
    { von: "Intellektualisierung", zu: "Rationalisierung", erkl: "Beide schaffen Distanz durch Denken — Intellektualisierung abstrahiert, Rationalisierung rechtfertigt." }
  ];

  var STOERUNG_MAP = [
    { stoerung: "Borderline-PS", code: "F60.31", farbe: "#C9A6DE", mechanismen: ["Spaltung", "Projektion", "Projektive Identifikation", "Autoaggression", "Idealisierung", "Entwertung"] },
    { stoerung: "Zwangsstörung", code: "F42", farbe: "#B6D4ED", mechanismen: ["Reaktionsbildung", "Ungeschehen machen", "Intellektualisierung", "Rationalisierung"] },
    { stoerung: "Depression", code: "F32/F33", farbe: "#B8B0BE", mechanismen: ["Autoaggression", "Regression", "Verdrängung", "Verleugnung"] },
    { stoerung: "Phobien / Angst", code: "F40/F41", farbe: "#B7E0C8", mechanismen: ["Verschiebung", "Projektion", "Vermeidung"] },
    { stoerung: "Narzisstische PS", code: "F60.8", farbe: "#E8C77E", mechanismen: ["Idealisierung", "Entwertung", "Projektion", "Spaltung"] },
    { stoerung: "Dissoziation / PTBS", code: "F44/F43.1", farbe: "#9FDDD6", mechanismen: ["Dissoziation", "Verleugnung", "Depersonalisierung", "Derealisierung"] },
    { stoerung: "Konversionsstörung", code: "F44", farbe: "#F5C9B8", mechanismen: ["Konversion", "Verdrängung"] },
    { stoerung: "Schizophrenie", code: "F20", farbe: "#F2BFD6", mechanismen: ["Projektion", "Verleugnung", "Depersonalisierung", "Derealisierung"] }
  ];

  var KREISLAUF_STEPS = [
    { label: "Unbewusster Konflikt", icon: "💭", desc: "Ein innerer Widerspruch zwischen Es-Impulsen und Über-Ich-Normen entsteht." },
    { label: "Angst / Spannung", icon: "⚡", desc: "Der Konflikt erzeugt Angst — das Ich muss reagieren, um die Psyche zu schützen." },
    { label: "Abwehr aktiviert", icon: "🛡️", desc: "Ein Abwehrmechanismus wird unbewusst eingesetzt — der Konflikt wird transformiert." },
    { label: "Symptom / Verhalten", icon: "🎭", desc: "Die Abwehr zeigt sich als Symptom, Verhaltensauffälligkeit oder Charakterzug." },
    { label: "Kurzzeitige Entlastung", icon: "😌", desc: "Die Angst sinkt — aber der Konflikt bleibt unbewusst bestehen." },
    { label: "Konflikt persistiert", icon: "🔁", desc: "Der ungelöste Konflikt erzeugt erneut Spannung — der Kreislauf beginnt von vorn." }
  ];

  // ===== DOM =====
  var visualMenu = document.getElementById("visualMenu");
  var visualDetail = document.getElementById("visualDetail");
  var visualDetailTitle = document.getElementById("visualDetailTitle");
  var visualDetailContent = document.getElementById("visualDetailContent");
  var btnBackVisual = document.getElementById("btnBackVisual");

  btnBackVisual.addEventListener("click", function() {
    visualDetail.classList.add("hidden");
    visualMenu.classList.remove("hidden");
  });

  document.getElementById("btnVisPyramide").addEventListener("click", showPyramide);
  document.getElementById("btnVisKreislauf").addEventListener("click", showKreislauf);
  document.getElementById("btnVisNetz").addEventListener("click", showNetz);
  document.getElementById("btnVisStoerung").addEventListener("click", showStoerungMap);

  function openVisual(title) {
    visualDetailTitle.textContent = title;
    visualMenu.classList.add("hidden");
    visualDetail.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== 1. STRUKTURNIVEAU-PYRAMIDE =====
  function showPyramide() {
    openVisual("Strukturniveau-Pyramide");
    var html = '<p class="vis-intro">Die Abwehrmechanismen sind nach <strong>Strukturniveau</strong> geordnet — von reifer Abwehr (oben) bis primitiver Abwehr (unten). Je niedriger das Niveau, desto stärker ist die Realitätsprüfung beeinträchtigt.</p>';

    // SVG Pyramid
    html += '<div class="pyramid-svg-wrap">';
    html += '<svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="pyramid-svg">';

    // 3 trapezoid layers forming a pyramid
    var layers = [
      { y: 10, topW: 80, botW: 200, h: 85, fill: "#C8E6D4", stroke: "#4F9D6E", label: "Hohes Niveau", sub: "Reife Abwehr", idx: 0 },
      { y: 105, topW: 200, botW: 310, h: 85, fill: "#FFF3C4", stroke: "#D9A23B", label: "Mittleres Niveau", sub: "Neurotische Abwehr", idx: 1 },
      { y: 200, topW: 310, botW: 390, h: 85, fill: "#F4D6E0", stroke: "#D8617A", label: "Niedriges Niveau", sub: "Primitive Abwehr", idx: 2 }
    ];

    layers.forEach(function(l) {
      var cx = 200;
      var x1 = cx - l.topW / 2, x2 = cx + l.topW / 2;
      var x3 = cx + l.botW / 2, x4 = cx - l.botW / 2;
      var y1 = l.y, y2 = l.y + l.h;
      var points = x1 + "," + y1 + " " + x2 + "," + y1 + " " + x3 + "," + y2 + " " + x4 + "," + y2;
      html += '<polygon points="' + points + '" fill="' + l.fill + '" stroke="' + l.stroke + '" stroke-width="2.5" class="pyramid-poly" data-level="' + l.idx + '" style="cursor:pointer"/>';
      html += '<text x="' + cx + '" y="' + (y1 + l.h / 2 - 6) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + l.stroke + '">' + l.label + '</text>';
      html += '<text x="' + cx + '" y="' + (y1 + l.h / 2 + 12) + '" text-anchor="middle" font-size="10.5" fill="#6B5A7E">' + l.sub + '</text>';
    });

    // Apex triangle cap
    html += '<polygon points="200,0 160,10 240,10" fill="#C8E6D4" stroke="#4F9D6E" stroke-width="2"/>';

    // Side labels
    html += '<text x="22" y="165" font-size="9" fill="#6B5A7E" transform="rotate(-56,22,165)" font-weight="700" letter-spacing="1">REIFE ↑</text>';
    html += '<text x="378" y="165" font-size="9" fill="#6B5A7E" transform="rotate(56,378,165)" font-weight="700" letter-spacing="1">↓ UNREIFE</text>';

    // Bottom arrow
    html += '<line x1="60" y1="300" x2="340" y2="300" stroke="#6B5A7E" stroke-width="1.5" stroke-dasharray="4,3"/>';
    html += '<text x="200" y="315" text-anchor="middle" font-size="9" fill="#6B5A7E" font-weight="600">Zunehmende Beeinträchtigung der Realitätsprüfung →</text>';

    html += '</svg></div>';

    // Detail cards below pyramid
    STRUKTUR_LEVELS.forEach(function(level, i) {
      html += '<div class="pyramid-detail-card hidden" id="pyramidBody' + i + '" style="border-left-color:' + level.color + '">';
      html += '<h4 style="color:' + level.color + ';margin:0 0 8px">' + level.name + ' — ' + level.sub + '</h4>';
      html += '<p class="pyramid-desc">' + level.desc + '</p>';
      level.items.forEach(function(item) {
        html += '<div class="pyramid-item">';
        html += '<span class="pyramid-item-icon">' + item.icon + '</span>';
        html += '<div><strong>' + item.name + '</strong><br><span class="pyramid-item-kurz">' + item.kurz + '</span></div>';
        html += '</div>';
      });
      html += '</div>';
    });

    html += '<div class="vis-note">💡 Tippe auf eine Pyramidenebene um die Mechanismen zu sehen.</div>';

    visualDetailContent.innerHTML = html;

    // Click on pyramid layers
    visualDetailContent.querySelectorAll(".pyramid-poly").forEach(function(poly) {
      poly.addEventListener("click", function() {
        var idx = poly.dataset.level;
        var body = document.getElementById("pyramidBody" + idx);
        var isOpen = !body.classList.contains("hidden");
        visualDetailContent.querySelectorAll(".pyramid-detail-card").forEach(function(b) { b.classList.add("hidden"); });
        visualDetailContent.querySelectorAll(".pyramid-poly").forEach(function(p) { p.classList.remove("pyramid-active"); });
        if (!isOpen) {
          body.classList.remove("hidden");
          poly.classList.add("pyramid-active");
        }
      });
    });
  }

  // ===== 2. ABWEHR-KREISLAUF =====
  function showKreislauf() {
    openVisual("Der Abwehr-Kreislauf");
    var html = '<p class="vis-intro">Abwehrmechanismen folgen einem <strong>zyklischen Muster</strong>: Ein unbewusster Konflikt erzeugt Angst → die Psyche wehrt ab → ein Symptom entsteht → der Konflikt bleibt bestehen.</p>';

    // SVG circle diagram
    html += '<div class="kreislauf-svg-wrap">';
    html += '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" class="kreislauf-svg">';

    var cx = 200, cy = 200, r = 140;
    var n = KREISLAUF_STEPS.length;
    var positions = [];

    // Draw connecting arrows (circle path)
    html += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#E4DCEA" stroke-width="3" stroke-dasharray="8,6"/>';

    KREISLAUF_STEPS.forEach(function(step, i) {
      var angle = (i / n) * 2 * Math.PI - Math.PI / 2;
      var x = cx + r * Math.cos(angle);
      var y = cy + r * Math.sin(angle);
      positions.push({ x: x, y: y });

      // Arrow to next
      var nextAngle = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      var midAngle = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2;
      var mx = cx + (r + 8) * Math.cos(midAngle);
      var my = cy + (r + 8) * Math.sin(midAngle);
      var arrowSize = 8;
      var ax = cx + (r) * Math.cos(midAngle);
      var ay = cy + (r) * Math.sin(midAngle);
      var adx = Math.cos(midAngle + 0.3) * arrowSize;
      var ady = Math.sin(midAngle + 0.3) * arrowSize;
      html += '<polygon points="' + ax + ',' + ay + ' ' + (ax - adx - ady * 0.4) + ',' + (ay - ady + adx * 0.4) + ' ' + (ax - adx + ady * 0.4) + ',' + (ay - ady - adx * 0.4) + '" fill="#7B4FA0" opacity="0.6"/>';
    });

    // Nodes
    KREISLAUF_STEPS.forEach(function(step, i) {
      var p = positions[i];
      html += '<circle cx="' + p.x + '" cy="' + p.y + '" r="28" fill="white" stroke="#7B4FA0" stroke-width="2.5"/>';
      html += '<text x="' + p.x + '" y="' + (p.y + 2) + '" text-anchor="middle" font-size="22" dominant-baseline="central">' + step.icon + '</text>';
    });

    // Center label
    html += '<text x="' + cx + '" y="' + (cy - 8) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#7B4FA0">Abwehr-</text>';
    html += '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#7B4FA0">Kreislauf</text>';

    html += '</svg></div>';

    // Legend cards
    html += '<div class="kreislauf-legend">';
    KREISLAUF_STEPS.forEach(function(step, i) {
      html += '<div class="kreislauf-step">';
      html += '<span class="kreislauf-step-num">' + (i + 1) + '</span>';
      html += '<div><strong>' + step.icon + ' ' + step.label + '</strong><br><span class="kreislauf-step-desc">' + step.desc + '</span></div>';
      html += '</div>';
    });
    html += '</div>';

    html += '<div class="vis-note">🔄 In der Psychotherapie wird dieser Kreislauf bewusst gemacht und durchbrochen.</div>';

    visualDetailContent.innerHTML = html;
  }

  // ===== 3. BEZIEHUNGSNETZ =====
  function showNetz() {
    openVisual("Verwandtschaften der Abwehr");
    var html = '<p class="vis-intro">Abwehrmechanismen existieren nicht isoliert — sie <strong>bedingen und verstärken</strong> sich gegenseitig. Hier siehst du die wichtigsten Zusammenhänge.</p>';

    html += '<div class="netz-list">';
    BEZIEHUNGEN.forEach(function(b) {
      html += '<div class="netz-card">';
      html += '<div class="netz-pair">';
      html += '<span class="netz-node">' + b.von + '</span>';
      html += '<span class="netz-arrow">→</span>';
      html += '<span class="netz-node">' + b.zu + '</span>';
      html += '</div>';
      html += '<p class="netz-erkl">' + b.erkl + '</p>';
      html += '</div>';
    });
    html += '</div>';

    html += '<div class="vis-note">🧩 Besonders bei Borderline-Störungen arbeiten mehrere primitive Mechanismen gleichzeitig zusammen.</div>';

    visualDetailContent.innerHTML = html;
  }

  // ===== 4. STÖRUNGSZUORDNUNG =====
  function showStoerungMap() {
    openVisual("Abwehr & Störungsbilder");
    var html = '<p class="vis-intro">Verschiedene psychische Störungen nutzen <strong>bevorzugt bestimmte Abwehrmechanismen</strong>. Das Erkennen des vorherrschenden Mechanismus hilft bei der Diagnose.</p>';

    html += '<div class="stoerung-list">';
    STOERUNG_MAP.forEach(function(s) {
      html += '<div class="stoerung-card" style="border-left-color:' + s.farbe + '">';
      html += '<div class="stoerung-header">';
      html += '<strong>' + s.stoerung + '</strong>';
      html += '<span class="stoerung-code">' + s.code + '</span>';
      html += '</div>';
      html += '<div class="stoerung-mechs">';
      s.mechanismen.forEach(function(m) {
        // Find level
        var lvl = "";
        STRUKTUR_LEVELS.forEach(function(l) {
          l.items.forEach(function(it) {
            if (it.name === m) lvl = l.color;
          });
        });
        html += '<span class="stoerung-chip" style="border-color:' + (lvl || "#ccc") + '">' + m + '</span>';
      });
      html += '</div></div>';
    });
    html += '</div>';

    html += '<div class="vis-note">🎯 Die farbigen Ränder der Chips zeigen das Strukturniveau: <span style="color:#4F9D6E">■</span> hoch, <span style="color:#D9A23B">■</span> mittel, <span style="color:#D8617A">■</span> niedrig.</div>';

    visualDetailContent.innerHTML = html;
  }

  // ===== 5. ICD-10 F0–F9 ÜBERSICHT =====
  var ICD_VISUAL = [
    { code: "F0", name: "Organische Störungen", farbe: "#B8B0BE", icon: "🧠",
      kern: ["Kognitive Defizite", "Gedächtnisstörung", "Orientierungsstörung", "Bewusstseinsveränderung"],
      diagnosen: ["Alzheimer-Demenz", "Vaskuläre Demenz", "Lewy-Body-Demenz", "Delir", "Organische Persönlichkeitsveränderung"],
      merke: "Delir = akut + fluktuierend + Bewusstseinsstörung. Demenz = chronisch + schleichend + Bewusstsein zunächst klar.",
      diff: ["F1 (substanzbedingt?)", "F3 (Pseudodemenz bei Depression?)"]
    },
    { code: "F1", name: "Substanzstörungen", farbe: "#F5C9B8", icon: "🍷",
      kern: ["Craving", "Kontrollverlust", "Toleranzentwicklung", "Entzugssymptome", "Vernachlässigung anderer Interessen"],
      diagnosen: ["Akute Intoxikation", "Abhängigkeitssyndrom", "Entzugssyndrom", "Alkoholdelir", "Korsakow-Syndrom"],
      merke: "F10 = Alkohol, F11 = Opioide, F12 = Cannabis, F13 = Sedativa. Korsakow: Amnesie + Konfabulationen + Desorientierung.",
      diff: ["F0 (organisch?)", "F2 (substanzinduzierte Psychose?)"]
    },
    { code: "F2", name: "Schizophrenie & Wahn", farbe: "#C9A6DE", icon: "👁️",
      kern: ["Wahn", "Halluzinationen", "Ich-Störungen", "Formale Denkstörungen", "Negativsymptome"],
      diagnosen: ["Paranoide Schizophrenie", "Hebephrene Schizophrenie", "Katatone Schizophrenie", "Schizoaffektive Störung", "Wahnhafte Störung"],
      merke: "Erstrangsymptome nach K. Schneider: Gedankenlautwerden, dialogische Stimmen, Gedankenentzug/-eingebung, Willensbeeinflussung.",
      diff: ["F3 (schizoaffektiv?)", "F1 (substanzinduziert?)", "F0 (organisch?)"]
    },
    { code: "F3", name: "Affektive Störungen", farbe: "#B6D4ED", icon: "🎭",
      kern: ["Depressive Stimmung", "Antriebsstörung", "Freudlosigkeit", "Gehobene Stimmung (Manie)", "Rezidivierender Verlauf"],
      diagnosen: ["Depressive Episode", "Manie", "Bipolare Störung", "Dysthymia", "Zyklothymia"],
      merke: "Somatisches Syndrom: Früherwachen, Morgentief, Appetit-/Gewichtsverlust, Libidoverlust, psychomotorische Hemmung.",
      diff: ["F2 (schizoaffektiv?)", "F4 (Anpassungsstörung?)", "F0 (Pseudodemenz?)"]
    },
    { code: "F4", name: "Neurotische & Belastungsstörungen", farbe: "#B7E0C8", icon: "🦋",
      kern: ["Angst", "Zwang", "Vermeidungsverhalten", "Somatoforme Symptome", "Trauma-Reaktion"],
      diagnosen: ["Panikstörung", "Agoraphobie", "Soziale Phobie", "GAS", "Zwangsstörung", "PTBS", "Konversionsstörung", "Somatisierungsstörung"],
      merke: "Größte ICD-Gruppe! Angstkreislauf: Reiz → Bewertung → Körpersymptome → verstärkte Angst → Vermeidung.",
      diff: ["F3 (Depression mit Angst?)", "F6 (ängstlich-vermeidende PS?)", "Organisch?"]
    },
    { code: "F5", name: "Verhaltensauffälligkeiten & Körper", farbe: "#F2BFD6", icon: "⚖️",
      kern: ["Gestörtes Essverhalten", "Körperschemastörung", "Schlafstörung", "Sexuelle Funktionsstörung"],
      diagnosen: ["Anorexia nervosa", "Bulimia nervosa", "Nichtorganische Insomnie", "Nichtorganische sexuelle Funktionsstörungen"],
      merke: "Anorexie: BMI <17.5 + selbst herbeigeführt + Körperschemastörung. Bulimie: Essattacken + Gegenmaßnahmen.",
      diff: ["Organische Ursache?", "F3 (Depression mit Appetitlosigkeit?)", "F6 (PS?)"]
    },
    { code: "F6", name: "Persönlichkeitsstörungen", farbe: "#E8C77E", icon: "🪞",
      kern: ["Überdauernde Verhaltensmuster", "Unflexibilität", "Beginn in Jugend", "Leidensdruck / soziale Beeinträchtigung"],
      diagnosen: ["Paranoide PS", "Schizoide PS", "Dissoziale PS", "Borderline-PS", "Histrionische PS", "Narzisstische PS", "Anankastische PS", "Ängstlich-vermeidende PS"],
      merke: "Cluster A (sonderbar): paranoid, schizoid. Cluster B (dramatisch): Borderline, histrionisch, dissozial. Cluster C (ängstlich): vermeidend, abhängig, anankastisch.",
      diff: ["F2 (schizotype Störung?)", "F4 (Angststörung?)", "F3 (chronische Depression?)"]
    },
    { code: "F7", name: "Intelligenzminderung", farbe: "#BDE6C4", icon: "📐",
      kern: ["IQ-Minderung", "Eingeschränkte Alltagskompetenzen", "Beginn vor 18. Lebensjahr"],
      diagnosen: ["Leichte IM (IQ 50-69)", "Mittelgradige IM (IQ 35-49)", "Schwere IM (IQ 20-34)", "Schwerste IM (IQ <20)"],
      merke: "Abgrenzung von Demenz: IM = von Beginn an, Demenz = erworben nach normaler Entwicklung.",
      diff: ["F0 (Demenz?)", "F8 (umschriebene Entwicklungsstörung?)"]
    },
    { code: "F8", name: "Entwicklungsstörungen", farbe: "#9FDDD6", icon: "🧩",
      kern: ["Beginn im Kleinkindalter", "Stetiger Verlauf", "Reifungsverzögerung des ZNS", "Keine Remission/Rezidive"],
      diagnosen: ["Lese-Rechtschreibstörung", "Rechenstörung", "Motorische Entwicklungsstörung", "Frühkindlicher Autismus", "Asperger-Syndrom", "Rett-Syndrom"],
      merke: "Umschrieben (z.B. nur Lesen) vs. tiefgreifend (Autismus-Spektrum). Asperger: normale Sprache + Intelligenz.",
      diff: ["F7 (globale IM?)", "F9 (ADHS?)", "F84 vs. F7 (Autismus vs. IM?)"]
    },
    { code: "F9", name: "Kinder- & Jugendstörungen", farbe: "#FBE7A1", icon: "⚡",
      kern: ["Altersuntypisches Verhalten", "Beginn in Kindheit/Jugend", "Hyperaktivität / Impulsivität", "Tics"],
      diagnosen: ["ADHS", "Störung des Sozialverhaltens", "Emotionale Störung", "Tic-Störungen / Tourette", "Enuresis", "Enkopresis", "Mutismus"],
      merke: "ADHS: Unaufmerksamkeit + Hyperaktivität + Impulsivität. Beginn <7 Jahre, in mind. 2 Lebensbereichen.",
      diff: ["F8 (Entwicklungsstörung?)", "F3 (Depression bei Kindern?)", "F4 (Angst?)"]
    }
  ];

  document.getElementById("btnVisIcd").addEventListener("click", showIcdOverview);

  function showIcdOverview() {
    openVisual("ICD-10: F0 – F9 Überblick");
    var html = '<p class="vis-intro">Die <strong>10 Hauptgruppen</strong> der psychischen Störungen nach ICD-10 — mit Leitsymptomen, Schlüsseldiagnosen und Differentialdiagnostik.</p>';

    // Color bar overview
    html += '<div class="icd-vis-bar">';
    ICD_VISUAL.forEach(function(g) {
      html += '<div class="icd-vis-bar-seg" style="background:' + g.farbe + '" title="' + g.code + '"><span>' + g.code.replace("F","") + '</span></div>';
    });
    html += '</div>';

    // Cards
    html += '<div class="icd-vis-list">';
    ICD_VISUAL.forEach(function(g) {
      html += '<div class="icd-vis-card" style="border-left-color:' + g.farbe + '">';
      html += '<div class="icd-vis-header" data-code="' + g.code + '">';
      html += '<span class="icd-vis-code" style="background:' + g.farbe + '">' + g.code + '</span>';
      html += '<span class="icd-vis-name">' + g.name + '</span>';
      html += '<span class="pyramid-chevron">▼</span>';
      html += '</div>';

      html += '<div class="icd-vis-body hidden" id="icdVis' + g.code + '">';

      // Leitsymptome
      html += '<div class="icd-vis-section"><strong>Leitsymptome</strong>';
      html += '<div class="icd-vis-chips">';
      g.kern.forEach(function(k) {
        html += '<span class="icd-vis-chip">' + k + '</span>';
      });
      html += '</div></div>';

      // Diagnosen
      html += '<div class="icd-vis-section"><strong>Wichtige Diagnosen</strong>';
      html += '<div class="icd-vis-chips">';
      g.diagnosen.forEach(function(d) {
        html += '<span class="icd-vis-chip icd-vis-chip-diag" style="border-color:' + g.farbe + '">' + d + '</span>';
      });
      html += '</div></div>';

      // Merksatz
      html += '<div class="icd-vis-merke">';
      html += '<strong>Merke:</strong> ' + g.merke;
      html += '</div>';

      // Differentialdiagnostik
      html += '<div class="icd-vis-section"><strong>Differentialdiagnostik</strong>';
      html += '<div class="icd-vis-chips">';
      g.diff.forEach(function(d) {
        html += '<span class="icd-vis-chip icd-vis-chip-diff">' + d + '</span>';
      });
      html += '</div></div>';

      html += '</div></div>';
    });
    html += '</div>';

    html += '<div class="vis-note">💡 Tippe auf eine ICD-Gruppe um Leitsymptome, Diagnosen und Differentialdiagnostik zu sehen.</div>';

    visualDetailContent.innerHTML = html;

    // Accordion
    visualDetailContent.querySelectorAll(".icd-vis-header").forEach(function(h) {
      h.addEventListener("click", function() {
        var code = h.dataset.code;
        var body = document.getElementById("icdVis" + code);
        var isOpen = !body.classList.contains("hidden");
        // Close all
        visualDetailContent.querySelectorAll(".icd-vis-body").forEach(function(b) { b.classList.add("hidden"); });
        visualDetailContent.querySelectorAll(".icd-vis-header").forEach(function(hh) { hh.classList.remove("open"); });
        if (!isOpen) {
          body.classList.remove("hidden");
          h.classList.add("open");
        }
      });
    });
  }

  // ===== 6. THERAPIE-SCHULEN =====
  var SCHULEN = [
    {
      name: "Sigmund Freud", schule: "Psychoanalyse", farbe: "#C9A6DE", zeit: "ab 1895",
      menschenbild: "Der Mensch wird von unbewussten Trieben (Es) gesteuert, die mit den Normen der Gesellschaft (Über-Ich) kollidieren. Das Ich vermittelt.",
      kernkonzepte: ["Es – Ich – Über-Ich", "Unbewusstes", "Triebtheorie (Eros & Thanatos)", "Psychosexuelle Phasen", "Übertragung & Gegenübertragung", "Freie Assoziation", "Traumdeutung"],
      methode: "Langzeit-Analyse: freie Assoziation, Traumdeutung, Widerstandsanalyse, Übertragungsdeutung",
      ziel: "Unbewusstes bewusst machen — Wo Es war, soll Ich werden.",
      merke: "Freud = Archäologe der Seele. Er gräbt nach verschütteten Konflikten der Kindheit."
    },
    {
      name: "Alfred Adler", schule: "Individualpsychologie", farbe: "#B7E0C8", zeit: "ab 1912",
      menschenbild: "Der Mensch strebt nach Geltung und Überwindung von Minderwertigkeitsgefühlen. Verhalten ist zielgerichtet und sozial eingebettet.",
      kernkonzepte: ["Minderwertigkeitsgefühl", "Kompensation & Überkompensation", "Gemeinschaftsgefühl", "Lebensstil", "Lebensaufgaben (Arbeit, Liebe, Gemeinschaft)", "Organminderwertigkeit", "Fiktiver Finalismus"],
      methode: "Ermutigungstherapie: Lebensstilanalyse, Kindheitserinnerungen, Korrektur des Lebensstils",
      ziel: "Gemeinschaftsgefühl stärken, Minderwertigkeitsgefühl konstruktiv überwinden.",
      merke: "Adler = Sozialpsychologe avant la lettre. Nicht Triebe, sondern soziale Zugehörigkeit treibt uns an."
    },
    {
      name: "Carl Gustav Jung", schule: "Analytische Psychologie", farbe: "#B6D4ED", zeit: "ab 1913",
      menschenbild: "Die Psyche umfasst das persönliche und das kollektive Unbewusste. Archetypen (Schatten, Anima/Animus, Selbst) prägen unser Erleben.",
      kernkonzepte: ["Kollektives Unbewusstes", "Archetypen (Schatten, Anima/Animus, Selbst)", "Individuation", "Persona", "Introversion / Extraversion", "Komplexe", "Synchronizität"],
      methode: "Analytische Therapie: Amplifikation, aktive Imagination, Traumarbeit mit Archetypen",
      ziel: "Individuation — Integration aller Persönlichkeitsanteile zum Selbst.",
      merke: "Jung = Mythologe der Psyche. Nicht nur deine Geschichte, sondern die der Menschheit wirkt in dir."
    },
    {
      name: "Carl Rogers", schule: "Klientenzentrierte Therapie", farbe: "#F5C9B8", zeit: "ab 1951",
      menschenbild: "Jeder Mensch hat eine angeborene Aktualisierungstendenz — das Streben nach Wachstum und Selbstverwirklichung. Störungen entstehen durch Inkongruenz.",
      kernkonzepte: ["Aktualisierungstendenz", "Selbstkonzept", "Inkongruenz", "Kongruenz", "Empathie", "Unbedingte Wertschätzung", "Echtheit / Kongruenz des Therapeuten"],
      methode: "Die 3 Basisvariablen: Empathie, unbedingte Wertschätzung, Kongruenz (Echtheit)",
      ziel: "Kongruenz herstellen — Übereinstimmung zwischen Selbstkonzept und Erleben.",
      merke: "Rogers = Gärtner. Er schafft die Bedingungen, damit der Klient selbst wachsen kann."
    },
    {
      name: "Aaron T. Beck", schule: "Kognitive Therapie", farbe: "#FFF3C4", zeit: "ab 1960er",
      menschenbild: "Nicht die Situation selbst, sondern die Bewertung der Situation bestimmt das Erleben. Dysfunktionale Kognitionen halten Störungen aufrecht.",
      kernkonzepte: ["Kognitive Triade", "Automatische Gedanken", "Kognitive Verzerrungen", "Grundannahmen / Schemata", "Sokratischer Dialog", "Verhaltensexperimente", "Gedankenprotokolle"],
      methode: "Kognitive Umstrukturierung: dysfunktionale Gedanken identifizieren, prüfen und verändern",
      ziel: "Realistische, funktionale Denkmuster entwickeln.",
      merke: "Beck = Detektiv der Gedanken. Er spürt die versteckten Denkfehler auf, die Leiden erzeugen."
    }
  ];

  document.getElementById("btnVisSchulen").addEventListener("click", showSchulen);

  function showSchulen() {
    openVisual("Therapie-Schulen im Vergleich");
    var html = '<p class="vis-intro">Die <strong>5 großen Therapie-Schulen</strong> — ihre Menschenbilder, Kernkonzepte und Methoden im Vergleich. Tippe auf eine Schule für Details.</p>';

    // Comparison overview
    html += '<div class="schulen-overview">';
    html += '<div class="schulen-row schulen-header-row">';
    html += '<div class="schulen-cell schulen-label"></div>';
    SCHULEN.forEach(function(s) {
      html += '<div class="schulen-cell schulen-col-head" style="background:' + s.farbe + '">' + s.name.split(" ").pop() + '</div>';
    });
    html += '</div>';

    var rows = [
      { label: "Fokus", key: function(s) {
        var map = { "Psychoanalyse": "Unbewusstes", "Individualpsychologie": "Gemeinschaft", "Analytische Psychologie": "Archetypen", "Klientenzentrierte Therapie": "Beziehung", "Kognitive Therapie": "Gedanken" };
        return map[s.schule] || "";
      }},
      { label: "Methode", key: function(s) {
        var map = { "Psychoanalyse": "Deutung", "Individualpsychologie": "Ermutigung", "Analytische Psychologie": "Imagination", "Klientenzentrierte Therapie": "3 Variablen", "Kognitive Therapie": "Umstrukturierung" };
        return map[s.schule] || "";
      }},
      { label: "Ziel", key: function(s) {
        var map = { "Psychoanalyse": "Bewusstmachung", "Individualpsychologie": "Gemeinschaftsgefühl", "Analytische Psychologie": "Individuation", "Klientenzentrierte Therapie": "Kongruenz", "Kognitive Therapie": "Realistische Kognitionen" };
        return map[s.schule] || "";
      }}
    ];

    rows.forEach(function(row) {
      html += '<div class="schulen-row">';
      html += '<div class="schulen-cell schulen-label">' + row.label + '</div>';
      SCHULEN.forEach(function(s) {
        html += '<div class="schulen-cell">' + row.key(s) + '</div>';
      });
      html += '</div>';
    });
    html += '</div>';

    // Detail cards
    html += '<div class="schulen-details">';
    SCHULEN.forEach(function(s, i) {
      html += '<div class="schulen-card" style="border-left-color:' + s.farbe + '">';
      html += '<div class="schulen-card-header" data-idx="' + i + '">';
      html += '<div><strong>' + s.name + '</strong><br><span class="schulen-schule">' + s.schule + ' (' + s.zeit + ')</span></div>';
      html += '<span class="pyramid-chevron">▼</span>';
      html += '</div>';

      html += '<div class="schulen-card-body hidden" id="schuleBody' + i + '">';
      html += '<div class="schulen-section"><strong>Menschenbild</strong><p>' + s.menschenbild + '</p></div>';
      html += '<div class="schulen-section"><strong>Kernkonzepte</strong><div class="icd-vis-chips">';
      s.kernkonzepte.forEach(function(k) {
        html += '<span class="icd-vis-chip" style="border:2px solid ' + s.farbe + '">' + k + '</span>';
      });
      html += '</div></div>';
      html += '<div class="schulen-section"><strong>Methode</strong><p>' + s.methode + '</p></div>';
      html += '<div class="schulen-section"><strong>Ziel</strong><p>' + s.ziel + '</p></div>';
      html += '<div class="icd-vis-merke"><strong>Merke:</strong> ' + s.merke + '</div>';
      html += '</div></div>';
    });
    html += '</div>';

    visualDetailContent.innerHTML = html;

    // Accordion
    visualDetailContent.querySelectorAll(".schulen-card-header").forEach(function(h) {
      h.addEventListener("click", function() {
        var idx = h.dataset.idx;
        var body = document.getElementById("schuleBody" + idx);
        var isOpen = !body.classList.contains("hidden");
        visualDetailContent.querySelectorAll(".schulen-card-body").forEach(function(b) { b.classList.add("hidden"); });
        visualDetailContent.querySelectorAll(".schulen-card-header").forEach(function(hh) { hh.classList.remove("open"); });
        if (!isOpen) {
          body.classList.remove("hidden");
          h.classList.add("open");
        }
      });
    });
  }

  // ===== 7. KOGNITIVE TRIADE (BECK) =====
  document.getElementById("btnVisTriade").addEventListener("click", showTriade);

  function showTriade() {
    openVisual("Kognitive Triade nach Beck");
    var html = '<p class="vis-intro">Aaron T. Beck beschrieb die <strong>kognitive Triade</strong>: Depressive Menschen haben eine systematisch <strong>negative Sicht</strong> auf sich selbst, die Welt und die Zukunft. Diese drei Pole verstärken sich gegenseitig in einem Teufelskreis.</p>';

    // SVG Triangle
    html += '<div class="triade-svg-wrap">';
    html += '<svg viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg" class="triade-svg">';

    // Triangle
    var pts = [{ x: 200, y: 30 }, { x: 50, y: 320 }, { x: 350, y: 320 }];
    html += '<polygon points="200,30 50,320 350,320" fill="none" stroke="#C9A6DE" stroke-width="3" stroke-dasharray="8,5"/>';

    // Connecting arrows (along edges)
    html += '<defs><marker id="triArrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#9B6FC0"/></marker></defs>';
    // Top → Left
    html += '<line x1="140" y1="160" x2="90" y2="270" stroke="#9B6FC0" stroke-width="2" marker-end="url(#triArrow)"/>';
    // Left → Right
    html += '<line x1="130" y1="320" x2="280" y2="320" stroke="#9B6FC0" stroke-width="2" marker-end="url(#triArrow)"/>';
    // Right → Top
    html += '<line x1="310" y1="270" x2="250" y2="100" stroke="#9B6FC0" stroke-width="2" marker-end="url(#triArrow)"/>';

    // Nodes
    var nodes = [
      { x: 200, y: 30, label: "SELBST", sub: "Ich bin wertlos", bg: "#F4D6E0" },
      { x: 50, y: 320, label: "WELT", sub: "Alles ist feindlich", bg: "#C8E6D4" },
      { x: 350, y: 320, label: "ZUKUNFT", sub: "Es wird nie besser", bg: "#D6E8F4" }
    ];

    nodes.forEach(function(n) {
      html += '<circle cx="' + n.x + '" cy="' + n.y + '" r="42" fill="' + n.bg + '" stroke="#7B4FA0" stroke-width="2.5"/>';
      html += '<text x="' + n.x + '" y="' + (n.y - 5) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#3D2A4F">' + n.label + '</text>';
      html += '<text x="' + n.x + '" y="' + (n.y + 12) + '" text-anchor="middle" font-size="8.5" fill="#6B5A7E" font-style="italic">' + n.sub + '</text>';
    });

    // Center label
    html += '<text x="200" y="220" text-anchor="middle" font-size="10" fill="#7B4FA0" font-weight="700">DEPRESSION</text>';

    html += '</svg></div>';

    // Explanation cards
    var triadeParts = [
      { title: "Negatives Selbstbild", farbe: "#F4D6E0", text: "Der Patient sieht sich als wertlos, unfähig und unzulänglich. Jeder Misserfolg bestätigt dieses Bild.", beispiele: ["Ich kann nichts.", "Ich bin eine Last für andere.", "Ich bin selbst schuld."] },
      { title: "Negative Weltsicht", farbe: "#C8E6D4", text: "Die Umwelt wird als feindlich, überfordernd und ungerecht erlebt. Positive Erfahrungen werden entwertet.", beispiele: ["Niemand versteht mich.", "Die Welt ist ungerecht.", "Andere sind besser dran."] },
      { title: "Negative Zukunftserwartung", farbe: "#D6E8F4", text: "Die Zukunft erscheint hoffnungslos. Es wird erwartet, dass Leiden und Versagen andauern.", beispiele: ["Es wird nie besser.", "Warum soll ich es versuchen?", "Es hat keinen Sinn."] }
    ];

    html += '<div class="triade-cards">';
    triadeParts.forEach(function(p) {
      html += '<div class="triade-card" style="border-left-color:' + p.farbe + '">';
      html += '<h4 style="margin:0 0 6px;color:#3D2A4F">' + p.title + '</h4>';
      html += '<p style="font-size:0.88rem;color:#6B5A7E;margin:0 0 8px;line-height:1.5">' + p.text + '</p>';
      html += '<div class="icd-vis-chips">';
      p.beispiele.forEach(function(b) {
        html += '<span class="triade-thought">"' + b + '"</span>';
      });
      html += '</div></div>';
    });
    html += '</div>';

    // Kognitive Verzerrungen
    html += '<div class="icd-vis-merke" style="margin-top:14px">';
    html += '<strong>Kognitive Verzerrungen die den Kreislauf aufrechterhalten:</strong><br>';
    html += 'Schwarz-Weiß-Denken • Übergeneralisierung • Katastrophisieren • Personalisieren • Selektive Abstraktion • Gedankenlesen • Emotionale Beweisführung';
    html += '</div>';

    html += '<div class="vis-note">💡 Die kognitive Therapie zielt darauf ab, diese automatischen negativen Gedanken zu identifizieren und durch realistische Alternativen zu ersetzen.</div>';

    visualDetailContent.innerHTML = html;
  }

  // ===== 8. PRÄSUIZIDALES SYNDROM (RINGEL) =====
  document.getElementById("btnVisRingel").addEventListener("click", showRingel);

  function showRingel() {
    openVisual("Präsuizidales Syndrom nach Ringel");
    var html = '<p class="vis-intro">Erwin Ringel beschrieb 1953 das <strong>präsuizidale Syndrom</strong> — drei ineinandergreifende Merkmale, die sich spiralförmig verstärken und in eine suizidale Krise münden können.</p>';

    // SVG Trichter / Spiral
    html += '<div class="ringel-svg-wrap">';
    html += '<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg" class="ringel-svg">';

    // Funnel shape (3 nested ellipses getting narrower)
    var stages = [
      { y: 60, rx: 170, ry: 50, fill: "#FFF3C4", stroke: "#D9A23B", label: "1. Einengung", sub: "Situation · Verhalten · Werte · Beziehungen" },
      { y: 190, rx: 120, ry: 45, fill: "#F5C9B8", stroke: "#D87A5E", label: "2. Aggressionsumkehr", sub: "Aggression richtet sich gegen das Selbst" },
      { y: 320, rx: 70, ry: 40, fill: "#F4D6E0", stroke: "#D8617A", label: "3. Suizidphantasien", sub: "Zunehmend konkret und handlungsnah" }
    ];

    // Funnel lines connecting stages
    html += '<line x1="30" y1="60" x2="130" y2="320" stroke="#E4DCEA" stroke-width="2"/>';
    html += '<line x1="370" y1="60" x2="270" y2="320" stroke="#E4DCEA" stroke-width="2"/>';

    // Spiral arrows between stages
    html += '<defs><marker id="ringArrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="#7B4FA0"/></marker></defs>';
    html += '<path d="M200,115 Q310,150 200,185" fill="none" stroke="#7B4FA0" stroke-width="2" marker-end="url(#ringArrow)"/>';
    html += '<path d="M200,240 Q290,270 200,310" fill="none" stroke="#7B4FA0" stroke-width="2" marker-end="url(#ringArrow)"/>';

    stages.forEach(function(s) {
      html += '<ellipse cx="200" cy="' + s.y + '" rx="' + s.rx + '" ry="' + s.ry + '" fill="' + s.fill + '" stroke="' + s.stroke + '" stroke-width="2.5" opacity="0.9"/>';
      html += '<text x="200" y="' + (s.y - 6) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#3D2A4F">' + s.label + '</text>';
      html += '<text x="200" y="' + (s.y + 12) + '" text-anchor="middle" font-size="8.5" fill="#6B5A7E">' + s.sub + '</text>';
    });

    // Bottom point
    html += '<polygon points="190,365 200,405 210,365" fill="#D8617A" opacity="0.6"/>';
    html += '<text x="200" y="418" text-anchor="middle" font-size="9" font-weight="700" fill="#D8617A">Krise</text>';

    html += '</svg></div>';

    // Detail cards
    var phasen = [
      {
        title: "1. Einengung", farbe: "#D9A23B", farbeBg: "#FFF3C4",
        aspekte: [
          { sub: "Situative Einengung", text: "Der Betroffene sieht nur noch einen Ausweg — die Situation erscheint ausweglos." },
          { sub: "Dynamische Einengung", text: "Gefühle und Verhalten verengen sich: Rückzug, Erstarrung, Rigidität." },
          { sub: "Einengung der Wertewelt", text: "Alles verliert an Bedeutung. Was früher wichtig war, zählt nicht mehr." },
          { sub: "Einengung der Beziehungen", text: "Sozialer Rückzug. Isolierung von Familie, Freunden, Hilfesystemen." }
        ]
      },
      {
        title: "2. Aggressionsumkehr", farbe: "#D87A5E", farbeBg: "#F5C9B8",
        aspekte: [
          { sub: "Gehemmte Aggression", text: "Wut und Aggression können nicht nach außen gerichtet werden." },
          { sub: "Autoaggression", text: "Die Aggression richtet sich gegen die eigene Person — Selbstvorwürfe, Selbsthass." },
          { sub: "Schuldgefühle", text: "Intensive Schuld — der Betroffene erlebt sich als Belastung für andere." }
        ]
      },
      {
        title: "3. Suizidphantasien", farbe: "#D8617A", farbeBg: "#F4D6E0",
        aspekte: [
          { sub: "Passive Todeswünsche", text: "Wunsch, nicht mehr aufzuwachen — noch ohne konkreten Plan." },
          { sub: "Aktive Suizidgedanken", text: "Konkrete Vorstellungen und zunehmende Beschäftigung mit Methoden." },
          { sub: "Handlungsdruck", text: "Die Phantasien werden zur einzigen Lösung — Entlastung durch die Vorstellung." }
        ]
      }
    ];

    html += '<div class="ringel-cards">';
    phasen.forEach(function(p) {
      html += '<div class="ringel-card" style="border-left-color:' + p.farbe + '">';
      html += '<h4 style="color:' + p.farbe + ';margin:0 0 10px">' + p.title + '</h4>';
      p.aspekte.forEach(function(a) {
        html += '<div class="ringel-aspekt">';
        html += '<strong>' + a.sub + '</strong>';
        html += '<p>' + a.text + '</p>';
        html += '</div>';
      });
      html += '</div>';
    });
    html += '</div>';

    html += '<div class="icd-vis-merke" style="margin-top:14px">';
    html += '<strong>Klinisch wichtig:</strong> Die drei Merkmale treten nicht immer in dieser Reihenfolge auf und können sich gegenseitig verstärken. Jede Phase für sich ist bereits ein Warnsignal. Direktes, empathisches Ansprechen von Suizidalität ist therapeutisch geboten — es erhöht das Risiko nicht.';
    html += '</div>';

    html += '<div class="vis-note">💡 Das präsuizidale Syndrom ist ein Warnsignal-Modell — nicht jeder Betroffene durchläuft alle Phasen, aber die Kombination erhöht das Risiko erheblich.</div>';

    visualDetailContent.innerHTML = html;
  }

})();
