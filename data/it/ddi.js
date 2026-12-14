/* Zodiac animal fortune (English) */
(window.KF_TXT = window.KF_TXT || {}).it = Object.assign((window.KF_TXT || {}).it || {}, {});
window.KF_TXT.it.ddi = {
  title: "Animali dello zodiaco", sub: "Oggi e quest’anno per tutti e dodici gli animali",
  animals: ["Topo", "Bue", "Tigre", "Coniglio", "Drago", "Serpente", "Cavallo", "Capra", "Scimmia", "Gallo", "Cane", "Maiale"],
  ui: {
    mine: "Il mio animale", mineNote: "Il tuo animale cambia all’Ipchun (intorno al 4 febbraio) dell’anno di nascita. Se sei nato a gennaio o a inizio febbraio, potresti appartenere all’animale dell’anno precedente.",
    todayAll: "I dodici animali oggi", yearAll: "I dodici animali nel {y}", tapMore: "Tocca un animale per i dettagli",
    nature: "{a} nel profondo", good: "Buone combinazioni", care: "Facile scontrarsi con", lucky: "Fortuna per {a}", color: "Colore", dir: "Direzione", num: "Numeri",
    lockDay: "Sblocca per leggere la lettura completa di oggi per {a} e l’anno che viene.",
    lockYear: "Sblocca per leggere la fortuna di {a} nel {y}.",
    lockItems: ["La lettura completa del giorno per {a}, con una cosa da provare", "L’anno intero di {a} nel {y}", "Samjae · buone combinazioni · colore e direzione fortunati"],
    dayWhy: "Il pilastro del giorno di oggi è {gz}. Con {a} ({br}): {rel}",
    yearWhy: "Il {y} è un anno {gz}, l’anno di {yb}. Con {a} ({br}): {rel}",
    relName: { same: "stesso animale", hap: "Armonia a sei (attrazione reciproca)", samhap: "Armonia a tre (una squadra)", chung: "scontro", hae: "danno (fuori sintonia)", plain: "neutro" },
    tip: "Prova", yearChart: "I dodici animali nel {y}", yearsNote: "Anni di {a}: {list}"
  },
  nature: [
    "Sveglio e rapido nel leggere l’ambiente. Noti le piccole occasioni, gestisci le risorse con parsimonia e raccogli bene le informazioni. Tendi a preoccuparti, quindi esercitati a lasciar andare ogni tanto.",
    "Diligente e paziente. Porti a termine i compiti e ti guadagni fiducia con i fatti più che con le parole. Potrebbero chiamarti testardo — lascia ogni tanto aperta un’altra strada.",
    "Coraggioso e felice di guidare. Hai un forte senso della giustizia e brilli nelle grandi responsabilità, ma il carattere impulsivo può creare scontri. Fermarti un attimo ti rende ancora più grande.",
    "Gentile e sensibile. Non ami i conflitti, metti tutti a proprio agio e hai un occhio fine per la bellezza. Un cuore tenero può serbare a lungo le ferite — esercitati a dire le cose con chiarezza.",
    "Grandi sogni ed energia abbondante. Attiri le persone e sei adatto ai ruoli di guida. L’orgoglio può rendere difficile chiedere aiuto, quindi impara l’arte di camminare insieme.",
    "Saggio e riflessivo. Tranquillo in superficie, pianifichi con cura dentro e non molli mai un obiettivo fissato. Quando il dubbio cresce, apri il cuore a qualcuno di fiducia.",
    "Vivace e libero. Rapido ad agire e amante delle persone, sollevi l’atmosfera ovunque vai. Ti stanchi facilmente delle cose; costruire la forza di finire ciò che inizi ti porterà lontano.",
    "Mite e di buon cuore. Ti prendi cura degli altri, hai senso artistico e scegli l’armonia al conflitto. Tendi a rimandare le decisioni — comincia decidendo da solo le piccole cose.",
    "Arguto e versatile. Impari in fretta e hai molti modi ingegnosi per risolvere i problemi. Con tanti talenti puoi saltare da uno all’altro; approfondirne uno ti fa brillare.",
    "Meticoloso e laborioso. Rispetti orari e promesse e svolgi il lavoro con precisione. Standard alti possono renderti severo con gli altri — sii generoso con le lodi.",
    "Leale e onesto. Mantieni i legami che crei e vedi con chiarezza il giusto e lo sbagliato. Quando preoccupazione e diffidenza crescono, va bene appoggiarsi a chi ti fidi.",
    "Generoso e benedetto. Ti fidi delle persone e ami dare, quindi la gente si raduna intorno a te. Il tuo buon cuore può costarti — tieni chiare le questioni di soldi."
  ],
  day: {
    same: [
      { h: "Un’energia come la tua ti dà forza", b: "Oggi arriva un’energia uguale al tuo animale e la sicurezza sale. Bene per andare avanti, ma cresce anche la testardaggine, quindi ascolta gli altri almeno una volta.", t: "Scegli una cosa da finire oggi e finiscila." },
      { h: "Mantieni solo il tuo ritmo", b: "Un buon giorno per percorrere con costanza la tua strada. La competizione si accende facilmente con persone simili a te, quindi cedi quando puoi.", t: "Cerca un modo di collaborare invece di competere." },
      { h: "Un buon giorno per guardarti dentro", b: "Con la stessa energia raddoppiata, pregi e difetti si vedono chiaramente. Fai crescere ciò che fai bene e correggi un’abitudine che continua a farti inciampare.", t: "Scrivi un’abitudine che vuoi cambiare." }
    ],
    hap: [
      { h: "Oggi qualcuno viene ad aiutarti", b: "L’energia di oggi si accoppia con il tuo animale e porta fortuna con le persone. Bene per richieste, riconciliazioni e presentazioni — fatti avanti per primo.", t: "Manda un messaggio a qualcuno che non senti da tempo." },
      { h: "Le cose vanno al loro posto", b: "Un giorno di armonia a sei, in cui le cose si attraggono: piani e affari vanno lisci. Particolarmente buono per lavori comuni, contratti e appuntamenti.", t: "Fissa l’appuntamento che continui a rimandare." },
      { h: "I cuori si capiscono", b: "Un giorno in cui il senso arriva senza parole. Bene per parlare a cuore aperto con la famiglia o il partner; piccole gentilezze tornano moltiplicate.", t: "Di’ grazie a qualcuno di vicino." }
    ],
    samhap: [
      { h: "La forza viene dall’essere una squadra", b: "Oggi c’è energia di armonia a tre: più persone si radunano, meglio vanno le cose. Chiedi aiuto e muoviti in squadra invece di lottare da solo.", t: "Coinvolgi un’altra persona in ciò che stai facendo." },
      { h: "Cavalca la corrente", b: "L’energia intorno a te ti spinge avanti. Bene per nuovi inizi, presentazioni e organizzare incontri.", t: "Fai il primo passo su qualcosa a cui hai solo pensato." },
      { h: "Arrivano buone notizie", b: "In un giorno di armonia a tre, messaggi e occasioni gradite arrivano facilmente. Accoglile con mente aperta e la tua fortuna cresce.", t: "Non scartare un’offerta — guardala bene." }
    ],
    chung: [
      { h: "La fretta porta a scontri", b: "Oggi c’è scontro con il tuo animale. I piani possono cambiare e le discussioni si accendono facilmente, quindi rimanda di un giorno grandi decisioni e contratti.", t: "Sposta a domani le decisioni importanti." },
      { h: "Attento al corpo e alla strada", b: "In un giorno di scontro, guai di viaggio e salute arrivano facilmente. Guida piano e salta gli allenamenti intensi. È però un buon giorno per riordinare e pulire.", t: "Non esagerare — stasera riposa presto." },
      { h: "Scosso, ma con l’occasione di cambiare", b: "L’energia di scontro scuote anche ciò che è vecchio. Non reagire d’impulso; usa la giornata per capire cosa deve cambiare.", t: "Liberati di una cosa che non ti serve più." }
    ],
    hae: [
      { h: "Le parole si fraintendono facilmente", b: "Oggi l’energia di danno rende probabili i malintesi. Parla di persona invece che per messaggio e ricontrolla le cose importanti.", t: "Rileggi i messaggi che invii." },
      { h: "Fidati, ma verifica", b: "Tra persone vicine nascono facilmente rancori. Evita affari di soldi e garanzie, e rendi chiare le promesse.", t: "Lascia i discorsi sui soldi a un altro giorno." },
      { h: "Non ti crucciare per le piccolezze", b: "Oggi le piccole cose tendono a infastidirti. Niente di grave — lascia andare ciò che puoi e concentrati sui tuoi compiti.", t: "Fai una passeggiata per cambiare umore." }
    ],
    plain: [
      { h: "Una giornata calma e ordinaria", b: "Nessuna forte attrazione o scontro oggi — una giornata tranquilla. Continua a fare ciò che fai e si accumula.", t: "Spunta uno per uno gli elementi della tua lista." },
      { h: "Goditi i piccoli piaceri", b: "Niente di speciale, ma le piccole gioie ci sono. Prenditi cura di te con un cibo o un hobby che ami.", t: "Concediti un piccolo regalo." },
      { h: "Riordina e preparati", b: "Una giornata tranquilla, buona per preparare ciò che viene. Il tempo dedicato a pianificare, studiare o riordinare rende più leggera la prossima settimana.", t: "Scrivi in anticipo il programma della prossima settimana." }
    ]
  },
  year: {
    same: { h: "L’anno del tuo animale — un anno per ricostruirti", b: "Questo è l’anno del tuo animale. La tradizione dice che l’energia raddoppiata ti rende inquieto o instabile. Rafforza le basi invece di espandere, e fai prima controlli medici e pratiche burocratiche. È però l’anno migliore per riflettere e creare nuove abitudini.", t: "Riduci l’obiettivo di quest’anno a uno solo e scrivilo." },
    hap: { h: "Un anno per unirsi a chi aiuta", b: "L’energia di quest’anno forma un’armonia a sei con il tuo animale. Incontri brave persone e ricevi aiuto facilmente, il che dà forza a matrimonio, società, lavoro e cambi di lavoro. La fortuna cresce quando lavori con gli altri, quindi cura i tuoi legami.", t: "Contatta per primo qualcuno che vuoi incontrare quest’anno." },
    samhap: { h: "Un anno per cavalcare la corrente e farsi avanti", b: "Quest’anno forma un’armonia a tre con il tuo animale, quindi l’ambiente ti spinge avanti. Bene per nuove iniziative, formare una squadra e imparare. Quando arrivano le occasioni, coglile senza esitare — e condividi i meriti.", t: "Avvia nella prima metà dell’anno un progetto rimandato." },
    chung: { h: "Un anno di grandi cambiamenti — trovare la strada muovendosi", b: "Quest’anno c’è scontro con il tuo animale. Cambiamenti come traslochi, cambi di lavoro o separazioni arrivano facilmente; attenzione a salute e traffico. Invece di resistere a forza, accetta ciò che deve cambiare e si aprirà una nuova strada. Controlla bene i grandi contratti.", t: "Fai prima un controllo medico e rivedi le assicurazioni." },
    hae: { h: "Un anno per curare le relazioni", b: "Quest’anno forma un danno con il tuo animale, quindi malintesi e ferite nascono facilmente con le persone vicine. Tieni chiare parole e promesse, ed evita garanzie e affari di soldi. Una fiducia costante rende tutto più facile verso la seconda metà.", t: "Metti sempre per iscritto gli affari di soldi." },
    plain: { h: "Un anno in cui la costanza si accumula", b: "Nessuna forte scossa o attrazione quest’anno — un anno equilibrato. Continua con ciò che fai e abilità e risparmi si accumulano. Realizzare le cose pianificate una per una vale più delle grandi avventure.", t: "Fissa un piccolo obiettivo da raggiungere ogni mese." }
  }
};
