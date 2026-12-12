export const swahiliLessons = {
  A0: {
    1: {
      title:'Habari? Kujitambulisha', setting:'Faire connaissance à Dar es Salaam',
      dialogue:[
        {speaker:'Amina',original:'Habari za asubuhi?',latin:'Habari za asubuhi?',fr:'Bonjour ! Comment allez-vous ce matin ?'},
        {speaker:'Paul',original:'Nzuri, asante. Wewe je?',latin:'Nzuri, asante. Wewe je?',fr:'Bien, merci. Et toi ?'},
        {speaker:'Amina',original:'Mimi ni mzima. Unaitwa nani?',latin:'Mimi ni mzima. Unaitwa nani?',fr:'Je vais bien. Comment t’appelles-tu ?'},
        {speaker:'Paul',original:'Naitwa Paul. Na wewe?',latin:'Naitwa Paul. Na wewe?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'Amina',original:'Mimi naitwa Amina.',latin:'Mimi naitwa Amina.',fr:'Moi, je m’appelle Amina.'},
        {speaker:'Paul',original:'Unatoka wapi?',latin:'Unatoka wapi?',fr:'D’où viens-tu ?'},
        {speaker:'Amina',original:'Ninatoka Tanzania. Wewe unatoka wapi?',latin:'Ninatoka Tanzania. Wewe unatoka wapi?',fr:'Je viens de Tanzanie. Et toi, d’où viens-tu ?'},
        {speaker:'Paul',original:'Ninatoka Ufaransa.',latin:'Ninatoka Ufaransa.',fr:'Je viens de France.'},
        {speaker:'Amina',original:'Unaongea Kiswahili?',latin:'Unaongea Kiswahili?',fr:'Parles-tu swahili ?'},
        {speaker:'Paul',original:'Kidogo tu. Ninajifunza sasa.',latin:'Kidogo tu. Ninajifunza sasa.',fr:'Un tout petit peu. J’apprends en ce moment.'}
      ],
      grammar:[
        {title:'Saluer avec habari',example:'Habari za asubuhi?',explanation:'Habari signifie « nouvelles / comment ça va ? ». On peut préciser le moment : za asubuhi (du matin), za mchana (de la journée), za jioni (du soir).'},
        {title:'Se présenter avec naitwa',example:'Naitwa Paul.',explanation:'Naitwa signifie « je m’appelle ». C’est une forme passive lexicalisée très courante.'},
        {title:'Dire « je suis » avec mimi ni',example:'Mimi ni mzima.',explanation:'Mimi est le pronom « moi / je ». Ni est la copule « être » au présent.'},
        {title:'Demander l’origine avec unatoka wapi',example:'Unatoka wapi?',explanation:'Unatoka signifie « tu viens / tu es originaire ». Wapi signifie « où ».'},
        {title:'Parler d’une langue avec unaongea',example:'Unaongea Kiswahili?',explanation:'Unaongea signifie « tu parles ». Le préfixe u- marque ici la deuxième personne du singulier.'}
      ],
      vocabulary:[
        {term:'habari',latin:'habari',meaning:'les nouvelles ; comment ça va ?',kind:'Nom / salutation'},
        {term:'asubuhi',latin:'asubuhi',meaning:'le matin',kind:'Nom'},
        {term:'nzuri',latin:'nzuri',meaning:'bien, bon',kind:'Adjectif / réponse'},
        {term:'asante',latin:'asante',meaning:'merci',kind:'Expression'},
        {term:'mimi',latin:'mimi',meaning:'moi, je',kind:'Pronom'},
        {term:'naitwa',latin:'naitwa',meaning:'je m’appelle',kind:'Expression'},
        {term:'nani',latin:'nani',meaning:'qui',kind:'Pronom interrogatif'},
        {term:'wapi',latin:'wapi',meaning:'où',kind:'Adverbe interrogatif'},
        {term:'Kiswahili',latin:'Kiswahili',meaning:'la langue swahilie',kind:'Nom'},
        {term:'kidogo tu',latin:'kidogo tu',meaning:'un tout petit peu',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie asante ?',options:['Merci','Bonjour','Au revoir'],accepted:['Merci'],explanation:'Asante signifie merci.'},
        {type:'text',question:'Complète : « Je m’appelle Paul. »',prompt:'___ Paul.',accepted:['Naitwa'],solution:'Naitwa',explanation:'Naitwa signifie je m’appelle.'},
        {type:'text',question:'Traduis : « où ? »',prompt:'___',accepted:['wapi'],solution:'wapi',explanation:'Wapi signifie où.'},
        {type:'choice',question:'Que signifie kidogo tu ?',options:['Un tout petit peu','Très bien','À demain'],accepted:['Un tout petit peu'],explanation:'Kidogo signifie un peu et tu renforce « seulement ».'}
      ]
    },
    2: {
      title:'Familia yangu', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'Neema',original:'Una familia kubwa?',latin:'Una familia kubwa?',fr:'As-tu une grande famille ?'},
        {speaker:'Lucas',original:'Ndiyo, nina familia ya watu watano.',latin:'Ndiyo, nina familia ya watu watano.',fr:'Oui, ma famille compte cinq personnes.'},
        {speaker:'Neema',original:'Una ndugu wangapi?',latin:'Una ndugu wangapi?',fr:'Combien as-tu de frères et sœurs ?'},
        {speaker:'Lucas',original:'Nina dada wawili na kaka mmoja.',latin:'Nina dada wawili na kaka mmoja.',fr:'J’ai deux sœurs et un frère.'},
        {speaker:'Neema',original:'Wazazi wako wanaishi wapi?',latin:'Wazazi wako wanaishi wapi?',fr:'Où vivent tes parents ?'},
        {speaker:'Lucas',original:'Wanaishi Lyon, nchini Ufaransa.',latin:'Wanaishi Lyon, nchini Ufaransa.',fr:'Ils vivent à Lyon, en France.'},
        {speaker:'Neema',original:'Dada zako wanafanya kazi?',latin:'Dada zako wanafanya kazi?',fr:'Tes sœurs travaillent-elles ?'},
        {speaker:'Lucas',original:'Ndiyo, dada yangu mkubwa ni mwalimu.',latin:'Ndiyo, dada yangu mkubwa ni mwalimu.',fr:'Oui, ma grande sœur est enseignante.'},
        {speaker:'Neema',original:'Na kaka yako?',latin:'Na kaka yako?',fr:'Et ton frère ?'},
        {speaker:'Lucas',original:'Yeye ni mwanafunzi katika chuo kikuu.',latin:'Yeye ni mwanafunzi katika chuo kikuu.',fr:'Il est étudiant à l’université.'}
      ],
      grammar:[
        {title:'Exprimer la possession avec nina',example:'Nina familia ya watu watano.',explanation:'Nina signifie « j’ai ». Le préfixe ni- marque la première personne du singulier.'},
        {title:'Compter avec les classes nominales',example:'Dada wawili · kaka mmoja.',explanation:'Les nombres s’accordent avec la classe du nom : wawili avec dada (classe wa-/a-), mmoja avec kaka.'},
        {title:'Demander une quantité avec wangapi',example:'Una ndugu wangapi?',explanation:'Wangapi signifie « combien » pour des personnes ou des noms de classe wa-/a-.'},
        {title:'La possession avec -angu, -ako',example:'Wazazi wako.',explanation:'Les possessifs s’accordent avec la classe du nom : wako avec wazazi, yangu avec certains noms de classe n-.'},
        {title:'Exprimer le lieu avec nchini',example:'Nchini Ufaransa.',explanation:'Nchini signifie « dans le pays de ». Il précède le nom du pays.'}
      ],
      vocabulary:[
        {term:'familia',latin:'familia',meaning:'la famille',kind:'Nom'},
        {term:'kubwa',latin:'kubwa',meaning:'grand',kind:'Adjectif'},
        {term:'mtu / watu',latin:'mtu / watu',meaning:'personne / personnes',kind:'Nom'},
        {term:'ndugu',latin:'ndugu',meaning:'frère, sœur, parent',kind:'Nom'},
        {term:'dada',latin:'dada',meaning:'la sœur',kind:'Nom'},
        {term:'kaka',latin:'kaka',meaning:'le frère',kind:'Nom'},
        {term:'wazazi',latin:'wazazi',meaning:'les parents',kind:'Nom pluriel'},
        {term:'kuishi',latin:'kuishi',meaning:'vivre, habiter',kind:'Verbe'},
        {term:'mwalimu',latin:'mwalimu',meaning:'l’enseignant',kind:'Nom'},
        {term:'mwanafunzi',latin:'mwanafunzi',meaning:'l’élève, l’étudiant',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie wazazi ?',options:['Les parents','Les enfants','Les amis'],accepted:['Les parents'],explanation:'Wazazi signifie les parents.'},
        {type:'text',question:'Complète : « J’ai une famille. »',prompt:'___ familia.',accepted:['Nina'],solution:'Nina',explanation:'Nina signifie j’ai.'},
        {type:'text',question:'Traduis : « la sœur »',prompt:'___',accepted:['dada'],solution:'dada',explanation:'Dada signifie la sœur.'},
        {type:'choice',question:'Que signifie nchini Ufaransa ?',options:['En France','Depuis la France','Vers la France'],accepted:['En France'],explanation:'Nchini introduit le pays dans lequel on se trouve.'}
      ]
    },
    3: {
      title:'Kwenye mgahawa', setting:'Commander au restaurant',
      dialogue:[
        {speaker:'Mhudumu',original:'Karibu! Ungependa kula nini?',latin:'Karibu! Ungependa kula nini?',fr:'Bienvenue ! Que souhaiteriez-vous manger ?'},
        {speaker:'Mteja',original:'Ningependa wali na samaki, tafadhali.',latin:'Ningependa wali na samaki, tafadhali.',fr:'Je voudrais du riz et du poisson, s’il vous plaît.'},
        {speaker:'Mhudumu',original:'Unataka maji au juisi?',latin:'Unataka maji au juisi?',fr:'Voulez-vous de l’eau ou du jus ?'},
        {speaker:'Mteja',original:'Maji, tafadhali.',latin:'Maji, tafadhali.',fr:'De l’eau, s’il vous plaît.'},
        {speaker:'Mhudumu',original:'Maji baridi au ya kawaida?',latin:'Maji baridi au ya kawaida?',fr:'De l’eau fraîche ou à température ambiante ?'},
        {speaker:'Mteja',original:'Maji baridi, asante.',latin:'Maji baridi, asante.',fr:'De l’eau fraîche, merci.'},
        {speaker:'Mhudumu',original:'Sawa. Unataka chakula cha kuanzia?',latin:'Sawa. Unataka chakula cha kuanzia?',fr:'Très bien. Voulez-vous une entrée ?'},
        {speaker:'Mteja',original:'Hapana, asante. Hiyo inatosha.',latin:'Hapana, asante. Hiyo inatosha.',fr:'Non merci. Cela suffit.'},
        {speaker:'Mhudumu',original:'Nitakuletea chakula baada ya dakika chache.',latin:'Nitakuletea chakula baada ya dakika chache.',fr:'Je vous apporterai le repas dans quelques minutes.'},
        {speaker:'Mteja',original:'Asante sana.',latin:'Asante sana.',fr:'Merci beaucoup.'}
      ],
      grammar:[
        {title:'Demander poliment avec ungependa',example:'Ungependa kula nini?',explanation:'Ungependa est une forme polie de « vouloir ». Elle est suivie de l’infinitif kula.'},
        {title:'Exprimer un souhait avec ningependa',example:'Ningependa wali na samaki.',explanation:'Ningependa signifie « je voudrais ». C’est une forme conditionnelle polie de kupenda.'},
        {title:'Relier deux éléments avec na',example:'Wali na samaki.',explanation:'Na signifie « et / avec » et relie deux noms.'},
        {title:'Exprimer une alternative avec au',example:'Maji au juisi?',explanation:'Au signifie « ou » et propose un choix.'},
        {title:'Exprimer le futur avec ni- ta-',example:'Nitakuletea chakula.',explanation:'Le futur se forme avec le préfixe sujet ni- et le marqueur -ta- avant la racine verbale.'}
      ],
      vocabulary:[
        {term:'karibu',latin:'karibu',meaning:'bienvenue',kind:'Expression'},
        {term:'mgahawa',latin:'mgahawa',meaning:'le restaurant',kind:'Nom'},
        {term:'kula',latin:'kula',meaning:'manger',kind:'Verbe'},
        {term:'wali',latin:'wali',meaning:'le riz cuit',kind:'Nom'},
        {term:'samaki',latin:'samaki',meaning:'le poisson',kind:'Nom'},
        {term:'maji',latin:'maji',meaning:'l’eau',kind:'Nom pluriel'},
        {term:'juisi',latin:'juisi',meaning:'le jus',kind:'Nom'},
        {term:'baridi',latin:'baridi',meaning:'frais, froid',kind:'Adjectif'},
        {term:'chakula',latin:'chakula',meaning:'la nourriture, le repas',kind:'Nom'},
        {term:'dakika chache',latin:'dakika chache',meaning:'quelques minutes',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « je voudrais » ?',options:['Ningependa','Ninaishi','Ninajua'],accepted:['Ningependa'],explanation:'Ningependa est une formule polie pour exprimer un souhait.'},
        {type:'text',question:'Complète : « l’eau »',prompt:'___',accepted:['maji'],solution:'maji',explanation:'Maji signifie l’eau.'},
        {type:'text',question:'Traduis : « manger »',prompt:'___',accepted:['kula'],solution:'kula',explanation:'Kula signifie manger.'},
        {type:'choice',question:'Quel marqueur exprime le futur ?',options:['-ta-','-li-','-na-'],accepted:['-ta-'],explanation:'-ta- est le marqueur du futur.'}
      ]
    },
    4: {
      title:'Sokoni', setting:'Acheter des fruits au marché',
      dialogue:[
        {speaker:'Muuzaji',original:'Habari yako? Karibu sokoni.',latin:'Habari yako? Karibu sokoni.',fr:'Bonjour ! Bienvenue au marché.'},
        {speaker:'Mteja',original:'Nzuri, asante. Bei ya ndizi ni kiasi gani?',latin:'Nzuri, asante. Bei ya ndizi ni kiasi gani?',fr:'Bien, merci. Combien coûtent les bananes ?'},
        {speaker:'Muuzaji',original:'Ndizi ni shilingi elfu mbili kwa kilo.',latin:'Ndizi ni shilingi elfu mbili kwa kilo.',fr:'Les bananes coûtent deux mille shillings le kilo.'},
        {speaker:'Mteja',original:'Na maembe?',latin:'Na maembe?',fr:'Et les mangues ?'},
        {speaker:'Muuzaji',original:'Maembe ni shilingi elfu tatu.',latin:'Maembe ni shilingi elfu tatu.',fr:'Les mangues coûtent trois mille shillings.'},
        {speaker:'Mteja',original:'Bei hiyo ni ghali kidogo. Unaweza kupunguza?',latin:'Bei hiyo ni ghali kidogo. Unaweza kupunguza?',fr:'Ce prix est un peu cher. Pouvez-vous baisser ?'},
        {speaker:'Muuzaji',original:'Sawa, nitakupa bei nzuri.',latin:'Sawa, nitakupa bei nzuri.',fr:'D’accord, je vous ferai un bon prix.'},
        {speaker:'Mteja',original:'Nitanunua ndizi kilo mbili na embe moja.',latin:'Nitanunua ndizi kilo mbili na embe moja.',fr:'J’achèterai deux kilos de bananes et une mangue.'},
        {speaker:'Muuzaji',original:'Asante. Unahitaji mfuko?',latin:'Asante. Unahitaji mfuko?',fr:'Merci. Avez-vous besoin d’un sac ?'},
        {speaker:'Mteja',original:'Ndiyo, tafadhali. Haya ndiyo malipo.',latin:'Ndiyo, tafadhali. Haya ndiyo malipo.',fr:'Oui, s’il vous plaît. Voici le paiement.'}
      ],
      grammar:[
        {title:'Demander un prix avec bei ya… ni kiasi gani',example:'Bei ya ndizi ni kiasi gani?',explanation:'Bei ya signifie « le prix de ». Ni kiasi gani demande « combien ? ».'},
        {title:'Exprimer une quantité avec kwa kilo',example:'Shilingi elfu mbili kwa kilo.',explanation:'Kwa signifie « par / pour ». Kwa kilo indique le prix à l’unité de poids.'},
        {title:'Nuancer avec kidogo',example:'Ghali kidogo.',explanation:'Kidogo signifie « un peu » et vient après l’adjectif pour en atténuer l’intensité.'},
        {title:'Demander une capacité avec unaweza',example:'Unaweza kupunguza?',explanation:'Unaweza signifie « peux-tu / pouvez-vous ». Il est suivi de l’infinitif.'},
        {title:'Former le futur avec -ta-',example:'Nitanunua ndizi.',explanation:'Ni- marque « je » et -ta- marque le futur : nitanunua, j’achèterai.'}
      ],
      vocabulary:[
        {term:'soko',latin:'soko',meaning:'le marché',kind:'Nom'},
        {term:'muuzaji',latin:'muuzaji',meaning:'le vendeur',kind:'Nom'},
        {term:'mnunuzi',latin:'mnunuzi',meaning:'l’acheteur',kind:'Nom'},
        {term:'ndizi',latin:'ndizi',meaning:'la banane',kind:'Nom'},
        {term:'embe / maembe',latin:'embe / maembe',meaning:'la mangue / les mangues',kind:'Nom'},
        {term:'bei',latin:'bei',meaning:'le prix',kind:'Nom'},
        {term:'ghali',latin:'ghali',meaning:'cher',kind:'Adjectif'},
        {term:'kupunguza',latin:'kupunguza',meaning:'réduire, baisser',kind:'Verbe'},
        {term:'mfuko',latin:'mfuko',meaning:'le sac',kind:'Nom'},
        {term:'malipo',latin:'malipo',meaning:'le paiement',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie ghali ?',options:['Cher','Bon marché','Frais'],accepted:['Cher'],explanation:'Ghali signifie cher.'},
        {type:'text',question:'Complète : « le prix »',prompt:'___',accepted:['bei'],solution:'bei',explanation:'Bei signifie le prix.'},
        {type:'text',question:'Traduis : « le sac »',prompt:'___',accepted:['mfuko'],solution:'mfuko',explanation:'Mfuko signifie le sac.'},
        {type:'choice',question:'Quel marqueur transforme ninanunua en futur ?',options:['-ta-','-li-','-me-'],accepted:['-ta-'],explanation:'-ta- est le marqueur du futur.'}
      ]
    },
    5: {
      title:'Hali ya hewa', setting:'Parler du temps qu’il fait',
      dialogue:[
        {speaker:'Juma',original:'Hali ya hewa ikoje leo?',latin:'Hali ya hewa ikoje leo?',fr:'Quel temps fait-il aujourd’hui ?'},
        {speaker:'Zawadi',original:'Kuna jua na kuna joto sana.',latin:'Kuna jua na kuna joto sana.',fr:'Il y a du soleil et il fait très chaud.'},
        {speaker:'Juma',original:'Je, kutanyesha kesho?',latin:'Je, kutanyesha kesho?',fr:'Est-ce qu’il pleuvra demain ?'},
        {speaker:'Zawadi',original:'Sidhani. Lakini kuna mawingu mengi.',latin:'Sidhani. Lakini kuna mawingu mengi.',fr:'Je ne pense pas. Mais il y a beaucoup de nuages.'},
        {speaker:'Juma',original:'Napenda hali ya hewa ya baridi.',latin:'Napenda hali ya hewa ya baridi.',fr:'J’aime le temps frais.'},
        {speaker:'Zawadi',original:'Mimi pia, lakini sipendi mvua kubwa.',latin:'Mimi pia, lakini sipendi mvua kubwa.',fr:'Moi aussi, mais je n’aime pas les fortes pluies.'},
        {speaker:'Juma',original:'Leo tutatembea mjini?',latin:'Leo tutatembea mjini?',fr:'Aujourd’hui, nous nous promènerons en ville ?'},
        {speaker:'Zawadi',original:'Ndiyo, lakini twende jioni wakati joto limepungua.',latin:'Ndiyo, lakini twende jioni wakati joto limepungua.',fr:'Oui, mais allons-y le soir quand la chaleur aura diminué.'},
        {speaker:'Juma',original:'Sawa. Tukutane saa kumi na moja.',latin:'Sawa. Tukutane saa kumi na moja.',fr:'D’accord. Retrouvons-nous à cinq heures.'},
        {speaker:'Zawadi',original:'Vizuri. Tutaonana baadaye!',latin:'Vizuri. Tutaonana baadaye!',fr:'Parfait. À plus tard !'}
      ],
      grammar:[
        {title:'Demander le temps avec hali ya hewa ikoje',example:'Hali ya hewa ikoje leo?',explanation:'Hali ya hewa signifie le temps / la météo. Ikoje demande « comment est-il ? ».'},
        {title:'Exprimer l’existence avec kuna',example:'Kuna jua.',explanation:'Kuna signifie « il y a ». Il est utilisé pour signaler la présence d’un phénomène ou d’une chose.'},
        {title:'Exprimer le futur avec -ta-',example:'Kutanyesha kesho.',explanation:'-ta- marque le futur. Kesho signifie demain.'},
        {title:'Exprimer une préférence avec napenda / sipendi',example:'Napenda baridi. Sipendi mvua.',explanation:'Napenda signifie « j’aime » ; sipendi signifie « je n’aime pas ». Le préfixe si- forme ici la négation à la première personne.'},
        {title:'Proposer une action commune avec twende',example:'Twende jioni.',explanation:'Twende signifie « allons-y ». C’est une forme de suggestion à la première personne du pluriel.'}
      ],
      vocabulary:[
        {term:'hali ya hewa',latin:'hali ya hewa',meaning:'le temps, la météo',kind:'Expression'},
        {term:'leo',latin:'leo',meaning:'aujourd’hui',kind:'Adverbe'},
        {term:'jua',latin:'jua',meaning:'le soleil',kind:'Nom'},
        {term:'joto',latin:'joto',meaning:'la chaleur',kind:'Nom'},
        {term:'kunyesha',latin:'kunyesha',meaning:'pleuvoir',kind:'Verbe'},
        {term:'mawingu',latin:'mawingu',meaning:'les nuages',kind:'Nom pluriel'},
        {term:'baridi',latin:'baridi',meaning:'le froid, frais',kind:'Nom / adjectif'},
        {term:'mvua',latin:'mvua',meaning:'la pluie',kind:'Nom'},
        {term:'jioni',latin:'jioni',meaning:'le soir',kind:'Nom'},
        {term:'baadaye',latin:'baadaye',meaning:'plus tard',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie kuna jua ?',options:['Il y a du soleil','Il pleut','Il fait froid'],accepted:['Il y a du soleil'],explanation:'Kuna jua signifie il y a du soleil.'},
        {type:'text',question:'Complète : « aujourd’hui »',prompt:'___',accepted:['leo'],solution:'leo',explanation:'Leo signifie aujourd’hui.'},
        {type:'text',question:'Traduis : « la pluie »',prompt:'___',accepted:['mvua'],solution:'mvua',explanation:'Mvua signifie la pluie.'},
        {type:'choice',question:'Que signifie twende ?',options:['Allons-y','Je vais','Ils viennent'],accepted:['Allons-y'],explanation:'Twende est une suggestion à la première personne du pluriel.'}
      ]
    }
  }
};
