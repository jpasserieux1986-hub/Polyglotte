export const italianLessons = {
  A2: {
    1: {
      title:'Una giornata a Firenze', setting:'Organizzare una visita nel centro storico',
      dialogue:[
        {speaker:'Giulia',original:'Hai già visitato il centro di Firenze?',fr:'As-tu déjà visité le centre de Florence ?'},
        {speaker:'Marc',original:'Non ancora. Vorrei vedere il Duomo e il Ponte Vecchio.',fr:'Pas encore. Je voudrais voir le Duomo et le Ponte Vecchio.'},
        {speaker:'Giulia',original:'Allora possiamo partire dopo colazione.',fr:'Alors, nous pouvons partir après le petit-déjeuner.'},
        {speaker:'Marc',original:'Quanto tempo ci vuole per arrivare a piedi?',fr:'Combien de temps faut-il pour y arriver à pied ?'},
        {speaker:'Giulia',original:'Circa venti minuti, ma possiamo fermarci in qualche piazza.',fr:'Environ vingt minutes, mais nous pouvons nous arrêter sur quelques places.'},
        {speaker:'Marc',original:'Mi piacerebbe anche visitare un museo.',fr:'J’aimerais aussi visiter un musée.'},
        {speaker:'Giulia',original:'C’è la Galleria degli Uffizi, ma è meglio prenotare prima.',fr:'Il y a la galerie des Offices, mais il vaut mieux réserver à l’avance.'},
        {speaker:'Marc',original:'D’accordo. Possiamo comprare i biglietti online stasera?',fr:'D’accord. Pouvons-nous acheter les billets en ligne ce soir ?'},
        {speaker:'Giulia',original:'Sì, così evitiamo la fila domani mattina.',fr:'Oui, ainsi nous éviterons la file d’attente demain matin.'},
        {speaker:'Marc',original:'Perfetto. Non vedo l’ora di scoprire la città!',fr:'Parfait. J’ai hâte de découvrir la ville !'}
      ],
      grammar:[
        {title:'Parler d’une expérience avec già + passato prossimo',example:'Hai già visitato Firenze?',explanation:'Già signifie « déjà ». Le passato prossimo sert à demander si une expérience a eu lieu.'},
        {title:'Exprimer un souhait avec vorrei',example:'Vorrei vedere il Duomo.',explanation:'Vorrei est le conditionnel de volere et permet de formuler un souhait poli.'},
        {title:'Exprimer une possibilité avec possiamo',example:'Possiamo partire dopo colazione.',explanation:'Potere se conjugue possiamo à la première personne du pluriel. Il est suivi de l’infinitif.'},
        {title:'Demander une durée avec quanto tempo ci vuole',example:'Quanto tempo ci vuole?',explanation:'L’expression ci vuole signifie « il faut / cela prend ». Quanto tempo demande la durée.'},
        {title:'Exprimer une préférence avec mi piacerebbe',example:'Mi piacerebbe visitare un museo.',explanation:'Mi piacerebbe signifie « j’aimerais ». Piacere se construit avec le pronom indirect mi.'}
      ],
      vocabulary:[
        {term:'il centro storico',meaning:'le centre historique',kind:'Nom masculin'},
        {term:'il Duomo',meaning:'la cathédrale',kind:'Nom masculin'},
        {term:'il ponte',meaning:'le pont',kind:'Nom masculin'},
        {term:'a piedi',meaning:'à pied',kind:'Expression'},
        {term:'fermarsi',meaning:'s’arrêter',kind:'Verbe pronominal'},
        {term:'la piazza',meaning:'la place',kind:'Nom féminin'},
        {term:'la galleria',meaning:'la galerie',kind:'Nom féminin'},
        {term:'prenotare',meaning:'réserver',kind:'Verbe'},
        {term:'il biglietto',meaning:'le billet',kind:'Nom masculin'},
        {term:'la fila',meaning:'la file d’attente',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Quelle forme signifie « je voudrais » ?',options:['vorrei','voglio già','posso'],accepted:['vorrei'],explanation:'Vorrei est le conditionnel de volere.'},
        {type:'text',question:'Complétez : « à pied »',prompt:'___ ___',accepted:['a piedi'],solution:'a piedi',explanation:'A piedi signifie à pied.'},
        {type:'text',question:'Traduisez : « réserver »',prompt:'___',accepted:['prenotare'],solution:'prenotare',explanation:'Prenotare signifie réserver.'},
        {type:'choice',question:'Que signifie non vedo l’ora ?',options:['J’ai hâte','Je ne vois pas l’heure','Je suis en retard'],accepted:['J’ai hâte'],explanation:'Non vedo l’ora di… signifie avoir hâte de…'}
      ]
    },
    2: {
      title:'Cercare un appartamento', setting:'Telefonare per un annuncio immobiliare',
      dialogue:[
        {speaker:'Anna',original:'Buongiorno, chiamo per l’appartamento che ha pubblicato online.',fr:'Bonjour, j’appelle au sujet de l’appartement que vous avez publié en ligne.'},
        {speaker:'Proprietario',original:'Buongiorno. È ancora disponibile.',fr:'Bonjour. Il est encore disponible.'},
        {speaker:'Anna',original:'Quante stanze ci sono e quanto è grande?',fr:'Combien de pièces y a-t-il et quelle est sa superficie ?'},
        {speaker:'Proprietario',original:'Ci sono due camere, un soggiorno e una cucina. Sono settanta metri quadrati.',fr:'Il y a deux chambres, un séjour et une cuisine. Il fait soixante-dix mètres carrés.'},
        {speaker:'Anna',original:'Le spese sono comprese nell’affitto?',fr:'Les charges sont-elles comprises dans le loyer ?'},
        {speaker:'Proprietario',original:'No, bisogna pagare a parte il riscaldamento e l’elettricità.',fr:'Non, il faut payer séparément le chauffage et l’électricité.'},
        {speaker:'Anna',original:'L’appartamento è vicino ai mezzi pubblici?',fr:'L’appartement est-il proche des transports en commun ?'},
        {speaker:'Proprietario',original:'Sì, la fermata dell’autobus è proprio davanti al palazzo.',fr:'Oui, l’arrêt de bus est juste devant l’immeuble.'},
        {speaker:'Anna',original:'Mi interessa. Sarebbe possibile visitarlo domani pomeriggio?',fr:'Cela m’intéresse. Serait-il possible de le visiter demain après-midi ?'},
        {speaker:'Proprietario',original:'Certamente. Le mando l’indirizzo e ci vediamo alle cinque.',fr:'Certainement. Je vous envoie l’adresse et nous nous voyons à cinq heures.'}
      ],
      grammar:[
        {title:'Demander l’existence avec ci sono',example:'Quante stanze ci sono?',explanation:'Ci sono signifie « il y a » au pluriel. Au singulier, on emploie c’è.'},
        {title:'Exprimer une obligation avec bisogna',example:'Bisogna pagare a parte.',explanation:'Bisogna + infinitif exprime une nécessité impersonnelle : « il faut ».'},
        {title:'Exprimer une proximité avec vicino a',example:'Vicino ai mezzi pubblici.',explanation:'Vicino a signifie proche de. La préposition a se contracte avec l’article : a + i = ai.'},
        {title:'Exprimer un intérêt avec mi interessa',example:'Mi interessa l’appartamento.',explanation:'Interessare se construit avec un pronom indirect : mi interessa, ti interessa, gli interessa.'},
        {title:'Formuler une demande polie avec sarebbe possibile',example:'Sarebbe possibile visitarlo?',explanation:'Sarebbe est le conditionnel de essere et permet de formuler une demande atténuée.'}
      ],
      vocabulary:[
        {term:'l’appartamento',meaning:'l’appartement',kind:'Nom masculin'},
        {term:'la stanza',meaning:'la pièce',kind:'Nom féminin'},
        {term:'il soggiorno',meaning:'le séjour',kind:'Nom masculin'},
        {term:'le spese',meaning:'les charges, les dépenses',kind:'Nom féminin pluriel'},
        {term:'l’affitto',meaning:'le loyer',kind:'Nom masculin'},
        {term:'il riscaldamento',meaning:'le chauffage',kind:'Nom masculin'},
        {term:'l’elettricità',meaning:'l’électricité',kind:'Nom féminin'},
        {term:'la fermata',meaning:'l’arrêt',kind:'Nom féminin'},
        {term:'il palazzo',meaning:'l’immeuble',kind:'Nom masculin'},
        {term:'visitare',meaning:'visiter',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « il faut » ?',options:['bisogna + infinitif','ci sono','mi interessa'],accepted:['bisogna + infinitif'],explanation:'Bisogna + infinitif exprime une nécessité impersonnelle.'},
        {type:'text',question:'Complétez : « le loyer »',prompt:'l’___',accepted:['affitto'],solution:'affitto',explanation:'L’affitto signifie le loyer.'},
        {type:'text',question:'Traduisez : « le chauffage »',prompt:'il ___',accepted:['riscaldamento'],solution:'riscaldamento',explanation:'Il riscaldamento signifie le chauffage.'},
        {type:'choice',question:'Que signifie sarebbe possibile ?',options:['Serait-il possible','C’est obligatoire','C’était possible'],accepted:['Serait-il possible'],explanation:'Sarebbe possibile est une formule polie au conditionnel.'}
      ]
    },
    3: {
      title:'Una cena tra amici', setting:'Invitare amici a cena e preparare il menu',
      dialogue:[
        {speaker:'Luca',original:'Ciao, sabato sera vorrei invitare alcuni amici a cena. Vieni anche tu?',fr:'Salut, samedi soir j’aimerais inviter quelques amis à dîner. Tu viens aussi ?'},
        {speaker:'Sara',original:'Volentieri! A che ora comincia la cena?',fr:'Avec plaisir ! À quelle heure commence le dîner ?'},
        {speaker:'Luca',original:'Verso le otto. Pensavo di preparare una pasta al forno.',fr:'Vers huit heures. Je pensais préparer des pâtes au four.'},
        {speaker:'Sara',original:'Che buona idea! Posso portare un dolce?',fr:'Quelle bonne idée ! Puis-je apporter un dessert ?'},
        {speaker:'Luca',original:'Certo, ma non preparare niente di complicato.',fr:'Bien sûr, mais ne prépare rien de compliqué.'},
        {speaker:'Sara',original:'Va bene. C’è qualcuno che non mangia carne?',fr:'D’accord. Y a-t-il quelqu’un qui ne mange pas de viande ?'},
        {speaker:'Luca',original:'Sì, Marco è vegetariano, quindi preparerò anche un’insalata.',fr:'Oui, Marco est végétarien, donc je préparerai aussi une salade.'},
        {speaker:'Sara',original:'Perfetto. Hai bisogno di una mano con la preparazione?',fr:'Parfait. As-tu besoin d’un coup de main pour la préparation ?'},
        {speaker:'Luca',original:'Se arrivi un po’ prima, possiamo cucinare insieme.',fr:'Si tu arrives un peu plus tôt, nous pouvons cuisiner ensemble.'},
        {speaker:'Sara',original:'D’accordo. Ci vediamo sabato alle sette e mezza!',fr:'D’accord. On se voit samedi à sept heures et demie !'}
      ],
      grammar:[
        {title:'Exprimer une intention avec vorrei',example:'Vorrei invitare alcuni amici.',explanation:'Vorrei est le conditionnel de volere et exprime un souhait poli ou une intention.'},
        {title:'Exprimer une pensée avec pensavo di',example:'Pensavo di preparare una pasta.',explanation:'Pensavo di + infinitif signifie « je pensais préparer ». L’imparfait adoucit la proposition.'},
        {title:'Exprimer une conséquence avec quindi',example:'Marco è vegetariano, quindi preparo un’insalata.',explanation:'Quindi signifie donc et introduit une conséquence logique.'},
        {title:'Exprimer un besoin avec avere bisogno di',example:'Hai bisogno di una mano?',explanation:'Avere bisogno di signifie avoir besoin de. Une mano est une expression idiomatique pour « un coup de main ».'},
        {title:'Exprimer une condition avec se + présent',example:'Se arrivi prima, cuciniamo insieme.',explanation:'Se introduit une condition réelle ou possible. Le présent peut être utilisé dans les deux propositions.'}
      ],
      vocabulary:[
        {term:'invitare',meaning:'inviter',kind:'Verbe'},
        {term:'la cena',meaning:'le dîner',kind:'Nom féminin'},
        {term:'volentieri',meaning:'avec plaisir',kind:'Adverbe'},
        {term:'la pasta al forno',meaning:'les pâtes au four',kind:'Expression'},
        {term:'il dolce',meaning:'le dessert',kind:'Nom masculin'},
        {term:'complicato',meaning:'compliqué',kind:'Adjectif'},
        {term:'vegetariano',meaning:'végétarien',kind:'Adjectif'},
        {term:'l’insalata',meaning:'la salade',kind:'Nom féminin'},
        {term:'avere bisogno di',meaning:'avoir besoin de',kind:'Expression'},
        {term:'una mano',meaning:'un coup de main',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « avec plaisir » ?',options:['volentieri','quindi','prima'],accepted:['volentieri'],explanation:'Volentieri signifie avec plaisir.'},
        {type:'text',question:'Complétez : « un coup de main »',prompt:'una ___',accepted:['mano'],solution:'mano',explanation:'Avere bisogno di una mano signifie avoir besoin d’un coup de main.'},
        {type:'text',question:'Traduisez : « inviter »',prompt:'___',accepted:['invitare'],solution:'invitare',explanation:'Invitare signifie inviter.'},
        {type:'choice',question:'Que signifie quindi ?',options:['Donc','Avant','Avec plaisir'],accepted:['Donc'],explanation:'Quindi introduit une conséquence.'}
      ]
    },
    4: {
      title:'Un problema con il bagaglio', setting:'Segnalare un bagaglio smarrito in aeroporto',
      dialogue:[
        {speaker:'Passeggera',original:'Buongiorno, il mio bagaglio non è arrivato sul nastro.',fr:'Bonjour, mon bagage n’est pas arrivé sur le tapis.'},
        {speaker:'Addetto',original:'Mi dispiace. Può descrivermi la valigia?',fr:'Je suis désolé. Pouvez-vous me décrire la valise ?'},
        {speaker:'Passeggera',original:'È una valigia blu, abbastanza grande, con un’etichetta rossa.',fr:'C’est une valise bleue, assez grande, avec une étiquette rouge.'},
        {speaker:'Addetto',original:'Ha ancora la ricevuta del bagaglio?',fr:'Avez-vous encore le reçu du bagage ?'},
        {speaker:'Passeggera',original:'Sì, eccola. Il numero è scritto qui.',fr:'Oui, la voici. Le numéro est écrit ici.'},
        {speaker:'Addetto',original:'Grazie. Controlliamo subito nel sistema.',fr:'Merci. Nous allons vérifier tout de suite dans le système.'},
        {speaker:'Passeggera',original:'Quanto tempo ci vorrà per avere una risposta?',fr:'Combien de temps faudra-t-il pour avoir une réponse ?'},
        {speaker:'Addetto',original:'La contatteremo entro ventiquattro ore.',fr:'Nous vous contacterons dans les vingt-quatre heures.'},
        {speaker:'Passeggera',original:'E se non riuscite a trovare la valigia?',fr:'Et si vous n’arrivez pas à retrouver la valise ?'},
        {speaker:'Addetto',original:'Potrà compilare un modulo per chiedere il rimborso.',fr:'Vous pourrez remplir un formulaire pour demander le remboursement.'}
      ],
      grammar:[
        {title:'Exprimer un passé récent avec passato prossimo',example:'Il bagaglio non è arrivato.',explanation:'Le passato prossimo avec essere ou avere présente une action passée achevée. Arrivare se conjugue avec essere.'},
        {title:'Demander une description avec può + infinitif',example:'Può descrivermi la valigia?',explanation:'Può est la forme de politesse de potere. Le pronom mi peut s’attacher à l’infinitif : descrivermi.'},
        {title:'Exprimer une durée future avec ci vorrà',example:'Quanto tempo ci vorrà?',explanation:'Volerci signifie prendre du temps. Ci vorrà est le futur singulier : il faudra.'},
        {title:'Exprimer une condition avec se + présent',example:'Se non riuscite a trovare la valigia…',explanation:'Se introduit une condition. Riuscire a signifie réussir à et est suivi de l’infinitif.'},
        {title:'Exprimer un but avec per + infinitif',example:'Un modulo per chiedere il rimborso.',explanation:'Per + infinitif indique le but : « pour demander ».'}
      ],
      vocabulary:[
        {term:'il bagaglio',meaning:'le bagage',kind:'Nom masculin'},
        {term:'il nastro',meaning:'le tapis (à bagages)',kind:'Nom masculin'},
        {term:'la valigia',meaning:'la valise',kind:'Nom féminin'},
        {term:'l’etichetta',meaning:'l’étiquette',kind:'Nom féminin'},
        {term:'la ricevuta',meaning:'le reçu',kind:'Nom féminin'},
        {term:'controllare',meaning:'vérifier',kind:'Verbe'},
        {term:'contattare',meaning:'contacter',kind:'Verbe'},
        {term:'entro',meaning:'dans, d’ici à',kind:'Préposition'},
        {term:'compilare',meaning:'remplir (un formulaire)',kind:'Verbe'},
        {term:'il rimborso',meaning:'le remboursement',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Quel auxiliaire accompagne arrivare au passato prossimo ?',options:['essere','avere','fare'],accepted:['essere'],explanation:'Arrivare se conjugue avec essere : è arrivato.'},
        {type:'text',question:'Complétez : « le bagage »',prompt:'il ___',accepted:['bagaglio'],solution:'bagaglio',explanation:'Bagaglio signifie bagage.'},
        {type:'text',question:'Traduisez : « le remboursement »',prompt:'il ___',accepted:['rimborso'],solution:'rimborso',explanation:'Rimborso signifie remboursement.'},
        {type:'choice',question:'Que signifie entro ventiquattro ore ?',options:['Dans les vingt-quatre heures','Après vingt-quatre heures','Pendant vingt-quatre heures'],accepted:['Dans les vingt-quatre heures'],explanation:'Entro indique une limite de temps.'}
      ]
    },
    5: {
      title:'Un fine settimana in montagna', setting:'Organizzare un’escursione sulle Dolomiti',
      dialogue:[
        {speaker:'Elena',original:'Ti va di fare un’escursione sulle Dolomiti questo fine settimana?',fr:'Ça te dit de faire une randonnée dans les Dolomites ce week-end ?'},
        {speaker:'Paolo',original:'Volentieri! Quanto è difficile il percorso?',fr:'Avec plaisir ! Le parcours est-il difficile ?'},
        {speaker:'Elena',original:'Non è troppo impegnativo, ma ci sono alcuni tratti in salita.',fr:'Il n’est pas trop exigeant, mais il y a quelques portions en montée.'},
        {speaker:'Paolo',original:'Quanto tempo ci metteremo ad arrivare al rifugio?',fr:'Combien de temps mettrons-nous pour arriver au refuge ?'},
        {speaker:'Elena',original:'Circa tre ore, se camminiamo a passo tranquillo.',fr:'Environ trois heures, si nous marchons à un rythme tranquille.'},
        {speaker:'Paolo',original:'Allora dobbiamo partire presto, prima che faccia troppo caldo.',fr:'Alors nous devons partir tôt, avant qu’il ne fasse trop chaud.'},
        {speaker:'Elena',original:'Giusto. Porterò acqua, frutta e qualcosa da mangiare.',fr:'Exact. J’emporterai de l’eau, des fruits et quelque chose à manger.'},
        {speaker:'Paolo',original:'Io porto una giacca leggera, perché in montagna il tempo può cambiare rapidamente.',fr:'J’emporte une veste légère, car en montagne le temps peut changer rapidement.'},
        {speaker:'Elena',original:'Controlliamo anche le previsioni prima di uscire.',fr:'Vérifions aussi les prévisions avant de partir.'},
        {speaker:'Paolo',original:'Perfetto. Ci vediamo sabato mattina alle sette!',fr:'Parfait. On se voit samedi matin à sept heures !'}
      ],
      grammar:[
        {title:'Proposer une activité avec ti va di',example:'Ti va di fare un’escursione?',explanation:'Ti va di… signifie « ça te dit de… ? ». Il est suivi de di + infinitif.'},
        {title:'Exprimer une durée avec ci metterci',example:'Quanto tempo ci metteremo?',explanation:'Metterci signifie mettre du temps pour faire quelque chose. Ci metteremo est le futur à la première personne du pluriel.'},
        {title:'Exprimer une condition avec se',example:'Se camminiamo a passo tranquillo.',explanation:'Se introduit une condition réelle. Le présent suffit pour parler d’une situation future probable.'},
        {title:'Exprimer une action antérieure avec prima che + subjonctif',example:'Prima che faccia troppo caldo.',explanation:'Prima che est suivi du subjonctif lorsque l’action est envisagée comme future ou non réalisée.'},
        {title:'Exprimer une cause avec perché',example:'Perché in montagna il tempo può cambiare.',explanation:'Perché signifie parce que et introduit une explication.'}
      ],
      vocabulary:[
        {term:'l’escursione',meaning:'la randonnée',kind:'Nom féminin'},
        {term:'il percorso',meaning:'le parcours',kind:'Nom masculin'},
        {term:'impegnativo',meaning:'exigeant',kind:'Adjectif'},
        {term:'in salita',meaning:'en montée',kind:'Expression'},
        {term:'il rifugio',meaning:'le refuge',kind:'Nom masculin'},
        {term:'a passo tranquillo',meaning:'à un rythme tranquille',kind:'Expression'},
        {term:'la giacca',meaning:'la veste',kind:'Nom féminin'},
        {term:'leggero',meaning:'léger',kind:'Adjectif'},
        {term:'le previsioni',meaning:'les prévisions',kind:'Nom féminin pluriel'},
        {term:'cambiare',meaning:'changer',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « ça te dit de… ? » ?',options:['ti va di','ci metteremo','prima che'],accepted:['ti va di'],explanation:'Ti va di est une invitation familière.'},
        {type:'text',question:'Complétez : « la randonnée »',prompt:'l’___',accepted:['escursione'],solution:'escursione',explanation:'Escursione signifie randonnée ou excursion.'},
        {type:'text',question:'Traduisez : « le refuge »',prompt:'il ___',accepted:['rifugio'],solution:'rifugio',explanation:'Rifugio signifie refuge.'},
        {type:'choice',question:'Quel mode suit prima che dans une action future ?',options:['Subjonctif','Indicatif','Infinitif'],accepted:['Subjonctif'],explanation:'Prima che appelle le subjonctif.'}
      ]
    }
  }
};
