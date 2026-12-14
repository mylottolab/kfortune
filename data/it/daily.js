/* KoreanFortune — daily & weekly text library (English). Same structure as data/ko/daily.js */
(window.KF_TXT = window.KF_TXT || {}).it = Object.assign((window.KF_TXT || {}).it || {}, { daily: {
  p1: "{name}, il tuo Maestro del Giorno è {meName} — {meImg}. {meLine} Oggi {day}, e per te questa energia è “{ten}”.",
  me: [
    { name: "Legno Gap (甲木)", img: "un grande albero che punta dritto al cielo", line: "Una volta radicato, raramente lasci il tuo terreno e continui a crescere verso l’alto." },
    { name: "Legno Eul (乙木)", img: "un rampicante e un fiore di campo che sale persino tra le rocce", line: "Ti pieghi dolcemente ma non ti spezzi mai, e trovi un passaggio in ogni fessura." },
    { name: "Fuoco Byeong (丙火)", img: "il sole di mezzogiorno che splende su tutti allo stesso modo", line: "Aperto e luminoso, scaldi chiunque ti stia vicino." },
    { name: "Fuoco Jeong (丁火)", img: "una lanterna che illumina la strada nel buio", line: "Silenzioso ma saldo, illumini proprio il punto che ne ha bisogno." },
    { name: "Terra Mu (戊土)", img: "una grande montagna che non si muove", line: "Ti guadagni fiducia restando saldo, e dai riparo a molte cose." },
    { name: "Terra Gi (己土)", img: "un campo fertile che accoglie i semi e li fa crescere", line: "Fai crescere ciò che ricevi e lo restituisci come frutto." },
    { name: "Metallo Gyeong (庚金)", img: "ferro che si indurisce nel fuoco", line: "Deciso e leale, esci più forte da ogni prova." },
    { name: "Metallo Sin (辛金)", img: "una gemma che brilla di più quanto più è levigata", line: "Raffinato e preciso, risplendi di più a ogni levigatura." },
    { name: "Acqua Im (壬水)", img: "un grande fiume che scorre verso il mare", line: "Profondo e ampio nel pensiero, aggiri ogni ostacolo e arrivi comunque." },
    { name: "Acqua Gye (癸水)", img: "pioggia leggera e una sorgente limpida che bagnano la terra", line: "Penetri in silenzio e porti vita a tutto ciò che ti circonda." }
  ],
  day: [
    "un grande albero (甲) viene a stare accanto a te", "un rampicante (乙) si allunga piano verso di te", "il sole di mezzogiorno (丙) splende forte", "si accende una lanterna (丁)",
    "una grande montagna (戊) ti si para davanti", "si apre un ampio campo (己)", "soffia forte un vento di ferro (庚)", "una gemma (辛) scintilla",
    "arriva una grande piena d’acqua (壬)", "cade una pioggia benvenuta (癸)"
  ],
  tenImg: ["un compagno che cammina spalla a spalla con te", "un rivale che chiede una parte di ciò che è tuo", "talento che sboccia da dentro — e buon cibo", "parole e brio che non vogliono stare zitti",
    "una fortuna inattesa che arriva rotolando", "denaro onesto che restituisce ciò che hai messo", "un carico pesante che ti piomba addosso", "responsabilità e buon nome che ti tengono dritto",
    "un lampo d’ispirazione e pensieri tutti tuoi", "aiuto e apprendimento che ti avvolgono"],
  head: [
    ["Incontra un’anima affine e la tua forza raddoppia", "Metà dalla tua parte, metà dalla loro", "Insisti a modo tuo e resterai solo"],
    ["La competizione ti fa crescere", "Chiarisci cosa condividere e cosa tenere", "Soldi e persone scivolano via facilmente"],
    ["Le cose belle sbocciano tra le tue dita", "Vai piano e assapora la giornata", "La comodità può diventare pigrizia"],
    ["Le parole trattenute a lungo finalmente escono", "Tieni lo spirito, taglia l’ultima parola", "Una battuta può tornare indietro come una freccia"],
    ["Bussa un’occasione inattesa", "Quanto entra, tanto esce", "Pensaci due volte ai discorsi su grandi somme"],
    ["L’impegno torna onestamente", "I piccoli soldi si accumulano costanti", "Oggi risparmiare è guadagnare"],
    ["Porta il peso e cresci un po’", "Un piatto troppo pieno ti toglie il fiato", "Esageri e il corpo parla per primo"],
    ["Il tuo nome sale e la fiducia cresce", "Rispetta le regole e tutto va bene", "Salvare la faccia può costarti"],
    ["Un lampo d’intuizione apre la strada", "Hai bisogno di tempo da solo", "Tanti pensieri, poche azioni"],
    ["Una mano tesa ti raggiunge", "Un buon giorno per imparare e riposare", "Appoggiati troppo e ti fermerai"]
  ],
  story: [
    ["Oggi accanto a te sta un’altra energia proprio come la tua. Compare qualcuno che può aiutarti a portare ciò che da solo sembrava troppo pesante — quindi chiedi il favore che stavi trattenendo. Unisciti a chi ha il tuo stesso obiettivo e le cose vanno il doppio più veloci.",
     "Un’energia come la tua ti fa sentire stabile, ma ti rende anche più testardo. Se ti scontri con un collega, dividete il lavoro invece di cercare di vincere la discussione.",
     "Troppa della tua stessa energia oggi ti fa sentire l’unico ad avere ragione. Più insisti, più la gente si allontana — oggi prova una volta a fare a modo di qualcun altro."],
    ["Arriva l’energia di un rivale. Vedere qualcuno andare avanti in realtà accende la scintilla dentro di te, {name}. Confrontati poco, agisci molto — la grinta di oggi diventa il risultato del mese prossimo.",
     "Da ogni parte si tendono mani che chiedono una parte. Dai a tutti e non resta niente; rifiuta tutti e perdi le persone. Scegli l’unica persona che devi davvero aiutare.",
     "Oggi soldi e persone scappano facilmente. Fideiussioni, prestiti, acquisti d’impulso — tutto ciò che sembra “ora o mai più” — lascialo aspettare un giorno."],
    ["Oggi il talento sboccia dentro di te. Creare, cucinare, scrivere, insegnare — tutto ciò che tocchi riesce bene. Arriva anche buon cibo, quindi condividi un pasto con qualcuno che ti piace.",
     "Non serve correre. Fai ciò che ti piace, piano, come assaporandolo, e i risultati seguiranno. Anche mangiare e riposare bene sono compiti di oggi.",
     "Sentirsi rilassati è bello, ma la comodità diventa facilmente rimandare. Scegli una cosa che devi finire oggi e portala a termine."],
    ["Le parole trattenute a lungo escono chiare. Presentazioni, trattative, proposte — tutto ciò che si dice ha peso. Loda con generosità e critica con leggerezza, e riceverai applausi.",
     "Il tuo spirito è acuto, ma lo è anche la voglia di avere l’ultima parola. Di’ ciò che serve, poi ingoia l’ultima frase — quella frase protegge la fortuna di oggi.",
     "Le parole trattenute oggi possono uscire taglienti, soprattutto davanti ai superiori. Scrivi le cose scomode e rileggile domani."],
    ["Oggi bussa un’occasione inattesa. Una chiamata da dove non te l’aspettavi, o qualcosa messo da parte da tempo trova finalmente il suo prezzo. Non serve puntare in grande — apri la porta e ascolta.",
     "Oggi la strada dei soldi si apre nei due sensi. Metti subito da parte metà di ciò che entra, così l’occasione di oggi dura.",
     "Oggi i discorsi su grandi somme suonano dolci. Più senti “è una cosa sicura”, più devi controllare con cura. Oggi è per conservare, non per guadagnare."],
    ["Oggi restituisce esattamente ciò che hai messo. Un buon giorno per riscuotere ciò che ti è dovuto o incontrare chi paga il giusto prezzo. Rendi chiari conti e promesse oggi.",
     "Non una fortuna improvvisa, ma piccoli soldi che si accumulano costanti. Apri una volta il bilancio e potresti trovare un margine inatteso.",
     "Oggi risparmiare è guadagnare. Le piccole spese diventano un grande buco — compra solo ciò che serve e lascia il resto nel carrello."],
    ["Oggi ti cade addosso un carico pesante. All’inizio sembra troppo, ma portalo fino in fondo e crescerai. Non portarlo tutto da solo — anche chiedere aiuto è un’abilità.",
     "Il lavoro si accumula e ti toglie il fiato. Separa l’urgente dall’importante e metti la tua forza in una cosa importante. Il resto può aspettare domani.",
     "Esageri e il corpo sarà il primo ad avvisarti. Andare a letto presto protegge la fortuna di domani meglio che fare tardi. Guida e fai le scale con calma."],
    ["Arriva un’energia che ti tiene dritto. Un superiore potrebbe affidarti qualcosa di importante, o il tuo nome potrebbe uscire in modo positivo. Fai le cose secondo le regole e questo diventerà la tua reputazione.",
     "Rispetta regole e promesse e la giornata passa senza problemi. Pratiche, scadenze, puntualità — le piccole promesse oggi sembrano grandi.",
     "Cercare di salvare la faccia oggi può costarti. Dire “non posso” o “non lo so” è la scelta più coraggiosa."],
    ["Oggi un lampo d’intuizione apre la strada. Vedi qualcosa davanti a cui gli altri sono passati, {name}. Annota subito ogni idea — la singola nota di oggi potrebbe diventare qualcosa di grande.",
     "Oggi hai bisogno di tempo da solo. Un libro tranquillo o una passeggiata ti ricaricano più di una folla.",
     "Tanti pensieri, mani ferme. Quando una preoccupazione si trascina, fai prima una cosa minuscola — muoversi schiarisce la mente."],
    ["Oggi arriva un aiuto che ti avvolge. Qualcuno che tiene a te — un mentore, un collega più anziano, un genitore — ti tende la mano. La fortuna segue chi impara e chiede, quindi chiedi ciò che ti stavi domandando.",
     "Un buon giorno per imparare e riposare. Iniziare qualcosa di nuovo, o riprendere uno studio lasciato da parte, ti farà sentire con i piedi per terra.",
     "Con l’aiuto così vicino, è facile appoggiarsi. Aspetta che lo facciano gli altri e ti fermerai — porta avanti l’aiuto di oggi con le tue mani."]
  ],
  branch: {
    hap: "Sotto la superficie, l’energia di oggi ti prende anche per mano. Le cose tra le persone vanno lisce — un buon giorno per fare pace o chiedere un favore.",
    chung: "Sotto la superficie, però, l’energia di oggi si scontra frontalmente con il tuo seggio. Traslochi, firme o grandi decisioni è meglio rimandarli di qualche giorno, e prenditela comoda per strada.",
    dohwa: "Arriva anche l’energia di attrazione del “fiore di pesco”. Spicchi più del solito e le tue parole hanno fascino — un buon giorno per incontrare persone.",
    plain: "L’energia terrestre scorre tranquilla, quindi concentrati su ciò che il cielo porta oggi."
  },
  doo: [
    ["Contatta per primo qualcuno con cui lavorerai", "Dividete i ruoli in un compito comune", "Fai sport o cammina con qualcuno"],
    ["Impara una cosa buona da un rivale", "Metti per iscritto la tua parte", "Sfoga la grinta con lo sport"],
    ["Crea qualcosa con le tue mani", "Condividi un buon pasto con qualcuno che ti piace", "Insegna una cosa in cui sei bravo"],
    ["Tira fuori una proposta che hai trattenuto", "Prova ancora una volta la presentazione o il colloquio", "Sfoga i sentimenti con il canto, la scrittura o il disegno"],
    ["Ascolta una nuova offerta", "Vendi qualcosa che non usi più", "Metti da parte metà di ciò che entra"],
    ["Invia il preventivo o la fattura che hai rimandato", "Apri una volta il bilancio", "Riscuoti con garbo ciò che ti è dovuto"],
    ["Finisci per primo il compito più pesante", "Manda un messaggio per chiedere aiuto", "Vai a letto presto"],
    ["Rispetta la scadenza", "Fai un breve aggiornamento al tuo superiore", "Ricontrolla i documenti"],
    ["Annota le idee appena arrivano", "Fai una passeggiata da solo", "Leggi un testo di un campo nuovo"],
    ["Chiedi a un collega esperto ciò che ti stavi domandando", "Studia almeno 30 minuti", "Chiama i tuoi genitori"]
  ],
  dont: [
    ["Insistere a modo tuo", "Voler fare tutto da solo", "Lotte di ego"],
    ["Fare da garante o prestare soldi", "Acquisti d’impulso", "Confrontarti e correre"],
    ["Rimandare a domani il compito di oggi", "Mangiare o bere troppo", "Scegliere solo la cosa facile"],
    ["Contraddire un superiore su due piedi", "Post emotivi nelle chat di gruppo", "Diffondere pettegolezzi"],
    ["Investimenti “sicuri al cento per cento”", "Spendere molto tutto in una volta", "Fare progetti sull’onda dell’euforia"],
    ["Ignorare le piccole spese", "Essere vaghi sui soldi", "Cascare nel “gratis”"],
    ["Fare tardi per tirare avanti", "Guidare di fretta", "Dire sì a ogni richiesta"],
    ["Esagerare per salvare la faccia", "Aggirare le regole", "Dare la colpa agli altri"],
    ["Pensare senza cominciare", "Trarre conclusioni da solo", "Preoccuparsi tutta la notte"],
    ["Aspettare che lo facciano gli altri", "Dimenticare l’aiuto ricevuto", "Appoggiarsi solo alle persone comode"]
  ],
  slot: ["Bene in compagnia", "Forza per una sfida", "Le abilità brillano", "Le parole scorrono", "Notizie inattese", "Bene per parlare di soldi", "Impegnato ma produttivo", "Bene per rapporti e promesse", "Bene per riordinare i pensieri", "Arriva aiuto"],
  slotName: ["Mattina", "Pomeriggio", "Sera"],
  area: {
    money: ["Un’energia come la tua oggi mette le persone prima dei soldi. Il denaro guadagnato e condiviso insieme vale più di quello guadagnato da soli.",
      "C’è un’energia di competizione mescolata. Accordatevi in anticipo sulle spese comuni o divise per evitare guai dopo.",
      "Oggi il tuo talento si trasforma in soldi. Dai un prezzo a ciò che fai e a ciò che sai.",
      "Il tuo modo di parlare porta soldi. Bene per trattative e vendite — ma lascia le promesse per iscritto, non solo a parole.",
      "Oggi girano soldi e occasioni inattese. Ciò che entra in grande esce in grande, quindi dividilo subito.",
      "I soldi onesti entrano onestamente. Il giorno migliore per riscuotere stipendio, saldi e crediti.",
      "Troppo impegnato per pensare ai soldi. Ma ciò che sopporti oggi torna come entrata del mese prossimo.",
      "Posizione e reputazione portano soldi. Buone notizie in ambiti ufficiali come promozioni, valutazioni e contratti.",
      "Le idee corrono davanti ai soldi. Non è un giorno per guadagnare, ma potrebbe venirti in mente un nuovo modo di farlo.",
      "I soldi potrebbero arrivare con un aiuto. I consigli di genitori o colleghi esperti proteggono il tuo denaro."],
    work: ["Lavori in sintonia con i colleghi — il lavoro condiviso prende velocità.", "La tua abilità emerge con la competizione. Fai un passo avanti.", "La gioia si vede nel tuo lavoro. Creare e aggiustare va particolarmente bene.", "Un buon giorno per proporre nuove idee — basta non sminuire il vecchio metodo.", "Arrivano diversi lavori insieme. Ordinali in base a quanto rendono.", "La tua attenzione ai dettagli viene riconosciuta. Numeri e pratiche vanno bene.", "Pressione pesante oggi. Rispetta la scadenza puntando a finire, non alla perfezione.", "Ti viene affidato un ruolo di responsabilità. Fallo secondo le regole e la tua reputazione sale.", "Bene per pianificare e progettare. Vedi una strada che gli altri non vedono.", "Un giorno per imparare e fare pratica. Segui il metodo di un esperto e gli errori calano."],
    people: ["Ti avvicini a chi condivide il tuo obiettivo.", "Tra le persone corre una sottile competizione. Rendi chiara la tua parte e i rapporti restano limpidi.", "Il calore cresce intorno a pasti e risate condivise.", "Una parola oggi può farti guadagnare o perdere una persona.", "Qualcuno di nuovo entra nella tua vita. Non giudicare troppo in fretta la prima impressione.", "Le promesse con persone affidabili reggono bene.", "Le persone potrebbero sfinirti. Un “no” gentile va bene.", "I rapporti con i superiori migliorano.", "Vuoi stare da solo. Se risponderai tardi, avvisa prima.", "Le persone che tengono a te sono vicine. Non trattenere i ringraziamenti."],
    love: ["Oggi un conforto amichevole fa crescere l’amore.", "Una vena competitiva può insinuarsi nella storia d’amore. Lascia perdere i confronti.", "I cuori si addolciscono davanti a un buon pasto insieme.", "Un buon giorno per condividere sentimenti sinceri — basta che le lamentele siano brevi.", "Una nuova conoscenza arriva con leggerezza.", "Una relazione lunga si fa più solida.", "Le aspettative del partner possono pesare. Va bene fare una pausa.", "Un buon giorno per affrontare qualcosa di serio.", "Perso nei tuoi pensieri, potresti far sentire lontano il partner.", "Oggi qualcuno si prende cura di te. Ricambia con calore."],
    health: ["Oggi ti si addice fare sport con altri.", "La grinta ti spinge a esagerare. Allenati all’80% del solito.", "Torna l’appetito. Basta non mangiare troppo.", "Parlare tanto secca la gola e l’energia. Bevi acqua spesso.", "Il gran movimento accumula stanchezza.", "Pasti regolari proteggono il corpo oggi.", "La tensione irrigidisce spalle e stomaco. Fai stretching.", "Il ritmo quotidiano ti protegge. Dormi e svegliati agli orari soliti.", "Una mente affollata rende il sonno leggero. Tieni lontani gli schermi prima di dormire.", "Riposa bene e l’energia si ricarica."]
  },
  areaBand: {
    money: ["L’energia dei soldi oggi è generosa.", "L’energia dei soldi è nella norma.", "Oggi vince chi spende meno."],
    work: ["Il lavoro scorre senza intoppi.", "Una giornata ordinaria e liscia.", "Oggi basta finire senza errori."],
    people: ["La fortuna con le persone è luminosa.", "I rapporti sono tranquilli.", "Trattieni la lingua e non nasceranno malintesi."],
    love: ["I cuori si collegano facilmente.", "Una giornata dolce.", "Rimanda a domani i sentimenti feriti, non oggi."],
    health: ["Il corpo si sente leggero.", "Prenditi cura di te come al solito.", "Il riposo è la medicina migliore oggi."]
  },
  areaName: { money: "Soldi", work: "Lavoro", people: "Persone", love: "Amore", health: "Salute", total: "Generale" },
  colorName: { green: "Verde", teal: "Verde acqua", red: "Rosso", purple: "Viola", yellow: "Giallo", beige: "Beige", white: "Bianco", silver: "Argento", navy: "Blu notte", black: "Nero" },
  dirName: { E: "Est", S: "Sud", C: "Centro · vicino a casa", W: "Ovest", N: "Nord" },
  elName: ["Legno", "Fuoco", "Terra", "Metallo", "Acqua"],
  week: {
    best: "Il giorno migliore di questa settimana è {wd}: “{head}”. Concentra in quel giorno incontri e decisioni importanti.",
    worst: "{wd} è “{head}”, quindi evita grandi mosse e prenditi cura di te.",
    flat: "Questa settimana scorre regolare senza grandi alti e bassi. Costruire un po’ ogni giorno è la fortuna della settimana."
  },
  wd: ["lun", "mar", "mer", "gio", "ven", "sab", "dom"],
  note: "Una nuova lettura di KoreanFortune sulla struttura del Saju tradizionale coreano. Usala come guida e prendi da te le decisioni importanti."
}});

/* 풀이 보강 (2026-12) — 하루 이야기와 분야별 한마디 덧붙이기 */
(function (d, add) {
  if (!d || d._plus) return; d._plus = 1;
  d.story.forEach(function (row, t) { row.forEach(function (s, b) { row[b] = s + " " + add.story[t][b]; }); });
  Object.keys(add.area).forEach(function (a) { if (d.area[a]) d.area[a] = d.area[a].map(function (s, t) { return s + " " + add.area[a][t]; }); });
})(((window.KF_TXT || {})["it"] || {}).daily, {
 "story": [
  [
   "Nel pomeriggio, non dimenticare di ringraziare le persone che hanno lavorato con te. Le mani che unisci oggi possono diventare un legame duraturo.",
   "Nelle riunioni, una volta detta la tua, ascolta gli altri fino in fondo. Quel momento di attesa ti fa guadagnare alleati.",
   "Stasera manda anche un breve saluto alla persona con cui ti sei scontrato. I sentimenti induriti si sciolgono più facilmente di quanto pensi."
  ],
  [
   "Impara un punto di forza dal tuo rivale e fallo tuo — così lo stimolo di oggi diventa subito abilità.",
   "Se qualcuno ti chiede aiuto, decidi prima dove sta il limite di oggi. Più il limite è chiaro, più la relazione dura.",
   "È anche saggio portare oggi solo i contanti e le carte che ti servono davvero."
  ],
  [
   "Mostra a qualcuno ciò che hai fatto oggi e arriveranno lodi e occasioni inattese.",
   "Basta mangiare un piatto che ami, preparato con cura, per alzare l’energia in modo evidente.",
   "Taglia il compito in piccoli pezzi e finisci solo il primo. Una volta scaldato, il resto viene da sé."
  ],
  [
   "Annota le idee e le frasi che ti vengono oggi — saranno semi di buoni piani o scritti più avanti.",
   "Leggi ad alta voce messaggi ed email prima di inviarli. Il tono si ammorbidisce e i malintesi diminuiscono.",
   "Quando sale la rabbia, bevi un bicchiere d’acqua e conta fino a dieci. Oggi quella breve pausa è la saggezza più grande."
  ],
  [
   "Salva i contatti delle persone nuove che incontri. Il legame di oggi può tornare tra qualche mese come una grande occasione.",
   "Stasera ripensa una volta a ciò che hai speso oggi. Individuare le perdite rende il mese prossimo molto più facile.",
   "Se qualcuno ti propone un investimento o un affare, non rispondere subito — chiedi prima a una persona di fiducia."
  ],
  [
   "Se ti devono dei soldi, parlane con garbo oggi. Le richieste giuste oggi sono accolte meglio.",
   "Un buon giorno per rivedere spese dimenticate come pagamenti automatici e abbonamenti.",
   "Metti da parte ciò che risparmi oggi. Anche un piccolo salvadanaio rassicura il cuore."
  ],
  [
   "Dopo aver finito qualcosa di difficile, concediti una piccola ricompensa. La forza con cui hai resistito diventa forza per il prossimo ostacolo.",
   "Cancella dalla lista tutto ciò che oggi non serve fare. Un carico più leggero significa meno errori.",
   "Inizia la giornata con un po’ di stretching leggero e un bicchiere d’acqua tiepida, e l’energia pesante si calma visibilmente."
  ],
  [
   "Invece di prenderti da solo il merito del successo di oggi, nomina prima chi ti ha aiutato. Torna come fiducia più profonda.",
   "Abiti curati e puntualità precisa oggi lasciano un’impressione più forte delle parole.",
   "Scegliere la sostanza rispetto all’orgoglio è la saggezza di oggi. Se ti serve aiuto, chiedilo senza esitare."
  ],
  [
   "Invece di agire subito su un’idea, lasciala riposare un giorno e rifiniscila — brillerà di più. Oggi è per abbozzare il quadro.",
   "Passare del tempo in un luogo tranquillo con un libro o una musica che ami rende più chiara la tua direzione.",
   "Scrivi i tuoi pensieri in tre righe e fanne solo una oggi. Muovere le mani calma la preoccupazione."
  ],
  [
   "Se hai ricevuto aiuto, di’ grazie prima che finisca la giornata. Una piccola gratitudine invita il prossimo aiuto.",
   "Un buon giorno per imparare qualcosa di nuovo. Comincia oggi, anche solo con una breve lezione o una pagina di libro.",
   "Quando ti viene voglia di appoggiarti agli altri, fai prima una piccola cosa che riesci a fare da solo. Più stai in piedi, più arriva aiuto."
  ]
 ],
 "area": {
  "money": [
   "Tieni nota dei soldi spesi in iniziative comuni e dopo non ci saranno rancori.",
   "Oggi il piccolo riordino protegge la ricchezza più dei grandi pagamenti.",
   "Annota una piccola idea per un’entrata extra o una vendita.",
   "Metti per iscritto ogni promessa di soldi fatta a voce, anche con un messaggio.",
   "Sposta subito su un conto separato una parte dei soldi che entrano.",
   "Oggi un risparmio costante dà particolare tranquillità.",
   "Controllare una volta le date di tasse e pagamenti porta serenità.",
   "Un buon giorno per cercare benefici o contributi che puoi richiedere.",
   "Verifica prima la fonte di ogni discorso allettante sui soldi.",
   "Raccogli in un posto solo i documenti bancari e cartacei e le perdite diventano visibili."
  ],
  "work": [
   "Condividi con i colleghi il lavoro solitario e le cose accelerano.",
   "La collaborazione, non la competizione, fa crescere i risultati di oggi.",
   "Un buon giorno per mostrare il tuo lavoro alle persone.",
   "Proponi con garbo nuove idee ai superiori.",
   "Buone notizie arrivano da incontri esterni e vendite.",
   "Completare con cura le basi costruisce fiducia.",
   "Sbriga al mattino il compito più difficile.",
   "Chiudi oggi documenti ufficiali e rapporti.",
   "Il tempo dedicato a ricerca e pianificazione alleggerisce la prossima settimana.",
   "Chiedi consiglio a un esperto e la strada si apre."
  ],
  "people": [
   "Contatta per primo un vecchio amico.",
   "Lascia i confronti per un altro giorno.",
   "Condividere un pasto apre i cuori.",
   "Inizia con un complimento e la conversazione si addolcisce.",
   "Potresti fare un buon incontro in un nuovo ritrovo.",
   "La puntualità è la più grande cortesia di oggi.",
   "Le richieste brevi e chiare sono ben accolte.",
   "Lasci una buona impressione nelle occasioni formali.",
   "Chiedere direttamente previene i malintesi meglio che indovinare.",
   "Un buon giorno per ricevere aiuto da anziani o esperti."
  ],
  "love": [
   "Godersi insieme un hobby approfondisce l’affetto.",
   "Non fare confronti tra voi è la gentilezza di oggi.",
   "Un buon pasto fa un buon appuntamento.",
   "Chiudere le frasi con dolcezza aiuta il tuo cuore ad arrivare.",
   "Potrebbe esserci un incontro emozionante — mantieni un passo lento.",
   "Mantenere le piccole promesse tocca il cuore.",
   "Rimanda le decisioni e limitati a confermare i sentimenti oggi.",
   "Un incontro cortese fa salire la relazione di livello.",
   "Invece di indovinare, chiedi con delicatezza.",
   "Ascoltare fino in fondo approfondisce la fiducia."
  ],
  "health": [
   "Brucia l’energia in eccesso con un po’ di sport leggero.",
   "Liberare l’agenda e dormire bene è il miglior tonico.",
   "Mangia cibi caldi e facili da digerire.",
   "Sciogli spesso collo e spalle.",
   "Bevi acqua spesso e non saltare i pasti.",
   "Un buon giorno per prenotare un controllo o un appuntamento.",
   "Togli dall’agenda un impegno di troppo.",
   "Concedi un giorno di pausa ad alcol e spuntini notturni.",
   "Una passeggiata al sole schiarisce la mente.",
   "Rilassa il corpo con un bagno caldo."
  ]
 }
});
