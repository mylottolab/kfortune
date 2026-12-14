/* Lucky numbers · Moving direction · Samjae (English) */
(window.KF_TXT = window.KF_TXT || {}).pt = Object.assign((window.KF_TXT || {}).pt || {}, {});
window.KF_TXT.pt.extra = {
  tLotto: "Números da Sorte", tLottoS: "Palpites de loteria para 12 países, tirados do seu saju",
  tMove: "Direção da Mudança · Dias Bons", tMoveS: "Direções boas e ruins este ano · dias auspiciosos",
  tSamjae: "Samjae (três anos difíceis)", samjaeIn: ["Este ano: entrando no Samjae", "Este ano: no meio do Samjae", "Este ano: saindo do Samjae"],
  samjaeNo: "Você não está no Samjae este ano", samjaeNext: "Próximo Samjae: três anos a partir de {y}",
  samjaeWhy: "Para quem nasceu no ano do {br} ({grp}), o Samjae cai em {a}, {b} e {c}. A tradição coreana chama esses três anos — entrada, permanência e saída — de um tempo para pensar duas vezes antes de grandes decisões.",
  samjaeTip: ["Construa sobre o que já faz em vez de começar algo novo. Para grandes contratos ou mudança, escolha a data com cuidado.", "Dizem ser o ano mais pesado. Faça um check-up, revise seguros e documentos e adie fianças e investimentos arriscados.", "O ano de saída — as coisas começam a se soltar. Termine bem e o próximo ano será mais leve."],

  lotGame: "Escolha uma loteria", lotToday: "Números da sorte de hoje · {n} linhas", lotWhy: "As energias que apoiam o saju de {name} são {e1} e {e2}. Seguindo os pares de números do Hado (河圖), números terminados em {d} saem um pouco mais. O mesmo dia sempre dá os mesmos números.",
  lotBonus: "Bônus", lotFreeLock: "Clientes pagantes ganham até 10 linhas grátis por dia", lotFreeLockS: "Libera com qualquer compra — o passe de 1 ano, o saju vitalício ou uma leitura do Tojeong.",
  lotMore: "Precisa de mais números?", lotPack: "Pacote de {n} linhas", lotPackS: "{n} linhas para esta loteria · cabe numa página de PDF", lotMine: "Meus pacotes de números", lotOpen: "Abrir", lotClose: "Fechar",
  lotNote: "Os números da sorte são uma forma divertida de brincar com as energias do seu saju. Não prometem prêmio. Respeite as leis e os limites de idade do seu país.",
  lotPrintH: "Números da sorte de {name} · {game}", lotPrintS: "{date} · KoreanFortune",

  mvYear: "Direção da mudança {y}", mvYearS: "Do Ipchun (por volta de 4 de fev. de {y}) até o próximo Ipchun", mvMe: "Estrela natal de {name}: {star}",
  mvMeWhy: "No sistema das Nove Estrelas (九星), sua estrela vem do ano de nascimento (contado a partir do Ipchun). Direções com uma estrela que apoia a sua são boas, e as estrelas mudam de lugar todo ano.",
  lv: ["Boa", "Neutra", "Evite"],
  mvCommon: "Direções que todos devem evitar este ano", mvCommonS: "São as mesmas para todos, seja qual for o signo ou a estrela.",
  mvPersonal: "Suas direções e os motivos", mvLock: "Veja os motivos das 8 direções pela sua estrela, os meses bons e os dias recomendados para a mudança", mvLockS: "Incluído no passe de 1 ano. Também pode ser comprado à parte.",
  mvBuy: "Abrir direção da mudança {y}", mvBest: "Melhores direções", mvNone: "Nenhuma direção é muito boa este ano. Mude-se para perto ou escolha uma direção boa num mês bom.",
  why: {
    ohwang: "Cinco Amarelo (五黃殺) — a direção onde está a estrela Cinco Amarelo Terra. Dizem que estraga e bloqueia tudo; é a direção que todos mais evitam.",
    amgeom: "Espada Escura (暗劍殺) — oposta ao Cinco Amarelo. Ligada a acidentes súbitos e problemas causados por outros.",
    bonmyeong: "Bloqueio da própria estrela (本命殺) — sua estrela, {me}, está aqui. Pesa sobre o corpo e a saúde.",
    jeoksal: "Oposto da própria estrela (本命的殺) — oposta à sua estrela. Os planos tendem a sair contra a sua intenção.",
    pa: "Quebra do Ano (歲破) — a direção que choca de frente com este ano ({br}). Promessas e contratos se rompem facilmente.",
    mpa: "Quebra do Mês (月破) — choca com o ramo daquele mês.",
    daejang: "Grande General (大將軍方) — onde fica o Grande General deste ano. Os coreanos evitavam mudar-se, ampliar ou reformar nessa direção.",
    samsal: "Três Matanças (三殺方) — três forças nocivas se reúnem aqui. A tradição manda adiar mudança, obras e casamentos nessa direção.",
    saenggi: "Energia vital (生氣) — {st} aqui gera sua estrela {me}. Ajuda e energia nova fluem; a melhor combinação.",
    toegi: "Energia doada (洩氣) — sua estrela gera {st} aqui. Sem dano, mas você reparte sua força; levemente boa.",
    bihwa: "Mesma energia (比和) — {st} tem o mesmo elemento da sua estrela, e as duas convivem bem.",
    clash: "Choque — {st} e sua estrela se restringem, então não é especialmente boa."
  },
  starEff: [null, "Pessoas, afeto e descanso — as relações se aprofundam e o corpo se recupera", "Lar e estabilidade — a casa se assenta e o esforço é recompensado", "Novo começo e vitalidade — as coisas começam a andar", "Confiança e conexões — negócios, casamento e apresentações fluem", "O centro · grande mudança (Cinco Amarelo)", "Apoio de cima e conquistas — promoção e padrinhos", "Dinheiro e alegria — renda e encontros felizes", "Mudança e acúmulo — imóveis, poupança e continuidade da família", "Nome e brilho — reputação, provas e documentos brilham"],
  stars: [null, "一白 Um Branco Água", "二黑 Dois Preto Terra", "三碧 Três Jade Madeira", "四綠 Quatro Verde Madeira", "五黃 Cinco Amarelo Terra", "六白 Seis Branco Metal", "七赤 Sete Vermelho Metal", "八白 Oito Branco Terra", "九紫 Nove Roxo Fogo"],
  dirs: { N: "N", NE: "NE", E: "L", SE: "SE", S: "S", SW: "SO", W: "O", NW: "NO" },
  mvMonths: "Direções boas por mês", mvMonthsS: "Melhor quando o ano e o mês são bons (★). Os meses são os meses tradicionais dos termos solares (寅月 começa no Ipchun); as datas gregorianas aparecem sob cada mês.", mvMonthN: "M{m}",
  mvDays: "Dias bons · “Son-eomneun nal”", mvDaysS: "Dos próximos 90 dias: dias livres de espíritos errantes (dias lunares 9, 10, 19, 20, 29, 30) que não chocam com o pilar do ano ou do dia de {name} e trazem boa energia.",
  mvSon: "dia sem espíritos", mvLunar: "Lunar {d}/{m}", mvScore: "energia do dia {s}", mvDayDirs: "Direções boas este mês: {d}",
  mvNote: "A direção é da sua casa atual para a nova (confira com a bússola de um app de mapas). Esta leitura combina as Nove Estrelas com o Grande General coreano, as Três Matanças e os dias sem espíritos; o teste mais importante de uma casa ainda é a sua própria vida e as suas circunstâncias.",
  animals: ["Rato", "Boi", "Tigre", "Coelho", "Dragão", "Serpente", "Cavalo", "Cabra", "Macaco", "Galo", "Cão", "Porco"],
  payMove: "Direção da mudança {y} · dias bons", payLot: "Números da sorte {n} linhas · {game}",
  mvPrintH: "Direção da mudança de {name} {y} · dias bons", compassN: "N"
};

/* 토정비결: 음력 달 · 양력 날짜 · 설 전 안내 */
Object.assign(window.KF_TXT["pt"].extra, {"md": "{d}/{m}", "tojRange": "solar {a}–{b}", "tojNow": "este mês", "tojBefore": "O Seollal (Ano-Novo Lunar) ainda não chegou. O Tojeong de {y} começa no Seollal ({seol}); pelo calendário lunar ainda é {mon} de {py}. Leia este mês no Tojeong de {py} — é grátis.", "tojBeforeGo": "Ler {mon} de {py}"});
Object.assign(window.KF_TXT["pt"].extra, {"ymd": "{d}/{m}/{y}", "tojRange": "Gregoriano {a} – {b}", "tojLunar": "Os doze meses são meses lunares. As datas gregorianas aparecem sob cada mês."});
Object.assign(window.KF_TXT["pt"].extra, {"placeHint2": "Digite uma cidade ou um estado / província e escolha na lista (ex.: Recife, Pernambuco, Porto). Usamos o relógio local e a hora solar daquele dia e lugar.", "placeErr": "Escolha seu local de nascimento na lista, por favor.", "plProv": "estado / província inteiro"});
Object.assign(window.KF_TXT["pt"].extra, {"whoTitle": "De quem é a sorte que vamos ler?", "whoNew": "+ Outra pessoa (cadastrar)", "whoCodeT": "Código de retorno de {name}", "whoCopy": "Copiar", "whoCodeNote": "Anote este código ou tire uma foto. Digite-o em qualquer aparelho, a qualquer hora, para ver esta leitura de novo. O nome não fica guardado no código.", "whoForget": "Remover {name} deste aparelho", "whoForgetQ": "Remover {name} deste aparelho? Com o código você pode trazer de volta quando quiser.", "whoForgetOk": "Remover", "whoLoad": "Carregar com um código", "whoLoadGo": "Carregar", "whoBad": "Esse código não parece certo. Confira, por favor.", "whoNoName": "Pessoa carregada"});
Object.assign(window.KF_TXT["pt"].extra, {"whoBtn": "Outras"});
Object.assign(window.KF_TXT["pt"].extra, {"placeAsk": "Escreva o nome atual da cidade onde nasceu, com o estado ou província, em inglês (ex.: Recife, Pernambuco).", "placePh": "ex.: Recife, Pernambuco", "plOk": "Vamos calcular para {place}", "plMany": "Há vários lugares com esse nome. Toque no certo ou acrescente o estado / província.", "plNone": "Não encontramos esse lugar. Escreva de novo a cidade e o estado / província em inglês (ex.: Recife, Pernambuco).", "plNoneList": "Ainda não encontrado. Escolha na lista abaixo a cidade mais próxima de onde você nasceu.", "plListPick": "Escolha a cidade mais próxima"});
