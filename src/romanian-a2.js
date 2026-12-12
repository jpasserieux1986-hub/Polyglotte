export const romanianA2Lessons = {
  A2: {
    1: {
      title:'Un weekend în Transilvania', setting:'Organiser un séjour à Brașov',
      dialogue:[
        {speaker:'Mara',original:'Ai fost vreodată la Brașov?',latin:'Ai fost vreodată la Brashov?',fr:'Es-tu déjà allé à Brașov ?'},
        {speaker:'Alex',original:'Nu, dar mi-ar plăcea să vizitez orașul și împrejurimile.',latin:'Nou, dar mi-ar plăchea să vizitez orashoul shi ymprejурimile.',fr:'Non, mais j’aimerais visiter la ville et ses environs.'},
        {speaker:'Mara',original:'Putem merge și la Castelul Bran, dacă avem timp.',latin:'Poutem merge shi la Kasteloul Bran, dakă avem timp.',fr:'Nous pouvons aussi aller au château de Bran, si nous avons le temps.'},
        {speaker:'Alex',original:'Cât durează drumul până acolo?',latin:'Kyt dourează droumoul pînă akolo?',fr:'Combien de temps dure le trajet jusque-là ?'},
        {speaker:'Mara',original:'Aproximativ patruzeci de minute cu mașina.',latin:'Aproksimativ patrouzech de minute kou mashina.',fr:'Environ quarante minutes en voiture.'},
        {speaker:'Alex',original:'Atunci ar fi bine să plecăm devreme.',latin:'Atountchi ar fi bine să plekăm devreme.',fr:'Alors, il vaudrait mieux partir tôt.'},
        {speaker:'Mara',original:'De acord. Putem lua micul dejun la pensiune înainte de plecare.',latin:'De akord. Poutem loua mikoul dejoun la pensioune ynainte de plekare.',fr:'D’accord. Nous pouvons prendre le petit-déjeuner à la pension avant de partir.'},
        {speaker:'Alex',original:'Ai rezervat deja camera?',latin:'Ai rezervat deja kamera?',fr:'As-tu déjà réservé la chambre ?'},
        {speaker:'Mara',original:'Da, am găsit o pensiune mică, aproape de centru.',latin:'Da, am găsit o pensioune mikă, aproape de chentrou.',fr:'Oui, j’ai trouvé une petite pension près du centre.'},
        {speaker:'Alex',original:'Perfect. Abia aștept să plecăm!',latin:'Perfekt. Abia ash tept să plekăm!',fr:'Parfait. J’ai hâte que nous partions !'}
      ],
      grammar:[
        {title:'Parler d’une expérience avec ai fost vreodată',example:'Ai fost vreodată la Brașov?',explanation:'Le passé composé roumain se forme avec l’auxiliaire a avea et le participe passé. Vreodată signifie déjà / un jour.'},
        {title:'Exprimer un souhait avec mi-ar plăcea',example:'Mi-ar plăcea să vizitez orașul.',explanation:'Mi-ar plăcea signifie « j’aimerais ». Le conditionnel est suivi de să + subjonctif.'},
        {title:'Exprimer une possibilité avec putem',example:'Putem merge la castel.',explanation:'Putem est la première personne du pluriel de a putea, suivi de l’infinitif.'},
        {title:'Exprimer une condition avec dacă',example:'Dacă avem timp.',explanation:'Dacă signifie si. Il introduit une condition réelle ou possible.'},
        {title:'Exprimer un conseil avec ar fi bine să',example:'Ar fi bine să plecăm devreme.',explanation:'Ar fi bine să signifie « il vaudrait mieux que ». Il est suivi du subjonctif.'}
      ],
      vocabulary:[
        {term:'vreodată',latin:'vreodată',meaning:'déjà, un jour',kind:'Adverbe'},
        {term:'împrejurimile',latin:'ymprejourimile',meaning:'les environs',kind:'Nom féminin pluriel'},
        {term:'castel',latin:'kastel',meaning:'le château',kind:'Nom neutre'},
        {term:'a dura',latin:'a doura',meaning:'durer',kind:'Verbe'},
        {term:'drumul',latin:'droumoul',meaning:'le trajet, la route',kind:'Nom masculin'},
        {term:'aproximativ',latin:'aproksimativ',meaning:'environ',kind:'Adverbe'},
        {term:'devreme',latin:'devreme',meaning:'tôt',kind:'Adverbe'},
        {term:'pensiune',latin:'pensioune',meaning:'la pension, la maison d’hôtes',kind:'Nom féminin'},
        {term:'aștepta',latin:'ashtepta',meaning:'attendre',kind:'Verbe'},
        {term:'abia aștept',latin:'abia ash tept',meaning:'j’ai hâte',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « j’aimerais » ?',options:['mi-ar plăcea','am fost','ar trebui'],accepted:['mi-ar plăcea'],explanation:'Mi-ar plăcea est le conditionnel de plăcea.'},
        {type:'text',question:'Complétez : « le château »',prompt:'___',accepted:['castel'],solution:'castel',explanation:'Castel signifie château.'},
        {type:'text',question:'Traduisez : « tôt »',prompt:'___',accepted:['devreme'],solution:'devreme',explanation:'Devreme signifie tôt.'},
        {type:'choice',question:'Que signifie ar fi bine să ?',options:['Il vaudrait mieux que','Il est certain que','Il est interdit de'],accepted:['Il vaudrait mieux que'],explanation:'Ar fi bine să introduit un conseil.'}
      ]
    },
    2: {
      title:'La serviciu', setting:'Discuter de son emploi et de son emploi du temps',
      dialogue:[
        {speaker:'Ioana',original:'Cum îți merge la noul loc de muncă?',latin:'Koum ytsi merge la noul lok de mounkă?',fr:'Comment cela se passe-t-il dans ton nouvel emploi ?'},
        {speaker:'Radu',original:'Destul de bine. Colegii sunt prietenoși și mă ajută când am nevoie.',latin:'Destoul de bine. Kolejii sou nt prieteno shi mă ajoută kynd am nevoie.',fr:'Plutôt bien. Les collègues sont sympathiques et m’aident quand j’en ai besoin.'},
        {speaker:'Ioana',original:'Lucrezi în fiecare zi la birou?',latin:'Loukrez yn fiecare zi la birou?',fr:'Travailles-tu au bureau tous les jours ?'},
        {speaker:'Radu',original:'Nu, două zile pe săptămână lucrez de acasă.',latin:'Nou, doua zile pe săptămînă loukrez de akasă.',fr:'Non, deux jours par semaine je travaille depuis chez moi.'},
        {speaker:'Ioana',original:'Îți place să lucrezi de acasă?',latin:'Ytsi plache să loukrezi de akasă?',fr:'Aimes-tu travailler depuis chez toi ?'},
        {speaker:'Radu',original:'Da, pentru că economisesc timp și pot să mă concentrez mai bine.',latin:'Da, pentru kă ekonomisesk timp shi pot să mă konchentreż mai bine.',fr:'Oui, parce que j’économise du temps et peux mieux me concentrer.'},
        {speaker:'Ioana',original:'Dar nu îți lipsește contactul cu ceilalți?',latin:'Dar nou ytsi lipsechte kontaktoul kou cheylaltsi?',fr:'Mais le contact avec les autres ne te manque-t-il pas ?'},
        {speaker:'Radu',original:'Uneori, de aceea merg la birou când avem ședințe importante.',latin:'Uneori, de acheea merg la birou kynd avem shedintse importante.',fr:'Parfois, c’est pourquoi je vais au bureau lorsque nous avons des réunions importantes.'},
        {speaker:'Ioana',original:'Mi se pare un echilibru bun.',latin:'Mi se pare oun ekilibrou boun.',fr:'Cela me semble être un bon équilibre.'},
        {speaker:'Radu',original:'Și mie. Important este să ne organizăm bine timpul.',latin:'Shi mie. Important yeste să ne organizăm bine timpoul.',fr:'À moi aussi. L’important est de bien organiser notre temps.'}
      ],
      grammar:[
        {title:'Demander comment ça se passe avec cum îți merge',example:'Cum îți merge la serviciu?',explanation:'Cum îți merge signifie « comment cela se passe-t-il pour toi ? ». Le pronom îți correspond à « te / à toi ».'},
        {title:'Exprimer une fréquence avec în fiecare',example:'În fiecare zi la birou.',explanation:'În fiecare signifie chaque. Il est suivi d’un nom au singulier.'},
        {title:'Exprimer une durée hebdomadaire avec pe săptămână',example:'Două zile pe săptămână.',explanation:'Pe săptămână signifie par semaine.'},
        {title:'Exprimer une cause avec pentru că',example:'Pentru că economisesc timp.',explanation:'Pentru că signifie parce que et introduit une explication.'},
        {title:'Exprimer une conséquence avec de aceea',example:'De aceea merg la birou.',explanation:'De aceea signifie c’est pourquoi / pour cette raison.'}
      ],
      vocabulary:[
        {term:'locul de muncă',latin:'lokoul de mounkă',meaning:'le lieu de travail, l’emploi',kind:'Expression'},
        {term:'coleg',latin:'kolej',meaning:'le collègue',kind:'Nom masculin'},
        {term:'prietenos',latin:'prietenos',meaning:'sympathique, amical',kind:'Adjectif'},
        {term:'a ajuta',latin:'a ajouta',meaning:'aider',kind:'Verbe'},
        {term:'de acasă',latin:'de akasă',meaning:'depuis la maison',kind:'Expression'},
        {term:'a economisi',latin:'a ekonomisi',meaning:'économiser',kind:'Verbe'},
        {term:'a se concentra',latin:'a se koncentra',meaning:'se concentrer',kind:'Verbe pronominal'},
        {term:'a lipsi',latin:'a lipsi',meaning:'manquer',kind:'Verbe'},
        {term:'ședință',latin:'shedintsă',meaning:'la réunion',kind:'Nom féminin'},
        {term:'echilibru',latin:'ekilibrou',meaning:'l’équilibre',kind:'Nom neutre'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « parce que » ?',options:['pentru că','de aceea','în fiecare'],accepted:['pentru că'],explanation:'Pentru că introduit une cause.'},
        {type:'text',question:'Complétez : « le collègue »',prompt:'___',accepted:['coleg'],solution:'coleg',explanation:'Coleg signifie collègue.'},
        {type:'text',question:'Traduisez : « l’équilibre »',prompt:'___',accepted:['echilibru'],solution:'echilibru',explanation:'Echilibru signifie équilibre.'},
        {type:'choice',question:'Que signifie de aceea ?',options:['C’est pourquoi','Chaque jour','Parfois'],accepted:['C’est pourquoi'],explanation:'De aceea introduit une conséquence.'}
      ]
    },
    3: {
      title:'O problemă la farmacie', setting:'Demander un produit courant à la pharmacie',
      dialogue:[
        {speaker:'Client',original:'Bună ziua. Aveți ceva pentru durerea de cap?',latin:'Boună zioua. Avets cheva pentru dourerea de kap?',fr:'Bonjour. Avez-vous quelque chose contre le mal de tête ?'},
        {speaker:'Farmacist',original:'Da. De cât timp vă doare capul?',latin:'Da. De kyt timp vă doare kapoul?',fr:'Oui. Depuis combien de temps avez-vous mal à la tête ?'},
        {speaker:'Client',original:'De ieri seară, dar durerea nu este foarte puternică.',latin:'De ieri seară, dar dourerea nou yeste foarte pouternikă.',fr:'Depuis hier soir, mais la douleur n’est pas très forte.'},
        {speaker:'Farmacist',original:'Aveți și alte simptome?',latin:'Avets shi alte simptome?',fr:'Avez-vous aussi d’autres symptômes ?'},
        {speaker:'Client',original:'Nu, doar sunt puțin obosit.',latin:'Nou, doar sou nt poutsin obosit.',fr:'Non, je suis seulement un peu fatigué.'},
        {speaker:'Farmacist',original:'Vă recomand să citiți cu atenție instrucțiunile.',latin:'Vă rekomand să chitits kou atentse instrouktsiounile.',fr:'Je vous recommande de lire attentivement les instructions.'},
        {speaker:'Client',original:'Cât de des trebuie să iau medicamentul?',latin:'Kyt de des treboue să iau medikamentoul?',fr:'À quelle fréquence dois-je prendre le médicament ?'},
        {speaker:'Farmacist',original:'Respectați doza indicată pe ambalaj.',latin:'Respektats doza indikată pe ambalaj.',fr:'Respectez la dose indiquée sur l’emballage.'},
        {speaker:'Client',original:'Dacă durerea continuă, ar trebui să merg la medic?',latin:'Dakă dourerea kontinouă, ar treboui să merg la medik?',fr:'Si la douleur continue, devrais-je consulter un médecin ?'},
        {speaker:'Farmacist',original:'Da, dacă nu vă simțiți mai bine, cereți sfatul unui medic.',latin:'Da, dakă nou vă simtsits mai bine, cherets sfatoul ounoui medik.',fr:'Oui, si vous ne vous sentez pas mieux, demandez l’avis d’un médecin.'}
      ],
      grammar:[
        {title:'Exprimer une durée avec de cât timp',example:'De cât timp vă doare capul?',explanation:'De cât timp signifie depuis combien de temps. La construction vă doare capul signifie « vous avez mal à la tête ».'},
        {title:'Exprimer une recommandation avec a recomanda să',example:'Vă recomand să citiți instrucțiunile.',explanation:'A recomanda să est suivi du subjonctif : citiți.'},
        {title:'Demander une fréquence avec cât de des',example:'Cât de des trebuie să iau medicamentul?',explanation:'Cât de des signifie à quelle fréquence. Trebuie să + subjonctif exprime l’obligation.'},
        {title:'Donner une consigne polie avec l’impératif',example:'Respectați doza indicată.',explanation:'Respectați est l’impératif de politesse ou la deuxième personne du pluriel.'},
        {title:'Exprimer une hypothèse avec ar trebui să',example:'Ar trebui să merg la medic?',explanation:'Ar trebui să signifie « je devrais ». Il est suivi du subjonctif.'}
      ],
      vocabulary:[
        {term:'durere de cap',latin:'dourere de kap',meaning:'le mal de tête',kind:'Expression'},
        {term:'a durea',latin:'a dourea',meaning:'faire mal',kind:'Verbe'},
        {term:'puternic',latin:'pouternik',meaning:'fort',kind:'Adjectif'},
        {term:'simptom',latin:'simptom',meaning:'le symptôme',kind:'Nom neutre'},
        {term:'obosit',latin:'obosit',meaning:'fatigué',kind:'Adjectif'},
        {term:'a recomanda',latin:'a rekomanda',meaning:'recommander',kind:'Verbe'},
        {term:'instrucțiuni',latin:'instrouktsiouni',meaning:'les instructions',kind:'Nom féminin pluriel'},
        {term:'doză',latin:'doză',meaning:'la dose',kind:'Nom féminin'},
        {term:'ambalaj',latin:'ambalaj',meaning:'l’emballage',kind:'Nom neutre'},
        {term:'sfat',latin:'sfat',meaning:'le conseil',kind:'Nom neutre'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « à quelle fréquence » ?',options:['cât de des','de cât timp','ce fel'],accepted:['cât de des'],explanation:'Cât de des demande la fréquence.'},
        {type:'text',question:'Complétez : « le symptôme »',prompt:'___',accepted:['simptom'],solution:'simptom',explanation:'Simptom signifie symptôme.'},
        {type:'text',question:'Traduisez : « recommander »',prompt:'___',accepted:['a recomanda'],solution:'a recomanda',explanation:'A recomanda signifie recommander.'},
        {type:'choice',question:'Que signifie ar trebui să ?',options:['Je devrais','Je sais que','Je viens de'],accepted:['Je devrais'],explanation:'Ar trebui să exprime un conseil ou une obligation atténuée.'}
      ]
    },
    4: {
      title:'Mutarea într-un apartament nou', setting:'Organiser un déménagement',
      dialogue:[
        {speaker:'Elena',original:'Ai găsit deja o firmă pentru mutare?',latin:'Ai găsit deja o firmă pentru moutare?',fr:'As-tu déjà trouvé une entreprise pour le déménagement ?'},
        {speaker:'Victor',original:'Da, am vorbit cu o firmă care ne poate ajuta sâmbătă.',latin:'Da, am vorbit kou o firmă kare ne poate ajouta sîmbătă.',fr:'Oui, j’ai parlé avec une entreprise qui peut nous aider samedi.'},
        {speaker:'Elena',original:'Câte cutii mai trebuie să pregătim?',latin:'Kîte koutii mai treboue să pregătim?',fr:'Combien de cartons devons-nous encore préparer ?'},
        {speaker:'Victor',original:'Cred că mai avem nevoie de zece sau douăsprezece.',latin:'Kred kă mai avem nevoie de zeche sau doua sprezeche.',fr:'Je crois qu’il nous en faut encore dix ou douze.'},
        {speaker:'Elena',original:'Ar trebui să împachetăm mai întâi obiectele fragile.',latin:'Ar treboui să ympakетăm mai yntîi obiektele frajile.',fr:'Nous devrions d’abord emballer les objets fragiles.'},
        {speaker:'Victor',original:'Ai dreptate. O să punem paharele și farfuriile în cutii separate.',latin:'Ai dreptate. O să pouнем paharele shi farfouriile yn koutii separate.',fr:'Tu as raison. Nous mettrons les verres et les assiettes dans des cartons séparés.'},
        {speaker:'Elena',original:'Când putem merge să luăm cheia?',latin:'Kynd poutem merge să louăm keya?',fr:'Quand pouvons-nous aller chercher la clé ?'},
        {speaker:'Victor',original:'Proprietarul ne-a spus că putem intra vineri după-amiază.',latin:'Proprietaroul ne-a spous kă poutem intra vineri după-amiază.',fr:'Le propriétaire nous a dit que nous pouvions entrer vendredi après-midi.'},
        {speaker:'Elena',original:'Perfect. Atunci avem timp să curățăm apartamentul înainte de mutare.',latin:'Perfekt. Atountchi avem timp să kourățăm apartamentoul ynainte de moutare.',fr:'Parfait. Alors nous avons le temps de nettoyer l’appartement avant le déménagement.'},
        {speaker:'Victor',original:'Da, și putem aranja mobila în weekend.',latin:'Da, shi poutem aranja mobila yn weekend.',fr:'Oui, et nous pouvons disposer les meubles pendant le week-end.'}
      ],
      grammar:[
        {title:'Exprimer une obligation atténuée avec ar trebui să',example:'Ar trebui să împachetăm obiectele fragile.',explanation:'Ar trebui să signifie « nous devrions ». Il est suivi du subjonctif.'},
        {title:'Exprimer un futur proche avec o să',example:'O să punem paharele în cutii.',explanation:'O să + subjonctif est une construction courante du futur en roumain.'},
        {title:'Exprimer une quantité approximative avec sau',example:'Zece sau douăsprezece cutii.',explanation:'Sau signifie ou et relie deux quantités possibles.'},
        {title:'Rapporter une parole avec a spune că',example:'Ne-a spus că putem intra vineri.',explanation:'A spune că introduit le discours indirect. Ne-a signifie « il nous a ».'},
        {title:'Exprimer une antériorité avec înainte de',example:'Înainte de mutare.',explanation:'Înainte de signifie avant. Il est suivi d’un nom ou d’un infinitif long.'}
      ],
      vocabulary:[
        {term:'mutare',latin:'moutare',meaning:'le déménagement',kind:'Nom féminin'},
        {term:'firmă',latin:'firmă',meaning:'l’entreprise',kind:'Nom féminin'},
        {term:'cutie',latin:'koutie',meaning:'le carton, la boîte',kind:'Nom féminin'},
        {term:'a pregăti',latin:'a pregăti',meaning:'préparer',kind:'Verbe'},
        {term:'a împacheta',latin:'a ympaketa',meaning:'emballer',kind:'Verbe'},
        {term:'fragil',latin:'frajil',meaning:'fragile',kind:'Adjectif'},
        {term:'pahar',latin:'pahar',meaning:'le verre',kind:'Nom neutre'},
        {term:'farfurie',latin:'farfourie',meaning:'l’assiette',kind:'Nom féminin'},
        {term:'proprietar',latin:'proprietar',meaning:'le propriétaire',kind:'Nom masculin'},
        {term:'a aranja',latin:'a aranja',meaning:'disposer, arranger',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure exprime le futur proche ?',options:['o să + subjonctif','am + participe','aș + infinitif'],accepted:['o să + subjonctif'],explanation:'O să + subjonctif est une forme courante du futur.'},
        {type:'text',question:'Complétez : « le déménagement »',prompt:'___',accepted:['mutare'],solution:'mutare',explanation:'Mutare signifie déménagement.'},
        {type:'text',question:'Traduisez : « fragile »',prompt:'___',accepted:['fragil'],solution:'fragil',explanation:'Fragil signifie fragile.'},
        {type:'choice',question:'Que signifie înainte de ?',options:['Avant de','Après','À côté de'],accepted:['Avant de'],explanation:'Înainte de indique l’antériorité.'}
      ]
    },
    5: {
      title:'O excursie la munte', setting:'Préparer une randonnée avec des amis',
      dialogue:[
        {speaker:'Mihai',original:'Ce părere ai despre o excursie la munte duminică?',latin:'Che părere ai despre o ekskoursie la mounte douminikă?',fr:'Que penses-tu d’une excursion à la montagne dimanche ?'},
        {speaker:'Laura',original:'Mi-ar plăcea, dar trebuie să verificăm prognoza meteo.',latin:'Mi-ar plăchea, dar treboue să verifikăm prognoza meteo.',fr:'Cela me plairait, mais nous devons vérifier la météo.'},
        {speaker:'Mihai',original:'Am văzut că vremea va fi frumoasă dimineața.',latin:'Am văzout kă vremea va fi froumoasă dimineatsa.',fr:'J’ai vu que le temps sera beau le matin.'},
        {speaker:'Laura',original:'Atunci ar fi bine să plecăm devreme, ca să evităm aglomerația.',latin:'Atountchi ar fi bine să plekăm devreme, ka să evităm aglomerația.',fr:'Alors il vaudrait mieux partir tôt afin d’éviter la foule.'},
        {speaker:'Mihai',original:'Cât durează traseul?',latin:'Kyt dourează traseoul?',fr:'Combien de temps dure le parcours ?'},
        {speaker:'Laura',original:'Aproximativ patru ore, cu o pauză la cabană.',latin:'Aproksimativ patrou ore, kou o pauză la kabană.',fr:'Environ quatre heures, avec une pause au refuge.'},
        {speaker:'Mihai',original:'Ce ar trebui să luăm cu noi?',latin:'Che ar treboui să louăm kou noi?',fr:'Que devrions-nous emporter ?'},
        {speaker:'Laura',original:'Apă, ceva de mâncare și haine potrivite pentru vreme rece.',latin:'Apă, cheva de mîn kare shi haine potrivite pentru vreme reche.',fr:'De l’eau, quelque chose à manger et des vêtements adaptés au temps froid.'},
        {speaker:'Mihai',original:'Dacă începe să plouă, ne întoarcem?',latin:'Dakă ynchepe să plouă, ne yntoarchem?',fr:'S’il commence à pleuvoir, faisons-nous demi-tour ?'},
        {speaker:'Laura',original:'Bineînțeles. Siguranța este mai importantă decât orice.',latin:'Bineynts eles. Sigourantsa yeste mai importantă dekyt orice.',fr:'Bien sûr. La sécurité est plus importante que tout.'}
      ],
      grammar:[
        {title:'Exprimer une opinion avec ce părere ai despre',example:'Ce părere ai despre o excursie?',explanation:'Ce părere ai despre… signifie « que penses-tu de… ? ».'},
        {title:'Exprimer une suggestion avec mi-ar plăcea',example:'Mi-ar plăcea să mergem la munte.',explanation:'Mi-ar plăcea est une forme conditionnelle qui exprime un souhait.'},
        {title:'Exprimer un but avec ca să',example:'Ca să evităm aglomerația.',explanation:'Ca să signifie « afin de / pour que » et est suivi du subjonctif.'},
        {title:'Exprimer une obligation avec ar trebui să',example:'Ce ar trebui să luăm cu noi?',explanation:'Ar trebui să signifie « que devrions-nous ». Il est suivi du subjonctif.'},
        {title:'Exprimer une condition avec dacă',example:'Dacă începe să plouă…',explanation:'Dacă introduit une condition. Începe să plouă signifie commencer à pleuvoir.'}
      ],
      vocabulary:[
        {term:'excursie',latin:'ekskoursie',meaning:'l’excursion',kind:'Nom féminin'},
        {term:'munte',latin:'mounte',meaning:'la montagne',kind:'Nom neutre'},
        {term:'prognoza meteo',latin:'prognoza meteo',meaning:'les prévisions météo',kind:'Expression'},
        {term:'vreme',latin:'vreme',meaning:'le temps, la météo',kind:'Nom féminin'},
        {term:'a evita',latin:'a evita',meaning:'éviter',kind:'Verbe'},
        {term:'aglomerație',latin:'aglomerație',meaning:'la foule, l’affluence',kind:'Nom féminin'},
        {term:'traseu',latin:'traseou',meaning:'le parcours, l’itinéraire',kind:'Nom neutre'},
        {term:'cabană',latin:'kabană',meaning:'le refuge, le chalet',kind:'Nom féminin'},
        {term:'potrivit',latin:'potrivit',meaning:'adapté, approprié',kind:'Adjectif'},
        {term:'siguranță',latin:'sigourantsă',meaning:'la sécurité',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « afin de » ?',options:['ca să','dacă','despre'],accepted:['ca să'],explanation:'Ca să introduit un but.'},
        {type:'text',question:'Complétez : « la montagne »',prompt:'___',accepted:['munte'],solution:'munte',explanation:'Munte signifie montagne.'},
        {type:'text',question:'Traduisez : « la sécurité »',prompt:'___',accepted:['siguranță'],solution:'siguranță',explanation:'Siguranță signifie sécurité.'},
        {type:'choice',question:'Que signifie aglomerație ?',options:['La foule','Le refuge','Le temps'],accepted:['La foule'],explanation:'Aglomerație signifie foule ou affluence.'}
      ]
    }
  }
};
