const translation = (prompt, solution) => ({direction:'tr-fr',prompt,solution});
const completion = (prompt, translation, solution) => ({direction:'fr-tr',prompt,translation,solution});
const note = (number,text) => ({number,text});
export const turkishSupplementaryLessons = [
 {
  id:'tr-les-1',sourceLessonNumber:1,level:'A0',sourceTitle:'İki genç',sourceTitleRefs:[1,2],title:'Deux jeunes gens *(Deux jeunes)*',subtitle:'',
  sourcePages:{dialogue:[1,2,3,4],grammar:[1,2],exercises:[3,4]},
  dialogue:[
   ['','Mehmet iyi bir genç. O öğrenci.','mehmet iyi bir guentch. o eure:ndji','Mehmet est un bon garçon. Il [est] étudiant. *(Mehmet bon un jeune. Lui étudiant)*'],
   ['','Ayşe güzel bir kız. O da öğrenci.','aïché guzel bir kız. o da eure:ndji','Ayşe [est] une jolie fille *(jolie une fille)*. Elle aussi [est] étudiante.'],
   ['','Onlar öğrenci.','onlar eure:ndji','Ils *(Eux)* [sont] étudiants.'],
   ['','Bu öğrenciler zeki ve çalışkan.','bou eure:ndjiler zéki vé tchalichkan','Ces étudiants *(étudiant/s-les)* [sont] intelligents et travailleurs.'],
   ['','Bu iki genç için, dersler çok önemli.','bou iki guentch itchin dersler tchok eunemli','Pour ces deux jeunes gens, les cours [sont] très importants. *(Ces deux jeunes pour leçons-les très importantes)*'],
   ['','Bu gençler için, hayat da çok güzel!','bou guentchler itchin hayat da tchok guzel','Pour ces jeunes, la vie [est] très belle aussi ! *(Ces jeunes-les pour vie aussi très belle)*']
  ],
  sourceRefs:[[3,4,5],[],[6,7],[8,9],[10],[]],
  sourceInlineRefs:[[['bir',[3]],['O',[4]],['öğrenci',[5]]],[],[['öğrenci',[6,7]]],[['Bu',[8]],['öğrenciler',[9]]],[['dersler',[10]]],[]],
  sourceNotes:[
   note(1,'genç signifie jeune : ce mot est à la fois adjectif et nom. Suivant le contexte, il peut se traduire par jeune homme, jeune fille ou, au pluriel, par jeunes gens.'),
   note(2,'iki genç se traduit par deux jeunes gens : le mot genç représente ici un pluriel, mais n’en porte pas la marque, car après un nombre, le nom reste toujours au singulier.'),
   note(3,'bir, un, une, est à la fois nombre et article indéfini, comme en français. Attention, si le nom est accompagné d’un adjectif, bir se place entre l’adjectif et le nom. İyi bir genç, un bon jeune [homme], güzel bir kız, une jolie fille (phrase 2).'),
   note(4,'o est le pronom personnel sujet qui signifie il, elle, lui. O öğrenci peut signifier soit Il [est] étudiant, soit Lui, il [est] étudiant. O Mehmet, Lui, [c’est] Mehmet.'),
   note(5,'öğrenci veut dire élève ou étudiant. De même que genç peut désigner un jeune homme ou une jeune fille, öğrenci signifie étudiant ou étudiante (phrase 2). En turc, les adjectifs et les noms n’ont pas de masculin ni de féminin.'),
   note(6,'Onlar öğrenci. Ils [sont] étudiants. Öğrenci désigne ici une catégorie de personnes, il a un sens indéterminé ; dans ce cas, en turc, le mot reste au singulier. Nous y reviendrons.'),
   note(7,'Vous remarquez d’autre part que dans ces trois premières phrases — de même que dans les suivantes —, le verbe être n’est pas exprimé. Au présent, on l’emploie rarement aux troisièmes personnes du singulier et du pluriel. Surtout dans le langage parlé.'),
   note(8,'bu signifie ce, cet, cette, ces ; il ne s’accorde ni en genre ni en nombre avec le nom qu’il accompagne. Bu öğrenciler peut signifier ces étudiants ou ces étudiantes. Öğrenciler, vous l’aurez noté, est le pluriel de öğrenci.'),
   note(9,'öğrenci-ler, les étudiants ; ders-ler, les leçons (phrase 5) : -ler est la marque du pluriel et s’ajoute à un mot qui désigne, le plus souvent, des objets ou personnes déterminés. C’est pourquoi nous le transcrirons dans notre traduction littérale par « les », même si cela n’en est pas un équivalent exact.'),
   note(10,'Ders signifie leçon et cours.')
  ],
  exercises:[
   translation('İyi bir ders.','Une bonne leçon.'),
   translation('İki güzel kız.','Deux belles filles.'),
   translation('Mehmet çok zeki.','Mehmet est très intelligent.'),
   translation('Bu gençler çalışkan.','Ces jeunes sont travailleurs.'),
   translation('Ayşe için, bu ders çok önemli.','Pour Ayşe, ce cours est très important.'),
   translation('Öğrenciler için, hayat güzel.','Pour les étudiants, la vie est belle.'),
   completion('..... bir kız.','Une jolie fille.','Güzel bir kız.'),
   completion('İki ........','Deux étudiants.','İki öğrenci.'),
   completion('....... ... önemli.','Les leçons sont très importantes.','Dersler çok önemli.'),
   completion('Mehmet, ... ... genç.','Mehmet est un bon garçon.','Mehmet, iyi bir genç.')
  ]
 },
 {
  id:'tr-les-2',sourceLessonNumber:2,level:'A0',sourceTitle:'Denize gidelim!',sourceTitleRefs:[1],title:'Allons à la mer ! *(Mer-à allons)*',subtitle:'',
  sourcePages:{dialogue:[5,6,7,8],grammar:[5,6,7,8],exercises:[7,8,9,10]},
  dialogue:[
   ['','Merhaba Mehmet. Nasılsın?','merhaba mehmet. nasılsın','Salut, Mehmet. Comment vas-tu *(Comment-tu-es)* ?'],
   ['','Çok iyiyim. Teşekkür ederim. Sen nasılsın?','tchok iyiyim. techékkur éderim. sen nasılsın','Très bien. Merci. Et toi ? *(Très bien-je-suis. Merci je-fais. Toi comment-tu-es)*'],
   ['','Ben de iyiyim. Ne var ne yok?','ben dé iyiyim. né var né yok','Moi aussi, je vais bien. Quoi de neuf ? *(Moi aussi bien-je-suis. Quoi il-y-a quoi il-n’y-a-pas)*'],
   ['','Bugün hava çok güzel, değil mi?','bougun hava tchok guzel de:il mi','Aujourd’hui, il fait très beau, n’est-ce pas ? *(Ce-jour temps très beau ne-pas-[il-est] mi)*'],
   ['','Evet, çok güzel.','évet tchok guzel','Oui, très beau.'],
   ['','Denize gitmek istiyorum. Hadi beraber gidelim.','dénizé guitmek istiyorum. hadi béraber guidélim','Je veux aller à la mer. Allez, allons-y ensemble ! *(Mer-à aller je-veux. Allez ! ensemble allons)*'],
   ['','Hayır mümkün değil. Ben ders çalışmak istiyorum.','hayır mumkun de:il. ben ders tchalichmak istiyorum','Non, ce n’est pas possible. Je veux étudier mes leçons. *(Non possible ne-pas-[il-est]. Moi leçon travailler je-veux)*'],
   ['','Peki, iyi günler.','péki iyi gunler','Alors, au revoir ! *(Bien bons jours)*'],
   ['','Güle güle.','gulé gulé','Au revoir ! *(En-riant en-riant [pars!])*']
  ],
  sourceRefs:[[2,3],[4,5,6],[7],[8,9],[],[10],[11],[12],[13]],
  sourceInlineRefs:[[['Merhaba',[2]],['Nasılsın',[3]]],[['iyiyim',[4]],['ederim',[5]],['nasılsın',[6]]],[['de',[7]]],[['güzel',[8]],['mi',[9]]],[],[['istiyorum',[10]]],[['çalışmak',[11]]],[['Peki',[12]]],[['güle',[13]]]],
  sourceNotes:[
   note(1,'Deniz-e gidelim, allons à la mer : le -e indique la direction, le mouvement vers un lieu ou quelqu’un, et s’ajoute au mot deniz. On dit que deniz est au cas absolu, c’est-à-dire sans suffixe, le cas du sujet ; et lorsqu’on lui adjoint -e, il est au directif. Gidelim, Allons ! ; retenez pour l’instant cette forme telle quelle. C’est l’impératif du verbe gitmek, aller, qui apparaît dans la phrase 6.'),
   note(2,'merhaba signifie salut ou bonjour, mais c’est une salutation noble, qui ne s’emploie pas seulement entre camarades comme « Salut ! » en français.'),
   note(3,'nasıl-sın veut dire littéralement « comment-tu-es », c’est-à-dire comment vas-tu ; -sın est le suffixe qui signifie tu es. Le pronom est inclus dans le verbe.'),
   note(4,'Çok iyi-y-im, littéralement « très bien-je-suis », c’est-à-dire je vais très bien. İyi a les deux sens de bon et bien. -im est le suffixe de la 1ʳᵉ personne du verbe être : je suis. On intercale un y entre iyi et im parce que l’adjectif se termine par une voyelle. Si au contraire, l’adjectif se termine par une consonne, on ajoute directement le suffixe -im : güzel-im, je suis beau/belle.'),
   note(5,'Teşekkür ederim, littéralement « merci je-fais », d’où je remercie, ou simplement merci. Retenez globalement cette formule.'),
   note(6,'Sen nasıl-sın?, Toi, comment vas-tu ? Comme vous le constatez, on emploie les pronoms pour mettre l’accent sur la personne du verbe, mais non pas pour la préciser, puisqu’elle est déjà contenue dans la forme (voir note 3). En revanche, comme le suffixe du verbe être n’apparaît généralement pas à la 3ᵉ personne, il est plus clair dans ce cas d’utiliser le pronom : o öğrenci, lui, il est étudiant et onlar öğrenci, eux, ils sont étudiants (leçon 1).'),
   note(7,'La particule de est une variante de da, qui signifie aussi, et. Vous l’avez rencontrée dans la leçon précédente : O da öğrenci, Elle aussi est étudiante. Nous verrons un peu plus loin comment choisir l’une ou l’autre forme.'),
   note(8,'hava çok güzel, le temps est très beau ou il fait très beau. Ici encore, le verbe être est sous-entendu (voir leçon 1, note 7).'),
   note(9,'değil mi? signifie N’est-ce pas ? Littéralement, değil veut dire « ne-pas », et le verbe être à la 3ᵉ personne du singulier est sous-entendu. La particule mi indique l’interrogation. Comme elle n’a pas d’équivalent en français, nous l’indiquerons telle quelle, en caractères gras dans la traduction littérale.'),
   note(10,'istiyorum, je veux : retenez tel quel ce verbe, mais sachez que, là encore, la personne est indiquée dans la terminaison. Si vous disiez Ben istiyorum, cela voudrait dire Moi, je veux.'),
   note(11,'ders çalışmak, littéralement « leçon travailler », signifie étudier ses leçons/cours, ou tout simplement étudier.'),
   note(12,'peki veut dire à la fois bon, bien, d’accord, eh bien, alors.'),
   note(13,'güle güle est la réponse à l’adieu que vous adresse quelqu’un : vous lui dites « en-riant en-riant » et vous sous-entendez pars ou partez. Cette formule, très courante et pleine de charme, a donc le sens de partez dans la joie et il n’en existe pas d’équivalent en français. On la traduira très platement par Au revoir !')
  ],
  exercises:[
   translation('Nasılsın? Ne var ne yok?','Comment vas-tu ? Quoi de neuf ?'),
   translation('Teşekkür ederim.','Merci.'),
   translation('Hava güzel değil.','Il ne fait pas beau.'),
   translation('Beraber denize gidelim.','Allons ensemble à la mer.'),
   translation('Derse gitmek istiyorum.','Je veux aller au cours.'),
   translation('Bugün ders çalışmak mümkün değil.','Aujourd’hui, il n’est pas possible d’étudier ses leçons.'),
   completion('........ ?','Comment vas-tu ?','Nasılsın?'),
   completion('...... gidelim!','Allons à la mer !','Denize gidelim!'),
   completion('Çok .......','Je vais très bien.','Çok iyiyim.'),
   completion('........ ederim.','Merci.','Teşekkür ederim.'),
   completion('Ne ... .. ... ?','Quoi de neuf ?','Ne var ne yok?'),
   completion('Mümkün .....','Ce n’est pas possible.','Mümkün değil.'),
   completion('İyi ...... – Güle ....','Au revoir. – Au revoir.','İyi günler. – Güle güle.')
  ]
 }
,
 {
  id:'tr-les-3',sourceLessonNumber:3,level:'A0',sourceTitle:'İstanbul’da',sourceTitleRefs:[1],title:'À Istanbul *(Istanbul-dans)*',subtitle:'',
  sourcePages:{dialogue:[11,12,13,14],grammar:[11,12,13,14],exercises:[15,16]},
  dialogue:[
   ['','Affedersiniz, beyefendi. Buralarda iyi bir otel var mı?','affédersiniz beyéfendi. bouralarda iyi bir otel var mı','Pardon, Monsieur. Dans les environs, y a-t-il un bon hôtel ? *(Vous-pardonnez Monsieur. Ici-les-dans bon un hôtel il-y-a mı)*'],
   ['','Hayır, hiç yok.','hayır hitch yok','Non, aucun. *(Non aucun il-n’y-a-pas)*'],
   ['','Nerede var?','nérédé var','Où y en a-t-il ? *(Où-dans il-y-a)*'],
   ['','Taksim’de.','taksimdé','À Taksim. *(Taksim-dans)*'],
   ['','Taksim uzak mı?','taksim ouzak mı','C’est loin, Taksim ? *(Taksim loin mı)*'],
   ['','Çok uzak değil. Ama otobüsle gitmek lazım.','tchok ouzak de:il. ama otobuslé guitmek lazım','Ce n’est pas très loin. Mais il faut y aller en autobus. *(Très loin ne-pas-[il-est]. Mais autobus-avec aller nécessaire)*'],
   ['','Ben taksiyle gitmek istiyorum. Çok yorgunum.','ben taksiïlé guitmek istiyorum. tchok yorgounoum','Moi, je veux y aller en taxi. Je suis très fatigué. *(Moi taxi-avec aller je-veux. Très fatigué-je-suis)*'],
   ['','Fakat, şu anda taksi yok. Şimdi otobüs geliyor.','fakat chou anda taksi yok. chimdi otobus guéliyor','Mais, en ce moment, il n’y a pas de taxi. Voilà l’autobus qui arrive. *(Mais ce moment-dans taxi il-n’y-a-pas. Maintenant autobus vient)*'],
   ['','Bu otobüs Taksim’e kadar gidiyor.','bou otobus taksimé kadar guidiyor','Cet autobus va jusqu’à Taksim. *(Cet autobus Taksim-à jusque va)*'],
   ['','Çok naziksiniz. Teşekkür ederim. İyi günler.','tchok naziksiniz. téchékkur édérim. iyi gunler','Vous êtes très aimable. Je vous remercie. Au revoir. *(Très aimable-vous-êtes. Merci je-fais. Bons jours-les)*']
  ],
  sourceRefs:[[2,3,4],[],[],[],[5],[6],[7,8],[9,10],[11],[12]],
  sourceInlineRefs:[[['Affedersiniz',[2]],['beyefendi',[3]],['Buralarda',[4]]],[],[],[],[['mı',[5]]],[['otobüsle',[6]]],[['taksiyle',[7]],['yorgunum',[8]]],[['şu anda',[9]],['geliyor',[10]]],[['kadar',[11]]],[['naziksiniz',[12]]]],
  sourceNotes:[
   note(1,'İstanbul’da, à Istanbul : -da est le suffixe qui indique la localisation d’un objet ou d’une personne ; ce cas s’appelle le locatif. Lorsqu’il est suffixé à un nom propre, il en est séparé par une apostrophe.'),
   note(2,'affedersiniz correspond en français à pardonnez-moi, excusez-moi ou, tout simplement, pardon. Retenez cette expression sans chercher à l’analyser pour l’instant.'),
   note(3,'beyefendi, formule polie pour s’adresser à un monsieur.'),
   note(4,'bura-lar-da, littéralement « ici-les-dans », c’est-à-dire dans les environs ; -lar est la marque du pluriel, comme -ler, dans les mots ders-ler, öğrenci-ler (leçon 1, note 9). Un certain nombre de suffixes, comme ceux du pluriel et du locatif, ont deux formes, l’une avec la voyelle e, l’autre avec a. Ils suivent une règle dite d’harmonie vocalique, que nous appellerons « simple », et qui est la suivante : lorsque la dernière syllabe du mot contient e, i, ö ou ü, le suffixe utilisé comportera la voyelle e ; quand les voyelles sont a, ı, o, u, la voyelle du suffixe est a. Par exemple, le pluriel de otel sera otel-ler, de taksi, taksi-ler et celui de kız, kız-lar. De même, le locatif varie en -da et -de ; vous en avez ici un exemple dans nere-de et Taksim’de aux phrases 3 et 4.'),
   note(5,'La particule mı marque l’interrogation. Elle se place après le mot sur lequel elle porte, nom, adjectif, adverbe, verbe, etc. et suit également une règle d’harmonie vocalique. Pour l’instant, retenez simplement qu’on emploie mi après un mot qui comporte un i — comme değil mi? (leçon 2, phrase 4) — et mı après un a, comme ici var mı? (phrase 1) et uzak mı? (phrase 5).'),
   note(6,'otobüs-le, avec l’autobus ou en autobus : la préposition ile, qui signifie avec, se lie au mot et devient -le, ou -y-le avec un y de liaison si le mot se termine par une voyelle : taksi-y-le, (litt. « taxi-avec »), soit en taxi (phrase 7). Ce suffixe varie suivant la règle énoncée à la note 4. Nous le verrons un peu plus loin.'),
   note(7,'À côté de l’autobus et du taxi, la Turquie offre un moyen de transport urbain original et pratique, le dolmuş (litt. « rempli »), sorte de taxi collectif qui ne part que lorsqu’il est plein.'),
   note(8,'yorgun-um, je suis fatigué : -um est une variante de -im, suffixe du verbe être à la 1ʳᵉ personne du singulier, comme dans iyi-y-im, je suis bien (leçon 2, note 4). Ce suffixe, comme la particule interrogative mı, suit une règle d’harmonie vocalique un peu plus complexe que celle énoncée à la note 4. Pour l’instant, rappelez-vous que -im vient après i et -um après u.'),
   note(9,'şu an-da, en ce moment ; şu est un autre démonstratif qui désigne quelque chose de plus lointain que bu. Mais dans cette expression, on emploie usuellement şu. Pour le suffixe -da, voir la note 4.'),
   note(10,'geliyor, il vient : voici le présent, à la 3ᵉ personne du singulier. Gel-iyor, du verbe gel-mek, venir et gid-iyor (phrase 9), du verbe gitmek, aller.'),
   note(11,'Taksim’e kadar, jusqu’à Taksim. Kadar se place après le nom, qui est alors au directif (sur ce cas, voir la note 1 de la leçon 2). Kadar, comme için, pour, sont des prépositions en français, mais on les appellera postpositions en turc, puisqu’elles suivent le nom qu’elles introduisent : deniz-e kadar, jusqu’à la mer ; Mehmet için, pour Mehmet.'),
   note(12,'nazik-siniz, vous êtes aimable : -siniz est le suffixe du verbe être. Il se place après un mot dont la dernière syllabe comporte un i, de même que -sın venait après ı, dans nasıl-sın (leçon 2, note 3).')
  ],
  exercises:[
   translation('Bu otobüs Taksim’e gidiyor.','Cet autobus va à Taksim.'),
   translation('Taksim çok uzak.','Taksim est très loin.'),
   translation('Bu otel iyi değil.','Cet hôtel n’est pas bien.'),
   translation('Otele gitmek lazım.','Il faut aller à l’hôtel.'),
   translation('Otobüs var mı? – Şu anda yok.','Y a-t-il des autobus ? – En ce moment, il n’y [en] a pas.'),
   translation('Mehmet taksiyle derse gidiyor.','Mehmet va au cours en taxi.'),
   translation('Ben Taksim’e kadar gitmek istiyorum.','Moi, je veux aller jusqu’à Taksim.'),
   completion('............, beyefendi.','Pardon, Monsieur.','Affedersiniz, beyefendi.'),
   completion('Otel ...... ... ?','Où y a-t-il des hôtels ?','Otel nerede var?'),
   completion('Taksim .... .. ?','Taksim, c’est loin ?','Taksim uzak mı?'),
   completion('Otobüs .. gitmek .....','Il faut y aller avec l’autobus.','Otobüsle gitmek lazım.'),
   completion('Şu ...., taksi ...','En ce moment, il n’y a pas de taxi.','Şu anda, taksi yok.'),
   completion('Çok ..........','Vous êtes très aimable.','Çok naziksiniz.')
  ]
 }
,
 {
  id:'tr-les-4',sourceLessonNumber:4,level:'A0',sourceTitle:'Trende meraklı bir yolcu',title:'Dans le train, un voyageur curieux *(Train-dans curieux un voyageur)*',subtitle:'',
  sourcePages:{dialogue:[17,18,19,20],grammar:[17,18,19,20],exercises:[19,20,21,22]},
  dialogue:[
   ['','Affedersiniz. Nerelisiniz?','affédersiniz. nérélisiniz','Pardon. De quelle région êtes-vous ? *(Vous-pardonnez. Où-de-originaire-vous-êtes)*'],
   ['','Ben, Türk değilim. Fransızım.','ben turk dé:ilim. fransızım','Je ne suis pas turc. Je suis français. *(Moi turc ne-pas-je-suis. Français-je-suis)*'],
   ['','Nereden geliyorsunuz?','nérédén guéliyorsounouz','D’où venez-vous ? *(Où-de vous-venez)*'],
   ['','İzmir’den. İstanbul’a gidiyorum.','izmirdén. istanboula guidiyoroum','D’Izmir. Je vais à Istanbul. *(Izmir-de Istanbul-à je-vais)*'],
   ['','İstanbul’da, kaç gün kalmak istiyorsunuz?','istanboulda katch gun kalmak istiyorsounouz','À Istanbul, combien de jours voulez-vous rester ? *(Istanbul-dans combien-de jours rester vous-voulez)*'],
   ['','Dört gün. Sonra, Ankara’ya gitmek istiyorum.','deurt gun. sonra ankaraya guitmek istiyoroum','Quatre jours. Après, je veux aller à Ankara. *(Quatre jours. Après, Ankara-à aller je-veux)*'],
   ['','Ankara’dan sonra Erzurum’a. Uzun bir yol.','ankaradan sonra erzourouma. ouzoun bir yol','Après Ankara, à Erzurum. C’est un long voyage. *(Ankara-de après Erzurum-à. Longue une route)*'],
   ['','Acaba, sizde harita var mı? Bir şeye bakmak istiyorum.','adjaba sizdé harita var mı? bir cheyé bakmak istiyoroum','Est-ce que par hasard vous auriez une carte routière ? Je voudrais regarder quelque chose. *(Est-ce-que-par-hasard vous-dans carte il-y-a mı ? Une chose-à regarder je-veux)*'],
   ['','Maalesef, bende yok.','maalasef bendé yok','Malheureusement, je n’en ai pas sur moi. *(Malheureusement moi-dans il-n’y-a-pas)*']
  ],
  sourceRefs:[[1],[2,3],[4,5],[6],[7],[],[8],[9,10,11],[]],
  sourceInlineRefs:[[['Nerelisiniz',[1]]],[['değilim',[2]],['Fransızım',[3]]],[['Nereden',[4]],['geliyorsunuz',[5]]],[['İstanbul’a',[6]]],[['kaç gün',[7]]],[],[['sonra',[8]]],[['Acaba',[9]],['var mı',[10]],['bakmak',[11]]],[]],
  sourceNotes:[
   note(1,'nere-li, d’où, de quel lieu, de quelle région. Le suffixe -li indique l’origine ; on dira par exemple İzmir-li, d’Izmir ou Paris-li, de Paris ou encore parisien. Ici, notre voyageur « curieux » croit que cet homme qui parle le turc avec un léger accent est un compatriote originaire d’une autre province que la sienne. Nere-li-siniz comporte donc deux suffixes, le dernier étant celui du verbe être (voir leçon 3, note 12).'),
   note(2,'değil-im, je ne suis pas : on ajoute à değil (voir leçon 2, note 9) le suffixe -im, je suis, comme dans iyi-y-im, je suis bien à la leçon 2, note 4. On peut dire également değil-sin, tu n’es pas (-sin avec un i, nous y reviendrons) et değil-siniz, vous n’êtes pas ; comme nazik-siniz, vous êtes aimable, à la leçon 3, note 12.'),
   note(3,'fransız-ım, je suis français : cette fois-ci le suffixe de 1ʳᵉ personne est -ım. Vous remarquez jusqu’à présent que la voyelle du suffixe s’aligne sur celle de la dernière syllabe du mot : iyi-y-im, fransız-ım, yorgun-um (mais ce n’est pas toujours le cas — nous y reviendrons).'),
   note(4,'nereden, d’où ; de même, à la phrase 4, İzmir’den, d’Izmir : -den est le suffixe qui indique la provenance. Ce cas est l’ablatif. Suivant la règle d’harmonie vocalique énoncée à la note 4 de la leçon 3 (veillez à bien la garder en mémoire, dès à présent), la variante de -den est -dan : İstanbul-dan, d’Istanbul ; Ankara’dan sonra, après Ankara (phrase 7, voir note 8).'),
   note(5,'gel-iyor-sunuz, vous venez : vous connaissez déjà le verbe gel-mek, venir, et son présent à la 3ᵉ personne du singulier, geliyor ; -sunuz est le suffixe qui indique la 2ᵉ personne du pluriel ; de même istiyor-sunuz, vous voulez (phrase 5). Le suffixe de la 1ʳᵉ personne du singulier est -um : istiyor-um, je veux (phrase 6) ; de même, gid-iyor-um, je vais (phrase 4).'),
   note(6,'İstanbul’a, à Istanbul : de même Erzurum’a, à Erzurum (phrase 7) ; Ankara’y-a, à Ankara (phrase 6) : ici on intercale un y de liaison parce que le mot se termine par une voyelle (comme dans iyiyim). Ce cas est le directif, dont vous avez déjà rencontré la variante -e : deniz-e gidelim, allons à la mer ; Taksim’e kadar gidiyor, il va jusqu’à Taksim. Donc ce cas suit aussi la fameuse règle d’harmonie vocalique avec alternance de e et a. On dira aussi nere-y-e, où avec mouvement.'),
   note(7,'kaç gün, combien de jours : après kaç, le nom reste au singulier ; comme après un nombre : dört gün, quatre jours (phrase 6), iki genç, deux jeunes (leçon 1).'),
   note(8,'Ankara’dan sonra, après Ankara : la postposition sonra se place après un nom à l’ablatif. Sonra peut aussi s’employer seul en tête de phrase, avec le sens de après, ensuite, comme dans la phrase 6.'),
   note(9,'acaba accompagne et renforce parfois les phrases interrogatives avec le sens approximatif de Est-ce que par hasard...? ou Je me demande si... On peut ne pas le traduire littéralement en français.'),
   note(10,'Siz-de harita var mı?, litt. « est-ce que chez vous / sur vous il y a une carte ? », c’est-à-dire Avez-vous une carte sur vous / avec vous ? De même, ben-de yok, je n’en ai pas (sur moi) (phrase 9). Attention, avoir n’est pas employé dans le sens de « posséder », mais d’avoir sur soi. Vous ne pouvez pas encore exprimer l’idée de possession.'),
   note(11,'bakmak, regarder, se construit avec le directif : bir şeye bakmak, regarder quelque chose ; Mehmet güzel kıza bakıyor, Mehmet regarde la jolie fille.')
  ],
  exercises:[
   translation('Türk değilsiniz.','Vous n’êtes pas turc.'),
   translation('İstanbul’dan geliyorum.','Je viens d’Istanbul.'),
   translation('Trenle İzmir’e gidiyorsunuz.','Vous allez à Izmir en train.'),
   translation('Trende dört yolcu var.','Dans le train, il y a quatre voyageurs.'),
   translation('Erzurum’a kadar yol uzun.','Jusqu’à Erzurum, le voyage est long.'),
   translation('Bende iki harita var.','J’ai sur moi deux cartes.'),
   translation('Haritaya bakmak lazım.','Il faut regarder la carte.'),
   translation('Erzurum’dan sonra, Van’a gidiyorum.','Après Erzurum, je vais à Van.'),
   completion('....... geliyorsunuz?','D’où venez-vous ?','Nereden geliyorsunuz?'),
   completion('.......... ?','D’où êtes-vous ?','Nerelisiniz?'),
   completion('İstanbul’a .........','Je vais à Istanbul.','İstanbul’a gidiyorum.'),
   completion('Fransız .......','Je ne suis pas français.','Fransız değilim.'),
   completion('İstanbul’ .., ... gün ...... istiyorsunuz?','Combien de jours voulez-vous rester à Istanbul ?','İstanbul’da, kaç gün kalmak istiyorsunuz?'),
   completion('..... harita ... .. ?','Avez-vous une carte sur vous ?','Sizde harita var mı?')
  ]
 }
,
 {
  id:'tr-les-5',sourceLessonNumber:5,level:'A0',sourceTitle:'Balıkçılar',sourceTitleRefs:[1],title:'Les pêcheurs',subtitle:'',
  sourcePages:{dialogue:[21,22,23,24,25,26],grammar:[21,22,23,24,25,26],exercises:[25,26]},
  dialogue:[
   ['','Bu sabah Boğaz’da çok balıkçı var.','bou sabah bo:azda tchok balıktchı var','Ce matin, sur le Bosphore, il y a beaucoup de pêcheurs. *(Ce matin Bosphore-dans beaucoup-de pêcheurs il-y-a)*'],
   ['','Onlar sandallarla balık tutuyorlar. Rüzgar yok.','onlar sandallarla balık toutouyorlar. ruzguiâr yok','Avec leurs barques, ils pêchent. Il n’y a pas de vent. *(Eux barques-les-avec poisson ils-prennent. Vent il-n’y-a-pas)*'],
   ['','Bazı balıkçılar balık tutmak için Karadeniz’e gidiyorlar.','bazı balıktchılar balık toutmak itchin karadénizé guidiyorlar','Certains pêcheurs vont en Mer Noire pour pêcher. *(Certains pêcheurs-les poisson prendre pour Mer-Noire-à ils-vont)*'],
   ['','Tekneler yavaş yavaş geçiyor.','teknéler yavach yavach guetchiyor','Les bateaux de pêche passent très lentement. *(Bateaux-les lentement lentement passe[nt])*'],
   ['','Biz onlara bakıyoruz. Merak ediyoruz:','biz onlara bakıyorouz. merak ediyorouz','Nous, nous les regardons. Nous nous demandons : *(Nous eux-à nous-regardons. Étonnement nous-faisons)*'],
   ['','Acaba ne zaman dönecekler? Bilmiyoruz.','adjaba né zaman deunédjekler? bilmiyorouz','Quand reviendront-ils ? Nous ne savons pas. *(Nous-nous-demandons quel temps ils-reviendront ? Nous-ne-pas-savons)*'],
   ['','Belki bu akşam, belki yarın.','belki bou akcham belki yarın','Peut-être ce soir, peut-être demain.']
  ],
  sourceRefs:[[2],[3,4],[5],[6,7],[8],[9,10],[]],
  sourceInlineRefs:[[['balıkçı',[2]]],[['sandallarla',[3]],['tutuyorlar',[4]]],[['tutmak',[5]]],[['yavaş yavaş',[6]],['geçiyor',[7]]],[['ediyoruz',[8]]],[['dönecekler',[9]],['Bilmiyoruz',[10]]],[]],
  sourceNotes:[
   note(1,'balık-çı-lar, les pêcheurs : balık signifie poisson ; le suffixe -çı indique la profession ou l’occupation ; -lar est le pluriel, suffixe qui suit la règle d’harmonie vocalique exposée à la note 4 de la leçon 3.'),
   note(2,'çok balıkçı, beaucoup de pêcheurs : vous remarquez que le nom reste au singulier après çok, tout comme après kaç ou un nombre. Çok a le sens de très devant un adjectif, beaucoup de devant un nom et beaucoup devant un verbe : çok geliyor, il vient beaucoup/souvent. En revanche, bazı qui signifie certains est suivi d’un pluriel : bazı balıkçılar (phrase 3).'),
   note(3,'sandal-lar-la, avec des barques : -la est la seconde forme que peut prendre ile, avec, lorsque cette postposition se soude au nom. Rappelez-vous otobüs-le et taksi-y-le dans la leçon 3 (note 6). Ce suffixe suit lui aussi la règle d’alternance vocalique -e, -a (leçon 3, note 4).'),
   note(4,'balık tut-uyor-lar, litt. « ils prennent du poisson », ou ils pêchent, du verbe balık tutmak, que nous expliquons à la note suivante. À propos de tut-uyor-lar, il faut remarquer deux choses. Premièrement, -lar est la marque de la 3ᵉ personne du pluriel des verbes au présent : de même, vous trouvez à la phrase 3 gidiyor-lar, ils vont. En ce qui concerne la formation même du présent, vous avez noté dans les leçons précédentes qu’on ajoutait au radical du verbe la terminaison -iyor, puis les désinences de personne. Après ist-iyor, il veut ; gel-iyor, il vient ; gid-iyor, il va, il part, vous rencontrez maintenant tut-uyor, il prend et, à la phrase 5, bak-ıyor, il regarde. Donc, la voyelle qui précède -yor varie et nous en expliquerons la raison bientôt. Pour l’instant, nous vous conseillons d’apprendre globalement la forme verbale en -yor de chaque verbe rencontré.'),
   note(5,'balık tutmak, prendre [du] poisson, c’est-à-dire pêcher. Tut-mak veut dire en premier lieu tenir. Balık tutmak constitue un verbe composé comme il en existe beaucoup en turc. Remarquez bien que balık représente la catégorie poisson. Au singulier, il peut avoir un sens partitif ou collectif, et se traduire par un singulier ou un pluriel en français : du poisson ou des poissons.'),
   note(6,'yavaş veut dire lent ou lentement, les adjectifs en turc étant souvent employés aussi comme adverbes. Redoublé, cet adverbe a le sens de très lentement ou, dans un autre contexte, tout doucement.'),
   note(7,'tekneler geçiyor, les bateaux passent : un verbe dont le sujet représente un pluriel de choses reste généralement au singulier. Tekne est un petit bateau de pêche ou de passagers.'),
   note(8,'onlar-a bak-ıyor-uz, nous les regardons : rappelez-vous que bakmak s’emploie avec le directif (leçon 4, note 11). Au présent, la terminaison de la 1ʳᵉ personne du pluriel du verbe est -uz : bakıyor-uz et, de même, merak ediyor-uz, « étonnement nous-faisons », c’est-à-dire nous nous étonnons. Merak etmek est un verbe composé d’un nom et de etmek, faire, d’un type très fréquent en turc.'),
   note(9,'dönecekler, ils reviendront. Ne cherchez pas à analyser cette forme pour l’instant.'),
   note(10,'bil-m-iyor-uz, nous ne savons pas : forme négative de bil-iyoruz. Pour mettre le verbe à la forme négative, on intercale un -m- entre le radical (radical terminé par une consonne) et -iyor, -ıyor, -uyor. Exemples : bak-m-ıyoruz, nous ne regardons pas ; tut-m-uyor-lar, ils ne prennent pas.')
  ],
  exercises:[
   translation('Bu sabah çok rüzgar var.','Ce matin, il y a beaucoup de vent.'),
   translation('Acaba, balık var mı?','Est-ce qu’il y a du poisson ?'),
   translation('Çok sandal var.','Il y a beaucoup de barques.'),
   translation('Biz sandallara bakıyoruz.','Nous, nous regardons les barques.'),
   translation('Balıkçılar ne zaman Karadeniz’e gidiyorlar?','Les pêcheurs, quand vont-ils à la Mer Noire ?'),
   translation('Onlar balık tutmak istiyorlar.','Eux, ils veulent prendre du poisson.'),
   translation('Tekneler Karadeniz’e gidiyor.','Les bateaux vont à la Mer Noire.'),
   translation('Geçmiyoruz. Gelmiyoruz.','Nous ne passons pas. Nous ne venons pas.'),
   completion('Bu ....., çok ....... ...','Ce matin, il y a beaucoup de pêcheurs.','Bu sabah, çok balıkçı var.'),
   completion('Balık ...... .... gidiyorlar.','Ils partent pêcher.','Balık tutmak için gidiyorlar.'),
   completion('Sandallar ..... ..... geçiyor.','Les barques passent très lentement.','Sandallar yavaş yavaş geçiyor.'),
   completion('..... ediyoruz.','Nous nous demandons.','Merak ediyoruz.'),
   completion('..........','Nous ne savons pas.','Bilmiyoruz.'),
   completion('Belki .. ....., belki .....','Peut-être ce soir, peut-être demain.','Belki bu akşam, belki yarın.')
  ]
 },
 {
  id:'tr-les-6',sourceLessonNumber:6,level:'A0',sourceTitle:'Bahçede',title:'Dans le jardin',subtitle:'',
  sourcePages:{dialogue:[27,28,29,30],grammar:[27,28,29,30],exercises:[29,30,31,32]},
  dialogue:[
   ['','Nilgün bahçede yalnız oturuyor. Kitap okuyor.','Nilgun bahtchédé yalnız otourouyor. kitap okouyor','Nilgün est assise seule dans le jardin. Elle lit. *(Nilgün jardin-dans seule est-assise. Livre elle-lit)*'],
   ['','O sırada Ahmet geliyor.','o sırada Ahmet guéliyor','Sur ces entrefaites arrive Ahmet. *(Ce moment-dans Ahmet vient)*'],
   ['','Ahmet geveze bir çocuk. Soru sormaya başlıyor.','Ahmet guévézé bir tchodjouk. sorou sormaya bachlıyor','Ahmet est un garçon bavard. Il commence à poser des questions. *(Ahmet bavard un garçon. Question demander-à il-commence)*'],
   ['','Ne okuyorsun? Roman mı?','né okouyorsoun? roman mı','Que lis-tu ? Est-ce un roman ? *(Quoi tu-lis ? Roman mı)*'],
   ['','Roman değil, hikaye. “Bin Bir Gece” adlı kitap.','roman dé:il hikiâyé. bin bir guédjé adlı kitap','Ce n’est pas un roman, ce sont des contes. Le livre des Mille et Une Nuits. *(Roman ne-pas-[il-est] conte. « Mille Une Nuits » nommé livre)*'],
   ['','Ama, bu hikayeler çocuklar için!','ama bou hikiâyéler tchodjouklar itchin','Mais ces contes sont pour les enfants ! *(Mais ces contes-les enfants-les pour)*'],
   ['','Tamam, sen çocuk değilsin.','tamam sen tchodjouk dé:ilsin','Eh bien, tu n’es pas un enfant. *(Eh-bien toi enfant ne-pas-tu-es)*'],
   ['','Şimdi lütfen buradan git!','chimdi lutfen bouradan guit','Alors, s’il te plaît, va-t’en d’ici ! *(Maintenant s’il-te-plaît ici-de pars)*']
  ],
  sourceRefs:[[1,2],[3,4],[5],[6,7],[8],[],[9,10],[11]],
  sourceInlineRefs:[[['oturuyor',[1]],['okuyor',[2]]],[['sırada',[3]],['geliyor',[4]]],[['sormaya',[5]]],[['okuyorsun',[6]],['mı',[7]]],[['“Bin Bir Gece”',[8]]],[],[['Tamam',[9]],['değilsin',[10]]],[['git',[11]]]],
  sourceNotes:[
   note(1,'otur-uyor est le présent de otur-mak, être assis, ok-uyor celui de oku-mak, lire, et başl-ıyor celui de başla-mak, commencer (phrase 3). Comme nous vous l’avons déjà conseillé, apprenez globalement le présent de chaque verbe rencontré.'),
   note(2,'kitap okuyor, litt. « livre elle-lit », c’est-à-dire elle lit un livre ou elle lit.'),
   note(3,'o sıra-da, à ce moment-là ; o est le démonstratif qui désigne l’objet ou l’être le plus éloigné de l’interlocuteur, après bu et şu (bu, celui-ci ; şu, celui-là ; o, celui-là là-bas). C’est ainsi qu’il sert de pronom personnel de la 3ᵉ personne du singulier.'),
   note(4,'gelmek a les sens de venir et arriver.'),
   note(5,'soru sor-mak signifie demander (= poser) une question. Il s’agit à nouveau d’un verbe composé, mais cette fois-ci, les composantes sont un nom et un verbe de la même famille. Ceci est assez fréquent en turc et nous en rencontrerons d’autres exemples. Le verbe başlamak, commencer à, entraîne le directif. Le verbe sor-mak devient sor-may-a, nous l’expliquerons plus tard. Un verbe terminé par -mek deviendra -mey-e : derse gel-mey-e başlıyor, il commence à venir au cours. Attention : sormak veut dire demander dans le sens d’interroger, mais demander quelque chose pour l’obtenir se traduit par istemek, dont le premier sens est vouloir.'),
   note(6,'okuyor-sun, tu lis : -sun est la terminaison de la 2ᵉ personne du singulier.'),
   note(7,'roman mı, [c’est un] roman ? : après la voyelle a, la particule interrogative est mı, comme dans var mı, uzak mı? (leçon 3, note 5).'),
   note(8,'Bin Bir Gece, 1 001 nuits : vous vous rappelez sans aucun doute qu’après un nombre, le nom reste au singulier (leçons 1, note 2 et 4, note 7).'),
   note(9,'tamam est un mot qui, en turc, est employé constamment. Dans le langage parlé il remplace evet, oui et peki, bien, d’accord, de même que yok sert à exprimer toutes sortes de négations, non, il n’y en a pas, pas question, etc. Avec ces deux mots, vous pouvez déjà vous faire comprendre un peu partout en toutes circonstances. Mais, nous le répétons, lorsque vous employez ces mots à la place de evet, oui, et hayır, non, il s’agit du langage familier. Dans son sens premier, tamam signifie d’accord quand il est adverbe, et correct, complet, quand il est adjectif.'),
   note(10,'değil-sin, tu n’es pas ; -sin est le suffixe du verbe être à la 2ᵉ personne du singulier (déjà évoqué dans la note 2 de la leçon 4).'),
   note(11,'git (2ᵉ personne du singulier) est l’impératif de git-mek : il suffit de supprimer la terminaison de l’infinitif. C’est très simple : gel-mek → gel, viens ; geç-mek → geç, passe ; oku-mak → oku, lis, etc.')
  ],
  exercises:[
   translation('Bahçede bir kız oturuyor.','Une fille est assise dans le jardin.'),
   translation('Ahmet soru soruyor.','Ahmet pose des questions.'),
   translation('Kitap okuyorsun.','Tu lis [un] livre.'),
   translation('Bu romanlar çocuklar için değil.','Ces romans ne sont pas pour les enfants.'),
   translation('Sen burada yalnız değilsin.','Toi, tu n’es pas seul ici.'),
   translation('İyi bir kitap okumak istiyorum.','Je veux lire un bon livre.'),
   translation('Bahçeye git.','Va au jardin.'),
   completion('Nilgün ..... .......','Nilgün lit [un] livre.','Nilgün kitap okuyor.'),
   completion('Ahmet .......','Ahmet arrive.','Ahmet geliyor.'),
   completion('Ne .........?','Que lis-tu ?','Ne okuyorsun?'),
   completion('Roman ..?','Est-ce un roman ?','Roman mı?'),
   completion('..., çocuk ........','Toi, tu n’es pas un enfant.','Sen, çocuk değilsin.'),
   completion('......, buradan ...!','S’il te plaît, va-t’en d’ici !','Lütfen, buradan git!')
  ]
 }
];
