export const greekA1Lessons = {
  A1: {
    1: {
      title:'Γνωριζόμαστε', setting:'Faire connaissance dans un café à Athènes',
      dialogue:[
        {speaker:'Ελένη',original:'Γεια σου! Πώς σε λένε;',latin:'Ya sou! Pós se léne?',fr:'Salut ! Comment t’appelles-tu ?'},
        {speaker:'Πέτρος',original:'Με λένε Πέτρο. Εσένα;',latin:'Me léne Pétro. Eséna?',fr:'Je m’appelle Petros. Et toi ?'},
        {speaker:'Ελένη',original:'Εμένα με λένε Ελένη.',latin:'Eména me léne Eléni.',fr:'Moi, je m’appelle Eleni.'},
        {speaker:'Πέτρος',original:'Χάρηκα πολύ, Ελένη.',latin:'Chárika polý, Eléni.',fr:'Enchanté, Eleni.'},
        {speaker:'Ελένη',original:'Κι εγώ. Από πού είσαι;',latin:'Ki egó. Apó poú eísai?',fr:'Moi aussi. D’où viens-tu ?'},
        {speaker:'Πέτρος',original:'Είμαι από τη Θεσσαλονίκη, αλλά τώρα μένω στην Αθήνα.',latin:'Eímai apó ti Thessaloníki, allá tóra méno stin Athína.',fr:'Je viens de Thessalonique, mais maintenant j’habite à Athènes.'},
        {speaker:'Ελένη',original:'Μιλάς αγγλικά;',latin:'Milás angliká?',fr:'Parles-tu anglais ?'},
        {speaker:'Πέτρος',original:'Ναι, αλλά μαθαίνω και γαλλικά.',latin:'Ne, allá mathaíno kai galliká.',fr:'Oui, mais j’apprends aussi le français.'},
        {speaker:'Ελένη',original:'Πολύ ωραία! Εγώ μαθαίνω ισπανικά.',latin:'Polý oraía! Egó mathaíno ispaniká.',fr:'Très bien ! Moi, j’apprends l’espagnol.'},
        {speaker:'Πέτρος',original:'Τέλεια. Να πιούμε έναν καφέ μαζί;',latin:'Téleia. Na pioúme énan kafé mazí?',fr:'Parfait. Et si nous prenions un café ensemble ?'}
      ],
      grammar:[
        {title:'Saluer de manière familière avec γεια σου',example:'Γεια σου!',explanation:'Γεια σου est une salutation familière adressée à une personne. Au pluriel ou dans un contexte poli, on dit γεια σας.'},
        {title:'Demander le prénom avec πώς σε λένε',example:'Πώς σε λένε;',explanation:'L’expression signifie littéralement « comment t’appellent-ils ? ». Pour le vouvoiement, on dit πώς σας λένε.'},
        {title:'Se présenter avec με λένε',example:'Με λένε Πέτρο.',explanation:'Με λένε signifie « on m’appelle ». Le prénom suit directement.'},
        {title:'Dire son origine avec είμαι από',example:'Είμαι από τη Θεσσαλονίκη.',explanation:'Είμαι από signifie « je suis originaire de ». La préposition από est suivie du nom de lieu.'},
        {title:'Exprimer une proposition avec να + subjonctif',example:'Να πιούμε έναν καφέ;',explanation:'Να + verbe peut servir à proposer une action commune : « et si nous prenions… ? ».'}
      ],
      vocabulary:[
        {term:'γεια σου',latin:'ya sou',meaning:'salut',kind:'Expression familière'},
        {term:'πώς',latin:'pós',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'με λένε',latin:'me léne',meaning:'je m’appelle',kind:'Expression'},
        {term:'χάρηκα',latin:'chárika',meaning:'enchanté',kind:'Expression'},
        {term:'από',latin:'apó',meaning:'de, depuis',kind:'Préposition'},
        {term:'μένω',latin:'méno',meaning:'habiter, rester',kind:'Verbe'},
        {term:'μιλάω',latin:'miláo',meaning:'parler',kind:'Verbe'},
        {term:'μαθαίνω',latin:'mathaíno',meaning:'apprendre',kind:'Verbe'},
        {term:'μαζί',latin:'mazí',meaning:'ensemble',kind:'Adverbe'},
        {term:'καφές',latin:'kafés',meaning:'le café',kind:'Nom masculin'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « d’où viens-tu ? » ?',options:['Από πού είσαι;','Πώς σε λένε;','Τι κάνεις;'],accepted:['Από πού είσαι;'],explanation:'Από πού είσαι demande l’origine.'},
        {type:'text',question:'Complète : « Je m’appelle Petros. »',prompt:'Με ___ Πέτρο.',accepted:['λένε'],solution:'λένε',explanation:'Με λένε signifie je m’appelle.'},
        {type:'text',question:'Traduis : « ensemble »',prompt:'___',accepted:['μαζί'],solution:'μαζί',explanation:'Μαζί signifie ensemble.'},
        {type:'choice',question:'Quelle formule est familière pour dire « salut » à une personne ?',options:['γεια σου','γεια σας','καληνύχτα'],accepted:['γεια σου'],explanation:'Γεια σου s’adresse à une personne que l’on tutoie.'}
      ]
    },
    2: {
      title:'Στο ξενοδοχείο', setting:'Arriver à la réception d’un hôtel',
      dialogue:[
        {speaker:'Υπάλληλος',original:'Καλησπέρα σας. Έχετε κράτηση;',latin:'Kalispéra sas. Échete krátisi?',fr:'Bonsoir. Avez-vous une réservation ?'},
        {speaker:'Επισκέπτης',original:'Ναι, έχω κράτηση για δύο νύχτες.',latin:'Ne, écho krátisi gia dýo nýchtes.',fr:'Oui, j’ai réservé pour deux nuits.'},
        {speaker:'Υπάλληλος',original:'Πώς σας λένε;',latin:'Pós sas léne?',fr:'Quel est votre nom ?'},
        {speaker:'Επισκέπτης',original:'Με λένε Μαρτέν.',latin:'Me léne Martén.',fr:'Je m’appelle Martin.'},
        {speaker:'Υπάλληλος',original:'Μάλιστα. Το δωμάτιό σας είναι στον δεύτερο όροφο.',latin:'M ál ista. To domátió sas eínai ston déftero órofo.',fr:'Très bien. Votre chambre est au deuxième étage.'},
        {speaker:'Επισκέπτης',original:'Το πρωινό είναι μέσα στην τιμή;',latin:'To proinó eínai mésa stin timí?',fr:'Le petit-déjeuner est-il compris dans le prix ?'},
        {speaker:'Υπάλληλος',original:'Ναι, σερβίρεται από τις επτά μέχρι τις δέκα.',latin:'Ne, servírete apó tis eftá méchri tis déka.',fr:'Oui, il est servi de sept heures à dix heures.'},
        {speaker:'Επισκέπτης',original:'Ωραία. Πού είναι το ασανσέρ;',latin:'Oraía. Poú eínai to asansér?',fr:'Parfait. Où est l’ascenseur ?'},
        {speaker:'Υπάλληλος',original:'Είναι δεξιά, δίπλα στη σκάλα.',latin:'Eínai dexiá, dípla sti skála.',fr:'Il est à droite, à côté de l’escalier.'},
        {speaker:'Επισκέπτης',original:'Ευχαριστώ πολύ. Καλό βράδυ!',latin:'Efcharistó polý. Kaló vrády!',fr:'Merci beaucoup. Bonne soirée !'}
      ],
      grammar:[
        {title:'Vouvoiement avec σας',example:'Έχετε κράτηση;',explanation:'Σας est le pronom de politesse ou le pluriel. Il correspond à « vous ».'},
        {title:'Exprimer la possession avec έχω',example:'Έχω κράτηση.',explanation:'Έχω signifie « j’ai ». Il se conjugue : έχω, έχεις, έχει, έχουμε…'},
        {title:'Indiquer une localisation avec σε + accusatif',example:'Στον δεύτερο όροφο.',explanation:'Σε indique une position ou une destination. Devant l’article τον, il se contracte en στον.'},
        {title:'Demander si quelque chose est compris avec μέσα στην τιμή',example:'Είναι μέσα στην τιμή;',explanation:'Μέσα στην τιμή signifie « inclus dans le prix ». Η τιμή est un nom féminin.'},
        {title:'Indiquer une limite avec από… μέχρι…',example:'Από τις επτά μέχρι τις δέκα.',explanation:'Από… μέχρι… signifie « de… à / jusqu’à… » pour indiquer un intervalle.'}
      ],
      vocabulary:[
        {term:'το ξενοδοχείο',latin:'to xenodocheío',meaning:'l’hôtel',kind:'Nom neutre'},
        {term:'η κράτηση',latin:'i krátisi',meaning:'la réservation',kind:'Nom féminin'},
        {term:'η νύχτα',latin:'i nýchta',meaning:'la nuit',kind:'Nom féminin'},
        {term:'το δωμάτιο',latin:'to domátio',meaning:'la chambre',kind:'Nom neutre'},
        {term:'ο όροφος',latin:'o órofos',meaning:'l’étage',kind:'Nom masculin'},
        {term:'το πρωινό',latin:'to proinó',meaning:'le petit-déjeuner',kind:'Nom neutre'},
        {term:'η τιμή',latin:'i timí',meaning:'le prix',kind:'Nom féminin'},
        {term:'το ασανσέρ',latin:'to asansér',meaning:'l’ascenseur',kind:'Nom neutre'},
        {term:'δεξιά',latin:'dexiá',meaning:'à droite',kind:'Adverbe'},
        {term:'η σκάλα',latin:'i skála',meaning:'l’escalier',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie η κράτηση ?',options:['La réservation','La chambre','La nuit'],accepted:['La réservation'],explanation:'Η κράτηση signifie la réservation.'},
        {type:'text',question:'Complète : « J’ai une réservation. »',prompt:'___ κράτηση.',accepted:['Έχω'],solution:'Έχω',explanation:'Έχω signifie j’ai.'},
        {type:'text',question:'Traduis : « à droite »',prompt:'___',accepted:['δεξιά'],solution:'δεξιά',explanation:'Δεξιά signifie à droite.'},
        {type:'choice',question:'Quelle structure indique un intervalle ?',options:['από… μέχρι…','δίπλα σε','μέσα σε'],accepted:['από… μέχρι…'],explanation:'Από… μέχρι… signifie de… jusqu’à…'}
      ]
    },
    3: {
      title:'Στο εστιατόριο', setting:'Commander au restaurant',
      dialogue:[
        {speaker:'Σερβιτόρος',original:'Καλησπέρα σας. Έχετε διαλέξει;',latin:'Kalispéra sas. Échete dialéxei?',fr:'Bonsoir. Avez-vous choisi ?'},
        {speaker:'Πελάτισσα',original:'Ναι, θα ήθελα μια ελληνική σαλάτα και ψάρι.',latin:'Ne, tha íthela mia ellinikí saláta kai psári.',fr:'Oui, je voudrais une salade grecque et du poisson.'},
        {speaker:'Σερβιτόρος',original:'Τι ψάρι προτιμάτε;',latin:'Ti psári protimáte?',fr:'Quel poisson préférez-vous ?'},
        {speaker:'Πελάτισσα',original:'Τσιπούρα, αν έχετε.',latin:'Tsipoúra, an échete.',fr:'De la dorade, si vous en avez.'},
        {speaker:'Σερβιτόρος',original:'Βεβαίως. Θέλετε κάτι να πιείτε;',latin:'Vevaíos. Thélete káti na píeite?',fr:'Bien sûr. Voulez-vous quelque chose à boire ?'},
        {speaker:'Πελάτισσα',original:'Ένα μπουκάλι νερό, παρακαλώ.',latin:'Éna bouk áli neró, parakaló.',fr:'Une bouteille d’eau, s’il vous plaît.'},
        {speaker:'Σερβιτόρος',original:'Με ή χωρίς ανθρακικό;',latin:'Me í chorís anthrakikó?',fr:'Avec ou sans gaz ?'},
        {speaker:'Πελάτισσα',original:'Χωρίς, ευχαριστώ.',latin:'Chorís, efcharistó.',fr:'Sans, merci.'},
        {speaker:'Σερβιτόρος',original:'Θα φέρω πρώτα τη σαλάτα και μετά το ψάρι.',latin:'Tha féro próta ti saláta kai metá to psári.',fr:'J’apporterai d’abord la salade, puis le poisson.'},
        {speaker:'Πελάτισσα',original:'Τέλεια. Ευχαριστώ πολύ.',latin:'Téleia. Efcharistó polý.',fr:'Parfait. Merci beaucoup.'}
      ],
      grammar:[
        {title:'Commander poliment avec θα ήθελα',example:'Θα ήθελα μια ελληνική σαλάτα.',explanation:'Θα ήθελα signifie « je voudrais ». C’est une forme polie pour commander.'},
        {title:'Exprimer une condition avec αν',example:'Αν έχετε.',explanation:'Αν signifie « si ». Il introduit une condition simple.'},
        {title:'Proposer quelque chose avec θέλετε',example:'Θέλετε κάτι να πιείτε;',explanation:'Θέλετε est la forme polie ou plurielle de θέλω. Να + verbe exprime ici l’action souhaitée.'},
        {title:'Opposer deux choix avec με ή χωρίς',example:'Με ή χωρίς ανθρακικό;',explanation:'Με signifie avec et χωρίς sans. Ή signifie ou.'},
        {title:'Ordonner des actions avec πρώτα… μετά…',example:'Πρώτα τη σαλάτα και μετά το ψάρι.',explanation:'Πρώτα signifie d’abord et μετά ensuite. Ces adverbes organisent une séquence.'}
      ],
      vocabulary:[
        {term:'το εστιατόριο',latin:'to estiatório',meaning:'le restaurant',kind:'Nom neutre'},
        {term:'διαλέγω',latin:'dialégo',meaning:'choisir',kind:'Verbe'},
        {term:'η σαλάτα',latin:'i saláta',meaning:'la salade',kind:'Nom féminin'},
        {term:'το ψάρι',latin:'to psári',meaning:'le poisson',kind:'Nom neutre'},
        {term:'η τσιπούρα',latin:'i tsipoúra',meaning:'la dorade',kind:'Nom féminin'},
        {term:'προτιμώ',latin:'protimó',meaning:'préférer',kind:'Verbe'},
        {term:'το μπουκάλι',latin:'to bouk áli',meaning:'la bouteille',kind:'Nom neutre'},
        {term:'το νερό',latin:'to neró',meaning:'l’eau',kind:'Nom neutre'},
        {term:'χωρίς',latin:'chorís',meaning:'sans',kind:'Préposition'},
        {term:'ανθρακικό',latin:'anthrakikó',meaning:'gazeux',kind:'Adjectif / nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « je voudrais » ?',options:['θα ήθελα','έχω','προτιμώ'],accepted:['θα ήθελα'],explanation:'Θα ήθελα est une formule polie.'},
        {type:'text',question:'Complète : « sans »',prompt:'___',accepted:['χωρίς'],solution:'χωρίς',explanation:'Χωρίς signifie sans.'},
        {type:'text',question:'Traduis : « choisir »',prompt:'___',accepted:['διαλέγω'],solution:'διαλέγω',explanation:'Διαλέγω signifie choisir.'},
        {type:'choice',question:'Que signifie πρώτα ?',options:['D’abord','Ensuite','Jamais'],accepted:['D’abord'],explanation:'Πρώτα signifie d’abord.'}
      ]
    },
    4: {
      title:'Ψώνια στην αγορά', setting:'Acheter des fruits et légumes',
      dialogue:[
        {speaker:'Πωλητής',original:'Καλημέρα! Τι θα θέλατε;',latin:'Kaliméra! Ti tha thélate?',fr:'Bonjour ! Que désirez-vous ?'},
        {speaker:'Αγοράστρια',original:'Θα ήθελα ένα κιλό ντομάτες και μισό κιλό πατάτες.',latin:'Tha íthela éna kílo domátes kai misó kílo patátes.',fr:'Je voudrais un kilo de tomates et un demi-kilo de pommes de terre.'},
        {speaker:'Πωλητής',original:'Βεβαίως. Θέλετε και αγγούρια;',latin:'Vevaíos. Thélete kai ang oúria?',fr:'Bien sûr. Voulez-vous aussi des concombres ?'},
        {speaker:'Αγοράστρια',original:'Ναι, δύο μεγάλα, παρακαλώ.',latin:'Ne, dýo megála, parakaló.',fr:'Oui, deux grands, s’il vous plaît.'},
        {speaker:'Πωλητής',original:'Κάτι άλλο;',latin:'Káti állo?',fr:'Autre chose ?'},
        {speaker:'Αγοράστρια',original:'Έχετε φρέσκα ροδάκινα;',latin:'Échete fréska rodákina?',fr:'Avez-vous des pêches fraîches ?'},
        {speaker:'Πωλητής',original:'Ναι, είναι πολύ γλυκά σήμερα.',latin:'Ne, eínai polý glyká símera.',fr:'Oui, elles sont très sucrées aujourd’hui.'},
        {speaker:'Αγοράστρια',original:'Ωραία, βάλτε μου τέσσερα.',latin:'Oraía, válte mou té ssera.',fr:'Parfait, mettez-m’en quatre.'},
        {speaker:'Πωλητής',original:'Όλα μαζί κάνουν έξι ευρώ.',latin:'Óla mazí kánoun éxi evró.',fr:'Le tout fait six euros.'},
        {speaker:'Αγοράστρια',original:'Ορίστε. Ευχαριστώ, καλή σας μέρα!',latin:'Oríste. Efcharistó, kalí sas méra!',fr:'Voilà. Merci, bonne journée !'}
      ],
      grammar:[
        {title:'Exprimer une quantité avec ένα κιλό / μισό κιλό',example:'Ένα κιλό ντομάτες.',explanation:'Les expressions de mesure sont suivies du nom du produit. Μισό κιλό signifie un demi-kilo.'},
        {title:'Accorder l’adjectif avec le nom',example:'Δύο μεγάλα αγγούρια.',explanation:'Μεγάλα est au neutre pluriel pour s’accorder avec αγγούρια.'},
        {title:'Demander une disponibilité avec έχετε',example:'Έχετε φρέσκα ροδάκινα;',explanation:'Έχετε est la deuxième personne du pluriel ou la forme de politesse de έχω.'},
        {title:'Demander de mettre avec βάλτε μου',example:'Βάλτε μου τέσσερα.',explanation:'Βάλτε est l’impératif poli de βάζω. Μου signifie « pour moi ».'},
        {title:'Exprimer un prix avec κάνουν',example:'Όλα μαζί κάνουν έξι ευρώ.',explanation:'Κάνουν signifie « coûtent » à la troisième personne du pluriel. Όλα μαζί signifie le tout ensemble.'}
      ],
      vocabulary:[
        {term:'η αγορά',latin:'i agorá',meaning:'le marché',kind:'Nom féminin'},
        {term:'η ντομάτα',latin:'i domáta',meaning:'la tomate',kind:'Nom féminin'},
        {term:'η πατάτα',latin:'i patáta',meaning:'la pomme de terre',kind:'Nom féminin'},
        {term:'το αγγούρι',latin:'to ang oúri',meaning:'le concombre',kind:'Nom neutre'},
        {term:'μεγάλος',latin:'meg álos',meaning:'grand',kind:'Adjectif'},
        {term:'φρέσκος',latin:'fréskos',meaning:'frais',kind:'Adjectif'},
        {term:'το ροδάκινο',latin:'to rodákino',meaning:'la pêche',kind:'Nom neutre'},
        {term:'γλυκός',latin:'glykós',meaning:'sucré',kind:'Adjectif'},
        {term:'βάζω',latin:'vázo',meaning:'mettre',kind:'Verbe'},
        {term:'όλα μαζί',latin:'óla mazí',meaning:'le tout ensemble',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie μισό κιλό ?',options:['Un demi-kilo','Un kilo entier','Deux kilos'],accepted:['Un demi-kilo'],explanation:'Μισό signifie la moitié.'},
        {type:'text',question:'Complète : « la tomate »',prompt:'η ___',accepted:['ντομάτα'],solution:'ντομάτα',explanation:'Η ντομάτα signifie la tomate.'},
        {type:'text',question:'Traduis : « frais »',prompt:'___',accepted:['φρέσκος'],solution:'φρέσκος',explanation:'Φρέσκος signifie frais.'},
        {type:'choice',question:'Que signifie βάλτε μου ?',options:['Mettez-moi','Donnez-moi','Montrez-moi'],accepted:['Mettez-moi'],explanation:'Βάλτε est l’impératif poli de βάζω.'}
      ]
    },
    5: {
      title:'Τι κάνεις στον ελεύθερο χρόνο;', setting:'Parler de ses loisirs',
      dialogue:[
        {speaker:'Μαρία',original:'Τι σου αρέσει να κάνεις στον ελεύθερο χρόνο σου;',latin:'Ti sou arései na káneis ston eléfthero chr óno sou?',fr:'Qu’aimes-tu faire pendant ton temps libre ?'},
        {speaker:'Νίκος',original:'Μου αρέσει να περπατάω και να βλέπω ταινίες.',latin:'Mou arései na perpatáo kai na vlépo tainíes.',fr:'J’aime marcher et regarder des films.'},
        {speaker:'Μαρία',original:'Αθλείσαι καθόλου;',latin:'Athleísai kathólou?',fr:'Fais-tu un peu de sport ?'},
        {speaker:'Νίκος',original:'Ναι, παίζω ποδόσφαιρο δύο φορές την εβδομάδα.',latin:'Ne, paízo podósfairo dýo forés tin evdomáda.',fr:'Oui, je joue au football deux fois par semaine.'},
        {speaker:'Μαρία',original:'Εγώ προτιμώ το κολύμπι, ειδικά το καλοκαίρι.',latin:'Egó protimó to kolýmpi, eidiká to kalokaíri.',fr:'Moi, je préfère la natation, surtout en été.'},
        {speaker:'Νίκος',original:'Πηγαίνεις συχνά στη θάλασσα;',latin:'Pigaíneis sychná sti thálassa?',fr:'Vas-tu souvent à la mer ?'},
        {speaker:'Μαρία',original:'Κάθε Σαββατοκύριακο, όταν ο καιρός είναι καλός.',latin:'Káthe Savvatokýriako, ótan o kairós eínai kalós.',fr:'Chaque week-end, quand il fait beau.'},
        {speaker:'Νίκος',original:'Θέλεις να πάμε μαζί την Κυριακή;',latin:'Théleis na páme mazí tin Kyriakí?',fr:'Veux-tu que nous y allions ensemble dimanche ?'},
        {speaker:'Μαρία',original:'Με χαρά! Τι ώρα να συναντηθούμε;',latin:'Me chará! Ti óra na synantithoúme?',fr:'Avec plaisir ! À quelle heure nous retrouvons-nous ?'},
        {speaker:'Νίκος',original:'Στις δέκα το πρωί, μπροστά στο σταθμό.',latin:'Stis déka to proí, brostá sto stathmó.',fr:'À dix heures du matin, devant la gare.'}
      ],
      grammar:[
        {title:'Exprimer ses goûts avec μου αρέσει να',example:'Μου αρέσει να περπατάω.',explanation:'Μου αρέσει signifie « cela me plaît ». Να + verbe exprime l’activité appréciée.'},
        {title:'Exprimer une activité sportive avec αθλούμαι',example:'Αθλείσαι καθόλου;',explanation:'Αθλούμαι signifie faire du sport. La forme αθλείσαι s’adresse à « tu ».'},
        {title:'Exprimer une fréquence avec δύο φορές την εβδομάδα',example:'Δύο φορές την εβδομάδα.',explanation:'Φορά signifie fois. Την εβδομάδα indique la période de référence.'},
        {title:'Exprimer une habitude avec κάθε',example:'Κάθε Σαββατοκύριακο.',explanation:'Κάθε signifie chaque et est suivi du nom au singulier.'},
        {title:'Proposer une activité avec θέλεις να',example:'Θέλεις να πάμε μαζί;',explanation:'Θέλεις να + subjonctif sert à proposer une activité à quelqu’un.'}
      ],
      vocabulary:[
        {term:'ο ελεύθερος χρόνος',latin:'o eléftheros chrónos',meaning:'le temps libre',kind:'Expression'},
        {term:'περπατάω',latin:'perpatáo',meaning:'marcher',kind:'Verbe'},
        {term:'η ταινία',latin:'i tainía',meaning:'le film',kind:'Nom féminin'},
        {term:'αθλούμαι',latin:'athloúmai',meaning:'faire du sport',kind:'Verbe'},
        {term:'το ποδόσφαιρο',latin:'to podósfairo',meaning:'le football',kind:'Nom neutre'},
        {term:'το κολύμπι',latin:'to kolýmpi',meaning:'la natation',kind:'Nom neutre'},
        {term:'η θάλασσα',latin:'i thálassa',meaning:'la mer',kind:'Nom féminin'},
        {term:'ο καιρός',latin:'o kairós',meaning:'le temps, la météo',kind:'Nom masculin'},
        {term:'με χαρά',latin:'me chará',meaning:'avec plaisir',kind:'Expression'},
        {term:'συναντιέμαι',latin:'synantiémai',meaning:'se rencontrer',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « j’aime faire… » ?',options:['μου αρέσει να','θέλω από','έχω κάνει'],accepted:['μου αρέσει να'],explanation:'Μου αρέσει να introduit une activité appréciée.'},
        {type:'text',question:'Complète : « la mer »',prompt:'η ___',accepted:['θάλασσα'],solution:'θάλασσα',explanation:'Η θάλασσα signifie la mer.'},
        {type:'text',question:'Traduis : « avec plaisir »',prompt:'___',accepted:['με χαρά'],solution:'με χαρά',explanation:'Με χαρά signifie avec plaisir.'},
        {type:'choice',question:'Que signifie κάθε ?',options:['Chaque','Jamais','Parfois'],accepted:['Chaque'],explanation:'Κάθε signifie chaque.'}
      ]
    }
  }
};
