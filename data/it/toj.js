/* KoreanFortune — Tojeong Bigyeol, 144 hexagrams (our new reading, English). Uses KF_TOJ_BUILD from data/ko/toj.js so scores match every language. */
(function () {
var UP = [
  { h: "天行健步", hk: "Il Cielo avanza con forza", lv: 3, y: "Quest’anno l’energia del Cielo (乾) ti spinge avanti. È un buon anno per cominciare le grandi cose che hai rimandato, e la strada si apre fin dove arriva la tua determinazione. Ma più alto è il cielo, più forte è il vento — non lasciare che la sicurezza ti renda sordo agli altri." },
  { h: "澤上春風", hk: "Brezza di primavera sul lago", lv: 2, y: "Quest’anno porta l’energia del Lago (兌) — un anno in cui gioia e risate si radunano. Le persone si incontrano e le parole scorrono, quindi incontri e affari portano buone notizie. Ma negli anni pieni di divertimento, portafoglio e promesse si allentano — tienili sotto controllo." },
  { h: "日出東山", hk: "Il sole sorge sulla collina a est", lv: 1, y: "Quest’anno porta l’energia del Fuoco (離) — un anno in cui le cose vengono alla luce. Gli sforzi passati attirano l’attenzione e il tuo nome sale. Ma una luce forte mostra anche i piccoli difetti, quindi leviga ancora una volta parole e azioni." },
  { h: "雷動春山", hk: "Il tuono rotola sulla montagna di primavera", lv: 0, y: "Quest’anno porta l’energia del Tuono (震) — un anno di grandi movimenti e cambiamenti. Un trasloco, un nuovo lavoro o un nuovo inizio possono scuotere il tuo terreno, ma quella scossa risveglia i nuovi germogli. Chi si prepara invece di andare nel panico incontra la primavera dopo il tuono." },
  { h: "風過竹林", hk: "Il vento attraversa il bosco di bambù", lv: 0, y: "Quest’anno porta l’energia del Vento (巽) — un anno di andirivieni. Persone, soldi e notizie entrano ed escono come il vento. Segui il flusso invece di aggrapparti, tieni vicino solo ciò che serve e attraverserai l’anno con leggerezza." },
  { h: "水渡險灘", hk: "L’acqua attraversa le rapide", lv: -2, y: "Quest’anno porta l’energia dell’Acqua (坎) — un anno di rapide da attraversare. Arriveranno alcuni passaggi difficili, ma l’acqua trova sempre la via del mare, anche se deve aggirare. Attraversa un passo alla volta senza fretta, e dove c’erano le rapide resterà la saggezza." },
  { h: "山中靜坐", hk: "Seduto in silenzio tra le montagne", lv: -1, y: "Quest’anno porta l’energia della Montagna (艮) — un anno per fermarsi e guardarsi indietro. È il momento di consolidare invece di espandere. Metti da parte l’impazienza e riposa; ti prepara a un grande passo l’anno prossimo." },
  { h: "大地含春", hk: "La vasta terra custodisce la primavera", lv: 1, y: "Quest’anno porta l’energia della Terra (坤) — un anno di ricevere e nutrire. Le benedizioni tornano quando sostieni le persone e il lavoro invece di metterti davanti. Un anno onesto, che restituisce ciò che semini; la diligenza è la tua forza più grande." }
];
var MID = [
  { s: [-2, -2, -1, -1, 0, 0, 1, 1, 1, 2, 2, 1], y: "L’anno parte lento e fiorisce strada facendo. La primavera può sembrare bloccata, ma le cose si sciolgono in estate e il raccolto più grande arriva in autunno e inverno. Non arrendersi presto è la chiave." },
  { s: [0, 1, 2, 1, 0, -1, -1, 0, 1, 2, 1, 0], y: "L’anno fiorisce in primavera e raccoglie in autunno. Semina nel 2º–3º mese, riposa nella calura estiva e raccogli nel 9º–10º. Segui le stagioni e l’anno si riempie senza fatica." },
  { s: [-1, 0, 0, 1, 2, 2, 1, 0, 0, -1, -1, 0], y: "L’anno è più caldo in piena estate. Occasioni e persone arrivano di corsa intorno al 5º–6º mese, quindi preparati dalla primavera. Dopo l’autunno, rallenta e proteggi ciò che hai raccolto." },
  { s: [2, 2, 1, 1, 0, 0, -1, -1, -1, 0, -1, -1], y: "L’anno parte forte e chiede attenzione più avanti. Usa la buona energia iniziale per finire presto le cose importanti, e nella seconda metà scegli di proteggere invece di espandere." },
  { s: [1, -1, 1, -1, 2, -1, 1, -1, 1, 0, 1, -1], y: "L’anno si muove a onde frequenti. Mesi buoni e mesi di cautela si alternano, quindi concentra il lavoro nei mesi buoni e riposa in quelli di cautela." },
  { s: [1, 0, -1, -1, -2, -1, 0, 0, 1, 1, 2, 2], y: "L’anno aspetta la primavera attraverso l’inverno. C’è un respiro profondo a metà estate, ma dall’autunno l’energia si riempie di nuovo e accogli la fine dell’anno con luminosità." }
];
var LOW = [
  { adj: 4, y: "Finisce bene. Ciò per cui hai lavorato quest’anno si chiude con un sorriso, e buone notizie aspettano a fine anno." },
  { adj: 0, y: "Finisce con calma. L’anno si chiude senza grandi oscillazioni — usa l’ultimo mese per pianificare il prossimo." },
  { adj: -3, y: "Attenzione al finale. Verso fine anno riduci spese e litigi; resta attento fino all’ultimo e passerai al nuovo anno in sicurezza." }
];
var H2 = [
  [["枯木逢春", "l’albero secco incontra la primavera"], ["苦盡甘來", "dopo l’amaro viene il dolce"], ["先難後易", "difficile all’inizio, facile dopo"]],
  [["花開結實", "i fiori sbocciano e danno frutto"], ["春耕秋收", "arare in primavera, raccogliere in autunno"], ["順天者興", "chi segue il cielo prospera"]],
  [["夏日當空", "il sole d’estate è alto nel cielo"], ["盛極守中", "al culmine, tieni il centro"], ["熱中求涼", "nel caldo, cerca il fresco"]],
  [["先得後守", "prima guadagna, poi custodisci"], ["見好卽收", "quando va bene, raccogli"], ["善始愼終", "buon inizio — cura la fine"]],
  [["波上行舟", "una barca naviga sulle onde"], ["一起一伏", "ora sale, ora si abbassa"], ["隨波待時", "segui le onde e attendi il momento"]],
  [["冬去春來", "l’inverno se ne va e arriva la primavera"], ["否極泰來", "quando il blocco finisce, arriva l’apertura"], ["靜待東風", "aspetta in silenzio il vento dell’est"]]
];
var MON = [
  ["La porta del nuovo anno si spalanca. Inizia questo mese ciò che hai pianificato.", "La porta è aperta ma il vento è freddo. Pianifica ora; agisci piano.", "Se corri all’inizio dell’anno inciampi. Prima cura la casa."],
  ["Una persona d’aiuto arriva da est. Rispondi a qualcuno che taceva da tempo.", "Come ghiaccio che si scioglie, le cose si allentano a poco a poco.", "Il vento di primavera agita il cuore — rimanda le grandi promesse."],
  ["Fiori sbocciano su rami secchi. Un buon mese per iniziare ciò che hai rimandato.", "Un mese per seminare. Non affrettare i risultati.", "Il freddo tardivo può nuocere alla salute. Non esagerare."],
  ["Il sole di primavera è generoso — persone e soldi si radunano insieme.", "Un mese tranquillo. Continua con costanza ciò che stai facendo.", "Troppe parole portano guai. Tieni la bocca pesante."],
  ["Il sole d’inizio estate fa salire il tuo nome. Va bene farsi avanti.", "Impegnato, ma guadagni qualcosa.", "L’energia si affloscia come un campo nella siccità. Rimanda le grandi decisioni."],
  ["Come il verde che si fa più intenso, il tuo lavoro diventa rigoglioso.", "Un mese per riposare nella calura. Prima cura il corpo.", "Come strade bloccate dalle piogge monsoniche, le cose vanno lente. Aspetta e si schiarisce."],
  ["La pioggia bagna il campo. Arriva un aiuto inatteso.", "Entrate e uscite sono quasi pari. Controlla i conti.", "Attenzione vicino all’acqua e nei lunghi viaggi. Se hai fretta, perdi."],
  ["Il grano matura nei campi d’autunno. Il mese migliore per raccogliere.", "Condividi ciò che raccogli e crescerà.", "L’avidità prima del raccolto costa cara. Custodisci ciò che va custodito."],
  ["Un vento fresco schiarisce la mente. Prendi ora le decisioni importanti.", "Un mese per riordinare e rifinire. Chiudi le faccende vecchie.", "Il vento freddo porta solitudine. Tieni le persone vicine."],
  ["Come le foglie cambiano colore, i tuoi sforzi vengono visti.", "Un mese equilibrato. Preparati all’inverno che viene.", "Come foglie che cadono, molto scivola via. Taglia le spese."],
  ["Nelle lunghe notti fai bei sogni. Arrivano buone notizie.", "Un mese per raccogliere forze in silenzio.", "Il freddo ti fa rannicchiare. Prima cura la salute."],
  ["Chiudi l’anno con un sorriso. Ringrazia.", "Un mese per ripensare con calma all’anno.", "Nell’ultimo mese, salda debiti e litigi prima di attraversare."]
];
LOW.forEach(function (l) { l.sep = " — "; });
var T = window.KF_TOJ_BUILD(UP, MID, LOW, H2, MON);
var en = (window.KF_TXT = window.KF_TXT || {}).it = (window.KF_TXT.it || {});
en.toj = T;
})();
