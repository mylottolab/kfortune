/* Glück nach Tierkreiszeichen (Deutsch) */
(window.KF_TXT = window.KF_TXT || {}).de = Object.assign((window.KF_TXT || {}).de || {}, {});
window.KF_TXT.de.ddi = {
  title: 'Tierkreiszeichen', sub: 'Heute und dieses Jahr für alle zwölf Tiere',
  animals: ['Ratte', 'Büffel', 'Tiger', 'Hase', 'Drache', 'Schlange', 'Pferd', 'Ziege', 'Affe', 'Hahn', 'Hund', 'Schwein'],
  ui: {
    mine: 'Mein Tier', mineNote: 'Das Tier wechselt zu Ipchun (um den 4. Februar) des Geburtsjahres. Wer im Januar oder Anfang Februar geboren ist, gehört womöglich zum Tier des Vorjahres.',
    todayAll: 'Die zwölf Tiere heute', yearAll: 'Die zwölf Tiere {y}', tapMore: 'Tippe auf ein Tier für mehr',
    nature: 'So ist das Tier {a}', good: 'Passt gut zu', care: 'Gerät leicht aneinander mit', lucky: 'Glück für {a}', color: 'Farbe', dir: 'Richtung', num: 'Zahlen',
    lockDay: 'Freischalten, um die heutige Deutung für {a} und das Jahr zu lesen.',
    lockYear: 'Freischalten, um das Jahr {y} für {a} zu lesen.',
    lockItems: ['Die ganze Tagesdeutung für {a}, mit einer Sache zum Ausprobieren', 'Das ganze Jahr {y} für {a}', 'Samjae · passende Tiere · Glücksfarbe und -richtung'],
    dayWhy: 'Die Tagessäule ist {gz}. Mit {a} ({br}): {rel}',
    yearWhy: '{y} ist ein {gz}-Jahr, Jahr des Tieres {yb}. Mit {a} ({br}): {rel}',
    relName: { same: 'gleiches Tier', hap: 'Sechs Harmonien (ziehen sich an)', samhap: 'Drei Harmonien (ein Team)', chung: 'Zusammenstoß', hae: 'Schaden (aus dem Takt)', plain: 'neutral' },
    tip: 'Probier das', yearChart: 'Die zwölf Tiere {y}', yearsNote: 'Jahre des Tieres {a}: {list}'
  },
  nature: [
    'Klug und mit feinem Gespür für Stimmungen. Du siehst kleine Chancen, wirtschaftest sparsam und sammelst gut Informationen. Du sorgst dich gern – übe, auch mal loszulassen.',
    'Fleißig und geduldig. Du bringst Aufgaben zu Ende und gewinnst Vertrauen durch Taten. Man nennt dich vielleicht stur – lass ab und zu einen anderen Weg offen.',
    'Mutig und gern vorneweg. Starker Gerechtigkeitssinn, du glänzt mit großer Verantwortung, doch dein schnelles Temperament sorgt für Reibung. Ein Atemzug Pause macht dich noch größer.',
    'Sanft und feinfühlig. Du meidest Streit, schaffst Behaglichkeit und hast Sinn für Schönheit. Dein weiches Herz trägt Kränkungen lange – übe, Dinge klar auszusprechen.',
    'Große Träume und viel Energie. Du ziehst Menschen an und passt in Führungsrollen. Stolz erschwert das Bitten um Hilfe – lerne, gemeinsam zu gehen.',
    'Weise und nachdenklich. Außen ruhig, planst du innen genau und lässt ein Ziel nie los. Wenn Zweifel wachsen, öffne dich jemandem, dem du vertraust.',
    'Lebhaft und frei. Schnell im Handeln und gesellig, bringst du überall Stimmung. Du wirst schnell überdrüssig; die Kraft, Begonnenes zu vollenden, bringt dich weit.',
    'Mild und warmherzig. Du kümmerst dich um andere, hast künstlerisches Gespür und wählst Harmonie. Entscheidungen schiebst du gern auf – fang mit kleinen eigenen Entscheidungen an.',
    'Witzig und vielseitig. Du lernst schnell und hast viele Tricks zur Problemlösung. Bei so vielen Talenten bleibt man schwer bei einer Sache; eine zu vertiefen lässt dich glänzen.',
    'Gründlich und fleißig. Du hältst Zeiten und Versprechen ein und arbeitest präzise. Hohe Maßstäbe machen dich manchmal streng – sei großzügig mit Lob.',
    'Treu und ehrlich. Du hältst Bindungen und unterscheidest klar zwischen richtig und falsch. Wenn Sorge und Misstrauen wachsen, darfst du dich auf Vertraute stützen.',
    'Großzügig und gesegnet. Du vertraust Menschen und gibst gern, daher sammeln sich Leute um dich. Dein gutes Herz kann dich etwas kosten – halte Geldfragen klar.'
  ],
  day: {
    same: [
      { h: 'Energie wie deine eigene gibt Kraft', b: 'Heute kommt eine Energie wie die deines Tieres, das Selbstvertrauen steigt. Gut zum Vorankommen, aber auch Sturheit wächst – hör einmal auf andere.', t: 'Wähle eine Sache, die du heute abschließt, und schließ sie ab.' },
      { h: 'Bleib einfach in deinem Tempo', b: 'Ein guter Tag, unbeirrt deinen Weg zu gehen. Mit Ähnlichen entsteht schnell Konkurrenz – gib nach, wo du kannst.', t: 'Such nach Zusammenarbeit statt Wettbewerb.' },
      { h: 'Ein guter Tag zur Selbstbetrachtung', b: 'Die doppelte Energie zeigt Stärken und Schwächen deutlich. Bau aus, was du gut kannst, und ändere eine Gewohnheit, über die du stolperst.', t: 'Schreib eine Gewohnheit auf, die du ändern willst.' }
    ],
    hap: [
      { h: 'Ein Helfer reicht dir die Hand', b: 'Die Energie des Tages bildet ein Paar mit deinem Tier – Glück mit Menschen. Gut für Bitten, Versöhnung und Vorstellungen; melde dich zuerst.', t: 'Schreib jemandem, von dem du lange nichts gehört hast.' },
      { h: 'Alles greift ineinander', b: 'Ein Tag der Sechs Harmonien: Pläne und Geschäfte laufen glatt. Besonders gut für Zusammenarbeit, Verträge und Verabredungen.', t: 'Leg heute den aufgeschobenen Termin fest.' },
      { h: 'Herzen verstehen sich', b: 'Ein Tag, an dem man sich ohne Worte versteht. Gut für offene Gespräche mit Familie oder Partner; kleine Freundlichkeiten kommen groß zurück.', t: 'Sag einem nahen Menschen Danke.' }
    ],
    samhap: [
      { h: 'Kraft aus dem Team', b: 'Heute wirkt die Energie der Drei Harmonien: je mehr Menschen, desto besser. Bitte um Hilfe und bewege dich als Team.', t: 'Hol eine weitere Person mit ins Boot.' },
      { h: 'Mit dem Strom gehen', b: 'Die Energie um dich herum schiebt dich an. Gut für Neuanfänge, Präsentationen und das Organisieren von Treffen.', t: 'Mach heute den ersten Schritt bei etwas, das du nur gedacht hast.' },
      { h: 'Gute Nachrichten kommen', b: 'An Tagen der Drei Harmonien kommen erfreuliche Nachrichten und Chancen. Mit offenem Sinn wächst das Glück.', t: 'Tu ein Angebot nicht ab – schau es dir genau an.' }
    ],
    chung: [
      { h: 'Eile führt zum Zusammenstoß', b: 'Heute stößt der Tag mit deinem Tier zusammen. Pläne ändern sich, Streit flammt auf – verschiebe große Entscheidungen und Verträge um einen Tag.', t: 'Verschiebe wichtige Entscheidungen auf morgen.' },
      { h: 'Achte auf Körper und Weg', b: 'An einem Tag des Zusammenstoßes gibt es leicht Ärger unterwegs und mit der Gesundheit. Fahr langsam, meide harten Sport. Gut aber zum Aufräumen und Putzen.', t: 'Übertreib nicht – geh früh schlafen.' },
      { h: 'Erschüttert, doch eine Chance zur Veränderung', b: 'Zusammenstoßende Energie schüttelt auch Altes ab. Reagiere nicht emotional; nutze den Tag, um zu ordnen, was sich ändern muss.', t: 'Trenn dich von einer Sache, die du nicht mehr brauchst.' }
    ],
    hae: [
      { h: 'Worte geraten leicht schief', b: 'Heute wirkt Schaden-Energie: Missverständnisse sind leicht. Sprich lieber persönlich als per Nachricht und prüf Wichtiges doppelt.', t: 'Lies deine gesendeten Nachrichten noch einmal.' },
      { h: 'Vertrauen, aber prüfen', b: 'Unter Nahestehenden entstehen leicht Kränkungen. Meide Geldgeschäfte und Bürgschaften, mach Versprechen klar.', t: 'Lass Geldthemen für einen anderen Tag.' },
      { h: 'Mach dir keinen Kopf um Kleinigkeiten', b: 'Kleinigkeiten nagen heute. Nichts Ernstes – lass los, was geht, und konzentrier dich auf deine Aufgaben.', t: 'Ein Spaziergang hebt die Stimmung.' }
    ],
    plain: [
      { h: 'Ein ruhiger, gewöhnlicher Tag', b: 'Weder starke Anziehung noch Zusammenstoß – ein friedlicher Tag. Bleib dran, und es summiert sich.', t: 'Streiche Aufgaben nacheinander von der Liste.' },
      { h: 'Kleine Freuden genießen', b: 'Nichts Besonderes, doch kleine Freuden sind da. Gönn dir ein Lieblingsessen oder Hobby.', t: 'Mach dir ein kleines Geschenk.' },
      { h: 'Aufräumen und vorbereiten', b: 'Ein stiller Tag, gut zur Vorbereitung. Planen, Lernen oder Aufräumen macht die nächste Woche leichter.', t: 'Schreib den Plan für nächste Woche schon jetzt auf.' }
    ]
  },
  year: {
    same: { h: 'Das Jahr deines eigenen Tieres – ein Jahr, dich neu aufzustellen', b: 'Dies ist das Jahr deines Tieres. Nach alter Lehre macht die doppelte Energie unruhig oder unsicher. Festige die Grundlagen statt zu expandieren, erledige zuerst Vorsorge und Papierkram. Es ist aber das beste Jahr, um innezuhalten und neue Gewohnheiten aufzubauen.', t: 'Beschränke dein Jahresziel auf eines und schreib es auf.' },
    hap: { h: 'Ein Jahr der Verbindung mit Helfern', b: 'Die Energie des Jahres bildet Sechs Harmonien mit deinem Tier. Du triffst gute Menschen und bekommst leicht Hilfe – das stärkt Heirat, Partnerschaft, Jobsuche und Jobwechsel. Gemeinsam wächst das Glück: pflege deine Verbindungen.', t: 'Melde dich zuerst bei jemandem, den du dieses Jahr treffen willst.' },
    samhap: { h: 'Ein Jahr, mit dem Strom zu wachsen', b: 'Dieses Jahr bildet Drei Harmonien mit deinem Tier, dein Umfeld schiebt dich an. Gut für Neues, Teamaufbau und Lernen. Ergreif Chancen ohne Zögern und teile den Erfolg.', t: 'Starte im ersten Halbjahr einen aufgeschobenen Plan.' },
    chung: { h: 'Ein Jahr großer Veränderung – den Weg in Bewegung finden', b: 'Dieses Jahr stößt mit deinem Tier zusammen. Umzug, Jobwechsel oder Trennung kommen leicht; achte auf Gesundheit und Verkehr. Statt mit Gewalt festzuhalten, nimm an, was sich ändern muss – dann öffnet sich ein neuer Weg. Prüfe große Verträge genau.', t: 'Erledige zuerst einen Check-up und prüfe deine Versicherungen.' },
    hae: { h: 'Ein Jahr, auf Beziehungen zu achten', b: 'Dieses Jahr bildet Schaden mit deinem Tier: Missverständnisse und Kränkungen entstehen leicht unter Nahestehenden. Halte Worte und Versprechen klar, meide Bürgschaften und Geldgeschäfte. Stetiges Vertrauen macht die zweite Jahreshälfte leichter.', t: 'Halte Geldgeschäfte immer schriftlich fest.' },
    plain: { h: 'Ein Jahr, in dem Beständigkeit sich summiert', b: 'Weder große Erschütterung noch großer Schub – ein gleichmäßiges Jahr. Bleib dran, und Können wie Ersparnisse wachsen. Geplantes Schritt für Schritt umzusetzen schlägt große Abenteuer.', t: 'Setz dir für jeden Monat ein kleines Ziel.' }
  }
};
