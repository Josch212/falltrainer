// ===== SPIELE-DATEN & LOGIK =====
(function() {
  "use strict";

  // ===== ABWEHRMECHANISMEN-DATEN =====
  const ABWEHR_DATA = [
    { name: "Verleugnung", niveau: "niedrig", bedeutung: "Reale Bedeutung wird emotional nicht erlebt — äußerer Realitätsausschnitt wird abgewehrt.", beispiel: '„Rauchen schadet nicht…“ oder „Burn Out? Ich muss mich nur mehr anstrengen!“', bezug: "Depression, Manie" },
    { name: "Spaltung", niveau: "niedrig", bedeutung: "Objekte und Selbst werden in Gut und Böse geteilt — Ambivalenz kann nicht wahrgenommen werden.", beispiel: '„Entweder du bist für mich oder gegen mich!“ — keine Kompromissfähigkeit.', bezug: "Borderline-Störung" },
    { name: "Projektion", niveau: "niedrig", bedeutung: "Eigene nicht akzeptierte Impulse oder Gefühle werden dem anderen zugeschrieben.", beispiel: '„Ich bin nicht wütend — du bist es!“ oder „Alle Ausländer sind…“', bezug: "Schizophrenie, Ängste, Verfolgungswahn" },
    { name: "Projektive Identifikation", niveau: "niedrig", bedeutung: "Der andere soll die eigenen Erwartungen erfüllen — sein Verhalten bestimmt mein Selbstbild.", beispiel: '„Wenn er mich wirklich liebt, dann…“ — „Mein Mann ist schuld am Scheitern der Ehe.“', bezug: "Borderline-Störung" },
    { name: "Autoaggression", niveau: "niedrig", bedeutung: "Aggressive Impulse werden gegen sich selbst gerichtet statt gegen die eigentliche Person.", beispiel: "Eine Frau wird vom Chef nicht wertgeschätzt — sie geht nach Hause und frisst den Kühlschrank leer.", bezug: "Depression, Borderline" },
    { name: "Verschiebung", niveau: "mittel", bedeutung: "Konflikt mit einer Person wird an einer schwächeren/sichereren Person ausgetragen.", beispiel: "Chef → Frau → Kind → Hund → Katze → Maus. Die Wut wandert die Kette hinunter.", bezug: "Phobien, Ängste, Panik" },
    { name: "Entwertung", niveau: "mittel", bedeutung: "Unbewusste Stabilisierung des eigenen Selbst durch Abwertung anderer — Schutz vor Kränkung.", beispiel: '„Alle Reichen sind doch…“ — wie der Fuchs und die Trauben.', bezug: "Narzisstische PS, Sucht" },
    { name: "Idealisierung", niveau: "mittel", bedeutung: "Nur das Gute wird gesehen, andere Wirklichkeitsaspekte werden ausgeblendet.", beispiel: '„Kein Chef ist so kompetent, charmant, gerecht…“ — Teilaspekt der Spaltung.', bezug: "Autoritätsgläubigkeit" },
    { name: "Konversion", niveau: "mittel", bedeutung: "Seelischer Konflikt wird in den Körper verschoben — der Körper als Bühne der Seele.", beispiel: "Eine Frau verliert fast ihr Augenlicht wegen Eheproblemen. Als der Mann stirbt, kann sie wieder sehen.", bezug: "F4, Dissoziative Störungen" },
    { name: "Reaktionsbildung", niveau: "mittel", bedeutung: "Wahre Gefühle oder Motive werden ins Gegenteil verwandelt.", beispiel: '„Am liebsten würde ich den Kollegen…“ — stattdessen ist man reserviert und ablehnend.', bezug: "Zwangsstörung" },
    { name: "Ungeschehen machen", niveau: "mittel", bedeutung: "Magische Rituale sollen Konsequenzen oder Konflikte abwenden.", beispiel: '„Nur jede 7. Fliese betreten, dann wird der Tag gut“ — oder Rosenkranz beten nach dem Flirt.', bezug: "Zwangsstörung" },
    { name: "Regression", niveau: "mittel", bedeutung: "Unbewusster Rückzug auf kindliche Verhaltensmuster um einen Konflikt zu lösen.", beispiel: "Eine Klientin verhält sich beim zufälligen Treffen mit dem Therapeuten plötzlich wie ein Kind.", bezug: "Depression" },
    { name: "Verdrängung", niveau: "hoch", bedeutung: "Bedrohliche Es-Impulse werden weggeschoben — Vergessen ohne Löschung.", beispiel: "Ein depressiver Mensch verdrängt seine Aggression. Sichtbar durch Träume oder Freudsche Fehlleistungen.", bezug: "Allgemein, Neurosen" },
    { name: "Intellektualisierung", niveau: "hoch", bedeutung: "Distanz zum Konflikt wird durch theoretisches Betrachten geschaffen — Fachsimpeln.", beispiel: "Statt Gefühle zuzulassen wird der Konflikt akademisch analysiert und erklärt.", bezug: "Zwangsstörung" },
    { name: "Rationalisierung", niveau: "hoch", bedeutung: "Emotionale Anteile werden verleugnet und logisch erklärt — nachträgliche Rechtfertigung.", beispiel: '„Auch wenn mein Partner mich schlägt — er hat auch gute Seiten!“ — Scheinargumente.', bezug: "Zwangsstörung" },
    { name: "Sublimierung", niveau: "hoch", bedeutung: "Triebziel wird auf ein sozial akzeptiertes Ersatzobjekt verschoben — Veredlung.", beispiel: "Aggressionen → Sport. Kindliche Neugierde → Wissenschaft. Sexuelle Wünsche → Kunst.", bezug: "Reifer Mechanismus" },
    { name: "Dissoziation", niveau: "weitere", bedeutung: "Der Inhalt des Erlebten wird während des Traumas vom Gefühl getrennt — Abspaltung.", beispiel: "Während eines Überfalls oder einer Vergewaltigung wird das Erleben vom Gefühl abgetrennt.", bezug: "F4, PTBS" },
    { name: "Depersonalisierung", niveau: "weitere", bedeutung: "Der eigene Körper wird als fremd oder verändert erlebt.", beispiel: '„Watte im Kopf“ — „Die Hand ist fremd“ — das Selbst fühlt sich unwirklich an.', bezug: "Magersucht, Schizophrenie" },
    { name: "Derealisierung", niveau: "weitere", bedeutung: "Traumhaftes Erleben — die Umgebung fühlt sich unwirklich an.", beispiel: '„Ich fühle mich wie im Film“ — „Ich stehe neben mir.“', bezug: "Akute Belastungsreaktion, Schizophrenie" },
    { name: "Double Bind", niveau: "weitere", bedeutung: "Paradoxer Kommunikationsstil — widersprüchliche Aussagen oder Aufträge (Beziehungsfalle).", beispiel: '„Du kannst machen was du willst, enttäusche mich aber nicht!“ — Zwickmühle.', bezug: "Machtinstrument" }
  ];

  // ===== RESILIENZ-DATEN =====
  const RESILIENZ_DATA = {
    personal: [
      "Kognitive Fähigkeiten (Intelligenz)",
      "Deutungs- und Sinngebungsmodelle",
      "Religiosität / Spiritualität",
      "Emotionskontrolle",
      "Selbstwirksamkeitserwartung",
      "Toleranz für Ungewissheit",
      "Fähigkeit, Beziehungen aktiv zu gestalten",
      "Problemlösungsorientierung"
    ],
    umwelt: [
      "Unterstützung durch die Familie",
      "Kulturelle Einbettung",
      "Gemeinschaft und soziales Netz",
      "Schulische Umgebung",
      "Stabile Bezugspersonen"
    ],
    prozess: [
      "Wahrgenommene Perspektiven",
      "Akzeptanz des Unveränderlichen",
      "Konzentration auf das nächste zu Bewältigende",
      "Entwickelte Strategien zur Krisenbewältigung",
      "Krisen als Anlass für Entwicklung nutzen"
    ]
  };

  // ===== ANAMNESE-DATEN =====
  const ANAMNESE_DATA = [
    { begriff: "Anamnese", erklaerung: "Griechisch für ‚Erinnerung' — die systematische Erhebung der Krankengeschichte" },
    { begriff: "Exploration", erklaerung: "Erkundung der Beschwerden durch offene W-Fragen im therapeutischen Gespräch" },
    { begriff: "Sozialanamnese", erklaerung: "Erhebung des sozialen Umfelds — Familie, Wohnsituation, Unterstützungsnetz" },
    { begriff: "Familienanamnese", erklaerung: "Erfassung von Erkrankungen und psychischen Auffälligkeiten in der Familie (Genogramm)" },
    { begriff: "Fremdanamnese", erklaerung: "Informationen über den Patienten von Angehörigen oder Bezugspersonen" },
    { begriff: "Übertragung", erklaerung: "Patient überträgt frühere Beziehungsmuster unbewusst auf den Therapeuten" },
    { begriff: "Gegenübertragung", erklaerung: "Emotionale Reaktion des Therapeuten auf die Übertragung des Patienten" },
    { begriff: "Wunderfrage", erklaerung: "‚Angenommen Ihr Problem wäre gelöst — woran würden Sie das merken?' (Lösungsorientiert)" },
    { begriff: "BDI (Beck Depressionsinventar)", erklaerung: "Standardisierter Fragebogen zur Erfassung der Schwere einer Depression" },
    { begriff: "Rorschachtest", erklaerung: "Projektiver Test mit Tintenklecksen zur Erfassung der Persönlichkeitsstruktur" },
    { begriff: "MALT", erklaerung: "Münchner Alkoholismustest — Screening-Instrument für Alkoholabhängigkeit" },
    { begriff: "Suizidalität", erklaerung: "Muss in jeder Anamnese aktiv erfragt werden — gehört zur Sorgfaltspflicht" },
    { begriff: "Ressourcen", erklaerung: "Stärken und Schutzfaktoren des Patienten die zur Genesung beitragen" },
    { begriff: "Genogramm", erklaerung: "Grafische Darstellung der Familienstruktur über mehrere Generationen" },
    { begriff: "Elementarfunktionen", erklaerung: "Grundlegende psychische Funktionen wie Bewusstsein, Orientierung, Antrieb, Affekt" }
  ];

  // ===== SPIEL-STATE =====
  let currentGame = null;
  let gameScore = 0;
  let gameTotal = 0;
  let gameRound = 0;
  let gameData = [];

  // ===== DOM REFS =====
  const screenGames = document.getElementById("screenGames");
  const gameMenu = document.getElementById("gameMenu");
  const gameArea = document.getElementById("gameArea");
  const gameTitle = document.getElementById("gameTitle");
  const gameContent = document.getElementById("gameContent");
  const gameScoreDisplay = document.getElementById("gameScoreDisplay");
  const btnBackGames = document.getElementById("btnBackGames");

  btnBackGames.addEventListener("click", function() {
    gameArea.classList.add("hidden");
    gameMenu.classList.remove("hidden");
  });

  document.getElementById("btnGameAbwehr").addEventListener("click", function() { startAbwehrGame(); });
  document.getElementById("btnGameResilienz").addEventListener("click", function() { startResilienzGame(); });
  document.getElementById("btnGameAnamnese").addEventListener("click", function() { startAnamneseGame(); });

  // ===== SHUFFLE =====
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ===== ABWEHR-SPIEL =====
  function startAbwehrGame() {
    currentGame = "abwehr";
    gameScore = 0;
    gameRound = 0;
    gameData = shuffleArr(ABWEHR_DATA).slice(0, 10);
    gameTotal = gameData.length;
    gameTitle.textContent = "🎭 Abwehr-Zuordnung";
    gameMenu.classList.add("hidden");
    gameArea.classList.remove("hidden");
    showAbwehrRound();
  }

  function showAbwehrRound() {
    if (gameRound >= gameData.length) {
      showGameResult();
      return;
    }
    const item = gameData[gameRound];
    gameScoreDisplay.textContent = (gameRound + 1) + "/" + gameTotal;

    // Pick 3 wrong answers
    const wrongPool = ABWEHR_DATA.filter(function(a) { return a.name !== item.name; });
    const wrongs = shuffleArr(wrongPool).slice(0, 3);
    const options = shuffleArr([item].concat(wrongs));

    let html = '<div class="game-question">';
    html += '<p class="game-label">Welcher Abwehrmechanismus?</p>';
    html += '<div class="game-quote">' + item.beispiel + '</div>';
    html += '</div>';
    html += '<div class="game-options">';
    options.forEach(function(opt) {
      html += '<button class="game-btn" data-answer="' + opt.name + '">' + opt.name + '</button>';
    });
    html += '</div>';
    html += '<div class="game-feedback hidden" id="gameFeedback"></div>';

    gameContent.innerHTML = html;

    gameContent.querySelectorAll(".game-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        const chosen = btn.dataset.answer;
        const correct = chosen === item.name;
        if (correct) gameScore++;

        // Disable all buttons
        gameContent.querySelectorAll(".game-btn").forEach(function(b) {
          b.disabled = true;
          if (b.dataset.answer === item.name) b.classList.add("game-correct");
          if (b.dataset.answer === chosen && !correct) b.classList.add("game-wrong");
        });

        const fb = document.getElementById("gameFeedback");
        fb.classList.remove("hidden");
        fb.innerHTML = (correct ? '<span class="game-fb-icon correct">✓</span>' : '<span class="game-fb-icon wrong">✗</span>') +
          '<p><strong>' + item.name + '</strong> (' + item.niveau + 'es Strukturniveau)</p>' +
          '<p class="game-fb-detail">' + item.bedeutung + '</p>' +
          '<p class="game-fb-bezug">Bezug: ' + item.bezug + '</p>';

        setTimeout(function() {
          gameRound++;
          showAbwehrRound();
        }, 2800);
      });
    });
  }

  // ===== RESILIENZ-SPIEL =====
  function startResilienzGame() {
    currentGame = "resilienz";
    gameScore = 0;
    gameRound = 0;
    gameTotal = 10;
    // Build quiz items
    const allItems = [];
    RESILIENZ_DATA.personal.forEach(function(f) { allItems.push({ faktor: f, kategorie: "Personal" }); });
    RESILIENZ_DATA.umwelt.forEach(function(f) { allItems.push({ faktor: f, kategorie: "Umwelt" }); });
    RESILIENZ_DATA.prozess.forEach(function(f) { allItems.push({ faktor: f, kategorie: "Prozess" }); });
    gameData = shuffleArr(allItems).slice(0, 10);
    gameTitle.textContent = "🌿 Resilienz-Faktoren";
    gameMenu.classList.add("hidden");
    gameArea.classList.remove("hidden");
    showResilienzRound();
  }

  function showResilienzRound() {
    if (gameRound >= gameData.length) {
      showGameResult();
      return;
    }
    const item = gameData[gameRound];
    gameScoreDisplay.textContent = (gameRound + 1) + "/" + gameTotal;

    let html = '<div class="game-question">';
    html += '<p class="game-label">Zu welcher Kategorie gehört dieser Resilienzfaktor?</p>';
    html += '<div class="game-quote">' + item.faktor + '</div>';
    html += '</div>';
    html += '<div class="game-options">';
    ["Personal", "Umwelt", "Prozess"].forEach(function(cat) {
      html += '<button class="game-btn game-btn-wide" data-answer="' + cat + '">' + cat + 'e Faktoren</button>';
    });
    html += '</div>';
    html += '<div class="game-feedback hidden" id="gameFeedback"></div>';

    gameContent.innerHTML = html;

    gameContent.querySelectorAll(".game-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        const chosen = btn.dataset.answer;
        const correct = chosen === item.kategorie;
        if (correct) gameScore++;

        gameContent.querySelectorAll(".game-btn").forEach(function(b) {
          b.disabled = true;
          if (b.dataset.answer === item.kategorie) b.classList.add("game-correct");
          if (b.dataset.answer === chosen && !correct) b.classList.add("game-wrong");
        });

        const fb = document.getElementById("gameFeedback");
        fb.classList.remove("hidden");
        fb.innerHTML = (correct ? '<span class="game-fb-icon correct">✓ Richtig!</span>' : '<span class="game-fb-icon wrong">✗ Falsch!</span>') +
          '<p>„' + item.faktor + '" ist ein <strong>' + item.kategorie + 'er Faktor</strong>.</p>';

        setTimeout(function() {
          gameRound++;
          showResilienzRound();
        }, 2000);
      });
    });
  }

  // ===== ANAMNESE-SPIEL =====
  function startAnamneseGame() {
    currentGame = "anamnese";
    gameScore = 0;
    gameRound = 0;
    gameData = shuffleArr(ANAMNESE_DATA).slice(0, 10);
    gameTotal = gameData.length;
    gameTitle.textContent = "📋 Anamnese-Quiz";
    gameMenu.classList.add("hidden");
    gameArea.classList.remove("hidden");
    showAnamneseRound();
  }

  function showAnamneseRound() {
    if (gameRound >= gameData.length) {
      showGameResult();
      return;
    }
    const item = gameData[gameRound];
    gameScoreDisplay.textContent = (gameRound + 1) + "/" + gameTotal;

    const wrongPool = ANAMNESE_DATA.filter(function(a) { return a.begriff !== item.begriff; });
    const wrongs = shuffleArr(wrongPool).slice(0, 3);
    const options = shuffleArr([item].concat(wrongs));

    let html = '<div class="game-question">';
    html += '<p class="game-label">Welcher Begriff passt?</p>';
    html += '<div class="game-quote">' + item.erklaerung + '</div>';
    html += '</div>';
    html += '<div class="game-options">';
    options.forEach(function(opt) {
      html += '<button class="game-btn" data-answer="' + opt.begriff + '">' + opt.begriff + '</button>';
    });
    html += '</div>';
    html += '<div class="game-feedback hidden" id="gameFeedback"></div>';

    gameContent.innerHTML = html;

    gameContent.querySelectorAll(".game-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        const chosen = btn.dataset.answer;
        const correct = chosen === item.begriff;
        if (correct) gameScore++;

        gameContent.querySelectorAll(".game-btn").forEach(function(b) {
          b.disabled = true;
          if (b.dataset.answer === item.begriff) b.classList.add("game-correct");
          if (b.dataset.answer === chosen && !correct) b.classList.add("game-wrong");
        });

        const fb = document.getElementById("gameFeedback");
        fb.classList.remove("hidden");
        fb.innerHTML = (correct ? '<span class="game-fb-icon correct">✓ Richtig!</span>' : '<span class="game-fb-icon wrong">✗ Falsch!</span>') +
          '<p><strong>' + item.begriff + '</strong>: ' + item.erklaerung + '</p>';

        setTimeout(function() {
          gameRound++;
          showAnamneseRound();
        }, 2500);
      });
    });
  }

  // ===== ERGEBNIS =====
  function showGameResult() {
    const pct = gameTotal > 0 ? Math.round(gameScore / gameTotal * 100) : 0;
    let emoji = pct >= 90 ? "🌟" : pct >= 70 ? "💪" : pct >= 50 ? "📚" : "🌱";
    let text = pct >= 90 ? "Ausgezeichnet!" : pct >= 70 ? "Sehr gut!" : pct >= 50 ? "Gut gemacht!" : "Weiter üben!";

    gameContent.innerHTML =
      '<div class="game-result">' +
      '<div class="game-result-icon">' + emoji + '</div>' +
      '<div class="game-result-score">' + pct + '%</div>' +
      '<div class="game-result-detail">' + gameScore + ' von ' + gameTotal + ' richtig — ' + text + '</div>' +
      '<button class="btn-primary game-btn-restart" id="btnGameRestart">Nochmal spielen</button>' +
      '<button class="btn-exam game-btn-back" id="btnGameBack">Zurück zur Auswahl</button>' +
      '</div>';

    document.getElementById("btnGameRestart").addEventListener("click", function() {
      if (currentGame === "abwehr") startAbwehrGame();
      else if (currentGame === "resilienz") startResilienzGame();
      else startAnamneseGame();
    });

    document.getElementById("btnGameBack").addEventListener("click", function() {
      gameArea.classList.add("hidden");
      gameMenu.classList.remove("hidden");
    });
  }

})();
