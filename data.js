// Falldaten für Psychiatrie-Prüfungsvorbereitung
// Drei-Phasen-Format: Vignette -> ICD-Gruppe + Leitsymptome -> Auflösung

const ICD_GRUPPEN = {
  "F0": "Organische psychische Störungen",
  "F1": "Substanzbedingte Störungen",
  "F2": "Schizophrenie, schizotype und wahnhafte Störungen",
  "F3": "Affektive Störungen",
  "F4": "Neurotische, Belastungs- und somatoforme Störungen",
  "F5": "Verhaltensauffälligkeiten mit körperlichen Faktoren",
  "F6": "Persönlichkeits- und Verhaltensstörungen",
  "F7": "Intelligenzminderung",
  "F8": "Entwicklungsstörungen",
  "F9": "Störungen mit Beginn in Kindheit/Jugend"
};

const FAELLE = [

// ===== F0: Organische psychische Störungen =====
{
  "id": 1,
  "vignette": "Frau Albrecht, 78 Jahre, vergisst zunehmend Termine und legt Gegenstände an ungewöhnliche Orte. Seit etwa einem Jahr wiederholt sie im Gespräch dieselben Fragen. Die Tochter berichtet, sie verlaufe sich neuerdings im eigenen Wohnviertel. Im Alltag kommt sie mit Kochen und Bankgeschäften noch zurecht, braucht aber mehr Zeit.",
  "icd": "F0",
  "diagnose_text": "Demenz bei Alzheimer-Krankheit, leichte Ausprägung (F00.0)",
  "leitsymptome_richtig": ["Kurzzeitgedächtnisstörung", "Wiederholtes Nachfragen", "Örtliche Orientierungsstörung", "Schleichender Beginn"],
  "leitsymptome_distraktoren": ["Fluktuierender Tagesverlauf", "Optische Halluzinationen", "Plötzlicher Beginn binnen Stunden"],
  "leitsymptome_erklaerung": {
    "Kurzzeitgedächtnisstörung": "Richtig — das Vergessen von Terminen und Verlegen von Gegenständen zeigt eine gestörte Merkfähigkeit.",
    "Wiederholtes Nachfragen": "Richtig — dieselben Fragen erneut zu stellen ist klassisch für eine beginnende Gedächtnisstörung.",
    "Örtliche Orientierungsstörung": "Richtig — sich im eigenen Wohnviertel zu verlaufen zeigt eine beginnende Orientierungsstörung.",
    "Schleichender Beginn": "Richtig — die Symptome entwickelten sich über etwa ein Jahr, nicht akut.",
    "Fluktuierender Tagesverlauf": "Falsch — das ist typisch für ein Delir, nicht für die schleichend fortschreitende Alzheimer-Demenz.",
    "Optische Halluzinationen": "Falsch — keine Halluzinationen beschrieben; eher typisch für Lewy-Body-Demenz oder Delir.",
    "Plötzlicher Beginn binnen Stunden": "Falsch — Alzheimer-Demenz beginnt schleichend über Monate bis Jahre, nicht akut."
  },
  "elementarstoerungen": ["Gedächtnis", "Orientierung"],
  "erklaerung_kurz": "Schleichend progrediente Gedächtnis- und Orientierungsstörung bei erhaltener Alltagskompetenz spricht für eine leichte Alzheimer-Demenz.",
  "erklaerung_detail": "Die Alzheimer-Demenz (F00) ist durch einen schleichenden Beginn und langsam progredienten Verlauf gekennzeichnet, beginnend mit Störungen des Kurzzeitgedächtnisses. Im Unterschied zum Delir fehlt eine Bewusstseinsstörung und der Verlauf fluktuiert nicht über den Tag. Eine vaskuläre Demenz wäre wahrscheinlicher bei stufenförmigem Verlauf und vaskulären Risikofaktoren bzw. fokal-neurologischen Zeichen. Da die Patientin noch weitgehend selbstständig ist, wird die leichte Ausprägung kodiert.",
  "hat_diagramm": false
},
{
  "id": 2,
  "vignette": "Herr Brandt, 81 Jahre, kann sich seit Monaten nicht mehr an den Weg zum Supermarkt erinnern und verwechselt seine Enkelkinder. Er benötigt inzwischen Hilfe beim Anziehen und Zubereiten von Mahlzeiten. Die Ehefrau berichtet zunehmende Reizbarkeit und gelegentliches nächtliches Umherwandern. Eine klare Bewusstseinsstörung besteht nicht.",
  "icd": "F0",
  "diagnose_text": "Demenz bei Alzheimer-Krankheit, mittelschwere Ausprägung (F00.1)",
  "leitsymptome_richtig": ["Beeinträchtigung der Alltagskompetenz", "Personenverkennung", "Reizbarkeit", "Nächtliche Unruhe"],
  "leitsymptome_distraktoren": ["Bewusstseinstrübung", "Akut aufgetretene Sprachstörung", "Halluzinationen mit Fieber"],
  "leitsymptome_erklaerung": {
    "Beeinträchtigung der Alltagskompetenz": "Richtig — Hilfebedarf bei Anziehen und Kochen zeigt den Übergang zur mittelschweren Demenz.",
    "Personenverkennung": "Richtig — die Verwechslung der Enkelkinder zeigt eine fortgeschrittene Gedächtnis- und Erkennungsstörung.",
    "Reizbarkeit": "Richtig — Verhaltensauffälligkeiten wie Reizbarkeit treten häufig im mittelschweren Stadium auf.",
    "Nächtliche Unruhe": "Richtig — nächtliches Umherwandern ('Sundowning') ist typisch für mittelschwere Demenzstadien.",
    "Bewusstseinstrübung": "Falsch — explizit ausgeschlossen; eine Bewusstseinsstörung würde für ein Delir sprechen.",
    "Akut aufgetretene Sprachstörung": "Falsch — der Verlauf ist schleichend über Monate, kein akutes Ereignis beschrieben.",
    "Halluzinationen mit Fieber": "Falsch — kein Fieber oder Hinweis auf akute Infektion beschrieben; das würde auf ein Delir hindeuten."
  },
  "elementarstoerungen": ["Gedächtnis", "Orientierung", "Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Zunehmender Hilfebedarf im Alltag, Personenverkennung und Verhaltensauffälligkeiten ohne Bewusstseinsstörung zeigen den Übergang in eine mittelschwere Demenz.",
  "erklaerung_detail": "Im mittelschweren Stadium der Alzheimer-Demenz (F00.1) nimmt die Alltagskompetenz deutlich ab, hinzu kommen Verhaltens- und psychische Symptome wie Reizbarkeit und nächtliche Unruhe. Die erhaltene Wachheit ohne Fluktuation grenzt vom Delir ab, das akut auftritt und meist eine erkennbare somatische Ursache hat. Eine vaskuläre Genese wäre bei abruptem, stufenförmigem Verlauf oder fokalneurologischen Defiziten zu erwägen, die hier fehlen.",
  "hat_diagramm": false
},
{
  "id": 3,
  "vignette": "Herr Cyrus, 69 Jahre, erlitt vor zwei Jahren mehrere kleine Schlaganfälle. Seither verschlechtert sich sein Gedächtnis stufenweise, nicht gleichmäßig. Nach jedem Ereignis kam es zu einem plötzlichen Leistungsabfall mit anschließender Phase relativer Stabilität. Zusätzlich besteht eine leichte Gangunsicherheit und eine verwaschene Sprache.",
  "icd": "F0",
  "diagnose_text": "Vaskuläre Demenz (F01)",
  "leitsymptome_richtig": ["Stufenförmiger Verlauf", "Fokal-neurologische Begleitsymptome", "Zerebrovaskuläre Vorgeschichte", "Kognitiver Abbau nach Schlaganfällen"],
  "leitsymptome_distraktoren": ["Schleichender, gleichmäßiger Beginn", "Frühe Persönlichkeitsveränderung als Erstsymptom", "Halluzinationen im Vordergrund"],
  "leitsymptome_erklaerung": {
    "Stufenförmiger Verlauf": "Richtig — die Verschlechterung in Schüben nach jedem Ereignis ist typisch für die vaskuläre Demenz.",
    "Fokal-neurologische Begleitsymptome": "Richtig — Gangunsicherheit und verwaschene Sprache zeigen begleitende neurologische Herdzeichen.",
    "Zerebrovaskuläre Vorgeschichte": "Richtig — die mehrfachen kleinen Schlaganfälle sind die ursächliche Grunderkrankung.",
    "Kognitiver Abbau nach Schlaganfällen": "Richtig — der zeitliche Zusammenhang zu den Insulten stützt die vaskuläre Genese.",
    "Schleichender, gleichmäßiger Beginn": "Falsch — das ist charakteristisch für Alzheimer-Demenz, hier liegt ein stufenförmiger Verlauf vor.",
    "Frühe Persönlichkeitsveränderung als Erstsymptom": "Falsch — das wäre typisch für eine frontotemporale Demenz, hier steht der kognitive Abbau im Vordergrund.",
    "Halluzinationen im Vordergrund": "Falsch — keine Halluzinationen beschrieben; das wäre eher bei Lewy-Body-Demenz zu erwarten."
  },
  "elementarstoerungen": ["Gedächtnis", "Orientierung", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Ein stufenförmiger kognitiver Abbau nach mehreren Schlaganfällen mit neurologischen Herdzeichen ist typisch für eine vaskuläre Demenz.",
  "erklaerung_detail": "Die vaskuläre Demenz (F01) unterscheidet sich von der Alzheimer-Demenz durch den stufenförmigen statt schleichend-progredienten Verlauf und durch begleitende neurologische Herdsymptome wie Gangstörung oder Dysarthrie. Die zeitliche Kopplung an zerebrovaskuläre Ereignisse stützt die Diagnose. Bildgebung mit Nachweis multipler Infarkte sichert sie zusätzlich. Eine Mischform aus vaskulärer und Alzheimer-Demenz ist häufig und sollte im Verlauf bedacht werden.",
  "hat_diagramm": false
},
{
  "id": 4,
  "vignette": "Herr Dahmen, 58 Jahre, fällt seit über einem Jahr durch zunehmend taktloses, distanzloses Verhalten gegenüber Kollegen auf. Er hat seinen Job verloren, nachdem er wiederholt unpassende Witze in Besprechungen machte. Die Familie berichtet einen deutlichen Verlust von Empathie und ein verändertes Essverhalten mit Heißhunger auf Süßes. Das Gedächtnis ist auffällig wenig beeinträchtigt.",
  "icd": "F0",
  "diagnose_text": "Frontotemporale Demenz / Organische Persönlichkeitsstörung (F07.0)",
  "leitsymptome_richtig": ["Distanzlosigkeit", "Empathieverlust", "Verändertes Essverhalten", "Relativ erhaltenes Gedächtnis"],
  "leitsymptome_distraktoren": ["Führende Gedächtnisstörung", "Akute Verwirrtheit", "Optische Halluzinationen"],
  "leitsymptome_erklaerung": {
    "Distanzlosigkeit": "Richtig — taktloses, distanzloses Sozialverhalten ist ein Kernsymptom der frontotemporalen Demenz.",
    "Empathieverlust": "Richtig — der berichtete Verlust von Mitgefühl ist typisch für eine Schädigung frontaler Hirnareale.",
    "Verändertes Essverhalten": "Richtig — Heißhunger auf Süßes ist ein klassisches Begleitsymptom frontotemporaler Veränderungen.",
    "Relativ erhaltenes Gedächtnis": "Richtig — im Gegensatz zur Alzheimer-Demenz steht hier die Persönlichkeitsveränderung im Vordergrund, nicht das Gedächtnis.",
    "Führende Gedächtnisstörung": "Falsch — das Gedächtnis ist explizit wenig beeinträchtigt, im Gegensatz zur Alzheimer-Demenz.",
    "Akute Verwirrtheit": "Falsch — kein akutes Verwirrtheitsbild, sondern ein schleichender Persönlichkeitswandel über ein Jahr.",
    "Optische Halluzinationen": "Falsch — keine Halluzinationen beschrieben."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik", "Sozialverhalten"],
  "erklaerung_kurz": "Frühe Persönlichkeits- und Verhaltensänderung bei relativ erhaltenem Gedächtnis spricht für eine frontotemporale Demenz mit organischer Persönlichkeitsveränderung.",
  "erklaerung_detail": "Die frontotemporale Demenz beginnt charakteristischerweise mit Verhaltens- und Persönlichkeitsveränderungen wie Distanzlosigkeit, Enthemmung und verändertem Essverhalten, während das episodische Gedächtnis lange relativ erhalten bleibt. Dies unterscheidet sie von der Alzheimer-Demenz, bei der Gedächtnisstörungen führend sind. Die organische Genese wird durch die strukturelle Hirnveränderung angenommen, eine primär psychiatrische Persönlichkeitsstörung beginnt dagegen typischerweise schon im jungen Erwachsenenalter, nicht erst mit Mitte 50.",
  "hat_diagramm": false
},
{
  "id": 5,
  "vignette": "Frau Ebert, 74 Jahre, wird drei Tage nach einer Hüftoperation plötzlich nachts unruhig, redet wirres Zeug und erkennt das Pflegepersonal nicht wieder. Tagsüber ist sie zeitweise klar und orientiert, abends wieder verwirrt. Im Labor zeigt sich ein Harnwegsinfekt mit erhöhten Entzündungswerten.",
  "icd": "F0",
  "diagnose_text": "Delir bei Harnwegsinfekt (F05.0)",
  "leitsymptome_richtig": ["Akuter Beginn", "Fluktuierender Verlauf", "Bewusstseinsstörung", "Nachweisbare somatische Ursache"],
  "leitsymptome_distraktoren": ["Schleichender Beginn über Monate", "Konstant gleichbleibende Symptomatik", "Fehlende somatische Auffälligkeiten"],
  "leitsymptome_erklaerung": {
    "Akuter Beginn": "Richtig — die Symptomatik trat innerhalb von Tagen nach der Operation auf.",
    "Fluktuierender Verlauf": "Richtig — der Wechsel zwischen klaren und verwirrten Phasen über den Tag ist ein Leitsymptom des Delirs.",
    "Bewusstseinsstörung": "Richtig — das Nicht-Erkennen des Personals und wirres Reden zeigen eine Bewusstseinsstörung.",
    "Nachweisbare somatische Ursache": "Richtig — der Harnwegsinfekt mit erhöhten Entzündungswerten ist die organische Ursache.",
    "Schleichender Beginn über Monate": "Falsch — das Delir trat akut innerhalb weniger Tage auf, nicht schleichend.",
    "Konstant gleichbleibende Symptomatik": "Falsch — typisch ist gerade die Fluktuation über den Tag, nicht eine konstante Symptomatik.",
    "Fehlende somatische Auffälligkeiten": "Falsch — der Harnwegsinfekt mit Entzündungswerten ist eine klare somatische Auffälligkeit."
  },
  "elementarstoerungen": ["Bewusstsein", "Orientierung", "Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Akuter, fluktuierender Verlauf mit Bewusstseinsstörung nach Operation und Infekt ist typisch für ein Delir.",
  "erklaerung_detail": "Das Delir (F05) ist durch akuten Beginn, fluktuierenden Tagesverlauf und eine Störung von Bewusstsein und Aufmerksamkeit gekennzeichnet, verursacht durch eine fassbare somatische Erkrankung — hier ein Harnwegsinfekt, postoperativ begünstigt. Die Abgrenzung zur Demenz erfolgt über den akuten Beginn und die Reversibilität nach Behandlung der Grunderkrankung. Eine vorbestehende Demenz erhöht das Delirrisiko und sollte nach Abklingen der akuten Episode ausgeschlossen werden.",
  "hat_diagramm": false
},
{
  "id": 6,
  "vignette": "Herr Fink, 66 Jahre, wird am zweiten Tag nach einer Bauchoperation zunehmend agitiert, zieht sich Infusionsleitungen heraus und spricht mit nicht vorhandenen Personen im Zimmer. Er ist zeitlich und örtlich nicht orientiert, der Zustand wechselt innerhalb von Stunden. Vor der Operation war er kognitiv unauffällig.",
  "icd": "F0",
  "diagnose_text": "Postoperatives Delir (F05.0)",
  "leitsymptome_richtig": ["Postoperativer akuter Beginn", "Agitation", "Optische Halluzinationen", "Desorientierung"],
  "leitsymptome_distraktoren": ["Vorbestehende kognitive Einschränkung", "Schleichende Verschlechterung über Jahre", "Stabile Orientierung"],
  "leitsymptome_erklaerung": {
    "Postoperativer akuter Beginn": "Richtig — die Symptome traten erst nach dem operativen Eingriff auf.",
    "Agitation": "Richtig — das Herausziehen von Infusionsleitungen zeigt psychomotorische Unruhe.",
    "Optische Halluzinationen": "Richtig — das Sprechen mit nicht vorhandenen Personen ist eine optische Halluzination.",
    "Desorientierung": "Richtig — die fehlende zeitliche und örtliche Orientierung ist ein Kernsymptom.",
    "Vorbestehende kognitive Einschränkung": "Falsch — vor der Operation war er explizit kognitiv unauffällig.",
    "Schleichende Verschlechterung über Jahre": "Falsch — der Beginn war akut, innerhalb von Tagen nach der Operation.",
    "Stabile Orientierung": "Falsch — die Orientierung ist explizit gestört und wechselt im Stundenverlauf."
  },
  "elementarstoerungen": ["Bewusstsein", "Wahrnehmung", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Akute postoperative Verwirrtheit mit Halluzinationen und fluktuierender Orientierung bei zuvor kognitiv unauffälliger Person ist ein klassisches postoperatives Delir.",
  "erklaerung_detail": "Postoperative Delire entstehen durch das Zusammenspiel von operativem Stress, Narkose, Schmerzmitteln und oft unerkannten somatischen Komplikationen. Charakteristisch sind der akute Beginn, die Fluktuation über Stunden und produktiv-psychotische Symptome wie Halluzinationen. Die zuvor unauffällige Kognition spricht gegen eine zugrunde liegende Demenz. Therapeutisch steht die Behandlung der Ursache im Vordergrund, nicht primär eine antipsychotische Dauertherapie.",
  "hat_diagramm": false
},
{
  "id": 7,
  "vignette": "Herr Grothe, 44 Jahre, erlitt vor sechs Monaten ein Schädel-Hirn-Trauma nach einem Verkehrsunfall. Seither ist er nach Aussage seiner Frau deutlich reizbarer, impulsiver und zeigt wenig Rücksicht auf andere. Kognitive Leistungstests zeigen nur leichte Auffälligkeiten. Vor dem Unfall sei er ein ausgeglichener, zurückhaltender Mensch gewesen.",
  "icd": "F0",
  "diagnose_text": "Organische Persönlichkeitsstörung nach Schädel-Hirn-Trauma (F07.0)",
  "leitsymptome_richtig": ["Persönlichkeitsveränderung nach Hirnschädigung", "Reizbarkeit", "Impulsivität", "Geringe Rücksichtnahme"],
  "leitsymptome_distraktoren": ["Führende Gedächtnisstörung", "Halluzinationen", "Bewusstseinstrübung"],
  "leitsymptome_erklaerung": {
    "Persönlichkeitsveränderung nach Hirnschädigung": "Richtig — der klare zeitliche Zusammenhang zum Trauma stützt die organische Genese.",
    "Reizbarkeit": "Richtig — die erhöhte Reizbarkeit nach dem Unfall ist ein typisches Symptom.",
    "Impulsivität": "Richtig — impulsives Verhalten nach frontaler Hirnschädigung ist charakteristisch.",
    "Geringe Rücksichtnahme": "Richtig — verminderte Empathie und Rücksichtnahme zeigen eine frontale Funktionsstörung.",
    "Führende Gedächtnisstörung": "Falsch — die kognitiven Tests zeigen nur leichte Auffälligkeiten, das Gedächtnis steht nicht im Vordergrund.",
    "Halluzinationen": "Falsch — keine Halluzinationen beschrieben.",
    "Bewusstseinstrübung": "Falsch — keine Bewusstseinsstörung; der Patient ist klar und wach."
  },
  "elementarstoerungen": ["Affektivität", "Impulskontrolle", "Sozialverhalten"],
  "erklaerung_kurz": "Eine anhaltende Wesensänderung mit Reizbarkeit und Impulsivität nach Schädel-Hirn-Trauma ist typisch für eine organische Persönlichkeitsstörung.",
  "erklaerung_detail": "Die organische Persönlichkeitsstörung (F07.0) entsteht durch eine fassbare Hirnschädigung, hier ein Trauma, und äußert sich vor allem in Veränderungen von Affekt, Impulskontrolle und Sozialverhalten, ohne dass kognitive Funktionen wie Gedächtnis wesentlich betroffen sein müssen. Die klare zeitliche Zuordnung zum Unfall und der Kontrast zur früheren ausgeglichenen Persönlichkeit grenzen sie von einer primären (entwicklungsbedingten) Persönlichkeitsstörung ab, die schon im Jugendalter beginnt.",
  "hat_diagramm": false
},
{
  "id": 8,
  "vignette": "Herr Heller, 52 Jahre, hatte vor einem Jahr eine schwere Kohlenmonoxidvergiftung. Seither kann er sich neue Informationen kaum noch merken, erfindet auf Nachfrage plausible, aber falsche Geschichten über seinen Tagesablauf. Sein Langzeitgedächtnis und seine sonstigen kognitiven Fähigkeiten sind weitgehend intakt, er wirkt im Gespräch klar und aufmerksam.",
  "icd": "F0",
  "diagnose_text": "Organisches amnestisches Syndrom (F04)",
  "leitsymptome_richtig": ["Schwere Merkfähigkeitsstörung", "Konfabulationen", "Erhaltenes Langzeitgedächtnis", "Erhaltene sonstige kognitive Funktionen"],
  "leitsymptome_distraktoren": ["Globale Demenz mit Persönlichkeitsabbau", "Bewusstseinsstörung", "Halluzinationen im Vordergrund"],
  "leitsymptome_erklaerung": {
    "Schwere Merkfähigkeitsstörung": "Richtig — neue Informationen können nicht mehr gespeichert werden, das Kernsymptom des amnestischen Syndroms.",
    "Konfabulationen": "Richtig — das Erfinden plausibler, aber falscher Geschichten ist typisch für ein amnestisches Syndrom.",
    "Erhaltenes Langzeitgedächtnis": "Richtig — im Gegensatz zur Demenz bleibt hier das Altgedächtnis relativ intakt.",
    "Erhaltene sonstige kognitive Funktionen": "Richtig — Aufmerksamkeit und sonstige Kognition sind isoliert vom Gedächtnis erhalten.",
    "Globale Demenz mit Persönlichkeitsabbau": "Falsch — es liegt eine isolierte Gedächtnisstörung vor, kein globaler kognitiver Abbau.",
    "Bewusstseinsstörung": "Falsch — der Patient ist klar und aufmerksam, keine Bewusstseinsstörung.",
    "Halluzinationen im Vordergrund": "Falsch — keine Halluzinationen beschrieben."
  },
  "elementarstoerungen": ["Gedächtnis"],
  "erklaerung_kurz": "Eine isolierte schwere Merkfähigkeitsstörung mit Konfabulationen nach hypoxischer Hirnschädigung entspricht einem organischen amnestischen Syndrom.",
  "erklaerung_detail": "Das organische amnestische Syndrom (F04) ist durch eine isolierte, schwere Störung des Kurz- und mittelfristigen Gedächtnisses bei relativ erhaltenen anderen kognitiven Funktionen charakterisiert, oft mit Konfabulationen einhergehend. Ursache sind Schädigungen limbischer Strukturen, hier durch Hypoxie infolge der CO-Vergiftung. Die Abgrenzung zur Demenz liegt im fehlenden globalen Abbau, die Abgrenzung zum Korsakow-Syndrom liegt in der nicht-alkoholischen Ätiologie (dort wäre F1x.6 korrekt).",
  "hat_diagramm": false
},
{
  "id": 9,
  "vignette": "Frau Imhof, 70 Jahre, klagt seit etwa sechs Monaten über gelegentliches Vergessen von Namen und Verlegen von Schlüsseln. Sie ist sich dieser Schwierigkeiten bewusst und kompensiert sie durch Notizzettel. Im Alltag, bei der Haushaltsführung und im sozialen Leben zeigt sich keine Einschränkung. Eine neuropsychologische Testung zeigt nur minimale Abweichungen von der Altersnorm.",
  "icd": "F0",
  "diagnose_text": "Leichte kognitive Störung, organisch (F06.7)",
  "leitsymptome_richtig": ["Subjektiv bemerkte Gedächtnisschwäche", "Erhaltene Alltagskompetenz", "Kompensationsstrategien", "Nur minimale testpsychologische Abweichung"],
  "leitsymptome_distraktoren": ["Deutliche Beeinträchtigung der Alltagskompetenz", "Fehlendes Krankheitsbewusstsein", "Stufenförmiger Verlauf"],
  "leitsymptome_erklaerung": {
    "Subjektiv bemerkte Gedächtnisschwäche": "Richtig — die Patientin bemerkt ihre Schwierigkeiten selbst, was für eine leichte kognitive Störung typisch ist.",
    "Erhaltene Alltagskompetenz": "Richtig — Haushaltsführung und soziales Leben sind ausdrücklich nicht beeinträchtigt.",
    "Kompensationsstrategien": "Richtig — das Nutzen von Notizzetteln zeigt eine bewusste Kompensation, kein Krankheitsverlust.",
    "Nur minimale testpsychologische Abweichung": "Richtig — die Testung zeigt nur geringe Abweichungen, keine demenzielle Größenordnung.",
    "Deutliche Beeinträchtigung der Alltagskompetenz": "Falsch — explizit keine Einschränkung im Alltag, das würde für eine Demenz sprechen.",
    "Fehlendes Krankheitsbewusstsein": "Falsch — die Patientin ist sich ihrer Schwierigkeiten bewusst, anosognostisches Verhalten fehlt.",
    "Stufenförmiger Verlauf": "Falsch — kein stufenförmiger Verlauf beschrieben, sondern ein langsames, mildes Bemerken über Monate."
  },
  "elementarstoerungen": ["Gedächtnis"],
  "erklaerung_kurz": "Leichte, selbst bemerkte Gedächtnisschwäche ohne Beeinträchtigung der Alltagskompetenz entspricht einer leichten kognitiven Störung, nicht einer Demenz.",
  "erklaerung_detail": "Die leichte kognitive Störung (F06.7) beschreibt geringe kognitive Einbußen, die testpsychologisch nachweisbar, aber im Alltag noch gut kompensierbar sind — die entscheidende Abgrenzung zur Demenz, bei der die Alltagskompetenz beeinträchtigt ist. Erhaltenes Krankheitsbewusstsein und Kompensationsverhalten sind günstige Zeichen. Eine somatische oder beginnend neurodegenerative Ursache sollte abgeklärt und der Verlauf beobachtet werden, da ein Teil der Betroffenen im Verlauf eine Demenz entwickelt.",
  "hat_diagramm": false
},
{
  "id": 10,
  "vignette": "Herr Jansen, 73 Jahre, hat seit vier Jahren Morbus Parkinson mit Tremor und verlangsamten Bewegungen. In den letzten Monaten kommen Denkverlangsamung, Konzentrationsschwierigkeiten und gelegentliche visuelle Trugbilder hinzu, die er meist als solche erkennt. Seine Frau berichtet zudem starke Tagesschwankungen der Aufmerksamkeit.",
  "icd": "F0",
  "diagnose_text": "Demenz bei Parkinson-Krankheit (F02.3)",
  "leitsymptome_richtig": ["Vorbestehende Parkinson-Erkrankung", "Denkverlangsamung", "Visuelle Halluzinationen mit Realitätsbezug", "Schwankende Aufmerksamkeit"],
  "leitsymptome_distraktoren": ["Akuter Beginn ohne neurologische Vorerkrankung", "Führende Sprachstörung als Erstsymptom", "Vollständig fehlendes Krankheitsgefühl bezüglich der Trugbilder"],
  "leitsymptome_erklaerung": {
    "Vorbestehende Parkinson-Erkrankung": "Richtig — die Demenz entwickelt sich im Verlauf der seit Jahren bestehenden Parkinson-Erkrankung.",
    "Denkverlangsamung": "Richtig — eine subkortikale Verlangsamung des Denkens ist typisch für die Parkinson-Demenz.",
    "Visuelle Halluzinationen mit Realitätsbezug": "Richtig — visuelle Trugbilder, die als solche erkannt werden, sind charakteristisch für Parkinson- und Lewy-Body-Demenz.",
    "Schwankende Aufmerksamkeit": "Richtig — ausgeprägte Fluktuationen der Aufmerksamkeit sind ein Kernmerkmal.",
    "Akuter Beginn ohne neurologische Vorerkrankung": "Falsch — die Demenz entwickelt sich schleichend auf dem Boden der seit vier Jahren bestehenden Parkinson-Erkrankung.",
    "Führende Sprachstörung als Erstsymptom": "Falsch — im Vordergrund stehen Denkverlangsamung und Aufmerksamkeitsschwankungen, keine Sprachstörung.",
    "Vollständig fehlendes Krankheitsgefühl bezüglich der Trugbilder": "Falsch — die Trugbilder werden meist als solche erkannt, was für eine erhaltene Realitätsprüfung spricht."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration", "Wahrnehmung", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Eine demenzielle Entwicklung mit Denkverlangsamung, Aufmerksamkeitsschwankungen und erkannten visuellen Trugbildern bei bestehendem Morbus Parkinson kennzeichnet die Parkinson-Demenz.",
  "erklaerung_detail": "Die Demenz bei Parkinson-Krankheit (F02.3) entwickelt sich typischerweise mehrere Jahre nach Diagnosestellung der motorischen Erkrankung und zeigt ein subkortikales Profil mit Verlangsamung, Aufmerksamkeitsschwankungen und visuellen Halluzinationen, die im Gegensatz zu psychotischen Störungen meist mit erhaltener Realitätsprüfung einhergehen. Die Abgrenzung zur Lewy-Body-Demenz ist fließend; entscheidend für die Kodierung ist hier der zeitliche Vorlauf der motorischen Parkinson-Symptomatik um mehrere Jahre.",
  "hat_diagramm": false
},

// ===== F1: Substanzbedingte Störungen =====
{
  "id": 11,
  "vignette": "Herr Krause, 27 Jahre, wird von Freunden auf einer Feier mit lallender Sprache, Gangunsicherheit und deutlich verlangsamten Reaktionen aufgefunden. Er ist enthemmt, lacht unangemessen und reagiert gereizt auf Ansprache. Der Atem riecht stark nach Alkohol. Nach zwei Stunden Beobachtung normalisiert sich sein Zustand zunehmend.",
  "icd": "F1",
  "diagnose_text": "Akute Alkoholintoxikation (F10.0)",
  "leitsymptome_richtig": ["Lallende Sprache", "Gangunsicherheit", "Enthemmung", "Vorübergehender, rückbildungsfähiger Verlauf"],
  "leitsymptome_distraktoren": ["Vegetative Entzugssymptome", "Tagelang anhaltende Symptomatik", "Wahnhafte Eifersuchtsideen"],
  "leitsymptome_erklaerung": {
    "Lallende Sprache": "Richtig — Dysarthrie ist ein klassisches Zeichen der akuten Alkoholintoxikation.",
    "Gangunsicherheit": "Richtig — Ataxie gehört zu den typischen Intoxikationszeichen.",
    "Enthemmung": "Richtig — situativ unangepasstes Lachen und Gereiztheit zeigen die alkoholbedingte Enthemmung.",
    "Vorübergehender, rückbildungsfähiger Verlauf": "Richtig — die Besserung innerhalb von Stunden ist typisch für eine reine Intoxikation.",
    "Vegetative Entzugssymptome": "Falsch — es handelt sich um eine Intoxikation, nicht um einen Entzug; vegetative Entzugszeichen treten erst bei Absetzen auf.",
    "Tagelang anhaltende Symptomatik": "Falsch — die Intoxikation bildet sich innerhalb von Stunden zurück, nicht über Tage.",
    "Wahnhafte Eifersuchtsideen": "Falsch — keine Wahnsymptome beschrieben; das wäre eher bei chronischem Alkoholismus zu sehen."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Affektivität"],
  "erklaerung_kurz": "Vorübergehende Sprach- und Gangstörung mit Enthemmung nach Alkoholkonsum, die sich innerhalb von Stunden zurückbildet, entspricht einer akuten Alkoholintoxikation.",
  "erklaerung_detail": "Die akute Alkoholintoxikation (F10.0) zeigt dosisabhängig Dysarthrie, Ataxie, Enthemmung und Stimmungslabilität, die sich mit fallendem Blutalkoholspiegel zurückbilden. Die zeitliche Begrenzung auf wenige Stunden unterscheidet sie vom Entzugssyndrom, das erst beim Absinken des Spiegels nach chronischem Konsum auftritt und vegetative Symptome zeigt. Eine Abhängigkeit liegt erst vor, wenn Kontrollverlust, Toleranzentwicklung oder Entzugssymptome wiederholt auftreten.",
  "hat_diagramm": false
},
{
  "id": 12,
  "vignette": "Frau Lindner, 41 Jahre, trinkt seit Jahren täglich Wein. 18 Stunden nach der letzten Einnahme entwickelt sie Händezittern, starkes Schwitzen, Übelkeit und innere Unruhe. Sie berichtet von Angst und einem quälenden Verlangen nach Alkohol. Der Blutdruck ist erhöht, der Puls beschleunigt.",
  "icd": "F1",
  "diagnose_text": "Alkoholentzugssyndrom (F10.3)",
  "leitsymptome_richtig": ["Tremor", "Vegetative Symptome", "Craving", "Zeitlicher Bezug zu Konsumpause"],
  "leitsymptome_distraktoren": ["Enthemmung während fortlaufendem Konsum", "Bewusstseinsverlust ohne vegetative Zeichen", "Halluzinationen als führendes Symptom ohne vegetative Begleitung"],
  "leitsymptome_erklaerung": {
    "Tremor": "Richtig — Händezittern ist ein klassisches Entzugssymptom.",
    "Vegetative Symptome": "Richtig — Schwitzen, Tachykardie und Bluthochdruck zeigen die autonome Übererregung im Entzug.",
    "Craving": "Richtig — das quälende Verlangen nach Alkohol ist ein Kernsymptom des Entzugssyndroms.",
    "Zeitlicher Bezug zu Konsumpause": "Richtig — die Symptome begannen 18 Stunden nach der letzten Einnahme, typisch für den Entzug.",
    "Enthemmung während fortlaufendem Konsum": "Falsch — die Symptome treten gerade beim Absetzen auf, nicht während fortgesetztem Konsum.",
    "Bewusstseinsverlust ohne vegetative Zeichen": "Falsch — es liegt keine Bewusstseinsstörung vor, vegetative Zeichen sind im Gegenteil deutlich vorhanden.",
    "Halluzinationen als führendes Symptom ohne vegetative Begleitung": "Falsch — hier stehen vegetative Symptome im Vordergrund, keine Halluzinationen beschrieben."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Affektivität"],
  "erklaerung_kurz": "Vegetative Symptome und Craving nach Beendigung chronischen Alkoholkonsums kennzeichnen das unkomplizierte Alkoholentzugssyndrom.",
  "erklaerung_detail": "Das Alkoholentzugssyndrom (F10.3) entsteht durch Wegfall der dämpfenden Alkoholwirkung bei vorbestehender Toleranz und äußert sich in Tremor, vegetativer Übererregung, Angst und Craving, meist 6 bis 24 Stunden nach der letzten Einnahme. Ohne Delir oder Krampfanfälle spricht man vom unkomplizierten Entzug. Differentialdiagnostisch ist das Entzugsdelir (F10.4) abzugrenzen, das zusätzlich Bewusstseinsstörung und Halluzinationen zeigt und eine stationäre Überwachung erfordert.",
  "hat_diagramm": false
},
{
  "id": 13,
  "vignette": "Herr Marquardt, 49 Jahre, trinkt seit 20 Jahren täglich Bier und Schnaps in steigender Menge. Mehrere Versuche, das Trinken einzustellen, sind gescheitert. Er vernachlässigt zunehmend Arbeit und Familie zugunsten des Konsums und benötigt inzwischen deutlich mehr Alkohol als früher für die gleiche Wirkung. Trotz einer alkoholbedingten Lebererkrankung trinkt er weiter.",
  "icd": "F1",
  "diagnose_text": "Alkoholabhängigkeitssyndrom (F10.2)",
  "leitsymptome_richtig": ["Kontrollverlust", "Toleranzentwicklung", "Fortsetzung trotz schädlicher Folgen", "Vernachlässigung anderer Lebensbereiche"],
  "leitsymptome_distraktoren": ["Einmaliger Rauschzustand ohne Vorgeschichte", "Erfolgreiche Abstinenz ohne Rückfall", "Fehlende Toleranzsteigerung über die Jahre"],
  "leitsymptome_erklaerung": {
    "Kontrollverlust": "Richtig — die gescheiterten Abstinenzversuche zeigen den Kontrollverlust über den Konsum.",
    "Toleranzentwicklung": "Richtig — der Bedarf an steigenden Mengen für die gleiche Wirkung ist ein Kernkriterium der Abhängigkeit.",
    "Fortsetzung trotz schädlicher Folgen": "Richtig — das Weitertrinken trotz Lebererkrankung erfüllt dieses Abhängigkeitskriterium.",
    "Vernachlässigung anderer Lebensbereiche": "Richtig — die Vernachlässigung von Arbeit und Familie ist ein typisches Abhängigkeitskriterium.",
    "Einmaliger Rauschzustand ohne Vorgeschichte": "Falsch — hier liegt ein 20-jähriger chronischer Konsum vor, kein einmaliges Ereignis.",
    "Erfolgreiche Abstinenz ohne Rückfall": "Falsch — die Abstinenzversuche sind explizit gescheitert.",
    "Fehlende Toleranzsteigerung über die Jahre": "Falsch — es besteht ausdrücklich eine Toleranzsteigerung."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Impulskontrolle", "Sozialverhalten"],
  "erklaerung_kurz": "Kontrollverlust, Toleranzsteigerung und Fortführung des Konsums trotz körperlicher Folgeschäden erfüllen die Kriterien eines Abhängigkeitssyndroms.",
  "erklaerung_detail": "Das Abhängigkeitssyndrom (F1x.2) wird diagnostiziert, wenn mindestens drei von sechs Kriterien erfüllt sind, darunter Craving, Kontrollverlust, Toleranz, Entzugssymptome, Vernachlässigung anderer Interessen und Fortsetzung trotz Folgeschäden. Hier sind mehrere Kriterien klar erfüllt. Abzugrenzen ist der schädliche Gebrauch (F1x.1), bei dem zwar Gesundheitsschäden bestehen, aber kein voll ausgeprägtes Abhängigkeitssyndrom mit Kontrollverlust und Toleranzentwicklung vorliegt.",
  "hat_diagramm": false
},
{
  "id": 14,
  "vignette": "Herr Nowak, 63 Jahre, mit langjähriger Alkoholabhängigkeit, fällt im Krankenhaus durch ausgeprägte Vergesslichkeit auf. Er kann sich an das Gespräch von vor fünf Minuten nicht erinnern, erzählt aber lebhaft erfundene Geschichten über angebliche Aktivitäten am Vortag. Orientierung zu Ort und Zeit ist deutlich gestört, sein Sprachvermögen und seine Aufmerksamkeit im Gespräch wirken hingegen erhalten.",
  "icd": "F1",
  "diagnose_text": "Alkoholisches Korsakow-Syndrom (F10.6)",
  "leitsymptome_richtig": ["Schwere anterograde Amnesie", "Konfabulationen", "Desorientierung", "Erhaltene Aufmerksamkeit im Gespräch"],
  "leitsymptome_distraktoren": ["Akute Bewusstseinstrübung", "Vegetative Entzugssymptome im Vordergrund", "Vollständig erhaltenes episodisches Gedächtnis"],
  "leitsymptome_erklaerung": {
    "Schwere anterograde Amnesie": "Richtig — die Unfähigkeit, sich an wenige Minuten zurückliegende Inhalte zu erinnern, ist das Leitsymptom.",
    "Konfabulationen": "Richtig — die erfundenen, lebhaft erzählten Geschichten sind klassische Konfabulationen.",
    "Desorientierung": "Richtig — die gestörte Orientierung zu Ort und Zeit gehört zum klassischen Bild.",
    "Erhaltene Aufmerksamkeit im Gespräch": "Richtig — im Unterschied zum Delir ist die Aufmerksamkeit beim Korsakow-Syndrom meist erhalten.",
    "Akute Bewusstseinstrübung": "Falsch — es liegt keine Bewusstseinsstörung vor, der Patient ist wach und ansprechbar.",
    "Vegetative Entzugssymptome im Vordergrund": "Falsch — hier stehen Gedächtnisstörung und Konfabulationen im Vordergrund, keine akuten Entzugszeichen.",
    "Vollständig erhaltenes episodisches Gedächtnis": "Falsch — das episodische Gedächtnis ist schwer gestört, das ist das Kernsymptom."
  },
  "elementarstoerungen": ["Gedächtnis", "Orientierung"],
  "erklaerung_kurz": "Schwere Merkfähigkeitsstörung mit Konfabulationen bei langjähriger Alkoholabhängigkeit ist typisch für das alkoholische Korsakow-Syndrom durch Thiaminmangel.",
  "erklaerung_detail": "Das Korsakow-Syndrom (F10.6) entsteht meist durch chronischen Thiaminmangel infolge Alkoholabhängigkeit und führt zu einer schweren, oft irreversiblen Schädigung mediotemporaler und diencephaler Strukturen mit massiver anterograder Amnesie und Konfabulationen bei relativ erhaltener übriger Kognition. Es geht häufig einer Wernicke-Enzephalopathie voraus oder folgt ihr. Die Abgrenzung zum nicht-alkoholbedingten amnestischen Syndrom (F04) liegt allein in der Ätiologie.",
  "hat_diagramm": false
},
{
  "id": 15,
  "vignette": "Herr Olszewski, 22 Jahre, konsumiert seit Monaten intensiv Cannabis. Nach einer besonders starken Dosis entwickelt er innerhalb von Stunden die feste Überzeugung, von Kameras überwacht zu werden, und hört Stimmen, die ihn beschimpfen. Er wirkt stark ängstlich und misstrauisch. Die Symptome klingen nach Abstinenz innerhalb einer Woche weitgehend ab.",
  "icd": "F1",
  "diagnose_text": "Cannabis-induzierte psychotische Störung (F12.5)",
  "leitsymptome_richtig": ["Zeitlicher Zusammenhang mit Cannabiskonsum", "Verfolgungswahn", "Akustische Halluzinationen", "Rückbildung nach Abstinenz"],
  "leitsymptome_distraktoren": ["Jahrelang stabiler Wahn unabhängig vom Konsum", "Fehlende Substanzanamnese", "Negativsymptomatik im Vordergrund"],
  "leitsymptome_erklaerung": {
    "Zeitlicher Zusammenhang mit Cannabiskonsum": "Richtig — die Symptome traten unmittelbar nach starkem Konsum auf.",
    "Verfolgungswahn": "Richtig — die Überzeugung, überwacht zu werden, ist ein Verfolgungswahn.",
    "Akustische Halluzinationen": "Richtig — die beschimpfenden Stimmen sind akustische Halluzinationen.",
    "Rückbildung nach Abstinenz": "Richtig — das weitgehende Abklingen innerhalb einer Woche nach Absetzen ist typisch für eine substanzinduzierte Psychose.",
    "Jahrelang stabiler Wahn unabhängig vom Konsum": "Falsch — die Symptomatik ist klar an den Konsum gekoppelt und bildet sich rasch zurück.",
    "Fehlende Substanzanamnese": "Falsch — es besteht eine eindeutige Substanzanamnese mit intensivem Cannabiskonsum.",
    "Negativsymptomatik im Vordergrund": "Falsch — im Vordergrund stehen produktive Symptome wie Wahn und Halluzinationen, keine Negativsymptomatik."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Wahrnehmung", "Affektivität"],
  "erklaerung_kurz": "Akut nach starkem Cannabiskonsum aufgetretene Wahn- und Halluzinationssymptome, die nach Abstinenz abklingen, sprechen für eine substanzinduzierte psychotische Störung.",
  "erklaerung_detail": "Die cannabisinduzierte psychotische Störung (F12.5) tritt in engem zeitlichem Zusammenhang mit intensivem Konsum auf und bildet sich nach Abstinenz typischerweise innerhalb von Tagen bis Wochen zurück. Entscheidend für die Abgrenzung zur Schizophrenie ist der enge zeitliche Bezug zum Substanzkonsum und die Tendenz zur Rückbildung. Bei anhaltender oder wiederkehrender Symptomatik ohne fortgesetzten Konsum muss eine durch Cannabis ausgelöste, aber primär schizophrene Erkrankung erwogen werden.",
  "hat_diagramm": false
},
{
  "id": 16,
  "vignette": "Frau Paulsen, 30 Jahre, wird nach einer Partynacht mit extremer Erregung, weiten Pupillen, Herzrasen und starkem Rededrang in die Notaufnahme gebracht. Sie wirkt euphorisch-gereizt, überaktiv und berichtet, sich unbesiegbar zu fühlen. Freunde berichten Kokainkonsum vor wenigen Stunden. Blutdruck und Puls sind deutlich erhöht.",
  "icd": "F1",
  "diagnose_text": "Akute Kokainintoxikation (F14.0)",
  "leitsymptome_richtig": ["Psychomotorische Erregung", "Mydriasis", "Euphorisch-gereizte Stimmung", "Vegetative Übererregung"],
  "leitsymptome_distraktoren": ["Sedierung und Bradykardie", "Vegetative Entzugssymptome nach Tagen", "Schleichender Beginn über Wochen"],
  "leitsymptome_erklaerung": {
    "Psychomotorische Erregung": "Richtig — die extreme Erregung und der Rededrang zeigen die stimulierende Wirkung der Substanz.",
    "Mydriasis": "Richtig — weite Pupillen sind ein klassisches Intoxikationszeichen bei Stimulanzien.",
    "Euphorisch-gereizte Stimmung": "Richtig — das Gefühl von Unbesiegbarkeit bei gleichzeitiger Gereiztheit ist typisch für Kokainintoxikation.",
    "Vegetative Übererregung": "Richtig — Herzrasen und erhöhter Blutdruck zeigen die sympathikotone Wirkung.",
    "Sedierung und Bradykardie": "Falsch — Kokain wirkt stimulierend, nicht sedierend; Bradykardie passt nicht zum Bild.",
    "Vegetative Entzugssymptome nach Tagen": "Falsch — es handelt sich um eine akute Intoxikation Stunden nach Konsum, nicht um einen Entzug.",
    "Schleichender Beginn über Wochen": "Falsch — der Beginn war akut, innerhalb von Stunden nach Konsum."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Affektivität"],
  "erklaerung_kurz": "Akute psychomotorische Erregung mit Mydriasis und vegetativer Übererregung nach Kokainkonsum entspricht einer akuten Stimulanzienintoxikation.",
  "erklaerung_detail": "Die akute Kokainintoxikation (F14.0) zeigt sympathikomimetische Symptome wie Tachykardie, Hypertonie und Mydriasis sowie psychisch Euphorie, Größengefühl und Erregung, bedingt durch die Hemmung der Dopamin- und Noradrenalin-Wiederaufnahme. Bei massiver Überdosierung drohen Krampfanfälle und kardiale Komplikationen. Abzugrenzen ist die stimulanzieninduzierte Psychose, die bei chronischem Hochdosiskonsum mit Verfolgungswahn und Halluzinationen auftreten kann.",
  "hat_diagramm": false
},
{
  "id": 17,
  "vignette": "Herr Quante, 35 Jahre, ist seit Jahren auf ärztlich verschriebene Opioide nach einer Rückenoperation eingestellt. Nach abruptem Absetzen entwickelt er innerhalb eines Tages Gänsehaut, Muskelschmerzen, Durchfall, Gähnen und eine ausgeprägte innere Unruhe mit starkem Verlangen nach der Substanz. Lebensbedrohlich wirkt der Zustand nicht, ist für ihn aber sehr quälend.",
  "icd": "F1",
  "diagnose_text": "Opioidentzugssyndrom (F11.3)",
  "leitsymptome_richtig": ["Piloarrektion", "Muskel- und Gliederschmerzen", "Gastrointestinale Symptome", "Craving"],
  "leitsymptome_distraktoren": ["Lebensbedrohliche Krampfanfälle als Leitsymptom", "Euphorische Stimmungslage", "Bradykardie mit Sedierung"],
  "leitsymptome_erklaerung": {
    "Piloarrektion": "Richtig — die Gänsehaut ('cold turkey') ist ein klassisches vegetatives Opioidentzugssymptom.",
    "Muskel- und Gliederschmerzen": "Richtig — Myalgien sind typisch für den Opioidentzug.",
    "Gastrointestinale Symptome": "Richtig — Durchfall ist ein häufiges vegetatives Entzugssymptom.",
    "Craving": "Richtig — das starke Verlangen nach der Substanz ist ein Kernsymptom jedes Entzugssyndroms.",
    "Lebensbedrohliche Krampfanfälle als Leitsymptom": "Falsch — im Gegensatz zum Alkohol- oder Benzodiazepinentzug ist der Opioidentzug zwar quälend, aber in der Regel nicht lebensbedrohlich.",
    "Euphorische Stimmungslage": "Falsch — der Entzug geht mit Dysphorie und Unruhe einher, nicht mit Euphorie.",
    "Bradykardie mit Sedierung": "Falsch — der Entzug führt zu vegetativer Übererregung, nicht zu Sedierung."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Vegetative Symptome wie Piloarrektion, Myalgien und gastrointestinale Beschwerden nach Absetzen einer Opioidtherapie kennzeichnen ein Opioidentzugssyndrom.",
  "erklaerung_detail": "Das Opioidentzugssyndrom (F11.3) entsteht durch abruptes Absetzen nach länger bestehender Toleranz und zeigt ein charakteristisches grippeähnliches Bild mit vegetativen Symptomen, Schmerzen und starkem Craving, beginnt typischerweise Stunden bis einen Tag nach der letzten Einnahme. Im Gegensatz zum Alkohol- oder Benzodiazepinentzug verläuft er trotz erheblichem Leidensdruck selten lebensbedrohlich. Eine begleitende Abhängigkeit (F11.2) ist zu prüfen, wenn zusätzlich Kontrollverlust oder Toleranzsteigerung vorliegen.",
  "hat_diagramm": false
},
{
  "id": 18,
  "vignette": "Frau Reuter, 56 Jahre, nimmt seit acht Jahren täglich ein Benzodiazepin gegen Schlafstörungen, mittlerweile in höherer Dosis als ursprünglich verschrieben. Auslassversuche scheitern an starker Angst, Zittern und Schlaflosigkeit. Sie organisiert sich Rezepte bei mehreren Ärzten, um die Versorgung sicherzustellen, und ist sich der Tragweite ihres Konsums kaum bewusst.",
  "icd": "F1",
  "diagnose_text": "Benzodiazepinabhängigkeit (F13.2)",
  "leitsymptome_richtig": ["Toleranzentwicklung", "Entzugssymptome bei Auslassversuchen", "Beschaffungsverhalten", "Fortgesetzter Konsum trotz Problembewusstsein"],
  "leitsymptome_distraktoren": ["Einmaliger kontrollierter Gebrauch ohne Toleranz", "Vollständiges Fehlen von Entzugssymptomen", "Erfolgreiches Absetzen ohne Schwierigkeiten"],
  "leitsymptome_erklaerung": {
    "Toleranzentwicklung": "Richtig — die im Vergleich zur ursprünglichen Verschreibung gesteigerte Dosis zeigt eine Toleranzentwicklung.",
    "Entzugssymptome bei Auslassversuchen": "Richtig — Angst, Zittern und Schlaflosigkeit bei Absetzversuchen sind Entzugszeichen.",
    "Beschaffungsverhalten": "Richtig — das Einholen von Rezepten bei mehreren Ärzten ist typisches Beschaffungsverhalten.",
    "Fortgesetzter Konsum trotz Problembewusstsein": "Richtig — trotz mangelndem vollem Problembewusstsein hält sie den Konsum trotz erkennbarer Probleme aufrecht.",
    "Einmaliger kontrollierter Gebrauch ohne Toleranz": "Falsch — es liegt ein achtjähriger Dauerkonsum mit Dosissteigerung vor.",
    "Vollständiges Fehlen von Entzugssymptomen": "Falsch — Entzugssymptome bei Auslassversuchen sind explizit beschrieben.",
    "Erfolgreiches Absetzen ohne Schwierigkeiten": "Falsch — die Auslassversuche sind ausdrücklich gescheitert."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Impulskontrolle"],
  "erklaerung_kurz": "Toleranzentwicklung, Entzugssymptome und Beschaffungsverhalten bei langjähriger Benzodiazepin-Einnahme erfüllen die Kriterien eines Abhängigkeitssyndroms.",
  "erklaerung_detail": "Benzodiazepinabhängigkeit (F13.2) entwickelt sich oft schleichend aus einer ärztlich indizierten Verschreibung und wird durch Toleranzsteigerung, Entzugssymptome und Kontrollverlust über die Einnahme charakterisiert. Problematisch ist die häufig geringe Eigenwahrnehmung der Abhängigkeit, da die Substanz lange als Medikament und nicht als Suchtmittel erlebt wird. Ein abruptes Absetzen ist wegen Krampf- und Delirrisiko kontraindiziert; ein ausschleichendes Vorgehen ist erforderlich.",
  "hat_diagramm": false
},
{
  "id": 19,
  "vignette": "Herr Sander, 24 Jahre, konsumiert seit einigen Monaten häufig Amphetamine, um leistungsfähiger zu wirken. In den letzten Tagen mit besonders hohem Konsum entwickelt er die feste Überzeugung, von einer kriminellen Organisation verfolgt zu werden, und hört abwertende Stimmen. Er ist stark misstrauisch, schläft kaum noch und wirkt körperlich abgemagert.",
  "icd": "F1",
  "diagnose_text": "Stimulanzien-induzierte psychotische Störung (F15.5)",
  "leitsymptome_richtig": ["Verfolgungswahn", "Akustische Halluzinationen", "Hoher Substanzkonsum vorausgehend", "Begleitende Schlaflosigkeit und Gewichtsverlust"],
  "leitsymptome_distraktoren": ["Symptombeginn ohne jeden Substanzbezug", "Negativsymptomatik mit Affektverflachung im Vordergrund", "Langjährig stabile Persönlichkeit ohne Veränderung"],
  "leitsymptome_erklaerung": {
    "Verfolgungswahn": "Richtig — die Überzeugung, verfolgt zu werden, ist ein klassischer Verfolgungswahn.",
    "Akustische Halluzinationen": "Richtig — die abwertenden Stimmen sind akustische Halluzinationen.",
    "Hoher Substanzkonsum vorausgehend": "Richtig — der besonders hohe Amphetaminkonsum in den letzten Tagen ist der auslösende Faktor.",
    "Begleitende Schlaflosigkeit und Gewichtsverlust": "Richtig — Schlafmangel und Abmagerung sind typische Begleiterscheinungen chronischen Stimulanzienkonsums.",
    "Symptombeginn ohne jeden Substanzbezug": "Falsch — der enge zeitliche Bezug zum hohen Amphetaminkonsum ist ausdrücklich beschrieben.",
    "Negativsymptomatik mit Affektverflachung im Vordergrund": "Falsch — im Vordergrund stehen produktive Symptome wie Wahn und Halluzinationen, nicht Negativsymptome.",
    "Langjährig stabile Persönlichkeit ohne Veränderung": "Falsch — es handelt sich um eine akute Veränderung im Zusammenhang mit dem Substanzkonsum."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Wahrnehmung", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Verfolgungswahn und akustische Halluzinationen nach intensivem Amphetaminkonsum mit Schlafentzug entsprechen einer stimulanzieninduzierten psychotischen Störung.",
  "erklaerung_detail": "Stimulanzien wie Amphetamine können durch Dopaminüberschuss bei hochdosiertem oder lang anhaltendem Konsum paranoid-halluzinatorische Zustände auslösen, die der paranoiden Schizophrenie klinisch sehr ähnlich sein können. Der enge zeitliche Zusammenhang zu massivem Konsum und begleitendem Schlafentzug sowie die Tendenz zur Rückbildung nach Abstinenz sprechen für die substanzinduzierte Genese. Bei Persistenz der Symptome über Wochen trotz Abstinenz muss eine zugrunde liegende Schizophrenie erwogen werden.",
  "hat_diagramm": false
},
{
  "id": 20,
  "vignette": "Herr Thiele, 38 Jahre, konsumiert seit Jahren wechselnd Alkohol, Cannabis und gelegentlich Kokain, oft mehrere Substanzen am selben Abend. Er kann nicht genau benennen, welche Substanz für welches Problem verantwortlich ist, berichtet aber von Kontrollverlust, Beschaffungsdruck und zunehmenden sozialen und beruflichen Problemen insgesamt.",
  "icd": "F1",
  "diagnose_text": "Polytoxikomanie / Störungen durch multiplen Substanzgebrauch (F19.2)",
  "leitsymptome_richtig": ["Konsum mehrerer Substanzen ohne klare Hauptsubstanz", "Kontrollverlust", "Beschaffungsdruck", "Soziale und berufliche Folgeprobleme"],
  "leitsymptome_distraktoren": ["Konsum ausschließlich einer einzigen, klar benennbaren Substanz", "Vollständig unauffälliges Sozialleben", "Einmaliger Probierkonsum ohne Wiederholung"],
  "leitsymptome_erklaerung": {
    "Konsum mehrerer Substanzen ohne klare Hauptsubstanz": "Richtig — der wahllose, wechselnde Konsum mehrerer Substanzen ohne klare Priorität kennzeichnet die Polytoxikomanie.",
    "Kontrollverlust": "Richtig — der berichtete Kontrollverlust erfüllt ein Abhängigkeitskriterium.",
    "Beschaffungsdruck": "Richtig — der Beschaffungsdruck zeigt die zentrale Bedeutung des Konsums im Leben des Patienten.",
    "Soziale und berufliche Folgeprobleme": "Richtig — die zunehmenden sozialen und beruflichen Probleme zeigen die Schwere der Störung.",
    "Konsum ausschließlich einer einzigen, klar benennbaren Substanz": "Falsch — es werden ausdrücklich mehrere Substanzen ohne klare Hauptsubstanz konsumiert.",
    "Vollständig unauffälliges Sozialleben": "Falsch — soziale und berufliche Probleme sind explizit beschrieben.",
    "Einmaliger Probierkonsum ohne Wiederholung": "Falsch — es handelt sich um einen jahrelangen, wiederholten Konsum."
  },
  "elementarstoerungen": ["Impulskontrolle", "Sozialverhalten", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Wahlloser, wiederholter Konsum mehrerer Substanzen ohne klare Hauptsubstanz mit Kontrollverlust und Folgeproblemen entspricht einer Störung durch multiplen Substanzgebrauch.",
  "erklaerung_detail": "Die Diagnose F19 wird vergeben, wenn mehrere Substanzen in chaotischer oder wahlloser Weise konsumiert werden und keine eindeutig dominierende Substanz identifizierbar ist, die Kriterien eines schädlichen Gebrauchs oder einer Abhängigkeit aber insgesamt erfüllt sind. Wichtig ist die sorgfältige Anamnese, da bei klar dominierender Substanz die spezifische F1x-Diagnose vorzuziehen ist. Therapeutisch ist eine umfassende Suchtanamnese inklusive aller konsumierten Substanzen notwendig.",
  "hat_diagramm": false
},

// ===== F2: Schizophrenie, schizotype und wahnhafte Störungen =====
{
  "id": 21,
  "vignette": "Herr Ullrich, 26 Jahre, ist überzeugt, der Geheimdienst habe Sender in seinen Zähnen platziert. Seit Wochen hört er mehrere Stimmen, die sein Verhalten kommentieren und sich über ihn unterhalten. Er hat sich von Freunden zurückgezogen und verriegelt nachts mehrfach die Wohnungstür. Sein Affekt wirkt angespannt und misstrauisch.",
  "icd": "F2",
  "diagnose_text": "Paranoide Schizophrenie (F20.0)",
  "leitsymptome_richtig": ["Verfolgungswahn", "Kommentierende Stimmen", "Dialogische Stimmen", "Sozialer Rückzug"],
  "leitsymptome_distraktoren": ["Katatone Erregungszustände", "Fluktuierende Bewusstseinslage", "Im Vordergrund stehende Manie"],
  "leitsymptome_erklaerung": {
    "Verfolgungswahn": "Richtig — die Überzeugung, vom Geheimdienst verfolgt zu werden, ist ein klassischer Verfolgungswahn.",
    "Kommentierende Stimmen": "Richtig — Stimmen, die das eigene Verhalten kommentieren, sind ein Erstrangsymptom nach Schneider.",
    "Dialogische Stimmen": "Richtig — sich über ihn unterhaltende Stimmen sind ebenfalls ein Erstrangsymptom.",
    "Sozialer Rückzug": "Richtig — der Rückzug von Freunden zeigt die beginnende soziale Beeinträchtigung.",
    "Katatone Erregungszustände": "Falsch — keine motorischen Auffälligkeiten wie Stupor oder Erregung beschrieben.",
    "Fluktuierende Bewusstseinslage": "Falsch — keine Bewusstseinsstörung; das wäre untypisch für Schizophrenie und spräche für ein Delir.",
    "Im Vordergrund stehende Manie": "Falsch — keine gehobene Stimmung oder Antriebssteigerung beschrieben."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Wahrnehmung", "Ich-Erleben"],
  "erklaerung_kurz": "Verfolgungswahn mit kommentierenden und dialogischen Stimmen sind klassische Erstrangsymptome der paranoiden Schizophrenie.",
  "erklaerung_detail": "Die paranoide Schizophrenie (F20.0) ist die häufigste Unterform und durch beständigen Wahn, meist Verfolgungswahn, sowie akustische Halluzinationen gekennzeichnet, oft mit Erstrangsymptomen nach Schneider wie kommentierenden oder dialogischen Stimmen. Affektive, katatone oder hebephrene Symptome stehen nicht im Vordergrund. Differentialdiagnostisch muss eine substanzinduzierte Psychose ausgeschlossen werden; hier fehlt jede Substanzanamnese, was für eine primäre Schizophrenie spricht.",
  "hat_diagramm": false
},
{
  "id": 22,
  "vignette": "Frau Vogt, 31 Jahre, glaubt seit drei Monaten, dass ihre Nachbarn eine Kampagne gegen sie organisiert hätten, um sie aus der Wohnung zu vertreiben. Sie deutet zufällige Blicke und Gespräche auf der Straße als Bestätigung dieser Überzeugung. Eine sachliche Auseinandersetzung mit Gegenargumenten ist nicht möglich. Halluzinationen werden nicht berichtet.",
  "icd": "F2",
  "diagnose_text": "Paranoide Schizophrenie mit vorherrschendem Wahn (F20.0)",
  "leitsymptome_richtig": ["Systematisierter Verfolgungswahn", "Beziehungswahn", "Fehlende Korrigierbarkeit", "Andauer über Monate"],
  "leitsymptome_distraktoren": ["Akustische Halluzinationen als Leitsymptom", "Kurzfristiger, situativ erklärbarer Verdacht", "Vollständige Einsicht in die Unbegründetheit"],
  "leitsymptome_erklaerung": {
    "Systematisierter Verfolgungswahn": "Richtig — die ausgearbeitete Überzeugung einer Verschwörung ist ein systematisierter Wahn.",
    "Beziehungswahn": "Richtig — das Deuten zufälliger Blicke als persönlich gemeint ist ein klassischer Beziehungswahn.",
    "Fehlende Korrigierbarkeit": "Richtig — die Unkorrigierbarkeit trotz Gegenargumenten ist ein Wahnmerkmal.",
    "Andauer über Monate": "Richtig — die Persistenz über drei Monate erfüllt das Zeitkriterium für Schizophrenie.",
    "Akustische Halluzinationen als Leitsymptom": "Falsch — Halluzinationen werden explizit nicht berichtet.",
    "Kurzfristiger, situativ erklärbarer Verdacht": "Falsch — es handelt sich um eine andauernde, nicht situativ erklärbare Überzeugung.",
    "Vollständige Einsicht in die Unbegründetheit": "Falsch — es besteht keine Krankheitseinsicht, der Wahn ist fest und unkorrigierbar."
  },
  "elementarstoerungen": ["Denken (inhaltlich)"],
  "erklaerung_kurz": "Ein systematisierter, unkorrigierbarer Verfolgungs- und Beziehungswahn über Monate ohne führende Halluzinationen entspricht einer paranoiden Schizophrenie.",
  "erklaerung_detail": "Auch ohne dominante Halluzinationen kann ein anhaltender, bizarrer und unkorrigierbarer Wahn die Diagnose einer paranoiden Schizophrenie rechtfertigen, sofern das Zeitkriterium von mindestens einem Monat erfüllt ist und der Wahn lebensbeherrschend wird. Abzugrenzen ist die anhaltende wahnhafte Störung (F22), bei der der Wahn meist weniger bizarr, oft auf einen Lebensbereich begrenzt und ohne weitere schizophrene Symptome auftritt — hier liegt die Trennlinie in Inhalt und Systematisierungsgrad des Wahns.",
  "hat_diagramm": false
},
{
  "id": 23,
  "vignette": "Herr Wieland, 29 Jahre, wird regungslos in einer ungewöhnlichen Körperhaltung in seinem Zimmer aufgefunden, die er über Stunden beibehält. Auf Ansprache reagiert er nicht, lässt sich aber passiv in andere Positionen bewegen, die er dann hält. Phasenweise kommt es zu plötzlichen, unmotivierten Erregungszuständen mit Umherlaufen.",
  "icd": "F2",
  "diagnose_text": "Katatone Schizophrenie (F20.2)",
  "leitsymptome_richtig": ["Stupor", "Wächserne Biegsamkeit", "Mutismus", "Episodische Erregungszustände"],
  "leitsymptome_distraktoren": ["Systematisierter Verfolgungswahn als Leitsymptom", "Vorwiegend depressive Stimmungslage", "Sprachzerfahrenheit als führendes Symptom"],
  "leitsymptome_erklaerung": {
    "Stupor": "Richtig — die stundenlange Regungslosigkeit in einer Haltung ist ein katatoner Stupor.",
    "Wächserne Biegsamkeit": "Richtig — sich passiv in Positionen bringen zu lassen, die dann gehalten werden, ist die 'Flexibilitas cerea'.",
    "Mutismus": "Richtig — das Nichtreagieren auf Ansprache zeigt den begleitenden Mutismus.",
    "Episodische Erregungszustände": "Richtig — die plötzlichen Erregungsphasen sind typisch für die katatone Schizophrenie, die zwischen Stupor und Erregung wechseln kann.",
    "Systematisierter Verfolgungswahn als Leitsymptom": "Falsch — kein Wahn beschrieben; im Vordergrund stehen motorische Symptome.",
    "Vorwiegend depressive Stimmungslage": "Falsch — keine Stimmungsangaben beschrieben, die Symptomatik ist motorisch geprägt.",
    "Sprachzerfahrenheit als führendes Symptom": "Falsch — im Vordergrund steht der Mutismus, keine zerfahrene Sprache beschrieben."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Bewusstsein"],
  "erklaerung_kurz": "Stupor, wächserne Biegsamkeit und episodische Erregungszustände sind klassische motorische Symptome der katatonen Schizophrenie.",
  "erklaerung_detail": "Die katatone Schizophrenie (F20.2) ist durch im Vordergrund stehende psychomotorische Störungen charakterisiert, die zwischen Extremen wie Stupor/Mutismus und unmotivierter Erregung wechseln können, ergänzt durch Haltungsstereotypien und wächserne Biegsamkeit. Eine internistisch-neurologische Abklärung ist zwingend, da ähnliche Bilder auch bei organischen Ursachen, malignem neuroleptischem Syndrom oder schwerer Depression mit Stupor auftreten können. Die katatone Schizophrenie ist heute seltener geworden, vermutlich durch frühere Behandlung.",
  "hat_diagramm": false
},
{
  "id": 24,
  "vignette": "Herr Xander, 19 Jahre, fällt in der Berufsschule durch albernes, situationsunangepasstes Lachen und sprunghafte, schwer nachvollziehbare Gedankengänge auf. Seine Mimik wirkt grimassierend und unpassend zum Gesprächsinhalt. Er vernachlässigt zunehmend Körperhygiene und zeigt wenig Interesse an früheren Hobbys. Wahnideen oder Halluzinationen werden nicht deutlich.",
  "icd": "F2",
  "diagnose_text": "Hebephrene Schizophrenie (F20.1)",
  "leitsymptome_richtig": ["Situationsunangepasster Affekt", "Zerfahrenes Denken", "Manieriertes Verhalten", "Vernachlässigung der Selbstpflege"],
  "leitsymptome_distraktoren": ["Systematisierter, ausgearbeiteter Wahn", "Katatoner Stupor", "Vorherrschende akustische Halluzinationen"],
  "leitsymptome_erklaerung": {
    "Situationsunangepasster Affekt": "Richtig — das albern unangepasste Lachen ist ein klassisches hebephrenes Symptom.",
    "Zerfahrenes Denken": "Richtig — die sprunghaften, schwer nachvollziehbaren Gedankengänge zeigen eine formale Denkstörung.",
    "Manieriertes Verhalten": "Richtig — das Grimassieren ist ein Beispiel für manieriertes, bizarres Verhalten.",
    "Vernachlässigung der Selbstpflege": "Richtig — die nachlassende Hygiene ist Teil der hebephrenen Negativsymptomatik.",
    "Systematisierter, ausgearbeiteter Wahn": "Falsch — Wahnideen werden nicht deutlich, im Vordergrund stehen Affekt- und Denkstörung.",
    "Katatoner Stupor": "Falsch — keine motorische Erstarrung beschrieben, sondern eher gesteigerte, unangepasste Aktivität.",
    "Vorherrschende akustische Halluzinationen": "Falsch — Halluzinationen werden nicht deutlich beschrieben."
  },
  "elementarstoerungen": ["Affektivität", "Denken (formal)", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Unangepasster Affekt, zerfahrenes Denken und Vernachlässigung der Selbstpflege bei einem jungen Erwachsenen sind typisch für die hebephrene Schizophrenie.",
  "erklaerung_detail": "Die hebephrene Schizophrenie (F20.1) beginnt meist im Jugend- oder jungen Erwachsenenalter und ist durch im Vordergrund stehende Affekt- und Antriebsstörungen sowie formale Denkstörungen gekennzeichnet, während Wahn und Halluzinationen flüchtig und uncharakteristisch bleiben. Die Prognose gilt als ungünstiger als bei der paranoiden Form, da Negativsymptome früh und ausgeprägt auftreten. Abzugrenzen ist eine Persönlichkeits- oder Verhaltensstörung der Adoleszenz, bei der jedoch keine derart bizarre Denk- und Affektstörung vorliegt.",
  "hat_diagramm": false
},
{
  "id": 25,
  "vignette": "Frau Yilmaz, 35 Jahre, durchlebt seit vier Wochen eine schwer gedrückte Stimmung mit Schuldgefühlen und Hoffnungslosigkeit. Gleichzeitig hört sie Stimmen, die ihr sagen, sie sei wertlos und solle sich bestrafen. Diese Symptomatik tritt zeitgleich und etwa gleich stark ausgeprägt auf, ohne dass eine der beiden Komponenten klar überwiegt.",
  "icd": "F2",
  "diagnose_text": "Schizoaffektive Störung, depressiver Typ (F25.1)",
  "leitsymptome_richtig": ["Gleichzeitiges Auftreten depressiver und psychotischer Symptome", "Akustische Halluzinationen", "Schuldgefühle", "Etwa gleiche Ausprägung beider Symptomkomplexe"],
  "leitsymptome_distraktoren": ["Psychotische Symptome deutlich vor der Stimmungsstörung beginnend und nach deren Abklingen bestehen bleibend", "Rein somatische Beschwerden ohne psychische Symptomatik", "Episode ohne jede affektive Komponente"],
  "leitsymptome_erklaerung": {
    "Gleichzeitiges Auftreten depressiver und psychotischer Symptome": "Richtig — das zeitgleiche Bestehen beider Symptomkomplexe ist das Kernkriterium der schizoaffektiven Störung.",
    "Akustische Halluzinationen": "Richtig — die abwertenden Stimmen sind akustische Halluzinationen, die die schizophrene Komponente erfüllen.",
    "Schuldgefühle": "Richtig — die ausgeprägten Schuldgefühle sind Teil der depressiven Symptomatik.",
    "Etwa gleiche Ausprägung beider Symptomkomplexe": "Richtig — das Fehlen einer klaren Dominanz einer Komponente ist entscheidend für die Diagnose.",
    "Psychotische Symptome deutlich vor der Stimmungsstörung beginnend und nach deren Abklingen bestehen bleibend": "Falsch — das würde eher für eine Schizophrenie mit sekundärer depressiver Symptomatik sprechen, hier treten beide Komponenten gleichzeitig auf.",
    "Rein somatische Beschwerden ohne psychische Symptomatik": "Falsch — es liegen deutliche affektive und psychotische Symptome vor.",
    "Episode ohne jede affektive Komponente": "Falsch — die depressive Stimmung mit Schuldgefühlen ist klar vorhanden."
  },
  "elementarstoerungen": ["Affektivität", "Wahrnehmung", "Denken (inhaltlich)"],
  "erklaerung_kurz": "Gleichzeitiges, etwa gleich starkes Auftreten depressiver Symptome und akustischer Halluzinationen entspricht einer schizoaffektiven Störung vom depressiven Typ.",
  "erklaerung_detail": "Die schizoaffektive Störung (F25) erfordert, dass schizophrene und affektive Symptome innerhalb derselben Krankheitsepisode gleichzeitig oder im Abstand von wenigen Tagen auftreten und in etwa gleicher Ausprägung bestehen. Beim depressiven Typ (F25.1) dominiert eine gedrückte Stimmung. Die Abgrenzung zur Schizophrenie mit depressiver Begleitsymptomatik oder zur Depression mit psychotischen Merkmalen erfolgt über die zeitliche Gleichzeitigkeit und die annähernde Gleichgewichtigkeit beider Symptomkomplexe.",
  "hat_diagramm": false
},
{
  "id": 26,
  "vignette": "Herr Zander, 27 Jahre, ist seit zwei Wochen kaum zu bremsen: Er plant nachts Geschäftsideen, spricht ungewöhnlich schnell und fühlt sich auserwählt, die Menschheit zu retten. Parallel berichtet er, eine Stimme aus dem Fernsehen spreche direkt zu ihm und bestätige seine besondere Mission. Schlafbedürfnis ist kaum vorhanden.",
  "icd": "F2",
  "diagnose_text": "Schizoaffektive Störung, manischer Typ (F25.0)",
  "leitsymptome_richtig": ["Gehobene, expansive Stimmung", "Ideenflucht / Rededrang", "Größenwahn", "Gleichzeitige Halluzinationen mit Sinnbezug zur Manie"],
  "leitsymptome_distraktoren": ["Gedrückte, hoffnungslose Stimmung als Leitsymptom", "Vollständig fehlende psychotische Symptome", "Symptome ausschließlich nach Abklingen der Manie auftretend"],
  "leitsymptome_erklaerung": {
    "Gehobene, expansive Stimmung": "Richtig — die euphorische, kaum bremsbare Stimmung ist eine manische Affektstörung.",
    "Ideenflucht / Rededrang": "Richtig — das ungewöhnlich schnelle Sprechen und die nächtlichen Pläne zeigen Ideenflucht und Rededrang.",
    "Größenwahn": "Richtig — das Gefühl, die Menschheit retten zu müssen, ist ein Größenwahn.",
    "Gleichzeitige Halluzinationen mit Sinnbezug zur Manie": "Richtig — die Stimme aus dem Fernsehen, die die Mission bestätigt, tritt gleichzeitig mit der Manie auf.",
    "Gedrückte, hoffnungslose Stimmung als Leitsymptom": "Falsch — die Stimmung ist explizit gehoben und expansiv, nicht gedrückt.",
    "Vollständig fehlende psychotische Symptome": "Falsch — die Stimme aus dem Fernsehen ist eine klare Halluzination.",
    "Symptome ausschließlich nach Abklingen der Manie auftretend": "Falsch — beide Symptomkomplexe bestehen gleichzeitig, nicht nacheinander."
  },
  "elementarstoerungen": ["Affektivität", "Denken (formal)", "Denken (inhaltlich)", "Wahrnehmung"],
  "erklaerung_kurz": "Gleichzeitiges Auftreten manischer Symptome mit Größenwahn und passend dazu inhaltlich verknüpften Halluzinationen entspricht einer schizoaffektiven Störung vom manischen Typ.",
  "erklaerung_detail": "Beim manischen Typ der schizoaffektiven Störung (F25.0) bestehen ausgeprägte manische Symptome wie gehobene Stimmung, Ideenflucht und Größenideen gemeinsam mit schizophrenen Symptomen wie Halluzinationen, die hier inhaltlich mit der Manie verwoben sind (die Stimme bestätigt die Mission). Die Abgrenzung zur reinen Manie mit psychotischen Merkmalen liegt im Gewicht und der Eigenständigkeit der schizophrenen Symptome; die Abgrenzung zur Schizophrenie liegt im deutlichen Vorherrschen der affektiven Komponente.",
  "hat_diagramm": false
},
{
  "id": 27,
  "vignette": "Frau Adler, 47 Jahre, ist seit über einem Jahr fest davon überzeugt, ihr Ehemann betrüge sie systematisch, obwohl es dafür keine objektiven Hinweise gibt. Sie kontrolliert sein Handy, folgt ihm heimlich und konfrontiert ihn ständig mit Vorwürfen. Außerhalb dieses einen Themas wirkt sie unauffällig, arbeitet weiterhin regelmäßig und hat keine weiteren ungewöhnlichen Überzeugungen.",
  "icd": "F2",
  "diagnose_text": "Anhaltende wahnhafte Störung, Eifersuchtswahn (F22.0)",
  "leitsymptome_richtig": ["Monothematischer Wahn", "Fehlende objektive Begründung", "Erhaltenes übriges Funktionsniveau", "Kontroll- und Überwachungsverhalten"],
  "leitsymptome_distraktoren": ["Vielfältige, bizarre Wahnthemen in mehreren Lebensbereichen", "Begleitende ausgeprägte Halluzinationen", "Deutlicher Abbau der Alltagsfunktion in allen Bereichen"],
  "leitsymptome_erklaerung": {
    "Monothematischer Wahn": "Richtig — der Wahn ist auf ein einziges Thema, die Untreue des Ehemanns, begrenzt.",
    "Fehlende objektive Begründung": "Richtig — es bestehen keine objektiven Hinweise, der Verdacht ist unbegründet und unkorrigierbar.",
    "Erhaltenes übriges Funktionsniveau": "Richtig — außerhalb des Wahnthemas ist sie unauffällig und arbeitsfähig.",
    "Kontroll- und Überwachungsverhalten": "Richtig — das Kontrollieren des Handys und Verfolgen sind typische Verhaltenskonsequenzen des Eifersuchtswahns.",
    "Vielfältige, bizarre Wahnthemen in mehreren Lebensbereichen": "Falsch — der Wahn ist auf ein einziges, nicht bizarres Thema beschränkt.",
    "Begleitende ausgeprägte Halluzinationen": "Falsch — keine Halluzinationen beschrieben, was typisch für die anhaltende wahnhafte Störung ist.",
    "Deutlicher Abbau der Alltagsfunktion in allen Bereichen": "Falsch — das Funktionsniveau außerhalb des Wahnthemas ist explizit erhalten."
  },
  "elementarstoerungen": ["Denken (inhaltlich)"],
  "erklaerung_kurz": "Ein einzelnes, nicht bizarres, unkorrigierbares Wahnthema bei sonst erhaltenem Funktionsniveau über mehr als drei Monate entspricht einer anhaltenden wahnhaften Störung.",
  "erklaerung_detail": "Die anhaltende wahnhafte Störung (F22) ist durch einen oder mehrere thematisch verbundene, nicht bizarre Wahninhalte über mindestens drei Monate charakterisiert, ohne die für Schizophrenie typischen Halluzinationen, Denkstörungen oder den ausgeprägten Funktionsabbau. Das Eifersuchtswahn-Thema ist ein klassisches Beispiel. Die Abgrenzung zur paranoiden Schizophrenie liegt im Fehlen weiterer schizophrener Symptome und im weitgehend erhaltenen psychosozialen Funktionsniveau außerhalb des Wahnthemas.",
  "hat_diagramm": false
},
{
  "id": 28,
  "vignette": "Herr Becker, 24 Jahre, wirkt seit der Jugend eigenbrötlerisch, hat ungewöhnliche Überzeugungen zu Telepathie und spricht in einer leicht verschrobenen, schwer fassbaren Art. Er hat kaum Freunde, kleidet sich auffällig und reagiert in sozialen Situationen unangemessen misstrauisch. Einen eindeutigen Wahn oder Halluzinationen zeigt er nicht.",
  "icd": "F2",
  "diagnose_text": "Schizotype Störung (F21)",
  "leitsymptome_richtig": ["Exzentrisches Verhalten", "Magisches Denken", "Sozialer Rückzug seit Jugend", "Eigentümliche Sprache ohne eindeutige Denkstörung"],
  "leitsymptome_distraktoren": ["Eindeutiger, anhaltender Wahn", "Ausgeprägte akustische Halluzinationen", "Akuter Beginn innerhalb von Tagen"],
  "leitsymptome_erklaerung": {
    "Exzentrisches Verhalten": "Richtig — auffällige Kleidung und eigenbrötlerisches Auftreten sind typisch für die schizotype Störung.",
    "Magisches Denken": "Richtig — die Überzeugung zu Telepathie ist ein Beispiel für magisches, nicht eindeutig wahnhaftes Denken.",
    "Sozialer Rückzug seit Jugend": "Richtig — der langjährige Beginn seit der Jugend unterscheidet die schizotype Störung von einer akuten Psychose.",
    "Eigentümliche Sprache ohne eindeutige Denkstörung": "Richtig — die verschrobene Sprache ohne klare formale Denkstörung passt zum Bild.",
    "Eindeutiger, anhaltender Wahn": "Falsch — es liegt explizit kein eindeutiger Wahn vor, nur ungewöhnliche Überzeugungen.",
    "Ausgeprägte akustische Halluzinationen": "Falsch — Halluzinationen werden nicht beschrieben.",
    "Akuter Beginn innerhalb von Tagen": "Falsch — die Auffälligkeiten bestehen bereits seit der Jugend, kein akuter Beginn."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Sozialverhalten"],
  "erklaerung_kurz": "Lebenslang exzentrisches Verhalten mit magischem Denken und sozialem Rückzug ohne eindeutigen Wahn oder Halluzinationen entspricht einer schizotypen Störung.",
  "erklaerung_detail": "Die schizotype Störung (F21) zeigt schizophrenieähnliche Auffälligkeiten in Denken, Wahrnehmung und Verhalten, ohne dass die Kriterien für floride psychotische Symptome wie eindeutiger Wahn oder Halluzinationen erfüllt sind. Der Verlauf ist meist chronisch und beginnt früh, oft schon in Kindheit oder Jugend, ohne klar abgrenzbare Episode. Die Abgrenzung zur schizoiden Persönlichkeitsstörung liegt in den hier zusätzlich vorhandenen kognitiv-perzeptiven Eigentümlichkeiten wie dem magischen Denken.",
  "hat_diagramm": false
},
{
  "id": 29,
  "vignette": "Frau Conrad, 33 Jahre, hat sich über mehrere Jahre zunehmend aus ihrem sozialen Leben zurückgezogen, zeigt kaum noch Mimik und spricht in monotoner, einsilbiger Weise. Sie hat ihre Ausbildung abgebrochen und verbringt die meiste Zeit allein in ihrem Zimmer ohne erkennbare Aktivität. Wahnideen, Halluzinationen oder eine deutliche akute Episode lassen sich zu keinem Zeitpunkt feststellen.",
  "icd": "F2",
  "diagnose_text": "Schizophrenia simplex (F20.6)",
  "leitsymptome_richtig": ["Schleichende Negativsymptomatik", "Affektverflachung", "Sozialer und beruflicher Abstieg", "Fehlen produktiv-psychotischer Symptome"],
  "leitsymptome_distraktoren": ["Akute floride Wahnepisode", "Ausgeprägte akustische Halluzinationen", "Plötzlicher Beginn mit deutlicher Episode"],
  "leitsymptome_erklaerung": {
    "Schleichende Negativsymptomatik": "Richtig — der allmähliche Rückzug über Jahre ohne akute Episode ist das Kennzeichen der Schizophrenia simplex.",
    "Affektverflachung": "Richtig — die fehlende Mimik und monotone Sprache zeigen eine ausgeprägte Affektverflachung.",
    "Sozialer und beruflicher Abstieg": "Richtig — der Ausbildungsabbruch und die soziale Isolation zeigen den funktionalen Abbau.",
    "Fehlen produktiv-psychotischer Symptome": "Richtig — explizit keine Wahnideen oder Halluzinationen, was die Schizophrenia simplex von anderen Unterformen unterscheidet.",
    "Akute floride Wahnepisode": "Falsch — zu keinem Zeitpunkt eine akute Wahnepisode festgestellt.",
    "Ausgeprägte akustische Halluzinationen": "Falsch — Halluzinationen werden explizit nicht festgestellt.",
    "Plötzlicher Beginn mit deutlicher Episode": "Falsch — der Verlauf ist schleichend über Jahre, ohne klar abgrenzbare akute Episode."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik", "Sozialverhalten"],
  "erklaerung_kurz": "Ein schleichender, über Jahre fortschreitender sozialer und affektiver Abbau ohne je aufgetretene produktiv-psychotische Symptome entspricht einer Schizophrenia simplex.",
  "erklaerung_detail": "Die Schizophrenia simplex (F20.6) ist eine seltene, schwer zu diagnostizierende Unterform, bei der sich Negativsymptome wie Affektverflachung, Antriebsminderung und sozialer Rückzug schleichend entwickeln, ohne dass jemals eindeutige floride Symptome wie Wahn oder Halluzinationen auftreten. Die Diagnose erfordert besondere Sorgfalt, da eine beginnende Negativsymptomatik auch bei Depression, Autismus-Spektrum-Störungen oder einer sich entwickelnden anderen Schizophrenieform vorkommen kann; ein langer Beobachtungszeitraum ist meist notwendig.",
  "hat_diagramm": false
},
{
  "id": 30,
  "vignette": "Herr Dressler, 23 Jahre, berichtet, seine Gedanken würden sich wie von selbst ausbreiten, sodass andere Menschen sie hören könnten, ohne dass er spricht. Zusätzlich erlebt er, dass fremde Gedanken in seinen Kopf eingegeben werden, die nicht seine eigenen seien. Er ist überzeugt, von einer fremden Macht gesteuert zu werden, was ihn stark verängstigt.",
  "icd": "F2",
  "diagnose_text": "Paranoide Schizophrenie mit Ich-Störungen (F20.0)",
  "leitsymptome_richtig": ["Gedankenausbreitung", "Gedankeneingebung", "Fremdbeeinflussungserleben", "Ausgeprägte Angst"],
  "leitsymptome_distraktoren": ["Vollständig intaktes Ich-Erleben", "Fehlende Wahnideen", "Bewusstseinstrübung als Leitsymptom"],
  "leitsymptome_erklaerung": {
    "Gedankenausbreitung": "Richtig — die Überzeugung, andere könnten Gedanken hören, ist die klassische Gedankenausbreitung, ein Erstrangsymptom.",
    "Gedankeneingebung": "Richtig — fremde, eingegebene Gedanken sind ebenfalls ein Erstrangsymptom nach Schneider.",
    "Fremdbeeinflussungserleben": "Richtig — die Überzeugung, gesteuert zu werden, ist klassisches Fremdbeeinflussungserleben.",
    "Ausgeprägte Angst": "Richtig — die starke Verängstigung begleitet häufig diese Ich-Störungen.",
    "Vollständig intaktes Ich-Erleben": "Falsch — das Ich-Erleben ist durch die beschriebenen Symptome massiv gestört.",
    "Fehlende Wahnideen": "Falsch — das Gesteuert-Werden ist eine wahnhafte Überzeugung.",
    "Bewusstseinstrübung als Leitsymptom": "Falsch — keine Bewusstseinsstörung; der Patient ist klar, die Störung betrifft das Ich-Erleben."
  },
  "elementarstoerungen": ["Ich-Erleben", "Denken (inhaltlich)", "Affektivität"],
  "erklaerung_kurz": "Gedankenausbreitung, Gedankeneingebung und Fremdbeeinflussungserleben sind klassische Ich-Störungen und Erstrangsymptome der paranoiden Schizophrenie.",
  "erklaerung_detail": "Ich-Störungen wie Gedankenausbreitung, -eingebung und Fremdbeeinflussungserleben gehören zu den Erstrangsymptomen nach Kurt Schneider und sind hochcharakteristisch, wenn auch nicht beweisend, für eine Schizophrenie. Sie zeigen eine gestörte Grenze zwischen Ich und Umwelt. Organische Ursachen wie Drogenkonsum, Epilepsie oder ein Hirntumor müssen differentialdiagnostisch ausgeschlossen werden, insbesondere bei erstmaligem Auftreten in diesem Alter.",
  "hat_diagramm": false
},

// ===== F3: Affektive Störungen =====
{
  "id": 31,
  "vignette": "Frau Ehlers, 39 Jahre, fühlt sich seit drei Wochen niedergeschlagen und antriebsarm. Dinge, die ihr früher Freude machten, interessieren sie kaum noch. Sie schläft etwas schlechter als sonst, kann aber weiterhin arbeiten und den Haushalt führen, wenn auch mit mehr Anstrengung. Selbstmordgedanken bestehen nicht.",
  "icd": "F3",
  "diagnose_text": "Depressive Episode, leichtgradig (F32.0)",
  "leitsymptome_richtig": ["Gedrückte Stimmung", "Interessenverlust", "Erhaltene Alltagsfunktion", "Fehlende Suizidgedanken"],
  "leitsymptome_distraktoren": ["Wahnhafte Schuldgefühle", "Vollständige Erwerbsunfähigkeit", "Psychotische Symptome"],
  "leitsymptome_erklaerung": {
    "Gedrückte Stimmung": "Richtig — die Niedergeschlagenheit über drei Wochen ist das Kernsymptom der depressiven Episode.",
    "Interessenverlust": "Richtig — der Verlust an Freude an früheren Aktivitäten (Anhedonie) ist ein Hauptsymptom.",
    "Erhaltene Alltagsfunktion": "Richtig — Arbeit und Haushalt sind trotz Mehraufwand weiterhin möglich, was für die leichte Ausprägung spricht.",
    "Fehlende Suizidgedanken": "Richtig — explizit keine Suizidalität, was gegen eine schwere Episode spricht.",
    "Wahnhafte Schuldgefühle": "Falsch — keine psychotischen Symptome beschrieben.",
    "Vollständige Erwerbsunfähigkeit": "Falsch — die Alltagsfunktion ist explizit noch erhalten.",
    "Psychotische Symptome": "Falsch — keine psychotischen Merkmale beschrieben."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Gedrückte Stimmung und Interessenverlust über mehrere Wochen bei noch erhaltener Alltagsfunktion entsprechen einer leichten depressiven Episode.",
  "erklaerung_detail": "Eine depressive Episode (F32) erfordert mindestens zwei Wochen anhaltende Kernsymptome wie gedrückte Stimmung, Interessenverlust und Antriebsminderung. Der Schweregrad richtet sich nach Anzahl und Intensität der Zusatzsymptome sowie dem Ausmaß der Funktionseinschränkung. Hier ist die Alltagskompetenz noch weitgehend erhalten, was für die leichte Form spricht, im Gegensatz zur mittelgradigen oder schweren Episode, bei denen die Berufs- und Alltagsfähigkeit deutlich beeinträchtigt ist.",
  "hat_diagramm": false
},
{
  "id": 32,
  "vignette": "Herr Falke, 45 Jahre, ist seit sechs Wochen kaum mehr in der Lage, zur Arbeit zu gehen. Er fühlt sich permanent erschöpft, schläft schlecht durch mit frühmorgendlichem Erwachen und hat deutlich an Appetit und Gewicht verloren. Konzentration und Entscheidungsfähigkeit sind eingeschränkt, er zieht sich von Familie und Freunden zurück.",
  "icd": "F3",
  "diagnose_text": "Depressive Episode, mittelgradig (F32.1)",
  "leitsymptome_richtig": ["Deutliche Erschöpfung", "Schlafstörung mit Früherwachen", "Appetit- und Gewichtsverlust", "Konzentrationsstörung mit Funktionseinschränkung"],
  "leitsymptome_distraktoren": ["Wahnhafte Symptome", "Vollständig erhaltene Berufsfähigkeit", "Manische Stimmungsauslenkung"],
  "leitsymptome_erklaerung": {
    "Deutliche Erschöpfung": "Richtig — die permanente Erschöpfung zeigt die ausgeprägte Antriebsstörung.",
    "Schlafstörung mit Früherwachen": "Richtig — das frühmorgendliche Erwachen ist ein typisches biologisches Depressionssymptom.",
    "Appetit- und Gewichtsverlust": "Richtig — der Gewichtsverlust gehört zu den somatischen Begleitsymptomen.",
    "Konzentrationsstörung mit Funktionseinschränkung": "Richtig — die eingeschränkte Arbeitsfähigkeit zeigt den mittelgradigen Schweregrad.",
    "Wahnhafte Symptome": "Falsch — keine psychotischen Symptome beschrieben, das würde für eine schwere Episode mit psychotischen Merkmalen sprechen.",
    "Vollständig erhaltene Berufsfähigkeit": "Falsch — die Arbeitsfähigkeit ist deutlich eingeschränkt.",
    "Manische Stimmungsauslenkung": "Falsch — die Stimmung ist gedrückt, nicht gehoben."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik", "Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Deutliche Erschöpfung, somatische Symptome und eine bereits relevante Einschränkung der Berufsfähigkeit über sechs Wochen entsprechen einer mittelgradigen depressiven Episode.",
  "erklaerung_detail": "Die mittelgradige depressive Episode (F32.1) zeigt mehrere Kern- und Zusatzsymptome mit bereits deutlicher Beeinträchtigung von Alltags- und Berufsfähigkeit, jedoch ohne psychotische Merkmale. Die somatischen Symptome wie Früherwachen und Gewichtsverlust sprechen für eine ausgeprägtere biologische Komponente als bei der leichten Episode. Eine schwere Episode wäre anzunehmen, wenn nahezu alle Symptome stark ausgeprägt sind und die Berufsfähigkeit vollständig aufgehoben ist oder Suizidalität bzw. psychotische Symptome hinzukommen.",
  "hat_diagramm": false
},
{
  "id": 33,
  "vignette": "Frau Gerlach, 52 Jahre, liegt seit acht Wochen fast nur noch im Bett, spricht kaum, isst wenig und hat erheblich an Gewicht verloren. Sie berichtet, völlig wertlos und eine Last für ihre Familie zu sein, und hat konkrete Gedanken, sich das Leben zu nehmen. An Arbeit oder Haushalt ist nicht mehr zu denken.",
  "icd": "F3",
  "diagnose_text": "Depressive Episode, schwer, ohne psychotische Symptome (F32.2)",
  "leitsymptome_richtig": ["Massive Antriebslosigkeit", "Ausgeprägter Gewichtsverlust", "Wertlosigkeitsgefühle", "Suizidgedanken"],
  "leitsymptome_distraktoren": ["Wahnhafte Verarmungsideen", "Halluzinationen", "Vollständig erhaltene Alltagsfunktion"],
  "leitsymptome_erklaerung": {
    "Massive Antriebslosigkeit": "Richtig — das fast durchgehende Liegen im Bett zeigt eine massive Antriebsstörung.",
    "Ausgeprägter Gewichtsverlust": "Richtig — der erhebliche Gewichtsverlust zeigt die Schwere der somatischen Symptomatik.",
    "Wertlosigkeitsgefühle": "Richtig — das Gefühl, eine Last zu sein und wertlos zu sein, ist ein Kernsymptom der schweren Depression.",
    "Suizidgedanken": "Richtig — konkrete Suizidgedanken sind ein Alarmsymptom und kennzeichnen den Schweregrad.",
    "Wahnhafte Verarmungsideen": "Falsch — kein Wahn beschrieben, die Wertlosigkeitsgefühle sind nicht wahnhaft ausgestaltet.",
    "Halluzinationen": "Falsch — keine Halluzinationen beschrieben, sonst wäre die Episode mit psychotischen Symptomen zu kodieren.",
    "Vollständig erhaltene Alltagsfunktion": "Falsch — die Alltagsfunktion ist vollständig aufgehoben."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik", "Denken (inhaltlich)"],
  "erklaerung_kurz": "Massive Antriebslosigkeit, Wertlosigkeitsgefühle und konkrete Suizidgedanken ohne psychotische Symptome kennzeichnen eine schwere depressive Episode.",
  "erklaerung_detail": "Die schwere depressive Episode ohne psychotische Symptome (F32.2) liegt vor, wenn praktisch alle Kern- und Zusatzsymptome stark ausgeprägt sind, die Alltagsfunktion vollständig aufgehoben ist und häufig Suizidalität besteht, jedoch ohne Wahn oder Halluzinationen. Bei zusätzlichem Auftreten wahnhafter Schuld- oder Verarmungsideen oder Halluzinationen wäre F32.3 zu kodieren. Aufgrund der Suizidalität ist eine engmaschige Risikoeinschätzung und gegebenenfalls stationäre Behandlung erforderlich.",
  "hat_diagramm": false
},
{
  "id": 34,
  "vignette": "Herr Hartung, 60 Jahre, ist seit zehn Wochen schwer depressiv, bewegt sich kaum noch und spricht nur noch flüsternd. Er ist überzeugt, durch eigene Schuld den finanziellen Ruin seiner gesamten Familie verursacht zu haben, obwohl die Finanzen tatsächlich stabil sind. Zusätzlich hört er eine Stimme, die ihm sagt, er verdiene es zu leiden.",
  "icd": "F3",
  "diagnose_text": "Depressive Episode, schwer, mit psychotischen Symptomen (F32.3)",
  "leitsymptome_richtig": ["Schwere Antriebsstörung", "Wahnhafte Schuldidee", "Akustische Halluzination", "Stimmungskongruenter Wahninhalt"],
  "leitsymptome_distraktoren": ["Realitätsgerechte, korrigierbare Sorgen", "Gehobene Stimmung", "Fehlende Beeinträchtigung des Antriebs"],
  "leitsymptome_erklaerung": {
    "Schwere Antriebsstörung": "Richtig — die starke Bewegungs- und Sprechverlangsamung zeigt die schwere Antriebsstörung.",
    "Wahnhafte Schuldidee": "Richtig — die unkorrigierbare, falsche Überzeugung, die Familie finanziell ruiniert zu haben, ist ein Schuldwahn.",
    "Akustische Halluzination": "Richtig — die Stimme, die ihm sein Leiden bestätigt, ist eine akustische Halluzination.",
    "Stimmungskongruenter Wahninhalt": "Richtig — der Wahninhalt (Schuld, Strafe) passt thematisch zur depressiven Stimmung.",
    "Realitätsgerechte, korrigierbare Sorgen": "Falsch — die Überzeugung ist trotz stabiler Finanzen unkorrigierbar, also wahnhaft, nicht realitätsgerecht.",
    "Gehobene Stimmung": "Falsch — die Stimmung ist schwer gedrückt, nicht gehoben.",
    "Fehlende Beeinträchtigung des Antriebs": "Falsch — der Antrieb ist massiv beeinträchtigt."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik", "Denken (inhaltlich)", "Wahrnehmung"],
  "erklaerung_kurz": "Schwere Antriebsstörung mit stimmungskongruentem Schuldwahn und akustischen Halluzinationen entspricht einer schweren depressiven Episode mit psychotischen Symptomen.",
  "erklaerung_detail": "Bei der schweren depressiven Episode mit psychotischen Symptomen (F32.3) treten zusätzlich zu den Kernsymptomen Wahnideen oder Halluzinationen auf, die meist stimmungskongruent sind, also Themen wie Schuld, Verarmung oder Krankheit betreffen. Die Abgrenzung zur schizoaffektiven Störung liegt darin, dass die depressive Symptomatik der psychotischen zeitlich vorausgeht und deutlich überwiegt. Wegen Suizidrisiko und psychotischer Symptomatik ist meist eine stationäre, kombiniert antidepressiv-antipsychotische Behandlung notwendig.",
  "hat_diagramm": false
},
{
  "id": 35,
  "vignette": "Herr Imhoff, 33 Jahre, hat in der letzten Woche kaum geschlafen, fühlt sich voller Energie und plant impulsiv, sein gesamtes Erspartes in ein riskantes Geschäft zu investieren. Er redet auffallend schnell, wechselt sprunghaft das Thema und reagiert gereizt, wenn jemand ihm widerspricht. Er hält sich für besonders klug und unbesiegbar.",
  "icd": "F3",
  "diagnose_text": "Manische Episode (F30)",
  "leitsymptome_richtig": ["Vermindertes Schlafbedürfnis", "Gesteigerter Antrieb mit riskantem Verhalten", "Ideenflucht", "Größenideen"],
  "leitsymptome_distraktoren": ["Ausgeprägte Schuldgefühle", "Psychomotorische Verlangsamung", "Anhedonie"],
  "leitsymptome_erklaerung": {
    "Vermindertes Schlafbedürfnis": "Richtig — das kaum vorhandene Schlafbedürfnis ohne Erschöpfung ist ein Kernsymptom der Manie.",
    "Gesteigerter Antrieb mit riskantem Verhalten": "Richtig — die impulsive Investition des gesamten Ersparten zeigt riskantes, distanzloses Verhalten.",
    "Ideenflucht": "Richtig — das sprunghafte Themenwechseln und der Rededrang zeigen Ideenflucht.",
    "Größenideen": "Richtig — sich für besonders klug und unbesiegbar zu halten, ist eine Größenidee.",
    "Ausgeprägte Schuldgefühle": "Falsch — das passt nicht zur Manie, sondern zur Depression.",
    "Psychomotorische Verlangsamung": "Falsch — der Antrieb ist im Gegenteil deutlich gesteigert.",
    "Anhedonie": "Falsch — keine Freudlosigkeit beschrieben, im Gegenteil ein übersteigertes Energiegefühl."
  },
  "elementarstoerungen": ["Affektivität", "Denken (formal)", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Vermindertes Schlafbedürfnis, gesteigerter Antrieb mit riskantem Verhalten, Ideenflucht und Größenideen sind die klassischen Symptome einer manischen Episode.",
  "erklaerung_detail": "Die manische Episode (F30) zeigt eine über mindestens eine Woche anhaltende gehobene oder gereizte Stimmung mit gesteigertem Antrieb, Ideenflucht, vermindertem Schlafbedürfnis und oft riskantem, sozial enthemmten Verhalten. Ohne psychotische Symptome wie Wahn oder Halluzinationen wird F30.1 (Manie ohne psychotische Symptome) kodiert; treten zusätzlich Größenwahn oder Halluzinationen auf, wäre F30.2 zu erwägen. Bei wiederkehrenden manischen und depressiven Episoden ist eine bipolare affektive Störung (F31) zu kodieren.",
  "hat_diagramm": false
},
{
  "id": 36,
  "vignette": "Frau Jung, 29 Jahre, erlebt aktuell eine Episode mit gesteigertem Antrieb, Euphorie, Größenideen und kaum vorhandenem Schlafbedürfnis. Vor zwei Jahren litt sie mehrere Monate an einer schweren depressiven Episode mit Suizidgedanken und Rückzug. Die aktuelle Episode beeinträchtigt deutlich ihre Berufstätigkeit.",
  "icd": "F3",
  "diagnose_text": "Bipolare affektive Störung, aktuell manische Episode (F31.1)",
  "leitsymptome_richtig": ["Aktuelle manische Symptomatik", "Vorausgehende schwere depressive Episode", "Wiederkehrender Phasenwechsel", "Funktionsbeeinträchtigung"],
  "leitsymptome_distraktoren": ["Ausschließlich manische Episoden ohne je depressive Phase", "Symptome unter vier Tagen Dauer", "Vollständig erhaltene Berufsfähigkeit"],
  "leitsymptome_erklaerung": {
    "Aktuelle manische Symptomatik": "Richtig — die aktuelle Episode mit Euphorie und Größenideen ist eine manische Episode.",
    "Vorausgehende schwere depressive Episode": "Richtig — die depressive Episode vor zwei Jahren ist entscheidend für die Diagnose der bipolaren Störung.",
    "Wiederkehrender Phasenwechsel": "Richtig — der Wechsel zwischen depressiver und manischer Episode definiert die Bipolarität.",
    "Funktionsbeeinträchtigung": "Richtig — die Beeinträchtigung der Berufstätigkeit zeigt die klinische Relevanz der aktuellen Episode.",
    "Ausschließlich manische Episoden ohne je depressive Phase": "Falsch — es gab bereits eine schwere depressive Episode, was die bipolare Diagnose begründet.",
    "Symptome unter vier Tagen Dauer": "Falsch — die Episode ist deutlich länger und funktionell relevant, kein hypomanes Kurzzeitbild.",
    "Vollständig erhaltene Berufsfähigkeit": "Falsch — die Berufstätigkeit ist explizit beeinträchtigt."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik", "Denken (formal)"],
  "erklaerung_kurz": "Eine aktuelle manische Episode bei anamnestisch vorausgegangener schwerer depressiver Episode begründet die Diagnose einer bipolaren affektiven Störung.",
  "erklaerung_detail": "Die bipolare affektive Störung (F31) erfordert mindestens zwei affektive Episoden, von denen wenigstens eine manisch, hypomanisch oder gemischt war. Hier liegt aktuell eine manische Episode vor, anamnestisch zudem eine schwere depressive Episode, sodass F31.1 (aktuell manisch, ohne psychotische Symptome) kodiert wird. Die Abgrenzung zur unipolaren Manie (F30) liegt im Vorliegen der vorausgegangenen depressiven Episode; ohne diese wäre nur eine manische Episode zu diagnostizieren.",
  "hat_diagramm": false
},
{
  "id": 37,
  "vignette": "Frau Kessler, 36 Jahre, berichtet von Phasen erhöhter Energie, gesteigerter Geselligkeit und vermindertem Schlafbedürfnis, die einige Tage anhalten und ihr im Alltag nicht schaden, sondern sie produktiver machen. Vor einem Jahr hatte sie eine etwa zweimonatige depressive Phase mit Rückzug und Schlafstörung, die sich von selbst besserte.",
  "icd": "F3",
  "diagnose_text": "Bipolare affektive Störung, aktuell hypomanische Episode (F31.0)",
  "leitsymptome_richtig": ["Hypomane Symptomatik ohne Funktionsbeeinträchtigung", "Vermindertes Schlafbedürfnis", "Vorausgehende depressive Episode", "Fehlen psychotischer Symptome"],
  "leitsymptome_distraktoren": ["Massive Beeinträchtigung der Berufsfähigkeit", "Wahnhafte Größenideen", "Erstmaliges Auftreten ohne jede Vorgeschichte"],
  "leitsymptome_erklaerung": {
    "Hypomane Symptomatik ohne Funktionsbeeinträchtigung": "Richtig — die gesteigerte Energie ohne negative Alltagsfolgen ist charakteristisch für eine Hypomanie statt einer Vollmanie.",
    "Vermindertes Schlafbedürfnis": "Richtig — das geringere Schlafbedürfnis ist ein typisches hypomanes Symptom.",
    "Vorausgehende depressive Episode": "Richtig — die frühere depressive Phase ist entscheidend für die bipolare Einordnung.",
    "Fehlen psychotischer Symptome": "Richtig — keine Wahnideen oder Halluzinationen beschrieben, was die Hypomanie von der Manie mit psychotischen Symptomen abgrenzt.",
    "Massive Beeinträchtigung der Berufsfähigkeit": "Falsch — die Episode wird im Gegenteil als produktivitätssteigernd beschrieben, keine relevante Beeinträchtigung.",
    "Wahnhafte Größenideen": "Falsch — keine wahnhaften Symptome beschrieben.",
    "Erstmaliges Auftreten ohne jede Vorgeschichte": "Falsch — es gab bereits eine depressive Episode vor einem Jahr."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Eine leichtere, die Funktionsfähigkeit nicht beeinträchtigende manische Symptomatik bei vorausgegangener depressiver Episode entspricht einer bipolaren Störung mit aktuell hypomaner Episode.",
  "erklaerung_detail": "Die Hypomanie unterscheidet sich von der Vollmanie durch eine geringere Ausprägung der Symptome und das Fehlen einer erheblichen Beeinträchtigung der sozialen oder beruflichen Funktionsfähigkeit sowie das Fehlen psychotischer Symptome. In Verbindung mit der vorausgegangenen depressiven Episode wird die Diagnose F31.0 (bipolar, aktuell hypomanisch) vergeben. Wichtig ist die sorgfältige Abgrenzung von einer normalen guten Stimmungsphase, da Hypomanien von Betroffenen oft nicht als krankheitswertig erlebt werden.",
  "hat_diagramm": false
},
{
  "id": 38,
  "vignette": "Herr Lehmann, 41 Jahre, beschreibt, seit mehr als zwei Jahren fast durchgehend leicht gedrückter Stimmung, energielos und wenig zuversichtlich zu sein. Es gab nie eine Phase, die schwer genug war, um als ausgeprägte depressive Episode zu gelten, aber auch keine Phase völliger Beschwerdefreiheit von mehr als wenigen Wochen. Er funktioniert im Alltag, fühlt sich aber dauerhaft 'grau'.",
  "icd": "F3",
  "diagnose_text": "Dysthymia (F34.1)",
  "leitsymptome_richtig": ["Chronisch gedrückte Stimmung über Jahre", "Subdepressive Ausprägung unterhalb der Episodenschwelle", "Erhaltene Alltagsfunktion", "Fehlen längerer beschwerdefreier Phasen"],
  "leitsymptome_distraktoren": ["Klar abgrenzbare, schwere depressive Episode", "Episodischer Verlauf mit vollständiger Remission über Monate", "Akuter Beginn vor wenigen Tagen"],
  "leitsymptome_erklaerung": {
    "Chronisch gedrückte Stimmung über Jahre": "Richtig — die mehr als zweijährige Dauer ist das Zeitkriterium für Dysthymie.",
    "Subdepressive Ausprägung unterhalb der Episodenschwelle": "Richtig — die Symptomatik war nie schwer genug für eine depressive Episode, aber dauerhaft vorhanden.",
    "Erhaltene Alltagsfunktion": "Richtig — er funktioniert im Alltag, was die geringere Schwere im Vergleich zur depressiven Episode zeigt.",
    "Fehlen längerer beschwerdefreier Phasen": "Richtig — es gab keine Phase völliger Beschwerdefreiheit von mehr als wenigen Wochen, was die Chronizität unterstreicht.",
    "Klar abgrenzbare, schwere depressive Episode": "Falsch — explizit nie eine Phase, die die Kriterien einer ausgeprägten Episode erfüllte.",
    "Episodischer Verlauf mit vollständiger Remission über Monate": "Falsch — der Verlauf ist chronisch ohne längere beschwerdefreie Intervalle.",
    "Akuter Beginn vor wenigen Tagen": "Falsch — die Symptomatik besteht bereits seit über zwei Jahren."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Eine chronische, mindestens zwei Jahre anhaltende, aber nie episodenschwere gedrückte Stimmung ohne längere beschwerdefreie Phasen entspricht einer Dysthymia.",
  "erklaerung_detail": "Dysthymia (F34.1) ist eine chronische, milde Form der depressiven Verstimmung, die mindestens zwei Jahre andauert, ohne dass die Schwere- oder Dauerkriterien einer depressiven Episode je erfüllt wurden. Die Alltagsfunktion bleibt meist weitgehend erhalten, der Leidensdruck ist aber durch die Chronizität erheblich. Tritt im Verlauf eine vollwertige depressive Episode zusätzlich auf, spricht man von einer 'double depression'. Abzugrenzen ist die rezidivierende depressive Störung mit unvollständiger Remission zwischen klar abgrenzbaren Episoden.",
  "hat_diagramm": false
},
{
  "id": 39,
  "vignette": "Frau Mertens, 26 Jahre, beschreibt seit drei Jahren ein ständiges Auf und Ab: Wochenlange Phasen mit gesteigertem Antrieb und überdrehter Stimmung wechseln sich mit Phasen leicht gedrückter, energieloser Stimmung ab, ohne dass je die Schwere einer Manie oder einer ausgeprägten depressiven Episode erreicht wird. Zwischen den Phasen ist sie nie über längere Zeit vollkommen stimmungsstabil.",
  "icd": "F3",
  "diagnose_text": "Zyklothymia (F34.0)",
  "leitsymptome_richtig": ["Chronischer Stimmungswechsel unterhalb der Episodenschwelle", "Phasen leichter Hochstimmung", "Phasen leichter Niedergeschlagenheit", "Fehlen vollständiger Stimmungsstabilität über längere Zeit"],
  "leitsymptome_distraktoren": ["Eindeutige manische Episode mit Funktionsausfall", "Schwere depressive Episode mit Suizidalität", "Vollständig stabile Stimmungslage über Jahre"],
  "leitsymptome_erklaerung": {
    "Chronischer Stimmungswechsel unterhalb der Episodenschwelle": "Richtig — der über drei Jahre bestehende Wechsel ohne Erreichen der Episodenschwelle ist das Kernmerkmal der Zyklothymie.",
    "Phasen leichter Hochstimmung": "Richtig — die Phasen mit gesteigertem Antrieb sind hypomanieartig, aber nicht episodenschwer.",
    "Phasen leichter Niedergeschlagenheit": "Richtig — die subdepressiven Phasen ergänzen das zyklothyme Bild.",
    "Fehlen vollständiger Stimmungsstabilität über längere Zeit": "Richtig — es gibt nie längere vollkommen stabile Phasen, was die Chronizität unterstreicht.",
    "Eindeutige manische Episode mit Funktionsausfall": "Falsch — die Hochphasen erreichen explizit nicht das Ausmaß einer Manie.",
    "Schwere depressive Episode mit Suizidalität": "Falsch — die Tiefphasen erreichen nicht die Schwere einer depressiven Episode.",
    "Vollständig stabile Stimmungslage über Jahre": "Falsch — gerade der instabile Wechsel ist charakteristisch, keine Stabilität."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Ein chronischer Wechsel zwischen leichter Hochstimmung und leichter Niedergeschlagenheit über Jahre, ohne je die Schwere von Manie oder Depression zu erreichen, entspricht einer Zyklothymia.",
  "erklaerung_detail": "Zyklothymia (F34.0) ist durch anhaltende Instabilität der Stimmung mit zahlreichen Phasen leichter Hoch- und Tiefstimmung über mindestens zwei Jahre charakterisiert, wobei keine Episode die Kriterien einer Manie oder depressiven Episode erfüllt. Sie gilt als mögliche Vorform oder mildere Variante bipolarer Störungen. Verstärken sich die Phasen im Verlauf und erfüllen sie die vollen Episodenkriterien, ist die Diagnose zur bipolaren affektiven Störung zu revidieren.",
  "hat_diagramm": false
},
{
  "id": 40,
  "vignette": "Frau Neumann, 31 Jahre, bekam vor fünf Wochen ihr erstes Kind. Seither fühlt sie sich zunehmend überfordert, weint häufig grundlos, kann kaum noch Freude am Baby empfinden und hat starke Schuldgefühle, keine gute Mutter zu sein. Sie schläft trotz Erschöpfung schlecht und zieht sich von ihrem Partner zurück.",
  "icd": "F3",
  "diagnose_text": "Postpartale (Wochenbett-)Depression (F32.- in Verbindung mit O99 / häufig kodiert als F53.0)",
  "leitsymptome_richtig": ["Beginn im Wochenbett", "Gedrückte Stimmung mit Schuldgefühlen", "Anhedonie gegenüber dem Kind", "Erschöpfung trotz Schlafstörung"],
  "leitsymptome_distraktoren": ["Beginn deutlich vor der Schwangerschaft ohne Bezug zur Geburt", "Gehobene, euphorische Stimmung", "Vollständig unauffällige Mutter-Kind-Beziehung ohne jede Belastung"],
  "leitsymptome_erklaerung": {
    "Beginn im Wochenbett": "Richtig — der Beginn fünf Wochen nach der Geburt ist zeitlich typisch für die postpartale Depression.",
    "Gedrückte Stimmung mit Schuldgefühlen": "Richtig — die Schuldgefühle, keine gute Mutter zu sein, sind ein häufiges Symptom.",
    "Anhedonie gegenüber dem Kind": "Richtig — die fehlende Freude am Baby ist ein wichtiges, oft schambesetztes Symptom.",
    "Erschöpfung trotz Schlafstörung": "Richtig — die Erschöpfung bei gleichzeitiger Schlafstörung zeigt die depressive Komponente jenseits normaler Müdigkeit.",
    "Beginn deutlich vor der Schwangerschaft ohne Bezug zur Geburt": "Falsch — der Beginn ist klar an die Geburt gekoppelt.",
    "Gehobene, euphorische Stimmung": "Falsch — die Stimmung ist gedrückt, nicht euphorisch.",
    "Vollständig unauffällige Mutter-Kind-Beziehung ohne jede Belastung": "Falsch — die Beziehung ist durch Schuldgefühle und Anhedonie belastet."
  },
  "elementarstoerungen": ["Affektivität", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Eine im Wochenbett beginnende depressive Symptomatik mit Schuldgefühlen und Anhedonie gegenüber dem Kind entspricht einer postpartalen Depression.",
  "erklaerung_detail": "Die postpartale Depression unterscheidet sich vom kurzen, harmlosen 'Baby Blues' durch Dauer über zwei Wochen hinaus und stärkere Ausprägung der Symptome, insbesondere Schuldgefühle bezüglich der Mutterrolle und Anhedonie gegenüber dem Kind. Sie muss von einer selteneren postpartalen Psychose abgegrenzt werden, die zusätzlich Wahn oder Halluzinationen zeigt und ein psychiatrischer Notfall ist. Eine frühzeitige Behandlung ist wichtig, da unbehandelte postpartale Depressionen die Mutter-Kind-Bindung und die kindliche Entwicklung beeinträchtigen können.",
  "hat_diagramm": false
},

// ===== F4: Neurotische, Belastungs- und somatoforme Störungen =====
{
  "id": 41,
  "vignette": "Frau Otten, 28 Jahre, gerät beim Anblick von Spinnen in Panik, ihr Herz rast, sie schwitzt und muss den Raum sofort verlassen. Sie meidet seit Jahren Keller und Gärten aus Angst, einer Spinne zu begegnen. Außerhalb dieser Situationen ist sie psychisch unauffällig und führt ein normales Leben.",
  "icd": "F4",
  "diagnose_text": "Spezifische (isolierte) Phobie, Spinnen (F40.2)",
  "leitsymptome_richtig": ["Situationsgebundene Angst auf einen klar umrissenen Reiz", "Vegetative Begleitsymptome", "Vermeidungsverhalten", "Fehlen weiterer psychischer Auffälligkeiten"],
  "leitsymptome_distraktoren": ["Generalisierte, frei flottierende Angst ohne erkennbaren Auslöser", "Wahnhafte Verkennung des Reizes", "Angst in allen sozialen Situationen"],
  "leitsymptome_erklaerung": {
    "Situationsgebundene Angst auf einen klar umrissenen Reiz": "Richtig — die Angst tritt ausschließlich beim Anblick von Spinnen auf, ein klar abgrenzbarer Reiz.",
    "Vegetative Begleitsymptome": "Richtig — Herzrasen und Schwitzen sind typische vegetative Angstsymptome.",
    "Vermeidungsverhalten": "Richtig — das Meiden von Kellern und Gärten ist klassisches phobisches Vermeidungsverhalten.",
    "Fehlen weiterer psychischer Auffälligkeiten": "Richtig — außerhalb der Phobie ist sie unauffällig, was die isolierte Natur der Störung zeigt.",
    "Generalisierte, frei flottierende Angst ohne erkennbaren Auslöser": "Falsch — die Angst ist klar an einen spezifischen Reiz gebunden, nicht frei flottierend.",
    "Wahnhafte Verkennung des Reizes": "Falsch — die Angst ist überzogen, aber nicht wahnhaft; die Realitätsprüfung bleibt erhalten.",
    "Angst in allen sozialen Situationen": "Falsch — die Angst ist auf den spezifischen Reiz Spinne begrenzt, nicht sozial generalisiert."
  },
  "elementarstoerungen": ["Affektivität"],
  "erklaerung_kurz": "Eine auf einen klar umrissenen Reiz begrenzte, übersteigerte Angst mit Vermeidungsverhalten bei sonst unauffälliger Psyche entspricht einer spezifischen Phobie.",
  "erklaerung_detail": "Spezifische Phobien (F40.2) sind auf einen eng begrenzten Gegenstand oder eine Situation bezogene, unangemessen starke Ängste, die zu Vermeidungsverhalten führen, ohne dass weitere psychische Symptome bestehen. Sie unterscheiden sich von der generalisierten Angststörung durch die Reizspezifität und von der sozialen Phobie durch das Fehlen einer Angst vor Bewertung durch andere. Verhaltenstherapeutische Expositionsverfahren sind die Methode der Wahl.",
  "hat_diagramm": true,
  "diagramm_typ": "angstkreislauf"
},
{
  "id": 42,
  "vignette": "Herr Pfeiffer, 24 Jahre, fürchtet sich seit der Schulzeit davor, vor anderen Menschen zu sprechen oder im Mittelpunkt der Aufmerksamkeit zu stehen. Er meidet Vorträge, isst nicht in Gesellschaft und befürchtet ständig, sich zu blamieren oder dass andere seine Nervosität bemerken. Diese Angst beeinträchtigt mittlerweile seine berufliche Entwicklung erheblich.",
  "icd": "F4",
  "diagnose_text": "Soziale Phobie (F40.1)",
  "leitsymptome_richtig": ["Angst vor prüfender Betrachtung durch andere", "Angst vor Bloßstellung", "Vermeidung sozialer Situationen", "Berufliche Beeinträchtigung"],
  "leitsymptome_distraktoren": ["Angst ausschließlich vor einem einzelnen Tier oder Objekt", "Wahnhafte Verfolgungsideen", "Episodische, situationsunabhängige Panikattacken ohne sozialen Bezug"],
  "leitsymptome_erklaerung": {
    "Angst vor prüfender Betrachtung durch andere": "Richtig — die Furcht, im Mittelpunkt zu stehen, zeigt die Angst vor Bewertung durch andere.",
    "Angst vor Bloßstellung": "Richtig — die Angst, sich zu blamieren, ist das Kernmerkmal der sozialen Phobie.",
    "Vermeidung sozialer Situationen": "Richtig — das Meiden von Vorträgen und gemeinsamem Essen ist typisches Vermeidungsverhalten.",
    "Berufliche Beeinträchtigung": "Richtig — die erhebliche Beeinträchtigung der beruflichen Entwicklung zeigt den Schweregrad.",
    "Angst ausschließlich vor einem einzelnen Tier oder Objekt": "Falsch — die Angst betrifft soziale Situationen allgemein, nicht ein einzelnes Objekt.",
    "Wahnhafte Verfolgungsideen": "Falsch — keine wahnhaften Überzeugungen, sondern überzogene, aber nachvollziehbare Angst.",
    "Episodische, situationsunabhängige Panikattacken ohne sozialen Bezug": "Falsch — die Angst ist klar an soziale Situationen gebunden, nicht situationsunabhängig."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Anhaltende Angst vor Bewertung und Bloßstellung in sozialen Situationen mit Vermeidungsverhalten und Funktionsbeeinträchtigung entspricht einer sozialen Phobie.",
  "erklaerung_detail": "Die soziale Phobie (F40.1) ist durch eine ausgeprägte Furcht vor prüfender Betrachtung durch andere Menschen in vergleichsweise kleinen Gruppen gekennzeichnet, verbunden mit Vermeidungsverhalten und Sorge vor Bloßstellung. Sie beginnt häufig in der Adoleszenz und kann erheblich die berufliche und private Entwicklung beeinträchtigen. Abzugrenzen ist die ängstlich-vermeidende Persönlichkeitsstörung, bei der die soziale Angst tiefer in der Persönlichkeitsstruktur verwurzelt und nicht auf bestimmte Situationen begrenzt ist.",
  "hat_diagramm": true,
  "diagramm_typ": "angstkreislauf"
},
{
  "id": 43,
  "vignette": "Frau Quirin, 37 Jahre, sorgt sich seit über sechs Monaten fast täglich übermäßig um verschiedenste Themen: Gesundheit der Familie, Finanzen, Arbeitsplatz. Sie kann diese Sorgen kaum kontrollieren, ist dauerhaft angespannt, leidet unter Muskelverspannungen und Schlafstörungen. Ein konkreter Auslöser lässt sich nicht benennen.",
  "icd": "F4",
  "diagnose_text": "Generalisierte Angststörung (F41.1)",
  "leitsymptome_richtig": ["Frei flottierende, nicht situationsgebundene Angst", "Exzessive, schwer kontrollierbare Sorgen", "Muskelverspannung", "Schlafstörung"],
  "leitsymptome_distraktoren": ["Angst ausschließlich bei einem spezifischen Auslöser", "Plötzliche, kurze Panikattacken als einziges Symptom", "Wahnhafte Inhalte der Sorgen"],
  "leitsymptome_erklaerung": {
    "Frei flottierende, nicht situationsgebundene Angst": "Richtig — die Angst ist nicht auf eine bestimmte Situation begrenzt, sondern betrifft viele Lebensbereiche.",
    "Exzessive, schwer kontrollierbare Sorgen": "Richtig — die kaum kontrollierbaren Sorgen über sechs Monate sind das Kernsymptom der GAS.",
    "Muskelverspannung": "Richtig — körperliche Anspannungssymptome gehören zum typischen Bild.",
    "Schlafstörung": "Richtig — Schlafstörungen sind ein häufiges Begleitsymptom der generalisierten Angststörung.",
    "Angst ausschließlich bei einem spezifischen Auslöser": "Falsch — explizit kein konkreter Auslöser benennbar, die Angst ist generalisiert.",
    "Plötzliche, kurze Panikattacken als einziges Symptom": "Falsch — die Angst ist hier chronisch und durchgehend, nicht anfallsartig-episodisch.",
    "Wahnhafte Inhalte der Sorgen": "Falsch — die Sorgen sind übertrieben, aber realitätsbezogen und nicht wahnhaft."
  },
  "elementarstoerungen": ["Affektivität"],
  "erklaerung_kurz": "Über Monate anhaltende, schwer kontrollierbare Sorgen ohne klaren Auslöser mit körperlichen Anspannungssymptomen kennzeichnen die generalisierte Angststörung.",
  "erklaerung_detail": "Die generalisierte Angststörung (F41.1) ist durch eine andauernde, nicht auf bestimmte Situationen begrenzte Angst und exzessive Sorgen über mindestens sechs Monate gekennzeichnet, begleitet von muskulärer Anspannung, Schlafstörungen und vegetativen Symptomen. Im Gegensatz zur Panikstörung treten keine klar abgrenzbaren Angstattacken auf, sondern eine chronisch erhöhte Grundangst. Die Abgrenzung zur Anpassungsstörung erfolgt über das Fehlen eines klar identifizierbaren, zeitlich begrenzten Auslösers.",
  "hat_diagramm": true,
  "diagramm_typ": "angstkreislauf"
},
{
  "id": 44,
  "vignette": "Herr Reimann, 34 Jahre, erlebt mehrmals pro Monat aus heiterem Himmel Anfälle von Herzrasen, Atemnot, Schwindel und dem Gefühl, gleich zu sterben. Diese Attacken dauern etwa zehn Minuten und treten ohne erkennbaren Auslöser auf, auch zu Hause in Ruhe. Aus Angst vor weiteren Anfällen vermeidet er inzwischen, allein das Haus zu verlassen.",
  "icd": "F4",
  "diagnose_text": "Panikstörung (F41.0)",
  "leitsymptome_richtig": ["Wiederkehrende unerwartete Angstattacken", "Vegetative Symptome während der Attacke", "Vernichtungsgefühl / Todesangst", "Sekundäres Vermeidungsverhalten"],
  "leitsymptome_distraktoren": ["Angst ausschließlich in sozialen Situationen", "Konstant gleichbleibende Grundangst ohne Attacken", "Eindeutiger, immer gleicher externer Auslöser"],
  "leitsymptome_erklaerung": {
    "Wiederkehrende unerwartete Angstattacken": "Richtig — die unvorhersehbaren Attacken mehrmals im Monat sind das Leitsymptom der Panikstörung.",
    "Vegetative Symptome während der Attacke": "Richtig — Herzrasen, Atemnot und Schwindel sind klassische vegetative Panikattacken-Symptome.",
    "Vernichtungsgefühl / Todesangst": "Richtig — das Gefühl, gleich zu sterben, ist typisch für die Panikattacke.",
    "Sekundäres Vermeidungsverhalten": "Richtig — das Vermeiden, allein das Haus zu verlassen, zeigt die beginnende Agoraphobie als Folge.",
    "Angst ausschließlich in sozialen Situationen": "Falsch — die Attacken treten auch zu Hause in Ruhe auf, nicht nur sozial.",
    "Konstant gleichbleibende Grundangst ohne Attacken": "Falsch — charakteristisch sind hier klar abgrenzbare Attacken, keine konstante Grundangst wie bei der GAS.",
    "Eindeutiger, immer gleicher externer Auslöser": "Falsch — die Attacken treten unerwartet und ohne erkennbaren Auslöser auf."
  },
  "elementarstoerungen": ["Affektivität"],
  "erklaerung_kurz": "Wiederkehrende, unerwartete Angstattacken mit vegetativen Symptomen und Vernichtungsgefühl, gefolgt von Vermeidungsverhalten, kennzeichnen die Panikstörung.",
  "erklaerung_detail": "Die Panikstörung (F41.0) zeigt rezidivierende, unvorhersehbare Panikattacken mit intensiven vegetativen Symptomen und kognitiven Begleitsymptomen wie Todes- oder Kontrollverlustangst, die nicht auf eine bestimmte Situation begrenzt sind. Häufig entwickelt sich sekundär eine Agoraphobie aus Angst vor weiteren Attacken in bestimmten Situationen. Differentialdiagnostisch müssen kardiale oder endokrine Ursachen (z.B. Hyperthyreose, Phäochromozytom) bei Erstmanifestation ausgeschlossen werden.",
  "hat_diagramm": true,
  "diagramm_typ": "angstkreislauf"
},
{
  "id": 45,
  "vignette": "Frau Sievers, 42 Jahre, kontrolliert vor dem Verlassen der Wohnung wiederholt, ob Herd und Bügeleisen ausgeschaltet sind, manchmal über eine Stunde lang. Sie weiß, dass die Kontrolle übertrieben ist, kann aber nicht aufhören, da sie sonst unerträgliche Anspannung verspürt. Diese Rituale verzögern täglich erheblich ihren Alltag.",
  "icd": "F4",
  "diagnose_text": "Zwangsstörung, vorwiegend Zwangshandlungen, Kontrollzwang (F42.1)",
  "leitsymptome_richtig": ["Wiederholte, stereotype Kontrollhandlungen", "Erkannte Übertriebenheit (Einsicht erhalten)", "Anspannung bei Unterlassen", "Erhebliche Zeitbeanspruchung im Alltag"],
  "leitsymptome_distraktoren": ["Fehlende Einsicht in die Unsinnigkeit des Verhaltens", "Wahnhafte Begründung der Handlungen", "Handlungen ohne jeden inneren Drang, rein willentlich gewählt"],
  "leitsymptome_erklaerung": {
    "Wiederholte, stereotype Kontrollhandlungen": "Richtig — das wiederholte Kontrollieren von Herd und Bügeleisen ist eine klassische Zwangshandlung.",
    "Erkannte Übertriebenheit (Einsicht erhalten)": "Richtig — sie weiß, dass die Kontrolle übertrieben ist, was die erhaltene Einsicht zeigt.",
    "Anspannung bei Unterlassen": "Richtig — die unerträgliche Anspannung beim Unterlassen treibt den Zwang an.",
    "Erhebliche Zeitbeanspruchung im Alltag": "Richtig — die tägliche Verzögerung um über eine Stunde erfüllt das Zeitkriterium für Krankheitswert.",
    "Fehlende Einsicht in die Unsinnigkeit des Verhaltens": "Falsch — die Einsicht ist explizit erhalten, sie weiß um die Übertriebenheit.",
    "Wahnhafte Begründung der Handlungen": "Falsch — keine wahnhafte Begründung, sondern ein als unsinnig erkannter, aber unwiderstehlicher Zwang.",
    "Handlungen ohne jeden inneren Drang, rein willentlich gewählt": "Falsch — die Handlungen entstehen aus innerem Zwang und Anspannung, nicht aus freier Wahl."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Impulskontrolle"],
  "erklaerung_kurz": "Wiederholte, als übertrieben erkannte Kontrollhandlungen, die bei Unterlassen starke Anspannung auslösen und den Alltag erheblich verzögern, entsprechen einer Zwangsstörung mit Zwangshandlungen.",
  "erklaerung_detail": "Die Zwangsstörung (F42) ist durch wiederkehrende, aufdringliche Gedanken (Zwangsgedanken) und/oder Handlungen (Zwangshandlungen) charakterisiert, die als eigene, aber unsinnige und unwiderstehliche Impulse erlebt werden und zu erheblichem Zeitverlust führen. Hier dominieren Zwangshandlungen (F42.1) in Form von Kontrollritualen. Die erhaltene Einsicht unterscheidet die Zwangsstörung von einer wahnhaften Störung, bei der die Überzeugung nicht als eigene, unsinnige Vorstellung erlebt wird.",
  "hat_diagramm": true,
  "diagramm_typ": "zwangskreislauf"
},
{
  "id": 46,
  "vignette": "Herr Tietz, 30 Jahre, wäscht sich seit Monaten die Hände bis zu fünfzig Mal täglich, da er eine quälende Angst vor Kontamination mit Keimen hat. Die Haut ist bereits wund und gerötet. Er weiß, dass die Angst übertrieben ist, kann den Drang zum Waschen aber nicht unterdrücken, ohne starke innere Anspannung zu erleben.",
  "icd": "F4",
  "diagnose_text": "Zwangsstörung, vorwiegend Zwangshandlungen, Waschzwang (F42.1)",
  "leitsymptome_richtig": ["Kontaminationsangst", "Exzessives Waschverhalten", "Körperliche Folgeschäden durch das Ritual", "Erhaltene Einsicht in die Unsinnigkeit"],
  "leitsymptome_distraktoren": ["Wahnhafte Überzeugung tatsächlicher Vergiftung", "Fehlender innerer Drang zum Waschen", "Vollständiges Fehlen von Leidensdruck"],
  "leitsymptome_erklaerung": {
    "Kontaminationsangst": "Richtig — die quälende Angst vor Keimen ist der typische Zwangsgedanke beim Waschzwang.",
    "Exzessives Waschverhalten": "Richtig — bis zu fünfzig Mal täglich Händewaschen ist eine ausgeprägte Zwangshandlung.",
    "Körperliche Folgeschäden durch das Ritual": "Richtig — die wunde, gerötete Haut zeigt die körperliche Folge des exzessiven Waschens.",
    "Erhaltene Einsicht in die Unsinnigkeit": "Richtig — er weiß, dass die Angst übertrieben ist, was für eine Zwangsstörung statt einer Psychose spricht.",
    "Wahnhafte Überzeugung tatsächlicher Vergiftung": "Falsch — es liegt keine wahnhafte, unkorrigierbare Überzeugung vor, sondern eine als übertrieben erkannte Angst.",
    "Fehlender innerer Drang zum Waschen": "Falsch — gerade der unwiderstehliche innere Drang ist charakteristisch für den Zwang.",
    "Vollständiges Fehlen von Leidensdruck": "Falsch — die starke innere Anspannung beim Unterdrücken zeigt erheblichen Leidensdruck."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Impulskontrolle"],
  "erklaerung_kurz": "Exzessives, durch Kontaminationsangst getriebenes Waschverhalten mit erhaltener Einsicht und körperlichen Folgeschäden entspricht einer Zwangsstörung mit Waschzwang.",
  "erklaerung_detail": "Waschzwänge sind neben Kontrollzwängen die häufigste Form von Zwangshandlungen und beruhen meist auf Kontaminationsängsten. Charakteristisch ist der Teufelskreis aus Zwangsgedanke, steigender Anspannung, ausführender Handlung und kurzfristiger, aber nicht nachhaltiger Erleichterung. Die Abgrenzung zur wahnhaften Störung liegt in der erhaltenen Einsicht; bei vollständigem Fehlen jeder Einsicht in die Unsinnigkeit wäre eine psychotische Störung zu erwägen.",
  "hat_diagramm": true,
  "diagramm_typ": "zwangskreislauf"
},
{
  "id": 47,
  "vignette": "Frau Ulrich, 38 Jahre, wurde vor vier Monaten Opfer eines Raubüberfalls. Seither erlebt sie das Geschehen in quälenden Flashbacks, vermeidet die betroffene Straße komplett und schreckt bei lauten Geräuschen extrem zusammen. Sie schläft schlecht, ist übermäßig wachsam und fühlt sich emotional wie abgestumpft gegenüber ihrer Familie.",
  "icd": "F4",
  "diagnose_text": "Posttraumatische Belastungsstörung (F43.1)",
  "leitsymptome_richtig": ["Intrusionen / Flashbacks", "Vermeidungsverhalten", "Hyperarousal / Schreckhaftigkeit", "Emotionale Abstumpfung"],
  "leitsymptome_distraktoren": ["Symptombeginn ohne jedes traumatische Ereignis", "Vollständige Symptomfreiheit innerhalb weniger Tage", "Gehobene, euphorische Stimmungslage"],
  "leitsymptome_erklaerung": {
    "Intrusionen / Flashbacks": "Richtig — die quälenden Flashbacks sind das Leitsymptom des Wiedererlebens.",
    "Vermeidungsverhalten": "Richtig — das Meiden der Straße zeigt das typische Vermeidungsverhalten.",
    "Hyperarousal / Schreckhaftigkeit": "Richtig — das übermäßige Zusammenschrecken zeigt die vegetative Übererregung.",
    "Emotionale Abstumpfung": "Richtig — das Gefühl der emotionalen Taubheit gegenüber der Familie ist ein typisches Symptom.",
    "Symptombeginn ohne jedes traumatische Ereignis": "Falsch — der Raubüberfall ist das klar benannte traumatische Ereignis.",
    "Vollständige Symptomfreiheit innerhalb weniger Tage": "Falsch — die Symptome bestehen bereits seit vier Monaten.",
    "Gehobene, euphorische Stimmungslage": "Falsch — die Stimmung ist durch Angst und Abstumpfung geprägt, nicht euphorisch."
  },
  "elementarstoerungen": ["Affektivität", "Ich-Erleben", "Denken (inhaltlich)"],
  "erklaerung_kurz": "Intrusionen, Vermeidung, Hyperarousal und emotionale Abstumpfung nach einem belastenden Ereignis über mehrere Monate kennzeichnen die posttraumatische Belastungsstörung.",
  "erklaerung_detail": "Die PTBS (F43.1) entwickelt sich nach einem traumatischen Ereignis außergewöhnlicher Schwere und ist durch die Symptomtrias Intrusionen, Vermeidung und Übererregung charakterisiert, oft begleitet von emotionaler Abstumpfung. Sie kann mit Verzögerung von Wochen bis Monaten nach dem Trauma beginnen und über Jahre persistieren. Abzugrenzen ist die akute Belastungsreaktion, die innerhalb von Stunden auftritt und sich meist binnen Tagen zurückbildet.",
  "hat_diagramm": true,
  "diagramm_typ": "belastung"
},
{
  "id": 48,
  "vignette": "Herr Vetter, 45 Jahre, hat vor wenigen Stunden einen schweren Verkehrsunfall miterlebt, bei dem ein Mitfahrer verletzt wurde. Unmittelbar danach wirkt er wie betäubt, kann sich an Details kaum erinnern, ist desorientiert und zittert stark. Er läuft ziellos umher und reagiert kaum auf Ansprache. Nach einigen Stunden beruhigt er sich allmählich wieder.",
  "icd": "F4",
  "diagnose_text": "Akute Belastungsreaktion (F43.0)",
  "leitsymptome_richtig": ["Symptombeginn innerhalb von Minuten bis Stunden nach Extrembelastung", "Dissoziative Betäubung", "Eingeschränkte Aufmerksamkeit", "Rückbildungstendenz innerhalb von Stunden bis Tagen"],
  "leitsymptome_distraktoren": ["Symptombeginn erst nach Wochen", "Chronischer, über Jahre stabiler Verlauf", "Wahnhafte Fehldeutung des Unfallgeschehens"],
  "leitsymptome_erklaerung": {
    "Symptombeginn innerhalb von Minuten bis Stunden nach Extrembelastung": "Richtig — die Symptome traten unmittelbar nach dem Unfall auf, typisch für die akute Belastungsreaktion.",
    "Dissoziative Betäubung": "Richtig — das Wirken wie betäubt und das ziellose Umherlaufen zeigen eine dissoziative Komponente.",
    "Eingeschränkte Aufmerksamkeit": "Richtig — die Desorientierung und das kaum vorhandene Reagieren auf Ansprache zeigen eine eingeschränkte Aufmerksamkeit.",
    "Rückbildungstendenz innerhalb von Stunden bis Tagen": "Richtig — die allmähliche Beruhigung nach Stunden ist typisch für die akute, selbstlimitierende Belastungsreaktion.",
    "Symptombeginn erst nach Wochen": "Falsch — die Symptome begannen unmittelbar nach dem Ereignis, nicht verzögert.",
    "Chronischer, über Jahre stabiler Verlauf": "Falsch — die akute Belastungsreaktion ist per Definition zeitlich begrenzt und klingt rasch ab.",
    "Wahnhafte Fehldeutung des Unfallgeschehens": "Falsch — keine wahnhafte Symptomatik, sondern eine dissoziative Reaktion auf die akute Belastung."
  },
  "elementarstoerungen": ["Bewusstsein", "Aufmerksamkeit / Konzentration", "Affektivität"],
  "erklaerung_kurz": "Eine unmittelbar nach einem extrem belastenden Ereignis auftretende, dissoziativ geprägte Reaktion, die sich innerhalb von Stunden zurückbildet, entspricht einer akuten Belastungsreaktion.",
  "erklaerung_detail": "Die akute Belastungsreaktion (F43.0) tritt innerhalb von Minuten nach einer außergewöhnlichen Belastung auf und ist durch ein gemischtes, oft wechselndes Bild aus Betäubung, Angst, Ärger oder dissoziativen Symptomen geprägt, das sich typischerweise innerhalb von Stunden bis maximal wenigen Tagen zurückbildet. Hält die Symptomatik länger an oder entwickelt sich verzögert eine vollständige Symptomtrias mit Intrusionen, ist eine PTBS zu erwägen. Eine sofortige psychologische Erste Hilfe ist meist ausreichend, eine spezifische Therapie selten notwendig.",
  "hat_diagramm": true,
  "diagramm_typ": "belastung"
},
{
  "id": 49,
  "vignette": "Frau Weiland, 50 Jahre, hat vor zwei Monaten ihre Anstellung nach 20 Jahren verloren. Seither fühlt sich sie zunehmend bedrückt, grübelt viel über die Zukunft und hat Schwierigkeiten, sich auf die Arbeitssuche zu konzentrieren. Die Symptome sind belastend, erfüllen aber nicht die volle Schwere einer depressiven Episode, und sie kann sich noch um den Haushalt und ihre Kinder kümmern.",
  "icd": "F4",
  "diagnose_text": "Anpassungsstörung mit depressiver Reaktion (F43.21)",
  "leitsymptome_richtig": ["Klar identifizierbarer psychosozialer Auslöser", "Subdepressive Symptomatik unterhalb der Episodenschwelle", "Beginn innerhalb eines Monats nach dem Belastungsereignis", "Erhaltene grundlegende Funktionsfähigkeit"],
  "leitsymptome_distraktoren": ["Vollständig fehlender Bezug zu einem auslösenden Ereignis", "Schwere depressive Episode mit Suizidalität", "Symptombeginn erst nach mehr als einem Jahr ohne erkennbaren Zusammenhang"],
  "leitsymptome_erklaerung": {
    "Klar identifizierbarer psychosozialer Auslöser": "Richtig — der Jobverlust ist der klar benennbare Auslöser der Symptomatik.",
    "Subdepressive Symptomatik unterhalb der Episodenschwelle": "Richtig — die Symptome erfüllen explizit nicht die volle Schwere einer depressiven Episode.",
    "Beginn innerhalb eines Monats nach dem Belastungsereignis": "Richtig — der zeitliche Zusammenhang zum Jobverlust vor zwei Monaten erfüllt das Zeitkriterium.",
    "Erhaltene grundlegende Funktionsfähigkeit": "Richtig — sie kann sich noch um Haushalt und Kinder kümmern, was für die Anpassungsstörung statt einer schweren Episode spricht.",
    "Vollständig fehlender Bezug zu einem auslösenden Ereignis": "Falsch — der Jobverlust ist explizit als Auslöser benannt.",
    "Schwere depressive Episode mit Suizidalität": "Falsch — die Symptomatik erreicht explizit nicht die Schwere einer depressiven Episode, keine Suizidalität beschrieben.",
    "Symptombeginn erst nach mehr als einem Jahr ohne erkennbaren Zusammenhang": "Falsch — der Beginn liegt zeitlich nah am auslösenden Ereignis."
  },
  "elementarstoerungen": ["Affektivität"],
  "erklaerung_kurz": "Eine subdepressive, durch einen klar erkennbaren Auslöser bedingte Reaktion innerhalb eines Monats bei erhaltener Grundfunktion entspricht einer Anpassungsstörung mit depressiver Reaktion.",
  "erklaerung_detail": "Die Anpassungsstörung (F43.2) entsteht als Reaktion auf eine identifizierbare psychosoziale Belastung, deren Symptomatik in Art und Schwere die Diagnosekriterien anderer spezifischer Störungen wie der depressiven Episode nicht voll erfüllt. Sie beginnt innerhalb eines Monats nach dem Ereignis und dauert in der Regel nicht länger als sechs Monate (bei depressiver Reaktion länger möglich). Verstärkt sich die Symptomatik zu einer vollen depressiven Episode, ist die Diagnose entsprechend zu revidieren.",
  "hat_diagramm": false
},
{
  "id": 50,
  "vignette": "Herr Xenakis, 47 Jahre, klagt seit über zwei Jahren über wechselnde körperliche Beschwerden wie Bauchschmerzen, Kopfschmerzen und Herzstolpern, für die trotz wiederholter umfangreicher Untersuchungen keine ausreichende organische Ursache gefunden wird. Er besucht regelmäßig verschiedene Fachärzte, ist überzeugt, ernstlich körperlich krank zu sein, und lässt sich durch Befunde kaum beruhigen.",
  "icd": "F4",
  "diagnose_text": "Somatisierungsstörung (F45.0)",
  "leitsymptome_richtig": ["Multiple, wechselnde körperliche Beschwerden", "Fehlender ausreichender organischer Befund", "Wiederholtes Aufsuchen verschiedener Ärzte", "Anhaltende Krankheitsüberzeugung trotz unauffälliger Befunde"],
  "leitsymptome_distraktoren": ["Einzelnes, klar organisch erklärbares Symptom", "Vollständige Beruhigung nach einmaliger unauffälliger Untersuchung", "Symptomdauer unter zwei Wochen"],
  "leitsymptome_erklaerung": {
    "Multiple, wechselnde körperliche Beschwerden": "Richtig — die wechselnden Beschwerden in verschiedenen Körperbereichen über Jahre sind das Leitsymptom.",
    "Fehlender ausreichender organischer Befund": "Richtig — trotz umfangreicher Untersuchungen findet sich keine hinreichende somatische Erklärung.",
    "Wiederholtes Aufsuchen verschiedener Ärzte": "Richtig — das sogenannte Doctor-Shopping ist typisch für die Somatisierungsstörung.",
    "Anhaltende Krankheitsüberzeugung trotz unauffälliger Befunde": "Richtig — die Überzeugung, krank zu sein, bleibt trotz unauffälliger Befunde bestehen.",
    "Einzelnes, klar organisch erklärbares Symptom": "Falsch — es liegen multiple, wechselnde, organisch nicht hinreichend erklärbare Symptome vor.",
    "Vollständige Beruhigung nach einmaliger unauffälliger Untersuchung": "Falsch — die Beruhigung durch Befunde gelingt explizit kaum.",
    "Symptomdauer unter zwei Wochen": "Falsch — die Symptomatik besteht bereits seit über zwei Jahren."
  },
  "elementarstoerungen": ["Affektivität", "Denken (inhaltlich)"],
  "erklaerung_kurz": "Multiple, über Jahre wechselnde körperliche Beschwerden ohne ausreichenden organischen Befund mit wiederholtem Arztbesuch entsprechen einer Somatisierungsstörung.",
  "erklaerung_detail": "Die Somatisierungsstörung (F45.0) erfordert multiple, wiederholt wechselnde körperliche Symptome über mindestens zwei Jahre ohne hinreichenden somatischen Befund, verbunden mit anhaltendem Such- und Beschwerdeverhalten gegenüber dem Gesundheitssystem. Anders als bei der hypochondrischen Störung steht nicht primär die Angst vor einer bestimmten schweren Krankheit im Vordergrund, sondern die Vielzahl wechselnder Beschwerden selbst. Eine vertrauensvolle hausärztliche Führung und Vermeidung unnötiger Diagnostik sind therapeutisch zentral.",
  "hat_diagramm": true,
  "diagramm_typ": "somatisierung"
},

// ===== F5: Verhaltensauffälligkeiten mit körperlichen Faktoren =====
{
  "id": 51,
  "vignette": "Mia, 17 Jahre, wiegt bei 1,70 m nur 44 kg. Sie zählt akribisch Kalorien, isst nur noch sehr kleine Portionen und meidet jegliche Fette. Trotz deutlichem Untergewicht ist sie überzeugt, zu dick zu sein. Bei ihr ist seit einem Jahr die Periode ausgeblieben.",
  "icd": "F5",
  "diagnose_text": "Anorexia nervosa, restriktiver Typus (F50.0)",
  "leitsymptome_richtig": ["Selbst herbeigeführtes Untergewicht", "Körperschemastörung", "Restriktives Essverhalten", "Amenorrhoe"],
  "leitsymptome_distraktoren": ["Heißhungerattacken mit anschließendem Erbrechen", "Normgewicht ohne Gewichtsverlust", "Fehlendes Interesse am eigenen Körpergewicht"],
  "leitsymptome_erklaerung": {
    "Selbst herbeigeführtes Untergewicht": "Richtig — das Untergewicht resultiert aus aktivem Kalorienzählen und restriktivem Essen.",
    "Körperschemastörung": "Richtig — trotz Untergewicht hält sie sich für zu dick, eine klassische Körperschemastörung.",
    "Restriktives Essverhalten": "Richtig — das Meiden von Fetten und kleine Portionen sind restriktives Essverhalten.",
    "Amenorrhoe": "Richtig — das Ausbleiben der Periode ist eine typische körperliche Folge der Anorexie.",
    "Heißhungerattacken mit anschließendem Erbrechen": "Falsch — das würde für den bulimischen Subtyp sprechen, hier dominiert restriktives Verhalten ohne Essattacken.",
    "Normgewicht ohne Gewichtsverlust": "Falsch — es liegt ein deutliches Untergewicht vor (BMI um 15).",
    "Fehlendes Interesse am eigenen Körpergewicht": "Falsch — im Gegenteil eine übersteigerte gedankliche Beschäftigung mit dem Gewicht."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Selbst herbeigeführtes Untergewicht mit Körperschemastörung und restriktivem Essverhalten ohne Essattacken entspricht der Anorexia nervosa vom restriktiven Typ.",
  "erklaerung_detail": "Die Anorexia nervosa (F50.0) ist durch absichtlich herbeigeführten und aufrechterhaltenen Gewichtsverlust (BMI meist unter 17,5), eine Körperschemastörung und endokrine Folgeerscheinungen wie Amenorrhoe gekennzeichnet. Beim restriktiven Subtyp erfolgt die Gewichtskontrolle vorwiegend über Diät und übermäßige Bewegung, ohne Essanfälle oder Erbrechen, was den Hauptunterschied zum bulimischen Subtyp darstellt. Internistische Komplikationen wie Elektrolytstörungen und Osteoporose müssen mitbehandelt werden.",
  "hat_diagramm": false
},
{
  "id": 52,
  "vignette": "Lena, 21 Jahre, hält tagsüber strenge Diät, verliert aber regelmäßig abends die Kontrolle und isst in kurzer Zeit große Mengen hochkalorischer Lebensmittel. Anschließend führt sie absichtlich Erbrechen herbei, um eine Gewichtszunahme zu verhindern. Ihr Gewicht liegt im unteren Normalbereich, sie ist aber stark mit ihrer Figur beschäftigt.",
  "icd": "F5",
  "diagnose_text": "Anorexia nervosa, bulimischer Typus (F50.0 mit Purging-Verhalten) / Übergangsform",
  "leitsymptome_richtig": ["Strenges Diätverhalten", "Episodische Essanfälle", "Selbstinduziertes Erbrechen", "Ausgeprägte Figurbezogenheit"],
  "leitsymptome_distraktoren": ["Deutliches Übergewicht", "Fehlende Beschäftigung mit Gewicht oder Figur", "Vollständiges Fehlen jeglicher Diätversuche"],
  "leitsymptome_erklaerung": {
    "Strenges Diätverhalten": "Richtig — die tagsüber strenge Diät zeigt die restriktive Komponente.",
    "Episodische Essanfälle": "Richtig — die abendlichen Kontrollverluste mit großen Essensmengen sind klassische Essanfälle.",
    "Selbstinduziertes Erbrechen": "Richtig — das absichtliche Erbrechen zur Gewichtskontrolle ist ein Purging-Verhalten.",
    "Ausgeprägte Figurbezogenheit": "Richtig — die starke Beschäftigung mit der Figur ist zentrales Symptom von Essstörungen.",
    "Deutliches Übergewicht": "Falsch — das Gewicht liegt im unteren Normalbereich, kein Übergewicht.",
    "Fehlende Beschäftigung mit Gewicht oder Figur": "Falsch — sie ist explizit stark mit ihrer Figur beschäftigt.",
    "Vollständiges Fehlen jeglicher Diätversuche": "Falsch — sie hält tagsüber strenge Diät."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Impulskontrolle"],
  "erklaerung_kurz": "Diätverhalten kombiniert mit Essanfällen und kompensatorischem Erbrechen bei Normalgewicht und starker Figurbezogenheit zeigt eine bulimische Symptomatik mit anorektischen Zügen.",
  "erklaerung_detail": "Beim bulimischen Subtyp der Anorexie bzw. der Bulimia nervosa kombinieren sich restriktives Verhalten mit wiederkehrenden Essattacken und kompensatorischem Verhalten wie Erbrechen. Entscheidend für die Abgrenzung zwischen Anorexia nervosa bulimischen Typs und Bulimia nervosa ist primär das Körpergewicht: liegt es im Normalbereich oder leicht darüber, wird Bulimia nervosa (F50.2) kodiert, liegt ausgeprägtes Untergewicht vor, der bulimische Subtyp der Anorexie. Die psychologische Dynamik der Figurfixierung ist bei beiden ähnlich.",
  "hat_diagramm": false
},
{
  "id": 53,
  "vignette": "Frau Yıldız, 26 Jahre, hat seit Jahren wiederkehrende Episoden, in denen sie binnen kurzer Zeit ungewöhnlich große Mengen Essen verzehrt und dabei das Gefühl hat, die Kontrolle zu verlieren. Im Anschluss erbricht sie absichtlich und nimmt Abführmittel, um das Gewicht zu halten. Ihr Gewicht liegt im Normalbereich.",
  "icd": "F5",
  "diagnose_text": "Bulimia nervosa (F50.2)",
  "leitsymptome_richtig": ["Wiederkehrende Essattacken mit Kontrollverlust", "Kompensatorisches Erbrechen", "Missbrauch von Abführmitteln", "Normalgewicht"],
  "leitsymptome_distraktoren": ["Ausgeprägtes Untergewicht", "Vollständiges Fehlen kompensatorischer Maßnahmen", "Einmaliges, nicht wiederkehrendes Ereignis"],
  "leitsymptome_erklaerung": {
    "Wiederkehrende Essattacken mit Kontrollverlust": "Richtig — die wiederkehrenden Episoden mit Kontrollverlust beim Essen sind das Kernsymptom der Bulimie.",
    "Kompensatorisches Erbrechen": "Richtig — das absichtliche Erbrechen nach den Essattacken ist ein klassisches kompensatorisches Verhalten.",
    "Missbrauch von Abführmitteln": "Richtig — die Einnahme von Abführmitteln ist eine weitere kompensatorische Maßnahme.",
    "Normalgewicht": "Richtig — im Gegensatz zur Anorexie liegt das Gewicht bei Bulimie meist im Normalbereich.",
    "Ausgeprägtes Untergewicht": "Falsch — das Gewicht liegt explizit im Normalbereich, kein Untergewicht wie bei der Anorexie.",
    "Vollständiges Fehlen kompensatorischer Maßnahmen": "Falsch — Erbrechen und Abführmittelmissbrauch sind klar beschriebene kompensatorische Maßnahmen.",
    "Einmaliges, nicht wiederkehrendes Ereignis": "Falsch — die Episoden bestehen bereits seit Jahren und sind wiederkehrend."
  },
  "elementarstoerungen": ["Impulskontrolle", "Denken (inhaltlich)"],
  "erklaerung_kurz": "Wiederkehrende Essattacken mit Kontrollverlust und kompensatorischem Erbrechen sowie Abführmittelmissbrauch bei Normalgewicht entsprechen einer Bulimia nervosa.",
  "erklaerung_detail": "Bulimia nervosa (F50.2) ist durch wiederkehrende Essanfälle mit subjektivem Kontrollverlust und nachfolgendem kompensatorischem Verhalten wie Erbrechen, Abführmittelmissbrauch oder exzessivem Sport gekennzeichnet, bei meist normalem Körpergewicht. Die ständige gedankliche Beschäftigung mit Figur und Gewicht ist allen Essstörungen gemeinsam. Körperliche Folgen wie Elektrolytstörungen durch wiederholtes Erbrechen und Laxantienabusus erfordern internistische Mitbehandlung.",
  "hat_diagramm": false
},
{
  "id": 54,
  "vignette": "Herr Zorn, 39 Jahre, isst mehrmals wöchentlich in kurzer Zeit ungewöhnlich große Mengen, oft heimlich und aus Scham allein, bis er sich unangenehm voll fühlt. Anders als früher führt er aber kein Erbrechen herbei und nimmt keine Abführmittel. Er hat in den letzten zwei Jahren deutlich an Gewicht zugenommen und leidet stark unter Schamgefühlen nach den Essattacken.",
  "icd": "F5",
  "diagnose_text": "Binge-Eating-Störung (F50.8)",
  "leitsymptome_richtig": ["Wiederkehrende Essattacken ohne kompensatorisches Verhalten", "Essen bis zum unangenehmen Völlegefühl", "Heimliches Essen aus Scham", "Gewichtszunahme"],
  "leitsymptome_distraktoren": ["Regelmäßiges kompensatorisches Erbrechen nach jeder Episode", "Ausgeprägtes Untergewicht", "Vollständiges Fehlen von Schamgefühlen"],
  "leitsymptome_erklaerung": {
    "Wiederkehrende Essattacken ohne kompensatorisches Verhalten": "Richtig — die Essattacken ohne Erbrechen oder Abführmittel sind das Kernmerkmal der Binge-Eating-Störung.",
    "Essen bis zum unangenehmen Völlegefühl": "Richtig — das Essen bis zur Unannehmlichkeit ist ein typisches Kriterium der Essattacken.",
    "Heimliches Essen aus Scham": "Richtig — das heimliche, schamhafte Essverhalten ist charakteristisch.",
    "Gewichtszunahme": "Richtig — im Gegensatz zur Bulimie führt das Fehlen kompensatorischer Maßnahmen häufig zu Gewichtszunahme.",
    "Regelmäßiges kompensatorisches Erbrechen nach jeder Episode": "Falsch — explizit kein Erbrechen oder Abführmittel, das unterscheidet die Binge-Eating-Störung von der Bulimie.",
    "Ausgeprägtes Untergewicht": "Falsch — es liegt eine Gewichtszunahme vor, kein Untergewicht.",
    "Vollständiges Fehlen von Schamgefühlen": "Falsch — er leidet explizit stark unter Schamgefühlen."
  },
  "elementarstoerungen": ["Impulskontrolle", "Affektivität"],
  "erklaerung_kurz": "Wiederkehrende Essattacken mit Kontrollverlust und Scham, aber ohne kompensatorisches Verhalten und mit Gewichtszunahme, entsprechen einer Binge-Eating-Störung.",
  "erklaerung_detail": "Die Binge-Eating-Störung (F50.8) unterscheidet sich von der Bulimia nervosa durch das Fehlen regelmäßiger kompensatorischer Maßnahmen wie Erbrechen oder Abführmittel, was häufig zu Übergewicht führt. Die Essattacken sind ebenfalls durch Kontrollverlust, schnelles Essen und nachfolgende Scham- und Schuldgefühle gekennzeichnet. Therapeutisch stehen psychotherapeutische Verfahren zur Bearbeitung der emotionalen Essauslöser im Vordergrund, eine reine Diätberatung ist meist unzureichend.",
  "hat_diagramm": false
},
{
  "id": 55,
  "vignette": "Frau Adamski, 44 Jahre, kann seit über drei Monaten fast jede Nacht nur schwer einschlafen und wacht mehrfach auf. Tagsüber fühlt sie sich erschöpft und gereizt, was ihre Arbeitsfähigkeit beeinträchtigt. Eine körperliche oder andere psychische Ursache findet sich trotz Abklärung nicht; sie grübelt abends viel über das nächtliche Schlafproblem selbst.",
  "icd": "F5",
  "diagnose_text": "Nichtorganische Insomnie (F51.0)",
  "leitsymptome_richtig": ["Ein- und Durchschlafstörung über mehrere Monate", "Tagesmüdigkeit mit Funktionsbeeinträchtigung", "Fehlende organische oder andere psychiatrische Ursache", "Gedankliche Fixierung auf den Schlaf"],
  "leitsymptome_distraktoren": ["Exzessive Tagesschläfrigkeit als Hauptsymptom", "Eindeutige zugrunde liegende Schlafapnoe", "Symptomdauer von nur zwei Nächten"],
  "leitsymptome_erklaerung": {
    "Ein- und Durchschlafstörung über mehrere Monate": "Richtig — die seit drei Monaten bestehende Schlafstörung erfüllt das Zeitkriterium für eine nichtorganische Insomnie.",
    "Tagesmüdigkeit mit Funktionsbeeinträchtigung": "Richtig — die Erschöpfung und Gereiztheit mit Beeinträchtigung der Arbeitsfähigkeit zeigen die klinische Relevanz.",
    "Fehlende organische oder andere psychiatrische Ursache": "Richtig — eine organische oder andere psychische Ursache wurde ausgeschlossen.",
    "Gedankliche Fixierung auf den Schlaf": "Richtig — das abendliche Grübeln über das Schlafproblem selbst verstärkt typischerweise die Insomnie.",
    "Exzessive Tagesschläfrigkeit als Hauptsymptom": "Falsch — im Vordergrund steht die Schlaflosigkeit, nicht übermäßige Schläfrigkeit, das wäre Hypersomnie.",
    "Eindeutige zugrunde liegende Schlafapnoe": "Falsch — eine organische Ursache wurde explizit ausgeschlossen.",
    "Symptomdauer von nur zwei Nächten": "Falsch — die Störung besteht bereits seit über drei Monaten."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Affektivität"],
  "erklaerung_kurz": "Eine über Monate bestehende Ein- und Durchschlafstörung mit Tagesbeeinträchtigung ohne organische Ursache entspricht einer nichtorganischen Insomnie.",
  "erklaerung_detail": "Die nichtorganische Insomnie (F51.0) erfordert Ein- oder Durchschlafstörungen mindestens dreimal pro Woche über mindestens einen Monat mit deutlichem Leidensdruck oder Beeinträchtigung der Tagesbefindlichkeit, ohne dass eine organische oder andere primäre psychische Erkrankung die Schlafstörung ausreichend erklärt. Häufig entsteht ein Teufelskreis aus Schlaferwartungsangst und gedanklicher Fixierung, der die Insomnie aufrechterhält. Eine Depression oder Angststörung als primäre Ursache muss sorgfältig ausgeschlossen werden.",
  "hat_diagramm": false
},
{
  "id": 56,
  "vignette": "Herr Bartels, 35 Jahre, schläft nachts ausreichend lange, fühlt sich aber tagsüber trotzdem ständig übermäßig schläfrig und schläft unwillentlich auch in unpassenden Situationen wie Besprechungen ein. Eine organische Ursache wie Schlafapnoe wurde ausgeschlossen. Er berichtet von erheblichem Leidensdruck durch die Schläfrigkeit im Alltag.",
  "icd": "F5",
  "diagnose_text": "Nichtorganische Hypersomnie (F51.1)",
  "leitsymptome_richtig": ["Exzessive Tagesschläfrigkeit trotz ausreichendem Nachtschlaf", "Unwillkürliches Einschlafen in unpassenden Situationen", "Fehlende organische Ursache", "Beeinträchtigung im Alltag"],
  "leitsymptome_distraktoren": ["Ausgeprägte nächtliche Schlaflosigkeit als Hauptsymptom", "Eindeutige Schlafapnoe als Ursache", "Vollständiges Fehlen jeder Beeinträchtigung"],
  "leitsymptome_erklaerung": {
    "Exzessive Tagesschläfrigkeit trotz ausreichendem Nachtschlaf": "Richtig — trotz ausreichendem Nachtschlaf besteht eine übermäßige Tagesschläfrigkeit, das Kernsymptom der Hypersomnie.",
    "Unwillkürliches Einschlafen in unpassenden Situationen": "Richtig — das Einschlafen in Besprechungen zeigt die Schwere der Schläfrigkeit.",
    "Fehlende organische Ursache": "Richtig — eine Schlafapnoe oder andere organische Ursache wurde explizit ausgeschlossen.",
    "Beeinträchtigung im Alltag": "Richtig — der erhebliche Leidensdruck zeigt die klinische Relevanz.",
    "Ausgeprägte nächtliche Schlaflosigkeit als Hauptsymptom": "Falsch — der Nachtschlaf ist ausreichend lang, das Problem liegt in der Tagesschläfrigkeit.",
    "Eindeutige Schlafapnoe als Ursache": "Falsch — eine organische Ursache wurde explizit ausgeschlossen.",
    "Vollständiges Fehlen jeder Beeinträchtigung": "Falsch — ein erheblicher Leidensdruck ist beschrieben."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Exzessive Tagesschläfrigkeit trotz ausreichendem Nachtschlaf ohne organische Ursache und mit Alltagsbeeinträchtigung entspricht einer nichtorganischen Hypersomnie.",
  "erklaerung_detail": "Die nichtorganische Hypersomnie (F51.1) ist durch übermäßige Tagesschläfrigkeit oder Schlafanfälle gekennzeichnet, die nicht durch eine unzureichende Schlafmenge erklärt werden, verbunden mit deutlichem Leidensdruck. Organische Ursachen wie Narkolepsie oder Schlafapnoe-Syndrom müssen sorgfältig ausgeschlossen werden, da diese eine eigene fachspezifische Behandlung erfordern. Auch eine zugrunde liegende Depression kann sich primär als Hypersomnie äußern und sollte mitbedacht werden.",
  "hat_diagramm": false
},
{
  "id": 57,
  "vignette": "Tom, 6 Jahre, schreckt nachts etwa eine Stunde nach dem Einschlafen plötzlich mit lautem Schreien auf, wirkt panisch, schwitzt stark und reagiert nicht auf Trost durch die Eltern. Am nächsten Morgen kann er sich an nichts erinnern. Solche Episoden treten seit einigen Monaten unregelmäßig auf, der Junge ist tagsüber unauffällig.",
  "icd": "F5",
  "diagnose_text": "Pavor nocturnus (F51.4)",
  "leitsymptome_richtig": ["Episoden im ersten Drittel der Nacht", "Panikartiges Schreien mit vegetativen Symptomen", "Fehlende Erinnerung am nächsten Morgen", "Fehlende Erweckbarkeit während der Episode"],
  "leitsymptome_distraktoren": ["Detaillierte Erinnerung an einen Albtraum", "Auftreten ausschließlich im REM-Schlaf gegen Morgen", "Tagesauffälligkeiten mit Konzentrationsstörung"],
  "leitsymptome_erklaerung": {
    "Episoden im ersten Drittel der Nacht": "Richtig — Pavor nocturnus tritt typischerweise aus dem Tiefschlaf im ersten Drittel der Nacht auf.",
    "Panikartiges Schreien mit vegetativen Symptomen": "Richtig — das laute Schreien mit starkem Schwitzen sind klassische Pavor-nocturnus-Symptome.",
    "Fehlende Erinnerung am nächsten Morgen": "Richtig — die Amnesie für die Episode unterscheidet den Pavor nocturnus vom Albtraum.",
    "Fehlende Erweckbarkeit während der Episode": "Richtig — das Nicht-Reagieren auf Trost zeigt die fehlende vollständige Erweckbarkeit aus dem Tiefschlaf.",
    "Detaillierte Erinnerung an einen Albtraum": "Falsch — beim Pavor nocturnus fehlt die Erinnerung, anders als beim Albtraum, der gut erinnert wird.",
    "Auftreten ausschließlich im REM-Schlaf gegen Morgen": "Falsch — Pavor nocturnus tritt aus dem Tiefschlaf (Non-REM) im ersten Nachtdrittel auf, nicht im REM-Schlaf gegen Morgen.",
    "Tagesauffälligkeiten mit Konzentrationsstörung": "Falsch — der Junge ist tagsüber explizit unauffällig."
  },
  "elementarstoerungen": ["Bewusstsein"],
  "erklaerung_kurz": "Panikartiges nächtliches Schreien mit vegetativen Symptomen aus dem Tiefschlaf, ohne Erinnerung und ohne Erweckbarkeit, entspricht einem Pavor nocturnus.",
  "erklaerung_detail": "Pavor nocturnus (F51.4) ist eine Aufwachstörung aus dem Tiefschlaf, die vor allem im Kindesalter auftritt und durch abrupte, panikartige Episoden mit vegetativen Symptomen, fehlender Erweckbarkeit während der Episode und vollständiger Amnesie danach gekennzeichnet ist. Die Abgrenzung zum Albtraum erfolgt über Zeitpunkt (Tiefschlaf vs. REM-Schlaf gegen Morgen), Erinnerung (fehlend vs. lebhaft vorhanden) und Erweckbarkeit. Die Prognose ist meist gut, die Episoden verschwinden häufig spontan mit zunehmendem Alter.",
  "hat_diagramm": false
},
{
  "id": 58,
  "vignette": "Herr Conradi, 30 Jahre, steht laut Mitbewohnerin gelegentlich nachts auf, läuft mit offenen, aber leer wirkenden Augen durch die Wohnung und räumt wahllos Gegenstände um, ohne jemals vollständig zu erwachen. Am nächsten Morgen erinnert er sich an nichts davon. Die Episoden treten unregelmäßig seit der Kindheit auf und nehmen unter Stress zu.",
  "icd": "F5",
  "diagnose_text": "Schlafwandeln / Somnambulismus (F51.3)",
  "leitsymptome_richtig": ["Umherlaufen während des Tiefschlafs", "Fehlende vollständige Bewusstseinslage während der Episode", "Amnesie für das Geschehen", "Zunahme der Episoden unter Stress"],
  "leitsymptome_distraktoren": ["Vollständige Erinnerung an das nächtliche Geschehen", "Bewusstes, zielgerichtetes Handeln mit voller Orientierung", "Erstmaliges Auftreten erst im hohen Erwachsenenalter ohne Vorgeschichte"],
  "leitsymptome_erklaerung": {
    "Umherlaufen während des Tiefschlafs": "Richtig — das Umherlaufen mit leerem Blick ist das Leitsymptom des Schlafwandelns aus dem Tiefschlaf.",
    "Fehlende vollständige Bewusstseinslage während der Episode": "Richtig — der Patient ist während der Episode nicht vollständig wach oder bewusst.",
    "Amnesie für das Geschehen": "Richtig — die fehlende Erinnerung am Morgen ist typisch für den Somnambulismus.",
    "Zunahme der Episoden unter Stress": "Richtig — Stress ist ein bekannter verstärkender Faktor für Schlafwandelepisoden.",
    "Vollständige Erinnerung an das nächtliche Geschehen": "Falsch — die Amnesie ist gerade charakteristisch für das Schlafwandeln.",
    "Bewusstes, zielgerichtetes Handeln mit voller Orientierung": "Falsch — das Handeln erfolgt unbewusst und unvollständig orientiert, mit leerem Blick.",
    "Erstmaliges Auftreten erst im hohen Erwachsenenalter ohne Vorgeschichte": "Falsch — die Episoden bestehen bereits seit der Kindheit."
  },
  "elementarstoerungen": ["Bewusstsein"],
  "erklaerung_kurz": "Unbewusstes Umherlaufen aus dem Tiefschlaf mit anschließender Amnesie, das seit der Kindheit besteht und unter Stress zunimmt, entspricht dem Schlafwandeln.",
  "erklaerung_detail": "Schlafwandeln (F51.3) ist wie der Pavor nocturnus eine Tiefschlaf-Aufwachstörung, bei der komplexe motorische Handlungen bei eingeschränktem Bewusstsein ausgeführt werden, ohne dass die Betroffenen sich später erinnern. Beide Störungen teilen eine genetische Veranlagung und treten oft kombiniert in derselben Familie auf. Wichtig ist die Sicherung der Umgebung, da im Schlafwandelzustand Verletzungsgefahr besteht; eine psychiatrische Grunderkrankung muss nicht vorliegen.",
  "hat_diagramm": false
},
{
  "id": 59,
  "vignette": "Frau Diel, 27 Jahre, arbeitet seit zwei Jahren im Wechselschichtdienst. Sie kann an arbeitsfreien Tagen kaum zur gewohnten Zeit schlafen, fühlt sich während der Arbeitsnächte extrem schläfrig und insgesamt chronisch übermüdet. Ihr Schlaf-Wach-Rhythmus passt nicht mehr zu den sozialen Anforderungen ihres Alltags, was sie erheblich belastet.",
  "icd": "F5",
  "diagnose_text": "Nichtorganische Störung des Schlaf-Wach-Rhythmus (F51.2)",
  "leitsymptome_richtig": ["Diskrepanz zwischen individuellem Schlafmuster und sozialen Anforderungen", "Chronische Übermüdung", "Schläfrigkeit während gewünschter Wachphasen", "Erheblicher Leidensdruck"],
  "leitsymptome_distraktoren": ["Vollständig synchroner, unauffälliger Schlaf-Wach-Rhythmus", "Eindeutige organische Ursache wie eine neurologische Erkrankung", "Fehlender Bezug zu äußeren Zeitgebern wie Schichtarbeit"],
  "leitsymptome_erklaerung": {
    "Diskrepanz zwischen individuellem Schlafmuster und sozialen Anforderungen": "Richtig — der Schlaf-Wach-Rhythmus passt nicht mehr zu den sozialen und beruflichen Anforderungen, das Kernmerkmal dieser Störung.",
    "Chronische Übermüdung": "Richtig — die anhaltende Übermüdung ist Folge des gestörten Rhythmus.",
    "Schläfrigkeit während gewünschter Wachphasen": "Richtig — die extreme Schläfrigkeit während der Arbeitsnächte zeigt die Fehlanpassung des Rhythmus.",
    "Erheblicher Leidensdruck": "Richtig — die Belastung durch die Diskrepanz erfüllt das Kriterium für Krankheitswert.",
    "Vollständig synchroner, unauffälliger Schlaf-Wach-Rhythmus": "Falsch — gerade die Diskrepanz zum geforderten Rhythmus ist das Problem.",
    "Eindeutige organische Ursache wie eine neurologische Erkrankung": "Falsch — die Störung ist durch den Schichtdienst bedingt, keine eigenständige neurologische Erkrankung beschrieben.",
    "Fehlender Bezug zu äußeren Zeitgebern wie Schichtarbeit": "Falsch — der Wechselschichtdienst ist explizit der auslösende äußere Zeitgeber."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Eine durch Schichtarbeit bedingte, belastende Diskrepanz zwischen individuellem Schlafmuster und sozialen Anforderungen entspricht einer nichtorganischen Schlaf-Wach-Rhythmusstörung.",
  "erklaerung_detail": "Die Störung des Schlaf-Wach-Rhythmus (F51.2) entsteht durch eine Diskrepanz zwischen dem individuellen Schlaf-Wach-Muster und den von der Umgebung geforderten Zeiten, häufig bedingt durch Schichtarbeit oder Zeitzonenwechsel, und führt zu Insomnie- und Hypersomniesymptomen im falschen Zeitfenster. Die Abgrenzung zur primären Insomnie liegt im klaren äußeren Auslöser und dem grundsätzlich intakten Schlafvermögen zur 'richtigen', individuell passenden Zeit. Eine Anpassung der Arbeitszeiten oder Lichttherapie können hilfreich sein.",
  "hat_diagramm": false
},
{
  "id": 60,
  "vignette": "Frau Erben, 19 Jahre, zeigt ein deutlich gestörtes Essverhalten mit restriktiven Phasen und gelegentlichen Essattacken, erfüllt aber weder vollständig die Kriterien einer Anorexie noch einer Bulimie, etwa weil ihr Gewicht im Normalbereich liegt und die Episoden zu selten auftreten. Trotzdem ist sie stark belastet und ihr Alltag wird zunehmend vom Essverhalten bestimmt.",
  "icd": "F5",
  "diagnose_text": "Atypische Essstörung (F50.9 / EDNOS-artiges Bild)",
  "leitsymptome_richtig": ["Gemischtes restriktives und impulsives Essverhalten", "Unvollständige Erfüllung der Kriterien einzelner Essstörungen", "Normalgewicht", "Erheblicher subjektiver Leidensdruck"],
  "leitsymptome_distraktoren": ["Vollständige Erfüllung aller Anorexie-Kriterien inklusive Untergewicht", "Vollständiges Fehlen jeglicher Beschäftigung mit Essen oder Figur", "Episoden, die seit Jahrzehnten ohne jede Veränderung bestehen"],
  "leitsymptome_erklaerung": {
    "Gemischtes restriktives und impulsives Essverhalten": "Richtig — die Kombination aus restriktiven Phasen und Essattacken zeigt ein gemischtes Bild.",
    "Unvollständige Erfüllung der Kriterien einzelner Essstörungen": "Richtig — weder Anorexie- noch Bulimie-Kriterien werden vollständig erfüllt.",
    "Normalgewicht": "Richtig — das Gewicht im Normalbereich grenzt von der Anorexie ab.",
    "Erheblicher subjektiver Leidensdruck": "Richtig — trotz unvollständiger Kriterien besteht erheblicher Leidensdruck und Krankheitswert.",
    "Vollständige Erfüllung aller Anorexie-Kriterien inklusive Untergewicht": "Falsch — explizit liegt kein Untergewicht und keine vollständige Kriterienerfüllung vor.",
    "Vollständiges Fehlen jeglicher Beschäftigung mit Essen oder Figur": "Falsch — das gestörte Essverhalten bestimmt zunehmend den Alltag.",
    "Episoden, die seit Jahrzehnten ohne jede Veränderung bestehen": "Falsch — keine derart lange, unveränderte Anamnese beschrieben."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Impulskontrolle"],
  "erklaerung_kurz": "Ein gestörtes Essverhalten mit restriktiven und impulsiven Anteilen, das die vollen Kriterien von Anorexie oder Bulimie nicht erfüllt, aber erheblichen Leidensdruck verursacht, wird als atypische Essstörung kodiert.",
  "erklaerung_detail": "Atypische oder nicht näher bezeichnete Essstörungen (F50.9) werden kodiert, wenn klinisch relevante Symptome eines gestörten Essverhaltens vorliegen, die jedoch nicht alle Kriterien einer spezifischen Diagnose wie Anorexia oder Bulimia nervosa erfüllen, etwa wegen zu geringer Frequenz der Episoden oder grenzwertigem Gewicht. Diese Kategorie ist in der klinischen Praxis häufig, da viele Patientinnen und Patienten Mischbilder zeigen. Der Leidensdruck und die Beeinträchtigung sind dennoch ernst zu nehmen und behandlungsbedürftig.",
  "hat_diagramm": false
},

// ===== F6: Persönlichkeits- und Verhaltensstörungen =====
{
  "id": 61,
  "vignette": "Frau Falkner, 25 Jahre, erlebt seit der Jugend extreme Stimmungsschwankungen, intensive aber instabile Beziehungen und eine chronische Unsicherheit über ihre eigene Identität. Bei drohendem Verlassenwerden reagiert sie mit Panik und hat wiederholt sich selbst verletzt, um inneren Spannungszustand zu regulieren. Ihr Selbstbild wechselt stark je nach Tagesform.",
  "icd": "F6",
  "diagnose_text": "Emotional instabile Persönlichkeitsstörung, Borderline-Typ (F60.31)",
  "leitsymptome_richtig": ["Instabile Affektregulation", "Instabile, intensive Beziehungen", "Identitätsstörung", "Selbstverletzendes Verhalten zur Spannungsregulation"],
  "leitsymptome_distraktoren": ["Stabile, lebenslang gleichbleibende Selbstwahrnehmung", "Vollständiges Desinteresse an zwischenmenschlichen Beziehungen", "Symptombeginn erst nach dem 50. Lebensjahr"],
  "leitsymptome_erklaerung": {
    "Instabile Affektregulation": "Richtig — die extremen Stimmungsschwankungen zeigen die affektive Instabilität.",
    "Instabile, intensive Beziehungen": "Richtig — das Muster intensiver, aber instabiler Beziehungen ist ein Kernkriterium der Borderline-Störung.",
    "Identitätsstörung": "Richtig — die chronische Unsicherheit über das Selbstbild ist ein klassisches Borderline-Symptom.",
    "Selbstverletzendes Verhalten zur Spannungsregulation": "Richtig — Selbstverletzung als Spannungsregulation ist typisch für die Borderline-Persönlichkeitsstörung.",
    "Stabile, lebenslang gleichbleibende Selbstwahrnehmung": "Falsch — das Selbstbild ist explizit instabil und wechselt stark.",
    "Vollständiges Desinteresse an zwischenmenschlichen Beziehungen": "Falsch — im Gegenteil sucht sie intensive Beziehungen, fürchtet aber das Verlassenwerden.",
    "Symptombeginn erst nach dem 50. Lebensjahr": "Falsch — Persönlichkeitsstörungen beginnen per Definition spätestens im jungen Erwachsenenalter, hier seit der Jugend."
  },
  "elementarstoerungen": ["Affektivität", "Ich-Erleben", "Impulskontrolle"],
  "erklaerung_kurz": "Affektive Instabilität, instabile Beziehungen, Identitätsstörung und selbstverletzendes Verhalten seit der Jugend kennzeichnen die emotional instabile Persönlichkeitsstörung vom Borderline-Typ.",
  "erklaerung_detail": "Die emotional instabile Persönlichkeitsstörung vom Borderline-Typ (F60.31) ist durch ein durchgängiges Muster von Instabilität in Affekt, Beziehungen und Selbstbild gekennzeichnet, oft begleitet von impulsivem, selbstschädigendem Verhalten und chronischen Leeregefühlen. Im Gegensatz zum impulsiven Typ steht hier die Identitätsstörung und Beziehungsinstabilität stärker im Vordergrund. Differentialdiagnostisch ist eine bipolare Störung abzugrenzen, bei der die Stimmungswechsel episodischer und weniger reaktiv auf zwischenmenschliche Auslöser sind.",
  "hat_diagramm": false
},
{
  "id": 62,
  "vignette": "Herr Gärtner, 33 Jahre, reagiert seit Jahren bei geringsten Provokationen mit unkontrollierten Wutausbrüchen, die er hinterher bereut, aber nicht verhindern kann. Zwischen den Ausbrüchen ist er meist umgänglich, hat aber Schwierigkeiten, Kritik auszuhalten, ohne explosiv zu reagieren. Eine ausgeprägte Beziehungs- oder Identitätsproblematik wie bei anderen Patienten besteht bei ihm nicht.",
  "icd": "F6",
  "diagnose_text": "Emotional instabile Persönlichkeitsstörung, impulsiver Typ (F60.30)",
  "leitsymptome_richtig": ["Mangelnde Impulskontrolle", "Unverhältnismäßige Wutausbrüche", "Geringe Frustrationstoleranz", "Fehlen ausgeprägter Identitätsstörung"],
  "leitsymptome_distraktoren": ["Ausgeprägte, chronische Identitätsunsicherheit als Leitsymptom", "Vollständig fehlende Impulsivität", "Wahnhafte Verkennung der Provokationen"],
  "leitsymptome_erklaerung": {
    "Mangelnde Impulskontrolle": "Richtig — die unkontrollierten Wutausbrüche zeigen die zentrale Impulskontrollstörung.",
    "Unverhältnismäßige Wutausbrüche": "Richtig — die Ausbrüche bei geringster Provokation sind unverhältnismäßig zum Anlass.",
    "Geringe Frustrationstoleranz": "Richtig — die Schwierigkeit, Kritik auszuhalten, zeigt eine niedrige Frustrationstoleranz.",
    "Fehlen ausgeprägter Identitätsstörung": "Richtig — im Gegensatz zum Borderline-Typ fehlt hier eine ausgeprägte Identitäts- oder Beziehungsproblematik.",
    "Ausgeprägte, chronische Identitätsunsicherheit als Leitsymptom": "Falsch — das ist eher typisch für den Borderline-Typ, hier explizit nicht vorhanden.",
    "Vollständig fehlende Impulsivität": "Falsch — die mangelnde Impulskontrolle ist gerade das Leitsymptom.",
    "Wahnhafte Verkennung der Provokationen": "Falsch — keine wahnhafte Fehlwahrnehmung, sondern eine überschießende emotionale Reaktion."
  },
  "elementarstoerungen": ["Impulskontrolle", "Affektivität"],
  "erklaerung_kurz": "Wiederkehrende, unverhältnismäßige Wutausbrüche bei geringer Frustrationstoleranz ohne ausgeprägte Identitätsstörung entsprechen dem impulsiven Typ der emotional instabilen Persönlichkeitsstörung.",
  "erklaerung_detail": "Der impulsive Typ der emotional instabilen Persönlichkeitsstörung (F60.30) zeigt vor allem emotionale Instabilität und mangelnde Impulskontrolle mit explosiven Wutausbrüchen, ohne die ausgeprägte Identitäts- und Beziehungsstörung, die den Borderline-Typ charakterisiert. Die Abgrenzung zur dissozialen Persönlichkeitsstörung liegt darin, dass hier kein durchgängiges Muster von Normverstoß oder mangelndem Schuldbewusstsein vorliegt, sondern primär eine affektive Impulskontrollstörung.",
  "hat_diagramm": false
},
{
  "id": 63,
  "vignette": "Herr Holm, 36 Jahre, hat seit der Jugend wiederholt Regeln und Gesetze missachtet, mehrfach andere belogen und ausgenutzt, ohne dabei Reue zu zeigen. Konflikte löst er teils mit Aggression, ohne Verantwortung für die Folgen seines Handelns zu übernehmen. Mitgefühl für die durch sein Verhalten Geschädigten zeigt er nicht.",
  "icd": "F6",
  "diagnose_text": "Dissoziale Persönlichkeitsstörung (F60.2)",
  "leitsymptome_richtig": ["Missachtung sozialer Normen", "Fehlendes Schuldbewusstsein", "Mangelnde Empathie für Geschädigte", "Neigung zu aggressivem Verhalten"],
  "leitsymptome_distraktoren": ["Ausgeprägtes Schuld- und Verantwortungsbewusstsein", "Symptombeginn erst im hohen Erwachsenenalter", "Übermäßige Anpassung an soziale Normen"],
  "leitsymptome_erklaerung": {
    "Missachtung sozialer Normen": "Richtig — die wiederholte Missachtung von Regeln und Gesetzen ist das Kernmerkmal der dissozialen Persönlichkeitsstörung.",
    "Fehlendes Schuldbewusstsein": "Richtig — das Fehlen von Reue trotz Lügen und Ausnutzen anderer zeigt das mangelnde Schuldbewusstsein.",
    "Mangelnde Empathie für Geschädigte": "Richtig — das fehlende Mitgefühl für die Geschädigten ist typisch für diese Störung.",
    "Neigung zu aggressivem Verhalten": "Richtig — die Konfliktlösung mit Aggression zeigt die geringe Impulskontrolle und Normverletzung.",
    "Ausgeprägtes Schuld- und Verantwortungsbewusstsein": "Falsch — er übernimmt explizit keine Verantwortung und zeigt keine Reue.",
    "Symptombeginn erst im hohen Erwachsenenalter": "Falsch — die Auffälligkeiten bestehen bereits seit der Jugend.",
    "Übermäßige Anpassung an soziale Normen": "Falsch — im Gegenteil eine durchgängige Missachtung sozialer Normen."
  },
  "elementarstoerungen": ["Sozialverhalten", "Affektivität", "Impulskontrolle"],
  "erklaerung_kurz": "Seit der Jugend bestehende Missachtung sozialer Normen, fehlendes Schuldbewusstsein und mangelnde Empathie entsprechen einer dissozialen Persönlichkeitsstörung.",
  "erklaerung_detail": "Die dissoziale Persönlichkeitsstörung (F60.2) ist durch ein andauerndes Muster der Missachtung und Verletzung der Rechte anderer charakterisiert, mit geringer Frustrationstoleranz, Aggressionsneigung und fehlendem Schuldbewusstsein, das spätestens im Jugendalter beginnt. Sie überlappt klinisch mit dem Konzept der Psychopathie, wobei letzteres zusätzlich oberflächlichen Charme und Manipulationsfähigkeit betont. Eine Störung des Sozialverhaltens im Kindesalter geht häufig voraus.",
  "hat_diagramm": false
},
{
  "id": 64,
  "vignette": "Frau Iversen, 41 Jahre, ist überzeugt von ihrer außergewöhnlichen Begabung und erwartet ständige Bewunderung von ihrem Umfeld. Kritik erträgt sie kaum, reagiert dann gekränkt oder abwertend gegenüber der kritisierenden Person. Sie nutzt Kollegen gezielt aus, um eigene Ziele zu erreichen, und zeigt wenig Interesse an deren Bedürfnissen.",
  "icd": "F6",
  "diagnose_text": "Narzisstische Persönlichkeitsstörung (F60.8)",
  "leitsymptome_richtig": ["Grandiositätsgefühl", "Übermäßiges Bedürfnis nach Bewunderung", "Mangelnde Empathie", "Ausnutzen anderer für eigene Ziele"],
  "leitsymptome_distraktoren": ["Ausgeprägtes Bedürfnis nach sozialem Rückzug", "Übermäßige Selbstzweifel ohne jedes Geltungsbedürfnis", "Fehlende Reaktion auf Kritik"],
  "leitsymptome_erklaerung": {
    "Grandiositätsgefühl": "Richtig — die Überzeugung außergewöhnlicher Begabung ist ein Grandiositätsgefühl.",
    "Übermäßiges Bedürfnis nach Bewunderung": "Richtig — die Erwartung ständiger Bewunderung ist ein Kernkriterium der narzisstischen Persönlichkeitsstörung.",
    "Mangelnde Empathie": "Richtig — das geringe Interesse an den Bedürfnissen anderer zeigt die mangelnde Empathie.",
    "Ausnutzen anderer für eigene Ziele": "Richtig — das gezielte Ausnutzen von Kollegen ist ein typisches Verhaltensmuster.",
    "Ausgeprägtes Bedürfnis nach sozialem Rückzug": "Falsch — sie sucht aktiv Bewunderung im sozialen Umfeld, kein Rückzug.",
    "Übermäßige Selbstzweifel ohne jedes Geltungsbedürfnis": "Falsch — im Gegenteil ein übersteigertes Selbstwertgefühl ohne Selbstzweifel.",
    "Fehlende Reaktion auf Kritik": "Falsch — sie reagiert deutlich gekränkt und abwertend auf Kritik, keine fehlende Reaktion."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Grandiositätsgefühl, übersteigertes Bewunderungsbedürfnis, mangelnde Empathie und Ausnutzen anderer entsprechen einer narzisstischen Persönlichkeitsstörung.",
  "erklaerung_detail": "Die narzisstische Persönlichkeitsstörung (F60.8, in ICD-10 nicht eigens kodiert, aber klinisch etabliert) zeigt ein durchgängiges Muster von Grandiosität, Bewunderungsbedürfnis und mangelnder Empathie, oft mit einer fragilen Selbstwertregulation, die hinter der Fassade von Überlegenheit verborgen liegt. Kränkbarkeit bei Kritik ('narzisstische Kränkung') ist ein wichtiger differentialdiagnostischer Hinweis. Abzugrenzen ist eine manische Episode, bei der Größenideen episodisch und mit weiteren manischen Symptomen wie vermindertem Schlafbedürfnis auftreten.",
  "hat_diagramm": false
},
{
  "id": 65,
  "vignette": "Herr Jakobs, 52 Jahre, misstraut seit Jahren beinahe jedem in seinem Umfeld, vermutet hinter freundlichen Gesten oft versteckte Hintergedanken und trägt Konflikte mit Kollegen nachtragend über Jahre mit sich. Er empfindet harmlose Bemerkungen häufig als persönlichen Angriff und reagiert dann gekränkt und abwehrend. Einen eigentlichen Wahn zeigt er nicht.",
  "icd": "F6",
  "diagnose_text": "Paranoide Persönlichkeitsstörung (F60.0)",
  "leitsymptome_richtig": ["Generalisiertes Misstrauen", "Fehlinterpretation neutraler Handlungen als feindlich", "Nachtragende Haltung", "Fehlen eines eigentlichen Wahns"],
  "leitsymptome_distraktoren": ["Unkorrigierbarer, systematisierter Verfolgungswahn", "Vollständiges Vertrauen in nahe Bezugspersonen", "Akuter Beginn innerhalb weniger Tage"],
  "leitsymptome_erklaerung": {
    "Generalisiertes Misstrauen": "Richtig — das durchgängige Misstrauen gegenüber fast jedem ist das Kernmerkmal der paranoiden Persönlichkeitsstörung.",
    "Fehlinterpretation neutraler Handlungen als feindlich": "Richtig — das Deuten harmloser Bemerkungen als Angriff zeigt diese typische Fehlinterpretation.",
    "Nachtragende Haltung": "Richtig — das jahrelange Nachtragen von Konflikten ist ein charakteristisches Merkmal.",
    "Fehlen eines eigentlichen Wahns": "Richtig — im Unterschied zur wahnhaften Störung liegt kein eigentlicher, fixierter Wahn vor, sondern eine Charakterhaltung.",
    "Unkorrigierbarer, systematisierter Verfolgungswahn": "Falsch — explizit kein eigentlicher Wahn, sondern ein durchgängiges Misstrauen als Persönlichkeitszug.",
    "Vollständiges Vertrauen in nahe Bezugspersonen": "Falsch — das Misstrauen betrifft praktisch jeden im Umfeld.",
    "Akuter Beginn innerhalb weniger Tage": "Falsch — die Auffälligkeiten bestehen bereits seit Jahren als überdauerndes Muster."
  },
  "elementarstoerungen": ["Denken (inhaltlich)", "Affektivität"],
  "erklaerung_kurz": "Generalisiertes, lebenslang bestehendes Misstrauen mit Fehlinterpretation neutraler Handlungen als feindlich, aber ohne eigentlichen Wahn, entspricht einer paranoiden Persönlichkeitsstörung.",
  "erklaerung_detail": "Die paranoide Persönlichkeitsstörung (F60.0) zeigt ein überdauerndes Muster von Misstrauen und Argwohn gegenüber anderen, ohne dass die Kriterien einer wahnhaften Störung oder Schizophrenie erfüllt sind. Die Überzeugungen sind weniger fixiert und bizarr als ein eigentlicher Wahn und treten als Charakterzug seit dem frühen Erwachsenenalter auf. Die Abgrenzung zur anhaltenden wahnhaften Störung liegt im Fehlen eines klar abgrenzbaren, systematisierten Wahninhalts.",
  "hat_diagramm": false
},
{
  "id": 66,
  "vignette": "Herr Krieger, 38 Jahre, hat zeitlebens kaum Interesse an engen sozialen Beziehungen gezeigt und bevorzugt eindeutig einzelgängerische Aktivitäten. Er wirkt emotional distanziert, reagiert auf Lob wie Kritik kaum merklich und hat nie ein starkes Bedürfnis nach engen Freundschaften oder einer Partnerschaft verspürt. Sozialer Rückzug bereitet ihm keinen Leidensdruck.",
  "icd": "F6",
  "diagnose_text": "Schizoide Persönlichkeitsstörung (F60.1)",
  "leitsymptome_richtig": ["Geringes Interesse an engen Beziehungen", "Emotionale Distanziertheit", "Vorliebe für einzelgängerische Aktivitäten", "Fehlender Leidensdruck durch den Rückzug"],
  "leitsymptome_distraktoren": ["Starkes Verlangen nach sozialer Anerkennung", "Ausgeprägte Angst vor Ablehnung trotz Wunsch nach Kontakt", "Episodischer Beginn im mittleren Erwachsenenalter"],
  "leitsymptome_erklaerung": {
    "Geringes Interesse an engen Beziehungen": "Richtig — das fehlende Bedürfnis nach engen Freundschaften oder Partnerschaft ist das Kernmerkmal.",
    "Emotionale Distanziertheit": "Richtig — die geringe Reaktion auf Lob und Kritik zeigt die emotionale Distanziertheit.",
    "Vorliebe für einzelgängerische Aktivitäten": "Richtig — die bevorzugten Einzelaktivitäten sind typisch für die schizoide Persönlichkeitsstruktur.",
    "Fehlender Leidensdruck durch den Rückzug": "Richtig — im Unterschied zur sozialen Phobie oder ängstlich-vermeidenden Störung empfindet er den Rückzug nicht als belastend.",
    "Starkes Verlangen nach sozialer Anerkennung": "Falsch — gerade das Fehlen dieses Bedürfnisses ist charakteristisch.",
    "Ausgeprägte Angst vor Ablehnung trotz Wunsch nach Kontakt": "Falsch — das wäre typisch für die ängstlich-vermeidende Persönlichkeitsstörung, hier fehlt der Wunsch nach Kontakt selbst.",
    "Episodischer Beginn im mittleren Erwachsenenalter": "Falsch — die Auffälligkeiten bestehen zeitlebens, kein episodischer Beginn."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Lebenslang geringes Interesse an engen Beziehungen, emotionale Distanziertheit und Vorliebe für Einzelaktivitäten ohne Leidensdruck entsprechen einer schizoiden Persönlichkeitsstörung.",
  "erklaerung_detail": "Die schizoide Persönlichkeitsstörung (F60.1) ist durch ein durchgängiges Desinteresse an sozialen Beziehungen, eingeschränkte Gefühlsausdrucksfähigkeit und eine Vorliebe für Alleinsein gekennzeichnet, ohne dass dies als belastend erlebt wird. Die entscheidende Abgrenzung zur ängstlich-vermeidenden Persönlichkeitsstörung liegt im fehlenden Wunsch nach sozialem Kontakt, während bei letzterer der Wunsch nach Nähe besteht, aber aus Angst vor Ablehnung nicht umgesetzt wird. Zur schizotypen Störung fehlen hier kognitiv-perzeptive Eigentümlichkeiten wie magisches Denken.",
  "hat_diagramm": false
},
{
  "id": 67,
  "vignette": "Frau Lutz, 46 Jahre, ist übermäßig perfektionistisch, kontrolliert wiederholt Details ihrer Arbeit und kann Aufgaben kaum delegieren, da sie befürchtet, andere würden Fehler machen. Sie hält starr an Regeln und Listen fest, was ihre Effizienz eher verringert, und hat Mühe, Gefühle auszudrücken. Freizeit und Beziehungen werden zugunsten der Arbeit vernachlässigt.",
  "icd": "F6",
  "diagnose_text": "Anankastische (zwanghafte) Persönlichkeitsstörung (F60.5)",
  "leitsymptome_richtig": ["Übermäßiger Perfektionismus", "Starres Festhalten an Regeln", "Schwierigkeiten beim Delegieren", "Vernachlässigung von Freizeit und Beziehungen zugunsten von Arbeit"],
  "leitsymptome_distraktoren": ["Ausgeprägte Nachlässigkeit bei der Arbeit", "Spontanes, regelfreies Verhalten", "Episodisch auftretende Zwangsgedanken mit Einsicht in deren Unsinnigkeit"],
  "leitsymptome_erklaerung": {
    "Übermäßiger Perfektionismus": "Richtig — das wiederholte Kontrollieren von Details zeigt den übersteigerten Perfektionismus.",
    "Starres Festhalten an Regeln": "Richtig — das starre Festhalten an Listen und Regeln trotz Effizienzverlust ist charakteristisch.",
    "Schwierigkeiten beim Delegieren": "Richtig — die Unfähigkeit, Aufgaben abzugeben, ist ein Kernmerkmal der anankastischen Persönlichkeitsstörung.",
    "Vernachlässigung von Freizeit und Beziehungen zugunsten von Arbeit": "Richtig — die übermäßige Hingabe an Arbeit zulasten anderer Lebensbereiche ist typisch.",
    "Ausgeprägte Nachlässigkeit bei der Arbeit": "Falsch — im Gegenteil ein übersteigerter Perfektionismus, keine Nachlässigkeit.",
    "Spontanes, regelfreies Verhalten": "Falsch — gerade das starre Festhalten an Regeln ist charakteristisch, kein spontanes Verhalten.",
    "Episodisch auftretende Zwangsgedanken mit Einsicht in deren Unsinnigkeit": "Falsch — es handelt sich um einen durchgängigen Charakterzug, nicht um episodische, als unsinnig erkannte Zwangsgedanken wie bei der Zwangsstörung."
  },
  "elementarstoerungen": ["Affektivität", "Denken (formal)"],
  "erklaerung_kurz": "Übermäßiger Perfektionismus, Regelstarre und Schwierigkeiten beim Delegieren bei gleichzeitiger Vernachlässigung anderer Lebensbereiche entsprechen einer anankastischen Persönlichkeitsstörung.",
  "erklaerung_detail": "Die anankastische Persönlichkeitsstörung (F60.5) ist durch übermäßigen Perfektionismus, Rigidität, übertriebene Gewissenhaftigkeit und Schwierigkeiten im Umgang mit Kontrollabgabe gekennzeichnet, was die Funktionsfähigkeit trotz hohem Arbeitseinsatz paradoxerweise einschränken kann. Im Unterschied zur Zwangsstörung (F42) bestehen keine als fremd und unsinnig erlebten, episodischen Zwangsgedanken oder -handlungen, sondern ein durchgängiger, ich-syntoner Charakterzug seit dem frühen Erwachsenenalter.",
  "hat_diagramm": false
},
{
  "id": 68,
  "vignette": "Frau Möller, 29 Jahre, steht gerne im Mittelpunkt, wirkt in ihrem Ausdruck oft theatralisch übertrieben und wechselt rasch zwischen verschiedenen Stimmungen. Sie sucht stark die Bestätigung anderer, kleidet sich auffällig verführerisch und empfindet Beziehungen schon nach kurzer Zeit als enger, als sie es objektiv sind. Inhaltlich bleiben ihre Gespräche oft oberflächlich.",
  "icd": "F6",
  "diagnose_text": "Histrionische Persönlichkeitsstörung (F60.4)",
  "leitsymptome_richtig": ["Übertriebene, theatralische Ausdrucksweise", "Starkes Bedürfnis nach Aufmerksamkeit", "Rasch wechselnde, oberflächliche Affekte", "Überschätzung der Intimität von Beziehungen"],
  "leitsymptome_distraktoren": ["Ausgeprägte emotionale Zurückhaltung", "Vollständiges Desinteresse an der Wahrnehmung durch andere", "Tiefgehende, reflektierte Beziehungsgestaltung"],
  "leitsymptome_erklaerung": {
    "Übertriebene, theatralische Ausdrucksweise": "Richtig — der theatralisch übertriebene Ausdruck ist ein Kernmerkmal der histrionischen Persönlichkeitsstörung.",
    "Starkes Bedürfnis nach Aufmerksamkeit": "Richtig — das Bedürfnis, im Mittelpunkt zu stehen, zeigt das ausgeprägte Aufmerksamkeitsbedürfnis.",
    "Rasch wechselnde, oberflächliche Affekte": "Richtig — die rasch wechselnden Stimmungen bei oberflächlichem Gesprächsinhalt sind charakteristisch.",
    "Überschätzung der Intimität von Beziehungen": "Richtig — Beziehungen nach kurzer Zeit als enger einzuschätzen, als sie objektiv sind, ist ein typisches Muster.",
    "Ausgeprägte emotionale Zurückhaltung": "Falsch — im Gegenteil ein expressiver, theatralischer emotionaler Ausdruck.",
    "Vollständiges Desinteresse an der Wahrnehmung durch andere": "Falsch — sie sucht aktiv Aufmerksamkeit und Bestätigung durch andere.",
    "Tiefgehende, reflektierte Beziehungsgestaltung": "Falsch — die Gespräche und Beziehungen bleiben explizit oberflächlich."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Theatralischer Ausdruck, starkes Aufmerksamkeitsbedürfnis, rasch wechselnde oberflächliche Affekte und überschätzte Beziehungsintimität entsprechen einer histrionischen Persönlichkeitsstörung.",
  "erklaerung_detail": "Die histrionische Persönlichkeitsstörung (F60.4) ist durch übertriebene Emotionalität und ein ausgeprägtes Bedürfnis nach Aufmerksamkeit gekennzeichnet, oft verbunden mit theatralischem, verführerischem Auftreten und einer Tendenz, Beziehungen als intensiver einzuschätzen als sie sind. Die Abgrenzung zur narzisstischen Persönlichkeitsstörung liegt im Fokus: bei der histrionischen Störung steht das Bedürfnis nach Aufmerksamkeit im Vordergrund, bei der narzisstischen das Bedürfnis nach Bewunderung der eigenen Großartigkeit.",
  "hat_diagramm": false
},
{
  "id": 69,
  "vignette": "Herr Nagel, 31 Jahre, vermeidet aus Angst vor Kritik und Zurückweisung berufliche Aufgaben mit zwischenmenschlichem Kontakt, obwohl er sich eigentlich nach Nähe sehnt. Er hält sich selbst für unattraktiv und unzulänglich und geht neue Kontakte nur ein, wenn er sich seiner uneingeschränkten Akzeptanz sicher ist. Diese Zurückhaltung beeinträchtigt sowohl Beruf als auch Privatleben erheblich.",
  "icd": "F6",
  "diagnose_text": "Ängstlich-vermeidende Persönlichkeitsstörung (F60.6)",
  "leitsymptome_richtig": ["Starke Angst vor Kritik und Zurückweisung", "Wunsch nach Nähe trotz Vermeidung", "Gefühl der eigenen Unzulänglichkeit", "Kontaktaufnahme nur bei Sicherheit der Akzeptanz"],
  "leitsymptome_distraktoren": ["Fehlendes Bedürfnis nach sozialer Nähe", "Übersteigertes Selbstwertgefühl ohne Selbstzweifel", "Aktives Aufsuchen risikoreicher sozialer Situationen ohne Angst"],
  "leitsymptome_erklaerung": {
    "Starke Angst vor Kritik und Zurückweisung": "Richtig — die Angst vor Kritik ist das zentrale Vermeidungsmotiv dieser Störung.",
    "Wunsch nach Nähe trotz Vermeidung": "Richtig — anders als beim schizoiden Typ besteht hier ein Wunsch nach Nähe, der aber aus Angst nicht umgesetzt wird.",
    "Gefühl der eigenen Unzulänglichkeit": "Richtig — das Gefühl, unattraktiv und unzulänglich zu sein, ist ein Kernmerkmal.",
    "Kontaktaufnahme nur bei Sicherheit der Akzeptanz": "Richtig — Kontakte nur bei garantierter Akzeptanz einzugehen, zeigt die ausgeprägte Zurückweisungsangst.",
    "Fehlendes Bedürfnis nach sozialer Nähe": "Falsch — er sehnt sich explizit nach Nähe, im Gegensatz zur schizoiden Persönlichkeitsstörung.",
    "Übersteigertes Selbstwertgefühl ohne Selbstzweifel": "Falsch — er hält sich für unzulänglich, kein übersteigertes Selbstwertgefühl.",
    "Aktives Aufsuchen risikoreicher sozialer Situationen ohne Angst": "Falsch — er vermeidet gerade solche Situationen aus Angst."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Starke Angst vor Kritik und Zurückweisung bei gleichzeitigem Wunsch nach Nähe und Gefühlen der Unzulänglichkeit entspricht einer ängstlich-vermeidenden Persönlichkeitsstörung.",
  "erklaerung_detail": "Die ängstlich-vermeidende Persönlichkeitsstörung (F60.6) ist durch anhaltende Anspannung, Sorge und ein tiefes Gefühl der Unzulänglichkeit gekennzeichnet, verbunden mit einer übermäßigen Beschäftigung mit Kritik und Zurückweisung, die zur Vermeidung sozialer Situationen trotz bestehendem Kontaktwunsch führt. Die Abgrenzung zur sozialen Phobie ist klinisch fließend; bei der Persönlichkeitsstörung ist das Muster jedoch tiefer in der Gesamtpersönlichkeit verankert und betrifft nahezu alle Lebensbereiche, nicht nur bestimmte soziale Situationen.",
  "hat_diagramm": false
},
{
  "id": 70,
  "vignette": "Frau Ostermann, 48 Jahre, lässt nahezu alle wichtigen Entscheidungen von ihrem Partner treffen, da sie sich selbst für unfähig hält, eigenständig zu handeln. Sie stimmt häufig zu, auch wenn sie anderer Meinung ist, aus Angst, die Beziehung zu verlieren. Allein zurechtzukommen löst bei ihr starke Unsicherheit und Hilflosigkeit aus.",
  "icd": "F6",
  "diagnose_text": "Abhängige (asthenische) Persönlichkeitsstörung (F60.7)",
  "leitsymptome_richtig": ["Übermäßige Abhängigkeit von Entscheidungen anderer", "Angst vor dem Verlassenwerden", "Unterordnung der eigenen Meinung", "Gefühl der Hilflosigkeit bei Eigenständigkeit"],
  "leitsymptome_distraktoren": ["Ausgeprägtes autonomes Entscheidungsverhalten", "Fehlende Angst vor dem Ende der Beziehung", "Dominantes, kontrollierendes Verhalten gegenüber dem Partner"],
  "leitsymptome_erklaerung": {
    "Übermäßige Abhängigkeit von Entscheidungen anderer": "Richtig — das Überlassen nahezu aller wichtigen Entscheidungen an den Partner ist das Kernmerkmal.",
    "Angst vor dem Verlassenwerden": "Richtig — die Zustimmung gegen die eigene Meinung aus Angst vor Beziehungsverlust zeigt diese Furcht.",
    "Unterordnung der eigenen Meinung": "Richtig — das Zustimmen gegen die eigene Überzeugung zeigt die ausgeprägte Unterordnung.",
    "Gefühl der Hilflosigkeit bei Eigenständigkeit": "Richtig — die Unsicherheit beim Alleinzurechtkommen ist ein typisches Symptom.",
    "Ausgeprägtes autonomes Entscheidungsverhalten": "Falsch — im Gegenteil überlässt sie Entscheidungen fast vollständig dem Partner.",
    "Fehlende Angst vor dem Ende der Beziehung": "Falsch — gerade diese Angst treibt ihr Verhalten an.",
    "Dominantes, kontrollierendes Verhalten gegenüber dem Partner": "Falsch — ihr Verhalten ist unterwürfig und abhängig, nicht dominant."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Übermäßige Abhängigkeit von Entscheidungen anderer, Unterordnung der eigenen Meinung und Angst vor dem Verlassenwerden entsprechen einer abhängigen Persönlichkeitsstörung.",
  "erklaerung_detail": "Die abhängige (asthenische) Persönlichkeitsstörung (F60.7) ist durch ein durchgängiges Bedürfnis gekennzeichnet, sich um sich selbst sorgen zu lassen, was zu unterwürfigem, anklammerndem Verhalten und der Angst vor Trennung führt. Betroffene erleben sich selbst als unfähig zu eigenständigem Handeln und übertragen Verantwortung für wichtige Lebensbereiche auf andere. Die Abgrenzung zur Borderline-Persönlichkeitsstörung liegt im Fehlen der dort typischen affektiven Instabilität, Impulsivität und Identitätsstörung; hier dominiert vielmehr eine stabile, unterwürfige Grundhaltung.",
  "hat_diagramm": false
},

// ===== F7: Intelligenzminderung =====
{
  "id": 71,
  "vignette": "Paul, 9 Jahre, besucht eine Förderschule, da er dem Lerntempo der Regelschule trotz Unterstützung nicht folgen konnte. Er kann einfache Aufgaben des Alltags wie Anziehen oder kleine Einkäufe weitgehend selbstständig bewältigen, benötigt aber bei schulischen Inhalten wie Lesen und Rechnen deutlich mehr Zeit und Wiederholungen als Gleichaltrige.",
  "icd": "F7",
  "diagnose_text": "Leichte Intelligenzminderung (F70)",
  "leitsymptome_richtig": ["Verzögerter schulischer Lernfortschritt", "Erhaltene Alltagsfertigkeiten", "Bedarf an Förderunterricht", "IQ-Bereich etwa 50–69"],
  "leitsymptome_distraktoren": ["Vollständige Unfähigkeit zur Selbstversorgung", "Keine Notwendigkeit besonderer schulischer Unterstützung", "Schwere zusätzliche körperliche Behinderung als Leitsymptom"],
  "leitsymptome_erklaerung": {
    "Verzögerter schulischer Lernfortschritt": "Richtig — das Nicht-Mithalten mit dem Regelschultempo zeigt die kognitive Verzögerung.",
    "Erhaltene Alltagsfertigkeiten": "Richtig — die weitgehend selbstständige Bewältigung von Anziehen und Einkäufen zeigt die bei leichter Intelligenzminderung meist gute Alltagskompetenz.",
    "Bedarf an Förderunterricht": "Richtig — der Förderschulbesuch zeigt den Unterstützungsbedarf im kognitiven Bereich.",
    "IQ-Bereich etwa 50–69": "Richtig — dieser IQ-Bereich definiert die leichte Intelligenzminderung.",
    "Vollständige Unfähigkeit zur Selbstversorgung": "Falsch — die Alltagsfertigkeiten sind explizit weitgehend erhalten, was für leichte, nicht schwere Intelligenzminderung spricht.",
    "Keine Notwendigkeit besonderer schulischer Unterstützung": "Falsch — er benötigt explizit eine Förderschule und mehr Zeit.",
    "Schwere zusätzliche körperliche Behinderung als Leitsymptom": "Falsch — keine körperliche Behinderung beschrieben."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration", "Gedächtnis"],
  "erklaerung_kurz": "Verzögerter schulischer Lernfortschritt bei weitgehend erhaltenen Alltagsfertigkeiten entspricht einer leichten Intelligenzminderung.",
  "erklaerung_detail": "Die leichte Intelligenzminderung (F70) entspricht einem IQ-Bereich von etwa 50 bis 69 und ist durch verzögerten Schulerfolg bei meist guter Bewältigung alltagspraktischer Anforderungen gekennzeichnet; viele Betroffene erreichen im Erwachsenenalter ein hohes Maß an Selbstständigkeit. Die Abgrenzung zur Lernbehinderung im engeren Sinne (eine umschriebene Entwicklungsstörung schulischer Fertigkeiten, F8) liegt im global, nicht nur bereichsspezifisch verminderten intellektuellen Niveau, das durch ein IQ-Testverfahren zu sichern ist.",
  "hat_diagramm": false
},
{
  "id": 72,
  "vignette": "Frau Petersen, 34 Jahre, mit bekannter leichter Intelligenzminderung, arbeitet seit Jahren erfolgreich in einer einfachen Tätigkeit in einer Werkstatt für Menschen mit Behinderung. Sie lebt in einer betreuten Wohnform, kann ihren Alltag mit Unterstützung gut bewältigen und pflegt einen festen Freundeskreis. Komplexere administrative Aufgaben wie Steuerangelegenheiten überfordern sie jedoch.",
  "icd": "F7",
  "diagnose_text": "Leichte Intelligenzminderung im Erwachsenenalter, gut adaptiert (F70)",
  "leitsymptome_richtig": ["Stabile Beschäftigung in angepasstem Rahmen", "Bewältigung des Alltags mit Unterstützung", "Erhaltene soziale Beziehungsfähigkeit", "Überforderung bei komplexen kognitiven Anforderungen"],
  "leitsymptome_distraktoren": ["Vollständige Erwerbsunfähigkeit in jedem Rahmen", "Fehlende Fähigkeit zu sozialen Beziehungen", "Keine Notwendigkeit jeglicher Unterstützung im Alltag"],
  "leitsymptome_erklaerung": {
    "Stabile Beschäftigung in angepasstem Rahmen": "Richtig — die Tätigkeit in einer Werkstatt zeigt eine erfolgreiche Anpassung an einen geeigneten Arbeitsrahmen.",
    "Bewältigung des Alltags mit Unterstützung": "Richtig — das betreute Wohnen zeigt die Notwendigkeit, aber auch Möglichkeit von Unterstützung im Alltag.",
    "Erhaltene soziale Beziehungsfähigkeit": "Richtig — der feste Freundeskreis zeigt die erhaltene soziale Kompetenz, typisch für leichte Intelligenzminderung.",
    "Überforderung bei komplexen kognitiven Anforderungen": "Richtig — die Überforderung bei Steuerangelegenheiten zeigt die Grenzen der kognitiven Leistungsfähigkeit.",
    "Vollständige Erwerbsunfähigkeit in jedem Rahmen": "Falsch — sie arbeitet erfolgreich in einem angepassten Rahmen.",
    "Fehlende Fähigkeit zu sozialen Beziehungen": "Falsch — sie pflegt explizit einen festen Freundeskreis.",
    "Keine Notwendigkeit jeglicher Unterstützung im Alltag": "Falsch — sie lebt in einer betreuten Wohnform mit Unterstützungsbedarf."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Eine stabile, an die Fähigkeiten angepasste Beschäftigung und erhaltene soziale Kompetenz bei Überforderung durch komplexe kognitive Anforderungen zeigen eine gut adaptierte leichte Intelligenzminderung im Erwachsenenalter.",
  "erklaerung_detail": "Mit angemessener Unterstützung und einem an die kognitiven Fähigkeiten angepassten Lebens- und Arbeitsumfeld können Menschen mit leichter Intelligenzminderung (F70) ein hohes Maß an Selbstständigkeit, sozialer Teilhabe und Lebensqualität erreichen. Entscheidend ist die Unterscheidung zwischen grundsätzlich erhaltenen praktischen und sozialen Fähigkeiten und der spezifischen Einschränkung bei komplexen abstrakten oder administrativen Aufgaben. Eine kontinuierliche, bedarfsgerechte Unterstützung statt Über- oder Unterversorgung ist anzustreben.",
  "hat_diagramm": false
},
{
  "id": 73,
  "vignette": "Finn, 7 Jahre, spricht erst in einfachen Zwei-Wort-Sätzen und kann sich nur mit deutlicher Unterstützung selbst anziehen oder waschen. Er besucht eine Förderschule mit speziellem Schwerpunkt und benötigt durchgehend Anleitung bei fast allen Alltagstätigkeiten. Soziale Kontakte gelingen ihm nur eingeschränkt und mit einfachen, klaren Regeln.",
  "icd": "F7",
  "diagnose_text": "Mittelgradige Intelligenzminderung (F71)",
  "leitsymptome_richtig": ["Deutlich verzögerte Sprachentwicklung", "Hilfsbedarf bei Selbstversorgung", "Eingeschränkte soziale Interaktionsfähigkeit", "IQ-Bereich etwa 35–49"],
  "leitsymptome_distraktoren": ["Vollständig altersgerechte Sprachentwicklung", "Komplette Selbstständigkeit in allen Alltagsbereichen", "Unauffällige Regelschulfähigkeit ohne jede Unterstützung"],
  "leitsymptome_erklaerung": {
    "Deutlich verzögerte Sprachentwicklung": "Richtig — die einfachen Zwei-Wort-Sätze zeigen eine deutlich verzögerte Sprachentwicklung.",
    "Hilfsbedarf bei Selbstversorgung": "Richtig — die Unterstützung beim Anziehen und Waschen zeigt den Hilfsbedarf in der Selbstversorgung, typisch für mittelgradige Intelligenzminderung.",
    "Eingeschränkte soziale Interaktionsfähigkeit": "Richtig — die nur eingeschränkt gelingenden sozialen Kontakte zeigen die Einschränkung in diesem Bereich.",
    "IQ-Bereich etwa 35–49": "Richtig — dieser Bereich entspricht der mittelgradigen Intelligenzminderung.",
    "Vollständig altersgerechte Sprachentwicklung": "Falsch — die Sprachentwicklung ist deutlich verzögert.",
    "Komplette Selbstständigkeit in allen Alltagsbereichen": "Falsch — er benötigt durchgehend Anleitung bei Alltagstätigkeiten.",
    "Unauffällige Regelschulfähigkeit ohne jede Unterstützung": "Falsch — er besucht eine Förderschule mit speziellem Schwerpunkt."
  },
  "elementarstoerungen": ["Gedächtnis", "Sozialverhalten"],
  "erklaerung_kurz": "Deutlich verzögerte Sprachentwicklung, Hilfsbedarf bei der Selbstversorgung und eingeschränkte soziale Interaktion bei einem Kind entsprechen einer mittelgradigen Intelligenzminderung.",
  "erklaerung_detail": "Die mittelgradige Intelligenzminderung (F71) entspricht einem IQ-Bereich von etwa 35 bis 49 und geht mit deutlichen Entwicklungsverzögerungen in Sprache, Selbstversorgung und sozialer Kompetenz einher, sodass meist durchgehende Unterstützung erforderlich ist. Im Erwachsenenalter sind einfache praktische Tätigkeiten unter Anleitung möglich. Eine genetische oder neurologische Abklärung der Ursache (z.B. Chromosomenstörung, perinatale Schädigung) ist bei dieser Schwere meist indiziert.",
  "hat_diagramm": false
},
{
  "id": 74,
  "vignette": "Herr Quint, 27 Jahre, mit mittelgradiger Intelligenzminderung, lebt in einer Wohngruppe und arbeitet dort an einfachen, klar strukturierten Tätigkeiten mit ständiger Anleitung. Er kann sich mit kurzen Sätzen verständigen, benötigt aber Unterstützung bei den meisten Alltagsentscheidungen und bei der Strukturierung seines Tagesablaufs.",
  "icd": "F7",
  "diagnose_text": "Mittelgradige Intelligenzminderung im Erwachsenenalter (F71)",
  "leitsymptome_richtig": ["Einfache verbale Kommunikation möglich", "Strukturierte Tätigkeit unter ständiger Anleitung", "Hilfsbedarf bei Alltagsentscheidungen", "Notwendigkeit externer Tagesstrukturierung"],
  "leitsymptome_distraktoren": ["Selbstständige Lebensführung ohne jede Unterstützung", "Fähigkeit zu komplexer schriftlicher Kommunikation", "Vollständig fehlende verbale Kommunikationsfähigkeit"],
  "leitsymptome_erklaerung": {
    "Einfache verbale Kommunikation möglich": "Richtig — die Verständigung mit kurzen Sätzen zeigt eine vorhandene, aber begrenzte Sprachfähigkeit.",
    "Strukturierte Tätigkeit unter ständiger Anleitung": "Richtig — die einfache Tätigkeit mit ständiger Anleitung passt zum Niveau mittelgradiger Intelligenzminderung im Erwachsenenalter.",
    "Hilfsbedarf bei Alltagsentscheidungen": "Richtig — der Unterstützungsbedarf bei Entscheidungen zeigt die eingeschränkte autonome Urteilsfähigkeit.",
    "Notwendigkeit externer Tagesstrukturierung": "Richtig — die benötigte Unterstützung bei der Tagesstrukturierung ist typisch für diesen Schweregrad.",
    "Selbstständige Lebensführung ohne jede Unterstützung": "Falsch — er lebt in einer Wohngruppe mit durchgehender Unterstützung.",
    "Fähigkeit zu komplexer schriftlicher Kommunikation": "Falsch — die Kommunikation ist auf kurze, einfache Sätze begrenzt.",
    "Vollständig fehlende verbale Kommunikationsfähigkeit": "Falsch — eine einfache verbale Kommunikation ist explizit möglich, was gegen schwere Intelligenzminderung spricht."
  },
  "elementarstoerungen": ["Gedächtnis", "Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Einfache verbale Kommunikation bei durchgehendem Unterstützungsbedarf in Wohnen, Arbeit und Alltagsentscheidungen entspricht einer mittelgradigen Intelligenzminderung im Erwachsenenalter.",
  "erklaerung_detail": "Im Erwachsenenalter zeigen Menschen mit mittelgradiger Intelligenzminderung (F71) häufig eine einfache, aber funktionale Sprachfähigkeit und können unter klarer Strukturierung und Anleitung einfache Tätigkeiten ausführen, benötigen jedoch durchgehende Unterstützung bei komplexeren Entscheidungen und der Tagesgestaltung. Die Abgrenzung zur leichten Intelligenzminderung liegt im deutlich höheren und durchgehenden Unterstützungsbedarf auch im Erwachsenenalter, während Menschen mit leichter Intelligenzminderung oft weitgehend eigenständig leben können.",
  "hat_diagramm": false
},
{
  "id": 75,
  "vignette": "Lara, 5 Jahre, kann bislang kaum verständliche Worte sprechen, ist auf vollständige Unterstützung bei Essen, Anziehen und Hygiene angewiesen und zeigt nur sehr einfache Reaktionen auf ihre Umgebung wie Blickkontakt oder Lächeln auf bekannte Stimmen. Eine genetische Grunderkrankung wurde bereits diagnostiziert.",
  "icd": "F7",
  "diagnose_text": "Schwere Intelligenzminderung (F72)",
  "leitsymptome_richtig": ["Weitgehend fehlende Sprachentwicklung", "Vollständige Abhängigkeit bei der Selbstversorgung", "Nur einfache soziale Reaktionen", "Zugrundeliegende organische/genetische Ursache"],
  "leitsymptome_distraktoren": ["Altersgerechte Sprachentwicklung mit vollständigen Sätzen", "Vollständige Selbstständigkeit bei der Körperpflege", "Komplexes abstraktes Denkvermögen"],
  "leitsymptome_erklaerung": {
    "Weitgehend fehlende Sprachentwicklung": "Richtig — kaum verständliche Worte zeigen die stark verzögerte Sprachentwicklung bei schwerer Intelligenzminderung.",
    "Vollständige Abhängigkeit bei der Selbstversorgung": "Richtig — die Abhängigkeit bei Essen, Anziehen und Hygiene zeigt den hohen Pflegebedarf.",
    "Nur einfache soziale Reaktionen": "Richtig — Blickkontakt und Lächeln auf bekannte Stimmen sind sehr basale soziale Reaktionen.",
    "Zugrundeliegende organische/genetische Ursache": "Richtig — bei schwerer Intelligenzminderung liegt häufiger eine fassbare genetische oder organische Ursache vor.",
    "Altersgerechte Sprachentwicklung mit vollständigen Sätzen": "Falsch — die Sprachentwicklung fehlt weitgehend.",
    "Vollständige Selbstständigkeit bei der Körperpflege": "Falsch — sie ist vollständig auf Unterstützung angewiesen.",
    "Komplexes abstraktes Denkvermögen": "Falsch — das Niveau entspricht nur sehr einfachen Reaktionen, kein abstraktes Denken."
  },
  "elementarstoerungen": ["Gedächtnis", "Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Weitgehend fehlende Sprache, vollständige Abhängigkeit bei der Selbstversorgung und nur einfache soziale Reaktionen bei nachgewiesener genetischer Ursache entsprechen einer schweren Intelligenzminderung.",
  "erklaerung_detail": "Die schwere Intelligenzminderung (F72, IQ etwa 20–34) ist durch eine massive Beeinträchtigung aller Entwicklungsbereiche gekennzeichnet, mit weitgehend fehlender Sprache und vollständiger Abhängigkeit von Bezugspersonen in der Selbstversorgung. Häufig liegt eine organische, oft genetische Ursache zugrunde, weshalb eine humangenetische Abklärung sinnvoll ist. Eine umfassende, multiprofessionelle Förderung kann auch bei dieser Schwere die Lebensqualität und einfache Teilhabe deutlich verbessern.",
  "hat_diagramm": false
},
{
  "id": 76,
  "vignette": "Herr Reichert, 39 Jahre, mit schwerer Intelligenzminderung, lebt seit der Kindheit in einer spezialisierten Einrichtung. Er kommuniziert ausschließlich über einfache Laute und Gestik, ist vollständig auf Pflege angewiesen und kann einfachen Anweisungen wie 'komm' nur mit Unterstützung folgen. Auf vertraute Bezugspersonen reagiert er mit Freude und Zuwendung.",
  "icd": "F7",
  "diagnose_text": "Schwere Intelligenzminderung im Erwachsenenalter (F72)",
  "leitsymptome_richtig": ["Nichtverbale Kommunikation", "Vollständiger Pflegebedarf", "Eingeschränktes Verständnis einfacher Anweisungen", "Erhaltene emotionale Bindungsfähigkeit zu Bezugspersonen"],
  "leitsymptome_distraktoren": ["Selbstständige Lebensführung ohne Betreuung", "Fähigkeit zu komplexer verbaler Kommunikation", "Vollständiges Fehlen jeder emotionalen Reaktion"],
  "leitsymptome_erklaerung": {
    "Nichtverbale Kommunikation": "Richtig — die Kommunikation ausschließlich über Laute und Gestik zeigt die schwere sprachliche Einschränkung.",
    "Vollständiger Pflegebedarf": "Richtig — die vollständige Pflegeabhängigkeit ist typisch für die schwere Intelligenzminderung im Erwachsenenalter.",
    "Eingeschränktes Verständnis einfacher Anweisungen": "Richtig — selbst einfachste Anweisungen können nur mit Unterstützung befolgt werden.",
    "Erhaltene emotionale Bindungsfähigkeit zu Bezugspersonen": "Richtig — die Freude bei vertrauten Bezugspersonen zeigt eine erhaltene emotionale Reaktionsfähigkeit trotz schwerer kognitiver Einschränkung.",
    "Selbstständige Lebensführung ohne Betreuung": "Falsch — er lebt in einer spezialisierten Einrichtung mit vollständiger Betreuung.",
    "Fähigkeit zu komplexer verbaler Kommunikation": "Falsch — die Kommunikation ist nichtverbal, über Laute und Gestik.",
    "Vollständiges Fehlen jeder emotionalen Reaktion": "Falsch — er reagiert explizit mit Freude und Zuwendung auf vertraute Personen."
  },
  "elementarstoerungen": ["Gedächtnis", "Affektivität"],
  "erklaerung_kurz": "Nichtverbale Kommunikation, vollständiger Pflegebedarf und eingeschränktes Verständnis bei erhaltener emotionaler Bindungsfähigkeit entsprechen einer schweren Intelligenzminderung im Erwachsenenalter.",
  "erklaerung_detail": "Bei schwerer Intelligenzminderung im Erwachsenenalter bleibt häufig trotz massiver kognitiver und sprachlicher Einschränkung eine emotionale Reaktions- und Bindungsfähigkeit gegenüber vertrauten Bezugspersonen erhalten, was für die Lebensqualität und Pflegebeziehung wesentlich ist. Eine lebenslange, multiprofessionelle Betreuung in spezialisierten Einrichtungen ist meist erforderlich. Wichtig ist, auch bei stark eingeschränkter Kommunikationsfähigkeit individuelle Vorlieben und Unwohlsein sorgfältig zu beobachten, da verbale Schmerz- oder Bedürfnisäußerung fehlt.",
  "hat_diagramm": false
},
{
  "id": 77,
  "vignette": "Jonas, 11 Jahre, mit bekannter leichter Intelligenzminderung, zeigt zusätzlich seit einiger Zeit häufige Wutausbrüche und aggressives Verhalten gegenüber Mitschülern, wenn Anforderungen ihn überfordern. Die Lehrkräfte berichten, dass er Frustration kaum anders ausdrücken kann als durch Schreien oder Schlagen. Außerhalb von Überforderungssituationen ist er meist freundlich und kooperativ.",
  "icd": "F7",
  "diagnose_text": "Leichte Intelligenzminderung mit Verhaltensstörung (F70.1)",
  "leitsymptome_richtig": ["Bekannte Intelligenzminderung als Grundlage", "Aggressives Verhalten bei Überforderung", "Eingeschränkte alternative Frustrationsbewältigung", "Situationsabhängiges Auftreten der Verhaltensstörung"],
  "leitsymptome_distraktoren": ["Durchgehend aggressives Verhalten unabhängig von jeder Situation", "Fehlende kognitive Beeinträchtigung", "Vollständig fehlende Reaktion auf Überforderung"],
  "leitsymptome_erklaerung": {
    "Bekannte Intelligenzminderung als Grundlage": "Richtig — die leichte Intelligenzminderung ist die zugrunde liegende kognitive Beeinträchtigung.",
    "Aggressives Verhalten bei Überforderung": "Richtig — die Wutausbrüche treten gezielt bei Überforderung auf, was den Zusammenhang zeigt.",
    "Eingeschränkte alternative Frustrationsbewältigung": "Richtig — das Fehlen anderer Ausdrucksmöglichkeiten als Schreien oder Schlagen zeigt die eingeschränkte Bewältigungsfähigkeit.",
    "Situationsabhängiges Auftreten der Verhaltensstörung": "Richtig — außerhalb von Überforderungssituationen ist er freundlich, was die Situationsabhängigkeit zeigt.",
    "Durchgehend aggressives Verhalten unabhängig von jeder Situation": "Falsch — das Verhalten tritt explizit situationsabhängig bei Überforderung auf.",
    "Fehlende kognitive Beeinträchtigung": "Falsch — die leichte Intelligenzminderung ist die Grundlage der Zusatzcodierung.",
    "Vollständig fehlende Reaktion auf Überforderung": "Falsch — die Wutausbrüche sind gerade die Reaktion auf Überforderung."
  },
  "elementarstoerungen": ["Impulskontrolle", "Affektivität"],
  "erklaerung_kurz": "Aggressives Verhalten bei Überforderung als Ausdruck eingeschränkter Frustrationsbewältigung bei einem Kind mit leichter Intelligenzminderung wird als Intelligenzminderung mit Verhaltensstörung kodiert.",
  "erklaerung_detail": "Die vierte Stelle der ICD-10-Kodierung bei Intelligenzminderung (.0 bis .9) erfasst zusätzlich vorliegende Verhaltensstörungen, hier F70.1 für deutliche Verhaltensstörung, die Beobachtung und Behandlung erfordert. Aggressives Verhalten bei kognitiver Überforderung ist häufig Ausdruck eingeschränkter alternativer Kommunikations- und Bewältigungsmöglichkeiten, nicht primär eine eigenständige Störung des Sozialverhaltens. Eine Anpassung der Anforderungen und der Aufbau alternativer Ausdrucksformen sind zentrale Interventionsansätze.",
  "hat_diagramm": false
},
{
  "id": 78,
  "vignette": "Mara, 8 Jahre, mit mittelgradiger Intelligenzminderung, spricht bislang nur einzelne Wörter und keine zusammenhängenden Sätze, obwohl ihr Sprachverständnis für einfache Aufforderungen besser entwickelt ist. Die Eltern berichten zunehmende Frustration des Kindes, weil es sich nicht ausreichend mitteilen kann.",
  "icd": "F7",
  "diagnose_text": "Mittelgradige Intelligenzminderung mit deutlicher Sprachstörung (F71.- in Kombination mit Sprachentwicklungsstörung)",
  "leitsymptome_richtig": ["Stark eingeschränkte expressive Sprache", "Besser entwickeltes Sprachverständnis als Ausdrucksfähigkeit", "Frustration durch Kommunikationseinschränkung", "Globale kognitive Verzögerung als Grundlage"],
  "leitsymptome_distraktoren": ["Vollständig altersgerechte expressive Sprache", "Sprachverständnis schlechter als Ausdrucksfähigkeit", "Fehlende emotionale Reaktion auf die Kommunikationseinschränkung"],
  "leitsymptome_erklaerung": {
    "Stark eingeschränkte expressive Sprache": "Richtig — nur einzelne Wörter statt Sätze zeigen die stark eingeschränkte expressive Sprachfähigkeit.",
    "Besser entwickeltes Sprachverständnis als Ausdrucksfähigkeit": "Richtig — das bessere Verständnis einfacher Aufforderungen im Vergleich zur Ausdrucksfähigkeit ist ein wichtiges differenzierendes Merkmal.",
    "Frustration durch Kommunikationseinschränkung": "Richtig — die berichtete Frustration zeigt die emotionale Belastung durch die Kommunikationsbarriere.",
    "Globale kognitive Verzögerung als Grundlage": "Richtig — die mittelgradige Intelligenzminderung ist die übergeordnete Grunderkrankung, die die Sprachentwicklung mitbeeinflusst.",
    "Vollständig altersgerechte expressive Sprache": "Falsch — die expressive Sprache ist deutlich verzögert.",
    "Sprachverständnis schlechter als Ausdrucksfähigkeit": "Falsch — es ist umgekehrt, das Verständnis ist besser als der Ausdruck.",
    "Fehlende emotionale Reaktion auf die Kommunikationseinschränkung": "Falsch — die Frustration ist eine deutliche emotionale Reaktion."
  },
  "elementarstoerungen": ["Gedächtnis", "Affektivität"],
  "erklaerung_kurz": "Eine stark eingeschränkte expressive Sprache bei besser entwickeltem Sprachverständnis im Rahmen einer mittelgradigen Intelligenzminderung führt zu kommunikationsbedingter Frustration.",
  "erklaerung_detail": "Bei Intelligenzminderung sind expressive Sprachfähigkeiten häufig stärker beeinträchtigt als das Sprachverständnis, was zu einer Diskrepanz führt, die für die Betroffenen selbst sehr belastend sein kann, da Verständnis vorhanden ist, aber nicht ausreichend ausgedrückt werden kann. Eine logopädische Förderung und der Einsatz unterstützter Kommunikation (z.B. Bildkarten, Gebärden) können die Frustration deutlich reduzieren und die Teilhabe verbessern. Die zugrunde liegende globale Intelligenzminderung bleibt die führende Diagnose.",
  "hat_diagramm": false
},
{
  "id": 79,
  "vignette": "Herr Sauer, 58 Jahre, mit schwerster angeborener Intelligenzminderung und zusätzlicher schwerer Mehrfachbehinderung, lebt seit Jahrzehnten in einer Pflegeeinrichtung. Er ist vollständig immobil und auf umfassende pflegerische Versorgung in allen Lebensbereichen angewiesen, zeigt aber auf vertraute Stimmen und Berührung positive Reaktionen wie Entspannung.",
  "icd": "F7",
  "diagnose_text": "Schwerste Intelligenzminderung (F73)",
  "leitsymptome_richtig": ["Vollständige Immobilität", "Umfassender Pflegebedarf in allen Bereichen", "Erhaltene basale sensorische Reaktionsfähigkeit", "Lebenslanger, chronischer Verlauf"],
  "leitsymptome_distraktoren": ["Eigenständige Mobilität ohne Hilfsmittel", "Komplexe sprachliche Verständigungsfähigkeit", "Erstmaliges Auftreten im hohen Erwachsenenalter"],
  "leitsymptome_erklaerung": {
    "Vollständige Immobilität": "Richtig — die vollständige Immobilität ist charakteristisch für die schwerste Intelligenzminderung mit Mehrfachbehinderung.",
    "Umfassender Pflegebedarf in allen Bereichen": "Richtig — die umfassende pflegerische Versorgung in allen Lebensbereichen zeigt den höchsten Schweregrad.",
    "Erhaltene basale sensorische Reaktionsfähigkeit": "Richtig — die Reaktion auf vertraute Stimmen und Berührung zeigt eine erhaltene basale Wahrnehmungs- und Reaktionsfähigkeit.",
    "Lebenslanger, chronischer Verlauf": "Richtig — die Erkrankung ist angeboren und besteht lebenslang.",
    "Eigenständige Mobilität ohne Hilfsmittel": "Falsch — er ist explizit vollständig immobil.",
    "Komplexe sprachliche Verständigungsfähigkeit": "Falsch — bei diesem Schweregrad ist keine komplexe Sprache vorhanden.",
    "Erstmaliges Auftreten im hohen Erwachsenenalter": "Falsch — die Intelligenzminderung ist angeboren, kein Beginn im hohen Alter."
  },
  "elementarstoerungen": ["Gedächtnis", "Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Vollständige Immobilität, umfassender Pflegebedarf und erhaltene basale sensorische Reaktionsfähigkeit bei lebenslangem Verlauf entsprechen einer schwersten Intelligenzminderung mit Mehrfachbehinderung.",
  "erklaerung_detail": "Die schwerste Intelligenzminderung (F73, IQ unter 20) geht meist mit erheblichen körperlichen Mehrfachbehinderungen einher und erfordert eine lebenslange, umfassende pflegerische Versorgung in allen Lebensbereichen. Trotz fehlender kognitiver und sprachlicher Fähigkeiten im klassischen Sinne können basale sensorische und emotionale Reaktionen wie Entspannung bei vertrauten Reizen erhalten bleiben, was für die pflegerische Beziehungsgestaltung bedeutsam ist. Eine Ursachenabklärung erfolgt meist bereits im Säuglings- oder Kleinkindalter.",
  "hat_diagramm": false
},
{
  "id": 80,
  "vignette": "Selin, 17 Jahre, mit leichter Intelligenzminderung, steht kurz vor dem Abschluss einer Förderschule und beginnt eine unterstützte Ausbildung in einem Handwerksbetrieb. Sie kann einfache Arbeitsanweisungen gut umsetzen, benötigt aber bei neuen, komplexeren Aufgaben zusätzliche Erklärungen und Übungszeit. Sozial ist sie gut integriert und hat feste Freundschaften.",
  "icd": "F7",
  "diagnose_text": "Leichte Intelligenzminderung, Übergang Schule–Beruf (F70)",
  "leitsymptome_richtig": ["Erfolgreiche schulische Eingliederung mit Unterstützung", "Umsetzung einfacher Arbeitsanweisungen", "Zusätzlicher Erklärungsbedarf bei neuen Aufgaben", "Gute soziale Integration"],
  "leitsymptome_distraktoren": ["Vollständiges Scheitern jeder schulischen oder beruflichen Eingliederung", "Unfähigkeit zur Umsetzung einfachster Anweisungen", "Vollständige soziale Isolation ohne jede Freundschaft"],
  "leitsymptome_erklaerung": {
    "Erfolgreiche schulische Eingliederung mit Unterstützung": "Richtig — der bevorstehende Förderschulabschluss zeigt eine erfolgreiche, angepasste schulische Laufbahn.",
    "Umsetzung einfacher Arbeitsanweisungen": "Richtig — die gute Umsetzung einfacher Anweisungen zeigt funktionale praktische Fähigkeiten.",
    "Zusätzlicher Erklärungsbedarf bei neuen Aufgaben": "Richtig — der Bedarf an zusätzlicher Erklärung bei komplexeren, neuen Aufgaben ist typisch für leichte Intelligenzminderung.",
    "Gute soziale Integration": "Richtig — feste Freundschaften zeigen eine gute soziale Integration, die bei leichter Intelligenzminderung oft gut möglich ist.",
    "Vollständiges Scheitern jeder schulischen oder beruflichen Eingliederung": "Falsch — im Gegenteil eine erfolgreiche Eingliederung wird beschrieben.",
    "Unfähigkeit zur Umsetzung einfachster Anweisungen": "Falsch — einfache Anweisungen kann sie explizit gut umsetzen.",
    "Vollständige soziale Isolation ohne jede Freundschaft": "Falsch — sie hat feste Freundschaften und ist sozial gut integriert."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Eine erfolgreiche, unterstützte Schul- und Berufseingliederung mit gutem sozialen Anschluss trotz Bedarf an zusätzlicher Erklärung bei neuen Aufgaben zeigt eine gut bewältigte leichte Intelligenzminderung im Übergang ins Erwachsenenleben.",
  "erklaerung_detail": "Der Übergang von der Schule in den Beruf ist für Jugendliche mit leichter Intelligenzminderung (F70) ein entscheidender Entwicklungsschritt, der mit unterstützten Ausbildungsformen und klarer, schrittweiser Anleitung häufig erfolgreich gelingt. Eine gute soziale Integration und stabile Freundschaften sind wichtige protektive Faktoren für die psychische Gesundheit und das Selbstwertgefühl. Wichtig ist eine realistische, an den individuellen Stärken orientierte Berufswegplanung statt einer reinen Defizitorientierung.",
  "hat_diagramm": false
},

// ===== F8: Entwicklungsstörungen =====
{
  "id": 81,
  "vignette": "Ben, 4 Jahre, spricht kaum, sucht keinen Blickkontakt und reagiert nicht auf seinen Namen. Er spielt nicht mit anderen Kindern, sondern ordnet stundenlang Spielzeugautos in immer derselben Reihenfolge an. Änderungen in der gewohnten Tagesroutine führen bei ihm zu starken Verzweiflungsausbrüchen.",
  "icd": "F8",
  "diagnose_text": "Frühkindlicher Autismus (F84.0)",
  "leitsymptome_richtig": ["Fehlender Blickkontakt", "Ausbleibende soziale Interaktion mit Gleichaltrigen", "Stereotype, repetitive Spielmuster", "Starke Reaktion auf Routineänderungen"],
  "leitsymptome_distraktoren": ["Altersgerechte Sprachentwicklung mit komplexem Wortschatz", "Aktives Suchen sozialer Interaktion", "Flexible Anpassung an neue Situationen ohne Belastung"],
  "leitsymptome_erklaerung": {
    "Fehlender Blickkontakt": "Richtig — das Vermeiden von Blickkontakt ist ein Kernsymptom der gestörten sozialen Interaktion bei Autismus.",
    "Ausbleibende soziale Interaktion mit Gleichaltrigen": "Richtig — das fehlende gemeinsame Spiel mit anderen Kindern zeigt die soziale Kommunikationsstörung.",
    "Stereotype, repetitive Spielmuster": "Richtig — das wiederholte, gleichförmige Anordnen der Autos ist ein typisches repetitives Verhalten.",
    "Starke Reaktion auf Routineänderungen": "Richtig — die Verzweiflung bei Routineänderungen zeigt das Festhalten an Gleichförmigkeit, ein Kernmerkmal des Autismus.",
    "Altersgerechte Sprachentwicklung mit komplexem Wortschatz": "Falsch — die Sprachentwicklung ist deutlich verzögert, er spricht kaum.",
    "Aktives Suchen sozialer Interaktion": "Falsch — im Gegenteil meidet er soziale Interaktion und Blickkontakt.",
    "Flexible Anpassung an neue Situationen ohne Belastung": "Falsch — Änderungen führen zu starken Verzweiflungsausbrüchen, keine flexible Anpassung."
  },
  "elementarstoerungen": ["Sozialverhalten", "Affektivität"],
  "erklaerung_kurz": "Fehlender Blickkontakt, ausbleibende soziale Interaktion, repetitive Spielmuster und starke Reaktion auf Routineänderungen vor dem dritten Lebensjahr kennzeichnen den frühkindlichen Autismus.",
  "erklaerung_detail": "Der frühkindliche Autismus (F84.0) zeigt sich durch eine Trias von qualitativen Beeinträchtigungen in sozialer Interaktion, Kommunikation und einem eingeschränkten, repetitiven Verhaltensrepertoire, mit Beginn vor dem dritten Lebensjahr. Die Sprachentwicklung ist meist deutlich verzögert oder fehlt ganz. Abzugrenzen ist das Asperger-Syndrom, bei dem die Sprachentwicklung nicht verzögert ist und oft ein höheres kognitives Niveau vorliegt; eine umfassende Entwicklungsdiagnostik ist für die genaue Einordnung notwendig.",
  "hat_diagramm": false
},
{
  "id": 82,
  "vignette": "Lukas, 13 Jahre, hat eine sehr gute, fast altklug wirkende Sprachentwicklung und ein außergewöhnliches Detailwissen über Zugfahrpläne. Er hat aber große Schwierigkeiten, Mimik und Ironie anderer zu verstehen, wirkt in sozialen Situationen unbeholfen und hat kaum Freunde. Routinen sind ihm extrem wichtig, kleine Planänderungen verursachen bei ihm starken Stress.",
  "icd": "F8",
  "diagnose_text": "Asperger-Syndrom (F84.5)",
  "leitsymptome_richtig": ["Unauffällige bis altkluge Sprachentwicklung", "Schwierigkeiten im Verständnis nonverbaler sozialer Signale", "Eingeschränkte soziale Beziehungsfähigkeit", "Starres Festhalten an Routinen"],
  "leitsymptome_distraktoren": ["Deutlich verzögerte Sprachentwicklung im Kleinkindalter", "Mühelose intuitive Erfassung sozialer Situationen", "Vollständiges Fehlen von Spezialinteressen"],
  "leitsymptome_erklaerung": {
    "Unauffällige bis altkluge Sprachentwicklung": "Richtig — die fast altklug wirkende Sprache ohne Entwicklungsverzögerung ist typisch für das Asperger-Syndrom.",
    "Schwierigkeiten im Verständnis nonverbaler sozialer Signale": "Richtig — die Schwierigkeiten mit Mimik und Ironie zeigen die gestörte soziale Wahrnehmung.",
    "Eingeschränkte soziale Beziehungsfähigkeit": "Richtig — das unbeholfene Auftreten und die wenigen Freundschaften zeigen die soziale Beeinträchtigung.",
    "Starres Festhalten an Routinen": "Richtig — der starke Stress bei Planänderungen zeigt das typische Festhalten an Gleichförmigkeit.",
    "Deutlich verzögerte Sprachentwicklung im Kleinkindalter": "Falsch — beim Asperger-Syndrom ist die Sprachentwicklung definitionsgemäß nicht verzögert, im Gegensatz zum frühkindlichen Autismus.",
    "Mühelose intuitive Erfassung sozialer Situationen": "Falsch — er hat im Gegenteil deutliche Schwierigkeiten, soziale Signale zu deuten.",
    "Vollständiges Fehlen von Spezialinteressen": "Falsch — das außergewöhnliche Detailwissen über Zugfahrpläne ist ein typisches Spezialinteresse."
  },
  "elementarstoerungen": ["Sozialverhalten"],
  "erklaerung_kurz": "Unauffällige Sprachentwicklung bei deutlichen Schwierigkeiten im Verständnis sozialer Signale, eingeschränkter Beziehungsfähigkeit und starkem Festhalten an Routinen entspricht einem Asperger-Syndrom.",
  "erklaerung_detail": "Das Asperger-Syndrom (F84.5) gehört zum Autismus-Spektrum, unterscheidet sich vom frühkindlichen Autismus aber durch das Fehlen einer relevanten Sprach- oder kognitiven Entwicklungsverzögerung. Charakteristisch sind ausgeprägte Spezialinteressen, Schwierigkeiten im intuitiven Verständnis sozialer und nonverbaler Signale sowie ein starkes Bedürfnis nach Routine und Vorhersagbarkeit. Die soziale Beeinträchtigung wird oft erst im Schulalter deutlich, wenn die sozialen Anforderungen an Gleichaltrige komplexer werden.",
  "hat_diagramm": false
},
{
  "id": 83,
  "vignette": "Emilia, 6 Jahre, zeigt eine deutliche, aber nicht vollständig typische autistische Symptomatik: Sie hat eingeschränkten, aber vorhandenen Blickkontakt, spielt teilweise mit anderen Kindern, zeigt aber ausgeprägte repetitive Handbewegungen und reagiert über das übliche Maß hinaus empfindlich auf laute Geräusche. Die Symptomatik begann erst nach dem dritten Geburtstag deutlich zu werden.",
  "icd": "F8",
  "diagnose_text": "Atypischer Autismus (F84.1)",
  "leitsymptome_richtig": ["Partiell erhaltene soziale Fähigkeiten", "Repetitive motorische Stereotypien", "Sensorische Überempfindlichkeit", "Beginn nach dem dritten Lebensjahr oder unvollständiges Symptombild"],
  "leitsymptome_distraktoren": ["Vollständiges Fehlen jeglicher sozialer Reaktion seit Geburt", "Komplettes Fehlen jeder repetitiven Verhaltensweise", "Beginn eindeutig vor dem ersten Lebensjahr mit vollem Symptombild"],
  "leitsymptome_erklaerung": {
    "Partiell erhaltene soziale Fähigkeiten": "Richtig — der eingeschränkte, aber vorhandene Blickkontakt und das teilweise Mitspielen zeigen ein unvollständiges, atypisches Bild.",
    "Repetitive motorische Stereotypien": "Richtig — die repetitiven Handbewegungen sind ein typisches autistisches Symptom.",
    "Sensorische Überempfindlichkeit": "Richtig — die übermäßige Empfindlichkeit auf laute Geräusche ist eine häufige Begleiterscheinung von Autismus-Spektrum-Störungen.",
    "Beginn nach dem dritten Lebensjahr oder unvollständiges Symptombild": "Richtig — der spätere, unvollständige Beginn begründet die Diagnose 'atypischer Autismus' statt frühkindlicher Autismus.",
    "Vollständiges Fehlen jeglicher sozialer Reaktion seit Geburt": "Falsch — soziale Fähigkeiten sind partiell erhalten, kein vollständiges Fehlen.",
    "Komplettes Fehlen jeder repetitiven Verhaltensweise": "Falsch — repetitive Handbewegungen sind explizit vorhanden.",
    "Beginn eindeutig vor dem ersten Lebensjahr mit vollem Symptombild": "Falsch — die Symptomatik wurde erst nach dem dritten Geburtstag deutlich und ist unvollständig."
  },
  "elementarstoerungen": ["Sozialverhalten", "Wahrnehmung"],
  "erklaerung_kurz": "Ein unvollständiges autistisches Symptombild mit partiell erhaltenen sozialen Fähigkeiten, repetitiven Stereotypien und sensorischer Überempfindlichkeit bei späterem oder atypischem Beginn entspricht dem atypischen Autismus.",
  "erklaerung_detail": "Der atypische Autismus (F84.1) wird kodiert, wenn entweder das Erkrankungsalter abweicht (Beginn nach dem dritten Lebensjahr) oder nicht alle drei Kernbereiche der autistischen Trias (soziale Interaktion, Kommunikation, repetitives Verhalten) vollständig betroffen sind. Klinisch ist das Bild oft schwerer von anderen Entwicklungsstörungen abzugrenzen und erfordert eine sorgfältige, oft multidisziplinäre Diagnostik. Die therapeutischen Prinzipien ähneln denen des klassischen frühkindlichen Autismus.",
  "hat_diagramm": false
},
{
  "id": 84,
  "vignette": "Niklas, 10 Jahre, mit durchschnittlicher Intelligenz, hat trotz intensiver Förderung erhebliche Schwierigkeiten beim Lesen und Schreiben. Er verwechselt häufig ähnlich aussehende Buchstaben, liest sehr langsam und stockend und macht beim Schreiben viele Rechtschreibfehler trotz wiederholtem Üben derselben Wörter. Mathematik und andere Fächer fallen ihm deutlich leichter.",
  "icd": "F8",
  "diagnose_text": "Lese-Rechtschreibstörung / Legasthenie (F81.0)",
  "leitsymptome_richtig": ["Deutlich verlangsamtes, stockendes Lesen", "Anhaltende Rechtschreibfehler trotz Übung", "Diskrepanz zu durchschnittlicher allgemeiner Intelligenz", "Umschriebene Beeinträchtigung im Lese-Schreib-Bereich"],
  "leitsymptome_distraktoren": ["Globale Intelligenzminderung als Ursache", "Gleichmäßig schwache Leistungen in allen Schulfächern", "Vollständig fehlende Lesefähigkeit trotz keiner Übungsdefizite"],
  "leitsymptome_erklaerung": {
    "Deutlich verlangsamtes, stockendes Lesen": "Richtig — das langsame, stockende Lesen ist ein Kernsymptom der Lese-Rechtschreibstörung.",
    "Anhaltende Rechtschreibfehler trotz Übung": "Richtig — die Fehler trotz wiederholtem Üben zeigen die umschriebene, nicht durch fehlendes Training erklärbare Störung.",
    "Diskrepanz zu durchschnittlicher allgemeiner Intelligenz": "Richtig — die durchschnittliche Intelligenz bei spezifischer Lese-Rechtschreib-Schwäche ist das definierende Kriterium.",
    "Umschriebene Beeinträchtigung im Lese-Schreib-Bereich": "Richtig — die Schwierigkeiten betreffen spezifisch Lesen und Schreiben, andere Fächer sind nicht betroffen.",
    "Globale Intelligenzminderung als Ursache": "Falsch — die Intelligenz ist explizit durchschnittlich, keine globale Minderung.",
    "Gleichmäßig schwache Leistungen in allen Schulfächern": "Falsch — Mathematik und andere Fächer fallen ihm deutlich leichter, die Schwäche ist umschrieben.",
    "Vollständig fehlende Lesefähigkeit trotz keiner Übungsdefizite": "Falsch — er kann lesen, wenn auch langsam und stockend, kein vollständiges Fehlen."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Eine umschriebene Lese- und Rechtschreibschwäche trotz durchschnittlicher Intelligenz und guter Leistungen in anderen Fächern entspricht einer Lese-Rechtschreibstörung.",
  "erklaerung_detail": "Die umschriebene Entwicklungsstörung schulischer Fertigkeiten in Form der Lese-Rechtschreibstörung (F81.0) ist durch eine spezifische, nicht durch allgemeine Intelligenzminderung, mangelnde Beschulung oder sensorische Defizite erklärbare Beeinträchtigung des Lese- und Schreiberwerbs gekennzeichnet. Die Diskrepanz zwischen durchschnittlicher allgemeiner Intelligenz und der spezifischen schulischen Teilleistungsschwäche ist diagnostisch entscheidend. Eine gezielte schulische und außerschulische Förderung sowie ein Nachteilsausgleich sind wichtige Maßnahmen.",
  "hat_diagramm": false
},
{
  "id": 85,
  "vignette": "Hannah, 9 Jahre, mit durchschnittlicher allgemeiner Intelligenz und unauffälligen Leseleistungen, hat erhebliche Schwierigkeiten beim Verständnis grundlegender mathematischer Konzepte wie Mengenvergleich oder einfacher Rechenoperationen. Sie braucht für einfaches Kopfrechnen deutlich länger als ihre Mitschüler und verwechselt häufig Rechenzeichen.",
  "icd": "F8",
  "diagnose_text": "Rechenstörung / Dyskalkulie (F81.2)",
  "leitsymptome_richtig": ["Spezifische Schwäche im mathematischen Verständnis", "Verlangsamtes Kopfrechnen", "Verwechslung von Rechenoperationen", "Unauffällige Leistungen in Lesen und allgemeiner Intelligenz"],
  "leitsymptome_distraktoren": ["Gleichermaßen ausgeprägte Schwäche im Lesen", "Globale Intelligenzminderung", "Vollständig unauffällige mathematische Leistungen"],
  "leitsymptome_erklaerung": {
    "Spezifische Schwäche im mathematischen Verständnis": "Richtig — die Schwierigkeiten mit Mengenvergleich und Rechenoperationen sind das Kernsymptom der Dyskalkulie.",
    "Verlangsamtes Kopfrechnen": "Richtig — die deutlich längere Zeit für Kopfrechnen zeigt die umschriebene Rechenschwäche.",
    "Verwechslung von Rechenoperationen": "Richtig — das Verwechseln von Rechenzeichen ist ein typisches Symptom der Dyskalkulie.",
    "Unauffällige Leistungen in Lesen und allgemeiner Intelligenz": "Richtig — die unauffälligen Leseleistungen und die durchschnittliche Intelligenz zeigen die Umschriebenheit der Störung auf den mathematischen Bereich.",
    "Gleichermaßen ausgeprägte Schwäche im Lesen": "Falsch — die Leseleistungen sind explizit unauffällig.",
    "Globale Intelligenzminderung": "Falsch — die allgemeine Intelligenz ist durchschnittlich.",
    "Vollständig unauffällige mathematische Leistungen": "Falsch — gerade die mathematischen Leistungen sind deutlich beeinträchtigt."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Eine umschriebene Schwäche im mathematischen Verständnis bei unauffälligem Lesen und durchschnittlicher Intelligenz entspricht einer Rechenstörung (Dyskalkulie).",
  "erklaerung_detail": "Die Rechenstörung (F81.2) ist eine umschriebene Entwicklungsstörung schulischer Fertigkeiten, die spezifisch das Verständnis grundlegender Rechenoperationen und mathematischer Konzepte betrifft, ohne dass eine allgemeine Intelligenzminderung oder unzureichende Beschulung vorliegt und ohne dass andere schulische Bereiche wie das Lesen gleichermaßen betroffen sind. Wie bei der Legasthenie ist eine spezifische, oft multimodale Förderung notwendig, da reines Wiederholen des regulären Unterrichtsstoffs meist nicht ausreicht.",
  "hat_diagramm": false
},
{
  "id": 86,
  "vignette": "Tim, 3 Jahre, spricht nur einzelne Wörter, während sein Sprachverständnis für sein Alter altersgerecht erscheint – er befolgt komplexe Aufforderungen problemlos. Seine motorische und kognitive Entwicklung sind unauffällig, auch das soziale Spiel mit anderen Kindern gelingt ihm gut, nur die aktive Lautbildung und Wortproduktion ist deutlich verzögert.",
  "icd": "F8",
  "diagnose_text": "Expressive Sprachstörung (F80.1)",
  "leitsymptome_richtig": ["Deutlich eingeschränkte expressive Sprachproduktion", "Altersgerechtes Sprachverständnis", "Unauffällige nichtsprachliche kognitive Entwicklung", "Erhaltene soziale Interaktionsfähigkeit"],
  "leitsymptome_distraktoren": ["Gleichermaßen eingeschränktes Sprachverständnis", "Globale Entwicklungsverzögerung in allen Bereichen", "Fehlende soziale Interaktion mit anderen Kindern"],
  "leitsymptome_erklaerung": {
    "Deutlich eingeschränkte expressive Sprachproduktion": "Richtig — das Sprechen nur einzelner Wörter zeigt die spezifische expressive Sprachverzögerung.",
    "Altersgerechtes Sprachverständnis": "Richtig — das Befolgen komplexer Aufforderungen zeigt ein erhaltenes, altersgerechtes Sprachverständnis, das die expressive von der rezeptiven Störung unterscheidet.",
    "Unauffällige nichtsprachliche kognitive Entwicklung": "Richtig — die unauffällige motorische und kognitive Entwicklung zeigt die Umschriebenheit auf den sprachlichen Bereich.",
    "Erhaltene soziale Interaktionsfähigkeit": "Richtig — das gut gelingende soziale Spiel grenzt von einer autistischen Störung ab.",
    "Gleichermaßen eingeschränktes Sprachverständnis": "Falsch — das Sprachverständnis ist explizit altersgerecht, nur die Produktion ist betroffen.",
    "Globale Entwicklungsverzögerung in allen Bereichen": "Falsch — nur die expressive Sprache ist betroffen, andere Bereiche sind unauffällig.",
    "Fehlende soziale Interaktion mit anderen Kindern": "Falsch — das soziale Spiel gelingt ihm explizit gut."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Eine deutlich eingeschränkte expressive Sprachproduktion bei altersgerechtem Sprachverständnis und unauffälliger sonstiger Entwicklung entspricht einer expressiven Sprachstörung.",
  "erklaerung_detail": "Die expressive Sprachstörung (F80.1) betrifft spezifisch die Fähigkeit zur aktiven Sprachproduktion, während das Sprachverständnis im altersentsprechenden Bereich liegt. Dies unterscheidet sie von der rezeptiven Sprachstörung, bei der auch das Verständnis beeinträchtigt ist, und von tiefgreifenden Entwicklungsstörungen wie Autismus, bei denen zusätzlich soziale und kommunikative Auffälligkeiten bestehen. Eine logopädische Frühintervention hat bei rein expressiven Störungen meist eine gute Prognose.",
  "hat_diagramm": false
},
{
  "id": 87,
  "vignette": "Mila, 4 Jahre, reagiert kaum auf Ansprache, befolgt selbst einfache Aufforderungen wie 'gib mir den Ball' nur unzuverlässig und scheint Sprache insgesamt schwer zu verstehen. Ihre eigene Sprachproduktion ist ebenfalls verzögert und auf wenige Wörter begrenzt. Das Hörvermögen wurde audiometrisch als unauffällig bestätigt.",
  "icd": "F8",
  "diagnose_text": "Rezeptive Sprachstörung (F80.2)",
  "leitsymptome_richtig": ["Beeinträchtigtes Sprachverständnis", "Unzuverlässiges Befolgen einfacher Aufforderungen", "Begleitend eingeschränkte expressive Sprache", "Ausgeschlossene periphere Hörstörung"],
  "leitsymptome_distraktoren": ["Vollständig altersgerechtes Sprachverständnis", "Nachgewiesene Schwerhörigkeit als Ursache", "Unauffällige Reaktion auf jede Ansprache"],
  "leitsymptome_erklaerung": {
    "Beeinträchtigtes Sprachverständnis": "Richtig — die schwere Verständnisfähigkeit für gesprochene Sprache ist das Kernsymptom der rezeptiven Sprachstörung.",
    "Unzuverlässiges Befolgen einfacher Aufforderungen": "Richtig — das unzuverlässige Befolgen einfacher Aufforderungen zeigt die Verständnisstörung im Alltag.",
    "Begleitend eingeschränkte expressive Sprache": "Richtig — bei der rezeptiven Sprachstörung ist meist auch die expressive Sprache mitbetroffen, da Sprachverständnis Grundlage der Sprachproduktion ist.",
    "Ausgeschlossene periphere Hörstörung": "Richtig — die unauffällige Audiometrie schließt eine Schwerhörigkeit als Ursache aus, was für eine zentrale Sprachverarbeitungsstörung spricht.",
    "Vollständig altersgerechtes Sprachverständnis": "Falsch — das Sprachverständnis ist explizit beeinträchtigt, anders als bei der rein expressiven Störung.",
    "Nachgewiesene Schwerhörigkeit als Ursache": "Falsch — das Hörvermögen wurde explizit als unauffällig bestätigt.",
    "Unauffällige Reaktion auf jede Ansprache": "Falsch — sie reagiert kaum auf Ansprache, was die Verständnisstörung zeigt."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Ein beeinträchtigtes Sprachverständnis mit begleitend eingeschränkter Sprachproduktion bei ausgeschlossener Hörstörung entspricht einer rezeptiven Sprachstörung.",
  "erklaerung_detail": "Die rezeptive Sprachstörung (F80.2) ist durch eine primäre Beeinträchtigung des Sprachverständnisses gekennzeichnet, wobei die expressive Sprachfähigkeit meist sekundär ebenfalls betroffen ist, da sich Sprachproduktion auf Verständnis aufbaut. Die Abgrenzung zu peripheren Hörstörungen muss durch eine Audiometrie erfolgen, die hier unauffällig war. Differentialdiagnostisch ist auch eine beginnende Autismus-Spektrum-Störung zu bedenken, bei der zusätzlich die soziale Kommunikation qualitativ gestört ist.",
  "hat_diagramm": false
},
{
  "id": 88,
  "vignette": "Felix, 7 Jahre, hat erhebliche Schwierigkeiten beim Schreiben mit der Hand, beim Schuhe binden und beim Ballfangen. Seine Bewegungen wirken insgesamt ungeschickt und unkoordiniert im Vergleich zu Gleichaltrigen, obwohl keine neurologische Erkrankung vorliegt und seine kognitive Entwicklung altersgerecht ist.",
  "icd": "F8",
  "diagnose_text": "Umschriebene Entwicklungsstörung motorischer Funktionen (F82)",
  "leitsymptome_richtig": ["Deutliche motorische Koordinationsschwäche", "Schwierigkeiten bei Alltagsfertigkeiten wie Schuhe binden", "Altersgerechte kognitive Entwicklung", "Fehlende neurologische Grunderkrankung"],
  "leitsymptome_distraktoren": ["Nachgewiesene zerebrale Lähmung als Ursache", "Globale Intelligenzminderung als Erklärung", "Vollständig unauffällige feinmotorische Fähigkeiten"],
  "leitsymptome_erklaerung": {
    "Deutliche motorische Koordinationsschwäche": "Richtig — die Ungeschicklichkeit bei Bewegungen im Vergleich zu Gleichaltrigen ist das Kernsymptom der motorischen Entwicklungsstörung.",
    "Schwierigkeiten bei Alltagsfertigkeiten wie Schuhe binden": "Richtig — die Probleme bei Schreiben, Schuhe binden und Ballfangen zeigen die alltagsrelevante motorische Beeinträchtigung.",
    "Altersgerechte kognitive Entwicklung": "Richtig — die altersgerechte kognitive Entwicklung zeigt die Umschriebenheit der Störung auf den motorischen Bereich.",
    "Fehlende neurologische Grunderkrankung": "Richtig — das explizite Fehlen einer neurologischen Erkrankung unterscheidet diese Störung von erworbenen motorischen Defiziten.",
    "Nachgewiesene zerebrale Lähmung als Ursache": "Falsch — keine neurologische Erkrankung wie eine Zerebralparese liegt vor.",
    "Globale Intelligenzminderung als Erklärung": "Falsch — die kognitive Entwicklung ist explizit altersgerecht.",
    "Vollständig unauffällige feinmotorische Fähigkeiten": "Falsch — gerade die feinmotorischen Fähigkeiten wie Schreiben sind deutlich beeinträchtigt."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Eine umschriebene motorische Koordinationsschwäche mit Alltagsrelevanz bei altersgerechter kognitiver Entwicklung und fehlender neurologischer Ursache entspricht einer umschriebenen Entwicklungsstörung motorischer Funktionen.",
  "erklaerung_detail": "Die umschriebene Entwicklungsstörung motorischer Funktionen (F82, häufig als 'Dyspraxie' oder 'Developmental Coordination Disorder' bezeichnet) ist durch eine deutliche Beeinträchtigung der Entwicklung motorischer Koordination gekennzeichnet, die nicht durch eine neurologische Erkrankung, Intelligenzminderung oder Sehbehinderung erklärt werden kann und den Alltag relevant beeinträchtigt. Ergotherapeutische Förderung kann die motorische Koordination und das Selbstvertrauen der betroffenen Kinder deutlich verbessern.",
  "hat_diagramm": false
},
{
  "id": 89,
  "vignette": "Greta, 8 Jahre, zeigt sowohl beim Lesen und Schreiben als auch im Rechnen deutliche Schwierigkeiten, die über das hinausgehen, was durch ihre durchschnittliche allgemeine Intelligenz zu erwarten wäre. Beide Bereiche sind annähernd gleich stark betroffen, ohne dass einer der beiden klar im Vordergrund steht.",
  "icd": "F8",
  "diagnose_text": "Kombinierte Entwicklungsstörung schulischer Fertigkeiten (F81.3)",
  "leitsymptome_richtig": ["Gleichzeitige Beeinträchtigung von Lese-Rechtschreib- und Rechenfertigkeiten", "Durchschnittliche allgemeine Intelligenz", "Diskrepanz zwischen Intelligenz und schulischer Leistung", "Annähernd gleiche Ausprägung beider Teilleistungsbereiche"],
  "leitsymptome_distraktoren": ["Ausschließliche Beeinträchtigung des Rechnens ohne Leseschwäche", "Globale Intelligenzminderung als zugrunde liegende Ursache", "Vollständig unauffällige schulische Leistungen in allen Fächern"],
  "leitsymptome_erklaerung": {
    "Gleichzeitige Beeinträchtigung von Lese-Rechtschreib- und Rechenfertigkeiten": "Richtig — das gleichzeitige Vorliegen von Schwierigkeiten in beiden Bereichen kennzeichnet die kombinierte Entwicklungsstörung.",
    "Durchschnittliche allgemeine Intelligenz": "Richtig — die durchschnittliche Intelligenz bei spezifischer schulischer Schwäche ist das definierende Kriterium.",
    "Diskrepanz zwischen Intelligenz und schulischer Leistung": "Richtig — die Schwierigkeiten gehen über das durch die Intelligenz zu Erwartende hinaus.",
    "Annähernd gleiche Ausprägung beider Teilleistungsbereiche": "Richtig — beide Bereiche sind explizit annähernd gleich stark betroffen, ohne klares Überwiegen.",
    "Ausschließliche Beeinträchtigung des Rechnens ohne Leseschwäche": "Falsch — auch Lesen und Schreiben sind deutlich betroffen, nicht nur Rechnen.",
    "Globale Intelligenzminderung als zugrunde liegende Ursache": "Falsch — die allgemeine Intelligenz ist durchschnittlich.",
    "Vollständig unauffällige schulische Leistungen in allen Fächern": "Falsch — sowohl Lese-Rechtschreib- als auch Rechenfertigkeiten sind deutlich beeinträchtigt."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Eine annähernd gleich ausgeprägte Beeinträchtigung von Lese-Rechtschreib- und Rechenfertigkeiten bei durchschnittlicher Intelligenz entspricht einer kombinierten Entwicklungsstörung schulischer Fertigkeiten.",
  "erklaerung_detail": "Die kombinierte Entwicklungsstörung schulischer Fertigkeiten (F81.3) wird kodiert, wenn sowohl Lese-Rechtschreib- als auch Rechenfertigkeiten deutlich und etwa gleichermaßen beeinträchtigt sind, ohne dass die Kriterien für eine isolierte Legasthenie oder Dyskalkulie eine klare Zuordnung erlauben. Wie bei den isolierten Formen ist die Diskrepanz zur durchschnittlichen allgemeinen Intelligenz entscheidend. Eine umfassende Förderdiagnostik beider Bereiche ist notwendig, um eine passgenaue schulische Unterstützung zu planen.",
  "hat_diagramm": false
},
{
  "id": 90,
  "vignette": "Anton, 16 Jahre, wird erst jetzt mit hochfunktionalem Autismus diagnostiziert, nachdem er in der Schulzeit als 'schrullig, aber sehr klug' beschrieben wurde. Er hat ein außergewöhnliches Interesse an Astronomie, kommuniziert aber sozial wenig intuitiv, missversteht häufig Witze und bevorzugt feste Tagesabläufe. Er hat das Gymnasium mit guten Noten in naturwissenschaftlichen Fächern absolviert.",
  "icd": "F8",
  "diagnose_text": "Hochfunktionaler Autismus / Autismus-Spektrum-Störung, spät diagnostiziert (F84.5)",
  "leitsymptome_richtig": ["Spezialinteresse mit großem Detailwissen", "Schwierigkeiten im intuitiven sozialen Verständnis", "Präferenz für feste Routinen", "Gute bis sehr gute schulische Leistungen in bevorzugten Bereichen"],
  "leitsymptome_distraktoren": ["Globale Intelligenzminderung als Erklärung der Auffälligkeiten", "Mühelose intuitive Erfassung von Humor und Ironie", "Erstmaliges Auftreten der Auffälligkeiten erst im Erwachsenenalter ohne kindliche Vorgeschichte"],
  "leitsymptome_erklaerung": {
    "Spezialinteresse mit großem Detailwissen": "Richtig — das außergewöhnliche Interesse an Astronomie ist ein typisches autistisches Spezialinteresse.",
    "Schwierigkeiten im intuitiven sozialen Verständnis": "Richtig — das Missverstehen von Witzen zeigt die Schwierigkeiten im Verständnis sozialer und humorvoller Kommunikation.",
    "Präferenz für feste Routinen": "Richtig — die Bevorzugung fester Tagesabläufe ist ein Kernmerkmal des Autismus-Spektrums.",
    "Gute bis sehr gute schulische Leistungen in bevorzugten Bereichen": "Richtig — die guten Noten in naturwissenschaftlichen Fächern zeigen das oft hohe kognitive Niveau bei hochfunktionalem Autismus.",
    "Globale Intelligenzminderung als Erklärung der Auffälligkeiten": "Falsch — er hat das Gymnasium mit guten Noten abgeschlossen, keine Intelligenzminderung.",
    "Mühelose intuitive Erfassung von Humor und Ironie": "Falsch — er missversteht explizit häufig Witze.",
    "Erstmaliges Auftreten der Auffälligkeiten erst im Erwachsenenalter ohne kindliche Vorgeschichte": "Falsch — die Auffälligkeiten ('schrullig') bestanden bereits in der Schulzeit, auch wenn die Diagnose erst jetzt gestellt wird."
  },
  "elementarstoerungen": ["Sozialverhalten"],
  "erklaerung_kurz": "Ein ausgeprägtes Spezialinteresse, Schwierigkeiten im intuitiven sozialen Verständnis und Routinepräferenz bei gleichzeitig hoher kognitiver Leistungsfähigkeit entsprechen einem hochfunktionalen Autismus, der oft erst spät diagnostiziert wird.",
  "erklaerung_detail": "Hochfunktionaler Autismus bzw. Autismus-Spektrum-Störungen mit guter intellektueller Leistungsfähigkeit werden häufig erst im Jugend- oder Erwachsenenalter diagnostiziert, da kognitive Stärken die sozialen Schwierigkeiten lange kompensieren oder überdecken können ('Camouflaging'). Eine retrospektive Anamnese zeigt meist bereits in der Kindheit typische, aber als bloße Eigenart fehlinterpretierte Auffälligkeiten. Eine späte Diagnosestellung kann für Betroffene dennoch entlastend sein, da sie ein Verständnisrahmen für bisherige Schwierigkeiten bietet.",
  "hat_diagramm": false
},

// ===== F9: Störungen mit Beginn in Kindheit/Jugend =====
{
  "id": 91,
  "vignette": "Luca, 8 Jahre, kann sich im Unterricht kaum länger als wenige Minuten konzentrieren, springt unvermittelt vom Stuhl auf und redet dazwischen, ohne aufgerufen zu werden. Zu Hause verlegt er ständig Schulsachen und vergisst Hausaufgaben. Die Lehrerin berichtet dieselben Auffälligkeiten bereits seit der ersten Klasse.",
  "icd": "F9",
  "diagnose_text": "Aufmerksamkeitsdefizit-/Hyperaktivitätsstörung, Mischtyp (F90.0)",
  "leitsymptome_richtig": ["Kurze Konzentrationsspanne", "Motorische Unruhe", "Impulsives Dazwischenreden", "Symptome seit früher Kindheit in mehreren Lebensbereichen"],
  "leitsymptome_distraktoren": ["Symptombeginn erst in der Pubertät", "Auffälligkeiten ausschließlich in der Schule, zu Hause unauffällig", "Ausgeprägte, willentlich steuerbare Konzentrationsfähigkeit"],
  "leitsymptome_erklaerung": {
    "Kurze Konzentrationsspanne": "Richtig — die Unfähigkeit, sich länger als wenige Minuten zu konzentrieren, ist ein Kernsymptom des ADHS.",
    "Motorische Unruhe": "Richtig — das unvermittelte Aufspringen vom Stuhl zeigt die hyperaktive Komponente.",
    "Impulsives Dazwischenreden": "Richtig — das Reden ohne aufgerufen zu werden ist ein klassisches impulsives Symptom.",
    "Symptome seit früher Kindheit in mehreren Lebensbereichen": "Richtig — die Auffälligkeiten bestehen seit der ersten Klasse sowohl in der Schule als auch zu Hause, was das Kriterium der Situationsübergreifung erfüllt.",
    "Symptombeginn erst in der Pubertät": "Falsch — die Symptome bestehen bereits seit der ersten Klasse, also seit der frühen Kindheit.",
    "Auffälligkeiten ausschließlich in der Schule, zu Hause unauffällig": "Falsch — die Auffälligkeiten zeigen sich auch zu Hause, etwa beim Verlegen von Schulsachen.",
    "Ausgeprägte, willentlich steuerbare Konzentrationsfähigkeit": "Falsch — gerade die mangelnde Steuerbarkeit der Aufmerksamkeit ist das Problem."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration", "Antrieb / Psychomotorik", "Impulskontrolle"],
  "erklaerung_kurz": "Kurze Konzentrationsspanne, motorische Unruhe und impulsives Verhalten seit der frühen Kindheit in mehreren Lebensbereichen kennzeichnen den Mischtyp der ADHS.",
  "erklaerung_detail": "Die ADHS (F90) erfordert nach ICD-10 das gleichzeitige Vorliegen von Unaufmerksamkeit, Hyperaktivität und Impulsivität in mehreren Lebensbereichen (z.B. Schule und häusliches Umfeld) mit Beginn vor dem siebten Lebensjahr. Beim Mischtyp (F90.0) sind alle drei Symptombereiche deutlich ausgeprägt. Differentialdiagnostisch müssen eine Störung des Sozialverhaltens, Angststörungen oder schwierige familiäre/schulische Rahmenbedingungen als alternative Erklärungen bedacht werden.",
  "hat_diagramm": false
},
{
  "id": 92,
  "vignette": "Sophie, 10 Jahre, träumt im Unterricht häufig vor sich hin, übersieht Details bei Aufgaben und verliert oft den Faden beim Erklären von Aufgaben. Sie ist körperlich nicht auffällig unruhig, wirkt eher verträumt und langsam. Zu Hause braucht sie für Hausaufgaben deutlich länger als Gleichaltrige, da sie sich leicht ablenken lässt.",
  "icd": "F9",
  "diagnose_text": "Aufmerksamkeitsdefizitstörung, vorwiegend unaufmerksamer Typ (F90.0 / hyperkinetische Störung des Sozialverhaltens ausgeschlossen)",
  "leitsymptome_richtig": ["Leichte Ablenkbarkeit", "Häufiges Übersehen von Details", "Schwierigkeiten, bei Aufgaben am Ziel zu bleiben", "Fehlende ausgeprägte motorische Hyperaktivität"],
  "leitsymptome_distraktoren": ["Ausgeprägte körperliche Unruhe als Leitsymptom", "Impulsives, distanzloses Sozialverhalten im Vordergrund", "Vollständig unauffällige Konzentrationsfähigkeit"],
  "leitsymptome_erklaerung": {
    "Leichte Ablenkbarkeit": "Richtig — das leichte Ablenkenlassen bei Hausaufgaben zeigt die Aufmerksamkeitsproblematik.",
    "Häufiges Übersehen von Details": "Richtig — das Übersehen von Details bei Aufgaben ist ein Kernsymptom des unaufmerksamen ADHS-Subtyps.",
    "Schwierigkeiten, bei Aufgaben am Ziel zu bleiben": "Richtig — das Verlieren des Fadens beim Erklären von Aufgaben zeigt die Schwierigkeit, am Ziel zu bleiben.",
    "Fehlende ausgeprägte motorische Hyperaktivität": "Richtig — sie ist explizit nicht auffällig unruhig, was den vorwiegend unaufmerksamen Subtyp von ADHS kennzeichnet.",
    "Ausgeprägte körperliche Unruhe als Leitsymptom": "Falsch — körperliche Unruhe ist explizit nicht im Vordergrund, sie wirkt eher verträumt.",
    "Impulsives, distanzloses Sozialverhalten im Vordergrund": "Falsch — kein impulsives Sozialverhalten beschrieben, sondern Konzentrationsprobleme.",
    "Vollständig unauffällige Konzentrationsfähigkeit": "Falsch — gerade die Konzentrationsfähigkeit ist deutlich beeinträchtigt."
  },
  "elementarstoerungen": ["Aufmerksamkeit / Konzentration"],
  "erklaerung_kurz": "Leichte Ablenkbarkeit, Übersehen von Details und Schwierigkeiten, am Ziel zu bleiben, ohne ausgeprägte motorische Unruhe, entsprechen dem vorwiegend unaufmerksamen Subtyp der ADHS.",
  "erklaerung_detail": "Der vorwiegend unaufmerksame Subtyp der ADHS wird im DSM-5 explizit unterschieden, während die ICD-10 eine kombinierte hyperkinetische Störung (F90) in den Vordergrund stellt; klinisch ist dieser Subtyp jedoch relevant, da betroffene Kinder oft später auffallen, weil die fehlende motorische Unruhe sie weniger störend erscheinen lässt. Diese Kinder werden daher häufiger unterdiagnostiziert, obwohl die schulische Beeinträchtigung erheblich sein kann. Die Abgrenzung zu einer primären Lernstörung oder Depression sollte sorgfältig erfolgen.",
  "hat_diagramm": false
},
{
  "id": 93,
  "vignette": "Maximilian, 13 Jahre, lügt häufig, hat wiederholt aus Geschäften gestohlen und ist mehrfach nachts unerlaubt von zu Hause weggeblieben. Er zeigt wenig Reue und gerät häufig in körperliche Auseinandersetzungen mit Mitschülern. Lehrer und Eltern berichten dieses Verhaltensmuster bereits seit über einem Jahr.",
  "icd": "F9",
  "diagnose_text": "Störung des Sozialverhaltens (F91)",
  "leitsymptome_richtig": ["Wiederholtes dissoziales Verhalten über mindestens sechs Monate", "Diebstahl", "Regelverstoß (unerlaubtes Fernbleiben von zu Hause)", "Aggressives Verhalten gegenüber anderen"],
  "leitsymptome_distraktoren": ["Einmaliges, untypisches Fehlverhalten ohne Wiederholung", "Ausgeprägtes Schuldbewusstsein nach jedem Vorfall", "Vollständig regelkonformes Verhalten in allen Situationen"],
  "leitsymptome_erklaerung": {
    "Wiederholtes dissoziales Verhalten über mindestens sechs Monate": "Richtig — das seit über einem Jahr bestehende Verhaltensmuster erfüllt das Zeitkriterium der Störung des Sozialverhaltens.",
    "Diebstahl": "Richtig — der wiederholte Ladendiebstahl ist ein klassisches Symptom der Störung des Sozialverhaltens.",
    "Regelverstoß (unerlaubtes Fernbleiben von zu Hause)": "Richtig — das nächtliche Fernbleiben ohne Erlaubnis ist ein typischer Regelverstoß.",
    "Aggressives Verhalten gegenüber anderen": "Richtig — die körperlichen Auseinandersetzungen zeigen die aggressive Komponente.",
    "Einmaliges, untypisches Fehlverhalten ohne Wiederholung": "Falsch — das Verhalten ist wiederholt und besteht bereits über ein Jahr.",
    "Ausgeprägtes Schuldbewusstsein nach jedem Vorfall": "Falsch — er zeigt explizit wenig Reue.",
    "Vollständig regelkonformes Verhalten in allen Situationen": "Falsch — im Gegenteil ein wiederholtes Muster von Regelverstößen."
  },
  "elementarstoerungen": ["Sozialverhalten", "Impulskontrolle"],
  "erklaerung_kurz": "Ein über mindestens sechs Monate bestehendes Muster aus Diebstahl, Regelverstößen und Aggression bei einem Jugendlichen entspricht einer Störung des Sozialverhaltens.",
  "erklaerung_detail": "Die Störung des Sozialverhaltens (F91) ist durch ein wiederholtes, andauerndes Muster dissozialen, aggressiven oder aufsässigen Verhaltens gekennzeichnet, das die altersentsprechenden sozialen Erwartungen deutlich verletzt und mindestens sechs Monate besteht. Sie gilt als wichtiger Risikofaktor für die spätere Entwicklung einer dissozialen Persönlichkeitsstörung im Erwachsenenalter, wobei nicht alle betroffenen Jugendlichen diese Entwicklung nehmen. Eine frühzeitige multimodale Intervention, oft familienbasiert, verbessert die Prognose deutlich.",
  "hat_diagramm": false
},
{
  "id": 94,
  "vignette": "Mara, 9 Jahre, widersetzt sich seit über einem Jahr fast täglich Anweisungen ihrer Eltern und Lehrer, provoziert gezielt Erwachsene und gibt bei Fehlverhalten meist anderen die Schuld. Sie ist häufig wütend und gereizt, zeigt aber im Gegensatz zu manchen Mitschülern kein aggressives oder kriminelles Verhalten wie Stehlen oder Sachbeschädigung.",
  "icd": "F9",
  "diagnose_text": "Störung mit oppositionellem Trotzverhalten (F91.3)",
  "leitsymptome_richtig": ["Anhaltende Widersetzlichkeit gegenüber Autoritätspersonen", "Gezielt provozierendes Verhalten", "Externalisierung von Schuld", "Fehlen schwerer dissozialer Handlungen wie Diebstahl"],
  "leitsymptome_distraktoren": ["Wiederholte schwere kriminelle Handlungen wie Einbruch", "Vollständig kooperatives Verhalten gegenüber Erwachsenen", "Fehlende Reizbarkeit oder Wut"],
  "leitsymptome_erklaerung": {
    "Anhaltende Widersetzlichkeit gegenüber Autoritätspersonen": "Richtig — das fast tägliche Widersetzen gegenüber Eltern und Lehrern ist das Kernsymptom des oppositionellen Trotzverhaltens.",
    "Gezielt provozierendes Verhalten": "Richtig — das gezielte Provozieren von Erwachsenen zeigt das oppositionelle Verhaltensmuster.",
    "Externalisierung von Schuld": "Richtig — das Schuldzuweisen an andere ist ein typisches Symptom dieser Störung.",
    "Fehlen schwerer dissozialer Handlungen wie Diebstahl": "Richtig — im Unterschied zur Störung des Sozialverhaltens fehlen hier schwere dissoziale oder kriminelle Handlungen.",
    "Wiederholte schwere kriminelle Handlungen wie Einbruch": "Falsch — solche schweren dissozialen Handlungen liegen explizit nicht vor, das würde für F91 (ohne .3) sprechen.",
    "Vollständig kooperatives Verhalten gegenüber Erwachsenen": "Falsch — im Gegenteil ein durchgängig widersetzliches Verhalten.",
    "Fehlende Reizbarkeit oder Wut": "Falsch — sie ist explizit häufig wütend und gereizt."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Anhaltende Widersetzlichkeit, gezielte Provokation und Externalisierung von Schuld ohne schwere dissoziale Handlungen entsprechen einer Störung mit oppositionellem Trotzverhalten.",
  "erklaerung_detail": "Die Störung mit oppositionellem Trotzverhalten (F91.3) ist eine mildere Form innerhalb des Spektrums der Störungen des Sozialverhaltens, bei der trotziges, feindseliges Verhalten gegenüber Autoritätspersonen im Vordergrund steht, ohne dass schwere Verletzungen von Rechten anderer (wie Aggression gegen Personen, Diebstahl, Zerstörung von Eigentum) vorliegen. Sie tritt meist bei jüngeren Kindern auf und kann sich bei einem Teil der Betroffenen im Verlauf zu einer ausgeprägteren Störung des Sozialverhaltens entwickeln, bei vielen bleibt sie aber eine eigenständige, mildere Verlaufsform.",
  "hat_diagramm": false
},
{
  "id": 95,
  "vignette": "Jakob, 8 Jahre, zeigt seit drei Wochen ein wiederholtes, schnelles Blinzeln und ein gelegentliches Schulterzucken, das er kurz unterdrücken kann, aber dann umso heftiger nachholt. Die Familie berichtet, ähnliche, jeweils unterschiedliche Bewegungen habe er schon einmal für einige Wochen vor zwei Jahren gezeigt, die sich dann von selbst zurückbildeten.",
  "icd": "F9",
  "diagnose_text": "Vorübergehende (transitorische) Tic-Störung (F95.0)",
  "leitsymptome_richtig": ["Motorische Tics", "Kurzfristige Unterdrückbarkeit mit anschließender Verstärkung", "Wechselndes Erscheinungsbild der Tics über die Zeit", "Episode unter zwölf Monaten Dauer"],
  "leitsymptome_distraktoren": ["Kombination aus motorischen und vokalen Tics über mehr als ein Jahr", "Vollständige Unmöglichkeit jeder Unterdrückung der Bewegungen", "Erstmaliges Auftreten im hohen Erwachsenenalter"],
  "leitsymptome_erklaerung": {
    "Motorische Tics": "Richtig — Blinzeln und Schulterzucken sind klassische motorische Tics.",
    "Kurzfristige Unterdrückbarkeit mit anschließender Verstärkung": "Richtig — die kurze Unterdrückbarkeit mit nachfolgender Verstärkung ist ein typisches Tic-Merkmal.",
    "Wechselndes Erscheinungsbild der Tics über die Zeit": "Richtig — die früheren, anders aussehenden Bewegungen vor zwei Jahren zeigen das wandelnde Erscheinungsbild, typisch für Tic-Störungen.",
    "Episode unter zwölf Monaten Dauer": "Richtig — sowohl die aktuelle als auch die frühere Episode dauerten jeweils nur einige Wochen, was die Diagnose einer transitorischen statt chronischen Tic-Störung begründet.",
    "Kombination aus motorischen und vokalen Tics über mehr als ein Jahr": "Falsch — es liegen nur motorische Tics vor, keine vokalen, und die Dauer liegt unter einem Jahr.",
    "Vollständige Unmöglichkeit jeder Unterdrückung der Bewegungen": "Falsch — die Tics können kurzfristig unterdrückt werden, auch wenn dies mit nachfolgender Verstärkung einhergeht.",
    "Erstmaliges Auftreten im hohen Erwachsenenalter": "Falsch — die Tics begannen bereits im Kindesalter."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik"],
  "erklaerung_kurz": "Wechselnde, kurzfristig unterdrückbare motorische Tics über jeweils nur einige Wochen entsprechen einer vorübergehenden (transitorischen) Tic-Störung.",
  "erklaerung_detail": "Die vorübergehende Tic-Störung (F95.0) ist durch einzelne oder multiple motorische und/oder vokale Tics gekennzeichnet, die für mindestens vier Wochen, aber nicht länger als zwölf Monate bestehen. Sie ist im Kindesalter relativ häufig und bildet sich oft spontan zurück. Bestehen motorische und vokale Tics gemeinsam über mehr als ein Jahr, ist ein Tourette-Syndrom (F95.2) zu erwägen. Eine spezifische Behandlung ist bei der transitorischen Form meist nicht notwendig, Aufklärung und Beobachtung reichen aus.",
  "hat_diagramm": false
},
{
  "id": 96,
  "vignette": "Leon, 12 Jahre, zeigt seit über zwei Jahren mehrere motorische Tics wie Grimassieren und Kopfschütteln sowie zusätzlich ein unwillkürliches Räuspern und gelegentliches Ausstoßen einzelner Laute. Die Symptomatik schwankt in Intensität, war aber nie für mehr als drei Monate vollständig verschwunden. Er leidet stark unter den Reaktionen seiner Mitschüler.",
  "icd": "F9",
  "diagnose_text": "Tourette-Syndrom, kombinierte vokale und multiple motorische Tic-Störung (F95.2)",
  "leitsymptome_richtig": ["Multiple motorische Tics", "Vokale Tics", "Chronischer Verlauf über mehr als ein Jahr", "Psychosoziale Beeinträchtigung durch Stigmatisierung"],
  "leitsymptome_distraktoren": ["Ausschließlich ein einzelner motorischer Tic ohne vokale Komponente", "Symptomfreies Intervall von mehr als drei Monaten", "Beginn der Symptomatik erst im Erwachsenenalter"],
  "leitsymptome_erklaerung": {
    "Multiple motorische Tics": "Richtig — Grimassieren und Kopfschütteln sind mehrere unterschiedliche motorische Tics.",
    "Vokale Tics": "Richtig — das Räuspern und Ausstoßen von Lauten sind vokale Tics, die zusammen mit motorischen Tics das Tourette-Syndrom kennzeichnen.",
    "Chronischer Verlauf über mehr als ein Jahr": "Richtig — die seit über zwei Jahren bestehende Symptomatik erfüllt das Zeitkriterium für die chronische, kombinierte Tic-Störung.",
    "Psychosoziale Beeinträchtigung durch Stigmatisierung": "Richtig — das Leiden unter den Reaktionen der Mitschüler zeigt die psychosoziale Belastung.",
    "Ausschließlich ein einzelner motorischer Tic ohne vokale Komponente": "Falsch — es liegen sowohl multiple motorische als auch vokale Tics vor.",
    "Symptomfreies Intervall von mehr als drei Monaten": "Falsch — die Symptomatik war explizit nie länger als drei Monate vollständig verschwunden.",
    "Beginn der Symptomatik erst im Erwachsenenalter": "Falsch — Leon ist 12 Jahre alt, die Symptomatik bestand bereits im Kindesalter."
  },
  "elementarstoerungen": ["Antrieb / Psychomotorik", "Affektivität"],
  "erklaerung_kurz": "Multiple motorische Tics kombiniert mit vokalen Tics über mehr als ein Jahr mit erheblicher psychosozialer Belastung entsprechen einem Tourette-Syndrom.",
  "erklaerung_detail": "Das Tourette-Syndrom (F95.2) ist durch das gemeinsame Vorliegen multipler motorischer Tics und mindestens eines vokalen Tics über mehr als ein Jahr gekennzeichnet, mit typischerweise wechselnder Intensität und Lokalisation der Tics im Verlauf. Häufige Komorbiditäten sind ADHS und Zwangsstörungen, die das klinische Bild zusätzlich prägen können. Die psychosoziale Belastung durch Stigmatisierung ist oft erheblich und sollte therapeutisch ebenso berücksichtigt werden wie die Tics selbst, etwa durch Psychoedukation des Umfelds.",
  "hat_diagramm": false
},
{
  "id": 97,
  "vignette": "Noah, 7 Jahre, nässt nachts trotz unauffälliger körperlicher Untersuchung regelmäßig mehrmals pro Woche ein, obwohl er tagsüber die Toilette zuverlässig benutzt. Die Eltern berichten, dass er nie über einen längeren Zeitraum trocken war. Eine organische Ursache wie eine Fehlbildung der Harnwege wurde ausgeschlossen.",
  "icd": "F9",
  "diagnose_text": "Nichtorganische Enuresis nocturna, primärer Typ (F98.0)",
  "leitsymptome_richtig": ["Wiederholtes nächtliches Einnässen", "Fehlende organische Ursache", "Nie über längere Zeit trocken gewesen (primärer Typ)", "Unauffälliges Toilettenverhalten am Tag"],
  "leitsymptome_distraktoren": ["Nachgewiesene anatomische Fehlbildung der Harnwege", "Vorausgehende längere trockene Phase mit anschließendem Rückfall", "Einnässen ausschließlich tagsüber"],
  "leitsymptome_erklaerung": {
    "Wiederholtes nächtliches Einnässen": "Richtig — das mehrmals wöchentliche nächtliche Einnässen ist das Leitsymptom der Enuresis nocturna.",
    "Fehlende organische Ursache": "Richtig — die unauffällige körperliche Untersuchung und der Ausschluss einer Fehlbildung sichern die nichtorganische Genese.",
    "Nie über längere Zeit trocken gewesen (primärer Typ)": "Richtig — da er nie über einen längeren Zeitraum trocken war, liegt der primäre Typ vor.",
    "Unauffälliges Toilettenverhalten am Tag": "Richtig — die zuverlässige Toilettenbenutzung tagsüber zeigt, dass das Problem auf die Nacht begrenzt ist.",
    "Nachgewiesene anatomische Fehlbildung der Harnwege": "Falsch — eine solche Fehlbildung wurde explizit ausgeschlossen.",
    "Vorausgehende längere trockene Phase mit anschließendem Rückfall": "Falsch — das würde den sekundären Typ kennzeichnen, hier liegt der primäre Typ vor, da er nie trocken war.",
    "Einnässen ausschließlich tagsüber": "Falsch — das Einnässen tritt nachts auf, tagsüber ist er trocken."
  },
  "elementarstoerungen": ["Impulskontrolle"],
  "erklaerung_kurz": "Wiederholtes nächtliches Einnässen ohne organische Ursache bei einem Kind, das nie über einen längeren Zeitraum trocken war, entspricht einer primären nichtorganischen Enuresis nocturna.",
  "erklaerung_detail": "Die nichtorganische Enuresis (F98.0) wird diagnostiziert, wenn unwillkürliches Einnässen jenseits des Alters auftritt, in dem Blasenkontrolle erwartet werden kann (üblicherweise ab 5 Jahren), ohne dass eine organische Ursache wie eine Harnwegsfehlbildung, ein Diabetes oder ein Harnwegsinfekt vorliegt. Der primäre Typ (nie trocken gewesen) wird vom sekundären Typ (Rückfall nach einer trockenen Phase von mindestens sechs Monaten) unterschieden, da Letzterer häufiger mit psychosozialen Belastungsfaktoren einhergeht. Verhaltenstherapeutische Verfahren wie das Klingelhosen-Training sind first-line Therapie.",
  "hat_diagramm": false
},
{
  "id": 98,
  "vignette": "Marie, 6 Jahre, kotet trotz unauffälliger körperlicher Untersuchung wiederholt in die Unterhose ein, meist nachmittags nach der Schule. Sie zeigt dabei keine erkennbare Anstrengung wie bei einer Verstopfung, sondern scheint dem Stuhlgang eher ausweichen zu wollen. Familiär bestehen seit der Geburt eines jüngeren Geschwisters vor einem halben Jahr vermehrte Spannungen.",
  "icd": "F9",
  "diagnose_text": "Nichtorganische Enkopresis (F98.1)",
  "leitsymptome_richtig": ["Wiederholtes Einkoten ohne organische Ursache", "Fehlen von Hinweisen auf eine Obstipation", "Zeitlicher Zusammenhang mit psychosozialer Belastung", "Auftreten jenseits des Alters der erwarteten Darmkontrolle"],
  "leitsymptome_distraktoren": ["Nachgewiesene schwere Obstipation als alleinige Ursache", "Vollständiges Fehlen jeglicher familiärer Belastungssituation", "Einkoten ausschließlich nachts im Schlaf"],
  "leitsymptome_erklaerung": {
    "Wiederholtes Einkoten ohne organische Ursache": "Richtig — das wiederholte Einkoten bei unauffälliger körperlicher Untersuchung ist das Leitsymptom der nichtorganischen Enkopresis.",
    "Fehlen von Hinweisen auf eine Obstipation": "Richtig — das Fehlen von Anstrengungszeichen wie bei Verstopfung spricht gegen eine überlaufbedingte Enkopresis und für eine primär psychogene Form.",
    "Zeitlicher Zusammenhang mit psychosozialer Belastung": "Richtig — die Geburt des Geschwisters und die familiären Spannungen sind ein plausibler psychosozialer Auslöser.",
    "Auftreten jenseits des Alters der erwarteten Darmkontrolle": "Richtig — mit 6 Jahren wird üblicherweise eine vollständige Darmkontrolle erwartet, die hier nicht erreicht ist.",
    "Nachgewiesene schwere Obstipation als alleinige Ursache": "Falsch — keine Hinweise auf eine Verstopfung, was eine rein organische Erklärung unwahrscheinlich macht.",
    "Vollständiges Fehlen jeglicher familiärer Belastungssituation": "Falsch — die familiäre Belastung durch das neue Geschwisterkind ist explizit beschrieben.",
    "Einkoten ausschließlich nachts im Schlaf": "Falsch — das Einkoten tritt nachmittags auf, nicht im Schlaf."
  },
  "elementarstoerungen": ["Impulskontrolle", "Affektivität"],
  "erklaerung_kurz": "Wiederholtes Einkoten ohne organische Ursache im zeitlichen Zusammenhang mit einer familiären Belastungssituation entspricht einer nichtorganischen Enkopresis.",
  "erklaerung_detail": "Die nichtorganische Enkopresis (F98.1) bezeichnet wiederholtes, unwillkürliches oder absichtliches Absetzen von Stuhl an unpassenden Orten jenseits des Alters der erwarteten Darmkontrolle, ohne ausreichende organische Erklärung. Sie tritt häufig im Zusammenhang mit psychosozialen Belastungen wie der Geburt eines Geschwisterkindes auf und kann Ausdruck eines unbewussten Regressionsverhaltens sein. Eine sorgfältige somatische Abklärung zum Ausschluss einer Obstipation mit Überlaufenkopresis ist trotzdem obligatorisch, bevor die nichtorganische Genese angenommen wird.",
  "hat_diagramm": false
},
{
  "id": 99,
  "vignette": "Emma, 7 Jahre, weigert sich seit Schulbeginn vor sechs Wochen, ohne ihre Mutter in die Schule zu gehen, hat Bauchschmerzen am Morgen vor dem Unterricht und möchte am liebsten immer in deren Nähe bleiben. Nachts möchte sie nicht mehr allein in ihrem Zimmer schlafen aus Angst, der Mutter könnte etwas zustoßen, während sie getrennt sind.",
  "icd": "F9",
  "diagnose_text": "Emotionale Störung mit Trennungsangst des Kindesalters (F93.0)",
  "leitsymptome_richtig": ["Übermäßige Angst bei Trennung von der Bezugsperson", "Schulvermeidung aus Trennungsangst", "Körperliche Beschwerden vor der Trennung", "Angst um das Wohlergehen der Bezugsperson"],
  "leitsymptome_distraktoren": ["Angst unabhängig von jeder Trennungssituation", "Fehlende körperliche Begleitsymptome", "Symptombeginn bereits vor dem dritten Lebensjahr ohne erkennbaren Auslöser"],
  "leitsymptome_erklaerung": {
    "Übermäßige Angst bei Trennung von der Bezugsperson": "Richtig — die Weigerung, ohne die Mutter in die Schule zu gehen, zeigt die übermäßige Trennungsangst.",
    "Schulvermeidung aus Trennungsangst": "Richtig — die Schulverweigerung ist hier durch die Trennungsangst motiviert, nicht durch die Schule selbst.",
    "Körperliche Beschwerden vor der Trennung": "Richtig — die morgendlichen Bauchschmerzen vor dem Unterricht sind ein typisches somatisches Begleitsymptom der Trennungsangst.",
    "Angst um das Wohlergehen der Bezugsperson": "Richtig — die Sorge, der Mutter könnte etwas zustoßen, ist ein klassisches Symptom der Trennungsangststörung.",
    "Angst unabhängig von jeder Trennungssituation": "Falsch — die Angst ist klar an die Trennung von der Mutter gebunden, nicht generalisiert.",
    "Fehlende körperliche Begleitsymptome": "Falsch — die Bauchschmerzen sind ein klares körperliches Begleitsymptom.",
    "Symptombeginn bereits vor dem dritten Lebensjahr ohne erkennbaren Auslöser": "Falsch — der Beginn liegt klar bei Schulbeginn vor sechs Wochen, mit erkennbarem Auslöser."
  },
  "elementarstoerungen": ["Affektivität"],
  "erklaerung_kurz": "Übermäßige Angst bei Trennung von der Bezugsperson mit Schulvermeidung und körperlichen Beschwerden entspricht einer emotionalen Störung mit Trennungsangst des Kindesalters.",
  "erklaerung_detail": "Die emotionale Störung mit Trennungsangst des Kindesalters (F93.0) wird diagnostiziert, wenn die Angst vor Trennung von wichtigen Bezugspersonen das altersentsprechende Maß deutlich übersteigt und zu Vermeidungsverhalten wie Schulverweigerung sowie körperlichen Symptomen führt. Ein gewisses Maß an Trennungsangst ist im Vorschulalter entwicklungsnormal; pathologisch wird sie durch Ausmaß, Dauer und die daraus resultierende Funktionsbeeinträchtigung. Die Abgrenzung zur generalisierten Angststörung liegt in der klaren Fokussierung der Angst auf die Trennungssituation.",
  "hat_diagramm": false
},
{
  "id": 100,
  "vignette": "Lina, 6 Jahre, spricht zu Hause mit der Familie ganz normal und ausführlich, verstummt aber vollständig, sobald sie sich in der Schule oder bei fremden Personen befindet, selbst bei einfachen Fragen der Lehrerin. Sie kommuniziert dort höchstens durch Nicken oder Kopfschütteln. Eine Hör- oder Sprachentwicklungsstörung wurde ausgeschlossen, das Verhalten besteht seit dem Kindergarteneintritt.",
  "icd": "F9",
  "diagnose_text": "Elektiver Mutismus (F94.0)",
  "leitsymptome_richtig": ["Situationsspezifisches Schweigen", "Normale Sprachfähigkeit im vertrauten Umfeld", "Nichtverbale Kommunikation in der gemiedenen Situation", "Fehlende organische Sprach- oder Hörstörung"],
  "leitsymptome_distraktoren": ["Generalisiertes Schweigen in allen Situationen einschließlich zu Hause", "Nachgewiesene Hörstörung als Ursache", "Vollständig fehlende Sprachentwicklung von Geburt an"],
  "leitsymptome_erklaerung": {
    "Situationsspezifisches Schweigen": "Richtig — das Verstummen ausschließlich in der Schule und bei Fremden zeigt die Situationsspezifität des Mutismus.",
    "Normale Sprachfähigkeit im vertrauten Umfeld": "Richtig — das normale, ausführliche Sprechen zu Hause zeigt, dass die Sprachfähigkeit grundsätzlich intakt ist.",
    "Nichtverbale Kommunikation in der gemiedenen Situation": "Richtig — das Nicken oder Kopfschütteln als Ersatz für Sprache in der Schule zeigt die erhaltene, aber nicht-verbale Kommunikationsbereitschaft.",
    "Fehlende organische Sprach- oder Hörstörung": "Richtig — eine organische Ursache wurde explizit ausgeschlossen, was die psychogene Natur des Mutismus stützt.",
    "Generalisiertes Schweigen in allen Situationen einschließlich zu Hause": "Falsch — zu Hause spricht sie normal, das Schweigen ist auf bestimmte Situationen begrenzt.",
    "Nachgewiesene Hörstörung als Ursache": "Falsch — eine Hörstörung wurde explizit ausgeschlossen.",
    "Vollständig fehlende Sprachentwicklung von Geburt an": "Falsch — die Sprachentwicklung ist zu Hause normal, kein genereller Sprachmangel."
  },
  "elementarstoerungen": ["Affektivität", "Sozialverhalten"],
  "erklaerung_kurz": "Situationsspezifisches Schweigen außerhalb des vertrauten familiären Umfelds bei grundsätzlich intakter Sprachfähigkeit entspricht einem elektiven Mutismus.",
  "erklaerung_detail": "Der elektive (selektive) Mutismus (F94.0) ist durch ein konsistentes Schweigen in bestimmten, meist sozial fordernden Situationen wie Schule oder bei Fremden gekennzeichnet, während in vertrauter Umgebung normal gesprochen wird, und ist nicht durch eine Sprach-, Hör- oder andere Entwicklungsstörung erklärbar. Er wird häufig als eine Form ausgeprägter sozialer Angst im Kindesalter verstanden und tritt oft erstmals beim Eintritt in Kindergarten oder Schule auf. Eine verhaltenstherapeutische Behandlung mit schrittweiser Annäherung an die gemiedenen Sprechsituationen ist die Therapie der Wahl.",
  "hat_diagramm": false
}

];
