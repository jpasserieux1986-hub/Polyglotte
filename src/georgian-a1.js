export const georgianA1Lessons = {
  A1: {
    1: {
      title:'შეხვედრა ქალაქში', setting:'Se retrouver dans le centre de Tbilissi',
      dialogue:[
        {speaker:'ნინო',original:'დღეს სად შევხვდეთ?',latin:'Dghes sad shevkhvdet?',fr:'Où nous retrouvons-nous aujourd’hui ?'},
        {speaker:'გიორგი',original:'თავისუფლების მოედანზე შევხვდეთ.',latin:'Tavisuplebis moedanze shevkhvdet.',fr:'Retrouvons-nous sur la place de la Liberté.'},
        {speaker:'ნინო',original:'რომელ საათზე?',latin:'Romel saatze?',fr:'À quelle heure ?'},
        {speaker:'გიორგი',original:'საღამოს ექვს საათზე.',latin:'Saghamos ekvs saatze.',fr:'À six heures du soir.'},
        {speaker:'ნინო',original:'მეტროთი მოვიდე თუ ავტობუსით?',latin:'Metrotit movide tu avtobusit?',fr:'Dois-je venir en métro ou en bus ?'},
        {speaker:'გიორგი',original:'მეტროთი უფრო სწრაფად მიხვალ.',latin:'Metrotit upro stsrapad mikhval.',fr:'En métro, tu arriveras plus vite.'},
        {speaker:'ნინო',original:'რომელია უახლოესი სადგური?',latin:'Romelia uakhloesi sadguri?',fr:'Quelle est la station la plus proche ?'},
        {speaker:'გიორგი',original:'მოედნიდან სამი წუთის სავალზეა.',latin:'Moednidan sami tsutis savalzea.',fr:'Elle est à trois minutes à pied de la place.'},
        {speaker:'ნინო',original:'თუ დავაგვიანე, დაგირეკავ.',latin:'Tu davagviane, dagirekav.',fr:'Si je suis en retard, je t’appellerai.'},
        {speaker:'გიორგი',original:'კარგი, მაშინ საღამოს შევხვდებით.',latin:'Kargi, mashin saghamos shevkhvdebit.',fr:'Très bien, alors nous nous verrons ce soir.'}
      ],
      grammar:[
        {title:'Proposer un rendez-vous avec შევხვდეთ',example:'დღეს სად შევხვდეთ?',explanation:'შევხვდეთ est une forme de proposition à la première personne du pluriel : « retrouvons-nous ».'},
        {title:'Indiquer une heure avec -ზე',example:'ექვს საათზე.',explanation:'Le suffixe -ზე signifie à / sur et sert à indiquer l’heure précise.'},
        {title:'Exprimer un moyen avec -ით',example:'მეტროთი · ავტობუსით.',explanation:'Le suffixe -ით indique le moyen ou l’instrument : en métro, en bus.'},
        {title:'Comparer avec უფრო',example:'უფრო სწრაფად მიხვალ.',explanation:'უფრო signifie plus et précède l’adjectif ou l’adverbe au comparatif.'},
        {title:'Exprimer une condition avec თუ',example:'თუ დავაგვიანე, დაგირეკავ.',explanation:'თუ signifie si. Il introduit une condition qui peut se réaliser.'}
      ],
      vocabulary:[
        {term:'შეხვედრა',latin:'shekhvedra',meaning:'la rencontre',kind:'Nom'},
        {term:'მოედანი',latin:'moedani',meaning:'la place',kind:'Nom'},
        {term:'თავისუფლება',latin:'tavisupleba',meaning:'la liberté',kind:'Nom'},
        {term:'საღამო',latin:'sagh amo',meaning:'le soir',kind:'Nom'},
        {term:'მეტრო',latin:'metro',meaning:'le métro',kind:'Nom'},
        {term:'სწრაფად',latin:'stsrapad',meaning:'rapidement',kind:'Adverbe'},
        {term:'უახლოესი',latin:'uakhloesi',meaning:'le plus proche',kind:'Adjectif'},
        {term:'სადგური',latin:'sadguri',meaning:'la station',kind:'Nom'},
        {term:'დაგვიანება',latin:'dagvianeba',meaning:'le retard',kind:'Nom'},
        {term:'დარეკვა',latin:'darekva',meaning:'l’appel téléphonique',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel suffixe indique l’heure ?',options:['-ზე','-ში','-დან'],accepted:['-ზე'],explanation:'-ზე marque l’heure précise.'},
        {type:'text',question:'Complète : « la station »',prompt:'___',accepted:['სადგური'],solution:'სადგური',explanation:'სადგური signifie station.'},
        {type:'text',question:'Traduis : « rapidement »',prompt:'___',accepted:['სწრაფად'],solution:'სწრაფად',explanation:'სწრაფად signifie rapidement.'},
        {type:'choice',question:'Quel mot signifie « si » ?',options:['თუ','მაშინ','უფრო'],accepted:['თუ'],explanation:'თუ introduit une condition.'}
      ]
    },
    2: {
      title:'სამუშაო და ყოველდღიური ცხოვრება', setting:'Parler de son travail et de sa routine',
      dialogue:[
        {speaker:'თამარი',original:'სად მუშაობ ახლა?',latin:'Sad mushaob akhla?',fr:'Où travailles-tu maintenant ?'},
        {speaker:'ლევანი',original:'უნივერსიტეტში ვმუშაობ.',latin:'Universitetshi vmushaob.',fr:'Je travaille à l’université.'},
        {speaker:'თამარი',original:'რას აკეთებ იქ?',latin:'Ras aketeb ik?',fr:'Qu’y fais-tu ?'},
        {speaker:'ლევანი',original:'სტუდენტებს ქართულს ვასწავლი.',latin:'Studentebs kartuls vastsavli.',fr:'J’enseigne le géorgien aux étudiants.'},
        {speaker:'თამარი',original:'მოგწონს შენი სამსახური?',latin:'Mogtsons sheni samsakhuri?',fr:'Aimes-tu ton travail ?'},
        {speaker:'ლევანი',original:'დიახ, რადგან საინტერესო ხალხს ვხვდები.',latin:'Diakh, radgan saintereso khalkhs vkhvdebi.',fr:'Oui, parce que je rencontre des gens intéressants.'},
        {speaker:'თამარი',original:'რომელ საათზე იწყებ მუშაობას?',latin:'Romel saatze itsqeb mushaobas?',fr:'À quelle heure commences-tu à travailler ?'},
        {speaker:'ლევანი',original:'ჩვეულებრივ, დილის ცხრა საათზე.',latin:'Chveulebriv, dilis tskhra saatze.',fr:'En général, à neuf heures du matin.'},
        {speaker:'თამარი',original:'შაბათ-კვირასაც მუშაობ?',latin:'Shabat-kvirasats mushaob?',fr:'Travailles-tu aussi le week-end ?'},
        {speaker:'ლევანი',original:'არა, შაბათ-კვირას ოჯახთან ერთად ვისვენებ.',latin:'Ara, shabat-kviras ojakh tan ertad visveneb.',fr:'Non, le week-end je me repose avec ma famille.'}
      ],
      grammar:[
        {title:'Exprimer une action habituelle avec ვ- + verbe',example:'უნივერსიტეტში ვმუშაობ.',explanation:'Le préfixe ვ- marque la première personne du singulier dans de nombreux verbes au présent.'},
        {title:'Exprimer une activité avec რას აკეთებ',example:'რას აკეთებ იქ?',explanation:'რას აკეთებ signifie « que fais-tu ? ». რას est la forme interrogative de « quoi » comme objet.'},
        {title:'Exprimer un goût avec მოგწონს',example:'მოგწონს შენი სამსახური?',explanation:'მოგწონს signifie « cela te plaît ». Le préfixe მო- indique ici la personne à qui plaît la chose.'},
        {title:'Exprimer une cause avec რადგან',example:'რადგან საინტერესო ხალხს ვხვდები.',explanation:'რადგან signifie parce que et introduit une cause.'},
        {title:'Exprimer une fréquence avec ჩვეულებრივ',example:'ჩვეულებრივ, დილის ცხრა საათზე.',explanation:'ჩვეულებრივ signifie habituellement / en général.'}
      ],
      vocabulary:[
        {term:'უნივერსიტეტი',latin:'universiteti',meaning:'l’université',kind:'Nom'},
        {term:'მუშაობა',latin:'mushaoba',meaning:'le travail, travailler',kind:'Nom / verbe'},
        {term:'სტუდენტი',latin:'studenti',meaning:'l’étudiant',kind:'Nom'},
        {term:'სწავლება',latin:'stsavleba',meaning:'l’enseignement',kind:'Nom'},
        {term:'სამსახური',latin:'samsakhuri',meaning:'le travail, l’emploi',kind:'Nom'},
        {term:'საინტერესო',latin:'saintereso',meaning:'intéressant',kind:'Adjectif'},
        {term:'ხალხი',latin:'khalkhi',meaning:'les gens',kind:'Nom collectif'},
        {term:'ჩვეულებრივ',latin:'chveulebriv',meaning:'habituellement',kind:'Adverbe'},
        {term:'შაბათ-კვირა',latin:'shabat-kvira',meaning:'le week-end',kind:'Nom'},
        {term:'დასვენება',latin:'dasveneba',meaning:'le repos',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « habituellement » ?',options:['ჩვეულებრივ','რადგან','ახლა'],accepted:['ჩვეულებრივ'],explanation:'ჩვეულებრივ signifie en général.'},
        {type:'text',question:'Complète : « l’université »',prompt:'___',accepted:['უნივერსიტეტი'],solution:'უნივერსიტეტი',explanation:'უნივერსიტეტი signifie université.'},
        {type:'text',question:'Traduis : « intéressant »',prompt:'___',accepted:['საინტერესო'],solution:'საინტერესო',explanation:'საინტერესო signifie intéressant.'},
        {type:'choice',question:'Que signifie რადგან ?',options:['Parce que','Mais','Demain'],accepted:['Parce que'],explanation:'რადგან introduit une cause.'}
      ]
    },
    3: {
      title:'რესტორანში შეკვეთა', setting:'Commander un repas géorgien',
      dialogue:[
        {speaker:'მიმტანი',original:'საღამო მშვიდობისა! უკვე გადაწყვიტეთ?',latin:'Sagh amo mshvidobisa! Ukve gadatsqvitet?',fr:'Bonsoir ! Avez-vous déjà choisi ?'},
        {speaker:'სტუმარი',original:'დიახ, ხაჭაპური და ერთი სალათი მინდა.',latin:'Diakh, khachapuri da erti salati minda.',fr:'Oui, je voudrais un khachapuri et une salade.'},
        {speaker:'მიმტანი',original:'სასმელად რას ინებებთ?',latin:'Sasmelad ras inebebt?',fr:'Que désirez-vous à boire ?'},
        {speaker:'სტუმარი',original:'ერთი ბოთლი წყალი, გთხოვთ.',latin:'Erti botli tskhali, gtkhovt.',fr:'Une bouteille d’eau, s’il vous plaît.'},
        {speaker:'მიმტანი',original:'გაზიანი თუ უგაზო?',latin:'Gaziani tu ugazo?',fr:'Gazeuse ou plate ?'},
        {speaker:'სტუმარი',original:'უგაზო, თუ შეიძლება.',latin:'Ugazo, tu sheidzleba.',fr:'Plate, s’il vous plaît.'},
        {speaker:'მიმტანი',original:'ხაჭაპურს დაახლოებით თხუთმეტი წუთი დასჭირდება.',latin:'Khachapurs daakhloebit tkhutmeti tsuti daschirdeba.',fr:'Le khachapuri prendra environ quinze minutes.'},
        {speaker:'სტუმარი',original:'კარგი, პრობლემა არ არის.',latin:'Kargi, problema ar aris.',fr:'Très bien, pas de problème.'},
        {speaker:'მიმტანი',original:'კიდევ რამე ხომ არ გნებავთ?',latin:'Kidev rame khom ar gnebavt?',fr:'Désirez-vous autre chose ?'},
        {speaker:'სტუმარი',original:'არა, მადლობა. ანგარიშს ბოლოს მოვითხოვ.',latin:'Ara, madloba. Angarishs bolos movitkhov.',fr:'Non, merci. Je demanderai l’addition à la fin.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec მინდა',example:'ხაჭაპური მინდა.',explanation:'მინდა signifie « je veux / je voudrais ». Il est souvent utilisé dans une commande.'},
        {title:'Demander une boisson avec სასმელად',example:'სასმელად რას ინებებთ?',explanation:'სასმელად signifie « à boire ». La terminaison -ად indique ici la fonction ou le but.'},
        {title:'Proposer une alternative avec თუ',example:'გაზიანი თუ უგაზო?',explanation:'თუ signifie ou et relie deux choix.'},
        {title:'Exprimer une durée nécessaire avec დასჭირდება',example:'თხუთმეტი წუთი დასჭირდება.',explanation:'დასჭირდება signifie « cela prendra / nécessitera ». Il exprime le temps nécessaire.'},
        {title:'Exprimer un moment avec ბოლოს',example:'ანგარიშს ბოლოს მოვითხოვ.',explanation:'ბოლოს signifie à la fin. Il indique le moment où l’action sera réalisée.'}
      ],
      vocabulary:[
        {term:'შეკვეთა',latin:'shekveta',meaning:'la commande',kind:'Nom'},
        {term:'ხაჭაპური',latin:'khachapuri',meaning:'le khachapuri',kind:'Nom'},
        {term:'სალათი',latin:'salati',meaning:'la salade',kind:'Nom'},
        {term:'სასმელი',latin:'sasmeli',meaning:'la boisson',kind:'Nom'},
        {term:'ბოთლი',latin:'botli',meaning:'la bouteille',kind:'Nom'},
        {term:'გაზიანი',latin:'gaziani',meaning:'gazeux',kind:'Adjectif'},
        {term:'უგაზო',latin:'ugazo',meaning:'sans gaz, plat',kind:'Adjectif'},
        {term:'დაახლოებით',latin:'daakhloebit',meaning:'environ',kind:'Adverbe'},
        {term:'ანგარიში',latin:'angarishi',meaning:'l’addition, le compte',kind:'Nom'},
        {term:'ბოლოს',latin:'bolos',meaning:'à la fin',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie დაახლოებით ?',options:['Environ','Tout de suite','À la fin'],accepted:['Environ'],explanation:'დაახლოებით signifie environ.'},
        {type:'text',question:'Complète : « la bouteille »',prompt:'___',accepted:['ბოთლი'],solution:'ბოთლი',explanation:'ბოთლი signifie bouteille.'},
        {type:'text',question:'Traduis : « l’addition »',prompt:'___',accepted:['ანგარიში'],solution:'ანგარიში',explanation:'ანგარიში signifie addition ou compte.'},
        {type:'choice',question:'Quel mot signifie « à la fin » ?',options:['ბოლოს','ახლა','ხშირად'],accepted:['ბოლოს'],explanation:'ბოლოს signifie à la fin.'}
      ]
    },
    4: {
      title:'მაღაზიაში ტანსაცმლის ყიდვა', setting:'Acheter un vêtement',
      dialogue:[
        {speaker:'მყიდველი',original:'გამარჯობა. ამ პერანგს სხვა ზომა აქვს?',latin:'Gamarjoba. Am perangs skhva zoma akvs?',fr:'Bonjour. Cette chemise existe-t-elle dans une autre taille ?'},
        {speaker:'გამყიდველი',original:'დიახ, გვაქვს საშუალო და დიდი ზომა.',latin:'Diakh, gvakvs sashualo da didi zoma.',fr:'Oui, nous avons les tailles moyenne et grande.'},
        {speaker:'მყიდველი',original:'შეიძლება მოვიზომო?',latin:'Sheidzleba movizomo?',fr:'Puis-je l’essayer ?'},
        {speaker:'გამყიდველი',original:'რა თქმა უნდა. გასახდელი იქ არის.',latin:'Ra tkma unda. Gasakhdeli ik aris.',fr:'Bien sûr. La cabine d’essayage est là-bas.'},
        {speaker:'მყიდველი',original:'ეს ზომა კარგია, მაგრამ ფერი არ მომწონს.',latin:'Es zoma kargia, magram peri ar momtsons.',fr:'Cette taille est bonne, mais je n’aime pas la couleur.'},
        {speaker:'გამყიდველი',original:'შავი ან ლურჯი ფერიც გვაქვს.',latin:'Shavi an lurji perits gvakvs.',fr:'Nous avons aussi du noir et du bleu.'},
        {speaker:'მყიდველი',original:'ლურჯი მაჩვენეთ, გთხოვთ.',latin:'Lurji machvenet, gtkhovt.',fr:'Montrez-moi le bleu, s’il vous plaît.'},
        {speaker:'გამყიდველი',original:'აი, ეს მოდელი. ფასდაკლებაც აქვს.',latin:'Ai, es modeli. Pasdaklebats akvs.',fr:'Voici ce modèle. Il est aussi en promotion.'},
        {speaker:'მყიდველი',original:'კარგია. რამდენი ღირს?',latin:'Kargia. Ramdeni ghirs?',fr:'Très bien. Combien coûte-t-il ?'},
        {speaker:'გამყიდველი',original:'ორმოცი ლარი.',latin:'Ormotsi lari.',fr:'Quarante lari.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec აქვს',example:'სხვა ზომა აქვს?',explanation:'აქვს signifie « il/elle a ». Il sert à demander si un article existe dans une autre taille.'},
        {title:'Demander une permission avec შეიძლება',example:'შეიძლება მოვიზომო?',explanation:'შეიძლება signifie « puis-je / est-il possible de ».'},
        {title:'Exprimer un contraste avec მაგრამ',example:'კარგია, მაგრამ ფერი არ მომწონს.',explanation:'მაგრამ signifie mais et introduit une opposition.'},
        {title:'Exprimer un goût avec მომწონს',example:'ფერი მომწონს.',explanation:'მომწონს signifie « cela me plaît ». La chose appréciée est le sujet grammatical.'},
        {title:'Demander un prix avec რამდენი ღირს',example:'რამდენი ღირს?',explanation:'რამდენი ღირს signifie combien coûte.'}
      ],
      vocabulary:[
        {term:'მყიდველი',latin:'mqidveli',meaning:'l’acheteur',kind:'Nom'},
        {term:'გამყიდველი',latin:'gamqidveli',meaning:'le vendeur',kind:'Nom'},
        {term:'პერანგი',latin:'perangi',meaning:'la chemise',kind:'Nom'},
        {term:'ზომა',latin:'zoma',meaning:'la taille',kind:'Nom'},
        {term:'საშუალო',latin:'sashualo',meaning:'moyen',kind:'Adjectif'},
        {term:'მოვიზომო',latin:'movizomo',meaning:'essayer un vêtement',kind:'Verbe'},
        {term:'გასახდელი',latin:'gasakhdeli',meaning:'la cabine d’essayage',kind:'Nom'},
        {term:'ფერი',latin:'peri',meaning:'la couleur',kind:'Nom'},
        {term:'ფასდაკლება',latin:'pasdakleba',meaning:'la réduction',kind:'Nom'},
        {term:'მაჩვენეთ',latin:'machvenet',meaning:'montrez-moi',kind:'Impératif poli'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « puis-je essayer ? » ?',options:['შეიძლება მოვიზომო?','რამდენი ღირს?','სხვა ზომა აქვს?'],accepted:['შეიძლება მოვიზომო?'],explanation:'შეიძლება introduit une demande de permission.'},
        {type:'text',question:'Complète : « la couleur »',prompt:'___',accepted:['ფერი'],solution:'ფერი',explanation:'ფერი signifie couleur.'},
        {type:'text',question:'Traduis : « la réduction »',prompt:'___',accepted:['ფასდაკლება'],solution:'ფასდაკლება',explanation:'ფასდაკლება signifie réduction.'},
        {type:'choice',question:'Quel mot signifie « mais » ?',options:['მაგრამ','და','თუ'],accepted:['მაგრამ'],explanation:'მაგრამ marque l’opposition.'}
      ]
    },
    5: {
      title:'შაბათ-კვირის გეგმები', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'ლიკა',original:'შაბათ-კვირას რას აპირებ?',latin:'Shabat-kviras ras apireb?',fr:'Que comptes-tu faire ce week-end ?'},
        {speaker:'სანდრო',original:'მეგობრებთან ერთად მთაში მინდა წასვლა.',latin:'Megobrebtan ertad mtashi minda tsasvla.',fr:'J’aimerais aller à la montagne avec des amis.'},
        {speaker:'ლიკა',original:'რომელ დღეს მიდიხართ?',latin:'Romel dghes midikhart?',fr:'Quel jour partez-vous ?'},
        {speaker:'სანდრო',original:'შაბათს დილით გავდივართ.',latin:'Shabats dilit gavdivart.',fr:'Nous partons samedi matin.'},
        {speaker:'ლიკა',original:'რამდენ ხანს დარჩებით?',latin:'Ramden khans darch ebit?',fr:'Combien de temps resterez-vous ?'},
        {speaker:'სანდრო',original:'კვირამდე. პატარა სასტუმროში დავრჩებით.',latin:'Kviramde. Patara sastumroshi davrchebit.',fr:'Jusqu’à dimanche. Nous logerons dans un petit hôtel.'},
        {speaker:'ლიკა',original:'იქ ცივა ამ დროს?',latin:'Ik tsiva am dros?',fr:'Fait-il froid là-bas à cette période ?'},
        {speaker:'სანდრო',original:'დიახ, ამიტომ თბილ ტანსაცმელს წავიღებ.',latin:'Diakh, amitom tbil tansatsmels tsavigheb.',fr:'Oui, c’est pourquoi j’emporterai des vêtements chauds.'},
        {speaker:'ლიკა',original:'კარგად გაერთეთ და ბევრი ფოტო გადაიღეთ!',latin:'Kargad gaertet da bevri poto gadaigheT!',fr:'Amusez-vous bien et prenez beaucoup de photos !'},
        {speaker:'სანდრო',original:'მადლობა! დაბრუნების შემდეგ მოგიყვები.',latin:'Madloba! Dabrunebis shemdeg mogikvebi.',fr:'Merci ! Je te raconterai à mon retour.'}
      ],
      grammar:[
        {title:'Exprimer une intention avec აპირებ',example:'რას აპირებ შაბათ-კვირას?',explanation:'აპირებ signifie avoir l’intention de. Il est suivi du verbe ou d’un nom verbal.'},
        {title:'Exprimer un souhait avec მინდა + nom verbal',example:'მთაში მინდა წასვლა.',explanation:'მინდა signifie je veux. Le nom verbal წასვლა exprime l’action souhaitée.'},
        {title:'Indiquer un moment avec დილით',example:'შაბათს დილით.',explanation:'დილით signifie le matin. Le jour peut prendre la terminaison -ს pour indiquer le moment.'},
        {title:'Exprimer une durée avec რამდენ ხანს',example:'რამდენ ხანს დარჩებით?',explanation:'რამდენ ხანს signifie combien de temps.'},
        {title:'Exprimer une conséquence avec ამიტომ',example:'ამიტომ თბილ ტანსაცმელს წავიღებ.',explanation:'ამიტომ signifie c’est pourquoi / par conséquent.'}
      ],
      vocabulary:[
        {term:'გეგმა',latin:'ge gma',meaning:'le projet, le plan',kind:'Nom'},
        {term:'შაბათ-კვირა',latin:'shabat-kvira',meaning:'le week-end',kind:'Nom'},
        {term:'მთაში',latin:'mtashi',meaning:'à la montagne',kind:'Expression'},
        {term:'დილით',latin:'dilit',meaning:'le matin',kind:'Adverbe'},
        {term:'კვირამდე',latin:'kviramde',meaning:'jusqu’à dimanche',kind:'Expression'},
        {term:'დარჩენა',latin:'darchena',meaning:'rester',kind:'Nom verbal'},
        {term:'ცივა',latin:'tsiva',meaning:'il fait froid',kind:'Expression'},
        {term:'ამიტომ',latin:'amitom',meaning:'c’est pourquoi',kind:'Conjonction'},
        {term:'ტანსაცმელი',latin:'tansatsmeli',meaning:'les vêtements',kind:'Nom'},
        {term:'დაბრუნება',latin:'dabruneba',meaning:'le retour',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie რამდენ ხანს ?',options:['Combien de temps','À quelle heure','Où'],accepted:['Combien de temps'],explanation:'რამდენ ხანს demande une durée.'},
        {type:'text',question:'Complète : « les vêtements »',prompt:'___',accepted:['ტანსაცმელი'],solution:'ტანსაცმელი',explanation:'ტანსაცმელი signifie vêtements.'},
        {type:'text',question:'Traduis : « c’est pourquoi »',prompt:'___',accepted:['ამიტომ'],solution:'ამიტომ',explanation:'ამიტომ introduit une conséquence.'},
        {type:'choice',question:'Quel mot signifie « il fait froid » ?',options:['ცივა','ცხელი','კარგად'],accepted:['ცივა'],explanation:'ცივა signifie il fait froid.'}
      ]
    }
  }
};
