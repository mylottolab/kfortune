/* KoreanFortune — Compatibility & Ask a question (English) */
(function () {
var en = (window.KF_TXT = window.KF_TXT || {}).pt = (window.KF_TXT.pt || {});
en.gung = {
  title: "Compatibilidade", pick: "Com quem?", me: "Eu", other: "Outra pessoa", addOther: "+ Adicionar a data de nascimento",
  types: [["love", "Casal"], ["work", "Trabalho"], ["family", "Família"], ["friend", "Amigos"]],
  area: { heart: "Coração", life: "Dia a dia", money: "Dinheiro", future: "Futuro", total: "Afinidade" },
  rel: [
    "{a} é {ia}; {b} é {ib}. Nascidos com o mesmo tipo de energia, vocês se entendem sem palavras. Mas, por serem parecidos, são teimosos do mesmo jeito — quando batem de frente, ninguém recua.",
    "{a} é {ia}; {b} é {ib}. {gen} {a} dá e {b} floresce. Se {b} mostrar gratidão com frequência para que {a} não se esgote, o calor dura.",
    "{a} é {ia}; {b} é {ib}. {gen} {a} conduz e {b} acompanha, então as coisas se resolvem rápido. Só cuide para que as palavras de quem lidera não virem ordens.",
    "{a} é {ia}; {b} é {ib}. {gen} {b} define o padrão e {a} se fortalece dentro dele. Respeitem o espaço um do outro para que {a} não se sinta preso.",
    "{a} é {ia}; {b} é {ib}. {gen} {a} se sente à vontade e fortalecido ao lado de {b}. Pequenos gestos de retribuição mantêm esse laço por muito tempo."
  ],
  gen: ["Como a água faz a árvore crescer,", "Como a madeira alimenta o fogo,", "Como o fogo vira cinza e enriquece o solo,", "Como a terra guarda e faz crescer o metal,", "Como a água clara brota da rocha,"],
  ctl: ["Como o machado dá forma à árvore,", "Como a água doma as chamas,", "Como a árvore rompe o solo para criar raízes,", "Como o fogo derrete o ferro e o transforma em ferramenta,", "Como a margem guia o riacho,"],
  stemHap: "Acima de tudo, os dois caracteres centrais de vocês se atraem — uma “união celeste” (天干合). Provavelmente vocês não se sentiram estranhos nem no primeiro encontro. A tradição chama isso de um laço feito pelo céu.",
  dayRel: {
    hap: "Os seus assentos (ramos do dia) também se dão as mãos numa “harmonia de seis”, então a vida diária juntos corre bem.",
    samhap: "Os seus assentos formam uma “harmonia de três”, então vocês ganham força caminhando rumo a um objetivo comum.",
    chung: "Mas os seus assentos (ramos do dia) se chocam de frente. Hábitos e espaço podem gerar discussões — combinar quartos e horários próprios ajuda muito.",
    plain: "Os seus assentos ficam lado a lado em silêncio, então o dia a dia juntos flui sem esforço."
  },
  yearRel: {
    hap: "Os seus animais do zodíaco também se harmonizam, então família e amigos acolhem esse laço.",
    samhap: "Os seus animais do zodíaco formam uma harmonia de três, então os seus círculos se misturam bem.",
    chung: "Os seus animais do zodíaco se chocam, então as opiniões podem divergir em encontros de família ou amigos — combinem antes de ser aliados um do outro.",
    plain: ""
  },
  comp: ["{b} tem a energia {e} que falta a {a}, então vocês preenchem as lacunas um do outro.", "Nenhum dos dois tem a energia {e}, então façam um esforço consciente juntos no que ela rege (ex.: {eh})."],
  eHint: ["começar coisas novas", "expressar sentimentos", "firmar-se num só lugar", "decidir e deixar ir", "descansar e economizar"],
  money: ["A afinidade financeira é boa. Juntos vocês trocam o que cada um precisa, e a riqueza se acumula fácil.", "A afinidade financeira é mediana. Que um administre o dinheiro e o outro revise.", "A afinidade financeira pede cuidado. Decidam juntos os grandes gastos e investimentos, e mantenham reservas de emergência separadas para ter paz."],
  end: {
    love: ["Um laço de reconhecimento mútuo. Cuidem dele como agora e ele se aprofunda a cada ano.", "Uma boa combinação se os dois se esforçarem. Aproveitem as diferenças em vez de tentar corrigi-las.", "Um laço que precisa de tempo para se afinar. Sem pressa — respeitem o ritmo um do outro."],
    work: ["Juntos, um mais um dá três.", "Bons colegas quando os papéis estão claros.", "Melhor dividir as áreas do que fazer o mesmo trabalho juntos."],
    family: ["Uma família que se apoia mutuamente.", "Um pouco mais de expressão aproxima vocês.", "Quando houver atrito, um pouco de distância protege os dois."],
    friend: ["Uma amizade que vai durar.", "Amigos com quem é fácil passar o tempo.", "Amigos que ficam mais felizes ao se ver de vez em quando."]
  },
  note: "A compatibilidade é um guia para se entenderem. Entre pessoas, o que mais importa é o coração e o esforço."
};
en.ask = {
  title: "Faça uma pergunta", lead: "Escolha uma pergunta. Respondemos primeiro com ○ △ ✕ e depois damos o motivo e o melhor momento.",
  who: "De quem vamos ler a sorte?", examDate: "Data da prova (ou do resultado)", ask: "Ver a resposta", again: "Perguntar outra coisa",
  verdict: ["Sim, vá em frente", "Meio a meio", "Espere a hora certa"], mark: ["○", "△", "✕"],
  best: "Nos próximos seis meses, a melhor época é {m}/{y}.", bestDay: "Nesta semana, {m}/{d} é o melhor dia.",
  groups: [
    ["money", "Dinheiro", [["sell", "Devo vender esta casa (ou este bem)?"], ["invest", "Devo investir ou abrir um negócio?"], ["lend", "Devo emprestar dinheiro?"]]],
    ["people", "Pessoas", [["match", "Essa pessoa é certa para mim?"], ["contact", "Devo procurar a pessoa primeiro?"]]],
    ["work", "Carreira e provas", [["exam", "Vou passar na prova?"], ["promote", "Vou ser promovido ou eleito?"]]],
    ["health", "Saúde", [["health", "Como está a (minha / da família) saúde?"]]],
    ["move", "Mudança", [["move", "Devo me mudar ou trocar de emprego?"]]]
  ],
  ans: {
    sell: ["A energia agora favorece a venda. É provável que apareça alguém que pague um preço justo — se as condições servirem, siga em frente.", "Vender ou esperar, ambos estão bem agora. Se não houver pressa, espere o bom mês abaixo e compare os preços.", "Vender às pressas agora dificulta um preço justo. Segure um pouco e olhe de novo quando a energia mudar."],
    invest: ["A energia do dinheiro está se abrindo. Comece em partes em vez de tudo de uma vez e aproveite o bom fluxo por mais tempo.", "Você pode começar, mas pequeno. Teste, observe a reação e depois cresça.", "Agora é hora de guardar, não de deixar o dinheiro sair. Faça o plano e aja num mês melhor."],
    lend: ["Emprestar agora dificilmente trará problemas. Mesmo assim, ponha a data e o valor por escrito.", "Se emprestar, empreste só o que poderia perder. Recusar mais com educação não vai ferir a relação.", "A sua parte escapa fácil agora. Ofereça o coração, não o dinheiro — isso protege os dois."],
    contact: ["Um bom dia para os corações se encontrarem. Procure a pessoa primeiro com uma mensagem curta e calorosa.", "Procurar está bem, mas seja breve. Um olá leve funciona melhor.", "As palavras se desencontram fácil hoje. Fale com a pessoa no dia melhor abaixo e vocês vão se entender muito mais."],
    exam: ["A energia do dia apoia firmemente a prova. Escreva com calma o que você sabe e vai render tanto quanto sua capacidade — ou mais.", "A energia está estável. Só diminua os erros: durma cedo na véspera e comece pelas questões conhecidas.", "A energia do dia tende a aumentar a tensão. A disposição é o que mais importa — treine antes no horário da prova."],
    promote: ["Uma época em que seu nome e sua posição sobem. O que você mostrar agora vira diretamente sua avaliação.", "As chances estão equilibradas. Converse mais uma vez com seus superiores para fazer a balança pender.", "Esta rodada é de preparação. Construa seu histórico rumo ao bom mês abaixo."],
    match: ["Mostraremos em detalhes em Compatibilidade.", "", ""],
    move: ["Uma boa época para se mudar — sua energia revive num lugar novo.", "Mudar está bem, mas não precisa ter pressa. Compare bem as opções.", "Melhor ficar onde está por enquanto. Pense de novo no bom mês abaixo."]
  },
  health: {
    verdict: ["Parece estável", "Pede algum cuidado", "Cuide-se mais"], mark: ["○", "△", "△"],
    lead: "Olhamos a energia da saúde nos próximos seis meses.",
    low: "A energia fica mais baixa por volta de {m}/{y}. Nesse mês, alivie a agenda, evite viagens longas e marque um check-up com antecedência.",
    note: "Esta leitura usa metáforas tradicionais dos cinco elementos e não é um diagnóstico médico. Nunca prevemos tempo de vida nem doenças. Se não estiver se sentindo bem, procure um médico."
  },
  why: "Por quê: a energia que chega agora a {who} é “{ten}”.",
  why2: { move: "Uma energia que sacode o seu assento (um choque) também chega, dando mais força ao movimento.", hap: "A energia que chega se dá as mãos com o seu assento, então as coisas correm bem.", chung: "A energia que chega colide com o seu assento, então o coração vacila fácil.", plain: "" },
  note: "Faça uma pergunta oferece respostas de referência com base no fluxo do Saju tradicional coreano. Para decisões importantes, pese também os fatos e a opinião de especialistas."
};
})();
