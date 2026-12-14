/* KoreanFortune — Compatibility & Ask a question (English) */
(function () {
var en = (window.KF_TXT = window.KF_TXT || {}).it = (window.KF_TXT.it || {});
en.gung = {
  title: "Affinità", pick: "Con chi?", me: "Io", other: "L’altra persona", addOther: "+ Aggiungi la data di nascita",
  types: [["love", "Coppia"], ["work", "Lavoro"], ["family", "Famiglia"], ["friend", "Amici"]],
  area: { heart: "Cuore", life: "Vita quotidiana", money: "Soldi", future: "Futuro", total: "Intesa" },
  rel: [
    "{a} è {ia}; {b} è {ib}. Nati con lo stesso tipo di energia, vi capite senza parole. Ma essendo simili, siete testardi allo stesso modo — quando vi scontrate, nessuno fa un passo indietro.",
    "{a} è {ia}; {b} è {ib}. {gen} {a} dà e {b} fiorisce. Se {b} mostra spesso gratitudine perché {a} non si esaurisca, il calore dura.",
    "{a} è {ia}; {b} è {ib}. {gen} {a} guida e {b} segue, quindi le cose si risolvono in fretta. Basta che le parole di chi guida non diventino ordini.",
    "{a} è {ia}; {b} è {ib}. {gen} {b} fissa lo standard e {a} si rafforza al suo interno. Rispettate gli spazi l’uno dell’altro perché {a} non si senta stretto.",
    "{a} è {ia}; {b} è {ib}. {gen} {a} si sente a suo agio e più forte accanto a {b}. Piccoli gesti di ricambio mantengono a lungo questo legame."
  ],
  gen: ["Come l’acqua fa crescere l’albero,", "Come il legno alimenta il fuoco,", "Come il fuoco diventa cenere e arricchisce il suolo,", "Come la terra custodisce e fa crescere il metallo,", "Come l’acqua limpida sgorga dalla roccia,"],
  ctl: ["Come l’ascia dà forma all’albero,", "Come l’acqua doma le fiamme,", "Come l’albero rompe il suolo per mettere radici,", "Come il fuoco fonde il ferro per farne uno strumento,", "Come l’argine guida il ruscello,"],
  stemHap: "Soprattutto, i vostri due caratteri centrali si attraggono — un’“unione celeste” (天干合). Probabilmente non vi siete sentiti estranei nemmeno al primo incontro. La tradizione lo chiama un legame fatto dal cielo.",
  dayRel: {
    hap: "Anche i vostri seggi (rami del giorno) si danno la mano in un’“armonia a sei”, quindi la vita quotidiana insieme scorre liscia.",
    samhap: "I vostri seggi formano un’“armonia a tre”, quindi trovate forza camminando verso un obiettivo comune.",
    chung: "Ma i vostri seggi (rami del giorno) si scontrano frontalmente. Abitudini e spazi possono accendere discussioni — accordarsi su stanze e tempi propri aiuta molto.",
    plain: "I vostri seggi stanno tranquilli l’uno accanto all’altro, quindi la quotidianità insieme scorre senza fatica."
  },
  yearRel: {
    hap: "Anche i vostri animali dello zodiaco si armonizzano, quindi famiglia e amici accolgono questo legame.",
    samhap: "I vostri animali dello zodiaco formano un’armonia a tre, quindi le vostre cerchie si mescolano bene.",
    chung: "I vostri animali dello zodiaco si scontrano, quindi le opinioni possono dividersi nei ritrovi di famiglia o tra amici — accordatevi prima per essere alleati.",
    plain: ""
  },
  comp: ["{b} ha l’energia {e} che manca a {a}, quindi colmate le lacune l’uno dell’altro.", "Nessuno dei due ha energia {e}, quindi impegnatevi consapevolmente insieme in ciò che governa (es. {eh})."],
  eHint: ["iniziare cose nuove", "esprimere i sentimenti", "stabilirsi in un posto", "decidere e lasciar andare", "riposare e risparmiare"],
  money: ["La vostra intesa sui soldi è buona. Insieme vi scambiate ciò che serve a ciascuno, e la ricchezza si accumula facilmente.", "La vostra intesa sui soldi è nella media. Uno gestisca il denaro e l’altro controlli.", "La vostra intesa sui soldi richiede attenzione. Decidete insieme grandi spese e investimenti, e tenete fondi d’emergenza separati per stare tranquilli."],
  end: {
    love: ["Un legame di riconoscimento reciproco. Curatelo come fate ora e si approfondirà ogni anno.", "Una buona intesa se vi impegnate entrambi. Godetevi le differenze invece di correggerle.", "Un legame che ha bisogno di tempo per accordarsi. Senza fretta — rispettate il ritmo l’uno dell’altro."],
    work: ["Insieme, uno più uno fa tre.", "Buoni colleghi una volta chiariti i ruoli.", "Meglio dividersi le aree che fare insieme lo stesso lavoro."],
    family: ["Una famiglia che si sostiene a vicenda.", "Un po’ più di espressione vi avvicina.", "Quando vi scontrate, un po’ di distanza vi protegge entrambi."],
    friend: ["Un’amicizia che durerà.", "Amici con cui è facile passare il tempo.", "Amici che sono più felici di vedersi ogni tanto."]
  },
  note: "L’affinità è una guida per capirsi. Tra le persone, contano soprattutto il cuore e l’impegno."
};
en.ask = {
  title: "Fai una domanda", lead: "Scegli una domanda. Rispondiamo prima con ○ △ ✕, poi diamo il motivo e il momento migliore.",
  who: "Di chi leggiamo la fortuna?", examDate: "Data dell’esame (o del risultato)", ask: "Vedi la risposta", again: "Chiedi altro",
  verdict: ["Sì, vai avanti", "Metà e metà", "Aspetta il momento giusto"], mark: ["○", "△", "✕"],
  best: "Nei prossimi sei mesi, il momento migliore è {m}/{y}.", bestDay: "Questa settimana, il {d}/{m} è il giorno migliore.",
  groups: [
    ["money", "Soldi", [["sell", "Devo vendere questa casa (o questo bene)?"], ["invest", "Devo investire o avviare un’attività?"], ["lend", "Devo prestare soldi?"]]],
    ["people", "Persone", [["match", "Questa persona è giusta per me?"], ["contact", "Devo contattarla per primo?"]]],
    ["work", "Carriera ed esami", [["exam", "Passerò l’esame?"], ["promote", "Sarò promosso o eletto?"]]],
    ["health", "Salute", [["health", "Come va la salute (mia / della famiglia)?"]]],
    ["move", "Trasloco", [["move", "Devo traslocare o cambiare lavoro?"]]]
  ],
  ans: {
    sell: ["L’energia ora favorisce la vendita. È probabile che compaia qualcuno disposto a pagare un prezzo giusto — se le condizioni vanno bene, procedi.", "Vendere o aspettare vanno bene entrambi ora. Se non c’è fretta, aspetta il mese buono qui sotto e confronta i prezzi.", "Vendere di fretta ora rende difficile ottenere un prezzo giusto. Resisti un po’ e riguarda quando l’energia cambia."],
    invest: ["L’energia dei soldi si sta aprendo. Inizia per gradi invece che tutto in una volta e cavalca più a lungo il buon flusso.", "Puoi iniziare, ma in piccolo. Prova, osserva la risposta, poi cresci.", "Ora è il momento di conservare, non di far uscire soldi. Fai il piano e agisci in un mese migliore."],
    lend: ["Prestare ora difficilmente causerà problemi. Comunque, metti per iscritto data e importo.", "Se presti, presta solo ciò che potresti permetterti di perdere. Rifiutare con garbo di più non rovinerà il rapporto.", "La tua parte ora scappa facilmente. Offri il cuore, non i soldi — protegge entrambi."],
    contact: ["Un buon giorno perché i cuori si incontrino. Fatti avanti per primo con un messaggio breve e caloroso.", "Contattarla va bene, ma sii breve. Un saluto leggero funziona meglio.", "Oggi le parole si fraintendono facilmente. Contattala nel giorno migliore qui sotto e vi capirete molto meglio."],
    exam: ["L’energia del giorno sostiene con decisione l’esame. Scrivi con calma ciò che sai e renderai quanto le tue capacità — o di più.", "L’energia è stabile. Riduci solo gli errori: vai a letto presto la sera prima e comincia dalle domande che conosci.", "L’energia del giorno tende ad aumentare la tensione. La forma conta più di tutto — esercitati prima all’ora dell’esame."],
    promote: ["Un periodo in cui il tuo nome e la tua posizione salgono. Ciò che mostri ora diventa direttamente la tua valutazione.", "Le probabilità sono pari. Comunica ancora una volta con i tuoi superiori per far pendere la bilancia.", "Questo turno è di preparazione. Costruisci il tuo curriculum in vista del mese buono qui sotto."],
    match: ["Te lo mostreremo nel dettaglio in Affinità.", "", ""],
    move: ["Un buon momento per traslocare — la tua energia rinasce in un posto nuovo.", "Traslocare va bene, ma non c’è fretta. Confronta bene le opzioni.", "Meglio restare dove sei per ora. Ripensaci nel mese buono qui sotto."]
  },
  health: {
    verdict: ["Sembra stabile", "Serve un po’ di attenzione", "Fai più attenzione"], mark: ["○", "△", "△"],
    lead: "Abbiamo guardato l’energia della salute nei prossimi sei mesi.",
    low: "L’energia è più bassa intorno a {m}/{y}. In quel mese alleggerisci l’agenda, evita lunghi viaggi e prenota per tempo un controllo.",
    note: "Questa lettura usa metafore tradizionali dei cinque elementi e non è un giudizio medico. Non prevediamo mai durata della vita o malattie. Se non ti senti bene, rivolgiti a un medico."
  },
  why: "Perché: l’energia che arriva ora a {who} è “{ten}”.",
  why2: { move: "Arriva anche un’energia che scuote il tuo seggio (uno scontro), dando più forza al movimento.", hap: "L’energia in arrivo si dà la mano con il tuo seggio, quindi le cose vanno lisce.", chung: "L’energia in arrivo si scontra con il tuo seggio, quindi il cuore vacilla facilmente.", plain: "" },
  note: "Fai una domanda dà risposte di riferimento basate sul flusso del Saju tradizionale coreano. Per le decisioni importanti, valuta anche i fatti e il parere di esperti."
};
})();
