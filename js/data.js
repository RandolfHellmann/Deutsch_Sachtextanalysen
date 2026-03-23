var TYPES = [
  { name: "Faktenargument", short: "FA", color: "#E8590C", def: "Stützt sich auf überprüfbare Tatsachen wie Statistiken, Studien oder Untersuchungen.", bsp: "70 % aller 14-Jährigen haben unbeaufsichtigten Zugang zu mobilem Internet.", sig: "Zahlen, Prozente, Studien, Untersuchungen, Statistiken", icon: "📊" },
  { name: "Autoritätsargument", short: "AutA", color: "#7048E8", def: "Beruft sich auf die Aussage einer anerkannten Autorität oder Institution.", bsp: "Der Literaturwissenschaftler J. Gottschall bezeichnet den Menschen als 'Storytelling Animal'.", sig: "Experten, Professoren, Institute, 'laut ...', 'nach Ansicht von ...'", icon: "🎓" },
  { name: "Normatives Argument", short: "NA", color: "#1098AD", def: "Beruht auf allgemein akzeptierten Wertmaßstäben oder moralischen Normen.", bsp: "Auch unbequeme Meinungen haben ihre Berechtigung — Diskurse sollten offen sein.", sig: "Werte, Moral, 'sollte', 'es ist richtig/falsch', Gerechtigkeit", icon: "⚖️" },
  { name: "Analogisierendes Argument", short: "AnA", color: "#37B24D", def: "Vergleicht den Sachverhalt mit einem ähnlichen, um die These zu stützen.", bsp: "Das Internet funktioniert wie eine Großstadt — also braucht es klare Regeln.", sig: "'wie', 'vergleichbar mit', 'genauso wie', 'ähnlich'", icon: "🔗" },
  { name: "Indirektes Argument", short: "IA", color: "#F59F00", def: "Zeigt, dass die Gegenposition unplausibel ist oder zu negativen Konsequenzen führt.", bsp: "Ohne staatliche Regulierung überlässt man es Unternehmen, welche Inhalte gelöscht werden.", sig: "'Wenn man nicht ...', 'ohne ...', Gegenposition wird widerlegt", icon: "🔄" },
  { name: "Plausibilitätsargument", short: "PA", color: "#D6336C", def: "Bezieht sich auf Lebenserfahrung, gesunden Menschenverstand oder Tradition.", bsp: "Gerade für junge Menschen können soziale Medien zur Sucht werden — das kennt jeder.", sig: "'jeder weiß', Alltagserfahrung, Gewohnheit, 'es ist bekannt'", icon: "💡" }
];

var DIFF = {
  "0-1": "Keine Autorität zitiert — hier stehen überprüfbare Daten im Vordergrund.",
  "0-2": "Kein moralisches Prinzip, sondern messbare Fakten.",
  "0-3": "Kein Vergleich — konkrete Zahlen.",
  "0-4": "Gegenposition wird nicht widerlegt, sondern eine Tatsache belegt.",
  "0-5": "Keine Alltagserfahrung — konkrete, überprüfbare Quelle.",
  "1-0": "Keine Zahlen — eine anerkannte Person oder Institution wird zitiert.",
  "1-2": "Kein Wertmaßstab — Aussage einer Fachautorität.",
  "1-3": "Kein Vergleich — die Reputation der Autorität überzeugt.",
  "1-4": "Gegenposition wird nicht widerlegt — Autorität wird herangezogen.",
  "1-5": "Kein Erfahrungswissen — gezielt eine Fachautorität.",
  "2-0": "Keine überprüfbaren Daten — ein moralisches SOLLEN.",
  "2-1": "Keine bestimmte Autorität — ein moralisches Prinzip an sich.",
  "2-3": "Kein Vergleich — ein Wertmaßstab.",
  "2-4": "Gegenposition wird nicht negativ dargestellt — ein Wert wird eingefordert.",
  "2-5": "Nicht 'so ist es halt', sondern 'so sollte es sein'.",
  "3-0": "Keine Zahlen — ein bildhafter Vergleich.",
  "3-1": "Keine Autorität — ein Vergleich.",
  "3-2": "Kein moralisches Prinzip — ein Vergleich mit anderer Situation.",
  "3-4": "Gegenposition wird nicht widerlegt — ein Vergleich stützt die These.",
  "3-5": "Keine Alltagserfahrung — ein konkreter Vergleich.",
  "4-0": "Keine überprüfbaren Daten — Gegenposition wird als problematisch gezeigt.",
  "4-1": "Keine Autorität — Konsequenz der Gegenposition wird aufgezeigt.",
  "4-2": "Kein moralisches Prinzip — Gegenposition wird durch negative Folgen entkräftet.",
  "4-3": "Kein Vergleich — Gegenposition wird als schädlich entlarvt.",
  "4-5": "Keine Alltagserfahrung — die Gegenposition wird entkräftet.",
  "5-0": "Keine Studie oder Statistik — Erfahrungswissen.",
  "5-1": "Keine bestimmte Autorität — Appell an das, was 'jeder weiß'.",
  "5-2": "Kein moralisches SOLLEN — Beobachtung aus der Lebenserfahrung.",
  "5-3": "Kein Vergleich — gemeinsame Erfahrung.",
  "5-4": "Gegenposition wird nicht widerlegt — Erfahrungswissen."
};

var AQ = [
  { t: "Eine Studie der Universität Hamburg hat gezeigt, dass 85 % der Jugendlichen täglich mehr als drei Stunden soziale Medien nutzen.", a: 0, x: "Konkrete Studie mit Prozentzahlen." },
  { t: "Laut einer Befragung des Digitalverbands Bitkom nutzen 98 % der 16- bis 18-Jährigen ein Smartphone.", a: 0, x: "Befragungsergebnis mit konkreter Prozentzahl." },
  { t: "Nach einer Erhebung des Statistischen Bundesamts ist die Zahl der Cybermobbing-Fälle seit 2019 um 34 % gestiegen.", a: 0, x: "Offizielle Statistik mit genauer Zahl." },
  { t: "Dem Spiegel-Journalisten Claas Relotius wurde 2018 nachgewiesen, dass er Interviews und Reportagen frei erfunden hatte.", a: 0, x: "Überprüfbarer, dokumentierter Fall." },
  { t: "Einer Untersuchung des MIT zufolge verbreiten sich Falschmeldungen auf Twitter sechsmal schneller als korrekte Nachrichten.", a: 0, x: "Wissenschaftliche Untersuchung mit Zahlenverhältnis." },
  { t: "Die JIM-Studie 2023 belegt, dass 94 % der 12- bis 19-Jährigen täglich online sind.", a: 0, x: "Benannte Studie mit Prozentzahl." },
  { t: "Im Jahr 2022 wurden laut BKA über 130.000 Fälle von Internetkriminalität registriert.", a: 0, x: "Offizielle Kriminalstatistik." },
  { t: "Eine Auswertung der Universität Oxford ergab, dass organisierte Desinformationskampagnen in 81 Ländern nachgewiesen wurden.", a: 0, x: "Universitäre Auswertung mit Länderzahl." },
  { t: "Der Reuters Digital News Report zeigt, dass das Vertrauen in Nachrichten in Deutschland bei nur 50 % liegt.", a: 0, x: "Benannter Report mit Prozentzahl." },
  { t: "Nach Angaben von Statista verbringen Deutsche durchschnittlich 89 Minuten täglich in sozialen Medien.", a: 0, x: "Statistikportal mit Minutenzahl." },
  { t: "Laut Eurobarometer halten 73 % der EU-Bürger Desinformation für ein Problem für die Demokratie.", a: 0, x: "Europaweite Umfrage mit Prozentwert." },
  { t: "Eine Langzeitstudie der Universität Mainz hat ergeben, dass die Mediennutzung Jugendlicher seit 2010 um 40 % gestiegen ist.", a: 0, x: "Langzeitstudie mit Prozentangabe." },
  { t: "Die Polizeiliche Kriminalstatistik verzeichnete 2023 einen Anstieg von Hasspostings um 22 %.", a: 0, x: "Amtliche Statistik mit Prozentsteigerung." },
  { t: "Nach einer Forsa-Umfrage sind 67 % der Eltern besorgt über den Medienkonsum ihrer Kinder.", a: 0, x: "Meinungsforschung mit konkreter Zahl." },
  { t: "Die WHO stuft exzessive Nutzung digitaler Medien seit 2018 als potenzielles Gesundheitsrisiko ein.", a: 0, x: "Nachprüfbare Einstufung durch internationale Organisation." },
  { t: "Einer Analyse von NewsGuard zufolge verbreiteten 2023 über 700 Websites systematisch Desinformation in der EU.", a: 0, x: "Analyseergebnisse mit Zahlen." },
  { t: "Das Pew Research Center ermittelte, dass 62 % der US-Amerikaner ihre Nachrichten über soziale Medien beziehen.", a: 0, x: "Forschungsinstitut mit Prozentwert." },
  { t: "Der Kommunikationswissenschaftler Bernhard Pörksen warnt vor der manipulativen Kraft von Narrativen.", a: 1, x: "Berufung auf anerkannten Wissenschaftler." },
  { t: "Die Bundeszentrale für politische Bildung betont die Bedeutung von Medienkompetenz im digitalen Zeitalter.", a: 1, x: "Anerkannte staatliche Institution als Autorität." },
  { t: "Der Literaturwissenschaftler Jonathan Gottschall bezeichnet den Menschen als das Lebewesen, das Geschichten erzählt.", a: 1, x: "Verweis auf Fachwissenschaftler." },
  { t: "Die Hochschule für Medien und Kommunikation rückte die Risiken sozialer Medien in den Fokus.", a: 1, x: "Hochschule als kompetente Institution." },
  { t: "Laut dem Medienwissenschaftler Marshall McLuhan formt das Medium selbst die Botschaft stärker als der Inhalt.", a: 1, x: "Berufung auf berühmten Medientheoretiker." },
  { t: "Die Linguistin Elisabeth Wehling betont, dass sprachliche Frames unsere politische Wahrnehmung unbewusst steuern.", a: 1, x: "Fachwissenschaftlerin als Expertin." },
  { t: "Der Soziologe Niklas Luhmann beschrieb Massenmedien als Systeme, die Realität nicht abbilden, sondern konstruieren.", a: 1, x: "Berufung auf anerkannten Soziologen." },
  { t: "Nach Einschätzung des Bundesverfassungsgerichts ist die Pressefreiheit ein unverzichtbares Element der demokratischen Ordnung.", a: 1, x: "Höchstes deutsches Gericht als Autorität." },
  { t: "Der Philosoph Jürgen Habermas sieht in der öffentlichen Debatte die Grundlage einer funktionierenden Demokratie.", a: 1, x: "Berufung auf renommierten Philosophen." },
  { t: "Die UNESCO fordert in ihren Leitlinien eine umfassende Förderung von Medienkompetenz weltweit.", a: 1, x: "Internationale Organisation als Autorität." },
  { t: "Der Psychologe Daniel Kahneman hat nachgewiesen, dass Menschen systematisch anfällig für kognitive Verzerrungen sind.", a: 1, x: "Verweis auf Nobelpreisträger." },
  { t: "Die Stiftung Warentest rät Verbrauchern, Nachrichtenquellen stets kritisch zu hinterfragen.", a: 1, x: "Allgemein respektierte Institution." },
  { t: "Der Historiker Yuval Noah Harari argumentiert, dass Geschichten die mächtigste Kraft in der menschlichen Gesellschaft sind.", a: 1, x: "International bekannter Autor." },
  { t: "Laut dem Presserat verstößt die bewusste Vermischung von Nachricht und Meinung gegen den Pressekodex.", a: 1, x: "Presserat als Selbstregulierungsorgan." },
  { t: "Die Medienpädagogin Paula Bleckmann empfiehlt, Kindern erst ab dem Grundschulalter Zugang zu digitalen Medien zu geben.", a: 1, x: "Berufung auf Fachexpertin." },
  { t: "Nach Auffassung des Ethikrats sollte der Einsatz von KI in der Nachrichtenproduktion transparent gekennzeichnet werden.", a: 1, x: "Ethikrat als institutionelle Autorität." },
  { t: "Der Journalist Heribert Prantl sieht in der Boulevardisierung der Medien eine Gefahr für die Demokratie.", a: 1, x: "Anerkannter Journalist als Fachstimme." },
  { t: "Jeder Mensch hat das Recht auf freien Zugang zu Informationen — Zensur ist grundsätzlich abzulehnen.", a: 2, x: "Berufung auf Grundrecht der Informationsfreiheit." },
  { t: "In einer Demokratie muss die Meinungsfreiheit auch dann gelten, wenn die geäußerten Ansichten unbequem sind.", a: 2, x: "Verweis auf Grundwert der Meinungsfreiheit." },
  { t: "Auch unbequeme Meinungen haben ihre Berechtigung, um Diskurse zu öffnen und neue Sichtweisen zu ermöglichen.", a: 2, x: "Appell an den Wert offener Diskurse — moralisches SOLLEN." },
  { t: "Es ist die Pflicht des Staates, seine Bürger vor Manipulation und Desinformation zu schützen.", a: 2, x: "Berufung auf staatliche Schutzpflicht." },
  { t: "Die Würde des Menschen ist unantastbar — deshalb darf Berichterstattung niemals die Privatsphäre Einzelner verletzen.", a: 2, x: "Verfassungsgrundsatz als moralische Norm." },
  { t: "Kinder und Jugendliche verdienen besonderen Schutz vor schädlichen Medieninhalten.", a: 2, x: "Berufung auf Wert des Jugendschutzes." },
  { t: "Journalismus sollte der Wahrheit verpflichtet sein und nicht wirtschaftlichen Interessen dienen.", a: 2, x: "Werturteil über das SOLLEN des Journalismus." },
  { t: "Es gehört zur Verantwortung jedes Einzelnen, Informationen vor dem Teilen auf ihre Richtigkeit zu prüfen.", a: 2, x: "Berufung auf individuelle Verantwortung." },
  { t: "Demokratische Gesellschaften haben die Verpflichtung, Vielfalt in der Medienlandschaft sicherzustellen.", a: 2, x: "Gesellschaftliche Verpflichtung." },
  { t: "Es ist ungerecht, wenn einzelne Konzerne darüber entscheiden, welche Informationen Millionen Menschen erreichen.", a: 2, x: "Berufung auf Gerechtigkeit." },
  { t: "Die Wahrheit zu sagen ist eine moralische Grundpflicht, die auch für Medien gelten muss.", a: 2, x: "Pflicht zur Wahrhaftigkeit." },
  { t: "Öffentlich-rechtliche Medien sollten allen Bevölkerungsgruppen gleichermaßen zugänglich sein.", a: 2, x: "Berufung auf Gleichheit und Teilhabe." },
  { t: "Es ist nicht hinnehmbar, dass Algorithmen ohne demokratische Kontrolle über den Informationsfluss entscheiden.", a: 2, x: "Demokratisches Kontrollprinzip." },
  { t: "Pressefreiheit ist ein unveräußerliches Gut und darf nicht durch wirtschaftliche Abhängigkeiten ausgehöhlt werden.", a: 2, x: "Pressefreiheit als unveräußerlicher Wert." },
  { t: "Es widerspricht dem Fairnessgebot, Gegenmeinungen in einer Debatte systematisch auszuschließen.", a: 2, x: "Berufung auf Fairness." },
  { t: "Bildung ist ein Menschenrecht — deshalb muss Medienkompetenz Teil jedes Lehrplans sein.", a: 2, x: "Vom Menschenrecht wird Forderung abgeleitet." },
  { t: "Transparenz gegenüber der Öffentlichkeit sollte für jede Regierung selbstverständlich sein.", a: 2, x: "Berufung auf Transparenz als Wert." },
  { t: "Fake News verbreiten sich im Internet wie ein Virus in einer Menschenmenge — schnell und unkontrollierbar.", a: 3, x: "Vergleich mit Virusverbreitung." },
  { t: "Die Presse funktioniert in einer Demokratie wie ein Wachhund — sie muss die Mächtigen kontrollieren.", a: 3, x: "Vergleich Presse/Wachhund." },
  { t: "Das Internet funktioniert wie eine Großstadt — also braucht es klare Regeln.", a: 3, x: "Vergleich Internet/Großstadt." },
  { t: "Soziale Medien ohne Regulierung sind wie ein Straßenverkehr ohne Ampeln — Chaos ist vorprogrammiert.", a: 3, x: "Vergleich mit Straßenverkehr." },
  { t: "Einen Algorithmus entscheiden zu lassen, welche Nachrichten wir sehen, ist so, als würde man einem Fremden die Tageszeitung zusammenstellen lassen.", a: 3, x: "Vergleich Algorithmus/Fremder." },
  { t: "Narrative wirken auf das Publikum wie ein Magnet auf Eisenspäne — sie ordnen alles in eine Richtung.", a: 3, x: "Naturwissenschaftlicher Vergleich." },
  { t: "Clickbait-Überschriften funktionieren wie Köder beim Angeln — sie locken an, ohne den wahren Inhalt preiszugeben.", a: 3, x: "Vergleich mit Angeln." },
  { t: "Ein Shitstorm in sozialen Medien breitet sich aus wie ein Lauffeuer im trockenen Wald.", a: 3, x: "Vergleich mit Lauffeuer." },
  { t: "Die Filterblase ist wie eine Echokammer — man hört nur noch das eigene Echo.", a: 3, x: "Vergleich Filterblase/Echokammer." },
  { t: "Desinformation ist wie Gift: In kleinen Dosen kaum spürbar, aber auf Dauer zerstörerisch.", a: 3, x: "Vergleich mit Gift." },
  { t: "Medien ohne Faktenchecker sind wie ein Flugzeug ohne Sicherheitskontrolle.", a: 3, x: "Vergleich mit Flugsicherheit." },
  { t: "Eine Demokratie ohne freie Presse ist wie ein Körper ohne Immunsystem.", a: 3, x: "Biologischer Vergleich." },
  { t: "Populistische Reden funktionieren wie Werbeslogans — einfach, eingängig und auf Emotion ausgerichtet.", a: 3, x: "Vergleich mit Werbung." },
  { t: "Die Macht der Bilder wirkt wie eine Lupe: Sie vergrößert Einzelaspekte und blendet den Rest aus.", a: 3, x: "Vergleich mit Lupe." },
  { t: "Propaganda funktioniert wie steter Tropfen, der den Stein höhlt — durch Wiederholung setzt sie sich fest.", a: 3, x: "Sprichwort als Vergleich." },
  { t: "Meinungsfreiheit ohne Verantwortung ist wie ein Auto ohne Bremsen.", a: 3, x: "Vergleich mit bremslosem Auto." },
  { t: "Soziale Medien sind für die politische Diskussion das, was das Megafon für den Marktschreier ist.", a: 3, x: "Vergleich soziale Medien/Megafon." },
  { t: "Verzichtet man komplett auf die Regulierung sozialer Medien, überlässt man die Kontrolle den Konzernen.", a: 4, x: "Gegenposition wird als problematisch dargestellt." },
  { t: "Wer Desinformation nicht aktiv bekämpft, nimmt in Kauf, dass das Vertrauen in Medien erodiert.", a: 4, x: "Negative Konsequenz des Nicht-Handelns." },
  { t: "Wenn man auf staatliche Regulierung verzichtet, überlässt man es der Willkür großer Unternehmen, welche Inhalte gelöscht werden.", a: 4, x: "Verzicht führt zu unerwünschtem Ergebnis." },
  { t: "Wer journalistische Standards abschafft, öffnet Tür und Tor für Propaganda.", a: 4, x: "Gegenteil der These wird als gefährlich entlarvt." },
  { t: "Ohne kritische Medienerziehung werden junge Menschen schutzlos der Desinformation ausgeliefert.", a: 4, x: "Fehlen von Medienerziehung hat negative Folgen." },
  { t: "Wer Falschmeldungen unwidersprochen lässt, riskiert, dass sie als Wahrheit akzeptiert werden.", a: 4, x: "Nicht-Handeln hat negative Konsequenz." },
  { t: "Schafft man den öffentlich-rechtlichen Rundfunk ab, verliert die Gesellschaft eine unabhängige Informationsquelle.", a: 4, x: "Abschaffung hat negativen Effekt." },
  { t: "Ohne Pressefreiheit gäbe es keine unabhängige Kontrolle der Regierung.", a: 4, x: "Fehlen von Pressefreiheit wird als gefährlich aufgezeigt." },
  { t: "Wer auf Quellenangaben verzichtet, macht es unmöglich, Informationen zu überprüfen.", a: 4, x: "Gegenposition als problematisch entlarvt." },
  { t: "Lässt man Algorithmen unkontrolliert Inhalte kuratieren, verstärkt man Extreme und Polarisierung.", a: 4, x: "Nicht-Eingreifen hat negative Konsequenz." },
  { t: "Wenn Medienkompetenz nicht gelehrt wird, sind Nutzer den Manipulationstechniken schutzlos ausgesetzt.", a: 4, x: "Abwesenheit hat negative Folgen." },
  { t: "Wer den Einfluss von Lobbyisten auf Medien ignoriert, akzeptiert stillschweigend verzerrte Berichterstattung.", a: 4, x: "Nicht-Handeln als stille Zustimmung." },
  { t: "Streicht man die Förderung lokaler Medien, sterben ganze Regionen informationell aus.", a: 4, x: "Streichung hat negativen Effekt." },
  { t: "Wer Hassrede nicht konsequent verfolgt, signalisiert den Tätern Folgenlosigkeit.", a: 4, x: "Untätigkeit als negatives Signal." },
  { t: "Ohne Kennzeichnungspflicht für KI-Inhalte wird es unmöglich, Fakt von Fiktion zu unterscheiden.", a: 4, x: "Fehlen einer Regelung hat negative Konsequenz." },
  { t: "Wer auf Satire verzichtet, nimmt der Gesellschaft ein wichtiges Ventil für politische Kritik.", a: 4, x: "Verzicht als Verlust." },
  { t: "Wer selbst einmal auf eine Falschmeldung hereingefallen ist, weiß, wie überzeugend solche Geschichten wirken.", a: 5, x: "Appell an persönliche Erfahrung." },
  { t: "Es ist allgemein bekannt, dass Geschichten seit Urzeiten das zentrale Medium menschlicher Kommunikation sind.", a: 5, x: "Allgemeines Wissen ohne Quelle." },
  { t: "Gerade für junge Menschen können soziale Medien zur Sucht werden — das macht es schwierig, auch nur kurz ohne Smartphone auszukommen.", a: 5, x: "Alltägliche Beobachtung." },
  { t: "Jeder, der schon einmal eine packende Geschichte gehört hat, weiß, wie leicht man die kritische Distanz verliert.", a: 5, x: "Universelle Alltagserfahrung." },
  { t: "Dass Menschen sich lieber an eine gute Geschichte erinnern als an nüchterne Fakten, ist seit jeher bekannt.", a: 5, x: "Tradition und Erfahrungswissen ohne Quelle." },
  { t: "Man merkt es im Alltag: Schlagzeilen mit starken Emotionen werden häufiger geteilt als sachliche Berichte.", a: 5, x: "Alltägliche Beobachtung." },
  { t: "Kinder nehmen sich Vorbilder aus den Medien — das war schon immer so und wird sich nicht ändern.", a: 5, x: "Berufung auf Tradition." },
  { t: "Wer regelmäßig Nachrichten schaut, hat sicher schon bemerkt, wie oft dieselben Bilder wiederverwendet werden.", a: 5, x: "Persönliche Medienbeobachtung." },
  { t: "Es liegt in der Natur des Menschen, dramatischen Geschichten mehr Aufmerksamkeit zu schenken als trockenen Berichten.", a: 5, x: "Berufung auf 'menschliche Natur'." },
  { t: "Im Bekanntenkreis kennt wohl jeder jemanden, der eine Falschmeldung ungeprüft weiterverbreitet hat.", a: 5, x: "Erfahrung im eigenen Umfeld." },
  { t: "Dass Bilder stärker wirken als Worte, ist eine Erfahrung, die wir alle seit der Kindheit kennen.", a: 5, x: "Universelle Kindheitserfahrung." },
  { t: "Es überrascht niemanden, dass Menschen eher Quellen vertrauen, die ihre eigene Meinung bestätigen.", a: 5, x: "Berufung auf Alltagswissen." },
  { t: "Schon unsere Großeltern wussten: Wer die Zeitung macht, bestimmt, was die Leute denken.", a: 5, x: "Generationenübergreifende Erfahrung." },
  { t: "Jeder Lehrer weiß aus Erfahrung, dass Schüler mit Geschichten besser lernen als mit Faktenaufzählungen.", a: 5, x: "Berufserfahrung als Alltagswissen." },
  { t: "Dass Gerüchte sich schneller verbreiten als Richtigstellungen, ist eine Beobachtung, die so alt ist wie die Menschheit.", a: 5, x: "Uralte Beobachtung ohne Beleg." },
  { t: "Man braucht kein Experte zu sein, um zu erkennen, dass reißerische Überschriften vor allem Aufmerksamkeit erzeugen sollen.", a: 5, x: "Berufung auf 'gesunden Menschenverstand'." }
];

var RS = [
  {
    these: "Soziale Medien sollten für unter 16-Jährige verboten werden.",
    args: [
      { text: "Laut einer DAK-Studie sind 2,6 Millionen Minderjährige in Deutschland durch Social Media suchtgefährdet.", why: "Faktenargument mit konkreter Zahl aus benannter Studie." },
      { text: "Die Bundesärztekammer warnt ausdrücklich vor den psychischen Folgen exzessiver Social-Media-Nutzung bei Minderjährigen.", why: "Relevante Fachautorität — Ärzte als Experten." },
      { text: "Ohne Altersbeschränkung sind Kinder Cybermobbing und verstörenden Inhalten schutzlos ausgeliefert.", why: "Indirektes Argument — plausibel, aber ohne Beleg." },
      { text: "Früher sind Kinder auch ohne soziale Medien groß geworden und waren glücklicher.", why: "Nostalgie-basierte Alltagsbehauptung — nicht belegbar." }
    ],
    erk: "Konkrete Daten schlagen Expertenaussagen, die wiederum stärker sind als unbelegte Schlussfolgerungen."
  },
  {
    these: "Medienkompetenz sollte ein Pflichtfach in Schulen werden.",
    args: [
      { text: "Eine PISA-Sonderstudie zeigt, dass nur 45 % der 15-Jährigen Fakten von Meinungen in Online-Texten unterscheiden können.", why: "Internationale Studie mit Prozentsatz." },
      { text: "Der Deutsche Lehrerverband fordert seit Jahren ein eigenständiges Fach für Medienkompetenz.", why: "Relevanter Fachverband als Autorität." },
      { text: "Bildung ist ein Menschenrecht — dazu gehört heute auch der kompetente Umgang mit Medien.", why: "Normatives Argument — moralisch stark, aber abstrakter." },
      { text: "Jeder Lehrer weiß, dass Schüler kaum noch zwischen seriösen und unseriösen Quellen unterscheiden.", why: "Alltagsbeobachtung ohne Beleg." }
    ],
    erk: "Die PISA-Daten belegen das Problem konkret. Der Lehrerverband stützt institutionell. Das normative Argument ist gültig, aber weniger spezifisch."
  },
  {
    these: "Fake News gefährden die Demokratie.",
    args: [
      { text: "Einer MIT-Untersuchung zufolge verbreiten sich Falschmeldungen sechsmal schneller als korrekte Nachrichten.", why: "Konkrete Forschungsergebnisse mit Verhältniszahl." },
      { text: "In einer Demokratie haben Bürger das Recht auf wahrheitsgemäße Information als Grundlage ihrer Wahlentscheidung.", why: "Starkes normatives Argument — direkt relevant." },
      { text: "Der Medienwissenschaftler Pörksen bezeichnet Fake News als eine der größten Bedrohungen für den öffentlichen Diskurs.", why: "Fachautorität — relevant, aber weniger spezifisch." },
      { text: "Wer schon einmal auf eine Falschmeldung hereingefallen ist, weiß, wie schwer es ist, die Wahrheit danach durchzusetzen.", why: "Plausibilitätsargument — nachvollziehbar, aber anekdotisch." }
    ],
    erk: "Das normative Argument ist hier stärker als das Autoritätsargument, weil es direkt den Kern der These trifft. Relevanz kann die Reihenfolge durchbrechen!"
  },
  {
    these: "Öffentlich-rechtlicher Rundfunk ist unverzichtbar.",
    args: [
      { text: "Länder ohne öffentlich-rechtliche Medien weisen laut einer Oxford-Studie ein um 30 % niedrigeres Niveau politischer Informiertheit auf.", why: "Internationale Vergleichsstudie mit Prozentzahl." },
      { text: "Das Bundesverfassungsgericht hat den öffentlich-rechtlichen Rundfunk als wesentlich für die demokratische Meinungsbildung eingestuft.", why: "Höchste juristische Autorität." },
      { text: "Ohne öffentlich-rechtliche Medien wäre die Nachrichtenlandschaft vollständig von kommerziellen Interessen bestimmt.", why: "Indirektes Argument — logisch, aber ohne Beleg." },
      { text: "Viele ältere Menschen sind auf ARD und ZDF angewiesen, weil sie keine anderen Nachrichtenquellen nutzen.", why: "Alltagsbeobachtung, zu eng auf eine Zielgruppe begrenzt." }
    ],
    erk: "Die Oxford-Studie liefert den stärksten Beleg. Das BVerfG-Urteil ist institutionell gewichtig. Das indirekte Argument ist logisch, aber spekulativ."
  },
  {
    these: "Journalisten sollten stärker für Falschberichterstattung haftbar gemacht werden.",
    args: [
      { text: "Im Fall Claas Relotius wurde nachgewiesen, dass jahrelang frei erfundene Reportagen im Spiegel erschienen.", why: "Konkreter, dokumentierter Beispielfall." },
      { text: "Ohne wirksame Haftung haben Journalisten keinen Anreiz, ihre Fakten sorgfältig zu prüfen.", why: "Indirektes Argument — hier stark, weil die Logik direkt einleuchtet." },
      { text: "Der Presserat mahnt, dass journalistische Sorgfaltspflicht die Grundlage des Berufs ist.", why: "Autorität — relevant, aber allgemein gehalten." },
      { text: "Jeder kennt Fälle, in denen eine falsche Nachricht das Leben eines Menschen ruiniert hat.", why: "Plausibilitätsargument — emotional, aber vage." }
    ],
    erk: "Der Relotius-Fall ist ein konkreter Beweis. Das indirekte Argument ist hier besonders stark, weil der logische Schluss direkt einleuchtet."
  },
  {
    these: "Algorithmen sozialer Medien sollten transparent gemacht werden.",
    args: [
      { text: "Laut einer EU-Studie sehen 64 % der Nutzer durch Algorithmen bevorzugt polarisierende Inhalte.", why: "Faktenargument mit EU-Studie und Prozentzahl." },
      { text: "Es ist ein demokratisches Grundrecht zu wissen, nach welchen Kriterien Informationen gefiltert werden.", why: "Normatives Argument — direkt auf die These bezogen." },
      { text: "Die EU-Kommission fordert in ihrem Digital Services Act mehr Transparenz bei algorithmischen Entscheidungen.", why: "Institutionelle Autorität — unterstützend." },
      { text: "Ohne Transparenz können Konzerne unbemerkt die öffentliche Meinung lenken.", why: "Indirektes Argument — nachvollziehbar, aber unspezifisch." }
    ],
    erk: "Die EU-Studie belegt das Problem mit Daten. Das normative Argument trifft den Kern der Forderung. Die EU-Kommission unterstützt. Das indirekte Argument ist zu vage."
  },
  {
    these: "Politische Werbung in sozialen Medien sollte verboten werden.",
    args: [
      { text: "Eine Analyse von Mozilla zeigt, dass 2022 über 39 % der politischen Anzeigen auf Facebook gegen die eigenen Transparenzrichtlinien verstießen.", why: "Konkrete Analyse mit Prozentzahl." },
      { text: "Die Würde des demokratischen Prozesses verbietet es, Wähler mit gezielt irreführenden Anzeigen zu manipulieren.", why: "Starkes normatives Argument." },
      { text: "Wer politische Werbung in sozialen Medien zulässt, gibt finanzkräftigen Akteuren unverhältnismäßig viel Einfluss.", why: "Indirektes Argument — logisch, aber ohne Beleg." },
      { text: "Schon unsere Großeltern wussten: Werbung will beeinflussen, nicht informieren.", why: "Plausibilitätsargument — zu allgemein." }
    ],
    erk: "Die Mozilla-Analyse liefert harte Daten. Das normative Argument trifft den Kern. Das indirekte ist logisch, aber allgemein. Die Volksweisheit zu weit entfernt."
  },
  {
    these: "Schulen sollten Smartphones im Unterricht komplett verbieten.",
    args: [
      { text: "Eine Studie der London School of Economics zeigt, dass ein Smartphone-Verbot die Leistung schwächerer Schüler um bis zu 14 % verbessert.", why: "Konkrete Studie mit Prozentzahl und renommierter Quelle." },
      { text: "Laut dem Deutschen Lehrerverband führen Smartphones im Unterricht zu massiven Konzentrationsproblemen.", why: "Fachverband als Autorität." },
      { text: "Wer Smartphones im Unterricht erlaubt, nimmt in Kauf, dass Schüler sich permanent ablenken lassen.", why: "Indirektes Argument — einleuchtend, aber ohne Beleg." },
      { text: "Jeder Lehrer kennt die Situation: Kaum dreht man sich um, werden unter dem Tisch Nachrichten getippt.", why: "Plausibilität — anschaulich, aber anekdotisch." }
    ],
    erk: "Die LSE-Studie liefert den stärksten Beleg. Der Lehrerverband unterstützt als Fachautorität. Das indirekte Argument ist logisch, aber unbelegt. Die Alltagsszene ist lebendig, aber kein Beweis."
  }
];
