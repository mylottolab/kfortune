/* KoreanFortune — Tojeong Bigyeol, 144 hexagrams (our new reading, English). Uses KF_TOJ_BUILD from data/ko/toj.js so scores match every language. */
(function () {
var UP = [
  { h: "天行健步", hk: "O Céu avança com força", lv: 3, y: "Este ano a energia do Céu (乾) puxa você para a frente. É um bom ano para começar as grandes coisas que você vinha adiando, e o caminho se abre até onde for a sua determinação. Mas quanto mais alto o céu, mais forte o vento — não deixe a confiança te tornar surdo aos outros." },
  { h: "澤上春風", hk: "Brisa de primavera sobre o lago", lv: 2, y: "Este ano traz a energia do Lago (兌) — um ano em que alegria e risos se juntam. As pessoas se reúnem e as palavras fluem, então encontros e negócios trazem boas notícias. Mas em anos cheios de diversão, carteira e promessas se afrouxam — mantenha-as sob controle." },
  { h: "日出東山", hk: "O sol nasce sobre a colina do leste", lv: 1, y: "Este ano traz a energia do Fogo (離) — um ano em que as coisas vêm à luz. Seus esforços passados chamam a atenção e seu nome sobe. Mas a luz forte também mostra pequenas falhas, então lapide mais uma vez suas palavras e atitudes." },
  { h: "雷動春山", hk: "O trovão rola sobre a montanha de primavera", lv: 0, y: "Este ano traz a energia do Trovão (震) — um ano de grande movimento e mudança. Uma mudança de casa, um novo emprego ou um recomeço podem sacudir seu chão, mas esse tremor desperta os novos brotos. Quem se prepara em vez de entrar em pânico encontra a primavera depois do trovão." },
  { h: "風過竹林", hk: "O vento atravessa o bambuzal", lv: 0, y: "Este ano traz a energia do Vento (巽) — um ano de idas e vindas. Pessoas, dinheiro e notícias entram e saem como o vento. Siga o fluxo em vez de agarrá-lo, mantenha perto só o que precisa e você atravessará o ano com leveza." },
  { h: "水渡險灘", hk: "A água atravessa as corredeiras", lv: -2, y: "Este ano traz a energia da Água (坎) — um ano de atravessar corredeiras. Virão algumas passagens difíceis, mas a água sempre acha o caminho até o mar, mesmo que precise contornar. Atravesse um passo de cada vez, sem pressa, e a sabedoria fica onde estavam as corredeiras." },
  { h: "山中靜坐", hk: "Sentado em silêncio nas montanhas", lv: -1, y: "Este ano traz a energia da Montanha (艮) — um ano para parar e olhar para trás. É hora de consolidar em vez de expandir. Deixe a impaciência de lado e descanse; isso te prepara para um grande passo no ano que vem." },
  { h: "大地含春", hk: "A vasta terra guarda a primavera", lv: 1, y: "Este ano traz a energia da Terra (坤) — um ano de receber e nutrir. As bênçãos voltam quando você apoia as pessoas e o trabalho em vez de ir à frente. Um ano honesto, que devolve o que você planta; a dedicação é sua maior força." }
];
var MID = [
  { s: [-2, -2, -1, -1, 0, 0, 1, 1, 1, 2, 2, 1], y: "O ano começa devagar e floresce com o tempo. A primavera pode parecer travada, mas as coisas se soltam no verão e a maior colheita vem no outono e no inverno. Não desistir cedo é a chave." },
  { s: [0, 1, 2, 1, 0, -1, -1, 0, 1, 2, 1, 0], y: "O ano floresce na primavera e colhe no outono. Semeie no 2º–3º mês, descanse no calor do verão e colha no 9º–10º. Siga as estações e o ano se enche sem esforço." },
  { s: [-1, 0, 0, 1, 2, 2, 1, 0, 0, -1, -1, 0], y: "O ano é mais quente no auge do verão. Oportunidades e pessoas chegam em peso por volta do 5º–6º mês, então prepare-se desde a primavera. Depois do outono, desacelere e proteja o que juntou." },
  { s: [2, 2, 1, 1, 0, 0, -1, -1, -1, 0, -1, -1], y: "O ano começa forte e pede cuidado depois. Use a boa energia inicial para terminar logo as coisas importantes e, na segunda metade, escolha proteger em vez de expandir." },
  { s: [1, -1, 1, -1, 2, -1, 1, -1, 1, 0, 1, -1], y: "O ano se move em ondas frequentes. Meses bons e meses de cautela se alternam, então concentre o trabalho nos bons e descanse nos de cautela." },
  { s: [1, 0, -1, -1, -2, -1, 0, 0, 1, 1, 2, 2], y: "O ano espera a primavera durante o inverno. Há uma respiração funda no meio do verão, mas a partir do outono a energia volta a encher e você recebe o fim do ano com brilho." }
];
var LOW = [
  { adj: 4, y: "Termina bem. O que você trabalhou este ano se fecha com um sorriso, e boas notícias esperam no fim do ano." },
  { adj: 0, y: "Termina com calma. O ano se fecha sem grandes oscilações — use o último mês para planejar o próximo." },
  { adj: -3, y: "Cuidado com o final. No fim do ano, corte gastos e brigas; fique atento até o último dia e você entrará no ano novo em segurança." }
];
var H2 = [
  [["枯木逢春", "a árvore seca encontra a primavera"], ["苦盡甘來", "depois do amargo vem o doce"], ["先難後易", "difícil no começo, fácil depois"]],
  [["花開結實", "as flores se abrem e dão fruto"], ["春耕秋收", "arar na primavera, colher no outono"], ["順天者興", "quem segue o céu prospera"]],
  [["夏日當空", "o sol de verão no alto do céu"], ["盛極守中", "no auge, mantenha o centro"], ["熱中求涼", "no calor, busque o frescor"]],
  [["先得後守", "primeiro ganhar, depois guardar"], ["見好卽收", "quando estiver bom, recolha"], ["善始愼終", "bom começo — cuide do fim"]],
  [["波上行舟", "um barco navega sobre as ondas"], ["一起一伏", "ora sobe, ora se recolhe"], ["隨波待時", "siga as ondas e espere a hora"]],
  [["冬去春來", "o inverno vai e a primavera vem"], ["否極泰來", "quando o bloqueio acaba, vem a abertura"], ["靜待東風", "espere em silêncio o vento do leste"]]
];
var MON = [
  ["A porta do ano novo se abre por inteiro. Comece neste mês o que você planejou.", "A porta está aberta, mas o vento é frio. Planeje agora; aja devagar.", "Apresse-se no ano novo e você tropeça. Cuide primeiro da sua casa."],
  ["Uma pessoa prestativa vem do leste. Responda a alguém que está calado há tempos.", "Como gelo derretendo, as coisas se soltam pouco a pouco.", "O vento da primavera agita o coração — adie grandes promessas."],
  ["Flores se abrem em galhos secos. Um bom mês para começar o que você vinha adiando.", "Um mês para semear. Não apresse os resultados.", "O frio tardio pode afetar a saúde. Não exagere."],
  ["O sol da primavera é generoso — pessoas e dinheiro se juntam.", "Um mês tranquilo. Siga firme no que está fazendo.", "Muitas palavras trazem problemas. Mantenha a boca pesada."],
  ["O sol do início do verão faz seu nome subir. Pode dar um passo à frente.", "Corrido, mas você ganha algo.", "A energia murcha como um campo na seca. Adie as grandes decisões."],
  ["Como o verde que se aprofunda, seu trabalho fica viçoso.", "Um mês para descansar no calor. Cuide primeiro do corpo.", "Como estradas bloqueadas pelas chuvas de monção, as coisas andam devagar. Espere e o tempo abre."],
  ["A chuva encharca o campo. Chega uma ajuda inesperada.", "Entradas e saídas quase iguais. Confira suas contas.", "Cuidado perto da água e em viagens longas. Na pressa, você perde."],
  ["O grão amadurece nos campos de outono. O melhor mês para colher.", "Divida o que colher e isso cresce.", "A ganância antes da colheita custa caro. Guarde o que precisa ser guardado."],
  ["Um vento fresco clareia a mente. Faça agora os julgamentos importantes.", "Um mês para arrumar e aperfeiçoar. Termine os assuntos pendentes.", "O vento frio traz solidão. Mantenha as pessoas por perto."],
  ["Como as folhas mudam de cor, seus esforços são vistos.", "Um mês equilibrado. Prepare-se para o inverno que vem.", "Como folhas caindo, muita coisa escapa. Corte gastos."],
  ["Nas noites longas você sonha bem. Chegam boas notícias.", "Um mês para juntar forças em silêncio.", "O frio faz você se encolher. Cuide primeiro da saúde."],
  ["Você fecha o ano com um sorriso. Agradeça.", "Um mês para olhar com calma para o ano que passou.", "No último mês, acerte dívidas e desavenças antes de atravessar."]
];
LOW.forEach(function (l) { l.sep = " — "; });
var T = window.KF_TOJ_BUILD(UP, MID, LOW, H2, MON);
var en = (window.KF_TXT = window.KF_TXT || {}).pt = (window.KF_TXT.pt || {});
en.toj = T;
})();
