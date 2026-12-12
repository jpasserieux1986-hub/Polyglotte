export const languages = [
 {id:'albanian',name:'Albanais',levels:['A0','A1'],native:'Shqip'},
 {id:'german',name:'Allemand',levels:['A2','B1','B2'],native:'Deutsch'},
 {id:'masri',name:'Arabe égyptien',levels:['A1','A2','B1','B2'],native:'العامية المصرية'},
 {id:'sudanese',name:'Arabe soudanais',levels:['A0','A1'],native:'السودانية'},
 {id:'armenian',name:'Arménien',levels:['A0','A1'],native:'Հայերեն'},
 {id:'chinese',name:'Chinois (mandarin)',levels:['A0','A1'],native:'普通话 · Pinyin'},
 {id:'darija',name:'Darija marocain',levels:['A2','B1','B2'],native:'الدارجة المغربية'},
 {id:'farsi',name:'Farsi (persan)',levels:['A0','A1','A2'],native:'فارسی'},
 {id:'georgian',name:'Géorgien',levels:['A0','A1'],native:'ქართული'},
 {id:'greek',name:'Grec',levels:['A1','A2','B1','B2'],native:'Ελληνικά'},
 {id:'hebrew',name:'Hébreu',levels:['A1','A2','B1','B2'],native:'עברית'},
 {id:'italian',name:'Italien',levels:['A2','B1','B2','C1'],native:'Italiano'},
 {id:'japanese',name:'Japonais',levels:['A0','A1','A2'],native:'日本語'},
 {id:'dutch',name:'Néerlandais',levels:['A1','A2','B1','B2'],native:'Nederlands'},
 {id:'pashto',name:'Pachto',levels:['A0','A1'],native:'پښتو'},
 {id:'portuguese',name:'Portugais européen',levels:['A2','B1','B2','C1'],native:'Português'},
 {id:'romanian',name:'Roumain',levels:['A1','A2','B1'],native:'Română'},
 {id:'russian',name:'Russe',levels:['A0','A1','A2'],native:'Русский'},
 {id:'swahili',name:'Swahili',levels:['A0','A1','A2'],native:'Kiswahili'},
 {id:'tigrinya',name:'Tigrigna',levels:['A0','A1'],native:'ትግርኛ'},
 {id:'wolof',name:'Wolof',levels:['A0','A1','A2'],native:'Wolof'}
];
export const resources = [
 {label:'I Love Languages',url:'https://ilovelanguages.org/'},
 {label:'50study · Speak',url:'https://50study.com/app/speak.html'}
];
export const darijaResources = [
 {label:'Learn Moroccan – Traducteur',url:'https://www.learnmoroccan.com/fr/translator'}
];

export const lessonContent = {

 german: {
  A2: {
   1: {
    title:'Eine Zugreise planen',
    setting:'Am Fahrkartenschalter im Bahnhof',
    dialogue:[
     {speaker:'Der Reisende',original:'Guten Tag. Ich möchte eine Fahrkarte nach Hamburg für morgen früh kaufen.',fr:'Bonjour. Je voudrais acheter un billet pour Hambourg demain matin.'},
     {speaker:'Die Mitarbeiterin',original:'Gerne. Möchten Sie einfach oder hin und zurück fahren?',fr:'Avec plaisir. Vous souhaitez un aller simple ou un aller-retour ?'},
     {speaker:'Der Reisende',original:'Hin und zurück, bitte. Ich möchte am Sonntagabend zurückkommen.',fr:'Un aller-retour, s’il vous plaît. Je voudrais rentrer dimanche soir.'},
     {speaker:'Die Mitarbeiterin',original:'Es gibt einen direkten Zug um acht Uhr zwanzig oder einen schnelleren Zug mit Umstieg.',fr:'Il y a un train direct à huit heures vingt ou un train plus rapide avec correspondance.'},
     {speaker:'Der Reisende',original:'Wie lange dauert die Fahrt mit dem direkten Zug?',fr:'Combien de temps dure le trajet avec le train direct ?'},
     {speaker:'Die Mitarbeiterin',original:'Ungefähr drei Stunden und vierzig Minuten. Sie müssen nicht umsteigen.',fr:'Environ trois heures et quarante minutes. Vous n’avez pas besoin de changer de train.'},
     {speaker:'Der Reisende',original:'Das klingt gut. Gibt es noch einen Fensterplatz?',fr:'Cela me convient. Reste-t-il une place près de la fenêtre ?'},
     {speaker:'Die Mitarbeiterin',original:'Ja, im Großraumwagen sind noch einige Plätze frei. Möchten Sie einen reservieren?',fr:'Oui, il reste quelques places dans la voiture à sièges ouverts. Voulez-vous en réserver une ?'},
     {speaker:'Der Reisende',original:'Ja, bitte. Kann ich mit Karte bezahlen?',fr:'Oui, s’il vous plaît. Puis-je payer par carte ?'},
     {speaker:'Die Mitarbeiterin',original:'Natürlich. Hier sind Ihre Fahrkarten und die Reservierung. Gute Reise!',fr:'Bien sûr. Voici vos billets et votre réservation. Bon voyage !'}
    ],
    grammar:[
     {title:'Exprimer un souhait poli avec möchten',example:'Ich möchte eine Fahrkarte kaufen.',explanation:'Möchten est le conditionnel de mögen et sert à formuler une demande polie. Le verbe principal reste à l’infinitif en fin de proposition.'},
     {title:'Former une alternative avec oder',example:'Einfach oder hin und zurück?',explanation:'Oder relie deux possibilités. Dans une question courte sans verbe, les deux options peuvent être simplement juxtaposées.'},
     {title:'Exprimer une durée avec dauern',example:'Wie lange dauert die Fahrt?',explanation:'Wie lange demande une durée. Dauern se conjugue comme un verbe régulier : die Fahrt dauert.'},
     {title:'Exprimer l’obligation avec müssen',example:'Sie müssen nicht umsteigen.',explanation:'Müssen est un verbe modal ; l’infinitif umsteigen se place à la fin. À la forme négative, nicht müssen signifie « ne pas être obligé de ».'},
     {title:'Former une question indirecte',example:'Wissen Sie, ob noch Plätze frei sind?',explanation:'Après ob (« si »), le verbe conjugué se place à la fin de la proposition subordonnée.'}
    ],
    vocabulary:[
     {term:'die Fahrkarte',meaning:'le billet de transport',kind:'Nom féminin · Pluriel : die Fahrkarten'},
     {term:'der Fahrkartenschalter',meaning:'le guichet des billets',kind:'Nom masculin · Pluriel : die Fahrkartenschalter'},
     {term:'hin und zurück',meaning:'aller-retour',kind:'Expression'},
     {term:'der Umstieg',meaning:'la correspondance',kind:'Nom masculin · Pluriel : die Umstiege'},
     {term:'umsteigen',meaning:'changer de train / de transport',kind:'Verbe séparable'},
     {term:'direkt',meaning:'direct',kind:'Adjectif / adverbe'},
     {term:'ungefähr',meaning:'environ',kind:'Adverbe'},
     {term:'der Fensterplatz',meaning:'la place près de la fenêtre',kind:'Nom masculin · Pluriel : die Fensterplätze'},
     {term:'reservieren',meaning:'réserver',kind:'Verbe régulier'},
     {term:'bezahlen',meaning:'payer',kind:'Verbe régulier'}
    ],
    exercises:[
     {type:'choice',question:'Comment dit-on « un aller-retour » ?',options:['hin und zurück','einfach','der Umstieg'],accepted:['hin und zurück'],explanation:'Hin und zurück signifie « aller-retour ».'},
     {type:'text',question:'Complétez : « Je voudrais acheter un billet. »',prompt:'Ich ___ eine Fahrkarte kaufen.',accepted:['möchte'],solution:'möchte',explanation:'Möchte exprime un souhait poli à la première personne.'},
     {type:'text',question:'Traduisez : « Vous devez changer de train. »',prompt:'Sie müssen ___.',accepted:['umsteigen'],solution:'umsteigen',explanation:'Après müssen, le verbe reste à l’infinitif en fin de proposition.'},
     {type:'choice',question:'Où se place le verbe après ob dans une subordonnée ?',options:['En première position','En deuxième position','À la fin'],accepted:['À la fin'],explanation:'Dans une subordonnée introduite par ob, le verbe conjugué va à la fin.'}
    ]
   },
   2: {
    title:'Eine Wohnung besichtigen',
    setting:'Lors d’une visite d’appartement à Leipzig',
    dialogue:[
     {speaker:'Die Interessentin',original:'Guten Tag, ich bin wegen der Wohnung hier. Ist sie noch zu haben?',fr:'Bonjour, je viens pour l’appartement. Est-il toujours disponible ?'},
     {speaker:'Der Vermieter',original:'Ja, natürlich. Kommen Sie bitte herein. Die Wohnung ist im zweiten Stock.',fr:'Oui, bien sûr. Entrez, je vous prie. L’appartement est au deuxième étage.'},
     {speaker:'Die Interessentin',original:'Wie groß ist die Wohnung und wie viele Zimmer hat sie?',fr:'Quelle est la superficie de l’appartement et combien a-t-il de pièces ?'},
     {speaker:'Der Vermieter',original:'Sie ist fünfundsechzig Quadratmeter groß und hat zwei Zimmer, eine Küche und ein Bad.',fr:'Il fait soixante-cinq mètres carrés et comprend deux pièces, une cuisine et une salle de bains.'},
     {speaker:'Die Interessentin',original:'Sind die Heizkosten schon in der Miete enthalten?',fr:'Les charges de chauffage sont-elles déjà comprises dans le loyer ?'},
     {speaker:'Der Vermieter',original:'Nein, die kommen noch dazu. Die Nebenkosten sind aber relativ niedrig.',fr:'Non, elles s’ajoutent. Les charges annexes sont toutefois relativement faibles.'},
     {speaker:'Die Interessentin',original:'Gibt es auch einen Balkon? Ich arbeite oft zu Hause und brauche etwas frische Luft.',fr:'Y a-t-il aussi un balcon ? Je travaille souvent chez moi et j’ai besoin d’un peu d’air frais.'},
     {speaker:'Der Vermieter',original:'Ja, der Balkon geht zum Innenhof. Dort ist es ziemlich ruhig.',fr:'Oui, le balcon donne sur la cour intérieure. C’est assez calme là-bas.'},
     {speaker:'Die Interessentin',original:'Das gefällt mir. Ab wann könnte ich einziehen?',fr:'Cela me plaît. À partir de quand pourrais-je emménager ?'},
     {speaker:'Der Vermieter',original:'Ab dem ersten nächsten Monats. Wenn Sie möchten, können wir morgen den Vertrag besprechen.',fr:'À partir du premier du mois prochain. Si vous le souhaitez, nous pouvons discuter du contrat demain.'}
    ],
    grammar:[
     {title:'Demander si quelque chose est disponible avec noch',example:'Ist die Wohnung noch zu haben?',explanation:'Noch signifie ici « encore ». L’expression zu haben sein est une manière courante de demander si un logement est toujours disponible.'},
     {title:'Exprimer une superficie avec groß sein',example:'Die Wohnung ist 65 Quadratmeter groß.',explanation:'La mesure précède l’adjectif groß. Quadratmeter reste généralement invariable après un nombre.'},
     {title:'Parler d’un coût supplémentaire avec dazukommen',example:'Die Heizkosten kommen noch dazu.',explanation:'Dazukommen est un verbe séparable : au présent, dazu se place en fin de proposition.'},
     {title:'Exprimer un besoin avec brauchen',example:'Ich brauche etwas frische Luft.',explanation:'Brauchen est suivi directement du complément. Devant un nom féminin à l’accusatif, l’adjectif prend ici la terminaison -e.'},
     {title:'Exprimer une condition avec wenn',example:'Wenn Sie möchten, können wir morgen sprechen.',explanation:'Wenn introduit une subordonnée conditionnelle ; le verbe conjugué se place à la fin de cette subordonnée.'}
    ],
    vocabulary:[
     {term:'die Wohnung',meaning:'l’appartement',kind:'Nom féminin · Pluriel : die Wohnungen'},
     {term:'der Vermieter',meaning:'le propriétaire bailleur',kind:'Nom masculin · Féminin : die Vermieterin'},
     {term:'der Stock',meaning:'l’étage',kind:'Nom masculin · Pluriel : die Stockwerke'},
     {term:'der Quadratmeter',meaning:'le mètre carré',kind:'Nom masculin · Pluriel : die Quadratmeter'},
     {term:'die Heizkosten',meaning:'les frais de chauffage',kind:'Nom féminin pluriel'},
     {term:'die Nebenkosten',meaning:'les charges annexes',kind:'Nom féminin pluriel'},
     {term:'der Innenhof',meaning:'la cour intérieure',kind:'Nom masculin · Pluriel : die Innenhöfe'},
     {term:'einziehen',meaning:'emménager',kind:'Verbe séparable'},
     {term:'der Vertrag',meaning:'le contrat',kind:'Nom masculin · Pluriel : die Verträge'},
     {term:'ruhig',meaning:'calme',kind:'Adjectif'}
    ],
    exercises:[
     {type:'choice',question:'Que signifie « die Nebenkosten » ?',options:['Les charges annexes','Le dépôt de garantie','Le loyer mensuel'],accepted:['Les charges annexes'],explanation:'Nebenkosten désigne les charges qui s’ajoutent au loyer.'},
     {type:'text',question:'Complétez : « Les frais de chauffage s’ajoutent. »',prompt:'Die Heizkosten kommen noch ___.',accepted:['dazu'],solution:'dazu',explanation:'Dazukommen est séparable ; dazu se place à la fin.'},
     {type:'text',question:'Traduisez : « Si vous le souhaitez… »',prompt:'Wenn Sie ___',accepted:['möchten'],solution:'möchten',explanation:'Möchten est le verbe conjugué placé à la fin de la subordonnée en wenn.'},
     {type:'choice',question:'Où se place le verbe conjugué dans une subordonnée introduite par wenn ?',options:['Au début','À la fin','En deuxième position'],accepted:['À la fin'],explanation:'Le verbe conjugué se place à la fin de la proposition subordonnée.'}
    ]
   },
   3: {
    title:'Einen Arzttermin vereinbaren',
    setting:'Au téléphone, dans un cabinet médical',
    dialogue:[
     {speaker:'Die Patientin',original:'Guten Morgen. Ich möchte gern einen Termin vereinbaren.',fr:'Bonjour. Je voudrais prendre rendez-vous.'},
     {speaker:'Die Mitarbeiterin',original:'Guten Morgen. Waren Sie schon einmal bei uns?',fr:'Bonjour. Êtes-vous déjà venue chez nous ?'},
     {speaker:'Die Patientin',original:'Nein, das ist mein erster Besuch. Ich bin vor zwei Wochen nach Dresden gezogen.',fr:'Non, c’est ma première visite. J’ai déménagé à Dresde il y a deux semaines.'},
     {speaker:'Die Mitarbeiterin',original:'In Ordnung. Was fehlt Ihnen denn?',fr:'Très bien. Qu’est-ce qui vous arrive ?'},
     {speaker:'Die Patientin',original:'Seit einigen Tagen habe ich Husten und fühle mich sehr müde.',fr:'Depuis quelques jours, je tousse et je me sens très fatiguée.'},
     {speaker:'Die Mitarbeiterin',original:'Dann wäre ein Termin morgen um halb zehn möglich. Passt Ihnen das?',fr:'Dans ce cas, un rendez-vous demain à neuf heures et demie serait possible. Cela vous convient-il ?'},
     {speaker:'Die Patientin',original:'Morgen früh kann ich leider nicht. Haben Sie am Nachmittag noch etwas frei?',fr:'Demain matin, malheureusement, je ne peux pas. Avez-vous encore une disponibilité l’après-midi ?'},
     {speaker:'Die Mitarbeiterin',original:'Ja, um fünfzehn Uhr vierzig. Bitte bringen Sie Ihre Versicherungskarte mit.',fr:'Oui, à quinze heures quarante. Veuillez apporter votre carte d’assurance maladie.'},
     {speaker:'Die Patientin',original:'Das passt gut. Muss ich vorher etwas ausfüllen?',fr:'Cela me convient. Dois-je remplir quelque chose avant ?'},
     {speaker:'Die Mitarbeiterin',original:'Nein, das können Sie bei uns machen. Wir sehen uns morgen. Auf Wiederhören!',fr:'Non, vous pourrez le faire chez nous. À demain. Au revoir !'}
    ],
    grammar:[
     {title:'Prendre rendez-vous avec einen Termin vereinbaren',example:'Ich möchte einen Termin vereinbaren.',explanation:'Vereinbaren est un verbe régulier. Termin est masculin et prend l’accusatif après möchten : einen Termin.'},
     {title:'Parler d’une expérience avec schon einmal',example:'Waren Sie schon einmal bei uns?',explanation:'Schon einmal signifie « déjà, une fois ». Le parfait ou le prétérit permet de demander si une expérience a eu lieu auparavant.'},
     {title:'Indiquer une durée qui continue avec seit',example:'Seit einigen Tagen habe ich Husten.',explanation:'Seit indique un point de départ dans le passé qui se prolonge dans le présent. Il est suivi du datif.'},
     {title:'Exprimer une possibilité polie avec wäre',example:'Ein Termin morgen wäre möglich.',explanation:'Wäre est le Konjunktiv II de sein. Il adoucit une proposition : « serait possible ».'},
     {title:'Demander une obligation avec müssen',example:'Muss ich etwas ausfüllen?',explanation:'À la première personne du singulier, müssen devient muss. Le verbe principal reste à l’infinitif en fin de phrase.'}
    ],
    vocabulary:[
     {term:'der Termin',meaning:'le rendez-vous',kind:'Nom masculin · Pluriel : die Termine'},
     {term:'vereinbaren',meaning:'convenir de, prendre (un rendez-vous)',kind:'Verbe régulier'},
     {term:'der Besuch',meaning:'la visite',kind:'Nom masculin · Pluriel : die Besuche'},
     {term:'umziehen',meaning:'déménager',kind:'Verbe séparable'},
     {term:'der Husten',meaning:'la toux',kind:'Nom masculin'},
     {term:'sich fühlen',meaning:'se sentir',kind:'Verbe pronominal'},
     {term:'müde',meaning:'fatigué',kind:'Adjectif'},
     {term:'die Versicherungskarte',meaning:'la carte d’assurance maladie',kind:'Nom féminin · Pluriel : die Versicherungskarten'},
     {term:'ausfüllen',meaning:'remplir (un formulaire)',kind:'Verbe séparable'},
     {term:'passen',meaning:'convenir, aller',kind:'Verbe régulier'}
    ],
    exercises:[
     {type:'choice',question:'Quelle préposition exprime une durée commencée dans le passé et toujours en cours ?',options:['seit','für','nach'],accepted:['seit'],explanation:'Seit indique une situation qui a commencé dans le passé et continue.'},
     {type:'text',question:'Complétez : « Je voudrais prendre rendez-vous. »',prompt:'Ich möchte einen Termin ___.',accepted:['vereinbaren'],solution:'vereinbaren',explanation:'Vereinbaren signifie « convenir de » ou « prendre rendez-vous ».'},
     {type:'text',question:'Traduisez : « Dois-je remplir quelque chose ? »',prompt:'Muss ich etwas ___?',accepted:['ausfüllen'],solution:'ausfüllen',explanation:'Après müssen, le verbe reste à l’infinitif.'},
     {type:'choice',question:'Que signifie « wäre möglich » ?',options:['était obligatoire','serait possible','est déjà confirmé'],accepted:['serait possible'],explanation:'Wäre est le Konjunktiv II de sein.'}
    ]
   },
   4: {
    title:'Eine Wanderung organisieren',
    setting:'Dans un office de tourisme en Bavière',
    dialogue:[
     {speaker:'Der Wanderer',original:'Guten Tag. Wir möchten morgen eine leichte Wanderung machen.',fr:'Bonjour. Nous aimerions faire une randonnée facile demain.'},
     {speaker:'Die Mitarbeiterin',original:'Dann empfehle ich Ihnen den Weg zum See. Er ist ungefähr acht Kilometer lang.',fr:'Dans ce cas, je vous recommande le chemin qui mène au lac. Il fait environ huit kilomètres.'},
     {speaker:'Der Wanderer',original:'Ist der Weg auch für Kinder geeignet?',fr:'Le chemin convient-il aussi aux enfants ?'},
     {speaker:'Die Mitarbeiterin',original:'Ja, er ist nicht besonders steil und unterwegs gibt es mehrere Bänke.',fr:'Oui, il n’est pas particulièrement raide et il y a plusieurs bancs en chemin.'},
     {speaker:'Der Wanderer',original:'Wie wird das Wetter morgen? Wir möchten lieber nicht im Regen laufen.',fr:'Quel temps fera-t-il demain ? Nous préférerions ne pas marcher sous la pluie.'},
     {speaker:'Die Mitarbeiterin',original:'Am Vormittag soll es sonnig sein, aber am Nachmittag kann es Gewitter geben.',fr:'Le matin, le temps devrait être ensoleillé, mais l’après-midi il pourrait y avoir des orages.'},
     {speaker:'Der Wanderer',original:'Dann sollten wir früh losgehen. Wo beginnt der Weg?',fr:'Alors nous devrions partir tôt. Où commence le chemin ?'},
     {speaker:'Die Mitarbeiterin',original:'Direkt hinter dem Parkplatz am Sportzentrum. Dort können Sie auch eine Karte bekommen.',fr:'Juste derrière le parking du centre sportif. Vous pourrez aussi y obtenir une carte.'},
     {speaker:'Der Wanderer',original:'Brauchen wir besondere Schuhe oder reicht normales Schuhwerk?',fr:'Avons-nous besoin de chaussures particulières ou des chaussures ordinaires suffisent-elles ?'},
     {speaker:'Die Mitarbeiterin',original:'Feste Schuhe sind besser, besonders wenn der Weg nach dem Regen noch nass ist.',fr:'Des chaussures solides sont préférables, surtout si le chemin est encore humide après la pluie.'}
    ],
    grammar:[
     {title:'Faire une recommandation avec empfehlen',example:'Ich empfehle Ihnen den Weg zum See.',explanation:'Empfehlen se construit avec un complément au datif pour la personne (Ihnen) et un complément à l’accusatif pour ce qui est recommandé (den Weg).'},
     {title:'Exprimer l’aptitude avec geeignet sein für',example:'Ist der Weg für Kinder geeignet?',explanation:'Geeignet signifie « adapté ». La préposition für est suivie de l’accusatif.'},
     {title:'Exprimer une possibilité avec können',example:'Am Nachmittag kann es Gewitter geben.',explanation:'Können est un modal ; le verbe principal à l’infinitif se place à la fin.'},
     {title:'Exprimer un conseil avec sollten',example:'Wir sollten früh losgehen.',explanation:'Sollten est le Konjunktiv II de sollen et sert à donner un conseil. Le verbe principal reste à l’infinitif en fin de phrase.'},
     {title:'Exprimer une condition temporelle avec wenn',example:'Wenn der Weg noch nass ist, ...',explanation:'Wenn peut signifier « si » ou « lorsque ». Le verbe conjugué se place à la fin de la subordonnée.'}
    ],
    vocabulary:[
     {term:'die Wanderung',meaning:'la randonnée',kind:'Nom féminin · Pluriel : die Wanderungen'},
     {term:'der Wanderweg',meaning:'le sentier de randonnée',kind:'Nom masculin · Pluriel : die Wanderwege'},
     {term:'empfehlen',meaning:'recommander',kind:'Verbe irrégulier'},
     {term:'geeignet',meaning:'adapté, approprié',kind:'Adjectif'},
     {term:'steil',meaning:'raide',kind:'Adjectif'},
     {term:'die Bank',meaning:'le banc',kind:'Nom féminin · Pluriel : die Bänke'},
     {term:'das Gewitter',meaning:'l’orage',kind:'Nom neutre · Pluriel : die Gewitter'},
     {term:'losgehen',meaning:'partir, se mettre en route',kind:'Verbe séparable'},
     {term:'fest',meaning:'solide, robuste',kind:'Adjectif'},
     {term:'nass',meaning:'mouillé, humide',kind:'Adjectif'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « donner un conseil » dans ce contexte ?',options:['Wir sollten ...','Wir müssen ...','Wir dürfen ...'],accepted:['Wir sollten ...'],explanation:'Sollten exprime ici un conseil plutôt qu’une obligation stricte.'},
     {type:'text',question:'Complétez : « Le chemin convient aux enfants. »',prompt:'Der Weg ist für Kinder ___.',accepted:['geeignet'],solution:'geeignet',explanation:'Geeignet signifie « adapté ».'},
     {type:'text',question:'Traduisez : « Nous devrions partir tôt. »',prompt:'Wir sollten früh ___.',accepted:['losgehen'],solution:'losgehen',explanation:'Après sollten, l’infinitif losgehen se place en fin de phrase.'},
     {type:'choice',question:'Quelle préposition est suivie de l’accusatif dans « für Kinder » ?',options:['für','mit','bei'],accepted:['für'],explanation:'Für est toujours suivi de l’accusatif.'}
    ]
   },
   5: {
    title:'Über Arbeitszeiten sprechen',
    setting:'Discussion avec une responsable au bureau',
    dialogue:[
     {speaker:'Der Mitarbeiter',original:'Hätten Sie kurz Zeit? Ich würde gern über meine Arbeitszeiten sprechen.',fr:'Auriez-vous un instant ? J’aimerais parler de mes horaires de travail.'},
     {speaker:'Die Chefin',original:'Natürlich. Was möchten Sie ändern?',fr:'Bien sûr. Que souhaiteriez-vous changer ?'},
     {speaker:'Der Mitarbeiter',original:'Ich würde gern zweimal pro Woche früher anfangen, damit ich am Nachmittag meine Tochter abholen kann.',fr:'J’aimerais commencer plus tôt deux fois par semaine afin de pouvoir aller chercher ma fille l’après-midi.'},
     {speaker:'Die Chefin',original:'An welchen Tagen wäre das für Sie am besten?',fr:'Quels jours cela vous conviendrait-il le mieux ?'},
     {speaker:'Der Mitarbeiter',original:'Am Dienstag und Donnerstag. An diesen Tagen kann ich schon um sieben Uhr anfangen.',fr:'Le mardi et le jeudi. Ces jours-là, je peux commencer dès sept heures.'},
     {speaker:'Die Chefin',original:'Das könnte funktionieren, wenn Ihre Aufgaben trotzdem rechtzeitig erledigt werden.',fr:'Cela pourrait fonctionner si vos tâches sont tout de même terminées à temps.'},
     {speaker:'Der Mitarbeiter',original:'Das ist kein Problem. Ich kann die Besprechungen auf den Vormittag legen.',fr:'Ce n’est pas un problème. Je peux placer les réunions le matin.'},
     {speaker:'Die Chefin',original:'Gut. Sprechen Sie bitte auch mit Ihrem Team, bevor wir den Plan ändern.',fr:'Très bien. Parlez aussi avec votre équipe avant que nous changions le planning.'},
     {speaker:'Der Mitarbeiter',original:'Mache ich. Können wir die neue Regelung zunächst einen Monat lang ausprobieren?',fr:'Je le ferai. Pouvons-nous essayer cette nouvelle organisation pendant un mois pour commencer ?'},
     {speaker:'Die Chefin',original:'Einverstanden. Wenn es für alle gut klappt, behalten wir die Regelung bei.',fr:'D’accord. Si cela fonctionne bien pour tout le monde, nous conserverons cette organisation.'}
    ],
    grammar:[
     {title:'Formuler une demande avec le Konjunktiv II',example:'Hätten Sie kurz Zeit?',explanation:'Hätten est le Konjunktiv II de haben. Il rend la question plus polie qu’une formulation directe.'},
     {title:'Exprimer un souhait avec würde gern',example:'Ich würde gern früher anfangen.',explanation:'Würde + infinitif permet d’exprimer un souhait ou une préférence de façon nuancée. L’infinitif se place à la fin.'},
     {title:'Exprimer un objectif avec damit',example:'..., damit ich meine Tochter abholen kann.',explanation:'Damit introduit une proposition de but. Le verbe conjugué se place à la fin ; avec un modal, les deux verbes sont regroupés en fin de proposition.'},
     {title:'Parler d’une possibilité avec könnte',example:'Das könnte funktionieren.',explanation:'Könnte est le Konjunktiv II de können. Il exprime une possibilité prudente : « cela pourrait fonctionner ».'},
     {title:'Exprimer une durée avec lang',example:'Einen Monat lang ausprobieren.',explanation:'La durée + lang indique pendant combien de temps une action se déroule. L’expression se place généralement après le complément de durée.'}
    ],
    vocabulary:[
     {term:'die Arbeitszeit',meaning:'le temps de travail, les horaires',kind:'Nom féminin · Pluriel : die Arbeitszeiten'},
     {term:'früher',meaning:'plus tôt',kind:'Adverbe comparatif de früh'},
     {term:'abholen',meaning:'aller chercher, récupérer',kind:'Verbe séparable'},
     {term:'die Aufgabe',meaning:'la tâche',kind:'Nom féminin · Pluriel : die Aufgaben'},
     {term:'rechtzeitig',meaning:'à temps',kind:'Adverbe'},
     {term:'die Besprechung',meaning:'la réunion',kind:'Nom féminin · Pluriel : die Besprechungen'},
     {term:'das Team',meaning:'l’équipe',kind:'Nom neutre · Pluriel : die Teams'},
     {term:'die Regelung',meaning:'la disposition, l’organisation',kind:'Nom féminin · Pluriel : die Regelungen'},
     {term:'ausprobieren',meaning:'essayer, tester',kind:'Verbe séparable'},
     {term:'beibehalten',meaning:'conserver, maintenir',kind:'Verbe irrégulier et séparable'}
    ],
    exercises:[
     {type:'choice',question:'Quelle forme rend une demande plus polie ?',options:['Hätten Sie ...?','Haben Sie ...!','Sie haben ...'],accepted:['Hätten Sie ...?'],explanation:'Le Konjunktiv II adoucit la demande.'},
     {type:'text',question:'Complétez : « afin que je puisse aller chercher ma fille »',prompt:'damit ich meine Tochter ___ kann',accepted:['abholen'],solution:'abholen',explanation:'Avec damit, le verbe principal se place à la fin, avant le modal conjugué.'},
     {type:'text',question:'Traduisez : « Cela pourrait fonctionner. »',prompt:'Das ___ funktionieren.',accepted:['könnte'],solution:'könnte',explanation:'Könnte est le Konjunktiv II de können.'},
     {type:'choice',question:'Que signifie « einen Monat lang » ?',options:['dans un mois','pendant un mois','depuis un mois'],accepted:['pendant un mois'],explanation:'Une durée suivie de lang indique « pendant ».'}
    ]
   }
  }
  ,
  B1: {
   1: {
    title:'Ein Vorstellungsgespräch führen',
    setting:'Entretien pour un poste dans une entreprise de services à Cologne',
    dialogue:[
     {speaker:'Die Personalverantwortliche',original:'Schön, dass Sie heute Zeit für das Gespräch gefunden haben. Können Sie kurz etwas über Ihren beruflichen Werdegang erzählen?',fr:'Nous sommes ravis que vous ayez trouvé le temps de venir aujourd’hui. Pouvez-vous nous parler brièvement de votre parcours professionnel ?'},
     {speaker:'Der Bewerber',original:'Gerne. Nach meiner Ausbildung habe ich drei Jahre im Kundenservice gearbeitet und danach ein kleines Team geleitet.',fr:'Avec plaisir. Après ma formation, j’ai travaillé trois ans au service clientèle, puis j’ai dirigé une petite équipe.'},
     {speaker:'Die Personalverantwortliche',original:'Was hat Sie dazu bewogen, sich gerade bei unserem Unternehmen zu bewerben?',fr:'Qu’est-ce qui vous a poussé à postuler précisément dans notre entreprise ?'},
     {speaker:'Der Bewerber',original:'Mich interessiert besonders, dass Sie Weiterbildung fördern und Ihren Mitarbeitenden Verantwortung übertragen.',fr:'Ce qui m’intéresse particulièrement, c’est que vous encouragez la formation continue et confiez des responsabilités à vos employés.'},
     {speaker:'Die Personalverantwortliche',original:'Wie gehen Sie damit um, wenn mehrere Aufgaben gleichzeitig erledigt werden müssen?',fr:'Comment gérez-vous les situations où plusieurs tâches doivent être effectuées en même temps ?'},
     {speaker:'Der Bewerber',original:'Zuerst kläre ich, was dringend ist. Falls nötig, bespreche ich die Prioritäten mit meiner Vorgesetzten.',fr:'Je commence par déterminer ce qui est urgent. Si nécessaire, je discute des priorités avec ma supérieure.'},
     {speaker:'Die Personalverantwortliche',original:'Können Sie auch ein Beispiel für eine schwierige Situation nennen, die Sie gelöst haben?',fr:'Pouvez-vous également donner un exemple de situation difficile que vous avez résolue ?'},
     {speaker:'Der Bewerber',original:'Ein Kunde war unzufrieden, obwohl wir die vereinbarte Leistung erbracht hatten. Ich habe mir seine Kritik angehört und eine zusätzliche Lösung vorgeschlagen.',fr:'Un client était mécontent alors que nous avions fourni la prestation convenue. J’ai écouté ses critiques et proposé une solution complémentaire.'},
     {speaker:'Die Personalverantwortliche',original:'Das klingt interessant. Haben Sie noch Fragen zu der Stelle oder zum Team?',fr:'C’est intéressant. Avez-vous encore des questions sur le poste ou sur l’équipe ?'},
     {speaker:'Der Bewerber',original:'Ja, mich würde interessieren, wie die Einarbeitung organisiert ist und wann Sie eine Entscheidung treffen möchten.',fr:'Oui, j’aimerais savoir comment est organisée la période d’intégration et quand vous souhaiteriez prendre une décision.'}
    ],
    grammar:[
     {title:'Exprimer une concession avec obwohl',example:'Obwohl der Kunde unzufrieden war, blieb ich ruhig.',explanation:'Obwohl introduit une subordonnée concessive. Le verbe conjugué se place à la fin de cette subordonnée.'},
     {title:'Exprimer une hypothèse avec falls',example:'Falls nötig, bespreche ich die Prioritäten.',explanation:'Falls signifie « au cas où / si ». La subordonnée peut être placée en tête ; le verbe conjugué vient alors à la fin.'},
     {title:'Construire une proposition relative au nominatif',example:'Ein Team, das gut zusammenarbeitet, ...',explanation:'Das reprend un nom neutre et introduit une relative. Le verbe conjugué de la relative se place à la fin.'},
     {title:'Exprimer une action antérieure au passé composé',example:'Ich habe drei Jahre gearbeitet.',explanation:'Le Perfekt se forme avec haben ou sein + participe passé. Le participe se place à la fin de la proposition.'},
     {title:'Demander poliment avec würde gern',example:'Mich würde interessieren, ...',explanation:'Le Konjunktiv II de werden (würde) permet de formuler une question ou un intérêt avec davantage de distance et de politesse.'}
    ],
    vocabulary:[
     {term:'der Werdegang',meaning:'le parcours professionnel',kind:'Nom masculin · Pluriel : die Werdegänge'},
     {term:'die Ausbildung',meaning:'la formation professionnelle',kind:'Nom féminin · Pluriel : die Ausbildungen'},
     {term:'der Kundenservice',meaning:'le service clientèle',kind:'Nom masculin'},
     {term:'die Verantwortung',meaning:'la responsabilité',kind:'Nom féminin'},
     {term:'die Weiterbildung',meaning:'la formation continue',kind:'Nom féminin · Pluriel : die Weiterbildungen'},
     {term:'die Aufgabe',meaning:'la tâche',kind:'Nom féminin · Pluriel : die Aufgaben'},
     {term:'die Priorität',meaning:'la priorité',kind:'Nom féminin · Pluriel : die Prioritäten'},
     {term:'die Vorgesetzte',meaning:'la supérieure hiérarchique',kind:'Nom féminin'},
     {term:'die Kritik',meaning:'la critique',kind:'Nom féminin'},
     {term:'die Einarbeitung',meaning:'la période d’intégration',kind:'Nom féminin'}
    ],
    exercises:[
     {type:'choice',question:'Où se place le verbe conjugué après obwohl ?',options:['Au début','À la fin de la subordonnée','En deuxième position'],accepted:['À la fin de la subordonnée'],explanation:'Obwohl introduit une subordonnée, dont le verbe conjugué va à la fin.'},
     {type:'text',question:'Complétez : « Au cas où ce serait nécessaire… »',prompt:'Falls ___, bespreche ich es.',accepted:['nötig'],solution:'nötig',explanation:'Falls nötig est une formule elliptique courante : « si nécessaire ».'},
     {type:'text',question:'Transformez en relative : « ein Team; es arbeitet gut zusammen »',prompt:'Ein Team, ___ gut zusammenarbeitet, ...',accepted:['das'],solution:'das',explanation:'Das reprend Team, nom neutre singulier.'},
     {type:'choice',question:'Quel auxiliaire est utilisé dans « Ich habe gearbeitet » ?',options:['sein','haben','werden'],accepted:['haben'],explanation:'Arbeiten forme le Perfekt avec haben.'}
    ]
   },
   2: {
    title:'Eine Reparatur in der Wohnung verlangen',
    setting:'Échange avec le propriétaire après une fuite d’eau',
    dialogue:[
     {speaker:'Die Mieterin',original:'Guten Tag, ich rufe an, weil es seit gestern unter der Küchenspüle tropft.',fr:'Bonjour, je vous appelle parce que cela fuit sous l’évier de la cuisine depuis hier.'},
     {speaker:'Der Vermieter',original:'Haben Sie schon versucht, das Wasser abzustellen?',fr:'Avez-vous déjà essayé de couper l’eau ?'},
     {speaker:'Die Mieterin',original:'Ja, ich habe das Ventil zugedreht, aber die Stelle ist immer noch feucht.',fr:'Oui, j’ai fermé la vanne, mais l’endroit est toujours humide.'},
     {speaker:'Der Vermieter',original:'Dann muss sich das wahrscheinlich ein Installateur ansehen.',fr:'Dans ce cas, un plombier doit probablement venir examiner cela.'},
     {speaker:'Die Mieterin',original:'Könnten Sie bitte jemanden beauftragen? Ich möchte vermeiden, dass der Schaden größer wird.',fr:'Pourriez-vous faire intervenir quelqu’un, s’il vous plaît ? Je voudrais éviter que les dégâts s’aggravent.'},
     {speaker:'Der Vermieter',original:'Natürlich. Ich werde heute noch bei einer Sanitärfirma anrufen.',fr:'Bien sûr. Je vais appeler une entreprise de plomberie aujourd’hui même.'},
     {speaker:'Die Mieterin',original:'Wissen Sie schon, wann der Handwerker kommen kann? Ich muss meine Arbeitszeit planen.',fr:'Savez-vous déjà quand l’artisan pourra venir ? Je dois organiser mes horaires de travail.'},
     {speaker:'Der Vermieter',original:'Er hat morgen Vormittag Zeit. Wäre zwischen neun und elf Uhr für Sie möglich?',fr:'Il est disponible demain matin. Serait-ce possible pour vous entre neuf et onze heures ?'},
     {speaker:'Die Mieterin',original:'Ja, das passt. Bitte sagen Sie ihm, dass er vorher kurz klingeln soll.',fr:'Oui, cela me convient. Dites-lui, s’il vous plaît, de sonner brièvement avant.'},
     {speaker:'Der Vermieter',original:'Mache ich. Danke, dass Sie mich sofort informiert haben.',fr:'Je le ferai. Merci de m’avoir informé immédiatement.'}
    ],
    grammar:[
     {title:'Justifier avec weil',example:'Ich rufe an, weil es tropft.',explanation:'Weil introduit une cause. Le verbe conjugué se place à la fin de la subordonnée.'},
     {title:'Exprimer une action commencée dans le passé avec seit',example:'Es tropft seit gestern.',explanation:'Seit indique le point de départ d’une situation qui continue. Il peut être suivi d’un repère temporel au datif.'},
     {title:'Formuler une demande atténuée avec könnten',example:'Könnten Sie bitte jemanden beauftragen?',explanation:'Könnten est le Konjunktiv II de können. Il transforme une demande directe en requête polie.'},
     {title:'Exprimer une conséquence redoutée avec dass',example:'..., dass der Schaden größer wird.',explanation:'Dass introduit une complétive. Le verbe conjugué se place à la fin.'},
     {title:'Rapporter une consigne avec sollen',example:'Er soll vorher klingeln.',explanation:'Sollen peut rapporter une consigne ou une demande. L’infinitif se place à la fin de la proposition.'}
    ],
    vocabulary:[
     {term:'die Küchenspüle',meaning:'l’évier de cuisine',kind:'Nom féminin · Pluriel : die Küchenspülen'},
     {term:'tropfen',meaning:'goutter, fuir goutte à goutte',kind:'Verbe régulier'},
     {term:'das Ventil',meaning:'la vanne',kind:'Nom neutre · Pluriel : die Ventile'},
     {term:'feucht',meaning:'humide',kind:'Adjectif'},
     {term:'der Installateur',meaning:'le plombier / installateur',kind:'Nom masculin · Féminin : die Installateurin'},
     {term:'beauftragen',meaning:'charger quelqu’un d’une mission',kind:'Verbe régulier'},
     {term:'der Schaden',meaning:'le dégât, le dommage',kind:'Nom masculin · Pluriel : die Schäden'},
     {term:'die Sanitärfirma',meaning:'l’entreprise de plomberie',kind:'Nom féminin · Pluriel : die Sanitärfirmen'},
     {term:'der Handwerker',meaning:'l’artisan',kind:'Nom masculin · Féminin : die Handwerkerin'},
     {term:'klingeln',meaning:'sonner (à la porte)',kind:'Verbe régulier'}
    ],
    exercises:[
     {type:'choice',question:'Quelle conjonction introduit une cause ?',options:['obwohl','weil','damit'],accepted:['weil'],explanation:'Weil signifie « parce que ».'},
     {type:'text',question:'Complétez : « parce que cela fuit »',prompt:'..., weil es ___.',accepted:['tropft'],solution:'tropft',explanation:'Après weil, le verbe conjugué se place à la fin.'},
     {type:'text',question:'Formulez une demande polie : « Pourriez-vous appeler quelqu’un ? »',prompt:'___ Sie jemanden anrufen?',accepted:['Könnten'],solution:'Könnten',explanation:'Könnten est le Konjunktiv II de können.'},
     {type:'choice',question:'Que signifie « beauftragen » ?',options:['réparer soi-même','charger quelqu’un d’une mission','annuler un rendez-vous'],accepted:['charger quelqu’un d’une mission'],explanation:'Beauftragen signifie confier une tâche ou une intervention à quelqu’un.'}
    ]
   },
   3: {
    title:'Nachhaltiger reisen',
    setting:'Conversation entre amis avant un séjour en train',
    dialogue:[
     {speaker:'Anna',original:'Ich würde dieses Jahr gern ohne Flugzeug verreisen. Wir könnten mit dem Zug nach Österreich fahren.',fr:'Cette année, j’aimerais voyager sans prendre l’avion. Nous pourrions aller en Autriche en train.'},
     {speaker:'Jonas',original:'Das klingt gut, obwohl die Fahrt natürlich länger dauert.',fr:'Cela me paraît bien, même si le trajet dure naturellement plus longtemps.'},
     {speaker:'Anna',original:'Dafür können wir unterwegs lesen und müssen uns nicht um einen Mietwagen kümmern.',fr:'En revanche, nous pouvons lire pendant le trajet et nous n’avons pas à nous occuper d’une voiture de location.'},
     {speaker:'Jonas',original:'Stimmt. Außerdem könnten wir in kleineren Orten übernachten, statt jeden Tag den Standort zu wechseln.',fr:'C’est vrai. En plus, nous pourrions dormir dans de petites localités au lieu de changer de lieu chaque jour.'},
     {speaker:'Anna',original:'Ich habe eine Unterkunft gefunden, die ihre Energie zum Teil aus Solarzellen gewinnt.',fr:'J’ai trouvé un hébergement qui tire une partie de son énergie de panneaux solaires.'},
     {speaker:'Jonas',original:'Das ist interessant. Achten sie auch darauf, Lebensmittel aus der Region zu kaufen?',fr:'C’est intéressant. Veillent-ils aussi à acheter des produits alimentaires de la région ?'},
     {speaker:'Anna',original:'Ja, laut ihrer Webseite arbeiten sie mit mehreren Bauernhöfen in der Umgebung zusammen.',fr:'Oui, selon leur site internet, ils travaillent avec plusieurs fermes des environs.'},
     {speaker:'Jonas',original:'Dann sollten wir trotzdem prüfen, ob die Unterkunft gut mit öffentlichen Verkehrsmitteln erreichbar ist.',fr:'Nous devrions tout de même vérifier si l’hébergement est facilement accessible en transports publics.'},
     {speaker:'Anna',original:'Ich sehe nach. Wenn es eine Busverbindung gibt, brauchen wir vor Ort kein Auto.',fr:'Je vais regarder. S’il existe une liaison en bus, nous n’aurons pas besoin de voiture sur place.'},
     {speaker:'Jonas',original:'Einverstanden. Mir ist wichtig, dass die Reise erholsam ist und wir die Region bewusst erleben.',fr:'D’accord. Il est important pour moi que le voyage soit reposant et que nous découvrions la région en pleine conscience.'}
    ],
    grammar:[
     {title:'Exprimer une concession avec obwohl',example:'Obwohl die Fahrt länger dauert, ...',explanation:'Obwohl introduit une opposition qui ne bloque pas la proposition principale. Le verbe conjugué est placé à la fin de la subordonnée.'},
     {title:'Exprimer une alternative avec statt ... zu',example:'Statt jeden Tag den Standort zu wechseln, ...',explanation:'Statt ... zu + infinitif signifie « au lieu de ». Le sujet de l’infinitif est généralement le même que celui de la proposition principale.'},
     {title:'Construire une relative avec die',example:'Eine Unterkunft, die Solarenergie nutzt, ...',explanation:'Die reprend Unterkunft, féminin singulier. Le verbe de la relative se place à la fin.'},
     {title:'Rapporter une source avec laut',example:'Laut ihrer Webseite arbeiten sie regional.',explanation:'Laut signifie « selon ». Il introduit une source d’information et précède généralement le groupe nominal.'},
     {title:'Exprimer un souhait avec wichtig sein, dass',example:'Mir ist wichtig, dass die Reise erholsam ist.',explanation:'Dass introduit le contenu de ce qui est important. Le verbe conjugué se place à la fin de la subordonnée.'}
    ],
    vocabulary:[
     {term:'verreisen',meaning:'partir en voyage',kind:'Verbe régulier'},
     {term:'der Mietwagen',meaning:'la voiture de location',kind:'Nom masculin · Pluriel : die Mietwagen'},
     {term:'die Unterkunft',meaning:'l’hébergement',kind:'Nom féminin · Pluriel : die Unterkünfte'},
     {term:'die Solarzelle',meaning:'le panneau / la cellule solaire',kind:'Nom féminin · Pluriel : die Solarzellen'},
     {term:'gewinnen',meaning:'produire, obtenir',kind:'Verbe irrégulier'},
     {term:'der Bauernhof',meaning:'la ferme',kind:'Nom masculin · Pluriel : die Bauernhöfe'},
     {term:'die Umgebung',meaning:'les environs',kind:'Nom féminin'},
     {term:'erreichbar',meaning:'accessible',kind:'Adjectif'},
     {term:'die Verbindung',meaning:'la liaison, la correspondance',kind:'Nom féminin · Pluriel : die Verbindungen'},
     {term:'bewusst',meaning:'en pleine conscience, de manière réfléchie',kind:'Adjectif / adverbe'}
    ],
    exercises:[
     {type:'choice',question:'Quelle structure signifie « au lieu de » ?',options:['obwohl','statt ... zu','laut'],accepted:['statt ... zu'],explanation:'Statt ... zu introduit une alternative.'},
     {type:'text',question:'Complétez : « un hébergement qui utilise l’énergie solaire »',prompt:'Eine Unterkunft, ___ Solarenergie nutzt, ...',accepted:['die'],solution:'die',explanation:'Die reprend Unterkunft, féminin singulier.'},
     {type:'text',question:'Traduisez : « selon leur site internet »',prompt:'___ ihrer Webseite',accepted:['Laut'],solution:'Laut',explanation:'Laut introduit la source d’information.'},
     {type:'choice',question:'Où se place le verbe après obwohl ?',options:['À la fin de la subordonnée','Au début','En deuxième position'],accepted:['À la fin de la subordonnée'],explanation:'La conjonction obwohl impose l’ordre d’une subordonnée.'}
    ]
   },
   4: {
    title:'Ein Projekt im Team vorstellen',
    setting:'Réunion de travail pour préparer un nouvel outil numérique',
    dialogue:[
     {speaker:'Miriam',original:'Ich möchte euch heute den Entwurf für unser neues Kundenportal vorstellen.',fr:'Je voudrais vous présenter aujourd’hui le projet de notre nouveau portail client.'},
     {speaker:'David',original:'Was soll sich dadurch für die Kundinnen und Kunden verbessern?',fr:'Qu’est-ce que cela doit améliorer pour les clientes et les clients ?'},
     {speaker:'Miriam',original:'Sie sollen ihre Anfragen künftig selbst verfolgen können, ohne jedes Mal beim Service anzurufen.',fr:'À l’avenir, ils pourront suivre eux-mêmes leurs demandes sans devoir appeler le service à chaque fois.'},
     {speaker:'David',original:'Das wäre hilfreich. Wie stellen wir sicher, dass auch weniger erfahrene Nutzer damit zurechtkommen?',fr:'Ce serait utile. Comment nous assurer que les utilisateurs moins expérimentés puissent également s’en servir ?'},
     {speaker:'Miriam',original:'Wir planen einen kurzen Test mit einer kleinen Gruppe, bevor das Portal für alle freigeschaltet wird.',fr:'Nous prévoyons un court test avec un petit groupe avant que le portail soit activé pour tout le monde.'},
     {speaker:'David',original:'Werden die Rückmeldungen anschließend ausgewertet?',fr:'Les retours seront-ils ensuite analysés ?'},
     {speaker:'Miriam',original:'Ja. Die Ergebnisse werden dokumentiert und mit den wichtigsten Problemen an das Entwicklungsteam weitergegeben.',fr:'Oui. Les résultats seront documentés et transmis à l’équipe de développement avec les principaux problèmes.'},
     {speaker:'David',original:'Ich würde außerdem vorschlagen, eine verständliche Anleitung bereitzustellen.',fr:'Je proposerais également de mettre à disposition un guide facile à comprendre.'},
     {speaker:'Miriam',original:'Gute Idee. Wenn wir die Anleitung früh vorbereiten, können wir sie direkt beim Test einsetzen.',fr:'Bonne idée. Si nous préparons le guide tôt, nous pourrons l’utiliser directement pendant le test.'},
     {speaker:'David',original:'Dann übernehme ich den ersten Entwurf. Wir sollten uns nächste Woche noch einmal abstimmen.',fr:'Je vais donc m’occuper de la première version. Nous devrions refaire le point la semaine prochaine.'}
    ],
    grammar:[
     {title:'Exprimer un objectif avec sollen',example:'Die Kunden sollen ihre Anfragen verfolgen können.',explanation:'Sollen exprime ici l’objectif ou la fonction attendue. Avec deux verbes, le modal conjugué occupe la deuxième position et les infinitifs se placent à la fin.'},
     {title:'Exprimer une hypothèse avec wäre',example:'Das wäre hilfreich.',explanation:'Wäre est le Konjunktiv II de sein et présente une appréciation de manière hypothétique ou atténuée.'},
     {title:'Construire le passif au présent',example:'Die Rückmeldungen werden ausgewertet.',explanation:'Le passif au présent se forme avec werden conjugué + participe passé en fin de proposition.'},
     {title:'Exprimer une proposition avec würde vorschlagen',example:'Ich würde vorschlagen, ...',explanation:'Le Konjunktiv II rend la suggestion moins catégorique. La proposition infinitive peut suivre après une virgule.'},
     {title:'Exprimer une condition avec wenn',example:'Wenn wir früh beginnen, können wir testen.',explanation:'Wenn introduit une condition ; le verbe est à la fin de la subordonnée, puis le verbe de la principale vient immédiatement après la virgule si la subordonnée est en tête.'}
    ],
    vocabulary:[
     {term:'der Entwurf',meaning:'le projet, l’ébauche',kind:'Nom masculin · Pluriel : die Entwürfe'},
     {term:'das Kundenportal',meaning:'le portail client',kind:'Nom neutre · Pluriel : die Kundenportale'},
     {term:'die Anfrage',meaning:'la demande, la requête',kind:'Nom féminin · Pluriel : die Anfragen'},
     {term:'verfolgen',meaning:'suivre',kind:'Verbe régulier'},
     {term:'zurechtkommen',meaning:'s’en sortir, se débrouiller',kind:'Verbe irrégulier et séparable'},
     {term:'freischalten',meaning:'activer, rendre accessible',kind:'Verbe séparable'},
     {term:'die Rückmeldung',meaning:'le retour, le commentaire',kind:'Nom féminin · Pluriel : die Rückmeldungen'},
     {term:'auswerten',meaning:'analyser, évaluer',kind:'Verbe séparable'},
     {term:'die Anleitung',meaning:'le guide, le mode d’emploi',kind:'Nom féminin · Pluriel : die Anleitungen'},
     {term:'sich abstimmen',meaning:'se coordonner, se concerter',kind:'Verbe pronominal'}
    ],
    exercises:[
     {type:'choice',question:'Comment forme-t-on le passif au présent ?',options:['sein + participe passé','werden + participe passé','haben + infinitif'],accepted:['werden + participe passé'],explanation:'Le passif présent se forme avec werden conjugué et le participe passé.'},
     {type:'text',question:'Mettez au passif : « On analyse les retours. »',prompt:'Die Rückmeldungen ___ ausgewertet.',accepted:['werden'],solution:'werden',explanation:'Rückmeldungen est pluriel : werden.'},
     {type:'text',question:'Complétez : « Nous devrions nous concerter. »',prompt:'Wir sollten uns ___ .',accepted:['abstimmen'],solution:'abstimmen',explanation:'Sich abstimmen signifie se concerter.'},
     {type:'choice',question:'Que signifie « zurechtkommen » ?',options:['se débrouiller','se connecter','être en retard'],accepted:['se débrouiller'],explanation:'Zurechtkommen signifie parvenir à s’en sortir dans une situation.'}
    ]
   },
   5: {
    title:'Eine Online-Bestellung reklamieren',
    setting:'Conversation avec le service clientèle après une livraison incomplète',
    dialogue:[
     {speaker:'Der Kunde',original:'Guten Tag. Ich rufe wegen meiner Bestellung vom letzten Montag an.',fr:'Bonjour. Je vous appelle au sujet de ma commande de lundi dernier.'},
     {speaker:'Die Mitarbeiterin',original:'Gerne. Können Sie mir bitte die Bestellnummer nennen?',fr:'Bien sûr. Pouvez-vous me donner le numéro de commande ?'},
     {speaker:'Der Kunde',original:'Ja, sie lautet 58371. Das Paket ist gestern angekommen, aber ein Teil fehlt.',fr:'Oui, c’est le 58371. Le colis est arrivé hier, mais il manque un article.'},
     {speaker:'Die Mitarbeiterin',original:'Einen Moment bitte. Ich sehe gerade, dass der zweite Artikel separat verschickt wurde.',fr:'Un instant, s’il vous plaît. Je vois que le deuxième article a été expédié séparément.'},
     {speaker:'Der Kunde',original:'Davon habe ich keine Nachricht bekommen. Können Sie mir sagen, wann die zweite Lieferung ankommt?',fr:'Je n’ai reçu aucune information à ce sujet. Pouvez-vous me dire quand arrivera la deuxième livraison ?'},
     {speaker:'Die Mitarbeiterin',original:'Laut Sendungsverfolgung wurde das Paket heute Morgen im Verteilzentrum bearbeitet.',fr:'Selon le suivi, le colis a été traité ce matin au centre de distribution.'},
     {speaker:'Der Kunde',original:'Das ist gut, trotzdem hätte ich gern eine schriftliche Bestätigung.',fr:'C’est bien, néanmoins j’aimerais recevoir une confirmation écrite.'},
     {speaker:'Die Mitarbeiterin',original:'Selbstverständlich. Ich schicke Ihnen gleich eine E-Mail mit der Sendungsnummer.',fr:'Bien sûr. Je vous envoie tout de suite un courriel avec le numéro de suivi.'},
     {speaker:'Der Kunde',original:'Vielen Dank. Falls das Paket bis Freitag nicht da ist, an wen kann ich mich wenden?',fr:'Merci beaucoup. Si le colis n’est pas arrivé d’ici vendredi, à qui puis-je m’adresser ?'},
     {speaker:'Die Mitarbeiterin',original:'Dann antworten Sie einfach auf diese E-Mail. Wir kümmern uns darum und finden eine Lösung.',fr:'Dans ce cas, répondez simplement à ce courriel. Nous nous en occuperons et trouverons une solution.'}
    ],
    grammar:[
     {title:'Parler d’un sujet avec wegen',example:'Ich rufe wegen meiner Bestellung an.',explanation:'Wegen signifie « au sujet de / à cause de ». Dans la langue standard, il est généralement suivi du génitif, même si le datif est fréquent à l’oral.'},
     {title:'Exprimer un constat avec dass',example:'Ich sehe, dass der Artikel separat verschickt wurde.',explanation:'Dass introduit une complétive et place le verbe conjugué à la fin.'},
     {title:'Former le passif au Perfekt',example:'Das Paket ist verschickt worden.',explanation:'Le passif au Perfekt se forme avec sein + participe passé + worden. Il met l’accent sur l’action subie.'},
     {title:'Exprimer une concession avec trotzdem',example:'Trotzdem hätte ich gern eine Bestätigung.',explanation:'Trotzdem signifie « malgré cela / néanmoins ». C’est un adverbe de liaison ; le verbe conjugué reste en deuxième position.'},
     {title:'Exprimer une condition avec falls',example:'Falls das Paket nicht ankommt, ...',explanation:'Falls introduit une condition. Le verbe conjugué se place à la fin de la subordonnée.'}
    ],
    vocabulary:[
     {term:'die Bestellung',meaning:'la commande',kind:'Nom féminin · Pluriel : die Bestellungen'},
     {term:'die Bestellnummer',meaning:'le numéro de commande',kind:'Nom féminin · Pluriel : die Bestellnummern'},
     {term:'das Paket',meaning:'le colis',kind:'Nom neutre · Pluriel : die Pakete'},
     {term:'fehlen',meaning:'manquer',kind:'Verbe régulier'},
     {term:'separat',meaning:'séparément',kind:'Adverbe / adjectif'},
     {term:'die Lieferung',meaning:'la livraison',kind:'Nom féminin · Pluriel : die Lieferungen'},
     {term:'die Sendungsverfolgung',meaning:'le suivi de colis',kind:'Nom féminin'},
     {term:'das Verteilzentrum',meaning:'le centre de distribution',kind:'Nom neutre · Pluriel : die Verteilzentren'},
     {term:'die Bestätigung',meaning:'la confirmation',kind:'Nom féminin · Pluriel : die Bestätigungen'},
     {term:'sich wenden an',meaning:'s’adresser à',kind:'Verbe pronominal + accusatif'}
    ],
    exercises:[
     {type:'choice',question:'Quel adverbe signifie « néanmoins » ?',options:['trotzdem','deshalb','zuerst'],accepted:['trotzdem'],explanation:'Trotzdem introduit une opposition : « malgré cela ».'},
     {type:'text',question:'Complétez : « Le colis a été expédié. »',prompt:'Das Paket ist verschickt ___.',accepted:['worden'],solution:'worden',explanation:'Le passif au Perfekt se construit avec sein et worden.'},
     {type:'text',question:'Traduisez : « Si le colis n’arrive pas… »',prompt:'Falls das Paket nicht ___.',accepted:['ankommt'],solution:'ankommt',explanation:'Après falls, le verbe conjugué se place à la fin.'},
     {type:'choice',question:'Quelle expression signifie « s’adresser à quelqu’un » ?',options:['sich wenden an','sich kümmern um','warten auf'],accepted:['sich wenden an'],explanation:'Sich wenden an signifie contacter ou s’adresser à une personne ou un service.'}
    ]
   }
  }

  ,
  B2: {
   1: {
    title:'Über die Verkehrswende diskutieren',
    setting:'Réunion publique sur la mobilité dans une ville moyenne',
    dialogue:[
     {speaker:'Die Moderatorin',original:'Wir möchten heute darüber sprechen, wie sich der Verkehr in unserer Innenstadt langfristig verändern lässt.',fr:'Nous souhaitons discuter aujourd’hui de la manière dont la circulation dans notre centre-ville pourrait évoluer à long terme.'},
     {speaker:'Der Anwohner',original:'Grundsätzlich unterstütze ich mehr Radwege, allerdings dürfen die Bedürfnisse der Menschen, die auf das Auto angewiesen sind, nicht außer Acht gelassen werden.',fr:'Dans l’ensemble, je soutiens le développement des pistes cyclables ; toutefois, il ne faut pas négliger les besoins des personnes qui dépendent de la voiture.'},
     {speaker:'Die Stadträtin',original:'Das sehe ich ähnlich. Entscheidend wäre, dass Busse häufiger fahren und die Verbindungen zwischen den Stadtteilen verbessert werden.',fr:'Je vois les choses de façon similaire. L’essentiel serait que les bus circulent plus souvent et que les liaisons entre les quartiers soient améliorées.'},
     {speaker:'Der Anwohner',original:'Solange der öffentliche Nahverkehr unzuverlässig bleibt, wird es vielen schwerfallen, auf das eigene Fahrzeug zu verzichten.',fr:'Tant que les transports publics resteront peu fiables, beaucoup auront du mal à renoncer à leur véhicule personnel.'},
     {speaker:'Die Moderatorin',original:'Welche Maßnahmen könnten Ihrer Meinung nach kurzfristig umgesetzt werden, ohne den Einzelhandel zu benachteiligen?',fr:'Quelles mesures pourraient, selon vous, être mises en œuvre à court terme sans pénaliser les commerces ?'},
     {speaker:'Die Stadträtin',original:'Man könnte zunächst Lieferzonen einrichten und gleichzeitig die Parkdauer in besonders stark frequentierten Straßen begrenzen.',fr:'On pourrait commencer par aménager des zones de livraison et limiter parallèlement la durée du stationnement dans les rues les plus fréquentées.'},
     {speaker:'Der Anwohner',original:'Damit das funktioniert, müssten die Kontrollen allerdings konsequent durchgeführt werden.',fr:'Pour que cela fonctionne, les contrôles devraient toutefois être effectués de manière cohérente.'},
     {speaker:'Die Moderatorin',original:'Wäre es denkbar, die neuen Regelungen zunächst in einem begrenzten Gebiet zu erproben und anschließend auszuwerten?',fr:'Serait-il envisageable de tester d’abord les nouvelles règles dans un périmètre limité, puis d’en évaluer les effets ?'},
     {speaker:'Die Stadträtin',original:'Das halte ich für sinnvoll. Anhand der Ergebnisse ließe sich feststellen, welche Anpassungen tatsächlich notwendig sind.',fr:'Cela me paraît judicieux. Les résultats permettraient de déterminer quels ajustements sont réellement nécessaires.'},
     {speaker:'Der Anwohner',original:'Wenn die Betroffenen frühzeitig beteiligt werden, steigt auch die Bereitschaft, Veränderungen mitzutragen.',fr:'Si les personnes concernées sont associées suffisamment tôt, leur volonté d’accompagner les changements augmente également.'}
    ],
    grammar:[
     {title:'Exprimer une concession avec allerdings',example:'Ich unterstütze den Vorschlag, allerdings gibt es Bedingungen.',explanation:'Allerdings nuance ou limite ce qui précède : « toutefois / néanmoins ». En tête de proposition, il occupe la première position et le verbe conjugué vient immédiatement après.'},
     {title:'Exprimer une condition durable avec solange',example:'Solange der Bus unzuverlässig bleibt, ...',explanation:'Solange signifie « tant que ». Il introduit une subordonnée dont le verbe conjugué se place à la fin.'},
     {title:'Exprimer une possibilité hypothétique avec ließe sich',example:'Anhand der Ergebnisse ließe sich das feststellen.',explanation:'Ließe sich + infinitif est une construction au Konjunktiv II qui signifie « cela pourrait être… / il serait possible de… ».'},
     {title:'Exprimer le but avec damit',example:'Damit das funktioniert, ...',explanation:'Damit introduit une proposition de but ou de résultat recherché. Le verbe conjugué se place à la fin.'},
     {title:'Construire une proposition passive avec müssten',example:'Die Kontrollen müssten durchgeführt werden.',explanation:'Le passif avec modal se construit : modal conjugué + participe passé + werden à l’infinitif en fin de proposition.'}
    ],
    vocabulary:[
     {term:'die Verkehrswende',meaning:'la transition des mobilités',kind:'Nom féminin'},
     {term:'auf etwas angewiesen sein',meaning:'dépendre de quelque chose',kind:'Expression + auf et accusatif'},
     {term:'außer Acht lassen',meaning:'négliger, ne pas tenir compte de',kind:'Expression verbale'},
     {term:'der Nahverkehr',meaning:'les transports de proximité',kind:'Nom masculin'},
     {term:'zuverlässig',meaning:'fiable',kind:'Adjectif'},
     {term:'der Einzelhandel',meaning:'le commerce de détail',kind:'Nom masculin'},
     {term:'die Lieferzone',meaning:'la zone de livraison',kind:'Nom féminin · Pluriel : die Lieferzonen'},
     {term:'frequentiert',meaning:'fréquenté',kind:'Adjectif / participe'},
     {term:'die Maßnahme',meaning:'la mesure',kind:'Nom féminin · Pluriel : die Maßnahmen'},
     {term:'mittragen',meaning:'soutenir, accompagner une décision',kind:'Verbe irrégulier et séparable'}
    ],
    exercises:[
     {type:'choice',question:'Quelle conjonction signifie « tant que » ?',options:['solange','obwohl','sobald'],accepted:['solange'],explanation:'Solange introduit une condition ou une durée qui se prolonge.'},
     {type:'text',question:'Complétez le passif avec un modal : « Les contrôles devraient être effectués. »',prompt:'Die Kontrollen müssten durchgeführt ___.',accepted:['werden'],solution:'werden',explanation:'Au passif avec un modal, werden reste à l’infinitif en fin de phrase.'},
     {type:'text',question:'Reformulez : « On pourrait le constater à partir des résultats. »',prompt:'Anhand der Ergebnisse ___ sich das feststellen.',accepted:['ließe'],solution:'ließe',explanation:'Ließe sich + infinitif exprime une possibilité au Konjunktiv II.'},
     {type:'choice',question:'Que signifie « auf etwas angewiesen sein » ?',options:['être dépendant de','être opposé à','être responsable de'],accepted:['être dépendant de'],explanation:'Cette expression indique une dépendance ou un besoin indispensable.'}
    ]
   },
   2: {
    title:'Konstruktiv mit Kritik umgehen',
    setting:'Entretien entre une cheffe de projet et un membre de son équipe',
    dialogue:[
     {speaker:'Die Projektleiterin',original:'Ich würde gern über die letzte Präsentation sprechen. Inhaltlich war sie überzeugend, dennoch gab es einige Punkte, die wir verbessern sollten.',fr:'J’aimerais parler de la dernière présentation. Sur le fond, elle était convaincante ; néanmoins, il y a quelques points que nous devrions améliorer.'},
     {speaker:'Der Mitarbeiter',original:'Danke für die Rückmeldung. Könnten Sie mir genauer sagen, worauf Sie sich beziehen?',fr:'Merci pour ce retour. Pourriez-vous me préciser à quoi vous faites référence ?'},
     {speaker:'Die Projektleiterin',original:'Vor allem fehlte eine klare Struktur, sodass die wichtigsten Ergebnisse erst gegen Ende deutlich wurden.',fr:'Il manquait surtout une structure claire, si bien que les résultats les plus importants ne sont apparus qu’à la fin.'},
     {speaker:'Der Mitarbeiter',original:'Das kann ich nachvollziehen. Ich hatte versucht, möglichst viele Informationen unterzubringen, wodurch der rote Faden etwas verloren ging.',fr:'Je peux le comprendre. J’avais essayé d’intégrer autant d’informations que possible, ce qui a quelque peu fait perdre le fil conducteur.'},
     {speaker:'Die Projektleiterin',original:'Es wäre hilfreicher, wenn Sie die Kernaussagen stärker gewichten und Einzelheiten in den Anhang verschieben würden.',fr:'Il serait plus utile que vous hiérarchisiez davantage les idées essentielles et déplaciez les détails dans les annexes.'},
     {speaker:'Der Mitarbeiter',original:'Einverstanden. Gleichzeitig wäre mir wichtig, dass wir die Erwartungen vor dem nächsten Termin gemeinsam abstimmen.',fr:'D’accord. En même temps, il serait important pour moi que nous harmonisions ensemble les attentes avant le prochain rendez-vous.'},
     {speaker:'Die Projektleiterin',original:'Das halte ich für sinnvoll. Ich hätte außerdem gern einen kurzen Zwischenstand, bevor die Unterlagen endgültig fertiggestellt werden.',fr:'Cela me paraît judicieux. J’aimerais également avoir un bref point d’étape avant que les documents soient définitivement finalisés.'},
     {speaker:'Der Mitarbeiter',original:'Kein Problem. Ich schicke Ihnen am Mittwoch eine überarbeitete Fassung, damit noch genügend Zeit für Rückfragen bleibt.',fr:'Pas de problème. Je vous enverrai une version révisée mercredi afin qu’il reste suffisamment de temps pour les questions.'},
     {speaker:'Die Projektleiterin',original:'Gut. Mir geht es nicht darum, jeden Satz zu kontrollieren, sondern darum, dass die Botschaft beim Publikum ankommt.',fr:'Très bien. Mon objectif n’est pas de contrôler chaque phrase, mais de faire en sorte que le message passe auprès du public.'},
     {speaker:'Der Mitarbeiter',original:'Das ist nachvollziehbar. Mit klareren Prioritäten kann ich die Präsentation gezielter vorbereiten.',fr:'C’est compréhensible. Avec des priorités plus claires, je pourrai préparer la présentation de manière plus ciblée.'}
    ],
    grammar:[
     {title:'Exprimer une conséquence avec sodass',example:'Die Struktur fehlte, sodass die Aussage unklar blieb.',explanation:'Sodass introduit une conséquence. Le verbe conjugué se place à la fin de la subordonnée.'},
     {title:'Exprimer une conséquence par wodurch',example:'..., wodurch der rote Faden verloren ging.',explanation:'Wodurch signifie « ce qui a eu pour effet de ». Il renvoie à toute la proposition précédente et introduit une conséquence.'},
     {title:'Formuler un souhait avec wäre es wichtig, dass',example:'Mir wäre wichtig, dass wir die Erwartungen abstimmen.',explanation:'Cette construction exprime une attente avec nuance. Dans la proposition en dass, le verbe conjugué se place à la fin.'},
     {title:'Exprimer une finalité avec damit',example:'..., damit genügend Zeit bleibt.',explanation:'Damit introduit le but recherché ; le verbe conjugué est placé à la fin.'},
     {title:'Employer le passif avec werden',example:'Die Unterlagen werden fertiggestellt.',explanation:'Le passif au présent met l’accent sur l’action et non sur la personne qui l’effectue : werden + participe passé.'}
    ],
    vocabulary:[
     {term:'die Rückmeldung',meaning:'le retour, le feedback',kind:'Nom féminin · Pluriel : die Rückmeldungen'},
     {term:'sich auf etwas beziehen',meaning:'faire référence à quelque chose',kind:'Verbe pronominal + auf et accusatif'},
     {term:'die Kernaussage',meaning:'l’idée essentielle',kind:'Nom féminin · Pluriel : die Kernaussagen'},
     {term:'der Anhang',meaning:'l’annexe',kind:'Nom masculin · Pluriel : die Anhänge'},
     {term:'der rote Faden',meaning:'le fil conducteur',kind:'Expression nominale'},
     {term:'gewichten',meaning:'hiérarchiser, pondérer',kind:'Verbe régulier'},
     {term:'der Zwischenstand',meaning:'le point d’étape',kind:'Nom masculin · Pluriel : die Zwischenstände'},
     {term:'überarbeiten',meaning:'réviser, remanier',kind:'Verbe régulier'},
     {term:'die Rückfrage',meaning:'la question complémentaire',kind:'Nom féminin · Pluriel : die Rückfragen'},
     {term:'gezielt',meaning:'ciblé, de manière ciblée',kind:'Adjectif / adverbe'}
    ],
    exercises:[
     {type:'choice',question:'Quelle conjonction introduit une conséquence ?',options:['sodass','während','ob'],accepted:['sodass'],explanation:'Sodass signifie « si bien que ».'},
     {type:'text',question:'Complétez : « ce qui a fait perdre le fil conducteur »',prompt:'..., wodurch der rote Faden verloren ___.',accepted:['ging'],solution:'ging',explanation:'Wodurch introduit une conséquence ; ging est le prétérit de gehen.'},
     {type:'text',question:'Traduisez : « une version révisée »',prompt:'eine ___ Fassung',accepted:['überarbeitete'],solution:'überarbeitete',explanation:'Überarbeitet est le participe adjectival de überarbeiten.'},
     {type:'choice',question:'Que signifie « der rote Faden » ?',options:['le fil conducteur','la ligne rouge','le résumé'],accepted:['le fil conducteur'],explanation:'Der rote Faden désigne la cohérence ou le fil conducteur d’un exposé.'}
    ]
   },
   3: {
    title:'Eine energetische Sanierung planen',
    setting:'Assemblée d’une copropriété dans un immeuble ancien',
    dialogue:[
     {speaker:'Der Verwalter',original:'Wir müssen entscheiden, ob die Fassade gedämmt und die alte Heizungsanlage ersetzt werden sollen.',fr:'Nous devons décider si la façade doit être isolée et si l’ancienne installation de chauffage doit être remplacée.'},
     {speaker:'Die Eigentümerin',original:'Grundsätzlich bin ich dafür, vorausgesetzt, dass die Kosten transparent aufgeschlüsselt werden.',fr:'Dans l’ensemble, j’y suis favorable, à condition que les coûts soient détaillés de manière transparente.'},
     {speaker:'Der Verwalter',original:'Ein Gutachten liegt bereits vor. Demnach könnten wir den Energieverbrauch deutlich senken.',fr:'Une expertise est déjà disponible. Selon celle-ci, nous pourrions réduire sensiblement la consommation d’énergie.'},
     {speaker:'Der Eigentümer',original:'Wie hoch wäre die Belastung für jede Partei, und gäbe es Fördermittel, die wir beantragen könnten?',fr:'Quel serait le coût pour chaque copropriétaire, et existe-t-il des aides que nous pourrions demander ?'},
     {speaker:'Der Verwalter',original:'Es kommen mehrere Förderprogramme infrage, sofern die technischen Voraussetzungen erfüllt sind.',fr:'Plusieurs programmes d’aide peuvent être envisagés, à condition que les conditions techniques soient remplies.'},
     {speaker:'Die Eigentümerin',original:'Bevor wir einen Beschluss fassen, sollten wir allerdings mindestens zwei weitere Angebote einholen.',fr:'Avant de prendre une décision, nous devrions toutefois demander au moins deux autres devis.'},
     {speaker:'Der Eigentümer',original:'Das sehe ich genauso. Außerdem sollte geprüft werden, ob die Arbeiten abschnittsweise durchgeführt werden können.',fr:'Je suis du même avis. Il faudrait également vérifier si les travaux peuvent être réalisés par étapes.'},
     {speaker:'Der Verwalter',original:'Ich werde die Firmen darum bitten, sowohl einen Gesamtpreis als auch eine Aufteilung nach Bauabschnitten vorzulegen.',fr:'Je demanderai aux entreprises de présenter à la fois un prix global et une répartition par phases de travaux.'},
     {speaker:'Die Eigentümerin',original:'Wenn wir die Maßnahmen langfristig betrachten, könnten sich die höheren Anfangskosten durchaus lohnen.',fr:'Si nous considérons ces mesures à long terme, les coûts initiaux plus élevés pourraient tout à fait en valoir la peine.'},
     {speaker:'Der Verwalter',original:'Dann vertagen wir die endgültige Entscheidung und setzen das Thema mit den neuen Angeboten auf die Tagesordnung.',fr:'Nous reportons donc la décision définitive et inscrivons le sujet à l’ordre du jour avec les nouveaux devis.'}
    ],
    grammar:[
     {title:'Exprimer une condition avec vorausgesetzt, dass',example:'Vorausgesetzt, dass die Kosten klar sind, ...',explanation:'Vorausgesetzt, dass signifie « à condition que ». Il introduit une subordonnée avec le verbe conjugué en fin de proposition.'},
     {title:'Rapporter une conclusion avec demnach',example:'Demnach könnten wir Energie sparen.',explanation:'Demnach signifie « selon cela / par conséquent ». Cet adverbe occupe la première position et entraîne l’inversion sujet-verbe.'},
     {title:'Exprimer une possibilité avec infrage kommen',example:'Mehrere Förderprogramme kommen infrage.',explanation:'Infrage kommen signifie « être envisageable ». Le verbe kommen se conjugue en deuxième position et infrage reste en fin de proposition.'},
     {title:'Exprimer une double alternative avec sowohl ... als auch',example:'Sowohl einen Gesamtpreis als auch eine Aufteilung.',explanation:'Sowohl ... als auch signifie « à la fois ... et ». Les deux éléments coordonnés ont la même fonction grammaticale.'},
     {title:'Exprimer une possibilité passive avec können',example:'Die Arbeiten können abschnittsweise durchgeführt werden.',explanation:'Au passif avec un modal, on place le modal conjugué en deuxième position, puis le participe passé et werden à la fin.'}
    ],
    vocabulary:[
     {term:'die Sanierung',meaning:'la rénovation',kind:'Nom féminin · Pluriel : die Sanierungen'},
     {term:'die Fassade',meaning:'la façade',kind:'Nom féminin · Pluriel : die Fassaden'},
     {term:'dämmen',meaning:'isoler (thermiquement)',kind:'Verbe régulier'},
     {term:'die Heizungsanlage',meaning:'l’installation de chauffage',kind:'Nom féminin · Pluriel : die Heizungsanlagen'},
     {term:'das Gutachten',meaning:'l’expertise, le rapport',kind:'Nom neutre · Pluriel : die Gutachten'},
     {term:'die Belastung',meaning:'la charge financière',kind:'Nom féminin · Pluriel : die Belastungen'},
     {term:'das Fördermittel',meaning:'l’aide financière, la subvention',kind:'Nom neutre · Pluriel : die Fördermittel'},
     {term:'die Voraussetzung',meaning:'la condition préalable',kind:'Nom féminin · Pluriel : die Voraussetzungen'},
     {term:'abschnittsweise',meaning:'par étapes, par sections',kind:'Adverbe'},
     {term:'die Tagesordnung',meaning:'l’ordre du jour',kind:'Nom féminin · Pluriel : die Tagesordnungen'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « à condition que » ?',options:['vorausgesetzt, dass','demnach','sowohl ... als auch'],accepted:['vorausgesetzt, dass'],explanation:'Vorausgesetzt, dass introduit une condition.'},
     {type:'text',question:'Complétez : « plusieurs programmes d’aide peuvent être envisagés »',prompt:'Mehrere Förderprogramme kommen ___.',accepted:['infrage'],solution:'infrage',explanation:'Infrage kommen signifie « être envisageable ».'},
     {type:'text',question:'Complétez le passif avec un modal : « Les travaux peuvent être réalisés. »',prompt:'Die Arbeiten können durchgeführt ___ .',accepted:['werden'],solution:'werden',explanation:'Le passif avec modal se termine par le participe et werden à l’infinitif.'},
     {type:'choice',question:'Que signifie « sowohl ... als auch » ?',options:['ni ... ni','à la fois ... et','soit ... soit'],accepted:['à la fois ... et'],explanation:'Sowohl ... als auch coordonne deux éléments de même fonction.'}
    ]
   },
   4: {
    title:'Ein Kulturprojekt finanzieren',
    setting:'Réunion d’une association qui collecte des archives locales',
    dialogue:[
     {speaker:'Die Vereinsvorsitzende',original:'Unser Ziel ist es, alte Fotografien und persönliche Erinnerungen aus dem Stadtteil zu sammeln, bevor sie verloren gehen.',fr:'Notre objectif est de recueillir de vieilles photographies et des souvenirs personnels du quartier avant qu’ils ne disparaissent.'},
     {speaker:'Der Archivar',original:'Dafür brauchen wir ein Konzept, in dem erklärt wird, wie die Materialien erfasst, digitalisiert und langfristig gesichert werden.',fr:'Pour cela, nous avons besoin d’un projet qui explique comment les documents seront inventoriés, numérisés et conservés à long terme.'},
     {speaker:'Die Vorsitzende',original:'Ich habe bereits einen Entwurf vorbereitet, allerdings fehlen noch Angaben zu den Kosten und zum Zeitplan.',fr:'J’ai déjà préparé une ébauche ; toutefois, il manque encore des informations sur les coûts et le calendrier.'},
     {speaker:'Die Freiwillige',original:'Wäre es sinnvoll, zunächst mit einem begrenzten Bestand zu beginnen, um den Arbeitsaufwand besser einschätzen zu können?',fr:'Serait-il judicieux de commencer par un fonds limité afin de mieux évaluer la charge de travail ?'},
     {speaker:'Der Archivar',original:'Auf jeden Fall. Indem wir ein überschaubares Pilotprojekt durchführen, können wir das Verfahren testen und mögliche Fehler früh erkennen.',fr:'Absolument. En menant un projet pilote de taille raisonnable, nous pouvons tester la procédure et repérer tôt les erreurs possibles.'},
     {speaker:'Die Vorsitzende',original:'Außerdem sollten wir die Bewohner einbeziehen, damit sie selbst entscheiden können, welche Erinnerungen veröffentlicht werden dürfen.',fr:'Nous devrions également associer les habitants afin qu’ils puissent décider eux-mêmes quels souvenirs peuvent être publiés.'},
     {speaker:'Die Freiwillige',original:'Manche werden vermutlich Bedenken haben, insbesondere wenn persönliche Daten oder Familiengeschichten betroffen sind.',fr:'Certains auront probablement des réserves, notamment si des données personnelles ou des histoires familiales sont concernées.'},
     {speaker:'Der Archivar',original:'Deshalb müssen wir klare Einwilligungen einholen und festlegen, wer später auf die digitalen Bestände zugreifen darf.',fr:'C’est pourquoi nous devons recueillir des consentements clairs et définir qui pourra accéder ultérieurement aux fonds numériques.'},
     {speaker:'Die Vorsitzende',original:'Ich werde prüfen, welche Fördermittel für kulturelle Bildungsarbeit zur Verfügung stehen und welche Fristen gelten.',fr:'Je vais vérifier quelles aides sont disponibles pour les actions d’éducation culturelle et quels délais s’appliquent.'},
     {speaker:'Die Freiwillige',original:'Wenn wir die Aufgaben gut verteilen, lässt sich das Vorhaben auch mit wenigen Ehrenamtlichen verwirklichen.',fr:'Si nous répartissons bien les tâches, le projet pourra être réalisé même avec peu de bénévoles.'}
    ],
    grammar:[
     {title:'Exprimer le but avec um ... zu',example:'..., um den Aufwand besser einschätzen zu können.',explanation:'Um ... zu + infinitif exprime un objectif lorsque le sujet de la principale et celui de l’infinitif sont identiques.'},
     {title:'Exprimer la manière avec indem',example:'Indem wir ein Pilotprojekt durchführen, ...',explanation:'Indem signifie « en faisant / par le fait de ». Il introduit le moyen utilisé pour atteindre un résultat ; le verbe est à la fin.'},
     {title:'Exprimer une permission au passif avec dürfen',example:'Welche Erinnerungen veröffentlicht werden dürfen.',explanation:'Dürfen exprime l’autorisation. Dans une subordonnée passive avec modal, la séquence finale est participe passé + werden + dürfen.'},
     {title:'Exprimer une réserve avec insbesondere wenn',example:'Insbesondere wenn persönliche Daten betroffen sind.',explanation:'Insbesondere renforce un exemple ou une condition : « notamment lorsque ». Le verbe est à la fin après wenn.'},
     {title:'Employer le passif avec werden',example:'Die Materialien werden digitalisiert.',explanation:'Le passif présent se forme avec werden conjugué et le participe passé en fin de proposition.'}
    ],
    vocabulary:[
     {term:'die Erinnerung',meaning:'le souvenir',kind:'Nom féminin · Pluriel : die Erinnerungen'},
     {term:'das Archiv',meaning:'les archives',kind:'Nom neutre · Pluriel : die Archive'},
     {term:'erfassen',meaning:'recenser, enregistrer',kind:'Verbe régulier'},
     {term:'digitalisieren',meaning:'numériser',kind:'Verbe régulier'},
     {term:'der Bestand',meaning:'le fonds, le stock documentaire',kind:'Nom masculin · Pluriel : die Bestände'},
     {term:'der Arbeitsaufwand',meaning:'la charge de travail',kind:'Nom masculin'},
     {term:'die Einwilligung',meaning:'le consentement',kind:'Nom féminin · Pluriel : die Einwilligungen'},
     {term:'zugreifen auf',meaning:'accéder à',kind:'Verbe + auf et accusatif'},
     {term:'das Fördermittel',meaning:'la subvention, l’aide financière',kind:'Nom neutre · Pluriel : die Fördermittel'},
     {term:'der Ehrenamtliche',meaning:'le bénévole',kind:'Nom masculin · Féminin : die Ehrenamtliche'}
    ],
    exercises:[
     {type:'choice',question:'Quelle structure exprime le moyen utilisé ?',options:['indem','obwohl','sobald'],accepted:['indem'],explanation:'Indem signifie « en faisant / par le fait de ».'},
     {type:'text',question:'Complétez : « afin de mieux évaluer la charge de travail »',prompt:'um den Arbeitsaufwand besser einschätzen ___',accepted:['zu können'],solution:'zu können',explanation:'Um ... zu exprime le but ; avec un modal, zu se place devant l’infinitif modal.'},
     {type:'text',question:'Complétez : « les documents sont numérisés »',prompt:'Die Materialien ___ digitalisiert.',accepted:['werden'],solution:'werden',explanation:'Le passif présent utilise werden conjugué.'},
     {type:'choice',question:'Quelle préposition accompagne « zugreifen » ?',options:['auf + accusatif','mit + datif','von + datif'],accepted:['auf + accusatif'],explanation:'La construction est auf etwas zugreifen.'}
    ]
   },
   5: {
    title:'Datenschutz im Unternehmen gewährleisten',
    setting:'Discussion entre une responsable informatique et la direction',
    dialogue:[
     {speaker:'Die Geschäftsführerin',original:'Wir möchten unseren digitalen Kundenservice erweitern, ohne dabei den Schutz persönlicher Daten zu gefährden.',fr:'Nous souhaitons développer notre service client numérique sans mettre en danger la protection des données personnelles.'},
     {speaker:'Der Datenschutzbeauftragte',original:'Das ist möglich, sofern wir von Anfang an festlegen, welche Informationen tatsächlich benötigt werden.',fr:'C’est possible, à condition que nous définissions dès le départ quelles informations sont réellement nécessaires.'},
     {speaker:'Die Geschäftsführerin',original:'Könnten wir die Daten nicht anonymisieren, bevor sie für statistische Auswertungen verwendet werden?',fr:'Ne pourrions-nous pas anonymiser les données avant de les utiliser pour des analyses statistiques ?'},
     {speaker:'Der Datenschutzbeauftragte',original:'Ja, dadurch ließe sich das Risiko erheblich verringern. Allerdings muss geprüft werden, ob eine vollständige Anonymisierung technisch möglich ist.',fr:'Oui, cela permettrait de réduire considérablement le risque. Il faut toutefois vérifier si une anonymisation complète est techniquement possible.'},
     {speaker:'Die Geschäftsführerin',original:'Wie stellen wir sicher, dass nur befugte Mitarbeitende Zugriff auf die Daten erhalten?',fr:'Comment nous assurer que seuls les employés autorisés aient accès aux données ?'},
     {speaker:'Der Datenschutzbeauftragte',original:'Indem wir rollenbasierte Zugriffsrechte einrichten und sämtliche Zugriffe protokollieren.',fr:'En mettant en place des droits d’accès selon les rôles et en enregistrant tous les accès.'},
     {speaker:'Die Geschäftsführerin',original:'Was geschieht, falls ein Sicherheitsvorfall festgestellt wird?',fr:'Que se passe-t-il si un incident de sécurité est détecté ?'},
     {speaker:'Der Datenschutzbeauftragte',original:'Dann muss der Vorfall unverzüglich gemeldet und dokumentiert werden. Je früher wir reagieren, desto geringer ist meist der Schaden.',fr:'L’incident doit alors être signalé et documenté sans délai. Plus nous réagissons tôt, plus les dégâts sont généralement limités.'},
     {speaker:'Die Geschäftsführerin',original:'Ich möchte, dass alle Teams geschult werden, bevor das neue System eingeführt wird.',fr:'Je souhaite que toutes les équipes soient formées avant la mise en place du nouveau système.'},
     {speaker:'Der Datenschutzbeauftragte',original:'Das ist entscheidend. Technik allein reicht nicht aus; die Mitarbeitenden müssen auch wissen, wie sie im Alltag verantwortungsvoll mit Daten umgehen.',fr:'C’est essentiel. La technologie ne suffit pas à elle seule ; les employés doivent également savoir comment traiter les données de manière responsable au quotidien.'}
    ],
    grammar:[
     {title:'Exprimer une condition formelle avec sofern',example:'Sofern wir die Daten anonymisieren, ...',explanation:'Sofern signifie « dans la mesure où / à condition que ». Il introduit une subordonnée dont le verbe conjugué se place à la fin.'},
     {title:'Exprimer une conséquence potentielle avec ließe sich',example:'Dadurch ließe sich das Risiko verringern.',explanation:'Ließe sich + infinitif présente une possibilité ou une solution envisageable au Konjunktiv II.'},
     {title:'Exprimer un moyen avec indem',example:'Indem wir Zugriffsrechte einrichten, ...',explanation:'Indem introduit la manière concrète de réaliser une action ; le verbe conjugué est placé à la fin.'},
     {title:'Construire une corrélation avec je ... desto',example:'Je früher wir reagieren, desto geringer ist der Schaden.',explanation:'Je ... desto signifie « plus ... plus ». Le comparatif suit je et la conséquence suit desto ; le verbe reste en deuxième position dans la proposition en desto.'},
     {title:'Exprimer une antériorité avec bevor',example:'Bevor das System eingeführt wird, ...',explanation:'Bevor signifie « avant que ». Il introduit une subordonnée avec le verbe conjugué à la fin.'}
    ],
    vocabulary:[
     {term:'der Datenschutz',meaning:'la protection des données',kind:'Nom masculin'},
     {term:'gefährden',meaning:'mettre en danger',kind:'Verbe régulier'},
     {term:'anonymisieren',meaning:'anonymiser',kind:'Verbe régulier'},
     {term:'die Auswertung',meaning:'l’analyse, l’exploitation des données',kind:'Nom féminin · Pluriel : die Auswertungen'},
     {term:'befugt',meaning:'autorisé, habilité',kind:'Adjectif'},
     {term:'das Zugriffsrecht',meaning:'le droit d’accès',kind:'Nom neutre · Pluriel : die Zugriffsrechte'},
     {term:'protokollieren',meaning:'consigner, enregistrer dans un journal',kind:'Verbe régulier'},
     {term:'der Sicherheitsvorfall',meaning:'l’incident de sécurité',kind:'Nom masculin · Pluriel : die Sicherheitsvorfälle'},
     {term:'unverzüglich',meaning:'sans délai, immédiatement',kind:'Adverbe'},
     {term:'verantwortungsvoll',meaning:'de manière responsable',kind:'Adjectif / adverbe'}
    ],
    exercises:[
     {type:'choice',question:'Quelle conjonction signifie « à condition que » ?',options:['sofern','bevor','während'],accepted:['sofern'],explanation:'Sofern exprime une condition.'},
     {type:'text',question:'Complétez : « Plus tôt nous réagissons, plus les dégâts sont faibles. »',prompt:'Je früher wir reagieren, desto ___ ist der Schaden.',accepted:['geringer'],solution:'geringer',explanation:'La structure je ... desto utilise des comparatifs.'},
     {type:'text',question:'Complétez : « avant que le système soit mis en place »',prompt:'bevor das System ___ wird',accepted:['eingeführt'],solution:'eingeführt',explanation:'Le passif présent associe werden conjugué et participe passé.'},
     {type:'choice',question:'Que signifie « unverzüglich » ?',options:['sans délai','de temps en temps','à l’avance'],accepted:['sans délai'],explanation:'Unverzüglich signifie immédiatement ou sans délai.'}
    ]
   }
  }

 },
 darija: {
  A1: {
  "1": {
    "title": "Faire connaissance et se présenter",
    "setting": "Deux voyageurs se rencontrent dans un café à Rabat",
    "dialogue": [
      {
        "speaker": "Nadia",
        "original": "السَّلَامْ، وَاشْ هَادْ البْلَاصَةْ خَاوْيَة؟",
        "latin": "S-slam, wash had l-blasa khawya?",
        "fr": "Bonjour, est-ce que cette place est libre ?"
      },
      {
        "speaker": "Youssef",
        "original": "إِيِيهْ، تْفَضَّلِي. جْلْسِي.",
        "latin": "Iyyeh, tfaddli. Jlsi.",
        "fr": "Oui, bien sûr. Assieds-toi."
      },
      {
        "speaker": "Nadia",
        "original": "شُكْرًا. سْمِّيتي نَادْيَة، وَنْتَ؟",
        "latin": "Shukran. Smiyti Nadia, w nta?",
        "fr": "Merci. Je m’appelle Nadia, et toi ?"
      },
      {
        "speaker": "Youssef",
        "original": "أَنَا يُوسْفْ. فْرَحَانْ بْالتَّعَارُفْ.",
        "latin": "Ana Youssef. Ferḥan b-t-ta3arof.",
        "fr": "Moi, c’est Youssef. Ravi de faire ta connaissance."
      },
      {
        "speaker": "Nadia",
        "original": "حْتَّى أَنَا. وَاشْ نْتَ مِنْ هْنَا؟",
        "latin": "Ḥtta ana. Wash nta men hna?",
        "fr": "Moi aussi. Tu es d’ici ?"
      },
      {
        "speaker": "Youssef",
        "original": "لَا، أَنَا مِنْ فَاسْ، وْدَابَا سَاكْنْ فْالرِّبَاطْ.",
        "latin": "La, ana men Fas, w daba saken f-Rbat.",
        "fr": "Non, je viens de Fès et maintenant j’habite à Rabat."
      },
      {
        "speaker": "Nadia",
        "original": "زْوِينْ! أَنَا مِنْ فْرَنْسَا، وْهَادِي أَوَّلْ مَرَّة لِيَّا فْالمَغْرِبْ.",
        "latin": "Zwin! Ana men Fransa, w hadi awal merra liya f-l-Mghrib.",
        "fr": "Super ! Je viens de France et c’est ma première fois au Maroc."
      },
      {
        "speaker": "Youssef",
        "original": "مَرْحْبَا بِيكْ. شْحَالْ هَادِي وَنْتِي هْنَا؟",
        "latin": "Marḥba bik. Shḥal hadi w nti hna?",
        "fr": "Bienvenue ! Depuis combien de temps es-tu ici ?"
      },
      {
        "speaker": "Nadia",
        "original": "غِيرْ جُوجْ يَامَاتْ. بَاقِي لِيَّا أُسْبُوعْ.",
        "latin": "Ghir joj yamat. Baqi liya usbou3.",
        "fr": "Seulement deux jours. Il me reste une semaine."
      },
      {
        "speaker": "Youssef",
        "original": "إِلَا بْغِيتِي، نْقْدَرْ نْوَرِّيكْ شْوِيَّة دْالمَدِينَة.",
        "latin": "Ila bghiti, nqder nwerrik shwiya d-l-mdina.",
        "fr": "Si tu veux, je peux te faire découvrir un peu la ville."
      }
    ],
    "grammar": [
      {
        "title": "Demander si quelque chose est libre avec واش",
        "example": "واش هاد البلاصة خاوية؟",
        "explanation": "واش introduit une question fermée. هاد البلاصة signifie « cette place » et خاوية « libre / vide »."
      },
      {
        "title": "Dire son prénom avec سميتي",
        "example": "سميتي نادية",
        "explanation": "سميتي signifie littéralement « mon nom est ». Pour demander le prénom : شنو سميتك؟"
      },
      {
        "title": "Exprimer l’origine avec من",
        "example": "أنا من فاس",
        "explanation": "من signifie « de / depuis ». Il sert à indiquer la ville ou le pays d’origine."
      }
    ],
    "vocabulary": [
      {
        "term": "البْلَاصَة",
        "latin": "l-blasa",
        "meaning": "la place, l’endroit",
        "kind": "Nom féminin"
      },
      {
        "term": "سْمِيَّة",
        "latin": "smiyya",
        "meaning": "le prénom, le nom",
        "kind": "Nom féminin"
      },
      {
        "term": "فْرَحَان",
        "latin": "ferḥan",
        "meaning": "content, ravi",
        "kind": "Adjectif"
      },
      {
        "term": "سَاكْن",
        "latin": "saken",
        "meaning": "habitant, qui réside",
        "kind": "Participe"
      },
      {
        "term": "بَاقِي",
        "latin": "baqi",
        "meaning": "il reste, encore",
        "kind": "Adverbe / adjectif"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Comment demander « Tu es d’ici ? »",
        "options": [
          "واش نتا من هنا؟",
          "شحال هادي؟",
          "شنو سميتك؟"
        ],
        "accepted": [
          "واش نتا من هنا؟"
        ],
        "explanation": "واش نتا من هنا؟ signifie « Tu es d’ici ? »."
      },
      {
        "type": "text",
        "question": "Complétez : « Je m’appelle Nadia. »",
        "prompt": "___ نادية",
        "accepted": [
          "سميتي"
        ],
        "solution": "سميتي",
        "explanation": "سميتي signifie « je m’appelle »."
      },
      {
        "type": "text",
        "question": "Traduisez « Je viens de Fès. »",
        "prompt": "أنا ___ فاس",
        "accepted": [
          "من"
        ],
        "solution": "من",
        "explanation": "من introduit l’origine."
      },
      {
        "type": "choice",
        "question": "Que signifie بَاقِي لِيَّا أُسْبُوعْ ?",
        "options": [
          "Il me reste une semaine",
          "Je suis ici depuis une semaine",
          "Je pars dans une semaine"
        ],
        "accepted": [
          "Il me reste une semaine"
        ],
        "explanation": "باقي ليا signifie « il me reste »."
      }
    ]
  },
  "2": {
    "title": "Commander un café et un petit-déjeuner",
    "setting": "Dans un petit café de quartier à Marrakech",
    "dialogue": [
      {
        "speaker": "Le client",
        "original": "صْبَاحْ الخِيرْ، عَافَاكْ، بْغِيتْ قَهْوَة حْلِيبْ.",
        "latin": "Sbaḥ l-khir, 3afak, bghit qhwa ḥlib.",
        "fr": "Bonjour, s’il vous plaît, je voudrais un café au lait."
      },
      {
        "speaker": "La serveuse",
        "original": "مَرْحْبَا، بْغِيتِيهَا كْبِيرَة وَلَّا صْغِيرَة؟",
        "latin": "Marḥba, bghitiha kbira wlla sghira?",
        "fr": "Bonjour, tu la veux grande ou petite ?"
      },
      {
        "speaker": "Le client",
        "original": "صْغِيرَة، وَزِيدِي مْعَاهَا مْسَمَّنْ.",
        "latin": "Sghira, w zidi m3aha msemen.",
        "fr": "Petite, et ajoute un msemen avec."
      },
      {
        "speaker": "La serveuse",
        "original": "وَاشْ بْغِيتْ شِي عْسَلْ وَلَّا جْبْنْ؟",
        "latin": "Wash bghit shi 3sel wlla jben?",
        "fr": "Tu veux du miel ou du fromage avec ?"
      },
      {
        "speaker": "Le client",
        "original": "شْوِيَّة دْالعْسَلْ، عَافَاكْ.",
        "latin": "Shwiya d-l-3sel, 3afak.",
        "fr": "Un peu de miel, s’il te plaît."
      },
      {
        "speaker": "La serveuse",
        "original": "وَاشْ نْجِيبْ لِيكْ حَتَّى المَاءْ؟",
        "latin": "Wash njib lik ḥtta l-ma?",
        "fr": "Est-ce que je t’apporte aussi de l’eau ?"
      },
      {
        "speaker": "Le client",
        "original": "إِيِيهْ، قَارُورَة صْغِيرَة.",
        "latin": "Iyyeh, qarura sghira.",
        "fr": "Oui, une petite bouteille."
      },
      {
        "speaker": "La serveuse",
        "original": "حَاضْرْ. شِي حَاجَة خْرَى؟",
        "latin": "Ḥader. Shi ḥaja khra?",
        "fr": "D’accord. Autre chose ?"
      },
      {
        "speaker": "Le client",
        "original": "لَا، هَادْشِي كَافِي. شْحَالْ غَادِي يْجِي؟",
        "latin": "La, hadshi kafi. Shḥal ghadi yji?",
        "fr": "Non, ça suffit. Combien ça fera ?"
      },
      {
        "speaker": "La serveuse",
        "original": "خْمْسَة وْعْشْرِينْ دْرْهَمْ. بِالصِّحَّة وْالرَّاحَة.",
        "latin": "Khmsa w 3shrin derhem. B-sseḥḥa w r-raḥa.",
        "fr": "Vingt-cinq dirhams. Bon appétit et bonne dégustation."
      }
    ],
    "grammar": [
      {
        "title": "Exprimer une demande avec بْغِيت",
        "example": "بغيت قهوة",
        "explanation": "بغيت signifie « je voudrais / je veux ». C’est une formule courante pour commander ou demander quelque chose."
      },
      {
        "title": "Proposer un choix avec وَلَّا",
        "example": "كبيرة ولا صغيرة؟",
        "explanation": "وَلَّا signifie « ou bien » dans une question proposant deux options."
      },
      {
        "title": "Quantifier avec شوية ديال",
        "example": "شوية ديال العسل",
        "explanation": "شوية signifie « un peu ». ديال introduit ce dont on veut une petite quantité."
      }
    ],
    "vocabulary": [
      {
        "term": "قَهْوَة",
        "latin": "qhwa",
        "meaning": "café",
        "kind": "Nom féminin"
      },
      {
        "term": "حْلِيب",
        "latin": "ḥlib",
        "meaning": "lait",
        "kind": "Nom masculin"
      },
      {
        "term": "مْسَمَّن",
        "latin": "msemen",
        "meaning": "crêpe feuilletée marocaine",
        "kind": "Nom masculin"
      },
      {
        "term": "عْسَل",
        "latin": "3sel",
        "meaning": "miel",
        "kind": "Nom masculin"
      },
      {
        "term": "قَارُورَة",
        "latin": "qarura",
        "meaning": "bouteille",
        "kind": "Nom féminin"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Que signifie بْغِيتْ قَهْوَة حْلِيبْ ?",
        "options": [
          "Je voudrais un café au lait",
          "Je voudrais du thé",
          "Je n’aime pas le café"
        ],
        "accepted": [
          "Je voudrais un café au lait"
        ],
        "explanation": "بغيت signifie « je voudrais » et قهوة حليب « café au lait »."
      },
      {
        "type": "text",
        "question": "Complétez : « un peu de miel »",
        "prompt": "___ دالعسل",
        "accepted": [
          "شوية"
        ],
        "solution": "شوية",
        "explanation": "شوية signifie « un peu »."
      },
      {
        "type": "choice",
        "question": "Quel mot propose une alternative ?",
        "options": [
          "ولا",
          "معاه",
          "كافي"
        ],
        "accepted": [
          "ولا"
        ],
        "explanation": "ولا signifie « ou bien »."
      },
      {
        "type": "text",
        "question": "Traduisez « bouteille ».",
        "prompt": "Écrivez en arabe.",
        "accepted": [
          "قارورة",
          "قَارُورَة"
        ],
        "solution": "قارورة",
        "explanation": "قارورة signifie bouteille."
      }
    ]
  },
  "3": {
    "title": "Demander son chemin dans la médina",
    "setting": "Un visiteur cherche la place principale dans la médina de Fès",
    "dialogue": [
      {
        "speaker": "Le visiteur",
        "original": "سْمَحْ لِي، فِينْ كَايْنَة جَامْعْ القَرَوِيِّينْ؟",
        "latin": "Smeḥ li, fin kayna Jame3 l-Qarawiyyin?",
        "fr": "Excusez-moi, où se trouve la mosquée Al Quaraouiyine ?"
      },
      {
        "speaker": "Le passant",
        "original": "رَاهَا قْرِيبَة مِنْ هْنَا.",
        "latin": "Raha qriba men hna.",
        "fr": "Elle est près d’ici."
      },
      {
        "speaker": "Le visiteur",
        "original": "نْمْشِي نِيشَانْ وَلَّا نْدُورْ مِنْ اليَمِينْ؟",
        "latin": "Nmshi nishan wlla ndur men l-ymin?",
        "fr": "Je vais tout droit ou je tourne à droite ?"
      },
      {
        "speaker": "Le passant",
        "original": "سِيرْ نِيشَانْ حَتَّى لْلبَابْ الكْبِيرْ.",
        "latin": "Sir nishan ḥtta l-lbab l-kbir.",
        "fr": "Va tout droit jusqu’à la grande porte."
      },
      {
        "speaker": "Le visiteur",
        "original": "وَمِنْ تَمَّا؟",
        "latin": "W men temma?",
        "fr": "Et de là ?"
      },
      {
        "speaker": "Le passant",
        "original": "دُورْ عَلَى اليَمِينْ، غَادِي تْلْقَاهَا قُدَّامَكْ.",
        "latin": "Dur 3la l-ymin, ghadi tlqaha qddamek.",
        "fr": "Tourne à droite, tu la trouveras devant toi."
      },
      {
        "speaker": "Le visiteur",
        "original": "وَاشْ بَعِيدَة عَلَى رْجْلِي؟",
        "latin": "Wash b3ida 3la rjli?",
        "fr": "Est-ce loin à pied ?"
      },
      {
        "speaker": "Le passant",
        "original": "لَا، غِيرْ عَشْرَة دْقَايْقْ تَقْرِيبًا.",
        "latin": "La, ghir 3shra dqayeq taqriban.",
        "fr": "Non, seulement dix minutes environ."
      },
      {
        "speaker": "Le visiteur",
        "original": "بَارَكَ الله فِيكْ، شُكْرًا بْزَّافْ.",
        "latin": "Baraka llah fik, shukran bzzaf.",
        "fr": "Merci beaucoup, que Dieu te bénisse."
      },
      {
        "speaker": "Le passant",
        "original": "بْلَا جْمِيلْ، مَرْحْبَا. تْفَرَّجْ فْالمَدِينَة!",
        "latin": "Bla jmil, marḥba. Tferrej f-l-mdina!",
        "fr": "Avec plaisir, bienvenue. Profite de la médina !"
      }
    ],
    "grammar": [
      {
        "title": "Demander un lieu avec فِين كاينة",
        "example": "فين كاينة المحطة؟",
        "explanation": "فين signifie « où ». كاينة s’emploie avec un nom féminin ; كاين avec un nom masculin."
      },
      {
        "title": "Donner une direction avec نيشان",
        "example": "سير نيشان",
        "explanation": "نيشان signifie « tout droit ». سير est l’impératif de « aller » adressé à une personne."
      },
      {
        "title": "Exprimer la proximité avec قريبة من",
        "example": "قريبة من هنا",
        "explanation": "قريبة من signifie « proche de ». L’adjectif s’accorde avec le nom féminin."
      }
    ],
    "vocabulary": [
      {
        "term": "فِين",
        "latin": "fin",
        "meaning": "où",
        "kind": "Adverbe interrogatif"
      },
      {
        "term": "قْرِيب",
        "latin": "qrib",
        "meaning": "proche",
        "kind": "Adjectif"
      },
      {
        "term": "نِيشَان",
        "latin": "nishan",
        "meaning": "tout droit",
        "kind": "Adverbe"
      },
      {
        "term": "اليَمِين",
        "latin": "l-ymin",
        "meaning": "la droite",
        "kind": "Nom masculin"
      },
      {
        "term": "قُدَّام",
        "latin": "qddam",
        "meaning": "devant",
        "kind": "Préposition"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Comment demander « Où se trouve la gare ? »",
        "options": [
          "فين كاينة المحطة؟",
          "شحال الثمن؟",
          "واش بعيدة؟"
        ],
        "accepted": [
          "فين كاينة المحطة؟"
        ],
        "explanation": "فين كاينة demande où se trouve un lieu féminin."
      },
      {
        "type": "text",
        "question": "Complétez : « tout droit »",
        "prompt": "سير ___",
        "accepted": [
          "نيشان"
        ],
        "solution": "نيشان",
        "explanation": "نيشان signifie tout droit."
      },
      {
        "type": "choice",
        "question": "Que signifie قريبة من هنا ?",
        "options": [
          "Près d’ici",
          "Loin d’ici",
          "À gauche"
        ],
        "accepted": [
          "Près d’ici"
        ],
        "explanation": "قريبة من هنا signifie près d’ici."
      },
      {
        "type": "text",
        "question": "Traduisez « à droite ».",
        "prompt": "Écrivez en arabe.",
        "accepted": [
          "اليمين"
        ],
        "solution": "اليمين",
        "explanation": "اليمين signifie la droite."
      }
    ]
  },
  "4": {
    "title": "Parler de sa famille",
    "setting": "Deux collègues discutent pendant une pause",
    "dialogue": [
      {
        "speaker": "Salma",
        "original": "وَاشْ عَنْدَكْ خُوتْ؟",
        "latin": "Wash 3andek khut?",
        "fr": "Est-ce que tu as des frères et sœurs ?"
      },
      {
        "speaker": "Amine",
        "original": "إِيِيهْ، عَنْدِي خُو وَجُوجْ خْوَاتَاتْ.",
        "latin": "Iyyeh, 3andi khu w joj khwatat.",
        "fr": "Oui, j’ai un frère et deux sœurs."
      },
      {
        "speaker": "Salma",
        "original": "وَاشْ كَيْسْكْنُو مْعَاكْ؟",
        "latin": "Wash kaysknu m3ak?",
        "fr": "Est-ce qu’ils habitent avec toi ?"
      },
      {
        "speaker": "Amine",
        "original": "خُتِّي كَاتْسْكَنْ فْفَاسْ، وْخْوَاتَاتِي فْالقْنِيطْرَة.",
        "latin": "Khti katsken f-Fas, w khwatati f-l-Qnitra.",
        "fr": "Mon frère habite à Fès et mes sœurs à Kénitra."
      },
      {
        "speaker": "Salma",
        "original": "وَاشْ كَاتْشُوفْهُمْ كُلّ أُسْبُوعْ؟",
        "latin": "Wash katshufhum kull usbou3?",
        "fr": "Est-ce que tu les vois chaque semaine ?"
      },
      {
        "speaker": "Amine",
        "original": "مَا شِي دَايْمًا، حِيتْ كُلّ وَاحْدْ عَنْدُو خْدْمْتُو.",
        "latin": "Ma shi dayman, ḥit kull waḥed 3andu khedmto.",
        "fr": "Pas toujours, parce que chacun a son travail."
      },
      {
        "speaker": "Salma",
        "original": "وَالْوَالِيدِينْ دْيَالَكْ، فِينْ سَاكْنِينْ؟",
        "latin": "W l-walidin dyalek, fin sakenin?",
        "fr": "Et tes parents, où habitent-ils ?"
      },
      {
        "speaker": "Amine",
        "original": "سَاكْنِينْ فْقَرْيَة قْرِيبَة مِنْ فَاسْ.",
        "latin": "Sakenin f-qarya qriba men Fas.",
        "fr": "Ils habitent dans un village près de Fès."
      },
      {
        "speaker": "Salma",
        "original": "مْزْيَانْ، خَاصَّكْ تْمْشِي تْزُورْهُمْ قْرِيبْ.",
        "latin": "Mzyan, khassak tmshi tzurhum qrib.",
        "fr": "C’est bien, il faut que tu ailles leur rendre visite bientôt."
      },
      {
        "speaker": "Amine",
        "original": "عَنْدَكْ الصَّحّ، غَادِي نْمْشِي عْنْدْهُمْ هَادْ الوِيكَانْدْ.",
        "latin": "3andek ṣ-ṣaḥḥ, ghadi nmshi 3ndhum had l-weekend.",
        "fr": "Tu as raison, je vais aller les voir ce week-end."
      }
    ],
    "grammar": [
      {
        "title": "Exprimer la possession avec عندي",
        "example": "عندي جوج خواتات",
        "explanation": "عندي signifie « j’ai ». La personne change le suffixe : عندك « tu as », عندو « il a », عندها « elle a »."
      },
      {
        "title": "Parler d’une habitude avec كـ",
        "example": "كاتشوفهم كل أسبوع",
        "explanation": "Le préfixe كـ marque souvent une action habituelle au présent. Il s’ajoute à la forme verbale."
      },
      {
        "title": "Donner une raison avec حيت",
        "example": "ماشي ديما حيت خدام",
        "explanation": "حيت signifie « parce que ». Il introduit la raison d’une situation."
      }
    ],
    "vocabulary": [
      {
        "term": "خُوت",
        "latin": "khut",
        "meaning": "frères et sœurs",
        "kind": "Nom pluriel"
      },
      {
        "term": "خُتّ",
        "latin": "kht",
        "meaning": "frère",
        "kind": "Nom masculin"
      },
      {
        "term": "خْوَاتَات",
        "latin": "khwatat",
        "meaning": "sœurs",
        "kind": "Nom féminin pluriel"
      },
      {
        "term": "الوَالِيدِين",
        "latin": "l-walidin",
        "meaning": "les parents",
        "kind": "Nom pluriel"
      },
      {
        "term": "يْزُور",
        "latin": "yzur",
        "meaning": "rendre visite",
        "kind": "Verbe"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Comment dit-on « J’ai deux sœurs » ?",
        "options": [
          "عندي جوج خواتات",
          "عندك خوت",
          "كنشوفهم"
        ],
        "accepted": [
          "عندي جوج خواتات"
        ],
        "explanation": "عندي signifie « j’ai » et جوج خواتات « deux sœurs »."
      },
      {
        "type": "text",
        "question": "Complétez : « parce que »",
        "prompt": "___",
        "accepted": [
          "حيت"
        ],
        "solution": "حيت",
        "explanation": "حيت introduit une cause."
      },
      {
        "type": "choice",
        "question": "Que signifie كل أسبوع ?",
        "options": [
          "Chaque semaine",
          "Chaque jour",
          "L’année prochaine"
        ],
        "accepted": [
          "Chaque semaine"
        ],
        "explanation": "كل أسبوع signifie chaque semaine."
      },
      {
        "type": "text",
        "question": "Traduisez « les parents ».",
        "prompt": "Écrivez en arabe.",
        "accepted": [
          "الوالدين"
        ],
        "solution": "الوالدين",
        "explanation": "الوالدين signifie les parents."
      }
    ]
  },
  "5": {
    "title": "Acheter des fruits au marché",
    "setting": "Au marché, devant un étal de fruits",
    "dialogue": [
      {
        "speaker": "La cliente",
        "original": "السَّلَامْ، شْحَالْ هَادْ التُّفَّاحْ؟",
        "latin": "S-slam, shḥal had t-tuffaḥ?",
        "fr": "Bonjour, combien coûtent ces pommes ?"
      },
      {
        "speaker": "Le marchand",
        "original": "خَمْسَة عْشَرْ دْرْهَمْ لِلكِيلُو.",
        "latin": "Khamsṭash derhem l-kilo.",
        "fr": "Quinze dirhams le kilo."
      },
      {
        "speaker": "La cliente",
        "original": "عْطِينِي نُصّ كِيلُو، عَافَاكْ.",
        "latin": "3ṭini noṣṣ kilo, 3afak.",
        "fr": "Donnez-moi un demi-kilo, s’il vous plaît."
      },
      {
        "speaker": "Le marchand",
        "original": "بْغِيتِي شِي بَانَانْ وَلَّا بْرْتْقَالْ؟",
        "latin": "Bghiti shi banan wlla bṛṭqal?",
        "fr": "Tu veux des bananes ou des oranges ?"
      },
      {
        "speaker": "La cliente",
        "original": "إِيِيهْ، زِيدْ لِي جُوجْ بَانَانَاتْ.",
        "latin": "Iyyeh, zid li joj bananat.",
        "fr": "Oui, ajoute-moi deux bananes."
      },
      {
        "speaker": "Le marchand",
        "original": "هَاهُمَا. وَاشْ بْغِيتِي شِي حَاجَة خْرَى؟",
        "latin": "Hahuma. Wash bghiti shi ḥaja khra?",
        "fr": "Les voilà. Tu veux autre chose ?"
      },
      {
        "speaker": "La cliente",
        "original": "لَا، صَافِي. شْحَالْ المْجْمُوعْ؟",
        "latin": "La, ṣafi. Shḥal l-majmu3?",
        "fr": "Non, c’est tout. Combien cela fait-il au total ?"
      },
      {
        "speaker": "Le marchand",
        "original": "خَمْسَة وْعْشْرِينْ دْرْهَمْ.",
        "latin": "Khmsa w 3shrin derhem.",
        "fr": "Vingt-cinq dirhams."
      },
      {
        "speaker": "La cliente",
        "original": "هَاكْ ثَلَاثِينْ. رَدّْ لِي خَمْسَة.",
        "latin": "Hak tlathin. Redd li khmsa.",
        "fr": "Voilà trente. Rendez-moi cinq."
      },
      {
        "speaker": "Le marchand",
        "original": "تْفَضَّلِي، وَشُكْرًا. نْهَارْكْ مُبَارَكْ.",
        "latin": "Tfaddli, w shukran. Nharak mbarek.",
        "fr": "Voilà, merci. Bonne journée."
      }
    ],
    "grammar": [
      {
        "title": "Demander un prix avec شحال",
        "example": "شحال هاد التفاح؟",
        "explanation": "شحال signifie « combien ». Il sert à demander le prix ou une quantité."
      },
      {
        "title": "Demander une quantité avec عْطيني",
        "example": "عطيني نص كيلو",
        "explanation": "عطيني signifie « donne-moi ». C’est l’impératif de عطى avec le pronom « moi »."
      },
      {
        "title": "Demander le total avec شحال المجموع",
        "example": "شحال المجموع؟",
        "explanation": "المجموع signifie « le total ». Cette question permet de demander la somme à payer."
      }
    ],
    "vocabulary": [
      {
        "term": "التُّفَّاح",
        "latin": "t-tuffaḥ",
        "meaning": "les pommes",
        "kind": "Nom masculin collectif"
      },
      {
        "term": "بَانَان",
        "latin": "banan",
        "meaning": "banane",
        "kind": "Nom masculin"
      },
      {
        "term": "بْرْتْقَال",
        "latin": "bṛṭqal",
        "meaning": "orange",
        "kind": "Nom masculin"
      },
      {
        "term": "نُصّ",
        "latin": "noṣṣ",
        "meaning": "demi, moitié",
        "kind": "Nom / quantificateur"
      },
      {
        "term": "المْجْمُوع",
        "latin": "l-majmu3",
        "meaning": "le total",
        "kind": "Nom masculin"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Comment demander « Combien coûtent ces pommes ? »",
        "options": [
          "شحال هاد التفاح؟",
          "عطيني نص كيلو",
          "واش بغيتي؟"
        ],
        "accepted": [
          "شحال هاد التفاح؟"
        ],
        "explanation": "شحال introduit une question sur le prix."
      },
      {
        "type": "text",
        "question": "Complétez : « un demi-kilo »",
        "prompt": "___ كيلو",
        "accepted": [
          "نص"
        ],
        "solution": "نص",
        "explanation": "نص signifie demi ou moitié."
      },
      {
        "type": "choice",
        "question": "Que signifie المجموع ?",
        "options": [
          "Le total",
          "Le marché",
          "La monnaie"
        ],
        "accepted": [
          "Le total"
        ],
        "explanation": "المجموع signifie le total."
      },
      {
        "type": "text",
        "question": "Traduisez « Donne-moi ». ",
        "prompt": "Écrivez en arabe.",
        "accepted": [
          "عطيني"
        ],
        "solution": "عطيني",
        "explanation": "عطيني est une demande directe et courante."
      }
    ]
  }
},
  A2: {
   1: {
    title: 'Arriver dans une maison d’hôtes',
    setting: 'À l’accueil d’une maison d’hôtes dans le Haut Atlas',
    dialogue: [
     {speaker:'Le voyageur',original:'السَّلَامُ عَلَيْكُمْ، وَاشْ عَنْدْكُمْ شِي غْرْفَة خَاوْيَة لْيُومَيْنْ؟',latin:'S-slam 3likom, wash 3andkom shi ghorfa khawya l-yōmēn?',fr:'Bonjour, avez-vous une chambre libre pour deux nuits ?'},
     {speaker:'La réceptionniste',original:'وَعَلَيْكُمُ السَّلَام، مْرَحْبَا بِيك. إِيِيه، عَنْدْنَا غْرْفَة فِيهَا فْرَاشْ.',latin:'Wa 3likom s-slam, marhba bik. Iyyeh, 3andna ghorfa fiha frash.',fr:'Bonjour, bienvenue. Oui, nous avons une chambre avec deux lits.'},
     {speaker:'Le voyageur',original:'وَاشْ مُمْكِنْ نْشُوفْ الغْرْفَة قْبَلْ مَا نْحْجَزْ؟',latin:'Wash momkin nshuf l-ghorfa qbel ma nhjez?',fr:'Est-ce que je peux voir la chambre avant de réserver ?'},
     {speaker:'La réceptionniste',original:'طْبَعًا، تْفَضَّلْ مْعَايَا، رَاهْ فَالطَّابَقْ الفُوقَانِي.',latin:'Tbe3an, tfaddel m3aya, rah f-t-tabq l-fouqani.',fr:'Bien sûr, suivez-moi, elle est à l’étage.'},
     {speaker:'Le voyageur',original:'وَاشْ الحَمَّامْ دَاخِلْ الغْرْفَة وَلَّا مُشْتَرَكْ؟',latin:'Wash l-hmmam dakhel l-ghorfa wlla moshtarak?',fr:'La salle de bains est-elle dans la chambre ou partagée ?'},
     {speaker:'La réceptionniste',original:'الحَمَّامْ دَاخِلْ الغْرْفَة، وَكَايْنْ حَتَّى تْرَاسْ كَيْطَلَّ عَلَى الجْبَل.',latin:'L-hmmam dakhel l-ghorfa, w kayn hetta terras kayṭell 3la l-jbel.',fr:'La salle de bains est dans la chambre, et il y a aussi une terrasse qui donne sur la montagne.'},
     {speaker:'Le voyageur',original:'زْوِينْ بْزَّافْ. شْحَالْ ثْمَنْ اللِّيلَة؟',latin:'Zwin bzzaf. Shhal taman l-lila?',fr:'Très bien. Quel est le prix de la nuit ?'},
     {speaker:'La réceptionniste',original:'رْبْعْمِيَّة دْرْهَمْ لِلِّيلَة، وَالفْطُورْ دَاخِلْ فَالثَّمَنْ.',latin:'Rbe3miya derhem l-lila, w l-ftor dakhel f-t-taman.',fr:'Quatre cents dirhams par nuit, petit-déjeuner compris.'},
     {speaker:'Le voyageur',original:'مْزْيَانْ، غَادِي نْخُدْهَا لْجُوجْ لْيَالِي. وَاشْ نْقْدَرْ نْخَلَّصْ بِالبْطَاقَة؟',latin:'Mzyan, ghadi nkhodha l-joj lyali. Wash nqder nkhlles b-l-btaca?',fr:'Parfait, je vais la prendre pour deux nuits. Est-ce que je peux payer par carte ?'},
     {speaker:'La réceptionniste',original:'سْمَحْ لِي، مَا كَنْقْبْلُوشْ البْطَاقَة. غِيرْ الكَاشْ، وَتْقْدَرْ تْخَلَّصْ مْلِّي تْوْصَلْ.',latin:'Smeh li, ma kanqebloush l-btaca. Ghir l-cash, w tqder tkhelles mlli twsel.',fr:'Désolée, nous n’acceptons pas les cartes. C’est uniquement en espèces, et vous pourrez payer à votre arrivée.'}
    ],
    grammar: [
     {title:'Poser une question avec واش',example:'واش عندكم شي غرفة؟',explanation:'واش ouvre une question à laquelle on peut répondre par oui ou non. Il se place au début de la phrase, sans modifier l’ordre habituel des mots.'},
     {title:'Exprimer une quantité ou une chose non précisée avec شي',example:'شي غرفة خاوية',explanation:'Devant un nom, شي signifie « un / une », « quelque » ou « un certain ». Il donne un sens indéfini : on ne désigne pas une chambre particulière.'},
     {title:'Accorder l’adjectif au féminin',example:'غرفة خاوية',explanation:'غرفة est féminin ; l’adjectif prend donc la forme خاوية. Au masculin, on dit خاوي. Cet accord est très fréquent en darija.'},
     {title:'Relier les mots avec ديال',example:'جوج ديال السراير',explanation:'ديال exprime l’appartenance ou la relation, comme « de ». Il sert aussi après un nombre : littéralement « deux de lits », naturellement « deux lits ». On le retrouve dans ثمن ديال الليلة.'},
     {title:'Parler du futur avec غادي',example:'غادي ناخدها',explanation:'غادي placé avant un verbe à l’inaccompli exprime le futur ou une intention. Ici, غادي ناخدها signifie « je vais la prendre ». Le pronom ـها renvoie à la chambre.'}
    ],
    vocabulary: [
     {term:'غرفة',latin:'ghorfa',meaning:'chambre',kind:'Nom féminin'},
     {term:'خاوية',latin:'khawya',meaning:'libre, vacante (féminin)',kind:'Adjectif'},
     {term:'سرير',latin:'srir',meaning:'lit',kind:'Nom masculin'},
     {term:'الحمّام',latin:'l-hmmam',meaning:'salle de bains',kind:'Nom masculin'},
     {term:'مشترك',latin:'moshtarak',meaning:'partagé, commun',kind:'Adjectif masculin'},
     {term:'تراس',latin:'terras',meaning:'terrasse',kind:'Nom masculin'},
     {term:'يطلّ',latin:'kayṭell',meaning:'donner sur, avoir vue sur',kind:'Verbe',forms:'Présent : كيطلّ · Passé : طلّ · Futur : غادي يطلّ'},
     {term:'الثمن',latin:'t-taman',meaning:'le prix',kind:'Nom masculin'},
     {term:'يحجز',latin:'kayhjez',meaning:'réserver',kind:'Verbe',forms:'Présent : كيحجز · Passé : حجز · Futur : غادي يحجز'},
     {term:'يخلّص',latin:'kaykhlles',meaning:'payer',kind:'Verbe',forms:'Présent : كيخلّص · Passé : خلّص · Futur : غادي يخلّص'}
    ],
    exercises: [
     {type:'choice',question:'Quel mot place-t-on au début d’une question fermée ?',options:['واش','شحال','فين'],accepted:['واش'],explanation:'واش introduit une question à réponse oui/non.'},
     {type:'text',question:'Complétez la phrase : « Je vais prendre la chambre. »',prompt:'غادي ___ الغرفة.',accepted:['ناخد'],solution:'ناخد',explanation:'Après غادي, on emploie le verbe à l’inaccompli : غادي ناخدها, « je vais la prendre ».'},
     {type:'text',question:'Traduisez en darija : « La chambre est libre. »',prompt:'Écrivez la phrase en arabe.',accepted:['الغرفة خاوية','الغرفة راه خاوية'],solution:'الغرفة خاوية',explanation:'غرفة est féminin ; on utilise donc l’adjectif خاوية.'},
     {type:'text',question:'Demandez si la salle de bains est dans la chambre ou partagée.',prompt:'Écrivez la question en darija.',accepted:['واش الحمام داخل الغرفة ولا مشترك','واش الحمام داخل الغرفة ولا مشترك؟','واش الحَمّام داخل الغرفة ولا مشترك'],solution:'واش الحمّام داخل الغرفة ولا مشترك؟',explanation:'La question commence par واش et oppose les deux possibilités avec ولا (« ou »).'}
    ]
   }, 
   2: {
    title: 'Préparer une randonnée dans l’Atlas',
    setting: 'Dans la maison d’hôtes, la veille d’une randonnée',
    dialogue: [
     {speaker:'Le voyageur',original:'بْغِيتْ نْسَوْلَكْ عَلَى شِي مَسْلَكْ دْيَالْ المْشِي قْرِيبْ مِنْ هْنَا.',latin:'Bghit nsowlek 3la shi maslak dyal l-mshi qrib men hna.',fr:'Je voudrais te demander s’il y a un sentier de randonnée près d’ici.'},
     {speaker:'L’hôte',original:'إِيِيه، كَايْنْ وَاحْدْ المَسْلَكْ كَيْدُوزْ مِنْ وَسْطْ الغَابَة وَكَيْطْلَعْ لْوَاحْدْ القْرْيَة صْغِيرَة.',latin:'Iyyeh, kayn wahed l-maslak kaydouz men west l-ghaba w kaytla3 l-wahed l-qrya sghira.',fr:'Oui, il y a un sentier qui traverse la forêt et monte jusqu’à un petit village.'},
     {speaker:'Le voyageur',original:'شْحَالْ كَيْخْدْ هَادْ المَسْلَكْ؟',latin:'Shhal kaykhed had l-maslak?',fr:'Combien de temps prend ce sentier ?'},
     {speaker:'L’hôte',original:'تْقْرِيبًا ثْلَاثَة دْيَالْ السَّاعَاتْ، عَلَى حْسَابْ السُّرْعَة دْيَالَكْ. فْالأَوَّلْ سَاهْلَة، وْمْنْ بَعْدْ كَاتْطْلَعْ شْوِيَّة، وْخَاصَّكْ تْلْبَسْ صْبَاطْ مْرِيحْ.',latin:'Tqriban tlata dyal s-sa3at, 3la hsab s-sor3a dyalek. F-l-awwel sahla, w men ba3d kat-tla3 shwiya, w khassak telbes sbbat mrih.',fr:'Environ trois heures, selon ton rythme. Au début, le sentier est facile ; ensuite, il monte un peu, donc il faut porter des chaussures confortables.'},
     {speaker:'Le voyageur',original:'وَاشْ الطَّرِيقْ صْعِيبَة؟',latin:'Wash t-triq s3iba?',fr:'Est-ce que le chemin est difficile ?'},

     {speaker:'Le voyageur',original:'نْقْدَرْ نْمْشِي بُوحْدِي وَلَّا خَاصْنِي شِي دْلِيلْ؟',latin:'Nqder nmshi b-waḥdi wlla khassni shi dalil?',fr:'Est-ce que je peux y aller seul ou me faut-il un guide ?'},
     {speaker:'L’hôte',original:'الأَحْسَنْ تْمْشِي مْعَ شِي دْلِيلْ، حِيتْ كَايْعْرَفْ المَنْطْقَة مْزْيَانْ.',latin:'L-ahsan tmshi m3a shi dalil, hit kay3ref l-mantaqa mzyan.',fr:'Le mieux, c’est d’y aller avec un guide, car il connaît bien la région.'},
     {speaker:'Le voyageur',original:'مْزْيَانْ. وَاشْ تْقْدَرْ تْعَيَّطْ لِيهْ لِيَّا؟',latin:'Mzyan. Wash tqder t3eyyet lih liya?',fr:'D’accord. Est-ce que tu peux l’appeler pour moi ?'},
     {speaker:'L’hôte',original:'بِكُلْ فَرْحَة. نْقُولْ لِيهْ يْجِي غْدَا مْعَ التَّمْنِيَة دْالصُّبْحْ؟',latin:'B-koll ferha. Ngol lih yji ghdda m3a t-tmenya d-s-sbah?',fr:'Avec plaisir. Je lui dis de venir demain à huit heures du matin ?'},
     {speaker:'Le voyageur',original:'إِيِيه، وَغَادِي نْوَجَّدْ المَا وَشِي حَاجَة نَاكُلْهَا فْالطَّرِيقْ.',latin:'Iyyeh, w ghadi nwjjed l-ma w shi haja nakolha f-t-triq.',fr:'Oui, et je vais préparer de l’eau et quelque chose à manger pour le chemin.'}
    ],
    grammar: [
     {title:'Exprimer une intention avec بغيت',example:'بغيت نسولك',explanation:'بغيت signifie « je voudrais » ou « j’ai envie de ». Il est suivi d’un verbe à l’inaccompli : بغيت نمشي (« je voudrais partir »), بغيت نتعلّم (« je voudrais apprendre »).'},
     {title:'Dire « il y a » avec كاين',example:'كاين واحد المسلك',explanation:'كاين (masculin) et كاينة (féminin) servent à présenter l’existence ou la présence de quelque chose. Au pluriel, on entend notamment كاينين.'},
     {title:'Demander une durée avec شحال كياخد',example:'شحال كياخد هاد المسلك؟',explanation:'شحال signifie « combien ». Avec كياخد (« il prend »), la question porte sur le temps nécessaire : « Combien de temps cela prend-il ? ».'},
     {title:'Situer les étapes avec فالأول et من بعد',example:'فالأول سهلة، ومن بعد كاتطلع',explanation:'فالأول signifie « au début » et من بعد « ensuite / après ». Ces deux expressions permettent d’organiser un récit ou de décrire un itinéraire dans l’ordre.'},
     {title:'Exprimer la nécessité avec خاصّ',example:'خاصّك تلبس صباط مريح',explanation:'خاصّك signifie « il faut que tu… » ou « tu dois… ». Il est suivi d’un verbe à l’inaccompli. La forme varie selon la personne : خاصّني (« il faut que je »), خاصّك (« il faut que tu »).'}
    ],
    vocabulary: [
     {term:'مَسْلَك',latin:'maslak',meaning:'sentier, itinéraire',kind:'Nom masculin'},
     {term:'الغَابَة',latin:'l-ghaba',meaning:'la forêt',kind:'Nom féminin'},
     {term:'القَرْيَة',latin:'l-qrya',meaning:'le village',kind:'Nom féminin'},
     {term:'السَّاعَة',latin:'s-sa3a',meaning:'l’heure ; une heure',kind:'Nom féminin'},
     {term:'السُّرْعَة',latin:'s-sor3a',meaning:'la vitesse, le rythme',kind:'Nom féminin'},
     {term:'صْعِيب',latin:'s3ib',meaning:'difficile',kind:'Adjectif masculin'},
     {term:'دْلِيل',latin:'dalil',meaning:'guide',kind:'Nom masculin'},
     {term:'كَايْخْد',latin:'kaykhed',meaning:'prendre (du temps)',kind:'Verbe',forms:'Présent : كياخد · Passé : خدا · Futur : غادي ياخد'},
     {term:'كَايْعْرَف',latin:'kay3ref',meaning:'connaître, savoir',kind:'Verbe',forms:'Présent : كيعرف · Passé : عرف · Futur : غادي يعرف'},
     {term:'كَايْوَجَّد',latin:'kaywjed',meaning:'préparer',kind:'Verbe',forms:'Présent : كيوجّد · Passé : وجد · Futur : غادي يوجّد'}
    ],
    exercises: [
     {type:'choice',question:'Quelle expression signifie « ensuite » ?',options:['فالأول','من بعد','على حساب'],accepted:['من بعد'],explanation:'من بعد signifie « après », « ensuite ». فالأول signifie « au début ».'},
     {type:'text',question:'Complétez : « Il y a un sentier près d’ici. »',prompt:'كاين ___ قريب من هنا.',accepted:['مسلك','واحد المسلك'],solution:'واحد المسلك',explanation:'كاين présente l’existence ; واحد المسلك signifie « un sentier ».'},
     {type:'text',question:'Traduisez : « Il faut que tu portes des chaussures confortables. »',prompt:'خاصك ___ صباط مريح.',accepted:['تلبس'],solution:'تلبس',explanation:'Après خاصّك, le verbe est à l’inaccompli : خاصك تلبس.'},
     {type:'text',question:'Demandez en darija : « Combien de temps prend ce chemin ? »',prompt:'Écrivez la question en arabe.',accepted:['شحال كياخد هاد الطريق','شحال كياخد هاد المسلك'],solution:'شحال كياخد هاد المسلك؟',explanation:'شحال كياخد sert à demander la durée. هاد المسلك signifie « ce sentier ».'}
    ]
   },
   3: {
    title: 'Acheter de quoi préparer un pique-nique',
    setting: 'Au souk d’un village de montagne',
    dialogue: [
     {speaker:'La voyageuse',original:'السَّلَامْ عَلِيكْ، بْغِيتْ نْشْرِي شِي خْضْرَة وَفَاكْهَة لْغْدَا.',latin:'S-slam 3lik, bghit nshri shi khodra w fakha l-ghdda.',fr:'Bonjour, je voudrais acheter quelques légumes et des fruits pour demain.'},
     {speaker:'Le marchand',original:'مْرَحْبَا، عَنْدِي طْمَاطِشْ، خْيَارْ، وَجْزَرْ. شْنُو بْغِيتِي بِالضَّبْطْ؟',latin:'Marhba, 3ndi tmatem, khyar, w jazar. Shnu bghiti b-ddebt?',fr:'Bienvenue ! J’ai des tomates, des concombres et des carottes. Qu’est-ce que tu voudrais exactement ?'},
     {speaker:'La voyageuse',original:'عْطِينِي نْصّ كِيلُو دْ الطْمَاطِشْ وَرْبْعْ كِيلُو دْ الخْيَارْ، عَافَاكْ.',latin:'3tini nss kilo d-tmatem w rb3 kilo d-l-khyar, 3afak.',fr:'Donne-moi un demi-kilo de tomates et un quart de kilo de concombres, s’il te plaît.'},
     {speaker:'Le marchand',original:'حَاضْرْ. وَالفَاكْهَة؟ عَنْدِي بْرْتْقَالْ حْلُو وَتْفَّاحْ.',latin:'Hader. W l-fakha? 3ndi bortqal ḥlou w tffah.',fr:'Bien sûr. Et pour les fruits ? J’ai de bonnes oranges sucrées et des pommes.'},
     {speaker:'La voyageuse',original:'نْخُدْ جُوجْ بْرْتْقَالَاتْ وَثْلَاثَة دْ التْفَّاحَاتْ. وَاشْ هَادْشِي كُلُّو طَازَجْ؟',latin:'Nkhod joj bortqalat w tlata d-tffahat. Wash hadshi kullu tazej?',fr:'Je vais prendre deux oranges et trois pommes. Tout cela est-il frais ?'},
     {speaker:'Le marchand',original:'إِيِيهْ، جَابُوهْ هَادْ الصْبَاحْ مِنْ الضِّيْعَة.',latin:'Iyyeh, jabouh had s-sbah men d-dyi3a.',fr:'Oui, on les a apportés ce matin de la ferme.'},
     {speaker:'La voyageuse',original:'شْحَالْ غَادِي يْجِي الثَّمَنْ دْهَادْشِي كُلُّو؟',latin:'Shhal ghadi yji t-taman d-hadshi kullu?',fr:'Combien est-ce que tout cela va coûter ?'},
     {speaker:'Le marchand',original:'غَادِي يْجِي سْتِّينْ دْرْهَمْ. نْقْدَرْ نْنْقَصْ لِيكْ شْوِيَّة.',latin:'Ghadi yji sttin derhem. Nqder nnqes lik shwiya.',fr:'Cela fera soixante dirhams. Je peux te faire une petite réduction.'},
     {speaker:'La voyageuse',original:'إِلَا دِرْتِي لِي خَمْسِينْ دْرْهَمْ، نْزِيدْ نْشْرِي عَنْدَكْ شِي مَوْزْ.',latin:'Ila drti li khmsin derhem, nzid nshri 3ndek shi moz.',fr:'Si tu me fais cinquante dirhams, je prendrai aussi quelques bananes chez toi.'},
     {speaker:'Le marchand',original:'صَافِي، مْتَّافْقِينْ. تْفَضَّلِي، وَبْالصِّحَّة وَالرَّاحَة!',latin:'Safi, mttafqin. Tfeḍḍli, w b-sseḥḥa w r-raḥa!',fr:'D’accord, marché conclu. Voilà, et bon appétit !'}
    ],
    grammar: [
     {title:'Exprimer un souhait avec بغيت',example:'بغيت نشري شي خضرة',explanation:'بغيت (« je voudrais ») est suivi du verbe à l’inaccompli : نشري (« acheter »). La construction sert à formuler une demande polie dans un commerce.'},
     {title:'Demander une quantité avec عْطيني',example:'عطيني نص كيلو',explanation:'عطيني signifie « donne-moi ». Pour les quantités, نصّ كيلو correspond à un demi-kilo et ربع كيلو à un quart de kilo. On peut ajouter عافاك (« s’il te plaît »).'},
     {title:'Former une question avec شحال',example:'شحال غادي يجي الثمن؟',explanation:'شحال signifie « combien ». Avec غادي يجي (« cela va revenir à »), on demande le prix total ou le montant à payer.'},
     {title:'Exprimer une condition avec إلا',example:'إلا درتي ليا خمسين درهم',explanation:'إلا signifie « si ». Il introduit une condition : « Si tu me fais cinquante dirhams… ». La conséquence peut suivre directement dans la même phrase.'},
     {title:'Parler d’une action récente avec هاد الصباح',example:'جابوه هاد الصباح',explanation:'هاد الصباح signifie « ce matin ». Le verbe جابوه est au passé : جاب (« il a apporté ») + ـوه (« les / cela », selon le contexte). Le passé permet ici de préciser quand les produits ont été apportés.'}
    ],
    vocabulary: [
     {term:'خْضْرَة',latin:'khodra',meaning:'légumes',kind:'Nom féminin collectif'},
     {term:'فَاكْهَة',latin:'fakha',meaning:'fruits',kind:'Nom féminin collectif'},
     {term:'طْمَاطِش',latin:'tmatem',meaning:'tomates',kind:'Nom féminin pluriel / collectif'},
     {term:'خْيَار',latin:'khyar',meaning:'concombre',kind:'Nom masculin'},
     {term:'جَزَر',latin:'jazar',meaning:'carotte',kind:'Nom féminin collectif'},
     {term:'بْرْتْقَال',latin:'bortqal',meaning:'orange',kind:'Nom masculin'},
     {term:'تْفَّاح',latin:'tffah',meaning:'pomme',kind:'Nom masculin collectif'},
     {term:'طَازَج',latin:'tazej',meaning:'frais',kind:'Adjectif masculin'},
     {term:'يْنْقَص',latin:'ynqes',meaning:'diminuer, réduire',kind:'Verbe',forms:'Présent : كينقص · Passé : نقص · Futur : غادي ينقص'},
     {term:'يْجِي',latin:'yji',meaning:'revenir à (un prix), venir',kind:'Verbe',forms:'Présent : كيجي · Passé : جا · Futur : غادي يجي'}
    ],
    exercises: [
     {type:'choice',question:'Que signifie ربع كيلو ?',options:['Un demi-kilo','Un quart de kilo','Un kilo'],accepted:['Un quart de kilo'],explanation:'ربع signifie « un quart » ; نصّ signifie « la moitié ».'},
     {type:'text',question:'Complétez : « Je voudrais acheter des fruits. »',prompt:'بغيت ___ فاكهة.',accepted:['نشري'],solution:'نشري',explanation:'Après بغيت, on utilise l’inaccompli : بغيت نشري.'},
     {type:'text',question:'Traduisez : « Combien cela va-t-il coûter ? »',prompt:'شحال غادي ___ الثمن؟',accepted:['يجي'],solution:'يجي',explanation:'غادي يجي signifie ici « cela va revenir à / coûter ».'},
     {type:'text',question:'Dites : « Si tu me fais cinquante dirhams, j’achèterai aussi des bananes. »',prompt:'إلا درتي ليا خمسين درهم، ___ نشري عندك شي موز.',accepted:['نزيد'],solution:'نزيد',explanation:'نزيد نشري signifie « je prendrai aussi / j’ajouterai un achat ». La phrase du dialogue emploie nzid nshri.'}
    ],
   },
   4: {
    title:'Changer les plans en cours de route',
    setting:'Sur un sentier de montagne, après un changement de météo',
    dialogue:[
     {speaker:'Le voyageur',original:'عْلَاشْ وَاقْفِينْ هْنَا؟ وَاشْ كَايْنْ شِي مُشْكِلْ؟',latin:'3lash waqfin hna? Wash kayn shi moshkil?',fr:'Pourquoi est-ce qu’on s’arrête ici ? Il y a un problème ?'},
     {speaker:'Le guide',original:'الطَّرِيقْ اللِّي كُنَّا غَادْيِينْ مِنْهَا مْسْدُودَة.',latin:'T-triq lli kunna ghadyin menha msduda.',fr:'La route que nous devions prendre est fermée.'},
     {speaker:'Le voyageur',original:'وَاشْ غَادِي نْرَجْعُو لْلْقَرْيَة؟',latin:'Wash ghadi nrj3u l-l-qrya?',fr:'Est-ce qu’on va retourner au village ?'},
     {speaker:'Le guide',original:'لَا، نْقْدَرُو نْدُوزُو مِنْ طَرِيقْ خْرَى، وَلَكِنْ غَادِي تْكُونْ طْوِيلَة شْوِيَّة.',latin:'La, nqderu nduzu men triq khra, walakin ghadi tkoun twila shwiya.',fr:'Non, on peut passer par un autre chemin, mais ce sera un peu plus long.'},
     {speaker:'Le voyageur',original:'شْحَالْ غَادِي نْزِيدُو فْالوَقْتْ؟',latin:'Shhal ghadi nzidu f-l-waqt?',fr:'Combien de temps allons-nous ajouter ?'},
     {speaker:'Le guide',original:'تْقْرِيبًا سَاعَة، إِلَا مَا طَاحْشْ الشْتَا كْتَرْ.',latin:'Tqriban sa3a, ila ma tahsh sh-shta kter.',fr:'Environ une heure, s’il ne pleut pas davantage.'},
     {speaker:'Le voyageur',original:'السَّمَا وْلَّاتْ كَحْلَة. مَا حْسَنْشْ نْوَقْفُو هْنَا؟',latin:'S-sma wallat kehlla. Ma hsen-sh nwqfu hna?',fr:'Le ciel est devenu sombre. Ne vaudrait-il pas mieux s’arrêter ici ?'},
     {speaker:'Le guide',original:'عَنْدَكْ الصَّحّ، الأَحْسَنْ نْسْتَنَّاوْ شْوِيَّة حَتَّى تْفُوتْ هَادْ الشْتَا.',latin:'3andek s-sahh, l-ahsen nstnaw shwiya hetta tfut had sh-shta.',fr:'Tu as raison, le mieux est d’attendre un peu que cette pluie passe.'},
     {speaker:'Le voyageur',original:'مَا كَايْنْشْ شِي بْلَاصَة نْحْتَامْيُو فِيهَا؟',latin:'Ma kaynsh shi blasa nhtamyu fiha?',fr:'Il n’y a pas un endroit où nous abriter ?'},
     {speaker:'Le guide',original:'إِيِيهْ، كَايْنْ وَاحْدْ المَأْوَى قْرِيبْ مِنْ هْنَا. يَلَّا نْمْشِيو.',latin:'Iyyeh, kayn wahed l-maawa qrib men hna. Yalla nmshiw.',fr:'Si, il y a un abri tout près d’ici. Allons-y.'}
    ],
    grammar:[
     {title:'Construire une relative avec اللي',example:'الطريق اللي كنا غاديين منها',explanation:'اللي est un pronom relatif invariable, qui signifie « qui », « que » ou « dont » selon la phrase. Il relie ici الطريق à la précision « que nous devions prendre ».'},
     {title:'Exprimer la capacité avec نقدر',example:'نقدروا ندوزوا',explanation:'نقدروا signifie « nous pouvons ». Il est suivi directement d’un verbe à l’inaccompli, ici ندوزوا (« passer »).'},
     {title:'Opposer deux idées avec ولكن',example:'ولكن غادي تكون طويلة',explanation:'ولكن signifie « mais ». Il relie deux propositions qui contrastent.'},
     {title:'Construire une condition négative',example:'إلا ما طاحش الشتا',explanation:'إلا signifie « si ». La négation du verbe se construit avec ما avant et ش après : ما طاحش (« il n’a pas plu »).'},
     {title:'Faire une suggestion avec الأحسن',example:'الأحسن نستناو شوية',explanation:'الأحسن signifie « le mieux ». Avec un verbe à la première personne du pluriel, on propose une action commune : « le mieux est que nous attendions ».'}
    ],
    vocabulary:[
     {term:'طريق',latin:'triq',meaning:'route, chemin',kind:'Nom féminin'},
     {term:'مسدودة',latin:'msduda',meaning:'fermée, barrée',kind:'Adjectif féminin'},
     {term:'القرية',latin:'l-qrya',meaning:'le village',kind:'Nom féminin'},
     {term:'الوقت',latin:'l-waqt',meaning:'le temps',kind:'Nom masculin'},
     {term:'الشتا',latin:'sh-shta',meaning:'la pluie',kind:'Nom féminin'},
     {term:'السما',latin:'s-sma',meaning:'le ciel',kind:'Nom féminin'},
     {term:'مأوى',latin:'maawa',meaning:'abri, refuge',kind:'Nom masculin'},
     {term:'يدوز',latin:'ydouz',meaning:'passer, traverser',kind:'Verbe',forms:'Présent : كيدوز · Passé : داز · Futur : غادي يدوز'},
     {term:'يتسنى',latin:'ystenna',meaning:'attendre',kind:'Verbe',forms:'Présent : كيتسنى · Passé : تسنى · Futur : غادي يتسنى'},
     {term:'يفوت',latin:'yfut',meaning:'passer (pluie, temps)',kind:'Verbe',forms:'Présent : كيفوت · Passé : فات · Futur : غادي يفوت'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « mais » ?',options:['حيت','ولكن','الأحسن'],accepted:['ولكن'],explanation:'ولكن introduit une opposition.'},
     {type:'text',question:'Complétez : « Nous pouvons passer par un autre chemin. »',prompt:'نقدروا ___ من طريق أخرى.',accepted:['ندوزوا'],solution:'ندوزوا',explanation:'Après نقدروا, on place le verbe à l’inaccompli : ندوزوا.'},
     {type:'text',question:'Traduisez : « Le mieux est d’attendre un peu. »',prompt:'الأحسن ___ شوية.',accepted:['نستناو'],solution:'نستناو',explanation:'نستناو est la forme « nous attendons ».'},
     {type:'text',question:'Complétez : « s’il ne pleut pas davantage »',prompt:'إلا ___ الشتا كثر',accepted:['ما طاحش'],solution:'ما طاحش',explanation:'La négation encadre le verbe : ما…ش.'}
    ]
   },
   5: {
    title:'Partager un repas chez l’habitant',
    setting:'Le soir, autour d’un tajine dans une maison du village',
    dialogue:[
     {speaker:'La voyageuse',original:'اللَّهْ يْخَلِّيكُمْ عَلَى هَادْ العْشَا، الرِّيحَة كَتْشَهِّي!',latin:'Allah ykhellikom 3la had l-3sha, r-riha katshhi!',fr:'Merci beaucoup pour ce dîner, l’odeur donne vraiment envie !'},
     {speaker:'L’hôtesse',original:'بِالصِّحَّة وَالرَّاحَة. هَادْ الطَّاجِينْ طَيَّبْنَاهْ بِالخْضْرَة دْيَالْ الجْنَانْ.',latin:'B-sseḥḥa w r-raḥa. Had t-tajin tayyebnah b-l-khodra dyal l-jnan.',fr:'Bon appétit ! Nous avons préparé ce tajine avec les légumes du jardin.'},
     {speaker:'La voyageuse',original:'بْنِينْ بْزَّافْ! شْنُو دْرْتُو فِيهْ بَاشْ جَا بِهَادْ المْذَاقْ؟',latin:'Bnin bzzaf! Shnu dirtu fih bash ja b-had l-mdhaq?',fr:'C’est délicieux ! Qu’avez-vous mis dedans pour lui donner ce goût ?'},
     {speaker:'L’hôtesse',original:'زَدْنَا لِيهْ شْوِيَّة دْيَالْ القْزْبَرْ وَالسْكَنْجْبِيرْ وَالتَّوَابِلْ.',latin:'Zedna lih shwiya dyal l-qezbor w s-skenjbir w t-twabel.',fr:'Nous y avons ajouté un peu de coriandre, de gingembre et des épices.'},
     {speaker:'La voyageuse',original:'عُمْرِي مَا كْلِيتْ طَاجِينْ بْنِينْ بْحَالْ هَادَا.',latin:'3omri ma klit tajin bnin bhal hada.',fr:'Je n’ai jamais mangé un tajine aussi délicieux.'},
     {speaker:'L’hôtesse',original:'مْرَحْبَا بِيكْ فْأَيّ وَقْتْ. المَرَّة الجَايَة نْعَلْمُوكْ كِيفَاشْ تْوَجْدِيهْ.',latin:'Marhba bik f-ay waqt. L-marra jaya n3ellmuk kifash twjjedih.',fr:'Tu es la bienvenue quand tu veux. La prochaine fois, nous t’apprendrons à le préparer.'},
     {speaker:'La voyageuse',original:'بْغِيتْ هَادْشِي بِالصَّحّ! وَاشْ كَتْسْتَعْمْلُو غِيرْ مَوَادّ بْلَادْكُمْ؟',latin:'Bghit hadshi b-sseḥḥ! Wash katsta3mlu ghir mawad bladkom?',fr:'J’adorerais ! Est-ce que vous utilisez uniquement des produits de votre région ?'},
     {speaker:'L’hôtesse',original:'أَغْلَبِيَّة الحْوَايْجْ مِنْ هْنَا، وْشِي حْوَايْجْ كَنْشْرِيوهُمْ مِنْ السُّوقْ.',latin:'Aghlabiyya l-ḥwayj men hna, w shi ḥwayj kanshriwhom men s-suq.',fr:'La plupart des choses viennent d’ici, et certains produits, nous les achetons au marché.'},
     {speaker:'La voyageuse',original:'إِلَا بْغِيتْ نْعَاوْنْكُمْ فْغْسِيلْ المَاعَنْ، فِينْ نْقْدَرْ نْغْسْلْهُمْ؟',latin:'Ila bghit n3awenkom f-ghsil l-ma3en, fin nqder nghselhom?',fr:'Si je veux vous aider à faire la vaisselle, où est-ce que je peux la laver ?'},
     {speaker:'L’hôtesse',original:'مَا تْعَيِّيشْ رَاسَكْ، رْتَاحِي. ضْيَافْنَا عْزَازْ عَلِينَا.',latin:'Ma t3iyyish rask, rtahi. Diyafna 3zaz 3lina.',fr:'Ne te donne pas cette peine, repose-toi. Nos invités nous sont chers.'}
    ],
    grammar:[
     {title:'Parler d’une expérience jamais vécue avec عمري ما',example:'عمري ما كليت طاجين',explanation:'عمري ما signifie littéralement « de ma vie, jamais ». Avec un verbe au passé, la construction exprime une expérience que l’on n’a jamais vécue.'},
     {title:'Demander comment faire avec كيفاش',example:'كيفاش توجديه؟',explanation:'كيفاش signifie « comment ». Il se place devant le verbe pour demander la manière de faire.'},
     {title:'Introduire un but ou un résultat avec باش',example:'باش جا بهاد المذاق',explanation:'باش peut signifier « pour / afin de » et introduire le résultat recherché.'},
     {title:'Indiquer la provenance avec من',example:'الحوايج من هنا',explanation:'من signifie « de / depuis » : من هنا (« d’ici »), من السوق (« du marché »).'},
     {title:'Exprimer une condition avec إلا بغيت',example:'إلا بغيت نعاونكم',explanation:'إلا بغيت signifie « si je veux ». بغيت est suivi d’un verbe à l’inaccompli : نعاونكم (« vous aider »).'}
    ],
    vocabulary:[
     {term:'العشا',latin:'l-3sha',meaning:'le dîner',kind:'Nom masculin'},
     {term:'الطاجين',latin:'t-tajin',meaning:'le tajine',kind:'Nom masculin'},
     {term:'بنين',latin:'bnin',meaning:'délicieux',kind:'Adjectif'},
     {term:'القزبر',latin:'l-qezbor',meaning:'la coriandre',kind:'Nom masculin'},
     {term:'السكنجبير',latin:'s-skenjbir',meaning:'le gingembre',kind:'Nom masculin'},
     {term:'التوابل',latin:'t-twabel',meaning:'les épices',kind:'Nom féminin pluriel'},
     {term:'السوق',latin:'s-suq',meaning:'le marché',kind:'Nom masculin'},
     {term:'يطيب',latin:'ytyeyeb',meaning:'cuisiner, faire cuire',kind:'Verbe',forms:'Présent : كيطيب · Passé : طيّب · Futur : غادي يطيب'},
     {term:'يعاون',latin:'y3awen',meaning:'aider',kind:'Verbe',forms:'Présent : كيعاون · Passé : عاون · Futur : غادي يعاون'},
     {term:'يرتاح',latin:'yrtaḥ',meaning:'se reposer',kind:'Verbe',forms:'Présent : كيرتاح · Passé : ارتاح · Futur : غادي يرتاح'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « de ma vie, jamais » ?',options:['عمري ما','فأي وقت','أغلبية'],accepted:['عمري ما'],explanation:'عمري ما introduit une expérience que l’on n’a jamais vécue.'},
     {type:'text',question:'Complétez : « Comment est-ce que tu le prépares ? »',prompt:'كيفاش ___؟',accepted:['توجديه'],solution:'توجديه',explanation:'كيفاش introduit la question sur la manière ; توجديه s’adresse ici à une femme.'},
     {type:'text',question:'Traduisez : « Je veux vous aider. »',prompt:'بغيت ___',accepted:['نعاونكم'],solution:'نعاونكم',explanation:'بغيت est suivi de l’inaccompli : نعاونكم.'},
     {type:'text',question:'Complétez : « Si je veux apprendre… »',prompt:'إلا ___ نتعلم',accepted:['بغيت'],solution:'بغيت',explanation:'إلا بغيت signifie « si je veux ».'}
    ]
   },
  },
   B1: {
   2: {
    title:'Trouver un logement après une réservation annulée',
    setting:'À l’arrivée dans une petite ville, le voyageur apprend que sa chambre n’est finalement pas disponible',
    dialogue:[
     {speaker:'Le voyageur',original:'سْمَحْ لِي، كُنْتْ حَاجِزْ غْرْفَة مِنْ البَارْحْ، وَلَكِنْ مْلِّي وْصَلْتْ قَالُو لِي بْلِي مَا بْقَاتْشْ خَاوْيَة.',latin:'Smeḥ li, kunt ḥajez ghorfa men l-bareḥ, walakin mlli wṣelt qalu li belli ma bqatsh khawya.',fr:'Excusez-moi, j’avais réservé une chambre hier, mais quand je suis arrivé, on m’a dit qu’elle n’était plus disponible.'},
     {speaker:'La réceptionniste',original:'كَنْعْتَاذْرُو لِيكْ عَلَى هَادْ الخْطَأ. وَاقْعْ وَاحْدْ الخْلَلْ فْالنِّظَامْ دْيَالْ الحَجْزْ.',latin:'Kan3tadru lik 3la had l-khta. Waqe3 waḥed l-khlal f-n-niẓam dyal l-ḥjez.',fr:'Nous vous présentons nos excuses pour cette erreur. Il y a eu un problème dans le système de réservation.'},
     {speaker:'Le voyageur',original:'فْهَمْتْ، وَلَكِنْ خَاصَّنِي نْلْقَى شِي حَلّ، حِيتْ مَا عَنْدِي فِينْ نْبَاتْ اللِّيلَة.',latin:'Fhemt, walakin khassni nlqa shi ḥell, ḥit ma 3ndi fin nbat l-lila.',fr:'Je comprends, mais il faut que je trouve une solution, car je n’ai nulle part où dormir ce soir.'},
     {speaker:'La réceptionniste',original:'نْقْدَرُو نْقْتَرْحُو عَلِيكْ وَاحْدْ الدَّارْ لْضِّيَافَة قْرِيبَة مِنْ هْنَا، وَالثَّمَنْ دْيَالْهَا قْرِيبْ لْثَمْنْنَا.',latin:'Nqedru nqetraḥu 3lik waḥed d-dar d-dyafa qriba men hna, w t-taman dyalha qrib l-tamnna.',fr:'Nous pouvons vous proposer une maison d’hôtes tout près d’ici, dont le prix est proche du nôtre.'},
     {speaker:'Le voyageur',original:'وَاشْ تْقَدْرِي تْعَيَّطِي لِيهُمْ وَتْتَأَكْدِي بْلِي عَنْدْهُمْ بْلَاصَة؟',latin:'Wash tqedri t3eyṭi lihom w tta2ekkdi belli 3andhom blasa?',fr:'Pourriez-vous les appeler et vérifier qu’ils ont bien une place ?'},
     {speaker:'La réceptionniste',original:'طْبَعًا، غَادِي نْعَيَّطْ لِيهُمْ دَابَا. إِلَا كَانَتْ غْرْفَة خَاوْيَة، نْحْجَزْهَا لِيكْ.',latin:'Tbe3an, ghadi n3eyyeṭ lihom daba. Ila kanet ghorfa khawya, nḥjezha lik.',fr:'Bien sûr, je vais les appeler tout de suite. S’ils ont une chambre libre, je vous la réserverai.'},
     {speaker:'Le voyageur',original:'مْزْيَانْ. وَمِنْ جْهَة التَّعْوِيضْ، وَاشْ غَادِي تْرَجْعُو لِي فْلُوسِي؟',latin:'Mzyan. W men jihet t-t3wiḍ, wash ghadi trj3u li flusi?',fr:'Très bien. Et concernant le dédommagement, allez-vous me rembourser ?'},
     {speaker:'La réceptionniste',original:'إِيِيهْ، غَادِي نْرَجْعُو لِيكْ المَبْلَغْ كَامْلْ، وَنْعْطِيوكْ وَرْقَة فِيهَا التَّفَاصِيلْ.',latin:'Iyyeh, ghadi nrj3u lik l-mablagh kamel, w n3ṭiwk werqa fiha t-tafaṣil.',fr:'Oui, nous vous rembourserons la totalité et nous vous donnerons un document avec les détails.'},
     {speaker:'Le voyageur',original:'شْكْرًا عَلَى المُسَاعَدَة. غِيرْ عَافَاكْ، بْغِيتْ نْعْرَفْ شْحَالْ غَادِي تْخْدْ هَادْ الإِجْرَاءَاتْ.',latin:'Shukran 3la l-mosa3ada. Ghir 3afak, bghit n3ref shḥal ghadi tkhed had l-ijra2at.',fr:'Merci pour votre aide. Je voudrais simplement savoir combien de temps ces démarches vont prendre.'},
     {speaker:'La réceptionniste',original:'مَا غَادِيشْ تْطَوَّلْ، غِيرْ شْوِيَّة دْيَالْ الوَقْتْ، وَنْكُونُو سَالِينْ.',latin:'Ma ghadi-sh tṭewwel, ghir shwiya dyal l-waqt, w nkunu salin.',fr:'Cela ne prendra pas longtemps, juste un petit moment, et nous aurons terminé.'}
    ],
    grammar:[
     {title:'Décrire une situation passée avec كنت',example:'كنت حاجز غرفة',explanation:'كنت حاجز signifie « j’avais réservé ». كنت présente un état ou une action antérieure. La forme varie selon la personne : كنت، كان، كنا.'},
     {title:'Rapporter des paroles avec قالو ليا بلي',example:'قالو ليا بلي ما بقاتش خاوية',explanation:'قالو ليا signifie « ils m’ont dit » ; بلي introduit le contenu rapporté, comme « que » en français.'},
     {title:'Exprimer une nécessité avec خاصني',example:'خاصني نلقى شي حل',explanation:'خاصني signifie « il faut que je ». Il est suivi d’un verbe à l’inaccompli. Comparez خاصك (« il faut que tu ») et خاصنا (« il faut que nous »).'},
     {title:'Former une condition avec إلا كانت',example:'إلا كانت غرفة خاوية، نحجزها ليك',explanation:'إلا introduit une condition. كانت est la forme féminine de كان, en accord avec غرفة. La conséquence peut suivre à l’inaccompli.'},
     {title:'Demander une durée avec شحال غادي تاخد',example:'شحال غادي تاخد هاد الإجراءات؟',explanation:'Cette question demande combien de temps une démarche va prendre. شحال signifie « combien » et غادي marque le futur.'}
    ],
    vocabulary:[
     {term:'الحَجْز',latin:'l-ḥjez',meaning:'la réservation',kind:'Nom masculin'},
     {term:'الخَلَل',latin:'l-khlal',meaning:'le problème, le dysfonctionnement',kind:'Nom masculin'},
     {term:'حَلّ',latin:'ḥell',meaning:'une solution',kind:'Nom masculin'},
     {term:'دَارْ الضِّيَافَة',latin:'dar d-dyafa',meaning:'maison d’hôtes',kind:'Nom féminin'},
     {term:'التَّعْوِيض',latin:'t-t3wiḍ',meaning:'le dédommagement',kind:'Nom masculin'},
     {term:'المَبْلَغ',latin:'l-mablagh',meaning:'la somme, le montant',kind:'Nom masculin'},
     {term:'الإِجْرَاءَات',latin:'l-ijra2at',meaning:'les démarches',kind:'Nom féminin pluriel'},
     {term:'يْقْتَرَح',latin:'yqteraḥ',meaning:'proposer',kind:'Verbe',forms:'Présent : كيقتارح · Passé : اقترح · Futur : غادي يقترح'},
     {term:'يْتْأَكَّد',latin:'yt2ekked',meaning:'vérifier, s’assurer',kind:'Verbe',forms:'Présent : كيتأكد · Passé : تأكد · Futur : غادي يتأكد'},
     {term:'يْرَجَّع',latin:'yrjje3',meaning:'rembourser, rendre',kind:'Verbe',forms:'Présent : كيرجّع · Passé : رجّع · Futur : غادي يرجّع'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « il faut que je trouve une solution » ?',options:['خاصني نلقى شي حل','قالو ليا بلي','شحال غادي تاخد'],accepted:['خاصني نلقى شي حل'],explanation:'خاصني exprime une nécessité pour « je », suivi du verbe نلقى.'},
     {type:'text',question:'Complétez : « J’avais réservé une chambre. »',prompt:'كنت ___ غرفة.',accepted:['حاجز'],solution:'حاجز',explanation:'كنت حاجز décrit une réservation déjà effectuée dans le passé.'},
     {type:'text',question:'Complétez : « Si une chambre est libre… »',prompt:'إلا ___ غرفة خاوية',accepted:['كانت'],solution:'كانت',explanation:'كان prend la forme féminine كانت avec غرفة.'},
     {type:'text',question:'Traduisez : « Allez-vous me rembourser la totalité ? »',prompt:'واش غادي ___ ليا المبلغ كامل؟',accepted:['ترجعو'],solution:'ترجعو',explanation:'ترجعو signifie « vous allez rendre / rembourser ».'}
    ]
   },
   1: {
    title:'Modifier un itinéraire après un imprévu',
    setting:'Dans un café de montagne, un voyageur discute avec son guide de la randonnée du lendemain',
    dialogue:[
     {speaker:'Le voyageur',original:'بْغِيتْ نْبَدَّلْ شْوِيَّة البْرْنَامَجْ دْيَالْ غْدَا، حِيتْ سْمَعْتْ بْلِي الطَّرِيقْ اللِّي كَاتْدُوزْ مِنْ الوَادْ تْسَدَّاتْ.',latin:'Bghit nbeddel shwiya l-bernamaj dyal ghdda, hit sme3t belli t-triq lli katdouz men l-wad tseddat.',fr:'Je voudrais modifier un peu le programme de demain, parce que j’ai entendu dire que la route qui passe par la vallée a été fermée.'},
     {speaker:'Le guide',original:'صْحِيحْ، تْسَدَّاتْ البَارْحْ مْنْ بَعْدْ مَا طَاحْتْ الشْتَا بْزَّافْ.',latin:'Sseḥḥ, tseddat l-bareḥ men ba3d ma taḥet sh-shta bzzaf.',fr:'C’est vrai, elle a été fermée hier après les fortes pluies.'},
     {speaker:'Le voyageur',original:'وَاشْ كَايْنْ شِي طَرِيقْ خْرَى تْوَصَّلْنَا لْلدُّوَّارْ؟',latin:'Wash kayn shi triq khra twesselna l-ddwwar?',fr:'Est-ce qu’il y a un autre chemin qui nous permette d’arriver au village ?'},
     {speaker:'Le guide',original:'كَايْنَة وَاحْدْ الطَّرِيقْ مِنْ الجْهَة الخْرَى، وَلَكِنْ خَاصَّنَا نْطَلْعُو شْوِيَّة فْالأَوَّلْ.',latin:'Kayna waḥed t-triq men j-jiha l-khra, walakin khassna ntel3u shwiya f-l-awwel.',fr:'Il y en a une autre de l’autre côté, mais il faut d’abord monter un peu.'},
     {speaker:'Le voyageur',original:'إِلَا خْرَجْنَا مْعَ الثَّمَانْيَة، وَاشْ غَادِي نْوَصْلُو قْبَلْ مَا يْبْدَا السُّوقْ؟',latin:'Ila khrejna m3a t-tmenya, wash ghadi nweslu qbel ma ybda s-suq?',fr:'Si nous partons à huit heures, arriverons-nous avant l’ouverture du marché ?'},
     {speaker:'Le guide',original:'إِيِيهْ، إِلَا مَا تْعَطَّلْنَاشْ فْالطَّرِيقْ، غَادِي نْوَصْلُو قْبْلْ التَّاسْعَة.',latin:'Iyyeh, ila ma t3ettelnash f-t-triq, ghadi nweslu qbel t-tas3a.',fr:'Oui, si nous ne sommes pas retardés en chemin, nous arriverons avant neuf heures.'},
     {speaker:'Le voyageur',original:'مَا عَنْدِيشْ مُشْكِلْ نْمْشِيو شْوِيَّة زْيَادَة، غِيرْ بْغِيتْ نْتَجَنَّبْ الرُّجُوعْ فْاللِّيلْ.',latin:'Ma 3ndish moshkil nmshiw shwiya zyada, ghir bghit ntjennab r-ruju3 f-lil.',fr:'Cela ne me dérange pas de marcher un peu plus ; je voudrais simplement éviter de rentrer de nuit.'},
     {speaker:'Le guide',original:'عَنْدَكْ الحَقّ. مِنَ الأَحْسَنْ نْبْدَاوْ بْكْرِي، وَنْخَلِّيو وَقْتْ احْتِيَاطِي إِلَا طْرَا شِي تْأْخِيرْ.',latin:'3andek l-ḥeqq. Men l-aḥsen nbdew bekri, w nkhlliw waqt iḥtiyati ila ṭra shi t-akhir.',fr:'Tu as raison. Le mieux est de partir tôt et de prévoir une marge au cas où il y aurait du retard.'},
     {speaker:'Le voyageur',original:'وَإِلَا مَا لْحَقْنَاشْ لْلسُّوقْ، نْقْدَرُو نْزُورُو الدُّوَّارْ وَنْرَجْعُو نْهَارْ آخُرْ.',latin:'W ila ma lheqnash s-suq, nqedru nzuru d-dwwar w nrj3u nhar akhor.',fr:'Et si nous n’arrivons pas à temps pour le marché, nous pourrons visiter le village et revenir un autre jour.'},
     {speaker:'Le guide',original:'مْتَّافْقِينْ. غَادِي نْصِيفْطْ لِيكْ المَسَارْ فْالتِّلِيفُونْ، وَنْتْلَاقَاوْ غْدَا قْدَّامْ البِيسْتْرُو.',latin:'Mttafqin. Ghadi nsifṭ lik l-masar f-t-tilifun, w ntla9aw ghdda qddam l-bistro.',fr:'Entendu. Je vais t’envoyer l’itinéraire sur ton téléphone et nous nous retrouverons demain devant le bistrot.'}
    ],
    grammar:[
     {title:'Rapporter une information avec سمعت بلي',example:'سمعت بلي الطريق تسدات',explanation:'سمعت (« j’ai entendu ») est suivi de بلي (« que ») pour rapporter une information : « j’ai entendu dire que la route a été fermée ». Cette tournure est très courante à l’oral.'},
     {title:'Construire une relative avec اللي',example:'الطريق اللي كاتدوز من الواد',explanation:'اللي relie un nom à une précision, comme « qui » ou « que » en français. Ici, il introduit l’information qui précise de quelle route on parle.'},
     {title:'Exprimer une condition future avec إلا',example:'إلا خرجنا مع الثمانية، غادي نوصلو',explanation:'إلا introduit la condition. Le verbe de la condition est souvent au passé en darija, même si l’on parle de demain ; la conséquence peut être au futur avec غادي.'},
     {title:'Exprimer une réserve avec غير',example:'غير بغيت نتجنب الرجوع فالليل',explanation:'غير signifie ici « seulement / simplement ». Il permet d’ajouter une limite ou une préférence à ce qui vient d’être dit.'},
     {title:'Prévoir une éventualité avec إلا طرا',example:'إلا طرا شي تأخير',explanation:'طرا signifie « se produire / arriver ». إلا طرا شي… veut dire « s’il se produit quelque chose… » et sert à évoquer une éventualité.'}
    ],
    vocabulary:[
     {term:'البَرْنَامَج',latin:'l-bernamaj',meaning:'le programme',kind:'Nom masculin'},
     {term:'الوَاد',latin:'l-wad',meaning:'la vallée, le cours d’eau',kind:'Nom masculin'},
     {term:'الجْهَة',latin:'j-jiha',meaning:'le côté, la direction',kind:'Nom féminin'},
     {term:'السُّوق',latin:'s-suq',meaning:'le marché',kind:'Nom masculin'},
     {term:'التَّأْخِير',latin:'t-takhir',meaning:'le retard',kind:'Nom masculin'},
     {term:'وَقْت احْتِيَاطِي',latin:'waqt iḥtiyati',meaning:'une marge de temps',kind:'Groupe nominal masculin'},
     {term:'المَسَار',latin:'l-masar',meaning:'l’itinéraire',kind:'Nom masculin'},
     {term:'يْبَدَّل',latin:'ybeddel',meaning:'modifier, changer',kind:'Verbe',forms:'Présent : كيبدّل · Passé : بدّل · Futur : غادي يبدّل'},
     {term:'يْتْجَنَّب',latin:'ytjennab',meaning:'éviter',kind:'Verbe',forms:'Présent : كيتجنّب · Passé : تجنّب · Futur : غادي يتجنّب'},
     {term:'يْصِيفْط',latin:'ysifṭ',meaning:'envoyer',kind:'Verbe',forms:'Présent : كيسيفط · Passé : صيفط · Futur : غادي يصيفط'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression introduit une information rapportée ?',options:['سمعت بلي','من الأحسن','غير'],accepted:['سمعت بلي'],explanation:'سمعت بلي signifie « j’ai entendu dire que… ».'},
     {type:'text',question:'Complétez : « Si nous partons à huit heures… »',prompt:'إلا ___ مع الثمانية',accepted:['خرجنا'],solution:'خرجنا',explanation:'Après إلا, la condition est ici formulée au passé : إلا خرجنا.'},
     {type:'text',question:'Traduisez : « Je voudrais éviter de rentrer de nuit. »',prompt:'بغيت ___ الرجوع فالليل.',accepted:['نتجنب'],solution:'نتجنب',explanation:'نتجنب signifie « j’évite ». Le préfixe نـ marque ici la première personne du singulier.'},
     {type:'text',question:'Complétez : « au cas où il y aurait un retard »',prompt:'إلا طرا شي ___',accepted:['تأخير'],solution:'تأخير',explanation:'تأخير signifie « retard ». La construction إلا طرا شي… évoque une éventualité.'}
    ]
    },
   3: {
    title:'Négocier un trajet en grand taxi',
    setting:'À la station de taxis d’un village, un voyageur cherche à rejoindre une vallée voisine',
    dialogue:[
     {speaker:'Le voyageur',original:'السَّلَامْ عَلِيكْ، بْغِيتْ نْمْشِي لْوَاحْدْ الدُّوَّارْ فْوَادْ تْغْيَغْتْ. وَاشْ كَايْنْ شِي طَاكْسِي غَادِي لْتَمَّا؟',latin:'S-slam 3lik, bghit nmshi l-waḥed d-dwwar f-wad Tghyght. Wash kayn shi taxi ghadi l-temma?',fr:'Bonjour, je voudrais aller dans un village de la vallée de Tighyght. Y a-t-il un taxi qui s’y rend ?'},
     {speaker:'Le chauffeur',original:'إِيِيهْ، كَايْنْ طَاكْسِي كْبِيرْ كَيْخْرَجْ مْنْ هْنَا، وَلَكِنْ خَاصُّو يْكْمَّلْ الرُّكَّابْ.',latin:'Iyyeh, kayn taxi kbir kaykhrej men hna, walakin khassu ykmmel r-rkkab.',fr:'Oui, un grand taxi part d’ici, mais il faut qu’il complète le nombre de passagers.'},
     {speaker:'Le voyageur',original:'شْحَالْ بَاقِي لِيهْ بَاشْ يْخْرَجْ؟',latin:'Shḥal baqi lih bash ykhrej?',fr:'Combien de temps lui reste-t-il avant de partir ?'},
     {speaker:'Le chauffeur',original:'مُمْكِنْ عَشْرِينْ دْقِيقَة، وَمُمْكِنْ نْتْسَنَّاوْ كْتَرْ إِلَا مَا جَاوْشْ النَّاسْ.',latin:'Momkin 3shrin dqiqa, w momkin ntsennaw kter ila ma jawsh n-nas.',fr:'Peut-être vingt minutes, mais nous pouvons attendre plus longtemps si les autres passagers n’arrivent pas.'},
     {speaker:'Le voyageur',original:'وَاشْ نْقْدَرْ نْخَلَّصْ زْيَادَة بَاشْ نْخْرْجُو دَابَا؟',latin:'Wash nqder nkhlles zyada bash nkhrju daba?',fr:'Est-ce que je peux payer davantage pour que nous partions tout de suite ?'},
     {speaker:'Le chauffeur',original:'إِلَا خْلَّصْتِي ثْمَنْ البْلَاصَاتْ اللِّي بَاقْيِينْ، نْقْدَرُو نْخْرْجُو دَابَا.',latin:'Ila khllesti taman l-blaysat lli baqyin, nqedru nkhrju daba.',fr:'Si tu paies le prix des places restantes, nous pouvons partir immédiatement.'},
     {speaker:'Le voyageur',original:'فْهَمْتْ. وْشْحَالْ غَادِي تْوَصَّلْنِي الطَّرِيقْ؟ وَاشْ كَاتْدُوزْ مِنْ مَنْطِقَة صْعِيبَة؟',latin:'Fhemt. W shḥal ghadi twṣṣelni t-triq? Wash katdouz men menṭiqa s3iba?',fr:'Je vois. Et combien de temps le trajet va-t-il prendre ? Est-ce que la route traverse une zone difficile ?'},
     {speaker:'Le chauffeur',original:'غَادِي تْخْدْ شِي سَاعَة وَنْصّ، وَفْشِي مَقَاطِعْ الطَّرِيقْ ضَيِّقَة، خَاصَّنَا نْسُوقُو بِالشُّوِيَّة.',latin:'Ghadi tkhed shi sa3a w nss, w f-shi maqati3 t-triq dayqa, khassna nsuqu b-shwiya.',fr:'Cela prendra environ une heure et demie. Sur certains tronçons, la route est étroite ; il faudra rouler doucement.'},
     {speaker:'Le voyageur',original:'مَا كَايْنْ حَتَّى مُشْكِلْ. غِيرْ عَافَاكْ، وَقَّفْ لِي شْوِيَّة قْرِيبْ مِنْ المْدْخَلْ دْيَالْ الدُّوَّارْ.',latin:'Ma kayn ḥtta moshkil. Ghir 3afak, weqqef li shwiya qrib men l-mdkhel dyal d-dwwar.',fr:'Pas de problème. Mais s’il vous plaît, déposez-moi près de l’entrée du village.'},
     {speaker:'Le chauffeur',original:'مْتَّافْقِينْ. نْقُولْ لِيكْ مْلِّي نْقَرْبُو، وَتْقَدْرْ تْعْطِينِي الفْلُوسْ قْبَلْ مَا نْوْصْلُو.',latin:'Mttafqin. Ngul lik mlli nqerbu, w tqder t3ṭini l-flus qbel ma nweslu.',fr:'Entendu. Je te préviendrai quand nous approcherons, et tu pourras me donner l’argent avant notre arrivée.'}
    ],
    grammar:[
     {title:'Exprimer le but avec باش',example:'نخلص زيادة باش نخرجو دابا',explanation:'باش signifie « pour / afin de ». Il introduit ici le résultat recherché : payer davantage afin de partir immédiatement.'},
     {title:'Exprimer une possibilité avec ممكن',example:'ممكن عشرين دقيقة',explanation:'ممكن signifie « possible / peut-être ». Il peut être suivi directement d’une durée ou d’une proposition.'},
     {title:'Parler d’une condition avec إلا',example:'إلا خلصتي ثمن البلايص',explanation:'إلا introduit une condition. خلصتي correspond ici à « tu paies » dans une condition tournée vers l’avenir.'},
     {title:'Décrire une obligation collective avec خاصنا',example:'خاصنا نسوقو بشوية',explanation:'خاصنا signifie « il faut que nous ». Il est suivi d’un verbe à l’inaccompli : نسوقو (« nous conduisions »).'},
     {title:'Situer un moment avec ملي',example:'ملي نقربو',explanation:'ملي signifie « quand / au moment où ». Il introduit une proposition temporelle : ملي نقربو (« quand nous approcherons »).'}
    ],
    vocabulary:[
     {term:'طَاكْسِي كْبِير',latin:'taxi kbir',meaning:'grand taxi, taxi collectif',kind:'Nom masculin'},
     {term:'الرُّكَّاب',latin:'r-rkkab',meaning:'les passagers',kind:'Nom masculin pluriel'},
     {term:'البْلَاصَة',latin:'l-blasa',meaning:'la place, le siège',kind:'Nom féminin'},
     {term:'الدَّقِيقَة',latin:'d-dqiqa',meaning:'la minute',kind:'Nom féminin'},
     {term:'المَقَاطِع',latin:'l-maqati3',meaning:'les tronçons',kind:'Nom masculin pluriel'},
     {term:'ضَيِّق',latin:'dayyeq',meaning:'étroit',kind:'Adjectif masculin'},
     {term:'المَدْخَل',latin:'l-mdkhel',meaning:'l’entrée',kind:'Nom masculin'},
     {term:'يْكَمَّل',latin:'ykemmel',meaning:'compléter, finir',kind:'Verbe',forms:'Présent : كيكمل · Passé : كمّل · Futur : غادي يكمل'},
     {term:'يْسُوق',latin:'ysuq',meaning:'conduire',kind:'Verbe',forms:'Présent : كيسوق · Passé : ساق · Futur : غادي يسوق'},
     {term:'يْقَرَّب',latin:'yqerreb',meaning:'approcher',kind:'Verbe',forms:'Présent : كيقرب · Passé : قرب · Futur : غادي يقرب'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression introduit le but ?',options:['باش','ملي','شحال'],accepted:['باش'],explanation:'باش signifie « pour / afin de ».'},
     {type:'text',question:'Complétez : « Il faut que nous conduisions doucement. »',prompt:'خاصنا ___ بشوية.',accepted:['نسوقو'],solution:'نسوقو',explanation:'خاصنا est suivi du verbe à l’inaccompli : نسوقو.'},
     {type:'text',question:'Traduisez : « Quand nous approcherons… »',prompt:'___ نقربو',accepted:['ملي'],solution:'ملي',explanation:'ملي introduit une proposition temporelle.'},
     {type:'text',question:'Complétez : « Si tu paies le prix des places restantes… »',prompt:'إلا ___ ثمن البلايص اللي باقيين',accepted:['خلصتي'],solution:'خلصتي',explanation:'خلصتي est la forme de « tu as payé / tu paies » dans la condition.'}
    ]
   },
   4: {
    title:'Découvrir une coopérative artisanale',
    setting:'Un guide accompagne une voyageuse dans une coopérative de tissage en montagne',
    dialogue:[
     {speaker:'La voyageuse',original:'سْمَعْتْ بْلِي كَايْنَة وَاحْدْ التَّعَاوُنِيَّة فْهَادْ النَّاحِيَة، وَبْغِيتْ نْزُورْهَا.',latin:'Sme3t belli kayna waḥed t-ta3awoniya f-had n-naḥiya, w bghit nzurha.',fr:'J’ai entendu dire qu’il y a une coopérative dans cette région et j’aimerais la visiter.'},
     {speaker:'Le guide',original:'صْحِيحْ، النِّسَا تَمَّا كَيْنْسْجُو الزَّرَابِي وَكَيْبِيعُوهُمْ لِلزُّوَّارْ.',latin:'Sseḥḥ, n-nsa temma kaynsju z-zrabi w kaybi3uhom l-z-zuwwar.',fr:'C’est vrai. Les femmes y tissent des tapis et les vendent aux visiteurs.'},
     {speaker:'La voyageuse',original:'وَاشْ كَيْخْدَمُو بِالصُّوفْ اللِّي كَيْجِيبُوهْ مِنْ القْرَايَة القْرِيبَة؟',latin:'Wash kaykhdmu b-s-suf lli kayjibuh men l-qrayat l-qriba?',fr:'Est-ce qu’elles travaillent avec la laine qu’elles apportent des villages voisins ?'},
     {speaker:'Le guide',original:'إِيِيهْ، وَكَيْصَبْغُوهَا حَتَّى هِيَ بِمَوَادّ طْبِيعِيَّة، مْشِي بِالأَصْبَاغْ الصِّنَاعِيَّة.',latin:'Iyyeh, w kayṣebghuha ḥtta hiya b-mawad ṭbi3iya, mshi b-l-aṣbagh ṣ-ṣina3iya.',fr:'Oui, et elles la teignent aussi avec des produits naturels, pas avec des colorants industriels.'},
     {speaker:'La voyageuse',original:'عْجْبَاتْنِي هَادْ الطَّرِيقَة. شْحَالْ كَيْخْدْ وَاحْدْ الزَّرْبِيَّة بَاشْ تْوَجَّدْ؟',latin:'3jbatni had t-triqa. Shḥal kaykhed waḥed z-zrbiyya bash twjjed?',fr:'Cette méthode me plaît. Combien de temps faut-il pour fabriquer un tapis ?'},
     {speaker:'Le guide',original:'عَلَى حْسَابْ الحْجْمْ وَالنَّقْشَة، وَلَكِنْ بَعْضْ المَرَّاتْ كَيْطْلَبْ شْهُورْ.',latin:'3la ḥsab l-ḥjem w n-naqsha, walakin ba3ḍ l-merrat kayṭleb shhur.',fr:'Cela dépend de la taille et du motif, mais parfois cela demande des mois.'},
     {speaker:'La voyageuse',original:'إِلَا شْرِيتْ وَاحْدَة، وَاشْ تْقْدَرْ تْصِيفْطْهَا لِيَّا لْفْرَنْسَا؟',latin:'Ila shrit waḥda, wash tqder tsifṭha liya l-Fransa?',fr:'Si j’en achète un, pourrez-vous me l’envoyer en France ?'},
     {speaker:'L’artisane',original:'طْبَعًا، عَنْدْنَا وَاحْدْ الشَّرِكَة كَتْكَلَّفْ بِالتَّوْصِيلْ لْبَرَّا.',latin:'Tbe3an, 3andna waḥed sh-sharika katkellef b-t-twṣil l-berra.',fr:'Bien sûr. Nous travaillons avec une entreprise qui s’occupe des livraisons à l’étranger.'},
     {speaker:'La voyageuse',original:'مْزْيَانْ، غَادِي نْفَكَّرْ فِي المَوْضُوعْ وَنْرْجَعْ عَنْدْكُمْ قْبَلْ مَا نْمْشِي.',latin:'Mzyan, ghadi nfekker f-l-mawḍu3 w nrje3 3andkom qbel ma nmshi.',fr:'Très bien. Je vais y réfléchir et je repasserai vous voir avant de partir.'},
     {speaker:'L’artisane',original:'مَرْحْبَا بِيكْ فْأَيّ وَقْتْ. إِلَا عْنْدَكْ شِي سُؤَالْ، رَاهْ نْقَدْرُو نْشْرْحُو لِيكْ كُلْشِي.',latin:'Marḥba bik f-ay waqt. Ila 3andek shi su2al, rah nqedru nshrḥu lik kullshi.',fr:'Tu es la bienvenue à tout moment. Si tu as une question, nous pouvons tout t’expliquer.'}
    ],
    grammar:[
     {title:'Rapporter une information avec سمعت بلي',example:'سمعت بلي كاينة تعاونية',explanation:'سمعت بلي permet de rapporter une information entendue : « j’ai entendu dire qu’il y a… ».'},
     {title:'Employer une relative avec اللي',example:'الصوف اللي كيجيبوه',explanation:'اللي relie le nom الصوف à une précision : « la laine qu’elles apportent ». Le pronom reste invariable.'},
     {title:'Exprimer une durée nécessaire avec كيطلب',example:'كيطلب شهور',explanation:'كيطلب signifie ici « demander / nécessiter ». Il permet d’indiquer le temps ou les moyens nécessaires à une réalisation.'},
     {title:'Exprimer une condition avec إلا',example:'إلا شريت واحدة',explanation:'إلا introduit une condition. شريت est ici la forme de première personne au passé, employée dans une hypothèse tournée vers l’avenir.'},
     {title:'Exprimer une intention avec غادي',example:'غادي نفكر فالموضوع',explanation:'غادي suivi d’un verbe à l’inaccompli exprime une intention ou une action future : « je vais réfléchir au sujet ».'}
    ],
    vocabulary:[
     {term:'التَّعَاوُنِيَّة',latin:'t-ta3awoniya',meaning:'la coopérative',kind:'Nom féminin'},
     {term:'النِّسَاجَة',latin:'n-nsaja',meaning:'le tissage',kind:'Nom féminin'},
     {term:'الصُّوف',latin:'s-suf',meaning:'la laine',kind:'Nom masculin'},
     {term:'الزَّرْبِيَّة',latin:'z-zrbiyya',meaning:'le tapis',kind:'Nom féminin'},
     {term:'النَّقْشَة',latin:'n-naqsha',meaning:'le motif',kind:'Nom féminin'},
     {term:'الأَصْبَاغ',latin:'l-aṣbagh',meaning:'les teintures, les colorants',kind:'Nom masculin pluriel'},
     {term:'التَّوْصِيل',latin:'t-twṣil',meaning:'la livraison',kind:'Nom masculin'},
     {term:'يْنْسَج',latin:'ynsej',meaning:'tisser',kind:'Verbe',forms:'Présent : كينسج · Passé : نسج · Futur : غادي ينسج'},
     {term:'يْصَبْغ',latin:'yṣebgh',meaning:'teindre',kind:'Verbe',forms:'Présent : كيصبغ · Passé : صبغ · Futur : غادي يصبغ'},
     {term:'يْفَكَّر',latin:'yfekker',meaning:'réfléchir',kind:'Verbe',forms:'Présent : كيفكّر · Passé : فكّر · Futur : غادي يفكّر'}
    ],
    exercises:[
     {type:'choice',question:'Quel mot signifie « la laine » ?',options:['الصوف','الزربية','النقشة'],accepted:['الصوف'],explanation:'الصوف signifie « la laine ».'},
     {type:'text',question:'Complétez : « la laine qu’elles apportent »',prompt:'الصوف ___ كيجيبوه',accepted:['اللي'],solution:'اللي',explanation:'اللي introduit une proposition relative.'},
     {type:'text',question:'Traduisez : « Je vais réfléchir au sujet. »',prompt:'غادي ___ فالموضوع.',accepted:['نفكر'],solution:'نفكر',explanation:'غادي نفكر exprime une intention future : « je vais réfléchir ».'},
     {type:'text',question:'Complétez : « Si j’achète un tapis… »',prompt:'إلا ___ واحد الزربية',accepted:['شريت'],solution:'شريت',explanation:'شريت est la forme de « j’ai acheté / j’achète » utilisée dans la condition.'}
    ]
   },
   5: {
    title:'Réagir à un changement d’horaire de transport',
    setting:'À la gare routière, un voyageur apprend que son car pour la ville suivante est retardé',
    dialogue:[
     {speaker:'Le voyageur',original:'عَافَاكْ، بْغِيتْ نْعْرَفْ وَاشْ الكَارْ اللِّي غَادِي لْوَرْزَازَاتْ خْرَجْ فْالوَقْتْ.',latin:'3afak, bghit n3ref wash l-kar lli ghadi l-Warzazat khrej f-l-waqt.',fr:'S’il vous plaît, je voudrais savoir si le car pour Ouarzazate est parti à l’heure.'},
     {speaker:'L’employé',original:'لَا، كَايْنْ تْأْخِيرْ حْوَالِي سَاعَة، حِيتْ الطَّرِيقْ مْسْدُودَة فْشِي مَقَاطِعْ.',latin:'La, kayn t-akhir ḥwali sa3a, ḥit t-triq msduda f-shi maqati3.',fr:'Non, il y a environ une heure de retard, car la route est fermée sur certains tronçons.'},
     {speaker:'Le voyageur',original:'وَاشْ عَنْدِي الوَقْتْ نْبَدَّلْ التَّذْكِرَة دْيَالِي وْنْخُدْ كَارْ آخُرْ؟',latin:'Wash 3ndi l-waqt nbeddel t-tadkira dyali w nkhod kar akhor?',fr:'Ai-je le temps de changer mon billet et d’en prendre un autre ?'},
     {speaker:'L’employé',original:'نْقْدَرْ نْشُوفْ لِيكْ شِي اخْتِيَارْ، وَلَكِنْ خَاصَّنِي نْعْرَفْ فَاشْ وَاقْفْ بْالضَّبْطْ.',latin:'Nqder nshuf lik shi ikhtiyar, walakin khassni n3ref fash waqef b-ddebt.',fr:'Je peux regarder les possibilités pour vous, mais il faut que je sache exactement où vous voulez descendre.'},
     {speaker:'Le voyageur',original:'فْالأَصْلْ خَاصَّنِي نْوْصَلْ لْتِينْغِيرْ قْبَلْ العْشِيَّة، حِيتْ عَنْدِي حَجْزْ تَمَّا.',latin:'F-l-aṣl khassni nwṣel l-Tinghir qbel l-3shiya, ḥit 3ndi ḥjez temma.',fr:'À la base, je dois arriver à Tinghir avant le soir, car j’ai une réservation là-bas.'},
     {speaker:'L’employé',original:'كَايْنْ كَارْ آخُرْ كَيْمْشِي لْتِينْغِيرْ عَنْ طَرِيقْ بُومَالْنْ دَادِسْ، وَلَكِنْ غَادِي يْوْصَلْ مُتَأَخَّرْ شْوِيَّة.',latin:'Kayn kar akhor kaymshi l-Tinghir 3en ṭriq Boumalne Dadès, walakin ghadi ywṣel mt2akhkher shwiya.',fr:'Il y a un autre car pour Tinghir qui passe par Taroudant, mais il arrivera un peu tard.'},
     {speaker:'Le voyageur',original:'شْحَالْ غَادِي يْزِيدْ فْالوَقْتْ إِلَا خْدِيتْ هَادَاكْ؟',latin:'Shḥal ghadi yzid f-l-waqt ila khdit hadak?',fr:'Combien de temps supplémentaire cela prendra-t-il si je prends celui-là ?'},
     {speaker:'L’employé',original:'تْقْرِيبًا نْصّ سَاعَة زْيَادَة، وَنْقْدَرْ نْبَدَّلْ لِيكْ التَّذْكِرَة بْلَا مَا تْخَلَّصْ كْتَرْ.',latin:'Tqriban nss sa3a zyada, w nqder nbeddel lik t-tadkira bla ma tkhelles kter.',fr:'Environ une demi-heure de plus, et je peux changer votre billet sans que vous payiez davantage.'},
     {speaker:'Le voyageur',original:'هَادْ الحَلّ أَحْسَنْ مِنْ نْتْسَنَّى سَاعَة كَامْلَة. بَدَّلْهَا لِي عَافَاكْ.',latin:'Had l-ḥell aḥsen men ntsenna sa3a kamla. Beddelha li 3afak.',fr:'Cette solution est préférable à attendre une heure entière. Changez-le-moi, s’il vous plaît.'},
     {speaker:'L’employé',original:'حَاضْرْ، غَادِي نْطْبَعْ لِيكْ التَّذْكِرَة الجْدِيدَة. رَاهْ الكَارْ غَادِي يْخْرَجْ مِنْ الرَّصِيفْ رْقْمْ ثْلَاثَة.',latin:'Ḥader, ghadi nṭbe3 lik t-tadkira l-jdida. Rah l-kar ghadi ykhrej men r-rṣif rqem tlata.',fr:'Très bien, je vais imprimer votre nouveau billet. Le car partira du quai numéro trois.'}
    ],
    grammar:[
     {title:'Exprimer une approximation avec حْوَالِي',example:'حْوَالِي سَاعَة',explanation:'حْوَالِي signifie « environ / à peu près ». Il permet d’indiquer une durée ou une quantité approximative.'},
     {title:'Exprimer un objectif nécessaire avec خاصني',example:'خاصني نوصل قبل العشية',explanation:'خاصني signifie « il faut que je ». Il est suivi d’un verbe à l’inaccompli pour exprimer une nécessité personnelle.'},
     {title:'Comparer deux solutions avec أحسن من',example:'هاد الحل أحسن من نتسنى',explanation:'أحسن من signifie « meilleur que / préférable à ». Le verbe qui suit peut exprimer l’action que l’on préfère éviter ou choisir.'},
     {title:'Exprimer une exception ou une absence de moyen avec بلا ما',example:'بلا ما تخلص كتر',explanation:'بلا ما signifie « sans que / sans ». Il est suivi d’un verbe à l’inaccompli : بلا ما تخلص (« sans payer »).'},
     {title:'Demander une durée supplémentaire avec شحال غادي يزيد',example:'شحال غادي يزيد فالوقت؟',explanation:'شحال غادي يزيد demande combien de temps ou quelle quantité va s’ajouter : « combien cela va-t-il prendre en plus ? ».'}
    ],
    vocabulary:[
     {term:'التَّذْكِرَة',latin:'t-tadkira',meaning:'le billet',kind:'Nom féminin'},
     {term:'التَّأْخِير',latin:'t-takhir',meaning:'le retard',kind:'Nom masculin'},
     {term:'الرَّصِيف',latin:'r-rṣif',meaning:'le quai',kind:'Nom masculin'},
     {term:'الاخْتِيَار',latin:'l-ikhtiyar',meaning:'le choix, la possibilité',kind:'Nom masculin'},
     {term:'العْشِيَّة',latin:'l-3shiya',meaning:'la fin d’après-midi, le soir',kind:'Nom féminin'},
     {term:'الحَلّ',latin:'l-ḥell',meaning:'la solution',kind:'Nom masculin'},
     {term:'الجْدِيدَة',latin:'l-jdida',meaning:'la nouvelle (féminin)',kind:'Adjectif féminin'},
     {term:'يْبَدَّل',latin:'ybeddel',meaning:'changer, modifier',kind:'Verbe',forms:'Présent : كيبدّل · Passé : بدّل · Futur : غادي يبدّل'},
     {term:'يْطْبَع',latin:'yṭbe3',meaning:'imprimer',kind:'Verbe',forms:'Présent : كيطبّع · Passé : طبّع · Futur : غادي يطبّع'},
     {term:'يْزِيد',latin:'yzid',meaning:'ajouter, augmenter',kind:'Verbe',forms:'Présent : كيزيد · Passé : زاد · Futur : غادي يزيد'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « sans que / sans » ?',options:['بلا ما','حوالي','أحسن من'],accepted:['بلا ما'],explanation:'بلا ما introduit une action qui n’a pas lieu.'},
     {type:'text',question:'Complétez : « Je dois arriver avant le soir. »',prompt:'خاصني ___ قبل العشية.',accepted:['نوصل'],solution:'نوصل',explanation:'خاصني est suivi de l’inaccompli : نوصل.'},
     {type:'text',question:'Traduisez : « environ une heure »',prompt:'___ ساعة',accepted:['حوالي'],solution:'حوالي',explanation:'حوالي signifie « environ ».'},
     {type:'text',question:'Complétez : « sans payer davantage »',prompt:'بلا ما ___ كتر',accepted:['تخلص'],solution:'تخلص',explanation:'بلا ما est suivi du verbe à l’inaccompli : تخلص.'}
    ]
   },
  },
  B2: {
   1: {
    title:'Discuter du tourisme responsable dans un village',
    setting:'Dans un café, une habitante et un voyageur échangent sur les effets du tourisme dans la région',
    dialogue:[
     {speaker:'Le voyageur',original:'وَاشْ كَايْنْ شِي مَشْرُوعْ فْالقَرْيَة كَيْحَاوَلْ يْطَوَّرْ السِّيَاحَة وْفْنَفْسْ الوَقْتْ يْحَافَظْ عَلَى الطَّبِيعَة؟',latin:'Wash kayn shi mashru3 f-l-qrya kayḥawel yṭewwer s-siyaḥa w f-nefs l-waqt yḥafeḍ 3la ṭ-ṭbi3a?',fr:'Y a-t-il un projet dans le village qui cherche à développer le tourisme tout en préservant la nature ?'},
     {speaker:'L’habitante',original:'إِيِيهْ، بْدَاوْ شِي شْبَابْ كَيْنَظَّمُو جَوْلَاتْ مَعَ مُرْشِدِينْ مِنْ هْنَا، بَاشْ المَدْخُولْ يْبْقَى فْالمَنْطِقَة.',latin:'Iyyeh, bdaw shi shbab kayneḍḍmu jawlat m3a murshedin men hna, bash l-medkhul ybqa f-l-menṭiqa.',fr:'Oui, des jeunes ont commencé à organiser des excursions avec des guides du coin, afin que les revenus restent dans la région.'},
     {speaker:'Le voyageur',original:'هَادْ الفِكْرَة زْوِينَة، وَلَكِنْ كَيْفَاشْ كَيْضْمَنُو بْلِي الزُّوَّارْ مَا يْخَلِّيوشْ النُّفَايَاتْ فْالمَسَالِكْ؟',latin:'Had l-fekra zwina, walakin kifash kayḍemnu belli z-zuwwar ma ykhelliwsh n-nifayat f-l-masalik?',fr:'C’est une bonne idée, mais comment s’assurent-ils que les visiteurs ne laissent pas de déchets sur les sentiers ?'},
     {speaker:'L’habitante',original:'مِنْ جْهَة، كَيْوَعِّيو النَّاسْ قْبَلْ مَا يْبْدَاوْ الجَوْلَة، وَمِنْ جْهَة خْرَى كَيْجْمَعُو النُّفَايَاتْ اللِّي كَيْلْقَاوْهَا فْالطَّرِيقْ.',latin:'Men jiha, kayw3iyu n-nas qbel ma ybdaw l-jawla, w men jiha khra kayjme3u n-nifayat lli kaylqawha f-t-triq.',fr:'D’un côté, ils sensibilisent les gens avant le départ ; de l’autre, ils ramassent les déchets qu’ils trouvent sur le chemin.'},
     {speaker:'Le voyageur',original:'وَاشْ كَيْفَرْضُو شِي قَوَاعِدْ عَلَى المَجْمُوعَاتْ، مْثَلًا عَدَدْ مُعَيَّنْ دْيَالْ الزُّوَّارْ فْكُلّ جَوْلَة؟',latin:'Wash kayferḍu shi qawa3ed 3la l-majmu3at, methlan 3adad m3ayyen dyal z-zuwwar f-kull jawla?',fr:'Imposent-ils certaines règles aux groupes, par exemple un nombre limité de visiteurs par excursion ?'},
     {speaker:'L’habitante',original:'بْعْضْ المَسَالِكْ فِيهَا حَدّ أَقْصَى، حِيتْ إِلَا كَثْرُو النَّاسْ كَيْتْضَرَّرْ الغْطَاء النَّبَاتِي.',latin:'B3ḍ l-masalik fiha ḥedd aqṣa, ḥit ila kethru n-nas kaytḍerrer l-ghṭa n-nabati.',fr:'Certains sentiers ont une limite maximale, car si les visiteurs sont trop nombreux, la couverture végétale est endommagée.'},
     {speaker:'Le voyageur',original:'فْهَمْتْ. وَمِنْ نَاحِيَة أُخْرَى، وَاشْ هَادْ النَّشَاطْ كَيْخَلَّقْ فُرَصْ خِدْمَة لِلشَّبَابْ؟',latin:'Fhemt. W men naḥiya okhra, wash had n-nshaṭ kaykhelleq foras khidma l-sh-shbab?',fr:'Je comprends. Et par ailleurs, cette activité crée-t-elle des possibilités d’emploi pour les jeunes ?'},
     {speaker:'L’habitante',original:'بْالطَّبْعْ، مَا شِي غِيرْ فِي الإِرْشَادْ، بَلْ حَتَّى فْالنَّقْلْ وَالطَّبْخْ وَبَيْعْ المُنْتَجَاتْ المَحَلِّيَّة.',latin:'B-ṭṭeb3, mashi ghir f-l-irshad, bel ḥtta f-n-naql w ṭ-ṭbkh w be3 l-montajat l-maḥalliya.',fr:'Bien sûr, pas seulement dans le guidage, mais aussi dans le transport, la cuisine et la vente de produits locaux.'},
     {speaker:'Le voyageur',original:'إِيوَا، إِلَا تْوَسَّعْ هَادْ المَشْرُوعْ، خَاصُّهْ يْبْقَى مُرْتَبِطْ بِاحْتِيَاجَاتْ السَّاكْنَة، مَا شِي غِيرْ بِرَغْبَاتْ السِّيَاحْ.',latin:'Iwa, ila twesse3 had l-mashru3, khassu ybqa mertabet b-iḥtiyajat s-sakna, mashi ghir b-rghbat s-siyyaḥ.',fr:'Alors, si ce projet se développe, il doit rester lié aux besoins des habitants, et pas seulement aux envies des touristes.'},
     {speaker:'L’habitante',original:'هَادْشِي هُوَ الهَدَفْ. كُلَّمَا كَانْ التَّوَازُنْ مْحْفُوظْ، كُلَّمَا قْدَرْنَا نْسْتَافْدُو مِنْ السِّيَاحَة بْلَا مَا نْخْسْرُو الخْصَائِصْ دْيَالْ المَنْطِقَة.',latin:'Hadshi huwa l-hadaf. Kullama kan t-tawazun mḥfuḍ, kullama qderna nstafdu men s-siyaḥa bla ma nkhsru l-khaṣa2iṣ dyal l-menṭiqa.',fr:'C’est bien l’objectif. Plus l’équilibre est préservé, plus nous pouvons profiter du tourisme sans perdre les particularités de la région.'}
    ],
    grammar:[
     {title:'Exprimer deux actions simultanées avec وفنفس الوقت',example:'يطور السياحة وفنفس الوقت يحافظ على الطبيعة',explanation:'وفنفس الوقت signifie « tout en même temps ». Cette tournure permet d’associer deux objectifs qui doivent être poursuivis simultanément.'},
     {title:'Organiser une argumentation avec من جهة… ومن جهة أخرى',example:'من جهة كيوعيو الناس، ومن جهة أخرى كيجمعو النفايات',explanation:'Cette paire signifie « d’un côté… de l’autre ». Elle permet de présenter deux aspects complémentaires d’une même question.'},
     {title:'Exprimer une limite avec حد أقصى',example:'عدد معين ديال الزوار',explanation:'حد أقصى signifie « limite maximale ». On peut l’utiliser pour parler d’une quantité autorisée ou d’un seuil à ne pas dépasser.'},
     {title:'Renforcer une énumération avec ماشي غير… بل حتى',example:'ماشي غير فالإرشاد، بل حتى فالنقل',explanation:'ماشي غير… بل حتى signifie « non seulement… mais aussi ». Cette structure sert à élargir une idée ou à ajouter un élément important.'},
     {title:'Construire une corrélation avec كلما… كلما',example:'كلما كان التوازن محفوظ، كلما قدرنا نستافدو',explanation:'كلما… كلما exprime une relation proportionnelle : « plus… plus… ». Le verbe reste dans une forme adaptée au contexte, souvent au passé ou à l’inaccompli.'}
    ],
    vocabulary:[
     {term:'السِّيَاحَة',latin:'s-siyaḥa',meaning:'le tourisme',kind:'Nom féminin'},
     {term:'المَدْخُول',latin:'l-medkhul',meaning:'le revenu',kind:'Nom masculin'},
     {term:'النُّفَايَات',latin:'n-nifayat',meaning:'les déchets',kind:'Nom féminin pluriel'},
     {term:'المَسَالِك',latin:'l-masalik',meaning:'les sentiers',kind:'Nom masculin pluriel'},
     {term:'الغِطَاء النَّبَاتِي',latin:'l-ghṭa n-nabati',meaning:'la couverture végétale',kind:'Groupe nominal masculin'},
     {term:'فُرَص الخِدْمَة',latin:'foras l-khidma',meaning:'les possibilités d’emploi',kind:'Groupe nominal féminin pluriel'},
     {term:'التَّوَازُن',latin:'t-tawazun',meaning:'l’équilibre',kind:'Nom masculin'},
     {term:'يْحَافَظ',latin:'yḥafeḍ',meaning:'préserver, conserver',kind:'Verbe',forms:'Présent : كيحافظ · Passé : حافظ · Futur : غادي يحافظ'},
     {term:'يْوَعِّي',latin:'yw3i',meaning:'sensibiliser, informer',kind:'Verbe',forms:'Présent : كيوعّي · Passé : وعّى · Futur : غادي يوعّي'},
     {term:'يْتْضَرَّر',latin:'ytḍerrer',meaning:'être endommagé, subir des dégâts',kind:'Verbe',forms:'Présent : كيتضرّر · Passé : تضرّر · Futur : غادي يتضرّر'}
    ],
    exercises:[
     {type:'choice',question:'Quelle structure signifie « non seulement… mais aussi » ?',options:['ماشي غير… بل حتى','من جهة… ومن جهة أخرى','كلما… كلما'],accepted:['ماشي غير… بل حتى'],explanation:'ماشي غير… بل حتى permet d’ajouter un deuxième élément à une première idée.'},
     {type:'text',question:'Complétez : « D’un côté… de l’autre… »',prompt:'___ كيوعيو الناس، و___ كيجمعو النفايات.',accepted:['من جهة','من جهة أخرى'],solution:'من جهة / من جهة أخرى',explanation:'La paire من جهة… ومن جهة أخرى structure deux aspects d’un raisonnement.'},
     {type:'text',question:'Traduisez : « Plus l’équilibre est préservé, plus nous en profitons. »',prompt:'___ كان التوازن محفوظ، كلما قدرنا نستافدو.',accepted:['كلما'],solution:'كلما',explanation:'كلما… كلما exprime une corrélation proportionnelle : plus… plus….'},
     {type:'text',question:'Complétez : « les déchets »',prompt:'___',accepted:['النفايات'],solution:'النفايات',explanation:'النفايات est le pluriel de « déchet ».'}
    ]
   }
   ,
   2: {
    title:'Débattre du partage de l’eau en période de sécheresse',
    setting:'Lors d’une réunion locale, une agricultrice et un habitant discutent des restrictions d’eau',
    dialogue:[
     {speaker:'L’habitant',original:'السَّنَة هَادِي النَّشَافْ طَوَّلْ، وَوْلَّاوْ النَّاسْ كَيْتْخَاصْمُو عَلَى المَا. كِيفَاشْ غَادِي نْقْدَرُو نْتْفَاهْمُو؟',latin:'S-sena hadi n-nshaf ṭawwel, w wllaw n-nas kaytkhaṣmu 3la l-ma. Kifash ghadi nqedru ntfahmu?',fr:'Cette année, la sécheresse dure depuis longtemps et les gens commencent à se disputer pour l’eau. Comment allons-nous réussir à trouver un accord ?'},
     {speaker:'L’agricultrice',original:'خَاصْنَا نْفَرْقُو بَيْنَ المَاء اللِّي ضْرُورِيّ لِلشُّرْبْ، وَالمَاء اللِّي كَيْتْسْتَعْمَلْ فِي السَّقْي.',latin:'Khaṣṣna nferqu bin l-ma lli ḍruri l-sh-shrb, w l-ma lli kaytste3mel f-s-sqi.',fr:'Il faut distinguer l’eau indispensable à la consommation et celle qui est utilisée pour l’irrigation.'},
     {speaker:'L’habitant',original:'مْتَّافْقْ مْعَاكْ، وَلَكِنْ بْعْضْ الفَلَّاحَة كَيْقُولُو بْلِي إِلَا نَقَّصُو السَّقْي، المَحْصُولْ غَادِي يْضْعَفْ.',latin:'Mttafeq m3ak, walakin b3ḍ l-fellaḥa kayqulu belli ila nqeṣṣu s-sqi, l-maḥṣul ghadi yḍ3ef.',fr:'Je suis d’accord avec toi, mais certains agriculteurs disent que si l’on réduit l’irrigation, les récoltes vont diminuer.'},
     {speaker:'L’agricultrice',original:'هَادْ الشِّي مُمْكِنْ، وْلَكِنْ كَايْنِينْ طُرُقْ كَتْقَلَّلْ ضَيَاعْ المَا، بْحَالْ السَّقْي بِالتَّنْقِيطْ.',latin:'Had shi momkin, walakin kaynin ṭruq katqellel ḍya3 l-ma, bḥal s-sqi b-t-tanqiṭ.',fr:'C’est possible, mais il existe des méthodes qui réduisent le gaspillage de l’eau, comme l’irrigation au goutte-à-goutte.'},
     {speaker:'L’habitant',original:'وَاشْ هَادْ الطَّرِيقَة مَا كَتْكَلَّفْشْ كْتَرْ مِنَ السَّقْي العَادِي؟',latin:'Wash had ṭ-ṭriqa ma katkellefsh kter men s-sqi l-3adi?',fr:'Cette méthode ne coûte-t-elle pas plus cher que l’irrigation habituelle ?'},
     {speaker:'L’agricultrice',original:'فِي البْدَايَة كَتْحْتَاجْ لِاسْتِثْمَارْ، وَلَكِنْ عَلَى المَدَى البْعِيدْ كَتْوَفَّرْ المَا وَالمَصَارِيفْ.',latin:'F-l-bdaya katḥtaj l-istithmar, walakin 3la l-mada l-b3id katwffer l-ma w l-maṣarif.',fr:'Au départ, elle nécessite un investissement, mais à long terme elle permet d’économiser l’eau et les dépenses.'},
     {speaker:'L’habitant',original:'إِيوَا، خَاصْنَا نْطْلْبُو مِنَ الجْمَاعَة تْسَاعْدْ الفَلَّاحَة اللِّي مَا عَنْدْهُمْشْ الإِمْكَانِيَّاتْ.',latin:'Iwa, khaṣṣna nṭelbu men l-jma3a tsa3ed l-fellaḥa lli ma 3andhumsh l-imkaniyyat.',fr:'Alors, il faut demander à la commune d’aider les agriculteurs qui n’en ont pas les moyens.'},
     {speaker:'L’agricultrice',original:'إِلَا تْوَفَّرْ الدَّعْمْ، غَادِي يْقْدَرُو حَتَّى هُمَا يْبَدْلُو الطَّرِيقَة دْيَالْهُمْ، وَمَا غَادِيشْ يْبْقَاوْ مُعْتَمْدِينْ عَلَى السَّقْي الكْثِيرْ.',latin:'Ila twffer d-da3m, ghadi yqedru ḥtta huma ybdlu ṭ-ṭriqa dyalhum, w ma ghadi-sh ybqaw m3temdin 3la s-sqi l-kthir.',fr:'Si l’aide est disponible, ils pourront eux aussi changer leurs pratiques et ne plus dépendre d’une irrigation abondante.'},
     {speaker:'L’habitant',original:'وَخَاصْنَا حَتَّى نْرَاقْبُو الآبَارْ، حِيتْ بْعْضْهَا كَيْتْسْتَعْمَلْ بِزَّافْ بْلَا حْسَابْ.',latin:'W khaṣṣna ḥtta nraqbu l-abar, ḥit b3ḍha kaytste3mel bzzaf bla ḥsab.',fr:'Il faut aussi surveiller les puits, car certains sont utilisés excessivement sans contrôle.'},
     {speaker:'L’agricultrice',original:'صَحِيحْ. إِلَا تْقَاسْمْنَا المَسْؤُولِيَّة وَخْدَمْنَا كَاعْ، نْقْدَرُو نْحَافْظُو عَلَى المَا لِلْيُومْ وَلِلْجِيلْ اللِّي جَاي.',latin:'Ṣeḥiḥ. Ila tqasemna l-mas2uliya w khdemna ka3, nqedru nḥafḍu 3la l-ma l-lyum w l-lil jil lli jay.',fr:'Exactement. Si nous partageons la responsabilité et agissons tous ensemble, nous pourrons préserver l’eau pour aujourd’hui et pour la génération à venir.'}
    ],
    grammar:[
     {title:'Distinguer deux catégories avec بين… و',example:'نفرقو بين الماء الضروري للشرب والماء ديال السقي',explanation:'بين… و permet de mettre en contraste deux éléments : « distinguer entre… et… ». La construction est utile pour organiser une explication.'},
     {title:'Exprimer une concession avec ولكن',example:'هاد الشي ممكن، ولكن كاينين طرق أخرى',explanation:'ولكن signifie « mais / cependant ». Il permet de reconnaître une idée avant d’introduire une limite ou un contre-argument.'},
     {title:'Nuancer une durée avec على المدى البعيد',example:'على المدى البعيد كتوفّر الماء',explanation:'على المدى البعيد signifie « à long terme ». À l’inverse, فالبداية situe une conséquence au début d’un processus.'},
     {title:'Exprimer une condition collective avec إلا',example:'إلا توفّر الدعم، غادي يقدرو يبدلو',explanation:'إلا introduit une condition. La conséquence peut être formulée avec غادي suivi de l’inaccompli.'},
     {title:'Insister sur une action commune avec كاع',example:'خدمنا كاع',explanation:'كاع signifie ici « tous / ensemble ». Placé après le verbe ou le groupe concerné, il renforce l’idée de participation collective.'}
    ],
    vocabulary:[
     {term:'النَّشَاف',latin:'n-nshaf',meaning:'la sécheresse',kind:'Nom masculin'},
     {term:'السَّقْي',latin:'s-sqi',meaning:'l’irrigation',kind:'Nom masculin'},
     {term:'المَحْصُول',latin:'l-maḥṣul',meaning:'la récolte',kind:'Nom masculin'},
     {term:'ضَيَاع المَا',latin:'ḍya3 l-ma',meaning:'le gaspillage de l’eau',kind:'Groupe nominal masculin'},
     {term:'التَّنْقِيط',latin:'t-tanqiṭ',meaning:'le goutte-à-goutte',kind:'Nom masculin'},
     {term:'الاسْتِثْمَار',latin:'l-istithmar',meaning:'l’investissement',kind:'Nom masculin'},
     {term:'المَسْؤُولِيَّة',latin:'l-mas2uliya',meaning:'la responsabilité',kind:'Nom féminin'},
     {term:'يْقَلَّل',latin:'yqellel',meaning:'réduire, diminuer',kind:'Verbe',forms:'Présent : كيقلّل · Passé : قلّل · Futur : غادي يقلّل'},
     {term:'يْوَفَّر',latin:'yweffer',meaning:'économiser, fournir',kind:'Verbe',forms:'Présent : كيوفّر · Passé : وفّر · Futur : غادي يوفّر'},
     {term:'يْرَاقَب',latin:'yraqeb',meaning:'surveiller, contrôler',kind:'Verbe',forms:'Présent : كيراقب · Passé : راقب · Futur : غادي يراقب'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « à long terme » ?',options:['على المدى البعيد','فالبداية','بلا حساب'],accepted:['على المدى البعيد'],explanation:'على المدى البعيد situe une conséquence dans le long terme.'},
     {type:'text',question:'Complétez : « distinguer entre l’eau potable et l’eau d’irrigation »',prompt:'نفرقو ___ الماء الضروري للشرب و الماء ديال السقي.',accepted:['بين'],solution:'بين',explanation:'بين introduit le premier terme d’une distinction بين… و.'},
     {type:'text',question:'Traduisez : « Si l’aide est disponible, ils pourront changer. »',prompt:'إلا ___ الدعم، غادي يقدرو يبدلو.',accepted:['توفّر'],solution:'توفّر',explanation:'إلا introduit la condition : إلا توفّر الدعم.'},
     {type:'text',question:'Complétez : « la responsabilité »',prompt:'___',accepted:['المسؤولية'],solution:'المسؤولية',explanation:'المسؤولية signifie « la responsabilité ».'}
    ]
   },
   3: {
    title:'Restaurer les maisons anciennes sans les dénaturer',
    setting:'Réunion d’habitants consacrée à la rénovation du vieux village',
    dialogue:[
     {speaker:'L’architecte',original:'بْدَاوْ أَخِيرًا فِي تْرْمِيمْ الدُّورْ القْدَامْ، وَلَكِنْ خَاصْنَا نْلْقَاوْ تْوَازُنْ بَيْنَ الحْفَاظْ عَلَى الطَّابَعْ التَّقْلِيدِي وَاحْتِيَاجَاتْ السَّاكْنَة دَابَا.',latin:'Bdaw akhiran f-trmim d-dur l-qdam, walakin khassna nlqaw twazen bin l-ḥefḍ 3la ṭ-ṭabe3 t-taqlidi w iḥtiyajat s-sakna daba.',fr:'La restauration des anciennes maisons a enfin commencé, mais nous devons trouver un équilibre entre la préservation du caractère traditionnel et les besoins actuels des habitants.'},
     {speaker:'Une habitante',original:'مَا عَنْدِي حَتَّى مُشْكِلْ مَعَ التَّرْمِيمْ، غِيرْ مَا بْغِينَاْشْ الدُّورْ تْوَلِّي غِيرْ وَاجْهَة زْوِينَة لِلسُّيَاحْ.',latin:'Ma 3ndi ḥtta mushkil m3a t-trmim, ghir ma bghinash d-dur twelli ghir wajha zwina l-s-siyyaḥ.',fr:'Je n’ai rien contre la restauration ; simplement, nous ne voulons pas que les maisons deviennent de jolies façades destinées uniquement aux touristes.'},
     {speaker:'L’architecte',original:'عَنْدَكْ الحَقّ، وَهَادْشِي عَلَاشْ خَاصْنَا نْسْمَعُو لِلسَّاكْنَة قْبَلْ مَا نْخْتَارُو المَوَادّ وَنْحَدَّدُو كِيفَاشْ غَادِي تْتْقَسَّمْ المَسَاحَاتْ.',latin:'3andek l-ḥeqq, w hadshi 3lash khassna nsme3u l-s-sakna qbel ma nkhtaru l-mawad w nḥedddu kifash ghadi tetqessem l-masaḥat.',fr:'Tu as raison, et c’est pourquoi nous devons écouter les habitants avant de choisir les matériaux et de déterminer comment les espaces seront répartis.'},
     {speaker:'Un artisan',original:'إِلَا اسْتَعْمَلْنَا الإِسْمَنْتْ فْكُلّ بْلَاصَة، غَادِي نْرْبَحُو الوَقْتْ، وَلَكِنْ غَادِي نْضْيَعُو بْزَّافْ مِنَ التَّفَاصِيلْ اللِّي كَتْمَيَّزْ هَادْ البْنَايَاتْ.',latin:'Ila sta3melna l-ismant f-kull blaṣa, ghadi nrbḥu l-waqt, walakin ghadi nḍey3u bzzaf men t-tafaṣil lli katmeyyez had l-bnayāt.',fr:'Si nous utilisons du ciment partout, nous gagnerons du temps, mais nous perdrons beaucoup de détails qui distinguent ces bâtiments.'},
     {speaker:'Une habitante',original:'وَزِيدْ عَلَى هَادْشِي، بْعْضْ الدُّورْ فِيهَا تْشَقُّقَاتْ خْطِيرَة، وَمَا يَنْفَعْشْ نْغَطِّيوهَا غِيرْ بِالصْبَاغَة.',latin:'W zid 3la hadshi, b3ḍ d-dur fiha tshqeqat khṭira, w ma yenfe3sh nghaṭṭiwha ghir b-s-sbagha.',fr:'En plus, certaines maisons présentent des fissures dangereuses ; il ne suffit pas de les recouvrir de peinture.'},
     {speaker:'L’architecte',original:'صَحِيحْ، السَّلَامَة خَاصَّهَا تْجِي قْبَلْ الشَّكْلْ، وَغَادِي نْطْلْبُو خْبِيرْ يْفْحَصْ الهَيَاكِلْ قْبَلْ مَا تْبْدَا الخِدْمَة.',latin:'Ṣeḥiḥ, s-salama khassha tji qbel sh-shkel, w ghadi nṭelbu khbir yfḥeṣ l-hayakil qbel ma tebda l-khedma.',fr:'Exactement, la sécurité doit passer avant l’apparence, et nous demanderons à un spécialiste d’examiner les structures avant le début des travaux.'},
     {speaker:'Un artisan',original:'إِلَا تْوَفَّرَاتْ لِينَا المَوَادّ المْنَاسْبَة، نْقْدَرُو نْخْدْمُو بِالتِّقْنِيَاتْ القْدِيمَة، وَفْنَفْسْ الوَقْتْ نْحْتَارْمُو مَعَايِيرْ السَّلَامَة الجْدِيدَة.',latin:'Ila twfferat lina l-mawad l-mnasba, nqedru nkhdmu b-t-teqniyyat l-qdimma, w f-nefs l-waqt nḥtarmu m3ayir s-salama l-jdida.',fr:'Si nous disposons des matériaux adaptés, nous pourrons travailler avec les techniques anciennes tout en respectant les nouvelles normes de sécurité.'},
     {speaker:'Une habitante',original:'وَاشْ غَادِي يْبْقَى لِينَا الحَقّ نْسَكْنُو فْالدُّورْ مِنْ بَعْدْ مَا تْسَالِي الخِدْمَة؟',latin:'Wash ghadi ybqa lina l-ḥeqq nsknu f-d-dur men ba3d ma tsali l-khedma?',fr:'Est-ce que nous garderons le droit d’habiter ces maisons une fois les travaux terminés ?'},
     {speaker:'L’architecte',original:'هَادْ الشَّرْطْ خَاصُّهْ يْكُونْ مَكْتُوبْ فَالاتِّفَاقِيَّة، بَاشْ مَا يْتْبَدَّلْشْ الغَرَضْ مِنَ المَشْرُوعْ مْنْ بَعْدْ.',latin:'Had sh-sharṭ khassu ykun mektub f-l-ittifaqiyya, bash ma yetbeddelsh l-gharaḍ men l-mashru3 men ba3d.',fr:'Cette condition doit être écrite dans l’accord, afin que l’objectif du projet ne change pas par la suite.'},
     {speaker:'Une habitante',original:'إِلَا تْدَارْ هَادْشِي بِالشَّفَافِيَّة وَبْمُشَارَكَة السَّاكْنَة، غَادِي نْكُونُو أَكْثَرْ مُسْتَعْدِّينْ نْسَاهْمُو فْالمَشْرُوعْ.',latin:'Ila tddar hadshi b-sh-shfafiyya w b-musharaka s-sakna, ghadi nkunu kter msta3ddin nsahmu f-l-mashru3.',fr:'Si tout cela se fait avec transparence et avec la participation des habitants, nous serons davantage prêts à contribuer au projet.'}
    ],
    grammar:[
     {title:'Exprimer une restriction avec غير',example:'غير ما بغيناش الدور تولّي واجهة',explanation:'غير introduit ici une réserve : « simplement / seulement ». Il permet de préciser une objection sans rejeter toute l’idée.'},
     {title:'Justifier une décision avec هادشي علاش',example:'هادشي علاش خاصنا نسمعو للساكنة',explanation:'هادشي علاش signifie « c’est pour cela que ». La tournure relie une situation à la décision qu’elle justifie.'},
     {title:'Exprimer une condition avec إلا',example:'إلا توفّرات لينا المواد، نقدروا نخدمو',explanation:'إلا introduit une condition (« si »). La conséquence peut être formulée avec نقدروا (« nous pouvons / pourrons »).'},
     {title:'Hiérarchiser deux priorités avec قبل',example:'السلامة خاصها تجي قبل الشكل',explanation:'خاصّ exprime la nécessité et قبل signifie « avant » : la sécurité doit passer avant l’apparence.'},
     {title:'Exprimer un objectif avec باش',example:'باش ما يتبدلش الغرض',explanation:'باش signifie « pour que / afin que ». Il introduit une proposition qui précise le but recherché.'}
    ],
    vocabulary:[
     {term:'التَّرْمِيم',latin:'t-trmim',meaning:'la restauration, la rénovation',kind:'Nom masculin'},
     {term:'الطَّابَع',latin:'ṭ-ṭabe3',meaning:'le caractère, l’aspect distinctif',kind:'Nom masculin'},
     {term:'المَوَادّ',latin:'l-mawad',meaning:'les matériaux',kind:'Nom féminin pluriel'},
     {term:'التَّفَاصِيل',latin:'t-tafaṣil',meaning:'les détails',kind:'Nom féminin pluriel'},
     {term:'تْشَقُّقَات',latin:'tshqeqat',meaning:'des fissures',kind:'Nom féminin pluriel'},
     {term:'الهَيَاكِل',latin:'l-hayakil',meaning:'les structures',kind:'Nom féminin pluriel'},
     {term:'مَعَايِير',latin:'m3ayir',meaning:'des normes, des critères',kind:'Nom féminin pluriel'},
     {term:'يْحَافَظ',latin:'yḥafeḍ',meaning:'préserver, conserver',kind:'Verbe',forms:'Présent : كيحافظ · Passé : حافظ · Futur : غادي يحافظ'},
     {term:'يْفْحَص',latin:'yfḥeṣ',meaning:'examiner, inspecter',kind:'Verbe',forms:'Présent : كيفحص · Passé : فحص · Futur : غادي يفحص'},
     {term:'يْسَاهْم',latin:'ysahm',meaning:'contribuer, participer',kind:'Verbe',forms:'Présent : كيساهم · Passé : ساهم · Futur : غادي يساهم'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression introduit ici une restriction ?',options:['غير','علاش','قبل'],accepted:['غير'],explanation:'غير peut introduire une réserve ou une restriction.'},
     {type:'text',question:'Complétez : « C’est pour cela que nous devons écouter les habitants. »',prompt:'هادشي ___ خاصنا نسمعو للساكنة.',accepted:['علاش'],solution:'علاش',explanation:'هادشي علاش signifie « c’est pour cela que ».'},
     {type:'text',question:'Traduisez : « La sécurité doit passer avant l’apparence. »',prompt:'السلامة خاصها تجي ___ الشكل.',accepted:['قبل'],solution:'قبل',explanation:'قبل signifie « avant » et permet de hiérarchiser les priorités.'},
     {type:'text',question:'Complétez : « afin que l’objectif ne change pas »',prompt:'باش ما ___ الغرض.',accepted:['يتبدلش'],solution:'يتبدلش',explanation:'باش introduit le but ; ما…ش encadre la négation en darija.'}
    ]
   },
   4: {
    title:'Comprendre pourquoi les jeunes quittent leur région',
    setting:'Une enseignante échange avec un jeune revenu travailler dans son village',
    dialogue:[
     {speaker:'L’enseignante',original:'بْزَّافْ دْالشَّبَابْ كَيْخْرْجُو مِنَ القْرَى بَاشْ يْقَلَّبُو عَلَى خِدْمَة، وَقَلِيلْ اللِّي كَيْرْجَعْ مِنْ بَعْدْ.',latin:'Bzzaf d-sh-shbab kaykhreju men l-qra bash yqellebu 3la khedma, w qlil lli kayrje3 men ba3d.',fr:'Beaucoup de jeunes quittent les villages pour chercher du travail, et peu reviennent ensuite.'},
     {speaker:'Le jeune',original:'حِيتْ فْالمَدِينَة كَايْنِينْ فُرَصْ كْتَرْ، وَلَكِنْ حَتَّى تَمَّا المْعِيشَة غَالْيَة وَالمُنَافَسَة قَاصْحَة.',latin:'Ḥit f-l-mdina kaynin foras kter, walakin ḥtta temma l-m3isha ghaliya w l-munafasa qasḥa.',fr:'Parce qu’en ville, il y a davantage d’occasions, mais le coût de la vie est élevé et la concurrence est rude.'},
     {speaker:'L’enseignante',original:'إِيوَا، وَاشْ كَتْظُنّْ بْلِي الخِدْمَة عَنْ بُعْدْ تْقْدَرْ تْفَتَحْ شِي بَابْ جْدِيدْ لْشْبَابْ هْنَا؟',latin:'Iwa, wash katḍonn belli l-khedma 3an bo3d tqder tftaḥ shi bab jdid l-sh-shbab hna?',fr:'Penses-tu que le travail à distance pourrait ouvrir de nouvelles possibilités aux jeunes d’ici ?'},
     {speaker:'Le jeune',original:'مُمْكِنْ، وَلَكِنْ خَاصْنَا أَوَّلًا إِنْتَرْنِيتْ سْرِيعْ وَتَكْوِينْ مُنَاسِبْ، مَا شِي غِيرْ حَاسُوبْ فْكُلّ دَارْ.',latin:'Momkin, walakin khassna awwelan internet s-ri3 w takwin monasib, ma shi ghir ḥasub f-kull dar.',fr:'C’est possible, mais il nous faut d’abord une connexion rapide et une formation adaptée ; un ordinateur dans chaque maison ne suffit pas.'},
     {speaker:'L’enseignante',original:'وَحَتَّى الشَّرِكَاتْ خَاصَّهَا تْفْهَمْ بْلِي النَّاسْ اللِّي خَادْمِينْ عَنْ بُعْدْ مَا خَاصَّهُمْشْ يْبْقَاوْ مْعْزُولِينْ.',latin:'W ḥtta sh-sharikat khassha tfhem belli n-nas lli khadmin 3an bo3d ma khasshumsh ybqaw m3zulin.',fr:'Et les entreprises doivent aussi comprendre que les personnes qui travaillent à distance ne doivent pas rester isolées.'},
     {speaker:'Le jeune',original:'عَنْدَكْ الحَقّ، إِلَا مَا كَانْشْ تَوَاصُلْ مُنْتَظَمْ مَعَ الفَرِيقْ، كَيْوَلِّي الوَاحَدْ حَاسّْ بْلِي خَادَمْ بُوحْدُهْ.',latin:'3andek l-ḥeqq, ila ma kansh tawasol montadam m3a l-fariq, kaywlli l-waḥed ḥass belli khadem b-waḥdu.',fr:'Tu as raison : s’il n’y a pas de communication régulière avec l’équipe, on finit par avoir l’impression de travailler seul.'},
     {speaker:'L’enseignante',original:'وَاشْ كَتْفَكَّرْ تْفْتَحْ شِي مَشْرُوعْ صْغِيرْ هْنَا، وْتْخَلِّي الخِدْمَة عَنْ بُعْدْ مَصْدَرْ دْيَالْ الدَّخْلْ؟',latin:'Wash katfekker tftaḥ shi mashru3 ṣghir hna, w tkhelli l-khedma 3an bo3d maṣdar dyal d-dkhl?',fr:'Envisages-tu de lancer un petit projet ici et de faire du travail à distance une source de revenus ?'},
     {speaker:'Le jeune',original:'هَادْ الفِكْرَة كَتْجْذَبْنِي، خُصُوصًا إِلَا قْدَرْتْ نْسَاهْمْ فْتْطْوِيرْ المَنْطِقَة وَنْبْقَى قْرِيبْ مِنَ العَائِلَة.',latin:'Had l-fekra katjdebni, khuṣusan ila qdert nsahm f-tṭwir l-menṭiqa w nbqa qrib men l-3a2ila.',fr:'Cette idée m’attire, surtout si je peux contribuer au développement de la région tout en restant près de ma famille.'},
     {speaker:'L’enseignante',original:'مَا تْنْسَاشْ بْلِي هَادْ النَّوْعْ دْالخِدْمَة كَيْحْتَاجْ حَتَّى لِانْضِبَاطْ وَتْنْظِيمْ الوَقْتْ، حِيتْ مَا كَايْنْشْ شِي وَاحَدْ كَيْرَاقَبْكْ كُلّ نْهَارْ.',latin:'Ma tensash belli had n-naw3 d-l-khedma kayḥtaj ḥtta l-inḍibaṭ w tenḍim l-waqt, ḥit ma kaynsh shi waḥed kayraqbek kull nhar.',fr:'N’oublie pas que ce type de travail demande aussi de la discipline et une bonne gestion du temps, car personne ne te surveille chaque jour.'},
     {speaker:'Le jeune',original:'مْتَّافْقْ مْعَاكْ. بْلَاصْتْ مَا نْخْتَارْ بَيْنَ المَدِينَة وَالقَرْيَة، نْقْدَرْ نْحَاوَلْ نْجْمَعْ بَيْنَ فُرَصْ الخِدْمَة وَجُذُورِي.',latin:'Mttafeq m3ak. Blaṣt ma nkhtar bin l-mdina w l-qrya, nqder nḥawel njme3 bin foras l-khedma w jdhuri.',fr:'Je suis d’accord. Au lieu de choisir entre la ville et le village, je peux essayer de concilier les possibilités professionnelles et mes racines.'}
    ],
    grammar:[
     {title:'Exprimer le but avec باش',example:'كيخرجو من القرى باش يقلبو على خدمة',explanation:'باش signifie « pour / afin de ». Il introduit l’objectif d’une action ; le verbe qui suit reste à l’inaccompli.'},
     {title:'Ajouter une nuance avec حتى',example:'ولكن حتى تما المعيشة غالية',explanation:'حتى signifie ici « même / également ». Il ajoute une nuance qui corrige une représentation trop simple de la situation.'},
     {title:'Construire une condition négative avec إلا ما…ش',example:'إلا ما كانش تواصل منتظم',explanation:'إلا introduit la condition (« si ») et ما…ش encadre la négation : « s’il n’y a pas… ».'},
     {title:'Parler d’un projet avec كتفكر',example:'كتفكر تفتح مشروع صغير',explanation:'كتفكر signifie « tu envisages / tu réfléchis à ». Il est suivi d’un verbe à l’inaccompli pour exprimer le projet envisagé.'},
     {title:'Exprimer une conciliation avec نجمع بين',example:'نجمع بين فرص الخدمة وجذوري',explanation:'نجمع بين signifie « concilier / réunir deux éléments ». Cette tournure permet d’exprimer un compromis.'}
    ],
    vocabulary:[
     {term:'الفُرَص',latin:'l-foras',meaning:'les possibilités, les occasions',kind:'Nom féminin pluriel'},
     {term:'المْعِيشَة',latin:'l-m3isha',meaning:'les conditions de vie',kind:'Nom féminin'},
     {term:'المُنَافَسَة',latin:'l-munafasa',meaning:'la concurrence',kind:'Nom féminin'},
     {term:'التَّكْوِين',latin:'t-takwin',meaning:'la formation',kind:'Nom masculin'},
     {term:'التَّوَاصُل',latin:'t-tawasol',meaning:'la communication',kind:'Nom masculin'},
     {term:'مْعْزُول',latin:'m3zul',meaning:'isolé',kind:'Adjectif masculin'},
     {term:'الانْضِبَاط',latin:'l-inḍibaṭ',meaning:'la discipline',kind:'Nom masculin'},
     {term:'يْجْذَب',latin:'yjdeb',meaning:'attirer',kind:'Verbe',forms:'Présent : كيجذب · Passé : جذب · Futur : غادي يجذب'},
     {term:'يْسَاهْم',latin:'ysahm',meaning:'contribuer',kind:'Verbe',forms:'Présent : كيساهم · Passé : ساهم · Futur : غادي يساهم'},
     {term:'يْجْمَع',latin:'yjme3',meaning:'réunir, concilier',kind:'Verbe',forms:'Présent : كيجمع · Passé : جمع · Futur : غادي يجمع'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression introduit le but ?',options:['باش','حتى','بلاصة'],accepted:['باش'],explanation:'باش signifie « pour / afin de ».'},
     {type:'text',question:'Complétez : « s’il n’y a pas de communication régulière »',prompt:'إلا ___ تواصل منتظم',accepted:['ما كانش'],solution:'ما كانش',explanation:'La condition négative se construit avec إلا ما…ش.'},
     {type:'text',question:'Traduisez : « la formation adaptée »',prompt:'التكوين ___',accepted:['المناسب'],solution:'المناسب',explanation:'مناسب signifie « adapté / approprié ».'},
     {type:'text',question:'Complétez : « concilier les possibilités professionnelles et ses racines »',prompt:'نجمع ___ فرص الخدمة وجذوري',accepted:['بين'],solution:'بين',explanation:'نجمع بين introduit les deux éléments que l’on cherche à concilier.'}
    ]
   },
   5: {
    title:'Vérifier les informations qui circulent sur les réseaux sociaux',
    setting:'Deux amis discutent d’une rumeur diffusée dans un groupe local en ligne',
    dialogue:[
     {speaker:'Une amie',original:'شْفْتِي شْنُو تْنْشَرْ فْالمَجْمُوعَة؟ كَيْقُولُو بْلِي غَادِي يْتْسَدّْ الطَّرِيقْ الرَّئِيسِيَّة مِنْ غِيرْ إِعْلَانْ رَسْمِي.',latin:'Shfti shnu tnsher f-l-majmu3a? Kayqulu belli ghadi ytsedd ṭ-ṭriq r-ra2isiyya men ghir i3lan rasmi.',fr:'Tu as vu ce qui a été publié dans le groupe ? Ils disent que la route principale va être fermée sans annonce officielle.'},
     {speaker:'Un ami',original:'قْرِيتْ الرِّسَالَة، وَلَكِنْ مَا لْقِيتْ حَتَّى مَصْدَرْ كَيْأَكَّدْ الخَبَرْ.',latin:'Qrit r-risala, walakin ma lqit ḥtta maṣdar kay2ekked l-khabar.',fr:'J’ai lu le message, mais je n’ai trouvé aucune source qui confirme l’information.'},
     {speaker:'Une amie',original:'المُشْكِلْ هُوَ بْلِي النَّاسْ كَيْعَاوْدُو يْصِيفْطُوهْ بْلَا مَا يْتَأَكْدُو مِنُّهْ، وَمِنْ بَعْدْ كَيْوَلِّي بْحَالْ إِلَا كَانْ حَقِيقِي.',latin:'L-mushkil huwa belli n-nas kay3awdu yṣiftu b-la ma yte2ekkdu mennu, w men ba3d kaywlli bḥal ila kan ḥqiqi.',fr:'Le problème, c’est que les gens le transfèrent sans vérifier, puis il finit par sembler vrai.'},
     {speaker:'Un ami',original:'خَاصْنَا نْشُوفُو شْكُونْ نْشَرْ الخَبَرْ فْالأَوَّلْ، وَوَاشْ كَايْنْ شِي بَيَانْ مِنَ الجِهَة المَسْؤُولَة.',latin:'Khassna nshufu shkun nshar l-khabar f-l-awwel, w wash kayn shi bayan men l-jiha l-mas2ula.',fr:'Nous devons regarder qui a publié l’information en premier et vérifier s’il existe un communiqué de l’organisme responsable.'},
     {speaker:'Une amie',original:'وَحَتَّى التَّصْوِيرَة مَا كَافِيَاشْ، حِيتْ مُمْكِنْ تْكُونْ قْدِيمَة وَلَّا مْخْدُومَة بْبَرْنَامَجْ.',latin:'W ḥtta t-tṣwira ma kafiyash, ḥit momkin tkoun qdima wlla mkhduma b-bernamaj.',fr:'Et une photo ne suffit pas non plus : elle peut être ancienne ou avoir été retouchée avec un logiciel.'},
     {speaker:'Un ami',original:'بِالضَّبْطْ. وَإِلَا شَكِّينَا فِي شِي مَعْلُومَة، الأَحْسَنْ مَا نْشَارْكُوهَاشْ حَتَّى نْتَأَكْدُو مِنْهَا.',latin:'B-ddebt. W ila shekkina f-shi ma3luma, l-aḥsan ma nsharkuhash ḥtta nte2ekkdu menha.',fr:'Exactement. Si nous avons un doute sur une information, mieux vaut ne pas la partager avant de l’avoir vérifiée.'},
     {speaker:'Une amie',original:'وَلَكِنْ كَايْنِينْ نَاسْ كَيْقُولُو بْلِي مَنْعْشْرُو المَعْلُومَاتْ كَيْضَيَّعْنَا الوَقْتْ، وَخَاصْنَا نْبْقَاوْ سْرَاعْ فِي التَّفَاعُلْ.',latin:'Walakin kaynin nas kayqulu belli ma-n3shru l-ma3lumat kayḍayya3na l-waqt, w khassna nbqaw sra3 f-t-tafa3ul.',fr:'Mais certains disent que vérifier les informations nous fait perdre du temps et qu’il faut réagir rapidement.'},
     {speaker:'Un ami',original:'السُّرْعَة مَا كَتْعْنِيشْ نْنْشْرُو أَيّ حَاجَة. إِلَا كَانَ الخَبَرْ صْحِيحْ، غَادِي يْبْقَى صْحِيحْ حَتَّى مِنْ بَعْدْ مَا نْتَأَكْدُو.',latin:'S-sor3a ma kat3nish nnshru ayy ḥaja. Ila kan l-khabar ṣḥiḥ, ghadi ybqa ṣḥiḥ ḥtta men ba3d ma nte2ekkdu.',fr:'La rapidité ne signifie pas que nous devons publier n’importe quoi. Si l’information est vraie, elle le restera même après vérification.'},
     {speaker:'Une amie',original:'عَنْدَكْ الحَقّ. نْقْدَرُو نْجَاوْبُو فْالمَجْمُوعَة وَنْطْلْبُو مِنَ النَّاسْ يْسْتَنَّاوْ بَيَانْ رَسْمِي.',latin:'3andek l-ḥeqq. Nqedru njawbu f-l-majmu3a w nṭelbu men n-nas ystennaw bayan rasmi.',fr:'Tu as raison. Nous pouvons répondre dans le groupe et demander aux gens d’attendre un communiqué officiel.'},
     {speaker:'Un ami',original:'وَهَكَّا نْسَاهْمُو فْنَشْرْ مَعْلُومَاتْ مَوْثُوقَة، بْلَاصْتْ مَا نْزِيدُو نْعَقَّدُو الوَضْعْ بِالإِشَاعَاتْ.',latin:'W hakka nsahmu f-nshr ma3lumat mawth uqa, blaṣt ma nzidu n3eqdu l-waḍ3 b-l-isha3at.',fr:'De cette manière, nous contribuerons à diffuser des informations fiables au lieu de compliquer la situation avec des rumeurs.'}
    ],
    grammar:[
     {title:'Rapporter une information avec كيقولوا بلي',example:'كيقولوا بلي غادي يتسد الطريق',explanation:'كيقولوا بلي signifie « on dit que ». La tournure rapporte une information sans en garantir la véracité.'},
     {title:'Exprimer une apparence avec بحال إلا',example:'كيولي بحال إلا كان حقيقي',explanation:'بحال إلا signifie « comme si ». Il décrit une impression qui ne correspond pas nécessairement à la réalité.'},
     {title:'Recommander une abstention avec الأحسن ما…ش',example:'الأحسن ما نشاركوهش',explanation:'الأحسن signifie « il vaut mieux ». Suivi de ما…ش, il permet de recommander de ne pas faire quelque chose.'},
     {title:'Réfuter une équivalence avec ما كتعنيش',example:'السرعة ما كتعنيش ننشرو أي حاجة',explanation:'ما كتعنيش signifie « ne signifie pas ». Cette structure sert à réfuter une conclusion trop rapide.'},
     {title:'Exprimer une alternative avec بلاصت ما',example:'بلاصت ما نعقدو الوضع',explanation:'بلاصت ما signifie « au lieu de ». Il introduit une action que l’on préfère éviter ou remplacer.'}
    ],
    vocabulary:[
     {term:'إِشَاعَة',latin:'isha3a',meaning:'une rumeur',kind:'Nom féminin'},
     {term:'مَصْدَر',latin:'maṣdar',meaning:'une source',kind:'Nom masculin'},
     {term:'بَيَان',latin:'bayan',meaning:'un communiqué, une déclaration',kind:'Nom masculin'},
     {term:'الجِهَة المَسْؤُولَة',latin:'l-jiha l-mas2ula',meaning:'l’organisme responsable',kind:'Groupe nominal féminin'},
     {term:'مَعْلُومَة',latin:'ma3luma',meaning:'une information',kind:'Nom féminin'},
     {term:'مَوْثُوق',latin:'mawthuq',meaning:'fiable, digne de confiance',kind:'Adjectif masculin'},
     {term:'التَّفَاعُل',latin:'t-tafa3ul',meaning:'la réaction, l’interaction',kind:'Nom masculin'},
     {term:'يْأَكَّد',latin:'y2ekked',meaning:'confirmer',kind:'Verbe',forms:'Présent : كيأكّد · Passé : أكّد · Futur : غادي يأكّد'},
     {term:'يْتَأَكَّد',latin:'yte2ekked',meaning:'vérifier, s’assurer',kind:'Verbe',forms:'Présent : كيتأكّد · Passé : تأكّد · Futur : غادي يتأكّد'},
     {term:'يْعَقَّد',latin:'y3eqed',meaning:'compliquer',kind:'Verbe',forms:'Présent : كيعقّد · Passé : عقّد · Futur : غادي يعقّد'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « comme si » ?',options:['بحال إلا','بلاصت ما','بالضبط'],accepted:['بحال إلا'],explanation:'بحال إلا sert à exprimer une apparence ou une comparaison hypothétique.'},
     {type:'text',question:'Complétez : « On dit que la route va être fermée. »',prompt:'كيقولوا ___ غادي يتسد الطريق.',accepted:['بلي'],solution:'بلي',explanation:'كيقولوا بلي introduit une information rapportée.'},
     {type:'text',question:'Traduisez : « mieux vaut ne pas le partager »',prompt:'الأحسن ما ___',accepted:['نشاركوهش'],solution:'نشاركوهش',explanation:'الأحسن ما…ش exprime une recommandation négative.'},
     {type:'text',question:'Complétez : « au lieu de compliquer la situation »',prompt:'___ ما نعقدو الوضع',accepted:['بلاصت'],solution:'بلاصت',explanation:'بلاصت ما signifie « au lieu de ».'}
    ]
   },
  },
  C1: {
   1: {
    title:'Négocier une rémunération plus juste pour les producteurs',
    setting:'Lors d’une réunion d’une coopérative agricole dans le Souss',
    dialogue:[
     {speaker:'Le producteur',original:'وَاخَّا المُنْتُوجْ دْيَالْنَا كَيْتْبَاعْ بِثْمَنْ غَالِي فْالمَدِينَة، حْنَا مَا كَيْوْصَلْنَا غِيرْ لْجُزْءْ صْغِيرْ مِنْ دَاكْ المَبْلَغْ.',latin:'Wakha l-montoj dyalna kaytba3 b-tmen ghali f-l-mdina, ḥna ma kaywṣelna ghir l-juz2 sghir men dak l-mablagh.',fr:'Même si nos produits se vendent cher en ville, nous ne touchons qu’une petite partie de cette somme.'},
     {speaker:'La présidente',original:'المُشْكِلْ مَا شِي فِي الثَّمَنْ بْحَالُو، وَلَكِنْ فِي السِّلْسِلَة اللِّي كَاتْجْمَعْ بَيْنَ الفَلَّاحْ وَالمُسْتَهْلِكْ.',latin:'L-moshkil mashi f-t-tmen bḥalu, walakin f-s-selsela lli katjme3 bin l-fellaḥ w l-mostehlik.',fr:'Le problème ne tient pas au prix en lui-même, mais à toute la chaîne qui relie le producteur au consommateur.'},
     {speaker:'Le producteur',original:'إِيوَا، إِلَا بْقِينَا كَنْبِيعُو لِلْوُسَطَاءْ، غَادِي يْبْقَى نَفْسْ الخَلَلْ كَيْتْعَاوْدْ كُلّ عَامْ.',latin:'Iwa, ila bqina kanbi3u l-l-wosṭa2, ghadi ybqa nefs l-khlal kayt3awed kull 3am.',fr:'Alors, si nous continuons à vendre aux intermédiaires, le même déséquilibre se reproduira chaque année.'},
     {speaker:'La présidente',original:'مَا دَامْ عَنْدْنَا تْعَاوُنِيَّة، نْقَدْرُو نْفَاوْضُو بِاسْمْ الجْمِيعْ، وَلَكِنْ خَاصْنَا نْضْمَنُو الجَوْدَة وَالاسْتِمْرَارِيَّة.',latin:'Ma dam 3andna t3awoniya, nqedru nfawḍu b-ssem l-jmi3, walakin khassna nḍemnu l-jawda w l-istimrariya.',fr:'Puisque nous avons une coopérative, nous pouvons négocier au nom de tous, mais nous devons garantir la qualité et la régularité.'},
     {speaker:'Le producteur',original:'وَشْ مَعْنَاهَا نْسْتَثْمْرُو فْالتَّخْزِينْ وَالنَّقْلْ؟ حِيتْ هَادْشِي غَادِي يْزِيدْ عَلِينَا المَصَارِيفْ.',latin:'Wash m3naha nstethmru f-t-takhzin w n-naql? Ḥit hadshi ghadi yzid 3lina l-maṣarif.',fr:'Cela veut-il dire investir dans le stockage et le transport ? Car cela augmentera nos dépenses.'},
     {speaker:'La présidente',original:'صَحِيحْ، وَلَكِنْ مَا شِي ضَرُورِي نْبْدَاوْ بِكُلّشِي دْفْعَة وَاحْدَة؛ نْقَدْرُو نْجَرَّبُو فْمَوْسِمْ وَاحْدْ.',latin:'Ṣaḥiḥ, walakin mashi ḍruri nbdaw b-kullshi def3a waḥda; nqedru njerrbu f-mawsim waḥed.',fr:'C’est vrai, mais nous ne sommes pas obligés de tout lancer d’un seul coup ; nous pouvons faire un essai sur une saison.'},
     {speaker:'Le producteur',original:'إِلَا عْطَى هَادْ التَّجْرِيبْ نَتِيجَة مْقْبُولَة، كِيفَاشْ غَادِي نْقَسْمُو المَدَاخِيلْ وَالمَسْؤُولِيَّاتْ؟',latin:'Ila 3ṭa had t-tjrib natija mqbula, kifash ghadi nqesmu l-madakhil w l-mas2uliyat?',fr:'Si cette expérimentation donne un résultat satisfaisant, comment répartirons-nous les recettes et les responsabilités ?'},
     {speaker:'La présidente',original:'نْحَطُّو مِعْيَارْ وَاضِحْ قْبَلْ مَا نْبْدَاوْ، وَكُلّ وَاحْدْ يْعْرَفْ شْنُو عَلِيهْ وَشْنُو لِيهْ.',latin:'Nḥeṭṭu mi3yar waḍeḥ qbel ma nbdaw, w kull waḥed y3ref shnu 3lih w shnu lih.',fr:'Nous fixerons des critères clairs avant de commencer, afin que chacun sache ce qui lui incombe et ce à quoi il a droit.'},
     {speaker:'Le producteur',original:'بْغِيتْ غِيرْ نْتَأَكْدُو بْلِي القَرَارْ مَا غَادِيشْ يْتَّاخْدْ بْلا مَا نْسْمَعُو لْكُلّ المُنْخَرِطِينْ.',latin:'Bghit ghir nt2ekkdu belli l-qrar ma ghadi-sh yttakhḍ bla ma nsme3u l-kull l-monkhariṭin.',fr:'Je veux simplement m’assurer que la décision ne sera pas prise sans avoir entendu tous les adhérents.'},
     {speaker:'La présidente',original:'مْتَّافْقَة مْعَاكْ؛ غَادِي نْدِيرُو جَمْعْ عَامّ، وَنْصَوّْتُو عَلَى تْجْرِيبْ مَحْدُودْ قْبَلْ مَا نْوَسَّعُوهْ.',latin:'Mttafqa m3ak; ghadi ndiru jme3 3am, w nṣewwtu 3la tjrib maḥdud qbel ma nwess3uh.',fr:'Je suis d’accord avec vous : nous organiserons une assemblée générale et voterons sur un essai limité avant de l’étendre.'}
    ],
    grammar:[
     {title:'Nuancer une concession avec واخّا…',example:'واخّا المنتوج كيتباع بثمن غالي، حنا ما كيوصلناش الربح',explanation:'واخّا introduit une concession proche de « même si ». La phrase principale présente ensuite le contraste ou la limite.'},
     {title:'Exprimer une cause déjà admise avec ما دام',example:'ما دام عندنا تعاونية، نقدروا نفاوضو',explanation:'ما دام signifie « puisque / du moment que ». On l’emploie pour présenter un fait comme acquis avant d’en tirer une conséquence.'},
     {title:'Présenter une alternative progressive avec ماشي ضروري…',example:'ماشي ضروري نبداو بكلشي دفعة وحدة',explanation:'ماشي ضروري signifie « il n’est pas nécessaire de ». Cette tournure permet de contester une obligation supposée et de proposer une approche graduelle.'},
     {title:'Exprimer une condition préalable avec قبل ما',example:'قبل ما نبداو، نحطّو معيار واضح',explanation:'قبل ما signifie « avant de / avant que ». Il introduit l’action qui doit précéder une autre ; le verbe qui suit reste à la forme non accomplie.'},
     {title:'Construire une répartition avec شنو عليه وشنو ليه',example:'كل واحد يعرف شنو عليه وشنو ليه',explanation:'Cette paire distingue les obligations de chacun (شنو عليه) et ses droits ou bénéfices (شنو ليه). Elle est utile dans les discussions collectives et professionnelles.'}
    ],
    vocabulary:[
     {term:'السِّلْسِلَة',latin:'s-selsela',meaning:'la chaîne, la filière',kind:'Nom féminin'},
     {term:'الوُسَطَاء',latin:'l-wosṭa2',meaning:'les intermédiaires',kind:'Nom masculin pluriel'},
     {term:'التَّخْزِين',latin:'t-takhzin',meaning:'le stockage',kind:'Nom masculin'},
     {term:'المَصَارِيف',latin:'l-maṣarif',meaning:'les dépenses, les frais',kind:'Nom féminin pluriel'},
     {term:'المَدَاخِيل',latin:'l-madakhil',meaning:'les recettes, les revenus',kind:'Nom masculin pluriel'},
     {term:'المَسْؤُولِيَّة',latin:'l-mas2uliya',meaning:'la responsabilité',kind:'Nom féminin'},
     {term:'مِعْيَار',latin:'mi3yar',meaning:'un critère',kind:'Nom masculin'},
     {term:'يْفَاوْض',latin:'yfawḍ',meaning:'négocier',kind:'Verbe',forms:'Présent : كيفاوض · Passé : فاوض · Futur : غادي يفاوض'},
     {term:'يْسْتَثْمَر',latin:'ystethmer',meaning:'investir',kind:'Verbe',forms:'Présent : كيستثمر · Passé : استثمر · Futur : غادي يستثمر'},
     {term:'يْوَسَّع',latin:'ywessa3',meaning:'élargir, étendre',kind:'Verbe',forms:'Présent : كيوسّع · Passé : وسّع · Futur : غادي يوسّع'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « puisque / du moment que » ?',options:['ما دام','بلا ما','من بعد'],accepted:['ما دام'],explanation:'ما دام introduit une cause considérée comme acquise.'},
     {type:'text',question:'Complétez : « avant de commencer ».',prompt:'___ ما نبداو',accepted:['قبل'],solution:'قبل',explanation:'قبل ما signifie « avant de ».'},
     {type:'text',question:'Traduisez « les intermédiaires ».',prompt:'Écrivez en arabe.',accepted:['الوسطاء'],solution:'الوسطاء',explanation:'الوسطاء est le pluriel de وسيط.'},
     {type:'text',question:'Complétez : « chacun sait ce qui lui incombe ».',prompt:'كل واحد يعرف شنو ___',accepted:['عليه'],solution:'عليه',explanation:'شنو عليه désigne ce qui relève de ses obligations.'}
    ]
   },
   2: {
    title:'Choisir entre rester au pays et travailler à distance',
    setting:'Dans un espace de coworking à Agadir',
    dialogue:[
     {speaker:'La développeuse',original:'مِنْ نَاحِيَة، الخِدْمَة عَنْ بُعْدْ عْطَاتْنِي الحُرِّيَّة نْعِيشْ فِينْ مَا بْغِيتْ، وَلَكِنْ مَا كَانْتْشْ سَاهْلَة كِيمَا كَنْتْ مُتْصَوَّرَة.',latin:'Men naḥiya, l-khedma 3en b3d 3ṭatni l-ḥorriya n3ish fin ma bghit, walakin ma kantsh sahla kima kont metṣewwra.',fr:'D’un côté, le télétravail m’a donné la liberté de vivre où je le souhaite ; mais cela n’a pas été aussi simple que je l’imaginais.'},
     {speaker:'Son ami',original:'عْلَاشْ؟ وَاشْ المَشْكِلْ فِي التَّنْظِيمْ وَلَّا فِي العَلَاقَة مْعَ الفَرِيقْ؟',latin:'3lash? Wash l-moshkil f-t-tanẓim wlla f-l-3alaqa m3a l-friq?',fr:'Pourquoi ? Le problème vient-il de l’organisation ou de la relation avec l’équipe ?'},
     {speaker:'La développeuse',original:'بْجُوجْ، حِيتْ كَيْوَلِّي صْعِيبْ تْفْصَلْ بَيْنْ وَقْتْ الخِدْمَة وَوَقْتْ الرَّاحَة، خُصُوصًا مْلِّي كَيْخْتَالْفُو التَّوَاقِيتْ.',latin:'B-juj, ḥit kaywlli ṣ3ib tfṣel bin waqt l-khedma w waqt r-raḥa, khuṣusan mlli kaykhtalfu t-tawaqit.',fr:'Les deux, car il devient difficile de séparer le temps de travail et celui du repos, surtout lorsque les horaires ne coïncident pas.'},
     {speaker:'Son ami',original:'مَا دَامْ هَادْ النِّظَامْ غَادِي يْبْقَى، خَاصَّكُمْ تْتَّافْقُو عَلَى سَاعَاتْ كَيْكُونْ فِيهَا الجَمِيعْ مُتَاحْ.',latin:'Ma dam had n-niẓam ghadi ybqa, khasskom ttafequ 3la sa3at kaykun fiha l-jmi3 motaḥ.',fr:'Puisque ce fonctionnement va durer, vous devriez convenir de plages horaires pendant lesquelles tout le monde est disponible.'},
     {speaker:'La développeuse',original:'جَرَّبْنَا هَادْشِي، وَلَكِنْ كَيْبْقَى دَايْمًا شِي وَاحْدْ كَيْرُدّ عَلَى الرَّسَائِلْ حَتَّى فْاللِّيلْ.',latin:'Jerrbna hadshi, walakin kaybqa dayman shi waḥed kayredd 3la r-rasa2il ḥtta f-l-lil.',fr:'Nous avons essayé, mais il y a toujours quelqu’un qui répond aux messages jusque tard dans la nuit.'},
     {speaker:'Son ami',original:'هْنَا كَايْبَانْ بْلِي المُشْكِلْ مَا شِي فِي التِّقْنِيَّة، بَلْ فِي التَّوَقُّعَاتْ اللِّي مَا مْتَّافْقِينْشْ عَلِيهَا.',latin:'Hna kayban belli l-moshkil mashi f-t-tiqniya, bel f-t-tawaqqo3at lli ma mttafeqinsh 3liha.',fr:'On voit ici que le problème ne vient pas de la technologie, mais des attentes sur lesquelles vous ne vous êtes pas mis d’accord.'},
     {speaker:'La développeuse',original:'عَنْدَكْ الحَقّ؛ خَاصْنَا نْحَدُّو وَقْتْ الرَّدّ، وَنْوَضَّحُو بْلِي الرَّدّ الفَوْرِي مَا شِي مَطْلُوبْ فْكُلّ وَقْتْ.',latin:'3andek l-ḥaqq; khassna nḥeddu waqt r-radd, w nwḍḥu belli r-radd l-fawri mashi maṭlub f-kull waqt.',fr:'Tu as raison ; nous devons fixer des délais de réponse et préciser qu’une réponse immédiate n’est pas attendue à toute heure.'},
     {speaker:'Son ami',original:'وَزِيدْ عَلَى هَادْشِي، اللِّي خْتَارْ يْخْدَمْ مِنْ بْلَاصَة بْعِيدَة مَا خَاصُّوشْ يْبْقَى مَعْزُولْ عَلَى المُسْتَوَى المْهَنِي.',latin:'W zid 3la hadshi, lli khtar ykhdem men blasa b3ida ma khassush ybqa m3zul 3la l-mostawe l-mihani.',fr:'Et en plus, celui qui choisit de travailler depuis un endroit éloigné ne doit pas être isolé sur le plan professionnel.'},
     {speaker:'La développeuse',original:'بْالضَّبْطْ؛ التَّوَاصُلْ مَا كَيْتْقَاسْشْ بِعَدَدْ الرَّسَائِلْ، وَلَكِنْ بِوُضُوحْهَا وَبِالوَقْتْ المُنَاسِبْ.',latin:'B-ḍḍebṭ; t-twaṣol ma kaytqassh b-3dad r-rasa2il, walakin b-wuḍuḥha w b-l-waqt l-monaseb.',fr:'Exactement ; la qualité de la communication ne se mesure pas au nombre de messages, mais à leur clarté et au bon moment.'},
     {speaker:'Son ami',original:'إِلَا قْدَرْتِي تْفْرَضِي هَادْ الحُدُودْ بْوُضُوحْ، غَادِي تْسْتَافْدِي مِنْ الحُرِّيَّة دْيَالْ الخِدْمَة عَنْ بُعْدْ بْلَا مَا تْكُونْ عَلَى حْسَابْ رَاحْتَكْ.',latin:'Ila qderti tferḍi had l-ḥdud b-wuḍuḥ, ghadi tstafdi men l-ḥorriya dyal l-khedma 3en b3d bla ma tkun 3la ḥsab raḥtek.',fr:'Si tu arrives à poser clairement ces limites, tu profiteras de la liberté du télétravail sans la payer au prix de ton repos.'}
    ],
    grammar:[
     {title:'Opposer deux aspects avec من ناحية…',example:'من ناحية، عندي الحرية، ولكن الخدمة ماشي سهلة',explanation:'من ناحية introduit un premier angle d’analyse. Il peut être suivi de ومن ناحية أخرى pour développer le second.'},
     {title:'Exprimer une difficulté progressive avec كيولي',example:'كيولي صعيب تفصل بين الخدمة والراحة',explanation:'كيولي signifie « devient ». Il sert à décrire une évolution ou un changement d’état.'},
     {title:'Insister sur une cause persistante avec ما دام',example:'ما دام هاد النظام غادي يبقى',explanation:'La tournure présente une situation durable comme point de départ d’une recommandation ou d’une conclusion.'},
     {title:'Rectifier une interprétation avec ماشي… بل',example:'المشكل ماشي فالتقنية، بل فالتوقعات',explanation:'ماشي… بل oppose une explication à une autre : « ce n’est pas…, mais… ». C’est utile pour argumenter avec précision.'},
     {title:'Exprimer un désavantage avec على حساب',example:'بلا ما تكون على حساب راحتك',explanation:'على حساب signifie « au détriment de / aux dépens de ». La tournure indique qu’un avantage risque de se faire au prix du repos ou d’un autre élément important.'}
    ],
    vocabulary:[
     {term:'الخِدْمَة عَنْ بُعْدْ',latin:'l-khedma 3en b3d',meaning:'le télétravail',kind:'Groupe nominal'},
     {term:'التَّوَاقِيت',latin:'t-tawaqit',meaning:'les horaires',kind:'Nom masculin pluriel'},
     {term:'التَّوَقُّعَات',latin:'t-tawaqqo3at',meaning:'les attentes',kind:'Nom féminin pluriel'},
     {term:'التَّوَاصُل',latin:'t-twaṣol',meaning:'la communication',kind:'Nom masculin'},
     {term:'الحُدُود',latin:'l-ḥdud',meaning:'les limites',kind:'Nom masculin pluriel'},
     {term:'مَعْزُول',latin:'m3zul',meaning:'isolé',kind:'Adjectif masculin'},
     {term:'فَوْرِي',latin:'fawri',meaning:'immédiat',kind:'Adjectif masculin'},
     {term:'يْفْصَل',latin:'yfṣel',meaning:'séparer, distinguer',kind:'Verbe',forms:'Présent : كيفصل · Passé : فصل · Futur : غادي يفصل'},
     {term:'يْحَدّ',latin:'yḥedd',meaning:'délimiter, fixer une limite',kind:'Verbe',forms:'Présent : كيحدّ · Passé : حدّ · Futur : غادي يحدّ'},
     {term:'يْسْتَافْد',latin:'ystafed',meaning:'profiter de, bénéficier de',kind:'Verbe',forms:'Présent : كيستافد · Passé : استفاد · Futur : غادي يستافد'}
    ],
    exercises:[
     {type:'choice',question:'Quelle tournure oppose deux explications ?',options:['ماشي… بل','ما دام','قبل ما'],accepted:['ماشي… بل'],explanation:'ماشي… بل signifie « ce n’est pas…, mais… ».'},
     {type:'text',question:'Complétez : « les attentes ».',prompt:'___',accepted:['التوقعات'],solution:'التوقعات',explanation:'التوقعات désigne les attentes ou les anticipations.'},
     {type:'text',question:'Traduisez : « Il devient difficile de séparer les deux. »',prompt:'كيولي صعيب ___ بجوج',accepted:['تفصل'],solution:'تفصل',explanation:'تفصل signifie « séparer / distinguer ».'},
     {type:'text',question:'Complétez : « puisque ce système va durer ».',prompt:'___ هاد النظام غادي يبقى',accepted:['ما دام'],solution:'ما دام',explanation:'ما دام introduit la situation qui justifie la suite.'}
    ]
   },
   3: {
    title:'Contester une décision administrative sans rompre le dialogue',
    setting:'Dans une permanence associative à Casablanca',
    dialogue:[
     {speaker:'La responsable',original:'مَا عَنْدْنَاشْ اعْتِرَاضْ عَلَى تْنْظِيمْ المِلَفَّاتْ، وَلَكِنْ كَيْنْ شِي قَرَارَاتْ تْخْدَاتْ بْلَا مَا يْسْمَعُو لْلنَّاسْ المَعْنِيِّينْ.',latin:'Ma 3andnash i3tiraḍ 3la tanzim l-milaffat, walakin kayn shi qararat tkhdat bla ma ysm3u l-nas l-ma3niyyin.',fr:'Nous ne contestons pas le classement des dossiers, mais certaines décisions ont été prises sans que les personnes concernées soient entendues.'},
     {speaker:'Le médiateur',original:'فَاهْمْ المَلَاحَظَة دْيَالْكُمْ، وَلَكِنْ خَاصْنَا نْفَرْقُو بَيْنْ القَرَارْ فْحَدّ ذَاتُو وَالطَّرِيقَة اللِّي تْبَلَّغْ بِيهَا.',latin:'Fahm l-molaḥaḍa dyalkom, walakin khassna nferqu bin l-qrar f-ḥedd dato w ṭ-ṭriqa lli tblagh biha.',fr:'Je comprends votre remarque, mais il faut distinguer la décision elle-même de la manière dont elle a été communiquée.'},
     {speaker:'La responsable',original:'مَا دَامْ التَّأْثِيرْ غَادِي يْمَسّْ حَيَاة النَّاسْ، مَا كَافِيشْ نْعْلْنُو عَلَى القَرَارْ؛ خَاصْ حَتَّى نْشَرْحُو المُبَرِّرَاتْ.',latin:'Ma dam t-ta2thir ghadi ymess ḥyat n-nas, ma kafish n3elnu 3la l-qrar; khass ḥtta nshrḥu l-mobarrirat.',fr:'Puisque les conséquences toucheront la vie des gens, annoncer la décision ne suffit pas ; il faut aussi en expliquer les motifs.'},
     {speaker:'Le médiateur',original:'مْتَّافْقْ، وَمُمْكِنْ نْفْتَحُو بَابْ تَلَقِّي المَلَاحَظَاتْ فْأَجَلْ مَحْدُودْ، بَاشْ مَا يْبْقَاشْ النِّقَاشْ مْفْتُوحْ بْلَا نِهَايَة.',latin:'Mttafeq, w momkin nfteḥu bab telaqqi l-molaḥaḍat f-ajal maḥdud, bash ma ybqash n-niqash meftuḥ bla nihaya.',fr:'Je suis d’accord. Nous pouvons ouvrir une période limitée de recueil des observations, afin que le débat ne reste pas ouvert indéfiniment.'},
     {speaker:'La responsable',original:'المُهِمّْ هُوَ مَا يْتْفَهْمْشْ هَادْ الأَجَلْ بْحَالْ إِلَا كَانْ شَكْلِيّ، وَالقَرَارْ رَاهْ مْحْسُومْ مِنْ قْبَلْ.',latin:'L-mohimm huwa ma ytfhemsh had l-ajal bḥal ila kan shakli, w l-qrar rah mḥsum men qbel.',fr:'L’essentiel est que ce délai ne soit pas perçu comme une formalité, avec une décision déjà arrêtée à l’avance.'},
     {speaker:'Le médiateur',original:'عَنْدَكُمْ الحَقّْ تْطْلْبُو هَادْ الضَّمَانْ، وَنْقَدْرُو نْكْتْبُوهْ فْمَحْضَرْ الاجْتِمَاعْ.',latin:'3andkom l-ḥaqq tṭlbu had ḍ-ḍaman, w nqedru nktbuh f-maḥḍer l-ijtima3.',fr:'Vous êtes en droit de demander cette garantie, et nous pouvons l’inscrire dans le compte rendu de la réunion.'},
     {speaker:'La responsable',original:'إِلَا تْسَجَّلْ هَادْ الالتِزَامْ، غَادِي يْكُونْ عِنْدْنَا مَرْجِعْ نْرَجْعُو لِيهْ بَاشْ نْشُوفُو كِيفَاشْ تْطَبَّقْ.',latin:'Ila tsjjel had l-iltizam, ghadi ykun 3andna marji3 nrj3u lih bash nshufu kifash tṭebbeq.',fr:'Si cet engagement est consigné, nous aurons une base sur laquelle assurer le suivi.'},
     {speaker:'Le médiateur',original:'وَمِنْ جْهَتْنَا، غَادِي نْوَفْرُو جَوَابْ مُعَلَّلْ عَلَى كُلّ مُلَاحَظَة، مَا شِي غِيرْ قَبُولْ وَلَّا رَفْضْ.',latin:'W men jihtna, ghadi nwferu jawb m3allel 3la kull molaḥaḍa, mashi ghir qbul wlla refḍ.',fr:'De notre côté, nous fournirons une réponse motivée à chaque observation, et pas seulement une acceptation ou un refus.'},
     {speaker:'La responsable',original:'هَادْشِي غَادِي يْسَاعَدْ عَلَى بْنَاءْ الثِّقَة، حِيتْ النَّاسْ مَا كَيْطْلْبُوشْ دَايْمًا يْتْقْبَلْ رَأْيْهُمْ، وَلَكِنْ يْتْعَامَلْ مْعَاهْ بِجِدِّيَّة.',latin:'Hadshi ghadi ysa3ed 3la bna2 t-tiqa, ḥit n-nas ma kayṭlbush dayman yetqbel ra2yhom, walakin yet3amel m3ah b-jeddiya.',fr:'Cela contribuera à instaurer la confiance : les gens ne demandent pas toujours que leur avis soit retenu, mais qu’il soit pris au sérieux.'},
     {speaker:'Le médiateur',original:'إِيوَا نْبْدَاوْ بِهَادْ الصِّيَاغَة، وَإِلَا بَانْ شِي خَلَلْ فَالتَّطْبِيقْ نْرَاجْعُوهْ فْالوَقْتْ المُنَاسِبْ.',latin:'Iwa nbdaw b-had ṣṣiyagha, w ila ban shi khalal f-t-taṭbiq nraji3uh f-l-waqt l-monaseb.',fr:'Commençons avec cette formulation ; si un problème apparaît dans son application, nous la réexaminerons au moment opportun.'}
    ],
    grammar:[
     {title:'Exprimer une réserve avec ما عندناش اعتراض على… ولكن',example:'ما عندناش اعتراض على التنظيم، ولكن…',explanation:'Cette formule permet de marquer un accord partiel avant de présenter une objection précise.'},
     {title:'Dire « il ne suffit pas de… » avec ما كافيش',example:'ما كافيش نعلنو على القرار',explanation:'ما كافيش signifie « cela ne suffit pas ». Il est suivi de l’action jugée insuffisante.'},
     {title:'Éviter une interprétation avec ما يتفهمش بحال إلا',example:'ما يتفهمش بحال إلا القرار محسوم',explanation:'بحال إلا signifie « comme si ». Avec la négation, la formule sert à prévenir une interprétation indésirable.'},
     {title:'Exprimer un droit avec عندكم الحق',example:'عندكم الحق تطلبو هاد الضمان',explanation:'عندك الحق / عندكم الحق signifie « tu as / vous avez le droit de ». Le verbe qui suit exprime l’action autorisée ou légitime.'},
     {title:'Introduire une réponse justifiée avec معلّل',example:'جواب معلّل على كل ملاحظة',explanation:'معلّل signifie « motivé, justifié ». L’adjectif qualifie une réponse qui expose les raisons d’une décision.'}
    ],
    vocabulary:[
     {term:'اعْتِرَاض',latin:'i3tiraḍ',meaning:'objection, opposition',kind:'Nom masculin'},
     {term:'المُبَرِّرَات',latin:'l-mobarrirat',meaning:'les motifs, les justifications',kind:'Nom féminin pluriel'},
     {term:'أَجَل',latin:'ajal',meaning:'délai, échéance',kind:'Nom masculin'},
     {term:'شَكْلِيّ',latin:'shakli',meaning:'formel, de pure forme',kind:'Adjectif'},
     {term:'مَحْضَر',latin:'maḥḍer',meaning:'procès-verbal, compte rendu',kind:'Nom masculin'},
     {term:'الْتِزَام',latin:'iltizam',meaning:'engagement',kind:'Nom masculin'},
     {term:'مُعَلَّل',latin:'m3allel',meaning:'motivé, justifié',kind:'Adjectif'},
     {term:'يْسَجَّل',latin:'ysjjel',meaning:'être consigné, être enregistré',kind:'Verbe',forms:'Présent : كيتسجّل · Passé : تسجّل · Futur : غادي يتسجّل'},
     {term:'يْتَابَع',latin:'ytaba3',meaning:'faire l’objet d’un suivi',kind:'Verbe',forms:'Présent : كيتابع · Passé : تابع · Futur : غادي يتابع'},
     {term:'يْطَبَّق',latin:'yṭebbeq',meaning:'appliquer, mettre en œuvre',kind:'Verbe',forms:'Présent : كيطبّق · Passé : طبّق · Futur : غادي يطبّق'}
    ],
    exercises:[
     {type:'choice',question:'Quelle formule signifie « cela ne suffit pas » ?',options:['ما كافيش','عندكم الحق','من بعد'],accepted:['ما كافيش'],explanation:'ما كافيش exprime l’insuffisance.'},
     {type:'text',question:'Complétez : « un délai limité ».',prompt:'أجل ___',accepted:['محدود'],solution:'محدود',explanation:'محدود signifie « limité ».'},
     {type:'text',question:'Traduisez « compte rendu de réunion ».',prompt:'محضر ___',accepted:['الاجتماع'],solution:'الاجتماع',explanation:'محضر الاجتماع désigne le procès-verbal de la réunion.'},
     {type:'text',question:'Complétez : « vous avez le droit de demander ».',prompt:'عندكم الحق ___',accepted:['تطلبو'],solution:'تطلبو',explanation:'عندكم الحق est suivi du verbe qui exprime le droit exercé.'}
    ]
   },
   4: {
    title:'Préserver les archives orales d’un quartier',
    setting:'Dans une association qui recueille les récits des anciens habitants',
    dialogue:[
     {speaker:'L’archiviste',original:'مَا بْغِينَاشْ نْجَمْعُو غِيرْ التَّصَاوَرْ وَالتَّسْجِيلَاتْ؛ بْغِينَا نْحَافْظُو حَتَّى عَلَى السِّيَاقْ اللِّي تْقَالَتْ فِيهْ هَادْ الحْكَايَاتْ.',latin:'Ma bghinash njem3u ghir t-tṣawer w t-tsjilat; bghina nḥafḍu ḥtta 3la s-siyaq lli tqalat fih had l-ḥkayat.',fr:'Nous ne voulons pas seulement collecter des photos et des enregistrements ; nous voulons aussi préserver le contexte dans lequel ces histoires ont été racontées.'},
     {speaker:'La bénévole',original:'مْعْنَاهَا خَاصْنَا نْكْتْبُو شْكُونْ كَيْهْضَرْ، وَفَاشْ، وَعْلَاشْ اخْتَارْ يْحْكِي هَادْ التَّجْرِبَة؟',latin:'M3naha khassna nktbu shkun kayhḍer, w fash, w 3lash khtar yḥki had t-tjriba?',fr:'Cela signifie qu’il faut noter qui parle, à quel moment et pourquoi cette personne a choisi de raconter cette expérience ?'},
     {speaker:'L’archiviste',original:'بْالضَّبْطْ، حِيتْ نَفْسْ الرِّوَايَة تْقْدَرْ تْتْفَهْمْ بْطَرِيقَة مُخْتَلِفَة حَسَبْ الظُّرُوفْ اللِّي تْرْوَاتْ فِيهَا.',latin:'B-ḍḍebṭ, ḥit nefs r-riwaya tqder ttfhem b-ṭriqa mkhtalfa ḥseb ḍ-ḍoruf lli trwat fiha.',fr:'Exactement, car un même récit peut être compris différemment selon les circonstances dans lesquelles il a été rapporté.'},
     {speaker:'La bénévole',original:'وَإِلَا كَانْتْ فِيهْ مَعْلُومَاتْ شَخْصِيَّة، وَاشْ نْقَدْرُو نْنْشْرُوهْ كَامْلْ؟',latin:'W ila kant fih ma3lumat shakhsiyya, wash nqedru nnshruwh kamel?',fr:'Et s’il contient des informations personnelles, pouvons-nous le publier dans son intégralité ?'},
     {speaker:'L’archiviste',original:'مَا شِي بِالضَّرُورَة؛ خَاصْنَا نْطْلْبُو المُوَافَقَة، وَنْحْيِيدُو أَيّ تَفَاصِيلْ تْقْدَرْ تْكْشَفْ هُوِيَّة شِي وَاحْدْ.',latin:'Mashi b-ḍḍarura; khassna nṭlbu l-mwafqa, w nḥiydu ayy tafasil tqder tkshf howiyyet shi waḥed.',fr:'Pas nécessairement : nous devons demander le consentement et retirer tout détail susceptible de révéler l’identité de quelqu’un.'},
     {speaker:'La bénévole',original:'وَكِيفَاشْ نْتْعَامْلُو مْعَ اخْتِلَافْ الرِّوَايَاتْ عَلَى نَفْسْ الحَدَثْ؟',latin:'W kifash nt3amlu m3a khtilaf r-riwayat 3la nefs l-ḥadath?',fr:'Et comment traiter les divergences entre les récits d’un même événement ?'},
     {speaker:'L’archiviste',original:'مَا خَاصَّنَاشْ نْفَرْضُو رِوَايَة وَاحْدَة بْحَالْ إِلَا كَانَتْ هِيَ الحَقِيقَة الوَحِيدَة؛ نْخَلِّيو كُلّ شَخْصْ يْعَبَّرْ عَلَى التَّجْرِبَة دْيَالُهْ.',latin:'Ma khassnash nferḍu riwaya waḥda bḥal ila kant hiya l-ḥqiqa l-waḥida; nkhlliw kull shakhṣ y3abber 3la t-tjriba dyalu.',fr:'Nous ne devons pas imposer un récit unique comme s’il s’agissait de la seule vérité ; laissons chacun exprimer sa propre expérience.'},
     {speaker:'La bénévole',original:'إِيوَا خَاصْنَا نْوَضَّحُو فَالأَرْشِيفْ بْلِي هَادْ الشَّهَادَاتْ ذَاكِرَة شَخْصِيَّة، مَا شِي تَارِيخْ رَسْمِيّ.',latin:'Iwa khassna nwḍḥu f-l-archive belli had sh-shahadat dakira shakhsiyya, mashi tarik rasmi.',fr:'Il faut donc préciser dans les archives que ces témoignages relèvent de la mémoire personnelle et non de l’histoire officielle.'},
     {speaker:'L’archiviste',original:'صَحِيحْ، وَنْذَكْرُو حَتَّى شْنُو مَا قْدَرْنَاشْ نْتَأَكْدُو مِنُّو، بَاشْ مَا نْعْطِيوشْ لِلْمَعْلُومَة قِيمَة أَكْثَرْ مِمَّا كَاتْسْتَاهَلْ.',latin:'Ṣaḥiḥ, w ndkru ḥtta shnu ma qdernash nt2ekkdu mno, bash ma n3ṭiush l-lma3luma qima akthar menma katstahal.',fr:'Exactement. Nous indiquerons aussi ce que nous n’avons pas pu vérifier, afin de ne pas accorder à une information plus de valeur qu’elle n’en mérite.'},
     {speaker:'La bénévole',original:'هَادْ المَنْهَجْ غَادِي يْخَلِّي الأَرْشِيفْ أَمِينْ، وَفْنَفْسْ الوَقْتْ يْحْتَرَمْ النَّاسْ اللِّي شَارْكُو فِيهْ.',latin:'Had l-manhaj ghadi ykhlli l-archive amin, w f-nefs l-waqt yḥtarem n-nas lli sharku fih.',fr:'Cette méthode rendra les archives fiables tout en respectant les personnes qui y ont contribué.'}
    ],
    grammar:[
     {title:'Exprimer une finalité avec ما بغيناش غير… بغينا حتى',example:'ما بغيناش غير نجمعو الصور، بغينا حتى نحافظو على السياق',explanation:'Cette construction dépasse la simple énumération : elle oppose un objectif minimal à un objectif plus complet.'},
     {title:'Introduire une hypothèse avec إلا كان',example:'إلا كانت فيه معلومات شخصية',explanation:'إلا كان / إلا كانت introduit une condition. L’accord du verbe كان se fait avec le sujet qui suit.'},
     {title:'Exprimer une possibilité avec تقدر',example:'تفاصيل تقدر تكشف الهوية',explanation:'تقدر signifie « peut / est susceptible de ». La tournure sert à évoquer une conséquence possible sans l’affirmer comme certaine.'},
     {title:'Éviter une fausse équivalence avec ماشي بحال إلا',example:'ماشي بحال إلا كانت هي الحقيقة الوحيدة',explanation:'بحال إلا signifie « comme si ». La négation permet de rejeter une comparaison ou une interprétation trompeuse.'},
     {title:'Préciser une limite épistémique avec ما قدرناش نتأكدو',example:'شنو ما قدرناش نتأكدو منو',explanation:'La construction signifie « ce que nous n’avons pas pu vérifier ». Elle permet de distinguer témoignage, interprétation et fait établi.'}
    ],
    vocabulary:[
     {term:'السِّيَاق',latin:'s-siyaq',meaning:'le contexte',kind:'Nom masculin'},
     {term:'التَّسْجِيلَات',latin:'t-tsjilat',meaning:'les enregistrements',kind:'Nom féminin pluriel'},
     {term:'المُوَافَقَة',latin:'l-mwafqa',meaning:'le consentement',kind:'Nom féminin'},
     {term:'الهُوِيَّة',latin:'l-howiyya',meaning:'l’identité',kind:'Nom féminin'},
     {term:'الشَّهَادَات',latin:'sh-shahadat',meaning:'les témoignages',kind:'Nom féminin pluriel'},
     {term:'ذَاكِرَة',latin:'dakra',meaning:'mémoire, souvenir',kind:'Nom féminin'},
     {term:'أَرْشِيف',latin:'archive',meaning:'archives',kind:'Nom masculin'},
     {term:'يْكْشَف',latin:'ykshf',meaning:'révéler, dévoiler',kind:'Verbe',forms:'Présent : كيكشف · Passé : كشف · Futur : غادي يكشف'},
     {term:'يْحْتَرَم',latin:'yḥtarem',meaning:'respecter',kind:'Verbe',forms:'Présent : كيحترم · Passé : احترم · Futur : غادي يحترم'},
     {term:'يْتَأَكْد',latin:'yt2ekked',meaning:'vérifier, s’assurer',kind:'Verbe',forms:'Présent : كيتأكد · Passé : تأكد · Futur : غادي يتأكد'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « pas nécessairement » ?',options:['ماشي بالضرورة','بلا ما','على حساب'],accepted:['ماشي بالضرورة'],explanation:'ماشي بالضرورة signifie « pas nécessairement ».'},
     {type:'text',question:'Complétez : « demander le consentement ».',prompt:'نطلبو ___',accepted:['الموافقة'],solution:'الموافقة',explanation:'الموافقة signifie « le consentement ».'},
     {type:'text',question:'Traduisez : « révéler l’identité ».',prompt:'يكشف ___',accepted:['الهوية'],solution:'الهوية',explanation:'يكشف الهوية signifie « révéler l’identité ».'},
     {type:'text',question:'Complétez : « ce que nous n’avons pas pu vérifier ».',prompt:'شنو ما قدرناش ___ منو',accepted:['نتأكدو'],solution:'نتأكدو',explanation:'نتأكدو من signifie « vérifier / s’assurer de ».'}
    ]
   },
   5: {
    title:'Repenser les déplacements quotidiens entre ville et périphérie',
    setting:'Lors d’un atelier citoyen sur les transports à la périphérie de Rabat',
    dialogue:[
     {speaker:'L’habitante',original:'المُشْكِلْ مَا بْقَاشْ غِيرْ فْعَدَدْ الطُّوبِيسَاتْ؛ حَتَّى فْالتَّنْسِيقْ بَيْنْ الخُطُوطْ وَالمَوَاعِيدْ.',latin:'L-moshkil ma bqash ghir f-3dad ṭ-ṭubisat; ḥtta f-t-tansiq bin l-khuṭuṭ w l-mawa3id.',fr:'Le problème ne se limite plus au nombre de bus ; il concerne aussi la coordination entre les lignes et les horaires.'},
     {speaker:'Le responsable',original:'صَحِيحْ، وَإِلَا مَا تْوَافْقَاتْشْ مَوَاعِيدْ الحَافِلَاتْ مَعَ القْطَارْ، المُسَافِرْ غَادِي يْضِيعْ عَلِيهْ الوَقْتْ فْالانْتِظَارْ.',latin:'Ṣaḥiḥ, w ila ma twafqatsh mawa3id l-ḥafilat m3a l-qṭar, l-mosafir ghadi yḍi3 3lih l-waqt f-l-intiḍar.',fr:'C’est vrai ; si les horaires des bus ne correspondent pas à ceux du train, le voyageur perdra du temps à attendre.'},
     {speaker:'L’habitante',original:'وَزِيدْ عَلَى هَادْشِي، كَايْنِينْ مَنَاطِقْ مَا كَيْوْصَلْهَاشْ النَّقْلْ غِيرْ فْوَقْتْ الذُّرْوَة، وَمْنْ بَعْدْ كَتْقَلّ الخِدْمَة.',latin:'W zid 3la hadshi, kaynin manatiq ma kaywṣelhash n-naql ghir f-waqt d-dorwa, w men ba3d katqell l-khedma.',fr:'En outre, certains quartiers ne sont desservis qu’aux heures de pointe, puis le service se raréfie.'},
     {speaker:'Le responsable',original:'إِلَا بْغِينَا نْشَجَّعُو النَّاسْ يْخَلِّيو الطُّومُوبِيلْ، خَاصْ البَدِيلْ يْكُونْ مَوْثُوقْ وَمَا يْفْرَضْشْ عَلِيهُمْ تْبْدِيلَاتْ كَثِيرَة.',latin:'Ila bghina nshj3u n-nas ykhelliw ṭ-ṭomobil, khass l-bdil ykun mawthuq w ma yferḍsh 3lihom tbḍilat ktira.',fr:'Si nous voulons encourager les gens à laisser leur voiture, l’alternative doit être fiable et ne pas leur imposer trop de correspondances.'},
     {speaker:'L’habitante',original:'مَا شِي مَعْقُولْ نْطْلْبُو مِنْ وَاحْدْ يْخْتَارْ النَّقْلْ العُمُومِي، وَمَا عَارْفْشْ شْحَالْ غَادِي يْتْسَنَّى.',latin:'Mashi ma3qul nṭlbu men waḥed ykhtar n-naql l-3omumi, w ma 3arefsh shḥal ghadi ytsenna.',fr:'Il n’est pas raisonnable de demander à quelqu’un de choisir les transports publics sans qu’il sache combien de temps il devra attendre.'},
     {speaker:'Le responsable',original:'عْنْدَكْ الحَقّ، وَخَاصْنَا نْعْتَامْدُو مَعْلُومَاتْ مُحَيَّنَة عَلَى التَّأَخُّرَاتْ وَالاكْتِظَاظْ.',latin:'3andek l-ḥaqq, w khassna n3tamdu ma3lumat mḥayyena 3la t-ta2akhkhorat w l-iktiḍaḍ.',fr:'Tu as raison ; nous devons nous appuyer sur des informations actualisées concernant les retards et l’affluence.'},
     {speaker:'L’habitante',original:'وَاشْ غَادِي تْكُونْ هَادْ المَعْلُومَاتْ مُتَاحَة حَتَّى لْلنَّاسْ اللِّي مَا كَيْسْتَعْمْلُوشْ التَّطْبِيقَاتْ؟',latin:'Wash ghadi tkun had l-ma3lumat motaḥa ḥtta n-nas lli ma kaysta3mlush t-taṭbiqat?',fr:'Ces informations seront-elles aussi accessibles aux personnes qui n’utilisent pas les applications ?'},
     {speaker:'Le responsable',original:'طَبْعًا، خَاصْنَا نْخَلِّيو حَتَّى الإِعْلَانَاتْ فَالمَحَطَّاتْ وَالرَّقْمْ الهَاتِفِيّ خْدَّامْ.',latin:'Ṭab3an, khassna nkhlliw ḥtta l-i3lanat f-l-maḥaṭṭat w r-raqm l-hatifi khddam.',fr:'Bien sûr. Nous devons maintenir les annonces dans les stations et une ligne téléphonique fonctionnelle.'},
     {speaker:'L’habitante',original:'إِلَا تْجْمَعَاتْ هَادْ المَعْطِيَاتْ، نْقَدْرُو نْقِيسُو وَاشْ التَّحْسِينْ وَصَلْ لْلْمَنَاطِقْ اللِّي كَانَتْ مْهْمَّلَة.',latin:'Ila tjm3at had l-ma3ṭiyat, nqedru nqisu wash t-taḥsin wṣel l-l-manatiq lli kant mhmmla.',fr:'Une fois ces données réunies, nous pourrons mesurer si les améliorations ont atteint les quartiers qui étaient négligés.'},
     {speaker:'Le responsable',original:'هَادَا هُوَ المَقْصُودْ؛ مَا شِي غِيرْ نْزِيدُو الخُطُوطْ، وَلَكِنْ نْخَلِّيو التَّنَقُّلْ أَسْهَلْ وَأَكْثَرْ عَدَالَة بَيْنْ المَنَاطِقْ.',latin:'Hada huwa l-maqṣud; mashi ghir nzidu l-khuṭuṭ, walakin nkhlliw t-tanaqqul ashal w akthar 3adala bin l-manatiq.',fr:'C’est bien l’objectif : il ne s’agit pas seulement d’ajouter des lignes, mais de rendre les déplacements plus simples et plus équitables entre les quartiers.'}
    ],
    grammar:[
     {title:'Élargir un problème avec ما بقاش غير…',example:'المشكل ما بقاش غير فعدد الطوبيسات',explanation:'ما بقاش غير signifie « ne se limite plus à ». La tournure sert à montrer qu’un problème a plusieurs dimensions.'},
     {title:'Exprimer une conséquence conditionnelle avec إلا ما…ش',example:'إلا ما توافقاتش المواعيد، المسافر غادي يضيع الوقت',explanation:'إلا ما…ش forme une condition négative : « si… ne… pas ». La conséquence est souvent introduite par غادي.'},
     {title:'Présenter une condition souhaitée avec إلا بغينا',example:'إلا بغينا نشجعو الناس',explanation:'إلا بغينا signifie « si nous voulons ». La forme بغينا exprime la première personne du pluriel au passé, employée ici dans une condition.'},
     {title:'Exprimer une obligation avec خاص',example:'خاص البديل يكون موثوق',explanation:'خاص suivi d’un sujet et d’un verbe exprime une exigence : « il faut que l’alternative soit fiable ». La forme varie selon le destinataire.'},
     {title:'Mesurer un résultat avec واش وصل',example:'نقيسو واش التحسين وصل للمناطق',explanation:'واش introduit ici une question indirecte : « mesurer si l’amélioration a atteint… ». La phrase n’attend pas une réponse immédiate de l’interlocuteur.'}
    ],
    vocabulary:[
     {term:'التَّنْسِيق',latin:'t-tansiq',meaning:'la coordination',kind:'Nom masculin'},
     {term:'الذُّرْوَة',latin:'d-dorwa',meaning:'l’heure de pointe',kind:'Nom féminin'},
     {term:'البَدِيل',latin:'l-bdil',meaning:'l’alternative',kind:'Nom masculin'},
     {term:'النَّقْل العُمُومِي',latin:'n-naql l-3omumi',meaning:'les transports publics',kind:'Groupe nominal'},
     {term:'التَّأَخُّرَات',latin:'t-ta2akhkhorat',meaning:'les retards',kind:'Nom masculin pluriel'},
     {term:'الاكْتِظَاظ',latin:'l-iktiḍaḍ',meaning:'l’affluence, la surcharge',kind:'Nom masculin'},
     {term:'مَعْلُومَات مُحَيَّنَة',latin:'ma3lumat mḥayyena',meaning:'des informations actualisées',kind:'Groupe nominal'},
     {term:'يْعْتَامْد',latin:'y3tam ed',meaning:'s’appuyer sur, se fonder sur',kind:'Verbe',forms:'Présent : كيعتمد · Passé : اعتمد · Futur : غادي يعتمد'},
     {term:'يْقِيس',latin:'yqis',meaning:'mesurer, évaluer',kind:'Verbe',forms:'Présent : كيقيس · Passé : قاس · Futur : غادي يقيس'},
     {term:'يْهَمَّل',latin:'yhammel',meaning:'négliger, laisser de côté',kind:'Verbe',forms:'Présent : كيهمّل · Passé : همّل · Futur : غادي يهمّل'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « ne se limite plus à » ?',options:['ما بقاش غير','ما دام','على حساب'],accepted:['ما بقاش غير'],explanation:'ما بقاش غير élargit le problème à d’autres dimensions.'},
     {type:'text',question:'Complétez : « les transports publics ».',prompt:'النقل ___',accepted:['العمومي'],solution:'العمومي',explanation:'النقل العمومي est l’expression courante pour les transports publics.'},
     {type:'text',question:'Traduisez : « les retards ».',prompt:'___',accepted:['التأخرات'],solution:'التأخرات',explanation:'التأخرات désigne les retards.'},
     {type:'text',question:'Complétez la condition négative : « si les horaires ne correspondent pas ».',prompt:'إلا ___ المواعيدش',accepted:['ما توافقات'],solution:'ما توافقاتش',explanation:'La négation conditionnelle se construit avec إلا ما…ش.'}
    ]
   }

  },
  C2: {
   1: {
    title:'Arbitrer les usages de l’eau à l’échelle d’un territoire',
    setting:'Une réunion entre élus, agriculteurs et habitants dans une commune du Souss',
    dialogue:[
     {speaker:'L’élue',original:'مَا بْقَاشْ مَعْقُولْ نْبْقَاوْ نْدَبْرُو المَا غِيرْ مِنْ عَامْ لْعَامْ؛ خَاصْنَا تْصَوُّرْ بْعِيدْ يْحْسَبْ حْتَّى لِلتَّغَيُّرَاتْ اللِّي مَا بَانَاشْ نْتَايْجْهَا دَابَا.',latin:'Ma bqash ma3qul nbqaw ndabbru l-ma ghir men 3am l-3am; khassna tṣewwer b3id yḥseb ḥtta t-tghayyurat lli ma banash ntayejha daba.',fr:'On ne peut plus gérer l’eau uniquement d’une année sur l’autre ; il nous faut une vision à long terme qui tienne compte des changements dont les effets ne sont pas encore visibles.'},
     {speaker:'L’agricultrice',original:'مْتَّافْقَة مْعَاكْ فْالمَبْدَأْ، وَلَكِنْ مَا خَاصَّنَاشْ نْخَلِّيو هَادْ التَّخْطِيطْ يْوَلِّي سَبَبْ بَاشْ نْفْرْضُو قْيُودْ جْدَادْ عَلَى الصَّغَارْ قْبْلْ مَا نْمَسُّو الكْبَارْ.',latin:'Mttafqa m3ak f-l-mabda2, walakin ma khassnash nkhlliw had t-takhṭiṭ ywlli sabab bash nferḍu quyud jdad 3la ṣ-ṣghar qbel ma nmsu l-kbar.',fr:'Je suis d’accord sur le principe, mais il ne faudrait pas que cette planification serve à imposer de nouvelles restrictions aux petits avant de toucher aux gros consommateurs.'},
     {speaker:'Le technicien',original:'إِلَا بْغِينَا القَرَارْ يْكُونْ قَابِلْ لِلتَّطْبِيقْ، خَاصْنَا نْبْدَاوْ بِمَعْطِيَاتْ مَوْثُوقَة، مَا شِي غِيرْ بِالتَّقْدِيرَاتْ اللِّي كَاتْدُورْ بَيْنَ النَّاسْ.',latin:'Ila bghina l-qrar ykun qabel lit-taṭbiq, khassna nbdaw b-ma3ṭiyat mawth uqa, mashi ghir b-t-taqdirat lli katdur bin n-nas.',fr:'Si nous voulons une décision applicable, il faut partir de données fiables, et pas seulement d’estimations qui circulent.'},
     {speaker:'L’élue',original:'مَا عَنْدِيشْ مَانْعْ نْنْشْرُو الأَرْقَامْ، بْشَرْطْ نْشْرْحُو كِيفَاشْ تْجْمَعَاتْ وَشْنُو الحُدُودْ دْيَالْهَا، بَاشْ مَا يْتْفَهْمُوشْ خَارْجْ السِّيَاقْ.',latin:'Ma 3andish man3 nnshru l-arqam, b-sharṭ nshrḥu kifash tjm3at w shnu l-ḥdud dyalha, bash ma ytfhmush kharj s-siyaq.',fr:'Je n’ai aucune objection à publier les chiffres, à condition d’expliquer comment ils ont été recueillis et quelles sont leurs limites, pour éviter qu’ils soient interprétés hors contexte.'},
     {speaker:'L’agricultrice',original:'وَحْتَّى إِلَا كَانَتْ المَعْطِيَاتْ صَحِيحَة، مَا كَاتْكْفِيشْ بْوَحْدْهَا؛ خَاصْ اللِّي غَادِي يْتْضَرَّرْ يْشَارْكْ فْتْحْدِيدْ الحَلّ.',latin:'W ḥtta ila kanat l-ma3ṭiyat ṣḥiḥa, ma katkfish b-waḥdha; khass lli ghadi ytḍerrer ysharek f-tḥdid l-ḥell.',fr:'Même si les données sont exactes, elles ne suffisent pas à elles seules ; ceux qui subiront les conséquences doivent participer à la définition de la solution.'},
     {speaker:'Le technicien',original:'هَادْشِي مَعْقُولْ، وَنْقَدْرُو نْقْتَرْحُو تْجْرِبَة مَحْدُودَة، نْقِيسُو النَّتَايْجْ دْيَالْهَا، وَنْعَاوْدُو نْرَاجْعُو القَرَارْ إِلَا بَانْ بْلِي مَا كَيْخْدَمْشْ.',latin:'Hadshi ma3qul, w nqedru nqterḥu tjriba maḥduda, nqisu n-ntayej dyalha, w n3awdu nraja3u l-qrar ila ban belli ma kaykhdemsh.',fr:'C’est raisonnable : nous pouvons proposer une expérimentation limitée, en mesurer les résultats et réexaminer la décision si elle ne fonctionne pas.'},
     {speaker:'L’élue',original:'المُهِمّْ هُوَ مَا نْخَلِّيوشْ المُرَاجَعَة غِيرْ وَعْدْ؛ نْحَدْدُو مِنْ دَابَا شْكُونْ غَادِي يْقَيَّمْ، وَفَاشْ، وَعْلَى أَيّ أَسَاسْ.',latin:'L-muhimm huwa ma nkhlliwsh l-muraja3a ghir wa3d; nḥeddu men daba shkun ghadi yqeyyem, w fash, w 3la ayy asas.',fr:'L’essentiel est de ne pas laisser la révision au stade de la promesse : définissons dès maintenant qui évaluera, quand et selon quels critères.'},
     {speaker:'L’agricultrice',original:'إِلَا كَانْ هَادْشِي مَكْتُوبْ وَمْتَّافْقِينْ عَلِيهْ، نْقَدْرُو نْدْخْلُو فْالتَّجْرِبَة وَحْنَا عَارْفِينْ بْلِي عَنْدْنَا كَلْمَة فِيهَا.',latin:'Ila kan hadshi mektub w mttafqin 3lih, nqedru ndkhlu f-t-tjriba w ḥna 3arfin belli 3andna kelma fiha.',fr:'Si tout cela est écrit et accepté, nous pouvons participer à l’expérimentation en sachant que notre voix comptera.'},
     {speaker:'Le technicien',original:'إِيوَا نْدِيرُو مَحْضَرْ فِيهْ المَبَادِئْ، وَالمَعْطِيَاتْ، وَمَرَاحِلْ التَّجْرِبَة، وَكِيفَاشْ غَادِي نْحَاسْبُو عَلَى النَّتِيجَة.',latin:'Iwa ndiru maḥḍer fih l-mabadi2, w l-ma3ṭiyat, w maraḥel t-tjriba, w kifash ghadi nḥasbu 3la n-ntija.',fr:'Alors, rédigeons un procès-verbal qui précise les principes, les données, les étapes de l’expérimentation et la manière dont nous en évaluerons le résultat.'},
     {speaker:'L’élue',original:'مَا غَادِيشْ نْخْرْجُو مِنْ هَادْ اللِّقَاءْ بْحَلّْ نْهَائِي، وَلَكِنْ غَادِي نْخْرْجُو بِطَرِيقَة وَاضْحَة بَاشْ نْوْصْلُو لِيهْ بْعَدْلْ.',latin:'Ma ghadi-sh nkh rju men had l-liqa2 b-ḥell nihayi, walakin ghadi nkh rju b-ṭariqa waḍḥa bash nwṣlu lih b-3adl.',fr:'Nous ne repartirons pas avec une solution définitive, mais avec une méthode claire pour parvenir à une décision équitable.'}
    ],
    grammar:[
     {title:'Nuancer une obligation avec ما خاصّناش نخلّيو…',example:'ما خاصّناش نخلّيو التخطيط يولي سبب باش نفرضو قيود',explanation:'ما خاصّناش exprime une mise en garde (« il ne faudrait pas »). La proposition qui suit précise le risque à éviter.'},
     {title:'Mettre une condition à une acceptation avec بشرط',example:'ما عنديش مانع، بشرط نشرحو الحدود',explanation:'بشرط introduit une condition explicite, souvent après une concession ou un accord de principe.'},
     {title:'Distinguer concession et insuffisance avec حتى إلا… ما كافيش',example:'حتى إلا كانت المعطيات صحيحة، ما كاتكفيش',explanation:'La concession reconnaît la validité d’un fait sans accepter qu’il règle toute la question.'},
     {title:'Exprimer une hypothèse de révision avec إلا بان بلي',example:'نعاودو نراجعو القرار إلا بان بلي ما كيخدمش',explanation:'إلا بان بلي signifie « s’il apparaît que ». La tournure convient à une décision fondée sur une évaluation ultérieure.'},
     {title:'Employer فاش pour préciser le moment',example:'نحددو فاش غادي نقيمو',explanation:'فاش signifie ici « quand / à quel moment ». Il introduit une question indirecte intégrée à la phrase.'}
    ],
    vocabulary:[
     {term:'التَّخْطِيط',latin:'t-takhṭiṭ',meaning:'la planification',kind:'Nom masculin'},
     {term:'قْيُود',latin:'quyud',meaning:'des restrictions',kind:'Nom pluriel'},
     {term:'مَعْطِيَات',latin:'ma3ṭiyat',meaning:'des données',kind:'Nom pluriel'},
     {term:'مَوْثُوق',latin:'mawthuq',meaning:'fiable',kind:'Adjectif'},
     {term:'السِّيَاق',latin:'s-siyaq',meaning:'le contexte',kind:'Nom masculin'},
     {term:'يْتْضَرَّر',latin:'ytḍerrer',meaning:'subir un préjudice',kind:'Verbe'},
     {term:'تْجْرِبَة',latin:'tjriba',meaning:'une expérimentation',kind:'Nom féminin'},
     {term:'يْقَيَّم',latin:'yqeyyem',meaning:'évaluer',kind:'Verbe'},
     {term:'مَحْضَر',latin:'maḥḍer',meaning:'un procès-verbal',kind:'Nom masculin'},
     {term:'بْعَدْل',latin:'b-3adl',meaning:'équitablement',kind:'Adverbe'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression introduit une condition explicite ?',options:['بشرط','حتى إلا','من بعد'],accepted:['بشرط'],explanation:'بشرط signifie « à condition que ». '},
     {type:'text',question:'Complétez : « s’il apparaît que cela ne fonctionne pas ».',prompt:'إلا ___ بلي ما كيخدمش',accepted:['بان'],solution:'بان',explanation:'إلا بان بلي introduit une hypothèse constatée.'},
     {type:'text',question:'Traduisez « des données fiables ».',prompt:'Écrivez en arabe.',accepted:['معطيات موثوقة'],solution:'معطيات موثوقة',explanation:'معطيات = données ; موثوقة = fiables.'},
     {type:'text',question:'Complétez : « ceux qui subiront les conséquences ».',prompt:'اللّي غادي ___',accepted:['يتضرر'],solution:'يتضرر',explanation:'يتضرر signifie subir un préjudice.'}
    ]
   },
   2: {
    title:'Encadrer l’intelligence artificielle sans freiner les métiers',
    setting:'Un débat entre une responsable RH, un développeur et une représentante du personnel à Casablanca',
    dialogue:[
     {speaker:'La responsable RH',original:'مَا عَنْدْنَاشْ النِّيَّة نْعَوْضُو النَّاسْ بِالتَّطْبِيقَاتْ، وَلَكِنْ مَا نْقَدْرُوشْ نْتْجَاهْلُو التَّغْيِيرْ اللِّي وَاقْعْ فْالمِهْنَة.',latin:'Ma 3andnash n-niyya n3ewḍu n-nas b-t-taṭbiqat, walakin ma nqedrush ntjahlu t-tghyir lli waqe3 f-l-mihna.',fr:'Nous n’avons pas l’intention de remplacer les personnes par des applications, mais nous ne pouvons pas ignorer les changements qui touchent le métier.'},
     {speaker:'La représentante',original:'المُشْكِلْ مَا شِي فْالأَدَاة بْحَالْهَا؛ المُشْكِلْ فْشْكُونْ كَيْحَدَّدْ كِيفَاشْ تْسْتَعْمَلْ، وَشْكُونْ كَيْتْحَمَّلْ المَسْؤُولِيَّة إِلَا غْلَطَاتْ.',latin:'L-moshkil mashi f-l-ada bḥalha; l-moshkil f-shkun kayḥedded kifash tst3mel, w shkun kaytḥemmel l-mas2uliya ila ghleṭat.',fr:'Le problème n’est pas l’outil en lui-même ; c’est de savoir qui décide de son usage et qui assume la responsabilité s’il se trompe.'},
     {speaker:'Le développeur',original:'وَاخَّا النِّظَامْ كَيْعْطِي نَتَايْجْ سْرِيعَة، مَا كَيْفْهَمْشْ دَايْمًا السِّيَاقْ، وَمَا خَاصَّنَاشْ نْخَلِّيوهْ يْحْسَمْ فْقَرَارْ كَيْمَسّْ مْسْتَقْبَلْ شِي وَاحْدْ.',latin:'Wakha n-niẓam kay3ṭi ntayej sri3a, ma kayfhemsh dayman s-siyaq, w ma khassnash nkhlliwah yḥsem f-qrar kaymess mostaqbel shi waḥed.',fr:'Même si le système fournit des résultats rapides, il ne comprend pas toujours le contexte et ne devrait pas trancher une décision qui engage l’avenir de quelqu’un.'},
     {speaker:'La responsable RH',original:'مْتَّافْقَة، وَعْلَى هَادْشِي خَاصْ أَيّ قَرَارْ حَسَّاسْ يْدُوزْ مِنْ عَنْدْ إِنْسَانْ يْرَاجْعُهْ وَيْقَدْرْ يْرَفْضُهْ.',latin:'Mttafqa, w 3la hadshi khass ayy qrar ḥessas yduz men 3and insan yraja3u w yqder yrefḍu.',fr:'Je suis d’accord ; c’est pourquoi toute décision sensible doit être revue par une personne qui puisse aussi la refuser.'},
     {speaker:'La représentante',original:'وَخَاصْنَا حْتَّى نْعْرَفُو شْنُو كَيْتْجْمَعْ مِنْ مَعْلُومَاتْ، وَشْحَالْ كَاتْبْقَى مْحْفُوظَة، وَشْكُونْ عَنْدُهْ الحَقّ يْشُوفْهَا.',latin:'W khassna ḥtta n3rfu shnu kaytjm3 men ma3lumat, w shḥal katbqa mḥfuẓa, w shkun 3andu l-ḥeqq yshufha.',fr:'Nous devons aussi savoir quelles informations sont collectées, combien de temps elles sont conservées et qui a le droit de les consulter.'},
     {speaker:'Le développeur',original:'إِلَا مَا كَانُوشْ هَادْ القَوَاعِدْ وَاضْحِينْ، حْتَّى أَحْسَنْ نِظَامْ غَادِي يْزِيدْ يْعَقَّدْ المُشْكِلْ بْلَا مَا نْحَسُّو.',latin:'Ila ma kanush had l-qawa3id waḍḥin, ḥtta aḥsen niẓam ghadi yzid y3aqqed l-moshkil bla ma nḥessu.',fr:'Si ces règles ne sont pas claires, même le meilleur système risque d’aggraver le problème sans que nous nous en rendions compte.'},
     {speaker:'La responsable RH',original:'نْقْتَرْحُو تْجْرِبَة مْعَ فَرِيقْ صْغِيرْ، وَنْقِيسُو مَا تْبَدَّلْ فْالجَوْدَة وَفْوَقْتْ الخِدْمَة، مَا شِي غِيرْ فْعَدَدْ المَهَامّ اللِّي تْسَالَاوْ.',latin:'Nqterḥu tjriba m3a friq ṣghir, w nqisu ma tbeddel f-l-jawda w f-waqt l-khedma, mashi ghir f-3dad l-maham lli tsalaw.',fr:'Proposons un essai avec une petite équipe et mesurons les effets sur la qualité et le temps de travail, pas seulement le nombre de tâches terminées.'},
     {speaker:'La représentante',original:'إِلَا بَانْ بْلِي النَّاسْ وَلَّاوْ كَيْخْدْمُو كْتَرْ بِنَفْسْ الأَجْرْ، غَادِي نْكُونُو غِيرْ بَدَّلْنَا شَكْلْ الضَّغْطْ مَا شِي حَلِّينَا المُشْكِلْ.',latin:'Ila ban belli n-nas wllaw kaykhdmu kter b-nefs l-ajr, ghadi nkunu ghir beddelna shekl d-daghṭ mashi ḥellina l-moshkil.',fr:'Si les gens finissent par travailler davantage pour le même salaire, nous n’aurons fait que déplacer la pression au lieu de résoudre le problème.'},
     {speaker:'Le développeur',original:'وَإِلَا تْفَاقْنَا عَلَى مَعَايِيرْ مُسْبَقَة وَعْلَى حَقّْ النَّاسْ يْعْتَرْضُو، نْقَدْرُو نْجَرَّبُو بْمَسْؤُولِيَّة.',latin:'W ila tfaqna 3la ma3ayir mosbaqa w 3la ḥeqq n-nas y3terḍu, nqedru njerrbu b-mas2uliya.',fr:'Si nous nous accordons à l’avance sur des critères et sur le droit des personnes à contester, nous pouvons expérimenter de manière responsable.'},
     {speaker:'La représentante',original:'مْزْيَانْ، وَلَكِنْ خَاصْ هَادْ الحَقّْ يْبْقَى مَضْمُونْ حْتَّى مِنْ بَعْدْ مَا تْسَالِي التَّجْرِبَة، مَا شِي غِيرْ فْالوَرَقْ.',latin:'Mzyan, walakin khass had l-ḥeqq ybqa maḍmun ḥtta men ba3d ma tsali t-tjriba, mashi ghir f-l-wraq.',fr:'Très bien, mais ce droit doit rester garanti même après la fin de l’essai, et pas seulement sur le papier.'}
    ],
    grammar:[
     {title:'Opposer l’outil à son usage avec ماشي… بْحالْهَا',example:'المشكل ماشي فالأداة بحالها',explanation:'La tournure distingue l’objet ou l’outil de la manière dont il est utilisé.'},
     {title:'Exprimer une obligation de contrôle avec خاص… يدوز من عند',example:'خاص القرار يدوز من عند إنسان يراجعو',explanation:'يدوز من عند signifie ici passer par une personne ou une instance pour validation.'},
     {title:'Enchaîner des interrogatives indirectes avec شنو وشحال وشكون',example:'نعرفو شنو كيتجمع وشحال كيبقى محفوظ',explanation:'Les mots interrogatifs peuvent s’enchaîner dans une seule phrase pour détailler les informations à vérifier.'},
     {title:'Exprimer une conséquence non maîtrisée avec بلا ما',example:'يزيد يعقد المشكل بلا ما نحسو',explanation:'بلا ما signifie « sans que ». La tournure décrit un effet qui se produit sans être perçu.'},
     {title:'Distinguer indicateur et résultat avec ماشي غير',example:'ماشي غير فعدد المهام',explanation:'ماشي غير introduit une limite à un critère : il ne suffit pas de mesurer un seul indicateur.'}
    ],
    vocabulary:[
     {term:'أَدَاة',latin:'ada',meaning:'un outil',kind:'Nom féminin'},
     {term:'حَسَّاس',latin:'ḥessas',meaning:'sensible, délicat',kind:'Adjectif'},
     {term:'يْحْسَم',latin:'yḥsem',meaning:'trancher, décider',kind:'Verbe'},
     {term:'مَعْلُومَات',latin:'ma3lumat',meaning:'des informations',kind:'Nom pluriel'},
     {term:'مَحْفُوظ',latin:'mḥfuẓ',meaning:'conservé',kind:'Participe'},
     {term:'قَوَاعِد',latin:'qawa3id',meaning:'des règles',kind:'Nom pluriel'},
     {term:'الجَوْدَة',latin:'l-jawda',meaning:'la qualité',kind:'Nom féminin'},
     {term:'مَهَامّ',latin:'maham',meaning:'des tâches',kind:'Nom pluriel'},
     {term:'الأَجْر',latin:'l-ajr',meaning:'la rémunération',kind:'Nom masculin'},
     {term:'يْعْتَرْض',latin:'y3terḍ',meaning:'contester, s’opposer',kind:'Verbe'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « sans que nous nous en rendions compte » ?',options:['بلا ما نحسو','من عند إنسان','على الورق'],accepted:['بلا ما نحسو'],explanation:'بلا ما introduit ici une action non perçue.'},
     {type:'text',question:'Complétez : « une décision sensible ».',prompt:'قرار ___',accepted:['حساس'],solution:'حساس',explanation:'حساس signifie sensible ou délicat.'},
     {type:'text',question:'Traduisez « contester ».',prompt:'Écrivez le verbe en arabe.',accepted:['يعترض'],solution:'يعترض',explanation:'يعترض signifie contester ou s’opposer.'},
     {type:'text',question:'Complétez : « qui a le droit de les consulter ? »',prompt:'وشكون عندو الحق ___؟',accepted:['يشوفها'],solution:'يشوفها',explanation:'يشوفها signifie les voir ou les consulter dans ce contexte.'}
    ]
   },
   3: {
    title:'Faire vivre un patrimoine sans le transformer en décor',
    setting:'Une rencontre entre habitants, artisans et responsables culturels dans une médina',
    dialogue:[
     {speaker:'L’artisane',original:'مَا عَنْدِيشْ مَشْكِلْ مَعَ السِّيَاحَة، بْالعَكْسْ، وَلَكِنْ مَا بْغِيتْشْ الحُومَة تْوَلِّي غِيرْ وَاجْهَة كَيْتْفَرَّجُو فِيهَا النَّاسْ وَيْمْشِيو.',latin:'Ma 3andish moshkil m3a s-siyaḥa, b-l-3eks, walakin ma bghitsh l-ḥuma twlli ghir wajha kaytferreju fiha n-nas w ymshiw.',fr:'Je ne suis pas contre le tourisme, bien au contraire, mais je ne veux pas que le quartier devienne une simple façade que les visiteurs regardent avant de repartir.'},
     {speaker:'Le responsable culturel',original:'الفَرْقْ هُوَ بَيْنْ مَا نْوَرِّيو لِلنَّاسْ التُّرَاثْ دْيَالْنَا، وَبَيْنْ مَا نْحَوْلُوهْ لْفَرْجَة مْفْصُولَة عَلَى الحَيَاة اليَوْمِيَّة.',latin:'L-ferq huwa bin ma nwerriw l-n-nas t-turath dyalna, w bin ma nḥewwlu l-ferja mfṣula 3la l-ḥayat l-yawmiya.',fr:'Il y a une différence entre faire découvrir notre patrimoine et le transformer en spectacle coupé de la vie quotidienne.'},
     {speaker:'L’habitante',original:'وَاشْ غَادِي يْبْقَى لِينَا الحَقّْ نْسْتَعْمْلُو الفْضَاءَاتْ اللِّي وْلَّاوْ مَعْرُوفِينْ، وَلَّا غَادِي يْوَلِّيو مْحْجُوزِينْ لِلزُّوَّارْ؟',latin:'Wash ghadi ybqa lina l-ḥeqq nst3mlu l-fḍa2at lli wllaw ma3rufin, wlla ghadi ywlliw mḥjuzin l-z-zwwar?',fr:'Aurons-nous toujours le droit d’utiliser les espaces devenus célèbres, ou seront-ils réservés aux visiteurs ?'},
     {speaker:'L’artisane',original:'إِلَا تْبْنَاتْ البَرَامِجْ بْلَا مَا يْشَارْكُو السُّكَّانْ فْالقَرَارْ، غَادِي نْلْقَاوْ رَاسْنَا غْرَبَا فْبْلَاصْتْنَا.',latin:'Ila tbnat l-baramij bla ma ysharku s-sukkan f-l-qrar, ghadi nlqaw rasna ghraba f-blasstna.',fr:'Si les programmes sont conçus sans que les habitants participent aux décisions, nous finirons étrangers chez nous.'},
     {speaker:'Le responsable culturel',original:'مَا نْقَدْرُوشْ نْوَعْدُوكُمْ بْلِي كُلّشِي غَادِي يْبْقَى كِيمَا كَانْ، وَلَكِنْ نْقَدْرُو نْضْمَنُو بْلِي التَّغْيِيرْ مَا يْتْفَرَضْشْ عَلِيكُمْ مِنْ بَرَّا.',latin:'Ma nqedrush nw3dukum belli kullshi ghadi ybqa kima kan, walakin nqedru nḍemnu belli t-tghyir ma ytferḍsh 3likum men barra.',fr:'Nous ne pouvons pas vous promettre que tout restera comme avant, mais nous pouvons garantir que le changement ne vous sera pas imposé de l’extérieur.'},
     {speaker:'L’habitante',original:'وَخَاصْ حْتَّى المَدَاخِيلْ اللِّي كَاتْجِيبْهَا الزِّيَارَة تْبَانْ فْالحُومَة، مَا شِي غِيرْ فْالتَّقَارِيرْ دْيَالْ المُؤَسَّسَاتْ.',latin:'W khass ḥtta l-madakhil lli katjibha z-zyara tban f-l-ḥuma, mashi ghir f-t-taqarir dyal l-mo2assasat.',fr:'Il faut aussi que les revenus générés par les visites soient visibles dans le quartier, et pas seulement dans les rapports des institutions.'},
     {speaker:'L’artisane',original:'نْقَدْرُو نْحَدْدُو شْنُو اللِّي مَا يْتْبَاعْشْ، وَشْنُو اللِّي يْتْصَوَّرْ بِإِذْنْ، وَشْنُو اللِّي يْبْقَى خَاصّْ بْأَهْلْ الدَّارْ.',latin:'Nqedru nḥeddu shnu lli ma ytb a3sh, w shnu lli ytṣewwer b-idn, w shnu lli ybqa khaṣṣ b-ahl d-dar.',fr:'Nous pouvons définir ce qui ne doit pas être commercialisé, ce qui peut être photographié avec autorisation et ce qui doit rester privé.'},
     {speaker:'Le responsable culturel',original:'هَادْ التَّفَاصِيلْ مَا شِي صْغِيرَة؛ هِيَ اللِّي غَادِي تْحَدَّدْ وَاشْ غَادِي نْحَافْظُو عَلَى المَعْنَى، وَلَّا غَادِي نْحَافْظُو غِيرْ عَلَى الشَّكْلْ.',latin:'Had t-tafaṣil mashi ṣghira; hiya lli ghadi tḥedded wash ghadi nḥafḍu 3la l-ma3na, wlla ghadi nḥafḍu ghir 3la sh-shekl.',fr:'Ces détails ne sont pas secondaires : ils détermineront si nous préservons le sens ou seulement l’apparence.'},
     {speaker:'L’habitante',original:'إِلَا كَانْ لِينَا مَكَانْ فْالتَّسْيِيرْ، وَكَانْ تَوْزِيعْ المَنَافِعْ وَاضَحْ، نْقَدْرُو نْرَحْبُو بِالنَّاسْ بْلَا مَا نْفْقْدُو الحُومَة.',latin:'Ila kan lina makan f-t-tasyir, w kan tawzi3 l-manafi3 waḍeḥ, nqedru nrḥbu b-n-nas bla ma nfqdu l-ḥuma.',fr:'Si nous avons notre place dans la gestion et que la répartition des bénéfices est claire, nous pouvons accueillir les visiteurs sans perdre notre quartier.'},
     {speaker:'L’artisane',original:'إِيوَا خَاصْنَا نْكْتْبُو هَادْ المَبَادِئْ مْعَ النَّاسْ اللِّي عَايْشِينْ هْنَا، مَا شِي نْقَرَّرُوهَا فْاجْتِمَاعْ وَنْمْشِيو نْعْلْنُو عَلِيهَا.',latin:'Iwa khassna nktbu had l-mabadi2 m3a n-nas lli 3ayshin hna, mashi nqerrruha f-ijtima3 w nmshiw n3lnu 3liha.',fr:'Alors, nous devons écrire ces principes avec les personnes qui vivent ici, pas les décider en réunion puis venir les leur annoncer.'}
    ],
    grammar:[
     {title:'Exprimer une opposition forte avec بالعكس',example:'ما عنديش مشكل، بالعكس',explanation:'بالعكس renforce le contraste : « au contraire ». Il corrige une interprétation possible de la phrase précédente.'},
     {title:'Opposer deux conceptions avec الفرق بين… وبين',example:'الفرق بين نوريّو التراث ونحولوه لفرجة',explanation:'La structure met en regard deux pratiques ou deux visions pour faire ressortir leur différence.'},
     {title:'Exprimer une conséquence identitaire avec نلقاو راسنا',example:'غادي نلقاو راسنا غربا فبلاصتنا',explanation:'نلقى راسي suivi d’un adjectif exprime le fait de se retrouver dans une situation inattendue.'},
     {title:'Définir des limites avec شنو اللي…',example:'نحددو شنو اللي ما يتباعش',explanation:'شنو اللي introduit une proposition qui précise ce qui est autorisé, interdit ou concerné.'},
     {title:'Opposer le sens et l’apparence avec ماشي… غير',example:'نحافظو على المعنى ولا غير على الشكل',explanation:'غير signifie « seulement ». L’opposition souligne qu’une conservation purement visuelle peut manquer l’essentiel.'}
    ],
    vocabulary:[
     {term:'التُّرَاث',latin:'t-turath',meaning:'le patrimoine',kind:'Nom masculin'},
     {term:'فَرْجَة',latin:'ferja',meaning:'un spectacle',kind:'Nom féminin'},
     {term:'الفْضَاءَات',latin:'l-fḍa2at',meaning:'les espaces',kind:'Nom pluriel'},
     {term:'مَحْجُوز',latin:'mḥjuz',meaning:'réservé',kind:'Adjectif'},
     {term:'السُّكَّان',latin:'s-sukkan',meaning:'les habitants',kind:'Nom pluriel'},
     {term:'المَدَاخِيل',latin:'l-madakhil',meaning:'les revenus',kind:'Nom pluriel'},
     {term:'بِإِذْن',latin:'b-idn',meaning:'avec autorisation',kind:'Locution'},
     {term:'التَّفَاصِيل',latin:'t-tafaṣil',meaning:'les détails',kind:'Nom pluriel'},
     {term:'المَنَافِع',latin:'l-manafi3',meaning:'les bénéfices, avantages',kind:'Nom pluriel'},
     {term:'التَّسْيِير',latin:'t-tasyir',meaning:'la gestion',kind:'Nom masculin'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « au contraire » ?',options:['بالعكس','بإذن','بلا ما'],accepted:['بالعكس'],explanation:'بالعكس marque une opposition forte.'},
     {type:'text',question:'Complétez : « avec autorisation ».',prompt:'___ إذن',accepted:['ب'],solution:'ب',explanation:'بإذن signifie avec autorisation.'},
     {type:'text',question:'Traduisez « les habitants ».',prompt:'Écrivez en arabe.',accepted:['السكان'],solution:'السكان',explanation:'السكان désigne les habitants.'},
     {type:'text',question:'Complétez : « préserver le sens ».',prompt:'نحافظو على ___',accepted:['المعنى'],solution:'المعنى',explanation:'المعنى signifie le sens.'}
    ]
   },
   4: {
    title:'Réformer un service public sans perdre la confiance',
    setting:'Une réunion entre soignants, patients et direction d’un centre de santé',
    dialogue:[
     {speaker:'La médecin',original:'إِلَا بْغِينَا نْحَسْنُو الخِدْمَة، مَا يْكْفِيناشْ نْزِيدُو فْعَدَدْ المَوَاعِيدْ؛ خَاصْنَا نْشُوفُو فِينْ كَيْضِيعْ الوَقْتْ وَعْلَاشْ كَيْتْعَطَّلْ المَسَارْ.',latin:'Ila bghina nḥesnu l-khedma, ma ykfinash nzidu f-3dad l-mawa3id; khassna nshufu fin kayḍi3 l-waqt w 3lash kayt3eṭṭel l-masar.',fr:'Si nous voulons améliorer le service, augmenter le nombre de rendez-vous ne suffit pas ; il faut voir où le temps se perd et pourquoi le parcours se bloque.'},
     {speaker:'Le patient',original:'المَرْضَى مَا كَيْشُوفُوشْ هَادْ التَّفَاصِيلْ؛ كَيْشُوفُو غِيرْ وَاشْ كَيْلْقَاوْ شِي وَاحْدْ يْسْمَعْ لِيهُمْ، وَلَّا كَيْتْسَنَّاوْ بْلَا مَا يْفْهْمُو.',latin:'L-marḍa ma kayshufush had t-tafaṣil; kayshufu ghir wash kaylqaw shi waḥed ysm3 lihum, wlla kaytsennaw bla ma yfhemu.',fr:'Les patients ne voient pas ces détails ; ils voient surtout si quelqu’un prend le temps de les écouter ou s’ils attendent sans comprendre.'},
     {speaker:'La directrice',original:'مَا نْقَدْرُوشْ نْوَعْدُو كُلّ وَاحْدْ بْنَفْسْ الحَلّ، حِيتْ الحَالَاتْ مَا شِي بْحَالْ بْحَالْ، وَلَكِنْ نْقَدْرُو نْضْمَنُو شَرْحْ وَاضَحْ وَمُوَاعِيدْ مَعْقُولَة.',latin:'Ma nqedrush nw3du kull waḥed b-nefs l-ḥell, ḥit l-ḥalat mashi bḥal bḥal, walakin nqedru nḍemnu sherḥ waḍeḥ w mawa3id ma3qula.',fr:'Nous ne pouvons pas promettre la même solution à chacun, car les situations diffèrent, mais nous pouvons garantir des explications claires et des délais raisonnables.'},
     {speaker:'La médecin',original:'وَخَاصْنَا نْفَرَّقُو بَيْنْ اللِّي مُسْتَعْجَلْ طِبِّيًّا، وَاللِّي كَيْحْتَاجْ غِيرْ لِتَوْجِيهْ، بْلَا مَا نْخَلِّيو التَّصْنِيفْ يْوَلِّي حُكْمْ عَلَى النَّاسْ.',latin:'W khassna nferqu bin lli mosta3jel ṭibbiyan, w lli kayḥtaj ghir l-twjiḥ, bla ma nkhlliw t-tṣnif ywlli ḥukm 3la n-nas.',fr:'Nous devons distinguer ce qui est médicalement urgent de ce qui nécessite seulement une orientation, sans que le classement devienne un jugement sur les personnes.'},
     {speaker:'Le patient',original:'هَادْ التَّمْيِيزْ مْهِمّْ، وَلَكِنْ إِلَا مَا تْشْرَحْشْ لِينَا، غَادِي يْبَانْ بْحَالْ إِلَا كَاتْفَضَّلُو شِي نَاسْ عَلَى شِي نَاسْ.',latin:'Had t-tamyiz mhimm, walakin ila ma tshrḥsh lina, ghadi yban bḥal ila katfḍḍlu shi nas 3la shi nas.',fr:'Cette distinction est importante, mais si elle ne nous est pas expliquée, elle donnera l’impression que vous favorisez certaines personnes.'},
     {speaker:'La directrice',original:'عَنْدَكْ الحَقّْ، وَمَا غَادِيشْ نْكْتَافْيُو بْتْعْلِيقَة فْالحِيطْ؛ خَاصْ كُلّ وَاحْدْ يْقْدَرْ يْسُولْ وَيْلْقَى جَوَابْ مَفْهُومْ.',latin:'3andek l-ḥeqq, w ma ghadi-sh nktafyu b-t3liqa f-l-ḥiṭ; khass kull waḥed yqder ysul w ylqa jawab mafhum.',fr:'Vous avez raison ; nous ne nous contenterons pas d’une affiche au mur. Chacun doit pouvoir poser une question et obtenir une réponse compréhensible.'},
     {speaker:'La médecin',original:'وَإِلَا وَقَعْ خْطَأْ فْالتَّوْجِيهْ، خَاصْ يْكُونْ مَسَارْ بَاشْ نْصَحْحُوهْ، مَا شِي نْقَلْبُو عَلَى شْكُونْ نْلُومُو.',latin:'W ila wqe3 kheṭa f-t-twjiḥ, khass ykun masar bash nṣaḥḥuwh, mashi nqelbu 3la shkun nlumu.',fr:'Et si une erreur d’orientation se produit, il faut une procédure pour la corriger, pas chercher quelqu’un à blâmer.'},
     {speaker:'Le patient',original:'إِلَا شَفْنَا بْلِي الشَّكَاوِي كَاتْتْسَمَّعْ وَكَاتْجِيبْ تَغْيِيرْ، النَّاسْ غَادِي تْعْطِي الثِّقَة مَرَّة خْرَى.',latin:'Ila shfna belli sh-shkawi kattsme3 w katjib tghyir, n-nas ghadi t3ṭi t-tiqa merra khra.',fr:'Si nous constatons que les plaintes sont entendues et entraînent des changements, les gens accorderont à nouveau leur confiance.'},
     {speaker:'La directrice',original:'غَادِي نْنْشْرُو كُلّ شْهَرْ شْنُو تْصَلَّحْ وَشْنُو بَاقِي، وَإِلَا مَا قْدَرْنَاشْ نْحَقْقُو شِي حَاجَة، نْشْرْحُو عْلَاشْ.',latin:'Ghadi nnshru kull shher shnu tṣelleḥ w shnu baqi, w ila ma qdernash nḥeqqqu shi ḥaja, nshrḥu 3lash.',fr:'Chaque mois, nous publierons ce qui a été corrigé et ce qui reste à faire ; si nous n’avons pas pu réaliser quelque chose, nous en expliquerons la raison.'},
     {speaker:'La médecin',original:'هَادْشِي مَا غَادِيشْ يْحَلّْ كُلّ المُشْكِلَاتْ، وَلَكِنْ عَلَى الأَقَلّْ غَادِي يْخَلِّي النَّاسْ يْعْرْفُو فِينْ وَصْلْنَا وَشْنُو بَاقِي خَاصّْ يْتْدَارْ.',latin:'Hadshi ma ghadi-sh yḥell kull l-moshkilat, walakin 3la l-aqell ghadi ykhlli n-nas y3rfu fin wṣelna w shnu baqi khaṣṣ ytdar.',fr:'Cela ne résoudra pas tous les problèmes, mais au moins les gens sauront où nous en sommes et ce qu’il reste à faire.'}
    ],
    grammar:[
     {title:'Opposer deux catégories avec نفرّقو بين… و…',example:'نفرقو بين اللي مستعجل واللي كيحتاج توجيه',explanation:'La construction sert à établir une distinction opérationnelle entre deux situations.'},
     {title:'Éviter une conséquence avec بلا ما',example:'بلا ما نخليو التصنيف يولي حكم',explanation:'بلا ما exprime ici une précaution : faire une chose sans provoquer l’effet indésirable.'},
     {title:'Exprimer une impression avec يبان بحال إلا',example:'غادي يبان بحال إلا كاتفضلو شي ناس',explanation:'La tournure signifie « cela donnera l’impression que ». Elle permet de parler de perception sans affirmer que le fait est réel.'},
     {title:'Exprimer une procédure corrective avec مسار باش',example:'خاص يكون مسار باش نصححوه',explanation:'باش introduit le but : une procédure est prévue afin de corriger une erreur.'},
     {title:'Faire un bilan avec شنو تصلّح وشنو باقي',example:'ننشر شنو تصلح وشنو باقي',explanation:'L’opposition entre ce qui est réglé et ce qui reste à faire permet de présenter un suivi transparent.'}
    ],
    vocabulary:[
     {term:'المَسَار',latin:'l-masar',meaning:'le parcours',kind:'Nom masculin'},
     {term:'مُسْتَعْجَل',latin:'mosta3jel',meaning:'urgent',kind:'Adjectif'},
     {term:'تَوْجِيه',latin:'twjih',meaning:'orientation',kind:'Nom masculin'},
     {term:'التَّصْنِيف',latin:'t-tṣnif',meaning:'le classement',kind:'Nom masculin'},
     {term:'التَّمْيِيز',latin:'t-tamyiz',meaning:'la distinction',kind:'Nom masculin'},
     {term:'تَعْلِيقَة',latin:'t3liqa',meaning:'une affiche, une note',kind:'Nom féminin'},
     {term:'إِجْرَاء',latin:'ijra2',meaning:'une procédure, une mesure',kind:'Nom masculin'},
     {term:'الشَّكَاوِي',latin:'sh-shkawi',meaning:'les plaintes',kind:'Nom pluriel'},
     {term:'الثِّقَة',latin:'t-tiqa',meaning:'la confiance',kind:'Nom féminin'},
     {term:'يْتْدَار',latin:'ytdar',meaning:'être fait, être mis en œuvre',kind:'Verbe passif'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « donner l’impression que » ?',options:['يبان بحال إلا','على الأقل','مرة أخرى'],accepted:['يبان بحال إلا'],explanation:'يبان بحال إلا introduit une apparence ou une impression.'},
     {type:'text',question:'Complétez : « orientation ».',prompt:'___',accepted:['توجيه'],solution:'توجيه',explanation:'توجيه signifie orientation.'},
     {type:'text',question:'Traduisez « la confiance ».',prompt:'Écrivez en arabe.',accepted:['الثقة'],solution:'الثقة',explanation:'الثقة signifie la confiance.'},
     {type:'text',question:'Complétez : « ce qui reste à faire ».',prompt:'وشنو باقي خاص ___',accepted:['يتدار'],solution:'يتدار',explanation:'يتدار signifie être fait ou mis en œuvre.'}
    ]
   },
   5: {
    title:'Défendre une transition écologique socialement juste',
    setting:'Un échange entre une ingénieure, un élu et un représentant des salariés d’une zone industrielle',
    dialogue:[
     {speaker:'L’ingénieure',original:'إِلَا بْغِينَا نْقَلْلُو التَّلَوُّثْ، مَا يْكْفِيناشْ نْسَدُّو المَعْمَلْ وَنْقُولُو صَافِي؛ خَاصْنَا نْحْسْبُو حْتَّى فْالخْدْمَة وَالمَدْخُولْ دْيَالْ العَائْلَاتْ.',latin:'Ila bghina nqelllu t-tellawwuth, ma ykfinash nseddu l-ma3mel w ngulu ṣafi; khassna nḥesbu ḥtta f-l-khedma w l-madkhul dyal l-3a2ilat.',fr:'Si nous voulons réduire la pollution, fermer l’usine et dire que le problème est réglé ne suffit pas ; il faut aussi tenir compte de l’emploi et des revenus des familles.'},
     {speaker:'Le représentant',original:'مَا شِي مَعْقُولْ نْطْلْبُو مِنَ العُمَّالْ يْخَلْصُو ثَمَنْ قَرَارْ مَا شَارْكُوشْ فِيهْ، وَفْنَفْسْ الوَقْتْ نْقُولُو لِيهُمْ بْلِي الصِّحَّة أَوْلَوِيَّة.',latin:'Mashi ma3qul nṭelbu men l-3ummal ykhellṣu tmen qrar ma sharkush fih, w f-nefs l-waqt ngulu lihum belli ṣ-ṣiḥḥa awwaliya.',fr:'Il n’est pas acceptable de demander aux travailleurs de payer le prix d’une décision à laquelle ils n’ont pas participé, tout en leur disant que la santé est une priorité.'},
     {speaker:'L’élu',original:'مَا عَنْدْنَاشْ رَفَاهِيَّة الوَقْتْ، وَلَكِنْ هَادْشِي مَا كَيْعْنِيشْ نْتْسَرَّعُو فْقَرَارْ يْخَلِّي المَشَاكِلْ الاجْتِمَاعِيَّة تْكْبَرْ.',latin:'Ma 3andnash rafahiya d-dwaqt, walakin hadshi ma kay3nish ntsrre3u f-qrar ykhlli l-mashakil l-ijtima3iya tkber.',fr:'Nous n’avons pas le luxe du temps, mais cela ne signifie pas qu’il faille précipiter une décision qui aggraverait les problèmes sociaux.'},
     {speaker:'L’ingénieure',original:'نْقَدْرُو نْفَرْضُو مَرَاحِلْ لِتْخْفِيضْ الانْبِعَاثَاتْ، وَفْنَفْسْ الوَقْتْ نْرْبْطُو الدَّعْمْ بِتْكْوِينْ العُمَّالْ وَإِحْدَاثْ خْدْمَاتْ جْدَادْ.',latin:'Nqedru nferḍu maraḥel l-tkhfiḍ l-inbi3athat, w f-nefs l-waqt nrbṭu d-da3m b-tkwin l-3ummal w iḥdath khedmat jdad.',fr:'Nous pouvons imposer des étapes de réduction des émissions tout en liant les aides à la formation des salariés et à la création de nouveaux emplois.'},
     {speaker:'Le représentant',original:'التَّكْوِينْ وَحْدُهْ مَا كَيْضْمَنْشْ بْلِي غَادِي يْلْقَاوْ خْدْمَة؛ خَاصْ يْكُونْ اتِّفَاقْ مَعَ المُشَغِّلِينْ وَمُتَابَعَة بَعْدْ مَا يْسَالِي التَّكْوِينْ.',latin:'T-tkwin waḥdu ma kayḍmen-sh belli ghadi ylqaw khedma; khass ykun itifaq m3a l-moshaghghilin w motaba3a b3d ma ysali t-tkwin.',fr:'La formation à elle seule ne garantit pas qu’ils trouveront un emploi ; il faut un accord avec les employeurs et un suivi après la formation.'},
     {speaker:'L’élu',original:'هَادْ الشَّرْطْ مَعْقُولْ، وَنْقَدْرُو نْخَلِّيو صَرْفْ الدَّعْمْ مُرْتَبِطْ بْنَتَايْجْ مَقِيسَة، مَا شِي غِيرْ بْوَعْدْ مُسْبَقْ.',latin:'Had sh-sharṭ ma3qul, w nqedru nkhlliw ṣerf d-da3m mortabiṭ b-ntayej mqisa, mashi ghir b-wa3d mosbaq.',fr:'Cette condition est raisonnable ; nous pouvons subordonner le versement des aides à des résultats mesurables, plutôt qu’à une simple promesse préalable.'},
     {speaker:'L’ingénieure',original:'وَخَاصْ حْتَّى نْنْشْرُو مَعْلُومَاتْ عَلَى التَّقَدُّمْ، بَاشْ مَا يْبْقَاشْ كُلّ طَرَفْ كَيْشُكّْ فِي النِّيَّة دْيَالْ الطَّرَفْ لَخُرْ.',latin:'W khass ḥtta nnshru ma3lumat 3la t-taqaddum, bash ma ybqash kull ṭeref kayshokk f-n-niyya dyal ṭ-ṭeref l-akhor.',fr:'Il faut aussi publier des informations sur les progrès, afin que chaque partie ne soupçonne pas systématiquement les intentions de l’autre.'},
     {speaker:'Le représentant',original:'إِلَا كَانْ التَّقْيِيمْ مُسْتَقِلّْ، وَالعُمَّالْ عَنْدْهُمْ مَكَانْ فْاللِّجْنَة، نْقَدْرُو نْحَاسْبُو عَلَى النَّتَايْجْ بْجْدِّيَّة.',latin:'Ila kan t-taqyim mostaqell, w l-3ummal 3andhum makan f-l-lajna, nqedru nḥasbu 3la n-ntayej b-jiddiya.',fr:'Si l’évaluation est indépendante et que les travailleurs siègent au comité, nous pourrons examiner sérieusement les résultats.'},
     {speaker:'L’élu',original:'مَا غَادِيشْ نْرْضِيو كُلّ الأَطْرَافْ فْكُلّ مَرْحَلَة، وَلَكِنْ نْقَدْرُو نْضْمَنُو بْلِي حْتَّى طَرَفْ مَا غَادِيشْ يْتْحَمَّلْ العْبْءْ بْوَحْدُهْ.',latin:'Ma ghadi-sh nrḍiw kull l-aṭraf f-kull marḥala, walakin nqedru nḍemnu belli ḥtta ṭeref ma ghadi-sh ytḥemmel l-3eb2 b-waḥdu.',fr:'Nous ne satisferons pas toutes les parties à chaque étape, mais nous pouvons garantir qu’aucune ne supportera seule le coût de la transition.'},
     {speaker:'L’ingénieure',original:'إِيوَا هَادِي هِيَ النُّقْطَة اللِّي خَاصْنَا نْبْدَاوْ مِنْهَا: التَّغْيِيرْ ضَرُورِي، وَلَكِنْ العَدَالَة فْكِيفَاشْ كَنْدِيرُوهْ مَا شِي أَقَلّْ أَهَمِّيَّة.',latin:'Iwa hadi hiya n-noqṭa lli khassna nbdaw menha: t-tghyir ḍruri, walakin l-3adala f-kifash kandiruh mashi aqell ahimmiya.',fr:'Voilà le point de départ : la transition est nécessaire, mais la justice dans la manière de la mener n’est pas moins importante.'}
    ],
    grammar:[
     {title:'Exprimer une priorité sans minimiser l’autre avec ماشي أقل أهمية',example:'العدالة ماشي أقل أهمية',explanation:'La négation comparative affirme que le second élément a une importance au moins équivalente.'},
     {title:'Relier une aide à une condition avec ربط… ب',example:'نربطو الدعم بتكوين العمال',explanation:'ربط الشيء بآخر signifie lier une chose à une autre ; utile pour exposer une condition ou un mécanisme.'},
     {title:'Exprimer une garantie insuffisante avec وحده ما كيضمنش',example:'التكوين وحده ما كيضمنش الخدمة',explanation:'وحده renforce l’idée que l’élément isolé ne suffit pas à produire le résultat attendu.'},
     {title:'Subordonner une action à un résultat avec مرتبط بـ',example:'صرف الدعم مرتبط بنتايج مقيسة',explanation:'مرتبط بـ signifie « lié à / conditionné par ». La forme permet de décrire un dispositif institutionnel.'},
     {title:'Exprimer une suspicion réciproque avec كل طرف… الطرف الآخر',example:'كل طرف كيشك فنية الطرف الآخر',explanation:'La répétition de طرف organise une relation réciproque entre deux groupes.'}
    ],
    vocabulary:[
     {term:'التَّلَوُّث',latin:'t-tellawwuth',meaning:'la pollution',kind:'Nom masculin'},
     {term:'المَعْمَل',latin:'l-ma3mel',meaning:'l’usine',kind:'Nom masculin'},
     {term:'المَدْخُول',latin:'l-madkhul',meaning:'le revenu',kind:'Nom masculin'},
     {term:'رَفَاهِيَّة',latin:'rafahiya',meaning:'le luxe, le confort',kind:'Nom féminin'},
     {term:'الانْبِعَاثَات',latin:'l-inbi3athat',meaning:'les émissions',kind:'Nom pluriel'},
     {term:'المُشَغِّلِين',latin:'l-moshaghghilin',meaning:'les employeurs',kind:'Nom pluriel'},
     {term:'صَرْف',latin:'ṣerf',meaning:'le versement, le décaissement',kind:'Nom masculin'},
     {term:'مُرْتَبِط',latin:'mortabiṭ',meaning:'lié, conditionné',kind:'Adjectif'},
     {term:'مُسْتَقِلّ',latin:'mostaqell',meaning:'indépendant',kind:'Adjectif'},
     {term:'العَدَالَة',latin:'l-3adala',meaning:'la justice, l’équité',kind:'Nom féminin'}
    ],
    exercises:[
     {type:'choice',question:'Quelle tournure signifie « à lui seul ne garantit pas » ?',options:['وحده ما كيضمنش','مرتبط بـ','ف نفس الوقت'],accepted:['وحده ما كيضمنش'],explanation:'وحده ما كيضمنش indique que l’élément isolé ne suffit pas.'},
     {type:'text',question:'Complétez : « les émissions ».',prompt:'___',accepted:['الانبعاثات'],solution:'الانبعاثات',explanation:'الانبعاثات signifie les émissions.'},
     {type:'text',question:'Traduisez « indépendant ».',prompt:'Écrivez en arabe.',accepted:['مستقل'],solution:'مستقل',explanation:'مستقل signifie indépendant.'},
     {type:'text',question:'Complétez : « lier les aides à la formation ».',prompt:'نربطو الدعم ___ التكوين',accepted:['ب'],solution:'ب',explanation:'ربط… بـ signifie lier à.'}
    ]
   }
  }
 },
 masri: {
  A1: {
   1: {
    title:'Acheter des fruits et des légumes',
    setting:'Chez un marchand de fruits et légumes au Caire',
    dialogue:[
     {speaker:'La cliente',original:'مَسَا الْخَيْرْ، عِنْدَكْ طَمَاطِمْ وَخِيَارْ؟',latin:'Masa l-kheir, 3andak ṭamaṭem w khiyar?',fr:'Bonsoir, vous avez des tomates et des concombres ?'},
     {speaker:'Le marchand',original:'أَيُوَهْ، عِنْدِي طَمَاطِمْ طَازَة وَخِيَارْ كَمَانْ.',latin:'Aywa, 3andi ṭamaṭem ṭaza w khiyar kaman.',fr:'Oui, j’ai des tomates fraîches et des concombres aussi.'},
     {speaker:'La cliente',original:'عَايْزَة نُصّ كِيلُو طَمَاطِمْ وَرُبْع كِيلُو خِيَارْ، لَوْ سَمَحْتْ.',latin:'3ayza noṣṣ kilo ṭamaṭem w rob3 kilo khiyar, law samaḥt.',fr:'Je voudrais un demi-kilo de tomates et un quart de kilo de concombres, s’il vous plaît.'},
     {speaker:'Le marchand',original:'حَاضِرْ. تِحِبِّي بَطَاطِسْ كَمَانْ؟',latin:'Ḥaḍer. Tiḥebbi baṭaṭes kaman?',fr:'Bien sûr. Vous voulez des pommes de terre aussi ?'},
     {speaker:'La cliente',original:'لَأْ، شُكْرًا. عَايْزَة كِيلُو مَوْزْ كَمَانْ.',latin:'La2, shokran. 3ayza kilo mawz kaman.',fr:'Non, merci. Je voudrais aussi un kilo de bananes.'},
     {speaker:'Le marchand',original:'المَوْزْ هُنَا. الكِيلُو بِعِشْرِينْ جُنَيْهْ.',latin:'Il-mawz hina. Il-kilo bi-3ishrin geneh.',fr:'Les bananes sont ici. Le kilo coûte vingt livres.'},
     {speaker:'La cliente',original:'مُمْكِنْ تِعْمِلْهُمْ بِخَمْسْطَاشَرْ؟',latin:'Momkin ti3melhom bi-khamasṭasher?',fr:'Vous pouvez me faire le tout à quinze ?'},
     {speaker:'Le marchand',original:'مَاشِي، هَحْسِبْهُمْلِكْ بِخَمْسْطَاشَرْ.',latin:'Mashi, haḥseb-homlek bi-khamasṭasher.',fr:'D’accord, je vous les compte à quinze.'},
     {speaker:'La cliente',original:'اتْفَضَّلْ، دِي الفُلُوسْ. شُكْرًا.',latin:'Itfaḍḍal, di il-flus. Shokran.',fr:'Tenez, voici l’argent. Merci.'},
     {speaker:'Le marchand',original:'العَفْوْ، وَبِالهَنَا وَالشِّفَا!',latin:'Il-3afw, w bil-hana wish-shifa!',fr:'Je vous en prie, et bon appétit !'}
    ],
    grammar:[
     {title:'Demander si un produit est disponible avec عندك',example:'عندك طماطم؟',explanation:'عندك signifie « tu as / vous avez ». On peut l’utiliser directement avant le nom : عندك مَيَّة؟ (« vous avez de l’eau ? »).'},
     {title:'Exprimer un souhait avec عايز / عايزة',example:'عايزة نص كيلو طماطم',explanation:'عايز est la forme masculine et عايزة la forme féminine de « vouloir ». La forme dépend de la personne qui parle.'},
     {title:'Donner une quantité avec نصّ et ربع',example:'نص كيلو، ربع كيلو',explanation:'نصّ signifie « moitié » et ربع « quart ». Ces mots sont placés avant l’unité : نص كيلو (« un demi-kilo »).'},
     {title:'Demander poliment avec ممكن',example:'ممكن تعملهم بخمستاشر؟',explanation:'ممكن signifie « est-ce possible / pouvez-vous ». C’est une formule très courante pour demander un service ou négocier.'},
     {title:'Parler du futur proche avec هـ',example:'هحسبهم لك',explanation:'Le préfixe هـ placé devant le verbe exprime souvent le futur en égyptien : هحسب (« je vais compter / je compterai »).'}
    ],
    vocabulary:[
     {term:'طَمَاطِمْ',latin:'ṭamaṭem',meaning:'des tomates',kind:'Nom féminin pluriel'},
     {term:'خِيَارْ',latin:'khiyar',meaning:'un concombre / des concombres',kind:'Nom masculin'},
     {term:'بَطَاطِسْ',latin:'baṭaṭes',meaning:'des pommes de terre',kind:'Nom féminin pluriel'},
     {term:'مَوْزْ',latin:'mawz',meaning:'des bananes',kind:'Nom masculin collectif'},
     {term:'كِيلُو',latin:'kilo',meaning:'un kilo',kind:'Nom masculin'},
     {term:'جُنَيْهْ',latin:'geneh',meaning:'une livre égyptienne',kind:'Nom masculin'},
     {term:'طَازَة',latin:'ṭaza',meaning:'frais, fraîche',kind:'Adjectif'},
     {term:'يِشْتَرِي',latin:'yishtiri',meaning:'acheter',kind:'Verbe',forms:'Présent : يشتري · Passé : اشترى · Futur : هيشتري'},
     {term:'يِحْسِب',latin:'yiḥseb',meaning:'compter, calculer',kind:'Verbe',forms:'Présent : يحسب · Passé : حسب · Futur : هيحسب'},
     {term:'يِعْمِل',latin:'yi3mel',meaning:'faire, préparer',kind:'Verbe',forms:'Présent : يعمل · Passé : عمل · Futur : هيعمل'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « je voudrais » pour une femme ?',options:['عايزة','عندك','ممكن'],accepted:['عايزة'],explanation:'عايزة est la forme féminine de « vouloir ».'},
     {type:'text',question:'Complétez : « un demi-kilo »',prompt:'___ كيلو',accepted:['نص'],solution:'نص',explanation:'نصّ signifie « moitié ».'},
     {type:'text',question:'Traduisez : « Vous avez des concombres ? »',prompt:'___ خيار؟',accepted:['عندك'],solution:'عندك',explanation:'عندك signifie « tu as / vous avez ».'},
     {type:'text',question:'Demandez poliment : « Vous pouvez me faire quinze ? »',prompt:'ممكن ___ بخمستاشر؟',accepted:['تعملهم'],solution:'تعملهم',explanation:'ممكن introduit une demande polie ; تعملهم signifie « les faire / me les compter ».'}
    ]
   },
   2: {
    title:'Commander un petit-déjeuner dans un café',
    setting:'Dans un café du centre-ville, le matin',
    dialogue:[
     {speaker:'Le serveur',original:'صَبَاحُ الخَيْرْ، اتْفَضَّلُوا. تِحِبُّوا تِطْلُبُوا إِيه؟',latin:'Ṣabaḥ il-kheir, itfaḍḍalu. Tiḥebbu tiṭlubu eh?',fr:'Bonjour, installez-vous. Qu’est-ce que vous souhaitez commander ?'},
     {speaker:'Le client',original:'مُمْكِنْ المِينُو، لَوْ سَمَحْتْ؟',latin:'Momkin il-menu, law samaḥt?',fr:'La carte, s’il vous plaît ?'},
     {speaker:'Le serveur',original:'طَبْعًا. عِنْدَنَا فُولْ وَطَعْمِيَّة وَجِبْنَة.',latin:'Ṭab3an. 3andena ful w ṭa3meyya w gebna.',fr:'Bien sûr. Nous avons du foul, des falafels égyptiens et du fromage.'},
     {speaker:'Le client',original:'هَطْلُبْ فُولْ وَجِبْنَة، وَعِيشْ بَلَدِي لَوْ سَمَحْتْ.',latin:'Haṭlob ful w gebna, w 3eish baladi law samaḥt.',fr:'Je vais prendre du foul et du fromage, avec du pain baladi, s’il vous plaît.'},
     {speaker:'Le serveur',original:'حَاضِرْ. تِحِبّ تِشْرَبْ إِيه؟ شَايْ وَلَّا قَهْوَة؟',latin:'Ḥaḍer. Tiḥebb tishrab eh? Shay walla ahwa?',fr:'Très bien. Qu’est-ce que vous voulez boire ? Du thé ou du café ?'},
     {speaker:'Le client',original:'شَايْ بِالنَّعْنَاعْ، مِنْ غِيرْ سُكَّرْ.',latin:'Shay bin-na3na3, min gheir sokkar.',fr:'Un thé à la menthe, sans sucre.'},
     {speaker:'Le serveur',original:'تِحِبّ حَاجَة تَانِيَة؟',latin:'Tiḥebb ḥaga tanya?',fr:'Vous voulez autre chose ?'},
     {speaker:'Le client',original:'لَأْ، كِدَه كِفَايَة. الحِسَابْ كَامْ؟',latin:'La2, kida kifaya. Il-ḥesab kam?',fr:'Non, cela suffira. Combien est l’addition ?'},
     {speaker:'Le serveur',original:'الحِسَابْ تَمَانِينْ جُنَيْهْ.',latin:'Il-ḥesab tamanin geneh.',fr:'L’addition est de quatre-vingts livres.'},
     {speaker:'Le client',original:'اتْفَضَّلْ، شُكْرًا. كُلّ حَاجَة كَانَتْ حِلْوَة.',latin:'Itfaḍḍal, shokran. Kull ḥaga kanet ḥelwa.',fr:'Tenez, merci. Tout était très bon.'}
    ],
    grammar:[
     {title:'Commander avec هطلب',example:'هطلب فول وجبنة',explanation:'هطلب signifie « je vais commander ». Le préfixe هـ marque le futur proche, très fréquent dans la langue parlée.'},
     {title:'Proposer un choix avec ولّا',example:'شاي ولّا قهوة؟',explanation:'ولّا signifie « ou » dans une question proposant deux possibilités : « du thé ou du café ? ».'},
     {title:'Dire « sans » avec من غير',example:'من غير سكر',explanation:'من غير signifie « sans ». On peut l’utiliser avec un nom : من غير سكر (« sans sucre »), من غير تلج (« sans glaçons »).'},
     {title:'Dire « autre chose » avec حاجة تانية',example:'تحب حاجة تانية؟',explanation:'حاجة signifie « chose » et تانية « autre ». L’expression complète signifie « autre chose ».'},
     {title:'Demander un prix avec بكام / كام',example:'الحساب كام؟',explanation:'كام signifie « combien ». Placé après le nom, il sert à demander le montant : الحساب كام؟ (« combien est l’addition ? »).'}
    ],
    vocabulary:[
     {term:'فُولْ',latin:'ful',meaning:'fèves mijotées (plat égyptien)',kind:'Nom masculin'},
     {term:'طَعْمِيَّة',latin:'ṭa3meyya',meaning:'falafel égyptien',kind:'Nom féminin'},
     {term:'جِبْنَة',latin:'gebna',meaning:'du fromage',kind:'Nom féminin'},
     {term:'عِيشْ بَلَدِي',latin:'3eish baladi',meaning:'pain égyptien traditionnel',kind:'Groupe nominal masculin'},
     {term:'نَعْنَاعْ',latin:'na3na3',meaning:'menthe',kind:'Nom masculin'},
     {term:'سُكَّرْ',latin:'sokkar',meaning:'sucre',kind:'Nom masculin'},
     {term:'الحِسَابْ',latin:'il-ḥesab',meaning:'l’addition, le compte',kind:'Nom masculin'},
     {term:'يِطْلُب',latin:'yiṭlob',meaning:'commander, demander',kind:'Verbe',forms:'Présent : يطلب · Passé : طلب · Futur : هيطلب'},
     {term:'يِشْرَب',latin:'yishrab',meaning:'boire',kind:'Verbe',forms:'Présent : يشرب · Passé : شرب · Futur : هيشرب'},
     {term:'يِحِبّ',latin:'yiḥebb',meaning:'aimer, vouloir',kind:'Verbe',forms:'Présent : يحبّ · Passé : حبّ · Futur : هيحبّ'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « sans sucre » ?',options:['من غير سكر','حاجة تانية','الحساب كام'],accepted:['من غير سكر'],explanation:'من غير signifie « sans ».'},
     {type:'text',question:'Complétez : « Je vais commander du foul. »',prompt:'___ فول.',accepted:['هطلب'],solution:'هطلب',explanation:'Le préfixe هـ exprime le futur proche : هطلب.'},
     {type:'text',question:'Demandez : « Du thé ou du café ? »',prompt:'شاي ___ قهوة؟',accepted:['ولّا','ولا'],solution:'ولّا',explanation:'ولّا sert à proposer une alternative.'},
     {type:'text',question:'Demandez le montant de l’addition.',prompt:'الحساب ___؟',accepted:['كام'],solution:'كام',explanation:'كام signifie « combien ».'}
    ]
   },
   3: {
    title:'Trouver la station de métro',
    setting:'Dans une rue du Caire, un voyageur demande son chemin',
    dialogue:[
     {speaker:'Le voyageur',original:'بَعْدَ إِذْنَكْ، مَحَطَّة المُتْرُو فِينْ؟',latin:'Ba3d eznak, maḥaṭṭet il-metro fein?',fr:'Excusez-moi, où est la station de métro ?'},
     {speaker:'Le passant',original:'امْشِي عَلَى طُولْ، وَبَعْدِينْ خُشّ أَوَّلْ شَارِعْ عَلَى شِمَالَكْ.',latin:'Imshi 3ala ṭul, w ba3dein khosh awwel share3 3ala shemalak.',fr:'Allez tout droit, puis prenez la première rue à gauche.'},
     {speaker:'Le voyageur',original:'هِيَّ بَعِيدَة مِنْ هِنَا؟',latin:'Heyya ba3ida men hina?',fr:'C’est loin d’ici ?'},
     {speaker:'Le passant',original:'لَأْ، خَمْسْ دَقَايِقْ مَشْيْ بِسّ.',latin:'La2, khamas da2aye2 mashy bass.',fr:'Non, seulement cinq minutes à pied.'},
     {speaker:'Le voyageur',original:'أَنَا عَايِزْ أَرُوحْ لِلْمَتْحَفْ. أَنْزِلْ فِينْ؟',latin:'Ana 3ayez aruḥ lil-matḥaf. Anzel fein?',fr:'Je voudrais aller au musée. Où dois-je descendre ?'},
     {speaker:'Le passant',original:'ارْكَبْ الخَطّ الأَوَّلْ، وَانْزِلْ فِي مَحَطَّة السَّادَاتْ.',latin:'Irkab il-khaṭṭ il-awwal, wenzel fi maḥaṭṭet is-Sadat.',fr:'Prenez la ligne rouge et descendez à la station Sadate.'},
     {speaker:'Le voyageur',original:'أَغَيِّرْ الخَطّ فِي مَحَطَّة تَانْيَة؟',latin:'Aghayyer il-khaṭṭ fi maḥaṭṭa tanya?',fr:'Est-ce que je dois changer de ligne dans une autre station ?'},
     {speaker:'Le passant',original:'لَأْ، مَشْ مُحْتَاجْ تِغَيِّرْ. هِيَّ نَفْسْ الخَطّ.',latin:'La2, mish miḥtagh tighayyer. Heyya nafs il-khaṭṭ.',fr:'Non, vous n’avez pas besoin de changer. C’est la même ligne.'},
     {speaker:'Le voyageur',original:'تَمَامْ، شُكْرًا جَزِيلًا عَلَى مُسَاعَدَتَكْ.',latin:'Tamam, shokran gazilan 3ala mosa3adtak.',fr:'Parfait, merci beaucoup pour votre aide.'},
     {speaker:'Le passant',original:'العَفْوْ، رِحْلَة سَعِيدَة!',latin:'Il-3afw, reḥla sa3ida!',fr:'Je vous en prie, bon trajet !'}
    ],
    grammar:[
     {title:'Demander un lieu avec فين',example:'محطة المترو فين؟',explanation:'فين signifie « où ». Il peut être placé à la fin de la question, après le lieu recherché.'},
     {title:'Donner une direction avec على طول',example:'امشي على طول',explanation:'على طول signifie « tout droit ». C’est une indication très fréquente pour guider quelqu’un dans la rue.'},
     {title:'Exprimer une succession avec وبعدين',example:'وبعدين خش أول شارع',explanation:'وبعدين signifie « et ensuite / puis ». Il permet d’enchaîner simplement plusieurs indications.'},
     {title:'Dire « à pied » avec مشي',example:'خمس دقايق مشي',explanation:'مشي signifie « marche / à pied ». Après une durée, l’expression indique le temps nécessaire pour marcher.'},
     {title:'Donner un ordre avec le verbe à l’impératif',example:'اركب الخط الأحمر',explanation:'اركب (« prends / monte dans ») est un impératif masculin singulier. Pour une femme, on emploie اركبي.'}
    ],
    vocabulary:[
     {term:'مَحَطَّة',latin:'maḥaṭṭa',meaning:'une station',kind:'Nom féminin'},
     {term:'المُتْرُو',latin:'il-metro',meaning:'le métro',kind:'Nom masculin'},
     {term:'شَارِع',latin:'share3',meaning:'une rue',kind:'Nom masculin'},
     {term:'شِمَال',latin:'shemal',meaning:'la gauche, le nord',kind:'Nom masculin'},
     {term:'دَقِيقَة',latin:'da2i2a',meaning:'une minute',kind:'Nom féminin'},
     {term:'خَطّ',latin:'khaṭṭ',meaning:'une ligne',kind:'Nom masculin'},
     {term:'المَتْحَف',latin:'il-matḥaf',meaning:'le musée',kind:'Nom masculin'},
     {term:'يِرْكَب',latin:'yirkab',meaning:'prendre un transport, monter',kind:'Verbe',forms:'Présent : يركب · Passé : ركب · Futur : هيركب'},
     {term:'يِنْزِل',latin:'yenzel',meaning:'descendre',kind:'Verbe',forms:'Présent : ينزل · Passé : نزل · Futur : هينزل'},
     {term:'يِغَيِّر',latin:'yighayyer',meaning:'changer, modifier',kind:'Verbe',forms:'Présent : يغيّر · Passé : غيّر · Futur : هيغيّر'}
    ],
    exercises:[
     {type:'choice',question:'Quel mot signifie « où » ?',options:['فين','بعدين','شمال'],accepted:['فين'],explanation:'فين sert à demander où se trouve un lieu.'},
     {type:'text',question:'Complétez : « Allez tout droit. »',prompt:'امشي ___ طول.',accepted:['على'],solution:'على',explanation:'على طول signifie « tout droit ».'},
     {type:'text',question:'Traduisez : « cinq minutes à pied »',prompt:'خمس دقايق ___',accepted:['مشي'],solution:'مشي',explanation:'مشي indique que le trajet se fait à pied.'},
     {type:'text',question:'Donnez l’ordre « prenez la ligne rouge » à un homme.',prompt:'___ الخط الأحمر.',accepted:['اركب'],solution:'اركب',explanation:'اركب est l’impératif masculin de يركب.'}
    ]
   },
   4: {
    title:'Arriver à l’hôtel et récupérer sa chambre',
    setting:'À la réception d’un hôtel en Égypte',
    dialogue:[
     {speaker:'La réceptionniste',original:'أَهْلًا وَسَهْلًا، أَقْدَرْ أَسَاعِدَكْ إِزَّايْ؟',latin:'Ahlan w sahlan, a2dar asa3dak izzay?',fr:'Bienvenue, comment puis-je vous aider ?'},
     {speaker:'Le voyageur',original:'عِنْدِي حَجْزْ بِاسْمْ أَحْمَدْ، لِمُدَّة لَيْلَتِينْ.',latin:'3andi ḥagz b-esm Aḥmad, lemoddet leiltēn.',fr:'J’ai une réservation au nom de Bastan, pour deux nuits.'},
     {speaker:'La réceptionniste',original:'مُمْكِنْ جَوَازْ السَّفَرْ لَوْ سَمَحْتْ؟',latin:'Momkin gawaz is-safar law samaḥt?',fr:'Votre passeport, s’il vous plaît ?'},
     {speaker:'Le voyageur',original:'أَتْفَضَّلِي، هُوَ أَهُوَ.',latin:'Itfaḍḍali, howwa aho.',fr:'Le voici, tenez.'},
     {speaker:'La réceptionniste',original:'شُكْرًا. أُوضَتَكْ فِي الدَّوْرِ التَّالِتْ، رَقْمْ تَلَاتْمِيَّة وَاتْنِينْ.',latin:'Shokran. Oḍtak fi id-dor it-talet, ra2m talatmiya w etnen.',fr:'Merci. Votre chambre est au troisième étage, numéro 302.'},
     {speaker:'Le voyageur',original:'الفُطُورْ دَاخِلْ فِي السِّعْرْ؟',latin:'Il-fuṭur dakhel fis-se3r?',fr:'Le petit-déjeuner est-il compris dans le prix ?'},
     {speaker:'La réceptionniste',original:'أَيُوَهْ، الفُطُورْ مِنَ السَّاعَة سَبْعَة لِحَدّ عَشَرَة.',latin:'Aywa, il-fuṭur men is-sa3a sab3a leḥadd 3ashara.',fr:'Oui, le petit-déjeuner est servi de sept heures à dix heures.'},
     {speaker:'Le voyageur',original:'وَالوَايْ فَايْ مُتَاحْ فِي الأُوضَة؟',latin:'Wil-wifi motaḥ fil-oḍa?',fr:'Et le Wi-Fi est-il disponible dans la chambre ?'},
     {speaker:'La réceptionniste',original:'طَبْعًا، البَاسْوِرْدْ مَكْتُوبْ عَلَى الكَارْتْ دِي.',latin:'Ṭab3an, il-password maktub 3ala il-kart di.',fr:'Bien sûr, le mot de passe est écrit sur cette carte.'},
     {speaker:'Le voyageur',original:'تَمَامْ، شُكْرًا عَلَى مُسَاعَدَتِكْ.',latin:'Tamam, shokran 3ala mosa3adtik.',fr:'Parfait, merci pour votre aide.'}
    ],
    grammar:[
     {title:'Demander comment avec إزاي',example:'أقدر أساعدك إزاي؟',explanation:'إزاي signifie « comment ». Il se place souvent à la fin d’une question sur la manière de faire quelque chose.'},
     {title:'Exprimer une possession avec عندي',example:'عندي حجز',explanation:'عندي signifie « j’ai ». La même structure varie selon la personne : عندك (« tu as »), عنده (« il a »), عندها (« elle a »).'},
     {title:'Exprimer une durée avec لمدة',example:'لمدة ليلتين',explanation:'لمدة signifie « pendant / pour une durée de ». Il est suivi de la durée : لمدة يومين (« pendant deux jours »).'},
     {title:'Situer un étage avec في الدور',example:'في الدور التالت',explanation:'الدور signifie « étage ». Les ordinaux courants sont الأول (premier), التاني (deuxième), التالت (troisième).'},
     {title:'Demander si quelque chose est inclus avec داخل في',example:'الفطور داخل في السعر؟',explanation:'داخل في signifie ici « être compris dans ». Cette expression est utile pour vérifier ce qui est inclus dans un tarif.'}
    ],
    vocabulary:[
     {term:'حَجْز',latin:'ḥagz',meaning:'une réservation',kind:'Nom masculin'},
     {term:'جَوَاز السَّفَر',latin:'gawaz is-safar',meaning:'un passeport',kind:'Groupe nominal masculin'},
     {term:'أُوضَة',latin:'oḍa',meaning:'une chambre',kind:'Nom féminin'},
     {term:'الدَّوْر',latin:'id-dor',meaning:'l’étage',kind:'Nom masculin'},
     {term:'الفُطُور',latin:'il-fuṭur',meaning:'le petit-déjeuner',kind:'Nom masculin'},
     {term:'السِّعْر',latin:'is-se3r',meaning:'le prix',kind:'Nom masculin'},
     {term:'كَلِمَة السِّرّ',latin:'kelmet is-serr',meaning:'le mot de passe',kind:'Groupe nominal féminin'},
     {term:'يِسَاعِد',latin:'yisa3ed',meaning:'aider',kind:'Verbe',forms:'Présent : يساعد · Passé : ساعد · Futur : هيساعد'},
     {term:'يِكْتُب',latin:'yiktob',meaning:'écrire',kind:'Verbe',forms:'Présent : يكتب · Passé : كتب · Futur : هيكتب'},
     {term:'يِسْتَلِم',latin:'yist alem',meaning:'recevoir, récupérer',kind:'Verbe',forms:'Présent : يستلم · Passé : استلم · Futur : هيستلم'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « j’ai une réservation » ?',options:['عندي حجز','عندك حجز','في الدور'],accepted:['عندي حجز'],explanation:'عندي signifie « j’ai ».'},
     {type:'text',question:'Complétez : « pour deux nuits »',prompt:'لمدة ___',accepted:['ليلتين'],solution:'ليلتين',explanation:'ليلتين signifie « deux nuits ».'},
     {type:'text',question:'Demandez si le petit-déjeuner est compris dans le prix.',prompt:'الفطور داخل ___ السعر؟',accepted:['في'],solution:'في',explanation:'داخل في signifie « compris dans ».'},
     {type:'text',question:'Demandez : « Comment puis-je vous aider ? »',prompt:'أقدر أساعدك ___؟',accepted:['إزاي'],solution:'إزاي',explanation:'إزاي signifie « comment ».'}
    ]
   },
   5: {
    title:'Essayer et acheter un vêtement',
    setting:'Dans une boutique de vêtements au marché',
    dialogue:[
     {speaker:'La cliente',original:'مَسَا الخَيْرْ، عِنْدَكُمْ قَمِيصْ زَيّ دَهْ بِمَقَاسْ أَكْبَرْ؟',latin:'Masa l-kheir, 3andokom 2amis zayy dah b-me2as akbar?',fr:'Bonsoir, avez-vous une chemise comme celle-ci dans une taille plus grande ?'},
     {speaker:'Le vendeur',original:'أَيُوَهْ، عِنْدَنَا مِيدْيُومْ وَلَارْجْ. تِحِبِّي أَنَهِي مَقَاسْ؟',latin:'Aywa, 3andena medium w large. Tiḥebbi anhi me2as?',fr:'Oui, nous avons du M et du L. Quelle taille préférez-vous ?'},
     {speaker:'La cliente',original:'مُمْكِنْ أَجَرَّبْ المَقَاسْ اللَّارْجْ؟',latin:'Momkin agarreb il-me2as il-large?',fr:'Est-ce que je peux essayer la taille L ?'},
     {speaker:'Le vendeur',original:'طَبْعًا، الأُوضَة هُنَاكْ عَلَى اليَمِينْ.',latin:'Ṭab3an, il-oḍa henak 3ala il-yemin.',fr:'Bien sûr, la cabine est là-bas à droite.'},
     {speaker:'La cliente',original:'المَقَاسْ مُنَاسِبْ، بَسّ اللَّوْنْ مِشْ عَاجِبْنِي.',latin:'Il-me2as monaseb, bass il-lawn mish 3agebni.',fr:'La taille convient, mais je n’aime pas la couleur.'},
     {speaker:'Le vendeur',original:'عِنْدَنَا نَفْسْ القَمِيصْ بِاللَّوْنْ الأَزْرَقْ.',latin:'3andena nafs il-2amis bil-lawn il-azra2.',fr:'Nous avons la même chemise en bleu.'},
     {speaker:'La cliente',original:'حِلْوْ. بِكَامْ القَمِيصْ دَهْ؟',latin:'Helw. B kam il-2amis dah?',fr:'Joli. Combien coûte cette chemise ?'},
     {speaker:'Le vendeur',original:'بِمِيَّة وَخَمْسِينْ جُنَيْهْ.',latin:'Bi-miyya w khamsin geneh.',fr:'Cent cinquante livres.'},
     {speaker:'La cliente',original:'مُمْكِنْ تِعْمِلْهُ بِمِيَّة وَتَلَاتِينْ؟',latin:'Momkin ti3melu bi-miyya w talatin?',fr:'Vous pouvez me la faire à cent trente ?'},
     {speaker:'Le vendeur',original:'مَاشِي، عَشَانَكْ. تِحِبِّي تِدْفَعِي كَاشْ وَلَّا بِالكَارْتْ؟',latin:'Mashi, 3ashanak. Tiḥebbi tidfa3i cash walla bil-kart?',fr:'D’accord, pour vous. Vous préférez payer en espèces ou par carte ?'}
    ],
    grammar:[
     {title:'Comparer avec أكبر',example:'مقاس أكبر',explanation:'أكبر signifie « plus grand ». C’est un comparatif très courant ; أصغر signifie « plus petit ».'},
     {title:'Demander la permission avec ممكن',example:'ممكن أجرب؟',explanation:'ممكن suivi d’un verbe permet de demander si l’on peut faire quelque chose : « est-ce que je peux essayer ? ».'},
     {title:'Exprimer un contraste avec بس',example:'المقاس مناسب، بس اللون مش عاجبني',explanation:'بس signifie « mais ». Il introduit une réserve ou une opposition dans la conversation.'},
     {title:'Dire « combien coûte » avec بكام',example:'بكام القميص ده؟',explanation:'بكام signifie « à combien / combien coûte ». On l’emploie couramment dans les commerces.'},
     {title:'Proposer un moyen de paiement avec ولّا',example:'كاش ولّا بالكارت؟',explanation:'ولّا signifie « ou ». Il permet de proposer deux possibilités, ici les espèces ou la carte.'}
    ],
    vocabulary:[
     {term:'قَمِيص',latin:'2amis',meaning:'une chemise',kind:'Nom masculin'},
     {term:'مَقَاس',latin:'me2as',meaning:'une taille, une pointure',kind:'Nom masculin'},
     {term:'أُوضَة التَّجْرِيب',latin:'oḍet it-tagrib',meaning:'une cabine d’essayage',kind:'Groupe nominal féminin'},
     {term:'اللَّوْن',latin:'il-lawn',meaning:'la couleur',kind:'Nom masculin'},
     {term:'أَزْرَق',latin:'azra2',meaning:'bleu',kind:'Adjectif masculin'},
     {term:'مُنَاسِب',latin:'monaseb',meaning:'adapté, qui convient',kind:'Adjectif masculin'},
     {term:'كَاش',latin:'cash',meaning:'des espèces',kind:'Nom masculin invariable'},
     {term:'يِجَرَّب',latin:'yigarrab',meaning:'essayer',kind:'Verbe',forms:'Présent : يجرّب · Passé : جرّب · Futur : هيجرّب'},
     {term:'يِدْفَع',latin:'yidfa3',meaning:'payer',kind:'Verbe',forms:'Présent : يدفع · Passé : دفع · Futur : هيدفع'},
     {term:'يِعْجَب',latin:'yi3geb',meaning:'plaire',kind:'Verbe',forms:'Présent : يعجب · Passé : عجب · Futur : هيعجب'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « combien coûte » ?',options:['بكام','ممكن','بس'],accepted:['بكام'],explanation:'بكام sert à demander le prix.'},
     {type:'text',question:'Complétez : « une taille plus grande »',prompt:'مقاس ___',accepted:['أكبر'],solution:'أكبر',explanation:'أكبر signifie « plus grand ».'},
     {type:'text',question:'Traduisez : « Je peux essayer ? »',prompt:'ممكن ___؟',accepted:['أجرب'],solution:'أجرب',explanation:'ممكن suivi du verbe permet de demander la permission.'},
     {type:'text',question:'Demandez : « En espèces ou par carte ? »',prompt:'كاش ___ بالكارت؟',accepted:['ولّا','ولا'],solution:'ولّا',explanation:'ولّا introduit les deux moyens de paiement proposés.'}
    ]
   }
  },
  A2: {
  "1": {
    "title": "Acheter un billet de train pour Alexandrie",
    "setting": "À la gare Ramsès du Caire, au guichet des billets",
    "dialogue": [
      {
        "speaker": "Le voyageur",
        "original": "بَعْدَ إِذْنَكْ، عَايِزْ تَذْكَرَة لِلإِسْكَنْدَرِيَّة بُكْرَة الصُّبْحْ.",
        "latin": "Ba3d eznak, 3ayez tazkara lil-Iskandariyya bokra iṣ-ṣobḥ.",
        "fr": "Excusez-moi, je voudrais un billet pour Alexandrie demain matin."
      },
      {
        "speaker": "L’employé",
        "original": "تِحِبّ القِطَارْ السَّاعَة كَامْ؟",
        "latin": "Tiḥebb il-qiṭar is-sa3a kam?",
        "fr": "À quelle heure souhaitez-vous prendre le train ?"
      },
      {
        "speaker": "Le voyageur",
        "original": "فِيهْ قِطَارْ قَبْلَ التِّسْعَة؟",
        "latin": "Fiih qiṭar abl it-tis3a?",
        "fr": "Y a-t-il un train avant neuf heures ?"
      },
      {
        "speaker": "L’employé",
        "original": "أَيُوَهْ، فِيهْ قِطَارْ السَّاعَة تَمَانْ وَنُصّ، وَفِيهْ وَاحِدْ السَّاعَة عَشَرَة.",
        "latin": "Aywa, fiih qiṭar is-sa3a taman w noṣṣ, w fiih waḥed is-sa3a 3ashara.",
        "fr": "Oui, il y a un train à huit heures et demie, et un autre à dix heures."
      },
      {
        "speaker": "Le voyageur",
        "original": "هَاخُدْ تَذْكَرَة رَايِحْ جَايْ، لَوْ سَمَحْتْ.",
        "latin": "Haakhod tazkara rayiḥ gay, law samaḥt.",
        "fr": "Je vais prendre un aller-retour, s’il vous plaît."
      },
      {
        "speaker": "L’employé",
        "original": "دَرَجَة أُولَى وَلَّا تَانْيَة؟",
        "latin": "Daraga ula walla tanya?",
        "fr": "Première ou deuxième classe ?"
      },
      {
        "speaker": "Le voyageur",
        "original": "تَانْيَة، وَيَارِيتْ مَقْعَدْ جَنْبَ الشُّبَّاكْ.",
        "latin": "Tanya, w ya reit ma23ad ganb ish-shobbak.",
        "fr": "Deuxième classe, et si possible une place près de la fenêtre."
      },
      {
        "speaker": "L’employé",
        "original": "تَمَامْ. هَتِرْجَعْ إِمْتَى؟",
        "latin": "Tamam. Haterga3 emta?",
        "fr": "Très bien. Quand reviendrez-vous ?"
      },
      {
        "speaker": "Le voyageur",
        "original": "يَوْمَ الخَمِيسْ بَعْدَ الضُّهْرْ. التَّذْكَرَة بِكَامْ؟",
        "latin": "Yom il-khamis ba3d iḍ-ḍohr. It-tazkara bikam?",
        "fr": "Jeudi après-midi. Combien coûte le billet ?"
      },
      {
        "speaker": "L’employé",
        "original": "تِمَانْمِيَّة جُنَيْهْ. تِدْفَعْ كَاشْ وَلَّا بِالكَارْتْ؟",
        "latin": "Tamanmiyya geneh. Tidfa3 cash walla bil-kart?",
        "fr": "Huit cents livres. Vous payez en espèces ou par carte ?"
      }
    ],
    "grammar": [
      {
        "title": "Le futur avec هـ",
        "example": "هاخد تذكرة",
        "explanation": "Le préfixe هـ placé devant le verbe exprime le futur : هاخد (« je prendrai »), هرجع (« je reviendrai »)."
      },
      {
        "title": "Demander l’heure avec الساعة كام",
        "example": "القطار الساعة كام؟",
        "explanation": "الساعة كام signifie « à quelle heure ? ». La réponse peut être الساعة تمانية ونصّ (« à huit heures et demie »)."
      },
      {
        "title": "L’aller-retour avec رايح جاي",
        "example": "تذكرة رايح جاي",
        "explanation": "رايح جاي désigne un billet aller-retour."
      },
      {
        "title": "Exprimer un souhait avec يا ريت",
        "example": "ويا ريت مقعد جنب الشباك",
        "explanation": "يا ريت permet de formuler une préférence polie : « si possible / j’aimerais bien »."
      },
      {
        "title": "Demander le moment avec إمتى",
        "example": "هترجع إمتى؟",
        "explanation": "إمتى signifie « quand ? » et se place souvent à la fin de la question."
      }
    ],
    "vocabulary": [
      {
        "term": "تَذْكَرَة",
        "latin": "tazkara",
        "meaning": "un billet",
        "kind": "Nom féminin"
      },
      {
        "term": "قِطَار",
        "latin": "qiṭar",
        "meaning": "un train",
        "kind": "Nom masculin"
      },
      {
        "term": "مَحَطَّة",
        "latin": "maḥaṭṭa",
        "meaning": "une gare, une station",
        "kind": "Nom féminin"
      },
      {
        "term": "دَرَجَة أُولَى",
        "latin": "daraga ula",
        "meaning": "première classe",
        "kind": "Groupe nominal féminin"
      },
      {
        "term": "مَقْعَد",
        "latin": "ma2ad",
        "meaning": "un siège, une place assise",
        "kind": "Nom masculin"
      },
      {
        "term": "شُبَّاك",
        "latin": "shobbak",
        "meaning": "une fenêtre",
        "kind": "Nom masculin"
      },
      {
        "term": "رَايِح جَاي",
        "latin": "rayiḥ gay",
        "meaning": "aller-retour",
        "kind": "Expression"
      },
      {
        "term": "يِرْجَع",
        "latin": "yirga3",
        "meaning": "revenir",
        "kind": "Verbe",
        "forms": "Présent : يرجع · Passé : رجع · Futur : هيرجع"
      },
      {
        "term": "يِدْفَع",
        "latin": "yidfa3",
        "meaning": "payer",
        "kind": "Verbe",
        "forms": "Présent : يدفع · Passé : دفع · Futur : هيدفع"
      },
      {
        "term": "يِخُد",
        "latin": "yikhod",
        "meaning": "prendre",
        "kind": "Verbe",
        "forms": "Présent : ياخد · Passé : خد · Futur : هياخد"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quelle expression désigne un billet aller-retour ?",
        "options": [
          "رايح جاي",
          "جنب الشباك",
          "درجة تانية"
        ],
        "accepted": [
          "رايح جاي"
        ],
        "explanation": "رايح جاي désigne l’aller et le retour."
      },
      {
        "type": "text",
        "question": "Complétez : « Je prendrai un billet. »",
        "prompt": "___ تذكرة.",
        "accepted": [
          "هاخد"
        ],
        "solution": "هاخد",
        "explanation": "هـ marque ici le futur."
      },
      {
        "type": "text",
        "question": "Demandez « À quelle heure ? »",
        "prompt": "الساعة ___؟",
        "accepted": [
          "كام"
        ],
        "solution": "كام",
        "explanation": "الساعة كام signifie « à quelle heure ? »."
      },
      {
        "type": "text",
        "question": "Traduisez « si possible, près de la fenêtre ».",
        "prompt": "يا ريت مقعد ___ الشباك.",
        "accepted": [
          "جنب"
        ],
        "solution": "جنب",
        "explanation": "جنب signifie « à côté de / près de »."
      }
    ]
  },
  "2": {
    "title": "Acheter une carte SIM et un forfait Internet",
    "setting": "Dans une boutique de téléphonie au Caire",
    "dialogue": [
      {
        "speaker": "La cliente",
        "original": "مَسَا الخَيْرْ، مُحْتَاجَة خَطّ جَدِيدْ لِلْمُوبَايِلْ.",
        "latin": "Masa l-kheir, moḥtaga khaṭṭ gedid lil-mobayel.",
        "fr": "Bonsoir, j’ai besoin d’une nouvelle ligne pour mon téléphone."
      },
      {
        "speaker": "Le vendeur",
        "original": "عِنْدِكْ خَطّ مَصْرِيّ قَبْلَ كِدَه؟",
        "latin": "3andik khaṭṭ maṣri abl kida?",
        "fr": "Avez-vous déjà eu une ligne égyptienne ?"
      },
      {
        "speaker": "La cliente",
        "original": "لَأْ، دِي أَوَّلْ مَرَّة. عَايْزَة كَمَانْ بَاقَة إِنْتَرْنِتْ.",
        "latin": "La2, di awwel marra. 3ayza kaman ba2et internet.",
        "fr": "Non, c’est la première fois. Je voudrais aussi un forfait Internet."
      },
      {
        "speaker": "Le vendeur",
        "original": "فِيهْ بَاقَة خَمْسَة جِيجَا وَبَاقَة عَشَرَة جِيجَا.",
        "latin": "Fiih ba2a khamsa giga w ba2a 3ashara giga.",
        "fr": "Il y a un forfait de cinq gigas et un forfait de dix gigas."
      },
      {
        "speaker": "La cliente",
        "original": "العَشَرَة جِيجَا صَالْحَة لِمُدَّة شَهْرْ؟",
        "latin": "Il-3ashara giga ṣalḥa lemoddet shahr?",
        "fr": "Les dix gigas sont-ils valables pendant un mois ?"
      },
      {
        "speaker": "Le vendeur",
        "original": "أَيُوَهْ، بَسّ البَاقَة مَا فِيهَاشْ مُكَالَمَاتْ.",
        "latin": "Aywa, bass il-ba2a mafihaash mokalemat.",
        "fr": "Oui, mais le forfait ne comprend pas les appels."
      },
      {
        "speaker": "La cliente",
        "original": "طَيِّبْ، أَقْدَرْ أَشْحَن رَصِيدْ بَعْدَ كِدَه؟",
        "latin": "Ṭayyeb, a2dar ashḥan raṣid ba3d kida?",
        "fr": "D’accord. Est-ce que je pourrai recharger du crédit ensuite ?"
      },
      {
        "speaker": "Le vendeur",
        "original": "طَبْعًا، مِنْ أَيّ مَاكِينَة أَوْ مِنْ عِنْدِنَا.",
        "latin": "Ṭab3an, men ayy makina aw men 3andena.",
        "fr": "Bien sûr, depuis n’importe quel distributeur ou chez nous."
      },
      {
        "speaker": "La cliente",
        "original": "إِيه الوَرَقْ المَطْلُوبْ عَشَانْ أَسَجِّلْ الخَطّ؟",
        "latin": "Eh il-wara2 il-maṭlub 3ashan asaggel il-khaṭṭ?",
        "fr": "Quels documents faut-il pour enregistrer la ligne ?"
      },
      {
        "speaker": "Le vendeur",
        "original": "جَوَازْ السَّفَرْ بِسّ، وَهَفَعَّلْهُولِكْ فِي دَقِيقَتِينْ.",
        "latin": "Gawaz is-safar bass, w hafa33alhulek fi da2i2tein.",
        "fr": "Seulement le passeport, et je vais l’activer pour vous en deux minutes."
      }
    ],
    "grammar": [
      {
        "title": "Exprimer un besoin avec محتاج / محتاجة",
        "example": "محتاجة خط جديد",
        "explanation": "محتاج est masculin et محتاجة féminin pour dire « avoir besoin de »."
      },
      {
        "title": "La première fois avec أول مرة",
        "example": "دي أول مرة",
        "explanation": "أول مرة signifie « la première fois »."
      },
      {
        "title": "Exprimer une durée avec لمدة",
        "example": "لمدة شهر",
        "explanation": "لمدة signifie « pendant / pour une durée de »."
      },
      {
        "title": "Nier avec ما...ش",
        "example": "ما فيهاش مكالمات",
        "explanation": "L’encadrement ما...ش forme une négation fréquente en égyptien."
      },
      {
        "title": "Exprimer le but avec عشان",
        "example": "عشان أسجل الخط",
        "explanation": "عشان signifie « pour / afin de » et introduit le but."
      }
    ],
    "vocabulary": [
      {
        "term": "خَطّ",
        "latin": "khaṭṭ",
        "meaning": "une ligne téléphonique",
        "kind": "Nom masculin"
      },
      {
        "term": "بَاقَة",
        "latin": "ba2a",
        "meaning": "un forfait",
        "kind": "Nom féminin"
      },
      {
        "term": "جِيجَا",
        "latin": "giga",
        "meaning": "un gigaoctet (usage courant)",
        "kind": "Nom féminin invariable"
      },
      {
        "term": "مُكَالَمَة",
        "latin": "mokalema",
        "meaning": "un appel téléphonique",
        "kind": "Nom féminin"
      },
      {
        "term": "رَصِيد",
        "latin": "raṣid",
        "meaning": "du crédit téléphonique",
        "kind": "Nom masculin"
      },
      {
        "term": "شَحْن",
        "latin": "shaḥn",
        "meaning": "une recharge",
        "kind": "Nom masculin"
      },
      {
        "term": "جَوَاز السَّفَر",
        "latin": "gawaz is-safar",
        "meaning": "un passeport",
        "kind": "Groupe nominal masculin"
      },
      {
        "term": "يِفَعَّل",
        "latin": "yifa33el",
        "meaning": "activer",
        "kind": "Verbe",
        "forms": "Présent : يفعّل · Passé : فعّل · Futur : هيفعّل"
      },
      {
        "term": "يِسَجِّل",
        "latin": "yisaggel",
        "meaning": "enregistrer",
        "kind": "Verbe",
        "forms": "Présent : يسجّل · Passé : سجّل · Futur : هيسجّل"
      },
      {
        "term": "يِشْحَن",
        "latin": "yishḥan",
        "meaning": "recharger",
        "kind": "Verbe",
        "forms": "Présent : يشحن · Passé : شحن · Futur : هيشحن"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quelle expression signifie « avoir besoin de » au féminin ?",
        "options": [
          "محتاجة",
          "مكالمة",
          "صالحة"
        ],
        "accepted": [
          "محتاجة"
        ],
        "explanation": "محتاجة est la forme féminine de « avoir besoin de »."
      },
      {
        "type": "text",
        "question": "Complétez : « pendant un mois »",
        "prompt": "لمدة ___",
        "accepted": [
          "شهر"
        ],
        "solution": "شهر",
        "explanation": "شهر signifie « mois »."
      },
      {
        "type": "text",
        "question": "Traduisez : « pour enregistrer la ligne »",
        "prompt": "عشان ___ الخط",
        "accepted": [
          "أسجل"
        ],
        "solution": "أسجل",
        "explanation": "عشان introduit le but ; أسجل signifie « j’enregistre »."
      },
      {
        "type": "text",
        "question": "Complétez la négation : « Le forfait ne comprend pas les appels. »",
        "prompt": "الباقة ما فيها___ مكالمات",
        "accepted": [
          "ش"
        ],
        "solution": "ش",
        "explanation": "La négation égyptienne encadre le verbe avec ما...ش."
      }
    ]
  },
  "3": {
    "title": "Organiser une excursion avec un guide",
    "setting": "Dans une agence locale, la veille d’une excursion",
    "dialogue": [
      {
        "speaker": "La voyageuse",
        "original": "إِحْنَا عَايْزِينْ نِعْمِلْ رِحْلَة لِلْفَيُّومْ يَوْمَ الجُمُعَة.",
        "latin": "Eḥna 3ayzin ni3mel reḥla lil-Fayyum yom il-gom3a.",
        "fr": "Nous voudrions faire une excursion au Fayoum vendredi."
      },
      {
        "speaker": "Le guide",
        "original": "تِحِبُّوا تِتْحَرَّكُوا مِنَ القَاهِرَة السَّاعَة كَامْ؟",
        "latin": "Tiḥebbu titḥarraku men il-Qahira is-sa3a kam?",
        "fr": "À quelle heure souhaitez-vous partir du Caire ?"
      },
      {
        "speaker": "La voyageuse",
        "original": "الأَحْسَن نِخْرُجْ بَدْرِي عَشَانْ نِلْحَقْ نِزُورْ البُحَيْرَة.",
        "latin": "Il-aḥsan nikhrog badri 3ashan nilḥa2 nizur il-buḥeira.",
        "fr": "Le mieux serait de partir tôt pour avoir le temps de visiter le lac."
      },
      {
        "speaker": "Le guide",
        "original": "مُمْكِنْ نِخْرُجْ السَّاعَة سِتَّة وَنُصّ، وَنِوْصَلْ قَبْلَ التِّسْعَة.",
        "latin": "Momkin nikhrog is-sa3a setta w noṣṣ, w niwṣal abl it-tis3a.",
        "fr": "Nous pouvons partir à six heures et demie et arriver avant neuf heures."
      },
      {
        "speaker": "La voyageuse",
        "original": "هَنِقْعُدْ قَدْ إِيهْ هُنَاكْ؟",
        "latin": "Han2o3od add eh henak?",
        "fr": "Combien de temps resterons-nous là-bas ?"
      },
      {
        "speaker": "Le guide",
        "original": "حَوَالَي سَاعَتِينْ، وَبَعْدَهَا هَنِرُوحْ لِوَادِي الرَّيَّانْ.",
        "latin": "Ḥawalay sa3tein, w ba3deha haneruḥ li-Wadi ir-Rayyan.",
        "fr": "Environ deux heures, puis nous irons à Wadi El Rayan."
      },
      {
        "speaker": "La voyageuse",
        "original": "هَلْ فِيهْ وَقْتْ لِلْغَدَا فِي مَكَانْ قَرِيبْ؟",
        "latin": "Hal fiih wa2t lil-ghada fi makan 2arib?",
        "fr": "Y aura-t-il le temps de déjeuner dans un endroit à proximité ?"
      },
      {
        "speaker": "Le guide",
        "original": "أَيُوَهْ، فِيهْ مَطْعَمْ بَلَدِيّ بِيِقَدِّمْ أَكْلْ مَحَلِّيّ.",
        "latin": "Aywa, fiih maṭ3am baladi biy2addem akl maḥalli.",
        "fr": "Oui, il y a un restaurant traditionnel qui sert des plats locaux."
      },
      {
        "speaker": "La voyageuse",
        "original": "حِلْوْ. السِّعْرْ شَامِلْ المُوَاصَلَاتْ وَتَذَاكِرْ الدُّخُولْ؟",
        "latin": "Helw. Is-se3r shamel il-mowaṣalat w tazaker id-dokhul?",
        "fr": "Très bien. Le prix comprend-il le transport et les billets d’entrée ?"
      },
      {
        "speaker": "Le guide",
        "original": "المُوَاصَلَاتْ وَالتَّذَاكِرْ آهْ، الغَدَا لَأْ. هَبَعَتْلَكُمْ التَّفَاصِيلْ عَلَى الوَاتْسَابْ.",
        "latin": "Il-mowaṣalat wit-tazaker ah, il-ghada la2. Hab3atlakom it-tafaṣil 3ala il-Watsab.",
        "fr": "Le transport et les billets, oui ; le déjeuner, non. Je vous enverrai les détails sur WhatsApp."
      }
    ],
    "grammar": [
      {
        "title": "Exprimer un souhait collectif avec عايزين",
        "example": "إحنا عايزين نعمل رحلة",
        "explanation": "عايزين est le pluriel de عايز ; il est suivi du verbe à l’inaccompli."
      },
      {
        "title": "Faire une suggestion avec الأحسن",
        "example": "الأحسن نخرج بدري",
        "explanation": "الأحسن signifie « le mieux » et permet de proposer une option."
      },
      {
        "title": "Exprimer le but avec عشان",
        "example": "عشان نلحق نزور البحيرة",
        "explanation": "عشان introduit le but ; نلحق signifie ici « avoir le temps de »."
      },
      {
        "title": "Demander une durée avec قد إيه",
        "example": "هنقعد قد إيه؟",
        "explanation": "قد إيه signifie « combien / quelle quantité » ; avec un verbe de durée, la question porte sur le temps."
      },
      {
        "title": "Dire ce qui est inclus avec شامل",
        "example": "السعر شامل المواصلات؟",
        "explanation": "شامل signifie « qui comprend / inclus »."
      }
    ],
    "vocabulary": [
      {
        "term": "رِحْلَة",
        "latin": "reḥla",
        "meaning": "une excursion, un voyage",
        "kind": "Nom féminin"
      },
      {
        "term": "بُحَيْرَة",
        "latin": "buḥeira",
        "meaning": "un lac",
        "kind": "Nom féminin"
      },
      {
        "term": "وَادِي",
        "latin": "wadi",
        "meaning": "une vallée",
        "kind": "Nom masculin"
      },
      {
        "term": "مُرْشِد",
        "latin": "morshed",
        "meaning": "un guide",
        "kind": "Nom masculin"
      },
      {
        "term": "المُوَاصَلَات",
        "latin": "il-mowaṣalat",
        "meaning": "les transports",
        "kind": "Nom féminin pluriel"
      },
      {
        "term": "تَذْكَرَة دُخُول",
        "latin": "tazkarit dokhul",
        "meaning": "un billet d’entrée",
        "kind": "Groupe nominal féminin"
      },
      {
        "term": "تَفَاصِيل",
        "latin": "tafaṣil",
        "meaning": "des détails",
        "kind": "Nom pluriel"
      },
      {
        "term": "يِلْحَق",
        "latin": "yilḥa2",
        "meaning": "avoir le temps, réussir à temps",
        "kind": "Verbe",
        "forms": "Présent : يلحق · Passé : لحق · Futur : هيلحق"
      },
      {
        "term": "يِوْصَل",
        "latin": "yewṣal",
        "meaning": "arriver",
        "kind": "Verbe",
        "forms": "Présent : يوصل · Passé : وصل · Futur : هيوصل"
      },
      {
        "term": "يِقَدِّم",
        "latin": "yi2addem",
        "meaning": "servir, présenter",
        "kind": "Verbe",
        "forms": "Présent : يقدّم · Passé : قدّم · Futur : هيقدّم"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quelle expression signifie « le mieux » ?",
        "options": [
          "الأحسن",
          "قد إيه",
          "بعدها"
        ],
        "accepted": [
          "الأحسن"
        ],
        "explanation": "الأحسن sert à faire une suggestion."
      },
      {
        "type": "text",
        "question": "Complétez : « Nous voulons faire une excursion. »",
        "prompt": "إحنا ___ نعمل رحلة.",
        "accepted": [
          "عايزين"
        ],
        "solution": "عايزين",
        "explanation": "عايزين est la forme plurielle de « vouloir »."
      },
      {
        "type": "text",
        "question": "Demandez « Combien de temps resterons-nous ? »",
        "prompt": "هنقعد ___ إيه؟",
        "accepted": [
          "قد"
        ],
        "solution": "قد",
        "explanation": "قد إيه demande une quantité ou une durée."
      },
      {
        "type": "text",
        "question": "Traduisez « Le prix comprend le transport. »",
        "prompt": "السعر ___ المواصلات.",
        "accepted": [
          "شامل"
        ],
        "solution": "شامل",
        "explanation": "شامل signifie « qui comprend / inclus »."
      }
    ]
  },
  "4": {
    "title": "Signaler un problème dans une location",
    "setting": "Dans un appartement loué pour quelques jours",
    "dialogue": [
      {
        "speaker": "La locataire",
        "original": "مَسَا الخَيْرْ، فِيهْ مُشْكِلَة صَغَيَّرَة فِي الشَّقَّة.",
        "latin": "Masa l-kheir, fiih moshkela ṣoghayyara fish-sha22a.",
        "fr": "Bonsoir, il y a un petit problème dans l’appartement."
      },
      {
        "speaker": "Le propriétaire",
        "original": "خَيْرْ، فِيهْ إِيه؟",
        "latin": "Kheir, fiih eh?",
        "fr": "Qu’y a-t-il ?"
      },
      {
        "speaker": "La locataire",
        "original": "السَّخَّانْ مَشْ شَغَّالْ، وَالمَيَّة السَّاخْنَة مَقْطُوعَة.",
        "latin": "Is-sakhkhan mish shaghghal, wil-mayya s-sakhna ma2ṭu3a.",
        "fr": "Le chauffe-eau ne fonctionne pas et l’eau chaude est coupée."
      },
      {
        "speaker": "Le propriétaire",
        "original": "جَرَّبْتِي تِفْصِلِي الفِيشَة وَتِرَكِّبِيهَا تَانِي؟",
        "latin": "Garrabti tefṣili il-fisha w terakkebiha tani?",
        "fr": "Avez-vous essayé de débrancher la prise puis de la rebrancher ?"
      },
      {
        "speaker": "La locataire",
        "original": "أَيُوَهْ، بَسّ مَفِيشْ أَيّ تَغْيِيرْ.",
        "latin": "Aywa, bass mafish ayy taghyir.",
        "fr": "Oui, mais cela n’a rien changé."
      },
      {
        "speaker": "Le propriétaire",
        "original": "مَعْلِشْ، هَبَعَتْلَكْ فَنِّيّ يِبُصّ عَلَيْهَا.",
        "latin": "Ma3lesh, hab3atlek fanni yiboṣṣ 3aleha.",
        "fr": "Désolé, je vais vous envoyer un technicien pour regarder."
      },
      {
        "speaker": "La locataire",
        "original": "مُمْكِنْ يِيْجِي قَبْلَ السَّاعَة سِتَّة؟",
        "latin": "Momkin yigi abl is-sa3a setta?",
        "fr": "Pourrait-il venir avant six heures ?"
      },
      {
        "speaker": "Le propriétaire",
        "original": "هَكَلِّمُهْ دِلْوَقْتِي وَأَشُوفْ. أَنْتِي مَوْجُودَة فِي البَيْتْ؟",
        "latin": "Hakallemo delwa2ti w ashuf. Enti mawguuda fil-bet?",
        "fr": "Je vais l’appeler tout de suite et voir. Êtes-vous à l’appartement ?"
      },
      {
        "speaker": "La locataire",
        "original": "أَيُوَهْ، هَفْضَلْ هُنَا لِحَدّ السَّاعَة سَبْعَة.",
        "latin": "Aywa, hafḍal hina leḥadd is-sa3a sab3a.",
        "fr": "Oui, je resterai ici jusqu’à sept heures."
      },
      {
        "speaker": "Le propriétaire",
        "original": "تَمَامْ، هَبَعَتْلَكْ رِسَالَة أَوَّلْ مَا أَأَكِّدْ المِيعَادْ.",
        "latin": "Tamam, hab3atlek resala awwel ma a2akked il-mi3ad.",
        "fr": "Très bien, je vous enverrai un message dès que j’aurai confirmé l’heure."
      }
    ],
    "grammar": [
      {
        "title": "Signaler un problème avec فيه مشكلة",
        "example": "فيه مشكلة في الشقة",
        "explanation": "فيه signifie « il y a » et permet d’introduire un problème."
      },
      {
        "title": "Nier un état avec مش",
        "example": "السخان مش شغال",
        "explanation": "مش placé avant un adjectif ou un participe nie un état."
      },
      {
        "title": "Demander si une action a été essayée avec جرّبت",
        "example": "جربتي تفصلي الفيشة؟",
        "explanation": "جرّبت suivi d’un verbe permet de demander si quelqu’un a essayé de faire quelque chose."
      },
      {
        "title": "Parler du futur avec هـ",
        "example": "هبعتلك فني",
        "explanation": "Le préfixe هـ exprime le futur : هبعتلك (« je vous enverrai »)."
      },
      {
        "title": "Exprimer « dès que » avec أول ما",
        "example": "أول ما أأكد الميعاد",
        "explanation": "أول ما signifie « dès que / aussitôt que »."
      }
    ],
    "vocabulary": [
      {
        "term": "شَقَّة",
        "latin": "sha22a",
        "meaning": "un appartement",
        "kind": "Nom féminin"
      },
      {
        "term": "سَخَّان",
        "latin": "sakhkhan",
        "meaning": "un chauffe-eau",
        "kind": "Nom masculin"
      },
      {
        "term": "مَيَّة سَاخْنَة",
        "latin": "mayya sakhna",
        "meaning": "de l’eau chaude",
        "kind": "Groupe nominal féminin"
      },
      {
        "term": "فِيشَة",
        "latin": "fisha",
        "meaning": "une prise électrique",
        "kind": "Nom féminin"
      },
      {
        "term": "فَنِّيّ",
        "latin": "fanni",
        "meaning": "un technicien",
        "kind": "Nom masculin"
      },
      {
        "term": "مُشْكِلَة",
        "latin": "moshkela",
        "meaning": "un problème",
        "kind": "Nom féminin"
      },
      {
        "term": "مِيعَاد",
        "latin": "mi3ad",
        "meaning": "un horaire, un rendez-vous",
        "kind": "Nom masculin"
      },
      {
        "term": "يِفْصِل",
        "latin": "yifṣel",
        "meaning": "débrancher, couper",
        "kind": "Verbe",
        "forms": "Présent : يفصل · Passé : فصل · Futur : هيفصل"
      },
      {
        "term": "يِرَكِّب",
        "latin": "yirakkeb",
        "meaning": "brancher, installer",
        "kind": "Verbe",
        "forms": "Présent : يركّب · Passé : ركّب · Futur : هيركّب"
      },
      {
        "term": "يِأَكِّد",
        "latin": "yi2akked",
        "meaning": "confirmer",
        "kind": "Verbe",
        "forms": "Présent : يأكّد · Passé : أكّد · Futur : هيأكّد"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quelle expression signifie « il y a un problème » ?",
        "options": [
          "فيه مشكلة",
          "مش شغال",
          "أول ما"
        ],
        "accepted": [
          "فيه مشكلة"
        ],
        "explanation": "فيه مشكلة introduit un problème."
      },
      {
        "type": "text",
        "question": "Complétez : « Le chauffe-eau ne fonctionne pas. »",
        "prompt": "السخان ___ شغال.",
        "accepted": [
          "مش"
        ],
        "solution": "مش",
        "explanation": "مش nie l’état شغال (« en marche »)."
      },
      {
        "type": "text",
        "question": "Traduisez : « Je vais vous envoyer un technicien. »",
        "prompt": "___ لك فني.",
        "accepted": [
          "هبعت"
        ],
        "solution": "هبعت",
        "explanation": "هبعت est le futur de « envoyer » à la première personne."
      },
      {
        "type": "text",
        "question": "Complétez : « dès que je confirme l’horaire »",
        "prompt": "أول ما ___ الميعاد",
        "accepted": [
          "أأكد"
        ],
        "solution": "أأكد",
        "explanation": "أول ما signifie « dès que »."
      }
    ]
  },
  "5": {
    "title": "Raconter une visite et donner son avis",
    "setting": "Le soir, deux amies parlent d’une visite au musée",
    "dialogue": [
      {
        "speaker": "Mona",
        "original": "رُحْتِي المَتْحَفْ الجَدِيدْ اللِّي فَتَحْ؟",
        "latin": "Roḥti il-matḥaf il-gedid illi feteḥ?",
        "fr": "Tu es allée au nouveau musée qui a ouvert ?"
      },
      {
        "speaker": "Salma",
        "original": "أَيُوَهْ، رُحْتُهْ أَمْبَارِحْ مَعَ أُخْتِي.",
        "latin": "Aywa, roḥto embareḥ ma3 okhti.",
        "fr": "Oui, j’y suis allée hier avec ma sœur."
      },
      {
        "speaker": "Mona",
        "original": "عَجَبِكْ؟ كَانْ زَحْمَة؟",
        "latin": "3agebik? Kan zaḥma?",
        "fr": "Ça t’a plu ? Il y avait du monde ?"
      },
      {
        "speaker": "Salma",
        "original": "عَجَبْنِي جِدًّا، بَسّ كَانْ فِيهْ نَاسْ كْتِيرْ فِي الأَوَّلْ.",
        "latin": "3agebni geddan, bass kan fiih nas ketir fil-awwel.",
        "fr": "Ça m’a beaucoup plu, mais il y avait beaucoup de monde au début."
      },
      {
        "speaker": "Mona",
        "original": "إِيه أَكْتَرْ حَاجَة لَفَتَتْ نَظَرِكْ؟",
        "latin": "Eh aktar ḥaga lafatet naẓarek?",
        "fr": "Qu’est-ce qui a le plus attiré ton attention ?"
      },
      {
        "speaker": "Salma",
        "original": "القَاعَة اللِّي فِيهَا الآثَارْ القَدِيمَة. الشَّرْحْ كَانْ وَاضِحْ.",
        "latin": "Il-2a3a illi fiha il-atar il-2adima. Ish-sharḥ kan waḍeḥ.",
        "fr": "La salle qui présente les antiquités. Les explications étaient claires."
      },
      {
        "speaker": "Mona",
        "original": "قَعَدْتِي قَدّ إِيهْ؟",
        "latin": "2a3adti add eh?",
        "fr": "Combien de temps es-tu restée ?"
      },
      {
        "speaker": "Salma",
        "original": "تَقْرِيبًا تَلَاتْ سَاعَاتْ، وَمَا حَسِّيتْشْ بِالوَقْتْ.",
        "latin": "Ta2riban talat sa3at, w ma ḥassitsh bil-wa2t.",
        "fr": "Environ trois heures, et je n’ai pas vu le temps passer."
      },
      {
        "speaker": "Mona",
        "original": "طَيِّبْ، هَتِنْصَحِينِي أَرُوحْ؟",
        "latin": "Ṭayyeb, hatenṣaḥini aruḥ?",
        "fr": "Alors, me conseillerais-tu d’y aller ?"
      },
      {
        "speaker": "Salma",
        "original": "طَبْعًا، بَسّ احْجِزِي التَّذْكَرَة أُونْلَايْنْ عَشَانْ مَتِسْتَنِّيشْ فِي الطَّابُورْ.",
        "latin": "Ṭab3an, bass eḥgezi it-tazkara online 3ashan matistannish fiṭ-ṭabur.",
        "fr": "Bien sûr, mais réserve ton billet en ligne pour ne pas attendre dans la file."
      }
    ],
    "grammar": [
      {
        "title": "Relier un nom avec اللي",
        "example": "المتحف الجديد اللي فتح",
        "explanation": "اللي est un pronom relatif courant, équivalent à « qui / que »."
      },
      {
        "title": "Raconter une expérience passée avec رحت",
        "example": "رحت المتحف امبارح",
        "explanation": "رحت est le passé de « aller » à la première personne ; امبارح signifie « hier »."
      },
      {
        "title": "Exprimer une quantité approximative avec تقريبًا",
        "example": "تقريبًا تلات ساعات",
        "explanation": "تقريبًا signifie « environ / à peu près » et précède la quantité."
      },
      {
        "title": "Nier au passé avec ما...ش",
        "example": "ما حسيتش بالوقت",
        "explanation": "ما...ش encadre le verbe pour former la négation au passé."
      },
      {
        "title": "Donner un conseil avec أنصحك",
        "example": "هتنصحيني أروح؟",
        "explanation": "نصح suivi d’un pronom signifie « conseiller à quelqu’un »."
      }
    ],
    "vocabulary": [
      {
        "term": "مَتْحَف",
        "latin": "matḥaf",
        "meaning": "un musée",
        "kind": "Nom masculin"
      },
      {
        "term": "آثَار",
        "latin": "atar",
        "meaning": "des antiquités, des vestiges",
        "kind": "Nom pluriel"
      },
      {
        "term": "قَاعَة",
        "latin": "2a3a",
        "meaning": "une salle",
        "kind": "Nom féminin"
      },
      {
        "term": "شَرْح",
        "latin": "sharḥ",
        "meaning": "une explication",
        "kind": "Nom masculin"
      },
      {
        "term": "زَحْمَة",
        "latin": "zaḥma",
        "meaning": "la foule, l’affluence",
        "kind": "Nom féminin"
      },
      {
        "term": "طَابُور",
        "latin": "ṭabur",
        "meaning": "une file d’attente",
        "kind": "Nom masculin"
      },
      {
        "term": "تَقْرِيبًا",
        "latin": "ta2riban",
        "meaning": "environ",
        "kind": "Adverbe"
      },
      {
        "term": "يِلْفِت",
        "latin": "yilfet",
        "meaning": "attirer (l’attention)",
        "kind": "Verbe",
        "forms": "Présent : يلفت · Passé : لفت · Futur : هيلفت"
      },
      {
        "term": "يِنْصَح",
        "latin": "yinṣaḥ",
        "meaning": "conseiller",
        "kind": "Verbe",
        "forms": "Présent : ينصح · Passé : نصح · Futur : هينصح"
      },
      {
        "term": "يِحْجِز",
        "latin": "yiḥgez",
        "meaning": "réserver",
        "kind": "Verbe",
        "forms": "Présent : يحجز · Passé : حجز · Futur : هيحجز"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quel mot signifie « qui / que » dans une proposition relative ?",
        "options": [
          "اللي",
          "تقريبًا",
          "زحمة"
        ],
        "accepted": [
          "اللي"
        ],
        "explanation": "اللي relie le nom à une proposition relative."
      },
      {
        "type": "text",
        "question": "Complétez : « environ trois heures »",
        "prompt": "___ تلات ساعات",
        "accepted": [
          "تقريبًا"
        ],
        "solution": "تقريبًا",
        "explanation": "تقريبًا signifie « environ »."
      },
      {
        "type": "text",
        "question": "Traduisez : « Je n’ai pas vu le temps passer. »",
        "prompt": "ما ___ش بالوقت",
        "accepted": [
          "حسيت"
        ],
        "solution": "حسيت",
        "explanation": "ما حسيتش est la négation au passé de « je n’ai pas senti »."
      },
      {
        "type": "text",
        "question": "Conseiller à une amie de réserver le billet.",
        "prompt": "أنصحك ___ التذكرة.",
        "accepted": [
          "تحجزي"
        ],
        "solution": "تحجزي",
        "explanation": "أنصحك est suivi du verbe indiquant l’action conseillée ; تحجزي est la forme adressée à une femme."
      }
    ]
  }
},
  B1: {
   1: {
    title:'Régler un problème de réservation',
    setting:'À la réception d’un hôtel à Alexandrie',
    dialogue:[
     {speaker:'Le voyageur',original:'مَسَاءُ الْخَيْرْ، أَنَا عِنْدِي حَجْزْ لِلْنْهَارْدَهْ، بَسّ لَقِيتْ إِنَّ الْأُوضَة مِشْ زَيّ مَا كَانْ مَكْتُوبْ فِي الْمَوْقِعْ.',latin:'Masa l-kheir, ana 3andi ḥagz lin-naharda, bass la2eit inn il-oḍa mish zayy ma kan maktub fil-maw2e3.',fr:'Bonsoir, j’ai une réservation pour aujourd’hui, mais j’ai constaté que la chambre ne correspond pas à ce qui était indiqué sur le site.'},
     {speaker:'La réceptionniste',original:'مُمْكِنْ تِوَضَّحْ لِي إِيهْ اللِّي مُخْتَلِفْ بِالظَّبْطْ؟',latin:'Momkin tewaḍḍaḥ li eh illi mokhtalef biz-zabṭ?',fr:'Pourriez-vous m’expliquer précisément ce qui est différent ?'},
     {speaker:'Le voyageur',original:'أَنَا طَالِبْ أُوضَة بِتِطِلّ عَلَى الْبَحْرْ، وَالْأُوضَة اللِّي اسْتَلَمْتُهَا بَتِبُصّ عَلَى الْمَنْوَرْ.',latin:'Ana ṭaleb oḍa betṭell 3al-baḥr, wil-oḍa illi istalamtaha betboṣṣ 3al-manwar.',fr:'J’ai demandé une chambre avec vue sur la mer, mais celle qu’on m’a attribuée donne sur la cour intérieure.'},
     {speaker:'La réceptionniste',original:'عِنْدَكَ حَقّ، الْوَصْفْ فِي الْحَجْزْ فِعْلًا فِيهْ إِطْلَالَة عَلَى الْبَحْرْ.',latin:'3andak ḥa22, il-waṣf fil-ḥagz fe3lan fih eṭlala 3al-baḥr.',fr:'Vous avez raison, la description de la réservation mentionne bien une vue sur la mer.'},
     {speaker:'Le voyageur',original:'أَنَا مِشْ عَايِزْ أِعْمِلْ مُشْكِلَة، بَسّ يِهِمِّنِي نِلَاقِي حَلّ مُنَاسِبْ.',latin:'Ana mish 3ayez a3mel moshkela, bass yehimmeni nela2i ḥall monaseb.',fr:'Je ne cherche pas à faire d’histoires, mais j’aimerais que nous trouvions une solution adaptée.'},
     {speaker:'La réceptionniste',original:'حَاضِرْ، هَشُوفْ إِذَا فِيهْ أُوضَة تَانْيَة فَاضْيَة فِي نَفْسِ الدَّرَجَة.',latin:'Ḥaḍer, hashuf iza fih oḍa tanya faḍya fin-nafs id-daraga.',fr:'Bien sûr, je vais vérifier s’il y a une autre chambre disponible dans la même catégorie.'},
     {speaker:'Le voyageur',original:'وَلَوْ مَفِيشْ، مُمْكِنْ نِتَّفِقْ عَلَى تَخْفِيضْ فِي السِّعْرْ؟',latin:'W law mafish, momkin nettafe2 3ala takhfiḍ fis-se3r?',fr:'Et s’il n’y en a pas, pourrions-nous convenir d’une réduction du prix ?'},
     {speaker:'La réceptionniste',original:'أَقْدَرْ أَعْرِضْ عَلَيْكَ تَخْفِيضْ عَشَرَة فِي الْمِيَّة، أَوْ نِنْقِلَكْ بُكْرَهْ لَمَّا تِفْضَى أُوضَة مُنَاسِبَة.',latin:'A2dar a3reḍ 3alek takhfiḍ 3ashara fil-meyya, aw nen2elak bokra lamma tefḍa oḍa monaseba.',fr:'Je peux vous proposer une réduction de dix pour cent, ou vous transférer demain lorsqu’une chambre convenable se libérera.'},
     {speaker:'Le voyageur',original:'فَضَّلْتْ إِنِّي أِسْتَنَّى لِبُكْرَهْ، طَالَمَا هَتِكُونْ فِيهْ أُوضَة عَلَى الْبَحْرْ.',latin:'Faḍḍalt inni astanna lebokra, ṭalama hatekun fih oḍa 3al-baḥr.',fr:'Je préfère attendre demain, à condition qu’une chambre donnant sur la mer soit disponible.'},
     {speaker:'La réceptionniste',original:'اتَّفَقْنَا. هَسَجِّلْ الْمُلَاحَظَة وَهَكَلِّمَكْ أَوَّلْ مَا الْأُوضَة تِجْهَزْ.',latin:'Etfa2na. Hasaggel il-molaḥaẓa w hakallemak awwel ma l-oḍa tegehhez.',fr:'Entendu. Je vais noter votre demande et vous appeler dès que la chambre sera prête.'}
    ],
    grammar:[
     {title:'Exprimer un contraste avec بسّ',example:'الحجز كان واضح، بسّ الأوضة مختلفة',explanation:'بسّ introduit une opposition proche de « mais ». Il est très courant à l’oral et relie deux propositions sans changer leur ordre.'},
     {title:'Rapporter une information avec إنّ',example:'لقيت إنّ الأوضة مختلفة',explanation:'إنّ introduit le contenu constaté ou rapporté : « j’ai découvert que… ». Après un verbe comme لقيت, il permet d’énoncer le fait découvert.'},
     {title:'Parler d’une condition avec لو',example:'ولو مفيش، نتفق على حل',explanation:'لو introduit une condition envisagée : « si… ». Dans une hypothèse réelle ou possible, la proposition qui suit donne la conséquence envisagée.'},
     {title:'Exprimer une préférence avec فضّلت إنّي',example:'فضّلت إنّي أستنى لبكره',explanation:'فضّلت إنّي + verbe exprime « j’ai préféré… ». Le verbe qui suit reste à la première personne avec أـ.'},
     {title:'Situer une action dès qu’elle se produit avec أول ما',example:'هكلمك أول ما الأوضة تجهز',explanation:'أول ما signifie « dès que ». Il introduit le moment où l’action principale aura lieu ; le futur est souvent marqué par هـ dans la proposition principale.'}
    ],
    vocabulary:[
     {term:'حَجْزْ',latin:'ḥagz',meaning:'réservation',kind:'Nom masculin'},
     {term:'وَصْفْ',latin:'waṣf',meaning:'description',kind:'Nom masculin'},
     {term:'مُخْتَلِفْ',latin:'mokhtalef',meaning:'différent',kind:'Adjectif'},
     {term:'مَنْوَرْ',latin:'manwar',meaning:'cour intérieure / puits de lumière',kind:'Nom masculin'},
     {term:'إِطْلَالَة',latin:'eṭlala',meaning:'vue, panorama',kind:'Nom féminin'},
     {term:'حَلّ',latin:'ḥall',meaning:'solution',kind:'Nom masculin'},
     {term:'تَخْفِيضْ',latin:'takhfiḍ',meaning:'réduction',kind:'Nom masculin'},
     {term:'دَرَجَة',latin:'daraga',meaning:'catégorie, niveau',kind:'Nom féminin'},
     {term:'يِنْقِل',latin:'yen2el',meaning:'transférer, déplacer',kind:'Verbe · Présent / passé / futur : ينقل / نقل / هينقل'},
     {term:'يِسَجِّل',latin:'yesaggel',meaning:'noter, enregistrer',kind:'Verbe · Présent / passé / futur : يسجل / سجّل / هيسجل'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression introduit une condition ?',options:['أول ما','لو','بسّ'],accepted:['لو'],explanation:'لو signifie « si » et introduit une condition.'},
     {type:'text',question:'Complétez : « J’ai découvert que la chambre est différente. »',prompt:'لقيت ___ الأوضة مختلفة',accepted:['إنّ','إن'],solution:'إنّ',explanation:'إنّ introduit le contenu de ce qui a été constaté.'},
     {type:'text',question:'Traduisez : « dès que la chambre sera prête »',prompt:'أول ما الأوضة ___',accepted:['تجهز','تِجْهَزْ'],solution:'تجهز',explanation:'أول ما signifie « dès que ».'},
     {type:'text',question:'Dites : « Je préfère attendre demain. »',prompt:'فضّلت إنّي ___ لبكره',accepted:['أستنى','استنى'],solution:'أستنى',explanation:'Après فضّلت إنّي, le verbe est à la première personne.'}
    ]
   },
   2: {
    title:'Organiser une excursion au Fayoum',
    setting:'Dans une agence locale, au Caire',
    dialogue:[
     {speaker:'La voyageuse',original:'إِحْنَا عَايْزِينْ نِقْضِي يَوْمْ فِي الْفَيُّومْ، وَنِزُورْ بَحِيرَة قَارُونْ وَوَادِي الرَّيَّانْ.',latin:'Eḥna 3ayzin ne2ḍi yom fil-Fayyum, w nezur baḥeret Qarun w Wadi er-Rayyan.',fr:'Nous aimerions passer une journée au Fayoum et visiter le lac Qaroun ainsi que Wadi El Rayan.'},
     {speaker:'L’agent',original:'مُمْكِنْ طَبْعًا. تِحِبُّوا تِرُوحُوا مَعَ جْرُوبْ وَلَّا تِفَضِّلُوا رِحْلَة خَاصَّة؟',latin:'Momkin ṭab3an. Teḥebbu teruḥu ma3a group walla tefaḍḍelu reḥla khaṣṣa?',fr:'Bien sûr. Préférez-vous partir avec un groupe ou organiser une excursion privée ?'},
     {speaker:'La voyageuse',original:'نِفَضِّلْ رِحْلَة خَاصَّة، عَشَانْ نِقْدَرْ نِوَقَّفْ فِي الْأَمَاكِنْ اللِّي تِعْجِبْنَا.',latin:'Nefaḍḍel reḥla khaṣṣa, 3ashan ne2dar newa22ef fil-amaken illi te3gebna.',fr:'Nous préférons une excursion privée afin de pouvoir nous arrêter dans les endroits qui nous plaisent.'},
     {speaker:'L’agent',original:'فِي الْحَالَة دِي، أَحْسَن نِخَلِّي الْعَرَبِيَّة مَعَاكُمْ طُولْ الْيَوْمْ.',latin:'Fil-ḥala di, aḥsan nekhalle l-3arabeyya ma3akom ṭul il-yom.',fr:'Dans ce cas, le mieux est de garder la voiture avec vous toute la journée.'},
     {speaker:'La voyageuse',original:'هَلْ الطَّرِيقْ بِيِاخُدْ وَقْتْ طَوِيلْ مِنَ الْقَاهِرَة؟',latin:'Hal iṭ-ṭari2 biyakhod wa2t ṭawil men il-Qahera?',fr:'Le trajet prend-il beaucoup de temps depuis Le Caire ?'},
     {speaker:'L’agent',original:'حَوَالَي سَاعَتِينْ، عَلَى حَسَبْ الزَّحْمَة. لَوْ خَرَجْتُوا بَدْرِي هَتِلْحَقُوا تِشُوفُوا أَكْتَرْ مِنْ مَكَانْ.',latin:'Ḥawalay sa3tein, 3ala ḥasab iz-zaḥma. Law kharagtou badri hatelḥa2u teshufu aktar men makan.',fr:'Environ deux heures, selon la circulation. Si vous partez tôt, vous aurez le temps de voir plusieurs endroits.'},
     {speaker:'La voyageuse',original:'مُمْكِنْ نِخَلِّي الْغَدَا فِي مَطْعَمْ مَحَلِّي بَدَلْ مَا نِاكُلْ فِي مَكَانْ سِيَاحِي؟',latin:'Momkin nekhalle l-ghada fi maṭ3am maḥalli badal ma nakol fi makan siyaḥi?',fr:'Peut-on prévoir le déjeuner dans un restaurant local plutôt que dans un endroit touristique ?'},
     {speaker:'L’agent',original:'طَبْعًا، وَأَنَا أَرَشَّحْ لَكُمْ مَطْعَمْ صُغَيَّرْ بِيِقَدِّمْ أَكْلْ بَلَدِي.',latin:'Ṭab3an, w ana arashaḥ lakom maṭ3am ṣoghayyar biy2addem akl baladi.',fr:'Bien sûr, et je peux vous recommander un petit restaurant qui sert des plats traditionnels.'},
     {speaker:'La voyageuse',original:'كَوَيِّسْ. ابْعَتْلَنَا بَرْنَامَجْ وَالسِّعْرْ مُفَصَّلْ، لَوْ سَمَحْتْ.',latin:'Kowayyes. Eb3at-lena barnameg wis-se3r mof aṣṣal, law samaḥt.',fr:'Très bien. Envoyez-nous le programme et le détail du prix, s’il vous plaît.'},
     {speaker:'L’agent',original:'حَاضِرْ، هَبْعَتْهُمْ لَكُمْ اللَّيْلَة، وَتِقْدَرُوا تِأَكِّدُوا الْحَجْزْ بَعْدْ مَا تِرَاجِعُوهْ.',latin:'Ḥaḍer, hab3athom lakom il-leila, w te2daru te2akkedu l-ḥagz ba3d ma terage3uh.',fr:'Entendu, je vous les enverrai ce soir et vous pourrez confirmer la réservation après l’avoir consulté.'}
    ],
    grammar:[
     {title:'Exprimer un objectif avec عشان',example:'عشان نقدر نقف',explanation:'عشان signifie « pour / afin de / parce que » selon le contexte. Ici, il introduit le but de l’excursion.'},
     {title:'Exprimer une préférence collective avec نفضّل',example:'نفضّل رحلة خاصة',explanation:'نفضّل est la première personne du pluriel de « préférer ». Le préfixe نـ marque ici « nous ».'},
     {title:'Nuancer une durée avec حوالي',example:'حوالي ساعتين',explanation:'حوالي signifie « environ ». Il précède directement la quantité estimée.'},
     {title:'Exprimer une alternative avec بدل ما',example:'بدل ما ناكل في مكان سياحي',explanation:'بدل ما signifie « au lieu de ». Il est suivi d’un verbe et permet de comparer deux choix.'},
     {title:'Exprimer une succession avec بعد ما',example:'بعد ما تراجعوه',explanation:'بعد ما signifie « après que ». Il introduit une action qui doit être terminée avant la suivante.'}
    ],
    vocabulary:[
     {term:'رِحْلَة',latin:'reḥla',meaning:'excursion, voyage',kind:'Nom féminin'},
     {term:'خَاصَّة',latin:'khaṣṣa',meaning:'privée, particulière',kind:'Adjectif'},
     {term:'بَحِيرَة',latin:'baḥera',meaning:'lac',kind:'Nom féminin'},
     {term:'زَحْمَة',latin:'zaḥma',meaning:'circulation dense, foule',kind:'Nom féminin'},
     {term:'بَدْرِي',latin:'badri',meaning:'tôt',kind:'Adverbe'},
     {term:'مَحَلِّي',latin:'maḥalli',meaning:'local',kind:'Adjectif'},
     {term:'بَرْنَامَج',latin:'barnameg',meaning:'programme',kind:'Nom masculin'},
     {term:'مُفَصَّل',latin:'mofaṣṣal',meaning:'détaillé',kind:'Adjectif'},
     {term:'يِرَشَّح',latin:'yerashaḥ',meaning:'recommander',kind:'Verbe · Présent / passé / futur : يرشح / رشّح / هيرشح'},
     {term:'يِأَكِّد',latin:'ye2akked',meaning:'confirmer',kind:'Verbe · Présent / passé / futur : يأكد / أكّد / هيأكد'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « au lieu de » ?',options:['بعد ما','بدل ما','عشان'],accepted:['بدل ما'],explanation:'بدل ما introduit une alternative : « au lieu de ».'},
     {type:'text',question:'Complétez : « afin que nous puissions nous arrêter »',prompt:'عشان ___ نقف',accepted:['نقدر'],solution:'نقدر',explanation:'نقدر signifie « nous pouvons ».'},
     {type:'text',question:'Traduisez : « environ deux heures »',prompt:'___ ساعتين',accepted:['حوالي'],solution:'حوالي',explanation:'حوالي introduit une quantité approximative.'},
     {type:'text',question:'Complétez : « après avoir consulté le programme »',prompt:'بعد ما ___ البرنامج',accepted:['تراجعوا','تراجعوه'],solution:'تراجعوه',explanation:'بعد ما introduit l’action préalable ; le pronom ـه renvoie au programme.'}
    ]
   },
   3: {
    title:'Négocier l’organisation du travail',
    setting:'Au bureau, pendant une réunion d’équipe',
    dialogue:[
     {speaker:'La responsable',original:'إِحْنَا مُحْتَاجِينْ نِرَاجِعْ مَوَاعِيدْ الشُّغْلْ، عَشَانْ فِيهْ ضَغْطْ زَايِدْ الْأُسْبُوعْ دَهْ.',latin:'Eḥna meḥtagin nerage3 maw3id ish-shoghl, 3ashan fih ḍaghṭ zayed il-osbu3 dah.',fr:'Nous devons revoir les horaires de travail, car la charge est plus importante cette semaine.'},
     {speaker:'Le collègue',original:'أَنَا مَعَاكِ، بَسّ تَغْيِيرْ الْمَوَاعِيدْ مِنْ غِيرْ مَا نِسْأَلْ الْفَرِيقْ مُمْكِنْ يِعْمِلْ مُشْكِلَة.',latin:'Ana ma3aki, bass taghyir il-mawa3id men gheir ma nes2al il-fari2 momkin ye3mel moshkela.',fr:'Je suis d’accord, mais changer les horaires sans consulter l’équipe risque de poser problème.'},
     {speaker:'La responsable',original:'عِنْدَكْ حَقّ. طَيِّبْ، إِيهْ رَأْيَكْ نِجَمِّعْ اقْتِرَاحَاتْهُمْ قَبْلْ مَا نِقَرِّرْ؟',latin:'3andak ḥa22. Ṭayyeb, eh ra2yak negamma3 e2teraḥathom 2abl ma ne2arrer?',fr:'Tu as raison. Que dirais-tu de recueillir leurs propositions avant de décider ?'},
     {speaker:'Le collègue',original:'دَهْ هَيِكُونْ أَفْضَلْ، خَاصَّة إِنَّ بَعْضْ النَّاسْ عِنْدَهُمْ مَسْؤُولِيَّاتْ عَائِلِيَّة.',latin:'Dah hayekun afḍal, khaṣṣa inn ba3ḍ in-nas 3andhom mas2uliyyat 3a2iliyya.',fr:'Ce serait préférable, d’autant que certaines personnes ont des responsabilités familiales.'},
     {speaker:'La responsable',original:'مُمْكِنْ نِطَبِّقْ النِّظَامْ الْجَدِيدْ تَجْرِبَة أُسْبُوعَيْنْ، وَبَعْدَهَا نِقَيِّمْ النَّتَايِجْ.',latin:'Momkin neṭabbe2 in-niẓam il-gedid tagrebet osbu3ein, w ba3daha ne2ayem in-natayeg.',fr:'Nous pourrions tester le nouveau système pendant deux semaines, puis en évaluer les résultats.'},
     {speaker:'Le collègue',original:'مَا عِنْدِيشْ مَانِعْ، بِشَرْطْ إِنَّ الْجَدْوَلْ يِتْبَعَتْ لِلْكُلّْ قَبْلْهَا بِوَقْتْ كَافِي.',latin:'Ma 3andish mane3, besharṭ inn il-gadwal yeteb3at lil-koll 2ablaha bewa2t kafi.',fr:'Cela me convient, à condition que le planning soit envoyé à tout le monde suffisamment à l’avance.'},
     {speaker:'La responsable',original:'هَطْلُبْ مِنْ كُلّ وَاحِدْ يِبْعَتْ تَفْضِيلَاتُهْ قَبْلْ نِهَايَة الْيَوْمْ.',latin:'Haṭlob men koll waḥed yeb3at tafḍilato 2abl nehayet il-yom.',fr:'Je demanderai à chacun d’envoyer ses préférences avant la fin de la journée.'},
     {speaker:'Le collègue',original:'وَمُمْكِنْ نِحُطّ أَكْتَرْ مِنْ اخْتِيَارْ، عَشَانْ نِسَهِّلْ تَوْزِيعْ الْمَهَامّ؟',latin:'W momkin neḥoṭṭ aktar men ekhtiyar, 3ashan nesahhel tawzi3 il-maham?',fr:'Et peut-on proposer plusieurs choix afin de faciliter la répartition des tâches ?'},
     {speaker:'La responsable',original:'فِكْرَة كَوَيِّسَة. هَخَلِّي النُّمُوذَجْ يِسْمَحْ بِأَكْتَرْ مِنْ إِجَابَة.',latin:'Fekra kowayyisa. Hakhalli in-nemuzag yesmaḥ bi-aktar men egaba.',fr:'Bonne idée. Je vais faire en sorte que le formulaire autorise plusieurs réponses.'},
     {speaker:'Le collègue',original:'كَدَهْ نِكُونْ أَخَدْنَا رَأْيْ الْفَرِيقْ وَفِي نَفْسِ الْوَقْتْ حَافَظْنَا عَلَى سَيْرْ الشُّغْلْ.',latin:'Keda nekun akhadna ra2y il-fari2 w fi nafs il-wa2t ḥafeẓna 3ala seir ish-shoghl.',fr:'Ainsi, nous aurons consulté l’équipe tout en préservant le bon fonctionnement du travail.'}
    ],
    grammar:[
     {title:'Exprimer une obligation pratique avec محتاجين',example:'إحنا محتاجين نراجع المواعيد',explanation:'محتاجين + verbe exprime « nous avons besoin de / nous devons ». Le sujet pluriel est indiqué par la forme محتاجين.'},
     {title:'Exprimer un risque avec ممكن',example:'ممكن يعمل مشكلة',explanation:'ممكن peut exprimer la possibilité ou un risque : « cela peut poser problème ». Le contexte permet de comprendre qu’il s’agit d’une conséquence possible.'},
     {title:'Faire une proposition avec إيه رأيك',example:'إيه رأيك نجمع اقتراحاتهم؟',explanation:'إيه رأيك…؟ signifie « que penses-tu de… ? ». La proposition qui suit est formulée avec le verbe à la première personne du pluriel.'},
     {title:'Poser une condition avec بشرط إنّ',example:'بشرط إن الجدول يتبعت',explanation:'بشرط إنّ signifie « à condition que ». Il introduit une condition nécessaire à l’accord.'},
     {title:'Exprimer la simultanéité avec في نفس الوقت',example:'وفي نفس الوقت حافظنا على سير الشغل',explanation:'في نفس الوقت signifie « en même temps ». Cette expression permet de présenter deux objectifs ou deux effets simultanés.'}
    ],
    vocabulary:[
     {term:'مَوَاعِيد',latin:'mawa3id',meaning:'horaires, rendez-vous',kind:'Nom pluriel'},
     {term:'ضَغْط',latin:'ḍaghṭ',meaning:'pression, charge',kind:'Nom masculin'},
     {term:'فَرِيق',latin:'fari2',meaning:'équipe',kind:'Nom masculin'},
     {term:'مَسْؤُولِيَّة',latin:'mas2uliyya',meaning:'responsabilité',kind:'Nom féminin'},
     {term:'تَجْرِبَة',latin:'tagreba',meaning:'essai, période de test',kind:'Nom féminin'},
     {term:'نَتَايِج',latin:'natayeg',meaning:'résultats',kind:'Nom pluriel'},
     {term:'جَدْوَل',latin:'gadwal',meaning:'planning, tableau',kind:'Nom masculin'},
     {term:'تَفْضِيلَات',latin:'tafḍilat',meaning:'préférences',kind:'Nom féminin pluriel'},
     {term:'يِوَزِّع',latin:'yewazza3',meaning:'répartir, distribuer',kind:'Verbe · Présent / passé / futur : يوزّع / وزّع / هيوزّع'},
     {term:'يِقَيِّم',latin:'ye2ayem',meaning:'évaluer',kind:'Verbe · Présent / passé / futur : يقيّم / قيّم / هيقيّم'}
    ],
    exercises:[
     {type:'choice',question:'Quelle formule introduit une condition nécessaire ?',options:['في نفس الوقت','بشرط إنّ','إيه رأيك'],accepted:['بشرط إنّ'],explanation:'بشرط إنّ signifie « à condition que ».'},
     {type:'text',question:'Proposez de recueillir les propositions de l’équipe.',prompt:'إيه رأيك ___ اقتراحاتهم؟',accepted:['نجمع'],solution:'نجمع',explanation:'نجمع signifie « nous recueillons / rassemblons ».'},
     {type:'text',question:'Complétez : « pendant deux semaines »',prompt:'تجربة ___',accepted:['أسبوعين'],solution:'أسبوعين',explanation:'أسبوعين est la forme duelle de « deux semaines ».'},
     {type:'text',question:'Traduisez : « évaluer les résultats »',prompt:'___ النتايج',accepted:['نقيّم'],solution:'نقيّم',explanation:'نقيّم signifie « nous évaluons ».'}
    ]
   },
   4: {
    title:'Retourner un appareil défectueux',
    setting:'Au service après-vente d’un magasin d’électronique',
    dialogue:[
     {speaker:'Le client',original:'أَنَا اشْتَرَيْتْ السَّمَّاعَة دِي مِنْ أُسْبُوعْ، وَبَعْدْ يَوْمَيْنْ بَطَّلَتْ تِشْتَغَلْ.',latin:'Ana eshtareit is-samma3a di men osbu3, w ba3d yomein baṭṭalet teshtaghal.',fr:'J’ai acheté ce casque il y a une semaine et, au bout de deux jours, il a cessé de fonctionner.'},
     {speaker:'L’employée',original:'مَعَاكْ الْفَاتُورَة أَوْ رِسَالَة تَأْكِيدْ الشِّرَا؟',latin:'Ma3ak il-fatora aw resalet ta2kid ish-shira?',fr:'Avez-vous le reçu ou le message de confirmation de l’achat ?'},
     {speaker:'Le client',original:'أَيُوَهْ، هِيَ دِي الْفَاتُورَة، وَالسَّمَّاعَة مَعَايَا بِكُلّ مُلْحَقَاتْهَا.',latin:'Aywa, heyya di il-fatora, wis-samma3a ma3aya bekoll molaḥa2atha.',fr:'Oui, voici le reçu, et j’ai le casque avec tous ses accessoires.'},
     {speaker:'L’employée',original:'طَيِّبْ، هَنِجَرِّبْهَا هِنَا عَشَانْ نِتَأَكِّدْ إِنَّ الْعُطْلْ مِنْهَا مِشْ مِنَ الْمَوْبَايِلْ.',latin:'Ṭayyeb, hanegarrabha hina 3ashan net2akked inn il-3oṭl minha mish men il-mobayel.',fr:'D’accord, nous allons la tester ici pour vérifier que la panne vient du casque et non du téléphone.'},
     {speaker:'Le client',original:'جَرَّبْتُهَا عَلَى تِلِفُونْ تَانِي، وَنَفْسْ الْمُشْكِلَة حَصَلَتْ.',latin:'Garrabtha 3ala telefon tani, w nafs il-moshkela ḥaṣalet.',fr:'Je l’ai essayée sur un autre téléphone et le même problème s’est produit.'},
     {speaker:'L’employée',original:'بَعْدَ الْفَحْصْ، وَاضِحْ إِنَّ فِيهْ عُطْلْ فِي الْبَطَّارِيَّة. نِقْدَرْ نِبَدِّلْهَا لَكْ.',latin:'Ba3d il-faḥṣ, waḍeḥ inn fih 3oṭl fil-baṭṭariyya. Ne2dar nebaddelha lak.',fr:'Après vérification, il semble qu’il y ait un défaut de batterie. Nous pouvons vous l’échanger.'},
     {speaker:'Le client',original:'هَتِكُونْ نَفْسْ الْمَوْدِيلْ؟ عَشَانْ أَنَا مُخْتَارُهْ خُصُوصًا عَشَانْ الْمَوَاصَفَاتْ.',latin:'Hatekoun nafs il-model? 3ashan ana mokhtaro khosusan 3ashan il-mawaṣafat.',fr:'Sera-ce le même modèle ? Je l’ai choisi précisément pour ses caractéristiques.'},
     {speaker:'L’employée',original:'أَيُوَهْ، نَفْسْ الْمَوْدِيلْ، وَهَنِدِّيكْ وَاحِدَة جَدِيدَة مُغَلَّفَة.',latin:'Aywa, nafs il-model, w haneddik waḥda gedida moghallafa.',fr:'Oui, le même modèle, et nous vous en donnerons un neuf, encore emballé.'},
     {speaker:'Le client',original:'مُمْكِنْ أَخُدْ تَأْكِيدْ مَكْتُوبْ إِنَّ الضَّمَانْ هَيِفْضَلْ سَارِي؟',latin:'Momkin akhod ta2kid maktub inn iḍ-ḍaman hayefḍal sari?',fr:'Puis-je obtenir une confirmation écrite que la garantie restera valable ?'},
     {speaker:'L’employée',original:'طَبْعًا، هَطْبَعْ لَكْ وَصْلْ الِاسْتِبْدَالْ وَهَيِكُونْ فِيهْ تَارِيخْ الضَّمَانْ الْأَصْلِي.',latin:'Ṭab3an, haṭba3 lak waṣl il-estebdal w hayekun fih tarikh iḍ-ḍaman il-aṣli.',fr:'Bien sûr, je vais imprimer un bon d’échange indiquant la date de la garantie initiale.'}
    ],
    grammar:[
     {title:'Raconter une expérience passée avec بعد',example:'بعد يومين بطّلت تشتغل',explanation:'بعد + durée indique le moment où un événement s’est produit : « au bout de deux jours ». Le verbe au passé décrit le fait terminé.'},
     {title:'Exprimer une cause avec من… مش من…',example:'العطل منها مش من الموبايل',explanation:'Cette opposition permet de préciser l’origine d’un problème : « cela vient de X et non de Y ».'},
     {title:'Présenter un constat avec واضح إنّ',example:'واضح إن فيه عطل',explanation:'واضح إنّ signifie « il est clair / il semble évident que ». Cette tournure introduit une observation.'},
     {title:'Exprimer une possibilité avec نقدر',example:'نقدر نبدّلها لك',explanation:'نقدر signifie « nous pouvons ». Il est suivi directement du verbe à l’inaccompli.'},
     {title:'Demander une confirmation écrite avec ممكن',example:'ممكن أخد تأكيد مكتوب؟',explanation:'ممكن + verbe permet de formuler une demande polie. L’adjectif مكتوب précise ici le type de confirmation souhaité.'}
    ],
    vocabulary:[
     {term:'سَمَّاعَة',latin:'samma3a',meaning:'casque, écouteur',kind:'Nom féminin'},
     {term:'فَاتُورَة',latin:'fatora',meaning:'facture, reçu',kind:'Nom féminin'},
     {term:'مُلْحَقَات',latin:'molaḥa2at',meaning:'accessoires',kind:'Nom pluriel'},
     {term:'عُطْل',latin:'3oṭl',meaning:'panne, défaut',kind:'Nom masculin'},
     {term:'بَطَّارِيَّة',latin:'baṭṭariyya',meaning:'batterie',kind:'Nom féminin'},
     {term:'مَوْدِيل',latin:'model',meaning:'modèle',kind:'Nom masculin'},
     {term:'مَوَاصَفَات',latin:'mawaṣafat',meaning:'caractéristiques, spécifications',kind:'Nom féminin pluriel'},
     {term:'ضَمَان',latin:'ḍaman',meaning:'garantie',kind:'Nom masculin'},
     {term:'يِبَدِّل',latin:'yebaddel',meaning:'échanger, remplacer',kind:'Verbe · Présent / passé / futur : يبدّل / بدّل / هيبدّل'},
     {term:'يِطْبَع',latin:'yeṭba3',meaning:'imprimer',kind:'Verbe · Présent / passé / futur : يطبع / طبع / هيطبع'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « il semble évident que » ?',options:['واضح إنّ','بعد ما','من غير'],accepted:['واضح إنّ'],explanation:'واضح إنّ introduit un constat.'},
     {type:'text',question:'Complétez : « au bout de deux jours »',prompt:'بعد ___',accepted:['يومين'],solution:'يومين',explanation:'يومين est la forme duelle de يوم.'},
     {type:'text',question:'Traduisez : « nous pouvons l’échanger »',prompt:'نقدر ___',accepted:['نبدّلها'],solution:'نبدّلها',explanation:'نقدر est suivi du verbe ; ـها renvoie à la سماعة.'},
     {type:'text',question:'Demandez une confirmation écrite.',prompt:'ممكن أخد تأكيد ___؟',accepted:['مكتوب'],solution:'مكتوب',explanation:'مكتوب signifie « écrit ».'}
    ]
   },
   5: {
    title:'Proposer une initiative dans le quartier',
    setting:'Réunion d’habitants dans un centre de quartier au Caire',
    dialogue:[
     {speaker:'L’habitante',original:'إِحْنَا بَقَالْنَا فَتْرَة بِنِشْتَكِي مِنْ قِلَّة الْمَسَاحَاتْ الْخَضْرَا فِي الْحَيّ.',latin:'Eḥna ba2alna fatra beneshteki men 2ellet il-masaḥat il-khaḍra fil-ḥayy.',fr:'Cela fait un moment que nous nous plaignons du manque d’espaces verts dans le quartier.'},
     {speaker:'Le voisin',original:'فِعْلًا، وَالْأَطْفَالْ مَا عِنْدْهُمْشْ مَكَانْ آمِنْ يِلْعَبُوا فِيهْ.',latin:'Fe3lan, wil-aṭfal ma 3andhomsh makan amen yil3abu fih.',fr:'C’est vrai, et les enfants n’ont pas d’endroit sûr où jouer.'},
     {speaker:'L’habitante',original:'عَشَانْ كَدَهْ، فِكِّرْنَا نِطْلُبْ مِنَ الْحَيّ إِنَّهْ يِحَوِّلْ الْأَرْضْ الْفَضْيَة لِجَنِينَة صُغَيَّرَة.',latin:'3ashan keda, fakkarna neṭlob men il-ḥayy enno yeḥawwel il-arḍ il-faḍya legenena ṣoghayyara.',fr:'C’est pourquoi nous avons pensé demander à la municipalité de transformer le terrain vacant en petit jardin.'},
     {speaker:'Le voisin',original:'الْفِكْرَة حِلْوَة، بَسّ لَازِمْ نِوَضِّحْ إِزَّايْ هَنِحَافِظْ عَلَى الْمَكَانْ بَعْدْ مَا يِتْجَهَّزْ.',latin:'Il-fekra ḥelwa, bass lazim newaḍḍeḥ izzay hanḥafeẓ 3al-makan ba3d ma yetgehhez.',fr:'L’idée est bonne, mais il faut expliquer comment nous entretiendrons le lieu une fois aménagé.'},
     {speaker:'L’habitante',original:'مُمْكِنْ نِنَظِّمْ جَدْوَلْ مُنَاوَبَة بَيْنَ السُّكَّانْ، وَكُلّ أُسْبُوعْ فَرِيقْ يِتَابِعْ النَّظَافَة.',latin:'Momkin nenaẓẓem gadwal monawaba bein is-sokkan, w koll osbu3 fari2 yetabe3 in-naẓafa.',fr:'Nous pourrions organiser un planning de rotation entre les habitants, avec une équipe chargée de la propreté chaque semaine.'},
     {speaker:'Le voisin',original:'وَنِحْتَاجْ كَمَانْ نِطْلُبْ مِنْ شَرِكَة قَرِيبَة تِسَاعِدْنَا بِشْتَلَاتْ أَوْ أَدَوَاتْ.',latin:'W neḥtag kaman neṭlob men sherka 2ariba tesa3edna beshtalat aw adawat.',fr:'Nous devrions aussi demander à une entreprise voisine de nous aider en fournissant des plants ou du matériel.'},
     {speaker:'L’habitante',original:'مُمْكِنْ نِعْمِلْ خُطَّة وَاضِحَة وَنِعْرِضْهَا فِي الِاجْتِمَاعْ الْجَايْ.',latin:'Momkin ne3mel khoṭṭa waḍeḥa w ne3reḍha fil-egtema3 il-gay.',fr:'Nous pouvons préparer un plan clair et le présenter à la prochaine réunion.'},
     {speaker:'Le voisin',original:'مِنَ الْأَفْضَلْ كَمَانْ نِجْمَعْ تَوْقِيعَاتْ مِنَ السُّكَّانْ عَشَانْ نِبَيِّنْ إِنَّ فِيهْ دَعْمْ لِلْمَشْرُوعْ.',latin:'Men il-afḍal kaman negma3 tawqi3at men is-sokkan 3ashan nebeyyen inn fih da3m lil-mashru3.',fr:'Il serait également préférable de recueillir des signatures pour montrer que le projet bénéficie du soutien des habitants.'},
     {speaker:'L’habitante',original:'مَعَاكْ حَقّ. لَمَّا نِقَدِّمْ طَلَبْ مُشْتَرَكْ، فُرْصَة قَبُولُهْ هَتِكُونْ أَكْبَرْ.',latin:'Ma3ak ḥa22. Lamma ne2addem ṭalab moshtarak, forṣet 2abulo hatekun akbar.',fr:'Tu as raison. Si nous présentons une demande collective, elle aura davantage de chances d’être acceptée.'},
     {speaker:'Le voisin',original:'طَيِّبْ، أَنَا هَكَلِّمْ الْجِيرَانْ، وَإِنْتِ جَهِّزِي مُسَوَّدَة الْخُطَّة.',latin:'Ṭayyeb, ana hakallem il-giran, w enti gehhezi mosawwedet il-khoṭṭa.',fr:'Très bien, je vais contacter les voisins et toi, prépare une première version du projet.'}
    ],
    grammar:[
     {title:'Exprimer une durée commencée dans le passé avec بقالنا',example:'بقالنا فترة بنشتكي',explanation:'بقالنا + durée indique depuis combien de temps une situation dure. Le verbe à l’inaccompli décrit l’action qui continue.'},
     {title:'Exprimer une conséquence avec عشان كده',example:'عشان كده فكرنا نطلب',explanation:'عشان كده signifie « c’est pourquoi ». Il introduit la conséquence logique de ce qui vient d’être dit.'},
     {title:'Rapporter une demande avec إنّه',example:'نطلب من الحي إنه يحوّل الأرض',explanation:'إنّه introduit le contenu de la demande après نطلب من. Le verbe garde ici la forme de l’inaccompli.'},
     {title:'Parler d’une action future achevée avec بعد ما',example:'بعد ما يتجهّز',explanation:'بعد ما signifie « après que ». Dans ce contexte, il présente l’aménagement comme une étape préalable à l’entretien.'},
     {title:'Exprimer une hypothèse temporelle avec لمّا',example:'لما نقدم طلب مشترك',explanation:'لمّا peut signifier « quand / lorsque ». Il introduit ici la situation dans laquelle la conséquence se produira.'}
    ],
    vocabulary:[
     {term:'مَسَاحَاتْ خَضْرَا',latin:'masaḥat khaḍra',meaning:'espaces verts',kind:'Groupe nominal'},
     {term:'حَيّ',latin:'ḥayy',meaning:'quartier, arrondissement',kind:'Nom masculin'},
     {term:'أَرْضْ فَضْيَة',latin:'arḍ faḍya',meaning:'terrain vacant',kind:'Groupe nominal'},
     {term:'جَنِينَة',latin:'genena',meaning:'jardin',kind:'Nom féminin'},
     {term:'مُنَاوَبَة',latin:'monawaba',meaning:'rotation, tour de rôle',kind:'Nom féminin'},
     {term:'شَتْلَة',latin:'shetla',meaning:'plant, jeune pousse',kind:'Nom féminin'},
     {term:'أَدَوَات',latin:'adawat',meaning:'outils, matériel',kind:'Nom féminin pluriel'},
     {term:'تَوْقِيعَات',latin:'tawqi3at',meaning:'signatures',kind:'Nom féminin pluriel'},
     {term:'يِتَابِع',latin:'yetabe3',meaning:'suivre, surveiller',kind:'Verbe · Présent / passé / futur : يتابع / تابع / هيتابع'},
     {term:'يِعْرِض',latin:'ye3reḍ',meaning:'présenter, proposer',kind:'Verbe · Présent / passé / futur : يعرض / عرض / هيعرض'}
    ],
    exercises:[
     {type:'choice',question:'Quelle expression signifie « c’est pourquoi » ?',options:['عشان كده','بعد ما','بقالنا'],accepted:['عشان كده'],explanation:'عشان كده introduit une conséquence.'},
     {type:'text',question:'Complétez : « Cela fait un moment que nous nous plaignons. »',prompt:'بقالنا فترة ___',accepted:['بنشتكي'],solution:'بنشتكي',explanation:'بقالنا exprime la durée ; بنشتكي décrit l’action en cours.'},
     {type:'text',question:'Traduisez : « recueillir des signatures »',prompt:'نجمع ___',accepted:['توقيعات'],solution:'توقيعات',explanation:'توقيعات est le pluriel de توقيع.'},
     {type:'text',question:'Complétez : « lorsque nous présentons une demande collective »',prompt:'لما ___ طلب مشترك',accepted:['نقدم'],solution:'نقدم',explanation:'نقدم signifie « nous présentons ».'}
    ]
   }
  }

 ,
 },
 sudanese: {
  A0: {
   1: {
    title: 'Faire connaissance et saluer',
    setting: 'Deux personnes se rencontrent dans une maison à Khartoum',
    dialogue: [
     {speaker:'Mona',original:'السَّلَامُ عَلَيْكُمْ، كَيْفَكْ؟',latin:'As-salāmu ʿalaykum, kēfak?',fr:'Bonjour, comment vas-tu ?'},
     {speaker:'Adam',original:'وَعَلَيْكُمُ السَّلَام، تَمَامْ، الحَمْدُ لِلّٰهِ. وَإِنْتِ؟',latin:'Wa ʿalaykum as-salām, tamām, al-ḥamdu lillāh. W inti?',fr:'Bonjour ! Très bien, Dieu merci. Et toi ?'},
     {speaker:'Mona',original:'أَنَا كُوَيْسَة، شُكْرًا.',latin:'Ana kuwayyisa, shukran.',fr:'Je vais bien, merci.'},
     {speaker:'Adam',original:'إِسْمَكْ شِنُو؟',latin:'Ismik shinu?',fr:'Comment tu t’appelles ?'},
     {speaker:'Mona',original:'إِسْمِي مُنَى. وَإِنْتَ؟',latin:'Ismi Mona. W inta?',fr:'Je m’appelle Mona. Et toi ?'},
     {speaker:'Adam',original:'أَنَا آدَمْ. تَشَرَّفْنَا.',latin:'Ana Adam. Tasharrafna.',fr:'Moi, c’est Adam. Enchanté.'},
     {speaker:'Mona',original:'الشَّرَفْ لِي. إِنْتَ مِنْ وَيْن؟',latin:'Ash-sharaf li. Inta min wēn?',fr:'Tout le plaisir est pour moi. Tu viens d’où ?'},
     {speaker:'Adam',original:'أَنَا مِنْ أُمُّ دُرْمَانْ، وَإِنْتِ؟',latin:'Ana min Umm Durmān, w inti?',fr:'Je viens d’Omdourman. Et toi ?'},
     {speaker:'Mona',original:'أَنَا مِنَ الخُرْطُومْ.',latin:'Ana min al-Khurṭūm.',fr:'Je viens de Khartoum.'},
     {speaker:'Adam',original:'أَهْلًا وَسَهْلًا، يَا مُنَى.',latin:'Ahlan wa sahlan, yā Mona.',fr:'Bienvenue, Mona !'}
    ],
    grammar: [
     {title:'Saluer avec السلام عليكم',example:'السَّلَامُ عَلَيْكُمْ',explanation:'C’est une salutation courante. La réponse traditionnelle est وعليكم السلام. Dans la conversation quotidienne, on peut aussi entendre أهلاً.'},
     {title:'Demander comment va quelqu’un',example:'كيفك؟',explanation:'كيفك؟ signifie « comment vas-tu ? ». La forme s’adresse à un homme ou à une femme dans beaucoup d’usages soudanais ; le contexte et la prononciation aident à identifier la personne.'},
     {title:'Former une question avec شنو',example:'إسمك شنو؟',explanation:'شنو signifie « quoi / quel ». Placé après le nom, il sert à demander « ton nom, c’est quoi ? », une tournure très naturelle au Soudan.'},
     {title:'Dire « je m’appelle » avec اسمي',example:'اسمي منى',explanation:'اسمي signifie littéralement « mon nom ». On peut répondre simplement اسمي + prénom.'},
     {title:'Dire son origine avec من',example:'أنا من الخرطوم',explanation:'من signifie « de / depuis ». أنا من + ville permet de dire d’où l’on vient.'}
    ],
    vocabulary: [
     {term:'السَّلَام',latin:'as-salām',meaning:'la paix ; salutation',kind:'Nom masculin'},
     {term:'كَيْفَك',latin:'kēfak',meaning:'comment vas-tu ?',kind:'Expression'},
     {term:'تَمَام',latin:'tamām',meaning:'bien, parfait',kind:'Adjectif / réponse'},
     {term:'كُوَيْس',latin:'kuwayyis',meaning:'bien (masculin)',kind:'Adjectif'},
     {term:'شِنُو',latin:'shinu',meaning:'quoi, quel',kind:'Mot interrogatif'},
     {term:'إِسْم',latin:'ism',meaning:'nom',kind:'Nom masculin'},
     {term:'تَشَرَّفْنَا',latin:'tasharrafna',meaning:'enchanté',kind:'Expression'},
     {term:'وَيْن',latin:'wēn',meaning:'où',kind:'Mot interrogatif'},
     {term:'زُول',latin:'zōl',meaning:'personne, individu (usage soudanais)',kind:'Nom'},
     {term:'أَهْلًا وَسَهْلًا',latin:'ahlan wa sahlan',meaning:'bienvenue',kind:'Expression'}
    ],
    exercises: [
     {type:'choice',question:'Comment demande-t-on « comment tu t’appelles ? » en soudanais ?',options:['إسمك شنو؟','إنت من وين؟','كيفك؟'],accepted:['إسمك شنو؟'],explanation:'إسمك شنو؟ signifie littéralement « ton nom, quoi ? ».'},
     {type:'text',question:'Complétez : « Je m’appelle Adam. »',prompt:'___ آدم.',accepted:['اسمي'],solution:'اسمي',explanation:'اسمي signifie « mon nom ».'},
     {type:'text',question:'Complétez : « Je viens de Khartoum. »',prompt:'أنا ___ الخرطوم.',accepted:['من'],solution:'من',explanation:'من indique l’origine : « de ».'},
     {type:'text',question:'Écrivez « Très bien, Dieu merci » en arabe.',prompt:'Écrivez la réponse soudanaise.',accepted:['تمام الحمد لله','تمام، الحمد لله'],solution:'تمام، الحمد لله',explanation:'تمام، الحمد لله est une réponse très courante.'}
    ]
   },
   2: {
    title: 'Présenter sa famille',
    setting: 'Mona montre des photos de sa famille à Adam',
    dialogue: [
     {speaker:'Adam',original:'دِيلْ صُوَرْ أُسْرَتِك؟',latin:'Dēl ṣuwar usratik?',fr:'Ce sont les photos de ta famille ?'},
     {speaker:'Mona',original:'أَيُوَهْ، دِيلْ أَهْلِي.',latin:'Aywa, dēl ahli.',fr:'Oui, ce sont les miens.'},
     {speaker:'Adam',original:'دَا أَبُوك؟',latin:'Dā abūk?',fr:'C’est ton père ?'},
     {speaker:'Mona',original:'أَيُوَهْ، دَا أَبُوي، وَدِي أُمِّي.',latin:'Aywa, dā abūy, wa di ummi.',fr:'Oui, c’est mon père, et voici ma mère.'},
     {speaker:'Adam',original:'عِنْدِكْ إِخْوَان؟',latin:'ʿIndik ikhwān?',fr:'Tu as des frères et sœurs ?'},
     {speaker:'Mona',original:'عِنْدِي أَخْتَيْنْ وَأَخْ وَاحِدْ.',latin:'ʿIndi ukhtēn wa akh wāḥid.',fr:'J’ai deux sœurs et un frère.'},
     {speaker:'Adam',original:'أُخْتِك الكَبِيرَة سَاكْنَة مَعَاكُمْ؟',latin:'Ukhtik al-kabīra sākna maʿākum?',fr:'Ta grande sœur habite avec vous ?'},
     {speaker:'Mona',original:'لَأْ، هِيَّ سَاكْنَة فِي مَدَنِي.',latin:'Laʾ, hiyya sākna fi Madani.',fr:'Non, elle habite à Madani.'},
     {speaker:'Adam',original:'وَأَخُوكْ؟',latin:'W akhūk?',fr:'Et ton frère ?'},
     {speaker:'Mona',original:'هُوَّ لِسَّهْ مَعَانَا فِي البَيْتْ.',latin:'Huw wa lissa maʿāna fi al-bēt.',fr:'Lui, il habite encore avec nous.'}
    ],
    grammar: [
     {title:'Désigner « ceci / cela » avec دا et دي',example:'دا أبوي، ودي أمي',explanation:'دا désigne un nom masculin (« celui-ci ») et دي un nom féminin (« celle-ci »). Ce sont des démonstratifs très fréquents à l’oral soudanais.'},
     {title:'Exprimer la possession avec عندي',example:'عندي أختين',explanation:'عندي signifie « j’ai ». Pour changer de personne : عندك (« tu as »), عندو (« il a »), عندها (« elle a »).'},
     {title:'Parler de la famille avec أهل',example:'ديل أهلي',explanation:'أهل signifie « famille / proches ». أهلي signifie « ma famille ». Le pluriel démonstratif ديل signifie « ceux-ci / ce sont ».'},
     {title:'Former un pluriel de deux avec ـين',example:'أختين',explanation:'Le suffixe ـين forme ici le duel : أختين signifie « deux sœurs ». Pour « deux frères », on peut dire أخوين.'},
     {title:'Situer avec ساكن في',example:'هي ساكنة في مدني',explanation:'ساكن / ساكنة signifie « habiter » ou « résider » dans cette construction. في introduit le lieu : ساكن في الخرطوم (« habiter à Khartoum »).'}
    ],
    vocabulary: [
     {term:'أَهْل',latin:'ahl',meaning:'famille, proches',kind:'Nom collectif'},
     {term:'أَبُوي',latin:'abūy',meaning:'mon père',kind:'Nom'},
     {term:'أُمِّي',latin:'ummi',meaning:'ma mère',kind:'Nom'},
     {term:'أَخ',latin:'akh',meaning:'frère',kind:'Nom masculin'},
     {term:'أُخْت',latin:'ukht',meaning:'sœur',kind:'Nom féminin'},
     {term:'صُورَة',latin:'ṣūra',meaning:'photo, image',kind:'Nom féminin'},
     {term:'كَبِير',latin:'kabīr',meaning:'grand, âgé',kind:'Adjectif'},
     {term:'سَاكِن',latin:'sākin',meaning:'habitant, qui réside',kind:'Adjectif / participe'},
     {term:'لِسَّه',latin:'lissa',meaning:'encore, toujours',kind:'Adverbe'},
     {term:'البَيْت',latin:'al-bēt',meaning:'la maison',kind:'Nom masculin'}
    ],
    exercises: [
     {type:'choice',question:'Quel démonstratif utilise-t-on avec un nom féminin ?',options:['دا','دي','ديل'],accepted:['دي'],explanation:'دي est la forme féminine ; دا est masculin.'},
     {type:'text',question:'Complétez : « J’ai deux sœurs. »',prompt:'عندي ___',accepted:['أختين'],solution:'أختين',explanation:'أختين est le duel de أخت.'},
     {type:'text',question:'Traduisez : « ma mère »',prompt:'Écrivez en arabe.',accepted:['أمي','أُمِّي'],solution:'أُمِّي',explanation:'أمي signifie « ma mère ».'},
     {type:'text',question:'Complétez : « Elle habite à Madani. »',prompt:'هي ساكنة ___ مدني.',accepted:['في'],solution:'في',explanation:'في introduit le lieu.'}
    ]
   },
   3: {
    title: 'Commander un thé dans un café',
    setting: 'Dans un petit café de Khartoum',
    dialogue: [
     {speaker:'Le serveur',original:'أَهْلًا، تَفَضَّلُوا. تَشْرَبُوا شِنُو؟',latin:'Ahlan, tafaḍḍalu. Tishrabu shinu?',fr:'Bienvenue, je vous en prie. Qu’est-ce que vous prenez à boire ?'},
     {speaker:'Adam',original:'عَايِزْ شَايْ بِاللَّبَنْ، لَوْ سَمَحْتْ.',latin:'ʿĀyiz shāy bil-laban, law samaḥt.',fr:'Je voudrais un thé au lait, s’il vous plaît.'},
     {speaker:'Mona',original:'وَأَنَا عَايْزَة شَايْ بِالنَّعْنَاعْ.',latin:'Wa ana ʿāyza shāy bin-naʿnāʿ.',fr:'Et moi, je voudrais un thé à la menthe.'},
     {speaker:'Le serveur',original:'السُّكَّرْ كَتِيرْ وَلَّا شْوَيَّة؟',latin:'As-sukkar katīr walla shwayya?',fr:'Beaucoup de sucre ou un peu ?'},
     {speaker:'Adam',original:'شْوَيَّة بَسْ، شُكْرًا.',latin:'Shwayya bas, shukran.',fr:'Un peu seulement, merci.'},
     {speaker:'Mona',original:'أَنَا مِنْ غَيْرْ سُكَّرْ.',latin:'Ana min ghēr sukkar.',fr:'Moi, sans sucre.'},
     {speaker:'Le serveur',original:'حَاضِرْ. عَايْزِينْ مَوَيَّة كَمَانْ؟',latin:'Ḥāḍir. ʿĀyzīn mōya kamān?',fr:'Bien sûr. Vous voulez aussi de l’eau ?'},
     {speaker:'Adam',original:'أَيُوَهْ، جِيبْ لِينَا قِرْبَة مَوَيَّة.',latin:'Aywa, jīb līna qirba mōya.',fr:'Oui, apportez-nous une bouteille d’eau.'},
     {speaker:'Le serveur',original:'تَمَامْ، الشَّايْ جَايْ حَالًا.',latin:'Tamām, ash-shāy jāy ḥālan.',fr:'Très bien, le thé arrive tout de suite.'},
     {speaker:'Mona',original:'تِسْلَمْ، مَا قَصَّرْتْ.',latin:'Tislam, ma qaṣṣart.',fr:'Merci beaucoup, c’est très gentil.'}
    ],
    grammar: [
     {title:'Exprimer une envie avec عايز / عايزة',example:'عايز شاي / عايزة شاي',explanation:'عايز est la forme masculine (« je veux ») et عايزة la forme féminine. Le mot s’accorde avec la personne qui parle.'},
     {title:'Commander poliment avec لو سمحت',example:'شاي باللبن، لو سمحت',explanation:'لو سمحت signifie « s’il te plaît / s’il vous plaît ». On l’emploie couramment pour faire une demande.'},
     {title:'Proposer une alternative avec ولّا',example:'كتير ولّا شوية؟',explanation:'ولّا signifie « ou bien ». Il permet de proposer deux choix dans une question.'},
     {title:'Dire « sans » avec من غير',example:'من غير سكر',explanation:'من غير signifie « sans ». On peut dire شاي من غير سكر (« thé sans sucre »).'},
     {title:'Parler au pluriel avec عايزين',example:'عايزين موية؟',explanation:'عايزين signifie « nous voulons » ou « vous voulez » selon le contexte. Ici, le serveur s’adresse aux deux clients.'}
    ],
    vocabulary: [
     {term:'شَاي',latin:'shāy',meaning:'thé',kind:'Nom masculin'},
     {term:'لَبَنْ',latin:'laban',meaning:'lait',kind:'Nom masculin'},
     {term:'نَعْنَاع',latin:'naʿnāʿ',meaning:'menthe',kind:'Nom masculin'},
     {term:'سُكَّر',latin:'sukkar',meaning:'sucre',kind:'Nom masculin'},
     {term:'مَوَيَّة',latin:'mōya',meaning:'eau (forme soudanaise familière)',kind:'Nom féminin'},
     {term:'قِرْبَة',latin:'qirba',meaning:'récipient / bouteille d’eau',kind:'Nom féminin'},
     {term:'كَتِير',latin:'katīr',meaning:'beaucoup',kind:'Adverbe'},
     {term:'شْوَيَّة',latin:'shwayya',meaning:'un peu',kind:'Adverbe'},
     {term:'حَالًا',latin:'ḥālan',meaning:'tout de suite',kind:'Adverbe'},
     {term:'تِسْلَم',latin:'tislam',meaning:'merci, que Dieu te garde',kind:'Expression'}
    ],
    exercises: [
     {type:'choice',question:'Comment dit-on « sans sucre » ?',options:['باللبن','من غير سكر','شوية بس'],accepted:['من غير سكر'],explanation:'من غير signifie « sans ».'},
     {type:'text',question:'Complétez : « Je voudrais un thé » (un homme parle).',prompt:'___ شاي.',accepted:['عايز'],solution:'عايز',explanation:'عايز est la forme masculine.'},
     {type:'text',question:'Traduisez « un peu ».',prompt:'Écrivez en arabe.',accepted:['شوية','شْوَيَّة'],solution:'شوية',explanation:'شوية signifie « un peu ».'},
     {type:'text',question:'Complétez : « Beaucoup ou un peu ? »',prompt:'كتير ___ شوية؟',accepted:['ولا','ولّا'],solution:'ولّا',explanation:'ولّا sert à proposer une alternative.'}
    ]
   },
   4: {
    title: 'Demander son chemin',
    setting: 'Dans une rue, près d’un arrêt de bus à Khartoum',
    dialogue: [
     {speaker:'Mona',original:'عَفْوًا، مَوْقِفْ البَاصَاتْ وَيْن؟',latin:'ʿAfwan, mawqif al-bāṣāt wēn?',fr:'Excusez-moi, où se trouve l’arrêt de bus ?'},
     {speaker:'Un passant',original:'قُدَّامْ شْوَيَّة، بَعْدْ الإِشَارَة.',latin:'Quddām shwayya, baʿd al-ishāra.',fr:'Un peu plus loin, après le feu.'},
     {speaker:'Mona',original:'أَمْشِي عَلَى طُولْ؟',latin:'Amshi ʿala ṭūl?',fr:'Je continue tout droit ?'},
     {speaker:'Le passant',original:'أَيُوَهْ، أَمْشِي طُوَالِي.',latin:'Aywa, amshi ṭawāli.',fr:'Oui, continuez tout droit.'},
     {speaker:'Mona',original:'وَبَعْدِينْ أَلْفُّ يَمِينْ وَلَّا شِمَالْ؟',latin:'W baʿdēn alf yamin walla shimāl?',fr:'Et ensuite, je tourne à droite ou à gauche ?'},
     {speaker:'Le passant',original:'أَلْفِّي شِمَالْ، حَتَلَاقِي المَوْقِفْ هُنَاكْ.',latin:'Aliffi shimāl, ḥatalāqi al-mawqif hunāk.',fr:'Tournez à gauche, vous trouverez l’arrêt là-bas.'},
     {speaker:'Mona',original:'بَعِيدْ مِنْ هِنَا؟',latin:'Baʿīd min hinā?',fr:'C’est loin d’ici ?'},
     {speaker:'Le passant',original:'لَأْ، خَمْسَة دَقَايِقْ مَشْي.',latin:'Laʾ, khamsa daqāyiq mashy.',fr:'Non, cinq minutes à pied.'},
     {speaker:'Mona',original:'تَمَامْ، شُكْرًا عَلَى المُسَاعَدَة.',latin:'Tamām, shukran ʿala al-musāʿada.',fr:'Très bien, merci pour votre aide.'},
     {speaker:'Le passant',original:'العَفْو، رِحْلَة سَعِيدَة.',latin:'Al-ʿafw, riḥla saʿīda.',fr:'Je vous en prie, bon voyage.'}
    ],
    grammar: [
     {title:'Demander où avec وين',example:'موقف الباصات وين؟',explanation:'وين signifie « où ». En soudanais, il se place souvent à la fin de la question, après le lieu recherché.'},
     {title:'Indiquer une position avec قدّام',example:'قدّام شوية',explanation:'قدّام signifie « devant / tout droit devant ». شوية atténue l’indication : « un peu plus loin ».'},
     {title:'Donner une instruction avec أمشي',example:'أمشي على طول',explanation:'أمشي peut servir à dire « marche / continue ». À l’oral, le contexte indique s’il s’agit de « je marche » ou d’une consigne adressée à quelqu’un.'},
     {title:'Enchaîner avec وبعدين',example:'وبعدين ألف يمين',explanation:'وبعدين signifie « et ensuite ». Il permet de donner plusieurs étapes dans un itinéraire.'},
     {title:'Indiquer une direction avec يمين et شمال',example:'يمين / شمال',explanation:'يمين signifie « droite » et شمال « gauche ». On les emploie après un verbe de mouvement comme ألفّ (« tourner »).'}
    ],
    vocabulary: [
     {term:'مَوْقِف',latin:'mawqif',meaning:'arrêt (de bus)',kind:'Nom masculin'},
     {term:'بَاص',latin:'bāṣ',meaning:'bus',kind:'Nom masculin'},
     {term:'إِشَارَة',latin:'ishāra',meaning:'feu de circulation, signal',kind:'Nom féminin'},
     {term:'قُدَّام',latin:'quddām',meaning:'devant, tout droit devant',kind:'Adverbe'},
     {term:'بَعْدِين',latin:'baʿdēn',meaning:'ensuite',kind:'Adverbe'},
     {term:'يَمِين',latin:'yamīn',meaning:'droite',kind:'Nom / direction'},
     {term:'شِمَال',latin:'shimāl',meaning:'gauche',kind:'Nom / direction'},
     {term:'دَقِيقَة',latin:'daqīqa',meaning:'minute',kind:'Nom féminin'},
     {term:'مَشْي',latin:'mashy',meaning:'à pied, marche',kind:'Nom'},
     {term:'رِحْلَة',latin:'riḥla',meaning:'voyage, trajet',kind:'Nom féminin'}
    ],
    exercises: [
     {type:'choice',question:'Quel mot signifie « où » ?',options:['وين','قدام','بعدين'],accepted:['وين'],explanation:'وين est le mot interrogatif « où ».'},
     {type:'text',question:'Complétez : « Tournez à gauche. »',prompt:'ألفّ ___',accepted:['شمال'],solution:'شمال',explanation:'شمال signifie « à gauche ».'},
     {type:'text',question:'Traduisez « ensuite ».',prompt:'Écrivez en arabe.',accepted:['بعدين','وبعدين'],solution:'بعدين',explanation:'بعدين signifie « ensuite ».'},
     {type:'text',question:'Complétez : « cinq minutes à pied ».',prompt:'خمسة دقايق ___',accepted:['مشي'],solution:'مشي',explanation:'مشي signifie ici « à pied ».'}
    ]
   },
   5: {
    title: 'Acheter de l’eau et des fruits',
    setting: 'Dans une petite épicerie de quartier',
    dialogue: [
     {speaker:'La cliente',original:'السَّلَامْ عَلَيْكُمْ، عِنْدَكُمْ مَوَيَّة بَارْدَة؟',latin:'As-salām ʿalaykum, ʿindakum mōya bārda?',fr:'Bonjour, vous avez de l’eau fraîche ?'},
     {speaker:'Le commerçant',original:'أَيُوَهْ، عِنْدَنَا. عَايْزَة كَمْ قِرْبَة؟',latin:'Aywa, ʿindana. ʿĀyza kam qirba?',fr:'Oui, nous en avons. Combien de bouteilles voulez-vous ?'},
     {speaker:'La cliente',original:'وَاحْدَة بَسْ. وَعِنْدَكْ مَوْزْ؟',latin:'Wāḥda bas. W ʿindak mōz?',fr:'Une seule. Et vous avez des bananes ?'},
     {speaker:'Le commerçant',original:'أَيُوَهْ، المَوْزْ هُنَاكْ.',latin:'Aywa, al-mōz hunāk.',fr:'Oui, les bananes sont là-bas.'},
     {speaker:'La cliente',original:'دِينِي نُصْ كِيلُو، لَوْ سَمَحْتْ.',latin:'Dīnī nuṣ kilo, law samaḥt.',fr:'Donnez-moi un demi-kilo, s’il vous plaît.'},
     {speaker:'Le commerçant',original:'حَاضِرْ. عَايْزَة حَاجَة تَانِيَة؟',latin:'Ḥāḍir. ʿĀyza ḥāja tāniya?',fr:'Bien sûr. Vous voulez autre chose ?'},
     {speaker:'La cliente',original:'لَأْ، كِدَا كِفَايَة. الحِسَابْ كَمْ؟',latin:'Laʾ, kidā kifāya. Al-ḥisāb kam?',fr:'Non, cela suffit. Combien je vous dois ?'},
     {speaker:'Le commerçant',original:'أَلْفَيْنْ جُنَيْهْ.',latin:'Alfēn junēh.',fr:'Deux mille livres soudanaises.'},
     {speaker:'La cliente',original:'تَفَضَّلْ، دَا المَبْلَغْ.',latin:'Tafaḍḍal, dā al-mablagh.',fr:'Tenez, voici la somme.'},
     {speaker:'Le commerçant',original:'شُكْرًا، مَعَ السَّلَامَة.',latin:'Shukran, maʿ as-salāma.',fr:'Merci, au revoir.'}
    ],
    grammar: [
     {title:'Demander si le vendeur a quelque chose avec عندك',example:'عندك موية باردة؟',explanation:'عندك signifie « tu as / vous avez ». Au pluriel ou pour s’adresser poliment à plusieurs personnes, on entend عندكم.'},
     {title:'Demander une quantité avec كم',example:'عايزة كم قربة؟',explanation:'كم signifie « combien ». Il peut demander un nombre ou une quantité : عايزة كم؟ (« combien en voulez-vous ? »).'},
     {title:'Donner une quantité avec نص',example:'نص كيلو',explanation:'نص signifie « moitié / demi ». نص كيلو correspond à un demi-kilo.'},
     {title:'Dire « autre chose » avec حاجة تانية',example:'عايزة حاجة تانية؟',explanation:'حاجة signifie « chose » et تانية « autre / une autre ». Ensemble, l’expression signifie « autre chose ».'},
     {title:'Demander le total avec الحساب كم',example:'الحساب كم؟',explanation:'الحساب signifie « l’addition / le compte ». الحساب كم؟ est une façon directe et naturelle de demander le montant à payer.'}
    ],
    vocabulary: [
     {term:'مَوَيَّة',latin:'mōya',meaning:'eau',kind:'Nom féminin'},
     {term:'بَارْد',latin:'bārid',meaning:'frais, froid (masculin)',kind:'Adjectif'},
     {term:'قِرْبَة',latin:'qirba',meaning:'bouteille / récipient',kind:'Nom féminin'},
     {term:'مَوْز',latin:'mōz',meaning:'bananes',kind:'Nom masculin collectif'},
     {term:'نُص',latin:'nuṣ',meaning:'moitié, demi',kind:'Nom / quantité'},
     {term:'حَاجَة',latin:'ḥāja',meaning:'chose',kind:'Nom féminin'},
     {term:'تَانِيَة',latin:'tāniya',meaning:'autre, une autre (féminin)',kind:'Adjectif'},
     {term:'كِفَايَة',latin:'kifāya',meaning:'assez, cela suffit',kind:'Expression'},
     {term:'الحِسَاب',latin:'al-ḥisāb',meaning:'l’addition, le total',kind:'Nom masculin'},
     {term:'جُنَيْه',latin:'junēh',meaning:'livre soudanaise',kind:'Nom masculin'}
    ],
    exercises: [
     {type:'choice',question:'Comment dit-on « autre chose » ?',options:['حاجة تانية','نص كيلو','الحساب كم'],accepted:['حاجة تانية'],explanation:'حاجة تانية signifie « autre chose ».'},
     {type:'text',question:'Complétez : « un demi-kilo ».',prompt:'___ كيلو',accepted:['نص'],solution:'نص',explanation:'نص signifie « moitié / demi ».'},
     {type:'text',question:'Traduisez « l’addition ».',prompt:'Écrivez en arabe.',accepted:['الحساب'],solution:'الحساب',explanation:'الحساب désigne le montant à payer.'},
     {type:'text',question:'Complétez : « Vous avez de l’eau fraîche ? »',prompt:'عندكم ___ باردة؟',accepted:['موية','مويّة'],solution:'موية',explanation:'موية est le mot courant pour « eau » au Soudan.'}
    ]
   }
  }
 },
  hebrew: {
   A1: {
     "1": {
       "title": "Faire connaissance",
       "setting": "Deux élèves se rencontrent à l’oulpan.",
       "dialogue": [
         {
           "speaker": "נועה",
           "original": "שָׁלוֹם! אֲנִי נוֹעָה. מָה שִׁמְךָ?",
           "latin": "Shalom! Ani Noa. Ma shimkha?",
           "fr": "Bonjour ! Je suis Noa. Comment t’appelles-tu ?"
         },
         {
           "speaker": "דָּנִי",
           "original": "אֲנִי דָּנִי. נָעִים מְאֹד!",
           "latin": "Ani Dani. Na'im me'od!",
           "fr": "Je suis Dani. Enchanté !"
         },
         {
           "speaker": "נועה",
           "original": "אַתָּה מִתֵּל אָבִיב?",
           "latin": "Ata mi-Tel Aviv?",
           "fr": "Tu es de Tel-Aviv ?"
         },
         {
           "speaker": "דָּנִי",
           "original": "לֹא, אֲנִי מֵחֵיפָה. וְאַתְּ?",
           "latin": "Lo, ani me-Kheifa. Ve'at?",
           "fr": "Non, je suis de Haïfa. Et toi ?"
         },
         {
           "speaker": "נועה",
           "original": "אֲנִי מִירוּשָׁלַיִם, אֲבָל עַכְשָׁיו אֲנִי גָּרָה כָּאן.",
           "latin": "Ani mi-Yerushalayim, aval akhshav ani gara kan.",
           "fr": "Je suis de Jérusalem, mais maintenant j’habite ici."
         },
         {
           "speaker": "דָּנִי",
           "original": "אַתְּ לוֹמֶדֶת עִבְרִית בָּאוּלְפָּן?",
           "latin": "At lomedet ivrit ba-ulpan?",
           "fr": "Tu apprends l’hébreu à l’oulpan ?"
         },
         {
           "speaker": "נועה",
           "original": "כֵּן, אֲנִי לוֹמֶדֶת פַּעֲמַיִם בַּשָּׁבוּעַ.",
           "latin": "Ken, ani lomedet pa'amayim ba-shavua.",
           "fr": "Oui, j’étudie deux fois par semaine."
         },
         {
           "speaker": "דָּנִי",
           "original": "אֲנִי לוֹמֵד פַּעַם אַחַת בַּשָּׁבוּעַ.",
           "latin": "Ani lomed pa'am akhat ba-shavua.",
           "fr": "Moi, j’étudie une fois par semaine."
         },
         {
           "speaker": "נועה",
           "original": "יָפֶה! אֲנִי שְׂמֵחָה לְהַכִּיר אוֹתְךָ.",
           "latin": "Yafe! Ani smeḥa lehakir otkha.",
           "fr": "Super ! Je suis contente de faire ta connaissance."
         },
         {
           "speaker": "דָּנִי",
           "original": "גַּם אֲנִי. נִפָּגֵשׁ בַּשִּׁיעוּר!",
           "latin": "Gam ani. Nippagesh ba-shi'ur!",
           "fr": "Moi aussi. On se voit en cours !"
         }
       ],
       "grammar": [
         {
           "title": "Le verbe être au présent",
           "example": "אֲנִי נוֹעָה",
           "explanation": "En hébreu moderne, le verbe « être » est généralement omis au présent."
         },
         {
           "title": "Tu masculin / féminin",
           "example": "מָה שִׁמְךָ? / וְאַתְּ?",
           "explanation": "אַתָּה (ata) s’adresse à un homme ; אַתְּ (at) à une femme."
         },
         {
           "title": "La provenance",
           "example": "אֲנִי מֵחֵיפָה",
           "explanation": "מִן (min) signifie « de » ; il devient מֵ־ (me-) devant certains mots."
         },
         {
           "title": "Le féminin au présent",
           "example": "אֲנִי גָּרָה / לוֹמֶדֶת",
           "explanation": "Le féminin singulier de nombreux verbes se termine en ־ת : lomedet ; le masculin : lomed."
         },
         {
           "title": "La fréquence",
           "example": "פַּעֲמַיִם בַּשָּׁבוּעַ",
           "explanation": "פַּעַם אַחַת = une fois ; פַּעֲמַיִם = deux fois."
         }
       ],
       "vocabulary": [
         {
           "term": "שָׁלוֹם",
           "latin": "shalom",
           "meaning": "bonjour, paix",
           "kind": "nom"
         },
         {
           "term": "שֵׁם",
           "latin": "shem",
           "meaning": "nom, prénom",
           "kind": "nom"
         },
         {
           "term": "נָעִים מְאֹד",
           "latin": "na'im me'od",
           "meaning": "enchanté",
           "kind": "expression"
         },
         {
           "term": "מֵ־",
           "latin": "me-",
           "meaning": "de, depuis",
           "kind": "préposition"
         },
         {
           "term": "עַכְשָׁיו",
           "latin": "akhshav",
           "meaning": "maintenant",
           "kind": "adverbe"
         },
         {
           "term": "לָגוּר",
           "latin": "lagur",
           "meaning": "habiter",
           "kind": "verbe"
         },
         {
           "term": "לִלְמוֹד",
           "latin": "lilmod",
           "meaning": "étudier",
           "kind": "verbe"
         },
         {
           "term": "פַּעַם",
           "latin": "pa'am",
           "meaning": "fois",
           "kind": "nom"
         },
         {
           "term": "שָׁבוּעַ",
           "latin": "shavua",
           "meaning": "semaine",
           "kind": "nom"
         },
         {
           "term": "לְהַכִּיר",
           "latin": "lehakir",
           "meaning": "faire connaissance",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "שָׁלוֹם",
             "שֵׁם",
             "נָעִים מְאֹד"
           ],
           "accepted": [
             "שָׁלוֹם"
           ],
           "explanation": "שָׁלוֹם (shalom) signifie « bonjour, paix »."
         },
         {
           "type": "text",
           "question": "Traduisez : « de, depuis ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "מֵ־"
           ],
           "solution": "מֵ־",
           "explanation": "מֵ־ signifie « de, depuis »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot hébreu correspondant.",
           "prompt": "étudier",
           "accepted": [
             "לִלְמוֹד"
           ],
           "solution": "לִלְמוֹד",
           "explanation": "לִלְמוֹד signifie « étudier »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « faire connaissance » ?",
           "options": [
             "פַּעַם",
             "שָׁבוּעַ",
             "לְהַכִּיר"
           ],
           "accepted": [
             "לְהַכִּיר"
           ],
           "explanation": "לְהַכִּיר signifie « faire connaissance »."
         }
       ]
     },
     "2": {
       "title": "Commander au café",
       "setting": "Une cliente commande une boisson et un sandwich.",
       "dialogue": [
         {
           "speaker": "מַלְצָר",
           "original": "בּוֹקֶר טוֹב! מָה תִּרְצִי לִשְׁתּוֹת?",
           "latin": "Boker tov! Ma tirtzi lishtot?",
           "fr": "Bonjour ! Que voudrais-tu boire ?"
         },
         {
           "speaker": "מִיכַל",
           "original": "אֶסְפְּרֶסוֹ אֶחָד, בְּבַקָּשָׁה.",
           "latin": "Espresso ekhad, bevakasha.",
           "fr": "Un espresso, s’il vous plaît."
         },
         {
           "speaker": "מַלְצָר",
           "original": "אַתְּ רוֹצָה גַּם מַשֶּׁהוּ לֶאֱכוֹל?",
           "latin": "At rotza gam mashehu le'ekhol?",
           "fr": "Tu veux aussi quelque chose à manger ?"
         },
         {
           "speaker": "מִיכַל",
           "original": "כֵּן, יֵשׁ לָכֶם סֶנְדְּוִיץ׳ עִם גְּבִינָה?",
           "latin": "Ken, yesh lakhem sandwich im gevina?",
           "fr": "Oui, avez-vous un sandwich au fromage ?"
         },
         {
           "speaker": "מַלְצָר",
           "original": "כֵּן. אַתְּ רוֹצָה עִם עַגְבָנִיָּה?",
           "latin": "Ken. At rotza im agvaniya?",
           "fr": "Oui. Tu le veux avec de la tomate ?"
         },
         {
           "speaker": "מִיכַל",
           "original": "לֹא, בְּלִי עַגְבָנִיָּה, אֲבָל עִם מְלָפְפוֹן.",
           "latin": "Lo, bli agvaniya, aval im melafefon.",
           "fr": "Non, sans tomate, mais avec du concombre."
         },
         {
           "speaker": "מַלְצָר",
           "original": "וּלְהָבִיא לָךְ גַּם מַיִם?",
           "latin": "Ulehavi lakh gam mayim?",
           "fr": "Et t’apporter aussi de l’eau ?"
         },
         {
           "speaker": "מִיכַל",
           "original": "כֵּן, מַיִם קָרִים, תּוֹדָה.",
           "latin": "Ken, mayim karim, toda.",
           "fr": "Oui, de l’eau fraîche, merci."
         },
         {
           "speaker": "מַלְצָר",
           "original": "זֶה יִהְיֶה מוּכָן בְּעוֹד חָמֵשׁ דַּקּוֹת.",
           "latin": "Ze yihye mukhan be'od khamesh dakot.",
           "fr": "Ce sera prêt dans cinq minutes."
         },
         {
           "speaker": "מִיכַל",
           "original": "מְעוּלֶה, אֲנִי יוֹשֶׁבֶת בַּחוּץ.",
           "latin": "Me'ule, ani yoshevet ba-khutz.",
           "fr": "Parfait, je m’installe dehors."
         }
       ],
       "grammar": [
         {
           "title": "Vouloir au présent",
           "example": "מָה תִּרְצִי?",
           "explanation": "תִּרְצִי (tirtzi) est « tu veux » au féminin ; תִּרְצֶה (tirtse) au masculin."
         },
         {
           "title": "L’existence avec יֵשׁ",
           "example": "יֵשׁ לָכֶם סֶנְדְּוִיץ׳?",
           "explanation": "יֵשׁ (yesh) signifie « il y a / avoir » : yesh lakhem = vous avez."
         },
         {
           "title": "La négation בְּלִי",
           "example": "בְּלִי עַגְבָנִיָּה",
           "explanation": "בְּלִי (bli) signifie « sans » et précède le nom."
         },
         {
           "title": "La préposition עִם",
           "example": "עִם גְּבִינָה",
           "explanation": "עִם (im) signifie « avec »."
         },
         {
           "title": "Le futur de être",
           "example": "זֶה יִהְיֶה מוּכָן",
           "explanation": "יִהְיֶה (yihye) est le futur masculin singulier de « être »."
         }
       ],
       "vocabulary": [
         {
           "term": "בּוֹקֶר טוֹב",
           "latin": "boker tov",
           "meaning": "bonjour (matin)",
           "kind": "formule"
         },
         {
           "term": "לִשְׁתּוֹת",
           "latin": "lishtot",
           "meaning": "boire",
           "kind": "verbe"
         },
         {
           "term": "לֶאֱכוֹל",
           "latin": "le'ekhol",
           "meaning": "manger",
           "kind": "verbe"
         },
         {
           "term": "גְּבִינָה",
           "latin": "gevina",
           "meaning": "fromage",
           "kind": "nom"
         },
         {
           "term": "עַגְבָנִיָּה",
           "latin": "agvaniya",
           "meaning": "tomate",
           "kind": "nom"
         },
         {
           "term": "מְלָפְפוֹן",
           "latin": "melafefon",
           "meaning": "concombre",
           "kind": "nom"
         },
         {
           "term": "בְּלִי",
           "latin": "bli",
           "meaning": "sans",
           "kind": "préposition"
         },
         {
           "term": "מַיִם",
           "latin": "mayim",
           "meaning": "eau",
           "kind": "nom"
         },
         {
           "term": "קָרִים",
           "latin": "karim",
           "meaning": "frais, froids",
           "kind": "adjectif"
         },
         {
           "term": "דַּקָּה",
           "latin": "daka",
           "meaning": "minute",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "בּוֹקֶר טוֹב",
             "לִשְׁתּוֹת",
             "לֶאֱכוֹל"
           ],
           "accepted": [
             "בּוֹקֶר טוֹב"
           ],
           "explanation": "בּוֹקֶר טוֹב (boker tov) signifie « bonjour (matin) »."
         },
         {
           "type": "text",
           "question": "Traduisez : « fromage ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "גְּבִינָה"
           ],
           "solution": "גְּבִינָה",
           "explanation": "גְּבִינָה signifie « fromage »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot hébreu correspondant.",
           "prompt": "sans",
           "accepted": [
             "בְּלִי"
           ],
           "solution": "בְּלִי",
           "explanation": "בְּלִי signifie « sans »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « minute » ?",
           "options": [
             "מַיִם",
             "קָרִים",
             "דַּקָּה"
           ],
           "accepted": [
             "דַּקָּה"
           ],
           "explanation": "דַּקָּה signifie « minute »."
         }
       ]
     },
     "3": {
       "title": "Demander son chemin",
       "setting": "Un touriste cherche un musée dans le centre de Jérusalem.",
       "dialogue": [
         {
           "speaker": "תַּיָּר",
           "original": "סְלִיחָה, אֵיפֹה הַמּוּזֵאוֹן?",
           "latin": "Slikha, eifo ha-muze'on?",
           "fr": "Excusez-moi, où est le musée ?"
         },
         {
           "speaker": "עוֹבֶרֶת אוֹרַח",
           "original": "הוּא לֹא רָחוֹק. תַּמְשִׁיךְ יָשָׁר.",
           "latin": "Hu lo rakhokh. Tamshikh yashar.",
           "fr": "Il n’est pas loin. Continuez tout droit."
         },
         {
           "speaker": "תַּיָּר",
           "original": "וְאַחֲרֵי הָרֶמְזוֹר?",
           "latin": "Ve'akharei ha-remzor?",
           "fr": "Et après le feu ?"
         },
         {
           "speaker": "עוֹבֶרֶת אוֹרַח",
           "original": "תִּפְנֶה שְׂמֹאל בָּרְחוֹב הַשֵּׁנִי.",
           "latin": "Tifne smol ba-rekhov ha-sheni.",
           "fr": "Tournez à gauche dans la deuxième rue."
         },
         {
           "speaker": "תַּיָּר",
           "original": "כַּמָּה זְמַן זֶה לוֹקֵחַ בְּרֶגֶל?",
           "latin": "Kama zman ze loke'akh be-regel?",
           "fr": "Combien de temps cela prend-il à pied ?"
         },
         {
           "speaker": "עוֹבֶרֶת אוֹרַח",
           "original": "עֶשֶׂר דַּקּוֹת, אוּלַי קְצָת פָּחוֹת.",
           "latin": "Eser dakot, ulai ktzat pakhot.",
           "fr": "Dix minutes, peut-être un peu moins."
         },
         {
           "speaker": "תַּיָּר",
           "original": "יֵשׁ תַּחֲנַת אוֹטוֹבּוּס קְרוֹבָה?",
           "latin": "Yesh takhanat autobus krova?",
           "fr": "Y a-t-il un arrêt de bus à proximité ?"
         },
         {
           "speaker": "עוֹבֶרֶת אוֹרַח",
           "original": "כֵּן, מוּל הַבַּנְק, מִצַּד יָמִין.",
           "latin": "Ken, mul ha-bank, mi-tsad yamin.",
           "fr": "Oui, en face de la banque, sur la droite."
         },
         {
           "speaker": "תַּיָּר",
           "original": "תּוֹדָה רַבָּה עַל הָעֶזְרָה.",
           "latin": "Toda raba al ha-ezra.",
           "fr": "Merci beaucoup pour votre aide."
         },
         {
           "speaker": "עוֹבֶרֶת אוֹרַח",
           "original": "בְּכֵיף! תְּהַנֶּה מֵהַבִּיקוּר.",
           "latin": "Be-kef! Tehane me-ha-bikur.",
           "fr": "Avec plaisir ! Profitez de votre visite."
         }
       ],
       "grammar": [
         {
           "title": "Le mot interrogatif אֵיפֹה",
           "example": "אֵיפֹה הַמּוּזֵאוֹן?",
           "explanation": "אֵיפֹה (eifo) signifie « où »."
         },
         {
           "title": "L’impératif",
           "example": "תַּמְשִׁיךְ יָשָׁר",
           "explanation": "תַּמְשִׁיךְ (tamshikh) donne une instruction à un homme : continuez."
         },
         {
           "title": "Les directions",
           "example": "שְׂמֹאל / יָמִין",
           "explanation": "שְׂמֹאל (smol) = gauche ; יָמִין (yamin) = droite."
         },
         {
           "title": "La durée avec לוקח",
           "example": "כַּמָּה זְמַן זֶה לוֹקֵחַ?",
           "explanation": "זֶה לוֹקֵחַ signifie « cela prend »."
         },
         {
           "title": "L’accord de l’adjectif",
           "example": "תַּחֲנָה קְרוֹבָה",
           "explanation": "קָרוֹב (karov) devient קְרוֹבָה (krova) au féminin."
         }
       ],
       "vocabulary": [
         {
           "term": "סְלִיחָה",
           "latin": "slikha",
           "meaning": "excusez-moi",
           "kind": "formule"
         },
         {
           "term": "אֵיפֹה",
           "latin": "eifo",
           "meaning": "où",
           "kind": "mot interrogatif"
         },
         {
           "term": "מוּזֵאוֹן",
           "latin": "muze'on",
           "meaning": "musée",
           "kind": "nom"
         },
         {
           "term": "יָשָׁר",
           "latin": "yashar",
           "meaning": "tout droit",
           "kind": "adverbe"
         },
         {
           "term": "לִפְנוֹת",
           "latin": "lifnot",
           "meaning": "tourner",
           "kind": "verbe"
         },
         {
           "term": "שְׂמֹאל",
           "latin": "smol",
           "meaning": "gauche",
           "kind": "nom"
         },
         {
           "term": "יָמִין",
           "latin": "yamin",
           "meaning": "droite",
           "kind": "nom"
         },
         {
           "term": "בְּרֶגֶל",
           "latin": "be-regel",
           "meaning": "à pied",
           "kind": "expression"
         },
         {
           "term": "תַּחֲנָה",
           "latin": "takhaná",
           "meaning": "arrêt, station",
           "kind": "nom"
         },
         {
           "term": "עֶזְרָה",
           "latin": "ezra",
           "meaning": "aide",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "סְלִיחָה",
             "אֵיפֹה",
             "מוּזֵאוֹן"
           ],
           "accepted": [
             "סְלִיחָה"
           ],
           "explanation": "סְלִיחָה (slikha) signifie « excusez-moi »."
         },
         {
           "type": "text",
           "question": "Traduisez : « tout droit ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "יָשָׁר"
           ],
           "solution": "יָשָׁר",
           "explanation": "יָשָׁר signifie « tout droit »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot hébreu correspondant.",
           "prompt": "droite",
           "accepted": [
             "יָמִין"
           ],
           "solution": "יָמִין",
           "explanation": "יָמִין signifie « droite »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « aide » ?",
           "options": [
             "בְּרֶגֶל",
             "תַּחֲנָה",
             "עֶזְרָה"
           ],
           "accepted": [
             "עֶזְרָה"
           ],
           "explanation": "עֶזְרָה signifie « aide »."
         }
       ]
     },
     "4": {
       "title": "À l’hôtel",
       "setting": "Un voyageur arrive à la réception d’un hôtel à Haïfa.",
       "dialogue": [
         {
           "speaker": "פְּקִידָה",
           "original": "עֶרֶב טוֹב, אֵיךְ אֶפְשָׁר לַעֲזוֹר?",
           "latin": "Erev tov, ekh efshar la'azor?",
           "fr": "Bonsoir, comment puis-je vous aider ?"
         },
         {
           "speaker": "אוֹרֵחַ",
           "original": "יֵשׁ לִי הַזְמָנָה עַל שֵׁם כֹּהֵן.",
           "latin": "Yesh li hazmana al shem Cohen.",
           "fr": "J’ai une réservation au nom de Cohen."
         },
         {
           "speaker": "פְּקִידָה",
           "original": "בְּוַדַּאי. אֶפְשָׁר לִרְאוֹת תְּעוּדָה מְזַהָה?",
           "latin": "Bevadai. Efshar lir'ot te'uda mezaha?",
           "fr": "Bien sûr. Puis-je voir une pièce d’identité ?"
         },
         {
           "speaker": "אוֹרֵחַ",
           "original": "כֵּן, הִנֵּה הַדַּרְכּוֹן שֶׁלִּי.",
           "latin": "Ken, hine ha-darkon sheli.",
           "fr": "Oui, voici mon passeport."
         },
         {
           "speaker": "פְּקִידָה",
           "original": "תּוֹדָה. הַחֶדֶר שֶׁלְּךָ בַּקּוֹמָה הַשְּׁלִישִׁית.",
           "latin": "Toda. Ha-kheder shelkha ba-koma ha-shelishit.",
           "fr": "Merci. Votre chambre est au troisième étage."
         },
         {
           "speaker": "אוֹרֵחַ",
           "original": "יֵשׁ מַעֲלִית בַּמִּלּוּן?",
           "latin": "Yesh ma'alit ba-malon?",
           "fr": "Y a-t-il un ascenseur dans l’hôtel ?"
         },
         {
           "speaker": "פְּקִידָה",
           "original": "כֵּן, לְיַד הַמַּדְרֵגוֹת.",
           "latin": "Ken, leyad ha-madregot.",
           "fr": "Oui, à côté des escaliers."
         },
         {
           "speaker": "אוֹרֵחַ",
           "original": "מָתַי מַגִּישִׁים אֶת אֲרוּחַת הַבֹּקֶר?",
           "latin": "Matai magishim et arukhat ha-boker?",
           "fr": "À quelle heure sert-on le petit-déjeuner ?"
         },
         {
           "speaker": "פְּקִידָה",
           "original": "מִשֶּׁבַע עַד עֶשֶׂר, בַּחֶדֶר לְיַד הַלּוֹבִּי.",
           "latin": "Mi-sheva ad eser, ba-kheder leyad ha-lobi.",
           "fr": "De sept à dix heures, dans la salle près du hall."
         },
         {
           "speaker": "אוֹרֵחַ",
           "original": "מְעוּלֶה, תּוֹדָה עַל הַכֹּל.",
           "latin": "Me'ule, toda al ha-kol.",
           "fr": "Parfait, merci pour tout."
         }
       ],
       "grammar": [
         {
           "title": "Avoir avec יש",
           "example": "יֵשׁ לִי הַזְמָנָה",
           "explanation": "יֵשׁ לִי signifie « j’ai »."
         },
         {
           "title": "La demande polie",
           "example": "אֶפְשָׁר לִרְאוֹת…?",
           "explanation": "אֶפְשָׁר (efshar) signifie « peut-on ». Il est suivi de לְ + infinitif."
         },
         {
           "title": "Les possessifs",
           "example": "הַדַּרְכּוֹן שֶׁלִּי",
           "explanation": "שֶׁלִּי = à moi ; שֶׁלְּךָ = à toi (masculin)."
         },
         {
           "title": "Les ordinaux",
           "example": "קוֹמָה שְׁלִישִׁית",
           "explanation": "שְׁלִישִׁית signifie troisième au féminin, en accord avec קוֹמָה."
         },
         {
           "title": "De… à…",
           "example": "מִשֶּׁבַע עַד עֶשֶׂר",
           "explanation": "מִן… עַד… exprime un intervalle : de… à…"
         }
       ],
       "vocabulary": [
         {
           "term": "עֶרֶב טוֹב",
           "latin": "erev tov",
           "meaning": "bonsoir",
           "kind": "formule"
         },
         {
           "term": "הַזְמָנָה",
           "latin": "hazmana",
           "meaning": "réservation",
           "kind": "nom"
         },
         {
           "term": "עַל שֵׁם",
           "latin": "al shem",
           "meaning": "au nom de",
           "kind": "expression"
         },
         {
           "term": "תְּעוּדָה מְזַהָה",
           "latin": "te'uda mezaha",
           "meaning": "pièce d’identité",
           "kind": "nom"
         },
         {
           "term": "דַּרְכּוֹן",
           "latin": "darkon",
           "meaning": "passeport",
           "kind": "nom"
         },
         {
           "term": "חֶדֶר",
           "latin": "kheder",
           "meaning": "chambre",
           "kind": "nom"
         },
         {
           "term": "קוֹמָה",
           "latin": "koma",
           "meaning": "étage",
           "kind": "nom"
         },
         {
           "term": "מַעֲלִית",
           "latin": "ma'alit",
           "meaning": "ascenseur",
           "kind": "nom"
         },
         {
           "term": "מַדְרֵגוֹת",
           "latin": "madregot",
           "meaning": "escaliers",
           "kind": "nom"
         },
         {
           "term": "אֲרוּחַת הַבֹּקֶר",
           "latin": "arukhat ha-boker",
           "meaning": "petit-déjeuner",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "עֶרֶב טוֹב",
             "הַזְמָנָה",
             "עַל שֵׁם"
           ],
           "accepted": [
             "עֶרֶב טוֹב"
           ],
           "explanation": "עֶרֶב טוֹב (erev tov) signifie « bonsoir »."
         },
         {
           "type": "text",
           "question": "Traduisez : « pièce d’identité ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "תְּעוּדָה מְזַהָה"
           ],
           "solution": "תְּעוּדָה מְזַהָה",
           "explanation": "תְּעוּדָה מְזַהָה signifie « pièce d’identité »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot hébreu correspondant.",
           "prompt": "étage",
           "accepted": [
             "קוֹמָה"
           ],
           "solution": "קוֹמָה",
           "explanation": "קוֹמָה signifie « étage »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « petit-déjeuner » ?",
           "options": [
             "מַעֲלִית",
             "מַדְרֵגוֹת",
             "אֲרוּחַת הַבֹּקֶר"
           ],
           "accepted": [
             "אֲרוּחַת הַבֹּקֶר"
           ],
           "explanation": "אֲרוּחַת הַבֹּקֶר signifie « petit-déjeuner »."
         }
       ]
     },
     "5": {
       "title": "Organiser une sortie",
       "setting": "Deux amis organisent une journée à la plage.",
       "dialogue": [
         {
           "speaker": "אֲבִי",
           "original": "מָה אַתְּ אוֹמֶרֶת עַל לָלֶכֶת לַיָּם בְּשַׁבָּת?",
           "latin": "Ma at omeret al lalekhet la-yam be-shabat?",
           "fr": "Que dirais-tu d’aller à la mer samedi ?"
         },
         {
           "speaker": "מַיָּה",
           "original": "רַעְיוֹן מְעוּלֶה! בְּאֵיזוֹ שָׁעָה נֵצֵא?",
           "latin": "Ra'ayon me'ule! Be'eizo sha'a netse?",
           "fr": "Excellente idée ! À quelle heure partirons-nous ?"
         },
         {
           "speaker": "אֲבִי",
           "original": "אִם נֵצֵא מֻקְדָּם, נִמְצָא מָקוֹם טוֹב לָשֶׁבֶת.",
           "latin": "Im netse mukdam, nimtsa makom tov lashevet.",
           "fr": "Si nous partons tôt, nous trouverons un bon endroit où nous asseoir."
         },
         {
           "speaker": "מַיָּה",
           "original": "אֲנִי צְרִיכָה לִקְנוֹת מַשֶּׁהוּ לֶאֱכוֹל בַּדֶּרֶךְ.",
           "latin": "Ani tsrikha liknot mashehu le'ekhol ba-derekh.",
           "fr": "Je dois acheter quelque chose à manger pour la route."
         },
         {
           "speaker": "אֲבִי",
           "original": "אֶפְשָׁר לַעֲצֹר בַּסוּפֶּרְמַרְקֶט לִפְנֵי הַיָּם.",
           "latin": "Efshar la'atsor ba-supermarket lifnei ha-yam.",
           "fr": "On peut s’arrêter au supermarché avant la mer."
         },
         {
           "speaker": "מַיָּה",
           "original": "טוֹב. אֲנִי אָבִיא פֵּרוֹת וּמַיִם.",
           "latin": "Tov. Ani avi perot u-mayim.",
           "fr": "D’accord. J’apporterai des fruits et de l’eau."
         },
         {
           "speaker": "אֲבִי",
           "original": "אֲנִי אָקַח מַגֶּבֶת וְכַדּוּר.",
           "latin": "Ani ekakh magevet ve-kadur.",
           "fr": "Je prendrai une serviette et un ballon."
         },
         {
           "speaker": "מַיָּה",
           "original": "מָה נַעֲשֶׂה אִם יִהְיֶה קַר?",
           "latin": "Ma na'ase im yihye kar?",
           "fr": "Que ferons-nous s’il fait froid ?"
         },
         {
           "speaker": "אֲבִי",
           "original": "נִמְצָא בֵּית קָפֶה קָרוֹב וְנִשְׁתֶּה מַשֶּׁהוּ חַם.",
           "latin": "Nimtsa beit kafe karov ve-nishte mashehu kham.",
           "fr": "Nous trouverons un café à proximité et boirons quelque chose de chaud."
         },
         {
           "speaker": "מַיָּה",
           "original": "סִכַּמְנוּ! אֲנִי מְחַכָּה לְשַׁבָּת.",
           "latin": "Sikhámnu! Ani mekhaka le-shabat.",
           "fr": "C’est entendu ! J’ai hâte d’être à samedi."
         }
       ],
       "grammar": [
         {
           "title": "Proposer une activité",
           "example": "מָה אַתְּ אוֹמֶרֶת עַל…?",
           "explanation": "Expression courante pour demander « que dirais-tu de… ? »."
         },
         {
           "title": "Le futur au pluriel",
           "example": "נֵצֵא / נִמְצָא",
           "explanation": "Le préfixe נ־ marque souvent la première personne du pluriel au futur."
         },
         {
           "title": "La condition avec אם",
           "example": "אִם נֵצֵא מֻקְדָּם…",
           "explanation": "אִם signifie « si »."
         },
         {
           "title": "L’obligation",
           "example": "אֲנִי צְרִיכָה לִקְנוֹת",
           "explanation": "צָרִיךְ au masculin, צְרִיכָה au féminin, suivi de לְ + infinitif."
         },
         {
           "title": "Le futur pour les projets",
           "example": "אָבִיא / אָקַח",
           "explanation": "אָבִיא = j’apporterai ; אָקַח = je prendrai."
         }
       ],
       "vocabulary": [
         {
           "term": "לָלֶכֶת",
           "latin": "lalekhet",
           "meaning": "aller, marcher",
           "kind": "verbe"
         },
         {
           "term": "הַיָּם",
           "latin": "ha-yam",
           "meaning": "la mer",
           "kind": "nom"
         },
         {
           "term": "רַעְיוֹן",
           "latin": "ra'ayon",
           "meaning": "idée",
           "kind": "nom"
         },
         {
           "term": "מֻקְדָּם",
           "latin": "mukdam",
           "meaning": "tôt",
           "kind": "adverbe"
         },
         {
           "term": "לִמְצֹא",
           "latin": "limtso",
           "meaning": "trouver",
           "kind": "verbe"
         },
         {
           "term": "לִקְנוֹת",
           "latin": "liknot",
           "meaning": "acheter",
           "kind": "verbe"
         },
         {
           "term": "בַּדֶּרֶךְ",
           "latin": "ba-derekh",
           "meaning": "en chemin",
           "kind": "expression"
         },
         {
           "term": "פֵּרוֹת",
           "latin": "perot",
           "meaning": "fruits",
           "kind": "nom"
         },
         {
           "term": "מַגֶּבֶת",
           "latin": "magevet",
           "meaning": "serviette",
           "kind": "nom"
         },
         {
           "term": "לְחַכּוֹת לְ",
           "latin": "lekhakot le-",
           "meaning": "attendre, avoir hâte de",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לָלֶכֶת",
             "הַיָּם",
             "רַעְיוֹן"
           ],
           "accepted": [
             "לָלֶכֶת"
           ],
           "explanation": "לָלֶכֶת (lalekhet) signifie « aller, marcher »."
         },
         {
           "type": "text",
           "question": "Traduisez : « tôt ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "מֻקְדָּם"
           ],
           "solution": "מֻקְדָּם",
           "explanation": "מֻקְדָּם signifie « tôt »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot hébreu correspondant.",
           "prompt": "en chemin",
           "accepted": [
             "בַּדֶּרֶךְ"
           ],
           "solution": "בַּדֶּרֶךְ",
           "explanation": "בַּדֶּרֶךְ signifie « en chemin »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « attendre, avoir hâte de » ?",
           "options": [
             "פֵּרוֹת",
             "מַגֶּבֶת",
             "לְחַכּוֹת לְ"
           ],
           "accepted": [
             "לְחַכּוֹת לְ"
           ],
           "explanation": "לְחַכּוֹת לְ signifie « attendre, avoir hâte de »."
         }
       ]
     }
   },
   A2: {
     "1": {
       "title": "Prendre rendez-vous",
       "setting": "Une personne téléphone à un cabinet médical pour fixer un rendez-vous.",
       "dialogue": [
         {
           "speaker": "מַזְכִּירָה",
           "original": "מִרְפָּאַת ד״ר לֵוִי, שָׁלוֹם. אֵיךְ אֶפְשָׁר לַעֲזוֹר?",
           "latin": "Mirpa'at doktor Levi, shalom. Ekh efshar la'azor?",
           "fr": "Cabinet du docteur Lévy, bonjour. Comment puis-je vous aider ?"
         },
         {
           "speaker": "מִיכָל",
           "original": "שָׁלוֹם, אֲנִי רוֹצָה לִקְבֹּעַ תּוֹר לְשָׁבוּעַ הַבָּא.",
           "latin": "Shalom, ani rotza likboa tor le-shavua ha-ba.",
           "fr": "Bonjour, je voudrais prendre rendez-vous pour la semaine prochaine."
         },
         {
           "speaker": "מַזְכִּירָה",
           "original": "בְּאֵיזֶה יוֹם נוֹחַ לָךְ?",
           "latin": "Be'eize yom no'akh lakh?",
           "fr": "Quel jour te conviendrait ?"
         },
         {
           "speaker": "מִיכָל",
           "original": "יוֹם שְׁלִישִׁי אַחֲרֵי הַצָּהֳרַיִם, אִם אֶפְשָׁר.",
           "latin": "Yom shlishi akharei ha-tsohorayim, im efshar.",
           "fr": "Mardi après-midi, si possible."
         },
         {
           "speaker": "מַזְכִּירָה",
           "original": "יֵשׁ תּוֹר בְּשָׁלוֹשׁ וָרֶבַע. זֶה מַתְאִים?",
           "latin": "Yesh tor be-shalosh va-reva. Ze mat'im?",
           "fr": "Il y a un rendez-vous à quinze heures quinze. Cela convient ?"
         },
         {
           "speaker": "מִיכָל",
           "original": "כֵּן, מְעוּלֶה. כַּמָּה זְמַן נִמְשָׁךְ הַבִּיקוּר?",
           "latin": "Ken, me'ule. Kama zman nimshakh ha-bikur?",
           "fr": "Oui, parfait. Combien de temps dure la consultation ?"
         },
         {
           "speaker": "מַזְכִּירָה",
           "original": "בְּדֶרֶךְ כְּלָל כְּעֶשְׂרִים דַּקּוֹת.",
           "latin": "Be-derekh klal ke-esrim dakot.",
           "fr": "En général, environ vingt minutes."
         },
         {
           "speaker": "מִיכָל",
           "original": "הַאִם צָרִיךְ לְהָבִיא אֶת תּוֹצְאוֹת הַבְּדִיקוֹת?",
           "latin": "Ha'im tsarikh lehavi et totsa'ot ha-bdikot?",
           "fr": "Faut-il apporter les résultats des examens ?"
         },
         {
           "speaker": "מַזְכִּירָה",
           "original": "כֵּן, אִם יֵשׁ לָךְ. אֲנִי רוֹשֶׁמֶת אוֹתָךְ לְיוֹם שְׁלִישִׁי.",
           "latin": "Ken, im yesh lakh. Ani roshemet otakh le-yom shlishi.",
           "fr": "Oui, si tu en as. Je t’inscris pour mardi."
         },
         {
           "speaker": "מִיכָל",
           "original": "תּוֹדָה רַבָּה, וְיוֹם טוֹב!",
           "latin": "Toda raba, ve-yom tov!",
           "fr": "Merci beaucoup et bonne journée !"
         }
       ],
       "grammar": [
         {
           "title": "Exprimer une demande",
           "example": "אֲנִי רוֹצָה לִקְבֹּעַ תּוֹר",
           "explanation": "רוֹצֶה / רוֹצָה + infinitif signifie « vouloir faire ». Le genre du locuteur modifie la forme."
         },
         {
           "title": "Exprimer une condition avec אם",
           "example": "אִם אֶפְשָׁר",
           "explanation": "אִם signifie « si » et introduit une condition. Dans אִם אֶפְשָׁר, la formule exprime une demande atténuée : « si c’est possible »."
         },
         {
           "title": "Les heures",
           "example": "בְּשָׁלוֹשׁ וָרֶבַע",
           "explanation": "Pour dire 15 h 15 : שלוש ורבע, littéralement « trois et quart »."
         },
         {
           "title": "La durée avec נמשך",
           "example": "כַּמָּה זְמַן נִמְשָׁךְ…?",
           "explanation": "נִמְשָׁךְ (nimshakh) signifie « durer / se prolonger »."
         },
         {
           "title": "L’obligation impersonnelle",
           "example": "צָרִיךְ לְהָבִיא",
           "explanation": "צָרִיךְ לְ + infinitif signifie « il faut / on doit ». La forme peut s’accorder avec le sujet."
         }
       ],
       "vocabulary": [
         {
           "term": "לִקְבֹּעַ תּוֹר",
           "latin": "likboa tor",
           "meaning": "prendre rendez-vous",
           "kind": "expression"
         },
         {
           "term": "שָׁבוּעַ הַבָּא",
           "latin": "shavua ha-ba",
           "meaning": "la semaine prochaine",
           "kind": "expression"
         },
         {
           "term": "נוֹחַ",
           "latin": "no'akh",
           "meaning": "pratique, commode",
           "kind": "adjectif"
         },
         {
           "term": "אַחֲרֵי",
           "latin": "akharei",
           "meaning": "après",
           "kind": "préposition"
         },
         {
           "term": "צָהֳרַיִם",
           "latin": "tsohorayim",
           "meaning": "midi, après-midi",
           "kind": "nom"
         },
         {
           "term": "רֶבַע",
           "latin": "reva",
           "meaning": "quart",
           "kind": "nom"
         },
         {
           "term": "בִּיקוּר",
           "latin": "bikur",
           "meaning": "visite, consultation",
           "kind": "nom"
         },
         {
           "term": "לְהִמָּשֵׁךְ",
           "latin": "lehimmashekh",
           "meaning": "durer",
           "kind": "verbe"
         },
         {
           "term": "תּוֹצָאָה",
           "latin": "totsa'a",
           "meaning": "résultat",
           "kind": "nom"
         },
         {
           "term": "לִרְשֹׁם",
           "latin": "lirshom",
           "meaning": "inscrire, noter",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לִקְבֹּעַ תּוֹר",
             "שָׁבוּעַ הַבָּא",
             "נוֹחַ"
           ],
           "accepted": [
             "לִקְבֹּעַ תּוֹר"
           ],
           "explanation": "לִקְבֹּעַ תּוֹר (likboa tor) signifie « prendre rendez-vous »."
         },
         {
           "type": "text",
           "question": "Traduisez : « après ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "אַחֲרֵי"
           ],
           "solution": "אַחֲרֵי",
           "explanation": "אַחֲרֵי signifie « après »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "visite, consultation",
           "accepted": [
             "בִּיקוּר"
           ],
           "solution": "בִּיקוּר",
           "explanation": "בִּיקוּר signifie « visite, consultation »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « inscrire, noter » ?",
           "options": [
             "לְהִמָּשֵׁךְ",
             "תּוֹצָאָה",
             "לִרְשֹׁם"
           ],
           "accepted": [
             "לִרְשֹׁם"
           ],
           "explanation": "לִרְשֹׁם signifie « inscrire, noter »."
         }
       ]
     },
     "2": {
       "title": "Faire des achats",
       "setting": "Un client cherche un manteau dans un magasin de vêtements.",
       "dialogue": [
         {
           "speaker": "מוֹכֶרֶת",
           "original": "אֶפְשָׁר לַעֲזוֹר לְךָ לִמְצֹא מַשֶּׁהוּ?",
           "latin": "Efshar la'azor lekha limtso mashehu?",
           "fr": "Puis-je vous aider à trouver quelque chose ?"
         },
         {
           "speaker": "יוֹנָתָן",
           "original": "כֵּן, אֲנִי מְחַפֵּשׂ מְעִיל לַחוֹרֶף.",
           "latin": "Ken, ani mekhapes me'il la-khoref.",
           "fr": "Oui, je cherche un manteau pour l’hiver."
         },
         {
           "speaker": "מוֹכֶרֶת",
           "original": "אֵיזֶה צֶבַע אַתָּה מַעֲדִיף?",
           "latin": "Eize tseva ata ma'adif?",
           "fr": "Quelle couleur préférez-vous ?"
         },
         {
           "speaker": "יוֹנָתָן",
           "original": "אֲנִי מַעֲדִיף שָׁחוֹר אוֹ כָּחוֹל כֵּהֶה.",
           "latin": "Ani ma'adif shakh or o kakhol kehe.",
           "fr": "Je préfère le noir ou le bleu foncé."
         },
         {
           "speaker": "מוֹכֶרֶת",
           "original": "יֵשׁ לָנוּ אֶת הַדֶּגֶם הַזֶּה בְּשְׁנֵי הַצְּבָעִים.",
           "latin": "Yesh lanu et ha-degem ha-ze bi-shnei ha-tseva'im.",
           "fr": "Nous avons ce modèle dans les deux couleurs."
         },
         {
           "speaker": "יוֹנָתָן",
           "original": "אֶפְשָׁר לִמְדֹּד אוֹתוֹ?",
           "latin": "Efshar limdod oto?",
           "fr": "Puis-je l’essayer ?"
         },
         {
           "speaker": "מוֹכֶרֶת",
           "original": "בְּוַדַּאי. תָּאֵי הַמְּדִידָה נִמְצָאִים מִשְּׂמֹאל.",
           "latin": "Bevadai. Ta'ei ha-medida nimtsa'im mi-smol.",
           "fr": "Bien sûr. Les cabines d’essayage se trouvent à gauche."
         },
         {
           "speaker": "יוֹנָתָן",
           "original": "הוּא קְצָת גָּדוֹל עָלַי. יֵשׁ מִדָּה קְטַנָּה יוֹתֵר?",
           "latin": "Hu ktzat gadol alai. Yesh mida ktana yoter?",
           "fr": "Il est un peu grand pour moi. Avez-vous une taille plus petite ?"
         },
         {
           "speaker": "מוֹכֶרֶת",
           "original": "כֵּן, אֲבִיא לְךָ מִדָּה אַחַת קְטַנָּה יוֹתֵר.",
           "latin": "Ken, avi lekha mida akhat ktana yoter.",
           "fr": "Oui, je vais vous apporter une taille en dessous."
         },
         {
           "speaker": "יוֹנָתָן",
           "original": "זֶה מַתְאִים בְּדִיּוּק. אֲנִי אֶקַּח אוֹתוֹ.",
           "latin": "Ze mat'im be-diyuk. Ani ekakh oto.",
           "fr": "Celui-ci va parfaitement. Je le prends."
         }
       ],
       "grammar": [
         {
           "title": "Le présent des verbes en פיעל",
           "example": "אֲנִי מְחַפֵּשׂ",
           "explanation": "מְחַפֵּשׂ (mekhapes) est le présent masculin de לחפש ; מְחַפֶּשֶׂת au féminin."
         },
         {
           "title": "Le comparatif avec יותר",
           "example": "מִדָּה קְטַנָּה יוֹתֵר",
           "explanation": "יוֹתֵר placé après l’adjectif signifie « plus » : plus petit, plus grand."
         },
         {
           "title": "Le pronom objet",
           "example": "אֶפְשָׁר לִמְדֹּד אוֹתוֹ?",
           "explanation": "אוֹתוֹ (oto) reprend un nom masculin singulier ; אוֹתָהּ (ota) un nom féminin."
         },
         {
           "title": "La localisation avec נמצא",
           "example": "תָּאֵי הַמְּדִידָה נִמְצָאִים…",
           "explanation": "נִמְצָא / נִמְצֵאת / נִמְצָאִים s’accorde avec le sujet et signifie « se trouver »."
         },
         {
           "title": "Le futur pour une décision",
           "example": "אֲנִי אֶקַּח אוֹתוֹ",
           "explanation": "אֶקַּח (ekakh) est le futur « je prendrai ». Il peut exprimer une décision immédiate."
         }
       ],
       "vocabulary": [
         {
           "term": "לְחַפֵּשׂ",
           "latin": "lekhapes",
           "meaning": "chercher",
           "kind": "verbe"
         },
         {
           "term": "מְעִיל",
           "latin": "me'il",
           "meaning": "manteau",
           "kind": "nom"
         },
         {
           "term": "חוֹרֶף",
           "latin": "khoref",
           "meaning": "hiver",
           "kind": "nom"
         },
         {
           "term": "לְהַעֲדִיף",
           "latin": "leha'adif",
           "meaning": "préférer",
           "kind": "verbe"
         },
         {
           "term": "כָּחוֹל",
           "latin": "kakhol",
           "meaning": "bleu",
           "kind": "adjectif"
         },
         {
           "term": "כֵּהֶה",
           "latin": "kehe",
           "meaning": "foncé",
           "kind": "adjectif"
         },
         {
           "term": "דֶּגֶם",
           "latin": "degem",
           "meaning": "modèle",
           "kind": "nom"
         },
         {
           "term": "לִמְדֹּד",
           "latin": "limdod",
           "meaning": "essayer (un vêtement)",
           "kind": "verbe"
         },
         {
           "term": "תָּא מְדִידָה",
           "latin": "ta med ida",
           "meaning": "cabine d’essayage",
           "kind": "nom"
         },
         {
           "term": "בְּדִיּוּק",
           "latin": "be-diyuk",
           "meaning": "exactement, parfaitement",
           "kind": "adverbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לְחַפֵּשׂ",
             "מְעִיל",
             "חוֹרֶף"
           ],
           "accepted": [
             "לְחַפֵּשׂ"
           ],
           "explanation": "לְחַפֵּשׂ (lekhapes) signifie « chercher »."
         },
         {
           "type": "text",
           "question": "Traduisez : « préférer ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "לְהַעֲדִיף"
           ],
           "solution": "לְהַעֲדִיף",
           "explanation": "לְהַעֲדִיף signifie « préférer »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "modèle",
           "accepted": [
             "דֶּגֶם"
           ],
           "solution": "דֶּגֶם",
           "explanation": "דֶּגֶם signifie « modèle »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « exactement, parfaitement » ?",
           "options": [
             "לִמְדֹּד",
             "תָּא מְדִידָה",
             "בְּדִיּוּק"
           ],
           "accepted": [
             "בְּדִיּוּק"
           ],
           "explanation": "בְּדִיּוּק signifie « exactement, parfaitement »."
         }
       ]
     },
     "3": {
       "title": "Raconter un week-end",
       "setting": "Deux amis racontent leur week-end après une randonnée.",
       "dialogue": [
         {
           "speaker": "אֶלִי",
           "original": "אֵיךְ הָיָה סוֹף הַשָּׁבוּעַ שֶׁלְּךָ?",
           "latin": "Ekh haya sof ha-shavua shelkha?",
           "fr": "Comment s’est passé ton week-end ?"
         },
         {
           "speaker": "רֹנִית",
           "original": "מְעוּלֶה! יָצָאנוּ לְטִיּוּל בַּצָּפוֹן וְהָלַכְנוּ כִּמְעַט חָמֵשׁ שָׁעוֹת.",
           "latin": "Me'ule! Yatsanu le-tiyul ba-tsafon ve-halakhnou kim'at khamesh sha'ot.",
           "fr": "Excellent ! Nous sommes partis en excursion dans le nord et avons marché presque cinq heures."
         },
         {
           "speaker": "אֶלִי",
           "original": "זֶה נִשְׁמָע מְעַיֵּף. הָיָה לָכֶם מֶזֶג אֲוִיר טוֹב?",
           "latin": "Ze nishma me'ayef. Haya lakhem mezeg avir tov?",
           "fr": "Cela semble fatigant. Vous avez eu beau temps ?"
         },
         {
           "speaker": "רֹנִית",
           "original": "בַּבֹּקֶר הָיָה קְצָת קַר, אֲבָל אַחַר כָּךְ הַשֶּׁמֶשׁ יָצְאָה.",
           "latin": "Ba-boker haya ktzat kar, aval akhar kakh ha-shemesh yatsa'a.",
           "fr": "Le matin, il faisait un peu froid, mais ensuite le soleil est apparu."
         },
         {
           "speaker": "אֶלִי",
           "original": "עֲצַרְתֶּם בְּאֵיזֶה מָקוֹם לֶאֱכוֹל?",
           "latin": "Atsartem be'eize makom le'ekhol?",
           "fr": "Vous vous êtes arrêtés quelque part pour manger ?"
         },
         {
           "speaker": "רֹנִית",
           "original": "כֵּן, מָצָאנוּ מַסְעָדָה קְטַנָּה בְּכְפָר לְיַד הַמַּסְלוּל.",
           "latin": "Ken, matsanu mis'ada ktana be-kfar leyad ha-maslul.",
           "fr": "Oui, nous avons trouvé un petit restaurant dans un village près du sentier."
         },
         {
           "speaker": "אֶלִי",
           "original": "מַה הִזְמַנְתֶּם?",
           "latin": "Ma hizmantem?",
           "fr": "Qu’avez-vous commandé ?"
         },
         {
           "speaker": "רֹנִית",
           "original": "מָרָק חַם וְסָלָט. הַכֹּל הָיָה טָרִי וְטָעִים.",
           "latin": "Marak kham ve-salat. Ha-kol haya tari ve-ta'im.",
           "fr": "Une soupe chaude et une salade. Tout était frais et délicieux."
         },
         {
           "speaker": "אֶלִי",
           "original": "הֲיִיתִי צָרִיךְ לְהִצְטָרֵף אֲלֵיכֶם!",
           "latin": "Hayiti tsarikh lehitstaref aleikhem!",
           "fr": "J’aurais dû me joindre à vous !"
         },
         {
           "speaker": "רֹנִית",
           "original": "בַּפַּעַם הַבָּאָה תָּבוֹא אִתָּנוּ.",
           "latin": "Ba-pa'am ha-ba'a tavo itanu.",
           "fr": "La prochaine fois, viens avec nous."
         }
       ],
       "grammar": [
         {
           "title": "Le passé à la première personne du pluriel",
           "example": "יָצָאנוּ / הָלַכְנוּ",
           "explanation": "La terminaison ־נוּ marque souvent « nous » au passé : nous sommes sortis, nous avons marché."
         },
         {
           "title": "L’expression de la durée approximative",
           "example": "כִּמְעַט חָמֵשׁ שָׁעוֹת",
           "explanation": "כִּמְעַט signifie « presque ». שָׁעוֹת est le pluriel de שעה."
         },
         {
           "title": "Le passé de être",
           "example": "הָיָה קְצָת קַר",
           "explanation": "הָיָה (haya) signifie « il faisait / c’était » au masculin singulier."
         },
         {
           "title": "Le passé et les questions",
           "example": "מַה הִזְמַנְתֶּם?",
           "explanation": "הִזְמַנְתֶּם (hizmantem) est le passé, deuxième personne du pluriel masculin."
         },
         {
           "title": "L’obligation passée / regret",
           "example": "הֲיִיתִי צָרִיךְ לְהִצְטָרֵף",
           "explanation": "הָיִיתִי צָרִיךְ signifie « j’aurais dû / je devais » pour un locuteur masculin."
         }
       ],
       "vocabulary": [
         {
           "term": "סוֹף שָׁבוּעַ",
           "latin": "sof shavua",
           "meaning": "week-end",
           "kind": "nom"
         },
         {
           "term": "לָצֵאת",
           "latin": "latset",
           "meaning": "sortir, partir",
           "kind": "verbe"
         },
         {
           "term": "טִיּוּל",
           "latin": "tiyul",
           "meaning": "excursion, randonnée",
           "kind": "nom"
         },
         {
           "term": "כִּמְעַט",
           "latin": "kim'at",
           "meaning": "presque",
           "kind": "adverbe"
         },
         {
           "term": "מֶזֶג אֲוִיר",
           "latin": "mezeg avir",
           "meaning": "temps, météo",
           "kind": "nom"
         },
         {
           "term": "לַעֲצֹר",
           "latin": "la'atsor",
           "meaning": "s’arrêter",
           "kind": "verbe"
         },
         {
           "term": "מַסְעָדָה",
           "latin": "mis'ada",
           "meaning": "restaurant",
           "kind": "nom"
         },
         {
           "term": "מַסְלוּל",
           "latin": "maslul",
           "meaning": "sentier, itinéraire",
           "kind": "nom"
         },
         {
           "term": "טָרִי",
           "latin": "tari",
           "meaning": "frais",
           "kind": "adjectif"
         },
         {
           "term": "לְהִצְטָרֵף",
           "latin": "lehitstaref",
           "meaning": "se joindre à",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "סוֹף שָׁבוּעַ",
             "לָצֵאת",
             "טִיּוּל"
           ],
           "accepted": [
             "סוֹף שָׁבוּעַ"
           ],
           "explanation": "סוֹף שָׁבוּעַ (sof shavua) signifie « week-end »."
         },
         {
           "type": "text",
           "question": "Traduisez : « presque ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "כִּמְעַט"
           ],
           "solution": "כִּמְעַט",
           "explanation": "כִּמְעַט signifie « presque »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "restaurant",
           "accepted": [
             "מַסְעָדָה"
           ],
           "solution": "מַסְעָדָה",
           "explanation": "מַסְעָדָה signifie « restaurant »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « se joindre à » ?",
           "options": [
             "מַסְלוּל",
             "טָרִי",
             "לְהִצְטָרֵף"
           ],
           "accepted": [
             "לְהִצְטָרֵף"
           ],
           "explanation": "לְהִצְטָרֵף signifie « se joindre à »."
         }
       ]
     },
     "4": {
       "title": "Organiser un voyage",
       "setting": "Deux amis préparent un séjour de quelques jours dans le désert.",
       "dialogue": [
         {
           "speaker": "דָּנִי",
           "original": "כְּבָר הִזְמַנְתָּ מָקוֹם לִישׁוֹן לַטִּיּוּל?",
           "latin": "Kvar hizmanta makom lishon la-tiyul?",
           "fr": "As-tu déjà réservé un hébergement pour le voyage ?"
         },
         {
           "speaker": "מַיָּה",
           "original": "עֲדַיִן לֹא. אֲנִי מַשְׁוָה מְחִירִים בֵּין כַּמָּה מְלוֹנוֹת.",
           "latin": "Adayin lo. Ani mashva mekhirim bein kama melonot.",
           "fr": "Pas encore. Je compare les prix de plusieurs hôtels."
         },
         {
           "speaker": "דָּנִי",
           "original": "אֶפְשָׁר גַּם לִישׁוֹן בְּצִימֶר בְּמוֹשָׁב קָטָן.",
           "latin": "Efshar gam lishon be-tsimer be-moshav katan.",
           "fr": "On peut aussi dormir dans une chambre d’hôtes dans un petit village."
         },
         {
           "speaker": "מַיָּה",
           "original": "זֶה נִשְׁמָע מְעַנְיֵן. הַאִם יֵשׁ שָׁם מִטְבָּח?",
           "latin": "Ze nishma me'anyen. Ha'im yesh sham mitbakh?",
           "fr": "Cela semble intéressant. Y a-t-il une cuisine là-bas ?"
         },
         {
           "speaker": "דָּנִי",
           "original": "לְפִי הָאֲתָר, כֵּן. אֲבָל צָרִיךְ לְהִתְקַשֵּׁר וְלִבְדֹּק.",
           "latin": "Lefi ha-atar, ken. Aval tsarikh lehitkasher ve-livdok.",
           "fr": "D’après le site, oui. Mais il faut appeler et vérifier."
         },
         {
           "speaker": "מַיָּה",
           "original": "אֲנִי אֶתְקַשֵּׁר מָחָר בַּבֹּקֶר.",
           "latin": "Ani etkasher makhar ba-boker.",
           "fr": "J’appellerai demain matin."
         },
         {
           "speaker": "דָּנִי",
           "original": "כַּמָּה זְמַן יִקַּח לָנוּ לְהַגִּיעַ לַמָּקוֹם?",
           "latin": "Kama zman yikakh lanu lehagia la-makom?",
           "fr": "Combien de temps roulerons-nous jusqu’à l’endroit ?"
         },
         {
           "speaker": "מַיָּה",
           "original": "כְּשָׁלוֹשׁ שָׁעוֹת, אִם לֹא יִהְיֶה עוֹמֶס בַּדֶּרֶךְ.",
           "latin": "Ke-shalosh sha'ot, im lo yihye omes ba-derekh.",
           "fr": "Environ trois heures, s’il n’y a pas d’embouteillages."
         },
         {
           "speaker": "דָּנִי",
           "original": "אָז נֵצֵא מֻקְדָּם כְּדֵי לְהַגִּיעַ לִפְנֵי הַחֹשֶׁךְ.",
           "latin": "Az netse mukdam kedei lehagia lifnei ha-khoshekh.",
           "fr": "Alors nous partirons tôt afin d’arriver avant la nuit."
         },
         {
           "speaker": "מַיָּה",
           "original": "מַסְכִּימָה. אֲנִי אֲאַרְגֵּן אֶת הַמִּזוּוָדוֹת הַיּוֹם.",
           "latin": "Maskima. Ani a'argen et ha-mizvadot ha-yom.",
           "fr": "D’accord. Je préparerai les bagages aujourd’hui."
         }
       ],
       "grammar": [
         {
           "title": "Exprimer une action achevée au passé",
           "example": "כְּבָר הִזְמַנְתָּ?",
           "explanation": "En hébreu, le passé simple sert souvent à exprimer une action achevée : הִזְמַנְתָּ = tu as réservé (masculin)."
         },
         {
           "title": "La comparaison",
           "example": "מַשְׁוָה מְחִירִים",
           "explanation": "לְהַשְׁווֹת (lehashvot) signifie comparer ; בֵּין… לְ… ou בֵּין… וּבֵין… sert à comparer des éléments."
         },
         {
           "title": "L’obligation impersonnelle",
           "example": "צָרִיךְ לְהִתְקַשֵּׁר",
           "explanation": "צָרִיךְ + infinitif signifie « il faut ». L’infinitif peut être coordonné avec וְ־."
         },
         {
           "title": "La condition avec אם",
           "example": "אִם לֹא יִהְיֶה עוֹמֶס",
           "explanation": "יִהְיֶה est le futur masculin de « être ». La proposition introduite par אם donne la condition."
         },
         {
           "title": "Le but avec כדי",
           "example": "כְּדֵי לְהַגִּיעַ",
           "explanation": "כְּדֵי לְ + infinitif signifie « afin de »."
         }
       ],
       "vocabulary": [
         {
           "term": "לִישׁוֹן",
           "latin": "lishon",
           "meaning": "dormir",
           "kind": "verbe"
         },
         {
           "term": "עֲדַיִן",
           "latin": "adayin",
           "meaning": "encore, pas encore",
           "kind": "adverbe"
         },
         {
           "term": "לְהַשְׁווֹת",
           "latin": "lehashvot",
           "meaning": "comparer",
           "kind": "verbe"
         },
         {
           "term": "מְחִיר",
           "latin": "mekhir",
           "meaning": "prix",
           "kind": "nom"
         },
         {
           "term": "מָלוֹן",
           "latin": "malon",
           "meaning": "hôtel",
           "kind": "nom"
         },
         {
           "term": "מוֹשָׁב",
           "latin": "moshav",
           "meaning": "village agricole",
           "kind": "nom"
         },
         {
           "term": "מִטְבָּח",
           "latin": "mitbakh",
           "meaning": "cuisine",
           "kind": "nom"
         },
         {
           "term": "לְהִתְקַשֵּׁר",
           "latin": "lehitkasher",
           "meaning": "téléphoner, contacter",
           "kind": "verbe"
         },
         {
           "term": "עוֹמֶס",
           "latin": "omes",
           "meaning": "circulation dense, embouteillage",
           "kind": "nom"
         },
         {
           "term": "כְּדֵי",
           "latin": "kedei",
           "meaning": "afin de",
           "kind": "conjonction"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לִישׁוֹן",
             "עֲדַיִן",
             "לְהַשְׁווֹת"
           ],
           "accepted": [
             "לִישׁוֹן"
           ],
           "explanation": "לִישׁוֹן (lishon) signifie « dormir »."
         },
         {
           "type": "text",
           "question": "Traduisez : « prix ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "מְחִיר"
           ],
           "solution": "מְחִיר",
           "explanation": "מְחִיר signifie « prix »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "cuisine",
           "accepted": [
             "מִטְבָּח"
           ],
           "solution": "מִטְבָּח",
           "explanation": "מִטְבָּח signifie « cuisine »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « afin de » ?",
           "options": [
             "לְהִתְקַשֵּׁר",
             "עוֹמֶס",
             "כְּדֵי"
           ],
           "accepted": [
             "כְּדֵי"
           ],
           "explanation": "כְּדֵי signifie « afin de »."
         }
       ]
     },
     "5": {
       "title": "Résoudre un problème de logement",
       "setting": "Une locataire contacte son propriétaire à propos d’une fuite d’eau.",
       "dialogue": [
         {
           "speaker": "שִׁירָה",
           "original": "סְלִיחָה שֶׁאֲנִי מַפְרִיעָה, אֲבָל יֵשׁ נְזִילָה מִתַּחַת לַכִּיּוֹר.",
           "latin": "Slikha she'ani mafria, aval yesh nezila mi-takhat la-kiyor.",
           "fr": "Désolée de vous déranger, mais il y a une fuite sous l’évier."
         },
         {
           "speaker": "בַּעַל הַדִּירָה",
           "original": "מֵתַי הִתְחִילָה הַבְּעָיָה?",
           "latin": "Matai hitkhila ha-be'aya?",
           "fr": "Quand le problème a-t-il commencé ?"
         },
         {
           "speaker": "שִׁירָה",
           "original": "שָׂמְתִּי לֵב לָזֶה אֶתְמוֹל בָּעֶרֶב.",
           "latin": "Samti lev la-ze etmol ba-erev.",
           "fr": "Je l’ai remarqué hier soir."
         },
         {
           "speaker": "בַּעַל הַדִּירָה",
           "original": "הַאִם סָגַרְתְּ אֶת הַבְּרָז?",
           "latin": "Ha'im sagart et ha-baraz?",
           "fr": "As-tu fermé le robinet ?"
         },
         {
           "speaker": "שִׁירָה",
           "original": "כֵּן, אֲבָל הַמַּיִם מַמְשִׁיכִים לִטְפֹּף.",
           "latin": "Ken, aval ha-mayim mamshikhim litpof.",
           "fr": "Oui, mais l’eau continue de goutter."
         },
         {
           "speaker": "בַּעַל הַדִּירָה",
           "original": "אֲנִי אֶשְׁלַח אִישׁ מִקְצוֹעַ מָחָר בַּבֹּקֶר.",
           "latin": "Ani eshlakh ish miktsoa makhar ba-boker.",
           "fr": "J’enverrai un professionnel demain matin."
         },
         {
           "speaker": "שִׁירָה",
           "original": "תּוֹדָה. הַאִם אֲנִי צְרִיכָה לִהְיוֹת בַּבַּיִת?",
           "latin": "Toda. Ha'im ani tsrikha lihyot ba-bayit?",
           "fr": "Merci. Dois-je être à la maison ?"
         },
         {
           "speaker": "בַּעַל הַדִּירָה",
           "original": "כֵּן, הוּא יִתְקַשֵּׁר אֵלַיִךְ לִפְנֵי שֶׁיַּגִּיעַ.",
           "latin": "Ken, hu yitkasher elayikh lifnei she-yagia.",
           "fr": "Oui, il t’appellera avant d’arriver."
         },
         {
           "speaker": "שִׁירָה",
           "original": "אֶפְשָׁר לְבַקֵּשׁ מִמֶּנּוּ לִבְדֹּק גַּם אֶת הַצִּנּוֹר?",
           "latin": "Efshar levakesh mimenu livdok gam et ha-tsinor?",
           "fr": "Peut-on lui demander de vérifier aussi le tuyau ?"
         },
         {
           "speaker": "בַּעַל הַדִּירָה",
           "original": "בְּוַדַּאי. אֲנִי אֲדַבֵּר אִתּוֹ עַל זֶה.",
           "latin": "Bevadai. Ani adaber ito al ze.",
           "fr": "Bien sûr. Je lui en parlerai."
         }
       ],
       "grammar": [
         {
           "title": "Le passé à la première personne",
           "example": "שָׂמְתִּי לֵב",
           "explanation": "שָׂמְתִּי (samti) signifie « j’ai remarqué ». La terminaison ־תִּי marque souvent « je » au passé."
         },
         {
           "title": "Le passé féminin",
           "example": "הִתְחִילָה הַבְּעָיָה",
           "explanation": "הִתְחִילָה (hitkhila) est le passé féminin singulier de להתחיל."
         },
         {
           "title": "La continuité avec ממשיך",
           "example": "הַמַּיִם מַמְשִׁיכִים לִטְפֹּף",
           "explanation": "מַמְשִׁיךְ לְ + infinitif signifie « continuer à faire quelque chose »."
         },
         {
           "title": "Le futur pour une promesse",
           "example": "אֲנִי אֶשְׁלַח",
           "explanation": "אֶשְׁלַח (eshlakh) est le futur « j’enverrai »."
         },
         {
           "title": "Avant que",
           "example": "לִפְנֵי שֶׁיַּגִּיעַ",
           "explanation": "לִפְנֵי שֶׁ + verbe signifie « avant que ». Le verbe est au futur dans cet exemple."
         }
       ],
       "vocabulary": [
         {
           "term": "לְהַפְרִיעַ",
           "latin": "lehafria",
           "meaning": "déranger",
           "kind": "verbe"
         },
         {
           "term": "נְזִילָה",
           "latin": "nezila",
           "meaning": "fuite",
           "kind": "nom"
         },
         {
           "term": "מִתַּחַת לְ",
           "latin": "mi-takhat le-",
           "meaning": "sous",
           "kind": "préposition"
         },
         {
           "term": "כִּיּוֹר",
           "latin": "kiyor",
           "meaning": "évier",
           "kind": "nom"
         },
         {
           "term": "לָשִׂים לֵב",
           "latin": "lasim lev",
           "meaning": "remarquer, faire attention",
           "kind": "expression"
         },
         {
           "term": "בְּרָז",
           "latin": "baraz",
           "meaning": "robinet",
           "kind": "nom"
         },
         {
           "term": "לִטְפֹּף",
           "latin": "litpof",
           "meaning": "goutter",
           "kind": "verbe"
         },
         {
           "term": "אִישׁ מִקְצוֹעַ",
           "latin": "ish miktsoa",
           "meaning": "professionnel",
           "kind": "nom"
         },
         {
           "term": "צִנּוֹר",
           "latin": "tsinor",
           "meaning": "tuyau",
           "kind": "nom"
         },
         {
           "term": "לְדַבֵּר עַל",
           "latin": "ledaber al",
           "meaning": "parler de",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לְהַפְרִיעַ",
             "נְזִילָה",
             "מִתַּחַת לְ"
           ],
           "accepted": [
             "לְהַפְרִיעַ"
           ],
           "explanation": "לְהַפְרִיעַ (lehafria) signifie « déranger »."
         },
         {
           "type": "text",
           "question": "Traduisez : « évier ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "כִּיּוֹר"
           ],
           "solution": "כִּיּוֹר",
           "explanation": "כִּיּוֹר signifie « évier »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "goutter",
           "accepted": [
             "לִטְפֹּף"
           ],
           "solution": "לִטְפֹּף",
           "explanation": "לִטְפֹּף signifie « goutter »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « parler de » ?",
           "options": [
             "אִישׁ מִקְצוֹעַ",
             "צִנּוֹר",
             "לְדַבֵּר עַל"
           ],
           "accepted": [
             "לְדַבֵּר עַל"
           ],
           "explanation": "לְדַבֵּר עַל signifie « parler de »."
         }
       ]
     }
   },
   B1: {
     "1": {
       "title": "Défendre une idée en réunion",
       "setting": "Une équipe discute de l’organisation d’une journée sans voiture.",
       "dialogue": [
         {
           "speaker": "מִיכָל",
           "original": "לְדַעְתִּי, כְּדַאי לְנַסּוֹת לְקַיֵּם יוֹם אֶחָד בְּלִי מְכוֹנִיוֹת בָּעִיר.",
           "latin": "Le-da'ati, kedai lenasot lekayem yom ekhad bli mekhoniyot ba-ir.",
           "fr": "À mon avis, il vaudrait la peine d’essayer d’organiser une journée sans voitures en ville."
         },
         {
           "speaker": "אוֹרֶן",
           "original": "אֲנִי מַסְכִּים עִם הָרַעְיוֹן, אֲבָל צָרִיךְ לַחְשֹׁב עַל מִי שֶׁתָּלוּי בָּרֶכֶב.",
           "latin": "Ani maskim im ha-ra'ayon, aval tsarikh lakhshov al mi she-taluy ba-rekhev.",
           "fr": "Je suis d’accord avec l’idée, mais il faut penser à ceux qui dépendent de la voiture."
         },
         {
           "speaker": "מִיכָל",
           "original": "אֶפְשָׁר לְהַשְׁאִיר מַסְלוּלִים מְיֻחָדִים לְתַחְבּוּרָה צִבּוּרִית.",
           "latin": "Efshar lehash'ir maslulim meyukhadim le-takhbura tsiburit.",
           "fr": "On peut laisser des voies spéciales aux transports publics."
         },
         {
           "speaker": "אוֹרֶן",
           "original": "זֶה פּוֹתֵר חֵלֶק מֵהַבְּעָיָה, אַךְ לֹא אֶת כֻּלָּהּ.",
           "latin": "Ze poter khelek me-ha-be'aya, akh lo et kula.",
           "fr": "Cela résout une partie du problème, mais pas sa totalité."
         },
         {
           "speaker": "מִיכָל",
           "original": "נָכוֹן. לָכֵן אֲנִי מַצִּיעָה לְהוֹסִיף שֵׁרוּת שָׁאטְלִים מֵהַחֲנָיוֹת.",
           "latin": "Nakhon. Lakhen ani metsi'a lehosif sherut shuttle-im me-ha-khanayot.",
           "fr": "C’est vrai. C’est pourquoi je propose d’ajouter un service de navettes depuis les parkings."
         },
         {
           "speaker": "אוֹרֶן",
           "original": "אִם הַשֵּׁרוּת יִהְיֶה תָּכוּף וְזוֹל, יוֹתֵר אֲנָשִׁים יִשְׁתַּמְּשׁוּ בּוֹ.",
           "latin": "Im ha-sherut yihye takhuf ve-zol, yoter anashim yishtamshu bo.",
           "fr": "Si le service est fréquent et peu coûteux, davantage de personnes l’utiliseront."
         },
         {
           "speaker": "מִיכָל",
           "original": "כְּדֵי לִמְנוֹעַ עוֹמְסִים, נִצְטָרֵךְ גַּם לְתַגְבֵּר אֶת הָאוֹטוֹבּוּסִים.",
           "latin": "Kedei limnoa omasim, nits'tarekh gam letagber et ha-otobusim.",
           "fr": "Pour éviter les encombrements, nous devrons aussi renforcer les bus."
         },
         {
           "speaker": "אוֹרֶן",
           "original": "אֲנִי מוּכָן לִתְמוֹךְ בַּתָּכְנִית, בִּתְנַאי שֶׁתִּהְיֶה בְּדִיקָה שֶׁל הַתּוֹצָאוֹת.",
           "latin": "Ani mukhan litmokh ba-tokhnit, bi-tnai she-tihye bedika shel ha-totsa'ot.",
           "fr": "Je suis prêt à soutenir le projet, à condition que ses résultats soient évalués."
         },
         {
           "speaker": "מִיכָל",
           "original": "נִקְבַּע מֵרֹאשׁ מַה נִרְצֶה לִמְדֹּד: תְּנוּעָה, זְמַן נְסִיעָה וְזִיהוּם.",
           "latin": "Nikba me-rosh ma nirtsé limdod: tnu'a, zman nesi'a ve-zihum.",
           "fr": "Définissons à l’avance ce que nous voulons mesurer : trafic, temps de trajet et pollution."
         },
         {
           "speaker": "אוֹרֶן",
           "original": "מְצֻיָּן. כָּךְ נוּכַל לְהַחְלִיט עַל הֶמְשֵׁךְ הַתָּכְנִית עַל בָּסִיס עוּבְדָּתִי.",
           "latin": "Metsuyan. Kakh nukhal lehakhlit al hemshekh ha-tokhnit al basis uvdati.",
           "fr": "Excellent. Ainsi, nous pourrons décider de la suite du projet sur une base factuelle."
         }
       ],
       "grammar": [
         {
           "title": "Exprimer une opinion",
           "example": "לְדַעְתִּי",
           "explanation": "לְדַעְתִּי signifie « à mon avis ». On peut aussi dire בְּעֵינַי, « à mes yeux »."
         },
         {
           "title": "L’obligation et la nécessité",
           "example": "צָרִיךְ לַחְשֹׁב",
           "explanation": "צָרִיךְ + infinitif exprime « il faut ». La forme féminine est צְרִיכָה."
         },
         {
           "title": "La condition avec בתנאי ש־",
           "example": "בִּתְנַאי שֶׁתִּהְיֶה בְּדִיקָה",
           "explanation": "בִּתְנַאי שֶׁ signifie « à condition que ». Le verbe qui suit est souvent au futur ou au subjonctif."
         },
         {
           "title": "Le but avec כדי",
           "example": "כְּדֵי לִמְנוֹעַ עוֹמְסִים",
           "explanation": "כְּדֵי לְ + infinitif exprime le but : afin de prévenir les embouteillages."
         },
         {
           "title": "Le futur au pluriel",
           "example": "נִצְטָרֵךְ / נוּכַל",
           "explanation": "נִצְטָרֵךְ = nous devrons ; נוּכַל = nous pourrons. Le préfixe נ־ marque ici « nous »."
         }
       ],
       "vocabulary": [
         {
           "term": "לְדַעְתִּי",
           "latin": "le-da'ati",
           "meaning": "à mon avis",
           "kind": "expression"
         },
         {
           "term": "לְקַיֵּם",
           "latin": "lekayem",
           "meaning": "organiser, mettre en place",
           "kind": "verbe"
         },
         {
           "term": "לִהְיוֹת תָּלוּי בְּ",
           "latin": "lihyot taluy be-",
           "meaning": "dépendre de",
           "kind": "expression"
         },
         {
           "term": "תַּחְבּוּרָה צִבּוּרִית",
           "latin": "takhbura tsiburit",
           "meaning": "transports publics",
           "kind": "nom"
         },
         {
           "term": "לִפְתֹּר",
           "latin": "liftor",
           "meaning": "résoudre",
           "kind": "verbe"
         },
         {
           "term": "שָׁאטְל",
           "latin": "shuttle",
           "meaning": "navette",
           "kind": "nom"
         },
         {
           "term": "תָּכוּף",
           "latin": "takhuf",
           "meaning": "fréquent",
           "kind": "adjectif"
         },
         {
           "term": "לְתַגְבֵּר",
           "latin": "letagber",
           "meaning": "renforcer",
           "kind": "verbe"
         },
         {
           "term": "בִּתְנַאי שֶׁ",
           "latin": "bi-tnai she-",
           "meaning": "à condition que",
           "kind": "expression"
         },
         {
           "term": "עַל בָּסִיס עוּבְדָּתִי",
           "latin": "al basis uv dati",
           "meaning": "sur une base factuelle",
           "kind": "expression"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לְדַעְתִּי",
             "לְקַיֵּם",
             "לִהְיוֹת תָּלוּי בְּ"
           ],
           "accepted": [
             "לְדַעְתִּי"
           ],
           "explanation": "לְדַעְתִּי (le-da'ati) signifie « à mon avis »."
         },
         {
           "type": "text",
           "question": "Traduisez : « transports publics ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "תַּחְבּוּרָה צִבּוּרִית"
           ],
           "solution": "תַּחְבּוּרָה צִבּוּרִית",
           "explanation": "תַּחְבּוּרָה צִבּוּרִית signifie « transports publics »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot ou l’expression hébraïque.",
           "prompt": "fréquent",
           "accepted": [
             "תָּכוּף"
           ],
           "solution": "תָּכוּף",
           "explanation": "תָּכוּף signifie « fréquent »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « sur une base factuelle » ?",
           "options": [
             "לְתַגְבֵּר",
             "בִּתְנַאי שֶׁ",
             "עַל בָּסִיס עוּבְדָּתִי"
           ],
           "accepted": [
             "עַל בָּסִיס עוּבְדָּתִי"
           ],
           "explanation": "עַל בָּסִיס עוּבְדָּתִי signifie « sur une base factuelle »."
         }
       ]
     },
     "2": {
       "title": "Un conflit au travail",
       "setting": "Deux collègues clarifient un malentendu au sujet d’un projet.",
       "dialogue": [
         {
           "speaker": "דָּנָה",
           "original": "רָצִיתִי לְדַבֵּר אִתְּךָ עַל הַהוֹדָעָה שֶׁשָּׁלַחְתָּ אֶתְמוֹל.",
           "latin": "Ratsiti ledaber itkha al ha-hoda'a she-shalakhta etmol.",
           "fr": "Je voulais te parler du message que tu as envoyé hier."
         },
         {
           "speaker": "יוֹסִי",
           "original": "אִם הוּא נִשְׁמַע בּוֹטֶה, זוֹ לֹא הָיְתָה הַכַּוָּנָה שֶׁלִּי.",
           "latin": "Im hu nishma bote, zo lo hayta ha-kavana sheli.",
           "fr": "S’il semblait agressif, ce n’était pas mon intention."
         },
         {
           "speaker": "דָּנָה",
           "original": "הֵבַנְתִּי שֶׁהָיִיתָ תַּחַת לַחַץ, אֲבָל הָיִיתִי מַעֲדִיפָה שֶׁתִּתְקַשֵּׁר אֵלַי.",
           "latin": "Hevanti she-hayita takhat lakhats, aval hayiti ma'adifa she-titkasher elai.",
           "fr": "J’ai compris que tu étais sous pression, mais j’aurais préféré que tu m’appelles."
         },
         {
           "speaker": "יוֹסִי",
           "original": "אַתְּ צוֹדֶקֶת. הָיִיתִי צָרִיךְ לְבָרֵר אִתְּךָ לִפְנֵי שֶׁעָנִיתִי לַצֶּוֶת.",
           "latin": "At tsodeket. Hayiti tsarikh levarer itkha lifnei she-aniti la-tsevet.",
           "fr": "Tu as raison. J’aurais dû vérifier avec toi avant de répondre à l’équipe."
         },
         {
           "speaker": "דָּנָה",
           "original": "מִצִּדִּי, אֲנִי מוּכָנָה לְהַתְחִיל מֵחָדָשׁ וּלְהַסְכִּים עַל תַּפְקִידִים בְּרוּרִים.",
           "latin": "Mi-tsidi, ani mukhana lehathil me-khadash u-lehaskim al tafkidim brurim.",
           "fr": "De mon côté, je suis prête à repartir à zéro et à convenir de rôles clairs."
         },
         {
           "speaker": "יוֹסִי",
           "original": "זֶה יַעֲזוֹר לָנוּ לִמְנוֹעַ אִי־הֲבָנוֹת בְּהֶמְשֵׁךְ.",
           "latin": "Ze ya'azor lanu limnoa i-havanot be-hemshekh.",
           "fr": "Cela nous aidera à éviter les malentendus à l’avenir."
         },
         {
           "speaker": "דָּנָה",
           "original": "כְּדַאי שֶׁנַּעֲבֹר עַל הַמְּשִׂימוֹת בְּיַחַד.",
           "latin": "Kedai she-na'avor al ha-mesimot be-yakhad.",
           "fr": "Il serait bon que nous revoyions les tâches ensemble."
         },
         {
           "speaker": "יוֹסִי",
           "original": "אֶפְשָׁר לְקַיֵּם פְּגִישָׁה קְצָרָה מָחָר בַּבֹּקֶר.",
           "latin": "Efshar lekayem pgisha ktsara makhar ba-boker.",
           "fr": "On peut organiser une courte réunion demain matin."
         },
         {
           "speaker": "דָּנָה",
           "original": "מַתְאִים לִי. אֲכִין רְשִׁימָה שֶׁל הַנּוֹשְׂאִים שֶׁצְּרִיכִים לְהַחְלִיט עֲלֵיהֶם.",
           "latin": "Mat'im li. Akhin reshima shel ha-nos'im she-tsrikhim lehakhlit aleihem.",
           "fr": "Cela me convient. Je préparerai une liste des sujets sur lesquels nous devons décider."
         },
         {
           "speaker": "יוֹסִי",
           "original": "תּוֹדָה שֶׁהֶעֱלֵית אֶת הַנּוֹשֵׂא בְּצוּרָה יְשִׁירָה וְעִנְיָנִית.",
           "latin": "Toda she-he'el et ha-nose be-tsura yeshira ve-inyanit.",
           "fr": "Merci d’avoir abordé le sujet de manière directe et constructive."
         }
       ],
       "grammar": [
         {
           "title": "L’intention passée",
           "example": "רָצִיתִי לְדַבֵּר",
           "explanation": "רָצִיתִי signifie « je voulais ». La terminaison ־תִּי marque la première personne du passé."
         },
         {
           "title": "La condition avec אם",
           "example": "אִם הוּא נִשְׁמַע בּוֹטֶה",
           "explanation": "אִם introduit une condition ou une hypothèse : « si cela semblait… »."
         },
         {
           "title": "Le regret au passé",
           "example": "הָיִיתִי צָרִיךְ לְבָרֵר",
           "explanation": "הָיִיתִי צָרִיךְ + infinitif exprime « j’aurais dû » pour un locuteur masculin."
         },
         {
           "title": "La recommandation avec כדאי ש־",
           "example": "כְּדַאי שֶׁנַּעֲבֹר",
           "explanation": "כְּדַאי שֶׁ signifie « il serait souhaitable que ». Le verbe qui suit est souvent au futur."
         },
         {
           "title": "La relative avec שֶׁ",
           "example": "הַהוֹדָעָה שֶׁשָּׁלַחְתָּ",
           "explanation": "שֶׁ introduit une relative : « le message que tu as envoyé »."
         }
       ],
       "vocabulary": [
         {
           "term": "הוֹדָעָה",
           "latin": "hoda'a",
           "meaning": "message, notification",
           "kind": "nom"
         },
         {
           "term": "בּוֹטֶה",
           "latin": "bote",
           "meaning": "agressif, abrupt",
           "kind": "adjectif"
         },
         {
           "term": "כַּוָּנָה",
           "latin": "kavana",
           "meaning": "intention",
           "kind": "nom"
         },
         {
           "term": "תַּחַת לַחַץ",
           "latin": "takhat lakhats",
           "meaning": "sous pression",
           "kind": "expression"
         },
         {
           "term": "לְבָרֵר",
           "latin": "levarer",
           "meaning": "vérifier, clarifier",
           "kind": "verbe"
         },
         {
           "term": "לְהַתְחִיל מֵחָדָשׁ",
           "latin": "lehathil me-khadash",
           "meaning": "recommencer",
           "kind": "expression"
         },
         {
           "term": "אִי־הֲבָנָה",
           "latin": "i-havana",
           "meaning": "malentendu",
           "kind": "nom"
         },
         {
           "term": "מְשִׂימָה",
           "latin": "mesima",
           "meaning": "tâche",
           "kind": "nom"
         },
         {
           "term": "לְהַחְלִיט עַל",
           "latin": "lehakhlit al",
           "meaning": "décider de",
           "kind": "verbe"
         },
         {
           "term": "עִנְיָנִי",
           "latin": "inyani",
           "meaning": "constructif, pertinent",
           "kind": "adjectif"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "הוֹדָעָה",
             "בּוֹטֶה",
             "כַּוָּנָה"
           ],
           "accepted": [
             "הוֹדָעָה"
           ],
           "explanation": "הוֹדָעָה (hoda'a) signifie « message, notification »."
         },
         {
           "type": "text",
           "question": "Traduisez : « sous pression ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "תַּחַת לַחַץ"
           ],
           "solution": "תַּחַת לַחַץ",
           "explanation": "תַּחַת לַחַץ signifie « sous pression »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot ou l’expression hébraïque.",
           "prompt": "malentendu",
           "accepted": [
             "אִי־הֲבָנָה"
           ],
           "solution": "אִי־הֲבָנָה",
           "explanation": "אִי־הֲבָנָה signifie « malentendu »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « constructif, pertinent » ?",
           "options": [
             "מְשִׂימָה",
             "לְהַחְלִיט עַל",
             "עִנְיָנִי"
           ],
           "accepted": [
             "עִנְיָנִי"
           ],
           "explanation": "עִנְיָנִי signifie « constructif, pertinent »."
         }
       ]
     },
     "3": {
       "title": "Comparer des options de voyage",
       "setting": "Deux amis hésitent entre un séjour organisé et un voyage indépendant.",
       "dialogue": [
         {
           "speaker": "רָאוּבֵן",
           "original": "אֲנִי מִתְלַבֵּט אִם לִבְחֹר בְּטִיּוּל מְאֻרְגָּן אוֹ לְתַכְנֵן הַכֹּל לְבַד.",
           "latin": "Ani mitlabbet im livkhor be-tiyul me'urgan o letakhnen ha-kol levad.",
           "fr": "J’hésite entre choisir un voyage organisé ou tout planifier moi-même."
         },
         {
           "speaker": "לִיאָה",
           "original": "לְטִיּוּל מְאֻרְגָּן יֵשׁ יִתְרוֹן שֶׁל נוֹחוּת, אֲבָל הוּא פָּחוֹת גָּמִישׁ.",
           "latin": "Le-tiyul me'urgan yesh yitron shel nokhut, aval hu pakhot gamish.",
           "fr": "Un voyage organisé a l’avantage d’être pratique, mais il est moins flexible."
         },
         {
           "speaker": "רָאוּבֵן",
           "original": "נָכוֹן, וְלִפְעָמִים הַלּוּ״ז צָפוּף מִדַּי.",
           "latin": "Nakhon, ve-lif'amim ha-lu'z tsafuf midai.",
           "fr": "C’est vrai, et parfois le programme est trop chargé."
         },
         {
           "speaker": "לִיאָה",
           "original": "מִצַּד שֵׁנִי, תִּכְנוּן עַצְמָאִי דוֹרֵשׁ הַרְבֵּה זְמַן וְהֲכָנָה.",
           "latin": "Mi-tsad sheni, tikhnun atsma'i doresh harbe zman ve-hakhana.",
           "fr": "D’un autre côté, organiser soi-même demande beaucoup de temps et de préparation."
         },
         {
           "speaker": "רָאוּבֵן",
           "original": "אֶפְשָׁר לְשַׁלֵּב בֵּין הַשְּׁתַּיִם: לְהַזְמִין טִיסוֹת וּמְלוֹנוֹת מֵרֹאשׁ וּלְהַשְׁאִיר זְמַן חָפְשִׁי.",
           "latin": "Efshar leshalev bein ha-shtayim: lehazmin tisot u-melonot me-rosh u-lehash'ir zman khofshi.",
           "fr": "On peut combiner les deux : réserver les vols et les hôtels à l’avance et garder du temps libre."
         },
         {
           "speaker": "לִיאָה",
           "original": "זֶה נִשְׁמָע לִי כְּפִתְרוֹן מְאֻזָּן.",
           "latin": "Ze nishma li ke-fitron me'uzan.",
           "fr": "Cela me semble être une solution équilibrée."
         },
         {
           "speaker": "רָאוּבֵן",
           "original": "כָּךְ נוּכַל לְשַׁנּוֹת אֶת הַתָּכְנִית אִם נִמְצָא מָקוֹם מְעַנְיֵן בַּדֶּרֶךְ.",
           "latin": "Kakh nukhal leshanot et ha-tokhnit im nimtsa makom me'anyen ba-derekh.",
           "fr": "Ainsi, nous pourrons modifier le programme si nous trouvons un endroit intéressant en chemin."
         },
         {
           "speaker": "לִיאָה",
           "original": "רַק צָרִיךְ לְהַקְפִּיד עַל תַּקְצִיב מֵרֹאשׁ.",
           "latin": "Rak tsarikh lehakpid al taktsiv me-rosh.",
           "fr": "Il faudra simplement veiller à fixer un budget à l’avance."
         },
         {
           "speaker": "רָאוּבֵן",
           "original": "אֲנִי אֶכִין טַבְלָה שֶׁתַּשְׁוֶה בֵּין הַמְּחִירִים וְהָאֶפְשָׁרֻיּוֹת.",
           "latin": "Ani akhin tavla she-tashve bein ha-mekhirim ve-ha-efsharuyot.",
           "fr": "Je préparerai un tableau qui comparera les prix et les possibilités."
         },
         {
           "speaker": "לִיאָה",
           "original": "מְצֻיָּן. נַחְלִיט אַחֲרֵי שֶׁנִּרְאֶה אֶת כָּל הַנְּתוּנִים.",
           "latin": "Metsuyan. Nakhlit akharei she-nir'e et kol ha-netunim.",
           "fr": "Parfait. Nous déciderons après avoir vu toutes les données."
         }
       ],
       "grammar": [
         {
           "title": "Exprimer une hésitation",
           "example": "אֲנִי מִתְלַבֵּט אִם…",
           "explanation": "מִתְלַבֵּט signifie « j’hésite ». Il est suivi de אִם pour introduire les possibilités."
         },
         {
           "title": "La concession",
           "example": "אֲבָל / מִצַּד שֵׁנִי",
           "explanation": "אֲבָל signifie « mais » ; מִצַּד שֵׁנִי signifie « d’un autre côté »."
         },
         {
           "title": "La comparaison",
           "example": "פָּחוֹת גָּמִישׁ",
           "explanation": "פָּחוֹת + adjectif signifie « moins… ». יוֹתֵר + adjectif signifie « plus… »."
         },
         {
           "title": "Le but et l’organisation",
           "example": "לְהַזְמִין… וּלְהַשְׁאִיר",
           "explanation": "Deux infinitifs peuvent être coordonnés par וְ־, ici « réserver et laisser »."
         },
         {
           "title": "La relative au futur",
           "example": "טַבְלָה שֶׁתַּשְׁוֶה",
           "explanation": "שֶׁ introduit une relative ; תַּשְׁוֶה est le futur féminin singulier, accordé avec טַבְלָה."
         }
       ],
       "vocabulary": [
         {
           "term": "לְהִתְלַבֵּט",
           "latin": "lehitlabbet",
           "meaning": "hésiter",
           "kind": "verbe"
         },
         {
           "term": "מְאֻרְגָּן",
           "latin": "me'urgan",
           "meaning": "organisé",
           "kind": "adjectif"
         },
         {
           "term": "יִתְרוֹן",
           "latin": "yitron",
           "meaning": "avantage",
           "kind": "nom"
         },
         {
           "term": "גָּמִישׁ",
           "latin": "gamish",
           "meaning": "flexible",
           "kind": "adjectif"
         },
         {
           "term": "לוּ״ז",
           "latin": "lu'z",
           "meaning": "programme, calendrier",
           "kind": "nom"
         },
         {
           "term": "עַצְמָאִי",
           "latin": "atsma'i",
           "meaning": "indépendant",
           "kind": "adjectif"
         },
         {
           "term": "לְשַׁלֵּב",
           "latin": "leshalev",
           "meaning": "combiner",
           "kind": "verbe"
         },
         {
           "term": "מְאֻזָּן",
           "latin": "me'uzan",
           "meaning": "équilibré",
           "kind": "adjectif"
         },
         {
           "term": "תַּקְצִיב",
           "latin": "taktsiv",
           "meaning": "budget",
           "kind": "nom"
         },
         {
           "term": "נְתוּנִים",
           "latin": "netunim",
           "meaning": "données",
           "kind": "nom pluriel"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לְהִתְלַבֵּט",
             "מְאֻרְגָּן",
             "יִתְרוֹן"
           ],
           "accepted": [
             "לְהִתְלַבֵּט"
           ],
           "explanation": "לְהִתְלַבֵּט (lehitלבet) signifie « hésiter »."
         },
         {
           "type": "text",
           "question": "Traduisez : « flexible ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "גָּמִישׁ"
           ],
           "solution": "גָּמִישׁ",
           "explanation": "גָּמִישׁ signifie « flexible »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot ou l’expression hébraïque.",
           "prompt": "combiner",
           "accepted": [
             "לְשַׁלֵּב"
           ],
           "solution": "לְשַׁלֵּב",
           "explanation": "לְשַׁלֵּב signifie « combiner »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « données » ?",
           "options": [
             "מְאֻזָּן",
             "תַּקְצִיב",
             "נְתוּנִים"
           ],
           "accepted": [
             "נְתוּנִים"
           ],
           "explanation": "נְתוּנִים signifie « données »."
         }
       ]
     },
     "4": {
       "title": "Réagir à un changement",
       "setting": "Une responsable annonce un changement d’horaires à son équipe.",
       "dialogue": [
         {
           "speaker": "מְנַהֶלֶת",
           "original": "הֶחְלַטְנוּ לְשַׁנּוֹת אֶת שְׁעוֹת הַפְּעִילוּת הַחֲל מֵהַחֹדֶשׁ הַבָּא.",
           "latin": "Hekhlatnu leshanot et sha'ot ha-pe'ilut ha-khal me-ha-khodesh ha-ba.",
           "fr": "Nous avons décidé de modifier les horaires d’activité à partir du mois prochain."
         },
         {
           "speaker": "עוֹבֵד",
           "original": "הַאִם הַשִּׁנּוּי יִשְׁפִּיעַ גַּם עַל מִשְׁמָרוֹת סוֹף הַשָּׁבוּעַ?",
           "latin": "Ha'im ha-shinui yashpia gam al mishmarot sof ha-shavua?",
           "fr": "Le changement aura-t-il également un impact sur les gardes du week-end ?"
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "כֵּן, אֲבָל נִסִּינוּ לְהִתְחַשֵּׁב בְּצָרְכֵי הַצֶּוֶת.",
           "latin": "Ken, aval nisinu lehitkhashev be-tsorkhei ha-tsevet.",
           "fr": "Oui, mais nous avons essayé de tenir compte des besoins de l’équipe."
         },
         {
           "speaker": "עוֹבֵד",
           "original": "הָיִיתִי שָׂמֵחַ לְקַבֵּל אֶת הַטַּבְלָה הַמְּעוּדְכֶּנֶת לִפְנֵי שֶׁהַשִּׁנּוּי נִכְנָס לְתוֹקֶף.",
           "latin": "Hayiti sameakh lekabel et ha-tavla ha-me'udkenet lifnei she-ha-shinui nikhnas le-tokef.",
           "fr": "J’aimerais recevoir le tableau actualisé avant l’entrée en vigueur du changement."
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "כַּמּוּבָן. נִשְׁלַח אֶת הַפֵּרְטִים בְּמֶשֶׁךְ הַיּוֹם.",
           "latin": "Kamuvan. Nishlakh et ha-peratim be-meshekh ha-yom.",
           "fr": "Bien sûr. Nous enverrons les détails dans la journée."
         },
         {
           "speaker": "עוֹבֵד",
           "original": "הַאִם תִּהְיֶה אֶפְשָׁרוּת לְהַעֲלוֹת הַעָרוֹת לִפְנֵי הַהַחְלָטָה הַסּוֹפִית?",
           "latin": "Ha'im tihye efsharut leha'alot he'arot lifnei ha-hakhlata ha-sofit?",
           "fr": "Aura-t-on la possibilité de faire des remarques avant la décision définitive ?"
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "בְּוַדַּאי. אֲנַחְנוּ רוֹצִים לִשְׁמֹעַ אֶת הַצֶּוֶת וְלֹא רַק לְהוֹדִיעַ עַל הַשִּׁנּוּי.",
           "latin": "Bevadai. Anakhnu rotsim lishmoa et ha-tsevet ve-lo rak lehodia al ha-shinui.",
           "fr": "Bien sûr. Nous voulons écouter l’équipe et pas seulement annoncer le changement."
         },
         {
           "speaker": "עוֹבֵד",
           "original": "זֶה חָשׁוּב, כִּי לִפְעָמִים פְּרָט קָטָן יָכוֹל לִיצֹר קֹשִׁי גָּדוֹל.",
           "latin": "Ze khashuv, ki lif'amim prat katan yakhol litsor koshi gadol.",
           "fr": "C’est important, car parfois un petit détail peut créer une grande difficulté."
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "אֲנִי מַסְכִּימָה. נְקַבֵּעַ פְּגִישָׁה לְיוֹם רְבִיעִי וְנַעֲבֹר עַל הַהַצָּעוֹת.",
           "latin": "Ani maskima. Nekabe'a pgisha le-yom revi'i ve-na'avor al ha-hatsa'ot.",
           "fr": "Je suis d’accord. Fixons une réunion mercredi et examinons les propositions."
         },
         {
           "speaker": "עוֹבֵד",
           "original": "תּוֹדָה. כָּךְ נוּכַל לְהִתְכּוֹנֵן לַשִּׁנּוּי בְּצוּרָה טוֹבָה יוֹתֵר.",
           "latin": "Toda. Kakh nukhal lehitkonen la-shinui be-tsura tova yoter.",
           "fr": "Merci. Ainsi, nous pourrons mieux nous préparer au changement."
         }
       ],
       "grammar": [
         {
           "title": "Le passé accompli",
           "example": "הֶחְלַטְנוּ / נִסִּינוּ",
           "explanation": "La terminaison ־נוּ marque la première personne du pluriel au passé : nous avons décidé, nous avons essayé."
         },
         {
           "title": "Le futur et l’influence",
           "example": "יִשְׁפִּיעַ",
           "explanation": "יִשְׁפִּיעַ (yashpia) est le futur de להשפיע, « influencer / avoir un impact »."
         },
         {
           "title": "La forme passive",
           "example": "נִכְנָס לְתוֹקֶף",
           "explanation": "L’expression נִכְנָס לְתוֹקֶף signifie « entrer en vigueur »."
         },
         {
           "title": "L’expression de la possibilité",
           "example": "תִּהְיֶה אֶפְשָׁרוּת",
           "explanation": "תִּהְיֶה (tihye) est le futur féminin de « être », en accord avec אֶפְשָׁרוּת."
         },
         {
           "title": "La négation restrictive",
           "example": "וְלֹא רַק",
           "explanation": "לֹא רַק… signifie « pas seulement… ». Elle introduit souvent une idée complémentaire."
         }
       ],
       "vocabulary": [
         {
           "term": "לְשַׁנּוֹת",
           "latin": "leshanot",
           "meaning": "changer, modifier",
           "kind": "verbe"
         },
         {
           "term": "פְּעִילוּת",
           "latin": "pe'ilut",
           "meaning": "activité",
           "kind": "nom"
         },
         {
           "term": "מִשְׁמֶרֶת",
           "latin": "mishmeret",
           "meaning": "garde, service",
           "kind": "nom"
         },
         {
           "term": "לְהִתְחַשֵּׁב בְּ",
           "latin": "lehitkhashev be-",
           "meaning": "tenir compte de",
           "kind": "expression"
         },
         {
           "term": "מְעוּדְכָּן",
           "latin": "me'udkan",
           "meaning": "actualisé, mis à jour",
           "kind": "adjectif"
         },
         {
           "term": "לְהִכָּנֵס לְתוֹקֶף",
           "latin": "le-hikanes le-tokef",
           "meaning": "entrer en vigueur",
           "kind": "expression"
         },
         {
           "term": "הֶעָרָה",
           "latin": "he'ara",
           "meaning": "remarque",
           "kind": "nom"
         },
         {
           "term": "סוֹפִי",
           "latin": "sofi",
           "meaning": "définitif",
           "kind": "adjectif"
         },
         {
           "term": "לִיצֹר",
           "latin": "litsor",
           "meaning": "créer",
           "kind": "verbe"
         },
         {
           "term": "לְהִתְכּוֹנֵן לְ",
           "latin": "lehitkonen le-",
           "meaning": "se préparer à",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot hébreu correspondant.",
           "options": [
             "לְשַׁנּוֹת",
             "פְּעִילוּת",
             "מִשְׁמֶרֶת"
           ],
           "accepted": [
             "לְשַׁנּוֹת"
           ],
           "explanation": "לְשַׁנּוֹת (leshanot) signifie « changer, modifier »."
         },
         {
           "type": "text",
           "question": "Traduisez : « tenir compte de ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "לְהִתְחַשֵּׁב בְּ"
           ],
           "solution": "לְהִתְחַשֵּׁב בְּ",
           "explanation": "לְהִתְחַשֵּׁב בְּ signifie « tenir compte de »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot ou l’expression hébraïque.",
           "prompt": "remarque",
           "accepted": [
             "הֶעָרָה"
           ],
           "solution": "הֶעָרָה",
           "explanation": "הֶעָרָה signifie « remarque »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « se préparer à » ?",
           "options": [
             "סוֹפִי",
             "לִיצֹר",
             "לְהִתְכּוֹנֵן לְ"
           ],
           "accepted": [
             "לְהִתְכּוֹנֵן לְ"
           ],
           "explanation": "לְהִתְכּוֹנֵן לְ signifie « se préparer à »."
         }
       ]
     },
     "5": {
       "title": "S’engager dans une association",
       "setting": "Une bénévole explique comment développer les activités d’une association de quartier.",
       "dialogue": [
         {
           "speaker": "רְאוּבֵן",
           "original": "אֵיךְ אֶפְשָׁר לְשַׁכְנֵעַ יוֹתֵר תּוֹשָׁבִים לְהִצְטָרֵף לַפְּעִילוּת?",
           "latin": "Ekh efshar leshakhnea yoter toshavim lehitstaref la-pe'ilut?",
           "fr": "Comment convaincre davantage d’habitants de rejoindre l’activité ?"
         },
         {
           "speaker": "תָּמָר",
           "original": "כְּדַאי לְהַסְבִּיר לָהֶם מַה הַתּוֹעֶלֶת שֶׁיֵּשׁ לַקְּהִלָּה מֵהַפְּרוֹיֶקְט.",
           "latin": "Kedai lehasbir lahem ma ha-to'elet she-yesh la-kehila me-ha-proyekt.",
           "fr": "Il faudrait leur expliquer quel bénéfice le projet apporte à la communauté."
         },
         {
           "speaker": "רְאוּבֵן",
           "original": "אֲנָשִׁים רוֹצִים לָדַעַת שֶׁהַזְּמַן שֶׁלָּהֶם בֶּאֱמֶת מַשְׁפִּיעַ.",
           "latin": "Anashim rotsim lada'at she-ha-zman shelahem be'emet mashpia.",
           "fr": "Les gens veulent savoir que leur temps a réellement un impact."
         },
         {
           "speaker": "תָּמָר",
           "original": "נָכוֹן. לָכֵן נַצִּיג דֻּגְמָאוֹת מֵהַשָּׁנָה הָאַחֲרוֹנָה.",
           "latin": "Nakhon. Lakhen natsig dugma'ot me-ha-shana ha-akharona.",
           "fr": "C’est vrai. C’est pourquoi nous présenterons des exemples de l’année écoulée."
         },
         {
           "speaker": "רְאוּבֵן",
           "original": "הַאִם כְּדַאי לְאַרְגֵּן מִפְגָּשׁ הֶכֵּרוּת לִפְנֵי שֶׁמַּתְחִילִים?",
           "latin": "Ha'im kedai le'argen mifgash hekerut lifnei she-matkhilim?",
           "fr": "Serait-il utile d’organiser une rencontre de présentation avant de commencer ?"
         },
         {
           "speaker": "תָּמָר",
           "original": "בְּהֶחְלֵט. כָּךְ אֶפְשָׁר לְהַכִּיר אֶת הַצֶּוֶת וְלִשְׁאֹל שְׁאֵלוֹת.",
           "latin": "Be-hekhlet. Kakh efshar lehakir et ha-tsevet ve-lish'ol she'elot.",
           "fr": "Absolument. Ainsi, on peut rencontrer l’équipe et poser des questions."
         },
         {
           "speaker": "רְאוּבֵן",
           "original": "אֲנִי יָכוֹל לְהָכִין הוֹדָעָה קְצָרָה לַרְּשָׁתוֹת הַחֶבְרָתִיּוֹת.",
           "latin": "Ani yakhol lehakhin hoda'a ktsara la-reshtot ha-khevratiyot.",
           "fr": "Je peux préparer un court message pour les réseaux sociaux."
         },
         {
           "speaker": "תָּמָר",
           "original": "תּוֹדָה. רַק נִדְאַג שֶׁהַמֵּידָע יִהְיֶה מְדוּיָּק וְלֹא מַגְזִים.",
           "latin": "Toda. Rak nid'ag she-ha-meida yihye meduyak ve-lo magzim.",
           "fr": "Merci. Veillons simplement à ce que les informations soient exactes et sans exagération."
         },
         {
           "speaker": "רְאוּבֵן",
           "original": "נִכְתֹּב גַּם מָה הַמְּחוּיָּבוּת הַנִּדְרֶשֶׁת מִכָּל מִתְנַדֵּב.",
           "latin": "Nikhtov gam ma ha-mekhuyavut ha-nidreshet mi-kol mitnadev.",
           "fr": "Nous préciserons aussi l’engagement demandé à chaque bénévole."
         },
         {
           "speaker": "תָּמָר",
           "original": "רַעְיוֹן טוֹב. כְּשֶׁהַצִּפִּיּוֹת בְּרוּרוֹת, קַל יוֹתֵר לְהַתְמִיד.",
           "latin": "Ra'ayon tov. Kshe-ha-tsipiyot brurot, kal yoter lehatmid.",
           "fr": "Bonne idée. Lorsque les attentes sont claires, il est plus facile de persévérer."
         }
       ],
       "grammar": [
         {
           "title": "Le but avec כדי",
           "example": "כְּדַאי לְהַסְבִּיר",
           "explanation": "כְּדַאי + infinitif exprime une recommandation : « il serait bon de »."
         },
         {
           "title": "La relative avec ש־",
           "example": "הַתּוֹעֶלֶת שֶׁיֵּשׁ לַקְּהִלָּה",
           "explanation": "שֶׁ introduit une proposition relative ou complétive : « le bénéfice que la communauté en tire »."
         },
         {
           "title": "Le futur au pluriel",
           "example": "נַצִּיג / נִכְתֹּב",
           "explanation": "Le préfixe נ־ indique ici la première personne du pluriel : nous présenterons, nous écrirons."
         },
         {
           "title": "La construction veiller à",
           "example": "נִדְאַג שֶׁ…",
           "explanation": "לִדְאֹג שֶׁ signifie « veiller à ce que ». Le verbe de la subordonnée est souvent au futur."
         },
         {
           "title": "La proposition temporelle",
           "example": "כְּשֶׁהַצִּפִּיּוֹת בְּרוּרוֹת",
           "explanation": "כְּשֶׁ signifie « lorsque ». La phrase décrit une condition temporelle générale."
         }
       ],
       "vocabulary": [
         {
           "term": "לְשַׁכְנֵעַ",
           "latin": "leshakhnea",
           "meaning": "convaincre",
           "kind": "verbe"
         },
         {
           "term": "תּוֹעֶלֶת",
           "latin": "to'elet",
           "meaning": "bénéfice, utilité",
           "kind": "nom"
         },
         {
           "term": "קְהִלָּה",
           "latin": "kehila",
           "meaning": "communauté",
           "kind": "nom"
         },
         {
           "term": "דֻּגְמָה",
           "latin": "dugma",
           "meaning": "exemple",
           "kind": "nom"
         },
         {
           "term": "מִפְגָּשׁ הֶכֵּרוּת",
           "latin": "mifgash hekerut",
           "meaning": "rencontre de présentation",
           "kind": "nom"
         },
         {
           "term": "רֶשֶׁת חֶבְרָתִית",
           "latin": "reshet khevratit",
           "meaning": "réseau social",
           "kind": "nom"
         },
         {
           "term": "מְדוּיָּק",
           "latin": "meduyak",
           "meaning": "exact",
           "kind": "adjectif"
         },
         {
           "term": "לְהַגְזִים",
           "latin": "lehagzim",
           "meaning": "exagérer",
           "kind": "verbe"
         },
         {
           "term": "מְחוּיָּבוּת",
           "latin": "mekhuyavut",
           "meaning": "engagement",
           "kind": "nom"
         },
         {
           "term": "לְהַתְמִיד",
           "latin": "lehatmid",
           "meaning": "persévérer",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme hébreu correspondant.",
           "options": [
             "לְשַׁכְנֵעַ",
             "תּוֹעֶלֶת",
             "קְהִלָּה"
           ],
           "accepted": [
             "לְשַׁכְנֵעַ"
           ],
           "explanation": "לְשַׁכְנֵעַ (leshakhnea) signifie « convaincre »."
         },
         {
           "type": "text",
           "question": "Traduisez : « exemple ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "דֻּגְמָה"
           ],
           "solution": "דֻּגְמָה",
           "explanation": "דֻּגְמָה signifie « exemple »."
         },
         {
           "type": "text",
           "question": "Retrouvez le terme hébreu.",
           "prompt": "exact",
           "accepted": [
             "מְדוּיָּק"
           ],
           "solution": "מְדוּיָּק",
           "explanation": "מְדוּיָּק signifie « exact »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « persévérer » ?",
           "options": [
             "לְהַגְזִים",
             "מְחוּיָּבוּת",
             "לְהַתְמִיד"
           ],
           "accepted": [
             "לְהַתְמִיד"
           ],
           "explanation": "לְהַתְמִיד signifie « persévérer »."
         }
       ]
     }
   },
   B2: {
     "1": {
       "title": "Débat sur le logement en ville",
       "setting": "Une urbaniste et un journaliste discutent de l’accès au logement.",
       "dialogue": [
         {
           "speaker": "עִתּוֹנַאי",
           "original": "מְחִירֵי הַדִּירוֹת בָּעִיר עוֹלִים מִדֵּי שָׁנָה. מָה הַסִּיבָּה הָעִקָּרִית לְדַעְתֵּךְ?",
           "latin": "Meḥirei ha-dirot ba-ir olim midei shana. Ma ha-siba ha-ikarit le-da'atekh?",
           "fr": "Les prix des logements en ville augmentent chaque année. Quelle en est la principale raison selon vous ?"
         },
         {
           "speaker": "מְתַכְנֶנֶת",
           "original": "אֶחָד הַגּוֹרְמִים הוּא הַפְּעָר בֵּין הַבִּקּוּשׁ לְבֵין הַהִיצָּע.",
           "latin": "Ekhad ha-gormim hu ha-pe'ar bein ha-bikush le-vein ha-hitsa.",
           "fr": "L’un des facteurs est l’écart entre l’offre et la demande."
         },
         {
           "speaker": "עִתּוֹנַאי",
           "original": "הַאִם בְּנִיָּה שֶׁל דִּירוֹת נוֹסָפוֹת תִּפְתֹּר אֶת הַבְּעָיָה?",
           "latin": "Ha'im bniya shel dirot nosafot tiftor et ha-be'aya?",
           "fr": "La construction de logements supplémentaires résoudra-t-elle le problème ?"
         },
         {
           "speaker": "מְתַכְנֶנֶת",
           "original": "לֹא בְּהֶכְרֵחַ. אִם הַדִּירוֹת יִהְיוּ יְקָרוֹת מִדַּי, הֵן לֹא יַעֲנוּ עַל הַצְּרָכִים שֶׁל רֹב הָאוּכְלוּסִיָּה.",
           "latin": "Lo be-hekhre'akh. Im ha-dirot yihyu yekarot midai, hen lo ya'anu al ha-tsrakhim shel rov ha-ukhlusiya.",
           "fr": "Pas nécessairement. Si les logements sont trop chers, ils ne répondront pas aux besoins de la majorité de la population."
         },
         {
           "speaker": "עִתּוֹנַאי",
           "original": "אֵילוּ פִּתְרוֹנוֹת אַחֵרִים עוֹמְדִים עַל הַפֶּרֶק?",
           "latin": "Eilu pitronot akherim omdim al ha-perek?",
           "fr": "Quelles autres solutions sont à l’étude ?"
         },
         {
           "speaker": "מְתַכְנֶנֶת",
           "original": "אֶפְשָׁר לְעוֹדֵד בְּנִיָּה שֶׁל דִּיּוּר בְּהֶשֵּׂג יָד וּלְנַצֵּל מִבְנִים קַיָּמִים.",
           "latin": "Efshar le'oded bniya shel diur be-heseg yad u-lenatsel mivnim kayamim.",
           "fr": "On peut encourager la construction de logements abordables et réutiliser les bâtiments existants."
         },
         {
           "speaker": "עִתּוֹנַאי",
           "original": "כֵּיצַד אֶפְשָׁר לְוַדֵּא שֶׁהַפִּתְרוֹנוֹת יִהְיוּ בְּרֵי־קַיָּמָא?",
           "latin": "Keitsad efshar levade she-ha-pitronot yihyu brei-kayama?",
           "fr": "Comment s’assurer que les solutions soient durables ?"
         },
         {
           "speaker": "מְתַכְנֶנֶת",
           "original": "צָרִיךְ לְשַׁתֵּף אֶת הַתּוֹשָׁבִים וְלִבְדֹּק אֶת הַהַשְׁפָּעָה עַל הַתַּחְבּוּרָה וְעַל הַשֵּׁרוּתִים.",
           "latin": "Tsarikh leshatef et ha-toshavim ve-livdok et ha-hashpa'a al ha-takhbura ve-al ha-sherutim.",
           "fr": "Il faut associer les habitants et évaluer l’impact sur les transports et les services."
         },
         {
           "speaker": "עִתּוֹנַאי",
           "original": "כְּלוֹמַר, לֹא מַסְפִּיק לְהוֹסִיף דִּירוֹת; צָרִיךְ לִבְנוֹת שְׁכוּנוֹת שֶׁאֶפְשָׁר לִחְיוֹת בָּהֶן.",
           "latin": "Klomar, lo maspik lehosif dirot; tsarikh livnot shekhunot she-efshar likhyot bahen.",
           "fr": "Autrement dit, il ne suffit pas d’ajouter des logements ; il faut construire des quartiers où il est possible de vivre."
         },
         {
           "speaker": "מְתַכְנֶנֶת",
           "original": "בְּדִיּוּק. הַמַּטָּרָה הִיא לִיצֹר מֶרְחָב עִירוֹנִי שֶׁמְּשָׁרֵת אֶת כֻּלָּם.",
           "latin": "Be-diyuk. Ha-matara hi litsor merkhav ironi she-mesharet et kulam.",
           "fr": "Exactement. L’objectif est de créer un espace urbain qui serve tout le monde."
         }
       ],
       "grammar": [
         {
           "title": "L’écart entre deux éléments",
           "example": "הַפְּעָר בֵּין… לְבֵין…",
           "explanation": "בֵּין… לְבֵין… signifie « entre… et… » ; פְּעָר = écart."
         },
         {
           "title": "La condition hypothétique",
           "example": "אִם הַדִּירוֹת יִהְיוּ יְקָרוֹת…",
           "explanation": "אִם introduit une condition ; le futur יִהְיוּ s’accorde avec דִּירוֹת au pluriel."
         },
         {
           "title": "Le futur avec répondre",
           "example": "הֵן לֹא יַעֲנוּ",
           "explanation": "יַעֲנוּ est le futur pluriel de לענות, « répondre »."
         },
         {
           "title": "La tournure impersonnelle",
           "example": "צָרִיךְ לְשַׁתֵּף",
           "explanation": "צָרִיךְ + infinitif exprime une nécessité générale : « il faut associer »."
         },
         {
           "title": "La relative avec ש־",
           "example": "שֶׁמְּשָׁרֵת אֶת כֻּלָּם",
           "explanation": "שֶׁ introduit une relative. מְשָׁרֵת est le présent masculin singulier de לשרת."
         }
       ],
       "vocabulary": [
         {
           "term": "מְחִיר",
           "latin": "mekhir",
           "meaning": "prix",
           "kind": "nom"
         },
         {
           "term": "הַפְּעָר",
           "latin": "ha-pe'ar",
           "meaning": "l’écart",
           "kind": "nom"
         },
         {
           "term": "בִּקּוּשׁ",
           "latin": "bikush",
           "meaning": "demande",
           "kind": "nom"
         },
         {
           "term": "הִיצָּע",
           "latin": "hitsa",
           "meaning": "offre",
           "kind": "nom"
         },
         {
           "term": "לַעֲנוֹת עַל",
           "latin": "la'anot al",
           "meaning": "répondre à",
           "kind": "verbe"
         },
         {
           "term": "בְּהֶשֵּׂג יָד",
           "latin": "be-heseg yad",
           "meaning": "abordable",
           "kind": "expression"
         },
         {
           "term": "לְנַצֵּל",
           "latin": "lenat sel",
           "meaning": "exploiter, réutiliser",
           "kind": "verbe"
         },
         {
           "term": "בָּר־קַיָּמָא",
           "latin": "bar-kayama",
           "meaning": "durable",
           "kind": "adjectif"
         },
         {
           "term": "לְשַׁתֵּף",
           "latin": "leshat ef",
           "meaning": "associer, faire participer",
           "kind": "verbe"
         },
         {
           "term": "מֶרְחָב עִירוֹנִי",
           "latin": "merkhav ironi",
           "meaning": "espace urbain",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme hébreu correspondant.",
           "options": [
             "מְחִיר",
             "הַפְּעָר",
             "בִּקּוּשׁ"
           ],
           "accepted": [
             "מְחִיר"
           ],
           "explanation": "מְחִיר (mekhir) signifie « prix »."
         },
         {
           "type": "text",
           "question": "Traduisez : « offre ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "הִיצָּע"
           ],
           "solution": "הִיצָּע",
           "explanation": "הִיצָּע signifie « offre »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "exploiter, réutiliser",
           "accepted": [
             "לְנַצֵּל"
           ],
           "solution": "לְנַצֵּל",
           "explanation": "לְנַצֵּל signifie « exploiter, réutiliser »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « espace urbain » ?",
           "options": [
             "בָּר־קַיָּמָא",
             "לְשַׁתֵּף",
             "מֶרְחָב עִירוֹנִי"
           ],
           "accepted": [
             "מֶרְחָב עִירוֹנִי"
           ],
           "explanation": "מֶרְחָב עִירוֹנִי signifie « espace urbain »."
         }
       ]
     },
     "2": {
       "title": "La transition énergétique",
       "setting": "Deux spécialistes examinent les choix énergétiques d’une région.",
       "dialogue": [
         {
           "speaker": "מְנַהֵל",
           "original": "הַמַּעֲבָר לְאֶנֶרְגְּיָה מִתְחַדֶּשֶׁת הוּא תַּהֲלִיךְ חָשׁוּב, אַךְ מוּרְכָּב.",
           "latin": "Ha-ma'avar le-energia mitkhadeshet hu tahalikh khashuv, akh murkav.",
           "fr": "La transition vers les énergies renouvelables est un processus important, mais complexe."
         },
         {
           "speaker": "מְהַנְדֶּסֶת",
           "original": "נָכוֹן. הַקּוֹשִׁי הוּא לְהַבְטִיחַ אַסְפָּקָה סְדִירָה שֶׁל אֶנֶרְגְּיָה גַּם כְּשֶׁאֵין שֶׁמֶשׁ אוֹ רוּחַ.",
           "latin": "Nakhon. Ha-koshi hu le-havtiakh aspaka sdirá shel energia gam kshe-ein shemesh o ruakh.",
           "fr": "C’est vrai. La difficulté consiste à garantir un approvisionnement régulier même lorsqu’il n’y a ni soleil ni vent."
         },
         {
           "speaker": "מְנַהֵל",
           "original": "הַאִם אֲגִירַת אֶנֶרְגְּיָה כְּבָר מַסְפִּיקָה מְפוּתַּחַת?",
           "latin": "Ha'im agirat energia kvar maspika mefutakhat?",
           "fr": "Le stockage de l’énergie est-il déjà suffisamment développé ?"
         },
         {
           "speaker": "מְהַנְדֶּסֶת",
           "original": "הַטֶּכְנוֹלוֹגְיָה מִשְׁתַּפֶּרֶת, אֲבָל הַמְּחִיר עֲדַיִן גָּבוֹהַ.",
           "latin": "Ha-tekhnologia mishtaperet, aval ha-mekhir adayin gavoha.",
           "fr": "La technologie s’améliore, mais le coût reste encore élevé."
         },
         {
           "speaker": "מְנַהֵל",
           "original": "מַה עוֹד נִדְרָשׁ כְּדֵי לְהַאִיץ אֶת הַתַּהֲלִיךְ?",
           "latin": "Ma od nidrash kedei leha'its et ha-tahalikh?",
           "fr": "Que faut-il encore pour accélérer le processus ?"
         },
         {
           "speaker": "מְהַנְדֶּסֶת",
           "original": "בֵּין הַשְּׁאָר, הַשְׁקָעָה בְּרֶשֶׁת הַחַשְׁמַל וְהַכְשָׁרַת אֲנָשִׁים מִקְצוֹעִיִּים.",
           "latin": "Bein ha-she'ar, hashka'a be-reshet ha-khashmal ve-hakhsharat anashim miktso'iyim.",
           "fr": "Entre autres, investir dans le réseau électrique et former des professionnels."
         },
         {
           "speaker": "מְנַהֵל",
           "original": "הַאִם הַצִּיבּוּר מוּכָן לְהִשְׁתַּתֵּף בַּשִּׁנּוּי?",
           "latin": "Ha'im ha-tsibur mukhan lehishtatef ba-shinui?",
           "fr": "Le public est-il prêt à participer au changement ?"
         },
         {
           "speaker": "מְהַנְדֶּסֶת",
           "original": "כְּשֶׁמַּסְבִּירִים אֶת הַתּוֹעֶלֶת וְאֶת הַמְּחִירִים בְּשְׁקִיפוּת, הָאֵמוּן גָּדֵל.",
           "latin": "Kshe-masbirim et ha-to'elet ve-et ha-mekhirim be-shkifut, ha-emun gadel.",
           "fr": "Lorsque les avantages et les coûts sont expliqués avec transparence, la confiance augmente."
         },
         {
           "speaker": "מְנַהֵל",
           "original": "כֵּן, וְלָכֵן חָשׁוּב לְשַׁתֵּף אֶת הַתּוֹשָׁבִים בַּהַחְלָטוֹת.",
           "latin": "Ken, ve-lakhen khashuv leshat ef et ha-toshavim ba-hakhlatot.",
           "fr": "Oui, et c’est pourquoi il est important d’associer les habitants aux décisions."
         },
         {
           "speaker": "מְהַנְדֶּסֶת",
           "original": "אִם נְתַכְנֵּן לְטווח אָרוֹךְ, נוּכַל לְהַפְחִית אֶת הַתְּלוּת בִּדְלָקִים מְאֻבָּנִים.",
           "latin": "Im netakhnen le-tvaḥ arukh, nukhal lehafkhit et ha-tlut be-dlakim me'ubanim.",
           "fr": "Si nous planifions à long terme, nous pourrons réduire la dépendance aux combustibles fossiles."
         }
       ],
       "grammar": [
         {
           "title": "Le nom d’action",
           "example": "הַמַּעֲבָר לְ…",
           "explanation": "הַמַּעֲבָר signifie « le passage / la transition ». Les noms d’action sont fréquents dans le discours formel."
         },
         {
           "title": "La subordonnée temporelle",
           "example": "כְּשֶׁאֵין שֶׁמֶשׁ",
           "explanation": "כְּשֶׁ signifie « lorsque ». La proposition qui suit donne le contexte temporel."
         },
         {
           "title": "L’expression de nécessité",
           "example": "מַה עוֹד נִדְרָשׁ?",
           "explanation": "נִדְרָשׁ signifie « est nécessaire / requis ». La tournure est impersonnelle."
         },
         {
           "title": "L’infinitif de but",
           "example": "כְּדֵי לְהַאִיץ",
           "explanation": "כְּדֵי לְ + infinitif signifie « afin d’accélérer »."
         },
         {
           "title": "La condition avec אם",
           "example": "אִם נִתְכַּנֵּן… נוּכַל…",
           "explanation": "La condition au futur est suivie d’une conséquence au futur : si nous planifions, nous pourrons."
         }
       ],
       "vocabulary": [
         {
           "term": "מִתְחַדֵּשׁ",
           "latin": "mitkhadesh",
           "meaning": "renouvelable, qui se renouvelle",
           "kind": "adjectif"
         },
         {
           "term": "תַּהֲלִיךְ",
           "latin": "tahalikh",
           "meaning": "processus",
           "kind": "nom"
         },
         {
           "term": "לְהַבְטִיחַ",
           "latin": "le-havtiakh",
           "meaning": "garantir",
           "kind": "verbe"
         },
         {
           "term": "אַסְפָּקָה",
           "latin": "aspaka",
           "meaning": "approvisionnement",
           "kind": "nom"
         },
         {
           "term": "אֲגִירָה",
           "latin": "agira",
           "meaning": "stockage",
           "kind": "nom"
         },
         {
           "term": "לְהַאִיץ",
           "latin": "leha'its",
           "meaning": "accélérer",
           "kind": "verbe"
         },
         {
           "term": "רֶשֶׁת חַשְׁמַל",
           "latin": "reshet khashmal",
           "meaning": "réseau électrique",
           "kind": "nom"
         },
         {
           "term": "שְׁקִיפוּת",
           "latin": "shkifut",
           "meaning": "transparence",
           "kind": "nom"
         },
         {
           "term": "אֵמוּן",
           "latin": "emun",
           "meaning": "confiance",
           "kind": "nom"
         },
         {
           "term": "דְּלָקִים מְאֻבָּנִים",
           "latin": "dlakim me'ubanim",
           "meaning": "combustibles fossiles",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme hébreu correspondant.",
           "options": [
             "מִתְחַדֵּשׁ",
             "תַּהֲלִיךְ",
             "לְהַבְטִיחַ"
           ],
           "accepted": [
             "מִתְחַדֵּשׁ"
           ],
           "explanation": "מִתְחַדֵּשׁ (mitkhadesh) signifie « renouvelable, qui se renouvelle »."
         },
         {
           "type": "text",
           "question": "Traduisez : « approvisionnement ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "אֲסָפָּה"
           ],
           "solution": "אֲסָפָּה",
           "explanation": "אֲסָפָּה signifie « approvisionnement »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "réseau électrique",
           "accepted": [
             "רֶשֶׁת חַשְׁמַל"
           ],
           "solution": "רֶשֶׁת חַשְׁמַל",
           "explanation": "רֶשֶׁת חַשְׁמַל signifie « réseau électrique »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « combustibles fossiles » ?",
           "options": [
             "שְׁקִיפוּת",
             "אֵמוּן",
             "דְּלָקִים מְאֻבָּנִים"
           ],
           "accepted": [
             "דְּלָקִים מְאֻבָּנִים"
           ],
           "explanation": "דְּלָקִים מְאֻבָּנִים signifie « combustibles fossiles »."
         }
       ]
     },
     "3": {
       "title": "Protéger les données personnelles",
       "setting": "Une juriste conseille une association qui collecte des informations en ligne.",
       "dialogue": [
         {
           "speaker": "מְנַהֶלֶת",
           "original": "אֲנַחְנוּ אוֹסְפִים מֵידָע עַל הַמִּשְׁתַּמְּשִׁים כְּדֵי לְשַׁפֵּר אֶת הַשֵּׁרוּת.",
           "latin": "Anakhnu osfim meida al ha-mishtamshim kedei leshaper et ha-sherut.",
           "fr": "Nous recueillons des informations sur les utilisateurs afin d’améliorer le service."
         },
         {
           "speaker": "עוֹרֶכֶת דִּין",
           "original": "הַשְּׁאֵלָה הִיא אֵילוּ פְּרָטִים נֶאֱסָפִים וּלְאֵיזֶה צֹרֶךְ.",
           "latin": "Ha-she'ela hi eilu pratim ne'esafim u-le'eize tsorekh.",
           "fr": "La question est de savoir quelles données sont collectées et dans quel but."
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "הַמֵּידָע נִשְׁמָר בְּמַאֲגָר מְאוּבְטָח וְלֹא נִמְסָר לְגוֹרֵם אַחֵר.",
           "latin": "Ha-meida nishmar be-ma'agar me'uvtakh ve-lo nimsar le-gorem akher.",
           "fr": "Les informations sont conservées dans une base sécurisée et ne sont pas transmises à un tiers."
         },
         {
           "speaker": "עוֹרֶכֶת דִּין",
           "original": "הַאִם הַמִּשְׁתַּמְּשִׁים מְקַבְּלִים הֶסְבֵּר בָּרוּר לִפְנֵי הָאִסּוּף?",
           "latin": "Ha'im ha-mishtamshim mekablim hesber barur lifnei ha-isuf?",
           "fr": "Les utilisateurs reçoivent-ils une explication claire avant la collecte ?"
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "כָּרֶגַע, הַהוֹדָעָה קְצָרָה מִדַּי וְאֵינָהּ מַפְרֶטֶת אֶת כָּל הַשִּׁמּוּשִׁים.",
           "latin": "Ka-reg'a, ha-hoda'a ktsara midai ve-eina mefare tet et kol ha-shimushim.",
           "fr": "Pour le moment, la notice est trop courte et ne détaille pas tous les usages."
         },
         {
           "speaker": "עוֹרֶכֶת דִּין",
           "original": "כְּדַאי לְהַבְחִין בֵּין מֵידָע הֶכְרֵחִי לְבֵין מֵידָע רְשׁוּת.",
           "latin": "Kedai lehavkhin bein meida hekrekhi le-vein meida reshut.",
           "fr": "Il est souhaitable de distinguer les informations indispensables de celles qui sont facultatives."
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "הַאִם אֲנַחְנוּ חַיָּבִים לִמְחוֹק מֵידָע לְאַחַר תְּקוּפָה מְסֻיֶּמֶת?",
           "latin": "Ha'im anakhnu khayavim limkhok meida le-akhar tkufa mesuyemet?",
           "fr": "Sommes-nous obligés de supprimer les données après une certaine période ?"
         },
         {
           "speaker": "עוֹרֶכֶת דִּין",
           "original": "כֵּן, אֶלָּא אִם יֵשׁ סִיבָּה חוּקִית מֻצְדֶּקֶת לִשְׁמֹר אוֹתָן.",
           "latin": "Ken, ela im yesh siba khukit mutsdeket lishmor otan.",
           "fr": "Oui, sauf s’il existe une raison juridique valable de les conserver."
         },
         {
           "speaker": "מְנַהֶלֶת",
           "original": "אָז נַעֲדְכֵּן אֶת הַמְּדִינִיּוּת וְנִקְבַּע תַּאֲרִיךְ לִמְחִיקָה.",
           "latin": "Az na'adken et ha-medin iyut ve-nikba ta'arikh limkhika.",
           "fr": "Nous mettrons donc à jour la politique et fixerons une date de suppression."
         },
         {
           "speaker": "עוֹרֶכֶת דִּין",
           "original": "זֶה צַעַד חָשׁוּב, אֲבָל גַּם צָרִיךְ לְהַדְרִיךְ אֶת הָעוֹבְדִים.",
           "latin": "Ze tsa'ad khashuv, aval gam tsarikh lehadrikh et ha-ovdim.",
           "fr": "C’est une étape importante, mais il faut aussi former les employés."
         }
       ],
       "grammar": [
         {
           "title": "La proposition de but",
           "example": "כְּדֵי לְשַׁפֵּר",
           "explanation": "כְּדֵי לְ + infinitif exprime le but : afin d’améliorer."
         },
         {
           "title": "Le passif au présent",
           "example": "מֵידָע נִשְׁמָר",
           "explanation": "Le nifal נִשְׁמָר peut exprimer un état passif : « est conservé »."
         },
         {
           "title": "La distinction avec בין… לבין…",
           "example": "בֵּין מֵידָע הֶכְרֵחִי לְבֵין…",
           "explanation": "בֵּין… לְבֵין… signifie « entre… et… »."
         },
         {
           "title": "L’exception avec אלא אם",
           "example": "אֶלָּא אִם יֵשׁ סִיבָּה…",
           "explanation": "אֶלָּא אִם signifie « sauf si ». La formule introduit une exception."
         },
         {
           "title": "Le futur à la première personne du pluriel",
           "example": "נַעֲדְכֵּן / נִקְבַּע",
           "explanation": "Ces formes signifient « nous mettrons à jour / nous fixerons »."
         }
       ],
       "vocabulary": [
         {
           "term": "מֵידָע",
           "latin": "meida",
           "meaning": "information, donnée",
           "kind": "nom"
         },
         {
           "term": "לֶאֱסֹף",
           "latin": "le'esof",
           "meaning": "collecter",
           "kind": "verbe"
         },
         {
           "term": "מִשְׁתַּמֵּשׁ",
           "latin": "mishtamesh",
           "meaning": "utilisateur",
           "kind": "nom"
         },
         {
           "term": "מַאֲגָר",
           "latin": "ma'agar",
           "meaning": "base de données",
           "kind": "nom"
         },
         {
           "term": "לִמְסֹר",
           "latin": "limsor",
           "meaning": "transmettre",
           "kind": "verbe"
         },
         {
           "term": "הֶסְבֵּר",
           "latin": "hesber",
           "meaning": "explication",
           "kind": "nom"
         },
         {
           "term": "לְהַבְחִין",
           "latin": "lehavkhin",
           "meaning": "distinguer",
           "kind": "verbe"
         },
         {
           "term": "הֶכְרֵחִי",
           "latin": "hekrekhi",
           "meaning": "indispensable",
           "kind": "adjectif"
         },
         {
           "term": "מְדִינִיּוּת",
           "latin": "mediniyut",
           "meaning": "politique, règlement",
           "kind": "nom"
         },
         {
           "term": "לִמְחוֹק",
           "latin": "limkhok",
           "meaning": "supprimer",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme hébreu correspondant.",
           "options": [
             "מֵידָע",
             "לֶאֱסֹף",
             "מִשְׁתַּמֵּשׁ"
           ],
           "accepted": [
             "מֵידָע"
           ],
           "explanation": "מֵידָע (meida) signifie « information, donnée »."
         },
         {
           "type": "text",
           "question": "Traduisez : « base de données ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "מַאֲגָר"
           ],
           "solution": "מַאֲגָר",
           "explanation": "מַאֲגָר signifie « base de données »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "distinguer",
           "accepted": [
             "לְהַבְחִין"
           ],
           "solution": "לְהַבְחִין",
           "explanation": "לְהַבְחִין signifie « distinguer »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « supprimer » ?",
           "options": [
             "הֶכְרֵחִי",
             "מְדִינִיּוּת",
             "לִמְחוֹק"
           ],
           "accepted": [
             "לִמְחוֹק"
           ],
           "explanation": "לִמְחוֹק signifie « supprimer »."
         }
       ]
     },
     "4": {
       "title": "Préserver une tradition",
       "setting": "Une historienne et un jeune bénévole discutent de la transmission d’une tradition locale.",
       "dialogue": [
         {
           "speaker": "הִיסְטוֹרִיוֹנִית",
           "original": "הַמִּנְהָג הַזֶּה עוֹבֵר מִדּוֹר לְדוֹר, אֲבָל הוּא מִשְׁתַּנֶּה עִם הַזְּמַן.",
           "latin": "Ha-minhag ha-ze over mi-dor le-dor, aval hu mishtane im ha-zman.",
           "fr": "Cette coutume se transmet de génération en génération, mais elle évolue avec le temps."
         },
         {
           "speaker": "מִתְנַדֵּב",
           "original": "אֲנִי חוֹשֵׁב שֶׁהַצְּעִירִים מַכִּירִים אוֹתָהּ פָּחוֹת מִפַּעַם.",
           "latin": "Ani khoshev she-ha-tse'irim makirim ota pakhot mi-pa'am.",
           "fr": "Je pense que les jeunes la connaissent moins qu’autrefois."
         },
         {
           "speaker": "הִיסְטוֹרִיוֹנִית",
           "original": "זֶה נָכוֹן, מִפְּנֵי שֶׁהַחַיִּים הַמּוֹדֶרְנִיִּים מַשְׁאִירִים פָּחוֹת מָקוֹם לְטֶקֶסִים קְהִלָּתִיִּים.",
           "latin": "Ze nakhon, mi-pnei she-ha-khayim ha-moderniyim mash'irim pakhot makom le-tekesim kehilatiyim.",
           "fr": "C’est vrai, car la vie moderne laisse moins de place aux cérémonies communautaires."
         },
         {
           "speaker": "מִתְנַדֵּב",
           "original": "אוּלַי אֶפְשָׁר לְתַעֵד אֶת הַסִּפּוּרִים שֶׁל הָאֲנָשִׁים הַמְּבֻגָּרִים.",
           "latin": "Ulai efshar leta'ed et ha-sipurim shel ha-anashim ha-mevugarim.",
           "fr": "On pourrait peut-être documenter les récits des personnes âgées."
         },
         {
           "speaker": "הִיסְטוֹרִיוֹנִית",
           "original": "רַעְיוֹן טוֹב. כָּךְ נוּכַל לִשְׁמֹר גַּם אֶת הַמִּלִּים וְאֶת הַנִּיגּוּנִים הַמְּקוֹרִיִּים.",
           "latin": "Ra'ayon tov. Kakh nukhal lishmor gam et ha-milim ve-et ha-nigunim ha-mekoriyim.",
           "fr": "Bonne idée. Ainsi, nous pourrons conserver aussi les paroles et les mélodies originales."
         },
         {
           "speaker": "מִתְנַדֵּב",
           "original": "אֲנִי מוּכָן לְרַכֵּז רֵאָיוֹנוֹת וְלַעֲלוֹת אוֹתָם לְאֲתַר הָעֲמוּתָה.",
           "latin": "Ani mukhan lerakez re'ayonot ve-la'alot otam le-atar ha-amuta.",
           "fr": "Je suis prêt à coordonner des entretiens et à les mettre en ligne sur le site de l’association."
         },
         {
           "speaker": "הִיסְטוֹרִיוֹנִית",
           "original": "רַק נִדְאַג לְקַבֵּל אֶת הַסְכָּמָתָם שֶׁל הַמְּרֻאְיָנִים.",
           "latin": "Rak nid'ag lekabel et haskamatam shel ha-meru'yanim.",
           "fr": "Veillons simplement à obtenir le consentement des personnes interviewées."
         },
         {
           "speaker": "מִתְנַדֵּב",
           "original": "וּמִי שֶׁלֹּא רוֹצֶה לְהִצָּלֵם יוּכַל לְהִשָּׁאֵר אַנְוֹנִימִי.",
           "latin": "U-mi she-lo rotse le-hitsalem yukhal le-hisha'er anonimi.",
           "fr": "Et celui qui ne souhaite pas être filmé pourra rester anonyme."
         },
         {
           "speaker": "הִיסְטוֹרִיוֹנִית",
           "original": "בְּדִיּוּק. הַמַּטָּרָה הִיא לְהַעֲבִיר אֶת הַמָּסוֹרֶת, לֹא לְשַׁנּוֹת אוֹתָהּ.",
           "latin": "Be-diyuk. Ha-matara hi leha'avir et ha-masoret, lo leshanot ota.",
           "fr": "Exactement. Le but est de transmettre la tradition, pas de la modifier."
         },
         {
           "speaker": "מִתְנַדֵּב",
           "original": "אֲנִי מְקַוֶּה שֶׁהַפְּרוֹיֶקְט יְעוֹרֵר עִנְיָן גַּם אֵצֶל הַדּוֹר הַצָּעִיר.",
           "latin": "Ani mekave she-ha-proyekt ye'orer inyan gam etsel ha-dor ha-tsa'ir.",
           "fr": "J’espère que le projet suscitera aussi l’intérêt de la jeune génération."
         }
       ],
       "grammar": [
         {
           "title": "Le passif et la transmission",
           "example": "עוֹבֵר מִדּוֹר לְדוֹר",
           "explanation": "עוֹבֵר signifie ici « se transmet / passe ». L’expression מִדּוֹר לְדוֹר signifie « de génération en génération »."
         },
         {
           "title": "La cause avec מפני ש־",
           "example": "מִפְּנֵי שֶׁ…",
           "explanation": "מִפְּנֵי שֶׁ signifie « parce que / du fait que »."
         },
         {
           "title": "La possibilité avec אפשר",
           "example": "אֶפְשָׁר לְתַעֵד",
           "explanation": "אֶפְשָׁר + infinitif exprime une possibilité ou une suggestion."
         },
         {
           "title": "Le futur avec נוכל",
           "example": "נוּכַל לִשְׁמֹר",
           "explanation": "נוּכַל signifie « nous pourrons ». Il est suivi de l’infinitif."
         },
         {
           "title": "La relative indéfinie",
           "example": "מִי שֶׁלֹּא רוֹצֶה",
           "explanation": "מִי שֶׁ signifie « celui qui / quiconque »."
         }
       ],
       "vocabulary": [
         {
           "term": "מִנְהָג",
           "latin": "minhag",
           "meaning": "coutume, tradition",
           "kind": "nom"
         },
         {
           "term": "מִדּוֹר לְדוֹר",
           "latin": "mi-dor le-dor",
           "meaning": "de génération en génération",
           "kind": "expression"
         },
         {
           "term": "לְהִשְׁתַּנּוֹת",
           "latin": "lehishtanot",
           "meaning": "changer, évoluer",
           "kind": "verbe"
         },
         {
           "term": "טֶקֶס",
           "latin": "tekes",
           "meaning": "cérémonie",
           "kind": "nom"
         },
         {
           "term": "לְתַעֵד",
           "latin": "leta'ed",
           "meaning": "documenter",
           "kind": "verbe"
         },
         {
           "term": "נִיגּוּן",
           "latin": "nigun",
           "meaning": "mélodie, chant",
           "kind": "nom"
         },
         {
           "term": "לְרַכֵּז",
           "latin": "lerakez",
           "meaning": "coordonner",
           "kind": "verbe"
         },
         {
           "term": "הַסְכָּמָה",
           "latin": "haskama",
           "meaning": "consentement",
           "kind": "nom"
         },
         {
           "term": "אַנְוֹנִימִי",
           "latin": "anonimi",
           "meaning": "anonyme",
           "kind": "adjectif"
         },
         {
           "term": "לְעוֹרֵר עִנְיָן",
           "latin": "le'orer inyan",
           "meaning": "susciter l’intérêt",
           "kind": "expression"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme hébreu correspondant.",
           "options": [
             "מִנְהָג",
             "מִדּוֹר לְדוֹר",
             "לְהִשְׁתַּנּוֹת"
           ],
           "accepted": [
             "מִנְהָג"
           ],
           "explanation": "מִנְהָג (minhag) signifie « coutume, tradition »."
         },
         {
           "type": "text",
           "question": "Traduisez : « cérémonie ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "טֶקֶס"
           ],
           "solution": "טֶקֶס",
           "explanation": "טֶקֶס signifie « cérémonie »."
         },
         {
           "type": "text",
           "question": "Retrouvez le verbe ou l’expression hébraïque.",
           "prompt": "coordonner",
           "accepted": [
             "לְרַכֵּז"
           ],
           "solution": "לְרַכֵּז",
           "explanation": "לְרַכֵּז signifie « coordonner »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « susciter l’intérêt » ?",
           "options": [
             "הַסְכָּמָה",
             "אַנְוֹנִימִי",
             "לְעוֹרֵר עִנְיָן"
           ],
           "accepted": [
             "לְעוֹרֵר עִנְיָן"
           ],
           "explanation": "לְעוֹרֵר עִנְיָן signifie « susciter l’intérêt »."
         }
       ]
     },
     "5": {
       "title": "Évaluer une politique publique",
       "setting": "Une chercheuse présente les résultats d’une réforme et ses limites.",
       "dialogue": [
         {
           "speaker": "חֲבֶרֶת הַוַּעֲדָה",
           "original": "הַדּוּ״חַ מַרְאֶה שֶׁהָרֵפוֹרְמָה שִׁפְּרָה אֶת הַנְּגִישׁוּת לַשֵּׁרוּתִים.",
           "latin": "Ha-duakh mar'e she-ha-reforma shipra et ha-negishut la-sherutim.",
           "fr": "Le rapport montre que la réforme a amélioré l’accès aux services."
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "עִם זֹאת, הַשִּׁפּוּר אֵינוֹ אָחִיד בְּכָל הָאֲזוֹרִים.",
           "latin": "Im zot, ha-shipur eino akhid be-khol ha-ezorim.",
           "fr": "Cependant, l’amélioration n’est pas uniforme dans toutes les régions."
         },
         {
           "speaker": "חֲבֶרֶת הַוַּעֲדָה",
           "original": "הַאִם הַהֶבְדֵּל נוֹבֵעַ מֵהֶעְדֵּר תַּשְׁתִּית אוֹ מֵחֹסֶר כֹּחַ אָדָם?",
           "latin": "Ha'im ha-hevdel novea me-he'eder tashtit o me-khoser koakh adam?",
           "fr": "La différence provient-elle d’un manque d’infrastructures ou de personnel ?"
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "נִרְאֶה שֶׁשְּׁנֵי הַגּוֹרְמִים מַשְׁפִּיעִים, אֲבָל בְּמִדּוֹת שׁוֹנוֹת.",
           "latin": "Nir'e she-shnei ha-gormim mashpi'im, aval be-midot shonot.",
           "fr": "Il semble que les deux facteurs jouent, mais à des degrés différents."
         },
         {
           "speaker": "חֲבֶרֶת הַוַּעֲדָה",
           "original": "אֵיךְ אַתְּ מַמְלִיצָה לְהִתְמוֹדֵד עִם הַפְּעָרִים?",
           "latin": "Ekh at mamlitsa lehitmoded im ha-pe'arim?",
           "fr": "Comment recommandez-vous de faire face à ces écarts ?"
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "רֵאשִׁית, יֵשׁ לְהַקְצוֹת מַשְׁאֶבִים לָאֲזוֹרִים שֶׁנִּשְׁאַרוּ מֵאָחוֹר.",
           "latin": "Reshit, yesh lehaktsot mash'abim la-ezorim she-nish'aru me-akhor.",
           "fr": "Premièrement, il faut allouer des ressources aux régions restées à la traîne."
         },
         {
           "speaker": "חֲבֶרֶת הַוַּעֲדָה",
           "original": "וּמַה בְּנוֹגֵעַ לְבַקָּרָה עַל הַבִּיצּוּעַ?",
           "latin": "U-ma be-nogea le-vakara al ha-bitsua?",
           "fr": "Et qu’en est-il du contrôle de la mise en œuvre ?"
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "מֻמְלָץ לִקְבֹּעַ יַעֲדִים מְדִידִים וּלְפַרְסֵם דִּוּוּחַ תְּקוּפָתִי.",
           "latin": "Mumlatz likboa ya'adim medidim u-lefarsem divuakh tkufati.",
           "fr": "Il est recommandé de fixer des objectifs mesurables et de publier un rapport périodique."
         },
         {
           "speaker": "חֲבֶרֶת הַוַּעֲדָה",
           "original": "כָּךְ נוּכַל לְהַבְחִין בֵּין תּוֹצָאוֹת מִיָּדִיּוֹת לְבֵין הַשְׁפָּעָה אֲרֻכַּת טְוָח.",
           "latin": "Kakh nukhal lehavkhin bein totsa'ot miyadiyot le-vein hashpa'a arukat tvakh.",
           "fr": "Ainsi, nous pourrons distinguer les résultats immédiats de l’impact à long terme."
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "בְּדִיּוּק. בְּלִי מְדִידָה עֲקֵבָה, קָשֶׁה לָדַעַת אִם הַשִּׁנּוּי מַחֲזִיק מַעֲמָד.",
           "latin": "Be-diyuk. Bli medida akiva, kashe lada'at im ha-shinui makhazik ma'amad.",
           "fr": "Exactement. Sans mesure régulière, il est difficile de savoir si le changement tient dans la durée."
         }
       ],
       "grammar": [
         {
           "title": "Le connecteur de concession",
           "example": "עִם זֹאת",
           "explanation": "עִם זֹאת signifie « cependant / malgré cela » et introduit une réserve."
         },
         {
           "title": "La cause avec נובע מ־",
           "example": "נוֹבֵעַ מֵהֶעְדֵּר…",
           "explanation": "נוֹבֵעַ מִ־ signifie « découler de / provenir de »."
         },
         {
           "title": "L’obligation impersonnelle",
           "example": "יֵשׁ לְהַקְצוֹת",
           "explanation": "יֵשׁ לְ + infinitif signifie « il faut / il est nécessaire de »."
         },
         {
           "title": "Le passif et les objectifs",
           "example": "יַעֲדִים מְדִידִים",
           "explanation": "מְדִידִים signifie « mesurables ». La formulation nominale est fréquente dans les rapports."
         },
         {
           "title": "La distinction entre",
           "example": "לְהַבְחִין בֵּין… לְבֵין…",
           "explanation": "לְהַבְחִין בֵּין… לְבֵין… signifie « distinguer entre… et… »."
         }
       ],
       "vocabulary": [
         {
           "term": "דּוּ״חַ",
           "latin": "duakh",
           "meaning": "rapport",
           "kind": "nom"
         },
         {
           "term": "רֵפוֹרְמָה",
           "latin": "reforma",
           "meaning": "réforme",
           "kind": "nom"
         },
         {
           "term": "נְגִישׁוּת",
           "latin": "negishut",
           "meaning": "accessibilité",
           "kind": "nom"
         },
         {
           "term": "אָחִיד",
           "latin": "akhid",
           "meaning": "uniforme",
           "kind": "adjectif"
         },
         {
           "term": "תַּשְׁתִּית",
           "latin": "tashtit",
           "meaning": "infrastructure",
           "kind": "nom"
         },
         {
           "term": "לְהִתְמוֹדֵד עִם",
           "latin": "lehitmoded im",
           "meaning": "faire face à",
           "kind": "verbe"
         },
         {
           "term": "לְהַקְצוֹת",
           "latin": "lehaktsot",
           "meaning": "allouer",
           "kind": "verbe"
         },
         {
           "term": "יַעַד מָדִיד",
           "latin": "ya'ad madid",
           "meaning": "objectif mesurable",
           "kind": "nom"
         },
         {
           "term": "תְּקוּפָתִי",
           "latin": "tkufati",
           "meaning": "périodique",
           "kind": "adjectif"
         },
         {
           "term": "לְהַחֲזִיק מַעֲמָד",
           "latin": "lehak hiz ma'amad",
           "meaning": "tenir dans la durée",
           "kind": "expression"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme hébreu correspondant.",
           "options": [
             "דּוּ״חַ",
             "רֵפוֹרְמָה",
             "נְגִישׁוּת"
           ],
           "accepted": [
             "דּוּ״חַ"
           ],
           "explanation": "דּוּ״חַ (duakh) signifie « rapport »."
         },
         {
           "type": "text",
           "question": "Traduisez : « uniforme ».",
           "prompt": "Écrivez en hébreu.",
           "accepted": [
             "אָחִיד"
           ],
           "solution": "אָחִיד",
           "explanation": "אָחִיד signifie « uniforme »."
         },
         {
           "type": "text",
           "question": "Retrouvez le terme hébreu.",
           "prompt": "allouer",
           "accepted": [
             "לְהַקְצוֹת"
           ],
           "solution": "לְהַקְצוֹת",
           "explanation": "לְהַקְצוֹת signifie « allouer »."
         },
         {
           "type": "choice",
           "question": "Quel mot signifie « tenir dans la durée » ?",
           "options": [
             "יַעַד מָדִיד",
             "תְּקוּפָתִי",
             "לְהַחֲזִיק מַעֲמָד"
           ],
           "accepted": [
             "לְהַחֲזִיק מַעֲמָד"
           ],
           "explanation": "לְהַחֲזִיק מַעֲמָד signifie « tenir dans la durée »."
         }
       ]
     }
   },
   C1: {
     "1": {
       "title": "Évaluer l’acceptabilité d’un projet solaire",
       "setting": "Une ingénieure présente un projet solaire à un élu local.",
       "dialogue": [
         {
           "speaker": "מְנַהֶלֶת הַפְּרוֹיֶקְט",
           "original": "כְּדֵי לְהַפְחִית אֶת הַתְּלוּת בְּדֶלֶקִים מְאוּבָּנִים, אֲנַחְנוּ מַצִּיעִים לְהַרְחִיב אֶת הַשִּׁמּוּשׁ בְּאֶנֶרְגְּיָה סוֹלָרִית.",
           "latin": "Kedei le-hafḥit et ha-tlut be-dlakim me'ubanim, anaḥnu matsiyim le-harḥiv et ha-shimush be-energia solarit.",
           "fr": "Pour réduire la dépendance aux combustibles fossiles, nous proposons d’élargir le recours à l’énergie solaire."
         },
         {
           "speaker": "חָבֵר הַמּוֹעָצָה",
           "original": "הַכִּוּוּן חָשׁוּב, אֲבָל מֵאֵיפֹה יַגִּיעַ הַמִּימוּן לַתַּשְׁתִּית?",
           "latin": "Ha-kivun ḥashuv, aval me-eifo yagia ha-mimun la-tashtit?",
           "fr": "L’orientation est importante, mais d’où viendra le financement des infrastructures ?"
         },
         {
           "speaker": "מְנַהֶלֶת הַפְּרוֹיֶקְט",
           "original": "אִם נְשַׁלֵּב הַשְׁקָעָה צִבּוּרִית וְהוֹן פְּרָטִי, נוּכַל לְהַתְחִיל בְּמִבְנֵי הַצִּיבּוּר.",
           "latin": "Im neshalev hashka'a tsiburit ve-hon prati, nukhal lehatḥil be-mivnei ha-tsibur.",
           "fr": "Si nous combinons investissement public et capitaux privés, nous pourrons commencer par les bâtiments publics."
         },
         {
           "speaker": "חָבֵר הַמּוֹעָצָה",
           "original": "וּמָה יִקְרֶה בְּיָמִים מְעוּנָנִים, כְּשֶׁהַתְּפוּקָה יוֹרֶדֶת?",
           "latin": "U-ma yikre be-yamim me'unanim, kshe-ha-tfuka yoredet?",
           "fr": "Et que se passera-t-il les jours nuageux, lorsque la production baisse ?"
         },
         {
           "speaker": "מְנַהֶלֶת הַפְּרוֹיֶקְט",
           "original": "הַמַּעֲרֶכֶת תְּחֻבַּר לָרֶשֶׁת, וְנִבְחַן גַּם אֶפְשָׁרוּת לַאֲגִירַת חַשְׁמַל.",
           "latin": "Ha-ma'arekhet teḥubar la-reshet, ve-nivḥan gam efsharut le-agirat ḥashmal.",
           "fr": "Le système sera relié au réseau et nous étudierons aussi le stockage de l’électricité."
         },
         {
           "speaker": "חָבֵר הַמּוֹעָצָה",
           "original": "אֲנִי מְבַקֵּשׁ שֶׁתִּכְלְלוּ בַּתַּכְנִית גַּם אֶת הַשְׁפָּעָתָהּ עַל הַנּוֹף.",
           "latin": "Ani mevakesh she-tikhlelu ba-takhnit gam et hashpa'ata al ha-nof.",
           "fr": "Je demande que vous incluiez aussi son impact sur le paysage."
         },
         {
           "speaker": "מְנַהֶלֶת הַפְּרוֹיֶקְט",
           "original": "כְּמוּבָן. לְפִי הַסֶּקֶר הָרִאשׁוֹנִי, רוֹב הַתּוֹשָׁבִים תּוֹמְכִים בַּמַּעֲבָר.",
           "latin": "Kemuvan. Le-fi ha-seker ha-rishoni, rov ha-toshavim tomkhim ba-ma'avar.",
           "fr": "Bien sûr. Selon l’enquête préliminaire, la majorité des habitants soutient la transition."
         },
         {
           "speaker": "חָבֵר הַמּוֹעָצָה",
           "original": "הַאִם הַתְּמִיכָה הַזֹּאת נִשְׁמֶרֶת גַּם כְּשֶׁמְּדַבְּרִים עַל הַמְּחִיר?",
           "latin": "Ha-im ha-tmikha ha-zot nishmeret gam kshe-medabrim al ha-meḥir?",
           "fr": "Ce soutien se maintient-il aussi lorsqu’on parle du coût ?"
         },
         {
           "speaker": "מְנַהֶלֶת הַפְּרוֹיֶקְט",
           "original": "הִיא פוֹחֶתֶת מְעַט, לָכֵן נְפַרְסֵם אֶת הַנְּתוּנִים בְּשְׁקִיפוּת.",
           "latin": "Hi poḥetet me'at, lakhen nefarsem et ha-netunim be-shokef.",
           "fr": "Il diminue un peu ; nous publierons donc les données en toute transparence."
         },
         {
           "speaker": "חָבֵר הַמּוֹעָצָה",
           "original": "אִם כָּךְ, אֲנִי מוּכָן לִתְמוֹךְ בְּפִיילוֹט מְדֻרָג וּבְדִיקָה שְׁנָתִית.",
           "latin": "Im kakh, ani mukhan litmokh be-pilot medurag u-vdika shnatit.",
           "fr": "Dans ce cas, je suis prêt à soutenir un projet pilote progressif et une évaluation annuelle."
         }
       ],
       "grammar": [
         {
           "title": "כְּדֵי לְ + infinitif",
           "example": "כְּדֵי לְהַפְחִית",
           "explanation": "Exprime le but : « afin de réduire »."
         },
         {
           "title": "אִם + futur",
           "example": "אִם נְשַׁלֵּב… נוּכַל…",
           "explanation": "Dans une condition réelle tournée vers l’avenir, les verbes sont au futur."
         },
         {
           "title": "Le passif au futur au binyan pu'al",
           "example": "הַמַּעֲרֶכֶת תְּחֻבַּר לָרֶשֶׁת",
           "explanation": "La forme passive au futur du binyan pu'al s’accorde ici au féminin singulier avec מַעֲרֶכֶת : le système sera connecté."
         },
         {
           "title": "כְּשֶׁ + proposition",
           "example": "כְּשֶׁהַתְּפוּקָה יוֹרֶדֶת",
           "explanation": "Introduit une circonstance temporelle : « lorsque »."
         },
         {
           "title": "אִם כָּךְ",
           "example": "אִם כָּךְ",
           "explanation": "Marque la conclusion : « dans ce cas »."
         }
       ],
       "vocabulary": [
         {
           "term": "תְּלוּת",
           "latin": "tlut",
           "meaning": "dépendance",
           "kind": "vocabulaire"
         },
         {
           "term": "דֶּלֶק מְאוּבָּן",
           "latin": "delek me'uban",
           "meaning": "combustible fossile",
           "kind": "vocabulaire"
         },
         {
           "term": "מִימוּן",
           "latin": "mimun",
           "meaning": "financement",
           "kind": "vocabulaire"
         },
         {
           "term": "תַּשְׁתִּית",
           "latin": "tashtit",
           "meaning": "infrastructure",
           "kind": "vocabulaire"
         },
         {
           "term": "תְּפוּקָה",
           "latin": "tfuka",
           "meaning": "production",
           "kind": "vocabulaire"
         },
         {
           "term": "אֲגִירָה",
           "latin": "agira",
           "meaning": "stockage",
           "kind": "vocabulaire"
         },
         {
           "term": "סֶקֶר",
           "latin": "seker",
           "meaning": "enquête",
           "kind": "vocabulaire"
         },
         {
           "term": "תּוֹמֵךְ",
           "latin": "tomekh",
           "meaning": "qui soutient",
           "kind": "vocabulaire"
         },
         {
           "term": "שָׁקוּף",
           "latin": "shakuf",
           "meaning": "transparent",
           "kind": "vocabulaire"
         },
         {
           "term": "מְדֻרָג",
           "latin": "medurag",
           "meaning": "progressif",
           "kind": "vocabulaire"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « dépendance » ?",
           "options": [
             "תְּלוּת",
             "דֶּלֶק מְאוּבָּן",
             "מִימוּן"
           ],
           "accepted": [
             "תְּלוּת"
           ],
           "explanation": "תְּלוּת signifie « dépendance »."
         },
         {
           "type": "text",
           "question": "Traduisez : « combustible fossile ». ",
           "prompt": "Écrivez le terme en hébreu.",
           "accepted": [
             "דֶּלֶק מְאוּבָּן"
           ],
           "solution": "דֶּלֶק מְאוּבָּן",
           "explanation": "דֶּלֶק מְאוּבָּן signifie « combustible fossile »."
         },
         {
           "type": "choice",
           "question": "Quelle construction exprime exprime le but : « afin de réduire ».",
           "options": [
             "כְּדֵי לְ + infinitif",
             "אִם + futur",
             "La négation au passé"
           ],
           "accepted": [
             "כְּדֵי לְ + infinitif"
           ],
           "explanation": "Exprime le but : « afin de réduire »."
         },
         {
           "type": "text",
           "question": "Recopiez la structure hébraïque étudiée.",
           "prompt": "כְּדֵי לְהַפְחִית",
           "accepted": [
             "כְּדֵי לְהַפְחִית"
           ],
           "solution": "כְּדֵי לְהַפְחִית",
           "explanation": "Cette structure apparaît dans le dialogue et permet de formuler cette relation."
         }
       ]
     },
     "2": {
       "title": "Automatisation et dialogue social",
       "setting": "Une directrice RH discute de l’automatisation avec un représentant du personnel.",
       "dialogue": [
         {
           "speaker": "מְנַהֶלֶת מַשְׁאֲבֵי אֱנוֹשׁ",
           "original": "הַכְּלִים הַחֲדָשִׁים מְסֻגָּלִים לְקַצֵּר תַּהֲלִיכִים וּלְהָסִיר מְשִׂימוֹת חוֹזְרוֹת.",
           "latin": "Ha-kelim ha-ḥadashim mesugalim le-katser tahalikhim u-lehasir mesimot ḥozrot.",
           "fr": "Les nouveaux outils peuvent raccourcir les processus et supprimer les tâches répétitives."
         },
         {
           "speaker": "נְצִיג הָעוֹבְדִים",
           "original": "אֲנַחְנוּ חוֹשְׁשִׁים שֶׁהַיְּעִילוּת תָּבוֹא עַל חֶשְׁבּוֹן הַתַּעֲסוּקָה.",
           "latin": "Anaḥnu ḥoshshim she-ha-ye'ilut tavo al ḥeshbon ha-ta'asuka.",
           "fr": "Nous craignons que l’efficacité se fasse au détriment de l’emploi."
         },
         {
           "speaker": "מְנַהֶלֶת מַשְׁאֲבֵי אֱנוֹשׁ",
           "original": "אֵין כַּוָּנָה לְהַחְלִיף אֶת הָעוֹבְדִים, אֶלָּא לְשַׁנּוֹת אֶת אֹפִי הָעֲבוֹדָה.",
           "latin": "Ein kavana le-haḥlif et ha-ovdim, ela le-shanot et ofi ha-avoda.",
           "fr": "Il n’est pas question de remplacer les salariés, mais de transformer la nature du travail."
         },
         {
           "speaker": "נְצִיג הָעוֹבְדִים",
           "original": "כְּדֵי שֶׁנַּאֲמִין לָזֶה, אָנוּ זְקוּקִים לְהִתְחַיְּבוּת מְפֹרֶשֶׁת.",
           "latin": "Kedei she-na'amin la-ze, anu zekukim le-hitḥayvut meforeshet.",
           "fr": "Pour y croire, nous avons besoin d’un engagement explicite."
         },
         {
           "speaker": "מְנַהֶלֶת מַשְׁאֲבֵי אֱנוֹשׁ",
           "original": "אֲנִי מוּכָנָה לְהִתְחַיֵּב שֶׁכָּל שִׁנּוּי יִלְוֶה בְּהַכְשָׁרָה מַתְאִימָה.",
           "latin": "Ani mukhana le-hitḥayev she-kol shinui yilave be-hakhshara mat'ima.",
           "fr": "Je suis prête à m’engager à ce que tout changement soit accompagné d’une formation adaptée."
         },
         {
           "speaker": "נְצִיג הָעוֹבְדִים",
           "original": "מִי יִקְבַּע אֵילוּ מְשִׂימוֹת מֻתָּרוֹת לְהַעֲבָרָה לַמַּעֲרֶכֶת?",
           "latin": "Mi yikba eilu mesimot mutarot le-ha'avara la-ma'arekhet?",
           "fr": "Qui déterminera quelles tâches peuvent être confiées au système ?"
         },
         {
           "speaker": "מְנַהֶלֶת מַשְׁאֲבֵי אֱנוֹשׁ",
           "original": "נָקִים צֶוֶת מְשֻׁתָּף שֶׁיִּבְחַן כָּל מִקְרֶה לְגוּפוֹ.",
           "latin": "Nakim tsevet meshutaf she-yivḥan kol mikre le-gufo.",
           "fr": "Nous mettrons en place un comité commun qui examinera chaque cas individuellement."
         },
         {
           "speaker": "נְצִיג הָעוֹבְדִים",
           "original": "וּמָה לְגַבֵּי הַמֵּידָע הָאִישִׁי שֶׁהַכְּלִי אוֹסֵף?",
           "latin": "U-ma le-gabei ha-meida ha-ishi she-ha-kli osef?",
           "fr": "Et qu’en est-il des données personnelles collectées par l’outil ?"
         },
         {
           "speaker": "מְנַהֶלֶת מַשְׁאֲבֵי אֱנוֹשׁ",
           "original": "הַשִּׁמּוּשׁ יִהְיֶה מֻגְבָּל, וְהַנְּתוּנִים יִשָּׁמְרוּ בְּסְבִיבָה מְאוּבְטַחַת.",
           "latin": "Ha-shimush yihye mugbal, ve-ha-netunim yishameru be-sviva me'uvtaḥat.",
           "fr": "L’utilisation sera limitée et les données seront conservées dans un environnement sécurisé."
         },
         {
           "speaker": "נְצִיג הָעוֹבְדִים",
           "original": "אֲנִי מַצִּיעַ לְהַתְחִיל בְּנִסּוּי מְצֻמְצָם וּלְהַעֲרִיךְ אֶת הַתּוֹצָאוֹת יַחַד.",
           "latin": "Ani matsia lehatḥil be-nisui metsumtsam u-leha'arikh et ha-totsa'ot yaḥad.",
           "fr": "Je propose de commencer par une expérimentation limitée et d’en évaluer ensemble les résultats."
         }
       ],
       "grammar": [
         {
           "title": "מְסֻגָּל לְ + infinitif",
           "example": "מְסֻגָּלִים לְקַצֵּר",
           "explanation": "Exprime la capacité."
         },
         {
           "title": "שֶׁ + futur",
           "example": "שֶׁהַיְּעִילוּת תָּבוֹא",
           "explanation": "Après une crainte ou un souhait, la proposition introduite par שֶׁ peut être au futur."
         },
         {
           "title": "אֶלָּא",
           "example": "אֶלָּא לְשַׁנּוֹת",
           "explanation": "Corrige une formulation : « non pas…, mais… »."
         },
         {
           "title": "כְּדֵי שֶׁ + proposition",
           "example": "כְּדֵי שֶׁנַּאֲמִין",
           "explanation": "Exprime le but : « pour que nous… »."
         },
         {
           "title": "S’engager à ce que : לְהִתְחַיֵּב שֶׁ",
           "example": "לְהִתְחַיֵּב שֶׁכָּל שִׁנּוּי יִלְוֶה",
           "explanation": "Introduit un engagement portant sur une proposition ; le futur exprime ici une mesure à venir."
         }
       ],
       "vocabulary": [
         {
           "term": "יְעִילוּת",
           "latin": "ye'ilut",
           "meaning": "efficacité",
           "kind": "vocabulaire"
         },
         {
           "term": "תַּעֲסוּקָה",
           "latin": "ta'asuka",
           "meaning": "emploi",
           "kind": "vocabulaire"
         },
         {
           "term": "מְשִׂימָה",
           "latin": "mesima",
           "meaning": "tâche",
           "kind": "vocabulaire"
         },
         {
           "term": "הַכְשָׁרָה",
           "latin": "hakhshara",
           "meaning": "formation",
           "kind": "vocabulaire"
         },
         {
           "term": "מְחֻיָּבוּת",
           "latin": "meḥuyavut",
           "meaning": "engagement",
           "kind": "vocabulaire"
         },
         {
           "term": "מְשֻׁתָּף",
           "latin": "meshutaf",
           "meaning": "commun",
           "kind": "vocabulaire"
         },
         {
           "term": "מִקְרֶה",
           "latin": "mikre",
           "meaning": "cas",
           "kind": "vocabulaire"
         },
         {
           "term": "מֵידָע אִישִׁי",
           "latin": "meida ishi",
           "meaning": "donnée personnelle",
           "kind": "vocabulaire"
         },
         {
           "term": "מֻגְבָּל",
           "latin": "mugbal",
           "meaning": "limité",
           "kind": "vocabulaire"
         },
         {
           "term": "נִסּוּי",
           "latin": "nisui",
           "meaning": "expérimentation",
           "kind": "vocabulaire"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « efficacité » ?",
           "options": [
             "יְעִילוּת",
             "תַּעֲסוּקָה",
             "מְשִׂימָה"
           ],
           "accepted": [
             "יְעִילוּת"
           ],
           "explanation": "יְעִילוּת signifie « efficacité »."
         },
         {
           "type": "text",
           "question": "Traduisez : « emploi ». ",
           "prompt": "Écrivez le terme en hébreu.",
           "accepted": [
             "תַּעֲסוּקָה"
           ],
           "solution": "תַּעֲסוּקָה",
           "explanation": "תַּעֲסוּקָה signifie « emploi »."
         },
         {
           "type": "choice",
           "question": "Quelle construction exprime exprime la capacité.",
           "options": [
             "מְסֻגָּל לְ + infinitif",
             "שֶׁ + futur",
             "La négation au passé"
           ],
           "accepted": [
             "מְסֻגָּל לְ + infinitif"
           ],
           "explanation": "Exprime la capacité."
         },
         {
           "type": "text",
           "question": "Recopiez la structure hébraïque étudiée.",
           "prompt": "מְסֻגָּלִים לְקַצֵּר",
           "accepted": [
             "מְסֻגָּלִים לְקַצֵּר"
           ],
           "solution": "מְסֻגָּלִים לְקַצֵּר",
           "explanation": "Cette structure apparaît dans le dialogue et permet de formuler cette relation."
         }
       ]
     },
     "3": {
       "title": "La mémoire collective",
       "setting": "Deux historiens préparent une exposition sur une période controversée.",
       "dialogue": [
         {
           "speaker": "הִיסְטוֹרִיוֹן",
           "original": "הַתַּעֲרוּכָה צְרִיכָה לְהַצִּיג אֶת הָעָבָר מִבְּלִי לְהַפְּכוֹ לְסִפּוּר פָּשׁוּט.",
           "latin": "Ha-ta'arukha tsrikha le-hatsig et ha-avar mib-li le-hafkho le-sipur pashut.",
           "fr": "L’exposition doit présenter le passé sans le transformer en récit simpliste."
         },
         {
           "speaker": "אוֹצֶרֶת",
           "original": "בִּמְיוּחָד כְּשֶׁהַזִּכָּרוֹן הַצִּיבּוּרִי מְפֻלָּג וְכָלוּל בּוֹ וִכּוּחַ.",
           "latin": "Bimyuḥad kshe-ha-zikaron ha-tsiburi mefulag ve-khalul bo viku'aḥ.",
           "fr": "Surtout lorsque la mémoire collective est divisée et controversée."
         },
         {
           "speaker": "הִיסְטוֹרִיוֹן",
           "original": "לָכֵן נַצִּיג מִקְבָּץ שֶׁל עֵדוּיוֹת, גַּם אֵלֶּה שֶׁסוֹתְרוֹת זוֹ אֶת זוֹ.",
           "latin": "Lakhen natsig mikbats shel eduyot, gam ele she-sotrot zo et zo.",
           "fr": "Nous présenterons donc un ensemble de témoignages, y compris ceux qui se contredisent."
         },
         {
           "speaker": "אוֹצֶרֶת",
           "original": "אֵיךְ נַבְחִין בֵּין עֵדוּת אִישִׁית לְבֵין עוּבְדָּה מְתֻעֶדֶת?",
           "latin": "Eikh navḥin bein edut ishit le-vein metu'edet?",
           "fr": "Comment distinguer un témoignage personnel d’un fait documenté ?"
         },
         {
           "speaker": "הִיסְטוֹרִיוֹן",
           "original": "נְצַיֵּן אֶת מְקוֹר הַמֵּידָע וְאֶת הַנְּסִיבּוֹת שֶׁבָּהֶן נִמְסַר.",
           "latin": "Netzayen et mekor ha-meida ve-et ha-nesibot she-ba-hen nim'sar.",
           "fr": "Nous indiquerons la source de l’information et les circonstances de sa transmission."
         },
         {
           "speaker": "אוֹצֶרֶת",
           "original": "אֲנִי רוֹצָה שֶׁהַמְּבַקֵּר יָבִין גַּם מָה לֹא נִשְׁמַר בָּאַרְכִיוֹן.",
           "latin": "Ani rotsa she-ha-mevaker yavin gam ma lo nishmar ba-arkhiyon.",
           "fr": "Je veux aussi que le visiteur comprenne ce qui n’a pas été conservé dans les archives."
         },
         {
           "speaker": "הִיסְטוֹרִיוֹן",
           "original": "הַחֲסָרִים אֵינָם פְּרָט שׁוּלִי; הֵם מַשְׁפִּיעִים עַל הַתְּמוּנָה כֻּלָּהּ.",
           "latin": "Ha-ḥasarim einam prat shuli; hem mashpi'im al ha-tmuna kula.",
           "fr": "Les lacunes ne sont pas un détail secondaire ; elles influencent l’ensemble du tableau."
         },
         {
           "speaker": "אוֹצֶרֶת",
           "original": "הַאִם נוּכַל לְהַצִּיג אֶת הַמַּחְלוֹקֶת בְּלִי לְהַכְרִיעַ בֵּין הַצְּדָדִים?",
           "latin": "Ha-im nukhal le-hatsig et ha-maḥloket bli le-hakhri'a bein ha-tsdadim?",
           "fr": "Pourrons-nous exposer le désaccord sans départager les parties ?"
         },
         {
           "speaker": "הִיסְטוֹרִיוֹן",
           "original": "כֵּן, אִם נַקְפִּיד עַל הֶקְשֵׁר וְנִמָּנַע מִכְּתִיבָה מַאֲשִׁימָה.",
           "latin": "Ken, im nakpid al heksher ve-nimana mi-ktiva ma'ashima.",
           "fr": "Oui, si nous veillons au contexte et évitons une écriture accusatrice."
         },
         {
           "speaker": "אוֹצֶרֶת",
           "original": "אָז נַעֲרֹךְ סִיּוּר מֻדְרָךְ שֶׁמַּזְמִין אֶת הַקָּהָל לִשְׁאֹל שְׁאֵלוֹת.",
           "latin": "Az na'arokh siyur mudrakh she-mazmin et ha-kahal lish'ol she'elot.",
           "fr": "Nous organiserons une visite guidée qui invite le public à poser des questions."
         }
       ],
       "grammar": [
         {
           "title": "מִבְּלִי לְ + infinitif",
           "example": "מִבְּלִי לְהַפְּכוֹ",
           "explanation": "Exprime « sans faire… »."
         },
         {
           "title": "מִקְבָּץ שֶׁל",
           "example": "מִקְבָּץ שֶׁל עֵדוּיוֹת",
           "explanation": "Construction signifiant « un ensemble de… »."
         },
         {
           "title": "זוֹ אֶת זוֹ",
           "example": "סוֹתְרוֹת זוֹ אֶת זוֹ",
           "explanation": "Construction réciproque : « l’une l’autre »."
         },
         {
           "title": "אֵינָם",
           "example": "הַחֲסָרִים אֵינָם פְּרָט",
           "explanation": "Négation soutenue au présent, masculin pluriel."
         },
         {
           "title": "לְגוּפוֹ",
           "example": "לְגוּפוֹ",
           "explanation": "Signifie « individuellement / en soi » selon le contexte."
         }
       ],
       "vocabulary": [
         {
           "term": "זִכָּרוֹן",
           "latin": "zikaron",
           "meaning": "mémoire",
           "kind": "vocabulaire"
         },
         {
           "term": "עֵדוּת",
           "latin": "edut",
           "meaning": "témoignage",
           "kind": "vocabulaire"
         },
         {
           "term": "מְתוּעָד",
           "latin": "metu'ad",
           "meaning": "documenté",
           "kind": "vocabulaire"
         },
         {
           "term": "אַרְכִיוֹן",
           "latin": "arkhiyon",
           "meaning": "archives",
           "kind": "vocabulaire"
         },
         {
           "term": "חֶסֶר",
           "latin": "ḥeser",
           "meaning": "lacune",
           "kind": "vocabulaire"
         },
         {
           "term": "מַחְלוֹקֶת",
           "latin": "maḥloket",
           "meaning": "controverse",
           "kind": "vocabulaire"
         },
         {
           "term": "הֶקְשֵׁר",
           "latin": "heksher",
           "meaning": "contexte",
           "kind": "vocabulaire"
         },
         {
           "term": "לְהַכְרִיעַ",
           "latin": "le-hakhri'a",
           "meaning": "départager",
           "kind": "vocabulaire"
         },
         {
           "term": "מְאַשֵּׁם",
           "latin": "me'ashem",
           "meaning": "accusateur",
           "kind": "vocabulaire"
         },
         {
           "term": "קָהָל",
           "latin": "kahal",
           "meaning": "public",
           "kind": "vocabulaire"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « mémoire » ?",
           "options": [
             "זִכָּרוֹן",
             "עֵדוּת",
             "מְתוּעָד"
           ],
           "accepted": [
             "זִכָּרוֹן"
           ],
           "explanation": "זִכָּרוֹן signifie « mémoire »."
         },
         {
           "type": "text",
           "question": "Traduisez : « témoignage ». ",
           "prompt": "Écrivez le terme en hébreu.",
           "accepted": [
             "עֵדוּת"
           ],
           "solution": "עֵדוּת",
           "explanation": "עֵדוּת signifie « témoignage »."
         },
         {
           "type": "choice",
           "question": "Quelle construction exprime exprime « sans faire… ».",
           "options": [
             "מִבְּלִי לְ + infinitif",
             "מִקְבָּץ שֶׁל",
             "La négation au passé"
           ],
           "accepted": [
             "מִבְּלִי לְ + infinitif"
           ],
           "explanation": "Exprime « sans faire… »."
         },
         {
           "type": "text",
           "question": "Recopiez la structure hébraïque étudiée.",
           "prompt": "מִבְּלִי לְהַפְּכוֹ",
           "accepted": [
             "מִבְּלִי לְהַפְּכוֹ"
           ],
           "solution": "מִבְּלִי לְהַפְּכוֹ",
           "explanation": "Cette structure apparaît dans le dialogue et permet de formuler cette relation."
         }
       ]
     },
     "4": {
       "title": "Négocier un accord",
       "setting": "Une acheteuse négocie un contrat avec un fournisseur.",
       "dialogue": [
         {
           "speaker": "נְצִיג הַסַּפָּק",
           "original": "הַהַצָּעָה הַנּוֹכְחִית אֵינָהּ מְשַׁקֶּפֶת אֶת עֲלוּת הַיְּצוּר הָאֲמִתִּית.",
           "latin": "Ha-hatsa'a ha-nokhkhit eina meshakefet et alut ha-yitsur ha-amitit.",
           "fr": "L’offre actuelle ne reflète pas le coût réel de production."
         },
         {
           "speaker": "מְנַהֶלֶת הָרֶכֶשׁ",
           "original": "מִצַּדֵּנוּ, הַמְּחִיר חַיָּב לִכְלוֹל גַּם אֶת עֲלוּת הַהוֹבָלָה.",
           "latin": "Mi-tsadenu, ha-meḥir ḥayav likhlol gam et alut ha-hovala.",
           "fr": "De notre côté, le prix doit aussi inclure les frais de transport."
         },
         {
           "speaker": "נְצִיג הַסַּפָּק",
           "original": "אִם תַּאֲרִיכוּ אֶת תְּקוּפַת הַהֶסְכֵּם, אוּכַל לָבוֹא לִקְרַאתְכֶם.",
           "latin": "Im ta'arikhu et tkufat ha-heskem, ukhal lavo likratkhem.",
           "fr": "Si vous prolongez la durée du contrat, je pourrai faire un geste."
         },
         {
           "speaker": "מְנַהֶלֶת הָרֶכֶשׁ",
           "original": "אֵין לָנוּ אֶפְשָׁרוּת לְהִתְחַיֵּב לְאַרְבַּע שָׁנִים בְּלִי סְעִיף יְצִיאָה.",
           "latin": "Ein lanu efsharut le-hitḥayev le-arba shanim bli se'if yetzia.",
           "fr": "Nous ne pouvons pas nous engager pour quatre ans sans clause de sortie."
         },
         {
           "speaker": "נְצִיג הַסַּפָּק",
           "original": "אֶפְשָׁר לְהַכְנִיס סְעִיף כָּזֶה, בִּתְנַאי שֶׁתִּמְסְרוּ הוֹדָעָה מֻקְדֶּמֶת.",
           "latin": "Efshar le-hakhnis se'if kaze, bi-tnai she-timseru hoda'a mukdemet.",
           "fr": "On peut inclure une telle clause, à condition que vous donniez un préavis."
         },
         {
           "speaker": "מְנַהֶלֶת הָרֶכֶשׁ",
           "original": "זֶה מְקֻבָּל, אֲבָל אֲנִי מְבַקֶּשֶׁת לְהַגְבִּיל אֶת עֲלִיַּת הַמְּחִיר הַשְּׁנָתִית.",
           "latin": "Ze mekubal, aval ani mevakeshet le-hagbil et aliyat ha-meḥir ha-shnatit.",
           "fr": "C’est acceptable, mais je demande de plafonner l’augmentation annuelle."
         },
         {
           "speaker": "נְצִיג הַסַּפָּק",
           "original": "נִקְבַּע שֶׁהָעֲלִיָּה לֹא תַּעֲלֶה עַל שְׁנֵי אָחוּזִים.",
           "latin": "Nikba she-ha-aliya lo ta'ale al shnei aḥuzim.",
           "fr": "Convenons que l’augmentation ne dépassera pas deux pour cent."
         },
         {
           "speaker": "מְנַהֶלֶת הָרֶכֶשׁ",
           "original": "וּבְמִקְרֶה שֶׁהָאֲסְפָּקָה מִתְעַכֶּבֶת, מָה יִהְיֶה הַפִּיצּוּי?",
           "latin": "U-ve-mikre she-ha-aspaka mit'akevet, ma yihye ha-pitsui?",
           "fr": "Et si la livraison est retardée, quelle sera la compensation ?"
         },
         {
           "speaker": "נְצִיג הַסַּפָּק",
           "original": "נַסְכִּים לְהַפְחִית אֶת הַתַּשְׁלוּם בְּהֶתְאֵם לְמֶשֶׁךְ הָעִכּוּב.",
           "latin": "Naskim le-hafḥit et ha-tashlum be-hetem le-meshekh ha-ikuv.",
           "fr": "Nous accepterons de réduire le paiement proportionnellement à la durée du retard."
         },
         {
           "speaker": "מְנַהֶלֶת הָרֶכֶשׁ",
           "original": "אִם נְעַגֵּן אֶת כָּל הַסְּעִיפִים בִּכְתָב, נוּכַל לְהִתְקַדֵּם.",
           "latin": "Im ne'agen et kol ha-se'ifim bikhtav, nukhal le-hitkadem.",
           "fr": "Si nous consignons toutes les clauses par écrit, nous pourrons avancer."
         }
       ],
       "grammar": [
         {
           "title": "אֵינָהּ",
           "example": "הַהַצָּעָה אֵינָהּ מְשַׁקֶּפֶת",
           "explanation": "Négation soutenue au présent, féminin singulier."
         },
         {
           "title": "בִּתְנַאי שֶׁ",
           "example": "בִּתְנַאי שֶׁתִּמְסְרוּ",
           "explanation": "« À condition que », généralement suivi du futur."
         },
         {
           "title": "לִכְלוֹל",
           "example": "חַיָּב לִכְלוֹל",
           "explanation": "Infinitif : « inclure »."
         },
         {
           "title": "בְּהֶתְאֵם לְ",
           "example": "בְּהֶתְאֵם לְמֶשֶׁךְ",
           "explanation": "Locution : « conformément à / proportionnellement à »."
         },
         {
           "title": "אִם… נוּכַל…",
           "example": "אִם נְעַגֵּן… נוּכַל…",
           "explanation": "Condition et conséquence au futur."
         }
       ],
       "vocabulary": [
         {
           "term": "סַפָּק",
           "latin": "sapak",
           "meaning": "fournisseur",
           "kind": "vocabulaire"
         },
         {
           "term": "רֶכֶשׁ",
           "latin": "rekhesh",
           "meaning": "approvisionnement",
           "kind": "vocabulaire"
         },
         {
           "term": "הֶסְכֵּם",
           "latin": "heskem",
           "meaning": "contrat",
           "kind": "vocabulaire"
         },
         {
           "term": "סְעִיף",
           "latin": "se'if",
           "meaning": "clause",
           "kind": "vocabulaire"
         },
         {
           "term": "תְּקוּפָה",
           "latin": "tkufa",
           "meaning": "période",
           "kind": "vocabulaire"
         },
         {
           "term": "הוֹדָעָה מֻקְדֶּמֶת",
           "latin": "hoda'a mukdemet",
           "meaning": "préavis",
           "kind": "vocabulaire"
         },
         {
           "term": "תִּקְרָה",
           "latin": "tikra",
           "meaning": "plafond",
           "kind": "vocabulaire"
         },
         {
           "term": "עִכּוּב",
           "latin": "ikuv",
           "meaning": "retard",
           "kind": "vocabulaire"
         },
         {
           "term": "פִּיצּוּי",
           "latin": "pitsui",
           "meaning": "compensation",
           "kind": "vocabulaire"
         },
         {
           "term": "לְעַגֵּן",
           "latin": "le'agen",
           "meaning": "formaliser",
           "kind": "vocabulaire"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « fournisseur » ?",
           "options": [
             "סַפָּק",
             "רֶכֶשׁ",
             "הֶסְכֵּם"
           ],
           "accepted": [
             "סַפָּק"
           ],
           "explanation": "סַפָּק signifie « fournisseur »."
         },
         {
           "type": "text",
           "question": "Traduisez : « approvisionnement ». ",
           "prompt": "Écrivez le terme en hébreu.",
           "accepted": [
             "רֶכֶשׁ"
           ],
           "solution": "רֶכֶשׁ",
           "explanation": "רֶכֶשׁ signifie « approvisionnement »."
         },
         {
           "type": "choice",
           "question": "Quelle construction exprime négation soutenue au présent, féminin singulier.",
           "options": [
             "אֵינָהּ",
             "בִּתְנַאי שֶׁ",
             "La négation au passé"
           ],
           "accepted": [
             "אֵינָהּ"
           ],
           "explanation": "Négation soutenue au présent, féminin singulier."
         },
         {
           "type": "text",
           "question": "Recopiez la structure hébraïque étudiée.",
           "prompt": "הַהַצָּעָה אֵינָהּ מְשַׁקֶּפֶת",
           "accepted": [
             "הַהַצָּעָה אֵינָהּ מְשַׁקֶּפֶת"
           ],
           "solution": "הַהַצָּעָה אֵינָהּ מְשַׁקֶּפֶת",
           "explanation": "Cette structure apparaît dans le dialogue et permet de formuler cette relation."
         }
       ]
     },
     "5": {
       "title": "La ville participative",
       "setting": "Une sociologue présente les résultats d’une consultation citoyenne.",
       "dialogue": [
         {
           "speaker": "חוֹקֶרֶת",
           "original": "הַמֶּמְצָאִים מַרְאִים שֶׁהַתּוֹשָׁבִים מַעֲדִיפִים מֶרְחָבִים צִיבּוּרִיִּים נְגִישִׁים.",
           "latin": "Ha-mimtsa'im mar'im she-ha-toshavim ma'adifim merḥavim tsiburiyim negishim.",
           "fr": "Les résultats montrent que les habitants préfèrent des espaces publics accessibles."
         },
         {
           "speaker": "רֹאשׁ הָעִיר",
           "original": "הַאִם הַדָּרִישָׁה לְעוֹד גִּנּוֹת חֲזָקָה יוֹתֵר מֵהַדָּרִישָׁה לְעוֹד חֲנָיוֹת?",
           "latin": "Ha-im ha-drisha le-od ginot ḥazaka yoter me-ha-drisha le-od ḥanayot?",
           "fr": "La demande de nouveaux jardins est-elle plus forte que celle de nouvelles places de stationnement ?"
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "בְּשְׁכוּנוֹת הַצְּעִירוֹת כֵּן, אֲבָל בְּמֶרְכַּז הָעִיר הַתְּמוּנָה מְעֹרֶבֶת.",
           "latin": "Be-shkhunot ha-tse'irot ken, aval be-merkaz ha-ir ha-tmuna me'orevet.",
           "fr": "Dans les quartiers récents, oui, mais dans le centre-ville, la situation est plus contrastée."
         },
         {
           "speaker": "רֹאשׁ הָעִיר",
           "original": "אֵיךְ נוּכַל לְהַבְטִיחַ שֶׁגַּם קוֹלוֹת מִקְּבוּצוֹת מִיעוּט יִשָּׁמְעוּ?",
           "latin": "Eikh nukhal le-havtiaḥ she-gam kolot mi-kvutsot mi'ut yishame'u?",
           "fr": "Comment garantir que les voix des groupes minoritaires seront également entendues ?"
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "נְקַיֵּם מִפְגָּשִׁים בְּשָׂפוֹת שׁוֹנוֹת וְנַגִּיעַ גַּם לְמִי שֶׁאֵינוֹ מַגִּיעַ לְאֵסֵפוֹת.",
           "latin": "Nekayem mifgashim be-safot shonot ve-nagia gam le-mi she-eino magia le-esefot.",
           "fr": "Nous organiserons des rencontres dans différentes langues et irons vers ceux qui ne viennent pas aux réunions."
         },
         {
           "speaker": "רֹאשׁ הָעִיר",
           "original": "אֲנִי חוֹשֵׁשׁ שֶׁהַצִּיפִּיּוֹת יִהְיוּ גְּבוֹהוֹת מִדַּי.",
           "latin": "Ani khosesh she-ha-tsipiyot yihyu gevohot midai.",
           "fr": "Je crains que les attentes ne soient trop élevées."
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "עַל הָעִיר לְהַסְבִּיר מַה אֶפְשָׁרִי וּמַה יִדְרֹשׁ תַּקְצִיב נוֹסָף.",
           "latin": "Al ha-ir le-hasbir ma efshari u-ma yidrosh taktsiv nosaf.",
           "fr": "La municipalité doit expliquer ce qui est réalisable et ce qui nécessitera un budget supplémentaire."
         },
         {
           "speaker": "רֹאשׁ הָעִיר",
           "original": "הַאִם נְפַרְסֵם גַּם אֶת הַהַצָּעוֹת שֶׁלֹּא נִבְחֲרוּ?",
           "latin": "Ha-im nefarsem gam et ha-hatsa'ot she-lo nivḥaru?",
           "fr": "Publierons-nous également les propositions qui n’ont pas été retenues ?"
         },
         {
           "speaker": "חוֹקֶרֶת",
           "original": "כֵּן, כְּדֵי לְהַרְאוֹת אֵיךְ הִתְקַבְּלוּ הַהַחְלָטוֹת וְאֵילוּ שִׁיקּוּלִים הִשְׁפִּיעוּ עֲלֵיהֶן.",
           "latin": "Ken, kedei le-har'ot eikh hitkablu ha-haḥlatot ve-eilu shikulim hishpi'u aleihen.",
           "fr": "Oui, afin de montrer comment les décisions ont été prises et quels critères les ont influencées."
         },
         {
           "speaker": "רֹאשׁ הָעִיר",
           "original": "זֶה יַחֲזֵק אֶת אֱמוּן הַצִּיבּוּר, גַּם אִם לֹא כָּל אֶחָד יִהְיֶה מְרֻצֶּה.",
           "latin": "Ze yaḥazek et emun ha-tsibur, gam im lo kol eḥad yihye merutse.",
           "fr": "Cela renforcera la confiance du public, même si tout le monde ne sera pas satisfait."
         }
       ],
       "grammar": [
         {
           "title": "שֶׁ + proposition",
           "example": "שֶׁהַתּוֹשָׁבִים מַעֲדִיפִים",
           "explanation": "Introduit une proposition complétive."
         },
         {
           "title": "יוֹתֵר מִן",
           "example": "יוֹתֵר מֵהַדָּרִישָׁה",
           "explanation": "Construction du comparatif : « plus… que… »."
         },
         {
           "title": "מַה… וּמַה…",
           "example": "מַה אֶפְשָׁרִי וּמַה יִדְרֹשׁ",
           "explanation": "Structure parallèle : « ce qui… et ce qui… »."
         },
         {
           "title": "כְּדֵי לְהַרְאוֹת",
           "example": "כְּדֵי לְהַרְאוֹת",
           "explanation": "Exprime le but avec un infinitif."
         },
         {
           "title": "גַּם אִם",
           "example": "גַּם אִם לֹא כָּל אֶחָד",
           "explanation": "Marque la concession : « même si »."
         }
       ],
       "vocabulary": [
         {
           "term": "מִמְצָא",
           "latin": "mimtsa",
           "meaning": "résultat",
           "kind": "vocabulaire"
         },
         {
           "term": "מֶרְחָב צִיבּוּרִי",
           "latin": "merḥav tsiburi",
           "meaning": "espace public",
           "kind": "vocabulaire"
         },
         {
           "term": "נָגִישׁ",
           "latin": "nagish",
           "meaning": "accessible",
           "kind": "vocabulaire"
         },
         {
           "term": "דְּרִישָׁה",
           "latin": "drisha",
           "meaning": "demande",
           "kind": "vocabulaire"
         },
         {
           "term": "מְעֹרָב",
           "latin": "me'orev",
           "meaning": "contrasté",
           "kind": "vocabulaire"
         },
         {
           "term": "מִיעוּט",
           "latin": "mi'ut",
           "meaning": "minorité",
           "kind": "vocabulaire"
         },
         {
           "term": "צִיפִּיָּה",
           "latin": "tsipiya",
           "meaning": "attente",
           "kind": "vocabulaire"
         },
         {
           "term": "תַּקְצִיב",
           "latin": "taktsiv",
           "meaning": "budget",
           "kind": "vocabulaire"
         },
         {
           "term": "שִׁיקּוּל",
           "latin": "shikul",
           "meaning": "critère",
           "kind": "vocabulaire"
         },
         {
           "term": "אֱמוּן",
           "latin": "emun",
           "meaning": "confiance",
           "kind": "vocabulaire"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « résultat » ?",
           "options": [
             "מִמְצָא",
             "מֶרְחָב צִיבּוּרִי",
             "נָגִישׁ"
           ],
           "accepted": [
             "מִמְצָא"
           ],
           "explanation": "מִמְצָא signifie « résultat »."
         },
         {
           "type": "text",
           "question": "Traduisez : « espace public ». ",
           "prompt": "Écrivez le terme en hébreu.",
           "accepted": [
             "מֶרְחָב צִיבּוּרִי"
           ],
           "solution": "מֶרְחָב צִיבּוּרִי",
           "explanation": "מֶרְחָב צִיבּוּרִי signifie « espace public »."
         },
         {
           "type": "choice",
           "question": "Quelle construction exprime introduit une proposition complétive.",
           "options": [
             "שֶׁ + proposition",
             "יוֹתֵר מִן",
             "La négation au passé"
           ],
           "accepted": [
             "שֶׁ + proposition"
           ],
           "explanation": "Introduit une proposition complétive."
         },
         {
           "type": "text",
           "question": "Recopiez la structure hébraïque étudiée.",
           "prompt": "שֶׁהַתּוֹשָׁבִים מַעֲדִיפִים",
           "accepted": [
             "שֶׁהַתּוֹשָׁבִים מַעֲדִיפִים"
           ],
           "solution": "שֶׁהַתּוֹשָׁבִים מַעֲדִיפִים",
           "explanation": "Cette structure apparaît dans le dialogue et permet de formuler cette relation."
         }
       ]
     }
   }
  ,
   C2: {
  "1": {
    "title": "L’intelligence artificielle et la responsabilité humaine",
    "setting": "Un débat public à l’université de Tel-Aviv sur les limites éthiques de l’intelligence artificielle.",
    "dialogue": [
      {
        "speaker": "מַנְחָה",
        "original": "אֵיךְ נוּכַל לְהֵעָזֵר בַּבִּינָה הַמְּלָאכוּתִית מִבְּלִי לְוַתֵּר עַל אַחְרָיוּת אֱנוֹשִׁית?",
        "latin": "Mankhe. Eikh nukhal leha'azer ba-bina ha-melakhutit mi-bli levater al akhraiyut enoshit?",
        "fr": "Comment pouvons-nous tirer parti de l’intelligence artificielle sans renoncer à la responsabilité humaine ?"
      },
      {
        "speaker": "חוֹקֶרֶת",
        "original": "לְדַעְתִּי, הַשְּׁאֵלָה אֵינָהּ אִם לְהִשְׁתַּמֵּשׁ בָּהּ, אֶלָּא מִי נוֹשֵׂא בָּאַחְרָיוּת כְּשֶׁהִיא טוֹעָה.",
        "latin": "Khokeret. Le-da'ati, ha-she'ela eina im lehishtamesh ba, ela mi nose ba-akhraiyut kshe-hi to'a.",
        "fr": "À mon sens, la question n’est pas de savoir s’il faut l’utiliser, mais qui est responsable lorsqu’elle se trompe."
      },
      {
        "speaker": "מַנְחָה",
        "original": "יֵשׁ הַטּוֹעֲנִים שֶׁהָאַלְגוֹרִיתְם נוֹתֵן תּוֹצָאָה נֵיטְרָלִית. הַאִם הַהַנָּחָה הַזֹּאת מוּצְדֶקֶת?",
        "latin": "Mankhe. Yesh ha-to'anin she-ha-algoritm noten totsa'a neutralit. Ha-im ha-hanakha ha-zot mutsdeket?",
        "fr": "Certains soutiennent que l’algorithme produit un résultat neutre. Cette hypothèse est-elle justifiée ?"
      },
      {
        "speaker": "חוֹקֶרֶת",
        "original": "לֹא בְּהֶכְרֵחַ. הַמַּאֲגָרִים שֶׁעֲלֵיהֶם מְאַמְּנִים אֶת הַמּוֹדֵל מְשַׁקְּפִים לִפְעָמִים הֲטָיוֹת חֶבְרָתִיּוֹת קַיָּמוֹת.",
        "latin": "Khokeret. Lo be-hekhre'akh. Ha-ma'agarim she-aleihem me'amnim et ha-model meshakfim lif'amim hatayot khevratiyot kayamot.",
        "fr": "Pas nécessairement. Les bases de données sur lesquelles il est entraîné reflètent parfois des biais sociaux existants."
      },
      {
        "speaker": "מַנְחָה",
        "original": "אִם כֵּן, הַאִם שְׁקִיפוּת מְלֵאָה תִּפְתֹּר אֶת הַבְּעָיָה?",
        "latin": "Mankhe. Im ken, ha-im shkifut mele'a tif tor et ha-be'aya?",
        "fr": "Dans ce cas, une transparence totale résoudrait-elle le problème ?"
      },
      {
        "speaker": "חוֹקֶרֶת",
        "original": "הִיא תְּנַאי הֶכְרֵחִי, אַךְ לֹא מַסְפִּיק. צָרִיךְ גַּם לְאַפְשֵׁר בְּדִיקָה חִיצוֹנִית וְעִרְעוּר עַל הַחְלָטוֹת.",
        "latin": "Khokeret. Hi tnai hekhre'akhi, akh lo maspik. Tsarikh gam le'af sher bedika khitsonit ve-ir'ur al hakhlatot.",
        "fr": "Elle est indispensable, mais insuffisante. Il faut aussi permettre un audit externe et la contestation des décisions."
      },
      {
        "speaker": "מַנְחָה",
        "original": "מִי צָרִיךְ לְהַחְלִיט אֵילוּ שִׁמּוּשִׁים יֵאָסְרוּ?",
        "latin": "Mankhe. Mi tsarikh lehakhlit eilu shimushim ye'asru?",
        "fr": "Qui devrait décider quels usages seront interdits ?"
      },
      {
        "speaker": "חוֹקֶרֶת",
        "original": "הַמְּחֹקֵקִים, בְּהִתְיַעֲצוּת עִם מַדְּעָנִים וְעִם הַצִּיבּוּר; לֹא הַחֲבָרוֹת בִּלְבַד.",
        "latin": "Khokeret. Ha-mekhokekim, be-hitya'atsut im mad'anim ve-im ha-tsibur; lo ha-khevarot bilvad.",
        "fr": "Les législateurs, en concertation avec les scientifiques et le public, et non les seules entreprises."
      },
      {
        "speaker": "מַנְחָה",
        "original": "וּמָה בִּדְבַר הַמִּשְׁתַּמְּשִׁים? הַאִם הֵם מוּדָעִים דַּיָּם לְהַעֲרִיךְ אֶת הַסִּיכּוּנִים?",
        "latin": "Mankhe. U-ma bidvar ha-mishtamshim? Ha-im hem muda'im dayam leha'arikh et ha-sikunim?",
        "fr": "Et les utilisateurs ? Sont-ils suffisamment informés pour évaluer les risques ?"
      },
      {
        "speaker": "חוֹקֶרֶת",
        "original": "לֹא תָּמִיד. מִשּׁוּם כָּךְ חִנּוּךְ לְאוֹרְיָנוּת דִּיגִיטָלִית חַיָּב לְהִהְיוֹת חֵלֶק מִן הַפִּתְרוֹן.",
        "latin": "Khokeret. Lo tamid. Mishum kakh khinukh le-or yanut digitalit khayav lihyot khelek min ha-pitron.",
        "fr": "Pas toujours. C’est pourquoi l’éducation à la littératie numérique doit faire partie de la solution."
      }
    ],
    "grammar": [
      {
        "title": "La question indirecte avec אֵיךְ / מִי",
        "example": "מִי נוֹשֵׂא בָּאַחְרָיוּת?",
        "explanation": "Les mots interrogatifs conservent leur fonction dans une proposition intégrée ; ils ne déclenchent pas d’inversion du sujet."
      },
      {
        "title": "La construction מִבְּלִי + infinitif",
        "example": "מִבְּלִי לְוַתֵּר",
        "explanation": "מִבְּלִי signifie « sans » et est suivi de לְ + infinitif pour exprimer une action non accomplie."
      },
      {
        "title": "La concession avec אַךְ",
        "example": "תְּנַאי הֶכְרֵחִי, אַךְ לֹא מַסְפִּיק",
        "explanation": "אַךְ introduit une opposition soutenue, plus formelle que אֲבָל."
      },
      {
        "title": "La forme active au pi'el pour décrire l’entraînement",
        "example": "מְאַמְּנִים אֶת הַמּוֹדֵל",
        "explanation": "מְאַמְּנִים est ici un verbe actif au pi'el : le sujet implicite (« ils ») entraîne le modèle, introduit par אֶת."
      },
      {
        "title": "L’obligation impersonnelle avec צָרִיךְ",
        "example": "צָרִיךְ גַּם לְאַפְשֵׁר",
        "explanation": "צָרִיךְ + infinitif formule une nécessité générale ; l’accord varie selon le sujet explicite."
      }
    ],
    "vocabulary": [
      {
        "term": "אַחְרָיוּת",
        "latin": "akhraiyut",
        "meaning": "responsabilité",
        "kind": "nom féminin"
      },
      {
        "term": "הֲטָיָה",
        "latin": "hataya",
        "meaning": "biais",
        "kind": "nom féminin"
      },
      {
        "term": "מַאֲגָר",
        "latin": "ma'agar",
        "meaning": "base de données, collection",
        "kind": "nom masculin"
      },
      {
        "term": "שְׁקִיפוּת",
        "latin": "shkifut",
        "meaning": "transparence",
        "kind": "nom féminin"
      },
      {
        "term": "עִרְעוּר",
        "latin": "ir'ur",
        "meaning": "contestation, appel",
        "kind": "nom masculin"
      },
      {
        "term": "מְחֹקֵק",
        "latin": "mekhokek",
        "meaning": "législateur",
        "kind": "nom masculin"
      },
      {
        "term": "הִתְיַעֲצוּת",
        "latin": "hitya'atsut",
        "meaning": "concertation",
        "kind": "nom féminin"
      },
      {
        "term": "סִיכּוּן",
        "latin": "sikun",
        "meaning": "risque",
        "kind": "nom masculin"
      },
      {
        "term": "אוֹרְיָנוּת",
        "latin": "oryanut",
        "meaning": "littératie, maîtrise de l’information",
        "kind": "nom féminin"
      },
      {
        "term": "לְהַעֲרִיךְ",
        "latin": "leha'arikh",
        "meaning": "évaluer",
        "kind": "verbe"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quel terme signifie « biais » ?",
        "options": [
          "אַחְרָיוּת",
          "הֲטָיָה",
          "שְׁקִיפוּת"
        ],
        "accepted": [
          "הֲטָיָה"
        ],
        "solution": "הֲטָיָה",
        "explanation": "הֲטָיָה désigne un biais."
      },
      {
        "type": "text",
        "question": "Complétez « sans renoncer » : מִבְּלִי ___",
        "prompt": "לְוַתֵּר",
        "accepted": [
          "לְוַתֵּר"
        ],
        "solution": "לְוַתֵּר",
        "explanation": "מִבְּלִי לְוַתֵּר = sans renoncer."
      },
      {
        "type": "text",
        "question": "Quel mot signifie « responsabilité » ?",
        "prompt": "אַחְרָיוּת",
        "accepted": [
          "אַחְרָיוּת"
        ],
        "solution": "אַחְרָיוּת",
        "explanation": "אַחְרָיוּת signifie responsabilité."
      },
      {
        "type": "choice",
        "question": "Quelle conjonction soutenue marque l’opposition ?",
        "options": [
          "כִּי",
          "אַךְ",
          "לְמַעַן"
        ],
        "accepted": [
          "אַךְ"
        ],
        "solution": "אַךְ",
        "explanation": "אַךְ introduit une opposition."
      }
    ]
  },
  "2": {
    "title": "La ville face à la crise climatique",
    "setting": "Une réunion citoyenne à Haïfa sur l’adaptation des quartiers aux vagues de chaleur.",
    "dialogue": [
      {
        "speaker": "תּוֹשֶׁבֶת",
        "original": "הַקַּיִץ נַעֲשֶׂה חַם יוֹתֵר מִשָּׁנָה לְשָׁנָה, וּבַשְּׁכוּנוֹת הַצְּפוּפוֹת כִּמְעַט אִי־אֶפְשָׁר לִנְשֹׁם.",
        "latin": "Toshevet. Ha-kayits na'ase kham yoter mi-shana le-shana, u-va-shekhunot ha-tsefufot kim'at i-efshar linshom.",
        "fr": "L’été devient plus chaud d’année en année et, dans les quartiers denses, il devient presque impossible de respirer."
      },
      {
        "speaker": "מְתַכְנֵן",
        "original": "הַמִּשְׁקָעִים הַמְּמוּצָעִים לֹא מְסַפְּרִים אֶת כָּל הַסִּיפּוּר; צָרִיךְ לִבְדֹּק גַּם אֶת עֹצֶם גַּלֵּי הַחֹם.",
        "latin": "Metakhnen. Ha-mishka'im ha-memutsa'im lo mesaprim et kol ha-sipur; tsarikh livdok gam et otsem galei ha-khom.",
        "fr": "Les précipitations moyennes ne racontent pas toute l’histoire ; il faut aussi mesurer l’intensité des vagues de chaleur."
      },
      {
        "speaker": "תּוֹשֶׁבֶת",
        "original": "אֲנִי מַעֲדִיפָה פִּתְרוֹנוֹת שֶׁמְּשַׁפְּרִים אֶת הַיּוֹם־יוֹם, לֹא רַק תּוֹכְנִיּוֹת עֲנָק שֶׁנִּשְׁאָרוֹת עַל הַנְּיָר.",
        "latin": "Toshevet. Ani ma'adifa pitronot she-meshaprim et ha-yom-yom, lo rak tokhniyot anak she-nish'arot al ha-niyar.",
        "fr": "Je préfère des solutions qui améliorent le quotidien, pas seulement de vastes plans qui restent sur le papier."
      },
      {
        "speaker": "מְתַכְנֵן",
        "original": "לָכֵן אָנוּ מְמַפִּים אֶת הָאִזּוֹרִים הַחַמִּים בְּיוֹתֵר וּמְתַעֲדְפִים שְׁתִילַת עֵצִים בָּהֶם.",
        "latin": "Metakhnen. Lakhen anu memapim et ha-ezorim ha-khamim be-yoter u-meta'adfim shtilat etsim bahem.",
        "fr": "Nous cartographions donc les zones les plus chaudes et y donnons la priorité à la plantation d’arbres."
      },
      {
        "speaker": "תּוֹשֶׁבֶת",
        "original": "אֲבָל עֵצִים צְעִירִים לֹא יִתְּנוּ צֵל מִיָּד. מָה נַעֲשֶׂה בְּשָׁנִים הַקְּרוֹבוֹת?",
        "latin": "Toshevet. Aval etsim tse'irim lo yitnu tsel miyad. Ma na'ase be-shanim ha-krovot?",
        "fr": "Mais les jeunes arbres ne donneront pas d’ombre immédiatement. Que ferons-nous dans les prochaines années ?"
      },
      {
        "speaker": "מְתַכְנֵן",
        "original": "נִצְטָרֵךְ לְסַפֵּק צֵל לַמִּדְרָכוֹת, לִפְתֹּחַ מֶרְכְּזֵי קֵרוּר וּלְהַתְאִים אֶת שְׁעוֹת הַפְּעִילוּת.",
        "latin": "Metakhnen. Nits'tarekh lesapek tsel la-midrakhot, liftoakh merkazei kirur u-lehat'im et sha'ot ha-pe'ilut.",
        "fr": "Nous devrons ombrager les trottoirs, ouvrir des centres de rafraîchissement et adapter les horaires d’activité."
      },
      {
        "speaker": "תּוֹשֶׁבֶת",
        "original": "כְּדֵי שֶׁהַמֶּרְכָּזִים יִהְיוּ נְגִישִׁים, הֵם חַיָּבִים לִהְיוֹת קְרוֹבִים לַתַּחְבּוּרָה הַצִּיבּוּרִית.",
        "latin": "Toshevet. Kedei she-ha-merkazim yihyu negishim, hem khayavim lihyot krovim la-takhbura ha-tsiburit.",
        "fr": "Pour que les centres soient accessibles, ils doivent être proches des transports publics."
      },
      {
        "speaker": "מְתַכְנֵן",
        "original": "נָכוֹן. וְעַל אַף הַמַּגְבָּלוֹת הַתַּקְצִיבִיּוֹת, נַצְטִרֵךְ לְהַתְחִיל בַּמְּקוֹמוֹת הַפְּגִיעִים בְּיוֹתֵר.",
        "latin": "Metakhnen. Nakhon. Ve-al af ha-magbalot ha-taktsiviyot, nats'tarekh lehathil ba-mekomot ha-pegi'im be-yoter.",
        "fr": "Exactement. Malgré les contraintes budgétaires, nous devrons commencer par les endroits les plus vulnérables."
      },
      {
        "speaker": "תּוֹשֶׁבֶת",
        "original": "אֵיךְ נוּכַל לְוַדֵּא שֶׁהַתּוֹשָׁבִים יִהְיוּ שֻׁתָּפִים בַּהַחְלָטוֹת וְלֹא רַק מְקַבְּלֵי הַשֵּׁרוּת?",
        "latin": "Toshevet. Eikh nukhal levade she-ha-toshavim yihyu shutafim ba-hakhlatot ve-lo rak mekablei ha-sherut?",
        "fr": "Comment garantir que les habitants participent aux décisions et ne soient pas seulement bénéficiaires du service ?"
      },
      {
        "speaker": "מְתַכְנֵן",
        "original": "נְקַיֵּם מִפְגָּשִׁים בְּכָל שְׁכוּנָה וְנִפְרְסֵם אֶת הַנִּימוּקִים לְכָל הַחְלָטָה.",
        "latin": "Metakhnen. Nekayem mifgashim be-khol shekhuna ve-nifrasem et ha-nimukim le-khol hakhlata.",
        "fr": "Nous organiserons des réunions dans chaque quartier et publierons les motifs de chaque décision."
      }
    ],
    "grammar": [
      {
        "title": "Le comparatif progressif avec יוֹתֵר מִ־",
        "example": "חַם יוֹתֵר מִשָּׁנָה לְשָׁנָה",
        "explanation": "יוֹתֵר suivi de מִ־ permet une comparaison ; la répétition temporelle signifie « de plus en plus / d’année en année »."
      },
      {
        "title": "La proposition relative avec שֶׁ־",
        "example": "פִּתְרוֹנוֹת שֶׁמְּשַׁפְּרִים",
        "explanation": "שֶׁ־ introduit une relative. Le verbe s’accorde avec l’antécédent."
      },
      {
        "title": "L’infinitif de but avec כְּדֵי שֶׁ־",
        "example": "כְּדֵי שֶׁהַמֶּרְכָּזִים יִהְיוּ נְגִישִׁים",
        "explanation": "Quand le sujet de la subordonnée est exprimé, כְּדֵי שֶׁ־ est suivi d’un verbe conjugué."
      },
      {
        "title": "La concession avec עַל אַף",
        "example": "עַל אַף הַמַּגְבָּלוֹת",
        "explanation": "עַל אַף + nom signifie « malgré ». La forme plus longue עַל אַף שֶׁ־ introduit une proposition."
      },
      {
        "title": "Le futur à la première personne du pluriel",
        "example": "נַצְטָרֵךְ / נְקַיֵּם",
        "explanation": "Le futur en נ־ marque ici « nous » ; il sert à annoncer un engagement collectif."
      }
    ],
    "vocabulary": [
      {
        "term": "גַּל חֹם",
        "latin": "gal khom",
        "meaning": "vague de chaleur",
        "kind": "expression"
      },
      {
        "term": "צָפוּף",
        "latin": "tsafuf",
        "meaning": "dense, surpeuplé",
        "kind": "adjectif"
      },
      {
        "term": "מִדְרָכָה",
        "latin": "midrakha",
        "meaning": "trottoir",
        "kind": "nom féminin"
      },
      {
        "term": "הַצְלָלָה",
        "latin": "hatslala",
        "meaning": "ombrage",
        "kind": "nom féminin"
      },
      {
        "term": "מֶרְכָּז קֵרוּר",
        "latin": "merkaz kirur",
        "meaning": "centre de rafraîchissement",
        "kind": "expression"
      },
      {
        "term": "נָגִישׁ",
        "latin": "nagish",
        "meaning": "accessible",
        "kind": "adjectif"
      },
      {
        "term": "מַגְבָּלָה",
        "latin": "magbala",
        "meaning": "contrainte, limite",
        "kind": "nom féminin"
      },
      {
        "term": "פָּגִיעַ",
        "latin": "pagia",
        "meaning": "vulnérable",
        "kind": "adjectif"
      },
      {
        "term": "שֻׁתָּף",
        "latin": "shutaf",
        "meaning": "partenaire, associé",
        "kind": "nom masculin"
      },
      {
        "term": "נִימוּק",
        "latin": "nimuk",
        "meaning": "motif, justification",
        "kind": "nom masculin"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Que signifie פָּגִיעַ ?",
        "options": [
          "dense",
          "vulnérable",
          "accessible"
        ],
        "accepted": [
          "vulnérable"
        ],
        "solution": "vulnérable",
        "explanation": "פָּגִיעַ signifie vulnérable."
      },
      {
        "type": "text",
        "question": "Complétez : « malgré les contraintes » : עַל אַף הַ___",
        "prompt": "מַגְבָּלוֹת",
        "accepted": [
          "מַגְבָּלוֹת"
        ],
        "solution": "מַגְבָּלוֹת",
        "explanation": "מַגְבָּלוֹת signifie contraintes."
      },
      {
        "type": "text",
        "question": "Quel terme désigne un trottoir ?",
        "prompt": "מִדְרָכָה",
        "accepted": [
          "מִדְרָכָה"
        ],
        "solution": "מִדְרָכָה",
        "explanation": "מִדְרָכָה signifie trottoir."
      },
      {
        "type": "choice",
        "question": "Quelle structure introduit ici le but ?",
        "options": [
          "עַל אַף",
          "כְּדֵי שֶׁ־",
          "יוֹתֵר מִ־"
        ],
        "accepted": [
          "כְּדֵי שֶׁ־"
        ],
        "solution": "כְּדֵי שֶׁ־",
        "explanation": "כְּדֵי שֶׁ־ introduit le but."
      }
    ]
  },
  "3": {
    "title": "Témoignages oraux et méthode historique",
    "setting": "Une historienne et un journaliste discutent d’un projet d’archives orales à Jérusalem.",
    "dialogue": [
      {
        "speaker": "עִתּוֹנַאי",
        "original": "הַאִם עֵדוּת אִישִׁית יְכוֹלָה לְהִיחָשֵׁב מָקוֹר הִיסְטוֹרִי מְהֵימָן?",
        "latin": "Itonai. Ha-im edut ishit yekhola le-hikhashev makor histor'i meheyman?",
        "fr": "Un témoignage personnel peut-il être considéré comme une source historique fiable ?"
      },
      {
        "speaker": "הִיסְטוֹרְיוֹנִית",
        "original": "הוּא חָשׁוּב מְאוֹד, אֲבָל אֵין לְקַבֵּל אוֹתוֹ כְּפָשׁוּטוֹ. הַזִּכָּרוֹן בּוֹרֵר וּמְעַצֵּב אֶת הֶעָבָר.",
        "latin": "Historiyonit. Hu khashuv me'od, aval ein lekabel oto ke-feshuto. Ha-zikaron borer u-me'atsev et he-avar.",
        "fr": "Il est très important, mais il ne faut pas le prendre au pied de la lettre. La mémoire sélectionne et façonne le passé."
      },
      {
        "speaker": "עִתּוֹנַאי",
        "original": "כְּלוֹמַר, גַּם מִי שֶׁמְּדַבֵּר בְּכֵנוּת עָשׂוּי לִטְעוֹת?",
        "latin": "Itonai. Klomar, gam mi she-medaber be-khenut asui lit'ot?",
        "fr": "Autrement dit, même une personne qui parle sincèrement peut se tromper ?"
      },
      {
        "speaker": "הִיסְטוֹרְיוֹנִית",
        "original": "בְּוַדַּאי. חוֹלֵף זְמַן רַב, וְהַפְּרָטִים מִתְעַרְבְּבִים עִם פֵּרוּשִׁים שֶׁנּוֹלְדוּ לְאַחַר מַעֲשֶׂה.",
        "latin": "Historiyonit. Be-vaday. Kholef zman rav, ve-ha-pratim mit'arvevim im perushim she-noldu le-akhar ma'ase.",
        "fr": "Bien sûr. Le temps passe, et les détails se mêlent aux interprétations apparues après les faits."
      },
      {
        "speaker": "עִתּוֹנַאי",
        "original": "אֵיךְ אֶפְשָׁר לְהַבְחִין בֵּין זִכָּרוֹן מְקוֹרִי לְבֵין עִצּוּב מְאֻחָר?",
        "latin": "Itonai. Eikh efshar lehavkhin bein zikaron mekori le-vein itsuv me'ukhar?",
        "fr": "Comment distinguer un souvenir initial d’une reconstruction ultérieure ?"
      },
      {
        "speaker": "הִיסְטוֹרְיוֹנִית",
        "original": "מַשְׁוִים בֵּין עֵדֻיּוֹת, בּוֹדְקִים מִסְמָכִים וּמְצַיְּנִים בְּמְפוֹרָשׁ אֶת מַה שֶּׁאֵינוֹ יָדוּעַ.",
        "latin": "Historiyonit. Mashvim bein eduyot, bodkim mismakhim u-metsaynim be-meforash et ma she-eino yadu'a.",
        "fr": "On compare les témoignages, on examine les documents et on indique explicitement ce qui demeure inconnu."
      },
      {
        "speaker": "עִתּוֹנַאי",
        "original": "הַאִם יֵשׁ סַכָּנָה שֶׁהַפְּרוֹיֶקְט יְחַזֵּק סִיפּוּר אֶחָד עַל חֶשְׁבּוֹן אֲחֵרִים?",
        "latin": "Itonai. Ha-im yesh sakana she-ha-proyekt yekh azek sipur ekhad al kheshbon akherim?",
        "fr": "Le projet risque-t-il de renforcer un récit au détriment des autres ?"
      },
      {
        "speaker": "הִיסְטוֹרְיוֹנִית",
        "original": "זֹאת אֶפְשָׁרוּת שֶׁאָנוּ חַיָּבִים לְהָבִיא בְּחֶשְׁבּוֹן. לָכֵן נְחַפֵּשׂ מִגְוָן קוֹלוֹת וְלֹא נִכְפֶּה מַסְגֶּרֶת אַחַת.",
        "latin": "Historiyonit. Zot efsharut she-anu khayavim lehavi be-kheshbon. Lakhen nekhapses migvan kolot ve-lo nikhpe masgeret akhat.",
        "fr": "C’est une possibilité que nous devons prendre en compte. Nous rechercherons donc une diversité de voix sans imposer un cadre unique."
      },
      {
        "speaker": "עִתּוֹנַאי",
        "original": "הַאִם תַּפְרִידוּ בֵּין הַדְּבָרִים שֶׁנֶּאֶמְרוּ לְבֵין הַפֵּרוּשׁ שֶׁל הַחוֹקְרִים?",
        "latin": "Itonai. Ha-im tafridu bein ha-devarim she-ne'emru le-vein ha-perush shel ha-khokrim?",
        "fr": "Séparerez-vous les propos rapportés de l’interprétation des chercheurs ?"
      },
      {
        "speaker": "הִיסְטוֹרְיוֹנִית",
        "original": "כֵּן. הַמַּטָּרָה אֵינָהּ לִיצֹר אֱמֶת אַחַת, אֶלָּא לְהַצִּיג מְקוֹרוֹת, סְתִירוֹת וּשְׁאֵלוֹת פְּתוּחוֹת.",
        "latin": "Historiyonit. Ken. Ha-matara eina litsor emet akhat, ela lehatsig mekorot, stir ot u-she'elot petukhot.",
        "fr": "Oui. Le but n’est pas de créer une vérité unique, mais de présenter les sources, les contradictions et les questions ouvertes."
      }
    ],
    "grammar": [
      {
        "title": "L’infinitif impersonnel avec אֵין לְ־",
        "example": "אֵין לְקַבֵּל אוֹתוֹ",
        "explanation": "אֵין לְ + infinitif exprime qu’il ne faut pas ou qu’il n’est pas permis de faire quelque chose."
      },
      {
        "title": "La tournure כְּפָשׁוּטוֹ",
        "example": "לְקַבֵּל אוֹתוֹ כְּפָשׁוּטוֹ",
        "explanation": "Littéralement « comme sa simplicité » ; l’expression signifie prendre quelque chose au pied de la lettre."
      },
      {
        "title": "Le participe comme vérité générale",
        "example": "הַזִּכָּרוֹן בּוֹרֵר וּמְעַצֵּב",
        "explanation": "Le présent hébreu exprime ici des processus généraux et non une action limitée au moment présent."
      },
      {
        "title": "La relative nominale avec שֶׁ־",
        "example": "אֶפְשָׁרוּת שֶׁאָנוּ חַיָּבִים",
        "explanation": "La relative précise le nom précédent ; le sujet de la relative est exprimé après שֶׁ־."
      },
      {
        "title": "L’opposition corrective אֵינָהּ... אֶלָּא",
        "example": "אֵינָהּ לִיצֹר אֱמֶת אַחַת, אֶלָּא לְהַצִּיג",
        "explanation": "Cette structure nie une interprétation et lui substitue une autre : « non pas…, mais… »."
      }
    ],
    "vocabulary": [
      {
        "term": "עֵדוּת",
        "latin": "edut",
        "meaning": "témoignage",
        "kind": "nom féminin"
      },
      {
        "term": "מְהֵימָן",
        "latin": "meheyman",
        "meaning": "fiable",
        "kind": "adjectif"
      },
      {
        "term": "זִכָּרוֹן",
        "latin": "zikaron",
        "meaning": "mémoire, souvenir",
        "kind": "nom masculin"
      },
      {
        "term": "לְעַצֵּב",
        "latin": "le'atsev",
        "meaning": "façonner",
        "kind": "verbe"
      },
      {
        "term": "פֵּרוּשׁ",
        "latin": "perush",
        "meaning": "interprétation",
        "kind": "nom masculin"
      },
      {
        "term": "לְהַבְחִין",
        "latin": "lehavkhin",
        "meaning": "distinguer",
        "kind": "verbe"
      },
      {
        "term": "מִסְמָךְ",
        "latin": "mismakh",
        "meaning": "document",
        "kind": "nom masculin"
      },
      {
        "term": "בְּמְפוֹרָשׁ",
        "latin": "be-meforash",
        "meaning": "explicitement",
        "kind": "adverbe"
      },
      {
        "term": "מִגְוָן",
        "latin": "migvan",
        "meaning": "diversité",
        "kind": "nom masculin"
      },
      {
        "term": "סְתִירָה",
        "latin": "stira",
        "meaning": "contradiction",
        "kind": "nom féminin"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quel mot signifie « témoignage » ?",
        "options": [
          "עֵדוּת",
          "מִגְוָן",
          "סְתִירָה"
        ],
        "accepted": [
          "עֵדוּת"
        ],
        "solution": "עֵדוּת",
        "explanation": "עֵדוּת signifie témoignage."
      },
      {
        "type": "text",
        "question": "Complétez la structure « non pas…, mais… » : אֵינָהּ…, ___",
        "prompt": "אֶלָּא",
        "accepted": [
          "אֶלָּא"
        ],
        "solution": "אֶלָּא",
        "explanation": "אֶלָּא introduit l’alternative corrective."
      },
      {
        "type": "text",
        "question": "Quel adverbe signifie « explicitement » ?",
        "prompt": "בְּמְפוֹרָשׁ",
        "accepted": [
          "בְּמְפוֹרָשׁ"
        ],
        "solution": "בְּמְפוֹרָשׁ",
        "explanation": "בְּמְפוֹרָשׁ signifie explicitement."
      },
      {
        "type": "choice",
        "question": "Quelle expression signifie « au pied de la lettre » ?",
        "options": [
          "כְּפָשׁוּטוֹ",
          "בְּמְפוֹרָשׁ",
          "לְאַחַר מַעֲשֶׂה"
        ],
        "accepted": [
          "כְּפָשׁוּטוֹ"
        ],
        "solution": "כְּפָשׁוּטוֹ",
        "explanation": "כְּפָשׁוּטוֹ signifie au pied de la lettre."
      }
    ]
  },
  "4": {
    "title": "La cohésion sociale et le débat démocratique",
    "setting": "Une table ronde radiophonique sur la polarisation du débat public en Israël.",
    "dialogue": [
      {
        "speaker": "מַנְחָה",
        "original": "הַשִּׂיחַ הַצִּיבּוּרִי נַעֲשָׂה מְקֻטָּב יוֹתֵר. מָה אֶפְשָׁר לַעֲשׂוֹת כְּדֵי לְהַחְזִיר אֵמוּן?",
        "latin": "Mankhe. Ha-siyakh ha-tsiburi na'ase mek utav yoter. Ma efshar la'asot kedei lehakhzir emun?",
        "fr": "Le débat public devient de plus en plus polarisé. Que peut-on faire pour rétablir la confiance ?"
      },
      {
        "speaker": "מַדְרִיכָה",
        "original": "רִאשִׁית, צָרִיךְ לְהַבְדִּיל בֵּין מַחְלֹקֶת עַל עוּבְדוֹת לְבֵין מַחְלֹקֶת עַל עֶרְכִּים.",
        "latin": "Madrikha. Rishit, tsarikh lehavdil bein makhloket al uvdot le-vein makhloket al erkhim.",
        "fr": "Tout d’abord, il faut distinguer un désaccord sur les faits d’un désaccord sur les valeurs."
      },
      {
        "speaker": "מַנְחָה",
        "original": "אֲבָל כְּשֶׁכָּל צַד מַטְרִים כַּוָּנוֹת זָדוֹנוֹת לַצַּד הָאַחֵר, הַהַקְשָׁבָה נַעֲשֵׂית כִּמְעַט בִּלְתִּי אֶפְשָׁרִית.",
        "latin": "Mankhe. Aval kshe-khol tsad matrim kavanot zedonot la-tsad ha-akher, ha-hakshava na'aset kim'at bilti efsharit.",
        "fr": "Mais lorsque chaque camp prête des intentions malveillantes à l’autre, l’écoute devient presque impossible."
      },
      {
        "speaker": "מַדְרִיכָה",
        "original": "לָכֵן עָלֵינוּ לִיצֹר מִסְגְּרוֹת שֶׁבָּהֶן אֶפְשָׁר לְהוֹדוֹת בְּחֶסְרוֹן יְדִיעָה מִבְּלִי לְהֵחָשֵׁב חַלָּשִׁים.",
        "latin": "Madrikha. Lakhen aleinu litsor misgerot she-ba-hen efshar lehodot be-khesron yedi'a mi-bli lehikhashev khalashim.",
        "fr": "Nous devons donc créer des cadres où l’on peut reconnaître son manque de connaissances sans être considéré comme faible."
      },
      {
        "speaker": "מַנְחָה",
        "original": "הַאִם זֶה מְחַיֵּב לְוַתֵּר עַל עֶמְדּוֹת עֶקְרוֹנִיּוֹת?",
        "latin": "Mankhe. Ha-im ze mekhayev levater al emdot ekroniyot?",
        "fr": "Cela oblige-t-il à renoncer à des positions de principe ?"
      },
      {
        "speaker": "מַדְרִיכָה",
        "original": "לֹא. הַמַּטָּרָה אֵינָהּ לְטַשְׁטֵשׁ הֶבְדֵּלִים, אֶלָּא לְנַהֵל אוֹתָם בְּלִי לִשְׁלוֹל אֶת לֵגִיטִימִיּוּת הַזּוּלָת.",
        "latin": "Madrikha. Lo. Ha-matara eina letashtesh hevdelim, ela lenahel otam bli lishlol et legitimiyut ha-zulat.",
        "fr": "Non. Le but n’est pas d’effacer les différences, mais de les gérer sans nier la légitimité de l’autre."
      },
      {
        "speaker": "מַנְחָה",
        "original": "וּמָה תַּפְקִידָם שֶׁל הַמּוֹסָדוֹת?",
        "latin": "Mankhe. U-ma tafkidam shel ha-mosadot?",
        "fr": "Et quel est le rôle des institutions ?"
      },
      {
        "speaker": "מַדְרִיכָה",
        "original": "הֵן צְרִיכוֹת לִפְעֹל בְּעִקְבִיּוּת, לְהַסְבִּיר אֶת הַחְלָטוֹתֵיהֶן וּלְהַחִיל אֶת אוֹתָם כְּלָלִים עַל כֻּלָּם.",
        "latin": "Madrikha. Hen tsrikhot lif'ol be-ikviyut, lehasbir et hakhlatoteihen u-lehakhil et otam klalim al kulam.",
        "fr": "Elles doivent agir avec cohérence, expliquer leurs décisions et appliquer les mêmes règles à tous."
      },
      {
        "speaker": "מַנְחָה",
        "original": "אֵיךְ מוֹדְדִים הַצְלָחָה בְּתַהֲלִיךְ כָּזֶה?",
        "latin": "Mankhe. Eikh modedim hatslakha be-tahalikh kaze?",
        "fr": "Comment mesure-t-on la réussite d’un tel processus ?"
      },
      {
        "speaker": "מַדְרִיכָה",
        "original": "לֹא לְפִי הֶעְדֵּר מַחְלֹקֶת, אֶלָּא לְפִי הַיְכוֹלֶת לְהִתְוַכֵּחַ בְּלִי לְפָרֵק אֶת הַמִּסְגֶּרֶת הַמְּשֻׁתֶּפֶת.",
        "latin": "Madrikha. Lo lefi he'eder makhloket, ela lefi ha-yekholet lehitvake'akh bli lefarek et ha-misgeret ha-meshutefet.",
        "fr": "Non pas à l’absence de désaccord, mais à la capacité de débattre sans détruire le cadre commun."
      }
    ],
    "grammar": [
      {
        "title": "L’obligation rhétorique avec עָלֵינוּ לְ־",
        "example": "עָלֵינוּ לִיצֹר מִסְגְּרוֹת",
        "explanation": "עָלֵינוּ signifie « il nous incombe de » et se construit avec לְ + infinitif."
      },
      {
        "title": "La tournure אֵינָהּ... אֶלָּא",
        "example": "הַמַּטָּרָה אֵינָהּ לְטַשְׁטֵשׁ..., אֶלָּא לְנַהֵל",
        "explanation": "Elle oppose une définition rejetée à la définition retenue."
      },
      {
        "title": "Le passif adjectival avec בִּלְתִּי",
        "example": "בִּלְתִּי אֶפְשָׁרִית",
        "explanation": "בִּלְתִּי forme une négation soutenue devant un adjectif ou un nom : « impossible »."
      },
      {
        "title": "Le gérondif / infinitif après מִבְּלִי",
        "example": "מִבְּלִי לְהֵחָשֵׁב חַלָּשִׁים",
        "explanation": "La préposition מִבְּלִי suivie d’un infinitif indique ce qui est évité ou non requis."
      },
      {
        "title": "La concession avec לֹא לְפִי... אֶלָּא לְפִי",
        "example": "לֹא לְפִי הֶעְדֵּר..., אֶלָּא לְפִי הַיְכוֹלֶת",
        "explanation": "Structure contrastive qui déplace le critère d’évaluation : « non pas selon…, mais selon… »."
      }
    ],
    "vocabulary": [
      {
        "term": "מְקֻטָּב",
        "latin": "mekutav",
        "meaning": "polarisé",
        "kind": "adjectif"
      },
      {
        "term": "מַחְלֹקֶת",
        "latin": "makhloket",
        "meaning": "désaccord, controverse",
        "kind": "nom féminin"
      },
      {
        "term": "עֶרְכִּים",
        "latin": "erkhim",
        "meaning": "valeurs",
        "kind": "nom masculin pluriel"
      },
      {
        "term": "כַּוָּנָה זְדוֹנִית",
        "latin": "kavana zedonit",
        "meaning": "intention malveillante",
        "kind": "expression"
      },
      {
        "term": "מִסְגֶּרֶת",
        "latin": "misgeret",
        "meaning": "cadre",
        "kind": "nom féminin"
      },
      {
        "term": "חֶסְרוֹן יְדִיעָה",
        "latin": "khesron yedi'a",
        "meaning": "manque de connaissances",
        "kind": "expression"
      },
      {
        "term": "עֶמְדָּה",
        "latin": "emda",
        "meaning": "position, point de vue",
        "kind": "nom féminin"
      },
      {
        "term": "לְטַשְׁטֵשׁ",
        "latin": "letashtesh",
        "meaning": "brouiller, estomper",
        "kind": "verbe"
      },
      {
        "term": "לֵגִיטִימִיּוּת",
        "latin": "legitimiyut",
        "meaning": "légitimité",
        "kind": "nom féminin"
      },
      {
        "term": "עִקְבִיּוּת",
        "latin": "ikviyut",
        "meaning": "cohérence, constance",
        "kind": "nom féminin"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quel adjectif signifie « polarisé » ?",
        "options": [
          "מְקֻטָּב",
          "עִקְבִיּוּת",
          "מִסְגֶּרֶת"
        ],
        "accepted": [
          "מְקֻטָּב"
        ],
        "solution": "מְקֻטָּב",
        "explanation": "מְקֻטָּב signifie polarisé."
      },
      {
        "type": "text",
        "question": "Complétez : « il nous incombe de créer » : עָלֵינוּ ___",
        "prompt": "לִיצֹר",
        "accepted": [
          "לִיצֹר"
        ],
        "solution": "לִיצֹר",
        "explanation": "עָלֵינוּ לִיצֹר signifie il nous incombe de créer."
      },
      {
        "type": "text",
        "question": "Quel nom signifie « légitimité » ?",
        "prompt": "לֵגִיטִימִיּוּת",
        "accepted": [
          "לֵגִיטִימִיּוּת"
        ],
        "solution": "לֵגִיטִימִיּוּת",
        "explanation": "לֵגִיטִימִיּוּת signifie légitimité."
      },
      {
        "type": "choice",
        "question": "Quelle structure signifie « non pas selon…, mais selon… » ?",
        "options": [
          "לֹא לְפִי... אֶלָּא לְפִי",
          "מִבְּלִי לְ־",
          "עַל אַף"
        ],
        "accepted": [
          "לֹא לְפִי... אֶלָּא לְפִי"
        ],
        "solution": "לֹא לְפִי... אֶלָּא לְפִי",
        "explanation": "Elle oppose deux critères."
      }
    ]
  },
  "5": {
    "title": "Les effets indirects d’une réforme du logement",
    "setting": "Deux spécialistes évaluent une réforme du logement lors d’un colloque à Beer-Sheva.",
    "dialogue": [
      {
        "speaker": "כַּלְכָּלָנִית",
        "original": "הָרֵפוֹרְמָה נוֹעֲדָה לְהוֹרִיד אֶת מְחִירֵי הַדִּירוֹת, אֲבָל הַתּוֹצָאוֹת בַּשֶּׁטַח מְעֹרָבוֹת.",
        "latin": "Kalkalanit. Ha-reforma no'ada lehorid et mekhirei ha-dirot, aval ha-totsa'ot ba-shetakh me'oravot.",
        "fr": "La réforme visait à faire baisser les prix des logements, mais les résultats sur le terrain sont mitigés."
      },
      {
        "speaker": "חוֹקֵר",
        "original": "זֶה לֹא מַפְתִּיעַ. כְּשֶׁמְּשַׁנִּים כְּלָל אֶחָד, הַשּׁוּק מִסְתַּגֵּל וְלִפְעָמִים מְפַתֵּחַ מַסְלוּלֵי עֲקִיפָה.",
        "latin": "Khoker. Ze lo maftia. Kshe-meshanim klal ekhad, ha-shuk mistagel ve-lif'amim mefate'akh maslulei akifa.",
        "fr": "Ce n’est pas surprenant. Lorsqu’on modifie une règle, le marché s’adapte et développe parfois des voies de contournement."
      },
      {
        "speaker": "כַּלְכָּלָנִית",
        "original": "הַאִם הַמְּדִינָה הֵבִיאָה בְּחֶשְׁבּוֹן אֶת הַהַשְׁפָּעָה עַל שׂוֹכְרִים וְלֹא רַק עַל רוֹכְשִׁים?",
        "latin": "Kalkalanit. Ha-im ha-medina hevi'a be-kheshbon et ha-hashpa'a al sokhrim ve-lo rak al rokhsim?",
        "fr": "L’État a-t-il pris en compte l’effet sur les locataires et pas seulement sur les acheteurs ?"
      },
      {
        "speaker": "חוֹקֵר",
        "original": "לֹא בְּמִדָּה מַסְפֶּקֶת. הַהֲטָבוֹת הִגִּיעוּ לְחֵלֶק מִן הָאֻכְלוּסִיָּה, אַךְ הַהִיצָּע נִשְׁאַר מֻגְבָּל.",
        "latin": "Khoker. Lo be-mida maspeket. Ha-hatavot higi'u le-khelek min ha-ukhlusiya, akh ha-hits'a nish'ar mugbal.",
        "fr": "Pas suffisamment. Les avantages ont bénéficié à une partie de la population, mais l’offre est restée limitée."
      },
      {
        "speaker": "כַּלְכָּלָנִית",
        "original": "מִכָּאן שֶׁסִּבְסוּד בִּלְבַד אֵינוֹ פּוֹתֵר אֶת הַמַּחְסוֹר.",
        "latin": "Kalkalanit. Mi-kan she-subsid bilvad eino poter et ha-makhsor.",
        "fr": "Il en ressort qu’une subvention à elle seule ne résout pas la pénurie."
      },
      {
        "speaker": "חוֹקֵר",
        "original": "בְּדִיּוּק. בְּלִי הַשְׁקָעָה בְּתַשְׁתִּיּוֹת וּבְתִכְנוּן אָרְטוֹנִי, הַבִּיקוּשׁ יַמְשִׁיךְ לַעֲלוֹת.",
        "latin": "Khoker. Be-diyuk. Bli hashka'a be-tashtiyot u-ve-tikhnun artoni, ha-bikush yamshikh la'alot.",
        "fr": "Exactement. Sans investissement dans les infrastructures et l’aménagement urbain, la demande continuera d’augmenter."
      },
      {
        "speaker": "כַּלְכָּלָנִית",
        "original": "אֵילוּ מְדָדִים יַעֲזְרוּ לָנוּ לִבְדֹּק אִם הָרֵפוֹרְמָה הִצְלִיחָה?",
        "latin": "Kalkalanit. Eilu medadim ya'azru lanu livdok im ha-reforma hitslikha?",
        "fr": "Quels indicateurs nous aideront à vérifier si la réforme a réussi ?"
      },
      {
        "speaker": "חוֹקֵר",
        "original": "לֹא רַק הַמְּחִיר הַמְּמוּצָע, אֶלָּא גַּם הַנְּגִישׁוּת לַתַּחְבּוּרָה, לַתַּעֲסוּקָה וְלַשֵּׁרוּתִים.",
        "latin": "Khoker. Lo rak ha-mekhir ha-memutsa, ela gam ha-negishut la-takhbura, la-ta'asuka ve-la-sherutim.",
        "fr": "Pas seulement le prix moyen, mais aussi l’accès aux transports, à l’emploi et aux services."
      },
      {
        "speaker": "כַּלְכָּלָנִית",
        "original": "וּמָה נַעֲשֶׂה אִם הַמְּדָדִים יַרְאוּ שֶׁהַפְּגִיעָה בַּקְּבוּצוֹת הַחַלָּשׁוֹת גָּדְלָה?",
        "latin": "Kalkalanit. U-ma na'ase im ha-medadim yar'u she-ha-pegi'a ba-kvutsot ha-khalashot gadla?",
        "fr": "Que ferons-nous si les indicateurs montrent que les groupes vulnérables ont été davantage touchés ?"
      },
      {
        "speaker": "חוֹקֵר",
        "original": "נִצְטָרֵךְ לְתַקֵּן אֶת הַמְּדִינִיּוּת, וּלְהַכִּיר בְּכָךְ שֶׁגַּם כַּוָּנָה טוֹבָה עֲלוּלָה לְהָנִיב תּוֹצָאָה שֶׁאֵינָהּ רְצוּיָה.",
        "latin": "Khoker. Nits'tarekh letaken et ha-mediniyut, u-leh akir be-kakh she-gam kavana tova alula lehaniv totsa'a she-eina retzuya.",
        "fr": "Nous devrons corriger la politique et reconnaître qu’une bonne intention peut produire un résultat indésirable."
      }
    ],
    "grammar": [
      {
        "title": "La finalité avec נוֹעֲדָה לְ־",
        "example": "הָרֵפוֹרְמָה נוֹעֲדָה לְהוֹרִיד",
        "explanation": "נוֹעַד לְ + infinitif signifie « être destiné à / viser à »."
      },
      {
        "title": "La conséquence déduite avec מִכָּאן שֶׁ־",
        "example": "מִכָּאן שֶׁסִּבְסוּד... אֵינוֹ פּוֹתֵר",
        "explanation": "מִכָּאן שֶׁ־ introduit une conclusion logique : « il en découle que »."
      },
      {
        "title": "La structure contrastive לֹא רַק... אֶלָּא גַּם",
        "example": "לֹא רַק הַמְּחִיר..., אֶלָּא גַּם הַנְּגִישׁוּת",
        "explanation": "Elle coordonne deux éléments en renforçant le second : « non seulement…, mais aussi… »."
      },
      {
        "title": "La condition avec אִם",
        "example": "אִם הַמְּדָדִים יַרְאוּ",
        "explanation": "אִם introduit une condition ; le futur est naturel lorsque l’hypothèse concerne une situation à venir."
      },
      {
        "title": "Le potentiel avec עָלוּל לְ־",
        "example": "עֲלוּלָה לְהָנִיב תּוֹצָאָה",
        "explanation": "עָלוּל לְ + infinitif exprime un risque ou une conséquence possible, souvent indésirable."
      }
    ],
    "vocabulary": [
      {
        "term": "רֵפוֹרְמָה",
        "latin": "reforma",
        "meaning": "réforme",
        "kind": "nom féminin"
      },
      {
        "term": "לְהִסְתַּגֵּל",
        "latin": "lehistagel",
        "meaning": "s’adapter",
        "kind": "verbe"
      },
      {
        "term": "מַסְלוּל עֲקִיפָה",
        "latin": "maslul akifa",
        "meaning": "voie de contournement",
        "kind": "expression"
      },
      {
        "term": "שׂוֹכֵר",
        "latin": "sokher",
        "meaning": "locataire",
        "kind": "nom masculin"
      },
      {
        "term": "רוֹכֵשׁ",
        "latin": "rokhesh",
        "meaning": "acheteur, acquéreur",
        "kind": "nom masculin"
      },
      {
        "term": "הֲטָבָה",
        "latin": "hatava",
        "meaning": "avantage, bénéfice",
        "kind": "nom féminin"
      },
      {
        "term": "הִיצָּע",
        "latin": "hits'a",
        "meaning": "offre",
        "kind": "nom masculin"
      },
      {
        "term": "מַחְסוֹר",
        "latin": "makhsor",
        "meaning": "pénurie",
        "kind": "nom masculin"
      },
      {
        "term": "תַּשְׁתִּית",
        "latin": "tashtit",
        "meaning": "infrastructure",
        "kind": "nom féminin"
      },
      {
        "term": "מְדִינִיּוּת",
        "latin": "mediniyut",
        "meaning": "politique publique",
        "kind": "nom féminin"
      }
    ],
    "exercises": [
      {
        "type": "choice",
        "question": "Quel terme signifie « pénurie » ?",
        "options": [
          "הִיצָּע",
          "מַחְסוֹר",
          "הֲטָבָה"
        ],
        "accepted": [
          "מַחְסוֹר"
        ],
        "solution": "מַחְסוֹר",
        "explanation": "מַחְסוֹר signifie pénurie."
      },
      {
        "type": "text",
        "question": "Complétez : « il en découle que » : מִכָּאן ___",
        "prompt": "שֶׁ־",
        "accepted": [
          "שֶׁ־"
        ],
        "solution": "שֶׁ־",
        "explanation": "מִכָּאן שֶׁ־ introduit une conclusion."
      },
      {
        "type": "text",
        "question": "Quel verbe signifie « s’adapter » ?",
        "prompt": "לְהִסְתַּגֵּל",
        "accepted": [
          "לְהִסְתַּגֵּל"
        ],
        "solution": "לְהִסְתַּגֵּל",
        "explanation": "לְהִסְתַּגֵּל signifie s’adapter."
      },
      {
        "type": "choice",
        "question": "Quelle structure signifie « non seulement…, mais aussi… » ?",
        "options": [
          "לֹא רַק... אֶלָּא גַּם",
          "עַל אַף",
          "מִבְּלִי"
        ],
        "accepted": [
          "לֹא רַק... אֶלָּא גַּם"
        ],
        "solution": "לֹא רַק... אֶלָּא גַּם",
        "explanation": "Cette structure ajoute un second élément."
      }
    ]
  }
}
  },
 italian: {
  "A2": {
    "1": {
      "title": "Acheter un billet de train",
      "setting": "À la gare de Bologne, une voyageuse demande un billet pour Florence.",
      "dialogue": [
        {
          "speaker": "Impiegata",
          "original": "Buongiorno, dove desidera andare?",
          "fr": "Bonjour, où souhaitez-vous aller ?"
        },
        {
          "speaker": "Claire",
          "original": "Vorrei un biglietto per Firenze, per favore.",
          "fr": "Je voudrais un billet pour Florence, s’il vous plaît."
        },
        {
          "speaker": "Impiegata",
          "original": "Solo andata o andata e ritorno?",
          "fr": "Aller simple ou aller-retour ?"
        },
        {
          "speaker": "Claire",
          "original": "Andata e ritorno. Quanto costa?",
          "fr": "Aller-retour. Combien cela coûte-t-il ?"
        },
        {
          "speaker": "Impiegata",
          "original": "Sono trentadue euro con il regionale veloce.",
          "fr": "Cela fait trente-deux euros avec le train régional rapide."
        },
        {
          "speaker": "Claire",
          "original": "C’è un treno dopo le dieci?",
          "fr": "Y a-t-il un train après dix heures ?"
        },
        {
          "speaker": "Impiegata",
          "original": "Sì, parte alle dieci e venti dal binario quattro.",
          "fr": "Oui, il part à dix heures vingt du quai quatre."
        },
        {
          "speaker": "Claire",
          "original": "Devo cambiare a Prato?",
          "fr": "Dois-je changer à Prato ?"
        },
        {
          "speaker": "Impiegata",
          "original": "No, è diretto e arriva alle undici e mezza.",
          "fr": "Non, il est direct et arrive à onze heures et demie."
        },
        {
          "speaker": "Claire",
          "original": "Perfetto. Posso pagare con la carta?",
          "fr": "Parfait. Puis-je payer par carte ?"
        }
      ],
      "grammar": [
        {
          "title": "Vorrei + nom / infinitif",
          "example": "Vorrei un biglietto.",
          "explanation": "Vorrei est le conditionnel de volere. Il permet de formuler une demande polie : « je voudrais ». Il peut être suivi d’un nom ou d’un infinitif."
        },
        {
          "title": "Solo andata / andata e ritorno",
          "example": "Solo andata o andata e ritorno?",
          "explanation": "Solo andata signifie « aller simple » ; andata e ritorno signifie « aller-retour ». Ce sont des expressions toutes faites utiles pour les transports."
        },
        {
          "title": "La préposition per",
          "example": "Un biglietto per Firenze.",
          "explanation": "Per introduit ici la destination. On l’emploie aussi pour indiquer le destinataire ou le but."
        },
        {
          "title": "Dovere pour exprimer une nécessité",
          "example": "Devo cambiare?",
          "explanation": "Dovere + infinitif signifie « devoir ». Il se conjugue : devo, devi, deve, dobbiamo, dovete, devono."
        },
        {
          "title": "L’heure avec alle",
          "example": "Alle dieci e venti.",
          "explanation": "Pour donner une heure précise, on utilise a + article : alle dieci, all’una, alle undici e mezza."
        }
      ],
      "vocabulary": [
        {
          "term": "il biglietto",
          "meaning": "billet",
          "kind": "nom masculin"
        },
        {
          "term": "la stazione",
          "meaning": "gare",
          "kind": "nom féminin"
        },
        {
          "term": "solo andata",
          "meaning": "aller simple",
          "kind": "expression"
        },
        {
          "term": "andata e ritorno",
          "meaning": "aller-retour",
          "kind": "expression"
        },
        {
          "term": "il regionale",
          "meaning": "train régional",
          "kind": "nom masculin"
        },
        {
          "term": "il binario",
          "meaning": "quai",
          "kind": "nom masculin"
        },
        {
          "term": "partire",
          "meaning": "partir",
          "kind": "verbe"
        },
        {
          "term": "arrivare",
          "meaning": "arriver",
          "kind": "verbe"
        },
        {
          "term": "diretto",
          "meaning": "direct",
          "kind": "adjectif"
        },
        {
          "term": "cambiare",
          "meaning": "changer / faire une correspondance",
          "kind": "verbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Comment demander poliment un billet ?",
          "options": [
            "Vorrei un biglietto.",
            "Ho un biglietto.",
            "Prendo il binario."
          ],
          "accepted": [
            "Vorrei un biglietto."
          ],
          "explanation": "Vorrei un biglietto signifie « je voudrais un billet »."
        },
        {
          "type": "text",
          "question": "Traduisez « aller-retour ».",
          "prompt": "Écrivez en italien.",
          "accepted": [
            "andata e ritorno"
          ],
          "solution": "andata e ritorno",
          "explanation": "Andata e ritorno signifie « aller-retour »."
        },
        {
          "type": "text",
          "question": "Complétez : « Je dois changer ? »",
          "prompt": "___ cambiare?",
          "accepted": [
            "Devo"
          ],
          "solution": "Devo",
          "explanation": "Devo est la première personne du singulier de dovere."
        },
        {
          "type": "choice",
          "question": "Que signifie binario ?",
          "options": [
            "le quai",
            "le billet",
            "la gare"
          ],
          "accepted": [
            "le quai"
          ],
          "explanation": "Il binario désigne la voie ou le quai de départ."
        }
      ]
    },
    "2": {
      "title": "Signaler un problème dans son logement",
      "setting": "Dans un appartement de location à Turin, un voyageur contacte la propriétaire.",
      "dialogue": [
        {
          "speaker": "Marco",
          "original": "Buonasera, la chiamo per l’appartamento.",
          "fr": "Bonsoir, je vous appelle au sujet de l’appartement."
        },
        {
          "speaker": "Proprietaria",
          "original": "Certo, mi dica. C’è qualche problema?",
          "fr": "Bien sûr, dites-moi. Y a-t-il un problème ?"
        },
        {
          "speaker": "Marco",
          "original": "Sì, il riscaldamento non funziona.",
          "fr": "Oui, le chauffage ne fonctionne pas."
        },
        {
          "speaker": "Proprietaria",
          "original": "Da quanto tempo?",
          "fr": "Depuis combien de temps ?"
        },
        {
          "speaker": "Marco",
          "original": "Da ieri sera. Inoltre, in bagno non c’è acqua calda.",
          "fr": "Depuis hier soir. De plus, il n’y a pas d’eau chaude dans la salle de bains."
        },
        {
          "speaker": "Proprietaria",
          "original": "Mi dispiace. Mando subito un tecnico.",
          "fr": "Je suis désolée. J’envoie tout de suite un technicien."
        },
        {
          "speaker": "Marco",
          "original": "Sa quando potrebbe venire?",
          "fr": "Savez-vous quand il pourrait venir ?"
        },
        {
          "speaker": "Proprietaria",
          "original": "Probabilmente domani mattina, verso le nove.",
          "fr": "Probablement demain matin, vers neuf heures."
        },
        {
          "speaker": "Marco",
          "original": "Va bene, ma potrebbe avvisarmi prima di arrivare?",
          "fr": "D’accord, mais pourriez-vous me prévenir avant d’arriver ?"
        },
        {
          "speaker": "Proprietaria",
          "original": "Certamente. La terrò informata.",
          "fr": "Certainement. Je vous tiendrai au courant."
        }
      ],
      "grammar": [
        {
          "title": "Da + durée pour une situation qui continue",
          "example": "Da ieri sera.",
          "explanation": "Da indique le point de départ d’une situation toujours valable : da due giorni, da stamattina. En français, on traduit souvent par « depuis »."
        },
        {
          "title": "Le verbe funzionare",
          "example": "Il riscaldamento non funziona.",
          "explanation": "Funzionare signifie « fonctionner ». Comme les verbes réguliers en -are, il donne funziona à la troisième personne du singulier."
        },
        {
          "title": "Non c’è / non ci sono",
          "example": "Non c’è acqua calda.",
          "explanation": "C’è s’emploie au singulier (« il y a ») et ci sono au pluriel. Avec non, on exprime l’absence : non c’è, non ci sono."
        },
        {
          "title": "Potere au conditionnel pour une demande polie",
          "example": "Potrebbe avvisarmi?",
          "explanation": "Potrebbe est le conditionnel de potere à la troisième personne. Il adoucit une demande : « pourriez-vous… ? »."
        },
        {
          "title": "Prima di + infinitif",
          "example": "Prima di arrivare.",
          "explanation": "Prima di est suivi d’un infinitif lorsque le sujet reste le même ou que l’action est présentée de façon générale : prima di partire, prima di entrare."
        }
      ],
      "vocabulary": [
        {
          "term": "il riscaldamento",
          "meaning": "chauffage",
          "kind": "nom masculin"
        },
        {
          "term": "funzionare",
          "meaning": "fonctionner",
          "kind": "verbe"
        },
        {
          "term": "l’acqua calda",
          "meaning": "eau chaude",
          "kind": "nom féminin"
        },
        {
          "term": "il bagno",
          "meaning": "salle de bains",
          "kind": "nom masculin"
        },
        {
          "term": "inoltre",
          "meaning": "de plus",
          "kind": "adverbe"
        },
        {
          "term": "il tecnico",
          "meaning": "technicien",
          "kind": "nom masculin"
        },
        {
          "term": "subito",
          "meaning": "tout de suite",
          "kind": "adverbe"
        },
        {
          "term": "probabilmente",
          "meaning": "probablement",
          "kind": "adverbe"
        },
        {
          "term": "avvisare",
          "meaning": "prévenir",
          "kind": "verbe"
        },
        {
          "term": "tenere informato",
          "meaning": "tenir au courant",
          "kind": "expression"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle expression signifie « depuis hier soir » ?",
          "options": [
            "Da ieri sera",
            "Domani mattina",
            "Prima di sera"
          ],
          "accepted": [
            "Da ieri sera"
          ],
          "explanation": "Da ieri sera signifie « depuis hier soir »."
        },
        {
          "type": "text",
          "question": "Traduisez « chauffage ».",
          "prompt": "Écrivez en italien.",
          "accepted": [
            "il riscaldamento",
            "riscaldamento"
          ],
          "solution": "il riscaldamento",
          "explanation": "Il riscaldamento signifie « le chauffage »."
        },
        {
          "type": "text",
          "question": "Complétez : « Il n’y a pas d’eau chaude. »",
          "prompt": "Non ___ acqua calda.",
          "accepted": [
            "c’è",
            "ce"
          ],
          "solution": "c’è",
          "explanation": "On emploie non c’è devant un nom singulier."
        },
        {
          "type": "choice",
          "question": "Quelle formule permet de demander poliment « pourriez-vous me prévenir ? » ?",
          "options": [
            "Potrebbe avvisarmi?",
            "Mi avvisa ieri?",
            "Devo avvisato?"
          ],
          "accepted": [
            "Potrebbe avvisarmi?"
          ],
          "explanation": "Potrebbe avvisarmi? est une demande polie au conditionnel."
        }
      ]
    },
    "3": {
      "title": "À la pharmacie",
      "setting": "Une personne demande conseil à un pharmacien pour un rhume.",
      "dialogue": [
        {
          "speaker": "Farmacista",
          "original": "Buongiorno, come posso aiutarla?",
          "fr": "Bonjour, comment puis-je vous aider ?"
        },
        {
          "speaker": "Elena",
          "original": "Da tre giorni ho il raffreddore e mal di gola.",
          "fr": "Depuis trois jours, j’ai un rhume et mal à la gorge."
        },
        {
          "speaker": "Farmacista",
          "original": "Ha anche la febbre o la tosse?",
          "fr": "Avez-vous aussi de la fièvre ou de la toux ?"
        },
        {
          "speaker": "Elena",
          "original": "Non ho la febbre, però tossisco soprattutto di notte.",
          "fr": "Je n’ai pas de fièvre, mais je tousse surtout la nuit."
        },
        {
          "speaker": "Farmacista",
          "original": "Le consiglierei uno sciroppo per la tosse.",
          "fr": "Je vous conseillerais un sirop contre la toux."
        },
        {
          "speaker": "Elena",
          "original": "Quante volte al giorno devo prenderlo?",
          "fr": "Combien de fois par jour dois-je le prendre ?"
        },
        {
          "speaker": "Farmacista",
          "original": "Due volte al giorno, dopo i pasti.",
          "fr": "Deux fois par jour, après les repas."
        },
        {
          "speaker": "Elena",
          "original": "Ci sono effetti collaterali?",
          "fr": "Y a-t-il des effets secondaires ?"
        },
        {
          "speaker": "Farmacista",
          "original": "Può causare sonnolenza. Legga attentamente il foglietto illustrativo.",
          "fr": "Il peut provoquer de la somnolence. Lisez attentivement la notice."
        },
        {
          "speaker": "Elena",
          "original": "Va bene, grazie. Se non miglioro, consulterò il medico.",
          "fr": "D’accord, merci. Si je ne vais pas mieux, je consulterai le médecin."
        }
      ],
      "grammar": [
        {
          "title": "Avoir mal à : avere + nom",
          "example": "Ho mal di gola.",
          "explanation": "En italien, on dit avere mal di + partie du corps : mal di testa, mal di schiena, mal di gola. L’article ne s’intercale généralement pas."
        },
        {
          "title": "Da + durée",
          "example": "Da tre giorni ho il raffreddore.",
          "explanation": "Da + durée exprime une situation commencée dans le passé et qui continue au présent."
        },
        {
          "title": "Le conditionnel pour conseiller",
          "example": "Le consiglierei uno sciroppo.",
          "explanation": "Consiglierei est le conditionnel de consigliare. Il permet de donner un conseil avec tact : « je vous conseillerais »."
        },
        {
          "title": "Les verbes pronominaux et l’impératif de politesse",
          "example": "Legga attentamente.",
          "explanation": "Legga est l’impératif de politesse (Lei) de leggere. Dans une consigne adressée poliment, on utilise la forme de la troisième personne du singulier."
        },
        {
          "title": "La condition avec se",
          "example": "Se non miglioro, consulterò il medico.",
          "explanation": "Se introduit une condition. Pour une situation réelle à venir, l’italien utilise souvent le présent après se et le futur dans la principale."
        }
      ],
      "vocabulary": [
        {
          "term": "il raffreddore",
          "meaning": "rhume",
          "kind": "nom masculin"
        },
        {
          "term": "il mal di gola",
          "meaning": "mal de gorge",
          "kind": "expression"
        },
        {
          "term": "la febbre",
          "meaning": "fièvre",
          "kind": "nom féminin"
        },
        {
          "term": "la tosse",
          "meaning": "toux",
          "kind": "nom féminin"
        },
        {
          "term": "lo sciroppo",
          "meaning": "sirop",
          "kind": "nom masculin"
        },
        {
          "term": "prendere",
          "meaning": "prendre",
          "kind": "verbe"
        },
        {
          "term": "i pasti",
          "meaning": "repas",
          "kind": "nom masculin pluriel"
        },
        {
          "term": "gli effetti collaterali",
          "meaning": "effets secondaires",
          "kind": "nom masculin pluriel"
        },
        {
          "term": "la sonnolenza",
          "meaning": "somnolence",
          "kind": "nom féminin"
        },
        {
          "term": "il foglietto illustrativo",
          "meaning": "notice",
          "kind": "nom masculin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Comment dit-on « mal de gorge » ?",
          "options": [
            "mal di gola",
            "mal di testa",
            "mal di schiena"
          ],
          "accepted": [
            "mal di gola"
          ],
          "explanation": "Mal di gola signifie « mal de gorge »."
        },
        {
          "type": "text",
          "question": "Traduisez « toux ».",
          "prompt": "Écrivez en italien.",
          "accepted": [
            "la tosse",
            "tosse"
          ],
          "solution": "la tosse",
          "explanation": "La tosse signifie « la toux »."
        },
        {
          "type": "text",
          "question": "Complétez : « Je vous conseillerais un sirop. »",
          "prompt": "Le ___ uno sciroppo.",
          "accepted": [
            "consiglierei"
          ],
          "solution": "consiglierei",
          "explanation": "Consiglierei est le conditionnel de consigliare."
        },
        {
          "type": "choice",
          "question": "Que signifie effetti collaterali ?",
          "options": [
            "effets secondaires",
            "médicaments gratuits",
            "heures d’ouverture"
          ],
          "accepted": [
            "effets secondaires"
          ],
          "explanation": "Effetti collaterali signifie « effets secondaires »."
        }
      ]
    },
    "4": {
      "title": "Organiser un week-end entre amis",
      "setting": "Deux amis choisissent une destination pour partir le week-end.",
      "dialogue": [
        {
          "speaker": "Giulia",
          "original": "Hai già deciso dove andare questo fine settimana?",
          "fr": "As-tu déjà décidé où aller ce week-end ?"
        },
        {
          "speaker": "Paolo",
          "original": "Non ancora. Mi piacerebbe visitare una città sul mare.",
          "fr": "Pas encore. J’aimerais visiter une ville au bord de la mer."
        },
        {
          "speaker": "Giulia",
          "original": "Che ne dici di Genova? Non ci siamo mai stati insieme.",
          "fr": "Que dirais-tu de Gênes ? Nous n’y sommes jamais allés ensemble."
        },
        {
          "speaker": "Paolo",
          "original": "Bella idea! Ho letto che il centro storico è molto interessante.",
          "fr": "Bonne idée ! J’ai lu que le centre historique est très intéressant."
        },
        {
          "speaker": "Giulia",
          "original": "Potremmo partire sabato mattina e tornare domenica sera.",
          "fr": "Nous pourrions partir samedi matin et rentrer dimanche soir."
        },
        {
          "speaker": "Paolo",
          "original": "Preferirei andare in treno, così non dobbiamo cercare parcheggio.",
          "fr": "Je préférerais y aller en train, ainsi nous n’avons pas besoin de chercher un parking."
        },
        {
          "speaker": "Giulia",
          "original": "D’accordo. Prenoto i biglietti stasera.",
          "fr": "D’accord. Je réserve les billets ce soir."
        },
        {
          "speaker": "Paolo",
          "original": "E per dormire? Hai trovato un albergo?",
          "fr": "Et pour dormir ? As-tu trouvé un hôtel ?"
        },
        {
          "speaker": "Giulia",
          "original": "Sì, ce n’è uno vicino al porto, ma costa un po’ di più.",
          "fr": "Oui, il y en a un près du port, mais il coûte un peu plus cher."
        },
        {
          "speaker": "Paolo",
          "original": "Va bene, la posizione è comoda e risparmiamo tempo.",
          "fr": "Ça me va, l’emplacement est pratique et nous gagnons du temps."
        }
      ],
      "grammar": [
        {
          "title": "Mi piacerebbe + infinitif",
          "example": "Mi piacerebbe visitare Genova.",
          "explanation": "Mi piacerebbe signifie « j’aimerais ». C’est le conditionnel de piacere avec mi ; il est suivi d’un infinitif ou d’un nom."
        },
        {
          "title": "Che ne dici di…?",
          "example": "Che ne dici di Genova?",
          "explanation": "Expression familière pour proposer une idée : « que dirais-tu de… ? ». Elle est suivie d’un nom ou de l’infinitif."
        },
        {
          "title": "Potremmo pour faire une proposition",
          "example": "Potremmo partire sabato.",
          "explanation": "Potremmo est le conditionnel de potere à la première personne du pluriel : « nous pourrions »."
        },
        {
          "title": "Non… mai au passé composé",
          "example": "Non ci siamo mai stati.",
          "explanation": "Mai signifie « jamais » et se place généralement après l’auxiliaire. Le verbe andare se conjugue ici avec essere : siamo stati."
        },
        {
          "title": "Ainsi : così",
          "example": "Così non dobbiamo cercare parcheggio.",
          "explanation": "Così signifie « ainsi / comme ça » et introduit ici la conséquence ou le moyen permettant d’atteindre un résultat."
        }
      ],
      "vocabulary": [
        {
          "term": "il fine settimana",
          "meaning": "week-end",
          "kind": "expression"
        },
        {
          "term": "mi piacerebbe",
          "meaning": "j’aimerais",
          "kind": "expression"
        },
        {
          "term": "la città sul mare",
          "meaning": "ville en bord de mer",
          "kind": "expression"
        },
        {
          "term": "il centro storico",
          "meaning": "centre historique",
          "kind": "expression"
        },
        {
          "term": "insieme",
          "meaning": "ensemble",
          "kind": "adverbe"
        },
        {
          "term": "prenotare",
          "meaning": "réserver",
          "kind": "verbe"
        },
        {
          "term": "l’albergo",
          "meaning": "hôtel",
          "kind": "nom masculin"
        },
        {
          "term": "il porto",
          "meaning": "port",
          "kind": "nom masculin"
        },
        {
          "term": "la posizione",
          "meaning": "emplacement",
          "kind": "nom féminin"
        },
        {
          "term": "risparmiare tempo",
          "meaning": "gagner du temps",
          "kind": "expression"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle formule signifie « Que dirais-tu de Gênes ? » ?",
          "options": [
            "Che ne dici di Genova?",
            "Dove si trova Genova?",
            "Quando torni da Genova?"
          ],
          "accepted": [
            "Che ne dici di Genova?"
          ],
          "explanation": "Che ne dici di…? sert à proposer une idée."
        },
        {
          "type": "text",
          "question": "Traduisez « réserver ».",
          "prompt": "Écrivez en italien.",
          "accepted": [
            "prenotare"
          ],
          "solution": "prenotare",
          "explanation": "Prenotare signifie « réserver »."
        },
        {
          "type": "text",
          "question": "Complétez : « Nous pourrions partir samedi. »",
          "prompt": "___ partire sabato.",
          "accepted": [
            "Potremmo"
          ],
          "solution": "Potremmo",
          "explanation": "Potremmo est le conditionnel de potere à la première personne du pluriel."
        },
        {
          "type": "choice",
          "question": "Que signifie il centro storico ?",
          "options": [
            "le centre historique",
            "le port",
            "la gare routière"
          ],
          "accepted": [
            "le centre historique"
          ],
          "explanation": "Il centro storico signifie « le centre historique »."
        }
      ]
    },
    "5": {
      "title": "Échanger un article dans un magasin",
      "setting": "Une cliente revient dans une boutique pour échanger une veste.",
      "dialogue": [
        {
          "speaker": "Commessa",
          "original": "Buongiorno, posso esserle utile?",
          "fr": "Bonjour, puis-je vous aider ?"
        },
        {
          "speaker": "Sophie",
          "original": "Sì, ho comprato questa giacca qui ieri, ma è troppo piccola.",
          "fr": "Oui, j’ai acheté cette veste ici hier, mais elle est trop petite."
        },
        {
          "speaker": "Commessa",
          "original": "Ha ancora lo scontrino?",
          "fr": "Avez-vous encore le ticket de caisse ?"
        },
        {
          "speaker": "Sophie",
          "original": "Sì, eccolo. Vorrei cambiarla con una taglia più grande.",
          "fr": "Oui, le voici. Je voudrais l’échanger contre une taille plus grande."
        },
        {
          "speaker": "Commessa",
          "original": "Che taglia porta di solito?",
          "fr": "Quelle taille faites-vous habituellement ?"
        },
        {
          "speaker": "Sophie",
          "original": "Di solito porto la quaranta, ma questa veste veste piccola.",
          "fr": "D’habitude je fais du 40, mais cette veste taille petit."
        },
        {
          "speaker": "Commessa",
          "original": "Provi questa. È una quarantadue.",
          "fr": "Essayez celle-ci. C’est un 42."
        },
        {
          "speaker": "Sophie",
          "original": "Posso provarla?",
          "fr": "Puis-je l’essayer ?"
        },
        {
          "speaker": "Commessa",
          "original": "Certamente, i camerini sono in fondo a destra.",
          "fr": "Bien sûr, les cabines sont tout au fond à droite."
        },
        {
          "speaker": "Sophie",
          "original": "Perfetta, questa va bene. Grazie per l’aiuto!",
          "fr": "Parfaite, celle-ci me va bien. Merci pour votre aide !"
        }
      ],
      "grammar": [
        {
          "title": "Passato prossimo avec avere",
          "example": "Ho comprato questa giacca.",
          "explanation": "Le passé composé italien se forme avec avere ou essere + participe passé. Comprare prend avere : ho comprato."
        },
        {
          "title": "Le pronom direct la",
          "example": "Vorrei cambiarla.",
          "explanation": "La remplace un nom féminin singulier (la giacca). Le pronom se place avant le verbe conjugué ou s’attache à l’infinitif : la vorrei cambiare / vorrei cambiarla."
        },
        {
          "title": "Volere au conditionnel",
          "example": "Vorrei cambiarla.",
          "explanation": "Vorrei est une formule polie très fréquente pour exprimer un souhait ou une demande : « je voudrais »."
        },
        {
          "title": "Le comparatif avec più",
          "example": "Una taglia più grande.",
          "explanation": "Più + adjectif signifie « plus… ». Le contraire se forme avec meno : meno caro, meno grande."
        },
        {
          "title": "Les démonstratifs questo / questa",
          "example": "Provi questa.",
          "explanation": "Questa reprend un nom féminin singulier ; questo s’emploie au masculin singulier. Ils s’accordent avec le nom remplacé."
        }
      ],
      "vocabulary": [
        {
          "term": "la giacca",
          "meaning": "veste",
          "kind": "nom féminin"
        },
        {
          "term": "lo scontrino",
          "meaning": "ticket de caisse",
          "kind": "nom masculin"
        },
        {
          "term": "cambiare",
          "meaning": "échanger / changer",
          "kind": "verbe"
        },
        {
          "term": "la taglia",
          "meaning": "taille (vêtement)",
          "kind": "nom féminin"
        },
        {
          "term": "più grande",
          "meaning": "plus grand",
          "kind": "adjectif"
        },
        {
          "term": "di solito",
          "meaning": "d’habitude",
          "kind": "expression"
        },
        {
          "term": "vestire piccolo",
          "meaning": "tailler petit",
          "kind": "expression"
        },
        {
          "term": "provare",
          "meaning": "essayer",
          "kind": "verbe"
        },
        {
          "term": "il camerino",
          "meaning": "cabine d’essayage",
          "kind": "nom masculin"
        },
        {
          "term": "in fondo a destra",
          "meaning": "tout au fond à droite",
          "kind": "expression"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Comment dit-on « ticket de caisse » ?",
          "options": [
            "lo scontrino",
            "la taglia",
            "il camerino"
          ],
          "accepted": [
            "lo scontrino"
          ],
          "explanation": "Lo scontrino signifie « le ticket de caisse »."
        },
        {
          "type": "text",
          "question": "Traduisez « cabine d’essayage ».",
          "prompt": "Écrivez en italien.",
          "accepted": [
            "il camerino",
            "camerino"
          ],
          "solution": "il camerino",
          "explanation": "Il camerino désigne la cabine d’essayage."
        },
        {
          "type": "text",
          "question": "Complétez : « Je voudrais l’échanger. »",
          "prompt": "Vorrei ___.",
          "accepted": [
            "cambiarla"
          ],
          "solution": "cambiarla",
          "explanation": "Cambiarla signifie « l’échanger / la changer » ; la reprend la giacca."
        },
        {
          "type": "choice",
          "question": "Quelle expression signifie « plus grand » ?",
          "options": [
            "più grande",
            "meno caro",
            "di solito"
          ],
          "accepted": [
            "più grande"
          ],
          "explanation": "Più grande signifie « plus grand »."
        }
      ]
    }
  },
  "B1": {
    "1": {
      "title": "Parlare del turismo nella propria città",
      "setting": "Due amici discutono del turismo a Venezia.",
      "dialogue": [
        {
          "speaker": "Giulia",
          "original": "Hai visto quanta gente c’era ieri in centro? Non riuscivo nemmeno a camminare.",
          "fr": "Tu as vu combien de monde il y avait hier dans le centre ? Je n’arrivais même pas à marcher."
        },
        {
          "speaker": "Marco",
          "original": "Sì, ormai nei fine settimana la città è piena di visitatori, soprattutto vicino a San Marco.",
          "fr": "Oui, désormais, le week-end, la ville est pleine de visiteurs, surtout près de Saint-Marc."
        },
        {
          "speaker": "Giulia",
          "original": "Il turismo porta lavoro, ma secondo me bisogna trovare un equilibrio.",
          "fr": "Le tourisme apporte du travail, mais à mon avis il faut trouver un équilibre."
        },
        {
          "speaker": "Marco",
          "original": "Sono d’accordo. Molti residenti se ne vanno perché gli affitti sono diventati troppo cari.",
          "fr": "Je suis d’accord. Beaucoup d’habitants s’en vont parce que les loyers sont devenus trop chers."
        },
        {
          "speaker": "Giulia",
          "original": "Inoltre, alcuni negozi di quartiere hanno lasciato il posto a negozi di souvenir.",
          "fr": "En outre, certains commerces de quartier ont laissé la place à des boutiques de souvenirs."
        },
        {
          "speaker": "Marco",
          "original": "Il comune sta cercando di limitare i gruppi troppo numerosi e di promuovere itinerari meno conosciuti.",
          "fr": "La municipalité essaie de limiter les groupes trop nombreux et de promouvoir des itinéraires moins connus."
        },
        {
          "speaker": "Giulia",
          "original": "È una buona idea, purché i visitatori rispettino anche la vita quotidiana degli abitanti.",
          "fr": "C’est une bonne idée, à condition que les visiteurs respectent aussi la vie quotidienne des habitants."
        },
        {
          "speaker": "Marco",
          "original": "Certo. Viaggiare dovrebbe significare conoscere un luogo, non soltanto fotografarlo.",
          "fr": "Bien sûr. Voyager devrait signifier découvrir un lieu, pas seulement le photographier."
        },
        {
          "speaker": "Giulia",
          "original": "Potremmo consigliare ai nostri amici di visitare Cannaregio la mattina presto.",
          "fr": "Nous pourrions conseiller à nos amis de visiter Cannaregio tôt le matin."
        },
        {
          "speaker": "Marco",
          "original": "Ottimo! Così scopriranno una Venezia più tranquilla e autentica.",
          "fr": "Excellente idée ! Ainsi, ils découvriront une Venise plus calme et authentique."
        }
      ],
      "grammar": [
        {
          "title": "L’imperfetto per descrivere una situazione passata",
          "example": "Non riuscivo nemmeno a camminare.",
          "explanation": "L’imperfetto décrit une situation en cours ou un arrière-plan dans le passé. Riuscivo exprime ici une difficulté qui durait."
        },
        {
          "title": "Le présent avec ormai",
          "example": "Ormai la città è piena di visitatori.",
          "explanation": "Ormai signifie « désormais / à présent » et souligne un changement devenu habituel ou irréversible."
        },
        {
          "title": "Exprimer une opinion avec secondo me",
          "example": "Secondo me bisogna trovare un equilibrio.",
          "explanation": "Secondo me introduit un avis personnel. Bisogna + infinitif exprime une nécessité générale."
        },
        {
          "title": "La condition avec purché + subjonctif",
          "example": "Purché i visitatori rispettino la vita quotidiana.",
          "explanation": "Purché signifie « à condition que » et exige le subjonctif présent : rispettino."
        },
        {
          "title": "Le conditionnel pour suggérer",
          "example": "Potremmo consigliare ai nostri amici…",
          "explanation": "Potremmo est le conditionnel de potere. Il permet de faire une proposition avec tact."
        }
      ],
      "vocabulary": [
        {
          "term": "il fine settimana",
          "meaning": "le week-end",
          "kind": "expression"
        },
        {
          "term": "il visitatore",
          "meaning": "le visiteur",
          "kind": "nom masculin"
        },
        {
          "term": "il residente",
          "meaning": "l’habitant, le résident",
          "kind": "nom masculin"
        },
        {
          "term": "l’affitto",
          "meaning": "le loyer",
          "kind": "nom masculin"
        },
        {
          "term": "il negozio di quartiere",
          "meaning": "le commerce de quartier",
          "kind": "expression"
        },
        {
          "term": "lasciare il posto a",
          "meaning": "laisser la place à",
          "kind": "expression"
        },
        {
          "term": "il comune",
          "meaning": "la municipalité",
          "kind": "nom masculin"
        },
        {
          "term": "promuovere",
          "meaning": "promouvoir",
          "kind": "verbe"
        },
        {
          "term": "purché",
          "meaning": "à condition que",
          "kind": "conjonction"
        },
        {
          "term": "autentico",
          "meaning": "authentique",
          "kind": "adjectif"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle expression introduit une opinion personnelle ?",
          "options": [
            "a causa di",
            "secondo me",
            "purché"
          ],
          "accepted": [
            "secondo me"
          ],
          "explanation": "Secondo me signifie « selon moi »."
        },
        {
          "type": "text",
          "question": "Complétez : « à condition que les visiteurs respectent » : purché i visitatori ___.",
          "prompt": "",
          "accepted": [
            "rispettino"
          ],
          "solution": "rispettino",
          "explanation": "rispettino"
        },
        {
          "type": "text",
          "question": "Traduisez « le loyer » en italien.",
          "prompt": "",
          "accepted": [
            "l'affitto",
            "l’affitto"
          ],
          "solution": "l'affitto",
          "explanation": "l'affitto"
        },
        {
          "type": "choice",
          "question": "Quel verbe signifie « promouvoir » ?",
          "options": [
            "promuovere",
            "consigliare",
            "lasciare"
          ],
          "accepted": [
            "promuovere"
          ],
          "explanation": "Promuovere signifie « promouvoir »."
        }
      ]
    },
    "2": {
      "title": "Préparer une réunion de travail",
      "setting": "Une équipe prépare la présentation d’un projet à Bologne.",
      "dialogue": [
        {
          "speaker": "Elena",
          "original": "Abbiamo ricevuto tutti i dati dal cliente oppure manca ancora qualcosa?",
          "fr": "Avons-nous reçu toutes les données du client ou manque-t-il encore quelque chose ?"
        },
        {
          "speaker": "Luca",
          "original": "Manca il rapporto sulle vendite dell’ultimo trimestre. Ho già scritto al responsabile.",
          "fr": "Il manque le rapport sur les ventes du dernier trimestre. J’ai déjà écrit au responsable."
        },
        {
          "speaker": "Elena",
          "original": "Speriamo che ce lo mandi entro domani, altrimenti dovremo modificare alcune diapositive.",
          "fr": "Espérons qu’il nous l’envoie d’ici demain, sinon nous devrons modifier quelques diapositives."
        },
        {
          "speaker": "Luca",
          "original": "Gli ho spiegato che la riunione con la direzione è stata anticipata a venerdì.",
          "fr": "Je lui ai expliqué que la réunion avec la direction avait été avancée à vendredi."
        },
        {
          "speaker": "Elena",
          "original": "Allora conviene dividere il lavoro. Io posso occuparmi della parte finanziaria.",
          "fr": "Alors, mieux vaut répartir le travail. Je peux m’occuper de la partie financière."
        },
        {
          "speaker": "Luca",
          "original": "Perfetto. Mi occuperò io dei risultati e preparerò anche una breve introduzione.",
          "fr": "Parfait. Je m’occuperai des résultats et je préparerai aussi une courte introduction."
        },
        {
          "speaker": "Elena",
          "original": "Prima di inviare la versione definitiva, dovremmo controllare insieme le cifre.",
          "fr": "Avant d’envoyer la version définitive, nous devrions vérifier les chiffres ensemble."
        },
        {
          "speaker": "Luca",
          "original": "Hai ragione. Non vorrei che ci fosse qualche errore proprio nella presentazione finale.",
          "fr": "Tu as raison. Je ne voudrais pas qu’il y ait une erreur justement dans la présentation finale."
        },
        {
          "speaker": "Elena",
          "original": "Possiamo incontrarci domani pomeriggio per fare una prova generale?",
          "fr": "Pouvons-nous nous retrouver demain après-midi pour faire une répétition générale ?"
        },
        {
          "speaker": "Luca",
          "original": "Certo, fissiamo alle quindici. Se il rapporto arriva prima, avremo anche il tempo di integrarlo.",
          "fr": "Bien sûr, fixons quinze heures. Si le rapport arrive avant, nous aurons aussi le temps de l’intégrer."
        }
      ],
      "grammar": [
        {
          "title": "Le passé composé avec avere",
          "example": "Abbiamo ricevuto tutti i dati.",
          "explanation": "Le passato prossimo se forme avec avere ou essere au présent et le participe passé. Ricevere donne ricevuto."
        },
        {
          "title": "Le subjonctif après sperare che",
          "example": "Speriamo che ce lo mandi entro domani.",
          "explanation": "Sperare che exprime un souhait ou une attente et appelle le subjonctif : mandi."
        },
        {
          "title": "Le futur simple pour une conséquence",
          "example": "Dovremo modificare alcune diapositive.",
          "explanation": "Dovremo est le futur de dovere. Il exprime ici une conséquence probable si les données n’arrivent pas."
        },
        {
          "title": "Le conditionnel pour un conseil",
          "example": "Dovremmo controllare insieme le cifre.",
          "explanation": "Dovremmo est le conditionnel de dovere et rend le conseil moins catégorique."
        },
        {
          "title": "Le pronom combiné ce lo",
          "example": "Speriamo che ce lo mandi.",
          "explanation": "Ce lo remplace « cela à nous ». Les pronoms combinés se placent avant le verbe conjugué."
        }
      ],
      "vocabulary": [
        {
          "term": "il rapporto",
          "meaning": "le rapport",
          "kind": "nom masculin"
        },
        {
          "term": "le vendite",
          "meaning": "les ventes",
          "kind": "nom féminin pluriel"
        },
        {
          "term": "il trimestre",
          "meaning": "le trimestre",
          "kind": "nom masculin"
        },
        {
          "term": "il responsabile",
          "meaning": "le responsable",
          "kind": "nom masculin"
        },
        {
          "term": "la diapositiva",
          "meaning": "la diapositive",
          "kind": "nom féminin"
        },
        {
          "term": "la direzione",
          "meaning": "la direction",
          "kind": "nom féminin"
        },
        {
          "term": "occuparsi di",
          "meaning": "s’occuper de",
          "kind": "verbe pronominal"
        },
        {
          "term": "la versione definitiva",
          "meaning": "la version définitive",
          "kind": "expression"
        },
        {
          "term": "la prova generale",
          "meaning": "la répétition générale",
          "kind": "expression"
        },
        {
          "term": "integrare",
          "meaning": "intégrer",
          "kind": "verbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle forme exprime un conseil atténué ?",
          "options": [
            "dobbiamo",
            "dovremmo",
            "dovremo"
          ],
          "accepted": [
            "dovremmo"
          ],
          "explanation": "Dovremmo est le conditionnel de dovere."
        },
        {
          "type": "text",
          "question": "Complétez : « Nous espérons qu’il nous l’envoie » : Speriamo che ce lo ___.",
          "prompt": "",
          "accepted": [
            "mandi"
          ],
          "solution": "mandi",
          "explanation": "mandi"
        },
        {
          "type": "text",
          "question": "Traduisez « le rapport » en italien.",
          "prompt": "",
          "accepted": [
            "il rapporto"
          ],
          "solution": "il rapporto",
          "explanation": "il rapporto"
        },
        {
          "type": "choice",
          "question": "Que signifie occuparsi di ?",
          "options": [
            "s’occuper de",
            "se dépêcher",
            "se souvenir de"
          ],
          "accepted": [
            "s’occuper de"
          ],
          "explanation": "Occuparsi di signifie « s’occuper de »."
        }
      ]
    },
    "3": {
      "title": "Résoudre un problème de location",
      "setting": "Un locataire appelle l’agence immobilière à Florence.",
      "dialogue": [
        {
          "speaker": "Andrea",
          "original": "Buongiorno, chiamo per segnalare un problema nell’appartamento che ho affittato.",
          "fr": "Bonjour, j’appelle pour signaler un problème dans l’appartement que j’ai loué."
        },
        {
          "speaker": "Agente",
          "original": "Mi dica pure. Di che cosa si tratta?",
          "fr": "Je vous écoute. De quoi s’agit-il ?"
        },
        {
          "speaker": "Andrea",
          "original": "Da ieri sera il riscaldamento non funziona e in casa fa piuttosto freddo.",
          "fr": "Depuis hier soir, le chauffage ne fonctionne pas et il fait plutôt froid dans l’appartement."
        },
        {
          "speaker": "Agente",
          "original": "Mi dispiace. Ha già controllato il termostato e l’interruttore generale?",
          "fr": "Je suis désolée. Avez-vous déjà vérifié le thermostat et l’interrupteur général ?"
        },
        {
          "speaker": "Andrea",
          "original": "Sì, ho seguito le istruzioni, ma il problema non si è risolto.",
          "fr": "Oui, j’ai suivi les instructions, mais le problème ne s’est pas résolu."
        },
        {
          "speaker": "Agente",
          "original": "In tal caso contatteremo il tecnico e le faremo sapere quando potrà passare.",
          "fr": "Dans ce cas, nous contacterons le technicien et nous vous ferons savoir quand il pourra passer."
        },
        {
          "speaker": "Andrea",
          "original": "Sarebbe possibile fissare un appuntamento per domani mattina?",
          "fr": "Serait-il possible de fixer un rendez-vous pour demain matin ?"
        },
        {
          "speaker": "Agente",
          "original": "Verifico subito la disponibilità. Il tecnico dovrebbe essere libero verso le dieci.",
          "fr": "Je vérifie tout de suite les disponibilités. Le technicien devrait être libre vers dix heures."
        },
        {
          "speaker": "Andrea",
          "original": "Va bene. Le chiedo soltanto di avvisarmi se dovesse esserci un ritardo.",
          "fr": "Très bien. Je vous demande simplement de me prévenir s’il devait y avoir du retard."
        },
        {
          "speaker": "Agente",
          "original": "Certamente. Le invierò un messaggio appena avrò una conferma.",
          "fr": "Certainement. Je vous enverrai un message dès que j’aurai une confirmation."
        }
      ],
      "grammar": [
        {
          "title": "La proposition relative avec che",
          "example": "L’appartamento che ho affittato.",
          "explanation": "Che est un pronom relatif invariable qui reprend un nom et introduit une proposition relative."
        },
        {
          "title": "Exprimer une durée avec da",
          "example": "Da ieri sera il riscaldamento non funziona.",
          "explanation": "Da + repère temporel indique depuis quand une situation a commencé et continue dans le présent."
        },
        {
          "title": "Le passé composé pronominal",
          "example": "Il problema non si è risolto.",
          "explanation": "Les verbes pronominaux au passato prossimo se conjuguent avec essere ; le participe s’accorde avec le sujet."
        },
        {
          "title": "Le conditionnel de politesse",
          "example": "Sarebbe possibile fissare un appuntamento?",
          "explanation": "Sarebbe est le conditionnel de essere. Il permet de formuler une demande polie."
        },
        {
          "title": "La subordonnée temporelle avec appena",
          "example": "Appena avrò una conferma.",
          "explanation": "Dans une proposition temporelle qui renvoie à une action future, appena peut être suivi du futur simple ; avrò est ici le futur de avere."
        }
      ],
      "vocabulary": [
        {
          "term": "segnalare",
          "meaning": "signaler",
          "kind": "verbe"
        },
        {
          "term": "l’appartamento",
          "meaning": "l’appartement",
          "kind": "nom masculin"
        },
        {
          "term": "il riscaldamento",
          "meaning": "le chauffage",
          "kind": "nom masculin"
        },
        {
          "term": "il termostato",
          "meaning": "le thermostat",
          "kind": "nom masculin"
        },
        {
          "term": "l’interruttore",
          "meaning": "l’interrupteur",
          "kind": "nom masculin"
        },
        {
          "term": "seguire le istruzioni",
          "meaning": "suivre les instructions",
          "kind": "expression"
        },
        {
          "term": "risolversi",
          "meaning": "se résoudre",
          "kind": "verbe pronominal"
        },
        {
          "term": "il tecnico",
          "meaning": "le technicien",
          "kind": "nom masculin"
        },
        {
          "term": "la disponibilità",
          "meaning": "la disponibilité",
          "kind": "nom féminin"
        },
        {
          "term": "un ritardo",
          "meaning": "un retard",
          "kind": "nom masculin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle préposition indique depuis quand le chauffage ne fonctionne pas ?",
          "options": [
            "da",
            "per",
            "fra"
          ],
          "accepted": [
            "da"
          ],
          "explanation": "Da indique le point de départ d’une situation toujours en cours."
        },
        {
          "type": "text",
          "question": "Complétez : « Il problème ne s’est pas résolu » : Il problema non si è ___.",
          "prompt": "",
          "accepted": [
            "risolto"
          ],
          "solution": "risolto",
          "explanation": "risolto"
        },
        {
          "type": "text",
          "question": "Traduisez « le chauffage » en italien.",
          "prompt": "",
          "accepted": [
            "il riscaldamento"
          ],
          "solution": "il riscaldamento",
          "explanation": "il riscaldamento"
        },
        {
          "type": "choice",
          "question": "Quelle formule est la plus polie pour demander un rendez-vous ?",
          "options": [
            "Fissa un appuntamento!",
            "Sarebbe possibile fissare un appuntamento?",
            "Devi fissare un appuntamento."
          ],
          "accepted": [
            "Sarebbe possibile fissare un appuntamento?"
          ],
          "explanation": "Le conditionnel rend la demande plus courtoise."
        }
      ]
    },
    "4": {
      "title": "Réagir à un retard de train",
      "setting": "Une voyageuse demande des informations à la gare de Milan.",
      "dialogue": [
        {
          "speaker": "Passeggera",
          "original": "Scusi, il treno per Torino è in ritardo di quasi un’ora. Sa dirmi perché?",
          "fr": "Excusez-moi, le train pour Turin a presque une heure de retard. Pouvez-vous me dire pourquoi ?"
        },
        {
          "speaker": "Addetto",
          "original": "C’è stato un guasto sulla linea e stiamo aspettando l’autorizzazione a ripartire.",
          "fr": "Il y a eu une panne sur la ligne et nous attendons l’autorisation de repartir."
        },
        {
          "speaker": "Passeggera",
          "original": "Ho una coincidenza a Torino per Aosta. Temo di perderla.",
          "fr": "J’ai une correspondance à Turin pour Aoste. J’ai peur de la manquer."
        },
        {
          "speaker": "Addetto",
          "original": "Capisco. Se perde la coincidenza, potrà prendere il treno successivo senza pagare un altro biglietto.",
          "fr": "Je comprends. Si vous manquez la correspondance, vous pourrez prendre le train suivant sans payer un autre billet."
        },
        {
          "speaker": "Passeggera",
          "original": "E se arrivassi a destinazione con più di un’ora di ritardo, avrei diritto a un rimborso?",
          "fr": "Et si j’arrivais à destination avec plus d’une heure de retard, aurais-je droit à un remboursement ?"
        },
        {
          "speaker": "Addetto",
          "original": "Dipende dalla durata effettiva del ritardo e dalle condizioni della compagnia ferroviaria.",
          "fr": "Cela dépend de la durée réelle du retard et des conditions de la compagnie ferroviaire."
        },
        {
          "speaker": "Passeggera",
          "original": "Dove posso trovare queste informazioni? Sul sito non sono riuscita a capirlo bene.",
          "fr": "Où puis-je trouver ces informations ? Sur le site, je n’ai pas réussi à bien comprendre."
        },
        {
          "speaker": "Addetto",
          "original": "Può consultare la sezione dedicata ai rimborsi oppure rivolgersi all’ufficio assistenza.",
          "fr": "Vous pouvez consulter la rubrique consacrée aux remboursements ou vous adresser au service d’assistance."
        },
        {
          "speaker": "Passeggera",
          "original": "Grazie. Almeno adesso so come comportarmi se perdo la coincidenza.",
          "fr": "Merci. Au moins, maintenant je sais comment réagir si je manque la correspondance."
        },
        {
          "speaker": "Addetto",
          "original": "Mi dispiace per il disagio. Le auguro comunque buon viaggio.",
          "fr": "Je suis désolé pour ce désagrément. Je vous souhaite malgré tout bon voyage."
        }
      ],
      "grammar": [
        {
          "title": "La forme passée de esserci : c’è stato",
          "example": "C’è stato un guasto sulla linea.",
          "explanation": "C’è stato est la forme au passé composé de esserci au singulier ; c’è stata s’accorde avec un nom féminin."
        },
        {
          "title": "La condition réelle avec se + présent",
          "example": "Se perde la coincidenza, potrà prendere il treno successivo.",
          "explanation": "Dans une condition possible, se est suivi du présent ; la conséquence peut être au futur."
        },
        {
          "title": "L’hypothèse avec le conditionnel",
          "example": "Avrei diritto a un rimborso?",
          "explanation": "Avrei est le conditionnel de avere. Il sert à évoquer une situation hypothétique ou à poser une question avec prudence."
        },
        {
          "title": "Exprimer une dépendance avec dipendere da",
          "example": "Dipende dalla durata effettiva.",
          "explanation": "Dipendere da signifie « dépendre de ». La préposition da se contracte avec l’article : da + la = dalla."
        },
        {
          "title": "Le passé composé avec riuscire a",
          "example": "Non sono riuscita a capirlo bene.",
          "explanation": "Riuscire a signifie « parvenir à ». Au passé composé, il se conjugue avec essere et le participe s’accorde avec le sujet."
        }
      ],
      "vocabulary": [
        {
          "term": "il ritardo",
          "meaning": "le retard",
          "kind": "nom masculin"
        },
        {
          "term": "il guasto",
          "meaning": "la panne",
          "kind": "nom masculin"
        },
        {
          "term": "la linea",
          "meaning": "la ligne",
          "kind": "nom féminin"
        },
        {
          "term": "la coincidenza",
          "meaning": "la correspondance",
          "kind": "nom féminin"
        },
        {
          "term": "perdere",
          "meaning": "manquer, perdre",
          "kind": "verbe"
        },
        {
          "term": "la destinazione",
          "meaning": "la destination",
          "kind": "nom féminin"
        },
        {
          "term": "il rimborso",
          "meaning": "le remboursement",
          "kind": "nom masculin"
        },
        {
          "term": "la compagnia ferroviaria",
          "meaning": "la compagnie ferroviaire",
          "kind": "expression"
        },
        {
          "term": "l’ufficio assistenza",
          "meaning": "le service d’assistance",
          "kind": "expression"
        },
        {
          "term": "il disagio",
          "meaning": "le désagrément",
          "kind": "nom masculin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Comment dit-on « une correspondance » ?",
          "options": [
            "la coincidenza",
            "il guasto",
            "il rimborso"
          ],
          "accepted": [
            "la coincidenza"
          ],
          "explanation": "La coincidenza est une correspondance."
        },
        {
          "type": "text",
          "question": "Complétez : « Si vous manquez la correspondance, vous pourrez… » : Se perde la coincidenza, ___ prendere…",
          "prompt": "",
          "accepted": [
            "potrà"
          ],
          "solution": "potrà",
          "explanation": "potrà"
        },
        {
          "type": "text",
          "question": "Traduisez « le désagrément » en italien.",
          "prompt": "",
          "accepted": [
            "il disagio"
          ],
          "solution": "il disagio",
          "explanation": "il disagio"
        },
        {
          "type": "choice",
          "question": "Quelle contraction correspond à da + la ?",
          "options": [
            "della",
            "dalla",
            "alla"
          ],
          "accepted": [
            "dalla"
          ],
          "explanation": "Da + la donne dalla."
        }
      ]
    },
    "5": {
      "title": "Débattre d’un livre",
      "setting": "Un club de lecture échange ses impressions après avoir lu un roman italien.",
      "dialogue": [
        {
          "speaker": "Sara",
          "original": "Hai finito il romanzo di cui parlavamo la settimana scorsa?",
          "fr": "As-tu terminé le roman dont nous parlions la semaine dernière ?"
        },
        {
          "speaker": "Paolo",
          "original": "Sì, l’ho letto tutto d’un fiato. All’inizio mi sembrava un po’ lento, ma poi mi ha coinvolto.",
          "fr": "Oui, je l’ai lu d’une traite. Au début, il me semblait un peu lent, mais ensuite il m’a captivé."
        },
        {
          "speaker": "Sara",
          "original": "A me è piaciuto soprattutto il modo in cui l’autrice descrive i rapporti familiari.",
          "fr": "J’ai surtout aimé la manière dont l’autrice décrit les relations familiales."
        },
        {
          "speaker": "Paolo",
          "original": "Anch’io. I personaggi sono credibili, anche se a volte prendono decisioni difficili da capire.",
          "fr": "Moi aussi. Les personnages sont crédibles, même s’ils prennent parfois des décisions difficiles à comprendre."
        },
        {
          "speaker": "Sara",
          "original": "Secondo te il finale è coerente con il resto della storia?",
          "fr": "Selon toi, la fin est-elle cohérente avec le reste de l’histoire ?"
        },
        {
          "speaker": "Paolo",
          "original": "Direi di sì, anche se avrei preferito che alcuni aspetti fossero sviluppati meglio.",
          "fr": "Je dirais que oui, même si j’aurais préféré que certains aspects soient davantage développés."
        },
        {
          "speaker": "Sara",
          "original": "Forse l’autrice voleva lasciare spazio all’interpretazione del lettore.",
          "fr": "Peut-être que l’autrice voulait laisser de la place à l’interprétation du lecteur."
        },
        {
          "speaker": "Paolo",
          "original": "È possibile. In ogni caso, il libro mi ha fatto riflettere su quanto il passato influenzi le nostre scelte.",
          "fr": "C’est possible. En tout cas, le livre m’a fait réfléchir à quel point le passé influence nos choix."
        },
        {
          "speaker": "Sara",
          "original": "Dovremmo proporlo anche agli altri membri del gruppo per il prossimo incontro.",
          "fr": "Nous devrions aussi le proposer aux autres membres du groupe pour la prochaine rencontre."
        },
        {
          "speaker": "Paolo",
          "original": "Volentieri. Potremmo prepararci qualche domanda per rendere la discussione più interessante.",
          "fr": "Avec plaisir. Nous pourrions préparer quelques questions pour rendre la discussion plus intéressante."
        }
      ],
      "grammar": [
        {
          "title": "Le pronom relatif cui avec une préposition",
          "example": "Il romanzo di cui parlavamo.",
          "explanation": "Cui s’emploie après une préposition pour reprendre un antécédent : di cui = « dont / au sujet duquel »."
        },
        {
          "title": "Le passé composé avec le pronom l’",
          "example": "L’ho letto tutto d’un fiato.",
          "explanation": "Le pronom direct lo devient l’ devant ho. Le participe passé peut s’accorder avec le COD placé avant : l’ho letta pour un nom féminin."
        },
        {
          "title": "Le subjonctif après préférer que",
          "example": "Avrei preferito che alcuni aspetti fossero sviluppati meglio.",
          "explanation": "Preferire che appelle le subjonctif. Fossero est l’imparfait du subjonctif de essere."
        },
        {
          "title": "Exprimer une concession avec anche se",
          "example": "Anche se a volte prendono decisioni difficili.",
          "explanation": "Anche se signifie « même si ». Il peut être suivi de l’indicatif pour présenter un fait."
        },
        {
          "title": "Exprimer une conséquence avec far riflettere",
          "example": "Il libro mi ha fatto riflettere.",
          "explanation": "Fare + infinitif signifie « faire faire ». Le pronom mi indique la personne qui réfléchit."
        }
      ],
      "vocabulary": [
        {
          "term": "il romanzo",
          "meaning": "le roman",
          "kind": "nom masculin"
        },
        {
          "term": "tutto d’un fiato",
          "meaning": "d’une traite",
          "kind": "expression"
        },
        {
          "term": "coinvolgere",
          "meaning": "captiver, impliquer",
          "kind": "verbe"
        },
        {
          "term": "l’autrice",
          "meaning": "l’autrice",
          "kind": "nom féminin"
        },
        {
          "term": "il rapporto familiare",
          "meaning": "la relation familiale",
          "kind": "expression"
        },
        {
          "term": "credibile",
          "meaning": "crédible",
          "kind": "adjectif"
        },
        {
          "term": "coerente",
          "meaning": "cohérent",
          "kind": "adjectif"
        },
        {
          "term": "l’interpretazione",
          "meaning": "l’interprétation",
          "kind": "nom féminin"
        },
        {
          "term": "riflettere su",
          "meaning": "réfléchir à",
          "kind": "verbe"
        },
        {
          "term": "la discussione",
          "meaning": "la discussion",
          "kind": "nom féminin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle expression signifie « d’une traite » ?",
          "options": [
            "tutto d’un fiato",
            "a poco a poco",
            "in ogni caso"
          ],
          "accepted": [
            "tutto d’un fiato"
          ],
          "explanation": "Tutto d’un fiato signifie « d’une traite »."
        },
        {
          "type": "text",
          "question": "Complétez : « le roman dont nous parlions » : il romanzo ___ parlavamo.",
          "prompt": "Il romanzo ___ parlavamo.",
          "accepted": [
            "di cui"
          ],
          "solution": "di cui",
          "explanation": "di cui"
        },
        {
          "type": "text",
          "question": "Traduisez « crédible » en italien.",
          "prompt": "",
          "accepted": [
            "credibile"
          ],
          "solution": "credibile",
          "explanation": "credibile"
        },
        {
          "type": "choice",
          "question": "Quelle forme est le subjonctif imparfait de essere à la troisième personne du pluriel ?",
          "options": [
            "sono",
            "fossero",
            "sarebbero"
          ],
          "accepted": [
            "fossero"
          ],
          "explanation": "Fossero est l’imparfait du subjonctif de essere."
        }
      ]
    }
  }
},
  russian: {
  "A0": {
    "1": {
      "title": "Познакомиться с соседом",
      "setting": "Два человека знакомятся в языковой школе в Москве.",
      "dialogue": [
        {
          "speaker": "Анна",
          "original": "Здравствуйте! Меня зовут Анна. А вас?",
          "latin": "Zdravstvuyte! Menya zovut Anna. A vas?",
          "fr": "Bonjour ! Je m’appelle Anna. Et vous ?"
        },
        {
          "speaker": "Павел",
          "original": "Меня зовут Павел. Очень приятно.",
          "latin": "Menya zovut Pavel. Ochen priyatno.",
          "fr": "Je m’appelle Pavel. Enchanté."
        },
        {
          "speaker": "Анна",
          "original": "Вы из Москвы?",
          "latin": "Vy iz Moskvy?",
          "fr": "Vous êtes de Moscou ?"
        },
        {
          "speaker": "Павел",
          "original": "Нет, я из Казани, но сейчас живу здесь.",
          "latin": "Net, ya iz Kazani, no seychas zhivu zdes.",
          "fr": "Non, je viens de Kazan, mais j’habite ici maintenant."
        },
        {
          "speaker": "Анна",
          "original": "Вы давно здесь живёте?",
          "latin": "Vy davno zdes zhivyote?",
          "fr": "Vous habitez ici depuis longtemps ?"
        },
        {
          "speaker": "Павел",
          "original": "Только две недели. Я приехал по работе.",
          "latin": "Tolko dve nedeli. Ya priekhal po rabote.",
          "fr": "Depuis seulement deux semaines. Je suis venu pour le travail."
        },
        {
          "speaker": "Анна",
          "original": "Вы учите русский язык?",
          "latin": "Vy uchite russkiy yazyk?",
          "fr": "Vous apprenez le russe ?"
        },
        {
          "speaker": "Павел",
          "original": "Да, каждый вечер. Но говорить пока трудно.",
          "latin": "Da, kazhdyy vecher. No govorit poka trudno.",
          "fr": "Oui, tous les soirs. Mais parler est encore difficile."
        },
        {
          "speaker": "Анна",
          "original": "Не волнуйтесь, здесь все помогают друг другу.",
          "latin": "Ne volnuytes, zdes vse pomogayut drug drugu.",
          "fr": "Ne vous inquiétez pas, ici tout le monde s’entraide."
        },
        {
          "speaker": "Павел",
          "original": "Спасибо! Надеюсь, скоро буду говорить лучше.",
          "latin": "Spasibo! Nadeyus, skoro budu govorit luchshe.",
          "fr": "Merci ! J’espère que bientôt je parlerai mieux."
        }
      ],
      "grammar": [
        {
          "title": "Se présenter avec меня зовут",
          "example": "Меня зовут Анна.",
          "explanation": "Меня (à moi) + зовут (on appelle) est la formule habituelle pour dire son prénom."
        },
        {
          "title": "Dire son origine avec из",
          "example": "Я из Казани.",
          "explanation": "Из signifie « de » pour indiquer la provenance. Le nom de ville prend ici le génitif : Казань → Казани."
        },
        {
          "title": "Le présent de жить",
          "example": "Я живу здесь.",
          "explanation": "Жить se conjugue : я живу, ты живёшь, он/она живёт. Le verbe s’accorde avec le sujet."
        },
        {
          "title": "Exprimer une durée avec давно",
          "example": "Вы давно здесь живёте?",
          "explanation": "Давно signifie « depuis longtemps ». Dans cette question, le présent décrit une situation commencée dans le passé et toujours vraie."
        },
        {
          "title": "Exprimer une action future avec буду + infinitif",
          "example": "Буду говорить лучше.",
          "explanation": "Буду est le futur de быть. Буду + infinitif forme le futur imperfectif : « je parlerai »."
        }
      ],
      "vocabulary": [
        {
          "term": "здравствуйте",
          "latin": "zdravstvuyte",
          "meaning": "bonjour (formel)",
          "kind": "formule"
        },
        {
          "term": "меня зовут",
          "latin": "menya zovut",
          "meaning": "je m’appelle",
          "kind": "expression"
        },
        {
          "term": "приятно",
          "latin": "priyatno",
          "meaning": "agréable, ravi",
          "kind": "adverbe"
        },
        {
          "term": "город",
          "latin": "gorod",
          "meaning": "ville",
          "kind": "nom masculin"
        },
        {
          "term": "сейчас",
          "latin": "seychas",
          "meaning": "maintenant",
          "kind": "adverbe"
        },
        {
          "term": "жить",
          "latin": "zhit",
          "meaning": "habiter, vivre",
          "kind": "verbe"
        },
        {
          "term": "неделя",
          "latin": "nedelya",
          "meaning": "semaine",
          "kind": "nom féminin"
        },
        {
          "term": "работа",
          "latin": "rabota",
          "meaning": "travail",
          "kind": "nom féminin"
        },
        {
          "term": "учить",
          "latin": "uchit",
          "meaning": "apprendre, étudier",
          "kind": "verbe"
        },
        {
          "term": "спасибо",
          "latin": "spasibo",
          "meaning": "merci",
          "kind": "formule"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle expression signifie « je m’appelle » ?",
          "options": [
            "Я из…",
            "Меня зовут…",
            "Я живу…"
          ],
          "accepted": [
            "Меня зовут…"
          ],
          "explanation": "Меня зовут introduit le prénom."
        },
        {
          "type": "text",
          "question": "Complétez : « Je viens de Kazan. » Я ___ Казани.",
          "prompt": "",
          "accepted": [
            "из"
          ],
          "solution": "из",
          "explanation": "из"
        },
        {
          "type": "text",
          "question": "Traduisez « merci » en russe.",
          "prompt": "",
          "accepted": [
            "спасибо"
          ],
          "solution": "спасибо",
          "explanation": "спасибо"
        },
        {
          "type": "choice",
          "question": "Quel mot signifie « maintenant » ?",
          "options": [
            "давно",
            "сейчас",
            "скоро"
          ],
          "accepted": [
            "сейчас"
          ],
          "explanation": "Сейчас signifie « maintenant »."
        }
      ]
    },
    "2": {
      "title": "Заказать завтрак",
      "setting": "В кафе в Санкт-Петербурге.",
      "dialogue": [
        {
          "speaker": "Официант",
          "original": "Доброе утро! Что будете заказывать?",
          "latin": "Dobroye utro! Chto budete zakazyvat?",
          "fr": "Bonjour ! Qu’allez-vous commander ?"
        },
        {
          "speaker": "Гость",
          "original": "Кофе с молоком и омлет, пожалуйста.",
          "latin": "Kofe s molokom i omlet, pozhaluysta.",
          "fr": "Un café au lait et une omelette, s’il vous plaît."
        },
        {
          "speaker": "Официант",
          "original": "Хлеб будете?",
          "latin": "Khleb budete?",
          "fr": "Vous prendrez du pain ?"
        },
        {
          "speaker": "Гость",
          "original": "Да, два кусочка.",
          "latin": "Da, dva kusochka.",
          "fr": "Oui, deux morceaux."
        },
        {
          "speaker": "Официант",
          "original": "Что-нибудь ещё?",
          "latin": "Chto-nibud eshchyo?",
          "fr": "Autre chose ?"
        },
        {
          "speaker": "Гость",
          "original": "Нет, спасибо. Сколько это стоит?",
          "latin": "Net, spasibo. Skolko eto stoit?",
          "fr": "Non, merci. Combien cela coûte-t-il ?"
        },
        {
          "speaker": "Официант",
          "original": "Шестьсот рублей.",
          "latin": "Shestsot rubley.",
          "fr": "Six cents roubles."
        },
        {
          "speaker": "Гость",
          "original": "Можно оплатить картой?",
          "latin": "Mozhno oplatit kartoy?",
          "fr": "Peut-on payer par carte ?"
        },
        {
          "speaker": "Официант",
          "original": "Конечно. Терминал здесь.",
          "latin": "Konechno. Terminal zdes.",
          "fr": "Bien sûr. Le terminal est ici."
        },
        {
          "speaker": "Гость",
          "original": "Отлично, спасибо. Хорошего дня!",
          "latin": "Otlichno, spasibo. Khoroshego dnya!",
          "fr": "Parfait, merci. Bonne journée !"
        }
      ],
      "grammar": [
        {
          "title": "Commander avec пожалуйста",
          "example": "Кофе с молоком, пожалуйста.",
          "explanation": "Пожалуйста rend la demande polie et correspond à « s’il vous plaît »."
        },
        {
          "title": "Exprimer l’accompagnement avec с",
          "example": "Кофе с молоком.",
          "explanation": "С signifie « avec » et demande l’instrumental : молоко → молоком."
        },
        {
          "title": "Le futur de быть pour proposer",
          "example": "Что будете заказывать?",
          "explanation": "Будете est le futur de быть à la deuxième personne du pluriel. Avec un infinitif, il sert à demander ce que la personne va faire."
        },
        {
          "title": "Demander un prix avec сколько",
          "example": "Сколько это стоит?",
          "explanation": "Сколько signifie « combien ». Стоить signifie « coûter »."
        },
        {
          "title": "La possibilité avec можно",
          "example": "Можно оплатить картой?",
          "explanation": "Можно + infinitif sert à demander si une action est possible ou autorisée."
        }
      ],
      "vocabulary": [
        {
          "term": "доброе утро",
          "latin": "dobroye utro",
          "meaning": "bonjour (le matin)",
          "kind": "formule"
        },
        {
          "term": "заказывать",
          "latin": "zakazyvat",
          "meaning": "commander",
          "kind": "verbe"
        },
        {
          "term": "кофе",
          "latin": "kofe",
          "meaning": "café",
          "kind": "nom masculin"
        },
        {
          "term": "молоко",
          "latin": "moloko",
          "meaning": "lait",
          "kind": "nom neutre"
        },
        {
          "term": "хлеб",
          "latin": "khleb",
          "meaning": "pain",
          "kind": "nom masculin"
        },
        {
          "term": "кусочек",
          "latin": "kusochek",
          "meaning": "morceau",
          "kind": "nom masculin"
        },
        {
          "term": "ещё",
          "latin": "eshchyo",
          "meaning": "encore, autre",
          "kind": "adverbe"
        },
        {
          "term": "стоить",
          "latin": "stoit",
          "meaning": "coûter",
          "kind": "verbe"
        },
        {
          "term": "оплатить",
          "latin": "oplatit",
          "meaning": "payer, régler",
          "kind": "verbe"
        },
        {
          "term": "карта",
          "latin": "karta",
          "meaning": "carte",
          "kind": "nom féminin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie можно ?",
          "options": [
            "combien",
            "on peut / est-il possible",
            "merci"
          ],
          "accepted": [
            "on peut / est-il possible"
          ],
          "explanation": "Можно + infinitif demande une possibilité."
        },
        {
          "type": "text",
          "question": "Complétez : « café au lait » : кофе ___ молоком.",
          "prompt": "",
          "accepted": [
            "с"
          ],
          "solution": "с",
          "explanation": "с"
        },
        {
          "type": "text",
          "question": "Traduisez « combien cela coûte ? »",
          "prompt": "",
          "accepted": [
            "Сколько это стоит?"
          ],
          "solution": "Сколько это стоит?",
          "explanation": "Сколько это стоит?"
        },
        {
          "type": "choice",
          "question": "Quel mot signifie « pain » ?",
          "options": [
            "молоко",
            "хлеб",
            "кофе"
          ],
          "accepted": [
            "хлеб"
          ],
          "explanation": "Хлеб signifie « pain »."
        }
      ]
    },
    "3": {
      "title": "Найти дорогу к музею",
      "setting": "Турист спрашивает дорогу в центре города.",
      "dialogue": [
        {
          "speaker": "Турист",
          "original": "Извините, как пройти к Русскому музею?",
          "latin": "Izvinite, kak proyti k Russkomu muzeyu?",
          "fr": "Excusez-moi, comment aller au Musée russe ?"
        },
        {
          "speaker": "Жительница",
          "original": "Идите прямо до светофора.",
          "latin": "Idite pryamo do svetofora.",
          "fr": "Allez tout droit jusqu’au feu."
        },
        {
          "speaker": "Турист",
          "original": "Это далеко отсюда?",
          "latin": "Eto daleko otsyuda?",
          "fr": "Est-ce loin d’ici ?"
        },
        {
          "speaker": "Жительница",
          "original": "Нет, примерно десять минут пешком.",
          "latin": "Net, primerno desyat minut peshkom.",
          "fr": "Non, environ dix minutes à pied."
        },
        {
          "speaker": "Турист",
          "original": "Потом нужно повернуть направо?",
          "latin": "Potom nuzhno povernut napravo?",
          "fr": "Ensuite, faut-il tourner à droite ?"
        },
        {
          "speaker": "Жительница",
          "original": "Да, после светофора поверните направо.",
          "latin": "Da, posle svetofora poverните napravo.",
          "fr": "Oui, après le feu, tournez à droite."
        },
        {
          "speaker": "Турист",
          "original": "Музей будет слева?",
          "latin": "Muzey budet sleva?",
          "fr": "Le musée sera à gauche ?"
        },
        {
          "speaker": "Жительница",
          "original": "Да, рядом с большим парком.",
          "latin": "Da, ryadom s bolshim parkom.",
          "fr": "Oui, à côté du grand parc."
        },
        {
          "speaker": "Турист",
          "original": "Большое спасибо за помощь!",
          "latin": "Bolshoye spasibo za pomoshch!",
          "fr": "Merci beaucoup pour votre aide !"
        },
        {
          "speaker": "Жительница",
          "original": "Пожалуйста. Хорошей прогулки!",
          "latin": "Pozhaluysta. Khoroshey progulki!",
          "fr": "Je vous en prie. Bonne promenade !"
        }
      ],
      "grammar": [
        {
          "title": "Demander un itinéraire avec как пройти",
          "example": "Как пройти к музею?",
          "explanation": "Как пройти signifie « comment aller / comment se rendre ». К indique la destination et demande le datif."
        },
        {
          "title": "Donner une instruction polie",
          "example": "Идите прямо.",
          "explanation": "Идите est l’impératif poli de идти : « allez ». Прямо signifie « tout droit »."
        },
        {
          "title": "Exprimer une limite avec до",
          "example": "До светофора.",
          "explanation": "До signifie « jusqu’à » et est suivi du génitif : светофор → светофора."
        },
        {
          "title": "Indiquer une direction avec направо / налево",
          "example": "Поверните направо.",
          "explanation": "Направо signifie « à droite », налево « à gauche ». Ce sont des adverbes."
        },
        {
          "title": "La proximité avec рядом с",
          "example": "Рядом с большим парком.",
          "explanation": "Рядом с signifie « à côté de » et est suivi de l’instrumental : большой парк → большим парком."
        }
      ],
      "vocabulary": [
        {
          "term": "извините",
          "latin": "izvinite",
          "meaning": "excusez-moi",
          "kind": "formule"
        },
        {
          "term": "пройти",
          "latin": "proyti",
          "meaning": "aller à pied, passer",
          "kind": "verbe"
        },
        {
          "term": "прямо",
          "latin": "pryamo",
          "meaning": "tout droit",
          "kind": "adverbe"
        },
        {
          "term": "светофор",
          "latin": "svetofor",
          "meaning": "feu de circulation",
          "kind": "nom masculin"
        },
        {
          "term": "далеко",
          "latin": "daleko",
          "meaning": "loin",
          "kind": "adverbe"
        },
        {
          "term": "пешком",
          "latin": "peshkom",
          "meaning": "à pied",
          "kind": "adverbe"
        },
        {
          "term": "повернуть",
          "latin": "povernut",
          "meaning": "tourner",
          "kind": "verbe"
        },
        {
          "term": "направо",
          "latin": "napravo",
          "meaning": "à droite",
          "kind": "adverbe"
        },
        {
          "term": "слева",
          "latin": "sleva",
          "meaning": "à gauche",
          "kind": "adverbe"
        },
        {
          "term": "помощь",
          "latin": "pomoshch",
          "meaning": "aide",
          "kind": "nom féminin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie пешком ?",
          "options": [
            "en bus",
            "à pied",
            "à droite"
          ],
          "accepted": [
            "à pied"
          ],
          "explanation": "Пешком signifie « à pied »."
        },
        {
          "type": "text",
          "question": "Complétez : « Allez tout droit. » Идите ___.",
          "prompt": "",
          "accepted": [
            "прямо"
          ],
          "solution": "прямо",
          "explanation": "прямо"
        },
        {
          "type": "text",
          "question": "Traduisez « à droite ».",
          "prompt": "",
          "accepted": [
            "направо"
          ],
          "solution": "направо",
          "explanation": "направо"
        },
        {
          "type": "choice",
          "question": "Quelle expression signifie « à côté de » ?",
          "options": [
            "рядом с",
            "до",
            "после"
          ],
          "accepted": [
            "рядом с"
          ],
          "explanation": "Рядом с signifie « à côté de »."
        }
      ]
    },
    "4": {
      "title": "Купить билет на поезд",
      "setting": "На вокзале турист покупает билет до Нижнего Новгорода.",
      "dialogue": [
        {
          "speaker": "Пассажир",
          "original": "Здравствуйте. Мне нужен билет до Нижнего Новгорода.",
          "latin": "Zdravstvuyte. Mne nuzhen bilet do Nizhnego Novgoroda.",
          "fr": "Bonjour. Il me faut un billet pour Nijni Novgorod."
        },
        {
          "speaker": "Кассир",
          "original": "На сегодня или на завтра?",
          "latin": "Na segodnya ili na zavtra?",
          "fr": "Pour aujourd’hui ou demain ?"
        },
        {
          "speaker": "Пассажир",
          "original": "На завтра утром, пожалуйста.",
          "latin": "Na zavtra utrom, pozhaluysta.",
          "fr": "Pour demain matin, s’il vous plaît."
        },
        {
          "speaker": "Кассир",
          "original": "Есть поезд в восемь часов и в десять тридцать.",
          "latin": "Yest poyezd v vosem chasov i v desyat tridtsat.",
          "fr": "Il y a un train à huit heures et à dix heures trente."
        },
        {
          "speaker": "Пассажир",
          "original": "Сколько времени занимает поездка?",
          "latin": "Skolko vremeni zanimaet poyezdka?",
          "fr": "Combien de temps dure le trajet ?"
        },
        {
          "speaker": "Кассир",
          "original": "Около четырёх часов.",
          "latin": "Okolo chetyryokh chasov.",
          "fr": "Environ quatre heures."
        },
        {
          "speaker": "Пассажир",
          "original": "Тогда один билет на восемь, пожалуйста.",
          "latin": "Togda odin bilet na vosem, pozhaluysta.",
          "fr": "Alors un billet pour celui de huit heures, s’il vous plaît."
        },
        {
          "speaker": "Кассир",
          "original": "Вам место у окна или у прохода?",
          "latin": "Vam mesto u okna ili u prokhoda?",
          "fr": "Une place près de la fenêtre ou du couloir ?"
        },
        {
          "speaker": "Пассажир",
          "original": "У окна, если можно. Сколько с меня?",
          "latin": "U okna, yesli mozhno. Skolko s menya?",
          "fr": "Près de la fenêtre, si possible. Combien vous dois-je ?"
        },
        {
          "speaker": "Кассир",
          "original": "Две тысячи рублей. Вот ваш билет.",
          "latin": "Dve tysyachi rubley. Vot vash bilet.",
          "fr": "Deux mille roubles. Voici votre billet."
        }
      ],
      "grammar": [
        {
          "title": "Exprimer le besoin avec мне нужен",
          "example": "Мне нужен билет.",
          "explanation": "Мне est le datif de я. Нужен s’accorde avec le nom masculin билет ; нужна avec un nom féminin."
        },
        {
          "title": "La destination avec до",
          "example": "Билет до Нижнего Новгорода.",
          "explanation": "До est suivi du génitif pour indiquer la destination : Нижний Новгород devient Нижнего Новгорода."
        },
        {
          "title": "Indiquer l’heure avec в",
          "example": "В восемь часов.",
          "explanation": "В + accusatif s’emploie pour indiquer une heure précise : в восемь часов."
        },
        {
          "title": "Demander une durée avec сколько времени",
          "example": "Сколько времени занимает поездка?",
          "explanation": "Занимать signifie « prendre (du temps) ». Сколько времени demande une durée."
        },
        {
          "title": "Exprimer une condition avec если",
          "example": "У окна, если можно.",
          "explanation": "Если signifie « si ». Можно signifie « c’est possible / permis »."
        }
      ],
      "vocabulary": [
        {
          "term": "пассажир",
          "latin": "passazhir",
          "meaning": "passager",
          "kind": "nom masculin"
        },
        {
          "term": "кассир",
          "latin": "kassir",
          "meaning": "guichetier",
          "kind": "nom masculin"
        },
        {
          "term": "билет",
          "latin": "bilet",
          "meaning": "billet",
          "kind": "nom masculin"
        },
        {
          "term": "поезд",
          "latin": "poyezd",
          "meaning": "train",
          "kind": "nom masculin"
        },
        {
          "term": "завтра",
          "latin": "zavtra",
          "meaning": "demain",
          "kind": "adverbe"
        },
        {
          "term": "утром",
          "latin": "utrom",
          "meaning": "le matin",
          "kind": "adverbe"
        },
        {
          "term": "поездка",
          "latin": "poyezdka",
          "meaning": "trajet, voyage",
          "kind": "nom féminin"
        },
        {
          "term": "около",
          "latin": "okolo",
          "meaning": "environ",
          "kind": "préposition"
        },
        {
          "term": "окно",
          "latin": "okno",
          "meaning": "fenêtre",
          "kind": "nom neutre"
        },
        {
          "term": "проход",
          "latin": "prokhod",
          "meaning": "couloir, passage",
          "kind": "nom masculin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quel mot signifie « train » ?",
          "options": [
            "билет",
            "поезд",
            "кассир"
          ],
          "accepted": [
            "поезд"
          ],
          "explanation": "Поезд signifie « train »."
        },
        {
          "type": "text",
          "question": "Complétez : « J’ai besoin d’un billet. » Мне ___ билет.",
          "prompt": "",
          "accepted": [
            "нужен"
          ],
          "solution": "нужен",
          "explanation": "нужен"
        },
        {
          "type": "text",
          "question": "Traduisez « demain ».",
          "prompt": "",
          "accepted": [
            "завтра"
          ],
          "solution": "завтра",
          "explanation": "завтра"
        },
        {
          "type": "choice",
          "question": "Quelle préposition introduit l’heure précise ?",
          "options": [
            "до",
            "в",
            "из"
          ],
          "accepted": [
            "в"
          ],
          "explanation": "В s’emploie devant l’heure."
        }
      ]
    },
    "5": {
      "title": "В аптеке",
      "setting": "Путешественница покупает лекарство в аптеке.",
      "dialogue": [
        {
          "speaker": "Покупательница",
          "original": "Здравствуйте. У меня болит горло и есть небольшой кашель.",
          "latin": "Zdravstvuyte. U menya bolit gorlo i yest nebolshoy kashel.",
          "fr": "Bonjour. J’ai mal à la gorge et une légère toux."
        },
        {
          "speaker": "Фармацевт",
          "original": "У вас есть температура?",
          "latin": "U vas yest temperatura?",
          "fr": "Avez-vous de la fièvre ?"
        },
        {
          "speaker": "Покупательница",
          "original": "Нет, температуры нет.",
          "latin": "Net, temperatury net.",
          "fr": "Non, je n’ai pas de fièvre."
        },
        {
          "speaker": "Фармацевт",
          "original": "Как давно вы плохо себя чувствуете?",
          "latin": "Kak davno vy plokho sebya chuvstvuyete?",
          "fr": "Depuis combien de temps vous sentez-vous mal ?"
        },
        {
          "speaker": "Покупательница",
          "original": "Со вчерашнего вечера.",
          "latin": "So vcherashnego vechera.",
          "fr": "Depuis hier soir."
        },
        {
          "speaker": "Фармацевт",
          "original": "Вот таблетки для горла. Принимайте их после еды.",
          "latin": "Vot tabletki dlya gorla. Prinimayte ikh posle yedy.",
          "fr": "Voici des comprimés pour la gorge. Prenez-les après les repas."
        },
        {
          "speaker": "Покупательница",
          "original": "Сколько раз в день?",
          "latin": "Skolko raz v den?",
          "fr": "Combien de fois par jour ?"
        },
        {
          "speaker": "Фармацевт",
          "original": "Три раза в день. Пейте больше воды и отдыхайте.",
          "latin": "Tri raza v den. Peyte bolshe vody i otdykhayte.",
          "fr": "Trois fois par jour. Buvez davantage d’eau et reposez-vous."
        },
        {
          "speaker": "Покупательница",
          "original": "Спасибо. Это лекарство можно принимать с едой?",
          "latin": "Spasibo. Eto lekarstvo mozhno prinimat s yedoy?",
          "fr": "Merci. Peut-on prendre ce médicament avec les repas ?"
        },
        {
          "speaker": "Фармацевт",
          "original": "Да, но внимательно прочитайте инструкцию.",
          "latin": "Da, no vnimatelno prochitayte instruktsiyu.",
          "fr": "Oui, mais lisez attentivement la notice."
        }
      ],
      "grammar": [
        {
          "title": "Exprimer un symptôme avec у меня болит",
          "example": "У меня болит горло.",
          "explanation": "У меня (« chez moi / j’ai ») + болит + partie du corps permet de décrire une douleur."
        },
        {
          "title": "La négation d’existence avec нет",
          "example": "Температуры нет.",
          "explanation": "Нет signifie « il n’y a pas ». Le nom qui suit se met au génitif : температура → температуры."
        },
        {
          "title": "Indiquer une durée avec со",
          "example": "Со вчерашнего вечера.",
          "explanation": "Со + génitif indique le point de départ temporel : « depuis hier soir »."
        },
        {
          "title": "Donner une consigne polie",
          "example": "Принимайте их после еды.",
          "explanation": "Принимайте est l’impératif poli de принимать. Après + génitif : после еды."
        },
        {
          "title": "Exprimer une fréquence avec раз в день",
          "example": "Три раза в день.",
          "explanation": "Раз signifie « fois ». Три раза в день = trois fois par jour."
        }
      ],
      "vocabulary": [
        {
          "term": "аптека",
          "latin": "apteka",
          "meaning": "pharmacie",
          "kind": "nom féminin"
        },
        {
          "term": "болеть",
          "latin": "bolet",
          "meaning": "avoir mal, être malade",
          "kind": "verbe"
        },
        {
          "term": "горло",
          "latin": "gorlo",
          "meaning": "gorge",
          "kind": "nom neutre"
        },
        {
          "term": "кашель",
          "latin": "kashel",
          "meaning": "toux",
          "kind": "nom masculin"
        },
        {
          "term": "температура",
          "latin": "temperatura",
          "meaning": "fièvre, température",
          "kind": "nom féminin"
        },
        {
          "term": "таблетка",
          "latin": "tabletka",
          "meaning": "comprimé",
          "kind": "nom féminin"
        },
        {
          "term": "принимать",
          "latin": "prinimat",
          "meaning": "prendre (un médicament)",
          "kind": "verbe"
        },
        {
          "term": "после еды",
          "latin": "posle yedy",
          "meaning": "après les repas",
          "kind": "expression"
        },
        {
          "term": "отдыхать",
          "latin": "otdykhat",
          "meaning": "se reposer",
          "kind": "verbe"
        },
        {
          "term": "инструкция",
          "latin": "instruktsiya",
          "meaning": "notice, mode d’emploi",
          "kind": "nom féminin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Comment dit-on « gorge » ?",
          "options": [
            "кашель",
            "горло",
            "аптека"
          ],
          "accepted": [
            "горло"
          ],
          "explanation": "Горло signifie « gorge »."
        },
        {
          "type": "text",
          "question": "Complétez : « J’ai mal à la gorge. » У меня ___ горло.",
          "prompt": "",
          "accepted": [
            "болит"
          ],
          "solution": "болит",
          "explanation": "болит"
        },
        {
          "type": "text",
          "question": "Traduisez « pharmacie ».",
          "prompt": "",
          "accepted": [
            "аптека"
          ],
          "solution": "аптека",
          "explanation": "аптека"
        },
        {
          "type": "choice",
          "question": "Que signifie после еды ?",
          "options": [
            "avant le repas",
            "après les repas",
            "trois fois par jour"
          ],
          "accepted": [
            "après les repas"
          ],
          "explanation": "После еды signifie « après les repas »."
        }
      ]
    }
  }
},
  japanese: {
  "A0": {
    "1": {
      "title": "ホテルでチェックインする",
      "setting": "東京のホテルのフロントで。",
      "dialogue": [
        {
          "speaker": "客",
          "original": "こんにちは。予約しています。",
          "latin": "Konnichiwa. Yoyaku shite imasu.",
          "fr": "Bonjour. J’ai une réservation."
        },
        {
          "speaker": "スタッフ",
          "original": "いらっしゃいませ。お名前をお願いします。",
          "latin": "Irasshaimase. Onamae o onegaishimasu.",
          "fr": "Bienvenue. Votre nom, s’il vous plaît."
        },
        {
          "speaker": "客",
          "original": "マルタンです。",
          "latin": "Marutan desu.",
          "fr": "Je m’appelle Martin."
        },
        {
          "speaker": "スタッフ",
          "original": "はい、マルタン様ですね。パスポートを見せてください。",
          "latin": "Hai, Marutan-sama desu ne. Pasupōto o misete kudasai.",
          "fr": "Oui, monsieur Martin. Pourriez-vous me montrer votre passeport ?"
        },
        {
          "speaker": "客",
          "original": "はい、どうぞ。",
          "latin": "Hai, dōzo.",
          "fr": "Oui, le voici."
        },
        {
          "speaker": "スタッフ",
          "original": "ありがとうございます。二泊ですね。",
          "latin": "Arigatō gozaimasu. Nihaku desu ne.",
          "fr": "Merci. Vous restez deux nuits, c’est bien cela ?"
        },
        {
          "speaker": "客",
          "original": "はい。朝ごはんは何時ですか。",
          "latin": "Hai. Asagohan wa nanji desu ka.",
          "fr": "Oui. À quelle heure est le petit-déjeuner ?"
        },
        {
          "speaker": "スタッフ",
          "original": "朝七時から十時までです。",
          "latin": "Asa shichi-ji kara jū-ji made desu.",
          "fr": "Il est servi de sept heures à dix heures."
        },
        {
          "speaker": "客",
          "original": "ありがとうございます。部屋は何階ですか。",
          "latin": "Arigatō gozaimasu. Heya wa nankai desu ka.",
          "fr": "Merci. À quel étage se trouve ma chambre ?"
        },
        {
          "speaker": "スタッフ",
          "original": "三階です。こちらが鍵です。",
          "latin": "San-gai desu. Kochira ga kagi desu.",
          "fr": "Au troisième étage. Voici votre clé."
        }
      ],
      "grammar": [
        {
          "title": "La phrase polie avec です",
          "example": "マルタンです。",
          "explanation": "です (desu) termine une phrase polie et correspond souvent à « être » au présent."
        },
        {
          "title": "La particule は pour le thème",
          "example": "朝ごはんは何時ですか。",
          "explanation": "は (wa) indique le thème de la phrase : « en ce qui concerne le petit-déjeuner… »."
        },
        {
          "title": "La question avec 何時",
          "example": "何時ですか。",
          "explanation": "何時 (nanji) signifie « quelle heure ». か (ka) marque une question polie."
        },
        {
          "title": "La durée avec 泊",
          "example": "二泊です。",
          "explanation": "泊 (haku) sert à compter les nuits passées dans un hébergement : 二泊 (nihaku), deux nuits."
        },
        {
          "title": "Demander poliment avec ください",
          "example": "見せてください。",
          "explanation": "Le verbe en forme て suivi de ください sert à demander poliment une action : « veuillez montrer »."
        }
      ],
      "vocabulary": [
        {
          "term": "こんにちは",
          "latin": "konnichiwa",
          "meaning": "bonjour",
          "kind": "formule"
        },
        {
          "term": "予約",
          "latin": "yoyaku",
          "meaning": "réservation",
          "kind": "nom"
        },
        {
          "term": "名前",
          "latin": "namae",
          "meaning": "nom, prénom",
          "kind": "nom"
        },
        {
          "term": "お願いします",
          "latin": "onegaishimasu",
          "meaning": "s’il vous plaît",
          "kind": "formule"
        },
        {
          "term": "パスポート",
          "latin": "pasupōto",
          "meaning": "passeport",
          "kind": "nom"
        },
        {
          "term": "二泊",
          "latin": "nihaku",
          "meaning": "deux nuits",
          "kind": "expression"
        },
        {
          "term": "朝ごはん",
          "latin": "asagohan",
          "meaning": "petit-déjeuner",
          "kind": "nom"
        },
        {
          "term": "何時",
          "latin": "nanji",
          "meaning": "quelle heure",
          "kind": "mot interrogatif"
        },
        {
          "term": "部屋",
          "latin": "heya",
          "meaning": "chambre",
          "kind": "nom"
        },
        {
          "term": "鍵",
          "latin": "kagi",
          "meaning": "clé",
          "kind": "nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quel mot signifie « passeport » ?",
          "options": [
            "名前",
            "パスポート",
            "鍵"
          ],
          "accepted": [
            "パスポート"
          ],
          "explanation": "パスポート (pasupōto) signifie « passeport »."
        },
        {
          "type": "text",
          "question": "Complétez : « Je m’appelle Martin. » マルタン___。",
          "prompt": "",
          "accepted": [
            "です"
          ],
          "solution": "です",
          "explanation": "です"
        },
        {
          "type": "text",
          "question": "Traduisez « chambre » en japonais.",
          "prompt": "",
          "accepted": [
            "部屋"
          ],
          "solution": "部屋",
          "explanation": "部屋"
        },
        {
          "type": "choice",
          "question": "Quelle particule marque une question polie ?",
          "options": [
            "を",
            "は",
            "か"
          ],
          "accepted": [
            "か"
          ],
          "explanation": "か (ka) se place à la fin d’une question."
        }
      ]
    },
    "2": {
      "title": "カフェで注文する",
      "setting": "京都のカフェで飲み物を注文します。",
      "dialogue": [
        {
          "speaker": "店員",
          "original": "いらっしゃいませ。何にしますか。",
          "latin": "Irasshaimase. Nani ni shimasu ka.",
          "fr": "Bienvenue. Que désirez-vous ?"
        },
        {
          "speaker": "客",
          "original": "コーヒーを一つお願いします。",
          "latin": "Kōhī o hitotsu onegaishimasu.",
          "fr": "Un café, s’il vous plaît."
        },
        {
          "speaker": "店員",
          "original": "ホットですか、アイスですか。",
          "latin": "Hotto desu ka, aisu desu ka.",
          "fr": "Chaud ou glacé ?"
        },
        {
          "speaker": "客",
          "original": "ホットでお願いします。",
          "latin": "Hotto de onegaishimasu.",
          "fr": "Chaud, s’il vous plaît."
        },
        {
          "speaker": "店員",
          "original": "サイズはいかがですか。",
          "latin": "Saizu wa ikaga desu ka.",
          "fr": "Quelle taille souhaitez-vous ?"
        },
        {
          "speaker": "客",
          "original": "小さいサイズでいいです。",
          "latin": "Chiisai saizu de ii desu.",
          "fr": "Une petite taille me convient."
        },
        {
          "speaker": "店員",
          "original": "ケーキもいかがですか。",
          "latin": "Kēki mo ikaga desu ka.",
          "fr": "Désirez-vous aussi un gâteau ?"
        },
        {
          "speaker": "客",
          "original": "はい、チョコレートケーキをください。",
          "latin": "Hai, chokorēto kēki o kudasai.",
          "fr": "Oui, un gâteau au chocolat, s’il vous plaît."
        },
        {
          "speaker": "店員",
          "original": "店内でお召し上がりですか。",
          "latin": "Tennai de omeshiagari desu ka.",
          "fr": "Vous consommez sur place ?"
        },
        {
          "speaker": "客",
          "original": "はい、窓の近くに座ります。",
          "latin": "Hai, mado no chikaku ni suwarimasu.",
          "fr": "Oui, je vais m’asseoir près de la fenêtre."
        }
      ],
      "grammar": [
        {
          "title": "Le complément d’objet avec を",
          "example": "コーヒーを一つお願いします。",
          "explanation": "を (o) marque le complément direct du verbe : コーヒーを, « un café »."
        },
        {
          "title": "Demander un choix avec ですか",
          "example": "ホットですか、アイスですか。",
          "explanation": "ですか transforme une affirmation polie en question. Ici, deux possibilités sont proposées."
        },
        {
          "title": "Exprimer une préférence avec で",
          "example": "ホットでお願いします。",
          "explanation": "Dans une commande, で indique l’option choisie : « chaud, s’il vous plaît »."
        },
        {
          "title": "Ajouter avec も",
          "example": "ケーキもいかがですか。",
          "explanation": "も (mo) signifie « aussi ». Il remplace souvent は ou が après le nom."
        },
        {
          "title": "La position avec の近く",
          "example": "窓の近くに座ります。",
          "explanation": "の (no) relie deux noms. 窓の近く signifie « près de la fenêtre »."
        }
      ],
      "vocabulary": [
        {
          "term": "店員",
          "latin": "ten'in",
          "meaning": "employé, serveur",
          "kind": "nom"
        },
        {
          "term": "何",
          "latin": "nani",
          "meaning": "quoi",
          "kind": "mot interrogatif"
        },
        {
          "term": "一つ",
          "latin": "hitotsu",
          "meaning": "un (objet)",
          "kind": "compteur"
        },
        {
          "term": "コーヒー",
          "latin": "kōhī",
          "meaning": "café",
          "kind": "nom"
        },
        {
          "term": "ホット",
          "latin": "hotto",
          "meaning": "chaud",
          "kind": "adjectif"
        },
        {
          "term": "アイス",
          "latin": "aisu",
          "meaning": "glacé",
          "kind": "adjectif"
        },
        {
          "term": "小さい",
          "latin": "chiisai",
          "meaning": "petit",
          "kind": "adjectif"
        },
        {
          "term": "ケーキ",
          "latin": "kēki",
          "meaning": "gâteau",
          "kind": "nom"
        },
        {
          "term": "店内",
          "latin": "tennai",
          "meaning": "à l’intérieur du magasin",
          "kind": "nom"
        },
        {
          "term": "窓",
          "latin": "mado",
          "meaning": "fenêtre",
          "kind": "nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie 小さい ?",
          "options": [
            "grand",
            "petit",
            "chaud"
          ],
          "accepted": [
            "petit"
          ],
          "explanation": "小さい (chiisai) signifie « petit »."
        },
        {
          "type": "text",
          "question": "Complétez : « Je voudrais un café. » コーヒー___お願いします。",
          "prompt": "",
          "accepted": [
            "を"
          ],
          "solution": "を",
          "explanation": "を"
        },
        {
          "type": "text",
          "question": "Traduisez « fenêtre ».",
          "prompt": "",
          "accepted": [
            "窓"
          ],
          "solution": "窓",
          "explanation": "窓"
        },
        {
          "type": "choice",
          "question": "Quelle particule signifie « aussi » ?",
          "options": [
            "も",
            "の",
            "に"
          ],
          "accepted": [
            "も"
          ],
          "explanation": "も (mo) signifie « aussi »."
        }
      ]
    },
    "3": {
      "title": "道をたずねる",
      "setting": "大阪の駅の近くで道を聞きます。",
      "dialogue": [
        {
          "speaker": "旅行者",
          "original": "すみません。駅はどこですか。",
          "latin": "Sumimasen. Eki wa doko desu ka.",
          "fr": "Excusez-moi. Où se trouve la gare ?"
        },
        {
          "speaker": "通行人",
          "original": "この道をまっすぐ行ってください。",
          "latin": "Kono michi o massugu itte kudasai.",
          "fr": "Allez tout droit dans cette rue, s’il vous plaît."
        },
        {
          "speaker": "旅行者",
          "original": "どのくらい歩きますか。",
          "latin": "Dono kurai arukimasu ka.",
          "fr": "Combien de temps faut-il marcher ?"
        },
        {
          "speaker": "通行人",
          "original": "五分ぐらいです。",
          "latin": "Go-fun gurai desu.",
          "fr": "Environ cinq minutes."
        },
        {
          "speaker": "旅行者",
          "original": "信号がありますか。",
          "latin": "Shingō ga arimasu ka.",
          "fr": "Y a-t-il un feu de circulation ?"
        },
        {
          "speaker": "通行人",
          "original": "はい。信号を右に曲がってください。",
          "latin": "Hai. Shingō o migi ni magatte kudasai.",
          "fr": "Oui. Tournez à droite au feu."
        },
        {
          "speaker": "旅行者",
          "original": "駅は右側ですか。",
          "latin": "Eki wa migigawa desu ka.",
          "fr": "La gare est sur la droite ?"
        },
        {
          "speaker": "通行人",
          "original": "いいえ、左側にあります。",
          "latin": "Iie, hidarigawa ni arimasu.",
          "fr": "Non, elle se trouve sur la gauche."
        },
        {
          "speaker": "旅行者",
          "original": "分かりました。ありがとうございます。",
          "latin": "Wakarimashita. Arigatō gozaimasu.",
          "fr": "J’ai compris. Merci beaucoup."
        },
        {
          "speaker": "通行人",
          "original": "どういたしまして。気をつけて。",
          "latin": "Dō itashimashite. Ki o tsukete.",
          "fr": "Je vous en prie. Faites attention."
        }
      ],
      "grammar": [
        {
          "title": "Demander un lieu avec どこ",
          "example": "駅はどこですか。",
          "explanation": "どこ (doko) signifie « où ». は présente le lieu dont on demande l’emplacement."
        },
        {
          "title": "Indiquer un chemin avec まっすぐ",
          "example": "まっすぐ行ってください。",
          "explanation": "まっすぐ signifie « tout droit ». Il précède le verbe de déplacement."
        },
        {
          "title": "La forme en て pour une consigne",
          "example": "行ってください。",
          "explanation": "La forme en て + ください permet de demander poliment une action."
        },
        {
          "title": "La durée approximative avec ぐらい",
          "example": "五分ぐらいです。",
          "explanation": "ぐらい (gurai) signifie « environ » et se place après une quantité ou une durée."
        },
        {
          "title": "Indiquer une direction avec に",
          "example": "左側にあります。",
          "explanation": "に marque ici l’emplacement où se trouve quelque chose : 左側に, « sur la gauche »."
        }
      ],
      "vocabulary": [
        {
          "term": "すみません",
          "latin": "sumimasen",
          "meaning": "excusez-moi",
          "kind": "formule"
        },
        {
          "term": "駅",
          "latin": "eki",
          "meaning": "gare",
          "kind": "nom"
        },
        {
          "term": "道",
          "latin": "michi",
          "meaning": "rue, chemin",
          "kind": "nom"
        },
        {
          "term": "まっすぐ",
          "latin": "massugu",
          "meaning": "tout droit",
          "kind": "adverbe"
        },
        {
          "term": "歩く",
          "latin": "aruku",
          "meaning": "marcher",
          "kind": "verbe"
        },
        {
          "term": "五分",
          "latin": "gofun",
          "meaning": "cinq minutes",
          "kind": "durée"
        },
        {
          "term": "信号",
          "latin": "shingō",
          "meaning": "feu de circulation",
          "kind": "nom"
        },
        {
          "term": "右",
          "latin": "migi",
          "meaning": "droite",
          "kind": "nom"
        },
        {
          "term": "左",
          "latin": "hidari",
          "meaning": "gauche",
          "kind": "nom"
        },
        {
          "term": "気をつけて",
          "latin": "ki o tsukete",
          "meaning": "faites attention",
          "kind": "expression"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quel mot signifie « gare » ?",
          "options": [
            "道",
            "駅",
            "信号"
          ],
          "accepted": [
            "駅"
          ],
          "explanation": "駅 (eki) signifie « gare »."
        },
        {
          "type": "text",
          "question": "Complétez : « Où est la gare ? » 駅は___ですか。",
          "prompt": "",
          "accepted": [
            "どこ"
          ],
          "solution": "どこ",
          "explanation": "どこ"
        },
        {
          "type": "text",
          "question": "Traduisez « à gauche ».",
          "prompt": "",
          "accepted": [
            "左",
            "ひだり"
          ],
          "solution": "左",
          "explanation": "左"
        },
        {
          "type": "choice",
          "question": "Que signifie まっすぐ ?",
          "options": [
            "à droite",
            "tout droit",
            "à gauche"
          ],
          "accepted": [
            "tout droit"
          ],
          "explanation": "まっすぐ signifie « tout droit »."
        }
      ]
    },
    "4": {
      "title": "くだものを買う",
      "setting": "東京の市場で果物を買います。",
      "dialogue": [
        {
          "speaker": "客",
          "original": "すみません。りんごはいくらですか。",
          "latin": "Sumimasen. Ringo wa ikura desu ka.",
          "fr": "Excusez-moi. Combien coûtent les pommes ?"
        },
        {
          "speaker": "店員",
          "original": "一つ百五十円です。",
          "latin": "Hitotsu hyaku-gojū en desu.",
          "fr": "Cent cinquante yens pièce."
        },
        {
          "speaker": "客",
          "original": "三つください。",
          "latin": "Mittsu kudasai.",
          "fr": "Trois, s’il vous plaît."
        },
        {
          "speaker": "店員",
          "original": "ほかに何かいりますか。",
          "latin": "Hoka ni nanika irimasu ka.",
          "fr": "Désirez-vous autre chose ?"
        },
        {
          "speaker": "客",
          "original": "バナナもありますか。",
          "latin": "Banana mo arimasu ka.",
          "fr": "Avez-vous aussi des bananes ?"
        },
        {
          "speaker": "店員",
          "original": "はい。一房二百円です。",
          "latin": "Hai. Hitofusa nihyaku en desu.",
          "fr": "Oui. Une grappe coûte deux cents yens."
        },
        {
          "speaker": "客",
          "original": "では、バナナを一房お願いします。",
          "latin": "Dewa, banana o hitofusa onegaishimasu.",
          "fr": "Alors, une grappe de bananes, s’il vous plaît."
        },
        {
          "speaker": "店員",
          "original": "りんごとバナナですね。袋は必要ですか。",
          "latin": "Ringo to banana desu ne. Fukuro wa hitsuyō desu ka.",
          "fr": "Donc des pommes et des bananes. Avez-vous besoin d’un sac ?"
        },
        {
          "speaker": "客",
          "original": "いいえ、袋を持っています。",
          "latin": "Iie, fukuro o motte imasu.",
          "fr": "Non, j’ai un sac avec moi."
        },
        {
          "speaker": "店員",
          "original": "全部で六百五十円です。",
          "latin": "Zenbu de roppyaku-gojū en desu.",
          "fr": "Cela fait six cent cinquante yens en tout."
        }
      ],
      "grammar": [
        {
          "title": "Demander un prix avec いくら",
          "example": "りんごはいくらですか。",
          "explanation": "いくら (ikura) signifie « combien ». は introduit l’objet dont on demande le prix."
        },
        {
          "title": "Compter les objets avec つ",
          "example": "三つください。",
          "explanation": "Le compteur général つ sert à compter de nombreux objets : ひとつ, ふたつ, みっつ…"
        },
        {
          "title": "Ajouter un élément avec も",
          "example": "バナナもありますか。",
          "explanation": "も signifie « aussi » et s’ajoute directement au nom."
        },
        {
          "title": "Relier deux noms avec と",
          "example": "りんごとバナナですね。",
          "explanation": "と (to) signifie « et » lorsqu’il relie une liste complète d’éléments."
        },
        {
          "title": "Exprimer la possession avec 持っています",
          "example": "袋を持っています。",
          "explanation": "持っています (motte imasu) signifie « avoir sur soi / être en possession de »."
        }
      ],
      "vocabulary": [
        {
          "term": "りんご",
          "latin": "ringo",
          "meaning": "pomme",
          "kind": "nom"
        },
        {
          "term": "いくら",
          "latin": "ikura",
          "meaning": "combien",
          "kind": "mot interrogatif"
        },
        {
          "term": "百五十円",
          "latin": "hyaku-gojū en",
          "meaning": "150 yens",
          "kind": "prix"
        },
        {
          "term": "三つ",
          "latin": "mittsu",
          "meaning": "trois objets",
          "kind": "compteur"
        },
        {
          "term": "ほかに",
          "latin": "hoka ni",
          "meaning": "autre, en plus",
          "kind": "adverbe"
        },
        {
          "term": "バナナ",
          "latin": "banana",
          "meaning": "banane",
          "kind": "nom"
        },
        {
          "term": "一房",
          "latin": "hitofusa",
          "meaning": "une grappe",
          "kind": "compteur"
        },
        {
          "term": "袋",
          "latin": "fukuro",
          "meaning": "sac",
          "kind": "nom"
        },
        {
          "term": "必要",
          "latin": "hitsuyō",
          "meaning": "nécessaire",
          "kind": "adjectif nominal"
        },
        {
          "term": "全部で",
          "latin": "zenbu de",
          "meaning": "en tout",
          "kind": "expression"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie いくら ?",
          "options": [
            "où",
            "combien",
            "quand"
          ],
          "accepted": [
            "combien"
          ],
          "explanation": "いくら sert à demander un prix ou une quantité."
        },
        {
          "type": "text",
          "question": "Complétez : « Trois, s’il vous plaît. » ___ください。",
          "prompt": "",
          "accepted": [
            "三つ",
            "みっつ"
          ],
          "solution": "三つ",
          "explanation": "三つ"
        },
        {
          "type": "text",
          "question": "Traduisez « sac ».",
          "prompt": "",
          "accepted": [
            "袋"
          ],
          "solution": "袋",
          "explanation": "袋"
        },
        {
          "type": "choice",
          "question": "Quelle particule signifie « et » dans une liste ?",
          "options": [
            "と",
            "も",
            "は"
          ],
          "accepted": [
            "と"
          ],
          "explanation": "と relie des noms dans une liste."
        }
      ]
    },
    "5": {
      "title": "友達と週末の予定を決める",
      "setting": "二人の友達が週末の予定を相談します。",
      "dialogue": [
        {
          "speaker": "美咲",
          "original": "今週末、何をしますか。",
          "latin": "Konshūmatsu, nani o shimasu ka?",
          "fr": "Ce week-end, qu’est-ce que tu fais ?"
        },
        {
          "speaker": "健",
          "original": "まだ決めていません。何かいい考えがありますか。",
          "latin": "Mada kimete imasen. Nanika ii kangae ga arimasu ka?",
          "fr": "Je n’ai pas encore décidé. Tu as une bonne idée ?"
        },
        {
          "speaker": "美咲",
          "original": "天気がよければ、公園でピクニックをしませんか。",
          "latin": "Misaki",
          "fr": "S’il fait beau, on pourrait faire un pique-nique au parc ?"
        },
        {
          "speaker": "健",
          "original": "いいですね。でも、土曜日は仕事があります。",
          "latin": "Ken",
          "fr": "Bonne idée. Mais samedi, je travaille."
        },
        {
          "speaker": "美咲",
          "original": "では、日曜日はどうですか。",
          "latin": "Misaki",
          "fr": "Alors, que dirais-tu de dimanche ?"
        },
        {
          "speaker": "健",
          "original": "日曜日なら大丈夫です。何時に会いますか。",
          "latin": "Ken",
          "fr": "Dimanche, ça me va. À quelle heure nous retrouvons-nous ?"
        },
        {
          "speaker": "美咲",
          "original": "午前十一時に駅の前で会いましょう。",
          "latin": "Misaki",
          "fr": "Retrouvons-nous devant la gare à onze heures du matin."
        },
        {
          "speaker": "健",
          "original": "分かりました。飲み物を持って行きます。",
          "latin": "Ken",
          "fr": "D’accord. J’apporterai des boissons."
        },
        {
          "speaker": "美咲",
          "original": "私はサンドイッチを作ります。",
          "latin": "Misaki",
          "fr": "Je préparerai des sandwichs."
        },
        {
          "speaker": "健",
          "original": "楽しみです。それでは、日曜日に！",
          "latin": "Ken",
          "fr": "J’ai hâte. Alors, à dimanche !"
        }
      ],
      "grammar": [
        {
          "title": "Parler d’un projet avec まだ",
          "example": "まだ決めていません。",
          "explanation": "まだ signifie « pas encore » dans une phrase négative. 決めていません indique que la décision n’est pas prise."
        },
        {
          "title": "La condition avec ば",
          "example": "天気がよければ…",
          "explanation": "よければ est la forme conditionnelle de いい : « s’il fait beau / si le temps est bon »."
        },
        {
          "title": "Proposer une activité avec ませんか",
          "example": "ピクニックをしませんか。",
          "explanation": "La forme négative interrogative ませんか sert à proposer une activité de manière polie."
        },
        {
          "title": "Faire une suggestion avec ましょう",
          "example": "会いましょう。",
          "explanation": "ましょう ajouté à la base en ます signifie « faisons… / retrouvons-nous… »."
        },
        {
          "title": "Indiquer le moment avec に",
          "example": "十一時に駅の前で会いましょう。",
          "explanation": "に marque l’heure précise ; で indique le lieu où se déroule l’action."
        }
      ],
      "vocabulary": [
        {
          "term": "今週末",
          "latin": "konshūmatsu",
          "meaning": "ce week-end",
          "kind": "expression"
        },
        {
          "term": "決める",
          "latin": "kimeru",
          "meaning": "décider",
          "kind": "verbe"
        },
        {
          "term": "考え",
          "latin": "kangae",
          "meaning": "idée",
          "kind": "nom"
        },
        {
          "term": "天気",
          "latin": "tenki",
          "meaning": "temps, météo",
          "kind": "nom"
        },
        {
          "term": "公園",
          "latin": "kōen",
          "meaning": "parc",
          "kind": "nom"
        },
        {
          "term": "ピクニック",
          "latin": "pikunikku",
          "meaning": "pique-nique",
          "kind": "nom"
        },
        {
          "term": "日曜日",
          "latin": "nichiyōbi",
          "meaning": "dimanche",
          "kind": "nom"
        },
        {
          "term": "午前",
          "latin": "gozen",
          "meaning": "matin, avant midi",
          "kind": "nom"
        },
        {
          "term": "駅の前",
          "latin": "eki no mae",
          "meaning": "devant la gare",
          "kind": "expression"
        },
        {
          "term": "楽しみ",
          "latin": "tanoshimi",
          "meaning": "impatience joyeuse",
          "kind": "nom"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie まだ dans une phrase négative ?",
          "options": [
            "déjà",
            "pas encore",
            "toujours"
          ],
          "accepted": [
            "pas encore"
          ],
          "explanation": "まだ + négation signifie « pas encore »."
        },
        {
          "type": "text",
          "question": "Complétez : « Retrouvons-nous ! » 会い___。",
          "prompt": "",
          "accepted": [
            "ましょう"
          ],
          "solution": "ましょう",
          "explanation": "ましょう"
        },
        {
          "type": "text",
          "question": "Traduisez « dimanche ».",
          "prompt": "",
          "accepted": [
            "日曜日"
          ],
          "solution": "日曜日",
          "explanation": "日曜日"
        },
        {
          "type": "choice",
          "question": "Quelle particule indique l’heure précise ?",
          "options": [
            "で",
            "に",
            "を"
          ],
          "accepted": [
            "に"
          ],
          "explanation": "に marque le moment précis d’une action."
        }
      ]
    }
  }
},
  dutch: {
   A1: {
     "1": {
       "title": "Faire connaissance",
       "setting": "Deux personnes se rencontrent à un cours de langue à Utrecht.",
       "dialogue": [
         {
           "speaker": "Emma",
           "original": "Hoi! Ik ben Emma. Hoe heet jij?",
           "latin": "Hɔï! Ikh ben Èma. Hou héït yaï?",
           "fr": "Salut ! Je m’appelle Emma. Comment t’appelles-tu ?"
         },
         {
           "speaker": "Lucas",
           "original": "Ik heet Lucas. Aangenaam!",
           "latin": "Ikh héït Lukas. Ânkhénâm!",
           "fr": "Je m’appelle Lucas. Enchanté !"
         },
         {
           "speaker": "Emma",
           "original": "Kom je uit Utrecht?",
           "latin": "Kom ye œït Œtrekht?",
           "fr": "Tu viens d’Utrecht ?"
         },
         {
           "speaker": "Lucas",
           "original": "Nee, ik kom uit België. En jij?",
           "latin": "Néï, ikh kom œït Bélkhiyé. En yaï?",
           "fr": "Non, je viens de Belgique. Et toi ?"
         },
         {
           "speaker": "Emma",
           "original": "Ik kom uit Nederland. Woon je hier?",
           "latin": "Ikh kom œït Néïderlant. Vôn ye hir?",
           "fr": "Je viens des Pays-Bas. Tu habites ici ?"
         },
         {
           "speaker": "Lucas",
           "original": "Ja, ik woon sinds kort in de stad.",
           "latin": "Ya, ikh vôn sint kort in de stat.",
           "fr": "Oui, j’habite en ville depuis peu."
         },
         {
           "speaker": "Emma",
           "original": "Wat leuk! Spreek je al Nederlands?",
           "latin": "Vat leouk! Spréïk ye al Néïderlants?",
           "fr": "Comme c’est chouette ! Tu parles déjà néerlandais ?"
         },
         {
           "speaker": "Lucas",
           "original": "Een beetje. Ik leer het op school.",
           "latin": "Éïn béït-ye. Ikh léïr et op skhol.",
           "fr": "Un peu. Je l’apprends à l’école."
         },
         {
           "speaker": "Emma",
           "original": "Je spreekt heel goed!",
           "latin": "Ye spréïkt hél khout!",
           "fr": "Tu parles très bien !"
         },
         {
           "speaker": "Lucas",
           "original": "Dank je. Tot straks!",
           "latin": "Dank ye. Tot strakhs!",
           "fr": "Merci. À tout à l’heure !"
         }
       ],
       "grammar": [
         {
           "title": "Le verbe zijn (être)",
           "example": "Ik ben Emma.",
           "explanation": "Ben est la forme de zijn avec ik. On dit aussi jij bent et hij/zij is."
         },
         {
           "title": "Le verbe heten (s’appeler)",
           "example": "Hoe heet jij?",
           "explanation": "La question utilise le verbe conjugué heet. La réponse commence par Ik heet…"
         },
         {
           "title": "La provenance avec uit",
           "example": "Ik kom uit België.",
           "explanation": "Uit signifie « de / depuis » pour indiquer l’origine géographique."
         },
         {
           "title": "L’ordre des mots dans une question",
           "example": "Woon je hier?",
           "explanation": "Dans une question fermée, le verbe conjugué vient généralement avant le sujet."
         },
         {
           "title": "L’adverbe al",
           "example": "Spreek je al Nederlands?",
           "explanation": "Al signifie « déjà » et se place généralement avant le complément ou le groupe verbal concerné."
         }
       ],
       "vocabulary": [
         {
           "term": "hoi",
           "latin": "hoi",
           "meaning": "salut",
           "kind": "interjection"
         },
         {
           "term": "aangenaam",
           "latin": "aangenaam",
           "meaning": "enchanté",
           "kind": "formule"
         },
         {
           "term": "heten",
           "latin": "heten",
           "meaning": "s’appeler",
           "kind": "verbe"
         },
         {
           "term": "komen",
           "latin": "komen",
           "meaning": "venir",
           "kind": "verbe"
         },
         {
           "term": "wonen",
           "latin": "wonen",
           "meaning": "habiter",
           "kind": "verbe"
         },
         {
           "term": "sinds kort",
           "latin": "sinds kort",
           "meaning": "depuis peu",
           "kind": "expression"
         },
         {
           "term": "de stad",
           "latin": "de stad",
           "meaning": "la ville",
           "kind": "nom"
         },
         {
           "term": "een beetje",
           "latin": "een beetje",
           "meaning": "un peu",
           "kind": "expression"
         },
         {
           "term": "heel goed",
           "latin": "heel goed",
           "meaning": "très bien",
           "kind": "expression"
         },
         {
           "term": "tot straks",
           "latin": "tot straks",
           "meaning": "à tout à l’heure",
           "kind": "formule"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez la bonne expression du dialogue.",
           "options": [
             "hoi",
             "aangenaam",
             "heten"
           ],
           "accepted": [
             "hoi"
           ],
           "explanation": "« hoi » : salut."
         },
         {
           "type": "text",
           "question": "Traduisez : « venir ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "komen"
           ],
           "solution": "komen",
           "explanation": "komen signifie « venir »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant à l’expression française.",
           "prompt": "la ville",
           "accepted": [
             "de stad"
           ],
           "solution": "de stad",
           "explanation": "de stad signifie « la ville »."
         },
         {
           "type": "choice",
           "question": "Quelle expression est présente dans le dialogue ?",
           "options": [
             "een beetje",
             "heel goed",
             "tot straks"
           ],
           "accepted": [
             "tot straks"
           ],
           "explanation": "« tot straks » : à tout à l’heure."
         }
       ]
     },
     "2": {
       "title": "Au café",
       "setting": "Un client commande une boisson et quelque chose à manger dans un café.",
       "dialogue": [
         {
           "speaker": "Serveuse",
           "original": "Goedemiddag! Wat wilt u drinken?",
           "latin": "Khoudemidakh! Vat vilt u drinkən?",
           "fr": "Bonjour ! Que souhaitez-vous boire ?"
         },
         {
           "speaker": "Nora",
           "original": "Een koffie, alstublieft.",
           "latin": "Éïn kofi, alstublift.",
           "fr": "Un café, s’il vous plaît."
         },
         {
           "speaker": "Serveuse",
           "original": "Met melk of zonder melk?",
           "latin": "Met melk of zonder melk?",
           "fr": "Avec du lait ou sans lait ?"
         },
         {
           "speaker": "Nora",
           "original": "Met een beetje melk, graag.",
           "latin": "Met éïn béït-ye melk, khraakh.",
           "fr": "Avec un peu de lait, volontiers."
         },
         {
           "speaker": "Serveuse",
           "original": "Wilt u er iets bij eten?",
           "latin": "Vilt u èr its baï étən?",
           "fr": "Voulez-vous manger quelque chose avec ?"
         },
         {
           "speaker": "Nora",
           "original": "Ja, heeft u een croissant?",
           "latin": "Ya, héïft u éïn krwasan?",
           "fr": "Oui, avez-vous un croissant ?"
         },
         {
           "speaker": "Serveuse",
           "original": "Natuurlijk. Wilt u hier eten?",
           "latin": "Natyrlək. Vilt u hir étən?",
           "fr": "Bien sûr. Vous souhaitez manger ici ?"
         },
         {
           "speaker": "Nora",
           "original": "Ja, ik ga aan dat tafeltje zitten.",
           "latin": "Ya, ikh kha ân dat tafəltye zitən.",
           "fr": "Oui, je vais m’asseoir à cette petite table."
         },
         {
           "speaker": "Serveuse",
           "original": "Dat is dan vijf euro vijftig.",
           "latin": "Dat is dan faïf œïro faïftig.",
           "fr": "Cela fera cinq euros cinquante."
         },
         {
           "speaker": "Nora",
           "original": "Alstublieft. Dank u wel!",
           "latin": "Alstublift. Dank u vel!",
           "fr": "Voilà. Merci beaucoup !"
         }
       ],
       "grammar": [
         {
           "title": "La forme polie u",
           "example": "Wat wilt u drinken?",
           "explanation": "U est le pronom de politesse. Le verbe prend la forme de la troisième personne : u wilt."
         },
         {
           "title": "L’article indéfini een",
           "example": "Een koffie",
           "explanation": "Een correspond à « un/une ». Il est invariable et se prononce souvent de façon réduite."
         },
         {
           "title": "La préposition met / zonder",
           "example": "Met melk of zonder melk?",
           "explanation": "Met signifie « avec » et zonder « sans »."
         },
         {
           "title": "La particule er",
           "example": "Wilt u er iets bij eten?",
           "explanation": "Er peut reprendre une situation ou un élément déjà évoqué ; ici, « avec cela »."
         },
         {
           "title": "Le futur proche avec gaan",
           "example": "Ik ga zitten.",
           "explanation": "Gaan + infinitif exprime une action que l’on va faire : ik ga eten, ik ga werken."
         }
       ],
       "vocabulary": [
         {
           "term": "goedemiddag",
           "latin": "goedemiddag",
           "meaning": "bonjour (après-midi)",
           "kind": "formule"
         },
         {
           "term": "drinken",
           "latin": "drinken",
           "meaning": "boire",
           "kind": "verbe"
         },
         {
           "term": "alstublieft",
           "latin": "alstublieft",
           "meaning": "s’il vous plaît / tenez",
           "kind": "formule"
         },
         {
           "term": "de melk",
           "latin": "de melk",
           "meaning": "le lait",
           "kind": "nom"
         },
         {
           "term": "zonder",
           "latin": "zonder",
           "meaning": "sans",
           "kind": "préposition"
         },
         {
           "term": "graag",
           "latin": "graag",
           "meaning": "volontiers",
           "kind": "adverbe"
         },
         {
           "term": "iets",
           "latin": "iets",
           "meaning": "quelque chose",
           "kind": "pronom"
         },
         {
           "term": "natuurlijk",
           "latin": "natuurlijk",
           "meaning": "bien sûr",
           "kind": "adverbe"
         },
         {
           "term": "het tafeltje",
           "latin": "het tafeltje",
           "meaning": "la petite table",
           "kind": "nom"
         },
         {
           "term": "vijftig",
           "latin": "vijftig",
           "meaning": "cinquante",
           "kind": "nombre"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez la bonne expression du dialogue.",
           "options": [
             "goedemiddag",
             "drinken",
             "alstublieft"
           ],
           "accepted": [
             "goedemiddag"
           ],
           "explanation": "« goedemiddag » : bonjour (après-midi)."
         },
         {
           "type": "text",
           "question": "Traduisez : « le lait ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de melk"
           ],
           "solution": "de melk",
           "explanation": "de melk signifie « le lait »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant à l’expression française.",
           "prompt": "quelque chose",
           "accepted": [
             "iets"
           ],
           "solution": "iets",
           "explanation": "iets signifie « quelque chose »."
         },
         {
           "type": "choice",
           "question": "Quelle expression est présente dans le dialogue ?",
           "options": [
             "natuurlijk",
             "het tafeltje",
             "vijftig"
           ],
           "accepted": [
             "vijftig"
           ],
           "explanation": "« vijftig » : cinquante."
         }
       ]
     },
     "3": {
       "title": "Trouver son chemin",
       "setting": "Une voyageuse demande son chemin près de la gare de Rotterdam.",
       "dialogue": [
         {
           "speaker": "Maya",
           "original": "Pardon, waar is het centrum?",
           "latin": "Pardon, var is et sentrom?",
           "fr": "Pardon, où se trouve le centre-ville ?"
         },
         {
           "speaker": "Passant",
           "original": "Loop rechtdoor tot het grote plein.",
           "latin": "Lop rèkhtdor tot et khrotə pléin.",
           "fr": "Allez tout droit jusqu’à la grande place."
         },
         {
           "speaker": "Maya",
           "original": "Moet ik bij het stoplicht linksaf?",
           "latin": "Mout ikh baï et stoplikht linksaf?",
           "fr": "Dois-je tourner à gauche au feu ?"
         },
         {
           "speaker": "Passant",
           "original": "Ja, en daarna steekt u de straat over.",
           "latin": "Ya, en dêrna stéïkt u də straat over.",
           "fr": "Oui, puis vous traversez la rue."
         },
         {
           "speaker": "Maya",
           "original": "Is het ver van hier?",
           "latin": "Is et ver fan hir?",
           "fr": "Est-ce loin d’ici ?"
         },
         {
           "speaker": "Passant",
           "original": "Nee, ongeveer vijf minuten lopen.",
           "latin": "Néï, onkhéfér faïf minutən lopən.",
           "fr": "Non, environ cinq minutes à pied."
         },
         {
           "speaker": "Maya",
           "original": "Kan ik ook met de tram gaan?",
           "latin": "Kan ikh okh met də tram khan?",
           "fr": "Est-ce que je peux aussi prendre le tram ?"
         },
         {
           "speaker": "Passant",
           "original": "Zeker. De halte is daar, naast de supermarkt.",
           "latin": "Zéïker. Də haltə is daar, naast də supermarket.",
           "fr": "Bien sûr. L’arrêt est là-bas, à côté du supermarché."
         },
         {
           "speaker": "Maya",
           "original": "Heel erg bedankt voor uw hulp.",
           "latin": "Hél èrkh bedankht for u hulp.",
           "fr": "Merci beaucoup pour votre aide."
         },
         {
           "speaker": "Passant",
           "original": "Graag gedaan. Fijne dag!",
           "latin": "Khraakh khédan. Faïné dakh!",
           "fr": "Avec plaisir. Bonne journée !"
         }
       ],
       "grammar": [
         {
           "title": "Les mots interrogatifs",
           "example": "Waar is het centrum?",
           "explanation": "Waar signifie « où ». Il est suivi du verbe puis du sujet dans une question."
         },
         {
           "title": "L’impératif",
           "example": "Loop rechtdoor.",
           "explanation": "La forme de base du verbe sert souvent à donner une instruction : loop, kijk, wacht."
         },
         {
           "title": "Les directions composées",
           "example": "Linksaf / rechtdoor",
           "explanation": "Les particules af et door forment des adverbes de direction : linksaf = à gauche, rechtdoor = tout droit."
         },
         {
           "title": "Le modal moeten",
           "example": "Moet ik…?",
           "explanation": "Moeten exprime l’obligation ou la nécessité. À la première personne : ik moet ; dans une question, moet vient en tête."
         },
         {
           "title": "La durée approximative",
           "example": "Ongeveer vijf minuten",
           "explanation": "Ongeveer signifie « environ ». Pour indiquer une durée, le nom de mesure reste au pluriel après le nombre."
         }
       ],
       "vocabulary": [
         {
           "term": "het centrum",
           "latin": "het centrum",
           "meaning": "le centre-ville",
           "kind": "nom"
         },
         {
           "term": "rechtdoor",
           "latin": "rechtdoor",
           "meaning": "tout droit",
           "kind": "adverbe"
         },
         {
           "term": "het plein",
           "latin": "het plein",
           "meaning": "la place",
           "kind": "nom"
         },
         {
           "term": "het stoplicht",
           "latin": "het stoplicht",
           "meaning": "le feu de circulation",
           "kind": "nom"
         },
         {
           "term": "linksaf",
           "latin": "linksaf",
           "meaning": "à gauche",
           "kind": "adverbe"
         },
         {
           "term": "de straat",
           "latin": "de straat",
           "meaning": "la rue",
           "kind": "nom"
         },
         {
           "term": "oversteken",
           "latin": "oversteken",
           "meaning": "traverser",
           "kind": "verbe"
         },
         {
           "term": "de halte",
           "latin": "de halte",
           "meaning": "l’arrêt",
           "kind": "nom"
         },
         {
           "term": "naast",
           "latin": "naast",
           "meaning": "à côté de",
           "kind": "préposition"
         },
         {
           "term": "graag gedaan",
           "latin": "graag gedaan",
           "meaning": "avec plaisir",
           "kind": "formule"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez la bonne expression du dialogue.",
           "options": [
             "het centrum",
             "rechtdoor",
             "het plein"
           ],
           "accepted": [
             "het centrum"
           ],
           "explanation": "« het centrum » : le centre-ville."
         },
         {
           "type": "text",
           "question": "Traduisez : « le feu de circulation ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "het stoplicht"
           ],
           "solution": "het stoplicht",
           "explanation": "het stoplicht signifie « le feu de circulation »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant à l’expression française.",
           "prompt": "traverser",
           "accepted": [
             "oversteken"
           ],
           "solution": "oversteken",
           "explanation": "oversteken signifie « traverser »."
         },
         {
           "type": "choice",
           "question": "Quelle expression est présente dans le dialogue ?",
           "options": [
             "de halte",
             "naast",
             "graag gedaan"
           ],
           "accepted": [
             "graag gedaan"
           ],
           "explanation": "« graag gedaan » : avec plaisir."
         }
       ]
     },
     "4": {
       "title": "À l’hôtel",
       "setting": "Un voyageur arrive dans un petit hôtel et pose des questions sur sa chambre.",
       "dialogue": [
         {
           "speaker": "Réceptionniste",
           "original": "Goedenavond. Heeft u een reservering?",
           "latin": "Khoudənavond. Héïft u éïn rézervéring?",
           "fr": "Bonsoir. Avez-vous une réservation ?"
         },
         {
           "speaker": "Thomas",
           "original": "Ja, op naam van Thomas Martin.",
           "latin": "Ya, op naam fan Thomas Martin.",
           "fr": "Oui, au nom de Thomas Martin."
         },
         {
           "speaker": "Réceptionniste",
           "original": "Mag ik uw paspoort even zien?",
           "latin": "Makh ikh u pasport évən zin?",
           "fr": "Puis-je voir votre passeport un instant ?"
         },
         {
           "speaker": "Thomas",
           "original": "Natuurlijk, hier is het.",
           "latin": "Natyrlək, hir is et.",
           "fr": "Bien sûr, le voici."
         },
         {
           "speaker": "Réceptionniste",
           "original": "U heeft een kamer op de tweede verdieping.",
           "latin": "U héïft éïn kamər op də tvéïdə verdéping.",
           "fr": "Vous avez une chambre au deuxième étage."
         },
         {
           "speaker": "Thomas",
           "original": "Is er een lift in het gebouw?",
           "latin": "Is èr éïn lift in et khəbâu?",
           "fr": "Y a-t-il un ascenseur dans le bâtiment ?"
         },
         {
           "speaker": "Réceptionniste",
           "original": "Ja, tegenover de trap.",
           "latin": "Ya, tékhən-over də trap.",
           "fr": "Oui, en face de l’escalier."
         },
         {
           "speaker": "Thomas",
           "original": "Hoe laat wordt het ontbijt geserveerd?",
           "latin": "Hou laat vort et ontbéït kheservérd?",
           "fr": "À quelle heure le petit-déjeuner est-il servi ?"
         },
         {
           "speaker": "Réceptionniste",
           "original": "Tussen zeven en tien uur, in de eetzaal.",
           "latin": "Tussən zéïvən en tin ur, in də étzaal.",
           "fr": "Entre sept et dix heures, dans la salle à manger."
         },
         {
           "speaker": "Thomas",
           "original": "Prima, hartelijk dank.",
           "latin": "Prima, hartələk dank.",
           "fr": "Parfait, merci beaucoup."
         }
       ],
       "grammar": [
         {
           "title": "Le passé composé avec hebben",
           "example": "Heeft u een reservering?",
           "explanation": "Attention : heeft est le présent de hebben, « avoir ». Le passé composé se construit avec hebben ou zijn + participe passé."
         },
         {
           "title": "La possession avec op naam van",
           "example": "Op naam van Thomas Martin",
           "explanation": "Cette expression signifie littéralement « au nom de ». Elle est courante pour les réservations."
         },
         {
           "title": "Les ordinaux",
           "example": "De tweede verdieping",
           "explanation": "Les ordinaux indiquent le rang : eerste (premier), tweede (deuxième), derde (troisième)."
         },
         {
           "title": "La construction er is / er zijn",
           "example": "Is er een lift?",
           "explanation": "Er is signifie « il y a » au singulier ; er zijn s’emploie au pluriel."
         },
         {
           "title": "La question avec hoe laat",
           "example": "Hoe laat wordt het ontbijt geserveerd?",
           "explanation": "Hoe laat signifie « à quelle heure ». Dans une question, le verbe conjugué précède le sujet lorsqu’il est exprimé."
         }
       ],
       "vocabulary": [
         {
           "term": "de reservering",
           "latin": "de reservering",
           "meaning": "la réservation",
           "kind": "nom"
         },
         {
           "term": "op naam van",
           "latin": "op naam van",
           "meaning": "au nom de",
           "kind": "expression"
         },
         {
           "term": "het paspoort",
           "latin": "het paspoort",
           "meaning": "le passeport",
           "kind": "nom"
         },
         {
           "term": "de kamer",
           "latin": "de kamer",
           "meaning": "la chambre",
           "kind": "nom"
         },
         {
           "term": "de verdieping",
           "latin": "de verdieping",
           "meaning": "l’étage",
           "kind": "nom"
         },
         {
           "term": "de lift",
           "latin": "de lift",
           "meaning": "l’ascenseur",
           "kind": "nom"
         },
         {
           "term": "de trap",
           "latin": "de trap",
           "meaning": "l’escalier",
           "kind": "nom"
         },
         {
           "term": "het ontbijt",
           "latin": "het ontbijt",
           "meaning": "le petit-déjeuner",
           "kind": "nom"
         },
         {
           "term": "de eetzaal",
           "latin": "de eetzaal",
           "meaning": "la salle à manger",
           "kind": "nom"
         },
         {
           "term": "hartelijk dank",
           "latin": "hartelijk dank",
           "meaning": "merci beaucoup",
           "kind": "formule"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez la bonne expression du dialogue.",
           "options": [
             "de reservering",
             "op naam van",
             "het paspoort"
           ],
           "accepted": [
             "de reservering"
           ],
           "explanation": "« de reservering » : la réservation."
         },
         {
           "type": "text",
           "question": "Traduisez : « la chambre ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de kamer"
           ],
           "solution": "de kamer",
           "explanation": "de kamer signifie « la chambre »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant à l’expression française.",
           "prompt": "l’escalier",
           "accepted": [
             "de trap"
           ],
           "solution": "de trap",
           "explanation": "de trap signifie « l’escalier »."
         },
         {
           "type": "choice",
           "question": "Quelle expression est présente dans le dialogue ?",
           "options": [
             "het ontbijt",
             "de eetzaal",
             "hartelijk dank"
           ],
           "accepted": [
             "hartelijk dank"
           ],
           "explanation": "« hartelijk dank » : merci beaucoup."
         }
       ]
     },
     "5": {
       "title": "Organiser une sortie",
       "setting": "Deux amis organisent une balade à vélo pour le week-end.",
       "dialogue": [
         {
           "speaker": "Sanne",
           "original": "Heb je zaterdag tijd om te fietsen?",
           "latin": "Hep ye zaterdag taït om tə fitsən?",
           "fr": "As-tu le temps de faire du vélo samedi ?"
         },
         {
           "speaker": "Pieter",
           "original": "Ja, leuk! Hoe laat zullen we vertrekken?",
           "latin": "Ya, leouk! Hou laat zalən və vertrekkən?",
           "fr": "Oui, super ! À quelle heure partirons-nous ?"
         },
         {
           "speaker": "Sanne",
           "original": "Misschien om negen uur, als het niet regent.",
           "latin": "Misskhin om néïkhən ur, als et nit rékhənt.",
           "fr": "Peut-être à neuf heures, s’il ne pleut pas."
         },
         {
           "speaker": "Pieter",
           "original": "Goed idee. Waar spreken we af?",
           "latin": "Khout idéï. Var sprékən və af?",
           "fr": "Bonne idée. Où nous retrouvons-nous ?"
         },
         {
           "speaker": "Sanne",
           "original": "Bij de ingang van het park.",
           "latin": "Baï də inkhankh fan et park.",
           "fr": "À l’entrée du parc."
         },
         {
           "speaker": "Pieter",
           "original": "Moet ik mijn eigen fiets meenemen?",
           "latin": "Mout ikh maïn éïkhən fits méïnémən?",
           "fr": "Dois-je apporter mon propre vélo ?"
         },
         {
           "speaker": "Sanne",
           "original": "Ja, want ik heb geen extra fiets.",
           "latin": "Ya, vant ikh hep khéïn ekstra fits.",
           "fr": "Oui, car je n’ai pas de vélo supplémentaire."
         },
         {
           "speaker": "Pieter",
           "original": "Zullen we onderweg ergens koffie drinken?",
           "latin": "Zalən və onderweg èrkhəns kofi drinkən?",
           "fr": "Est-ce qu’on prendra un café quelque part en chemin ?"
         },
         {
           "speaker": "Sanne",
           "original": "Natuurlijk! Ik ken een gezellig café aan het water.",
           "latin": "Natyrlək! Ikh ken ən khəzèllikh kafe aan et vatər.",
           "fr": "Bien sûr ! Je connais un café sympathique au bord de l’eau."
         },
         {
           "speaker": "Pieter",
           "original": "Afgesproken. Tot zaterdag!",
           "latin": "Afkhəsproken. Tot zaterdag!",
           "fr": "Entendu. À samedi !"
         }
       ],
       "grammar": [
         {
           "title": "La proposition avec om te",
           "example": "Tijd om te fietsen",
           "explanation": "Om te + infinitif exprime le but ou complète certains noms/adjectifs : tijd om te…, leuk om te…"
         },
         {
           "title": "La forme zullen",
           "example": "Hoe laat zullen we vertrekken?",
           "explanation": "Zullen + infinitif sert à faire une proposition, parler d’une intention ou du futur."
         },
         {
           "title": "La subordonnée avec als",
           "example": "Als het niet regent",
           "explanation": "Als signifie « si / lorsque ». Dans la subordonnée, le verbe conjugué se place à la fin."
         },
         {
           "title": "Le verbe séparable afspreken",
           "example": "Waar spreken we af?",
           "explanation": "Afspreken se sépare au présent : ik spreek af, we spreken af. L’élément af vient en fin de proposition."
         },
         {
           "title": "La cause avec want",
           "example": "Want ik heb geen extra fiets",
           "explanation": "Want signifie « car ». Contrairement à omdat, il ne provoque pas l’inversion de l’ordre verbal : la phrase garde l’ordre principal."
         }
       ],
       "vocabulary": [
         {
           "term": "zaterdag",
           "latin": "zaterdag",
           "meaning": "samedi",
           "kind": "nom"
         },
         {
           "term": "fietsen",
           "latin": "fietsen",
           "meaning": "faire du vélo",
           "kind": "verbe"
         },
         {
           "term": "vertrekken",
           "latin": "vertrekken",
           "meaning": "partir",
           "kind": "verbe"
         },
         {
           "term": "regenen",
           "latin": "regenen",
           "meaning": "pleuvoir",
           "kind": "verbe"
         },
         {
           "term": "afspreken",
           "latin": "afspreken",
           "meaning": "se donner rendez-vous",
           "kind": "verbe"
         },
         {
           "term": "de ingang",
           "latin": "de ingang",
           "meaning": "l’entrée",
           "kind": "nom"
         },
         {
           "term": "meenemen",
           "latin": "meenemen",
           "meaning": "emporter",
           "kind": "verbe"
         },
         {
           "term": "onderweg",
           "latin": "onderweg",
           "meaning": "en chemin",
           "kind": "adverbe"
         },
         {
           "term": "gezellig",
           "latin": "gezellig",
           "meaning": "convivial, agréable",
           "kind": "adjectif"
         },
         {
           "term": "afgesproken",
           "latin": "afgesproken",
           "meaning": "entendu, convenu",
           "kind": "formule"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez la bonne expression du dialogue.",
           "options": [
             "zaterdag",
             "fietsen",
             "vertrekken"
           ],
           "accepted": [
             "zaterdag"
           ],
           "explanation": "« zaterdag » : samedi."
         },
         {
           "type": "text",
           "question": "Traduisez : « pleuvoir ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "regenen"
           ],
           "solution": "regenen",
           "explanation": "regenen signifie « pleuvoir »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant à l’expression française.",
           "prompt": "emporter",
           "accepted": [
             "meenemen"
           ],
           "solution": "meenemen",
           "explanation": "meenemen signifie « emporter »."
         },
         {
           "type": "choice",
           "question": "Quelle expression est présente dans le dialogue ?",
           "options": [
             "onderweg",
             "gezellig",
             "afgesproken"
           ],
           "accepted": [
             "afgesproken"
           ],
           "explanation": "« afgesproken » : entendu, convenu."
         }
       ]
     }
   },
   A2: {
     "1": {
       "title": "Chercher un appartement",
       "setting": "Une locataire visite un appartement et discute des conditions avec la propriétaire.",
       "dialogue": [
         {
           "speaker": "Mila",
           "original": "Ik heb uw advertentie op internet gezien.",
           "latin": "Ikh hep u adverténtsiə op intərnet khəzin.",
           "fr": "J’ai vu votre annonce sur Internet."
         },
         {
           "speaker": "Propriétaire",
           "original": "Fijn. Bent u op zoek naar een appartement voor uzelf?",
           "latin": "Faïn. Bent u op zukh naar ən appartəmènt for uzelf?",
           "fr": "Très bien. Cherchez-vous un appartement pour vous-même ?"
         },
         {
           "speaker": "Mila",
           "original": "Ja, ik wil graag dichter bij mijn werk wonen.",
           "latin": "Ya, ikh vil khraakh dikhtər baï maïn verk vônən.",
           "fr": "Oui, j’aimerais habiter plus près de mon travail."
         },
         {
           "speaker": "Propriétaire",
           "original": "Deze woning heeft twee slaapkamers en een balkon.",
           "latin": "Dézə vôninkh héïft tvéï slaapkamərs en ən balkon.",
           "fr": "Ce logement a deux chambres et un balcon."
         },
         {
           "speaker": "Mila",
           "original": "Hoe hoog is de huur, inclusief de kosten?",
           "latin": "Hou hôkh is də hyr, inklusif də kostən?",
           "fr": "À combien s’élève le loyer, charges comprises ?"
         },
         {
           "speaker": "Propriétaire",
           "original": "De huur is negenhonderd euro per maand. Gas en elektriciteit betaalt u apart.",
           "latin": "Də hyr is néïkhənhondərt œïro per maand. Khas en elektrisitéït betaalt u apart.",
           "fr": "Le loyer est de neuf cents euros par mois. Le gaz et l’électricité se paient séparément."
         },
         {
           "speaker": "Mila",
           "original": "Is er ook een fietsenstalling?",
           "latin": "Is èr okh ən fitsənstalling?",
           "fr": "Y a-t-il aussi un local à vélos ?"
         },
         {
           "speaker": "Propriétaire",
           "original": "Ja, achter het gebouw. U kunt de fiets daar veilig neerzetten.",
           "latin": "Ya, akhtər et khəbâu. U kunt də fits daar véïlikh néïrzettən.",
           "fr": "Oui, derrière l’immeuble. Vous pouvez y déposer votre vélo en sécurité."
         },
         {
           "speaker": "Mila",
           "original": "Wanneer kan ik eventueel verhuizen?",
           "latin": "Vanér kan ikh éventuél verhouzən?",
           "fr": "Quand pourrais-je éventuellement emménager ?"
         },
         {
           "speaker": "Propriétaire",
           "original": "Vanaf de eerste van volgende maand, als het contract getekend is.",
           "latin": "Vanaf də éïrstə fan folkhəndə maand, als et kontrakt khətékənd is.",
           "fr": "À partir du premier du mois prochain, si le contrat est signé."
         }
       ],
       "grammar": [
         {
           "title": "Le passé composé avec hebben",
           "example": "Ik heb uw advertentie gezien.",
           "explanation": "Le passé composé se forme avec hebben + participe passé pour de nombreux verbes : gezien, betaald, gewerkt."
         },
         {
           "title": "La recherche avec op zoek zijn naar",
           "example": "Bent u op zoek naar…?",
           "explanation": "Expression figée pour dire « être à la recherche de ». Elle est suivie de naar + nom."
         },
         {
           "title": "Le comparatif avec dichter bij",
           "example": "Dichter bij mijn werk",
           "explanation": "Dichter est le comparatif de dichtbij / dicht : plus près. Le comparatif se construit souvent avec -er."
         },
         {
           "title": "Les nombres composés",
           "example": "negenhonderd euro",
           "explanation": "En néerlandais, les nombres composés s’écrivent généralement en un seul mot : negenhonderd, tweehonderdvijftig."
         },
         {
           "title": "La condition avec als",
           "example": "Als het contract getekend is",
           "explanation": "Als introduit une condition. Dans la subordonnée, le verbe conjugué se place à la fin."
         }
       ],
       "vocabulary": [
         {
           "term": "de advertentie",
           "latin": "də adverténtsiə",
           "meaning": "l’annonce",
           "kind": "nom"
         },
         {
           "term": "op zoek zijn naar",
           "latin": "op zukh zaïn naar",
           "meaning": "être à la recherche de",
           "kind": "expression"
         },
         {
           "term": "de woning",
           "latin": "də vôninkh",
           "meaning": "le logement",
           "kind": "nom"
         },
         {
           "term": "de slaapkamer",
           "latin": "də slaapkamər",
           "meaning": "la chambre à coucher",
           "kind": "nom"
         },
         {
           "term": "de huur",
           "latin": "də hyr",
           "meaning": "le loyer",
           "kind": "nom"
         },
         {
           "term": "inclusief",
           "latin": "inkluzif",
           "meaning": "compris, inclus",
           "kind": "préposition"
         },
         {
           "term": "apart",
           "latin": "apart",
           "meaning": "séparément",
           "kind": "adverbe"
         },
         {
           "term": "de fietsenstalling",
           "latin": "də fitsənstalling",
           "meaning": "le local à vélos",
           "kind": "nom"
         },
         {
           "term": "veilig",
           "latin": "féïlikh",
           "meaning": "en sécurité",
           "kind": "adjectif"
         },
         {
           "term": "verhuizen",
           "latin": "verhouzən",
           "meaning": "déménager",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot néerlandais correspondant.",
           "options": [
             "de advertentie",
             "op zoek zijn naar",
             "de woning"
           ],
           "accepted": [
             "de advertentie"
           ],
           "explanation": "de advertentie signifie « l’annonce »."
         },
         {
           "type": "text",
           "question": "Traduisez : « la chambre à coucher ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de slaapkamer"
           ],
           "solution": "de slaapkamer",
           "explanation": "de slaapkamer signifie « la chambre à coucher »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant.",
           "prompt": "séparément",
           "accepted": [
             "apart"
           ],
           "solution": "apart",
           "explanation": "apart signifie « séparément »."
         },
         {
           "type": "choice",
           "question": "Quelle expression du dialogue signifie « déménager » ?",
           "options": [
             "de fietsenstalling",
             "veilig",
             "verhuizen"
           ],
           "accepted": [
             "verhuizen"
           ],
           "explanation": "verhuizen signifie « déménager »."
         }
       ]
     },
     "2": {
       "title": "Chez le médecin",
       "setting": "Un patient explique ses symptômes à son médecin généraliste.",
       "dialogue": [
         {
           "speaker": "Médecin",
           "original": "Goedemorgen. Wat is er aan de hand?",
           "latin": "Khoudəmorkhən. Vat is èr aan də hand?",
           "fr": "Bonjour. Qu’est-ce qui vous arrive ?"
         },
         {
           "speaker": "Patient",
           "original": "Ik heb sinds gisteren flinke keelpijn en ik hoest veel.",
           "latin": "Ikh hep sint khistərən flinkə kéïlpaïn en ikh houst fél.",
           "fr": "Depuis hier, j’ai très mal à la gorge et je tousse beaucoup."
         },
         {
           "speaker": "Médecin",
           "original": "Heeft u ook koorts gehad?",
           "latin": "Héïft u okh korst khəhat?",
           "fr": "Avez-vous aussi eu de la fièvre ?"
         },
         {
           "speaker": "Patient",
           "original": "Ja, vannacht had ik bijna achtendertig graden.",
           "latin": "Ya, vannakht hat ikh baïna akhtən-dèrtikh khraadən.",
           "fr": "Oui, cette nuit, j’avais presque trente-huit degrés."
         },
         {
           "speaker": "Médecin",
           "original": "Kunt u goed slikken?",
           "latin": "Kunt u khout slikən?",
           "fr": "Pouvez-vous avaler correctement ?"
         },
         {
           "speaker": "Patient",
           "original": "Niet echt. Vooral als ik iets warms drink.",
           "latin": "Nit èkht. For-al als ikh its varms drink.",
           "fr": "Pas vraiment. Surtout quand je bois quelque chose de chaud."
         },
         {
           "speaker": "Médecin",
           "original": "Ik zal even naar uw keel kijken.",
           "latin": "Ikh zal évən naar u kéïl kaïkən.",
           "fr": "Je vais regarder votre gorge."
         },
         {
           "speaker": "Patient",
           "original": "Denkt u dat het een infectie is?",
           "latin": "Dènkt u dat et ən infèksie is?",
           "fr": "Pensez-vous que ce soit une infection ?"
         },
         {
           "speaker": "Médecin",
           "original": "Waarschijnlijk een virus. Neem voldoende rust en drink regelmatig water.",
           "latin": "Vaarskhaïn-lək ən virus. Néïm foldondə rust en drink rékhəlmatikh vatər.",
           "fr": "Probablement un virus. Reposez-vous suffisamment et buvez régulièrement de l’eau."
         },
         {
           "speaker": "Patient",
           "original": "Moet ik terugkomen als het niet beter wordt?",
           "latin": "Mout ikh teroukhkomən als et nit béter vort?",
           "fr": "Dois-je revenir si cela ne s’améliore pas ?"
         }
       ],
       "grammar": [
         {
           "title": "Depuis avec sinds",
           "example": "Sinds gisteren",
           "explanation": "Sinds indique le point de départ d’une situation qui continue : sinds maandag, sinds twee jaar."
         },
         {
           "title": "Le passé de hebben",
           "example": "Had ik bijna achtendertig graden",
           "explanation": "Had est l’imparfait de hebben. Il sert ici à rapporter un état passé."
         },
         {
           "title": "La subordonnée avec als",
           "example": "Als ik iets warms drink",
           "explanation": "Après als, le verbe conjugué se place en fin de proposition."
         },
         {
           "title": "Le futur avec zullen",
           "example": "Ik zal even kijken",
           "explanation": "Zullen + infinitif peut exprimer une décision immédiate ou une proposition : « je vais regarder »."
         },
         {
           "title": "Le modal moeten",
           "example": "Moet ik terugkomen?",
           "explanation": "Moeten exprime l’obligation ou la nécessité. À l’infinitif, il se place après le verbe conjugué."
         }
       ],
       "vocabulary": [
         {
           "term": "de keelpijn",
           "latin": "də kéïlpaïn",
           "meaning": "le mal de gorge",
           "kind": "nom"
         },
         {
           "term": "hoesten",
           "latin": "houstən",
           "meaning": "tousser",
           "kind": "verbe"
         },
         {
           "term": "de koorts",
           "latin": "də korst",
           "meaning": "la fièvre",
           "kind": "nom"
         },
         {
           "term": "vannacht",
           "latin": "vannakht",
           "meaning": "cette nuit",
           "kind": "adverbe"
         },
         {
           "term": "slikken",
           "latin": "slikən",
           "meaning": "avaler",
           "kind": "verbe"
         },
         {
           "term": "warm",
           "latin": "varm",
           "meaning": "chaud",
           "kind": "adjectif"
         },
         {
           "term": "de keel",
           "latin": "də kéïl",
           "meaning": "la gorge",
           "kind": "nom"
         },
         {
           "term": "waarschijnlijk",
           "latin": "vaarskhaïn-lək",
           "meaning": "probablement",
           "kind": "adverbe"
         },
         {
           "term": "voldoende",
           "latin": "foldondə",
           "meaning": "suffisamment",
           "kind": "adverbe"
         },
         {
           "term": "terugkomen",
           "latin": "teroukhkomən",
           "meaning": "revenir",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot néerlandais correspondant.",
           "options": [
             "de keelpijn",
             "hoesten",
             "de koorts"
           ],
           "accepted": [
             "de keelpijn"
           ],
           "explanation": "de keelpijn signifie « le mal de gorge »."
         },
         {
           "type": "text",
           "question": "Traduisez : « cette nuit ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "vannacht"
           ],
           "solution": "vannacht",
           "explanation": "vannacht signifie « cette nuit »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant.",
           "prompt": "la gorge",
           "accepted": [
             "de keel"
           ],
           "solution": "de keel",
           "explanation": "de keel signifie « la gorge »."
         },
         {
           "type": "choice",
           "question": "Quelle expression du dialogue signifie « revenir » ?",
           "options": [
             "waarschijnlijk",
             "voldoende",
             "terugkomen"
           ],
           "accepted": [
             "terugkomen"
           ],
           "explanation": "terugkomen signifie « revenir »."
         }
       ]
     },
     "3": {
       "title": "Un problème de transport",
       "setting": "À la gare, une voyageuse cherche une solution après l’annulation de son train.",
       "dialogue": [
         {
           "speaker": "Voyageuse",
           "original": "Excuseer, mijn trein naar Den Haag is geannuleerd.",
           "latin": "Ekskyzér, maïn tréïn naar Den Haakh is khéannulérd.",
           "fr": "Excusez-moi, mon train pour La Haye a été annulé."
         },
         {
           "speaker": "Employé",
           "original": "Dat klopt. Er is een storing op het spoor.",
           "latin": "Dat klopt. Èr is ən storing op et spor.",
           "fr": "C’est exact. Il y a un incident sur la voie."
         },
         {
           "speaker": "Voyageuse",
           "original": "Weet u wanneer de treinen weer rijden?",
           "latin": "Véït u vanér də tréïnən vér raïdən?",
           "fr": "Savez-vous quand les trains circuleront de nouveau ?"
         },
         {
           "speaker": "Employé",
           "original": "Volgens de laatste informatie duurt het minstens een uur.",
           "latin": "Folkhəns də laatstə informatsiə dyrt et minstəns ən ur.",
           "fr": "Selon les dernières informations, cela prendra au moins une heure."
         },
         {
           "speaker": "Voyageuse",
           "original": "Kan ik misschien een andere route nemen?",
           "latin": "Kan ikh misskhin ən anderə routə néïmən?",
           "fr": "Puis-je éventuellement prendre un autre itinéraire ?"
         },
         {
           "speaker": "Employé",
           "original": "U kunt via Leiden reizen. Daar stapt u over.",
           "latin": "U kunt via Léïdən réïzən. Daar stapt u over.",
           "fr": "Vous pouvez passer par Leyde. Vous y changerez de train."
         },
         {
           "speaker": "Voyageuse",
           "original": "Moet ik daarvoor een nieuw kaartje kopen?",
           "latin": "Mout ikh daarfor ən niw kaart-yə kopən?",
           "fr": "Dois-je acheter un nouveau billet pour cela ?"
         },
         {
           "speaker": "Employé",
           "original": "Nee, uw huidige kaartje blijft geldig.",
           "latin": "Néï, u hyidikhə kaart-yə blaïft khaldikh.",
           "fr": "Non, votre billet actuel reste valable."
         },
         {
           "speaker": "Voyageuse",
           "original": "Waar kan ik zien op welk perron de trein vertrekt?",
           "latin": "Var kan ikh zin op vélk perron də tréïn vertrekt?",
           "fr": "Où puis-je voir de quel quai part le train ?"
         },
         {
           "speaker": "Employé",
           "original": "Op de schermen bij de ingang. Fijne reis verder!",
           "latin": "Op də skhèrmən baï də inkhankh. Faïné réïs verder!",
           "fr": "Sur les écrans près de l’entrée. Bonne continuation !"
         }
       ],
       "grammar": [
         {
           "title": "Le passif au parfait",
           "example": "Mijn trein is geannuleerd.",
           "explanation": "Le passif se forme avec worden + participe passé ; au parfait, zijn + participe passé de worden : is geannuleerd."
         },
         {
           "title": "La durée avec duren",
           "example": "Het duurt minstens een uur",
           "explanation": "Duren signifie « durer / prendre du temps ». Minstens signifie « au moins »."
         },
         {
           "title": "La question indirecte",
           "example": "Weet u wanneer de treinen weer rijden?",
           "explanation": "Dans une question indirecte, le verbe conjugué se place à la fin de la proposition subordonnée."
         },
         {
           "title": "La préposition via",
           "example": "Via Leiden reizen",
           "explanation": "Via signifie « en passant par ». Elle introduit une étape ou un itinéraire."
         },
         {
           "title": "La proposition relative avec op welk",
           "example": "Op welk perron de trein vertrekt",
           "explanation": "Dans une interrogative indirecte introduite par welk, le verbe se place à la fin."
         }
       ],
       "vocabulary": [
         {
           "term": "annuleren",
           "latin": "annulérən",
           "meaning": "annuler",
           "kind": "verbe"
         },
         {
           "term": "de storing",
           "latin": "də storing",
           "meaning": "la perturbation, la panne",
           "kind": "nom"
         },
         {
           "term": "het spoor",
           "latin": "et spor",
           "meaning": "la voie ferrée",
           "kind": "nom"
         },
         {
           "term": "volgens",
           "latin": "folkhəns",
           "meaning": "selon",
           "kind": "préposition"
         },
         {
           "term": "minstens",
           "latin": "minstəns",
           "meaning": "au moins",
           "kind": "adverbe"
         },
         {
           "term": "de route",
           "latin": "də routə",
           "meaning": "l’itinéraire",
           "kind": "nom"
         },
         {
           "term": "overstappen",
           "latin": "overstappən",
           "meaning": "changer (de train)",
           "kind": "verbe"
         },
         {
           "term": "het kaartje",
           "latin": "et kaart-yə",
           "meaning": "le billet",
           "kind": "nom"
         },
         {
           "term": "geldig",
           "latin": "khældikh",
           "meaning": "valable",
           "kind": "adjectif"
         },
         {
           "term": "het perron",
           "latin": "et perron",
           "meaning": "le quai",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot néerlandais correspondant.",
           "options": [
             "annuleren",
             "de storing",
             "het spoor"
           ],
           "accepted": [
             "annuleren"
           ],
           "explanation": "annuleren signifie « annuler »."
         },
         {
           "type": "text",
           "question": "Traduisez : « selon ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "volgens"
           ],
           "solution": "volgens",
           "explanation": "volgens signifie « selon »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant.",
           "prompt": "changer (de train)",
           "accepted": [
             "overstappen"
           ],
           "solution": "overstappen",
           "explanation": "overstappen signifie « changer (de train) »."
         },
         {
           "type": "choice",
           "question": "Quelle expression du dialogue signifie « le quai » ?",
           "options": [
             "het kaartje",
             "geldig",
             "het perron"
           ],
           "accepted": [
             "het perron"
           ],
           "explanation": "het perron signifie « le quai »."
         }
       ]
     },
     "4": {
       "title": "Au travail : répartir les tâches",
       "setting": "Deux collègues organisent un projet et se répartissent les responsabilités.",
       "dialogue": [
         {
           "speaker": "Lotte",
           "original": "Heb je het verslag voor de vergadering al gelezen?",
           "latin": "Hep ye et verslag for də fèrkhadéring al khélézən?",
           "fr": "As-tu déjà lu le rapport pour la réunion ?"
         },
         {
           "speaker": "Amir",
           "original": "Ja, maar ik heb nog een paar opmerkingen.",
           "latin": "Ya, maar ikh hep nokh ən paar opmerkingən.",
           "fr": "Oui, mais j’ai encore quelques remarques."
         },
         {
           "speaker": "Lotte",
           "original": "Welke onderdelen moeten we aanpassen?",
           "latin": "Vélkə onderdélən moutən və aanpassən?",
           "fr": "Quelles parties devons-nous modifier ?"
         },
         {
           "speaker": "Amir",
           "original": "Vooral de planning, omdat de deadline is vervroegd.",
           "latin": "For-al də planning, om-dat də dédlaïn is vervroukht.",
           "fr": "Surtout le calendrier, parce que la date limite a été avancée."
         },
         {
           "speaker": "Lotte",
           "original": "Dan zal ik de nieuwe planning opstellen.",
           "latin": "Dan zal ikh də niwə planning opstèllən.",
           "fr": "Dans ce cas, je vais établir le nouveau calendrier."
         },
         {
           "speaker": "Amir",
           "original": "Prima. Ik neem ondertussen contact op met de leverancier.",
           "latin": "Prima. Ikh néïm ondertussən kontakt op met də léveransir.",
           "fr": "Parfait. Pendant ce temps, je contacte le fournisseur."
         },
         {
           "speaker": "Lotte",
           "original": "Kun je hem vragen of hij vrijdag kan leveren?",
           "latin": "Kun ye hem vraakhən of haï vraïdakh kan léverən?",
           "fr": "Peux-tu lui demander s’il peut livrer vendredi ?"
         },
         {
           "speaker": "Amir",
           "original": "Dat doe ik. Als hij niet kan, zoeken we een alternatief.",
           "latin": "Dat dou ikh. Als haï nit kan, zoukən və ən alternatíf.",
           "fr": "Je m’en occupe. S’il ne peut pas, nous chercherons une solution de remplacement."
         },
         {
           "speaker": "Lotte",
           "original": "Laten we morgenmiddag alles samen controleren.",
           "latin": "Laatən və morxənmidakh alles saamən kontrolérən.",
           "fr": "Contrôlons tout ensemble demain après-midi."
         },
         {
           "speaker": "Amir",
           "original": "Goed idee. Dan weten we zeker dat we op tijd klaar zijn.",
           "latin": "Khout idéï. Dan vétən və zéïker dat və op taït klaar zaïn.",
           "fr": "Bonne idée. Ainsi, nous saurons avec certitude que nous serons prêts à temps."
         }
       ],
       "grammar": [
         {
           "title": "Le parfait et les participes",
           "example": "Ik heb het verslag gelezen",
           "explanation": "Le participe passé de lezen est gelezen. De nombreux verbes forts ont un participe irrégulier."
         },
         {
           "title": "L’obligation avec moeten",
           "example": "Welke onderdelen moeten we aanpassen?",
           "explanation": "Moeten exprime ici une tâche nécessaire. Le verbe à l’infinitif se place en fin de proposition."
         },
         {
           "title": "La cause avec omdat",
           "example": "Omdat de deadline is vervroegd",
           "explanation": "Omdat introduit une subordonnée : le groupe verbal se place à la fin."
         },
         {
           "title": "Le verbe séparable contact opnemen",
           "example": "Ik neem contact op",
           "explanation": "Au présent, le verbe se sépare : neem … op. À l’infinitif, on écrit contact opnemen."
         },
         {
           "title": "La condition et le futur",
           "example": "Als hij niet kan, zoeken we…",
           "explanation": "Après als, le verbe va à la fin. Dans la principale, le verbe conjugué reste en deuxième position."
         }
       ],
       "vocabulary": [
         {
           "term": "het verslag",
           "latin": "et verslag",
           "meaning": "le rapport",
           "kind": "nom"
         },
         {
           "term": "de vergadering",
           "latin": "də fèrkhadéring",
           "meaning": "la réunion",
           "kind": "nom"
         },
         {
           "term": "de opmerking",
           "latin": "də opmerking",
           "meaning": "la remarque",
           "kind": "nom"
         },
         {
           "term": "aanpassen",
           "latin": "aanpassən",
           "meaning": "modifier, adapter",
           "kind": "verbe"
         },
         {
           "term": "de planning",
           "latin": "də planning",
           "meaning": "le planning",
           "kind": "nom"
         },
         {
           "term": "de deadline",
           "latin": "də dédlaïn",
           "meaning": "la date limite",
           "kind": "nom"
         },
         {
           "term": "vervroegen",
           "latin": "vervroukhən",
           "meaning": "avancer (une date)",
           "kind": "verbe"
         },
         {
           "term": "opstellen",
           "latin": "opstèllən",
           "meaning": "établir, rédiger",
           "kind": "verbe"
         },
         {
           "term": "de leverancier",
           "latin": "də léveransir",
           "meaning": "le fournisseur",
           "kind": "nom"
         },
         {
           "term": "op tijd",
           "latin": "op taït",
           "meaning": "à temps",
           "kind": "expression"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot néerlandais correspondant.",
           "options": [
             "het verslag",
             "de vergadering",
             "de opmerking"
           ],
           "accepted": [
             "het verslag"
           ],
           "explanation": "het verslag signifie « le rapport »."
         },
         {
           "type": "text",
           "question": "Traduisez : « modifier, adapter ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "aanpassen"
           ],
           "solution": "aanpassen",
           "explanation": "aanpassen signifie « modifier, adapter »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant.",
           "prompt": "avancer (une date)",
           "accepted": [
             "vervroegen"
           ],
           "solution": "vervroegen",
           "explanation": "vervroegen signifie « avancer (une date) »."
         },
         {
           "type": "choice",
           "question": "Quelle expression du dialogue signifie « à temps » ?",
           "options": [
             "opstellen",
             "de leverancier",
             "op tijd"
           ],
           "accepted": [
             "op tijd"
           ],
           "explanation": "op tijd signifie « à temps »."
         }
       ]
     },
     "5": {
       "title": "Préparer un week-end",
       "setting": "Un couple choisit une destination et organise un séjour de deux jours.",
       "dialogue": [
         {
           "speaker": "Eva",
           "original": "Zullen we volgend weekend naar de kust gaan?",
           "latin": "Zalən və folkhənd véïkend naar də kust khan?",
           "fr": "Et si nous allions à la côte le week-end prochain ?"
         },
         {
           "speaker": "Mark",
           "original": "Dat lijkt me leuk. Heb je al een plaats in gedachten?",
           "latin": "Dat laïkt mə leouk. Hep ye al ən plaats in khədakhtən?",
           "fr": "Cela me plaît. As-tu déjà un endroit en tête ?"
         },
         {
           "speaker": "Eva",
           "original": "Ik dacht aan Zandvoort, omdat we daar met de trein kunnen komen.",
           "latin": "Ikh dakht aan Zandfort, om-dat və daar met də tréïn kunnən komən.",
           "fr": "Je pensais à Zandvoort, parce que nous pouvons y aller en train."
         },
         {
           "speaker": "Mark",
           "original": "Goed idee. Is het daar in deze tijd van het jaar niet te druk?",
           "latin": "Khout idéï. Is et daar in dézə taït fan et jaar nit tə druk?",
           "fr": "Bonne idée. N’y a-t-il pas trop de monde à cette période de l’année ?"
         },
         {
           "speaker": "Eva",
           "original": "Misschien, maar we kunnen vroeg vertrekken en langs het strand wandelen.",
           "latin": "Misskhin, maar və kunnən froekh vertrekkən en lankhs et strand wandelən.",
           "fr": "Peut-être, mais nous pouvons partir tôt et marcher le long de la plage."
         },
         {
           "speaker": "Mark",
           "original": "Zullen we ook een kamer voor één nacht reserveren?",
           "latin": "Zalən və okh ən kamər for éïn nakht rézervérən?",
           "fr": "Réserverons-nous aussi une chambre pour une nuit ?"
         },
         {
           "speaker": "Eva",
           "original": "Ja. Ik heb een klein hotel gevonden dat vlak bij het station ligt.",
           "latin": "Ya. Ikh hep ən klaïn hotel khəfondən dat vlak baï et statsyon likht.",
           "fr": "Oui. J’ai trouvé un petit hôtel situé tout près de la gare."
         },
         {
           "speaker": "Mark",
           "original": "Wat kost het per nacht?",
           "latin": "Vat kost et per nakht?",
           "fr": "Combien coûte-t-il par nuit ?"
         },
         {
           "speaker": "Eva",
           "original": "Zestig euro, inclusief ontbijt. Dat vind ik redelijk.",
           "latin": "Zèstikh œïro, inklusif ontbéït. Dat vint ikh rédələk.",
           "fr": "Soixante euros, petit-déjeuner compris. Je trouve cela raisonnable."
         },
         {
           "speaker": "Mark",
           "original": "Laten we boeken voordat de kamers vol zijn.",
           "latin": "Laatən və boukən for-dat də kamərs fol zaïn.",
           "fr": "Réservons avant que les chambres soient complètes."
         }
       ],
       "grammar": [
         {
           "title": "La proposition avec zullen",
           "example": "Zullen we… gaan?",
           "explanation": "Zullen + sujet + infinitif permet de faire une proposition : « Et si nous… ? »."
         },
         {
           "title": "L’imparfait de denken",
           "example": "Ik dacht aan Zandvoort",
           "explanation": "Dacht est l’imparfait de denken. Il sert ici à présenter une idée envisagée."
         },
         {
           "title": "La subordonnée avec omdat",
           "example": "Omdat we daar met de trein kunnen komen",
           "explanation": "Après omdat, le groupe verbal se place à la fin ; les verbes modaux accompagnent l’infinitif final."
         },
         {
           "title": "La relative avec dat",
           "example": "Een hotel dat vlak bij het station ligt",
           "explanation": "Dat reprend un nom neutre singulier (het hotel). Dans la relative, le verbe conjugué est à la fin."
         },
         {
           "title": "Avant que avec voordat",
           "example": "Voordat de kamers vol zijn",
           "explanation": "Voordat signifie « avant que ». Dans la subordonnée, le verbe conjugué vient à la fin."
         }
       ],
       "vocabulary": [
         {
           "term": "de kust",
           "latin": "də kust",
           "meaning": "la côte",
           "kind": "nom"
         },
         {
           "term": "in gedachten",
           "latin": "in khədakhtən",
           "meaning": "à l’esprit",
           "kind": "expression"
         },
         {
           "term": "deze tijd van het jaar",
           "latin": "dézə taït fan et jaar",
           "meaning": "cette période de l’année",
           "kind": "expression"
         },
         {
           "term": "druk",
           "latin": "druk",
           "meaning": "bondé, animé",
           "kind": "adjectif"
         },
         {
           "term": "het strand",
           "latin": "et strand",
           "meaning": "la plage",
           "kind": "nom"
         },
         {
           "term": "reserveren",
           "latin": "rézervérən",
           "meaning": "réserver",
           "kind": "verbe"
         },
         {
           "term": "vlak bij",
           "latin": "vlak baï",
           "meaning": "tout près de",
           "kind": "préposition"
         },
         {
           "term": "het station",
           "latin": "et statsyon",
           "meaning": "la gare",
           "kind": "nom"
         },
         {
           "term": "redelijk",
           "latin": "rédələk",
           "meaning": "raisonnable",
           "kind": "adjectif"
         },
         {
           "term": "voordat",
           "latin": "fordat",
           "meaning": "avant que",
           "kind": "conjonction"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le mot néerlandais correspondant.",
           "options": [
             "de kust",
             "in gedachten",
             "deze tijd van het jaar"
           ],
           "accepted": [
             "de kust"
           ],
           "explanation": "de kust signifie « la côte »."
         },
         {
           "type": "text",
           "question": "Traduisez : « bondé, animé ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "druk"
           ],
           "solution": "druk",
           "explanation": "druk signifie « bondé, animé »."
         },
         {
           "type": "text",
           "question": "Retrouvez le mot néerlandais correspondant.",
           "prompt": "tout près de",
           "accepted": [
             "vlak bij"
           ],
           "solution": "vlak bij",
           "explanation": "vlak bij signifie « tout près de »."
         },
         {
           "type": "choice",
           "question": "Quelle expression du dialogue signifie « avant que » ?",
           "options": [
             "het station",
             "redelijk",
             "voordat"
           ],
           "accepted": [
             "voordat"
           ],
           "explanation": "voordat signifie « avant que »."
         }
       ]
     }
   },
   B1: {
     "1": {
       "title": "Un désaccord entre voisins",
       "setting": "Deux voisins cherchent une solution après plusieurs soirées bruyantes.",
       "dialogue": [
         {
           "speaker": "Nora",
           "original": "Ik wilde even met je praten over het lawaai van afgelopen weekend.",
           "latin": "Ikh vil-də évən met ye praatən over et lawaaï fan afkhəlopən véïkend.",
           "fr": "Je voulais te parler du bruit du week-end dernier."
         },
         {
           "speaker": "Bram",
           "original": "O, was het weer te laat? Ik had niet door dat jullie er last van hadden.",
           "latin": "O, vas et vér tə laat? Ikh hat nit dor dat yullə èr last fan haddən.",
           "fr": "Oh, était-ce encore trop tard ? Je ne m’étais pas rendu compte que cela vous gênait."
         },
         {
           "speaker": "Nora",
           "original": "De muziek stond na middernacht behoorlijk hard.",
           "latin": "Də muzyik stond na middernakht bəhorlək hard.",
           "fr": "La musique était assez forte après minuit."
         },
         {
           "speaker": "Bram",
           "original": "Dat spijt me. We vierden de verjaardag van mijn zus.",
           "latin": "Dat spaït mə. Və virdən də fərjaardakh fan maïn zus.",
           "fr": "Je suis désolé. Nous fêtions l’anniversaire de ma sœur."
         },
         {
           "speaker": "Nora",
           "original": "Dat begrijp ik, maar de kinderen konden niet slapen.",
           "latin": "Dat bəkhraïp ikh, maar də kindərən kondən nit slaapən.",
           "fr": "Je comprends, mais les enfants n’arrivaient pas à dormir."
         },
         {
           "speaker": "Bram",
           "original": "Had je me maar even gebeld, dan had ik het volume zachter gezet.",
           "latin": "Hat ye mə maar évən khəbèlt, dan hat ikh et volume zakhtər khəzet.",
           "fr": "Si seulement tu m’avais appelé, j’aurais baissé le volume."
         },
         {
           "speaker": "Nora",
           "original": "Ik wilde de avond niet verpesten, daarom heb ik gewacht tot de ochtend.",
           "latin": "Ikh vil-də də avond nit verpestən, daarom hep ikh khəvakht tot də okhtənt.",
           "fr": "Je ne voulais pas gâcher la soirée, c’est pourquoi j’ai attendu le matin."
         },
         {
           "speaker": "Bram",
           "original": "Dat snap ik. Volgende keer houden we na elf uur rekening met de buren.",
           "latin": "Dat snap ikh. Folkhəndə kér houdən və na elf ur rékening met də byrə(n).",
           "fr": "Je comprends. La prochaine fois, après onze heures, nous ferons attention aux voisins."
         },
         {
           "speaker": "Nora",
           "original": "Fijn. Dan is het voor iedereen prettiger.",
           "latin": "Faïn. Dan is et for édéréïn prettikhər.",
           "fr": "Bien. Ce sera plus agréable pour tout le monde."
         },
         {
           "speaker": "Bram",
           "original": "Bedankt dat je het rustig hebt aangekaart.",
           "latin": "Bədankht dat ye et rustikh hep aangəkaart.",
           "fr": "Merci d’avoir abordé le sujet calmement."
         }
       ],
       "grammar": [
         {
           "title": "L’imparfait pour le contexte",
           "example": "Ik wilde even met je praten",
           "explanation": "Wilde présente une intention passée ; l’imparfait sert souvent à introduire une démarche avec tact."
         },
         {
           "title": "La proposition avec dat",
           "example": "Ik had niet door dat jullie er last van hadden",
           "explanation": "Après dat, le verbe conjugué se place à la fin de la subordonnée."
         },
         {
           "title": "Le plus-que-parfait",
           "example": "Ik had gewacht",
           "explanation": "Had + participe passé exprime une action antérieure à un autre moment passé."
         },
         {
           "title": "La condition irréelle passée",
           "example": "Had je me maar gebeld, dan had ik…",
           "explanation": "Cette construction exprime un regret ou une situation passée qui aurait pu être différente."
         },
         {
           "title": "Le verbe séparable rekening houden met",
           "example": "We houden rekening met de buren",
           "explanation": "Houden et rekening sont séparés dans la proposition principale ; l’expression signifie « tenir compte de »."
         }
       ],
       "vocabulary": [
         {
           "term": "het lawaai",
           "latin": "het lawaai",
           "meaning": "le bruit",
           "kind": "nom"
         },
         {
           "term": "afgelopen",
           "latin": "afgelopen",
           "meaning": "dernier, écoulé",
           "kind": "adjectif"
         },
         {
           "term": "last hebben van",
           "latin": "last hebben van",
           "meaning": "être gêné par",
           "kind": "expression"
         },
         {
           "term": "behoorlijk",
           "latin": "behoorlijk",
           "meaning": "assez, considérablement",
           "kind": "adverbe"
         },
         {
           "term": "de verjaardag",
           "latin": "de verjaardag",
           "meaning": "l’anniversaire",
           "kind": "nom"
         },
         {
           "term": "het volume",
           "latin": "het volume",
           "meaning": "le volume sonore",
           "kind": "nom"
         },
         {
           "term": "verpesten",
           "latin": "verpesten",
           "meaning": "gâcher",
           "kind": "verbe"
         },
         {
           "term": "rekening houden met",
           "latin": "rekening houden met",
           "meaning": "tenir compte de",
           "kind": "expression"
         },
         {
           "term": "prettig",
           "latin": "prettig",
           "meaning": "agréable",
           "kind": "adjectif"
         },
         {
           "term": "aankaarten",
           "latin": "aankaarten",
           "meaning": "aborder (un sujet)",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "het lawaai",
             "afgelopen",
             "last hebben van"
           ],
           "accepted": [
             "het lawaai"
           ],
           "explanation": "het lawaai signifie « le bruit »."
         },
         {
           "type": "text",
           "question": "Traduisez : « assez, considérablement ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "behoorlijk"
           ],
           "solution": "behoorlijk",
           "explanation": "behoorlijk signifie « assez, considérablement »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "tenir compte de",
           "accepted": [
             "rekening houden met"
           ],
           "solution": "rekening houden met",
           "explanation": "rekening houden met signifie « tenir compte de »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « aborder (un sujet) » ?",
           "options": [
             "verpesten",
             "prettig",
             "aankaarten"
           ],
           "accepted": [
             "aankaarten"
           ],
           "explanation": "aankaarten signifie « aborder (un sujet) »."
         }
       ]
     },
     "2": {
       "title": "Un entretien d’embauche",
       "setting": "Une candidate échange avec une responsable des ressources humaines.",
       "dialogue": [
         {
           "speaker": "Recruteuse",
           "original": "Kunt u iets vertellen over uw huidige functie en uw belangrijkste taken?",
           "latin": "Kunt u its fərtellən over u hyidikhə funktsiə en u belankraïkstə taakən?",
           "fr": "Pouvez-vous parler de votre poste actuel et de vos principales missions ?"
         },
         {
           "speaker": "Candidate",
           "original": "Ik coördineer een klein team en bewaak daarnaast de planning.",
           "latin": "Ik koordinér ən klaïn tim en bəvaak daarnaast də planning.",
           "fr": "Je coordonne une petite équipe et je veille également au planning."
         },
         {
           "speaker": "Recruteuse",
           "original": "Wat spreekt u vooral aan in deze vacature?",
           "latin": "Vat spréïkt u for-al aan in dézə fakatur?",
           "fr": "Qu’est-ce qui vous attire surtout dans cette offre ?"
         },
         {
           "speaker": "Candidate",
           "original": "De combinatie van verantwoordelijkheid en de mogelijkheid om nieuwe projecten op te zetten.",
           "latin": "Də kombinatsiə fan férantvordələkhaït en də mokələkhaït om niwə projèktən op tə zettən.",
           "fr": "La combinaison de responsabilités et la possibilité de lancer de nouveaux projets."
         },
         {
           "speaker": "Recruteuse",
           "original": "Kunt u een voorbeeld geven van een lastige situatie die u hebt opgelost?",
           "latin": "Kunt u ən forbélt khévən fan ən lastikhə situatsiə di u hep opkhəlost?",
           "fr": "Pouvez-vous donner un exemple de situation difficile que vous avez résolue ?"
         },
         {
           "speaker": "Candidate",
           "original": "Toen twee collega's uitvielen, heb ik de taken opnieuw verdeeld.",
           "latin": "Toun tvéï kolékhās œïtvilən, hep ikh də taakən opniw fərdéïlt.",
           "fr": "Lorsque deux collègues ont été absents, j’ai redistribué les tâches."
         },
         {
           "speaker": "Recruteuse",
           "original": "Hoe reageerde het team daarop?",
           "latin": "Hou réakhérdə et tim daarop?",
           "fr": "Comment l’équipe a-t-elle réagi ?"
         },
         {
           "speaker": "Candidate",
           "original": "In het begin was er twijfel, maar uiteindelijk werkte de nieuwe verdeling goed.",
           "latin": "In et bəkhïn vas èr tvaïfəl, maar œït-éïndələk verkhtə də niwə fərdéling khout.",
           "fr": "Au début, il y avait des hésitations, mais finalement la nouvelle répartition a bien fonctionné."
         },
         {
           "speaker": "Recruteuse",
           "original": "Wanneer zou u eventueel kunnen beginnen?",
           "latin": "Vanér zou u éventuél kunnən bəkhinnən?",
           "fr": "Quand pourriez-vous éventuellement commencer ?"
         },
         {
           "speaker": "Candidate",
           "original": "Ik zou mijn huidige werkgever eerst netjes willen informeren.",
           "latin": "Ikh zou maïn hyidikhə verkhéver éïrst nét-yəs villən informérən.",
           "fr": "Je voudrais d’abord informer correctement mon employeur actuel."
         }
       ],
       "grammar": [
         {
           "title": "Le modal kunnen pour la demande polie",
           "example": "Kunt u iets vertellen…?",
           "explanation": "Kunt u + infinitif est une formulation polie pour demander une information ou une action."
         },
         {
           "title": "Le verbe séparable opzetten",
           "example": "Projecten opzetten",
           "explanation": "Dans une proposition principale, opzetten se sépare : ik zet projecten op."
         },
         {
           "title": "La relative avec die",
           "example": "Een situatie die u hebt opgelost",
           "explanation": "Die reprend un nom commun de-woord ; le verbe conjugué se place à la fin de la relative."
         },
         {
           "title": "Le passé composé",
           "example": "Ik heb de taken verdeeld",
           "explanation": "Hebben + participe passé rapporte une action achevée ; verdeeld est le participe de verdelen."
         },
         {
           "title": "Le conditionnel avec zouden",
           "example": "Ik zou willen informeren",
           "explanation": "Zou + infinitif permet d’exprimer une intention atténuée ou une hypothèse."
         }
       ],
       "vocabulary": [
         {
           "term": "de functie",
           "latin": "de functie",
           "meaning": "le poste, la fonction",
           "kind": "nom"
         },
         {
           "term": "de taak",
           "latin": "de taak",
           "meaning": "la tâche, la mission",
           "kind": "nom"
         },
         {
           "term": "bewaken",
           "latin": "bewaken",
           "meaning": "veiller sur, surveiller",
           "kind": "verbe"
         },
         {
           "term": "de vacature",
           "latin": "de vacature",
           "meaning": "l’offre d’emploi",
           "kind": "nom"
         },
         {
           "term": "de verantwoordelijkheid",
           "latin": "de verantwoordelijkheid",
           "meaning": "la responsabilité",
           "kind": "nom"
         },
         {
           "term": "opzetten",
           "latin": "opzetten",
           "meaning": "mettre en place",
           "kind": "verbe"
         },
         {
           "term": "uitvallen",
           "latin": "uitvallen",
           "meaning": "être absent / tomber en panne",
           "kind": "verbe"
         },
         {
           "term": "verdelen",
           "latin": "verdelen",
           "meaning": "répartir",
           "kind": "verbe"
         },
         {
           "term": "de twijfel",
           "latin": "de twijfel",
           "meaning": "le doute",
           "kind": "nom"
         },
         {
           "term": "netjes",
           "latin": "netjes",
           "meaning": "correctement, soigneusement",
           "kind": "adverbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "de functie",
             "de taak",
             "bewaken"
           ],
           "accepted": [
             "de functie"
           ],
           "explanation": "de functie signifie « le poste, la fonction »."
         },
         {
           "type": "text",
           "question": "Traduisez : « l’offre d’emploi ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de vacature"
           ],
           "solution": "de vacature",
           "explanation": "de vacature signifie « l’offre d’emploi »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "répartir",
           "accepted": [
             "verdelen"
           ],
           "solution": "verdelen",
           "explanation": "verdelen signifie « répartir »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « correctement, soigneusement » ?",
           "options": [
             "uitvallen",
             "de twijfel",
             "netjes"
           ],
           "accepted": [
             "netjes"
           ],
           "explanation": "netjes signifie « correctement, soigneusement »."
         }
       ]
     },
     "3": {
       "title": "Réclamation auprès d’un fournisseur",
       "setting": "Un client téléphone à une entreprise après avoir reçu une commande incomplète.",
       "dialogue": [
         {
           "speaker": "Client",
           "original": "Ik bel omdat een deel van mijn bestelling ontbreekt.",
           "latin": "Ikh bel om-dat ən déél fan maïn bəstellinkh ontbréékt.",
           "fr": "J’appelle parce qu’une partie de ma commande manque."
         },
         {
           "speaker": "Service client",
           "original": "Dat is vervelend. Mag ik uw bestelnummer noteren?",
           "latin": "Dat is fərvélənd. Makh ikh u bəstelnummer notérən?",
           "fr": "C’est regrettable. Puis-je noter votre numéro de commande ?"
         },
         {
           "speaker": "Client",
           "original": "Natuurlijk, het nummer staat bovenaan de bevestigingsmail.",
           "latin": "Natyrlək, et nummer staat bovən-aan də bəféïstikhingsméïl.",
           "fr": "Bien sûr, le numéro figure en haut du courriel de confirmation."
         },
         {
           "speaker": "Service client",
           "original": "Ik zie dat er twee onderdelen geleverd hadden moeten worden.",
           "latin": "Ikh zi dat èr tvéï onderdélən khélévərt haddən moutən wordən.",
           "fr": "Je vois que deux pièces auraient dû être livrées."
         },
         {
           "speaker": "Client",
           "original": "Precies. Eén ervan zat niet in de doos.",
           "latin": "Présies. Éïn ervan zat nit in də dos.",
           "fr": "Exactement. L’une d’elles n’était pas dans le carton."
         },
         {
           "speaker": "Service client",
           "original": "Onze excuses. We sturen het ontbrekende onderdeel vandaag nog op.",
           "latin": "Onzə ekskyzəs. Və styrən et ontbrékəndə onderdéél fan-daakh nokh op.",
           "fr": "Toutes nos excuses. Nous expédions la pièce manquante dès aujourd’hui."
         },
         {
           "speaker": "Client",
           "original": "Kunt u bevestigen wanneer ik het kan verwachten?",
           "latin": "Kunt u bəféïstikhən vanér ikh et kan fərvakhtən?",
           "fr": "Pouvez-vous confirmer quand je peux l’attendre ?"
         },
         {
           "speaker": "Service client",
           "original": "U ontvangt straks een e-mail met de verzendgegevens.",
           "latin": "U ontfangt strakhs ən éïmail met də fərzendkhékhévən(s).",
           "fr": "Vous recevrez tout à l’heure un e-mail avec les informations d’expédition."
         },
         {
           "speaker": "Client",
           "original": "Moet ik de rest van de bestelling terugsturen?",
           "latin": "Mout ikh də rest fan də bəstellinkh teroukhstyrən?",
           "fr": "Dois-je renvoyer le reste de la commande ?"
         },
         {
           "speaker": "Service client",
           "original": "Nee, u hoeft niets terug te sturen. Nogmaals onze excuses.",
           "latin": "Néï, u hoeft niets teroukh tə styrən. Nokhmaals onzə ekskyzəs.",
           "fr": "Non, vous n’avez rien à renvoyer. Encore toutes nos excuses."
         }
       ],
       "grammar": [
         {
           "title": "La cause avec omdat",
           "example": "Ik bel omdat…",
           "explanation": "Omdat introduit une subordonnée dont le verbe conjugué se place à la fin."
         },
         {
           "title": "Le passif modal",
           "example": "Hadden moeten worden geleverd",
           "explanation": "Le passif avec un modal se construit ici avec modal + worden + participe passé ; au passé, hadden moeten worden geleverd."
         },
         {
           "title": "Le pronom ervan",
           "example": "Eén ervan",
           "explanation": "Ervan signifie « de cela / parmi eux » et reprend un élément déjà mentionné."
         },
         {
           "title": "Le futur avec zullen",
           "example": "We sturen het vandaag nog op",
           "explanation": "Le présent peut exprimer un futur proche ; nog renforce ici l’idée de « dès aujourd’hui »."
         },
         {
           "title": "La tournure hoeven te",
           "example": "U hoeft niets terug te sturen",
           "explanation": "Hoeft + niet/niets + te + infinitif exprime l’absence de nécessité : « vous n’avez pas besoin de… »."
         }
       ],
       "vocabulary": [
         {
           "term": "ontbreken",
           "latin": "ontbreken",
           "meaning": "manquer",
           "kind": "verbe"
         },
         {
           "term": "de bestelling",
           "latin": "de bestelling",
           "meaning": "la commande",
           "kind": "nom"
         },
         {
           "term": "het bestelnummer",
           "latin": "het bestelnummer",
           "meaning": "le numéro de commande",
           "kind": "nom"
         },
         {
           "term": "de bevestigingsmail",
           "latin": "de bevestigingsmail",
           "meaning": "le courriel de confirmation",
           "kind": "nom"
         },
         {
           "term": "leveren",
           "latin": "leveren",
           "meaning": "livrer",
           "kind": "verbe"
         },
         {
           "term": "het onderdeel",
           "latin": "het onderdeel",
           "meaning": "la pièce, l’élément",
           "kind": "nom"
         },
         {
           "term": "de doos",
           "latin": "de doos",
           "meaning": "le carton, la boîte",
           "kind": "nom"
         },
         {
           "term": "ontbrekend",
           "latin": "ontbrekend",
           "meaning": "manquant",
           "kind": "adjectif"
         },
         {
           "term": "de verzendgegevens",
           "latin": "de verzendgegevens",
           "meaning": "les informations d’expédition",
           "kind": "nom"
         },
         {
           "term": "terugsturen",
           "latin": "terugsturen",
           "meaning": "renvoyer",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "ontbreken",
             "de bestelling",
             "het bestelnummer"
           ],
           "accepted": [
             "ontbreken"
           ],
           "explanation": "ontbreken signifie « manquer »."
         },
         {
           "type": "text",
           "question": "Traduisez : « le courriel de confirmation ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de bevestigingsmail"
           ],
           "solution": "de bevestigingsmail",
           "explanation": "de bevestigingsmail signifie « le courriel de confirmation »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "manquant",
           "accepted": [
             "ontbrekend"
           ],
           "solution": "ontbrekend",
           "explanation": "ontbrekend signifie « manquant »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « renvoyer » ?",
           "options": [
             "de doos",
             "de verzendgegevens",
             "terugsturen"
           ],
           "accepted": [
             "terugsturen"
           ],
           "explanation": "terugsturen signifie « renvoyer »."
         }
       ]
     },
     "4": {
       "title": "S’installer dans une nouvelle ville",
       "setting": "Une personne qui vient d’emménager demande conseil à une collègue.",
       "dialogue": [
         {
           "speaker": "Sofie",
           "original": "Je woont nu al een paar weken in Groningen. Hoe bevalt het?",
           "latin": "Ye vont nu al ən paar véïkən in Khroningən. Hou bəfalt et?",
           "fr": "Tu habites à Groningue depuis quelques semaines. Comment trouves-tu ça ?"
         },
         {
           "speaker": "David",
           "original": "Beter dan ik had verwacht. De stad is levendig, zonder dat het er te druk wordt.",
           "latin": "Bétər dan ikh hat fərvakht. Də stat is lévendikh, zonder dat et èr tə druk vort.",
           "fr": "Mieux que je ne l’avais prévu. La ville est vivante sans devenir trop animée."
         },
         {
           "speaker": "Sofie",
           "original": "Heb je inmiddels een vaste plek gevonden om boodschappen te doen?",
           "latin": "Hep ye inmid-dəls ən fastə plek khəfondən om bəskhodə tə don?",
           "fr": "As-tu entre-temps trouvé un endroit habituel pour faire les courses ?"
         },
         {
           "speaker": "David",
           "original": "Ja, er zit een markt om de hoek. Daar haal ik meestal verse producten.",
           "latin": "Ya, èr zit ən markt om də houk. Daar haal ikh mééstal fersə prodüktən.",
           "fr": "Oui, il y a un marché au coin de la rue. J’y achète généralement des produits frais."
         },
         {
           "speaker": "Sofie",
           "original": "En hoe is het openbaar vervoer geregeld?",
           "latin": "En hou is et open-baar fərfér khérékhəlt?",
           "fr": "Et comment les transports en commun sont-ils organisés ?"
         },
         {
           "speaker": "David",
           "original": "De bus rijdt vaak, al moet ik voor mijn werk nog steeds overstappen.",
           "latin": "Də bus raïdt vaak, al mout ikh for maïn verkh nokh stééds over-stappən.",
           "fr": "Le bus passe souvent, même si je dois encore changer pour aller au travail."
         },
         {
           "speaker": "Sofie",
           "original": "Misschien is een fiets uiteindelijk handiger.",
           "latin": "Misskhin is ən fits œït-éïndələk handikhər.",
           "fr": "Un vélo sera peut-être finalement plus pratique."
         },
         {
           "speaker": "David",
           "original": "Dat denk ik ook. Ik wil er een kopen zodra ik mijn eerste salaris heb ontvangen.",
           "latin": "Dat denk ikh okh. Ikh vil èr ən kopən zodra ikh maïn éïrstə salaris hep ontfangən.",
           "fr": "Je le pense aussi. Je veux en acheter un dès que j’aurai reçu mon premier salaire."
         },
         {
           "speaker": "Sofie",
           "original": "Als je wilt, kan ik je zaterdag een goede fietsenwinkel laten zien.",
           "latin": "Als ye vilt, kan ikh ye zaterdag ən khoudə fitsənvinkel laatən zin.",
           "fr": "Si tu veux, je peux te montrer un bon magasin de vélos samedi."
         },
         {
           "speaker": "David",
           "original": "Graag! Dan kan ik meteen verschillende modellen vergelijken.",
           "latin": "Khraakh! Dan kan ikh météén fərskhilləndə modèllən fərkhélaïkən.",
           "fr": "Avec plaisir ! Je pourrai comparer plusieurs modèles tout de suite."
         }
       ],
       "grammar": [
         {
           "title": "Le présent parfait et l’imparfait",
           "example": "Hoe bevalt het? / had verwacht",
           "explanation": "Le présent décrit la situation actuelle ; l’imparfait rapporte une attente passée."
         },
         {
           "title": "La tournure er zit",
           "example": "Er zit een markt om de hoek",
           "explanation": "Er zit / er staat / er ligt indiquent la présence d’un lieu selon sa représentation spatiale."
         },
         {
           "title": "La concession avec al",
           "example": "Al moet ik…",
           "explanation": "Al signifie ici « même si ». Il introduit une concession et entraîne l’ordre des mots d’une subordonnée."
         },
         {
           "title": "La subordonnée avec zodra",
           "example": "Zodra ik mijn salaris heb ontvangen",
           "explanation": "Zodra signifie « dès que ». Le verbe conjugué se place à la fin."
         },
         {
           "title": "Le causatif avec laten",
           "example": "Ik kan je een winkel laten zien",
           "explanation": "Laten + infinitif signifie « faire voir / montrer » ; le verbe principal reste à l’infinitif."
         }
       ],
       "vocabulary": [
         {
           "term": "bevallen",
           "latin": "bevallen",
           "meaning": "plaire, convenir",
           "kind": "verbe"
         },
         {
           "term": "levendig",
           "latin": "levendig",
           "meaning": "vivant, animé",
           "kind": "adjectif"
         },
         {
           "term": "inmiddels",
           "latin": "inmiddels",
           "meaning": "entre-temps, désormais",
           "kind": "adverbe"
         },
         {
           "term": "om de hoek",
           "latin": "om de hoek",
           "meaning": "au coin de la rue",
           "kind": "expression"
         },
         {
           "term": "boodschappen doen",
           "latin": "boodschappen doen",
           "meaning": "faire les courses",
           "kind": "expression"
         },
         {
           "term": "het openbaar vervoer",
           "latin": "het openbaar vervoer",
           "meaning": "les transports en commun",
           "kind": "nom"
         },
         {
           "term": "overstappen",
           "latin": "overstappen",
           "meaning": "changer (de transport)",
           "kind": "verbe"
         },
         {
           "term": "handig",
           "latin": "handig",
           "meaning": "pratique",
           "kind": "adjectif"
         },
         {
           "term": "het salaris",
           "latin": "het salaris",
           "meaning": "le salaire",
           "kind": "nom"
         },
         {
           "term": "vergelijken",
           "latin": "vergelijken",
           "meaning": "comparer",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "bevallen",
             "levendig",
             "inmiddels"
           ],
           "accepted": [
             "bevallen"
           ],
           "explanation": "bevallen signifie « plaire, convenir »."
         },
         {
           "type": "text",
           "question": "Traduisez : « au coin de la rue ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "om de hoek"
           ],
           "solution": "om de hoek",
           "explanation": "om de hoek signifie « au coin de la rue »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "pratique",
           "accepted": [
             "handig"
           ],
           "solution": "handig",
           "explanation": "handig signifie « pratique »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « comparer » ?",
           "options": [
             "overstappen",
             "het salaris",
             "vergelijken"
           ],
           "accepted": [
             "vergelijken"
           ],
           "explanation": "vergelijken signifie « comparer »."
         }
       ]
     },
     "5": {
       "title": "Débat sur le télétravail",
       "setting": "Deux collègues discutent des avantages et des limites du travail à distance.",
       "dialogue": [
         {
           "speaker": "Iris",
           "original": "Ik vind het prettig om een paar dagen per week thuis te werken.",
           "latin": "Ikh fint et prettikh om ən paar daakhən per véék thaïs tə verkən.",
           "fr": "Je trouve agréable de travailler à la maison quelques jours par semaine."
         },
         {
           "speaker": "Jeroen",
           "original": "Dat begrijp ik, vooral omdat je dan minder tijd kwijt bent aan reizen.",
           "latin": "Dat bəkhraïp ikh, for-al om-dat ye dan mindər taït kvaït bent aan réïzən.",
           "fr": "Je comprends, surtout parce que tu perds alors moins de temps dans les trajets."
         },
         {
           "speaker": "Iris",
           "original": "Precies. Bovendien kan ik me thuis beter concentreren op ingewikkelde taken.",
           "latin": "Présies. Bovəndin kan ikh mə thaïs bétər konsentrérən op ingewikkel-də taakən.",
           "fr": "Exactement. De plus, je peux mieux me concentrer chez moi sur les tâches complexes."
         },
         {
           "speaker": "Jeroen",
           "original": "Toch mis ik soms het spontane overleg met collega's.",
           "latin": "Tokh mis ikh soms et spontané over-lex met kolékhās.",
           "fr": "Pourtant, les échanges spontanés avec les collègues me manquent parfois."
         },
         {
           "speaker": "Iris",
           "original": "Dat is waar. Daarom probeer ik op kantoordagen bewust tijd vrij te maken voor overleg.",
           "latin": "Dat is vaar. Daarom probér ikh op kantoor-daakhən bəvust taït fraï tə maakən for over-lex.",
           "fr": "C’est vrai. C’est pourquoi j’essaie de réserver volontairement du temps aux échanges les jours au bureau."
         },
         {
           "speaker": "Jeroen",
           "original": "Zou een vaste teamdag per week een oplossing kunnen zijn?",
           "latin": "Zou ən fastə tim-dakh per véék ən oplossing kunnən zaïn?",
           "fr": "Une journée d’équipe fixe par semaine pourrait-elle être une solution ?"
         },
         {
           "speaker": "Iris",
           "original": "Dat zou helpen, zolang iedereen op die dag beschikbaar is.",
           "latin": "Dat zou helpən, zolang édéréïn op diə dakh bəskhikbaar is.",
           "fr": "Cela aiderait, tant que tout le monde est disponible ce jour-là."
         },
         {
           "speaker": "Jeroen",
           "original": "We zouden het eerst een maand kunnen uitproberen.",
           "latin": "Və zouden et éïrst ən maand kunnən œïtprobérən.",
           "fr": "Nous pourrions d’abord l’essayer pendant un mois."
         },
         {
           "speaker": "Iris",
           "original": "Goed idee. Daarna kunnen we bekijken of de samenwerking is verbeterd.",
           "latin": "Khout idéï. Daarna kunnən və bəkaïkən of də saamənverkhing is fərbétərt.",
           "fr": "Bonne idée. Ensuite, nous pourrons voir si la collaboration s’est améliorée."
         },
         {
           "speaker": "Jeroen",
           "original": "Ik stel voor dat we het tijdens het volgende overleg bespreken.",
           "latin": "Ikh stel for dat və et tidəns et folkhəndə over-lex bəsprekən.",
           "fr": "Je propose que nous en discutions lors de la prochaine réunion."
         }
       ],
       "grammar": [
         {
           "title": "La construction om te",
           "example": "Prettig om thuis te werken",
           "explanation": "Om te + infinitif complète un adjectif ou exprime un objectif."
         },
         {
           "title": "La concession avec toch",
           "example": "Toch mis ik…",
           "explanation": "Toch marque une opposition ou une concession : « pourtant »."
         },
         {
           "title": "La proposition avec zouden",
           "example": "Zou een vaste teamdag…?",
           "explanation": "Zouden + infinitif permet de formuler une suggestion de manière nuancée."
         },
         {
           "title": "La condition avec zolang",
           "example": "Zolang iedereen beschikbaar is",
           "explanation": "Zolang signifie « tant que ». Dans la subordonnée, le verbe conjugué se place à la fin."
         },
         {
           "title": "La proposition avec dat",
           "example": "Ik stel voor dat we het bespreken",
           "explanation": "Après dat, le verbe conjugué se place à la fin ; bespreken est l’infinitif final."
         }
       ],
       "vocabulary": [
         {
           "term": "kwijt zijn",
           "latin": "kwijt zijn",
           "meaning": "perdre (du temps)",
           "kind": "expression"
         },
         {
           "term": "bovendien",
           "latin": "bovendien",
           "meaning": "de plus",
           "kind": "adverbe"
         },
         {
           "term": "zich concentreren op",
           "latin": "zich concentreren op",
           "meaning": "se concentrer sur",
           "kind": "verbe pronominal"
         },
         {
           "term": "ingewikkeld",
           "latin": "ingewikkeld",
           "meaning": "complexe",
           "kind": "adjectif"
         },
         {
           "term": "het overleg",
           "latin": "het overleg",
           "meaning": "la concertation, l’échange",
           "kind": "nom"
         },
         {
           "term": "bewust",
           "latin": "bewust",
           "meaning": "volontairement, consciemment",
           "kind": "adverbe"
         },
         {
           "term": "beschikbaar",
           "latin": "beschikbaar",
           "meaning": "disponible",
           "kind": "adjectif"
         },
         {
           "term": "uitproberen",
           "latin": "uitproberen",
           "meaning": "essayer",
           "kind": "verbe"
         },
         {
           "term": "de samenwerking",
           "latin": "de samenwerking",
           "meaning": "la collaboration",
           "kind": "nom"
         },
         {
           "term": "voorstellen",
           "latin": "voorstellen",
           "meaning": "proposer",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "kwijt zijn",
             "bovendien",
             "zich concentreren op"
           ],
           "accepted": [
             "kwijt zijn"
           ],
           "explanation": "kwijt zijn signifie « perdre (du temps) »."
         },
         {
           "type": "text",
           "question": "Traduisez : « complexe ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "ingewikkeld"
           ],
           "solution": "ingewikkeld",
           "explanation": "ingewikkeld signifie « complexe »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "essayer",
           "accepted": [
             "uitproberen"
           ],
           "solution": "uitproberen",
           "explanation": "uitproberen signifie « essayer »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « proposer » ?",
           "options": [
             "beschikbaar",
             "de samenwerking",
             "voorstellen"
           ],
           "accepted": [
             "voorstellen"
           ],
           "explanation": "voorstellen signifie « proposer »."
         }
       ]
     }
   },
   B2: {
     "1": {
       "title": "Une décision municipale contestée",
       "setting": "Des habitants rencontrent une élue pour discuter d’un projet de circulation dans leur quartier.",
       "dialogue": [
         {
           "speaker": "Habitante",
           "original": "We begrijpen dat de gemeente de verkeersveiligheid wil verbeteren, maar het voorgestelde plan roept vragen op.",
           "latin": "Və bəkhraïpən dat də khəməéntə də fərkéérsfeïlikhaït vil fərbétərən, maar et for khəstell-də plan ropt vraakhən op.",
           "fr": "Nous comprenons que la municipalité souhaite améliorer la sécurité routière, mais le plan proposé soulève des questions."
         },
         {
           "speaker": "Élue",
           "original": "Welke gevolgen verwacht u voor de ondernemers in de winkelstraat?",
           "latin": "Vélkə khəfolkhən fərvakht u for də ondernémərs in də vinkelstraat?",
           "fr": "Quelles conséquences prévoyez-vous pour les commerçants de la rue commerçante ?"
         },
         {
           "speaker": "Habitante",
           "original": "Als laad- en losplaatsen verdwijnen, wordt het voor kleine zaken moeilijker om hun voorraad aan te vullen.",
           "latin": "Als laat en losplaatsən fərdvaïnən, vort et for klaïnə zaakən mouiləkər om hun forraat aan tə fullən.",
           "fr": "Si les places de livraison disparaissent, il sera plus difficile pour les petits commerces de réapprovisionner leurs stocks."
         },
         {
           "speaker": "Élue",
           "original": "Dat punt is tijdens de voorbereiding onvoldoende onderzocht.",
           "latin": "Dat punt is tidəns də for-béréïding on-foldondə onderzokht.",
           "fr": "Ce point n’a pas été suffisamment étudié pendant la préparation."
         },
         {
           "speaker": "Habitante",
           "original": "Zou het mogelijk zijn om eerst een proefperiode in te voeren?",
           "latin": "Zou et mokələk zaïn om éïrst ən proefpériodə in tə forən?",
           "fr": "Serait-il possible d’instaurer d’abord une période d’essai ?"
         },
         {
           "speaker": "Élue",
           "original": "Dat kunnen we overwegen, mits we vooraf duidelijke criteria vastleggen.",
           "latin": "Dat kunnən və overvékhən, mits və for-af daïdə-ləkə kritéria fastlékhən.",
           "fr": "Nous pouvons l’envisager, à condition de définir au préalable des critères clairs."
         },
         {
           "speaker": "Habitante",
           "original": "Wij zouden ook graag zien dat de resultaten openbaar worden gemaakt.",
           "latin": "Vaï zouden okh khraakh zin dat də résultaatən open-baar wordən khəmaakt.",
           "fr": "Nous souhaiterions également que les résultats soient rendus publics."
         },
         {
           "speaker": "Élue",
           "original": "Daar kan ik me in vinden. Transparantie is essentieel om draagvlak te creëren.",
           "latin": "Daar kan ikh mə in vindən. Transparantie is essentiél om draagvlak tə kréérən.",
           "fr": "Je peux adhérer à cette idée. La transparence est essentielle pour créer l’adhésion."
         },
         {
           "speaker": "Habitante",
           "original": "Wanneer kunnen we een aangepast voorstel verwachten?",
           "latin": "Vanér kunnən və ən aangəpast for-stel fərvakhtən?",
           "fr": "Quand pouvons-nous attendre une proposition modifiée ?"
         },
         {
           "speaker": "Élue",
           "original": "Ik zal ervoor zorgen dat u vóór de volgende raadsvergadering een terugkoppeling ontvangt.",
           "latin": "Ikh zal èrfor zorgən dat u for də folkhəndə raadsfərkhadéring ən teroukhkoppeling ontfangt.",
           "fr": "Je veillerai à ce que vous receviez un retour avant la prochaine séance du conseil municipal."
         }
       ],
       "grammar": [
         {
           "title": "La concession avec maar",
           "example": "We begrijpen…, maar…",
           "explanation": "Maar oppose deux propositions ; il permet de reconnaître un objectif tout en signalant une réserve."
         },
         {
           "title": "La condition avec als",
           "example": "Als laadplaatsen verdwijnen…",
           "explanation": "Als introduit une condition ; le verbe conjugué se place en fin de subordonnée."
         },
         {
           "title": "La condition restrictive avec mits",
           "example": "Mits we vooraf criteria vastleggen",
           "explanation": "Mits signifie « à condition que ». Il introduit une condition nécessaire."
         },
         {
           "title": "Le passif avec worden",
           "example": "De resultaten openbaar worden gemaakt",
           "explanation": "Worden + participe passé forme le passif au présent ; le groupe verbal se place en fin de subordonnée."
         },
         {
           "title": "La construction ervoor zorgen dat",
           "example": "Ik zal ervoor zorgen dat u… ontvangt",
           "explanation": "Ervoor zorgen dat signifie « veiller à ce que ». Le verbe de la subordonnée se place à la fin."
         }
       ],
       "vocabulary": [
         {
           "term": "de verkeersveiligheid",
           "latin": "de verkeersveiligheid",
           "meaning": "la sécurité routière",
           "kind": "nom"
         },
         {
           "term": "het voorstel",
           "latin": "het voorstel",
           "meaning": "la proposition",
           "kind": "nom"
         },
         {
           "term": "de ondernemer",
           "latin": "de ondernemer",
           "meaning": "le commerçant, l’entrepreneur",
           "kind": "nom"
         },
         {
           "term": "de laadplaats",
           "latin": "de laadplaats",
           "meaning": "la place de livraison",
           "kind": "nom"
         },
         {
           "term": "de voorraad",
           "latin": "de voorraad",
           "meaning": "le stock",
           "kind": "nom"
         },
         {
           "term": "de proefperiode",
           "latin": "de proefperiode",
           "meaning": "la période d’essai",
           "kind": "nom"
         },
         {
           "term": "mits",
           "latin": "mits",
           "meaning": "à condition que",
           "kind": "conjonction"
         },
         {
           "term": "vastleggen",
           "latin": "vastleggen",
           "meaning": "fixer, consigner",
           "kind": "verbe"
         },
         {
           "term": "het draagvlak",
           "latin": "het draagvlak",
           "meaning": "l’adhésion, le soutien",
           "kind": "nom"
         },
         {
           "term": "de terugkoppeling",
           "latin": "de terugkoppeling",
           "meaning": "le retour d’information",
           "kind": "nom"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "de verkeersveiligheid",
             "het voorstel",
             "de ondernemer"
           ],
           "accepted": [
             "de verkeersveiligheid"
           ],
           "explanation": "de verkeersveiligheid signifie « la sécurité routière »."
         },
         {
           "type": "text",
           "question": "Traduisez : « la place de livraison ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de laadplaats"
           ],
           "solution": "de laadplaats",
           "explanation": "de laadplaats signifie « la place de livraison »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "fixer, consigner",
           "accepted": [
             "vastleggen"
           ],
           "solution": "vastleggen",
           "explanation": "vastleggen signifie « fixer, consigner »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « le retour d’information » ?",
           "options": [
             "mits",
             "het draagvlak",
             "de terugkoppeling"
           ],
           "accepted": [
             "de terugkoppeling"
           ],
           "explanation": "de terugkoppeling signifie « le retour d’information »."
         }
       ]
     },
     "2": {
       "title": "Réorganiser un service",
       "setting": "Une responsable présente à son équipe une nouvelle organisation du travail.",
       "dialogue": [
         {
           "speaker": "Responsable",
           "original": "De afgelopen maanden is de werkdruk merkbaar toegenomen, terwijl onze capaciteit gelijk is gebleven.",
           "latin": "Də afkhəlopən maandən is də verkdruk merkbaar tokhənomən, ter-vaïl onzə kapasitéït khəlaïk is khəblévən.",
           "fr": "Ces derniers mois, la charge de travail a sensiblement augmenté, alors que notre capacité est restée identique."
         },
         {
           "speaker": "Collègue",
           "original": "Betekent dit dat bepaalde taken voortaan anders verdeeld worden?",
           "latin": "Bétékənt dit dat bəpaaldə taakən fort-aan anders fərdéélt wordən?",
           "fr": "Cela signifie-t-il que certaines tâches seront désormais réparties autrement ?"
         },
         {
           "speaker": "Responsable",
           "original": "Inderdaad. We willen voorkomen dat dezelfde informatie op verschillende plekken wordt ingevoerd.",
           "latin": "Indərdaad. Və villən for-komən dat dəzèlf-də informatsiə op fərskhilləndə plekən vort ingəford.",
           "fr": "En effet. Nous voulons éviter que les mêmes informations soient saisies à différents endroits."
         },
         {
           "speaker": "Collègue",
           "original": "Dat klinkt efficiënt, maar hoe zorgen we ervoor dat niemand belangrijke details over het hoofd ziet?",
           "latin": "Dat klinkt éffisiènt, maar hou zorgən və èrfor dat niémant belankraïkə détails over et hoofd zit?",
           "fr": "Cela semble efficace, mais comment éviter que quelqu’un ne passe à côté de détails importants ?"
         },
         {
           "speaker": "Responsable",
           "original": "Daarom komt er een gezamenlijke controle voordat een dossier wordt afgesloten.",
           "latin": "Daarom komt èr ən khəzaamən-ləkə kontrolə for-dat ən dossier vort afkhəslotən.",
           "fr": "C’est pourquoi un contrôle collectif aura lieu avant la clôture d’un dossier."
         },
         {
           "speaker": "Collègue",
           "original": "Wie is verantwoordelijk voor die laatste controle?",
           "latin": "Vi is fər-antvordələk for diə laatstə kontrolə?",
           "fr": "Qui sera responsable de ce dernier contrôle ?"
         },
         {
           "speaker": "Responsable",
           "original": "De medewerker die het dossier behandelt, blijft eindverantwoordelijk.",
           "latin": "Də médévérker di et dossier bəhandəlt, blaïft éïndfər-antvordələk.",
           "fr": "Le collaborateur qui traite le dossier reste responsable en dernier ressort."
         },
         {
           "speaker": "Collègue",
           "original": "Zouden we de procedure niet eerst op een beperkt aantal dossiers kunnen testen?",
           "latin": "Zouden və də prosedyr nit éïrst op ən bəperkt aantal dossiers kunnən testən?",
           "fr": "Ne pourrions-nous pas d’abord tester la procédure sur un nombre limité de dossiers ?"
         },
         {
           "speaker": "Responsable",
           "original": "Dat lijkt me verstandig. Op basis van die ervaring kunnen we bijsturen.",
           "latin": "Dat laïkt mə fərstandig. Op basis fan diə ervaring kunnən və baïstyrən.",
           "fr": "Cela me paraît judicieux. Sur la base de cette expérience, nous pourrons ajuster."
         },
         {
           "speaker": "Collègue",
           "original": "Prima, zolang het team bij de evaluatie betrokken wordt.",
           "latin": "Prima, zolang et tim baï də évaluatsiə bə-trokken vort.",
           "fr": "Très bien, tant que l’équipe est associée à l’évaluation."
         }
       ],
       "grammar": [
         {
           "title": "Le passif au parfait",
           "example": "De werkdruk is toegenomen",
           "explanation": "Zijn + participe passé est utilisé avec certains verbes de changement d’état ou de mouvement."
         },
         {
           "title": "La subordonnée avec terwijl",
           "example": "Terwijl onze capaciteit gelijk is gebleven",
           "explanation": "Terwijl signifie « alors que ». Le verbe conjugué se place à la fin."
         },
         {
           "title": "Le passif présent",
           "example": "Informatie wordt ingevoerd",
           "explanation": "Worden + participe passé exprime une action subie au présent."
         },
         {
           "title": "La relative",
           "example": "De medewerker die het dossier behandelt",
           "explanation": "Die reprend un nom commun de-woord ; le verbe de la relative se place à la fin."
         },
         {
           "title": "La condition avec zolang",
           "example": "Zolang het team betrokken wordt",
           "explanation": "Zolang signifie « tant que » et introduit une subordonnée à verbe final."
         }
       ],
       "vocabulary": [
         {
           "term": "de werkdruk",
           "latin": "de werkdruk",
           "meaning": "la charge de travail",
           "kind": "nom"
         },
         {
           "term": "merkbaar",
           "latin": "merkbaar",
           "meaning": "sensible, perceptible",
           "kind": "adjectif"
         },
         {
           "term": "de capaciteit",
           "latin": "de capaciteit",
           "meaning": "la capacité",
           "kind": "nom"
         },
         {
           "term": "voortaan",
           "latin": "voortaan",
           "meaning": "désormais",
           "kind": "adverbe"
         },
         {
           "term": "invoeren",
           "latin": "invoeren",
           "meaning": "saisir, introduire",
           "kind": "verbe"
         },
         {
           "term": "over het hoofd zien",
           "latin": "over het hoofd zien",
           "meaning": "ne pas remarquer",
           "kind": "expression"
         },
         {
           "term": "afsluiten",
           "latin": "afsluiten",
           "meaning": "clôturer",
           "kind": "verbe"
         },
         {
           "term": "eindverantwoordelijk",
           "latin": "eindverantwoordelijk",
           "meaning": "responsable en dernier ressort",
           "kind": "adjectif"
         },
         {
           "term": "bijsturen",
           "latin": "bijsturen",
           "meaning": "ajuster, rectifier",
           "kind": "verbe"
         },
         {
           "term": "betrokken",
           "latin": "betrokken",
           "meaning": "impliqué, associé",
           "kind": "adjectif"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "de werkdruk",
             "merkbaar",
             "de capaciteit"
           ],
           "accepted": [
             "de werkdruk"
           ],
           "explanation": "de werkdruk signifie « la charge de travail »."
         },
         {
           "type": "text",
           "question": "Traduisez : « désormais ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "voortaan"
           ],
           "solution": "voortaan",
           "explanation": "voortaan signifie « désormais »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "responsable en dernier ressort",
           "accepted": [
             "eindverantwoordelijk"
           ],
           "solution": "eindverantwoordelijk",
           "explanation": "eindverantwoordelijk signifie « responsable en dernier ressort »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « impliqué, associé » ?",
           "options": [
             "afsluiten",
             "bijsturen",
             "betrokken"
           ],
           "accepted": [
             "betrokken"
           ],
           "explanation": "betrokken signifie « impliqué, associé »."
         }
       ]
     },
     "3": {
       "title": "L’intelligence artificielle au quotidien",
       "setting": "Deux spécialistes débattent de l’usage de l’IA dans les services publics.",
       "dialogue": [
         {
           "speaker": "Journaliste",
           "original": "Steeds meer overheidsdiensten maken gebruik van algoritmen om aanvragen sneller te verwerken.",
           "latin": "Stééds mér overhéïtsdistən maakən khəbrœïk fan alkhoritmən om aan-vraakhən snèllər tə fərverkən.",
           "fr": "De plus en plus de services publics utilisent des algorithmes pour traiter les demandes plus rapidement."
         },
         {
           "speaker": "Experte",
           "original": "Dat kan de efficiëntie verhogen, mits de systemen zorgvuldig worden gecontroleerd.",
           "latin": "Dat kan də éffisièntsiə fərhôkhən, mits də sistémən zorg-foldikh wordən khəkontrolérd.",
           "fr": "Cela peut accroître l’efficacité, à condition que les systèmes soient contrôlés avec soin."
         },
         {
           "speaker": "Journaliste",
           "original": "Waar ligt volgens u het grootste risico?",
           "latin": "Var likht folkhəns u et khrootstə risico?",
           "fr": "Où se situe selon vous le risque principal ?"
         },
         {
           "speaker": "Experte",
           "original": "Wanneer de gegevens onvolledig of verouderd zijn, kunnen bepaalde groepen onterecht benadeeld worden.",
           "latin": "Vanér də khəkhévən(s) on-follédikh of fər-oudərt zaïn, kunnən bəpaaldə khroupən on-térékht bəna-déélt wordən.",
           "fr": "Lorsque les données sont incomplètes ou obsolètes, certains groupes peuvent être injustement désavantagés."
         },
         {
           "speaker": "Journaliste",
           "original": "Moet een burger kunnen achterhalen waarom een aanvraag is afgewezen?",
           "latin": "Mout ən burger kunnən akhterhaalən waarom ən aanvraag is afkhévézən?",
           "fr": "Un citoyen doit-il pouvoir comprendre pourquoi une demande a été refusée ?"
         },
         {
           "speaker": "Experte",
           "original": "Absoluut. Zonder inzicht in de besluitvorming is bezwaar maken nauwelijks mogelijk.",
           "latin": "Absolut. Zonder inzicht in də bəslœïtforming is bə-zvaar maakən naouləïks mokələk.",
           "fr": "Absolument. Sans visibilité sur la prise de décision, il est à peine possible de faire appel."
         },
         {
           "speaker": "Journaliste",
           "original": "Betekent dat dat menselijke controle altijd noodzakelijk blijft?",
           "latin": "Bétékənt dat dat mensələkə kontrolə altéït noodzakelijk blaïft?",
           "fr": "Cela signifie-t-il qu’un contrôle humain reste toujours nécessaire ?"
         },
         {
           "speaker": "Experte",
           "original": "In ieder geval bij besluiten die grote gevolgen hebben voor iemands rechten of inkomen.",
           "latin": "In idər khəval baï bəslœïtən di khrotə khəfolkhən hebbən for imants rèkhtən of inkomen.",
           "fr": "En tout cas pour les décisions qui ont des conséquences importantes sur les droits ou les revenus d’une personne."
         },
         {
           "speaker": "Journaliste",
           "original": "Hoe voorkomt u dat innovatie daardoor onnodig wordt afgeremd?",
           "latin": "Hou fərkompt u dat innovatsiə daardoor onnodikh vort afkhəremt?",
           "fr": "Comment éviter que l’innovation soit ainsi freinée inutilement ?"
         },
         {
           "speaker": "Experte",
           "original": "Door vooraf heldere grenzen vast te stellen en de uitkomsten regelmatig onafhankelijk te toetsen.",
           "latin": "Dor for-af helderə khrenzən fast tə stellən en də œïtkomstən rékhəlmatikh onafhankələk tə toetsən.",
           "fr": "En fixant à l’avance des limites claires et en évaluant régulièrement les résultats de manière indépendante."
         }
       ],
       "grammar": [
         {
           "title": "La proposition de but avec om te",
           "example": "Om aanvragen sneller te verwerken",
           "explanation": "Om te + infinitif exprime ici le but : « afin de traiter »."
         },
         {
           "title": "La condition avec mits",
           "example": "Mits de systemen zorgvuldig worden gecontroleerd",
           "explanation": "Mits introduit une condition ; le passif est formé avec worden + participe passé."
         },
         {
           "title": "La subordonnée temporelle avec wanneer",
           "example": "Wanneer de gegevens onvolledig zijn",
           "explanation": "Wanneer signifie « lorsque ». Le verbe conjugué se place à la fin."
         },
         {
           "title": "La question indirecte avec waarom",
           "example": "Waarom een aanvraag is afgewezen",
           "explanation": "Dans une interrogative indirecte, le verbe conjugué se place à la fin."
         },
         {
           "title": "Le passif avec worden afgeremd",
           "example": "Innovatie wordt afgeremd",
           "explanation": "Worden + participe passé forme le passif au présent ; afgeremd est le participe d’afremmen."
         }
       ],
       "vocabulary": [
         {
           "term": "de overheidsdienst",
           "latin": "de overheidsdienst",
           "meaning": "le service public",
           "kind": "nom"
         },
         {
           "term": "het algoritme",
           "latin": "het algoritme",
           "meaning": "l’algorithme",
           "kind": "nom"
         },
         {
           "term": "zorgvuldig",
           "latin": "zorgvuldig",
           "meaning": "avec soin",
           "kind": "adverbe"
         },
         {
           "term": "verouderd",
           "latin": "verouderd",
           "meaning": "obsolète",
           "kind": "adjectif"
         },
         {
           "term": "benadelen",
           "latin": "benadelen",
           "meaning": "désavantager",
           "kind": "verbe"
         },
         {
           "term": "achterhalen",
           "latin": "achterhalen",
           "meaning": "comprendre, découvrir",
           "kind": "verbe"
         },
         {
           "term": "de besluitvorming",
           "latin": "de besluitvorming",
           "meaning": "la prise de décision",
           "kind": "nom"
         },
         {
           "term": "bezwaar maken",
           "latin": "bezwaar maken",
           "meaning": "faire appel, contester",
           "kind": "expression"
         },
         {
           "term": "afremmen",
           "latin": "afremmen",
           "meaning": "freiner",
           "kind": "verbe"
         },
         {
           "term": "toetsen",
           "latin": "toetsen",
           "meaning": "évaluer, vérifier",
           "kind": "verbe"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "de overheidsdienst",
             "het algoritme",
             "zorgvuldig"
           ],
           "accepted": [
             "de overheidsdienst"
           ],
           "explanation": "de overheidsdienst signifie « le service public »."
         },
         {
           "type": "text",
           "question": "Traduisez : « obsolète ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "verouderd"
           ],
           "solution": "verouderd",
           "explanation": "verouderd signifie « obsolète »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "faire appel, contester",
           "accepted": [
             "bezwaar maken"
           ],
           "solution": "bezwaar maken",
           "explanation": "bezwaar maken signifie « faire appel, contester »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « évaluer, vérifier » ?",
           "options": [
             "de besluitvorming",
             "afremmen",
             "toetsen"
           ],
           "accepted": [
             "toetsen"
           ],
           "explanation": "toetsen signifie « évaluer, vérifier »."
         }
       ]
     },
     "4": {
       "title": "Préserver un patrimoine local",
       "setting": "Une association défend la restauration d’un ancien bâtiment industriel.",
       "dialogue": [
         {
           "speaker": "Présidente",
           "original": "Het voormalige fabrieksterrein dreigt plaats te maken voor nieuwbouw, terwijl het een belangrijk onderdeel van onze geschiedenis vormt.",
           "latin": "Et for-mâlakhə fabrieksteréïn dréïkht plaats tə maakən for niw-bâu, ter-vaïl et ən belankraïk onderdéél fan onzə khəskhédənis vormt.",
           "fr": "L’ancien site industriel risque de laisser place à de nouvelles constructions, alors qu’il constitue une part importante de notre histoire."
         },
         {
           "speaker": "Échevin",
           "original": "De gemeente erkent de historische waarde, maar het gebouw verkeert in slechte staat.",
           "latin": "Də khəməéntə erkent də istoriséə vardə, maar et khəbâu fərkért in slèkhtə staat.",
           "fr": "La municipalité reconnaît la valeur historique, mais le bâtiment est en mauvais état."
         },
         {
           "speaker": "Présidente",
           "original": "Juist daarom pleiten we voor een gefaseerde restauratie in plaats van volledige sloop.",
           "latin": "Yœïst daarom pléïtən və for ən khəfâzérdə restauratsiə in plaats fan fol-lédikhə slop.",
           "fr": "C’est précisément pourquoi nous plaidons pour une restauration par étapes plutôt qu’une démolition complète."
         },
         {
           "speaker": "Échevin",
           "original": "Heeft uw vereniging onderzocht hoeveel de werkzaamheden zouden kosten?",
           "latin": "Héïft u vereniging onderzokht hovél də verkzaam-hédən zouden kostən?",
           "fr": "Votre association a-t-elle étudié combien les travaux coûteraient ?"
         },
         {
           "speaker": "Présidente",
           "original": "We hebben een haalbaarheidsstudie laten uitvoeren, waaruit blijkt dat hergebruik mogelijk is.",
           "latin": "Və hebbən ən haalbaarhéïts-studiə laatən œïtvoérən, vaar-œït blaïkt dat herkhəbrœïk mokələk is.",
           "fr": "Nous avons fait réaliser une étude de faisabilité, dont il ressort que la réutilisation est possible."
         },
         {
           "speaker": "Échevin",
           "original": "Dat neemt niet weg dat er aanvullende financiering nodig zal zijn.",
           "latin": "Dat néémt nit vékh dat èr aanvulləndə finanséring nodig zal zaïn.",
           "fr": "Cela n’empêche pas qu’un financement complémentaire sera nécessaire."
         },
         {
           "speaker": "Présidente",
           "original": "We zijn bereid om samen met lokale bedrijven en bewoners middelen te zoeken.",
           "latin": "Və zaïn bə-réït om saamən met lokalə bədréïvən en bəvonərs middələn tə zoukən.",
           "fr": "Nous sommes prêts à chercher des moyens avec les entreprises locales et les habitants."
         },
         {
           "speaker": "Échevin",
           "original": "Als u een concreet plan indient, kunnen we bekijken of het project voor subsidie in aanmerking komt.",
           "latin": "Als u ən konkret plan indint, kunnən və bəkaïkən of et projèkt for subsidiə in aanmèrking komt.",
           "fr": "Si vous déposez un plan concret, nous pourrons examiner si le projet peut bénéficier d’une subvention."
         },
         {
           "speaker": "Présidente",
           "original": "We zullen ervoor zorgen dat het voorstel zowel financieel als maatschappelijk onderbouwd is.",
           "latin": "Və zullen èrfor zorgən dat et for-stel zovél finansién als maatskhappələk onderbouwt is.",
           "fr": "Nous veillerons à ce que la proposition soit étayée tant sur le plan financier que social."
         },
         {
           "speaker": "Échevin",
           "original": "Dan zie ik mogelijkheden om het gesprek voort te zetten.",
           "latin": "Dan zi ikh mokələkhédən om et khəsprék fort tə zettən.",
           "fr": "Dans ce cas, je vois des possibilités de poursuivre la discussion."
         }
       ],
       "grammar": [
         {
           "title": "Le verbe dreigen te",
           "example": "Dreigt plaats te maken",
           "explanation": "Dreigen + te + infinitif signifie « risquer de / être sur le point de »."
         },
         {
           "title": "La concession avec terwijl",
           "example": "Terwijl het een belangrijk onderdeel vormt",
           "explanation": "Terwijl oppose deux faits ; le verbe conjugué se place à la fin."
         },
         {
           "title": "La tournure in plaats van",
           "example": "In plaats van volledige sloop",
           "explanation": "In plaats van signifie « au lieu de » et peut être suivi d’un nom ou d’un infinitif avec te."
         },
         {
           "title": "Le causatif laten uitvoeren",
           "example": "Een studie laten uitvoeren",
           "explanation": "Laten + infinitif exprime le fait de faire réaliser une action par quelqu’un."
         },
         {
           "title": "La locution in aanmerking komen",
           "example": "Voor subsidie in aanmerking komt",
           "explanation": "In aanmerking komen voor signifie « être éligible à / pouvoir prétendre à »."
         }
       ],
       "vocabulary": [
         {
           "term": "het fabrieksterrein",
           "latin": "het fabrieksterrein",
           "meaning": "le site industriel",
           "kind": "nom"
         },
         {
           "term": "dreigen",
           "latin": "dreigen",
           "meaning": "menacer de, risquer de",
           "kind": "verbe"
         },
         {
           "term": "de nieuwbouw",
           "latin": "de nieuwbouw",
           "meaning": "la construction neuve",
           "kind": "nom"
         },
         {
           "term": "de sloop",
           "latin": "de sloop",
           "meaning": "la démolition",
           "kind": "nom"
         },
         {
           "term": "de haalbaarheidsstudie",
           "latin": "de haalbaarheidsstudie",
           "meaning": "l’étude de faisabilité",
           "kind": "nom"
         },
         {
           "term": "hergebruik",
           "latin": "hergebruik",
           "meaning": "la réutilisation",
           "kind": "nom"
         },
         {
           "term": "aanvullend",
           "latin": "aanvullend",
           "meaning": "complémentaire",
           "kind": "adjectif"
         },
         {
           "term": "de financiering",
           "latin": "de financiering",
           "meaning": "le financement",
           "kind": "nom"
         },
         {
           "term": "onderbouwen",
           "latin": "onderbouwen",
           "meaning": "étayer, justifier",
           "kind": "verbe"
         },
         {
           "term": "in aanmerking komen",
           "latin": "in aanmerking komen",
           "meaning": "être éligible à",
           "kind": "expression"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "het fabrieksterrein",
             "dreigen",
             "de nieuwbouw"
           ],
           "accepted": [
             "het fabrieksterrein"
           ],
           "explanation": "het fabrieksterrein signifie « le site industriel »."
         },
         {
           "type": "text",
           "question": "Traduisez : « la démolition ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "de sloop"
           ],
           "solution": "de sloop",
           "explanation": "de sloop signifie « la démolition »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "le financement",
           "accepted": [
             "de financiering"
           ],
           "solution": "de financiering",
           "explanation": "de financiering signifie « le financement »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « être éligible à » ?",
           "options": [
             "aanvullend",
             "onderbouwen",
             "in aanmerking komen"
           ],
           "accepted": [
             "in aanmerking komen"
           ],
           "explanation": "in aanmerking komen signifie « être éligible à »."
         }
       ]
     },
     "5": {
       "title": "Gérer une situation de crise",
       "setting": "Une équipe de direction prépare une communication après une interruption majeure de service.",
       "dialogue": [
         {
           "speaker": "Directeur",
           "original": "Sinds vanochtend ondervinden klanten problemen doordat een storing meerdere systemen heeft platgelegd.",
           "latin": "Sint fanokhtənd ondervindən klantən problemən doordat ən storing meerdere sistémən hééft platkhəlékht.",
           "fr": "Depuis ce matin, les clients rencontrent des problèmes parce qu’une panne a mis plusieurs systèmes hors service."
         },
         {
           "speaker": "Responsable communication",
           "original": "We moeten voorkomen dat er tegenstrijdige informatie naar buiten komt.",
           "latin": "Və moutən for-komən dat èr tékhənstréïdikhə informatsiə naar buiten komt.",
           "fr": "Nous devons éviter que des informations contradictoires soient diffusées."
         },
         {
           "speaker": "Directeur",
           "original": "Kunnen we al aangeven hoe lang het herstel naar verwachting zal duren?",
           "latin": "Kunnən və al aankhévən hou lankh et herstel naar fərvakhting zal dyrən?",
           "fr": "Pouvons-nous déjà indiquer combien de temps le rétablissement devrait prendre ?"
         },
         {
           "speaker": "Responsable communication",
           "original": "Alleen als de technische dienst die inschatting kan bevestigen.",
           "latin": "Alléén als də tèkh-niséə dienst diə inskhatting kan bəféïstikhən.",
           "fr": "Seulement si le service technique peut confirmer cette estimation."
         },
         {
           "speaker": "Directeur",
           "original": "Wat stellen we voor aan klanten die hun werk niet kunnen afronden?",
           "latin": "Vat stellən və for aan klantən di hun verk nit kunnən afrondən?",
           "fr": "Que proposons-nous aux clients qui ne peuvent pas terminer leur travail ?"
         },
         {
           "speaker": "Responsable communication",
           "original": "We kunnen tijdelijk een alternatieve werkwijze aanbieden en de getroffen gebruikers persoonlijk informeren.",
           "latin": "Və kunnən tidələk ən alternatiévə verkvaïzə aanbiedən en də khətroffən khəbrœïkərs person-lək informérən.",
           "fr": "Nous pouvons proposer temporairement une méthode alternative et informer personnellement les utilisateurs concernés."
         },
         {
           "speaker": "Directeur",
           "original": "Zorg er dan voor dat de boodschap helder is en geen onrealistische beloftes bevat.",
           "latin": "Zorkh èr dan for dat də boodschap helder is en khéén onréél-istikə bəloftəs bəvat.",
           "fr": "Veillez alors à ce que le message soit clair et ne contienne pas de promesses irréalistes."
         },
         {
           "speaker": "Responsable communication",
           "original": "Ik laat de tekst eerst door de juridische afdeling controleren.",
           "latin": "Ikh laat də tèks éïrst dor də yuridiséə afdeling kontrolérən.",
           "fr": "Je fais d’abord vérifier le texte par le service juridique."
         },
         {
           "speaker": "Directeur",
           "original": "Goed. Zodra we meer zekerheid hebben, publiceren we een bijgewerkte verklaring.",
           "latin": "Khout. Zodra və mér zékerhéït hebbən, publikérən və ən baïkhəverkhtə fərklarinkh.",
           "fr": "Bien. Dès que nous aurons davantage de certitudes, nous publierons une déclaration mise à jour."
         },
         {
           "speaker": "Responsable communication",
           "original": "Ik houd u op de hoogte en zorg dat de vragen van klanten worden opgevolgd.",
           "latin": "Ikh hout u op də hoogte en zorkh dat də vraakhən fan klantən wordən opkhəfolkht.",
           "fr": "Je vous tiendrai informé et veillerai à ce que les questions des clients fassent l’objet d’un suivi."
         }
       ],
       "grammar": [
         {
           "title": "La cause avec doordat",
           "example": "Doordat een storing systemen heeft platgelegd",
           "explanation": "Doordat signifie « du fait que ». Le groupe verbal se place à la fin de la subordonnée."
         },
         {
           "title": "La question indirecte",
           "example": "Hoe lang het herstel zal duren",
           "explanation": "Dans une interrogative indirecte, le verbe conjugué se place à la fin."
         },
         {
           "title": "La condition restrictive avec alleen als",
           "example": "Alleen als de dienst kan bevestigen",
           "explanation": "Alleen als signifie « seulement si » ; l’ordre de la subordonnée est à verbe final."
         },
         {
           "title": "Le causatif laten controleren",
           "example": "Ik laat de tekst controleren",
           "explanation": "Laten + infinitif signifie « faire vérifier » par une autre personne ou un service."
         },
         {
           "title": "Le passif avec worden opgevolgd",
           "example": "De vragen worden opgevolgd",
           "explanation": "Worden + participe passé forme le passif ; op volgen est séparable au présent actif mais le participe est opgevolgd."
         }
       ],
       "vocabulary": [
         {
           "term": "ondervinden",
           "latin": "ondervinden",
           "meaning": "rencontrer, subir",
           "kind": "verbe"
         },
         {
           "term": "de storing",
           "latin": "de storing",
           "meaning": "la panne",
           "kind": "nom"
         },
         {
           "term": "platleggen",
           "latin": "platleggen",
           "meaning": "mettre hors service",
           "kind": "verbe"
         },
         {
           "term": "tegenstrijdig",
           "latin": "tegenstrijdig",
           "meaning": "contradictoire",
           "kind": "adjectif"
         },
         {
           "term": "het herstel",
           "latin": "het herstel",
           "meaning": "le rétablissement",
           "kind": "nom"
         },
         {
           "term": "de inschatting",
           "latin": "de inschatting",
           "meaning": "l’estimation",
           "kind": "nom"
         },
         {
           "term": "de werkwijze",
           "latin": "de werkwijze",
           "meaning": "la méthode de travail",
           "kind": "nom"
         },
         {
           "term": "getroffen",
           "latin": "getroffen",
           "meaning": "concerné, touché",
           "kind": "adjectif"
         },
         {
           "term": "de belofte",
           "latin": "de belofte",
           "meaning": "la promesse",
           "kind": "nom"
         },
         {
           "term": "op de hoogte houden",
           "latin": "op de hoogte houden",
           "meaning": "tenir informé",
           "kind": "expression"
         }
       ],
       "exercises": [
         {
           "type": "choice",
           "question": "Choisissez le terme néerlandais qui correspond à la définition.",
           "options": [
             "ondervinden",
             "de storing",
             "platleggen"
           ],
           "accepted": [
             "ondervinden"
           ],
           "explanation": "ondervinden signifie « rencontrer, subir »."
         },
         {
           "type": "text",
           "question": "Traduisez : « contradictoire ».",
           "prompt": "Écrivez en néerlandais.",
           "accepted": [
             "tegenstrijdig"
           ],
           "solution": "tegenstrijdig",
           "explanation": "tegenstrijdig signifie « contradictoire »."
         },
         {
           "type": "text",
           "question": "Retrouvez l’expression néerlandaise.",
           "prompt": "concerné, touché",
           "accepted": [
             "getroffen"
           ],
           "solution": "getroffen",
           "explanation": "getroffen signifie « concerné, touché »."
         },
         {
           "type": "choice",
           "question": "Quel mot du dialogue signifie « tenir informé » ?",
           "options": [
             "de werkwijze",
             "de belofte",
             "op de hoogte houden"
           ],
           "accepted": [
             "op de hoogte houden"
           ],
           "explanation": "op de hoogte houden signifie « tenir informé »."
         }
       ]
     }
   },

  },
 portuguese: {
  "B1": {
    "1": {
      "title": "Encontrar casa no Porto",
      "setting": "Um casal visita um apartamento para arrendar no Porto.",
      "dialogue": [
        {
          "speaker": "Inês",
          "original": "Já encontraste algum apartamento que esteja dentro do nosso orçamento?",
          "latin": "ʒa ẽkõˈtɾaʃtɨ ɐlˈɡũ ɐpɐɾtɐˈmẽtu kɨ ɨʃˈtejɐ ˈdẽtɾu du ˈnosu oɾsɐˈmẽtu",
          "fr": "As-tu déjà trouvé un appartement qui soit dans notre budget ?"
        },
        {
          "speaker": "Rui",
          "original": "Vi um anúncio ontem, mas ainda não consegui falar com o senhorio.",
          "latin": "vi ũ ɐˈnũsiu õˈtẽj̃, maʃ ɐˈĩdɐ nɐ̃w̃ kõsɨˈɡi faˈlaɾ kõ u sɨˈɲoɾiu",
          "fr": "J’ai vu une annonce hier, mais je n’ai pas encore réussi à parler au propriétaire."
        },
        {
          "speaker": "Inês",
          "original": "Se o apartamento tiver varanda e transportes por perto, pode ser uma boa opção.",
          "latin": "sɨ u ɐpɐɾtɐˈmẽtu tiˈveɾ vɐˈɾɐ̃dɐ i tɾɐ̃ʃˈpɔɾtɨʃ puɾ ˈpɛɾtu, ˈpɔdɨ seɾ ũɐ ˈboɐ ɔpˈsɐ̃w̃",
          "fr": "Si l’appartement a un balcon et des transports à proximité, cela peut être une bonne option."
        },
        {
          "speaker": "Rui",
          "original": "Também acho. Não queria ficar dependente do carro para tudo.",
          "latin": "tɐ̃ˈbẽ ˈaʃu. nɐ̃w̃ kɨˈɾiɐ fiˈkaɾ dɨpẽˈdẽtɨ du ˈkaʁu pɐɾɐ ˈtudu",
          "fr": "Je suis d’accord. Je ne voudrais pas dépendre de la voiture pour tout."
        },
        {
          "speaker": "Inês",
          "original": "O anúncio diz que a estação fica a dez minutos a pé.",
          "latin": "u ɐˈnũsiu diʃ kɨ ɐ ɨʃtɐˈsɐ̃w̃ ˈfikɐ ɐ dɛʃ miˈn utuʃ ɐ ˈpɛ",
          "fr": "L’annonce dit que la gare se trouve à dix minutes à pied."
        },
        {
          "speaker": "Rui",
          "original": "Nesse caso, vale a pena marcar uma visita antes de tomar uma decisão.",
          "latin": "ˈnɛsɨ ˈkazu, ˈvalɨ ɐ ˈpenɐ mɐɾˈkaɾ ˈumɐ viˈzitɐ ˈɐ̃tɨʃ dɨ tuˈmaɾ ˈumɐ dɨsiˈzɐ̃w̃",
          "fr": "Dans ce cas, cela vaut la peine de prévoir une visite avant de prendre une décision."
        },
        {
          "speaker": "Inês",
          "original": "Concordo. Convém perguntar também se as despesas estão incluídas na renda.",
          "latin": "kõˈkɔɾdu. kõˈvẽ pɨɾɡũˈtaɾ tɐ̃ˈbẽ sɨ ɐʃ dɨʃˈpezɐʃ ɨʃˈtɐ̃w̃ ĩkluˈidɐʃ nɐ ˈʁẽdɐ",
          "fr": "Je suis d’accord. Il convient aussi de demander si les charges sont comprises dans le loyer."
        },
        {
          "speaker": "Rui",
          "original": "E temos de confirmar se o contrato permite animais de estimação.",
          "latin": "i ˈtẽmuʃ dɨ kõfɨɾˈmaɾ sɨ u kõˈtɾatu pɨɾˈmitɨ ɐniˈmajʃ dɨ ɨʃtimɐˈsɐ̃w̃",
          "fr": "Et nous devons confirmer si le contrat autorise les animaux de compagnie."
        },
        {
          "speaker": "Inês",
          "original": "Vou enviar uma mensagem ao senhorio para combinar uma hora.",
          "latin": "vo ẽviˈaɾ ˈumɐ mɐ̃ˈsaʒẽj̃ aw sɨˈɲoɾiu pɐɾɐ kõbiˈnaɾ ˈumɐ ˈɔɾɐ",
          "fr": "Je vais envoyer un message au propriétaire pour convenir d’une heure."
        },
        {
          "speaker": "Rui",
          "original": "Ótimo. Se gostarmos da casa, podemos avançar com a candidatura.",
          "latin": "ˈɔtimu. sɨ ɡuʃˈtaɾmuʃ dɐ ˈkazɐ, puˈdẽmuʃ ɐvɐ̃ˈsaɾ kõ ɐ kɐ̃didɐˈtuɾɐ",
          "fr": "Parfait. Si la maison nous plaît, nous pourrons avancer avec le dossier de candidature."
        }
      ],
      "grammar": [
        {
          "title": "Le subjonctif après un antécédent indéfini",
          "example": "Um apartamento que esteja dentro do orçamento.",
          "explanation": "Quand on cherche quelque chose dont l’existence n’est pas encore confirmée, le portugais emploie souvent le subjonctif après que : que esteja."
        },
        {
          "title": "Le futur du subjonctif après se",
          "example": "Se o apartamento tiver varanda…",
          "explanation": "Après se pour une condition future, on emploie le futur du subjonctif : tiver (ter)."
        },
        {
          "title": "Exprimer une préférence avec não queria",
          "example": "Não queria ficar dependente do carro.",
          "explanation": "L’imparfait de querer peut adoucir une préférence ou un souhait : « je ne voudrais pas »."
        },
        {
          "title": "Exprimer la nécessité avec convém",
          "example": "Convém perguntar também…",
          "explanation": "Convém + infinitif signifie « il convient de / il vaut mieux ». C’est une tournure impersonnelle fréquente."
        },
        {
          "title": "Le futur proche avec ir + infinitif",
          "example": "Vou enviar uma mensagem.",
          "explanation": "Ir au présent + infinitif exprime une intention ou une action prochaine."
        }
      ],
      "vocabulary": [
        {
          "term": "o anúncio",
          "latin": "u ɐˈnũsiu",
          "meaning": "l’annonce",
          "kind": "nom masculin"
        },
        {
          "term": "o senhorio",
          "latin": "u sɨˈɲoɾiu",
          "meaning": "le propriétaire bailleur",
          "kind": "nom masculin"
        },
        {
          "term": "a varanda",
          "latin": "ɐ vɐˈɾɐ̃dɐ",
          "meaning": "le balcon",
          "kind": "nom féminin"
        },
        {
          "term": "a estação",
          "latin": "ɐ ɨʃtɐˈsɐ̃w̃",
          "meaning": "la gare, la station",
          "kind": "nom féminin"
        },
        {
          "term": "a pé",
          "latin": "ɐ ˈpɛ",
          "meaning": "à pied",
          "kind": "expression"
        },
        {
          "term": "as despesas",
          "latin": "ɐʃ dɨʃˈpezɐʃ",
          "meaning": "les charges, les frais",
          "kind": "nom féminin pluriel"
        },
        {
          "term": "a renda",
          "latin": "ɐ ˈʁẽdɐ",
          "meaning": "le loyer",
          "kind": "nom féminin"
        },
        {
          "term": "o contrato",
          "latin": "u kõˈtɾatu",
          "meaning": "le contrat",
          "kind": "nom masculin"
        },
        {
          "term": "os animais de estimação",
          "latin": "uʒ ɐniˈmajʃ dɨ ɨʃtimɐˈsɐ̃w̃",
          "meaning": "les animaux de compagnie",
          "kind": "expression"
        },
        {
          "term": "a candidatura",
          "latin": "ɐ kɐ̃didɐˈtuɾɐ",
          "meaning": "le dossier de candidature",
          "kind": "nom féminin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle forme complète « un appartement qui soit… » ?",
          "options": [
            "que está",
            "que esteja",
            "que esteve"
          ],
          "accepted": [
            "que esteja"
          ],
          "explanation": "Dans une recherche non spécifique, le subjonctif esteja est naturel."
        },
        {
          "type": "text",
          "question": "Complétez la condition future : « Se o apartamento ___ varanda… » (ter).",
          "prompt": "",
          "accepted": [
            "tiver"
          ],
          "solution": "tiver",
          "explanation": "tiver"
        },
        {
          "type": "text",
          "question": "Traduisez « le loyer » en portugais européen.",
          "prompt": "",
          "accepted": [
            "a renda"
          ],
          "solution": "a renda",
          "explanation": "a renda"
        },
        {
          "type": "choice",
          "question": "Que signifie convém perguntar ?",
          "options": [
            "il faut déménager",
            "il convient de demander",
            "il est interdit de demander"
          ],
          "accepted": [
            "il convient de demander"
          ],
          "explanation": "Convém + infinitif exprime une recommandation."
        }
      ]
    },
    "2": {
      "title": "Passer un entretien d’embauche",
      "setting": "Uma candidata conversa com a responsável dos recursos humanos em Lisboa.",
      "dialogue": [
        {
          "speaker": "Recrutadora",
          "original": "Pode falar-me um pouco da sua experiência profissional?",
          "latin": "ˈpɔdɨ fɐˈlaɾmɨ ũ ˈpoku dɐ ˈsuɐ ɨʃpɨɾiˈẽsjɐ pɾufisiuˈnal",
          "fr": "Pouvez-vous me parler un peu de votre expérience professionnelle ?"
        },
        {
          "speaker": "Candidata",
          "original": "Trabalhei durante cinco anos numa empresa de comunicação, onde coordenava uma pequena equipa.",
          "latin": "tɾɐbɐˈʎej duˈɾɐ̃tɨ ˈsĩku ˈɐnuʃ ˈnumɐ ẽˈpɾezɐ dɨ kumunikɐˈsɐ̃w̃, õdɨ kuɔɾdɨˈnavɐ ˈumɐ pɨˈkenɐ ɨˈkipɐ",
          "fr": "J’ai travaillé pendant cinq ans dans une entreprise de communication, où je coordonnais une petite équipe."
        },
        {
          "speaker": "Recrutadora",
          "original": "E porque decidiu procurar uma nova oportunidade?",
          "latin": "i puɾˈke dɨsiˈdiw pɾukuˈɾaɾ ˈumɐ ˈnɔvɐ ɔpuɾtuniˈdadɨ",
          "fr": "Et pourquoi avez-vous décidé de chercher une nouvelle opportunité ?"
        },
        {
          "speaker": "Candidata",
          "original": "Gostava de assumir mais responsabilidades e de participar em projetos internacionais.",
          "latin": "ɡuʃˈtavɐ dɨ ɐsuˈmiɾ majʃ ʁɨʃpõsɐbiliˈdadɨʃ i dɨ pɐɾtisiˈpaɾ ẽ pɾuˈʒɛtuʃ ĩtɨɾnɐsiuˈnajʃ",
          "fr": "J’aimerais assumer davantage de responsabilités et participer à des projets internationaux."
        },
        {
          "speaker": "Recrutadora",
          "original": "É importante que a pessoa escolhida saiba trabalhar em equipa.",
          "latin": "ɛ ĩpuɾˈtɐ̃tɨ kɨ ɐ pɨˈsoɐ ɨʃkuˈʎidɐ ˈsajbɐ tɾɐbɐˈʎaɾ ẽ ɨˈkipɐ",
          "fr": "Il est important que la personne choisie sache travailler en équipe."
        },
        {
          "speaker": "Candidata",
          "original": "É uma das minhas principais qualidades. Também me adapto facilmente a novas situações.",
          "latin": "ɛ ˈumɐ dɐʃ ˈmiɲɐʃ pɾĩsiˈpajʃ kwɐliˈdadɨʃ. tɐ̃ˈbẽ mɨ ɐˈdaptu fɐsiˈlmẽtɨ ɐ ˈnɔvɐʃ sitwɐˈsõj̃ʃ",
          "fr": "C’est l’une de mes principales qualités. Je m’adapte aussi facilement aux nouvelles situations."
        },
        {
          "speaker": "Recrutadora",
          "original": "Consegue dar-me um exemplo de um problema que tenha resolvido?",
          "latin": "kõˈsɛɡɨ ˈdaɾmɨ ũ ẽˈzẽplu dɨ ũ pɾuˈblemɐ kɨ ˈtɐ̃jɐ ʁɨzuɫˈvidu",
          "fr": "Pouvez-vous me donner un exemple de problème que vous ayez résolu ?"
        },
        {
          "speaker": "Candidata",
          "original": "Claro. Um cliente estava insatisfeito com o prazo, por isso reorganizei as tarefas e conseguimos entregar a tempo.",
          "latin": "ˈklaɾu. ũ kliˈẽtɨ ɨʃˈtavɐ ĩsɐtiʃˈfejtu kõ u ˈpɾazu, puɾ ˈisu ʁɨɔɾɡɐniˈzej ɐʃ ˈtaɾɨfɐʃ i kõsɨˈɡimuʃ ẽtɾɨˈɡaɾ ɐ ˈtẽpu",
          "fr": "Bien sûr. Un client était mécontent du délai, alors j’ai réorganisé les tâches et nous avons réussi à livrer à temps."
        },
        {
          "speaker": "Recrutadora",
          "original": "Muito bem. Caso avance para a próxima fase, entraremos em contacto na próxima semana.",
          "latin": "ˈmũjtu ˈbẽ. ˈkazu ɐˈvɐ̃sɨ pɐɾɐ ɐ ˈpɾɔsimɐ ˈfazɨ, ẽtɾɐˈɾẽmuʃ ẽ kõˈtaktu nɐ ˈpɾɔsimɐ ʃɨˈmɐnɐ",
          "fr": "Très bien. Si vous passez à l’étape suivante, nous vous contacterons la semaine prochaine."
        },
        {
          "speaker": "Candidata",
          "original": "Agradeço a oportunidade e fico a aguardar o vosso contacto.",
          "latin": "ɐɡɾɐˈdɛsu ɐ ɔpuɾtuniˈdadɨ i ˈfiku ɐ ɐɡwɐɾˈdaɾ u ˈvosu kõˈtaktu",
          "fr": "Je vous remercie pour cette opportunité et reste dans l’attente de votre réponse."
        }
      ],
      "grammar": [
        {
          "title": "L’imparfait pour décrire une fonction passée",
          "example": "Coordenava uma pequena equipa.",
          "explanation": "L’imparfait (coordenava) décrit une activité habituelle ou une fonction exercée pendant une période passée."
        },
        {
          "title": "Exprimer un souhait avec gostava de",
          "example": "Gostava de assumir mais responsabilidades.",
          "explanation": "Gostava de + infinitif permet d’exprimer un souhait de façon modérée et professionnelle."
        },
        {
          "title": "Le subjonctif après une appréciation",
          "example": "É importante que… saiba trabalhar.",
          "explanation": "Une expression d’évaluation comme é importante que appelle le subjonctif : saiba (saber)."
        },
        {
          "title": "La relative avec un antécédent indéfini",
          "example": "Um problema que tenha resolvido.",
          "explanation": "Après un antécédent non spécifique, le subjonctif composé tenha resolvido est fréquent."
        },
        {
          "title": "La condition avec caso",
          "example": "Caso avance para a próxima fase…",
          "explanation": "Caso signifie « au cas où / si » et est suivi du subjonctif présent : avance."
        }
      ],
      "vocabulary": [
        {
          "term": "a experiência profissional",
          "latin": "ɐ ɨʃpɨɾiˈẽsjɐ pɾufisiuˈnaɫ",
          "meaning": "l’expérience professionnelle",
          "kind": "expression"
        },
        {
          "term": "a equipa",
          "latin": "ɐ ɨˈkipɐ",
          "meaning": "l’équipe",
          "kind": "nom féminin"
        },
        {
          "term": "assumir",
          "latin": "ɐsuˈmiɾ",
          "meaning": "assumer, prendre en charge",
          "kind": "verbe"
        },
        {
          "term": "a responsabilidade",
          "latin": "ɐ ʁɨʃpõsɐbiliˈdadɨ",
          "meaning": "la responsabilité",
          "kind": "nom féminin"
        },
        {
          "term": "adaptar-se",
          "latin": "ɐdɐpˈtaɾ sɨ",
          "meaning": "s’adapter",
          "kind": "verbe pronominal"
        },
        {
          "term": "insatisfeito",
          "latin": "ĩsɐtiʃˈfejtu",
          "meaning": "mécontent",
          "kind": "adjectif"
        },
        {
          "term": "o prazo",
          "latin": "u ˈpɾazu",
          "meaning": "le délai",
          "kind": "nom masculin"
        },
        {
          "term": "a tarefa",
          "latin": "ɐ tɐˈɾɛfɐ",
          "meaning": "la tâche",
          "kind": "nom féminin"
        },
        {
          "term": "entregar a tempo",
          "latin": "ẽtɾɨˈɡaɾ ɐ ˈtẽpu",
          "meaning": "livrer à temps",
          "kind": "expression"
        },
        {
          "term": "aguardar",
          "latin": "ɐɡwɐɾˈdaɾ",
          "meaning": "attendre",
          "kind": "verbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle forme décrit une activité habituelle dans le passé ?",
          "options": [
            "coordenei",
            "coordenava",
            "coordenarei"
          ],
          "accepted": [
            "coordenava"
          ],
          "explanation": "L’imparfait décrit une fonction exercée dans la durée."
        },
        {
          "type": "text",
          "question": "Complétez : « Il est important que la personne sache… » : É importante que a pessoa ___.",
          "prompt": "",
          "accepted": [
            "saiba"
          ],
          "solution": "saiba",
          "explanation": "saiba"
        },
        {
          "type": "text",
          "question": "Traduisez « le délai » en portugais.",
          "prompt": "",
          "accepted": [
            "o prazo"
          ],
          "solution": "o prazo",
          "explanation": "o prazo"
        },
        {
          "type": "choice",
          "question": "Quelle conjonction introduit une condition et demande le subjonctif ?",
          "options": [
            "porque",
            "caso",
            "embora"
          ],
          "accepted": [
            "caso"
          ],
          "explanation": "Caso est suivi du subjonctif."
        }
      ]
    },
    "3": {
      "title": "Marcar uma consulta médica",
      "setting": "Um paciente telefona para uma clínica em Coimbra.",
      "dialogue": [
        {
          "speaker": "Rececionista",
          "original": "Clínica de São Miguel, bom dia. Em que posso ajudar?",
          "latin": "ˈklinikɐ dɨ sɐ̃w miˈɡɛɫ, bõ ˈdiɐ. ẽ kɨ ˈpɔsu ɐʒuˈdaɾ",
          "fr": "Clinique São Miguel, bonjour. Que puis-je faire pour vous ?"
        },
        {
          "speaker": "Paciente",
          "original": "Gostaria de marcar uma consulta porque tenho tido dores de cabeça com frequência.",
          "latin": "ɡuʃtɐˈɾiɐ dɨ mɐɾˈkaɾ ˈumɐ kõˈsultɐ puɾˈke ˈtẽɲu ˈtidu ˈdoɾɨʃ dɨ kɐˈbɛsɐ kõ fɾɨˈkwẽsjɐ",
          "fr": "Je voudrais prendre rendez-vous parce que j’ai souvent des maux de tête."
        },
        {
          "speaker": "Rececionista",
          "original": "Tem preferência por algum médico ou por um determinado horário?",
          "latin": "tẽ pɾɨfɨˈɾẽsjɐ puɾ ɐɫˈɡũ ˈmɛdiku u puɾ ũ dɨtɨɾmiˈnadu ɔˈɾaɾiu",
          "fr": "Avez-vous une préférence pour un médecin ou un horaire particulier ?"
        },
        {
          "speaker": "Paciente",
          "original": "Se possível, preferia uma consulta ao fim da tarde, depois do trabalho.",
          "latin": "sɨ puˈsivɨɫ, pɾɨfɨˈɾiɐ ˈumɐ kõˈsultɐ aw fĩ dɐ ˈtaɾdɨ, dɨˈpojʃ du tɾɐˈbaʎu",
          "fr": "Si possible, je préférerais un rendez-vous en fin d’après-midi, après le travail."
        },
        {
          "speaker": "Rececionista",
          "original": "Temos uma vaga na quinta-feira às dezassete e trinta.",
          "latin": "ˈtẽmuʃ ˈumɐ ˈvaɡɐ nɐ ˈkĩtɐ ˈfejɾɐ ɐʃ dɨzɐˈsɛtɨ i ˈtɾĩtɐ",
          "fr": "Nous avons un créneau jeudi à dix-sept heures trente."
        },
        {
          "speaker": "Paciente",
          "original": "Nesse dia não consigo. Haveria alguma possibilidade na sexta-feira?",
          "latin": "ˈnɛsɨ ˈdiɐ nɐ̃w̃ kõˈsiɡu. ɐvɨˈɾiɐ ɐɫˈɡumɐ pusibɨliˈdadɨ nɐ ˈsɛʃtɐ ˈfejɾɐ",
          "fr": "Ce jour-là, je ne peux pas. Y aurait-il une possibilité vendredi ?"
        },
        {
          "speaker": "Rececionista",
          "original": "Vou verificar. Há uma desistência às dezoito horas.",
          "latin": "vo vɨɾɨfiˈkaɾ. a ˈumɐ dɨziʃˈtẽsjɐ ɐʃ dɨˈzojtu ˈɔɾɐʃ",
          "fr": "Je vais vérifier. Il y a un désistement à dix-huit heures."
        },
        {
          "speaker": "Paciente",
          "original": "Ótimo. Devo levar os resultados das análises que fiz no mês passado?",
          "latin": "ˈɔtimu. ˈdɛvu lɨˈvaɾ uʃ ʁɨzɨɫˈtaduʃ dɐʃ ɐˈnalizɨʃ kɨ ˈfiʃ nu ˈmeʃ pɐˈsadu",
          "fr": "Parfait. Dois-je apporter les résultats des analyses que j’ai faites le mois dernier ?"
        },
        {
          "speaker": "Rececionista",
          "original": "Sim, é melhor que traga tudo o que tiver, incluindo a lista dos medicamentos que toma.",
          "latin": "sĩ, ɛ mɨˈʎɔɾ kɨ ˈtɾaɡɐ ˈtudu u kɨ tiˈveɾ, ĩkluˈĩdu ɐ ˈliʃtɐ duʃ mɨdikɐˈmẽtuʃ kɨ ˈtomɐ",
          "fr": "Oui, il vaut mieux que vous apportiez tout ce que vous avez, y compris la liste des médicaments que vous prenez."
        },
        {
          "speaker": "Paciente",
          "original": "Muito obrigado. Até sexta-feira, então.",
          "latin": "ˈmũjtu oˈbɾiɡadu. ɐˈtɛ ˈsɛʃtɐ ˈfejɾɐ, ẽˈtɐ̃w̃",
          "fr": "Merci beaucoup. À vendredi, alors."
        }
      ],
      "grammar": [
        {
          "title": "Le passé composé avec ter + participe",
          "example": "Tenho tido dores de cabeça.",
          "explanation": "Tenho tido est le pretérito perfeito composto : il exprime une répétition ou une situation qui se prolonge jusqu’au présent."
        },
        {
          "title": "Exprimer une préférence avec preferia",
          "example": "Preferia uma consulta ao fim da tarde.",
          "explanation": "L’imparfait de preferir adoucit une préférence : « je préférerais »."
        },
        {
          "title": "Le conditionnel pour une demande polie",
          "example": "Haveria alguma possibilidade…?",
          "explanation": "Haveria est le conditionnel de haver. Il rend la question plus courtoise."
        },
        {
          "title": "Le subjonctif après é melhor que",
          "example": "É melhor que traga tudo…",
          "explanation": "Une recommandation introduite par é melhor que est suivie du subjonctif : traga."
        },
        {
          "title": "Le relatif neutre o que",
          "example": "Tudo o que tiver.",
          "explanation": "O que signifie « ce que ». Il reprend une idée générale et peut être suivi du subjonctif selon le contexte."
        }
      ],
      "vocabulary": [
        {
          "term": "marcar uma consulta",
          "latin": "mɐɾˈkaɾ ˈumɐ kõˈsultɐ",
          "meaning": "prendre rendez-vous",
          "kind": "expression"
        },
        {
          "term": "a dor de cabeça",
          "latin": "ɐ ˈdoɾ dɨ kɐˈbɛsɐ",
          "meaning": "le mal de tête",
          "kind": "nom féminin"
        },
        {
          "term": "com frequência",
          "latin": "kõ fɾɨˈkwẽsjɐ",
          "meaning": "fréquemment",
          "kind": "expression"
        },
        {
          "term": "o horário",
          "latin": "u ɔˈɾaɾiu",
          "meaning": "l’horaire",
          "kind": "nom masculin"
        },
        {
          "term": "ao fim da tarde",
          "latin": "aw fĩ dɐ ˈtaɾdɨ",
          "meaning": "en fin d’après-midi",
          "kind": "expression"
        },
        {
          "term": "a vaga",
          "latin": "ɐ ˈvaɡɐ",
          "meaning": "le créneau disponible",
          "kind": "nom féminin"
        },
        {
          "term": "a desistência",
          "latin": "ɐ dɨziʃˈtẽsjɐ",
          "meaning": "le désistement",
          "kind": "nom féminin"
        },
        {
          "term": "os resultados",
          "latin": "uʃ ʁɨzɨɫˈtaduʃ",
          "meaning": "les résultats",
          "kind": "nom masculin pluriel"
        },
        {
          "term": "as análises",
          "latin": "ɐz ɐˈnalizɨʃ",
          "meaning": "les analyses",
          "kind": "nom féminin pluriel"
        },
        {
          "term": "trazer",
          "latin": "tɾɐˈzeɾ",
          "meaning": "apporter",
          "kind": "verbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle forme exprime une préférence atténuée ?",
          "options": [
            "prefiro",
            "preferia",
            "preferirei"
          ],
          "accepted": [
            "preferia"
          ],
          "explanation": "Preferia adoucit la demande."
        },
        {
          "type": "text",
          "question": "Complétez : « Il vaut mieux que vous apportiez… » : É melhor que ___ tudo.",
          "prompt": "",
          "accepted": [
            "traga"
          ],
          "solution": "traga",
          "explanation": "traga"
        },
        {
          "type": "text",
          "question": "Traduisez « prendre rendez-vous ».",
          "prompt": "",
          "accepted": [
            "marcar uma consulta"
          ],
          "solution": "marcar uma consulta",
          "explanation": "marcar uma consulta"
        },
        {
          "type": "choice",
          "question": "Quelle forme est le conditionnel de haver ?",
          "options": [
            "houve",
            "haveria",
            "haverá"
          ],
          "accepted": [
            "haveria"
          ],
          "explanation": "Haveria est le conditionnel de haver."
        }
      ]
    },
    "4": {
      "title": "Resolver um problema durante a viagem",
      "setting": "Uma passageira pede ajuda na estação de comboios de Faro.",
      "dialogue": [
        {
          "speaker": "Passageira",
          "original": "Desculpe, o comboio para Lisboa foi suprimido e não sei como continuar a viagem.",
          "latin": "dɨʃˈkuɫpɨ, u kõˈboj̃u pɐɾɐ liʒˈboɐ foj supɾiˈmidu i nɐ̃w̃ ˈsej ˈkɔmu kõtinuˈaɾ ɐ viˈaʒẽj̃",
          "fr": "Excusez-moi, le train pour Lisbonne a été supprimé et je ne sais pas comment poursuivre le voyage."
        },
        {
          "speaker": "Funcionário",
          "original": "Lamento o incómodo. Houve uma avaria na linha perto de Tunes.",
          "latin": "lɐˈmẽtu u ĩˈkõmudu. ˈovɨ ˈumɐ ɐˈvaɾiɐ nɐ ˈliɲɐ ˈpɛɾtu dɨ ˈtunɨʃ",
          "fr": "Je suis désolé pour le désagrément. Il y a eu une panne sur la ligne près de Tunes."
        },
        {
          "speaker": "Passageira",
          "original": "Há algum autocarro de substituição ou tenho de esperar pelo próximo comboio?",
          "latin": "a ɐɫˈɡũ awtukˈkaɾu dɨ sɐ̃bʃtituˈisɐ̃w̃ u ˈtẽɲu dɨ ɨʃpɨˈɾaɾ pɨlu ˈpɾɔsimu kõˈboj̃u",
          "fr": "Y a-t-il un car de remplacement ou dois-je attendre le prochain train ?"
        },
        {
          "speaker": "Funcionário",
          "original": "Está previsto um autocarro dentro de vinte minutos, mas ainda estamos à espera de confirmação.",
          "latin": "ɨʃˈta pɾɨˈviʃtu ũ awtukˈkaɾu ˈdẽtɾu dɨ ˈvĩtɨ miˈn utuʃ, maʃ ɐˈĩdɐ ɨʃˈtɐ̃muʃ ɐ ɨʃˈpɛɾɐ dɨ kõfiɾmɐˈsɐ̃w̃",
          "fr": "Un car est prévu dans vingt minutes, mais nous attendons encore une confirmation."
        },
        {
          "speaker": "Passageira",
          "original": "Se eu apanhar esse autocarro, chego a Lisboa a tempo de apanhar o voo?",
          "latin": "sɨ ew ɐpɐˈɲaɾ ˈɛsɨ awtukˈkaɾu, ˈʃeɡu ɐ liʒˈboɐ ɐ ˈtẽpu dɨ ɐpɐˈɲaɾ u ˈvo",
          "fr": "Si je prends ce car, arriverai-je à Lisbonne à temps pour prendre mon vol ?"
        },
        {
          "speaker": "Funcionário",
          "original": "É difícil garantir, porque o trânsito pode estar condicionado à entrada da cidade.",
          "latin": "ɛ diˈfisɨɫ ɡɐɾɐ̃ˈtiɾ, puɾˈke u ˈtɾɐ̃zitu ˈpɔdɨ ɨʃˈtaɾ kõdisjuˈnadu ɐ ẽˈtɾadɐ dɐ siˈdadɨ",
          "fr": "C’est difficile à garantir, car la circulation peut être perturbée à l’entrée de la ville."
        },
        {
          "speaker": "Passageira",
          "original": "Nesse caso, gostaria de receber uma declaração do atraso para apresentar à companhia aérea.",
          "latin": "ˈnɛsɨ ˈkazu, ɡuʃtɐˈɾiɐ dɨ ʁɨsɨˈbeɾ ˈumɐ dɨklɐɾɐˈsɐ̃w̃ du ɐˈtɾazu pɐɾɐ ɐpɾɨzẽˈtaɾ ɐ kõpɐˈɲiɐ ɐˈɛɾɐ",
          "fr": "Dans ce cas, je voudrais recevoir une attestation de retard à présenter à la compagnie aérienne."
        },
        {
          "speaker": "Funcionário",
          "original": "Claro. Posso emitir o documento assim que o atraso estiver confirmado.",
          "latin": "ˈklaɾu. ˈpɔsu ɨmiˈtiɾ u dokuˈmẽtu ɐˈsĩ kɨ u ɐˈtɾazu ɨʃtiˈveɾ kõfiɾˈmadu",
          "fr": "Bien sûr. Je peux émettre le document dès que le retard sera confirmé."
        },
        {
          "speaker": "Passageira",
          "original": "Agradeço. Pode também dizer-me onde devo apanhar o autocarro?",
          "latin": "ɐɡɾɐˈdɛsu. ˈpɔdɨ tɐ̃ˈbẽ dɨˈzeɾmɨ ˈõdɨ ˈdɛvu ɐpɐˈɲaɾ u awtukˈkaɾu",
          "fr": "Merci. Pouvez-vous aussi me dire où je dois prendre le car ?"
        },
        {
          "speaker": "Funcionário",
          "original": "Na saída principal, junto à praça de táxis. Vou indicar-lhe o caminho no mapa.",
          "latin": "nɐ sɐˈidɐ pɾĩsiˈpaɫ, ˈʒũtu ɐ ˈpɾasɐ dɨ ˈtaksis. vo ĩdikɐɾʎɨ u kɐˈmiɲu nu ˈmapɐ",
          "fr": "À la sortie principale, près de la station de taxis. Je vais vous indiquer le chemin sur le plan."
        }
      ],
      "grammar": [
        {
          "title": "Le passif avec ser + participe passé",
          "example": "O comboio foi suprimido.",
          "explanation": "Le passif se forme avec ser conjugué + participe passé. Foi suprimido signifie « a été supprimé »."
        },
        {
          "title": "Exprimer une existence avec há",
          "example": "Há algum autocarro de substituição?",
          "explanation": "Há est la forme impersonnelle de haver au présent et signifie « il y a »."
        },
        {
          "title": "La condition future avec se",
          "example": "Se eu apanhar esse autocarro…",
          "explanation": "Après se dans une hypothèse future, on emploie le futur du subjonctif : apanhar."
        },
        {
          "title": "Exprimer une demande polie avec gostaria de",
          "example": "Gostaria de receber uma declaração.",
          "explanation": "Gostaria de + infinitif est une formule polie signifiant « je souhaiterais »."
        },
        {
          "title": "Le futur du subjonctif avec assim que",
          "example": "Assim que o atraso estiver confirmado.",
          "explanation": "Assim que (« dès que ») suivi d’un événement futur appelle le futur du subjonctif : estiver."
        }
      ],
      "vocabulary": [
        {
          "term": "o comboio",
          "latin": "u kõˈboj̃u",
          "meaning": "le train",
          "kind": "nom masculin"
        },
        {
          "term": "ser suprimido",
          "latin": "seɾ supɾiˈmidu",
          "meaning": "être supprimé",
          "kind": "expression"
        },
        {
          "term": "a avaria",
          "latin": "ɐ ɐˈvaɾiɐ",
          "meaning": "la panne",
          "kind": "nom féminin"
        },
        {
          "term": "o autocarro de substituição",
          "latin": "u awtukˈkaɾu dɨ sɐ̃bʃtituˈisɐ̃w̃",
          "meaning": "le car de remplacement",
          "kind": "expression"
        },
        {
          "term": "a confirmação",
          "latin": "ɐ kõfiɾmɐˈsɐ̃w̃",
          "meaning": "la confirmation",
          "kind": "nom féminin"
        },
        {
          "term": "o trânsito",
          "latin": "u ˈtɾɐ̃zitu",
          "meaning": "la circulation",
          "kind": "nom masculin"
        },
        {
          "term": "condicionado",
          "latin": "kõdisjuˈnadu",
          "meaning": "perturbé, soumis à des restrictions",
          "kind": "adjectif"
        },
        {
          "term": "a declaração",
          "latin": "ɐ dɨklɐɾɐˈsɐ̃w̃",
          "meaning": "l’attestation, la déclaration",
          "kind": "nom féminin"
        },
        {
          "term": "o atraso",
          "latin": "u ɐˈtɾazu",
          "meaning": "le retard",
          "kind": "nom masculin"
        },
        {
          "term": "a praça de táxis",
          "latin": "ɐ ˈpɾasɐ dɨ ˈtaksis",
          "meaning": "la station de taxis",
          "kind": "expression"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle forme signifie « a été supprimé » ?",
          "options": [
            "foi suprimido",
            "está a suprimir",
            "será suprimido"
          ],
          "accepted": [
            "foi suprimido"
          ],
          "explanation": "Foi suprimido est le passif au passé."
        },
        {
          "type": "text",
          "question": "Complétez : « dès que le retard sera confirmé » : assim que o atraso ___ confirmado.",
          "prompt": "",
          "accepted": [
            "estiver"
          ],
          "solution": "estiver",
          "explanation": "estiver"
        },
        {
          "type": "text",
          "question": "Traduisez « le car de remplacement ».",
          "prompt": "",
          "accepted": [
            "o autocarro de substituição"
          ],
          "solution": "o autocarro de substituição",
          "explanation": "o autocarro de substituição"
        },
        {
          "type": "choice",
          "question": "Quelle formule exprime une demande polie ?",
          "options": [
            "Quero já!",
            "Gostaria de receber…",
            "Dá-me…"
          ],
          "accepted": [
            "Gostaria de receber…"
          ],
          "explanation": "Gostaria de est une formule courtoise."
        }
      ]
    },
    "5": {
      "title": "Discutir hábitos mais sustentáveis",
      "setting": "Dois colegas conversam sobre mudanças no dia a dia.",
      "dialogue": [
        {
          "speaker": "Marta",
          "original": "Tenho tentado reduzir o desperdício, mas nem sempre é fácil.",
          "latin": "tẽɲu tẽˈtadu ʁɨduˈziɾ u dɨʃpɨɾˈdisju, maʃ nẽj̃ ˈsẽpɾɨ ɛ ˈfasil",
          "fr": "J’essaie de réduire le gaspillage, mais ce n’est pas toujours facile."
        },
        {
          "speaker": "Tiago",
          "original": "O que é que tens feito para produzir menos lixo?",
          "latin": "u kɨ ɛ kɨ tẽʃ ˈfejtu pɐɾɐ pɾuduˈziɾ ˈmẽnuʃ ˈliʃu",
          "fr": "Qu’as-tu fait pour produire moins de déchets ?"
        },
        {
          "speaker": "Marta",
          "original": "Levo sacos reutilizáveis e compro produtos a granel sempre que posso.",
          "latin": "ˈlɛvu ˈsakuʃ ʁɨutɨliˈzavɨjʃ i ˈkõpɾu pɾuˈdutuʃ ɐ ɡɾɐˈnɛɫ ˈsẽpɾɨ kɨ ˈpɔsu",
          "fr": "J’emporte des sacs réutilisables et j’achète des produits en vrac dès que je peux."
        },
        {
          "speaker": "Tiago",
          "original": "Também comecei a ir trabalhar de bicicleta, embora demore um pouco mais.",
          "latin": "tɐ̃ˈbẽ kuˈmɛsej ɐ iɾ tɾɐbɐˈʎaɾ dɨ bisɨˈklɛtɐ, ẽˈboɾɐ dɨˈmɔɾɨ ũ ˈpoku majʃ",
          "fr": "J’ai aussi commencé à aller travailler à vélo, même si cela prend un peu plus de temps."
        },
        {
          "speaker": "Marta",
          "original": "É importante que as empresas facilitem as escolhas sustentáveis.",
          "latin": "ɛ ĩpuɾˈtɐ̃tɨ kɨ ɐʃ ẽˈpɾezɐʃ fɐsiˈlitẽj̃ ɐʃ ɨʃˈkɔʎɐʃ ʃuʃtẽˈtavɨjʃ",
          "fr": "Il est important que les entreprises facilitent les choix durables."
        },
        {
          "speaker": "Tiago",
          "original": "Sem dúvida. Se houvesse mais transportes públicos à noite, deixaria o carro em casa.",
          "latin": "sẽ ˈduvidɐ. sɨ oˈvɛsɨ majʃ tɾɐ̃ʃˈpɔɾtɨʃ ˈpublikuʃ ɐ ˈnojtɨ, dɨʃɐˈɾiɐ u ˈkaʁu ẽ ˈkazɐ",
          "fr": "Sans aucun doute. S’il y avait davantage de transports publics la nuit, je laisserais la voiture à la maison."
        },
        {
          "speaker": "Marta",
          "original": "Acho que as pequenas mudanças também fazem diferença, desde que sejam mantidas ao longo do tempo.",
          "latin": "ˈaʃu kɨ ɐʃ pɨˈkenɐʃ muˈdɐ̃sɐʃ tɐ̃ˈbẽ ˈfazẽj̃ dɨfɨˈɾẽsɐ, ˈdẽʒdɨ kɨ ˈsɛʒɐ̃w̃ mɐ̃ˈtidɐʃ aw ˈlõɡu du ˈtẽpu",
          "fr": "Je pense que les petits changements font aussi la différence, à condition d’être maintenus dans la durée."
        },
        {
          "speaker": "Tiago",
          "original": "Tens razão. Não adianta mudar tudo durante uma semana e depois voltar aos velhos hábitos.",
          "latin": "tẽʃ ʁɐˈzɐ̃w̃. nɐ̃w̃ ɐdiˈɐ̃tɐ muˈdaɾ ˈtudu duˈɾɐ̃tɨ ˈumɐ ʃɨˈmɐnɐ i dɨˈpojʃ vulˈtaɾ awʃ ˈvɛʎuʃ ˈabituʃ",
          "fr": "Tu as raison. Cela ne sert à rien de tout changer pendant une semaine puis de revenir aux vieilles habitudes."
        },
        {
          "speaker": "Marta",
          "original": "Podíamos organizar uma troca de roupa no bairro para dar uma segunda vida às peças.",
          "latin": "puˈdiɐmuʃ ɔɾɡɐniˈzaɾ ˈumɐ ˈtɾɔkɐ dɨ ˈʁowpɐ nu ˈbajʁu pɐɾɐ daɾ ˈumɐ sɨˈɡũdɐ ˈvidɐ ɐʃ ˈpɛsɐʃ",
          "fr": "Nous pourrions organiser un échange de vêtements dans le quartier pour donner une seconde vie aux pièces."
        },
        {
          "speaker": "Tiago",
          "original": "Gosto da ideia. Vou falar com a associação de moradores para ver se querem participar.",
          "latin": "ˈɡɔʃtu dɐ iˈdɛjɐ. vo fɐˈlaɾ kõ ɐ ɐsɔsjɐˈsɐ̃w̃ dɨ muɾɐˈdoɾɨʃ pɐɾɐ veɾ sɨ ˈkɛɾẽj̃ pɐɾtisiˈpaɾ",
          "fr": "J’aime bien l’idée. Je vais parler avec l’association des habitants pour voir si elle souhaite participer."
        }
      ],
      "grammar": [
        {
          "title": "Le pretérito perfeito composto",
          "example": "Tenho tentado reduzir o desperdício.",
          "explanation": "Ter au présent + participe passé exprime une action répétée ou une tendance commencée dans le passé et encore actuelle."
        },
        {
          "title": "La concession avec embora + subjonctif",
          "example": "Embora demore um pouco mais.",
          "explanation": "Embora signifie « bien que / même si » et est suivi du subjonctif : demore."
        },
        {
          "title": "L’hypothèse irréelle avec se + imparfait du subjonctif",
          "example": "Se houvesse mais transportes…",
          "explanation": "Pour une hypothèse peu probable ou imaginaire, se est suivi de l’imparfait du subjonctif : houvesse."
        },
        {
          "title": "La conséquence avec le conditionnel",
          "example": "Deixava o carro em casa.",
          "explanation": "Dans cette hypothèse imaginaire, le conditionnel deixaria exprime la conséquence de la condition introduite par se + imparfait du subjonctif houvesse."
        },
        {
          "title": "La condition avec desde que",
          "example": "Desde que sejam mantidas…",
          "explanation": "Desde que signifie « à condition que ». Il est suivi du subjonctif : sejam."
        }
      ],
      "vocabulary": [
        {
          "term": "o desperdício",
          "latin": "u dɨʃpɨɾˈdisju",
          "meaning": "le gaspillage",
          "kind": "nom masculin"
        },
        {
          "term": "reutilizável",
          "latin": "ʁɨutɨliˈzavɨɫ",
          "meaning": "réutilisable",
          "kind": "adjectif"
        },
        {
          "term": "a granel",
          "latin": "ɐ ɡɾɐˈnɛɫ",
          "meaning": "en vrac",
          "kind": "expression"
        },
        {
          "term": "sustentável",
          "latin": "suʃtẽˈtavɨɫ",
          "meaning": "durable",
          "kind": "adjectif"
        },
        {
          "term": "o transporte público",
          "latin": "u tɾɐ̃ʃˈpɔɾtɨ ˈpubliku",
          "meaning": "le transport en commun",
          "kind": "nom masculin"
        },
        {
          "term": "fazer diferença",
          "latin": "fɐˈzeɾ dɨfɨˈɾẽsɐ",
          "meaning": "faire la différence",
          "kind": "expression"
        },
        {
          "term": "não adianta",
          "latin": "nɐ̃w̃ ɐdiˈɐ̃tɐ",
          "meaning": "cela ne sert à rien",
          "kind": "expression"
        },
        {
          "term": "a troca de roupa",
          "latin": "ɐ ˈtɾɔkɐ dɨ ˈʁowpɐ",
          "meaning": "l’échange de vêtements",
          "kind": "expression"
        },
        {
          "term": "a associação de moradores",
          "latin": "ɐ ɐsɔsjɐˈsɐ̃w̃ dɨ muɾɐˈdoɾɨʃ",
          "meaning": "l’association des habitants",
          "kind": "expression"
        },
        {
          "term": "o hábito",
          "latin": "u ˈabitu",
          "meaning": "l’habitude",
          "kind": "nom masculin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Quelle conjonction introduit une concession et demande le subjonctif ?",
          "options": [
            "embora",
            "porque",
            "quando"
          ],
          "accepted": [
            "embora"
          ],
          "explanation": "Embora est suivi du subjonctif."
        },
        {
          "type": "text",
          "question": "Complétez l’hypothèse : « S’il y avait davantage de transports… » : Se ___ mais transportes…",
          "prompt": "",
          "accepted": [
            "houvesse"
          ],
          "solution": "houvesse",
          "explanation": "houvesse"
        },
        {
          "type": "text",
          "question": "Traduisez « en vrac ».",
          "prompt": "",
          "accepted": [
            "a granel"
          ],
          "solution": "a granel",
          "explanation": "a granel"
        },
        {
          "type": "choice",
          "question": "Que signifie não adianta ?",
          "options": [
            "cela ne sert à rien",
            "cela coûte cher",
            "cela dépend"
          ],
          "accepted": [
            "cela ne sert à rien"
          ],
          "explanation": "Não adianta exprime l’absence d’utilité."
        }
      ]
    }
  }
},
 greek: {
    "A1": {
      "1": {
        "title": "Se présenter et faire connaissance",
        "setting": "Deux participants se rencontrent à un cours de grec à Athènes.",
        "dialogue": [
          {
            "speaker": "Άννα",
            "original": "Γεια σου! Με λένε Άννα. Πώς σε λένε;",
            "latin": "Yia sou! Me lene Anna. Pos se lene?",
            "fr": "Salut ! Je m’appelle Anna. Comment t’appelles-tu ?"
          },
          {
            "speaker": "Νίκος",
            "original": "Με λένε Νίκο. Χάρηκα πολύ.",
            "latin": "Me lene Niko. Harika poly.",
            "fr": "Je m’appelle Nikos. Enchanté."
          },
          {
            "speaker": "Άννα",
            "original": "Κι εγώ χάρηκα. Από πού είσαι;",
            "latin": "Ki ego harika. Apo pou eisai?",
            "fr": "Moi aussi, enchantée. D’où viens-tu ?"
          },
          {
            "speaker": "Νίκος",
            "original": "Είμαι από τη Θεσσαλονίκη, αλλά μένω στην Αθήνα.",
            "latin": "Eimai apo ti Thessaloniki, alla meno stin Athina.",
            "fr": "Je viens de Thessalonique, mais j’habite à Athènes."
          },
          {
            "speaker": "Άννα",
            "original": "Μιλάς αγγλικά;",
            "latin": "Milas agglika?",
            "fr": "Parles-tu anglais ?"
          },
          {
            "speaker": "Νίκος",
            "original": "Ναι, λίγο. Μαθαίνω επίσης γαλλικά.",
            "latin": "Nai, ligo. Mathaino episis gallika.",
            "fr": "Oui, un peu. J’apprends aussi le français."
          },
          {
            "speaker": "Άννα",
            "original": "Πολύ ωραία! Εγώ μαθαίνω ισπανικά.",
            "latin": "Poly oraia! Ego mathaino ispanika.",
            "fr": "Très bien ! Moi, j’apprends l’espagnol."
          },
          {
            "speaker": "Νίκος",
            "original": "Είναι το πρώτο σου μάθημα εδώ;",
            "latin": "Einai to proto sou mathima edo?",
            "fr": "C’est ton premier cours ici ?"
          },
          {
            "speaker": "Άννα",
            "original": "Ναι, και είμαι λίγο αγχωμένη.",
            "latin": "Nai, kai eimai ligo agchomeni.",
            "fr": "Oui, et je suis un peu stressée."
          },
          {
            "speaker": "Νίκος",
            "original": "Μην ανησυχείς. Η καθηγήτρια είναι πολύ καλή.",
            "latin": "Min anisychis. I kathigitria einai poly kali.",
            "fr": "Ne t’inquiète pas. La professeure est très bien."
          }
        ],
        "grammar": [
          {
            "title": "Se présenter avec με λένε",
            "example": "Με λένε Άννα.",
            "explanation": "Με λένε + prénom signifie « je m’appelle ». Le prénom est à l’accusatif."
          },
          {
            "title": "Demander l’origine avec από πού",
            "example": "Από πού είσαι;",
            "explanation": "Από πού signifie « d’où ». On répond souvent avec είμαι από + lieu."
          },
          {
            "title": "Dire où l’on habite",
            "example": "Μένω στην Αθήνα.",
            "explanation": "Μένω signifie habiter. Σε + την se contracte en στην devant un nom féminin."
          },
          {
            "title": "Former une question simple",
            "example": "Μιλάς αγγλικά;",
            "explanation": "À l’oral, la question peut conserver l’ordre sujet-verbe ; l’intonation indique l’interrogation."
          },
          {
            "title": "Employer κι εγώ",
            "example": "Κι εγώ χάρηκα.",
            "explanation": "Κι est la forme élidée de και devant une voyelle ; κι εγώ signifie « moi aussi »."
          }
        ],
        "vocabulary": [
          {
            "term": "η γνωριμία",
            "latin": "i gnorimia",
            "meaning": "la rencontre",
            "kind": "nom féminin"
          },
          {
            "term": "μένω",
            "latin": "meno",
            "meaning": "habiter, rester",
            "kind": "verbe"
          },
          {
            "term": "μαθαίνω",
            "latin": "mathaino",
            "meaning": "apprendre",
            "kind": "verbe"
          },
          {
            "term": "λίγο",
            "latin": "ligo",
            "meaning": "un peu",
            "kind": "adverbe"
          },
          {
            "term": "επίσης",
            "latin": "episis",
            "meaning": "aussi, également",
            "kind": "adverbe"
          },
          {
            "term": "το μάθημα",
            "latin": "to mathima",
            "meaning": "le cours",
            "kind": "nom neutre"
          },
          {
            "term": "η καθηγήτρια",
            "latin": "i kathigitria",
            "meaning": "la professeure",
            "kind": "nom féminin"
          },
          {
            "term": "αγχωμένος / αγχωμένη",
            "latin": "angchomenos / angchomeni",
            "meaning": "stressé / stressée",
            "kind": "adjectif"
          },
          {
            "term": "χάρηκα",
            "latin": "harika",
            "meaning": "enchanté(e)",
            "kind": "formule"
          },
          {
            "term": "μην ανησυχείς",
            "latin": "min anisychis",
            "meaning": "ne t’inquiète pas",
            "kind": "expression"
          }
        ],
        "exercises": [
          {
            "type": "text",
            "question": "Complète : « Je m’appelle Nikos. »",
            "prompt": "Με ___ Νίκο.",
            "accepted": [
              "λένε"
            ],
            "solution": "λένε",
            "explanation": "Με λένε + prénom est la formule usuelle."
          },
          {
            "type": "choice",
            "question": "Que signifie Από πού είσαι;",
            "options": [
              "Où habites-tu ?",
              "D’où viens-tu ?",
              "Quel âge as-tu ?"
            ],
            "accepted": [
              "D’où viens-tu ?"
            ],
            "explanation": "Από πού demande l’origine."
          },
          {
            "type": "text",
            "question": "Complète : « J’habite à Athènes. »",
            "prompt": "Μένω ___ Αθήνα.",
            "accepted": [
              "στην"
            ],
            "solution": "στην",
            "explanation": "Σε + την se contracte en στην."
          },
          {
            "type": "choice",
            "question": "Comment dit-on « moi aussi » ?",
            "options": [
              "Κι εγώ",
              "Από πού",
              "Λίγο"
            ],
            "accepted": [
              "Κι εγώ"
            ],
            "explanation": "Κι εγώ signifie « moi aussi »."
          }
        ]
      },
      "2": {
        "title": "Commander dans un café",
        "setting": "Un client commande un petit-déjeuner dans un café d’Athènes.",
        "dialogue": [
          {
            "speaker": "Πελάτης",
            "original": "Καλημέρα! Έχετε τραπέζι για ένα άτομο;",
            "latin": "Kalimera! Echete trapezi gia ena atomo?",
            "fr": "Bonjour ! Avez-vous une table pour une personne ?"
          },
          {
            "speaker": "Σερβιτόρα",
            "original": "Βεβαίως. Καθίστε εδώ, παρακαλώ.",
            "latin": "Veveos. Kathiste edo, parakalo.",
            "fr": "Bien sûr. Asseyez-vous ici, s’il vous plaît."
          },
          {
            "speaker": "Πελάτης",
            "original": "Θα ήθελα έναν καφέ και ένα ποτήρι νερό.",
            "latin": "Tha ithela enan kafe kai ena potiri nero.",
            "fr": "Je voudrais un café et un verre d’eau."
          },
          {
            "speaker": "Σερβιτόρα",
            "original": "Με ζάχαρη ή χωρίς;",
            "latin": "Me zachari i choris?",
            "fr": "Avec du sucre ou sans ?"
          },
          {
            "speaker": "Πελάτης",
            "original": "Χωρίς ζάχαρη, ευχαριστώ.",
            "latin": "Choris zachari, efcharisto.",
            "fr": "Sans sucre, merci."
          },
          {
            "speaker": "Σερβιτόρα",
            "original": "Θέλετε και κάτι να φάτε;",
            "latin": "Thelete kai kati na fate?",
            "fr": "Voulez-vous aussi quelque chose à manger ?"
          },
          {
            "speaker": "Πελάτης",
            "original": "Ναι, ένα τοστ με τυρί, παρακαλώ.",
            "latin": "Nai, ena tost me tyri, parakalo.",
            "fr": "Oui, un croque au fromage, s’il vous plaît."
          },
          {
            "speaker": "Σερβιτόρα",
            "original": "Ωραία. Θα τα φέρω αμέσως.",
            "latin": "Orea. Tha ta fero amesos.",
            "fr": "Très bien. Je vous apporte tout de suite."
          },
          {
            "speaker": "Πελάτης",
            "original": "Μπορώ να πληρώσω με κάρτα;",
            "latin": "Boro na pliroso me karta?",
            "fr": "Puis-je payer par carte ?"
          },
          {
            "speaker": "Σερβιτόρα",
            "original": "Φυσικά. Ο λογαριασμός είναι στο τραπέζι.",
            "latin": "Fysika. O logariasmos einai sto trapezi.",
            "fr": "Bien sûr. L’addition est sur la table."
          }
        ],
        "grammar": [
          {
            "title": "Demander poliment avec θα ήθελα",
            "example": "Θα ήθελα έναν καφέ.",
            "explanation": "Θα ήθελα signifie « je voudrais » et convient aux commandes polies."
          },
          {
            "title": "L’accusatif du complément direct",
            "example": "Έχετε τραπέζι;",
            "explanation": "Le complément direct se met à l’accusatif ; l’article et le nom prennent la forme correspondante."
          },
          {
            "title": "Proposer une alternative avec ή",
            "example": "Με ζάχαρη ή χωρίς;",
            "explanation": "Ή signifie « ou » et relie deux possibilités."
          },
          {
            "title": "Demander une permission avec μπορώ να",
            "example": "Μπορώ να πληρώσω με κάρτα;",
            "explanation": "Μπορώ να + verbe signifie « puis-je ». Le verbe après να prend la forme dépendante."
          },
          {
            "title": "Former le futur avec θα",
            "example": "Θα τα φέρω αμέσως.",
            "explanation": "Θα placé devant la forme verbale exprime une action future ; τα est le pronom complément pluriel neutre."
          }
        ],
        "vocabulary": [
          {
            "term": "το τραπέζι",
            "latin": "to trapezi",
            "meaning": "la table",
            "kind": "nom neutre"
          },
          {
            "term": "το άτομο",
            "latin": "to atomo",
            "meaning": "la personne",
            "kind": "nom neutre"
          },
          {
            "term": "ο καφές",
            "latin": "o kafes",
            "meaning": "le café",
            "kind": "nom masculin"
          },
          {
            "term": "η ζάχαρη",
            "latin": "i zachari",
            "meaning": "le sucre",
            "kind": "nom féminin"
          },
          {
            "term": "χωρίς",
            "latin": "choris",
            "meaning": "sans",
            "kind": "préposition"
          },
          {
            "term": "το ποτήρι",
            "latin": "to potiri",
            "meaning": "le verre",
            "kind": "nom neutre"
          },
          {
            "term": "το τυρί",
            "latin": "to tyri",
            "meaning": "le fromage",
            "kind": "nom neutre"
          },
          {
            "term": "ο λογαριασμός",
            "latin": "o logariasmos",
            "meaning": "l’addition",
            "kind": "nom masculin"
          },
          {
            "term": "πληρώνω",
            "latin": "plirono",
            "meaning": "payer",
            "kind": "verbe"
          },
          {
            "term": "αμέσως",
            "latin": "amesos",
            "meaning": "tout de suite",
            "kind": "adverbe"
          }
        ],
        "exercises": [
          {
            "type": "text",
            "question": "Complète : « Je voudrais un café. »",
            "prompt": "___ έναν καφέ.",
            "accepted": [
              "Θα ήθελα",
              "θα ήθελα"
            ],
            "solution": "Θα ήθελα",
            "explanation": "Θα ήθελα est la formule polie."
          },
          {
            "type": "choice",
            "question": "Que signifie χωρίς ?",
            "options": [
              "Avec",
              "Sans",
              "Encore"
            ],
            "accepted": [
              "Sans"
            ],
            "explanation": "Χωρίς signifie « sans »."
          },
          {
            "type": "text",
            "question": "Complète : « Puis-je payer ? »",
            "prompt": "___ να πληρώσω;",
            "accepted": [
              "Μπορώ"
            ],
            "solution": "Μπορώ",
            "explanation": "Μπορώ να sert à demander si l’on peut faire quelque chose."
          },
          {
            "type": "choice",
            "question": "Quel mot désigne l’addition ?",
            "options": [
              "το ποτήρι",
              "ο λογαριασμός",
              "το τραπέζι"
            ],
            "accepted": [
              "ο λογαριασμός"
            ],
            "explanation": "Ο λογαριασμός est l’addition."
          }
        ]
      },
      "3": {
        "title": "Demander son chemin",
        "setting": "Une touriste cherche le musée archéologique dans les rues d’Athènes.",
        "dialogue": [
          {
            "speaker": "Τουρίστρια",
            "original": "Συγγνώμη, πού είναι το αρχαιολογικό μουσείο;",
            "latin": "Syngnomi, pou einai to archaiologiko mouseio?",
            "fr": "Excusez-moi, où se trouve le musée archéologique ?"
          },
          {
            "speaker": "Περαστικός",
            "original": "Είναι κοντά, στην οδό Πατησίων.",
            "latin": "Einai konta, stin odo Patision.",
            "fr": "Il est tout près, rue Patission."
          },
          {
            "speaker": "Τουρίστρια",
            "original": "Πώς μπορώ να πάω εκεί με τα πόδια;",
            "latin": "Pos boro na pao ekei me ta podia?",
            "fr": "Comment puis-je m’y rendre à pied ?"
          },
          {
            "speaker": "Περαστικός",
            "original": "Πηγαίνετε ευθεία και μετά στρίβετε δεξιά.",
            "latin": "Pigenete eftheia kai meta strivete dexia.",
            "fr": "Allez tout droit puis tournez à droite."
          },
          {
            "speaker": "Τουρίστρια",
            "original": "Είναι μακριά από αυτή την πλατεία;",
            "latin": "Einai makria apo afti tin plateia?",
            "fr": "Est-ce loin de cette place ?"
          },
          {
            "speaker": "Περαστικός",
            "original": "Όχι, είναι μόνο πέντε λεπτά.",
            "latin": "Ochi, einai mono pente lepta.",
            "fr": "Non, c’est à seulement cinq minutes."
          },
          {
            "speaker": "Τουρίστρια",
            "original": "Πρέπει να περάσω απέναντι;",
            "latin": "Prepei na peraso apenanti?",
            "fr": "Dois-je traverser de l’autre côté ?"
          },
          {
            "speaker": "Περαστικός",
            "original": "Ναι, στο φανάρι. Προσέξτε τα αυτοκίνητα.",
            "latin": "Nai, sto fanari. Prosechte ta aftokinita.",
            "fr": "Oui, au feu. Faites attention aux voitures."
          },
          {
            "speaker": "Τουρίστρια",
            "original": "Ευχαριστώ πολύ για τη βοήθεια!",
            "latin": "Efcharisto poly gia ti voitheia!",
            "fr": "Merci beaucoup pour votre aide !"
          },
          {
            "speaker": "Περαστικός",
            "original": "Παρακαλώ. Καλή επίσκεψη!",
            "latin": "Parakalo. Kali episkepsi!",
            "fr": "Je vous en prie. Bonne visite !"
          }
        ],
        "grammar": [
          {
            "title": "Localiser avec πού είναι",
            "example": "Πού είναι το μουσείο;",
            "explanation": "Πού signifie « où » ; πού είναι + nom permet de demander la localisation."
          },
          {
            "title": "Exprimer la possibilité avec μπορώ να",
            "example": "Πώς μπορώ να πάω εκεί;",
            "explanation": "Μπορώ να est suivi de la forme dépendante du verbe."
          },
          {
            "title": "Donner une instruction polie",
            "example": "Πηγαίνετε ευθεία.",
            "explanation": "La terminaison -ετε correspond ici à l’impératif poli à la deuxième personne du pluriel."
          },
          {
            "title": "Exprimer l’obligation avec πρέπει να",
            "example": "Πρέπει να περάσω απέναντι;",
            "explanation": "Πρέπει να + verbe signifie « il faut / je dois »."
          },
          {
            "title": "Situer avec κοντά et απέναντι",
            "example": "Είναι κοντά. Περάστε απέναντι.",
            "explanation": "Κοντά signifie « près » ; απέναντι signifie « en face / de l’autre côté »."
          }
        ],
        "vocabulary": [
          {
            "term": "το μουσείο",
            "latin": "to mouseio",
            "meaning": "le musée",
            "kind": "nom neutre"
          },
          {
            "term": "η οδός",
            "latin": "i odos",
            "meaning": "la rue",
            "kind": "nom féminin"
          },
          {
            "term": "ευθεία",
            "latin": "eftheia",
            "meaning": "tout droit",
            "kind": "adverbe"
          },
          {
            "term": "στρίβω",
            "latin": "strivo",
            "meaning": "tourner",
            "kind": "verbe"
          },
          {
            "term": "δεξιά",
            "latin": "dexia",
            "meaning": "à droite",
            "kind": "adverbe"
          },
          {
            "term": "η πλατεία",
            "latin": "i plateia",
            "meaning": "la place",
            "kind": "nom féminin"
          },
          {
            "term": "μακριά",
            "latin": "makria",
            "meaning": "loin",
            "kind": "adverbe"
          },
          {
            "term": "το φανάρι",
            "latin": "to fanari",
            "meaning": "le feu de circulation",
            "kind": "nom neutre"
          },
          {
            "term": "απέναντι",
            "latin": "apenanti",
            "meaning": "en face, de l’autre côté",
            "kind": "adverbe"
          },
          {
            "term": "η βοήθεια",
            "latin": "i voitheia",
            "meaning": "l’aide",
            "kind": "nom féminin"
          }
        ],
        "exercises": [
          {
            "type": "choice",
            "question": "Comment demander « Où est le musée ? »",
            "options": [
              "Πού είναι το μουσείο;",
              "Πόσο κάνει;",
              "Τι ώρα είναι;"
            ],
            "accepted": [
              "Πού είναι το μουσείο;"
            ],
            "explanation": "Πού είναι…? demande où se trouve un lieu."
          },
          {
            "type": "text",
            "question": "Complète : « Allez tout droit. »",
            "prompt": "Πηγαίνετε ___.",
            "accepted": [
              "ευθεία"
            ],
            "solution": "ευθεία",
            "explanation": "Ευθεία signifie « tout droit »."
          },
          {
            "type": "text",
            "question": "Traduis « Je dois traverser. »",
            "prompt": "Πρέπει να ___.",
            "accepted": [
              "περάσω"
            ],
            "solution": "περάσω",
            "explanation": "Πρέπει να est suivi de la forme dépendante."
          },
          {
            "type": "choice",
            "question": "Que signifie απέναντι ?",
            "options": [
              "À gauche",
              "De l’autre côté / en face",
              "Tout près"
            ],
            "accepted": [
              "De l’autre côté / en face"
            ],
            "explanation": "Απέναντι indique le côté opposé."
          }
        ]
      },
      "4": {
        "title": "Parler de sa famille",
        "setting": "Deux collègues discutent de leur famille pendant une pause.",
        "dialogue": [
          {
            "speaker": "Μαρία",
            "original": "Έχεις μεγάλη οικογένεια;",
            "latin": "Echeis megali oikogeneia?",
            "fr": "Tu as une grande famille ?"
          },
          {
            "speaker": "Πέτρος",
            "original": "Όχι πολύ μεγάλη. Έχω έναν αδελφό και μία αδελφή.",
            "latin": "Ochi poly megali. Echo enan adel fo kai mia adelfi.",
            "fr": "Pas très grande. J’ai un frère et une sœur."
          },
          {
            "speaker": "Μαρία",
            "original": "Μένουν κι αυτοί στην Αθήνα;",
            "latin": "Menoun ki aftoi stin Athina?",
            "fr": "Est-ce qu’eux aussi habitent à Athènes ?"
          },
          {
            "speaker": "Πέτρος",
            "original": "Ο αδελφός μου μένει εδώ, αλλά η αδελφή μου ζει στην Πάτρα.",
            "latin": "O adel fos mou meni edo, alla i adelfi mou zei stin Patra.",
            "fr": "Mon frère habite ici, mais ma sœur vit à Patras."
          },
          {
            "speaker": "Μαρία",
            "original": "Έχεις παιδιά;",
            "latin": "Echeis paidia?",
            "fr": "Tu as des enfants ?"
          },
          {
            "speaker": "Πέτρος",
            "original": "Ναι, έχω δύο κόρες. Είναι έξι και εννέα χρονών.",
            "latin": "Nai, echo dyo kores. Einai exi kai ennea chronon.",
            "fr": "Oui, j’ai deux filles. Elles ont six et neuf ans."
          },
          {
            "speaker": "Μαρία",
            "original": "Τι ωραία! Πηγαίνουν σχολείο;",
            "latin": "Ti oraia! Pigainoun scholeio?",
            "fr": "Comme c’est chouette ! Elles vont à l’école ?"
          },
          {
            "speaker": "Πέτρος",
            "original": "Ναι, και τους αρέσει πολύ η μουσική.",
            "latin": "Nai, kai tous aresei poly i mousiki.",
            "fr": "Oui, et elles aiment beaucoup la musique."
          },
          {
            "speaker": "Μαρία",
            "original": "Οι γονείς σου μένουν επίσης εδώ;",
            "latin": "Oi goneis sou menoun episis edo?",
            "fr": "Tes parents habitent aussi ici ?"
          },
          {
            "speaker": "Πέτρος",
            "original": "Όχι, μένουν σε ένα χωριό κοντά στη θάλασσα.",
            "latin": "Ochi, menoun se ena chorio konta sti thalassa.",
            "fr": "Non, ils habitent dans un village près de la mer."
          }
        ],
        "grammar": [
          {
            "title": "Dire ce que l’on possède avec έχω",
            "example": "Έχω έναν αδελφό.",
            "explanation": "Έχω signifie « j’ai ». Le nom masculin animé est ici à l’accusatif : έναν αδελφό."
          },
          {
            "title": "Placer le possessif après le nom",
            "example": "Ο αδελφός μου, οι γονείς σου.",
            "explanation": "Le possessif μου ou σου suit généralement le nom."
          },
          {
            "title": "Exprimer l’âge avec χρονών",
            "example": "Είναι έξι χρονών.",
            "explanation": "Pour donner l’âge, on emploie le nombre suivi de χρονών."
          },
          {
            "title": "Parler des goûts avec αρέσει",
            "example": "Τους αρέσει η μουσική.",
            "explanation": "Αρέσει s’accorde avec la chose appréciée ; τους indique à qui elle plaît."
          },
          {
            "title": "Distinguer μένω et ζω",
            "example": "Μένουν σε ένα χωριό. Ζει στην Πάτρα.",
            "explanation": "Μένω signifie habiter ou rester ; ζω signifie vivre."
          }
        ],
        "vocabulary": [
          {
            "term": "η οικογένεια",
            "latin": "i oikogeneia",
            "meaning": "la famille",
            "kind": "nom féminin"
          },
          {
            "term": "ο αδελφός",
            "latin": "o adelphos",
            "meaning": "le frère",
            "kind": "nom masculin"
          },
          {
            "term": "η αδελφή",
            "latin": "i adelfi",
            "meaning": "la sœur",
            "kind": "nom féminin"
          },
          {
            "term": "τα παιδιά",
            "latin": "ta paidia",
            "meaning": "les enfants",
            "kind": "nom neutre pluriel"
          },
          {
            "term": "η κόρη",
            "latin": "i kori",
            "meaning": "la fille",
            "kind": "nom féminin"
          },
          {
            "term": "οι γονείς",
            "latin": "i goneis",
            "meaning": "les parents",
            "kind": "nom pluriel"
          },
          {
            "term": "το σχολείο",
            "latin": "to scholeio",
            "meaning": "l’école",
            "kind": "nom neutre"
          },
          {
            "term": "το χωριό",
            "latin": "to chorio",
            "meaning": "le village",
            "kind": "nom neutre"
          },
          {
            "term": "η μουσική",
            "latin": "i mousiki",
            "meaning": "la musique",
            "kind": "nom féminin"
          },
          {
            "term": "κοντά",
            "latin": "konta",
            "meaning": "près de",
            "kind": "adverbe"
          }
        ],
        "exercises": [
          {
            "type": "text",
            "question": "Complète : « J’ai un frère. »",
            "prompt": "Έχω ___ αδελφό.",
            "accepted": [
              "έναν"
            ],
            "solution": "έναν",
            "explanation": "Έναν est l’article masculin à l’accusatif."
          },
          {
            "type": "choice",
            "question": "Que signifie οι γονείς ?",
            "options": [
              "Les enfants",
              "Les parents",
              "Les grands-parents"
            ],
            "accepted": [
              "Les parents"
            ],
            "explanation": "Οι γονείς signifie « les parents »."
          },
          {
            "type": "text",
            "question": "Complète : « Ils habitent ici. »",
            "prompt": "___ εδώ.",
            "accepted": [
              "Μένουν"
            ],
            "solution": "Μένουν",
            "explanation": "Μένουν est la troisième personne du pluriel de μένω."
          },
          {
            "type": "choice",
            "question": "Dans τους αρέσει, que signifie τους ?",
            "options": [
              "À eux / à elles",
              "Leur musique",
              "Ils aiment"
            ],
            "accepted": [
              "À eux / à elles"
            ],
            "explanation": "Τους indique les personnes à qui quelque chose plaît."
          }
        ]
      },
      "5": {
        "title": "Faire des achats au marché",
        "setting": "Une cliente achète des produits frais sur un marché de quartier.",
        "dialogue": [
          {
            "speaker": "Πελάτισσα",
            "original": "Καλημέρα. Πόσο κάνουν οι ντομάτες;",
            "latin": "Kalimera. Poso kanoun i tomates?",
            "fr": "Bonjour. Combien coûtent les tomates ?"
          },
          {
            "speaker": "Πωλητής",
            "original": "Δύο ευρώ το κιλό.",
            "latin": "Dyo evro to kilo.",
            "fr": "Deux euros le kilo."
          },
          {
            "speaker": "Πελάτισσα",
            "original": "Θα πάρω ένα κιλό, παρακαλώ.",
            "latin": "Tha paro ena kilo, parakalo.",
            "fr": "Je vais en prendre un kilo, s’il vous plaît."
          },
          {
            "speaker": "Πωλητής",
            "original": "Θέλετε και αγγούρια; Είναι πολύ φρέσκα.",
            "latin": "Thelete kai angouria? Einai poly freska.",
            "fr": "Vous voulez aussi des concombres ? Ils sont très frais."
          },
          {
            "speaker": "Πελάτισσα",
            "original": "Ναι, βάλτε μου μισό κιλό.",
            "latin": "Nai, valte mou miso kilo.",
            "fr": "Oui, mettez-m’en un demi-kilo."
          },
          {
            "speaker": "Πωλητής",
            "original": "Κάτι άλλο; Έχουμε και πορτοκάλια.",
            "latin": "Kati allo? Echoume kai portokalia.",
            "fr": "Autre chose ? Nous avons aussi des oranges."
          },
          {
            "speaker": "Πελάτισσα",
            "original": "Πόσο κοστίζουν τα πορτοκάλια;",
            "latin": "Poso kostizoun ta portokalia?",
            "fr": "Combien coûtent les oranges ?"
          },
          {
            "speaker": "Πωλητής",
            "original": "Ένα ευρώ και πενήντα λεπτά το κιλό.",
            "latin": "Ena evro kai peninta lepta to kilo.",
            "fr": "Un euro cinquante le kilo."
          },
          {
            "speaker": "Πελάτισσα",
            "original": "Ωραία, θα πάρω τέσσερα. Πόσο είναι όλα μαζί;",
            "latin": "Orea, tha paro tessera. Poso einai ola mazi?",
            "fr": "Très bien, j’en prends quatre. Combien cela fait-il en tout ?"
          },
          {
            "speaker": "Πωλητής",
            "original": "Πέντε ευρώ και πενήντα λεπτά. Ευχαριστώ!",
            "latin": "Pente evro kai peninta lepta. Efcharisto!",
            "fr": "Cinq euros cinquante. Merci !"
          }
        ],
        "grammar": [
          {
            "title": "Demander un prix avec πόσο κάνει / κάνουν",
            "example": "Πόσο κάνουν οι ντομάτες;",
            "explanation": "Κάνει s’emploie avec un sujet singulier et κάνουν avec un sujet pluriel."
          },
          {
            "title": "Exprimer une quantité avec κιλό",
            "example": "Ένα κιλό ντομάτες.",
            "explanation": "Les unités de quantité sont suivies directement du produit."
          },
          {
            "title": "Commander avec θα πάρω",
            "example": "Θα πάρω ένα κιλό.",
            "explanation": "Θα + forme verbale exprime ici une décision ou une commande : « je vais prendre »."
          },
          {
            "title": "Employer l’impératif poli",
            "example": "Βάλτε μου μισό κιλό.",
            "explanation": "Βάλτε est l’impératif poli de βάζω ; μου signifie « pour moi »."
          },
          {
            "title": "Demander le total avec όλα μαζί",
            "example": "Πόσο είναι όλα μαζί;",
            "explanation": "Όλα μαζί signifie « le tout ensemble » et sert à demander le montant total."
          }
        ],
        "vocabulary": [
          {
            "term": "η ντομάτα",
            "latin": "i tomata",
            "meaning": "la tomate",
            "kind": "nom féminin"
          },
          {
            "term": "το αγγούρι",
            "latin": "to angouri",
            "meaning": "le concombre",
            "kind": "nom neutre"
          },
          {
            "term": "το πορτοκάλι",
            "latin": "to portokali",
            "meaning": "l’orange",
            "kind": "nom neutre"
          },
          {
            "term": "το κιλό",
            "latin": "to kilo",
            "meaning": "le kilo",
            "kind": "nom neutre"
          },
          {
            "term": "μισό",
            "latin": "miso",
            "meaning": "un demi, une moitié",
            "kind": "adjectif numéral"
          },
          {
            "term": "φρέσκος / φρέσκια",
            "latin": "freskos / freskia",
            "meaning": "frais / fraîche",
            "kind": "adjectif"
          },
          {
            "term": "κοστίζω",
            "latin": "kostizo",
            "meaning": "coûter",
            "kind": "verbe"
          },
          {
            "term": "ο πωλητής",
            "latin": "o politis",
            "meaning": "le vendeur",
            "kind": "nom masculin"
          },
          {
            "term": "το λεπτό",
            "latin": "to lepto",
            "meaning": "le centime, la minute",
            "kind": "nom neutre"
          },
          {
            "term": "όλα μαζί",
            "latin": "ola mazi",
            "meaning": "tout ensemble, en tout",
            "kind": "expression"
          }
        ],
        "exercises": [
          {
            "type": "choice",
            "question": "Comment demander le prix de plusieurs produits ?",
            "options": [
              "Πόσο κάνουν;",
              "Πού μένεις;",
              "Τι ώρα είναι;"
            ],
            "accepted": [
              "Πόσο κάνουν;"
            ],
            "explanation": "Πόσο κάνουν s’emploie avec un sujet pluriel."
          },
          {
            "type": "text",
            "question": "Complète : « Je vais prendre un kilo. »",
            "prompt": "Θα ___ ένα κιλό.",
            "accepted": [
              "πάρω"
            ],
            "solution": "πάρω",
            "explanation": "Θα πάρω est la forme future de παίρνω."
          },
          {
            "type": "text",
            "question": "Traduis « un demi-kilo ».",
            "prompt": "___ κιλό",
            "accepted": [
              "μισό"
            ],
            "solution": "μισό",
            "explanation": "Μισό signifie « la moitié / un demi »."
          },
          {
            "type": "choice",
            "question": "Que signifie όλα μαζί ?",
            "options": [
              "Très frais",
              "En tout",
              "Autre chose"
            ],
            "accepted": [
              "En tout"
            ],
            "explanation": "Όλα μαζί signifie « tout ensemble »."
          }
        ]
      }
    },
    "A2": {
    "1": {
      "title": "Organiser une excursion à Nauplie",
      "setting": "Deux amis préparent une journée depuis Athènes.",
      "dialogue": [
        {
          "speaker": "Μαρία",
          "original": "Τι λες να πάμε αύριο στο Ναύπλιο;",
          "latin": "Ti les na pame avrio sto Nafplio?",
          "fr": "Que dirais-tu d’aller demain à Nauplie ?"
        },
        {
          "speaker": "Νίκος",
          "original": "Πολύ καλή ιδέα! Πώς θα πάμε, με το αυτοκίνητο ή με το λεωφορείο;",
          "latin": "Poly kali idea! Pos tha pame, me to aftokinito i me to leoforeio?",
          "fr": "Très bonne idée ! Comment y irons-nous, en voiture ou en bus ?"
        },
        {
          "speaker": "Μαρία",
          "original": "Καλύτερα με το λεωφορείο, γιατί δεν χρειάζεται να ψάξουμε για πάρκινγκ.",
          "latin": "Kalytera me to leoforeio, giati den chreiazetai na psaxoume gia parking.",
          "fr": "Plutôt en bus, car nous n’aurons pas besoin de chercher une place de stationnement."
        },
        {
          "speaker": "Νίκος",
          "original": "Συμφωνώ. Ξέρεις πόση ώρα διαρκεί το ταξίδι;",
          "latin": "Symfono. Xereis posi ora diarkei to taxidi?",
          "fr": "Je suis d’accord. Tu sais combien de temps dure le trajet ?"
        },
        {
          "speaker": "Μαρία",
          "original": "Περίπου δύο ώρες, αν δεν έχει πολλή κίνηση.",
          "latin": "Peripou dyo ores, an den echei polli kinisi.",
          "fr": "Environ deux heures, s’il n’y a pas trop de circulation."
        },
        {
          "speaker": "Νίκος",
          "original": "Τότε ας φύγουμε νωρίς για να έχουμε όλη τη μέρα μπροστά μας.",
          "latin": "Tote as fygoume noris gia na echoume oli ti mera brosta mas.",
          "fr": "Alors partons tôt pour avoir toute la journée devant nous."
        },
        {
          "speaker": "Μαρία",
          "original": "Το λεωφορείο φεύγει στις οκτώ και τέταρτο από τον σταθμό Κηφισού.",
          "latin": "To leoforeio fevgei stis okto kai tetarto apo ton stathmo Kifisou.",
          "fr": "Le bus part à huit heures et quart de la gare routière de Kifissos."
        },
        {
          "speaker": "Νίκος",
          "original": "Ωραία. Να αγοράσουμε τα εισιτήρια απόψε μέσω Διαδικτύου;",
          "latin": "Orea. Na agorasoume ta eisitiria apopse meso Diadiktyou?",
          "fr": "Très bien. Achetons les billets ce soir sur Internet ?"
        },
        {
          "speaker": "Μαρία",
          "original": "Ναι, έτσι θα αποφύγουμε την ουρά στο ταμείο.",
          "latin": "Nai, etsi tha apofygoume tin oura sto tameio.",
          "fr": "Oui, ainsi nous éviterons la file d’attente au guichet."
        },
        {
          "speaker": "Νίκος",
          "original": "Τέλεια! Θα συναντηθούμε στις επτά και μισή στην είσοδο.",
          "latin": "Teleia! Tha synantithoume stis efta kai misi stin eisodo.",
          "fr": "Parfait ! Nous nous retrouverons à sept heures et demie à l’entrée."
        }
      ],
      "grammar": [
        {
          "title": "Proposer une activité avec τι λες να…;",
          "example": "Τι λες να πάμε αύριο;",
          "explanation": "La tournure τι λες να + subjonctif signifie « que dirais-tu de… ? ». Le verbe après να est à la forme dépendante."
        },
        {
          "title": "Exprimer une préférence avec καλύτερα",
          "example": "Καλύτερα με το λεωφορείο.",
          "explanation": "Καλύτερα signifie « mieux / plutôt ». Il permet de recommander une option sans construire une comparaison complète."
        },
        {
          "title": "Exprimer la nécessité avec χρειάζεται",
          "example": "Δεν χρειάζεται να ψάξουμε.",
          "explanation": "Χρειάζεται να + verbe signifie « il faut / il est nécessaire de ». À la négation, cela devient « il n’est pas nécessaire de »."
        },
        {
          "title": "Exprimer une hypothèse avec αν",
          "example": "Αν δεν έχει πολλή κίνηση.",
          "explanation": "Αν introduit une condition (« si »). Le verbe reste à l’indicatif dans une condition réelle ou probable."
        },
        {
          "title": "Exprimer le but avec για να",
          "example": "Για να έχουμε όλη τη μέρα.",
          "explanation": "Για να signifie « afin de / pour ». Il est suivi d’un verbe à la forme dépendante."
        }
      ],
      "vocabulary": [
        {
          "term": "η εκδρομή",
          "latin": "i ekdromi",
          "meaning": "l’excursion",
          "kind": "nom féminin"
        },
        {
          "term": "το λεωφορείο",
          "latin": "to leoforeio",
          "meaning": "le bus",
          "kind": "nom neutre"
        },
        {
          "term": "το αυτοκίνητο",
          "latin": "to aftokinito",
          "meaning": "la voiture",
          "kind": "nom neutre"
        },
        {
          "term": "το ταξίδι",
          "latin": "to taxidi",
          "meaning": "le voyage, le trajet",
          "kind": "nom neutre"
        },
        {
          "term": "διαρκώ",
          "latin": "diarko",
          "meaning": "durer",
          "kind": "verbe"
        },
        {
          "term": "η κίνηση",
          "latin": "i kinisi",
          "meaning": "la circulation",
          "kind": "nom féminin"
        },
        {
          "term": "ο σταθμός",
          "latin": "o stathmos",
          "meaning": "la gare, la station",
          "kind": "nom masculin"
        },
        {
          "term": "το εισιτήριο",
          "latin": "to eisitirio",
          "meaning": "le billet",
          "kind": "nom neutre"
        },
        {
          "term": "η ουρά",
          "latin": "i oura",
          "meaning": "la file d’attente",
          "kind": "nom féminin"
        },
        {
          "term": "συναντιέμαι",
          "latin": "synantiemai",
          "meaning": "se retrouver, se rencontrer",
          "kind": "verbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie καλύτερα dans ce dialogue ?",
          "options": [
            "plus tard",
            "plutôt / mieux",
            "gratuitement"
          ],
          "accepted": [
            "plutôt / mieux"
          ],
          "explanation": "Καλύτερα exprime ici une préférence."
        },
        {
          "type": "text",
          "question": "Complétez : « Il n’est pas nécessaire de chercher. »",
          "prompt": "Δεν ___ να ψάξουμε.",
          "accepted": [
            "χρειάζεται"
          ],
          "solution": "χρειάζεται",
          "explanation": "χρειάζεται"
        },
        {
          "type": "text",
          "question": "Traduisez « afin d’avoir » avec για να.",
          "prompt": "___ έχουμε",
          "accepted": [
            "για να"
          ],
          "solution": "για να",
          "explanation": "για να"
        },
        {
          "type": "choice",
          "question": "Quel mot désigne une file d’attente ?",
          "options": [
            "το εισιτήριο",
            "η ουρά",
            "ο σταθμός"
          ],
          "accepted": [
            "η ουρά"
          ],
          "explanation": "Η ουρά signifie « la file d’attente »."
        }
      ]
    },
    "2": {
      "title": "Trouver un logement de vacances",
      "setting": "Une voyageuse téléphone à la propriétaire d’un appartement à Thessalonique.",
      "dialogue": [
        {
          "speaker": "Ελένη",
          "original": "Καλησπέρα σας. Είδα την αγγελία σας για το διαμέρισμα κοντά στο κέντρο.",
          "latin": "Kalispera sas. Eida tin angelia sas gia to diamerisma konta sto kentro.",
          "fr": "Bonsoir. J’ai vu votre annonce pour l’appartement près du centre."
        },
        {
          "speaker": "Ιδιοκτήτρια",
          "original": "Καλησπέρα. Βεβαίως, είναι διαθέσιμο για την επόμενη εβδομάδα.",
          "latin": "Kalispera. Vevaios, einai diathesimo gia tin epomeni evdomada.",
          "fr": "Bonsoir. Bien sûr, il est disponible pour la semaine prochaine."
        },
        {
          "speaker": "Ελένη",
          "original": "Θα ήθελα να μάθω αν έχει μπαλκόνι και κλιματισμό.",
          "latin": "Tha ithela na matho an echei balkoni kai klimatismo.",
          "fr": "Je voudrais savoir s’il possède un balcon et la climatisation."
        },
        {
          "speaker": "Ιδιοκτήτρια",
          "original": "Έχει μεγάλο μπαλκόνι, ενώ όλα τα δωμάτια έχουν κλιματιστικό.",
          "latin": "Echei megalo balkoni, eno ola ta domatia echoun klimatistiko.",
          "fr": "Il a un grand balcon et toutes les pièces sont climatisées."
        },
        {
          "speaker": "Ελένη",
          "original": "Ωραία! Πόσο απέχει από τη θάλασσα;",
          "latin": "Orea! Poso apechei apo ti thalassa?",
          "fr": "Très bien ! À quelle distance se trouve-t-il de la mer ?"
        },
        {
          "speaker": "Ιδιοκτήτρια",
          "original": "Μπορείτε να πάτε με τα πόδια σε περίπου δεκαπέντε λεπτά.",
          "latin": "Boreite na pate me ta podia se peripou dekapente lepta.",
          "fr": "Vous pouvez y aller à pied en quinze minutes environ."
        },
        {
          "speaker": "Ελένη",
          "original": "Η τιμή περιλαμβάνει και τα έξοδα καθαρισμού;",
          "latin": "I timi perilamvanei kai ta exoda katharismou?",
          "fr": "Le prix comprend-il aussi les frais de ménage ?"
        },
        {
          "speaker": "Ιδιοκτήτρια",
          "original": "Ναι, αλλά ζητάμε προκαταβολή τριάντα τοις εκατό για την κράτηση.",
          "latin": "Nai, alla zitame prokatavoli trianta tois ekato gia tin kratisi.",
          "fr": "Oui, mais nous demandons un acompte de trente pour cent pour la réservation."
        },
        {
          "speaker": "Ελένη",
          "original": "Δεν υπάρχει πρόβλημα. Μπορώ να πληρώσω με κάρτα;",
          "latin": "Den yparchei provlima. Boro na pliroso me karta?",
          "fr": "Pas de problème. Puis-je payer par carte ?"
        },
        {
          "speaker": "Ιδιοκτήτρια",
          "original": "Φυσικά. Θα σας στείλω όλες τις λεπτομέρειες με ηλεκτρονικό μήνυμα.",
          "latin": "Fysika. Tha sas steilo oles tis leptomereies me ilektroniko minima.",
          "fr": "Bien sûr. Je vous enverrai tous les détails par courriel."
        }
      ],
      "grammar": [
        {
          "title": "Le conditionnel de politesse avec θα ήθελα",
          "example": "Θα ήθελα να μάθω…",
          "explanation": "Θα ήθελα est une formule polie signifiant « je voudrais ». Elle est suivie de να et du verbe à la forme dépendante."
        },
        {
          "title": "La question indirecte avec αν",
          "example": "Να μάθω αν έχει μπαλκόνι.",
          "explanation": "Αν signifie « si » dans une interrogation indirecte. La proposition conserve l’ordre habituel sujet-verbe."
        },
        {
          "title": "Exprimer la distance avec απέχω",
          "example": "Πόσο απέχει από τη θάλασσα;",
          "explanation": "Απέχω de + accusatif sert à demander à quelle distance se trouve un lieu."
        },
        {
          "title": "Exprimer l’inclusion avec περιλαμβάνω",
          "example": "Η τιμή περιλαμβάνει τα έξοδα.",
          "explanation": "Περιλαμβάνω signifie « inclure / comprendre ». Le complément direct est à l’accusatif."
        },
        {
          "title": "Le futur avec θα",
          "example": "Θα σας στείλω τις λεπτομέρειες.",
          "explanation": "θα + forme verbale du futur exprime une action à venir. Le pronom faible σας précède le verbe."
        }
      ],
      "vocabulary": [
        {
          "term": "η αγγελία",
          "latin": "i angelia",
          "meaning": "l’annonce",
          "kind": "nom féminin"
        },
        {
          "term": "το διαμέρισμα",
          "latin": "to diamerisma",
          "meaning": "l’appartement",
          "kind": "nom neutre"
        },
        {
          "term": "διαθέσιμος",
          "latin": "diathesimos",
          "meaning": "disponible",
          "kind": "adjectif"
        },
        {
          "term": "το μπαλκόνι",
          "latin": "to balkoni",
          "meaning": "le balcon",
          "kind": "nom neutre"
        },
        {
          "term": "ο κλιματισμός",
          "latin": "o klimatismos",
          "meaning": "la climatisation",
          "kind": "nom masculin"
        },
        {
          "term": "απέχω",
          "latin": "apecho",
          "meaning": "être situé à distance",
          "kind": "verbe"
        },
        {
          "term": "τα έξοδα",
          "latin": "ta exoda",
          "meaning": "les frais",
          "kind": "nom neutre pluriel"
        },
        {
          "term": "ο καθαρισμός",
          "latin": "o katharismos",
          "meaning": "le ménage, le nettoyage",
          "kind": "nom masculin"
        },
        {
          "term": "η προκαταβολή",
          "latin": "i prokatavoli",
          "meaning": "l’acompte",
          "kind": "nom féminin"
        },
        {
          "term": "η κράτηση",
          "latin": "i kratisi",
          "meaning": "la réservation",
          "kind": "nom féminin"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie προκαταβολή ?",
          "options": [
            "une caution de voiture",
            "un acompte",
            "un reçu"
          ],
          "accepted": [
            "un acompte"
          ],
          "explanation": "Προκαταβολή signifie « acompte »."
        },
        {
          "type": "text",
          "question": "Complétez la formule polie : « Je voudrais savoir… »",
          "prompt": "Θα ___ να μάθω…",
          "accepted": [
            "ήθελα"
          ],
          "solution": "ήθελα",
          "explanation": "ήθελα"
        },
        {
          "type": "text",
          "question": "Quel mot grec signifie « réservation » ?",
          "prompt": "",
          "accepted": [
            "κράτηση"
          ],
          "solution": "κράτηση",
          "explanation": "κράτηση"
        },
        {
          "type": "choice",
          "question": "Quel mot introduit ici une question indirecte (« si ») ?",
          "options": [
            "για",
            "αν",
            "από"
          ],
          "accepted": [
            "αν"
          ],
          "explanation": "Αν introduit une interrogation indirecte."
        }
      ]
    },
    "3": {
      "title": "Consulter un médecin",
      "setting": "Un voyageur consulte dans un centre médical à Athènes.",
      "dialogue": [
        {
          "speaker": "Γιατρός",
          "original": "Καλημέρα. Τι σας συμβαίνει;",
          "latin": "Kalimera. Ti sas symvainei?",
          "fr": "Bonjour. Qu’est-ce qui vous arrive ?"
        },
        {
          "speaker": "Πέτρος",
          "original": "Εδώ και τρεις μέρες έχω πυρετό και πονόλαιμο.",
          "latin": "Edo kai treis meres echo pyreto kai ponolaimo.",
          "fr": "Depuis trois jours, j’ai de la fièvre et mal à la gorge."
        },
        {
          "speaker": "Γιατρός",
          "original": "Έχετε και βήχα ή δυσκολία στην αναπνοή;",
          "latin": "Echete kai vicha i dyskolia stin anapnoi?",
          "fr": "Avez-vous aussi de la toux ou des difficultés à respirer ?"
        },
        {
          "speaker": "Πέτρος",
          "original": "Έχω λίγο βήχα, αλλά αναπνέω κανονικά.",
          "latin": "Echo ligo vicha, alla anapneo kanonika.",
          "fr": "Je tousse un peu, mais je respire normalement."
        },
        {
          "speaker": "Γιατρός",
          "original": "Θα σας εξετάσω και μετά θα αποφασίσουμε τι χρειάζεται.",
          "latin": "Tha sas exetaso kai meta tha apofasisoume ti chreiazetai.",
          "fr": "Je vais vous examiner et ensuite nous déciderons de ce qui est nécessaire."
        },
        {
          "speaker": "Πέτρος",
          "original": "Πρέπει να κάνω κάποια εξέταση αίματος;",
          "latin": "Prepei na kano kapoia exetasi aimatos?",
          "fr": "Dois-je faire une analyse de sang ?"
        },
        {
          "speaker": "Γιατρός",
          "original": "Προς το παρόν όχι. Θα ήταν καλό να ξεκουραστείτε και να πίνετε πολλά υγρά.",
          "latin": "Pros to paron ochi. Tha itan kalo na xekourasteite kai na pinete polla ygra.",
          "fr": "Pour le moment, non. Il serait bon de vous reposer et de boire beaucoup de liquides."
        },
        {
          "speaker": "Πέτρος",
          "original": "Μπορώ να συνεχίσω να παίρνω το φάρμακο που έχω μαζί μου;",
          "latin": "Boro na synechiso na pairno to farmako pou echo mazi mou?",
          "fr": "Puis-je continuer à prendre le médicament que j’ai avec moi ?"
        },
        {
          "speaker": "Γιατρός",
          "original": "Πείτε μου πρώτα ποιο είναι, για να ελέγξω αν είναι κατάλληλο.",
          "latin": "Peite mou prota poio einai, gia na elegxo an einai katallilo.",
          "fr": "Dites-moi d’abord lequel c’est, afin que je vérifie s’il convient."
        },
        {
          "speaker": "Πέτρος",
          "original": "Βεβαίως. Ευχαριστώ πολύ για τη βοήθειά σας.",
          "latin": "Veveos. Efcharisto poly gia ti voitheia sas.",
          "fr": "Bien sûr. Merci beaucoup pour votre aide."
        }
      ],
      "grammar": [
        {
          "title": "Exprimer une durée avec εδώ και",
          "example": "Εδώ και τρεις μέρες έχω πυρετό.",
          "explanation": "Εδώ και + durée indique depuis combien de temps une situation se prolonge jusqu’au présent."
        },
        {
          "title": "Décrire un symptôme avec έχω",
          "example": "Έχω πυρετό και πονόλαιμο.",
          "explanation": "Έχω (« avoir ») est suivi du nom à l’accusatif. Cette structure est très courante pour les symptômes."
        },
        {
          "title": "Exprimer une obligation avec πρέπει να",
          "example": "Πρέπει να κάνω κάποια εξέταση;",
          "explanation": "Πρέπει να signifie « devoir / il faut ». Il est suivi de να et d’un verbe à la forme dépendante."
        },
        {
          "title": "Faire une suggestion avec θα ήταν καλό να",
          "example": "Θα ήταν καλό να ξεκουραστείτε.",
          "explanation": "Cette tournure signifie « il serait bon de ». Elle adoucit un conseil."
        },
        {
          "title": "Exprimer le but avec για να",
          "example": "Για να ελέγξω αν είναι κατάλληλο.",
          "explanation": "Για να introduit le but (« afin de »). Il est suivi du verbe à la forme dépendante."
        }
      ],
      "vocabulary": [
        {
          "term": "ο πυρετός",
          "latin": "o pyretos",
          "meaning": "la fièvre",
          "kind": "nom masculin"
        },
        {
          "term": "ο πονόλαιμος",
          "latin": "o ponolaimos",
          "meaning": "le mal de gorge",
          "kind": "nom masculin"
        },
        {
          "term": "ο βήχας",
          "latin": "o vichas",
          "meaning": "la toux",
          "kind": "nom masculin"
        },
        {
          "term": "η αναπνοή",
          "latin": "i anapnoi",
          "meaning": "la respiration",
          "kind": "nom féminin"
        },
        {
          "term": "εξετάζω",
          "latin": "exetazo",
          "meaning": "examiner",
          "kind": "verbe"
        },
        {
          "term": "η εξέταση αίματος",
          "latin": "i exetasi aimatos",
          "meaning": "l’analyse de sang",
          "kind": "nom féminin"
        },
        {
          "term": "ξεκουράζομαι",
          "latin": "xekourazomai",
          "meaning": "se reposer",
          "kind": "verbe"
        },
        {
          "term": "το υγρό",
          "latin": "to ygro",
          "meaning": "le liquide",
          "kind": "nom neutre"
        },
        {
          "term": "το φάρμακο",
          "latin": "to farmako",
          "meaning": "le médicament",
          "kind": "nom neutre"
        },
        {
          "term": "κατάλληλος",
          "latin": "katallilos",
          "meaning": "adapté, approprié",
          "kind": "adjectif"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Comment dit-on « depuis trois jours » ?",
          "options": [
            "πριν τρεις μέρες",
            "εδώ και τρεις μέρες",
            "σε τρεις μέρες"
          ],
          "accepted": [
            "εδώ και τρεις μέρες"
          ],
          "explanation": "Εδώ και indique une durée qui continue."
        },
        {
          "type": "text",
          "question": "Complétez : « Je dois faire… »",
          "prompt": "Πρέπει να ___…",
          "accepted": [
            "κάνω"
          ],
          "solution": "κάνω",
          "explanation": "κάνω"
        },
        {
          "type": "text",
          "question": "Retrouvez le mot pour « médicament ».",
          "prompt": "",
          "accepted": [
            "φάρμακο"
          ],
          "solution": "φάρμακο",
          "explanation": "φάρμακο"
        },
        {
          "type": "choice",
          "question": "Que signifie ξεκουράζομαι ?",
          "options": [
            "se reposer",
            "examiner",
            "respirer"
          ],
          "accepted": [
            "se reposer"
          ],
          "explanation": "Ξεκουράζομαι signifie « se reposer »."
        }
      ]
    },
    "4": {
      "title": "Faire face à un imprévu en voiture",
      "setting": "Deux amis appellent un service d’assistance sur une route du Péloponnèse.",
      "dialogue": [
        {
          "speaker": "Αλέξης",
          "original": "Το αυτοκίνητο σταμάτησε ξαφνικά και δεν παίρνει μπροστά.",
          "latin": "To aftokinito stamatise xafnika kai den pairnei brosta.",
          "fr": "La voiture s’est arrêtée brusquement et ne démarre plus."
        },
        {
          "speaker": "Ειρήνη",
          "original": "Είσαι σε ασφαλές σημείο; Έχεις βάλει τα προειδοποιητικά φώτα;",
          "latin": "Eisai se asfales simeio? Echeis valei ta proeidopoiitika fota?",
          "fr": "Es-tu dans un endroit sûr ? As-tu allumé les feux de détresse ?"
        },
        {
          "speaker": "Αλέξης",
          "original": "Ναι, είμαστε στην άκρη του δρόμου, μακριά από την κυκλοφορία.",
          "latin": "Nai, eimaste stin akri tou dromou, makria apo tin kykloforia.",
          "fr": "Oui, nous sommes sur le bas-côté, loin de la circulation."
        },
        {
          "speaker": "Ειρήνη",
          "original": "Κάλεσε την οδική βοήθεια. Έχεις τον αριθμό της ασφάλειας;",
          "latin": "Kalese tin odiki voitheia. Echeis ton arithmo tis asfaleias?",
          "fr": "Appelle l’assistance dépannage. As-tu le numéro de l’assurance ?"
        },
        {
          "speaker": "Αλέξης",
          "original": "Τον βρήκα στο συμβόλαιο. Θα τους τηλεφωνήσω αμέσως.",
          "latin": "Ton vrika sto symvolaio. Tha tous tilefoniso amesos.",
          "fr": "Je l’ai trouvé dans le contrat. Je vais les appeler tout de suite."
        },
        {
          "speaker": "Ειρήνη",
          "original": "Πες τους ακριβώς πού βρίσκεσαι και προς ποια κατεύθυνση πηγαίνεις.",
          "latin": "Pes tous akrivos pou vriskesai kai pros poia katefthynsi pigaineis.",
          "fr": "Dis-leur exactement où tu te trouves et dans quelle direction tu vas."
        },
        {
          "speaker": "Αλέξης",
          "original": "Είμαστε κοντά στην έξοδο για την Τρίπολη, περίπου δύο χιλιόμετρα μετά το χωριό.",
          "latin": "Eimaste konta stin exodo gia tin Tripoli, peripou dyo chiliometra meta to chorio.",
          "fr": "Nous sommes près de la sortie pour Tripoli, environ deux kilomètres après le village."
        },
        {
          "speaker": "Ειρήνη",
          "original": "Μην προσπαθήσεις να επισκευάσεις το αυτοκίνητο μόνος σου.",
          "latin": "Min prospathiseis na episkevaseis to aftokinito monos sou.",
          "fr": "N’essaie pas de réparer la voiture toi-même."
        },
        {
          "speaker": "Αλέξης",
          "original": "Έχεις δίκιο. Μου είπαν ότι θα φτάσουν σε σαράντα λεπτά.",
          "latin": "Echeis dikio. Mou eipan oti tha ftasoun se saranta lepta.",
          "fr": "Tu as raison. Ils m’ont dit qu’ils arriveraient dans quarante minutes."
        },
        {
          "speaker": "Ειρήνη",
          "original": "Ωραία, μείνετε σε ασφαλές μέρος μέχρι να έρθουν.",
          "latin": "Orea, meinete se asfales meros mechri na erthoun.",
          "fr": "Très bien, restez dans un endroit sûr jusqu’à ce qu’ils arrivent."
        }
      ],
      "grammar": [
        {
          "title": "Raconter un événement passé avec l’aoriste",
          "example": "Το αυτοκίνητο σταμάτησε ξαφνικά.",
          "explanation": "Σταμάτησε est l’aoriste de σταματώ. L’aoriste présente l’événement comme un fait ponctuel et achevé."
        },
        {
          "title": "Exprimer une action en cours avec le présent",
          "example": "Δεν παίρνει μπροστά.",
          "explanation": "Le présent peut décrire un état actuel ou une situation qui se répète. Παίρνει μπροστά est une expression idiomatique pour « démarrer »."
        },
        {
          "title": "Donner un ordre à une personne avec l’impératif",
          "example": "Κάλεσε την οδική βοήθεια.",
          "explanation": "Κάλεσε est l’impératif singulier de καλώ. Il sert à donner une consigne directe."
        },
        {
          "title": "Rapporter des paroles avec ότι",
          "example": "Μου είπαν ότι θα φτάσουν.",
          "explanation": "Ότι introduit une complétive (« que »). Le futur θα φτάσουν reste dans la proposition rapportée."
        },
        {
          "title": "Exprimer une limite temporelle avec μέχρι να",
          "example": "Μέχρι να έρθουν.",
          "explanation": "Μέχρι να signifie « jusqu’à ce que ». Il est suivi d’un verbe à la forme dépendante."
        }
      ],
      "vocabulary": [
        {
          "term": "ξαφνικά",
          "latin": "xafnika",
          "meaning": "soudain",
          "kind": "adverbe"
        },
        {
          "term": "παίρνω μπροστά",
          "latin": "pairno brosta",
          "meaning": "démarrer (moteur)",
          "kind": "expression"
        },
        {
          "term": "το προειδοποιητικό φως",
          "latin": "to proeidopoiitiko fos",
          "meaning": "le feu de détresse",
          "kind": "nom neutre"
        },
        {
          "term": "η άκρη του δρόμου",
          "latin": "i akri tou dromou",
          "meaning": "le bas-côté",
          "kind": "expression"
        },
        {
          "term": "η οδική βοήθεια",
          "latin": "i odiki voitheia",
          "meaning": "l’assistance dépannage",
          "kind": "nom féminin"
        },
        {
          "term": "το συμβόλαιο",
          "latin": "to symvolaio",
          "meaning": "le contrat",
          "kind": "nom neutre"
        },
        {
          "term": "η κατεύθυνση",
          "latin": "i katefthynsi",
          "meaning": "la direction",
          "kind": "nom féminin"
        },
        {
          "term": "η έξοδος",
          "latin": "i exodos",
          "meaning": "la sortie",
          "kind": "nom féminin"
        },
        {
          "term": "επισκευάζω",
          "latin": "episkevazo",
          "meaning": "réparer",
          "kind": "verbe"
        },
        {
          "term": "φτάνω",
          "latin": "ftano",
          "meaning": "arriver",
          "kind": "verbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie οδική βοήθεια ?",
          "options": [
            "location de voiture",
            "assistance dépannage",
            "station-service"
          ],
          "accepted": [
            "assistance dépannage"
          ],
          "explanation": "Οδική βοήθεια est le service d’assistance routière."
        },
        {
          "type": "text",
          "question": "Complétez l’ordre : « Appelle l’assistance ! »",
          "prompt": "___ την οδική βοήθεια.",
          "accepted": [
            "Κάλεσε"
          ],
          "solution": "Κάλεσε",
          "explanation": "Κάλεσε"
        },
        {
          "type": "text",
          "question": "Quel mot signifie « soudain » ?",
          "prompt": "",
          "accepted": [
            "ξαφνικά"
          ],
          "solution": "ξαφνικά",
          "explanation": "ξαφνικά"
        },
        {
          "type": "choice",
          "question": "Quelle expression signifie « jusqu’à ce que » ?",
          "options": [
            "πριν να",
            "μέχρι να",
            "για να"
          ],
          "accepted": [
            "μέχρι να"
          ],
          "explanation": "Μέχρι να exprime une limite temporelle."
        }
      ]
    },
    "5": {
      "title": "Échanger un vêtement",
      "setting": "Une cliente demande un échange dans un magasin à Patras.",
      "dialogue": [
        {
          "speaker": "Υπάλληλος",
          "original": "Καλημέρα σας. Μπορώ να σας βοηθήσω;",
          "latin": "Kalimera sas. Boro na sas voithiso?",
          "fr": "Bonjour. Puis-je vous aider ?"
        },
        {
          "speaker": "Δήμητρα",
          "original": "Ναι, αγόρασα αυτό το φόρεμα χθες, αλλά είναι λίγο μικρό.",
          "latin": "Nai, agorasa afto to forema chthes, alla einai ligo mikro.",
          "fr": "Oui, j’ai acheté cette robe hier, mais elle est un peu petite."
        },
        {
          "speaker": "Υπάλληλος",
          "original": "Έχετε την απόδειξη μαζί σας;",
          "latin": "Echete tin apodeixi mazi sas?",
          "fr": "Avez-vous le ticket de caisse avec vous ?"
        },
        {
          "speaker": "Δήμητρα",
          "original": "Βεβαίως. Θα ήθελα να το αλλάξω με ένα μεγαλύτερο μέγεθος.",
          "latin": "Veveos. Tha ithela na to allaxo me ena megalytero megethos.",
          "fr": "Bien sûr. Je voudrais l’échanger contre une taille plus grande."
        },
        {
          "speaker": "Υπάλληλος",
          "original": "Ποιο χρώμα προτιμάτε; Το ίδιο ή κάποιο άλλο;",
          "latin": "Poio chroma protimate? To idio i kapoio allo?",
          "fr": "Quelle couleur préférez-vous ? La même ou une autre ?"
        },
        {
          "speaker": "Δήμητρα",
          "original": "Το ίδιο, αν υπάρχει σε μέγεθος σαράντα.",
          "latin": "To idio, an yparchei se megethos saranta.",
          "fr": "La même, s’il existe en taille quarante."
        },
        {
          "speaker": "Υπάλληλος",
          "original": "Μισό λεπτό να κοιτάξω στην αποθήκη.",
          "latin": "Miso lepto na koitaxo stin apothiki.",
          "fr": "Un instant, je vais regarder dans la réserve."
        },
        {
          "speaker": "Δήμητρα",
          "original": "Ευχαριστώ. Αν δεν υπάρχει, μπορώ να πάρω επιστροφή χρημάτων;",
          "latin": "Efcharisto. An den yparchei, boro na paro epistrofi chrimaton?",
          "fr": "Merci. S’il n’y en a pas, puis-je obtenir un remboursement ?"
        },
        {
          "speaker": "Υπάλληλος",
          "original": "Φυσικά, σύμφωνα με την πολιτική του καταστήματος. Δυστυχώς, δεν έχουμε το μέγεθος.",
          "latin": "Fysika, symfona me tin politiki tou katastimatos. Dystychos, den echoume to megethos.",
          "fr": "Bien sûr, selon la politique du magasin. Malheureusement, nous n’avons pas cette taille."
        },
        {
          "speaker": "Δήμητρα",
          "original": "Τότε θα προτιμούσα επιστροφή χρημάτων, παρακαλώ.",
          "latin": "Tote tha protimousa epistrofi chrimaton, parakalo.",
          "fr": "Dans ce cas, je préférerais un remboursement, s’il vous plaît."
        }
      ],
      "grammar": [
        {
          "title": "Raconter un achat passé avec l’aoriste",
          "example": "Αγόρασα αυτό το φόρεμα χθες.",
          "explanation": "Αγόρασα est l’aoriste de αγοράζω. Il présente l’achat comme une action terminée."
        },
        {
          "title": "Exprimer un souhait poli avec θα ήθελα",
          "example": "Θα ήθελα να το αλλάξω.",
          "explanation": "Θα ήθελα adoucit la demande et signifie « je voudrais ». Le pronom το précède le verbe."
        },
        {
          "title": "Comparer avec le comparatif en -ότερος",
          "example": "Ένα μεγαλύτερο μέγεθος.",
          "explanation": "Μεγαλύτερο est le comparatif de μεγάλος (« plus grand »). L’adjectif s’accorde avec le nom neutre μέγεθος."
        },
        {
          "title": "Introduire une condition avec αν",
          "example": "Αν υπάρχει σε μέγεθος σαράντα.",
          "explanation": "Αν signifie « si ». Il introduit une condition réelle ou possible."
        },
        {
          "title": "Exprimer une préférence atténuée avec θα προτιμούσα",
          "example": "Θα προτιμούσα επιστροφή χρημάτων.",
          "explanation": "Θα προτιμούσα est le conditionnel de προτιμώ (« préférer ») et permet de formuler une préférence avec tact."
        }
      ],
      "vocabulary": [
        {
          "term": "το φόρεμα",
          "latin": "to forema",
          "meaning": "la robe",
          "kind": "nom neutre"
        },
        {
          "term": "η απόδειξη",
          "latin": "i apodeixi",
          "meaning": "le ticket de caisse",
          "kind": "nom féminin"
        },
        {
          "term": "αλλάζω",
          "latin": "allazo",
          "meaning": "échanger, changer",
          "kind": "verbe"
        },
        {
          "term": "το μέγεθος",
          "latin": "to megethos",
          "meaning": "la taille",
          "kind": "nom neutre"
        },
        {
          "term": "το χρώμα",
          "latin": "to chroma",
          "meaning": "la couleur",
          "kind": "nom neutre"
        },
        {
          "term": "προτιμώ",
          "latin": "protimo",
          "meaning": "préférer",
          "kind": "verbe"
        },
        {
          "term": "η αποθήκη",
          "latin": "i apothiki",
          "meaning": "la réserve",
          "kind": "nom féminin"
        },
        {
          "term": "η επιστροφή χρημάτων",
          "latin": "i epistrofi chrimaton",
          "meaning": "le remboursement",
          "kind": "expression"
        },
        {
          "term": "η πολιτική",
          "latin": "i politiki",
          "meaning": "la politique, les règles",
          "kind": "nom féminin"
        },
        {
          "term": "δυστυχώς",
          "latin": "dystychos",
          "meaning": "malheureusement",
          "kind": "adverbe"
        }
      ],
      "exercises": [
        {
          "type": "choice",
          "question": "Que signifie απόδειξη dans un magasin ?",
          "options": [
            "une étiquette",
            "un ticket de caisse",
            "un sac"
          ],
          "accepted": [
            "un ticket de caisse"
          ],
          "explanation": "Η απόδειξη est le ticket de caisse."
        },
        {
          "type": "text",
          "question": "Complétez : « Je voudrais l’échanger. »",
          "prompt": "Θα ήθελα να το ___.",
          "accepted": [
            "αλλάξω"
          ],
          "solution": "αλλάξω",
          "explanation": "αλλάξω"
        },
        {
          "type": "text",
          "question": "Traduisez « malheureusement ».",
          "prompt": "",
          "accepted": [
            "δυστυχώς"
          ],
          "solution": "δυστυχώς",
          "explanation": "δυστυχώς"
        },
        {
          "type": "choice",
          "question": "Quelle formule exprime une préférence polie ?",
          "options": [
            "Θα προτιμούσα",
            "Μισό λεπτό",
            "Χθες"
          ],
          "accepted": [
            "Θα προτιμούσα"
          ],
          "explanation": "Θα προτιμούσα signifie « je préférerais »."
        }
      ]
    }
  }
}

};
