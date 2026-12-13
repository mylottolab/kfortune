/* Fortune par animal du zodiaque (français) */
(window.KF_TXT = window.KF_TXT || {}).fr = Object.assign((window.KF_TXT || {}).fr || {}, {});
window.KF_TXT.fr.ddi = {
  title: 'Animaux du zodiaque', sub: 'Aujourd’hui et cette année pour les douze animaux',
  animals: ['Rat', 'Bœuf', 'Tigre', 'Lapin', 'Dragon', 'Serpent', 'Cheval', 'Chèvre', 'Singe', 'Coq', 'Chien', 'Cochon'],
  ui: {
    mine: 'Mon animal', mineNote: 'L’animal change à Ipchun (vers le 4 février) de l’année de naissance. Si vous êtes né en janvier ou début février, vous relevez peut-être de l’animal de l’année précédente.',
    todayAll: 'Les douze animaux aujourd’hui', yearAll: 'Les douze animaux en {y}', tapMore: 'Touchez un animal pour plus de détails',
    nature: 'Le caractère du signe {a}', good: 'Bonnes affinités', care: 'Heurts faciles avec', lucky: 'La chance du signe {a}', color: 'Couleur', dir: 'Direction', num: 'Nombres',
    lockDay: 'Débloquez pour lire l’analyse complète du jour pour le signe {a} et son année.',
    lockYear: 'Débloquez pour lire la fortune du signe {a} en {y}.',
    lockItems: ['L’analyse complète du signe {a} pour la journée, avec une chose à essayer', 'Toute l’année {y} du signe {a}', 'Samjae · bonnes affinités · couleur et direction porte-bonheur'],
    dayWhy: 'Le pilier du jour est {gz}. Avec le signe {a} ({br}) : {rel}',
    yearWhy: '{y} est une année {gz}, année du signe {yb}. Avec le signe {a} ({br}) : {rel}',
    relName: { same: 'même animal', hap: 'Six Harmonies (attirance)', samhap: 'Trois Harmonies (une équipe)', chung: 'choc', hae: 'nuisance (décalage)', plain: 'neutre' },
    tip: 'À essayer', yearChart: 'Les douze animaux en {y}', yearsNote: 'Années du signe {a} : {list}'
  },
  nature: [
    'Malin et prompt à sentir l’ambiance. Vous repérez les petites occasions, gérez avec économie et recueillez bien l’information. Vous vous inquiétez volontiers : apprenez à lâcher prise.',
    'Travailleur et patient. Vous menez vos tâches à terme et gagnez la confiance par les actes. On peut vous dire têtu : laissez parfois une autre voie ouverte.',
    'Courageux, vous aimez mener. Grand sens de la justice, vous brillez sous les grandes responsabilités, mais votre vivacité provoque des heurts. Une pause vous grandit encore.',
    'Doux et sensible. Vous fuyez le conflit, mettez chacun à l’aise et avez l’œil pour la beauté. Votre cœur tendre garde longtemps les blessures : exercez-vous à dire les choses simplement.',
    'De grands rêves et beaucoup d’énergie. Vous attirez les autres et convenez aux rôles de meneur. La fierté rend l’aide difficile à demander : apprenez à avancer ensemble.',
    'Sage et réfléchi. Calme en apparence, vous planifiez minutieusement et ne lâchez jamais un objectif. Quand le doute grandit, confiez-vous à quelqu’un de sûr.',
    'Vif et libre. Rapide à agir et sociable, vous animez tout lieu. Vous vous lassez vite ; apprendre à finir ce que vous commencez vous mènera loin.',
    'Doux et affectueux. Vous prenez soin des autres, avez le sens artistique et choisissez l’harmonie. Vous reportez les décisions : commencez par trancher de petites choses.',
    'Spirituel et polyvalent. Vous apprenez vite et avez mille astuces pour résoudre les problèmes. Avec tant de talents, on papillonne ; en approfondir un vous fait briller.',
    'Minutieux et travailleur. Vous respectez horaires et promesses et travaillez avec précision. Vos exigences peuvent vous rendre sévère : soyez généreux en compliments.',
    'Loyal et honnête. Vous gardez vos liens et distinguez nettement le juste. Quand l’inquiétude et la méfiance grandissent, appuyez-vous sur ceux en qui vous avez confiance.',
    'Généreux et chanceux. Vous faites confiance et aimez donner, les gens se rassemblent autour de vous. Votre bon cœur peut vous coûter : clarifiez les questions d’argent.'
  ],
  day: {
    same: [
      { h: 'Une énergie comme la vôtre vous donne de la force', b: 'Une énergie identique à votre animal arrive et l’assurance monte. Bon pour avancer, mais l’entêtement aussi : écoutez les autres une fois.', t: 'Choisissez une chose à terminer aujourd’hui et terminez-la.' },
      { h: 'Gardez simplement votre rythme', b: 'Bon jour pour suivre votre route sans dévier. La rivalité surgit avec ceux qui vous ressemblent : cédez quand vous le pouvez.', t: 'Cherchez à coopérer plutôt qu’à rivaliser.' },
      { h: 'Un bon jour pour se regarder', b: 'L’énergie doublée fait ressortir vos forces et faiblesses. Cultivez ce que vous faites bien et corrigez une habitude qui vous fait trébucher.', t: 'Notez une habitude à changer.' }
    ],
    hap: [
      { h: 'Une aide vous tend la main', b: 'L’énergie du jour s’accorde à votre animal : chance avec les gens. Bon pour les demandes, réconciliations et présentations ; écrivez le premier.', t: 'Donnez des nouvelles à quelqu’un perdu de vue.' },
      { h: 'Tout s’emboîte', b: 'Jour des Six Harmonies : projets et affaires avancent. Idéal pour le travail commun, les contrats et les rendez-vous.', t: 'Fixez aujourd’hui le rendez-vous reporté.' },
      { h: 'Les cœurs se comprennent', b: 'Un jour où l’on se comprend sans mots. Bon pour parler à cœur ouvert en famille ou en couple ; les petites gentillesses reviennent en grand.', t: 'Dites merci à un proche.' }
    ],
    samhap: [
      { h: 'La force vient de l’équipe', b: 'Énergie des Trois Harmonies : plus on est nombreux, mieux ça va. Demandez de l’aide et avancez en équipe.', t: 'Associez une personne de plus à votre projet.' },
      { h: 'Suivez le courant', b: 'L’énergie autour de vous vous pousse. Bon pour commencer, présenter, organiser une réunion.', t: 'Faites aujourd’hui le premier pas d’un projet rêvé.' },
      { h: 'De bonnes nouvelles arrivent', b: 'Les jours de Trois Harmonies apportent messages et occasions. Accueillez-les l’esprit ouvert et la chance grandit.', t: 'N’écartez pas une offre : examinez-la.' }
    ],
    chung: [
      { h: 'La hâte mène au choc', b: 'Ce jour heurte votre animal. Les plans changent et les disputes éclatent : reportez d’un jour grandes décisions et contrats.', t: 'Reportez à demain les décisions importantes.' },
      { h: 'Ménagez votre corps et la route', b: 'Jour de choc : soucis de trajet et de santé faciles. Conduisez lentement, évitez l’effort intense. Bon en revanche pour ranger et nettoyer.', t: 'N’en faites pas trop : couchez-vous tôt.' },
      { h: 'Secoué, mais une occasion de changer', b: 'L’énergie de choc fait aussi tomber l’ancien. Ne réagissez pas à chaud ; servez-vous du jour pour trier ce qui doit changer.', t: 'Débarrassez-vous d’une chose inutile.' }
    ],
    hae: [
      { h: 'Les mots se tordent facilement', b: 'Énergie de nuisance : malentendus faciles. Parlez de vive voix plutôt que par message, et vérifiez l’important.', t: 'Relisez les messages que vous envoyez.' },
      { h: 'Faire confiance, mais vérifier', b: 'Les rancœurs naissent entre proches. Évitez les affaires d’argent et les cautions, clarifiez les promesses.', t: 'Remettez les questions d’argent à plus tard.' },
      { h: 'Ne vous tracassez pas pour des broutilles', b: 'Les petites choses agacent aujourd’hui. Rien de grave : lâchez ce que vous pouvez et concentrez-vous sur votre tâche.', t: 'Une promenade pour changer d’humeur.' }
    ],
    plain: [
      { h: 'Un jour calme et ordinaire', b: 'Ni forte attirance ni choc : un jour paisible. Continuez ce que vous faites et cela s’additionne.', t: 'Rayez vos tâches une à une.' },
      { h: 'Savourez les petits plaisirs', b: 'Rien de spécial, mais de petites joies. Prenez soin de vous avec un plat ou un loisir que vous aimez.', t: 'Offrez-vous un petit plaisir.' },
      { h: 'Ranger et préparer', b: 'Jour tranquille, bon pour préparer la suite. Planifier, étudier ou ranger allège la semaine prochaine.', t: 'Notez dès maintenant le programme de la semaine prochaine.' }
    ]
  },
  year: {
    same: { h: 'L’année de votre animal — une année pour se reconstruire', b: 'C’est l’année de votre animal. La tradition dit que l’énergie doublée rend agité ou instable. Consolidez les bases plutôt que de vous étendre, et faites d’abord bilan de santé et papiers. C’est pourtant la meilleure année pour réfléchir et prendre de nouvelles habitudes.', t: 'Réduisez votre objectif de l’année à un seul et écrivez-le.' },
    hap: { h: 'Une année d’alliances heureuses', b: 'L’énergie de l’année forme les Six Harmonies avec votre animal. Rencontres et aides viennent facilement, favorisant mariage, association, emploi et changement de poste. La chance grandit à plusieurs : chérissez vos liens.', t: 'Contactez le premier quelqu’un que vous voulez voir cette année.' },
    samhap: { h: 'Une année pour suivre le courant et s’étendre', b: 'Cette année forme les Trois Harmonies avec votre animal : votre entourage vous pousse. Bon pour les nouveaux projets, monter une équipe, apprendre. Saisissez les occasions sans hésiter et partagez le mérite.', t: 'Lancez au premier semestre un projet reporté.' },
    chung: { h: 'Une année de grands changements — trouver sa voie en bougeant', b: 'Cette année heurte votre animal. Déménagement, changement d’emploi ou séparation arrivent facilement ; veillez à la santé et à la route. Plutôt que de résister, acceptez ce qui doit changer et une voie s’ouvre. Vérifiez les grands contrats.', t: 'Faites d’abord un bilan de santé et revoyez vos assurances.' },
    hae: { h: 'Une année pour veiller aux relations', b: 'Cette année forme une nuisance avec votre animal : malentendus et rancœurs naissent facilement avec les proches. Clarifiez mots et promesses, évitez cautions et prêts. Une confiance patiente rend la seconde moitié plus douce.', t: 'Mettez toujours les affaires d’argent par écrit.' },
    plain: { h: 'Une année où la constance s’additionne', b: 'Ni grande secousse ni grand élan : une année égale. Continuez vos efforts et compétences comme économies s’accumulent. Réaliser ses projets un à un vaut mieux que les grandes aventures.', t: 'Fixez un petit objectif pour chaque mois.' }
  }
};
