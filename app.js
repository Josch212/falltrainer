(function () {
  "use strict";

  const STORAGE_KEY = "psychTrainerProgress";
  const STREAK_KEY = "psychTrainerStreak";

  // ===== ICD INFO DATA =====
  const ICD_INFO = {
    "F0": {
      title: "F0 – Organische psychische Störungen",
      text: "Psychische Störungen mit nachweisbarer organischer Ursache (Hirnerkrankung, -verletzung, systemische Erkrankung). Kernmerkmale: kognitive Defizite (Gedächtnis, Orientierung, Denken). Wichtige Diagnosen: Demenzen (Alzheimer, vaskulär, Lewy-Body), Delir, organische Persönlichkeitsveränderung. Abgrenzung: Bewusstseinsstörung → eher Delir; schleichend → eher Demenz."
    },
    "F1": {
      title: "F1 – Substanzbedingte Störungen",
      text: "Störungen durch psychotrope Substanzen (Alkohol, Opioide, Cannabis, Sedativa, Kokain, Stimulanzien etc.). Kernmerkmale: Craving, Kontrollverlust, Toleranz, Entzugssymptome. Wichtige Diagnosen: Akute Intoxikation, Abhängigkeitssyndrom, Entzugssyndrom (mit/ohne Delir), Psychotische Störung durch Substanzen. Merke: F10 = Alkohol, F12 = Cannabis, F11 = Opioide."
    },
    "F2": {
      title: "F2 – Schizophrenie & wahnhafte Störungen",
      text: "Störungen mit Realitätsverlust. Kernmerkmale: Positivsymptome (Wahn, Halluzinationen, Ich-Störungen, formale Denkstörungen) und Negativsymptome (Affektverflachung, Antriebsarmut, Alogie). Wichtige Diagnosen: Paranoide, hebephrene, katatone Schizophrenie; schizoaffektive Störung; anhaltende wahnhafte Störung. Erstrangsymptome nach Kurt Schneider beachten!"
    },
    "F3": {
      title: "F3 – Affektive Störungen",
      text: "Störungen der Stimmung und des Antriebs. Kernmerkmale: depressive oder manische Episoden, oft rezidivierend. Wichtige Diagnosen: Depressive Episode (leicht/mittel/schwer ± psychotisch), Manie, Bipolare Störung, Dysthymia, Zyklothymia. Somatisches Syndrom: Früherwachen, Morgentief, Appetit-/Gewichtsverlust, Libidoverlust."
    },
    "F4": {
      title: "F4 – Neurotische, Belastungs- & somatoforme Störungen",
      text: "Angst-, Zwangs-, Belastungs- und somatoforme Störungen. Kernmerkmale: Angst, Vermeidung, körperliche Symptome ohne organisches Korrelat. Wichtige Diagnosen: Panikstörung, Agoraphobie, Soziale Phobie, GAS, Zwangsstörung, PTBS, Anpassungsstörung, Somatisierungsstörung, Konversionsstörung, Hypochondrie."
    },
    "F5": {
      title: "F5 – Verhaltensauffälligkeiten mit körperlichen Faktoren",
      text: "Verhaltensauffälligkeiten in Verbindung mit körperlichen Störungen. Kernmerkmale: gestörtes Essverhalten, Schlafstörungen, sexuelle Funktionsstörungen. Wichtige Diagnosen: Anorexia nervosa, Bulimia nervosa, nichtorganische Schlafstörungen (Insomnie, Hypersomnie), nichtorganische sexuelle Funktionsstörungen. Abgrenzung zu organischen Ursachen wichtig!"
    },
    "F6": {
      title: "F6 – Persönlichkeits- & Verhaltensstörungen",
      text: "Tief verwurzelte, überdauernde Verhaltensmuster. Kernmerkmale: unflexible Muster in Erleben und Verhalten seit Jugend/frühem Erwachsenenalter, Leidensdruck. Wichtige Diagnosen: Paranoide, schizoide, dissoziale, emotional instabile (Borderline/impulsiver Typ), histrionische, anankastische, ängstlich-vermeidende, abhängige PS. Cluster A/B/C beachten!"
    },
    "F7": {
      title: "F7 – Intelligenzminderung",
      text: "Verzögerte oder unvollständige Entwicklung der geistigen Fähigkeiten. Kernmerkmale: IQ-Minderung, eingeschränkte Alltagskompetenzen. Schweregrade: Leicht (IQ 50–69), Mittelgradig (35–49), Schwer (20–34), Schwerst (<20). Wichtig: Beginn vor dem 18. Lebensjahr, Abgrenzung von Demenz (erworben, nach normaler Entwicklung)."
    },
    "F8": {
      title: "F8 – Entwicklungsstörungen",
      text: "Störungen mit Beginn im Kleinkindalter, stetig verlaufend (keine Remission/Rezidive). Kernmerkmale: Reifungsverzögerung des ZNS. Wichtige Diagnosen: Umschriebene Entwicklungsstörungen (Sprechen, Lesen, Rechnen, Motorik), Autismus-Spektrum (frühkindlich, Asperger), Rett-Syndrom. Abgrenzung von F7: umschrieben vs. global."
    },
    "F9": {
      title: "F9 – Störungen mit Beginn in Kindheit/Jugend",
      text: "Verhaltens- und emotionale Störungen mit typischem Beginn in Kindheit/Jugend. Kernmerkmale: altersuntypisches Verhalten. Wichtige Diagnosen: ADHS (hyperkinetische Störung), Störung des Sozialverhaltens, emotionale Störungen des Kindesalters, Tic-Störungen (inkl. Tourette), Enuresis, Enkopresis, Stottern, Mutismus."
    }
  };

  // ===== TIPP DES TAGES =====
  const TIPPS_DES_TAGES = [
    { icon: "💡", text: "Erstrangsymptome nach K. Schneider: Gedankenlautwerden, dialogische Stimmen, Gedankenentzug — pathognomonisch für Schizophrenie." },
    { icon: "🧠", text: "Delir vs. Demenz: Delir = akut, fluktuierend, Bewusstseinsstörung. Demenz = chronisch, schleichend, Bewusstsein zunächst klar." },
    { icon: "📋", text: "Somatisches Syndrom bei Depression: Früherwachen, Morgentief, Appetit-/Gewichtsverlust, Libidoverlust, psychomotorische Hemmung." },
    { icon: "🔄", text: "Der Angstkreislauf: Reiz → katastrophisierende Bewertung → körperliche Symptome → verstärkte Angst → Vermeidung → Aufrechterhaltung." },
    { icon: "🍷", text: "Alkoholentzugsdelir: Beginn 2-3 Tage nach Abstinenz. Lebensgefahr! Symptome: Tremor, Schwitzen, Krampfanfälle, optische Halluzinationen." },
    { icon: "🎭", text: "Borderline-Kriterien: Instabile Beziehungen, Identitätsstörung, Impulsivität, Suizidalität, affektive Instabilität, Leere, Wut, Dissoziation." },
    { icon: "📊", text: "IQ-Grenzen bei Intelligenzminderung: Leicht (50–69), Mittelgradig (35–49), Schwer (20–34), Schwerst (<20)." },
    { icon: "🔮", text: "Negativsymptome der Schizophrenie (die 6 A's): Affektverflachung, Alogie, Anhedonie, Asozialität, Avolition, Aufmerksamkeitsstörung." },
    { icon: "🦋", text: "Zwangsgedanken sind ich-dyston — der Patient erkennt sie als unsinnig, kann sie aber nicht unterdrücken." },
    { icon: "📖", text: "PTBS-Trias: Intrusionen (Flashbacks, Albträume), Vermeidung, Hyperarousal. Symptome >4 Wochen nach Trauma." },
    { icon: "🧪", text: "Korsakow-Syndrom: Amnesie + Konfabulationen + Desorientierung. Meist Folge von Vitamin-B1-Mangel bei chronischem Alkoholismus." },
    { icon: "🪞", text: "Persönlichkeitsstörungen: Cluster A (sonderbar), Cluster B (dramatisch), Cluster C (ängstlich). Beginn in Jugend/frühem Erwachsenenalter." },
    { icon: "⚡", text: "Manie-Kriterien: Gehobene Stimmung, vermindertes Schlafbedürfnis, Rededrang, Ideenflucht, Größenideen, riskantes Verhalten — mind. 1 Woche." },
    { icon: "🌊", text: "Dissoziative Störungen: Amnesie, Fugue, Stupor, Konversionsstörungen — psychogene Ursache, keine organische Erklärung." },
    { icon: "🧒", text: "ADHS-Kernsymptome: Unaufmerksamkeit + Hyperaktivität + Impulsivität. Beginn vor dem 7. Lebensjahr, in mindestens 2 Lebensbereichen." },
    { icon: "🌿", text: "Anorexia nervosa: BMI <17.5, selbst herbeigeführter Gewichtsverlust, Körperschemastörung, endokrine Störungen." },
    { icon: "📝", text: "Merke: F4 ist die größte ICD-Gruppe — Angst, Zwang, Belastung UND somatoforme Störungen. Häufig in der Prüfung!" },
    { icon: "🔑", text: "Ich-Störungen: Gedankeneingebung, -entzug, -ausbreitung, Willensbeeinflussung. Typisch für Schizophrenie, nicht für Depression!" },
    { icon: "🌡️", text: "Somatisierungsstörung vs. Hypochondrie: Somatisierung = viele Symptome. Hypochondrie = Angst vor einer bestimmten Krankheit." },
    { icon: "🎯", text: "Prüfungstipp: Lies die Vignette immer zweimal. Beim ersten Mal den Gesamteindruck, beim zweiten Mal auf Schlüsselsymptome achten." }
  ];

  // ===== ENCOURAGING MESSAGES =====
  const FEEDBACK_MESSAGES = {
    perfect: [
      "Perfekt! Alle richtig — du bist auf dem besten Weg! 🌟",
      "Hervorragend! Volle Punktzahl — das sitzt! 💎",
      "Wow, alles korrekt! Weiter so! 🎯"
    ],
    great: [
      "Sehr gut! Fast alles richtig — stark! 💪",
      "Toll gemacht! Nur eine Kleinigkeit daneben. 👏",
      "Super Leistung! Du hast ein gutes Gespür! 🌿"
    ],
    good: [
      "Gut gemacht! Du bist auf dem richtigen Weg. 📚",
      "Solide! Mit etwas Übung wird das noch besser. 🌱",
      "Nicht schlecht! Die Grundlagen sitzen. 👍"
    ],
    tryAgain: [
      "Nicht aufgeben — beim nächsten Mal klappt's besser! 💛",
      "Übung macht den Meister — bleib dran! 🌻",
      "Jeder Fehler ist eine Lernchance. Du schaffst das! 🍀"
    ]
  };

  function getRandomMsg(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ===== STORAGE =====
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { solved: {} };
      const parsed = JSON.parse(raw);
      return parsed && parsed.solved ? parsed : { solved: {} };
    } catch (e) {
      return { solved: {} };
    }
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (e) {}
  }

  // ===== STREAK =====
  function loadStreak() {
    try {
      const raw = localStorage.getItem(STREAK_KEY);
      if (!raw) return { days: 0, lastDate: null, todayCount: 0 };
      return JSON.parse(raw);
    } catch (e) {
      return { days: 0, lastDate: null, todayCount: 0 };
    }
  }

  function saveStreak(s) {
    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify(s));
    } catch (e) {}
  }

  function updateStreak() {
    const streak = loadStreak();
    const today = new Date().toISOString().split("T")[0];

    if (streak.lastDate === today) {
      streak.todayCount++;
    } else {
      const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
      if (streak.lastDate === yesterday) {
        streak.days++;
      } else if (streak.lastDate !== today) {
        streak.days = 1;
      }
      streak.lastDate = today;
      streak.todayCount = 1;
    }
    saveStreak(streak);
    return streak;
  }

  function getStreak() {
    const streak = loadStreak();
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

    if (streak.lastDate === today) return streak;
    if (streak.lastDate === yesterday) return { ...streak, todayCount: 0 };
    return { days: 0, lastDate: null, todayCount: 0 };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let progress = loadProgress();
  let currentCase = null;
  let selectedSymptome = new Set();
  let selectedIcd = null;
  let symptomPool = [];
  let weaknessMode = false;

  // Exam state
  let examCases = [];
  let examIndex = 0;
  let examAnswers = [];
  let examSelectedIcd = null;
  let examSelectedSymptome = new Set();
  let examSymptomPool = [];

  // Screens
  const screenHome = document.getElementById("screenHome");
  const screenList = document.getElementById("screenList");
  const screenCase = document.getElementById("screenCase");
  const screenExam = document.getElementById("screenExam");
  const screenExamResults = document.getElementById("screenExamResults");
  const screenProfile = document.getElementById("screenProfile");
  const screenGames = document.getElementById("screenGames");
  const screenVisual = document.getElementById("screenVisual");
  const allScreens = [screenHome, screenList, screenCase, screenExam, screenExamResults, screenProfile, screenGames, screenVisual];

  // Home
  const homeTree = document.getElementById("homeTree");
  const homeSubtitle = document.getElementById("homeSubtitle");
  const homeStats = document.getElementById("homeStats");
  const streakBar = document.getElementById("streakBar");
  const tippCard = document.getElementById("tippCard");
  const btnStart = document.getElementById("btnStart");
  const btnExam = document.getElementById("btnExam");

  // List
  const caseList = document.getElementById("caseList");
  const icdFilter = document.getElementById("icdFilter");
  const scoreDisplay = document.getElementById("scoreDisplay");
  const btnIcdInfo = document.getElementById("btnIcdInfo");
  const btnWeakness = document.getElementById("btnWeakness");

  // Case phases
  const phase1 = document.getElementById("phase1");
  const phase2 = document.getElementById("phase2");
  const phase3 = document.getElementById("phase3");
  const progressDots = document.getElementById("progressDots");
  const vignetteText = document.getElementById("vignetteText");
  const btnToPhase2 = document.getElementById("btnToPhase2");
  const icdChoiceContainer = document.getElementById("icdChoiceContainer");
  const symptomChoiceContainer = document.getElementById("symptomChoiceContainer");
  const btnCheck = document.getElementById("btnCheck");
  const checkHint = document.getElementById("checkHint");
  const feedbackMsg = document.getElementById("feedbackMsg");
  const icdResult = document.getElementById("icdResult");
  const resultChips = document.getElementById("resultChips");
  const erklaerungKurz = document.getElementById("erklaerungKurz");
  const elementarList = document.getElementById("elementarList");
  const diagrammContainer = document.getElementById("diagrammContainer");
  const btnWarum = document.getElementById("btnWarum");
  const detailBox = document.getElementById("detailBox");
  const erklaerungDetail = document.getElementById("erklaerungDetail");
  const btnNext = document.getElementById("btnNext");
  const btnBack = document.getElementById("btnBack");

  // Exam
  const examCounter = document.getElementById("examCounter");
  const examProgressFill = document.getElementById("examProgressFill");
  const examVignetteText = document.getElementById("examVignetteText");
  const examIcdContainer = document.getElementById("examIcdContainer");
  const examSymptomContainer = document.getElementById("examSymptomContainer");
  const btnExamNext = document.getElementById("btnExamNext");
  const examCheckHint = document.getElementById("examCheckHint");
  const btnAbortExam = document.getElementById("btnAbortExam");
  const examResultsSummary = document.getElementById("examResultsSummary");
  const examResultsList = document.getElementById("examResultsList");
  const btnExamDone = document.getElementById("btnExamDone");

  // Profile
  const profileAvatar = document.getElementById("profileAvatar");
  const profileTitle = document.getElementById("profileTitle");
  const profileSubtitle = document.getElementById("profileSubtitle");
  const progressTreeEl = document.getElementById("progressTree");
  const levelContainer = document.getElementById("levelContainer");
  const statsGrid = document.getElementById("statsGrid");
  const achievementsList = document.getElementById("achievementsList");
  const icdProgressBars = document.getElementById("icdProgressBars");
  const resetIcdGrid = document.getElementById("resetIcdGrid");
  const btnHardReset = document.getElementById("btnHardReset");

  // Modal
  const icdModal = document.getElementById("icdModal");
  const icdModalTitle = document.getElementById("icdModalTitle");
  const icdModalText = document.getElementById("icdModalText");
  const btnCloseModal = document.getElementById("btnCloseModal");
  const avatarModal = document.getElementById("avatarModal");
  const avatarGrid = document.getElementById("avatarGrid");
  const btnCloseAvatar = document.getElementById("btnCloseAvatar");
  const motivModal = document.getElementById("motivModal");
  const motivGrid = document.getElementById("motivGrid");
  const btnCloseMotiv = document.getElementById("btnCloseMotiv");

  // Confirm
  const confirmOverlay = document.getElementById("confirmOverlay");
  const confirmText = document.getElementById("confirmText");
  const btnConfirmYes = document.getElementById("btnConfirmYes");
  const btnConfirmNo = document.getElementById("btnConfirmNo");
  let confirmCallback = null;

  // Tab bar
  const tabBtns = document.querySelectorAll(".tab-btn");

  // ===== NAVIGATION =====
  function showScreen(id) {
    allScreens.forEach(s => s.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
    const tabMap = {
      screenHome: "home", screenList: "list", screenCase: "list",
      screenExam: "list", screenExamResults: "list", screenGames: "games", screenVisual: "visual", screenProfile: "profile"
    };
    tabBtns.forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabMap[id]);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      if (tab === "home") { updateHome(); showScreen("screenHome"); }
      else if (tab === "list") { renderCaseList(); showScreen("screenList"); }
      else if (tab === "games") { showScreen("screenGames"); }
      else if (tab === "visual") { showScreen("screenVisual"); }
      else if (tab === "profile") { updateProfilePage(); showScreen("screenProfile"); }
    });
  });

  btnStart.addEventListener("click", () => {
    renderCaseList();
    showScreen("screenList");
  });

  // ===== SCORE =====
  function getStats() {
    let correct = 0, total = 0, solvedCount = 0;
    const solvedByIcd = {};
    for (const id in progress.solved) {
      const entry = progress.solved[id];
      correct += entry.points;
      total += entry.maxPoints;
      solvedCount++;
      const fall = FAELLE.find(f => f.id === Number(id));
      if (fall) {
        solvedByIcd[fall.icd] = (solvedByIcd[fall.icd] || 0) + 1;
      }
    }
    const perfectCount = Object.values(progress.solved).filter(e => e.points === e.maxPoints).length;
    return { correct, total, solvedCount, solvedByIcd, perfectCount };
  }

  function updateScoreDisplay() {
    const { solvedCount } = getStats();
    const lvl = getLevel(solvedCount);
    scoreDisplay.textContent = "Lv." + (lvl.index + 1) + " · " + solvedCount + " XP";
  }

  // ===== GROWING TREE SVG =====
  // ===== MOTIV SYSTEM =====
  const MOTIV_KEY = "psychTrainerMotiv";
  const MOTIV_LIST = [
    { id: "tree", name: "Baum", icon: "🌳" },
    { id: "bonsai", name: "Bonsai", icon: "🎋" },
    { id: "brain", name: "Gehirn", icon: "🧠" },
    { id: "lotus", name: "Lotus", icon: "🪷" }
  ];

  function getMotiv() {
    return localStorage.getItem(MOTIV_KEY) || "tree";
  }
  function setMotiv(id) {
    localStorage.setItem(MOTIV_KEY, id);
  }

  // ===== AVATAR SYSTEM =====
  const AVATAR_KEY = "psychTrainerAvatar";
  // 16 Standard-Avatare (immer verfügbar)
  const AVATAR_LIST = [
    { id: "default", icon: "🌱", name: "Standard (Level)" },
    { id: "brain", icon: "🧠", name: "Gehirn" },
    { id: "lotus", icon: "🪷", name: "Lotus" },
    { id: "yin", icon: "☯️", name: "Yin & Yang" },
    { id: "meditation", icon: "🧘", name: "Meditation" },
    { id: "couch", icon: "🛋️", name: "Die Couch" },
    { id: "eye", icon: "👁️", name: "Das dritte Auge" },
    { id: "butterfly", icon: "🦋", name: "Metamorphose" },
    { id: "mirror", icon: "🪞", name: "Selbstreflexion" },
    { id: "book", icon: "📖", name: "Weisheit" },
    { id: "crystal", icon: "🔮", name: "Durchblick" },
    { id: "tree", icon: "🌳", name: "Lebensbaum" },
    { id: "star", icon: "⭐", name: "Stern" },
    { id: "heart", icon: "💜", name: "Herz" },
    { id: "moon", icon: "🌙", name: "Mondphase" },
    { id: "sun", icon: "☀️", name: "Sonnenschein" }
  ];

  // Achievement-Avatare (freigeschaltet durch Errungenschaften)
  // — mit klassischem Psychologie-Humor
  const ACHIEVEMENT_AVATARS = [
    { id: "av_first", icon: "🐣", name: "Probatorik-Küken", desc: "Erstgespräch geschafft — 4 weitere und du darfst bleiben", achievementId: "first" },
    { id: "av_ten", icon: "🧑‍⚕️", name: "Warmes Plätzchen", desc: "10 Fälle — die Couch hat schon deine Form", achievementId: "ten" },
    { id: "av_half", icon: "🦊", name: "Halb-Approbiert", desc: "50 Fälle — der Amtsarzt wird nervös", achievementId: "half" },
    { id: "av_all", icon: "👑", name: "Freud hätte applaudiert", desc: "100 Fälle — selbst dein Über-Ich ist zufrieden", achievementId: "all" },
    { id: "av_perfect1", icon: "🎯", name: "Lehrbuch-Diagnose", desc: "Perfekte Punktzahl — oder nur Rationalisierung?", achievementId: "perfect1" },
    { id: "av_perfect10", icon: "🧙", name: "Supervision überflüssig", desc: "10x perfekt — dein Supervisor hat dir nichts mehr beizubringen", achievementId: "perfect10" },
    { id: "av_explorer", icon: "🗺️", name: "ICD-Weltreisender", desc: "F0 bis F9 besucht — fehlt nur noch das Flugmeilenkonto", achievementId: "explorer" },
    { id: "av_f0", icon: "🕵️", name: "Delir-Detektiv", desc: "Du erkennst Orientierungsstörungen beim Kellner", achievementId: "f0master" },
    { id: "av_f1", icon: "🍸", name: "Korsakow-Kenner", desc: "Du zählst Promille im Blick — und Entzugssymptome am Gang", achievementId: "f1master" },
    { id: "av_f2", icon: "👁️‍🗨️", name: "Schneider-Erbe", desc: "Erstrangsymptome? Die erkennst du auch im Traum (kein Wahnsymptom)", achievementId: "f2master" },
    { id: "av_f3", icon: "🎢", name: "Mood-Surfer", desc: "Von Manie bis Dysthymia — du surfst jede Stimmungswelle", achievementId: "f3master" },
    { id: "av_f4", icon: "🦸", name: "Angst-Dompteur", desc: "Teufelskreis der Angst? Du machst einen Salto raus", achievementId: "f4master" },
    { id: "av_f5", icon: "⚖️", name: "Psycho-Somatiker", desc: "Körper und Seele — du dolmetschst zwischen beiden", achievementId: "f5master" },
    { id: "av_f6", icon: "🎭", name: "Persönlichkeits-Profiler", desc: "Cluster A, B und C — du sortierst sie wie Socken", achievementId: "f6master" },
    { id: "av_f7", icon: "📏", name: "IQ-Grenzgänger", desc: "Du weißt wo 69 aufhört und 70 anfängt — und warum das wichtig ist", achievementId: "f7master" },
    { id: "av_f8", icon: "🧬", name: "Spektrum-Seher", desc: "Von Asperger bis Legasthenie — du siehst alle Schattierungen", achievementId: "f8master" },
    { id: "av_f9", icon: "⚡", name: "ADHS-Bändiger", desc: "Hyperaktivität unter Kontrolle — deine eigene übrigens auch", achievementId: "f9master" }
  ];

  function getAvatar() {
    return localStorage.getItem(AVATAR_KEY) || "default";
  }
  function setAvatar(id) {
    localStorage.setItem(AVATAR_KEY, id);
  }
  function getAvatarIcon(lvlIcon) {
    const av = getAvatar();
    if (typeof APP_ICONS !== "undefined" && APP_ICONS[av]) {
      return APP_ICONS[av];
    }
    if (av === "default") return lvlIcon;
    const found = AVATAR_LIST.find(function(a) { return a.id === av; }) ||
                  ACHIEVEMENT_AVATARS.find(function(a) { return a.id === av; });
    return found ? found.icon : lvlIcon;
  }

  function renderProgressSVG(solvedCount, totalCases) {
    const motiv = getMotiv();
    switch (motiv) {
      case "bonsai": return renderBonsaiSVG(solvedCount, totalCases);
      case "brain": return renderBrainSVG(solvedCount, totalCases);
      case "lotus": return renderLotusSVG(solvedCount, totalCases);
      default: return renderTreeSVG(solvedCount, totalCases);
    }
  }

  // ===== BONSAI =====
  function renderBonsaiSVG(solvedCount, totalCases) {
    const pct = totalCases > 0 ? solvedCount / totalCases : 0;
    const stage = pct === 0 ? 0 : pct <= 0.05 ? 1 : pct <= 0.15 ? 2 : pct <= 0.3 ? 3 : pct <= 0.5 ? 4 : pct <= 0.7 ? 5 : pct <= 0.9 ? 6 : 7;

    let svg = '<svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">';
    svg += '<defs><linearGradient id="bonsai-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF8F0"/><stop offset="100%" stop-color="#F5EDE3"/></linearGradient></defs>';
    svg += '<rect width="300" height="340" fill="url(#bonsai-bg)" rx="16"/>';

    // Pot
    svg += '<path d="M110,290 L105,320 L195,320 L190,290 Z" fill="#B87333" stroke="#8B5E2B" stroke-width="1.5"/>';
    svg += '<rect x="100" y="282" width="100" height="12" rx="3" fill="#C68642" stroke="#8B5E2B" stroke-width="1"/>';
    svg += '<ellipse cx="150" cy="288" rx="40" ry="4" fill="#8B6F47" opacity="0.3"/>';

    if (stage === 0) {
      svg += '<ellipse cx="150" cy="280" rx="6" ry="4" fill="#8B6F47"/>';
      svg += '<text x="150" y="255" text-anchor="middle" font-family="Nunito" font-size="13" fill="#8A7799">Pflanze deinen Bonsai!</text>';
    } else {
      // Bonsai trunk (curved, characteristic shape)
      const trunkH = 30 + stage * 18;
      const trunkTop = 282 - trunkH;
      svg += '<path d="M147,282 C142,' + (282 - trunkH * 0.3) + ' 135,' + (282 - trunkH * 0.6) + ' 145,' + trunkTop + ' L155,' + trunkTop + ' C165,' + (282 - trunkH * 0.6) + ' 158,' + (282 - trunkH * 0.3) + ' 153,282 Z" fill="#6B4F35"/>';

      // Bonsai branches (asymmetric, wind-swept style)
      if (stage >= 2) {
        svg += '<path d="M148,' + (trunkTop + 20) + ' C130,' + (trunkTop + 10) + ' 105,' + (trunkTop + 5) + ' 90,' + (trunkTop + 15) + '" stroke="#6B4F35" stroke-width="' + (2 + stage * 0.4) + '" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M152,' + (trunkTop + 15) + ' C170,' + (trunkTop + 5) + ' 190,' + (trunkTop - 5) + ' 200,' + (trunkTop + 10) + '" stroke="#6B4F35" stroke-width="' + (2 + stage * 0.3) + '" fill="none" stroke-linecap="round"/>';
      }
      if (stage >= 3) {
        svg += '<path d="M150,' + (trunkTop + 5) + ' C135,' + (trunkTop - 15) + ' 115,' + (trunkTop - 20) + ' 105,' + (trunkTop - 10) + '" stroke="#6B4F35" stroke-width="' + (1.5 + stage * 0.3) + '" fill="none" stroke-linecap="round"/>';
      }
      if (stage >= 4) {
        svg += '<path d="M150,' + trunkTop + ' C165,' + (trunkTop - 20) + ' 185,' + (trunkTop - 25) + ' 195,' + (trunkTop - 15) + '" stroke="#6B4F35" stroke-width="2" fill="none" stroke-linecap="round"/>';
      }

      // Foliage clouds (round, layered bonsai style)
      const clouds = [
        { x: 150, y: trunkTop - 8, r: 18 },
        { x: 95, y: trunkTop + 12, r: 14 },
        { x: 200, y: trunkTop + 8, r: 15 },
        { x: 130, y: trunkTop - 18, r: 13 },
        { x: 170, y: trunkTop - 15, r: 14 },
        { x: 108, y: trunkTop - 5, r: 12 },
        { x: 192, y: trunkTop - 10, r: 13 },
        { x: 150, y: trunkTop - 30, r: 12 }
      ];
      const cloudCount = Math.min(clouds.length, Math.max(1, Math.floor(stage * 1.2)));
      const greens = ["#5B8C5A", "#4A7C4A", "#6D9B6D", "#528652"];
      for (let i = 0; i < cloudCount; i++) {
        const c = clouds[i];
        const r = c.r + (stage >= 5 ? 3 : 0);
        svg += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="' + (r + 4) + '" ry="' + r + '" fill="' + greens[i % greens.length] + '" opacity="0.8"/>';
        svg += '<ellipse cx="' + (c.x - 3) + '" cy="' + (c.y - 2) + '" rx="' + (r + 1) + '" ry="' + (r - 2) + '" fill="' + greens[(i + 1) % greens.length] + '" opacity="0.6"/>';
      }

      // Blossoms
      if (stage >= 5) {
        const blossoms = [
          { x: 140, y: trunkTop - 5 }, { x: 165, y: trunkTop - 12 },
          { x: 100, y: trunkTop + 10 }, { x: 195, y: trunkTop + 5 },
          { x: 150, y: trunkTop - 28 }, { x: 120, y: trunkTop - 15 }
        ];
        const bCount = stage >= 7 ? 6 : stage >= 6 ? 4 : 2;
        for (let i = 0; i < bCount; i++) {
          const b = blossoms[i];
          svg += '<circle cx="' + b.x + '" cy="' + b.y + '" r="4" fill="#F4D6E0" opacity="0.9"/>';
          svg += '<circle cx="' + (b.x + 5) + '" cy="' + (b.y - 3) + '" r="3" fill="#F2BFD6" opacity="0.8"/>';
          svg += '<circle cx="' + (b.x - 4) + '" cy="' + (b.y + 2) + '" r="3.5" fill="#E8B4CB" opacity="0.7"/>';
        }
      }

      if (stage >= 7) {
        svg += '<text x="150" y="' + (trunkTop - 40) + '" text-anchor="middle" font-size="16" fill="#C9A6DE" opacity="0.6">✦</text>';
      }
    }

    // Zen stones
    svg += '<ellipse cx="220" cy="308" rx="10" ry="6" fill="#D0C8BE"/>';
    svg += '<ellipse cx="225" cy="304" rx="7" ry="4" fill="#C4BAB0"/>';
    if (stage >= 3) svg += '<ellipse cx="222" cy="300" rx="5" ry="3" fill="#B8AEA4"/>';

    svg += '</svg>';
    return svg;
  }

  // ===== GEHIRN =====
  function renderBrainSVG(solvedCount, totalCases) {
    const pct = totalCases > 0 ? solvedCount / totalCases : 0;
    const stage = pct === 0 ? 0 : pct <= 0.05 ? 1 : pct <= 0.15 ? 2 : pct <= 0.3 ? 3 : pct <= 0.5 ? 4 : pct <= 0.7 ? 5 : pct <= 0.9 ? 6 : 7;

    let svg = '<svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">';
    svg += '<defs><linearGradient id="brain-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E8D5F5"/><stop offset="100%" stop-color="#F5F0FA"/></linearGradient></defs>';
    svg += '<rect width="300" height="340" fill="url(#brain-bg)" rx="16"/>';

    // Brain outline
    const brainColor = stage === 0 ? "#D8D0E0" : "#C9A6DE";
    const fillOp = stage === 0 ? "0.3" : "0.15";
    svg += '<ellipse cx="130" cy="160" rx="65" ry="80" fill="' + brainColor + '" opacity="' + fillOp + '" stroke="#9B6FC0" stroke-width="2"/>';
    svg += '<ellipse cx="170" cy="160" rx="65" ry="80" fill="' + brainColor + '" opacity="' + fillOp + '" stroke="#9B6FC0" stroke-width="2"/>';
    svg += '<line x1="150" y1="82" x2="150" y2="240" stroke="#9B6FC0" stroke-width="1.5" stroke-dasharray="4,3" opacity="0.5"/>';

    // Brain folds (sulci) — appear with progress
    const folds = [
      "M100,130 Q120,120 140,135", "M160,135 Q180,120 200,130",
      "M95,160 Q115,150 140,160", "M160,160 Q185,150 205,160",
      "M100,185 Q120,175 140,190", "M160,190 Q180,175 200,185",
      "M110,210 Q130,200 145,210", "M155,210 Q170,200 190,210"
    ];
    const foldCount = Math.min(folds.length, stage);
    for (let i = 0; i < foldCount; i++) {
      svg += '<path d="' + folds[i] + '" stroke="#9B6FC0" stroke-width="2" fill="none" opacity="0.6" stroke-linecap="round"/>';
    }

    // Fill areas (knowledge filling up from bottom)
    if (stage >= 1) {
      const fillH = Math.min(140, stage * 22);
      const fillY = 240 - fillH;
      svg += '<clipPath id="brainClip"><ellipse cx="130" cy="160" rx="63" ry="78"/><ellipse cx="170" cy="160" rx="63" ry="78"/></clipPath>';
      svg += '<rect x="65" y="' + fillY + '" width="170" height="' + fillH + '" fill="#C9A6DE" opacity="0.35" clip-path="url(#brainClip)"/>';

      // Glowing neurons
      const neurons = [
        { x: 120, y: 200 }, { x: 180, y: 195 }, { x: 140, y: 175 },
        { x: 160, y: 180 }, { x: 110, y: 170 }, { x: 190, y: 170 },
        { x: 130, y: 145 }, { x: 170, y: 150 }, { x: 150, y: 130 },
        { x: 105, y: 150 }, { x: 195, y: 145 }, { x: 150, y: 110 },
        { x: 125, y: 120 }, { x: 175, y: 115 }
      ];
      const neuronCount = Math.min(neurons.length, Math.floor(stage * 2));
      for (let i = 0; i < neuronCount; i++) {
        const n = neurons[i];
        if (n.y >= fillY) {
          svg += '<circle cx="' + n.x + '" cy="' + n.y + '" r="4" fill="#FFF3C4" opacity="0.9"/>';
          svg += '<circle cx="' + n.x + '" cy="' + n.y + '" r="7" fill="#FFF3C4" opacity="0.2"/>';
        }
      }

      // Synaptic connections
      if (stage >= 3) {
        const conns = [
          [0, 2], [1, 3], [2, 3], [4, 6], [5, 7], [6, 8], [7, 8], [8, 11]
        ];
        const connCount = Math.min(conns.length, Math.floor((stage - 2) * 2));
        for (let i = 0; i < connCount; i++) {
          const a = neurons[conns[i][0]];
          const b = neurons[conns[i][1]];
          if (a.y >= fillY && b.y >= fillY) {
            svg += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#FFF3C4" stroke-width="1" opacity="0.5"/>';
          }
        }
      }
    }

    // Sparkles at top stages
    if (stage >= 6) {
      [[90, 100], [210, 95], [150, 75], [100, 220], [200, 220]].forEach(function(sp, i) {
        if (i < (stage >= 7 ? 5 : 2)) {
          svg += '<text x="' + sp[0] + '" y="' + sp[1] + '" font-size="14" text-anchor="middle" fill="#E8C77E" opacity="0.7">✦</text>';
        }
      });
    }

    if (stage === 0) {
      svg += '<text x="150" y="280" text-anchor="middle" font-family="Nunito" font-size="13" fill="#8A7799">Fülle dein Wissen!</text>';
    } else {
      svg += '<text x="150" y="280" text-anchor="middle" font-family="Nunito" font-size="12" fill="#8A7799">' + Math.round(pct * 100) + '% Wissen</text>';
    }

    svg += '</svg>';
    return svg;
  }

  // ===== LOTUS =====
  function renderLotusSVG(solvedCount, totalCases) {
    const pct = totalCases > 0 ? solvedCount / totalCases : 0;
    const stage = pct === 0 ? 0 : pct <= 0.05 ? 1 : pct <= 0.15 ? 2 : pct <= 0.3 ? 3 : pct <= 0.5 ? 4 : pct <= 0.7 ? 5 : pct <= 0.9 ? 6 : 7;

    let svg = '<svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">';
    svg += '<defs><linearGradient id="lotus-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F0E8F5"/><stop offset="50%" stop-color="#E8F0F5"/><stop offset="100%" stop-color="#D6E8F4"/></linearGradient></defs>';
    svg += '<rect width="300" height="340" fill="url(#lotus-bg)" rx="16"/>';

    // Water
    svg += '<ellipse cx="150" cy="280" rx="130" ry="35" fill="#B8D8E8" opacity="0.5"/>';
    svg += '<ellipse cx="150" cy="280" rx="100" ry="25" fill="#A0C8D8" opacity="0.4"/>';

    // Water ripples
    for (let i = 0; i < 3; i++) {
      const ry = 15 + i * 8;
      svg += '<ellipse cx="150" cy="' + (280 + i * 5) + '" rx="' + (60 + i * 25) + '" ry="' + ry + '" fill="none" stroke="#8BB8D0" stroke-width="0.8" opacity="' + (0.4 - i * 0.1) + '"/>';
    }

    // Lily pads
    svg += '<ellipse cx="90" cy="285" rx="25" ry="10" fill="#6DB87F" opacity="0.6"/>';
    svg += '<ellipse cx="210" cy="290" rx="20" ry="8" fill="#5B8C5A" opacity="0.5"/>';
    if (stage >= 3) svg += '<ellipse cx="180" cy="295" rx="18" ry="7" fill="#6DB87F" opacity="0.4"/>';

    const cx = 150;
    const cy = 210;

    if (stage === 0) {
      // Closed bud
      svg += '<ellipse cx="' + cx + '" cy="' + (cy + 30) + '" rx="10" ry="18" fill="#E8B4CB"/>';
      svg += '<line x1="' + cx + '" y1="' + (cy + 48) + '" x2="' + cx + '" y2="280" stroke="#4A7C4A" stroke-width="3"/>';
      svg += '<text x="150" y="175" text-anchor="middle" font-family="Nunito" font-size="13" fill="#8A7799">Lass deine Lotus erblühen!</text>';
    } else {
      // Stem
      svg += '<path d="M150,280 Q148,' + (cy + 40) + ' 150,' + (cy + 15) + '" stroke="#4A7C4A" stroke-width="3" fill="none"/>';

      // Outer petals (open more with stage)
      const petalColors = ["#F2BFD6", "#E8B4CB", "#F4D6E0", "#DDA0C5", "#F5C9D8"];
      const outerPetals = [
        { angle: -90, spread: 0.3 },
        { angle: -60, spread: 0.5 }, { angle: -120, spread: 0.5 },
        { angle: -30, spread: 0.7 }, { angle: -150, spread: 0.7 },
        { angle: -45, spread: 0.85 }, { angle: -135, spread: 0.85 },
        { angle: -75, spread: 0.9 }, { angle: -105, spread: 0.9 }
      ];
      const petalCount = Math.min(outerPetals.length, Math.max(1, stage + 1));
      const openFactor = 0.3 + stage * 0.1;

      for (let i = 0; i < petalCount; i++) {
        const p = outerPetals[i];
        const rad = (p.angle * Math.PI) / 180;
        const spread = p.spread * openFactor;
        const petalLen = 30 + stage * 5;
        const tipX = cx + Math.cos(rad) * petalLen * spread;
        const tipY = cy + Math.sin(rad) * petalLen * spread;
        const cp1x = cx + Math.cos(rad - 0.3) * petalLen * 0.6;
        const cp1y = cy + Math.sin(rad - 0.3) * petalLen * 0.6;
        const cp2x = cx + Math.cos(rad + 0.3) * petalLen * 0.6;
        const cp2y = cy + Math.sin(rad + 0.3) * petalLen * 0.6;
        svg += '<path d="M' + cx + ',' + (cy + 10) + ' Q' + cp1x + ',' + cp1y + ' ' + tipX + ',' + tipY + ' Q' + cp2x + ',' + cp2y + ' ' + cx + ',' + (cy + 10) + '" fill="' + petalColors[i % petalColors.length] + '" opacity="' + (0.7 + stage * 0.04) + '"/>';
      }

      // Inner petals (smaller, brighter)
      if (stage >= 3) {
        const innerPetals = [
          { angle: -80, len: 18 }, { angle: -100, len: 18 },
          { angle: -65, len: 20 }, { angle: -115, len: 20 },
          { angle: -90, len: 22 }
        ];
        const iPCount = Math.min(innerPetals.length, stage - 1);
        for (let i = 0; i < iPCount; i++) {
          const ip = innerPetals[i];
          const rad = (ip.angle * Math.PI) / 180;
          const tipX = cx + Math.cos(rad) * ip.len;
          const tipY = cy + Math.sin(rad) * ip.len;
          svg += '<path d="M' + cx + ',' + (cy + 5) + ' Q' + (cx + Math.cos(rad - 0.2) * ip.len * 0.5) + ',' + (cy + Math.sin(rad - 0.2) * ip.len * 0.5) + ' ' + tipX + ',' + tipY + ' Q' + (cx + Math.cos(rad + 0.2) * ip.len * 0.5) + ',' + (cy + Math.sin(rad + 0.2) * ip.len * 0.5) + ' ' + cx + ',' + (cy + 5) + '" fill="#F4D6E0" opacity="0.85"/>';
        }
      }

      // Center
      if (stage >= 2) {
        svg += '<circle cx="' + cx + '" cy="' + (cy + 2) + '" r="' + (6 + stage) + '" fill="#FFF3C4"/>';
        if (stage >= 4) {
          for (let i = 0; i < Math.min(8, stage); i++) {
            const da = (i / 8) * Math.PI * 2;
            const dx = cx + Math.cos(da) * (3 + stage * 0.5);
            const dy = (cy + 2) + Math.sin(da) * (3 + stage * 0.5);
            svg += '<circle cx="' + dx + '" cy="' + dy + '" r="1.5" fill="#E8C77E"/>';
          }
        }
      }

      // Glow at high stages
      if (stage >= 6) {
        svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (40 + stage * 5) + '" fill="#FFF3C4" opacity="0.08"/>';
        svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (25 + stage * 3) + '" fill="#FFF3C4" opacity="0.06"/>';
      }
      if (stage >= 7) {
        [[100, 180], [200, 175], [80, 220], [220, 215], [150, 165]].forEach(function(sp) {
          svg += '<text x="' + sp[0] + '" y="' + sp[1] + '" font-size="12" text-anchor="middle" fill="#C9A6DE" opacity="0.5">✦</text>';
        });
      }
    }

    svg += '</svg>';
    return svg;
  }

  // ===== BAUM (Original) =====
  function renderTreeSVG(solvedCount, totalCases) {
    const pct = totalCases > 0 ? solvedCount / totalCases : 0;
    const stage = pct === 0 ? 0 : pct <= 0.05 ? 1 : pct <= 0.15 ? 2 : pct <= 0.3 ? 3 : pct <= 0.5 ? 4 : pct <= 0.7 ? 5 : pct <= 0.9 ? 6 : 7;

    let svg = '<svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg">';
    svg += '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E8D5F5"/><stop offset="100%" stop-color="#FDFBF7"/></linearGradient><radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="#FFF3C4"/><stop offset="100%" stop-color="#FFF3C400"/></radialGradient></defs>';
    svg += '<rect width="300" height="340" fill="url(#sky)" rx="16"/>';

    if (stage >= 3) {
      const sunOp = Math.min(1, (stage - 2) * 0.25);
      svg += '<circle cx="250" cy="50" r="40" fill="url(#sun)" opacity="' + sunOp + '"/>';
      svg += '<circle cx="250" cy="50" r="18" fill="#FFF3C4" opacity="' + sunOp + '"/>';
    }

    svg += '<ellipse cx="150" cy="310" rx="140" ry="30" fill="#C8E6D4"/>';
    svg += '<ellipse cx="150" cy="310" rx="100" ry="20" fill="#A8D4B4"/>';

    for (let i = 0; i < 8; i++) {
      const gx = 40 + i * 32;
      const gy = 300 + Math.sin(i * 1.3) * 8;
      svg += '<path d="M' + gx + ',' + gy + ' Q' + (gx - 3) + ',' + (gy - 12) + ' ' + (gx + 2) + ',' + (gy - 18) + ' Q' + (gx + 4) + ',' + (gy - 10) + ' ' + (gx + 6) + ',' + gy + '" fill="#8BC9A0"/>';
    }

    if (stage === 0) {
      svg += '<ellipse cx="150" cy="298" rx="8" ry="5" fill="#8B6F47"/>';
      svg += '<path d="M150,298 Q148,290 152,285" stroke="#6B8F4E" stroke-width="2" fill="none"/>';
      svg += '<text x="150" y="268" text-anchor="middle" font-family="Nunito" font-size="13" fill="#8A7799">Pflanze deinen ersten Samen!</text>';
    } else {
      const trunkH = 40 + stage * 22;
      const trunkW = 6 + stage * 2;
      const trunkTop = 300 - trunkH;
      svg += '<path d="M' + (150 - trunkW / 2) + ',300 Q' + (150 - trunkW / 2 - 2) + ',' + (trunkTop + trunkH * 0.4) + ' ' + (150 - trunkW * 0.3) + ',' + trunkTop + ' L' + (150 + trunkW * 0.3) + ',' + trunkTop + ' Q' + (150 + trunkW / 2 + 2) + ',' + (trunkTop + trunkH * 0.4) + ' ' + (150 + trunkW / 2) + ',300 Z" fill="#8B6F47"/>';

      if (stage >= 2) {
        const by = trunkTop + 20;
        svg += '<path d="M150,' + by + ' Q125,' + (by - 15) + ' 110,' + (by - 30) + '" stroke="#8B6F47" stroke-width="' + (3 + stage * 0.5) + '" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M150,' + by + ' Q175,' + (by - 20) + ' 195,' + (by - 25) + '" stroke="#8B6F47" stroke-width="' + (3 + stage * 0.5) + '" fill="none" stroke-linecap="round"/>';
      }
      if (stage >= 3) {
        const by2 = trunkTop + 45;
        svg += '<path d="M150,' + by2 + ' Q120,' + (by2 - 10) + ' 95,' + (by2 - 22) + '" stroke="#8B6F47" stroke-width="' + (2 + stage * 0.3) + '" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M150,' + by2 + ' Q185,' + (by2 - 18) + ' 210,' + (by2 - 15) + '" stroke="#8B6F47" stroke-width="' + (2 + stage * 0.3) + '" fill="none" stroke-linecap="round"/>';
      }
      if (stage >= 4) {
        const by3 = trunkTop + 10;
        svg += '<path d="M150,' + by3 + ' Q130,' + (by3 - 30) + ' 120,' + (by3 - 50) + '" stroke="#8B6F47" stroke-width="3" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M150,' + by3 + ' Q170,' + (by3 - 35) + ' 185,' + (by3 - 45) + '" stroke="#8B6F47" stroke-width="3" fill="none" stroke-linecap="round"/>';
      }

      const leafPositions = [
        { x: 150, y: trunkTop - 10 }, { x: 130, y: trunkTop + 5 }, { x: 170, y: trunkTop + 5 },
        { x: 110, y: trunkTop + 15 }, { x: 190, y: trunkTop + 15 }, { x: 140, y: trunkTop - 25 },
        { x: 160, y: trunkTop - 25 }, { x: 100, y: trunkTop }, { x: 200, y: trunkTop },
        { x: 120, y: trunkTop - 15 }, { x: 180, y: trunkTop - 15 }, { x: 150, y: trunkTop - 40 },
        { x: 90, y: trunkTop + 25 }, { x: 210, y: trunkTop + 20 }, { x: 130, y: trunkTop - 35 },
        { x: 170, y: trunkTop - 35 }, { x: 115, y: trunkTop - 28 }, { x: 185, y: trunkTop - 28 },
        { x: 95, y: trunkTop + 8 }, { x: 205, y: trunkTop + 8 }
      ];
      const leafCount = Math.min(leafPositions.length, Math.floor(stage * 3));
      const leafColors = ["#8BC9A0", "#6DB87F", "#A8D4B4", "#7EC492"];
      for (let i = 0; i < leafCount; i++) {
        const lp = leafPositions[i];
        const r = 14 + (stage >= 5 ? 4 : 0);
        svg += '<ellipse cx="' + lp.x + '" cy="' + lp.y + '" rx="' + r + '" ry="' + (r - 2) + '" fill="' + leafColors[i % leafColors.length] + '" opacity="0.85"/>';
      }

      if (stage >= 5) {
        const flowerPositions = [
          { x: 135, y: trunkTop - 5 }, { x: 175, y: trunkTop + 10 }, { x: 155, y: trunkTop - 30 },
          { x: 110, y: trunkTop + 10 }, { x: 195, y: trunkTop + 5 }, { x: 125, y: trunkTop - 20 }
        ];
        const flowerCount = stage >= 7 ? 6 : stage >= 6 ? 4 : 2;
        const flowerColors = ["#F4D6E0", "#E8B4CB", "#F2BFD6", "#DDA0C5", "#F5C9D8", "#C9A6DE"];
        for (let i = 0; i < flowerCount; i++) {
          const fp = flowerPositions[i];
          for (let p = 0; p < 5; p++) {
            const angle = (p / 5) * Math.PI * 2;
            const px = fp.x + Math.cos(angle) * 6;
            const py = fp.y + Math.sin(angle) * 6;
            svg += '<circle cx="' + px + '" cy="' + py + '" r="4" fill="' + flowerColors[i] + '" opacity="0.9"/>';
          }
          svg += '<circle cx="' + fp.x + '" cy="' + fp.y + '" r="3" fill="#FFF3C4"/>';
        }
      }

      if (stage >= 6) {
        const fruitPositions = [
          { x: 120, y: trunkTop + 18 }, { x: 185, y: trunkTop + 12 },
          { x: 145, y: trunkTop - 8 }, { x: 100, y: trunkTop + 5 }
        ];
        const fruitCount = stage >= 7 ? 4 : 2;
        for (let i = 0; i < fruitCount; i++) {
          const fp = fruitPositions[i];
          svg += '<circle cx="' + fp.x + '" cy="' + fp.y + '" r="7" fill="#FBE7A1" stroke="#E8C77E" stroke-width="1.5"/>';
          svg += '<path d="M' + fp.x + ',' + (fp.y - 7) + ' Q' + (fp.x + 3) + ',' + (fp.y - 12) + ' ' + (fp.x + 6) + ',' + (fp.y - 10) + '" stroke="#6DB87F" stroke-width="1.5" fill="none"/>';
        }
      }

      if (stage >= 7) {
        [[80, trunkTop - 20], [220, trunkTop - 10], [150, trunkTop - 55], [100, trunkTop - 40]].forEach(function(sp) {
          svg += '<text x="' + sp[0] + '" y="' + sp[1] + '" font-size="14" text-anchor="middle" fill="#E8C77E" opacity="0.7">✦</text>';
        });
      }
    }

    svg += '</svg>';
    return svg;
  }

  // ===== LEVEL SYSTEM =====
  const LEVELS = [
    { name: "Setzling", minXP: 0, icon: "🌱" },
    { name: "Spross", minXP: 5, icon: "🌿" },
    { name: "Strauch", minXP: 15, icon: "🌿" },
    { name: "Jungbaum", minXP: 30, icon: "🌲" },
    { name: "Baum", minXP: 50, icon: "🌳" },
    { name: "Blüte", minXP: 75, icon: "🌸" },
    { name: "Ernte", minXP: 100, icon: "🍎" },
    { name: "Meistergärtner", minXP: 150, icon: "👑" }
  ];

  function getLevel(xp) {
    let lvl = LEVELS[0];
    let idx = 0;
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (xp >= LEVELS[i].minXP) { lvl = LEVELS[i]; idx = i; break; }
    }
    const next = LEVELS[idx + 1] || null;
    return { level: lvl, index: idx, next: next };
  }

  // ===== ACHIEVEMENTS =====
  const ACHIEVEMENT_DEFS = [
    { id: "first", icon: "📋", name: "Erstgespräch", desc: "Du hast deinen ersten Fall aufgenommen", check: function(s) { return s.solvedCount >= 1; } },
    { id: "ten", icon: "🪑", name: "Warmes Plätzchen", desc: "10 Fälle — dein Praxisstuhl wird warm", check: function(s) { return s.solvedCount >= 10; } },
    { id: "half", icon: "📜", name: "Kassenzulassung", desc: "50 Fälle — da fehlt nur noch der Antrag", check: function(s) { return s.solvedCount >= 50; } },
    { id: "all", icon: "🎓", name: "Approbiert!", desc: "Alle 100 Fälle — das Amt wäre beeindruckt", check: function(s) { return s.solvedCount >= 100; } },
    { id: "perfect1", icon: "📖", name: "Lehrbuch-Diagnose", desc: "Ein Fall mit voller Punktzahl — wie aus dem Dörner", check: function(s) { return s.perfectCount >= 1; } },
    { id: "perfect10", icon: "🔬", name: "Supervision überflüssig", desc: "10 perfekte Fälle — dein Supervisor ist arbeitslos", check: function(s) { return s.perfectCount >= 10; } },
    { id: "explorer", icon: "🧭", name: "Differentialdiagnostiker", desc: "Jede ICD-Gruppe mindestens einmal — F0 bis F9 abgeklappert", check: function(s) { return Object.keys(s.solvedByIcd).length >= 10; } },
    { id: "f0master", icon: "🧠", name: "Demenz-Detektiv", desc: "Alle F0-Fälle — du erkennst ein Delir im Schlaf", check: function(s) { return (s.solvedByIcd["F0"] || 0) >= 10; } },
    { id: "f1master", icon: "🍷", name: "Suchtberater", desc: "Alle F1-Fälle — Korsakow hat keine Chance", check: function(s) { return (s.solvedByIcd["F1"] || 0) >= 10; } },
    { id: "f2master", icon: "🔮", name: "Schneider-Schüler", desc: "Alle F2-Fälle — Erstrangsymptome im Griff", check: function(s) { return (s.solvedByIcd["F2"] || 0) >= 10; } },
    { id: "f3master", icon: "🎭", name: "Stimmungskanone", desc: "Alle F3-Fälle — von Manie bis Dysthymia alles dabei", check: function(s) { return (s.solvedByIcd["F3"] || 0) >= 10; } },
    { id: "f4master", icon: "🦋", name: "Angstbändiger", desc: "Alle F4-Fälle — Teufelskreise? Kein Problem!", check: function(s) { return (s.solvedByIcd["F4"] || 0) >= 10; } },
    { id: "f5master", icon: "🍽️", name: "Körper & Psyche", desc: "Alle F5-Fälle — BMI und Schlaf-EEG im Blick", check: function(s) { return (s.solvedByIcd["F5"] || 0) >= 10; } },
    { id: "f6master", icon: "🪞", name: "Persönlichkeitsforscher", desc: "Alle F6-Fälle — Cluster A, B und C durchschaut", check: function(s) { return (s.solvedByIcd["F6"] || 0) >= 10; } },
    { id: "f7master", icon: "📐", name: "IQ-Kenner", desc: "Alle F7-Fälle — du weißt wo 69 aufhört und 70 anfängt", check: function(s) { return (s.solvedByIcd["F7"] || 0) >= 10; } },
    { id: "f8master", icon: "🧩", name: "Entwicklungsversteher", desc: "Alle F8-Fälle — Asperger bis Legasthenie sortiert", check: function(s) { return (s.solvedByIcd["F8"] || 0) >= 10; } },
    { id: "f9master", icon: "🚀", name: "Kinderflüsterer", desc: "Alle F9-Fälle — ADHS und Tics sind dein Revier", check: function(s) { return (s.solvedByIcd["F9"] || 0) >= 10; } }
  ];

  // ===== HOME SCREEN =====
  function updateHome() {
    const stats = getStats();
    const totalCases = FAELLE.length;
    homeTree.innerHTML = renderProgressSVG(stats.solvedCount, totalCases);

    if (stats.solvedCount === 0) {
      homeSubtitle.textContent = totalCases + " Fälle warten auf dich.";
      btnStart.textContent = "📖 Lernen starten";
    } else if (stats.solvedCount >= totalCases) {
      homeSubtitle.textContent = "Du hast alle Fälle gemeistert! 🎉";
      btnStart.textContent = "📖 Nochmal üben";
    } else {
      homeSubtitle.textContent = stats.solvedCount + " von " + totalCases + " Fällen geschafft.";
      btnStart.textContent = "📖 Weiterlernen";
    }

    // Streak
    const streak = getStreak();
    let streakHTML = "";
    if (streak.days > 0) {
      streakHTML += '<span class="streak-badge"><span class="streak-fire">🔥</span> ' + streak.days + ' Tage Streak</span>';
    }
    streakHTML += '<span class="daily-goal">📅 Heute: ' + streak.todayCount + ' Fälle</span>';
    streakBar.innerHTML = streakHTML;

    // Tipp des Tages (tagesbasiert, nicht bei jedem Laden neu)
    const dayIndex = Math.floor(Date.now() / 86400000) % TIPPS_DES_TAGES.length;
    const tipp = TIPPS_DES_TAGES[dayIndex];
    tippCard.innerHTML = '<span class="tipp-icon">' + tipp.icon + '</span><span class="tipp-label">Tipp des Tages</span><span class="tipp-text">' + tipp.text + '</span>';

    const pct = totalCases > 0 ? Math.round(stats.solvedCount / totalCases * 100) : 0;
    const accuracy = stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0;
    homeStats.innerHTML =
      '<div class="home-stat"><span class="home-stat-value">' + pct + '%</span><span class="home-stat-label">Fortschritt</span></div>' +
      '<div class="home-stat"><span class="home-stat-value">' + accuracy + '%</span><span class="home-stat-label">Genauigkeit</span></div>' +
      '<div class="home-stat"><span class="home-stat-value">' + stats.solvedCount + '</span><span class="home-stat-label">Fälle gelöst</span></div>';
  }

  // ===== PROFILE PAGE =====
  function updateProfilePage() {
    const stats = getStats();
    const totalCases = FAELLE.length;
    const xp = stats.correct;
    const lvlInfo = getLevel(xp);

    // Avatar & title
    profileAvatar.innerHTML = getAvatarIcon(lvlInfo.level.icon);
    profileTitle.textContent = lvlInfo.level.name;
    profileSubtitle.textContent = "Level " + (lvlInfo.index + 1) + " · " + xp + " XP";

    // Tree
    progressTreeEl.innerHTML = renderProgressSVG(stats.solvedCount, totalCases);

    // Level bar
    const nextXP = lvlInfo.next ? lvlInfo.next.minXP : lvlInfo.level.minXP;
    const prevXP = lvlInfo.level.minXP;
    const pctLevel = lvlInfo.next ? Math.min(100, Math.round((xp - prevXP) / (nextXP - prevXP) * 100)) : 100;

    levelContainer.innerHTML =
      '<div class="level-info"><span class="level-name">' + lvlInfo.level.icon + ' Level ' + (lvlInfo.index + 1) + ': ' + lvlInfo.level.name + '</span><span class="level-xp">' + xp + ' XP' + (lvlInfo.next ? " / " + nextXP + " XP" : "") + '</span></div>' +
      '<div class="level-track"><div class="level-fill" style="width:' + pctLevel + '%"></div></div>';

    // Stats grid
    const pct = totalCases > 0 ? Math.round(stats.solvedCount / totalCases * 100) : 0;
    const accuracy = stats.total > 0 ? Math.round(stats.correct / stats.total * 100) : 0;
    const unlockedCount = ACHIEVEMENT_DEFS.filter(function(a) { return a.check(stats); }).length;
    const streak = getStreak();
    statsGrid.innerHTML =
      '<div class="stat-card"><span class="stat-card-value">' + stats.solvedCount + '/' + totalCases + '</span><span class="stat-card-label">Fälle gelöst</span></div>' +
      '<div class="stat-card"><span class="stat-card-value">' + pct + '%</span><span class="stat-card-label">Fortschritt</span></div>' +
      '<div class="stat-card"><span class="stat-card-value">' + accuracy + '%</span><span class="stat-card-label">Genauigkeit</span></div>' +
      '<div class="stat-card"><span class="stat-card-value">' + (streak.days > 0 ? "🔥 " + streak.days : "—") + '</span><span class="stat-card-label">Tage Streak</span></div>';

    // Achievements
    achievementsList.innerHTML = "";
    ACHIEVEMENT_DEFS.forEach(function(a) {
      const unlocked = a.check(stats);
      const el = document.createElement("div");
      el.className = "achievement" + (unlocked ? "" : " locked");
      el.innerHTML =
        '<span class="achievement-icon">' + a.icon + '</span>' +
        '<div class="achievement-info"><span class="achievement-name">' + a.name + '</span><span class="achievement-desc">' + a.desc + '</span></div>';
      achievementsList.appendChild(el);
    });

    // ICD progress bars
    const icdCodes = Object.keys(ICD_GRUPPEN);
    icdProgressBars.innerHTML = "";
    icdCodes.forEach(function(code) {
      const solved = stats.solvedByIcd[code] || 0;
      const total = 10;
      const pctIcd = Math.round(solved / total * 100);
      const colorVar = "var(--" + code.toLowerCase() + ")";
      const row = document.createElement("div");
      row.className = "icd-prog-row";
      row.innerHTML =
        '<div class="icd-prog-header"><span class="icd-prog-label">' + code + ' – ' + ICD_GRUPPEN[code] + '</span><span class="icd-prog-count">' + solved + '/' + total + '</span></div>' +
        '<div class="icd-prog-track"><div class="icd-prog-fill" style="width:' + pctIcd + '%;background:' + colorVar + '"></div></div>';
      icdProgressBars.appendChild(row);
    });

    // Reset buttons
    resetIcdGrid.innerHTML = "";
    icdCodes.forEach(function(code) {
      const btn = document.createElement("button");
      btn.className = "btn-reset-icd";
      btn.textContent = code + " zurücksetzen";
      btn.addEventListener("click", function() {
        showConfirm("Fortschritt für " + code + " – " + ICD_GRUPPEN[code] + " wirklich zurücksetzen?", function() {
          softReset(code);
        });
      });
      resetIcdGrid.appendChild(btn);
    });
  }

  // ===== CONFIRM DIALOG =====
  function showConfirm(text, callback) {
    confirmText.textContent = text;
    confirmCallback = callback;
    confirmOverlay.classList.add("visible");
  }

  btnConfirmYes.addEventListener("click", function() {
    confirmOverlay.classList.remove("visible");
    if (confirmCallback) confirmCallback();
    confirmCallback = null;
  });

  btnConfirmNo.addEventListener("click", function() {
    confirmOverlay.classList.remove("visible");
    confirmCallback = null;
  });

  // ===== RESET FUNCTIONS =====
  function softReset(icdCode) {
    const idsToRemove = FAELLE.filter(function(f) { return f.icd === icdCode; }).map(function(f) { return String(f.id); });
    idsToRemove.forEach(function(id) { delete progress.solved[id]; });
    saveProgress(progress);
    updateScoreDisplay();
    updateProfilePage();
  }

  btnHardReset.addEventListener("click", function() {
    showConfirm("Wirklich ALLEN Fortschritt unwiderruflich löschen?", function() {
      progress = { solved: {} };
      saveProgress(progress);
      localStorage.removeItem(STREAK_KEY);
      updateScoreDisplay();
      updateProfilePage();
    });
  });

  // ===== ICD INFO MODAL =====
  btnIcdInfo.addEventListener("click", function() {
    const selected = icdFilter.value || "F0";
    const info = ICD_INFO[selected];
    if (info) {
      icdModalTitle.textContent = info.title;
      icdModalText.textContent = info.text;
      icdModal.classList.add("visible");
    }
  });

  btnCloseModal.addEventListener("click", function() {
    icdModal.classList.remove("visible");
  });

  icdModal.addEventListener("click", function(e) {
    if (e.target === icdModal) icdModal.classList.remove("visible");
  });

  // ===== MOTIV PICKER =====
  function openMotivPicker() {
    motivGrid.innerHTML = "";
    const current = getMotiv();
    MOTIV_LIST.forEach(function(m) {
      const opt = document.createElement("div");
      opt.className = "motiv-option" + (m.id === current ? " active" : "");
      opt.innerHTML = '<span class="motiv-option-icon">' + m.icon + '</span><span class="motiv-option-name">' + m.name + '</span>';
      opt.addEventListener("click", function() {
        setMotiv(m.id);
        motivModal.classList.remove("visible");
        const stats = getStats();
        homeTree.innerHTML = renderProgressSVG(stats.solvedCount, FAELLE.length);
        progressTreeEl.innerHTML = renderProgressSVG(stats.solvedCount, FAELLE.length);
      });
      motivGrid.appendChild(opt);
    });
    motivModal.classList.add("visible");
  }

  homeTree.addEventListener("click", openMotivPicker);
  progressTreeEl.addEventListener("click", openMotivPicker);

  btnCloseMotiv.addEventListener("click", function() {
    motivModal.classList.remove("visible");
  });

  motivModal.addEventListener("click", function(e) {
    if (e.target === motivModal) motivModal.classList.remove("visible");
  });

  // ===== AVATAR PICKER =====
  function openAvatarPicker() {
    avatarGrid.innerHTML = "";
    const current = getAvatar();
    const stats = getStats();

    // Standard-Avatare
    var label = document.createElement("div");
    label.className = "avatar-section-label";
    label.textContent = "Standard";
    avatarGrid.appendChild(label);

    AVATAR_LIST.forEach(function(a) {
      var opt = document.createElement("div");
      opt.className = "motiv-option" + (a.id === current ? " active" : "");
      var iconHtml = (typeof APP_ICONS !== "undefined" && APP_ICONS[a.id]) ? APP_ICONS[a.id] : a.icon;
      opt.innerHTML = '<span class="motiv-option-icon avatar-svg-icon">' + iconHtml + '</span><span class="motiv-option-name">' + a.name + '</span>';
      opt.addEventListener("click", function() {
        setAvatar(a.id);
        avatarModal.classList.remove("visible");
        updateProfilePage();
      });
      avatarGrid.appendChild(opt);
    });

    // Achievement-Avatare
    var label2 = document.createElement("div");
    label2.className = "avatar-section-label";
    label2.textContent = "Freigeschaltet durch Erfolge";
    avatarGrid.appendChild(label2);

    ACHIEVEMENT_AVATARS.forEach(function(a) {
      var achDef = ACHIEVEMENT_DEFS.find(function(d) { return d.id === a.achievementId; });
      var unlocked = achDef && achDef.check(stats);
      var opt = document.createElement("div");
      opt.className = "motiv-option" + (a.id === current ? " active" : "") + (unlocked ? "" : " avatar-locked");
      if (unlocked) {
        var achIcon = (typeof APP_ICONS !== "undefined" && APP_ICONS[a.id]) ? APP_ICONS[a.id] : a.icon;
        opt.innerHTML = '<span class="motiv-option-icon avatar-svg-icon">' + achIcon + '</span><span class="motiv-option-name">' + a.name + '</span>';
        opt.title = a.desc;
        opt.addEventListener("click", function() {
          setAvatar(a.id);
          avatarModal.classList.remove("visible");
          updateProfilePage();
        });
      } else {
        var lockIcon = (typeof APP_ICONS !== "undefined") ? APP_ICONS.lock : "🔒";
        opt.innerHTML = '<span class="motiv-option-icon avatar-svg-icon">' + lockIcon + '</span><span class="motiv-option-name">' + a.name + '</span>';
        opt.title = "Schalte frei: " + (achDef ? achDef.name : "");
      }
      avatarGrid.appendChild(opt);
    });

    avatarModal.classList.add("visible");
  }

  profileAvatar.addEventListener("click", openAvatarPicker);
  profileAvatar.style.cursor = "pointer";

  btnCloseAvatar.addEventListener("click", function() {
    avatarModal.classList.remove("visible");
  });
  avatarModal.addEventListener("click", function(e) {
    if (e.target === avatarModal) avatarModal.classList.remove("visible");
  });

  // ===== WEAKNESS FILTER =====
  btnWeakness.addEventListener("click", function() {
    weaknessMode = !weaknessMode;
    btnWeakness.classList.toggle("active", weaknessMode);
    renderCaseList();
  });

  // ===== CASE LIST =====
  function populateIcdFilter() {
    for (const code in ICD_GRUPPEN) {
      const opt = document.createElement("option");
      opt.value = code;
      opt.textContent = code + " – " + ICD_GRUPPEN[code];
      icdFilter.appendChild(opt);
    }
  }

  function renderCaseList() {
    caseList.innerHTML = "";
    const filterVal = icdFilter.value;
    let filtered = FAELLE.filter(function(f) { return !filterVal || f.icd === filterVal; });

    if (weaknessMode) {
      filtered = filtered.filter(function(f) {
        const entry = progress.solved[f.id];
        return !entry || entry.points < entry.maxPoints;
      });
    }

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      if (weaknessMode) {
        empty.innerHTML = '<span class="empty-state-icon">🎉</span><p class="empty-state-text">Keine Schwächen hier!</p><p class="empty-state-hint">Du hast alles richtig — weiter so!</p>';
      } else {
        empty.innerHTML = '<span class="empty-state-icon">📂</span><p class="empty-state-text">Keine Fälle gefunden</p><p class="empty-state-hint">Wähle eine andere ICD-Gruppe oder setze den Filter zurück.</p>';
      }
      caseList.appendChild(empty);
      return;
    }

    filtered.forEach(function(fall) {
      const card = document.createElement("div");
      card.className = "case-card icd-" + fall.icd;
      const solvedEntry = progress.solved[fall.id];
      if (solvedEntry) card.classList.add("solved");

      const top = document.createElement("div");
      top.className = "case-card-top";

      const badge = document.createElement("span");
      badge.className = "case-badge icd-" + fall.icd;
      badge.textContent = fall.icd;
      top.appendChild(badge);

      if (solvedEntry) {
        const mark = document.createElement("span");
        mark.className = "case-solved-mark";
        mark.textContent = "✓ " + solvedEntry.points + "/" + solvedEntry.maxPoints;
        top.appendChild(mark);
      }

      const preview = document.createElement("p");
      preview.className = "case-preview";
      preview.textContent = fall.vignette;

      card.appendChild(top);
      card.appendChild(preview);
      card.addEventListener("click", function() { openCase(fall); });
      caseList.appendChild(card);
    });
  }

  // ===== CASE PHASES =====
  function setPhase(n) {
    phase1.classList.toggle("hidden", n !== 1);
    phase2.classList.toggle("hidden", n !== 2);
    phase3.classList.toggle("hidden", n !== 3);
    progressDots.querySelectorAll(".dot").forEach(function(dot) {
      const p = Number(dot.dataset.phase);
      dot.classList.toggle("active", p === n);
      dot.classList.toggle("done", p < n);
    });
  }

  function openCase(fall) {
    currentCase = fall;
    selectedSymptome = new Set();
    selectedIcd = null;
    vignetteText.textContent = fall.vignette;
    setPhase(1);
    showScreen("screenCase");
  }

  function buildPhase2() {
    icdChoiceContainer.innerHTML = "";
    Object.keys(ICD_GRUPPEN).forEach(function(code) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = code + " – " + ICD_GRUPPEN[code];
      chip.dataset.code = code;
      chip.addEventListener("click", function() { chooseIcd(code, chip); });
      icdChoiceContainer.appendChild(chip);
    });

    symptomPool = shuffle([].concat(currentCase.leitsymptome_richtig, currentCase.leitsymptome_distraktoren));

    symptomChoiceContainer.innerHTML = "";
    symptomPool.forEach(function(symptom) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = symptom;
      chip.addEventListener("click", function() { toggleSymptom(symptom, chip); });
      symptomChoiceContainer.appendChild(chip);
    });

    btnCheck.disabled = true;
    checkHint.classList.remove("hidden");
  }

  btnToPhase2.addEventListener("click", function() {
    buildPhase2();
    setPhase(2);
  });

  function toggleSymptom(symptom, chip) {
    if (selectedSymptome.has(symptom)) {
      selectedSymptome.delete(symptom);
      chip.classList.remove("selected");
    } else {
      selectedSymptome.add(symptom);
      chip.classList.add("selected");
    }
    updateCheckButton();
  }

  function chooseIcd(code, chip) {
    selectedIcd = code;
    icdChoiceContainer.querySelectorAll(".chip").forEach(function(c) { c.classList.remove("selected"); });
    chip.classList.add("selected");
    updateCheckButton();
  }

  function updateCheckButton() {
    const ready = selectedSymptome.size > 0 && selectedIcd;
    btnCheck.disabled = !ready;
    checkHint.classList.toggle("hidden", ready);
  }

  btnCheck.addEventListener("click", evaluate);

  function evaluate() {
    if (!currentCase) return;

    const correctSet = new Set(currentCase.leitsymptome_richtig);
    let correctCount = 0;

    symptomChoiceContainer.querySelectorAll(".chip").forEach(function(chip) {
      const symptom = chip.textContent;
      const isSelected = selectedSymptome.has(symptom);
      const isCorrect = correctSet.has(symptom);
      if (isSelected && isCorrect) correctCount++;
    });

    const icdCorrect = selectedIcd === currentCase.icd;
    const maxPoints = correctSet.size + 1;
    const points = correctCount + (icdCorrect ? 1 : 0);

    progress.solved[currentCase.id] = { points: points, maxPoints: maxPoints };
    saveProgress(progress);
    updateScoreDisplay();
    updateStreak();

    renderPhase3(correctSet, icdCorrect, points, maxPoints);
    setPhase(3);

    // Auto-scroll to top
    setTimeout(function() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  }

  function renderPhase3(correctSet, icdCorrect, points, maxPoints) {
    // Feedback message
    const ratio = points / maxPoints;
    let msgClass, msgText;
    if (ratio === 1) {
      msgClass = "great";
      msgText = getRandomMsg(FEEDBACK_MESSAGES.perfect);
    } else if (ratio >= 0.75) {
      msgClass = "good";
      msgText = getRandomMsg(FEEDBACK_MESSAGES.great);
    } else if (ratio >= 0.5) {
      msgClass = "okay";
      msgText = getRandomMsg(FEEDBACK_MESSAGES.good);
    } else {
      msgClass = "try-again";
      msgText = getRandomMsg(FEEDBACK_MESSAGES.tryAgain);
    }
    feedbackMsg.className = "feedback-message " + msgClass;
    feedbackMsg.textContent = msgText;

    icdResult.textContent = icdCorrect
      ? "✓ Richtig: " + currentCase.icd + " – " + ICD_GRUPPEN[currentCase.icd] + " (" + currentCase.diagnose_text + ")"
      : "✗ Du hast " + (selectedIcd ? selectedIcd + " – " + ICD_GRUPPEN[selectedIcd] : "nichts") + " gewählt. Richtig ist: " + currentCase.icd + " – " + ICD_GRUPPEN[currentCase.icd] + " (" + currentCase.diagnose_text + ")";

    resultChips.innerHTML = "";
    symptomPool.forEach(function(symptom) {
      const isSelected = selectedSymptome.has(symptom);
      const isCorrect = correctSet.has(symptom);

      const wrap = document.createElement("div");
      wrap.style.width = "100%";

      const chip = document.createElement("span");
      chip.className = "chip";
      if (isSelected && isCorrect) {
        chip.classList.add("correct");
        chip.innerHTML = symptom + ' <span class="chip-mark">✓</span>';
      } else if (isSelected && !isCorrect) {
        chip.classList.add("wrong");
        chip.innerHTML = symptom + ' <span class="chip-mark">✗</span>';
      } else if (!isSelected && isCorrect) {
        chip.classList.add("missed");
        chip.innerHTML = symptom + ' <span class="chip-mark">!</span>';
      } else {
        chip.innerHTML = symptom;
      }

      const explain = document.createElement("p");
      explain.className = "per-chip-explain";
      explain.textContent = (currentCase.leitsymptome_erklaerung && currentCase.leitsymptome_erklaerung[symptom]) || "";

      wrap.appendChild(chip);
      wrap.appendChild(explain);
      resultChips.appendChild(wrap);
    });

    erklaerungKurz.textContent = currentCase.erklaerung_kurz;

    elementarList.innerHTML = "";
    (currentCase.elementarstoerungen || []).forEach(function(item) {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = item;
      elementarList.appendChild(chip);
    });

    if (currentCase.hat_diagramm && currentCase.diagramm_typ) {
      diagrammContainer.innerHTML = renderDiagramm(currentCase.diagramm_typ);
      diagrammContainer.classList.remove("hidden");
    } else {
      diagrammContainer.innerHTML = "";
      diagrammContainer.classList.add("hidden");
    }

    erklaerungDetail.textContent = currentCase.erklaerung_detail;

    // Reset accordion
    btnWarum.classList.remove("open");
    detailBox.classList.remove("open");
  }

  // Accordion toggle
  btnWarum.addEventListener("click", function() {
    const isOpen = btnWarum.classList.contains("open");
    btnWarum.classList.toggle("open");
    detailBox.classList.toggle("open");
  });

  function goBackToList() {
    currentCase = null;
    renderCaseList();
    showScreen("screenList");
  }

  btnNext.addEventListener("click", goBackToList);
  btnBack.addEventListener("click", goBackToList);
  icdFilter.addEventListener("change", renderCaseList);

  // ===== EXAM SIMULATION =====
  btnExam.addEventListener("click", function() {
    startExam();
  });

  function startExam() {
    examCases = shuffle(FAELLE).slice(0, 28);
    examIndex = 0;
    examAnswers = [];
    showExamCase();
    showScreen("screenExam");
  }

  function showExamCase() {
    const fall = examCases[examIndex];
    examSelectedIcd = null;
    examSelectedSymptome = new Set();

    examCounter.textContent = (examIndex + 1) + " / 28";
    examProgressFill.style.width = Math.round((examIndex / 28) * 100) + "%";
    examVignetteText.textContent = fall.vignette;

    // ICD chips
    examIcdContainer.innerHTML = "";
    Object.keys(ICD_GRUPPEN).forEach(function(code) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = code + " – " + ICD_GRUPPEN[code];
      chip.addEventListener("click", function() {
        examSelectedIcd = code;
        examIcdContainer.querySelectorAll(".chip").forEach(function(c) { c.classList.remove("selected"); });
        chip.classList.add("selected");
        updateExamButton();
      });
      examIcdContainer.appendChild(chip);
    });

    // Symptom chips
    examSymptomPool = shuffle([].concat(fall.leitsymptome_richtig, fall.leitsymptome_distraktoren));
    examSymptomContainer.innerHTML = "";
    examSymptomPool.forEach(function(symptom) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.textContent = symptom;
      chip.addEventListener("click", function() {
        if (examSelectedSymptome.has(symptom)) {
          examSelectedSymptome.delete(symptom);
          chip.classList.remove("selected");
        } else {
          examSelectedSymptome.add(symptom);
          chip.classList.add("selected");
        }
        updateExamButton();
      });
      examSymptomContainer.appendChild(chip);
    });

    btnExamNext.disabled = true;
    examCheckHint.classList.remove("hidden");

    // Update button text
    btnExamNext.textContent = examIndex === 27 ? "Auswertung anzeigen" : "Nächster Fall";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateExamButton() {
    const ready = examSelectedSymptome.size > 0 && examSelectedIcd;
    btnExamNext.disabled = !ready;
    examCheckHint.classList.toggle("hidden", ready);
  }

  btnExamNext.addEventListener("click", function() {
    // Save answer
    examAnswers.push({
      fall: examCases[examIndex],
      selectedIcd: examSelectedIcd,
      selectedSymptome: new Set(examSelectedSymptome),
      symptomPool: examSymptomPool.slice()
    });

    examIndex++;
    if (examIndex < 28) {
      showExamCase();
    } else {
      showExamResults();
    }
  });

  btnAbortExam.addEventListener("click", function() {
    showConfirm("Prüfung wirklich abbrechen? Dein Fortschritt geht verloren.", function() {
      updateHome();
      showScreen("screenHome");
    });
  });

  function showExamResults() {
    let totalPoints = 0;
    let totalMax = 0;

    let resultsHTML = "";
    examAnswers.forEach(function(answer, i) {
      const fall = answer.fall;
      const correctSet = new Set(fall.leitsymptome_richtig);
      let correctCount = 0;
      answer.selectedSymptome.forEach(function(s) {
        if (correctSet.has(s)) correctCount++;
      });
      const icdCorrect = answer.selectedIcd === fall.icd;
      const maxPoints = correctSet.size + 1;
      const points = correctCount + (icdCorrect ? 1 : 0);
      totalPoints += points;
      totalMax += maxPoints;

      resultsHTML += '<div class="exam-case-result icd-' + fall.icd + '">';
      resultsHTML += '<div class="case-number">Fall ' + (i + 1) + ' · ' + fall.icd + ' – ' + ICD_GRUPPEN[fall.icd] + ' · ' + points + '/' + maxPoints + ' Punkte</div>';
      resultsHTML += '<div class="vignette-preview">' + fall.vignette + '</div>';

      // ICD result
      resultsHTML += '<div class="icd-result" style="margin-bottom:10px">' +
        (icdCorrect
          ? "✓ Richtig: " + fall.icd + " (" + fall.diagnose_text + ")"
          : "✗ Gewählt: " + answer.selectedIcd + " · Richtig: " + fall.icd + " (" + fall.diagnose_text + ")") +
        '</div>';

      // Symptom results
      answer.symptomPool.forEach(function(symptom) {
        const isSelected = answer.selectedSymptome.has(symptom);
        const isCorrect = correctSet.has(symptom);
        let chipClass = "chip";
        let mark = "";
        if (isSelected && isCorrect) { chipClass += " correct"; mark = " ✓"; }
        else if (isSelected && !isCorrect) { chipClass += " wrong"; mark = " ✗"; }
        else if (!isSelected && isCorrect) { chipClass += " missed"; mark = " !"; }
        resultsHTML += '<span class="' + chipClass + '" style="margin:3px;font-size:0.82rem;min-height:32px;padding:6px 12px">' + symptom + mark + '</span>';
      });

      // Explanation
      resultsHTML += '<div class="merksatz-box" style="margin-top:12px"><p style="font-size:0.88rem">' + fall.erklaerung_kurz + '</p></div>';
      resultsHTML += '</div>';
    });

    const pct = totalMax > 0 ? Math.round(totalPoints / totalMax * 100) : 0;
    let gradeText = pct >= 90 ? "Ausgezeichnet! 🌟" : pct >= 75 ? "Sehr gut! 💪" : pct >= 60 ? "Bestanden! 📚" : "Weiter üben! 🌱";

    examResultsSummary.innerHTML =
      '<div class="exam-score-big">' + pct + '%</div>' +
      '<span class="exam-score-label">' + totalPoints + ' von ' + totalMax + ' Punkten · ' + gradeText + '</span>';

    examResultsList.innerHTML = resultsHTML;
    showScreen("screenExamResults");
  }

  btnExamDone.addEventListener("click", function() {
    updateHome();
    showScreen("screenHome");
  });

  // ===== INIT =====
  // Tab-Icons als SVG injizieren
  if (typeof APP_ICONS !== "undefined") {
    var ti = document.getElementById("tabIconHome"); if (ti) ti.innerHTML = APP_ICONS.tab_home;
    ti = document.getElementById("tabIconList"); if (ti) ti.innerHTML = APP_ICONS.tab_cases;
    ti = document.getElementById("tabIconGames"); if (ti) ti.innerHTML = APP_ICONS.tab_games;
    ti = document.getElementById("tabIconVisual"); if (ti) ti.innerHTML = APP_ICONS.tab_visual;
    ti = document.getElementById("tabIconProfile"); if (ti) ti.innerHTML = APP_ICONS.tab_profile;
  }

  populateIcdFilter();
  updateScoreDisplay();
  updateHome();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
      navigator.serviceWorker.register("service-worker.js").catch(function() {});
    });
  }
})();
