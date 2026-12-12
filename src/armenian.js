export const armenianLessons = {
  A0: {
    1: {
      title:'Ծանոթանանք', setting:'Faire connaissance à Erevan',
      dialogue:[
        {speaker:'Անի',original:'Բարև։',latin:'Barev.',fr:'Bonjour.'},
        {speaker:'Պոլ',original:'Բարև։ Ինչպե՞ս ես։',latin:'Barev. Inchpes es?',fr:'Bonjour. Comment vas-tu ?'},
        {speaker:'Անի',original:'Լավ եմ, շնորհակալություն։ Իսկ դո՞ւ։',latin:'Lav em, shnorhakalutyun. Isk du?',fr:'Je vais bien, merci. Et toi ?'},
        {speaker:'Պոլ',original:'Ես էլ եմ լավ։ Ի՞նչ է քո անունը։',latin:'Yes el em lav. Inch e ko anuny?',fr:'Moi aussi, je vais bien. Comment t’appelles-tu ?'},
        {speaker:'Անի',original:'Իմ անունը Անի է։ Իսկ քո՞նը։',latin:'Im anuny Ani e. Isk kony?',fr:'Je m’appelle Ani. Et toi ?'},
        {speaker:'Պոլ',original:'Ես Պոլն եմ։ Ուրախ եմ ծանոթանալու։',latin:'Yes Poln em. Urakh em tsanotanalou.',fr:'Je suis Paul. Enchanté de faire ta connaissance.'},
        {speaker:'Անի',original:'Դու որտեղի՞ց ես։',latin:'Du vortexits es?',fr:'D’où viens-tu ?'},
        {speaker:'Պոլ',original:'Ես Ֆրանսիայից եմ։',latin:'Yes Fransiayits em.',fr:'Je viens de France.'},
        {speaker:'Անի',original:'Հայերեն խոսո՞ւմ ես։',latin:'Hayeren khosum es?',fr:'Parles-tu arménien ?'},
        {speaker:'Պոլ',original:'Մի քիչ։ Ես նոր եմ սովորում։',latin:'Mi kich. Yes nor em sovorum.',fr:'Un peu. Je viens de commencer à apprendre.'}
      ],
      grammar:[
        {title:'Saluer avec բարև',example:'Բարև։',explanation:'Բարև est la salutation courante « bonjour / salut ».'},
        {title:'Demander comment ça va avec ինչպես ես',example:'Ինչպե՞ս ես։',explanation:'Ինչպես ես signifie « comment vas-tu ? ». La forme polie est ինչպես եք։'},
        {title:'Se présenter avec իմ անունը… է',example:'Իմ անունը Անի է։',explanation:'Իմ անունը signifie « mon nom ». État d’identité : անունը + prénom + է.'},
        {title:'Demander l’origine avec որտեղից',example:'Դու որտեղի՞ց ես։',explanation:'Որտեղից signifie « d’où ». Il se combine avec le verbe լինել : ես, tu es.'},
        {title:'Exprimer une petite quantité avec մի քիչ',example:'Մի քիչ։',explanation:'Մի քիչ signifie « un peu » et peut être utilisé seul.'}
      ],
      vocabulary:[
        {term:'բարև',latin:'barev',meaning:'bonjour, salut',kind:'Salutation'},
        {term:'լավ',latin:'lav',meaning:'bien, bon',kind:'Adjectif / adverbe'},
        {term:'շնորհակալություն',latin:'shnorhakalutyun',meaning:'merci',kind:'Expression'},
        {term:'անուն',latin:'anun',meaning:'le nom',kind:'Nom'},
        {term:'իմ',latin:'im',meaning:'mon, ma',kind:'Possessif'},
        {term:'ուրախ',latin:'urakh',meaning:'content, heureux',kind:'Adjectif'},
        {term:'ծանոթանալ',latin:'tsanotanal',meaning:'faire connaissance',kind:'Verbe'},
        {term:'որտեղից',latin:'vortexits',meaning:'d’où',kind:'Adverbe interrogatif'},
        {term:'խոսել',latin:'khosel',meaning:'parler',kind:'Verbe'},
        {term:'մի քիչ',latin:'mi kich',meaning:'un peu',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie բարև ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'Բարև est la salutation courante.'},
        {type:'text',question:'Complète : « Je m’appelle Ani. »',prompt:'Իմ ___ Անի է։',accepted:['անունը'],solution:'անունը',explanation:'Իմ անունը signifie mon nom.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___ ___',accepted:['մի քիչ'],solution:'մի քիչ',explanation:'Մի քիչ signifie un peu.'},
        {type:'choice',question:'Quel mot signifie « d’où » ?',options:['որտեղից','ինչպես','անուն'],accepted:['որտեղից'],explanation:'Որտեղից demande l’origine.'}
      ]
    },
    2: {
      title:'Սրճարանում', setting:'Commander dans un café à Erevan',
      dialogue:[
        {speaker:'Մատուցող',original:'Բարև ձեզ։ Ի՞նչ կցանկանաք։',latin:'Barev dzez. Inch ktsankanak?',fr:'Bonjour. Que désirez-vous ?'},
        {speaker:'Հաճախորդ',original:'Մի սուրճ, խնդրում եմ։',latin:'Mi surch, khndrum em.',fr:'Un café, s’il vous plaît.'},
        {speaker:'Մատուցող',original:'Շաքարո՞վ, թե՞ առանց շաքարի։',latin:'Shakarov, te arants shakari?',fr:'Avec du sucre ou sans sucre ?'},
        {speaker:'Հաճախորդ',original:'Առանց շաքարի, շնորհակալություն։',latin:'Arants shakari, shnorhakalutyun.',fr:'Sans sucre, merci.'},
        {speaker:'Մատուցող',original:'Կաթ ուզո՞ւմ եք։',latin:'Kat uzum ek?',fr:'Voulez-vous du lait ?'},
        {speaker:'Հաճախորդ',original:'Այո, մի քիչ կաթ։',latin:'Ayo, mi kich kat.',fr:'Oui, un peu de lait.'},
        {speaker:'Մատուցող',original:'Ուրիշ բան կցանկանա՞ք։',latin:'Urish ban ktsankanak?',fr:'Désirez-vous autre chose ?'},
        {speaker:'Հաճախորդ',original:'Ոչ, միայն սուրճ։',latin:'Voch, miayn surch.',fr:'Non, seulement un café.'},
        {speaker:'Մատուցող',original:'Երկու հազար դրամ է։',latin:'Yerku hazar dram e.',fr:'Cela fait deux mille drams.'},
        {speaker:'Հաճախորդ',original:'Ահա, խնդրեմ։ Շնորհակալություն։',latin:'Aha, khndrem. Shnorhakalutyun.',fr:'Voilà, tenez. Merci.'}
      ],
      grammar:[
        {title:'Commander avec մի + nom',example:'Մի սուրճ, խնդրում եմ։',explanation:'Մի signifie un/une et introduit une unité. Խնդրում եմ signifie s’il vous plaît.'},
        {title:'Exprimer « avec » et « sans » avec -ով / առանց',example:'Շաքարով · առանց շաքարի։',explanation:'-ով signifie avec et se rattache au nom ; առանց signifie sans et est suivi du génitif.'},
        {title:'Demander poliment avec կցանկանաք',example:'Ի՞նչ կցանկանաք։',explanation:'Կցանկանաք est une forme polie au conditionnel de souhaiter.'},
        {title:'Exprimer une quantité avec մի քիչ',example:'Մի քիչ կաթ։',explanation:'Մի քիչ signifie un peu et précède le nom.'},
        {title:'Exprimer une restriction avec միայն',example:'Միայն սուրճ։',explanation:'Միայն signifie seulement et se place avant l’élément concerné.'}
      ],
      vocabulary:[
        {term:'սրճարան',latin:'srtcharan',meaning:'le café',kind:'Nom'},
        {term:'սուրճ',latin:'surch',meaning:'le café (boisson)',kind:'Nom'},
        {term:'շաքար',latin:'shakar',meaning:'le sucre',kind:'Nom'},
        {term:'կաթ',latin:'kat',meaning:'le lait',kind:'Nom'},
        {term:'առանց',latin:'arants',meaning:'sans',kind:'Préposition'},
        {term:'ուզել',latin:'uzel',meaning:'vouloir',kind:'Verbe'},
        {term:'ուրիշ',latin:'urish',meaning:'autre',kind:'Adjectif'},
        {term:'միայն',latin:'miayn',meaning:'seulement',kind:'Adverbe'},
        {term:'դրամ',latin:'dram',meaning:'le dram (monnaie)',kind:'Nom'},
        {term:'խնդրում եմ',latin:'khndrum em',meaning:'s’il vous plaît',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « sans » ?',options:['առանց','միայն','ուրիշ'],accepted:['առանց'],explanation:'Առանց signifie sans.'},
        {type:'text',question:'Complète : « le lait »',prompt:'___',accepted:['կաթ'],solution:'կաթ',explanation:'Կաթ signifie lait.'},
        {type:'text',question:'Traduis : « seulement »',prompt:'___',accepted:['միայն'],solution:'միայն',explanation:'Միայն signifie seulement.'},
        {type:'choice',question:'Que signifie խնդրում եմ ?',options:['S’il vous plaît','Merci','Au revoir'],accepted:['S’il vous plaît'],explanation:'Խնդրում եմ est la formule de politesse.'}
      ]
    },
    3: {
      title:'Իմ ընտանիքը', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'Մարիամ',original:'Քո ընտանիքը մեծ է՞։',latin:'Ko yntaniky mets e?',fr:'Ta famille est-elle grande ?'},
        {speaker:'Դավիթ',original:'Ոչ այնքան։ Մենք չորս հոգի ենք։',latin:'Voch aynkan. Menk chors hogi enk.',fr:'Pas tellement. Nous sommes quatre.'},
        {speaker:'Մարիամ',original:'Քանի՞ քույր ու եղբայր ունես։',latin:'Kani kuyr u yeghbayr unes?',fr:'Combien as-tu de sœurs et de frères ?'},
        {speaker:'Դավիթ',original:'Մեկ քույր և մեկ եղբայր ունեմ։',latin:'Mek kuyr yev mek yeghbayr unem.',fr:'J’ai une sœur et un frère.'},
        {speaker:'Մարիամ',original:'Ծնողներդ որտե՞ղ են ապրում։',latin:'Tsnoghnerd vortex en aprum?',fr:'Où vivent tes parents ?'},
        {speaker:'Դավիթ',original:'Նրանք ապրում են Գյումրիում։',latin:'Nrank aprum en Gyumrium.',fr:'Ils vivent à Gyumri.'},
        {speaker:'Մարիամ',original:'Հաճա՞խ ես նրանց այցելում։',latin:'Hachakh es nrants aytselum?',fr:'Leur rends-tu souvent visite ?'},
        {speaker:'Դավիթ',original:'Այո, ամեն ամիս գնում եմ նրանց մոտ։',latin:'Ayo, amen amis gnum em nrants mot.',fr:'Oui, j’y vais tous les mois.'},
        {speaker:'Մարիամ',original:'Լավ է։ Ընտանիքը շատ կարևոր է։',latin:'Lav e. Yntaniky shat karevor e.',fr:'C’est bien. La famille est très importante.'},
        {speaker:'Դավիթ',original:'Համաձայն եմ։ Ես սիրում եմ ընտանիքիս հետ ժամանակ անցկացնել։',latin:'Hamadzayn em. Yes sirum em yntanikis het zhamanak antskatsnel.',fr:'Je suis d’accord. J’aime passer du temps avec ma famille.'}
      ],
      grammar:[
        {title:'Exprimer la possession avec ունեմ',example:'Մեկ քույր ունեմ։',explanation:'Ունեմ signifie « j’ai ». Le sujet est souvent compris dans la terminaison du verbe.'},
        {title:'Demander une quantité avec քանի',example:'Քանի՞ քույր ունես։',explanation:'Քանի signifie combien et précède le nom compté.'},
        {title:'Exprimer un lieu avec -ում',example:'Գյումրիում։',explanation:'La terminaison -ում indique souvent le lieu où l’on se trouve : Գյումրի → Գյումրիում.'},
        {title:'Exprimer une fréquence avec ամեն',example:'Ամեն ամիս։',explanation:'Ամեն signifie chaque et précède le nom : ամեն օր, chaque jour.'},
        {title:'Exprimer un goût avec սիրում եմ',example:'Ես սիրում եմ ժամանակ անցկացնել։',explanation:'Սիրում եմ signifie « j’aime ». Le verbe qui suit peut être à l’infinitif.'}
      ],
      vocabulary:[
        {term:'ընտանիք',latin:'yntanik',meaning:'la famille',kind:'Nom'},
        {term:'մեծ',latin:'mets',meaning:'grand',kind:'Adjectif'},
        {term:'հոգի',latin:'hogi',meaning:'personne (compteur)',kind:'Nom'},
        {term:'քույր',latin:'kuyr',meaning:'la sœur',kind:'Nom'},
        {term:'եղբայր',latin:'yeghbayr',meaning:'le frère',kind:'Nom'},
        {term:'ծնողներ',latin:'tsnoghner',meaning:'les parents',kind:'Nom pluriel'},
        {term:'ապրել',latin:'aprel',meaning:'vivre, habiter',kind:'Verbe'},
        {term:'այցելել',latin:'aytselel',meaning:'rendre visite',kind:'Verbe'},
        {term:'կարևոր',latin:'karevor',meaning:'important',kind:'Adjectif'},
        {term:'ժամանակ',latin:'zhamanak',meaning:'le temps',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie քույր ?',options:['La sœur','Le frère','Les parents'],accepted:['La sœur'],explanation:'Քույր signifie sœur.'},
        {type:'text',question:'Complète : « la famille »',prompt:'___',accepted:['ընտանիք'],solution:'ընտանիք',explanation:'Ընտանիք signifie famille.'},
        {type:'text',question:'Traduis : « important »',prompt:'___',accepted:['կարևոր'],solution:'կարևոր',explanation:'Կարևոր signifie important.'},
        {type:'choice',question:'Quel suffixe indique souvent le lieu où l’on se trouve ?',options:['-ում','-ից','-ով'],accepted:['-ում'],explanation:'-ում marque souvent la localisation.'}
      ]
    },
    4: {
      title:'Հյուրանոցում', setting:'Arriver à la réception d’un hôtel',
      dialogue:[
        {speaker:'Հյուր',original:'Բարի երեկո։ Ազատ սենյակ ունե՞ք։',latin:'Bari yereko. Azat senyak unek?',fr:'Bonsoir. Avez-vous une chambre disponible ?'},
        {speaker:'Աշխատակից',original:'Այո, մեկ երկտեղանոց սենյակ ունենք։',latin:'Ayo, mek yerktghanots senyak unenk.',fr:'Oui, nous avons une chambre double.'},
        {speaker:'Հյուր',original:'Որքա՞ն արժե մեկ գիշերը։',latin:'Vorkan arzhe mek gishery?',fr:'Combien coûte une nuit ?'},
        {speaker:'Աշխատակից',original:'Տասնհինգ հազար դրամ՝ նախաճաշով։',latin:'Tasnhing hazar dram, nakhatchashov.',fr:'Quinze mille drams, petit-déjeuner compris.'},
        {speaker:'Հյուր',original:'Սենյակում լոգարան կա՞։',latin:'Senyakum logaran ka?',fr:'Y a-t-il une salle de bains dans la chambre ?'},
        {speaker:'Աշխատակից',original:'Այո, և կա նաև փոքր պատշգամբ։',latin:'Ayo, yev ka nayev pokr patshgamb.',fr:'Oui, et il y a aussi un petit balcon.'},
        {speaker:'Հյուր',original:'Կարո՞ղ եմ քարտով վճարել։',latin:'Karogh em kartov vcharel?',fr:'Puis-je payer par carte ?'},
        {speaker:'Աշխատակից',original:'Իհարկե։ Խնդրում եմ՝ անձնագիրը տվեք։',latin:'Incharké. Khndrum em, andznagiry tvek.',fr:'Bien sûr. Veuillez me donner votre passeport.'},
        {speaker:'Հյուր',original:'Ահա։ Շնորհակալություն։',latin:'Aha. Shnorhakalutyun.',fr:'Le voici. Merci.'},
        {speaker:'Աշխատակից',original:'Բարի գիշեր։ Հաճելի հանգիստ։',latin:'Bari gisher. Hacheli hangist.',fr:'Bonne nuit. Bon séjour.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec ունե՞ք',example:'Ազատ սենյակ ունե՞ք։',explanation:'Ունե՞ք signifie « avez-vous ? » à la forme polie ou plurielle.'},
        {title:'Demander un prix avec որքան արժե',example:'Որքա՞ն արժե մեկ գիշերը։',explanation:'Որքան արժե signifie combien coûte.'},
        {title:'Exprimer un moyen avec -ով',example:'Քարտով վճարել։',explanation:'Le suffixe -ով peut signifier « avec / au moyen de » : քարտ → քարտով.'},
        {title:'Exprimer l’existence avec կա',example:'Լոգարան կա՞։',explanation:'Կա signifie « il y a ». À la forme interrogative, il demande si quelque chose est présent.'},
        {title:'Donner une consigne polie avec տվեք',example:'Անձնագիրը տվեք։',explanation:'Տվեք est l’impératif poli de տալ : donner.'}
      ],
      vocabulary:[
        {term:'հյուրանոց',latin:'hyuranots',meaning:'l’hôtel',kind:'Nom'},
        {term:'ազատ',latin:'azat',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'սենյակ',latin:'senyak',meaning:'la chambre',kind:'Nom'},
        {term:'երկտեղանոց',latin:'yerktghanots',meaning:'double (pour deux personnes)',kind:'Adjectif'},
        {term:'գիշեր',latin:'gisher',meaning:'la nuit',kind:'Nom'},
        {term:'նախաճաշ',latin:'nakhatchash',meaning:'le petit-déjeuner',kind:'Nom'},
        {term:'լոգարան',latin:'logaran',meaning:'la salle de bains',kind:'Nom'},
        {term:'պատշգամբ',latin:'patshgamb',meaning:'le balcon',kind:'Nom'},
        {term:'քարտ',latin:'kart',meaning:'la carte',kind:'Nom'},
        {term:'անձնագիր',latin:'andznagir',meaning:'le passeport',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie հյուրանոց ?',options:['L’hôtel','La chambre','La nuit'],accepted:['L’hôtel'],explanation:'Հյուրանոց signifie hôtel.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'___',accepted:['սենյակ'],solution:'սենյակ',explanation:'Սենյակ signifie chambre.'},
        {type:'text',question:'Traduis : « le passeport »',prompt:'___',accepted:['անձնագիր'],solution:'անձնագիր',explanation:'Անձնագիր signifie passeport.'},
        {type:'choice',question:'Quel suffixe signifie « au moyen de » ?',options:['-ով','-ում','-ից'],accepted:['-ով'],explanation:'-ով indique le moyen ou l’instrument.'}
      ]
    },
    5: {
      title:'Ինչպե՞ս հասնել կենտրոն', setting:'Demander son chemin à Erevan',
      dialogue:[
        {speaker:'Զբոսաշրջիկ',original:'Կներեք, ինչպե՞ս հասնել կենտրոն։',latin:'Knerek, inchpes hasnel kentron?',fr:'Excusez-moi, comment aller au centre ?'},
        {speaker:'Անցորդ',original:'Գնացեք ուղիղ մինչև լուսացույցը։',latin:'Gnatsyek ughigh minchev lusatsuytsy.',fr:'Allez tout droit jusqu’au feu.'},
        {speaker:'Զբոսաշրջիկ',original:'Հետո ձա՞խ թեքվեմ։',latin:'Heto dzakh tekvem?',fr:'Ensuite, je tourne à gauche ?'},
        {speaker:'Անցորդ',original:'Ոչ, աջ թեքվեք դեղատան մոտ։',latin:'Voch, aj tekvek deghatan mot.',fr:'Non, tournez à droite près de la pharmacie.'},
        {speaker:'Զբոսաշրջիկ',original:'Հեռո՞ւ է այստեղից։',latin:'Heru e aysteghits?',fr:'Est-ce loin d’ici ?'},
        {speaker:'Անցորդ',original:'Ոչ, մոտ տասը րոպե ոտքով։',latin:'Voch, mot tasy rope votkov.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'Զբոսաշրջիկ',original:'Պետք է անցնե՞մ փողոցը։',latin:'Petk e antsnem poghotsy?',fr:'Dois-je traverser la rue ?'},
        {speaker:'Անցորդ',original:'Այո, հետո կտեսնեք գլխավոր հրապարակը։',latin:'Ayo, heto ktesnek glavvor hraparaky.',fr:'Oui, ensuite vous verrez la place principale.'},
        {speaker:'Զբոսաշրջիկ',original:'Շատ շնորհակալ եմ օգնության համար։',latin:'Shat shnorhakal em ognutyan hamar.',fr:'Merci beaucoup pour votre aide.'},
        {speaker:'Անցորդ',original:'Խնդրեմ։ Հաջողություն։',latin:'Khndrem. Hաջoghutyun.',fr:'Je vous en prie. Bonne chance !'}
      ],
      grammar:[
        {title:'Demander un itinéraire avec ինչպես հասնել',example:'Ինչպե՞ս հասնել կենտրոն։',explanation:'Ինչպես հասնել signifie « comment parvenir à ». Հասնել est l’infinitif de atteindre.'},
        {title:'Donner une instruction polie avec գնացեք',example:'Գնացեք ուղիղ։',explanation:'Գնացեք est l’impératif poli de գնալ : aller.'},
        {title:'Indiquer une direction avec ձախ / աջ',example:'Ձախ թեքվեք · աջ թեքվեք։',explanation:'Ձախ signifie gauche et աջ droite.'},
        {title:'Exprimer une obligation avec պետք է',example:'Պետք է անցնեմ փողոցը։',explanation:'Պետք է + verbe signifie devoir / il faut.'},
        {title:'Exprimer un futur avec կ-',example:'Կտեսնեք հրապարակը։',explanation:'Le préfixe կ- marque le futur dans de nombreuses formes verbales : կտեսնեք, vous verrez.'}
      ],
      vocabulary:[
        {term:'կենտրոն',latin:'kentron',meaning:'le centre',kind:'Nom'},
        {term:'ուղիղ',latin:'ughigh',meaning:'tout droit',kind:'Adverbe'},
        {term:'լուսացույց',latin:'lusatsuyts',meaning:'le feu de circulation',kind:'Nom'},
        {term:'ձախ',latin:'dzakh',meaning:'à gauche',kind:'Adverbe'},
        {term:'աջ',latin:'aj',meaning:'à droite',kind:'Adverbe'},
        {term:'դեղատուն',latin:'deghatun',meaning:'la pharmacie',kind:'Nom'},
        {term:'հեռու',latin:'heru',meaning:'loin',kind:'Adverbe'},
        {term:'ոտքով',latin:'votkov',meaning:'à pied',kind:'Adverbe'},
        {term:'փողոց',latin:'poghots',meaning:'la rue',kind:'Nom'},
        {term:'հրապարակ',latin:'hraparak',meaning:'la place',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie աջ ?',options:['À droite','À gauche','Tout droit'],accepted:['À droite'],explanation:'Աջ signifie à droite.'},
        {type:'text',question:'Complète : « la rue »',prompt:'___',accepted:['փողոց'],solution:'փողոց',explanation:'Փողոց signifie rue.'},
        {type:'text',question:'Traduis : « à pied »',prompt:'___',accepted:['ոտքով'],solution:'ոտքով',explanation:'Ոտքով signifie à pied.'},
        {type:'choice',question:'Quelle structure exprime l’obligation ?',options:['պետք է','կ-','մի քիչ'],accepted:['պետք է'],explanation:'Պետք է signifie il faut / devoir.'}
      ]
    }
  }
};
