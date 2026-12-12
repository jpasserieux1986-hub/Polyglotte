export const greekLessons = {
  A2: {
    1: {
      title: 'Κλείνοντας ένα δωμάτιο', setting: 'Στη ρεσεψιόν ενός μικρού ξενοδοχείου',
      dialogue: [
        {speaker:'Πελάτισσα',original:'Καλησπέρα σας. Έχω κάνει κράτηση για δύο νύχτες.',latin:'Kalispéra sas. Écho káni krátisi gia dýo nýchtes.',fr:'Bonsoir. J’ai réservé pour deux nuits.'},
        {speaker:'Υπάλληλος',original:'Βεβαίως. Σε ποιο όνομα είναι η κράτηση;',latin:'Vevaíos. Se poio ónoma eínai i krátisi?',fr:'Bien sûr. Au nom de qui est la réservation ?'},
        {speaker:'Πελάτισσα',original:'Στο όνομα Παπαδοπούλου. Ένα δίκλινο δωμάτιο.',latin:'Sto ónoma Papadopoúlou. Éna dík lino domátio.',fr:'Au nom de Papadopoulou. Une chambre double.'},
        {speaker:'Υπάλληλος',original:'Μάλιστα. Θα μείνετε από σήμερα μέχρι την Παρασκευή;',latin:'M ál ista. Tha meínete apó símera méchri tin Paraskeví?',fr:'Très bien. Vous resterez d’aujourd’hui jusqu’à vendredi ?'},
        {speaker:'Πελάτισσα',original:'Ναι, σωστά. Το πρωινό περιλαμβάνεται στην τιμή;',latin:'Ne, sostá. To proinó perilamv á netai stin timí?',fr:'Oui, c’est exact. Le petit-déjeuner est-il compris dans le prix ?'},
        {speaker:'Υπάλληλος',original:'Ναι, σερβίρεται από τις επτά μέχρι τις δέκα.',latin:'Ne, servírete apó tis eftá méchri tis déka.',fr:'Oui, il est servi de sept heures à dix heures.'},
        {speaker:'Πελάτισσα',original:'Ωραία. Μπορώ να έχω ένα δωμάτιο με μπαλκόνι;',latin:'Oraía. Boró na écho éna domátio me balkóni?',fr:'Parfait. Puis-je avoir une chambre avec balcon ?'},
        {speaker:'Υπάλληλος',original:'Θα κοιτάξω αν υπάρχει κάποιο διαθέσιμο.',latin:'Tha koitáxo an yp ár chei kápoio diathésimo.',fr:'Je vais vérifier s’il y en a une de disponible.'},
        {speaker:'Πελάτισσα',original:'Ευχαριστώ. Επίσης, υπάρχει χώρος για να αφήσω τις βαλίτσες μου;',latin:'Efcharistó. Epísis, yp ár chei chóros gia na afíso tis valítses mou?',fr:'Merci. Y a-t-il aussi un endroit où laisser mes valises ?'},
        {speaker:'Υπάλληλος',original:'Φυσικά. Μπορείτε να τις αφήσετε εδώ μέχρι να ετοιμαστεί το δωμάτιο.',latin:'Fysiká. Boríte na tis afísete edó méchri na etoimasteí to domátio.',fr:'Bien sûr. Vous pouvez les laisser ici jusqu’à ce que la chambre soit prête.'}
      ],
      grammar: [
        {title:'Le parfait pour une réservation déjà effectuée',example:'Έχω κάνει κράτηση.',explanation:'Έχω + participe passé exprime une action accomplie dont le résultat est valable maintenant : la réservation existe.'},
        {title:'Demander une information avec σε ποιο…',example:'Σε ποιο όνομα είναι;',explanation:'Σε ποιο + nom permet de demander « à quel… ». Ποιο s’accorde avec le nom neutre όνομα.'},
        {title:'Exprimer une durée avec από… μέχρι…',example:'Από σήμερα μέχρι την Παρασκευή.',explanation:'Από marque le point de départ et μέχρι la limite : « de… jusqu’à… ».'},
        {title:'Demander la permission avec μπορώ να',example:'Μπορώ να έχω ένα δωμάτιο;',explanation:'Μπορώ est suivi de να et d’un verbe au subjonctif. Cette tournure sert à demander poliment.'},
        {title:'Exprimer le but avec για να',example:'Χώρος για να αφήσω τις βαλίτσες.',explanation:'Για να signifie « afin de / pour ». Le verbe qui suit est au subjonctif.'}
      ],
      vocabulary: [
        {term:'η κράτηση',latin:'i krátisi',meaning:'la réservation',kind:'Nom féminin'},
        {term:'το δίκλινο δωμάτιο',latin:'to dík lino domátio',meaning:'la chambre double',kind:'Nom neutre'},
        {term:'η τιμή',latin:'i timí',meaning:'le prix',kind:'Nom féminin'},
        {term:'περιλαμβάνω',latin:'perilamváno',meaning:'comprendre, inclure',kind:'Verbe'},
        {term:'το πρωινό',latin:'to proinó',meaning:'le petit-déjeuner',kind:'Nom neutre'},
        {term:'το μπαλκόνι',latin:'to balkóni',meaning:'le balcon',kind:'Nom neutre'},
        {term:'διαθέσιμος',latin:'diathésimos',meaning:'disponible',kind:'Adjectif'},
        {term:'η βαλίτσα',latin:'i valítsa',meaning:'la valise',kind:'Nom féminin'},
        {term:'αφήνω',latin:'afíno',meaning:'laisser',kind:'Verbe'},
        {term:'ετοιμάζομαι',latin:'etoimázomai',meaning:'être prêt, se préparer',kind:'Verbe pronominal'}
      ],
      exercises: [
        {type:'choice',question:'Comment dit-on « la réservation » ?',options:['η κράτηση','η τιμή','η βαλίτσα'],accepted:['η κράτηση'],explanation:'Η κράτηση signifie « la réservation ». '},
        {type:'text',question:'Complétez : « J’ai fait une réservation. »',prompt:'Έχω ___ κράτηση.',accepted:['κάνει'],solution:'κάνει',explanation:'Le parfait se forme avec έχω et le participe κάνει.'},
        {type:'text',question:'Traduisez : « jusqu’à vendredi »',prompt:'μέχρι την ___',accepted:['Παρασκευή'],solution:'Παρασκευή',explanation:'Η Παρασκευή signifie vendredi.'},
        {type:'choice',question:'Quelle structure sert à demander poliment la permission ?',options:['από… μέχρι…','μπορώ να…','πριν από…'],accepted:['μπορώ να…'],explanation:'Μπορώ να… signifie « puis-je… ».'}
      ]
    },
    2: {
      title: 'Στην αγορά', setting: 'Au marché de quartier à Thessalonique',
      dialogue: [
        {speaker:'Πωλήτρια',original:'Καλημέρα! Τι θα θέλατε σήμερα;',latin:'Kaliméra! Ti tha thélate símera?',fr:'Bonjour ! Que désirez-vous aujourd’hui ?'},
        {speaker:'Πελάτης',original:'Θα ήθελα ένα κιλό ντομάτες και μισό κιλό πατάτες.',latin:'Tha íthela éna kílo domátes kai misó kílo patátes.',fr:'Je voudrais un kilo de tomates et un demi-kilo de pommes de terre.'},
        {speaker:'Πωλήτρια',original:'Βεβαίως. Θέλετε και κάτι άλλο;',latin:'Vevaíos. Thélete kai káti állo?',fr:'Bien sûr. Voulez-vous autre chose ?'},
        {speaker:'Πελάτης',original:'Ναι, έχετε φρέσκα ροδάκινα;',latin:'Ne, échete fréska rodákina?',fr:'Oui, avez-vous des pêches fraîches ?'},
        {speaker:'Πωλήτρια',original:'Έχουμε, αλλά είναι λίγο πιο ακριβά σήμερα.',latin:'Échoume, allá eínai lígo pio akrivá símera.',fr:'Nous en avons, mais elles sont un peu plus chères aujourd’hui.'},
        {speaker:'Πελάτης',original:'Πόσο κάνουν όλα μαζί;',latin:'Póso kánoun óla mazí?',fr:'Combien coûtent le tout ?'},
        {speaker:'Πωλήτρια',original:'Οκτώ ευρώ και πενήντα λεπτά.',latin:'Októ evró kai penínta leptá.',fr:'Huit euros et cinquante centimes.'},
        {speaker:'Πελάτης',original:'Αν πάρω δύο κιλά, μπορείτε να μου κάνετε καλύτερη τιμή;',latin:'An páro dýo kilá, boríte na mou kánete kalýteri timí?',fr:'Si j’en prends deux kilos, pouvez-vous me faire un meilleur prix ?'},
        {speaker:'Πωλήτρια',original:'Εντάξει, θα σας κάνω έκπτωση ένα ευρώ.',latin:'Entáxei, tha sas káno ékptosi éna evró.',fr:'D’accord, je vous ferai une remise d’un euro.'},
        {speaker:'Πελάτης',original:'Τέλεια, ευχαριστώ. Να πληρώσω με κάρτα;',latin:'Téleia, efcharistó. Na pliróso me kárta?',fr:'Parfait, merci. Puis-je payer par carte ?'}
      ],
      grammar: [
        {title:'Le conditionnel de politesse avec θα ήθελα',example:'Θα ήθελα ένα κιλό.',explanation:'Θα ήθελα signifie « je voudrais ». Cette forme est plus douce et plus polie que θέλω.'},
        {title:'Les quantités avec κιλό et μισό',example:'Ένα κιλό ντομάτες · μισό κιλό πατάτες.',explanation:'Les quantités sont suivies du nom de mesure. Μισό signifie « un demi » et s’accorde avec κιλό, neutre.'},
        {title:'Comparer avec πιο + adjectif',example:'Πιο ακριβά.',explanation:'Πιο placé devant un adjectif ou un adverbe forme le comparatif : « plus cher ».'},
        {title:'La condition avec αν',example:'Αν πάρω δύο κιλά…',explanation:'Αν signifie « si ». Dans une condition réelle, on emploie couramment le présent ou le subjonctif selon le sens.'},
        {title:'Exprimer une demande avec μπορείτε να',example:'Μπορείτε να μου κάνετε καλύτερη τιμή;',explanation:'Μπορείτε να + verbe permet de demander si quelqu’un peut faire quelque chose. Μου indique ici « à moi ».'}
      ],
      vocabulary: [
        {term:'η αγορά',latin:'i agorá',meaning:'le marché',kind:'Nom féminin'},
        {term:'η ντομάτα',latin:'i domáta',meaning:'la tomate',kind:'Nom féminin'},
        {term:'η πατάτα',latin:'i patáta',meaning:'la pomme de terre',kind:'Nom féminin'},
        {term:'το ροδάκινο',latin:'to rodákino',meaning:'la pêche',kind:'Nom neutre'},
        {term:'φρέσκος',latin:'fréskos',meaning:'frais',kind:'Adjectif'},
        {term:'ακριβός',latin:'akrivós',meaning:'cher',kind:'Adjectif'},
        {term:'όλα μαζί',latin:'óla mazí',meaning:'le tout ensemble',kind:'Expression'},
        {term:'η έκπτωση',latin:'i ékptosi',meaning:'la réduction',kind:'Nom féminin'},
        {term:'πληρώνω',latin:'pliróno',meaning:'payer',kind:'Verbe'},
        {term:'η κάρτα',latin:'i kárta',meaning:'la carte',kind:'Nom féminin'}
      ],
      exercises: [
        {type:'choice',question:'Quelle formule signifie « je voudrais » ?',options:['Θα ήθελα','Θέλω ήδη','Έχω πάρει'],accepted:['Θα ήθελα'],explanation:'Θα ήθελα est une formule polie pour exprimer un souhait.'},
        {type:'text',question:'Complétez : « plus cher »',prompt:'πιο ___',accepted:['ακριβά'],solution:'ακριβά',explanation:'Πιο ακριβά est le comparatif de l’adverbe ακριβά.'},
        {type:'text',question:'Traduisez : « si je prends »',prompt:'αν ___',accepted:['πάρω'],solution:'πάρω',explanation:'Με αν, πάρω exprime ici « si je prends ».'},
        {type:'choice',question:'Que signifie η έκπτωση ?',options:['La réduction','La monnaie','La balance'],accepted:['La réduction'],explanation:'Η έκπτωση signifie « la réduction ».'}
      ]
    },
    3: {
      title: 'Με το λεωφορείο', setting: 'À un arrêt de bus dans le centre d’Athènes',
      dialogue: [
        {speaker:'Επιβάτης',original:'Συγγνώμη, ποιο λεωφορείο πηγαίνει στο αρχαιολογικό μουσείο;',latin:'Signómi, poio leoforío pig a ínei sto archaiologikó mouseío?',fr:'Excusez-moi, quel bus va au musée archéologique ?'},
        {speaker:'Περαστική',original:'Το λεωφορείο 550, αλλά πρέπει να αλλάξετε στην επόμενη στάση.',latin:'To leoforío 550, allá prépei na alláxete stin epómeni stási.',fr:'Le bus 550, mais vous devez changer au prochain arrêt.'},
        {speaker:'Επιβάτης',original:'Πόσες στάσεις είναι από εδώ;',latin:'Pó ses st á seis eínai apó edó?',fr:'Combien d’arrêts y a-t-il d’ici ?'},
        {speaker:'Περαστική',original:'Περίπου έξι, αν δεν έχει πολλή κίνηση.',latin:'Perípou éxi, an den échei pollí kínisi.',fr:'Environ six, s’il n’y a pas trop de circulation.'},
        {speaker:'Επιβάτης',original:'Πού μπορώ να αγοράσω εισιτήριο;',latin:'Poú boró na agoráso eisitírio?',fr:'Où puis-je acheter un ticket ?'},
        {speaker:'Περαστική',original:'Στο περίπτερο στη γωνία ή από το μηχάνημα στο μετρό.',latin:'Sto períptero sti gonía í apó to michánima sto metró.',fr:'Au kiosque au coin ou à la machine dans le métro.'},
        {speaker:'Επιβάτης',original:'Πρέπει να το ακυρώσω πριν μπω στο λεωφορείο;',latin:'Prépei na to akyróso prin bo sto leoforío?',fr:'Dois-je le valider avant de monter dans le bus ?'},
        {speaker:'Περαστική',original:'Ναι, μην το ξεχάσετε, γιατί γίνονται συχνά έλεγχοι.',latin:'Ne, min to xechásete, giatí gínontai sychná élenchoi.',fr:'Oui, ne l’oubliez pas, car les contrôles sont fréquents.'},
        {speaker:'Επιβάτης',original:'Ευχαριστώ πολύ. Θα κατέβω στην έκτη στάση;',latin:'Efcharistó polý. Tha kat év o stin ékti stási?',fr:'Merci beaucoup. Je descendrai au sixième arrêt ?'},
        {speaker:'Περαστική',original:'Ακριβώς. Θα δείτε το μουσείο απέναντι από την πλατεία.',latin:'Akrivós. Tha deíte to mouseío apénanti apó tin plateía.',fr:'Exactement. Vous verrez le musée en face de la place.'}
      ],
      grammar: [
        {title:'Le relatif interrogatif ποιο',example:'Ποιο λεωφορείο πηγαίνει…;',explanation:'Ποιο signifie « quel / lequel » au neutre singulier et s’accorde avec λεωφορείο.'},
        {title:'L’obligation avec πρέπει να',example:'Πρέπει να αλλάξετε.',explanation:'Πρέπει να est suivi du subjonctif et exprime une obligation ou une nécessité.'},
        {title:'La durée ou la provenance avec από',example:'Πόσες στάσεις από εδώ;',explanation:'Από signifie « de / depuis ». Il introduit ici le point de départ du trajet.'},
        {title:'L’interdiction avec μην',example:'Μην το ξεχάσετε.',explanation:'Μην + subjonctif forme une interdiction ou un conseil négatif : « ne… pas ».'},
        {title:'Le futur avec θα',example:'Θα κατέβω στην έκτη στάση.',explanation:'Θα placé devant la forme verbale exprime le futur. L’accent et la terminaison restent ceux de la forme au subjonctif.'}
      ],
      vocabulary: [
        {term:'το λεωφορείο',latin:'to leoforío',meaning:'le bus',kind:'Nom neutre'},
        {term:'η στάση',latin:'i stási',meaning:'l’arrêt',kind:'Nom féminin'},
        {term:'αλλάζω',latin:'allázo',meaning:'changer',kind:'Verbe'},
        {term:'η κίνηση',latin:'i kínisi',meaning:'la circulation',kind:'Nom féminin'},
        {term:'το εισιτήριο',latin:'to eisitírio',meaning:'le ticket',kind:'Nom neutre'},
        {term:'το περίπτερο',latin:'to períptero',meaning:'le kiosque',kind:'Nom neutre'},
        {term:'ακυρώνω',latin:'akyróno',meaning:'valider, oblitérer',kind:'Verbe'},
        {term:'ο έλεγχος',latin:'o élenchos',meaning:'le contrôle',kind:'Nom masculin'},
        {term:'κατεβαίνω',latin:'katevaíno',meaning:'descendre',kind:'Verbe'},
        {term:'απέναντι',latin:'apénanti',meaning:'en face',kind:'Adverbe'}
      ],
      exercises: [
        {type:'choice',question:'Quelle structure exprime une obligation ?',options:['πρέπει να','μην','από εδώ'],accepted:['πρέπει να'],explanation:'Πρέπει να signifie « il faut / devoir ».'},
        {type:'text',question:'Complétez : « Ne l’oubliez pas ! »',prompt:'Μην το ___.',accepted:['ξεχάσετε'],solution:'ξεχάσετε',explanation:'Μην suivi du subjonctif forme une interdiction.'},
        {type:'text',question:'Traduisez : « Je descendrai »',prompt:'Θα ___',accepted:['κατέβω'],solution:'κατέβω',explanation:'Le futur se forme avec θα + forme verbale.'},
        {type:'choice',question:'Que signifie απέναντι ?',options:['En face','À gauche','Tout droit'],accepted:['En face'],explanation:'Απέναντι signifie « en face ».'}
      ]
    },
    4: {
      title: 'Μια εκδρομή για το Σαββατοκύριακο', setting: 'En préparant une excursion près de Nauplie',
      dialogue: [
        {speaker:'Μαρία',original:'Τι λες να πάμε εκδρομή το Σαββατοκύριακο;',latin:'Ti les na páme ekdromí to Savvatokýriako?',fr:'Que dirais-tu de partir en excursion ce week-end ?'},
        {speaker:'Νίκος',original:'Καλή ιδέα! Πού θα ήθελες να πάμε;',latin:'Kalí idéa! Poú tha ítheles na páme?',fr:'Bonne idée ! Où aimerais-tu que nous allions ?'},
        {speaker:'Μαρία',original:'Σκέφτομαι το Ναύπλιο. Δεν έχω πάει ποτέ εκεί.',latin:'Skéftomai to Náfplio. Den écho páei poté ekeí.',fr:'Je pense à Nauplie. Je n’y suis jamais allée.'},
        {speaker:'Νίκος',original:'Έχω ακούσει ότι είναι πολύ όμορφη πόλη, ειδικά την άνοιξη.',latin:'Écho akoúsei óti eínai polý ómorfi póli, eidiká tin ánoixi.',fr:'J’ai entendu dire que c’est une très belle ville, surtout au printemps.'},
        {speaker:'Μαρία',original:'Μπορούμε να φύγουμε νωρίς το Σάββατο και να γυρίσουμε την Κυριακή.',latin:'Boróume na fýgoume norís to Sá v vato kai na gyrísoume tin Kyriakí.',fr:'Nous pouvons partir tôt samedi et rentrer dimanche.'},
        {speaker:'Νίκος',original:'Θα προτιμούσα να πάμε με το αυτοκίνητο, για να σταματήσουμε όπου θέλουμε.',latin:'Tha protimoúsa na páme me to aftokínito, gia na stamatísoume ópou thé loume.',fr:'Je préférerais y aller en voiture pour nous arrêter où nous voulons.'},
        {speaker:'Μαρία',original:'Σύμφωνοι. Να κλείσουμε ένα δωμάτιο κοντά στο λιμάνι;',latin:'Sýmfoni. Na kleísoume éna domátio kontá sto limáni?',fr:'D’accord. Réservons-nous une chambre près du port ?'},
        {speaker:'Νίκος',original:'Ναι, αλλά ας συγκρίνουμε πρώτα τις τιμές στο διαδίκτυο.',latin:'Ne, allá as sygkrínoume próta tis timés sto diadíktyo.',fr:'Oui, mais comparons d’abord les prix sur Internet.'},
        {speaker:'Μαρία',original:'Θα ψάξω απόψε και θα σου στείλω μερικές επιλογές.',latin:'Tha psáxo apópse kai tha sou steílo merikés epilogés.',fr:'Je chercherai ce soir et je t’enverrai quelques options.'},
        {speaker:'Νίκος',original:'Τέλεια. Αν βρούμε κάτι καλό, μπορούμε να το κλείσουμε αμέσως.',latin:'Téleia. An vroúme káti kaló, boróume na to kleísoume am ésos.',fr:'Parfait. Si nous trouvons quelque chose de bien, nous pourrons réserver tout de suite.'}
      ],
      grammar: [
        {title:'Proposer une activité avec τι λες να',example:'Τι λες να πάμε εκδρομή;',explanation:'Τι λες να… ? est une formule courante pour proposer une idée : « que dirais-tu de… ? ».'},
        {title:'Parler d’une expérience avec δεν έχω… ποτέ',example:'Δεν έχω πάει ποτέ εκεί.',explanation:'Le parfait négatif avec ποτέ signifie « ne jamais avoir fait ». Ποτέ renforce la négation.'},
        {title:'Exprimer une préférence avec θα προτιμούσα',example:'Θα προτιμούσα να πάμε με το αυτοκίνητο.',explanation:'Θα προτιμούσα est le conditionnel de προτιμώ. Il exprime une préférence atténuée.'},
        {title:'Suggérer avec ας + subjonctif',example:'Ας συγκρίνουμε τις τιμές.',explanation:'Ας + forme verbale sert à proposer une action commune : « comparons ».'},
        {title:'La condition avec αν',example:'Αν βρούμε κάτι καλό…',explanation:'Αν introduit une condition. Le verbe peut être au subjonctif pour une possibilité future.'}
      ],
      vocabulary: [
        {term:'η εκδρομή',latin:'i ekdromí',meaning:'l’excursion',kind:'Nom féminin'},
        {term:'το Σαββατοκύριακο',latin:'to Savvatokýriako',meaning:'le week-end',kind:'Nom neutre'},
        {term:'ποτέ',latin:'poté',meaning:'jamais / un jour',kind:'Adverbe'},
        {term:'η άνοιξη',latin:'i ánoixi',meaning:'le printemps',kind:'Nom féminin'},
        {term:'προτιμώ',latin:'prot imó',meaning:'préférer',kind:'Verbe'},
        {term:'το αυτοκίνητο',latin:'to aftokínito',meaning:'la voiture',kind:'Nom neutre'},
        {term:'το λιμάνι',latin:'to limáni',meaning:'le port',kind:'Nom neutre'},
        {term:'συγκρίνω',latin:'sygkríno',meaning:'comparer',kind:'Verbe'},
        {term:'η επιλογή',latin:'i epilogí',meaning:'le choix, l’option',kind:'Nom féminin'},
        {term:'αμέσως',latin:'am ésos',meaning:'tout de suite',kind:'Adverbe'}
      ],
      exercises: [
        {type:'choice',question:'Quelle formule propose une activité ?',options:['Τι λες να…;','Πόσο κάνει;','Πού βρίσκεται;'],accepted:['Τι λες να…;'],explanation:'Τι λες να… ? signifie « que dirais-tu de… ? ».'},
        {type:'text',question:'Complétez : « Je n’y suis jamais allé(e). »',prompt:'Δεν έχω ___ ποτέ εκεί.',accepted:['πάει'],solution:'πάει',explanation:'Le parfait de πηγαίνω est έχω πάει.'},
        {type:'text',question:'Traduisez : « Comparons les prix. »',prompt:'Ας ___ τις τιμές.',accepted:['συγκρίνουμε'],solution:'συγκρίνουμε',explanation:'Ας + συγκρίνουμε forme une suggestion collective.'},
        {type:'choice',question:'Que signifie θα προτιμούσα ?',options:['Je préférerais','J’ai préféré','Je préfère toujours'],accepted:['Je préférerais'],explanation:'Θα προτιμούσα est une forme conditionnelle et polie.'}
      ]
    },
    5: {
      title: 'Έχασα το πορτοφόλι μου', setting: 'Au bureau des objets trouvés dans une gare',
      dialogue: [
        {speaker:'Ταξιδιώτισσα',original:'Καλησπέρα. Νομίζω ότι έχασα το πορτοφόλι μου στο τρένο.',latin:'Kalispéra. Nomízo óti échasa to portofóli mou sto tréno.',fr:'Bonsoir. Je crois que j’ai perdu mon portefeuille dans le train.'},
        {speaker:'Υπάλληλος',original:'Πότε ταξιδέψατε και από ποιον σταθμό ξεκινήσατε;',latin:'Póte taxidépsate kai apó poion stathmó xekinísate?',fr:'Quand avez-vous voyagé et de quelle gare êtes-vous partie ?'},
        {speaker:'Ταξιδιώτισσα',original:'Σήμερα το απόγευμα, από την Πάτρα προς την Αθήνα.',latin:'Símera to apógevma, apó tin Pátra pros tin Athína.',fr:'Cet après-midi, de Patras vers Athènes.'},
        {speaker:'Υπάλληλος',original:'Θυμάστε σε ποιο βαγόνι καθόσασταν;',latin:'Thymáste se poio vagoní kathósastan?',fr:'Vous souvenez-vous dans quelle voiture vous étiez assise ?'},
        {speaker:'Ταξιδιώτισσα',original:'Στο τρίτο, δίπλα στο παράθυρο. Το πορτοφόλι είναι καφέ και μικρό.',latin:'Sto tr íto, dípla sto paráthyro. To portofóli eínai kafé kai mikró.',fr:'Dans la troisième, près de la fenêtre. Le portefeuille est marron et petit.'},
        {speaker:'Υπάλληλος',original:'Είχε μέσα χρήματα ή σημαντικά έγγραφα;',latin:'Eíche mésa chrímata í simantiká éngrafa?',fr:'Y avait-il de l’argent ou des documents importants à l’intérieur ?'},
        {speaker:'Ταξιδιώτισσα',original:'Ναι, την ταυτότητά μου και τις κάρτες μου, αλλά όχι πολλά χρήματα.',latin:'Ne, tin taftótitá mou kai tis kártes mou, allá óchi pollá chrímata.',fr:'Oui, ma carte d’identité et mes cartes, mais pas beaucoup d’argent.'},
        {speaker:'Υπάλληλος',original:'Θα επικοινωνήσουμε με το προσωπικό του τρένου και θα σας τηλεφωνήσουμε.',latin:'Tha epikoin on ísoume me to prosopikó tou tré nou kai tha sas tilefonísoume.',fr:'Nous contacterons le personnel du train et nous vous téléphonerons.'},
        {speaker:'Ταξιδιώτισσα',original:'Τι πρέπει να κάνω αν δεν το βρείτε;',latin:'Ti prépei na káno an den to vreíte?',fr:'Que dois-je faire si vous ne le retrouvez pas ?'},
        {speaker:'Υπάλληλος',original:'Καλό είναι να δηλώσετε την απώλεια και να ακυρώσετε τις κάρτες σας.',latin:'Kaló eínai na dilósete tin apóleia kai na akyrósete tis kártes sas.',fr:'Il vaut mieux déclarer la perte et faire opposition à vos cartes.'}
      ],
      grammar: [
        {title:'Le passé simple pour un événement terminé',example:'Έχασα το πορτοφόλι μου.',explanation:'Έχασα est l’aoriste de χάνω. Il présente la perte comme un événement ponctuel et achevé.'},
        {title:'La question indirecte avec σε ποιο',example:'Θυμάστε σε ποιο βαγόνι…;',explanation:'Une question indirecte conserve le mot interrogatif, mais s’intègre à la phrase principale.'},
        {title:'Décrire le contenu avec μέσα',example:'Είχε μέσα χρήματα.',explanation:'Μέσα signifie « dedans / à l’intérieur ». Είχε est l’imparfait de έχω, employé pour décrire ce qui se trouvait dans le portefeuille.'},
        {title:'Le futur avec θα + verbe',example:'Θα σας τηλεφωνήσουμε.',explanation:'Θα suivi du verbe exprime une action future. Le pronom σας signifie ici « à vous ».'},
        {title:'Conseiller avec καλό είναι να',example:'Καλό είναι να δηλώσετε την απώλεια.',explanation:'Καλό είναι να… signifie « il vaut mieux / il est préférable de… » et est suivi du subjonctif.'}
      ],
      vocabulary: [
        {term:'το πορτοφόλι',latin:'to portofóli',meaning:'le portefeuille',kind:'Nom neutre'},
        {term:'χάνω',latin:'cháno',meaning:'perdre',kind:'Verbe'},
        {term:'ο σταθμός',latin:'o stathmós',meaning:'la gare, la station',kind:'Nom masculin'},
        {term:'το βαγόνι',latin:'to vagoní',meaning:'la voiture de train',kind:'Nom neutre'},
        {term:'το παράθυρο',latin:'to paráthyro',meaning:'la fenêtre',kind:'Nom neutre'},
        {term:'το έγγραφο',latin:'to éngrafo',meaning:'le document',kind:'Nom neutre'},
        {term:'η ταυτότητα',latin:'i taftótita',meaning:'la carte d’identité',kind:'Nom féminin'},
        {term:'επικοινωνώ',latin:'epikoinonó',meaning:'communiquer, contacter',kind:'Verbe'},
        {term:'η απώλεια',latin:'i apóleia',meaning:'la perte',kind:'Nom féminin'},
        {term:'ακυρώνω',latin:'akyróno',meaning:'annuler, faire opposition',kind:'Verbe'}
      ],
      exercises: [
        {type:'choice',question:'Quel temps décrit ici une perte ponctuelle et terminée ?',options:['L’aoriste','Le futur','Le présent'],accepted:['L’aoriste'],explanation:'Έχασα est l’aoriste de χάνω.'},
        {type:'text',question:'Complétez : « J’ai perdu mon portefeuille. »',prompt:'Έχασα το ___.',accepted:['πορτοφόλι'],solution:'πορτοφόλι',explanation:'Το πορτοφόλι signifie « le portefeuille ».'},
        {type:'text',question:'Traduisez : « Il vaut mieux déclarer la perte. »',prompt:'Καλό είναι να δηλώσετε την ___.',accepted:['απώλεια'],solution:'απώλεια',explanation:'Η απώλεια signifie « la perte ».'},
        {type:'choice',question:'Que signifie ταυτότητα ?',options:['Carte d’identité','Billet de train','Portefeuille'],accepted:['Carte d’identité'],explanation:'Η ταυτότητα est la carte d’identité.'}
      ]
    }
  }
};
