// Leçons complémentaires de wolof — transcription fidèle du document fourni.
// Le wolof est conservé dans l'alphabet latin du manuel : aucune translittération ajoutée.
export const wolofSupplementaryLessons = [
  {
    id: 'wo-les-1',
    level: 'A0',
    title: 'Salutations',
    subtitle: 'Chez Omar Guissé',
    sourcePages: '18–26',
    dialogue: [
      ['Mamadou Diop', 'Salaamaalekum !', 'Bonjour !'],
      ['Omar Guissé', 'Maalekum salaam ! Ah ! Mamadu ! Jóob !', 'Bonjour !'],
      ['Mamadou Diop', 'Gisé !', 'Guissé !'],
      ['Omar Guissé', 'Jóob !', 'Diop !'],
      ['Mamadou Diop', 'Gisé !', 'Guissé !'],
      ['Omar Guissé', 'Agsil ! Na nga def ?', 'Entre ! Comment vas-tu ?'],
      ['Mamadou Diop', 'Maa ngi fii rekk.', 'Ça va !'],
      ['Omar Guissé', 'Sa yaram jàmm ?', 'Tu vas bien ?'],
      ['Mamadou Diop', 'Jàmm rekk.', 'Ça va !'],
      ['Omar Guissé', 'Ana waa kër ga ?', 'Comment va ta famille ?'],
      ['Mamadou Diop', 'Ñu nga fa.', 'Tout le monde va bien !'],
      ['Omar Guissé', 'Naka sa jabar ?', 'Comment va ta femme ?'],
      ['Mamadou Diop', 'Mu ngi sant Yàlla. Ana waa kër gi ?', 'Bien, grâce à Dieu. Et les tiens, ça va ?'],
      ['Omar Guissé', 'Ñu ngi fi.', 'Ça va !']
    ],
    grammar: [
      ['L’impératif affirmatif', 'wax → waxal ! / waxleen !', 'Le manuel distingue trois types de terminaisons verbales. Pour les verbes à consonne finale, il donne -al au singulier et -leen au pluriel ; pour les verbes à -i, -u ou voyelle longue, -l / -leen ; pour les autres voyelles, -l / -leen. Exemples : indi → indil ! / indileen ! ; nuyu → nuyul ! / nuyuleen ! ; wo → wool ! / wooleen ! ; boole → booleel ! / booleleen !.'],
      ['Les exceptions de l’impératif', 'am ! / amleen ! ; kaay ! / kaayleen !', 'Le manuel signale des formes particulières : am ! (« tiens ! »), amleen ! (« tenez ! »), kaay ! (« viens ! »), kaayleen ! (« venez ! »). Il précise qu’il n’existe pas d’infinitif correspondant à kaay.'],
      ['L’impératif négatif', 'bul wax ! / buleen wax !', 'La négation de l’impératif se forme avec bul au singulier et buleen au pluriel, placés avant le verbe : « ne parle pas ! » / « ne parlez pas ! ».'],
      ['Demander comment va quelqu’un', 'Na nga def ?', 'Cette formule de salutation s’emploie aux deuxième et troisième personnes. Le manuel donne aussi la variante naka : na / naka nga def ? ; naka la def ?'],
      ['Le présentatif et la proximité', 'maa ngi fii ; yaa ngi fii ; mu ngi fii', 'La construction pronom + ngi + lieu sert à situer quelqu’un dans un espace proche : maa ngi fii (« je suis ici »), yaa ngi fii (« tu es ici »), mu ngi fii (« il/elle est ici »). Pour une personne éloignée ou hors de vue, ngi devient nga et fii devient fa : mu nga fa.'],
      ['Le présentatif avec une action en cours', 'maa ngiy dem', 'La construction pronom + ngiy + verbe situe l’action dans le présent : maa ngiy dem (« je pars / je suis en train de partir »), yaa ngiy dem, mu ngiy dem, ñu ngiy dem. Le manuel précise que cette forme ne doit pas être assimilée automatiquement au présent français.'],
      ['Les possessifs singuliers', 'sama kër ; sa kër ; kër-am ; seen kër', 'Avec un seul objet possédé : mon/ma = sama ou suma ; ton/ta = sa ; son/sa = -am (suffixé au nom) ; notre = sunu ; votre/leur = seen. Exemples : sama kër (« ma maison »), sa kër (« ta maison »), kër-am (« sa maison »), seen kër (« votre/leur maison »).'],
      ['Les classes nominales et les déterminants', 'kër gi ; xar mi ; cin li ; xale bi ; jabar ji ; suuf si ; nit ki ; fas wi', 'Le wolof distingue dix classes nominales : huit au singulier et deux au pluriel. La consonne initiale du déterminant varie selon la classe du nom. Le manuel oppose notamment les formes en -i (proche) et en -a (lointain).']
    ],
    vocabulary: [
      ['jàng', 'apprendre', 'verbe'], ['nuyu', 'saluer', 'verbe'], ['nuyoo', 'se saluer', 'verbe'], ['sant', 'remercier', 'verbe'], ['jëkk', 'être le premier', 'verbe'], ['def', 'faire', 'verbe'], ['ñëw', 'arriver / venir', 'verbe'], ['agsi', 'arriver au lieu où se trouve le locuteur', 'verbe'],
      ['njàng (m)', 'leçon', 'nom'], ['nuyoo (b)', 'salutation', 'nom'], ['béréb (b)', 'lieu', 'nom'], ['kër (g)', 'maison', 'nom'], ['jabar (j)', 'épouse', 'nom'], ['waa kër (g)', 'maisonnée', 'nom'], ['jàmm (j)', 'paix', 'nom'], ['yaram (w)', 'corps', 'nom'],
      ['ci', 'à, dans, sur', 'autre'], ['ana', 'où est, où sont', 'autre'], ['naka', 'comment', 'autre'], ['fi/fa', 'ici / là-bas', 'autre'], ['rekk', 'seulement', 'autre'],
      ['jëkkër (j)', 'époux', 'mot supplémentaire'], ['loxo (b)', 'main', 'mot supplémentaire'], ['tank (b)', 'pied, jambe', 'mot supplémentaire'], ['bopp (b)', 'tête', 'mot supplémentaire'], ['bët (b)', 'œil', 'mot supplémentaire'], ['bakkan (b)', 'nez', 'mot supplémentaire'], ['baat (b)', 'cou', 'mot supplémentaire'], ['gémmiñ (g)', 'bouche', 'mot supplémentaire'], ['làmmiñ (w)', 'langue', 'mot supplémentaire'], ['dënn (b)', 'poitrine', 'mot supplémentaire'], ['cant (w)', 'remerciement', 'mot supplémentaire']
    ],
    exerciseGroups: [
      {
        title: 'I. L’impératif — formation de l’impératif affirmatif',
        instruction: 'Transformer les verbes selon les modèles du manuel.',
        items: [
          ['dem (partir)', 'demal ! / demleen !'],
          ['agsi (arriver)', 'agsil ! / agsileen !'],
          ['jàng (apprendre)', 'jàngal ! / jàngleen !'],
          ['julli (prier)', 'jullil ! / jullileen !'],
          ['yóbb(u) (emmener)', 'yóbbul ! / yóbbuleen !'],
          ['boole (mettre ensemble)', 'booleel ! / booleleen !'],
          ['juboo (être d’accord)', 'jubool ! / jubooléen !'],
          ['yónnee (envoyer)', 'yónneel ! / yónneeleen !'],
          ['lekk (manger)', 'lekkal ! / lekkleen !'],
          ['naan (boire)', 'naanal ! / na leen !'],
          ['woo (appeler)', 'wool ! / wooleen !'],
          ['dugg (entrer)', 'duggal ! / duggleen !'],
          ['sangu (se baigner)', 'sangul ! / sanguleen !'],
          ['nuyoo (se saluer)', 'nuyool ! / nuyooléen !'],
          ['foto (photographier)', 'fotool ! / foto leen !'],
          ['joxe (remettre)', 'joxeël ! / joxeleen !']
        ]
      },
      {
        title: 'II. Le présentatif — opposition entre proche (i) et éloigné (a)',
        instruction: 'Exercice 1 : transformer selon le modèle ; exercice 2 : répondre avec le présentatif approprié ; exercice 3 : transformer les phrases en conservant la distinction entre proximité et éloignement.',
        items: [
          ['garab gi (l’arbre) / garab ga', 'garab gaa ngi ! / garab gaa nga !'],
          ['xale bi (l’enfant) / xale ba', 'xale baa ngi ! / xale baa nga !'],
          ['kër gi (la maison)', 'kër gaa ngi !'],
          ['jàkka ja (la mosquée)', 'jàkka jaa nga !'],
          ['ndox mi (l’eau)', 'ndox maa nga !'],
          ['gan ga (l’hôte)', 'gan gaa nga !'],
          ['jàngalekat bi (le professeur)', 'jàngalekat baa ngi !'],
          ['marse bi (le marché)', 'marse baa ngi !'],
          ['post bi (la poste)', 'post baa ngi !'],
          ['caabi ja (la clé)', 'caabi jaa nga !'],
          ['xaj bi (le chien)', 'xaj baa ngi !'],
          ['suuf si (le sable)', 'suuf saa nga !']
        ]
      },
      {
        title: 'III. Le présentatif — actions en cours',
        instruction: 'Transformer selon les modèles de proximité et d’éloignement du manuel.',
        items: [
          ['mu ngiy dem Dakar / xale bi…', 'xale baa ngiy dem Dakar.'],
          ['mu ngiy bind / jàngalekat bi…', 'jàngalekat baa ngiy bind.'],
          ['mu ngiy wax / borom dëkk bi…', 'borom dëkk baa ngiy wax.'],
          ['mu ngay dellu / woto ba…', 'woto baa ngay dellu.'],
          ['mu ngay tane / góor ga…', 'góor gaa ngay tane.'],
          ['mu ngiy téj / borom bitig bi…', 'borom bitig baa ngiy téj.'],
          ['mu ngiy ñów / xale bi…', 'xale baa ngiy ñów.'],
          ['mu ngay bax / kafe ga…', 'kafe gaa ngay bax.'],
          ['mu ngiy teer / gaal gi…', 'gaal gaa ngiy teer.'],
          ['mu ngay taxaw / taksi ba…', 'taksi baa ngay taxaw.'],
          ['mu ngiy tuuru / ndox mi…', 'ndox maa ngiy tuuru.']
        ]
      }
    ],
    notes: [
      'Le manuel répète plusieurs fois le nom de l’interlocuteur dans les salutations wolof.',
      'Le wolof ne distingue pas le masculin du féminin dans les pronoms mu (« il/elle ») et ñu (« ils/elles »).',
      'Les exemples et les exercices sont conservés dans la convention orthographique latine du manuel. Certaines formes typographiques anciennes ont été normalisées uniquement lorsque la lecture était claire.'
    ]
  },
  {
    id: 'wo-les-2',
    level: 'A0',
    title: 'Salutations',
    subtitle: 'Chez Omar Guissé — Al(i)ou et Mamadou Diop',
    sourcePages: '28–38',
    dialogue: [
      ['Aliou', 'Ah ! Mamadu ! Jóob !', 'Ah ! Mamadou !'],
      ['Mamadou', 'Gisé !', 'Guissé !'],
      ['Aliou', 'Jóob !', 'Diop !'],
      ['Mamadou', 'Gisé ! Jàmm nga yendu ?', 'Guissé ! Tu as passé la journée en paix ?'],
      ['Aliou', 'Jàmm rekk Jóob !', 'Oui, oui, ça va ! (En paix seulement, Diop !)'],
      ['Mamadou', 'Naka say doom ?', 'Comment vont tes enfants ?'],
      ['Aliou', 'Ñu ngi fi !', 'Ça va !'],
      ['Mamadou', 'Ana sama waay ?', 'Où est mon copain ?'],
      ['Aliou', 'Bookar ?', 'Bocar ?'],
      ['Mamadou', 'Déédéet, Suley laa wax !', 'Non, je veux dire Souleye ! (C’est de Souleye que je parle.)'],
      ['Aliou', 'Ah ! Suley ! Dafa dem Pikine seetsi yaayam.', 'Ah ! Souleye ! Il est allé à Pikine voir sa mère.'],
      ['Mamadou', 'Bookar nag ?', 'Et Bocar ?'],
      ['Aliou', 'Moom, tefes la dem.', 'Lui, il est parti à la plage !'],
      ['Mamadou', 'Kañ lay dellusi ?', 'Il rentre quand ?'],
      ['Aliou', 'Ngoon lay dellusi.', 'Cet après-midi.'],
      ['Mamadou', 'Kon boog, maa ngi dem !', 'Bien, je m’en vais !'],
      ['Aliou et Omar', 'Ba beneen ; nuyul ñu sa waa kër !', 'À la prochaine ! Bonjour chez toi ! (Salue pour nous les gens de ta maison !)']
    ],
    grammar: [
      ['Complément placé en tête et conjugaison en -na', 'Jàmm nga yendu ? / Suley laa wax.', 'Quand le complément est placé en tête de phrase, il est mis en relief. La conjugaison en -na sert à exprimer une action achevée au moment où le locuteur parle : tefes laa dem (« c’est à la plage que je suis allé »). Le manuel donne les formes singulières et plurielles : tefes laa dem, tefes nga dem, tefes la dem ; tefes lanu dem, tefes ngeen dem, tefes lañu dem.'],
      ['Forme en -y : action non accomplie', 'Kañ lay dellusi ? / ngoon lay dellusi.', 'Le suffixe -y indique que l’action n’est pas encore accomplie au moment où le locuteur parle. Selon le contexte, il peut correspondre à un présent en cours ou à un futur proche. Le manuel compare les formes en -na (accompli) et en -y (inaccompli).'],
      ['Adjectifs possessifs au pluriel', 'samay doom ; say doom ; seeni doom', 'Les formes enseignées sont : sama / sumay doom (« mes enfants »), say doom (« tes enfants »), doomam (« ses enfants ») ; au pluriel : sunuy doom (« nos enfants »), seeniy doom (« vos enfants »), seeni doom (« leurs enfants »).'],
      ['La conjugaison en dafa', 'Dafa dem Pikine.', 'Le manuel oppose « Pikine la dem » (c’est à Pikine qu’il est allé : complément mis en relief) à « Dafa dem Pikine » (il est allé à Pikine : verbe mis en relief). Au singulier : dama dem Pikine, danga dem Pikine, dafa dem Pikine ; au pluriel : dañu dem Pikine, dangeen dem Pikine, dañu dem Pikine. Avec la marque -y, ces formes prennent également le sens de présent actuel ou de futur proche.'],
      ['Verbes de déplacement avec seeti', 'Seet, seeti, seetsi', 'Seet signifie « voir », seeti « aller voir », seetsi « venir voir ». Le manuel indique que le suffixe -si se retrouve dans dellusi (« revenir à son point de départ »).'],
      ['La particule nag', 'Bookar nag ?', 'Lorsque nag ne relie pas deux mots, elle est postposée sous la forme nag. Le manuel donne la question « Et Bocar ? ».'],
      ['Pronoms libres', 'man, yaw, moom, ñun, yeen, ñoom', 'man = moi ; yaw = toi ; moom = lui/elle ; ñun = nous ; yeen = vous ; ñoom = eux/elles.'],
      ['Le bénéfactif de l’impératif', 'Nuyul ñu sa waa kër !', 'La marque -al du bénéfactif s’ajoute à l’impératif pour indiquer que l’action est effectuée au bénéfice de quelqu’un : nuyul Omar (« salue Omar »), nuyul ma (« salue-moi »), nuyul ma Omar (« salue Omar pour moi »). Avec un pronom, les marques sont juxtaposées : nuyulal Omar Dudu ! (« salue Doudou pour Omar ! »).'],
      ['Pronoms personnels objets', 'ma, la, ko ; ñu, leen, leen', 'Le tableau du manuel donne les pronoms objets directs ou indirects : singulier ma, la, ko ; pluriel ñu, leen, leen.'],
      ['Récapitulatif des formes verbales', 'Tefes la dem / Dafa dem tefes', 'En -na, le complément est mis en relief ; en dafa, c’est le verbe qui est mis en relief. Pour chacune des deux conjugaisons, le manuel distingue l’accompli et l’inaccompli en -y.']
    ],
    vocabulary: [
      ['wax', 'parole, propos / parler, dire', 'verbe / nom'], ['yendu', 'passer la journée', 'verbe'], ['dem', 'aller, partir', 'verbe'], ['seet', 'regarder, rendre visite', 'verbe'], ['seeti', 'aller voir', 'verbe'], ['seetsi', 'venir voir', 'verbe'], ['dellu', 'retourner', 'verbe'], ['dellusi', 'revenir à son point de départ', 'verbe'],
      ['mag (j)', 'frère ou sœur aîné(e)', 'nom'], ['kedduy', 'le fait de passer la journée', 'nom'], ['doom (j)', 'fils, fille', 'nom'], ['waay (j)', 'copain', 'nom'], ['yaram (w)', 'corps', 'nom'], ['tefes (b)', 'plage', 'nom'], ['ngoon (g)', 'soir', 'nom'], ['yaay (j)', 'mère', 'nom'],
      ['noonu', 'là-dessus, ainsi', 'autre'], ['nag / nak', 'alors (en position finale)', 'autre'], ['kañ', 'quand ? à quel moment ?', 'autre'], ['ba beneen', 'à la prochaine', 'autre'], ['ba', 'jusqu’à', 'autre'],
      ['ndey (j)', 'mère', 'mot supplémentaire'], ['baay (j)', 'père', 'mot supplémentaire'], ['pàppa (j)', 'père', 'mot supplémentaire'], ['rakk (j)', 'cadet, cadette', 'mot supplémentaire'], ['maam (j)', 'grand-père, grand-mère', 'mot supplémentaire'], ['nijaay (j)', 'oncle maternel', 'mot supplémentaire'], ['njaboot (g)', 'famille (élargie)', 'mot supplémentaire'], ['góor (g)', 'homme (au sens large)', 'mot supplémentaire'], ['jigéen (j)', 'femme', 'mot supplémentaire'], ['guddi (g)', 'nuit, soirée', 'mot supplémentaire'], ['suba (s)', 'matin(ée)', 'mot supplémentaire'],
      ['doom ju jigéen', 'fille', 'expression familiale'], ['doom ju góor', 'fils', 'expression familiale'], ['mag ju jigéen', 'sœur aînée', 'expression familiale'], ['mag ju góor', 'frère aîné', 'expression familiale'], ['rakk ju jigéen', 'sœur cadette', 'expression familiale'], ['rakk ju góor', 'frère cadet', 'expression familiale'], ['maam ju jigéen', 'grand-mère', 'expression familiale'], ['maam ju góor', 'grand-père', 'expression familiale']
    ],
    exerciseGroups: [
      {
        title: 'I. Le bénéfactif',
        instruction: 'Traduire « faire quelque chose de la part de / à la place de / pour / au bénéfice de quelqu’un ». Transformer chaque phrase selon les trois modèles du manuel.',
        items: [
          ['Dama bind leetar (Omar).', 'Damay bindal Omar leetar.'],
          ['Damay wut caabi ji (Moussa).', 'Damay wutal Musaa caabi ji.'],
          ['Dafay sang xale bi (Faatu).', 'Dafay sangal Faatu xale bi.'],
          ['Dañuy wàccé saaku bi (Abdu).', 'Dañuy wàccéel Abdu saaku bi.'],
          ['Danga duggal woto bi (suma jabar).', 'Danga duggalal suma jabar woto bi.'],
          ['Damay togg maafe (suma gan yi).', 'Damay toggal suma gan yi maafe.'],
          ['Dañuy ub ciin li (Astou).', 'Dañuy ubal Astu ciin li.'],
          ['Dafay fudd simis bi (jëkkëram).', 'Dafay fuddal jëkkëram simis bi.'],
          ['Danga jàpp xale bi (jigéen ji).', 'Danga jàppal jigéen ji xale bi.'],
          ['Dafay foto xale yi (Astou).', 'Dafay fotool Astu xale yi.'],
          ['Damay ñaw tubay (Abdu).', 'Damay ñawal Abdu tubay.']
        ]
      },
      {
        title: 'II. L’impératif — remplacer le nom par le pronom',
        instruction: 'Exercice 1 : remplacer le complément par le pronom objet. Exercices 2 et 3 : transformer les constructions bénéfactives selon les modèles, en conservant les séries distinctes.',
        items: [
          ['Indil gannaar gi !', 'Indi ko !'],
          ['Indil gannaar gi ak mburu mi !', 'Indi leen !'],
          ['Jàngal wolof !', 'Jàng ko !'],
          ['Ubbi bunt bi !', 'Ubbi ko !'],
          ['Fotool suma xarit !', 'Foto ko !'],
          ['Yónneel bataaxal bi !', 'Yónnee ko !'],
          ['Solal simis bi !', 'Sol ko !'],
          ['Booleel xar yi !', 'Boole leen !'],
          ['Téjal bunt bi ak palanteer bi !', 'Téj leen !'],
          ['Wool Omar !', 'Woo ko !'],
          ['Sànnil xeer wi ak bant bi !', 'Sànni leen !'],
          ['Duggal fas wi ak mbaam mi !', 'Dugal leen !'],
          ['Bind / leetar bi / Omar', 'Bindal Omar leetar bi !'],
          ['Wut / caabi ji / Musaa', 'Wutal Musaa caabi ji !'],
          ['Sang / xale bi / Faatu', 'Sangal Faatu xale bi !'],
          ['Wàccé / saaku bi / Abdu', 'Wàccéel Abdu saaku bi !'],
          ['Dugal / woto bi / suma jabar', 'Dugalal suma jabar woto bi !'],
          ['Togg / maafe / suma gan yi', 'Toggalal suma gan yi maafe !'],
          ['Ub / ciin li / Astu', 'Ubalal Astu ciin li !'],
          ['Fudd / simis bi / sa jëkkër', 'Fuddalal sa jëkkër simis bi !'],
          ['Jàpp / fas wi / Musaa', 'Jàppalal Musaa fas wi !'],
          ['Foto / xale yi / Astu', 'Fotoolal Astu xale yi !'],
          ['Ñaw / tubay / Abdu', 'Ñawalal Abdu tubay !']
        ]
      },
      {
        title: 'III. Mise en évidence du complément',
        instruction: 'Transformer selon le modèle en mettant le complément en relief. Conserver les deux séries de transformations du manuel.',
        items: [
          ['Dafa agsi ci ngoon.', 'Ci ngoon la agsi.'],
          ['Dangeen bëgga dem.', 'Dem ngeen bëgg.'],
          ['Damay ñawlu robb.', 'Robb laay ñawlu.'],
          ['Dañuy waxale batik.', 'Batik lañuy waxale.'],
          ['Dangeen di dem « Paris ».', '« Paris » ngeen di dem.'],
          ['Damay dem Nooro.', 'Nooro laay dem.'],
          ['Dafa gis yaayam.', 'Yaayam la gis.'],
          ['Dama sopp kanamam.', 'Kanamam laa sopp.'],
          ['Danga bind leetar.', 'Leetar ngay bind.'],
          ['Dañuy wut liggéey.', 'Liggéey lañuy wut.'],
          ['Dangeen di seetaan film bi.', 'Film bi ngeen di seetaan.'],
          ['Dafay raxas ndab yi.', 'Ndab yi lay raxas.'],
          ['Damay roose garab yi.', 'Garab yi laay roose.'],
          ['Dañuy jàng wolof.', 'Wolof lañuy jàng.'],
          ['Dafay déglu jàngalekat bi.', 'Jàngalekat bi lay déglu.'],
          ['Dañu yónnee wut xorom.', 'Xorom lañu yónnee wut.'],
          ['Dafay defar wotoom.', 'Wotoom lay defar.'],
          ['Dangeen di xaar gaal gi.', 'Gaal gi ngeen di xaar.'],
          ['Dafa jàpp sëdd.', 'Sëdd la jàpp.'],
          ['Dama sopp xale bii.', 'Xale bii laa sopp.'],
          ['Danga fàtte sa caabi.', 'Sa caabi nga fàtte.'],
          ['Dama gis yaayam.', 'Yaayam laa gis.'],
          ['Dama sopp kanamam.', 'Kanamam laa sopp.'],
          ['Danga bind leetar.', 'Leetar ngay bind.'],
          ['Dañuy wut liggéey.', 'Liggéey lañuy wut.']
        ]
      }
    ],
    notes: [
      'Le manuel distingue explicitement la conjugaison en -na (complément mis en relief) et la conjugaison en dafa (verbe mis en relief).',
      'Pour la famille, le manuel précise que ju góor / ju jigéen permet de distinguer le sexe du frère ou de la sœur, du grand-parent ou de l’enfant.',
      'Les trois séries d’exercices sont conservées séparément. Certaines formes typographiques ou certains noms propres ont été normalisés avec prudence ; ils devront être revérifiés lors de la relecture finale.'
    ]
  },
  {
    id: 'wo-les-3',
    level: 'A0',
    title: 'Présentations',
    subtitle: 'Dans la maison d’Aliou et Omar Guissé',
    sourcePages: '40–51',
    dialogue: [
      ['Aliou', 'Omar, nuyool ak suma gan gi !', 'Omar, voici mon invité !'],
      ['Omar', 'Naka la sant ?', 'Comment s’appelle-t-il ?'],
      ['Aliou', 'Dumas la sant.', 'Il s’appelle Dumas.'],
      ['Omar', 'Mbaa dégg na wolof ?', 'J’espère qu’il comprend (parle) le wolof ?'],
      ['Aliou', 'Waaw, dégg na wolof tuuti.', 'Oui, il parle un peu.'],
      ['Omar', 'Dumas ! Jàmm nga am ?', 'Dumas ! Ça va ?'],
      ['Pierre', 'Jàmm rekk ; sant wi ?', 'Ça va. Comment t’appelles-tu ?'],
      ['Omar', 'Gisé !', 'Guissé !'],
      ['Pierre', 'Sa yaram jàmm ?', 'Ça va ? (litt. ton corps est en paix ?)'],
      ['Omar', 'Jàmm rekk ; mbokki fan ?', 'Ça va ; d’où viens-tu ?'],
      ['Pierre', '« Paris » !', 'De Paris !'],
      ['Omar', 'Kañ nga fi ñów ?', 'Quand es-tu arrivé ici ?'],
      ['Pierre', 'Ñów naa fi altine.', 'Je suis arrivé ici lundi.'],
      ['Omar', 'Turist nga xanaa ?', 'Est-ce que, par hasard, tu es touriste ?'],
      ['Pierre', 'Déédéet, man duma turist, koperan laa.', 'Non, moi, je ne suis pas touriste, je suis coopérant.'],
      ['Omar', 'Kon Ndakaaru nga dëkk ?', 'Alors, tu habites à Dakar ?'],
      ['Pierre', 'Déédéet, Ndar laa dëkk.', 'Non, j’habite à Saint-Louis.'],
      ['Omar', 'Lan ngay def Ndakaaru ?', 'Qu’est-ce que tu fais à Dakar ?'],
      ['Pierre', 'Sumay mbokk laay teertusi.', 'Je viens accueillir ma famille.']
    ],
    grammar: [
      ['L’adjectif possessif et l’article', 'suma gan gi', 'L’adjectif possessif n’exclut pas l’emploi de l’article : suma gan gi (« mon invité »). Le nom conserve donc son déterminant de classe.'],
      ['Les questions fermées', 'Mbaa dégg na wolof ? / Turist nga xanaa ?', 'Les questions appelant une réponse oui/non se distinguent des phrases affirmatives par l’intonation. Les particules mbaa (« j’espère que… ») et xanaa (« serait-ce que ? / par hasard ? ») orientent la réponse de l’interlocuteur.'],
      ['La conjugaison en -na : aspect résultatif', 'dem naa ; dégg naa', 'La conjugaison en -na énonce un fait dans son aspect résultatif. Avec un verbe d’action, elle correspond souvent au passé composé français : dem naa (« je suis parti »). Avec un verbe d’état comme dégg (« comprendre, parler une langue »), elle se traduit par un présent d’état sans valeur temporelle. Au singulier : dem naa, dem nga, dem na ; dégg naa, dégg nga, dégg na. Au pluriel : dem nañu, dem ngeen, dem nañu ; dégg nañu, dégg ngeen, dégg nañu.'],
      ['Les questions ouvertes en -la', 'Sant wi ? Mbokki fan ? Lan ngay def Ndakaaru ?', 'Les questions ouvertes (avec un mot interrogatif) sont souvent construites avec la conjugaison en -la. Le manuel donne aussi des constructions elliptiques : sant wi ? (« comment t’appelles-tu ? », litt. « le nom ? »), mbokki fan ? (« d’où es-tu ? », litt. « parent d’où ? »).'],
      ['La négation portant sur le nom', 'Koperan laa / Duma koperan', 'Le verbe « être » n’existe pas en wolof. À l’affirmatif, la forme -la précédée d’un nom ou d’un pronom libre en tient lieu : koperan laa (« je suis coopérant »), turist nga (« tu es touriste »), suma gan la (« c’est mon invité »). À la négation, la construction est dissymétrique : duma koperan (« je ne suis pas coopérant »), doo turist (« tu n’es pas touriste »), du suma gan (« ce n’est pas mon invité »), duñu say doom (« nous ne sommes pas tes enfants »).'],
      ['La négation avec un nom de profession ou d’identité', 'Duma tusifné ; doo pintiirkat', 'Le manuel oppose la négation de l’identité (duma + nom) à la négation verbale qui sera étudiée plus loin. Exemples : duma mason (« je ne suis pas maçon »), doo wolof (« tu n’es pas wolof »), duñu joolaa (« nous ne sommes pas diola »).'],
      ['Les pronoms possessifs présentatifs', 'Suma kër a ngi ! / Sa fas a ngi !', 'Pour présenter ce que quelqu’un possède, le manuel utilise am (« avoir ») suivi de a ngi : am naa kër → suma kër a ngi (« voici ma maison ») ; am nga fas → sa fas a ngi (« voici ton cheval »). Les exemples comprennent aussi suma jabar a ngi, seen gan a ngi, xarit-am a ngi, seen jën a ngi.'],
      ['Les pronoms objets de troisième personne', 'Dëgg naa ko ; gis naa leen', 'Pour remplacer un complément par un pronom objet de troisième personne : ko au singulier et leen au pluriel. Exemples : dëgg naa ko (« je le comprends »), gis naa leen (« je les ai vus »), jaay nga leen (« tu les as vendus »).']
    ],
    vocabulary: [
      ['wonale', 'présenter', 'verbe'], ['sant', 'se nommer (nom de famille)', 'verbe'], ['tuuti', 'être petit, être peu', 'verbe / adverbe'], ['dégg', 'entendre, comprendre, parler (une langue)', 'verbe'], ['bokk', 'appartenir', 'verbe'], ['ñów', 'venir, arriver', 'verbe'], ['dëkk', 'habiter', 'verbe'], ['teertu', 'accueillir', 'verbe'],
      ['wonale (g)', 'présentation', 'nom'], ['gan (g)', 'invité', 'nom'], ['sant (w)', 'nom de famille', 'nom'], ['mbokk (m)', 'parent, allié', 'nom'], ['dëkk (b)', 'ville, village', 'nom'], ['turist (b)', 'touriste', 'nom'], ['koperan (b)', 'coopérant', 'nom'],
      ['mbaa', 'est-ce que (j’espère)', 'autre'], ['xanaa', 'est-ce que (par hasard)', 'autre'], ['ndax', 'est-ce que (incertitude)', 'autre'], ['tuuti', 'un peu', 'autre'], ['fan', 'où est-ce que', 'autre'], ['lan', 'quoi, qu’est-ce que', 'autre'],
      ['tudd', 'se nommer (prénom-nom)', 'mot supplémentaire'], ['waajur', 'parents (père et mère)', 'mot supplémentaire'], ['tur', 'prénom et nom', 'mot supplémentaire'],
      ['altine', 'lundi', 'jours de la semaine'], ['talaata', 'mardi', 'jours de la semaine'], ['alarba', 'mercredi', 'jours de la semaine'], ['alxames', 'jeudi', 'jours de la semaine'], ['ajjuma', 'vendredi', 'jours de la semaine'], ['gaaw / aset', 'samedi', 'jours de la semaine'], ['dibéer', 'dimanche', 'jours de la semaine']
    ],
    exerciseGroups: [
      {
        title: 'I. La négation portant sur le nom',
        instruction: 'Exercice 1 : transformer les phrases affirmatives en phrases négatives selon le modèle. Exercice 2 : transformer les énoncés en changeant la personne, puis rétablir l’affirmatif demandé.',
        items: [
          ['Mason laa.', 'Duma mason.'],
          ['Wolof nga.', 'Doo wolof.'],
          ['Joolaa lañu.', 'Duñu joolaa.'],
          ['Turist laa.', 'Duma turist.'],
          ['Koperan ngeen.', 'Dungeen koperan.'],
          ['Doktoor nga.', 'Doo doktoor.'],
          ['Mekanise laa.', 'Duma mekanise.'],
          ['Mool ngeen.', 'Dungeen mool.'],
          ['Ràbb la.', 'Du ràbb.'],
          ['Sinwaa lañu.', 'Duñu sinwaa.'],
          ['Farañse nga.', 'Doo farañse.'],
          ['Dongo nga.', 'Doo dongo.'],
          ['Jàngalekat ngeen.', 'Dungeen jàngalekat.'],
          ['Cuubkat la.', 'Du cuubkat.'],
          ['Jaaykat la.', 'Du jaaykat.'],
          ['Surga nga.', 'Doo surga.'],
          ['Sardiñe lañu.', 'Duñu sardiñe.'],
          ['Waa taax lañu.', 'Duñu waa taax.']
        ]
      },
      {
        title: 'II. Les pronoms possessifs',
        instruction: 'Transformer selon le modèle : « J’ai une maison » → « Voici ma maison ». Les personnes et les noms possédés sont conservés.',
        items: [
          ['Am nga fas.', 'Sa fas a ngi !'],
          ['Am nga xaj.', 'Sa xaj a ngi !'],
          ['Man ak Omar, am nañu kër.', 'Sunuy kër a ngi !'],
          ['Am ngeen doom.', 'Seen doom a ngi !'],
          ['Omar am na gan.', 'Gan-am a ngi !'],
          ['Am nga mbàjj.', 'Sa mbàjj a ngi !'],
          ['Am naa jabar.', 'Suma jabar a ngi !'],
          ['Omar ak Abdu, am nañu gan.', 'Seen gan a ngi !'],
          ['Am na xarit.', 'Xarit-am a ngi !'],
          ['Am ngeen jën.', 'Seen jën a ngi !'],
          ['Pierre ak Sofi, am nañu kamera.', 'Seen kamera a ngi !'],
          ['Am naa fetal.', 'Suma fetal a ngi !'],
          ['Am nga ay lonet.', 'Say lonet a ngi !']
        ]
      },
      {
        title: 'III. Pronom objet — troisième personne',
        instruction: 'Remplacer le nom complément par le pronom objet correspondant : ko au singulier, leen au pluriel.',
        items: [
          ['Dëgg naa wolof.', 'Dëgg naa ko.'],
          ['Gis naa Aliw ak Omar.', 'Gis naa leen.'],
          ['Xam naa sa jabar.', 'Xam naa ko.'],
          ['Jaay nga mburu mi ak suukar si.', 'Jaay nga leen.'],
          ['Raxas na tankam.', 'Raxas na ko.'],
          ['Fóot nañu suñu sëer ak suñu darab.', 'Fóot nañu leen.'],
          ['Omar jaay na fas wi.', 'Omar jaay na ko.'],
          ['Nag wi lekk na dugub ji ak mboq mi.', 'Nag wi lekk na leen.'],
          ['Ubbi naa bunt bi.', 'Ubbi naa ko.'],
          ['Fàtte nga wolof.', 'Fàtte nga ko.'],
          ['Réeeral nga xaalis bi ak caabi ji.', 'Réeeral nga leen.'],
          ['Faj naa xale bi ak yaayam.', 'Faj naa leen.']
        ]
      },
      {
        title: 'IV. Poser la question : « Qu’est-ce que ? »',
        instruction: 'Transformer les phrases en questions avec lan, selon les modèles du manuel.',
        items: [
          ['Lekk na gannaar.', 'Lan la lekk ?'],
          ['Jàng na wolof.', 'Lan la jàng ?'],
          ['Jënd na ay cuub.', 'Lan la jënd ?'],
          ['Sànni na jën wi.', 'Lan la sànni ?'],
          ['Lem na simisam.', 'Lan la lem ?'],
          ['Ubbi na téere bi.', 'Lan la ubbi ?'],
          ['For na lam bi.', 'Lan la for ?'],
          ['Toj na kaas bi.', 'Lan la toj ?'],
          ['Fóot na tubéy bi.', 'Lan la fóot ?'],
          ['Jàng na téere bi.', 'Lan la jàng ?'],
          ['Jënd na xar.', 'Lan la jënd ?'],
          ['Omar a ngiy lekk gannaar.', 'Lan lay lekk ?'],
          ['Omar a ngiy waxale kër.', 'Lan lay waxale ?'],
          ['Yaa ngiy daaj pont.', 'Lan ngay daaj ?'],
          ['Maa ngiy defar dàll.', 'Lan laay defar ?'],
          ['Ñu ngiy jàng téere bi.', 'Lan lañuy jàng ?'],
          ['Yeenay ngiy portale ay pice.', 'Lan ngeen di portale ?'],
          ['Ñu ngiy fóot tubéy bi.', 'Lan lañuy fóot ?'],
          ['Maa ngiy ubbi téere bi.', 'Lan laay ubbi ?'],
          ['Yeena ngiy jàng wolof.', 'Lan ngeen di jàng ?'],
          ['Bookar a ngiy lem simisam.', 'Lan lay lem ?'],
          ['Yaa ngiy tàggat fas wi.', 'Lan ngay tàggat ?']
        ]
      },
      {
        title: 'V. Poser la question : « Où est-ce que ? »',
        instruction: 'Transformer avec fan la / fan ngay / fan laay selon la personne et la forme verbale.',
        items: [
          ['Pierre Dumas a ngiy dem pàkku lujj.', 'Fan lay dem ?'],
          ['Omar a ngiy dem Ndar.', 'Fan lay dem ?'],
          ['Yaa ngiy xool ci suuf.', 'Fan ngay xool ?'],
          ['Maa ngiy dugg ci néeg bi.', 'Fan laay dugg ?'],
          ['Yeena ngiy toog ci basan bi.', 'Fan ngeen di toog ?'],
          ['Mu ngiy dem ekool.', 'Fan lay dem ?'],
          ['Maa ngiy xool ci kow.', 'Fan laay xool ?'],
          ['Omar a ngiy dugg ci néeg bi.', 'Fan lay dugg ?'],
          ['Yaa ngiy toog ci basan bi.', 'Fan ngay toog ?'],
          ['Yeena ngiy dem tefes.', 'Fan ngeen di dem ?'],
          ['Maa ngiy dem Kermel.', 'Fan laay dem ?']
        ]
      },
      {
        title: 'VI. Poser les questions « Quand ? », « Où ? », « Quoi ? »',
        instruction: 'Transformer les phrases en questions avec kañ, fan ou lan.',
        items: [
          ['Omar dafa agsi ci timis.', 'Kañ la Omar agsi ?'],
          ['Omar dafa dem sinemaa.', 'Fan la Omar dem ?'],
          ['Omar dafa jënd muus.', 'Lan la Omar jënd ?'],
          ['Muus mi dugg na ci néeg bi.', 'Fan la muus mi dugg ?'],
          ['Pierre Dumas dem na Ndar ci suba.', 'Kañ la P. dem Ndar ou Fan la P. dem ci suba ?'],
          ['Nappkat bi jàpp na sëdd.', 'Lan la nappkat bi jàpp ?'],
          ['Suley dellu na Ndar ci ngoon.', 'Kañ la Suley dellu Ndar ? ou Fan la Suley dellu ci ngoon ?'],
          ['Xale yi dem nañu ekool.', 'Fan la xale yi dem ?'],
          ['Xale bi dafa bëgg sokolas.', 'Lan la xale bi bëgg ?'],
          ['Omar agsi na ci guddi.', 'Kañ la Omar agsi ?'],
          ['Omar sang na fas wi.', 'Lan la Omar sang ?'],
          ['Xaj bi tëdd na ci lal bi.', 'Fan la xaj bi tëdd ?'],
          ['Aliw nuyu na Pierre Dumas ci suba.', 'Kañ la Aliw nuyu P. ?']
        ]
      }
    ],
    notes: [
      'Le manuel explique qu’il n’existe pas de verbe « être » autonome en wolof : l’affirmation d’identité utilise notamment -la, tandis que la négation utilise duma, doo, du, duñu, dungeen selon la personne.',
      'Les formes -na sont résultatives avec les verbes d’action, mais peuvent exprimer un état présent avec des verbes comme dégg.',
      'Les questions ouvertes se construisent notamment avec lan (quoi), fan (où) et kañ (quand). Les exercices restent séparés en six ensembles.',
      'Le manuel présente les pronoms possessifs avec le présentatif a ngi, et les pronoms objets de troisième personne ko / leen.'
    ]
  },
  {
    id: 'wo-les-4',
    level: 'A0',
    title: 'Présentations',
    subtitle: 'Dans la maison d’Omar Guissé — le séjour à Dakar',
    sourcePages: '54–64',
    dialogue: [
      ['Pierre Dumas', 'Pierre Dumas jéli na baayam ak rakkam aeroport ba dellusi ci kër Omar.', 'Pierre Dumas est allé chercher son père et sa jeune sœur à l’aéroport et il est de retour chez Omar.'],
      ['Narrateur', 'Mu ngiy wax ak Omar.', 'Il parle avec Omar.'],
      ['Omar', 'Kii sa jabar la ?', 'C’est ta femme ?'],
      ['Pierre', 'Déédéet, du suma jabar, suma rakk la ; Sófi la tudd.', 'Non, ce n’est pas ma femme, c’est ma jeune sœur ; elle s’appelle Sophie.'],
      ['Omar', 'Ndax dégg na wolof ?', 'Est-ce qu’elle parle le wolof ?'],
      ['Pierre', 'Déédéet !', 'Non !'],
      ['Omar', 'Kii nak, kan la ?', 'Et celui-ci, qui est-ce ?'],
      ['Pierre', 'Kii, suma baay la.', 'Celui-ci, c’est mon père.'],
      ['Omar', 'Kii fi ñów daaw nak ?', 'Celui qui est venu l’année dernière alors ?'],
      ['Pierre', 'Kooku, suma nijaay la.', 'Celui-là, c’était mon oncle.'],
      ['Omar', 'Ndax dinañu fi yàgg ?', 'Est-ce qu’ils vont rester longtemps ici ?'],
      ['Pierre', 'Waaw, dinañu fi am ñaari ayubés.', 'Oui, ils vont rester ici deux semaines.'],
      ['Omar', 'Dinga leen yóbb(u) Ndar ?', 'Tu vas les emmener à Saint-Louis ?'],
      ['Pierre', 'Waaw, dinaa leen yóbb(u) Ndar ak Pàkku Juuj ak Dagana.', 'Oui, je vais les emmener à Saint-Louis, au parc de Djoudj et à Dagana.'],
      ['Omar', 'Dingeen fa yàgg ?', 'Vous allez rester longtemps là-bas ?'],
      ['Pierre', 'Déédéet, ñaari fan rekk lañu fay am.', 'Non, nous n’y resterons que deux jours.'],
      ['Omar', 'Kañ ngeen di dellusi Ndakaaru ?', 'Quand rentrerez-vous à Dakar ?'],
      ['Pierre', 'Fii ak fukki fan lañu fiy dellusi.', 'Nous allons rentrer d’ici dix jours.'],
      ['Omar', 'Baax na ! Demleen te ñów ak jàmm !', 'Bien ! Bon voyage !'],
      ['Pierre', 'Neel Aliw ñu ngi koy téggu !', 'Dis au revoir à Aliou de notre part !'],
      ['Omar', 'Dina ko dégg. Nuyuleen ma waa Ndar.', 'Je le lui dirai. Dites bonjour aux Saint-Louisiens de ma part.']
    ],
    grammar: [
      ['Résultat d’une action : ba + verbe', 'lekk na ba noppi', 'Les conséquences ou les résultats d’une action s’expriment avec la forme ba + verbe : lekk na ba noppi (« il a mangé jusqu’à terminer », c’est-à-dire il a fini de manger). Xaар naa leen ba sonn (« je vous ai attendus jusqu’à être fatigué »).'],
      ['Pronoms et adjectifs relatifs de classe humaine', 'kii ; kooku ; kan ?', 'Les mots qui désignent une personne, ainsi que les pronoms et adjectifs relatifs, démonstratifs et interrogatifs humains, commencent par k-. Pronoms : ki (« celui qui »), kii (« celui-ci »), ñi (« ceux qui »), ñii (« ceux-ci »), kooku (« celui-là »), ñooku (« ceux-là »), kan ? (« qui ? », singulier), ñan ? (« qui ? », pluriel). Adjectifs : nit kii (« cet homme-ci »), nit ñii (« ces hommes-ci »), nit kan ? (« quel homme ? »), nit ñan ? (« quels hommes ? »).'],
      ['La particule ndax', 'Ndax dégg na wolof ?', 'Ndax (« est-ce que ») accompagne facultativement les questions fermées. Elle n’oriente pas la réponse comme mbaa ou xanaa.'],
      ['Le futur affirmatif en dina', 'dinaa dem ; dinga dem ; dina dem', 'Formes du futur affirmatif : dinaa dem (« j’irai »), dinga dem (« tu iras »), dina dem (« il ira »), dinañu dem (« nous irons »), dinge(e)n dem (« vous irez »), dinañu dem (« ils iront »). Le manuel signale aussi dina ko dégg comme formule de fin de congé : « je le lui dirai / il l’entendra ».'],
      ['Le futur négatif', 'duma dem ; doo dem ; du dem', 'Formes : duma dem (« je n’irai pas »), doo dem (« tu n’iras pas »), du dem (« il n’ira pas »), duñu dem (« nous n’irons pas »), dungeen dem (« vous n’irez pas »), duñu dem (« ils n’iront pas »). La conjugaison en duma, suivie d’un nom, se traduit au présent par « ne pas être ».'],
      ['Exprimer la durée', 'Dinañu fi am ñaari ayubés.', 'Pour exprimer une durée, le manuel emploie notamment am (« avoir / rester ») avec un nombre et une unité : ñaari ayubés (« deux semaines »). À la question « Yàgg nga fi ? » (« es-tu ici depuis longtemps ? »), on répond par la durée écoulée ; à « Dinga fi yàgg ? » (« vas-tu rester ici longtemps ? »), on répond par la durée prévue.'],
      ['Mobilité de la marque -y / -di', 'Ñaari fan lañuy am Ndar ; ñu ngi koy téggu', 'La marque -y/-di de l’inaccompli permet de situer l’action dans le présent ou le futur proche. Elle est mobile : elle s’accroche au mot grammatical le plus proche du verbe principal (pronom ou adverbe).'],
      ['Deux verbes coordonnés par te', 'Demleen te ñów !', 'Avec la conjonction te qui relie deux prédicats, seul le premier verbe reçoit les marques aspectuelles ou modales.']
    ],
    vocabulary: [
      ['jëli', 'aller chercher', 'verbe'], ['yàgg', 'durer, rester longtemps', 'verbe'], ['am', 'avoir', 'verbe'], ['yóbb(u)', 'emmener', 'verbe'], ['baax', 'être bien ; être bon', 'verbe'], ['ne', 'dire', 'verbe'], ['téggu', 'saluer (pour prendre congé)', 'verbe'],
      ['ayoropoor (b)', 'aéroport', 'nom'], ['ayubés (b)', 'semaine', 'nom'], ['waa', 'les gens de', 'nom'], ['kooku', 'celui-là (personne)', 'pronom'], ['ñaar', 'deux', 'nombre'], ['ko', 'pronom objet singulier', 'pronom'], ['leen', 'pronom objet pluriel', 'pronom'], ['te', 'et (entre deux verbes ou deux propositions)', 'conjonction'],
      ['waxtaan', 'bavarder, s’entretenir', 'mot supplémentaire'], ['waxale', 'marchander', 'mot supplémentaire'], ['waa kër (g)', 'les gens de la maison, la famille', 'mot supplémentaire'], ['waa Senegal', 'les Sénégalais', 'mot supplémentaire'], ['waasale (b)', 'soupirant', 'mot supplémentaire'], ['fan (w)', 'jour', 'mot supplémentaire'], ['bés (b)', 'jour', 'mot supplémentaire'], ['at (m)', 'année', 'mot supplémentaire'], ['weer (w)', 'mois', 'mot supplémentaire'],
      ['benn', 'un', 'nombre'], ['ñaar (eel)', 'deuxième', 'nombre'], ['ñett (eel)', 'troisième', 'nombre'], ['ñeent (eel)', 'quatrième', 'nombre'], ['juróom(eel)', 'cinquième', 'nombre'], ['juróom benn(eel)', 'sixième', 'nombre'], ['juróom ñaar(eel)', 'septième', 'nombre'], ['juróom ñett(eel)', 'huitième', 'nombre'], ['juróom ñeent(eel)', 'neuvième', 'nombre'], ['fukk(eel)', 'dixième', 'nombre'],
      ['11 — fukk ak benn', 'onze', 'nombre'], ['12 — fukk ak ñaar', 'douze', 'nombre'], ['13 — fukk ak ñett', 'treize', 'nombre'], ['14 — fukk ak ñeent', 'quatorze', 'nombre'], ['15 — fukk ak juróom', 'quinze', 'nombre'], ['16 — fukk ak juróom benn', 'seize', 'nombre'], ['17 — fukk ak juróom ñaar', 'dix-sept', 'nombre'], ['18 — fukk ak juróom ñett', 'dix-huit', 'nombre'], ['19 — fukk ak juróom ñeent', 'dix-neuf', 'nombre'], ['20 — ñaar fukk', 'vingt', 'nombre'], ['30 — fanweer', 'trente', 'nombre'], ['40 — ñeent fukk', 'quarante', 'nombre'], ['50 — juróom fukk', 'cinquante', 'nombre'], ['60 — juróom benn fukk', 'soixante', 'nombre'], ['70 — juróom ñaar fukk', 'soixante-dix', 'nombre'], ['80 — juróom ñett fukk', 'quatre-vingts', 'nombre'], ['90 — juróom ñeent fukk', 'quatre-vingt-dix', 'nombre'], ['100 — teeméer', 'cent', 'nombre'], ['200 — ñaari teeméer', 'deux cents', 'nombre'], ['300 — ñetti teeméer', 'trois cents', 'nombre'], ['400 — ñeenti teeméer', 'quatre cents', 'nombre'], ['500 — juróomi teeméer', 'cinq cents', 'nombre'], ['600 — juróom benn(i) teeméer', 'six cents', 'nombre'], ['700 — juróom ñaari teeméer', 'sept cents', 'nombre'], ['800 — juróom ñetti teeméer', 'huit cents', 'nombre'], ['900 — juróom ñeenti teeméer', 'neuf cents', 'nombre'], ['1 000 — junni', 'mille', 'nombre']
    ],
    exerciseGroups: [
      {
        title: 'I. Déplacement de la marque de l’inaccompli — objet direct singulier',
        instruction: 'Remplacer le complément d’objet direct par le pronom singulier et déplacer la marque de l’inaccompli selon le modèle.',
        items: [
          ['Maa ngiy suqi gannaar gi.', 'Maa ngi koy suqi.'],
          ['Yaa ngiy yàq kameraa bi.', 'Yaa ngi koy yàq.'],
          ['Mu ngiy nax xale bi.', 'Mu ngi koy nax.'],
          ['Yeena ngiy xool xaj bi.', 'Yeena ngi koy xool.'],
          ['Mu ngiy ubbi bunt bi.', 'Mu ngi koy ubbi.'],
          ['Maa ngiy lal lal bi.', 'Maa ngi koy lal.'],
          ['Mu ngiy jàng bataaxal bi.', 'Mu ngi koy jàng.'],
          ['Yaa ngiy romb foor bi.', 'Yaa ngi koy romb.'],
          ['Maa ngiy nuyu sa jëkkër.', 'Maa ngi koy nuyu.'],
          ['Yeena ngiy gor garab gi.', 'Yeena ngi koy gor.']
        ]
      },
      {
        title: 'II. Déplacement de la marque de l’inaccompli — objet direct pluriel',
        instruction: 'Remplacer le complément pluriel par leen. Attention : avec un pronom pluriel, on trouve di au lieu de -y.',
        items: [
          ['Maa ngiy suqi gannaar yi.', 'Maa ngi leen di suqi.'],
          ['Yaa ngiy yàq kameraa yi.', 'Yaa ngi leen di yàq.'],
          ['Mu ngiy nax xale yi.', 'Mu ngi leen di nax.'],
          ['Yeena ngiy xool xaj yi.', 'Yeena ngi leen di xool.'],
          ['Mu ngiy ubbi bunt yi.', 'Mu ngi leen di ubbi.'],
          ['Maa ngiy jàng bataaxal yi.', 'Maa ngi leen di jàng.'],
          ['Yaa ngiy nuyu seen jëkkër.', 'Yaa ngi leen di nuyu.'],
          ['Yeena ngiy gor garab yi.', 'Yeena ngi leen di gor.'],
          ['Maa ngiy lal lal yi.', 'Maa ngi leen di lal.'],
          ['Yaa ngiy romb woto yi.', 'Yaa ngi leen di romb.']
        ]
      },
      {
        title: 'III. Deux objets pronominalisés — deux objets singuliers',
        instruction: 'Remplacer les deux compléments par des pronoms objets selon le modèle ; conserver leur ordre.',
        items: [
          ['Maa ngiy wax Musaa xibaar bi.', 'Maa ngi ko koy wax.'],
          ['Mu ngiy laaj Omar caabi ji.', 'Mu ngi ko koy laaj.'],
          ['Maa ngiy sant Omar liggéey bi.', 'Maa ngi ko koy sant.'],
          ['Mu ngiy jàngal yaayam bataaxal bi.', 'Mu ngi ko koy jàngal.'],
          ['Mu ngiy abal Abdu kameraam.', 'Mu ngi ko koy abal.'],
          ['Maa ngiy jottali Omar xorom si.', 'Maa ngi ko koy jottali.'],
          ['Yaa ngiy jox jaaykat bi xaalisam.', 'Yaa ngi ko koy jox.'],
          ['Maa ngiy nettali Pierre film bi.', 'Maa ngi ko koy nettali.'],
          ['Mu ngiy jox gannaar gi dugub ji.', 'Mu ngi ko koy jox.'],
          ['Yeena ngiy ràbbal Pierre njoowaan.', 'Yeena ngi ko koy ràbbal.']
        ]
      },
      {
        title: 'IV. Deux objets pronominalisés — un objet pluriel et un singulier',
        instruction: 'Lorsque deux pronoms objets se suivent, le pronom pluriel vient toujours en tête. Le manuel indique que « je les lui donne » et « je le leur donne » ne peuvent donc pas être distingués par l’ordre seul.',
        items: [
          ['Maa ngiy wax Musaa xibaar yi.', 'Maa ngi leen koy wax.'],
          ['Mu ngiy laaj xale yi caabi ji.', 'Mu ngi leen koy laaj.'],
          ['Maa ngiy jaay Omar téere yi.', 'Maa ngi leen koy jaay.'],
          ['Mu ngiy jàngal ay waajuram bataaxal bi.', 'Mu ngi leen koy jàngal.'],
          ['Mu ngiy abal Abdu téere yi.', 'Mu ngi leen koy abal.'],
          ['Maa ngiy jox xale yi mango bi.', 'Maa ngi leen koy jox.'],
          ['Yaa ngiy fóotal Astu ak Faatu darab bi.', 'Yaa ngi leen koy fóotal.'],
          ['Maa ngiy nettali Pierre film yi.', 'Maa ngi leen koy nettali.'],
          ['Mu ngiy jox gannaar yi cox mi.', 'Mu ngi leen koy jox.'],
          ['Yeena ngiy ràbbal Pierre njoowaan yi.', 'Yeena ngi leen koy ràbbal.']
        ]
      },
      {
        title: 'V. Déplacement de la marque de l’inaccompli sur le pronom complément de lieu',
        instruction: 'Déplacer la marque de l’inaccompli sur le pronom de lieu fay selon le modèle.',
        items: [
          ['Mu ngiy dem kër ga.', 'Mu ngi fay dem.'],
          ['Mu ngiy koy dugal ci gaaras bi.', 'Mu ngi ko fay dugal.'],
          ['« Express » a ngiy jaar Dakar dibeer.', 'Mu ngi fiy jaar dibeer.'],
          ['Dafay jaay yoxos ca ja ba.', 'Dafa fay jaay yoxos.'],
          ['Damay dajeek moom iniversite.', 'Dama fay dajeek moom.'],
          ['Mu ngay dem ca wàll wale.', 'Mu nga fay dem.'],
          ['Omar a ngiy seeti ca mbedd ma.', 'Omar a ngi fay seeti.'],
          ['Musaa ngay fanaani ca jabaram.', 'Mu nga fay fanaani.'],
          ['Maa ngiy jëmbët garab gi ci ëtt bi.', 'Maa ngi ko fiy jëmbët.'],
          ['Maa ngiy dem kër Omar.', 'Maa ngi fay dem.']
        ]
      },
      {
        title: 'VI. Une action met fin à une précédente : verbe + ba + verbe',
        instruction: 'Transformer selon le modèle : l’action finale indique que l’action précédente est terminée.',
        items: [
          ['Omar lekk na / noppi na.', 'Omar lekk na ba noppi.'],
          ['Bookar jàngi na / wàcc na.', 'Bookar jàngi na ba wàcc.'],
          ['Xaar naa leen / sonn naa.', 'Xaar naa leen ba sonn.'],
          ['Sangu nga / pare nga.', 'Sangu nga ba pare.'],
          ['Dipité yi dajé nañu / sotal nañu.', 'Dipité yi dajé nañu ba sotal.'],
          ['Persida wax na / toog na.', 'Persida wax na ba toog.'],
          ['Waxale nga / fey nga.', 'Waxale nga ba fey.'],
          ['Jaay naa ko / wis naa ko.', 'Jaay naa ko ba wis ko.'],
          ['Jënd ngeen piis bi / ñawlu ngeen ko.', 'Jënd ngeen piis bi ba ñawlu ko.'],
          ['Jàng naa saar bi / mokkal naa ko.', 'Jàng naa saar bi ba mokkal ko.']
        ]
      }
    ],
    notes: [
      'Le tableau des nombres du manuel est conservé jusqu’à 1 000, avec les formes intermédiaires indiquées.',
      'Les exemples de pronoms objets suivent la règle donnée par le manuel : le pronom pluriel précède le singulier lorsque deux pronoms sont enchaînés.',
      'La série sur le pronom locatif fay est conservée à part des cinq autres séries.',
      'Certaines graphies sont difficiles à lire sur le scan ; les formes ont été reprises au plus près et seront signalées à la relecture plutôt que corrigées silencieusement.'
    ]
  },
  {
    id: 'wo-les-5',
    level: 'A0',
    title: 'En route pour le parc du Djoudj',
    subtitle: 'Makka — Pierre Dumas, le berger et les invités',
    sourcePages: '66–74',
    dialogue: [
      ['Pierre Dumas', 'Salaamaalekum !', 'Bonjour !'],
      ['Le berger', 'Maalekum salaam !', 'Bonjour !'],
      ['Pierre Dumas', 'Fii, fan la ?', 'Ici, c’est où ?'],
      ['Le berger', 'Fii, Makka la !', 'Ici, c’est Makka !'],
      ['Pierre Dumas', 'Pàkku Juuj sore na fi ?', 'Le parc du Djoudj, c’est loin d’ici ?'],
      ['Le berger', 'Déédéet !', 'Non !'],
      ['Pierre Dumas', 'Ana yoon wi ?', 'Par où est-ce ?'],
      ['Le berger', 'Séen nga teen bale ?', 'Tu vois le puits là-bas ?'],
      ['Pierre Dumas', 'Waaw ! teen bale ca suma kanam ?', 'Oui ! Le puits devant moi là-bas ?'],
      ['Le berger', 'Foofa ngay jàdd, tállal ba àgg ca pàkk ba.', 'Tu tournes là-bas et tu continues jusqu’au parc.'],
      ['Pierre Dumas', 'Jërëjëf !', 'Merci !'],
      ['Le berger', 'Lii, lan la ?', 'Qu’est-ce que c’est que ça ?'],
      ['Pierre Dumas', 'Lii, kamera la. Picc yi la suma baay di portale.', 'C’est une caméra ; mon père veut filmer les oiseaux.'],
      ['Le berger', 'Ndax bëgg ngeen « guide » ?', 'Est-ce que vous avez besoin d’un guide ?'],
      ['Pierre Dumas', 'Woto bi fees na.', 'Merci ! L’auto est pleine.'],
      ['Le berger', 'Baax na ; foofa am na ay tablo ci yoon yi.', 'C’est bon ! Là-bas vous trouverez des panneaux indicateurs sur la route.']
    ],
    grammar: [
      ['L’article indéfini pluriel ay', 'ay tablo ; ay gan', 'Ay est l’article indéfini pluriel, valable pour toutes les classes nominales.'],
      ['Le déterminant benn', 'benn nit', 'Benn se construit à partir des dix indices de classes nominales. Le manuel renvoie au tableau des déterminants pour ses formes selon la classe.'],
      ['Les interrogatifs fii / fan et lii / lan', 'Fii, fan la ? / Lii, lan la ?', 'Fii signifie « ici » et fan demande « où ? ». Lii signifie « ceci » et lan demande « quoi ? ». Comme l’indique l’indice k- pour les pronoms humains, l’indice f- forme les adverbes de lieu et l’indice l- les pronoms renvoyant à des objets non nommés.'],
      ['Les déterminants : trois paramètres', 'classe + distance + position', 'Tout objet est déterminé par trois éléments : l’indice de classe (dix classes nominales : huit au singulier, deux au pluriel, auxquels s’ajoutent f- pour le lieu et n- pour la manière), la distance qui sépare le locuteur de l’interlocuteur, et la position de l’objet par rapport au locuteur et à l’interlocuteur.'],
      ['Substituts de noms de lieu et de manière', 'fi / fa ; fii ; fale ; foofu ; foofale ; fan', 'Pour le lieu : formes simples fi/fa, démonstratifs fii, fale, foofu, foofale, interrogatif fan. Pour la manière : ni/na, nii, nale, noon(u), noonale, interrogatif nan.'],
      ['Déterminants de proximité et d’éloignement', 'bii / bale ; boobu / boobale', 'Le tableau donne, pour chaque classe nominale, les formes simples, les démonstratifs proches (indice 1) et éloignés (indice 2), ainsi que les interrogatifs. Les formes sont reproduites dans le tableau de référence ci-dessous.'],
      ['Déterminants « tout », « un » et « autre »', 'bépp ; benn ; beneen', 'Ces déterminants se construisent aussi à partir des dix indices de classes. Dans l’usage urbain contemporain, le manuel signale notamment bépp (« tout »), benn (« un »), beneen (« autre »), bépp nit (« tout homme ») et benn nit (« une personne »).'],
      ['Substituts de noms', 'lépp ; beneen ; keneen ; fenn ; kenn', 'lépp = tout (totalité) ; beneen / yeneen = un autre / d’autres (non humain) ; keneen / ñeneen = un autre / d’autres (humain) ; fépp = partout ; feneen = ailleurs ; fenn = quelque part (ou « nulle part » avec un verbe négatif) ; neen = d’une autre manière ; kenn = quelqu’un (ou « personne » avec un verbe négatif) ; benn = un (chose ou personne) ; ñépp = tous (personnes).'],
      ['Les formes en -na avec les verbes d’état', 'Sore na ; fees na ; baax na', 'Avec les verbes d’état, les formes en -na correspondent à un présent intemporel : sore na (« c’est loin »), fees na (« c’est plein »), baax na (« c’est bien »).']
    ],
    vocabulary: [
      ['sàmm', 'veiller sur, garder', 'verbe'], ['wër', 'faire le tour, visiter', 'verbe'], ['taxaw', 's’arrêter, être arrêté, être debout', 'verbe'], ['laj', 'demander', 'verbe'], ['sore', 'être loin', 'verbe'], ['séen', 'apercevoir', 'verbe'], ['jàdd', 'tourner, changer de direction', 'verbe'], ['tállal', 'continuer, aller droit', 'verbe'], ['portale', 'photographier, filmer', 'verbe'], ['bëgg', 'vouloir', 'verbe'], ['fees', 'être plein, complet', 'verbe'],
      ['sàmm (b)', 'berger', 'nom'], ['bunt (b)', 'porte, entrée', 'nom'], ['yoon (w)', 'chemin, route, fois', 'nom'], ['ndaje (j)', 'réunion, rencontre', 'nom'], ['teen (b)', 'puits', 'nom'], ['kanam (g)', 'visage', 'nom'], ['ci kanam', 'devant', 'expression'], ['picc (m)', 'oiseau', 'nom'], ['kamera (b)', 'caméra', 'nom'], ['woto (b)', 'auto', 'nom'], ['tablo (b)', 'panneau indicateur, tableau', 'nom'], ['pàkk (b)', 'parc', 'nom'],
      ['jërëjëf', 'merci !', 'autre'], ['jëge', 'être proche', 'mot supplémentaire'], ['gannaw (g)', 'dos, derrière', 'mot supplémentaire'], ['ëtt (b)', 'cour', 'mot supplémentaire'], ['palanteer (b)', 'fenêtre', 'mot supplémentaire'], ['bir (b)', 'ventre', 'mot supplémentaire'], ['ci gannaw', 'derrière', 'expression'], ['ci ndeyjoor', 'à droite', 'expression'], ['ci càmmoñ', 'à gauche', 'expression'], ['ci biir', 'à l’intérieur', 'expression'], ['ci biti', 'dehors', 'expression'], ['ci wet', 'à côté', 'expression'], ['ci digg bi', 'au milieu', 'expression'], ['ci diggante', 'entre', 'expression']
    ],
    determinerTable: [
      ['b', 'bi', 'ba', 'bii', 'bale', 'boobu', 'boobale', 'ban'],
      ['l', 'li', 'la', 'lii', 'lale', 'loolu', 'loola(le)', 'lan'],
      ['k', 'ki', 'ka', 'kii', 'kale', 'kooku', 'koola(le)', 'kan'],
      ['w', 'wi', 'wa', 'wii', 'wale', 'woowu', 'woowa(le)', 'wan'],
      ['m', 'mi', 'ma', 'mii', 'male', 'moomu', 'mooma(le)', 'man'],
      ['s', 'si', 'sa', 'sii', 'sale', 'soosu', 'soosa(le)', 'san'],
      ['j', 'ji', 'ja', 'jii', 'jale', 'jooju', 'jooja(le)', 'jan'],
      ['g', 'gi', 'ga', 'gii', 'gale', 'goog(u)', 'googa(le)', 'gan'],
      ['y', 'yi', 'ya', 'yii', 'yale', 'yooyu', 'yooyale', 'yan'],
      ['ñ', 'ñi', 'ña', 'ñii', 'ñale', 'ñooyu', 'ñooñu', 'ñan']
    ],
    placeMannerTable: [
      ['Lieu', 'fi / fa', 'fii', 'fale', 'foofu', 'foofale', 'fan'],
      ['Manière', 'ni / na', 'nii', 'nale', 'noonu', 'noonale', 'nan']
    ],
    exerciseGroups: [
      {
        title: 'I. Questions sur l’identité (kan) et la qualité (lan)',
        instruction: 'Le manuel distingue les questions sur l’identité (kan) et sur la qualité (lan). Pour une réponse de qualité, la réponse ne comporte pas d’article.',
        items: [
          ['Kii, kan la ? (jàngalekat bi)', 'Jàngalekat bi la.'],
          ['Kii, lan la ? (wuude)', 'Wuude la.'],
          ['Lii, lan la ? (kameraa)', 'Kameraa la.'],
          ['Kii, lan la ? (cuubkat)', 'Cuubkat la.'],
          ['Kii, lan la ? (Tubaab)', 'Tubaab la.'],
          ['Fii, fan la ? (Ndar)', 'Ndar la.'],
          ['Lii, lan la ? (batik)', 'Batik la.'],
          ['Kii, kan la ? (suma jabar)', 'Suma jabar la.'],
          ['Kii, kan la ? (Omar Gise)', 'Omar Gise la.'],
          ['Fii, fan la ? (marse Sandaga)', 'Marse Sandaga la.'],
          ['Lii, lan la ? (géjj)', 'Géjj la.'],
          ['Kii, kan la ? (ganu Omar)', 'Ganu Omar la.']
        ]
      },
      {
        title: 'II. Transformer les questions sur l’identité, la qualité et le lieu',
        instruction: 'Reprendre les noms et expressions du manuel et choisir la question adaptée : kan, lan ou fan.',
        items: [
          ['turist', 'Kii, kan la ?'],
          ['Sumbé-Juuf', 'Fii, fan la ?'],
          ['Soumbé-Dioune', 'Fii, fan la ?'],
          ['suma xarit (mon ami)', 'Kii, kan la ?'],
          ['yoxos (huîtres)', 'Lii, lan la ?'],
          ['baykat (cultivateur)', 'Kii, kan la ?'],
          ['Sófi (Sophie)', 'Kii, kan la ?'],
          ['kër Abdu Juuf (la maison d’Abdou Diouf)', 'Fii, fan la ?'],
          ['suma caabi woto (la clé de ma voiture)', 'Lii, lan la ?'],
          ['sofooru taksi (chauffeur de taxi)', 'Kii, kan la ?'],
          ['marse Tilléen (le marché Tillène)', 'Fii, fan la ?'],
          ['sippax (crevette)', 'Lii, lan la ?']
        ]
      },
      {
        title: 'III. Le pronom de rappel',
        instruction: 'Répondre en reprenant le nom par le pronom démonstratif approprié, selon les modèles du manuel.',
        items: [
          ['Ki fi añe démb, kan la ? (suma xarit)', 'Kooku, suma xarit la.'],
          ['Fi ngeen nekk, fan la ? (ekool)', 'Foofu, ekool la.'],
          ['Ki ma tascel, kan la ? (suma coro)', 'Kooku, suma coro la.'],
          ['Fa ñu nekk, fan la ? (isin)', 'Foofa, isin la.'],
          ['Li mu jàpp, lan la ? (jaan)', 'Loolu, jaan la.'],
          ['La ñuy sànni, lan la ? (mbalit)', 'Loolu, mbalit la.'],
          ['Ka mu wooyi, kan la ? (tantaam)', 'Kooka, tantaam la.'],
          ['Ñi ngeen di nuyu, ñan lañu ? (sunuy xarit)', 'Ñooñu, sunuy xarit lañu.'],
          ['Bi nga jënd, lan la ? (Renault)', 'Boobu, Renault la.'],
          ['Ba nga jaay, lan la ? (Citroën)', 'Booba, Citroën la.'],
          ['Yi ma gis fii, lan lañu ? (kanaara-kër)', 'Yooyu, kanaara-kër lañu.'],
          ['Yi ma gis pàkku Juuj, lan lañu ? (kanaara-àll)', 'Yooyu, kanaara-àll lañu.']
        ]
      }
    ],
    notes: [
      'Le tableau des déterminants reprend les dix classes nominales, les formes simples, les démonstratifs proches et éloignés et les interrogatifs. Les indices 1 et 2 du manuel signifient respectivement proche et éloigné.',
      'Le manuel ajoute les indices f- (lieu) et n- (manière), ainsi que les formes démonstratives et interrogatives correspondantes.',
      'Les pronoms de rappel renvoient à des personnes, des lieux, des objets et des animaux. Les deux exemples finaux distinguent les canards domestiques des canards sauvages.',
      'Les tableaux de classes et les séries d’exercices sont maintenus séparément ; les formes difficiles à lire restent à contrôler lors de la relecture.'
    ]
  },
];
