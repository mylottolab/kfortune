/* Zodiac animal fortune (English) */
(window.KF_TXT = window.KF_TXT || {}).pt = Object.assign((window.KF_TXT || {}).pt || {}, {});
window.KF_TXT.pt.ddi = {
  title: "Animais do zodíaco", sub: "Hoje e este ano para os doze animais",
  animals: ["Rato", "Boi", "Tigre", "Coelho", "Dragão", "Serpente", "Cavalo", "Cabra", "Macaco", "Galo", "Cão", "Porco"],
  ui: {
    mine: "Meu animal", mineNote: "O seu animal muda no Ipchun (por volta de 4 de fevereiro) do ano de nascimento. Se você nasceu em janeiro ou no início de fevereiro, pode pertencer ao animal do ano anterior.",
    todayAll: "Os doze animais hoje", yearAll: "Os doze animais em {y}", tapMore: "Toque num animal para ver os detalhes",
    nature: "O {a} no coração", good: "Boas combinações", care: "Fácil de entrar em atrito", lucky: "Sorte para o {a}", color: "Cor", dir: "Direção", num: "Números",
    lockDay: "Desbloqueie para ler a leitura completa de hoje para o {a} e o ano pela frente.",
    lockYear: "Desbloqueie para ler a sorte do {a} em {y}.",
    lockItems: ["A leitura completa do dia para o {a}, com uma coisa para tentar", "O ano inteiro do {a} em {y}", "Samjae · boas combinações · cor e direção da sorte"],
    dayWhy: "O pilar do dia de hoje é {gz}. Com o {a} ({br}): {rel}",
    yearWhy: "{y} é um ano {gz}, o ano do {yb}. Com o {a} ({br}): {rel}",
    relName: { same: "mesmo animal", hap: "Harmonia de seis (atração mútua)", samhap: "Harmonia de três (um só time)", chung: "choque", hae: "dano (fora de compasso)", plain: "neutro" },
    tip: "Experimente", yearChart: "Os doze animais em {y}", yearsNote: "Anos do {a}: {list}"
  },
  nature: [
    "Esperto e rápido para ler o ambiente. Você percebe pequenas chances, administra os recursos com economia e junta bem as informações. Tende a se preocupar, então pratique soltar de vez em quando.",
    "Dedicado e paciente. Você leva as tarefas até o fim e ganha confiança com ações, não palavras. Podem te achar teimoso — deixe outro caminho aberto de vez em quando.",
    "Corajoso e feliz em liderar. Tem forte senso de justiça e brilha com grandes responsabilidades, mas o pavio curto pode causar atritos. Parar por um instante te torna ainda maior.",
    "Gentil e sensível. Você não gosta de conflito, deixa qualquer ambiente à vontade e tem olhar apurado para a beleza. Um coração terno pode guardar mágoas por muito tempo — pratique falar as coisas com clareza.",
    "Grandes sonhos e energia de sobra. Você atrai as pessoas e combina com papéis de liderança. O orgulho pode dificultar pedir ajuda, então aprenda a arte de caminhar junto.",
    "Sábio e de pensamento profundo. Quieto por fora, planeja com cuidado por dentro e nunca larga uma meta definida. Quando a dúvida crescer, abra o coração com alguém de confiança.",
    "Animado e livre. Rápido para agir e amante das pessoas, você levanta o clima aonde vai. Cansa-se fácil das coisas; criar força para terminar o que começa vai te levar longe.",
    "Tranquilo e de coração caloroso. Você cuida dos outros, tem senso artístico e escolhe a harmonia em vez do conflito. Tende a adiar decisões — comece decidindo sozinho as coisas pequenas.",
    "Espirituoso e versátil. Aprende rápido e tem muitas formas engenhosas de resolver problemas. Com tantos talentos, pode pular de um para outro; aprofundar-se em um te faz brilhar.",
    "Meticuloso e trabalhador. Cumpre horários e promessas e faz o trabalho com precisão. Padrões altos podem te deixar rígido com os outros — seja generoso nos elogios.",
    "Leal e honesto. Mantém os laços que cria e vê com clareza o certo e o errado. Quando a preocupação e a desconfiança crescerem, tudo bem se apoiar em quem você confia.",
    "Generoso e abençoado. Você confia nas pessoas e adora dar, então as pessoas se juntam ao seu redor. O bom coração pode te custar caro — mantenha claros os assuntos de dinheiro."
  ],
  day: {
    same: [
      { h: "Uma energia como a sua te dá força", b: "Hoje chega uma energia igual à do seu animal e a confiança sobe. Bom para avançar, mas a teimosia também cresce, então escute os outros pelo menos uma vez.", t: "Escolha uma coisa para terminar hoje e termine." },
      { h: "Só mantenha o seu ritmo", b: "Um bom dia para seguir firme o seu caminho. A competição se acende fácil com pessoas parecidas com você, então ceda quando puder.", t: "Procure um jeito de cooperar em vez de competir." },
      { h: "Um bom dia para olhar para si", b: "Com a mesma energia em dobro, seus pontos fortes e fracos ficam bem visíveis. Desenvolva o que você faz bem e corrija um hábito que vive te atrapalhando.", t: "Anote um hábito que você quer mudar." }
    ],
    hap: [
      { h: "Hoje alguém vem te ajudar", b: "A energia de hoje combina com o seu animal e traz sorte com as pessoas. Bom para pedidos, reconciliações e apresentações — procure primeiro.", t: "Mande uma mensagem a alguém com quem não fala há tempos." },
      { h: "As coisas se encaixam", b: "Um dia de harmonia de seis, em que as coisas se atraem: planos e negócios correm bem. Especialmente bom para trabalho em conjunto, contratos e encontros.", t: "Marque o compromisso que você vem adiando." },
      { h: "Os corações se entendem", b: "Um dia em que o sentido chega sem palavras. Bom para conversas francas com a família ou o parceiro; pequenas gentilezas voltam em dobro.", t: "Agradeça a alguém próximo." }
    ],
    samhap: [
      { h: "A força vem de ser um time", b: "Energia de harmonia de três hoje: quanto mais gente junta, melhor tudo anda. Peça ajuda e aja em equipe em vez de lutar sozinho.", t: "Traga mais uma pessoa para o que você está fazendo." },
      { h: "Siga a correnteza", b: "A energia ao seu redor te empurra para a frente. Bom para recomeços, apresentações e organizar encontros.", t: "Dê o primeiro passo em algo que você só pensou em fazer." },
      { h: "Chegam boas notícias", b: "Num dia de harmonia de três, mensagens e oportunidades bem-vindas chegam fácil. Receba-as de mente aberta e a sua sorte cresce.", t: "Não descarte uma proposta — examine com atenção." }
    ],
    chung: [
      { h: "A pressa leva a colisões", b: "Hoje há choque com o seu animal. Os planos podem mudar e as discussões se acendem fácil, então adie em um dia as grandes decisões e contratos.", t: "Passe as decisões importantes para amanhã." },
      { h: "Cuide do corpo e da estrada", b: "Num dia de choque, problemas de viagem e saúde aparecem fácil. Dirija devagar e pule os treinos pesados. Mas é um bom dia para arrumar e limpar.", t: "Não exagere — descanse cedo esta noite." },
      { h: "Abalado, mas com chance de mudar", b: "A energia de choque também sacode o que está velho. Não reaja no impulso; use o dia para separar o que precisa mudar.", t: "Livre-se de uma coisa de que você não precisa mais." }
    ],
    hae: [
      { h: "As palavras se desviam fácil", b: "A energia de dano hoje torna os mal-entendidos prováveis. Fale pessoalmente em vez de por mensagem e confira duas vezes o que for importante.", t: "Releia as mensagens que você envia." },
      { h: "Confie, mas verifique", b: "Mágoas surgem fácil entre pessoas próximas. Evite negócios com dinheiro e fianças, e deixe as promessas claras.", t: "Deixe a conversa sobre dinheiro para outro dia." },
      { h: "Não se apegue a miudezas", b: "Coisinhas tendem a te incomodar hoje. Nada sério — solte o que puder e foque nas suas tarefas.", t: "Faça uma caminhada para mudar o humor." }
    ],
    plain: [
      { h: "Um dia calmo e comum", b: "Nenhuma atração ou choque forte hoje — um dia tranquilo. Continue fazendo o que faz e isso se acumula.", t: "Risque os itens da sua lista um por um." },
      { h: "Aproveite os pequenos prazeres", b: "Nada de especial, mas pequenas alegrias estão aí. Cuide de si com uma comida ou um hobby de que você gosta.", t: "Dê a si mesmo um pequeno mimo." },
      { h: "Arrume e prepare", b: "Um dia quieto, bom para preparar o que vem. O tempo gasto com planejamento, estudo ou arrumação deixa a próxima semana mais leve.", t: "Escreva com antecedência a agenda da próxima semana." }
    ]
  },
  year: {
    same: { h: "O ano do seu próprio animal — um ano para se reconstruir", b: "Este é o ano do seu próprio animal. A tradição diz que a energia em dobro te deixa inquieto ou instável. Fortaleça a base em vez de expandir, e faça primeiro os exames de saúde e a papelada. É, porém, o melhor ano para refletir e criar novos hábitos.", t: "Reduza a meta deste ano a uma só e anote-a." },
    hap: { h: "Um ano de se unir a quem ajuda", b: "A energia deste ano forma harmonia de seis com o seu animal. Você conhece boas pessoas e recebe ajuda com facilidade, o que dá força a casamento, parcerias, empregos e mudanças de emprego. A sorte cresce quando você trabalha com os outros, então valorize suas conexões.", t: "Procure primeiro alguém que você quer encontrar este ano." },
    samhap: { h: "Um ano de seguir a correnteza e ir em frente", b: "Este ano forma harmonia de três com o seu animal, então o ambiente te empurra para a frente. Bom para novos empreendimentos, montar equipe e aprender. Quando as chances vierem, agarre-as sem hesitar — e divida os méritos.", t: "Comece no primeiro semestre um plano que estava adiado." },
    chung: { h: "Um ano de grande mudança — achando o caminho em movimento", b: "Este ano há choque com o seu animal. Mudanças como trocar de casa, de emprego ou separações vêm fácil; cuide da saúde e do trânsito. Em vez de segurar à força, aceite o que precisa mudar e um novo caminho se abre. Confira bem os grandes contratos.", t: "Faça primeiro um check-up e revise os seus seguros." },
    hae: { h: "Um ano para cuidar das relações", b: "Este ano forma dano com o seu animal, então mal-entendidos e mágoas surgem fácil com pessoas próximas. Mantenha palavras e promessas claras e evite fianças e negócios com dinheiro. Uma confiança constante facilita as coisas na segunda metade.", t: "Ponha sempre por escrito os negócios com dinheiro." },
    plain: { h: "Um ano em que a constância se acumula", b: "Nenhum abalo ou atração forte este ano — um ano equilibrado. Siga no que você faz e habilidade e economias se acumulam. Realizar as coisas planejadas uma a uma vale mais que grandes aventuras.", t: "Defina uma pequena meta para alcançar a cada mês." }
  }
};
