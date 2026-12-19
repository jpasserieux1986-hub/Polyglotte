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
];
