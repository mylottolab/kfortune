/* KoreanFortune — textes du jour et de la semaine (Français). Même structure que data/ko/daily.js */
(window.KF_TXT = window.KF_TXT || {}).fr = Object.assign((window.KF_TXT || {}).fr || {}, { daily: {
  p1: '{name}, votre Maître du jour est {meName} : {meImg}. {meLine} Aujourd’hui, {day}, et pour vous cette énergie est « {ten} ».',
  me: [
    { name: 'Bois Gap (甲木)', img: 'un grand arbre qui monte droit vers le ciel', line: 'Une fois enraciné, vous quittez rarement votre terrain et vous continuez de grandir.' },
    { name: 'Bois Eul (乙木)', img: 'une liane et une fleur sauvage qui grimpent même sur la roche', line: 'Vous pliez doucement sans jamais rompre, et vous trouvez un chemin par la moindre fissure.' },
    { name: 'Feu Byeong (丙火)', img: 'le soleil de midi qui brille pour tous', line: 'Ouvert et lumineux, vous réchauffez tous ceux qui vous entourent.' },
    { name: 'Feu Jeong (丁火)', img: 'une lanterne qui éclaire le chemin dans le noir', line: 'Discret mais constant, vous éclairez exactement l’endroit qui en a besoin.' },
    { name: 'Terre Mu (戊土)', img: 'une grande montagne qui ne bouge pas', line: 'Vous gagnez la confiance en tenant bon, et vous abritez beaucoup de choses.' },
    { name: 'Terre Gi (己土)', img: 'un champ fertile qui reçoit les graines et les fait pousser', line: 'Vous prenez soin de ce qu’on vous confie et le rendez en fruits.' },
    { name: 'Métal Gyeong (庚金)', img: 'un fer qui durcit dans le feu', line: 'Décidé et loyal, vous sortez plus fort de chaque épreuve.' },
    { name: 'Métal Sin (辛金)', img: 'une pierre précieuse qui brille d’autant plus qu’on la polit', line: 'Raffiné et exigeant, vous brillez davantage à chaque polissage.' },
    { name: 'Eau Im (壬水)', img: 'un grand fleuve qui coule vers la mer', line: 'D’une pensée profonde et vaste, vous contournez tout obstacle et arrivez quand même.' },
    { name: 'Eau Gye (癸水)', img: 'une pluie douce et une source claire qui abreuvent la terre', line: 'Vous vous infiltrez en silence et donnez vie à tout ce qui vous entoure.' }
  ],
  day: [
    'un grand arbre (甲) vient se tenir à vos côtés', 'une liane (乙) s’approche de vous en silence', 'le soleil de midi (丙) tape fort', 'une lanterne (丁) s’allume',
    'une grande montagne (戊) se dresse devant vous', 'un vaste champ (己) s’ouvre', 'un vent de fer (庚) souffle fort', 'une pierre précieuse (辛) scintille',
    'un grand flot d’eau (壬) arrive', 'une pluie bienvenue (癸) tombe'
  ],
  tenImg: ['un compagnon qui marche épaule contre épaule', 'un rival qui réclame une part de ce qui est à vous', 'un talent qui fleurit de l’intérieur — et une bonne table', 'des mots et un charme qui refusent de se taire',
    'une aubaine qui arrive sans prévenir', 'de l’argent honnête qui rend ce que vous y mettez', 'une lourde charge soudain posée sur vous', 'la responsabilité et une bonne réputation qui vous redressent',
    'un éclair d’inspiration et des idées à vous', 'de l’aide et des apprentissages qui vous enveloppent'],
  head: [
    ['Avec une âme sœur, votre force double', 'Moitié votre côté, moitié le leur', 'À vouloir imposer votre voie, vous resterez seul'],
    ['La concurrence vous fait grandir', 'Triez ce qui se partage et ce qui se garde', 'L’argent et les gens filent facilement'],
    ['Le bien fleurit sous vos doigts', 'Prenez votre temps et savourez la journée', 'Le confort peut tourner à la paresse'],
    ['Les mots longtemps retenus coulent enfin', 'Gardez l’esprit, coupez le dernier mot', 'Une remarque peut revenir comme une flèche'],
    ['Une chance inattendue frappe à la porte', 'Il sort autant qu’il entre', 'Réfléchissez à deux fois aux grosses sommes'],
    ['L’effort revient honnêtement', 'Les petites sommes s’accumulent', 'Aujourd’hui, épargner c’est gagner'],
    ['Portez la charge et vous grandirez un peu', 'Trop dans l’assiette vous coupe le souffle', 'Forcez trop et votre corps parlera le premier'],
    ['Votre nom monte et la confiance grandit', 'Respectez les règles et tout ira bien', 'Sauver la face peut vous coûter'],
    ['Un éclair de lucidité ouvre le chemin', 'Vous avez besoin de temps seul', 'Beaucoup de réflexion, peu d’action'],
    ['Une main secourable se tend', 'Bonne journée pour apprendre et se reposer', 'À trop vous appuyer, vous resterez en panne']
  ],
  story: [
    ['Une énergie semblable à la vôtre se tient à vos côtés aujourd’hui. Quelqu’un apparaît qui peut porter avec vous ce qui était trop lourd seul — alors demandez ce service que vous reteniez. Unissez-vous à quelqu’un qui partage votre but et tout ira deux fois plus vite.',
     'Une énergie comme la vôtre vous stabilise, mais vous rend aussi plus têtu. Si vous vous heurtez à un collègue, répartissez le travail plutôt que de vouloir gagner la dispute.',
     'Trop de votre propre énergie aujourd’hui vous fait croire que vous seul avez raison. Plus vous insistez, plus les autres reculent — essayez une fois la manière de quelqu’un d’autre.'],
    ['L’énergie d’un rival arrive. Voir quelqu’un prendre de l’avance attise en réalité l’étincelle en vous, {name}. Comparez peu, agissez beaucoup — la ténacité d’aujourd’hui sera le résultat du mois prochain.',
     'Des mains se tendent de partout pour réclamer une part. Donnez à tous et il ne reste rien ; refusez à tous et vous perdez des gens. Choisissez la seule personne que vous devez vraiment aider.',
     'L’argent et les gens filent facilement aujourd’hui. Cautions, prêts, achats impulsifs — tout ce qui sonne comme « maintenant ou jamais » peut attendre un jour.'],
    ['Le talent fleurit en vous aujourd’hui. Fabriquer, cuisiner, écrire, enseigner — tout ce que vous touchez réussit. Une bonne table s’annonce aussi : partagez un repas avec quelqu’un que vous aimez.',
     'Rien ne presse. Faites lentement ce que vous aimez, comme en le savourant, et les résultats suivront. Bien manger et bien se reposer font aussi partie des tâches du jour.',
     'Être détendu, c’est bien, mais le confort se change vite en procrastination. Choisissez une chose à finir aujourd’hui et finissez-la.'],
    ['Les mots retenus depuis longtemps sortent clairement. Présentations, négociations, propositions — tout ce qui est dit porte. Complimentez largement, critiquez légèrement, et l’on vous applaudira.',
     'Votre esprit est vif, mais l’envie d’avoir le dernier mot aussi. Dites l’essentiel, puis ravalez la dernière phrase — c’est elle qui protège votre chance du jour.',
     'Les mots retenus peuvent sortir tranchants aujourd’hui, surtout devant vos supérieurs. Notez ce qui dérange et relisez-le demain.'],
    ['Une chance inattendue frappe aujourd’hui. Un appel d’où vous ne l’attendiez pas, ou quelque chose mis de côté trouve enfin son prix. Pas besoin de voir grand — ouvrez simplement la porte et écoutez.',
     'La route de l’argent s’ouvre dans les deux sens aujourd’hui. Mettez aussitôt de côté la moitié de ce qui entre, pour que la chance du jour dure.',
     'Les grosses sommes sonnent bien aujourd’hui. Plus vous entendez « c’est sûr », plus il faut vérifier. Aujourd’hui, il s’agit de garder, pas de gagner.'],
    ['Aujourd’hui vous rend exactement ce que vous avez investi. Bonne journée pour récupérer ce qu’on vous doit ou traiter avec qui paie un juste prix. Clarifiez aujourd’hui factures et promesses.',
     'Pas d’aubaine, mais de petites sommes qui s’accumulent. Ouvrez votre budget une fois, vous y trouverez peut-être une marge inattendue.',
     'Aujourd’hui, épargner c’est gagner. Les petites dépenses font un grand trou — n’achetez que le nécessaire et laissez le reste dans le panier.'],
    ['Une lourde charge tombe sur vous aujourd’hui. Au début, c’est trop, mais portez-la jusqu’au bout et vous grandirez. Ne portez pas tout seul — demander de l’aide est aussi une compétence.',
     'Le travail s’entasse et vous coupe le souffle. Séparez l’urgent de l’important et mettez votre force dans une seule chose importante. Le reste peut attendre demain.',
     'Forcez trop et votre corps vous préviendra le premier. Se coucher tôt protège mieux la chance de demain que veiller tard. Conduisez et montez les escaliers calmement.'],
    ['Une énergie qui vous redresse arrive. Un supérieur peut vous confier quelque chose d’important, ou votre nom peut être cité en bien. Faites les choses dans les règles et cela deviendra votre réputation.',
     'Respectez règles et promesses et la journée passera sans souci. Paperasse, délais, ponctualité — les petites promesses paraissent grandes aujourd’hui.',
     'Vouloir sauver la face peut vous coûter aujourd’hui. Dire « je ne peux pas » ou « je ne sais pas » est le choix le plus courageux.'],
    ['Un éclair de lucidité ouvre le chemin aujourd’hui. Vous voyez ce que d’autres ont manqué, {name}. Notez chaque idée sur-le-champ — la note d’aujourd’hui peut devenir quelque chose de grand.',
     'Vous avez besoin de temps seul aujourd’hui. Un livre tranquille ou une promenade vous ressourcent plus qu’une foule.',
     'Beaucoup de réflexion, les mains immobiles. Quand un souci traîne, faites d’abord une toute petite chose — bouger éclaircit l’esprit.'],
    ['Une aide qui vous enveloppe arrive aujourd’hui. Quelqu’un qui tient à vous — un mentor, un aîné, un parent — vous tend la main. La chance suit qui apprend et demande : posez la question qui vous trotte en tête.',
     'Bonne journée pour apprendre et se reposer. Commencer quelque chose de nouveau, ou reprendre une étude laissée de côté, vous ancrera.',
     'Avec de l’aide si proche, on s’appuie facilement. Attendez que d’autres le fassent et vous resterez en panne — portez l’aide du jour plus loin de vos propres mains.']
  ],
  branch: {
    hap: 'Sous la surface, l’énergie du jour vous tend aussi la main. Tout roule entre les gens — bonne journée pour se réconcilier ou demander un service.',
    chung: 'Sous la surface, pourtant, l’énergie du jour heurte de front votre propre place. Déménagement, signature ou grandes décisions : mieux vaut quelques jours plus tard, et prenez votre temps sur la route.',
    dohwa: 'L’énergie « fleur de pêcher » de l’attirance arrive aussi. Vous vous faites remarquer plus que d’habitude et vos mots ont du charme — bonne journée pour rencontrer du monde.',
    plain: 'L’énergie terrestre coule calmement : concentrez-vous sur ce que le ciel apporte aujourd’hui.'
  },
  doo: [
    ['Contactez en premier quelqu’un avec qui vous allez travailler', 'Répartissez les rôles d’une tâche commune', 'Faites du sport ou marchez avec quelqu’un'],
    ['Apprenez une bonne chose d’un rival', 'Mettez votre part par écrit', 'Évacuez votre ténacité par le sport'],
    ['Fabriquez quelque chose de vos mains', 'Partagez un bon repas avec quelqu’un que vous aimez', 'Enseignez une chose que vous faites bien'],
    ['Sortez la proposition que vous reteniez', 'Répétez encore une fois votre présentation ou entretien', 'Exprimez vos émotions en chantant, écrivant ou dessinant'],
    ['Écoutez une nouvelle offre', 'Vendez quelque chose dont vous ne vous servez plus', 'Mettez de côté la moitié de ce qui entre'],
    ['Envoyez le devis ou la facture repoussés', 'Ouvrez votre budget une fois', 'Réclamez poliment ce qu’on vous doit'],
    ['Terminez d’abord la tâche la plus lourde', 'Envoyez un message pour demander de l’aide', 'Couchez-vous tôt'],
    ['Respectez votre échéance', 'Faites un court point à votre supérieur', 'Vérifiez deux fois vos documents'],
    ['Notez les idées dès qu’elles viennent', 'Promenez-vous seul', 'Lisez un texte d’un domaine nouveau'],
    ['Posez à un aîné la question qui vous trotte en tête', 'Étudiez au moins 30 minutes', 'Appelez vos parents']
  ],
  dont: [
    ['Imposer votre manière', 'Vouloir tout faire seul', 'Les guerres d’ego'],
    ['Se porter caution ou prêter de l’argent', 'Les achats impulsifs', 'Se comparer et se précipiter'],
    ['Remettre la tâche du jour à demain', 'Trop manger ou trop boire', 'Ne choisir que la facilité'],
    ['Contredire un supérieur sur-le-champ', 'Les messages émotifs dans les groupes', 'Colporter des rumeurs'],
    ['Les placements « sûrs »', 'Dépenser beaucoup d’un coup', 'Faire des plans dans l’euphorie'],
    ['Négliger les petites dépenses', 'Rester flou sur l’argent', 'Se laisser prendre au « gratuit »'],
    ['Veiller tard pour forcer', 'Conduire pressé', 'Dire oui à toutes les demandes'],
    ['Trop en faire pour sauver la face', 'Contourner les règles', 'Rejeter la faute sur autrui'],
    ['Réfléchir sans commencer', 'Tirer des conclusions seul', 'S’inquiéter toute la nuit'],
    ['Attendre que les autres le fassent', 'Oublier l’aide reçue', 'Ne s’appuyer que sur les gens faciles']
  ],
  slot: ['Bien en compagnie', 'De la force pour un défi', 'Les talents brillent', 'Les mots coulent', 'Nouvelles inattendues', 'Bon pour parler d’argent', 'Chargé mais productif', 'Bon pour rapports & promesses', 'Bon pour mettre ses idées en ordre', 'L’aide arrive'],
  slotName: ['Matin', 'Après-midi', 'Soir'],
  area: {
    money: ['Une énergie comme la vôtre fait passer les gens avant l’argent aujourd’hui. L’argent gagné ensemble et partagé vaut plus que celui gagné seul.',
      'Une énergie concurrente s’en mêle. Convenez à l’avance des frais communs ou partagés pour éviter les soucis.',
      'Votre talent devient de l’argent aujourd’hui. Mettez un prix sur ce que vous faites et ce que vous savez.',
      'Votre façon de parler rapporte. Bon pour négocier et vendre — mais mettez les promesses par écrit, pas seulement en paroles.',
      'De l’argent et des occasions inattendus circulent aujourd’hui. Ce qui entre en grand sort en grand : répartissez-le tout de suite.',
      'L’argent honnête entre honnêtement. Le meilleur jour pour encaisser salaire, règlements et dettes dues.',
      'Trop occupé pour penser à l’argent. Mais ce que vous endurez aujourd’hui reviendra en revenu le mois prochain.',
      'La position et la réputation rapportent. Bonnes nouvelles pour les promotions, évaluations et contrats.',
      'Les idées devancent l’argent. Pas un jour pour gagner, mais une nouvelle façon de gagner peut vous venir.',
      'L’argent peut venir avec de l’aide. Le conseil de vos parents ou d’aînés protège votre argent.'],
    work: ['Vous travaillez au rythme de vos collègues — le travail commun prend de la vitesse.', 'Votre savoir-faire se révèle dans la compétition. Gardez un pas d’avance.', 'La joie se voit dans votre travail. Créer et réparer réussissent particulièrement.', 'Bon jour pour avancer de nouvelles idées — sans dénigrer l’ancienne manière.', 'Plusieurs missions arrivent à la fois. Classez-les selon ce qu’elles rapportent.', 'Votre souci du détail est reconnu. Chiffres et paperasse se passent bien.', 'Forte pression aujourd’hui. Tenez le délai — fini plutôt que parfait.', 'On vous confie un rôle de responsabilité. Faites-le dans les règles et votre réputation montera.', 'Bon pour planifier et concevoir. Vous voyez un chemin que d’autres ratent.', 'Une journée pour apprendre et pratiquer. Suivez la méthode d’un aîné et les erreurs diminuent.'],
    people: ['Vous vous rapprochez de ceux qui partagent votre but.', 'Une compétition discrète règne entre les gens. Clarifiez votre part et les relations resteront nettes.', 'La chaleur grandit autour des repas partagés et des rires.', 'Aujourd’hui, un mot peut gagner ou perdre quelqu’un.', 'Quelqu’un de nouveau entre dans votre vie. Ne jugez pas trop vite la première impression.', 'Les promesses faites à des gens de confiance tiennent bien.', 'Les gens peuvent vous épuiser. Un « non » poli suffit.', 'Les relations avec vos supérieurs s’améliorent.', 'Vous voulez être seul. Si vous répondrez tard, prévenez.', 'Ceux qui tiennent à vous sont tout près. Ne retenez pas vos remerciements.'],
    love: ['Une complicité amicale fait grandir l’amour aujourd’hui.', 'Une pointe de rivalité peut se glisser dans la romance. Laissez tomber les comparaisons.', 'Les cœurs s’adoucissent autour d’un bon repas à deux.', 'Bonne journée pour partager des sentiments sincères — gardez les reproches courts.', 'Un nouveau lien arrive avec légèreté.', 'Une longue relation se consolide.', 'Les attentes de l’autre peuvent peser. Faire une pause, c’est permis.', 'Bon jour pour aborder un sujet sérieux.', 'Perdu dans vos pensées, vous pourriez paraître lointain.', 'On prend soin de vous aujourd’hui. Rendez-le avec chaleur.'],
    health: ['Le sport en groupe vous réussit aujourd’hui.', 'La ténacité pousse à forcer. Faites 80 % de l’effort habituel.', 'L’appétit revient. Simplement, ne mangez pas trop.', 'Parler beaucoup assèche la gorge et l’énergie. Buvez souvent de l’eau.', 'Beaucoup de mouvements accumulent la fatigue.', 'Des repas réguliers protègent votre corps aujourd’hui.', 'La tension raidit épaules et estomac. Étirez-vous.', 'Votre rythme quotidien vous protège. Couchez-vous et levez-vous aux heures habituelles.', 'Un esprit agité rend le sommeil léger. Éloignez les écrans avant de dormir.', 'Reposez-vous bien et votre énergie se remplira.']
  },
  areaBand: {
    money: ['L’énergie de l’argent est généreuse aujourd’hui.', 'L’énergie de l’argent est habituelle.', 'Aujourd’hui, qui dépense moins gagne.'],
    work: ['Le travail avance sans accroc.', 'Une journée ordinaire et tranquille.', 'Aujourd’hui, finir sans erreur suffit.'],
    people: ['La chance relationnelle rayonne.', 'Les relations sont calmes.', 'Tenez votre langue et il n’y aura pas de malentendu.'],
    love: ['Les cœurs se rejoignent facilement.', 'Une journée douce.', 'Gardez les blessures pour demain, pas pour aujourd’hui.'],
    health: ['Votre corps se sent léger.', 'Prenez soin de vous comme d’habitude.', 'Aujourd’hui, le repos est le meilleur remède.']
  },
  areaName: { money: 'Argent', work: 'Travail', people: 'Relations', love: 'Amour', health: 'Santé', total: 'Global' },
  colorName: { green: 'Vert', teal: 'Bleu-vert', red: 'Rouge', purple: 'Violet', yellow: 'Jaune', beige: 'Beige', white: 'Blanc', silver: 'Argent', navy: 'Bleu marine', black: 'Noir' },
  dirName: { E: 'Est', S: 'Sud', C: 'Centre · près de chez vous', W: 'Ouest', N: 'Nord' },
  elName: ['Bois', 'Feu', 'Terre', 'Métal', 'Eau'],
  week: {
    best: 'Le meilleur jour de la semaine est {wd} : « {head} ». Réunissez ce jour-là rendez-vous et décisions importants.',
    worst: 'Le {wd}, c’est « {head} » : évitez les grands mouvements et prenez soin de vous.',
    flat: 'Cette semaine s’écoule de façon régulière, sans grands hauts ni bas. Construire un peu chaque jour, voilà la chance de la semaine.'
  },
  wd: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  note: 'Une lecture nouvelle de KoreanFortune sur le cadre du Saju coréen traditionnel. Prenez-la comme un guide et décidez vous-même des choses importantes.'
}});

/* 풀이 보강 (2026-12) — 하루 이야기와 분야별 한마디 덧붙이기 */
(function (d, add) {
  if (!d || d._plus) return; d._plus = 1;
  d.story.forEach(function (row, t) { row.forEach(function (s, b) { row[b] = s + " " + add.story[t][b]; }); });
  Object.keys(add.area).forEach(function (a) { if (d.area[a]) d.area[a] = d.area[a].map(function (s, t) { return s + " " + add.area[a][t]; }); });
})(((window.KF_TXT || {})["fr"] || {}).daily, {
 "story": [
  [
   "Dans l’après-midi, remerciez sans faute ceux qui ont travaillé avec vous. Les mains que vous joignez aujourd’hui peuvent devenir un lien durable.",
   "En réunion, une fois votre avis donné, écoutez les autres jusqu’au bout. Cette attente vous gagne des alliés.",
   "Ce soir, envoyez ne serait-ce qu’un petit mot à la personne avec qui vous vous êtes heurté. Les cœurs durcis s’adoucissent plus vite qu’on ne le croit."
  ],
  [
   "Apprenez une force de votre rival et faites-la vôtre : l’aiguillon du jour devient directement compétence.",
   "Si l’on vous demande de l’aide, fixez d’avance la limite du jour. Plus elle est claire, plus la relation dure.",
   "Sortir aujourd’hui avec juste l’argent et la carte nécessaires est aussi une bonne idée."
  ],
  [
   "Montrez à quelqu’un ce que vous avez fait aujourd’hui : compliments et occasions inattendus suivront.",
   "Savourer avec soin un plat que vous aimez suffit à vous redonner de l’énergie.",
   "Découpez la tâche en petits morceaux et terminez seulement le premier. Une fois lancé, le reste suit."
  ],
  [
   "Notez les idées et formules qui vous viennent aujourd’hui : elles deviendront des graines de beaux projets ou textes.",
   "Lisez vos messages à voix haute avant de les envoyer. Le ton s’adoucit et les malentendus diminuent.",
   "Quand la colère monte, buvez un verre d’eau et comptez jusqu’à dix. Aujourd’hui, cette courte pause est la plus grande sagesse."
  ],
  [
   "Enregistrez bien les coordonnées des nouvelles rencontres. Le lien du jour peut revenir en grande occasion dans quelques mois.",
   "Ce soir, repassez une fois vos dépenses du jour. Repérer les fuites rend le mois prochain bien plus facile.",
   "Si l’on vous propose un placement ou une affaire, ne répondez pas tout de suite : consultez d’abord une personne de confiance."
  ],
  [
   "Si l’on vous doit de l’argent, abordez-le aujourd’hui avec douceur. Les demandes justes passent mieux aujourd’hui.",
   "Bonne journée pour revoir les dépenses oubliées, prélèvements et abonnements.",
   "Mettez de côté ce que vous économisez aujourd’hui. Une petite tirelire rassure."
  ],
  [
   "Après une tâche difficile, offrez-vous une petite récompense. La force qui vous a fait tenir sera celle du prochain obstacle.",
   "Rayez de votre liste ce qui peut attendre. Moins de charge, moins d’erreurs.",
   "Commencez la journée par quelques étirements et un verre d’eau tiède : l’énergie lourde s’apaise."
  ],
  [
   "Plutôt que de garder le mérite, citez d’abord ceux qui vous ont aidé. Cela revient en confiance accrue.",
   "Une tenue soignée et une ponctualité parfaite marquent plus que les mots aujourd’hui.",
   "Préférer le concret à la fierté est la sagesse du jour. Si vous avez besoin d’aide, demandez sans hésiter."
  ],
  [
   "Plutôt que d’agir tout de suite, laissez reposer l’idée un jour et peaufinez-la : elle brillera davantage. Aujourd’hui, on dessine le plan.",
   "Passer du temps au calme avec un livre ou une musique aimés éclaircit votre direction.",
   "Écrivez vos pensées en trois lignes et faites-en une seule aujourd’hui. Bouger les mains apaise l’inquiétude."
  ],
  [
   "Si vous avez reçu de l’aide, dites merci avant la fin du jour. La petite gratitude attire l’aide suivante.",
   "Bonne journée pour apprendre. Commencez aujourd’hui, même par un court cours ou une page.",
   "Quand vous avez envie de vous appuyer sur les autres, faites d’abord une petite chose par vous-même. Plus vous tenez debout, plus l’aide arrive."
  ]
 ],
 "area": {
  "money": [
   "Gardez une trace de l’argent dépensé en commun, et il n’y aura pas de rancœur plus tard.",
   "Aujourd’hui, ranger les petites choses protège mieux que les gros paiements.",
   "Notez une idée de revenu d’appoint ou de vente.",
   "Mettez par écrit toute promesse d’argent orale, même par message.",
   "Placez tout de suite une part de l’argent reçu sur un autre compte.",
   "L’épargne régulière rassure particulièrement aujourd’hui.",
   "Vérifier impôts et échéances apporte la tranquillité.",
   "Bonne journée pour chercher les aides auxquelles vous avez droit.",
   "Vérifiez d’abord la source de toute promesse d’argent alléchante.",
   "Rassemblez relevés et papiers au même endroit : les fuites apparaissent."
  ],
  "work": [
   "Partagez le travail solitaire avec des collègues et tout s’accélère.",
   "Aujourd’hui, la coopération plutôt que la rivalité grossit les résultats.",
   "Bonne journée pour montrer votre travail.",
   "Proposez poliment vos idées à la hiérarchie.",
   "De bonnes nouvelles viennent des rendez-vous extérieurs et de la vente.",
   "Bien finir l’essentiel bâtit la confiance.",
   "Faites la tâche la plus difficile le matin.",
   "Bouclez aujourd’hui documents et rapports officiels.",
   "Le temps passé à chercher et planifier allège la semaine prochaine.",
   "Demandez conseil à un aîné et la voie s’ouvre."
  ],
  "people": [
   "Écrivez le premier à un vieil ami.",
   "Gardez les comparaisons pour un autre jour.",
   "Partager un repas ouvre les cœurs.",
   "Commencez par un compliment et la conversation s’adoucit.",
   "Vous pourriez faire une belle rencontre dans un nouveau groupe.",
   "La ponctualité est aujourd’hui la plus grande politesse.",
   "Les demandes courtes et claires passent bien.",
   "Vous laissez une bonne impression lors d’occasions formelles.",
   "Demander directement évite mieux les malentendus que supposer.",
   "Bonne journée pour recevoir l’aide d’aînés ou de supérieurs."
  ],
  "love": [
   "Partager un loisir approfondit l’affection.",
   "Ne pas se comparer est la délicatesse du jour.",
   "Un bon repas fait un bon rendez-vous.",
   "Adoucir la fin de vos phrases aide votre cœur à passer.",
   "Une rencontre palpitante est possible : allez doucement.",
   "Tenir les petites promesses touche le cœur.",
   "Reportez les décisions ; aujourd’hui, confirmez seulement vos sentiments.",
   "Une rencontre courtoise élève la relation.",
   "Au lieu de supposer, demandez avec tendresse.",
   "Écouter jusqu’au bout approfondit la confiance."
  ],
  "health": [
   "Dépensez le trop-plein d’énergie par un exercice léger.",
   "Libérer l’agenda et bien dormir est le meilleur remède.",
   "Mangez chaud et digeste.",
   "Détendez souvent nuque et épaules.",
   "Buvez souvent et ne sautez pas de repas.",
   "Bonne journée pour prendre rendez-vous chez le médecin.",
   "Retirez un projet de trop de votre agenda.",
   "Accordez un jour de repos à l’alcool et au grignotage du soir.",
   "Une promenade au soleil éclaircit l’esprit.",
   "Détendez le corps par un bain chaud."
  ]
 }
});
