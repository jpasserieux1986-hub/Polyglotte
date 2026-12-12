export const chineseLessons = {
  A0: {
    1: {
      title:'认识新朋友', setting:'Faire connaissance à Pékin',
      dialogue:[
        {speaker:'小李',original:'你好！',latin:'Nǐ hǎo!',fr:'Bonjour !'},
        {speaker:'保罗',original:'你好！你叫什么名字？',latin:'Nǐ hǎo! Nǐ jiào shénme míngzi?',fr:'Bonjour ! Comment t’appelles-tu ?'},
        {speaker:'小李',original:'我叫李娜。你呢？',latin:'Wǒ jiào Lǐ Nà. Nǐ ne?',fr:'Je m’appelle Li Na. Et toi ?'},
        {speaker:'保罗',original:'我叫保罗。很高兴认识你。',latin:'Wǒ jiào Bǎoluó. Hěn gāoxìng rènshi nǐ.',fr:'Je m’appelle Paul. Ravi de faire ta connaissance.'},
        {speaker:'小李',original:'我也很高兴。你是哪国人？',latin:'Wǒ yě hěn gāoxìng. Nǐ shì nǎ guó rén?',fr:'Moi aussi. De quelle nationalité es-tu ?'},
        {speaker:'保罗',original:'我是法国人。',latin:'Wǒ shì Fǎguó rén.',fr:'Je suis français.'},
        {speaker:'小李',original:'你住在北京吗？',latin:'Nǐ zhù zài Běijīng ma?',fr:'Tu habites à Pékin ?'},
        {speaker:'保罗',original:'是的，我现在住在北京。',latin:'Shì de, wǒ xiànzài zhù zài Běijīng.',fr:'Oui, j’habite actuellement à Pékin.'},
        {speaker:'小李',original:'你会说中文吗？',latin:'Nǐ huì shuō Zhōngwén ma?',fr:'Sais-tu parler chinois ?'},
        {speaker:'保罗',original:'我会说一点儿，还在学习。',latin:'Wǒ huì shuō yìdiǎnr, hái zài xuéxí.',fr:'Je sais en parler un peu, je suis encore en train d’apprendre.'}
      ],
      grammar:[
        {title:'Saluer avec 你好',example:'你好！',explanation:'你好 (nǐ hǎo) est la salutation courante « bonjour ».'},
        {title:'Demander le prénom avec 你叫什么名字',example:'你叫什么名字？',explanation:'叫 signifie s’appeler. 什么 signifie quoi et 名字 signifie prénom / nom.'},
        {title:'Exprimer l’identité avec 是',example:'我是法国人。',explanation:'是 (shì) est le verbe être. Il relie le sujet à une identité ou une nationalité.'},
        {title:'Former une question oui/non avec 吗',example:'你住在北京吗？',explanation:'吗 placé en fin de phrase transforme une affirmation en question oui/non.'},
        {title:'Exprimer une capacité avec 会 + verbe',example:'我会说中文。',explanation:'会 (huì) indique une capacité acquise : savoir faire quelque chose.'}
      ],
      vocabulary:[
        {term:'你好',latin:'nǐ hǎo',meaning:'bonjour',kind:'Salutation'},
        {term:'名字',latin:'míngzi',meaning:'le nom, le prénom',kind:'Nom'},
        {term:'叫',latin:'jiào',meaning:'s’appeler',kind:'Verbe'},
        {term:'认识',latin:'rènshi',meaning:'faire connaissance, connaître',kind:'Verbe'},
        {term:'高兴',latin:'gāoxìng',meaning:'content, heureux',kind:'Adjectif'},
        {term:'哪国人',latin:'nǎ guó rén',meaning:'de quelle nationalité',kind:'Expression'},
        {term:'法国人',latin:'Fǎguó rén',meaning:'Français',kind:'Nom'},
        {term:'住',latin:'zhù',meaning:'habiter',kind:'Verbe'},
        {term:'中文',latin:'Zhōngwén',meaning:'la langue chinoise',kind:'Nom'},
        {term:'学习',latin:'xuéxí',meaning:'apprendre, étudier',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « bonjour » ?',options:['你好','谢谢','再见'],accepted:['你好'],explanation:'你好 signifie bonjour.'},
        {type:'text',question:'Complète : « Je m’appelle Paul. »',prompt:'我 ___ 保罗。',accepted:['叫'],solution:'叫',explanation:'叫 signifie s’appeler.'},
        {type:'text',question:'Traduis : « apprendre »',prompt:'___',accepted:['学习'],solution:'学习',explanation:'学习 signifie apprendre ou étudier.'},
        {type:'choice',question:'Quel élément forme une question oui/non ?',options:['吗','呢','是'],accepted:['吗'],explanation:'吗 se place à la fin d’une question oui/non.'}
      ]
    },
    2: {
      title:'在咖啡馆', setting:'Commander une boisson',
      dialogue:[
        {speaker:'服务员',original:'你好！你想喝什么？',latin:'Nǐ hǎo! Nǐ xiǎng hē shénme?',fr:'Bonjour ! Que veux-tu boire ?'},
        {speaker:'客人',original:'我想喝一杯咖啡。',latin:'Wǒ xiǎng hē yì bēi kāfēi.',fr:'Je voudrais boire un café.'},
        {speaker:'服务员',original:'你要热的还是冰的？',latin:'Nǐ yào rè de háishi bīng de?',fr:'Tu le veux chaud ou glacé ?'},
        {speaker:'客人',original:'热的，谢谢。',latin:'Rè de, xièxie.',fr:'Chaud, merci.'},
        {speaker:'服务员',original:'要加牛奶吗？',latin:'Yào jiā niúnǎi ma?',fr:'Veux-tu ajouter du lait ?'},
        {speaker:'客人',original:'要，请加一点儿牛奶。',latin:'Yào, qǐng jiā yìdiǎnr niúnǎi.',fr:'Oui, ajoutez un peu de lait, s’il vous plaît.'},
        {speaker:'服务员',original:'还要别的吗？',latin:'Hái yào bié de ma?',fr:'Autre chose ?'},
        {speaker:'客人',original:'不要了，就这些。',latin:'Bú yào le, jiù zhèxiē.',fr:'Non merci, ce sera tout.'},
        {speaker:'服务员',original:'一共二十五块。',latin:'Yígòng èrshíwǔ kuài.',fr:'Cela fait vingt-cinq yuans.'},
        {speaker:'客人',original:'给你。谢谢！',latin:'Gěi nǐ. Xièxie!',fr:'Tenez. Merci !'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec 想 + verbe',example:'我想喝咖啡。',explanation:'想 (xiǎng) signifie vouloir / avoir envie de et est suivi du verbe.'},
        {title:'Compter les boissons avec 一杯',example:'一杯咖啡。',explanation:'杯 (bēi) est le classificateur utilisé pour une tasse ou un verre.'},
        {title:'Proposer une alternative avec 还是',example:'热的还是冰的？',explanation:'还是 (háishi) signifie ou dans une question proposant un choix.'},
        {title:'Demander avec 吗',example:'要加牛奶吗？',explanation:'吗 se place à la fin d’une question fermée.'},
        {title:'Exprimer une quantité avec 一点儿',example:'一点儿牛奶。',explanation:'一点儿 signifie un peu et précède le nom.'}
      ],
      vocabulary:[
        {term:'咖啡馆',latin:'kāfēiguǎn',meaning:'le café',kind:'Nom'},
        {term:'服务员',latin:'fúwùyuán',meaning:'le serveur',kind:'Nom'},
        {term:'想',latin:'xiǎng',meaning:'vouloir, avoir envie de',kind:'Verbe'},
        {term:'喝',latin:'hē',meaning:'boire',kind:'Verbe'},
        {term:'一杯',latin:'yì bēi',meaning:'une tasse, un verre',kind:'Classificateur'},
        {term:'热',latin:'rè',meaning:'chaud',kind:'Adjectif'},
        {term:'冰',latin:'bīng',meaning:'glacé',kind:'Adjectif'},
        {term:'牛奶',latin:'niúnǎi',meaning:'le lait',kind:'Nom'},
        {term:'一点儿',latin:'yìdiǎnr',meaning:'un peu',kind:'Expression'},
        {term:'一共',latin:'yígòng',meaning:'au total',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur utilise-t-on pour une tasse de café ?',options:['杯','本','个'],accepted:['杯'],explanation:'杯 est le classificateur des boissons servies dans une tasse ou un verre.'},
        {type:'text',question:'Complète : « le lait »',prompt:'___',accepted:['牛奶'],solution:'牛奶',explanation:'牛奶 signifie lait.'},
        {type:'text',question:'Traduis : « un peu »',prompt:'___',accepted:['一点儿'],solution:'一点儿',explanation:'一点儿 signifie un peu.'},
        {type:'choice',question:'Quel mot propose un choix dans une question ?',options:['还是','因为','但是'],accepted:['还是'],explanation:'还是 introduit une alternative dans une question.'}
      ]
    },
    3: {
      title:'我的家人', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'王芳',original:'你家有几口人？',latin:'Nǐ jiā yǒu jǐ kǒu rén?',fr:'Combien de personnes y a-t-il dans ta famille ?'},
        {speaker:'马克',original:'我家有四口人。',latin:'Wǒ jiā yǒu sì kǒu rén.',fr:'Nous sommes quatre dans ma famille.'},
        {speaker:'王芳',original:'你有兄弟姐妹吗？',latin:'Nǐ yǒu xiōngdì jiěmèi ma?',fr:'As-tu des frères et sœurs ?'},
        {speaker:'马克',original:'我有一个姐姐，没有弟弟。',latin:'Wǒ yǒu yí ge jiějie, méiyǒu dìdi.',fr:'J’ai une grande sœur, mais pas de petit frère.'},
        {speaker:'王芳',original:'你父母住在哪里？',latin:'Nǐ fùmǔ zhù zài nǎlǐ?',fr:'Où vivent tes parents ?'},
        {speaker:'马克',original:'他们住在法国南部。',latin:'Tāmen zhù zài Fǎguó nánbù.',fr:'Ils vivent dans le sud de la France.'},
        {speaker:'王芳',original:'你常常给他们打电话吗？',latin:'Nǐ chángcháng gěi tāmen dǎ diànhuà ma?',fr:'Leur téléphones-tu souvent ?'},
        {speaker:'马克',original:'是的，我每个星期都给他们打电话。',latin:'Shì de, wǒ měi ge xīngqī dōu gěi tāmen dǎ diànhuà.',fr:'Oui, je les appelle chaque semaine.'},
        {speaker:'王芳',original:'你们周末常常见面吗？',latin:'Nǐmen zhōumò chángcháng jiànmiàn ma?',fr:'Vous voyez-vous souvent le week-end ?'},
        {speaker:'马克',original:'不常常，但是我们假期会一起旅行。',latin:'Bù chángcháng, dànshì wǒmen jiàqī huì yìqǐ lǚxíng.',fr:'Pas souvent, mais nous voyageons ensemble pendant les vacances.'}
      ],
      grammar:[
        {title:'Compter les membres d’une famille avec 口',example:'四口人。',explanation:'口 est le classificateur traditionnel pour compter les membres d’un foyer.'},
        {title:'Exprimer l’existence avec 有 / 没有',example:'我有一个姐姐，没有弟弟。',explanation:'有 signifie avoir / il y a ; 没有 est la négation « ne pas avoir ».'},
        {title:'Localiser avec 在',example:'住在法国南部。',explanation:'在 introduit le lieu où l’on habite ou se trouve.'},
        {title:'Exprimer une fréquence avec 常常',example:'常常打电话。',explanation:'常常 signifie souvent et se place avant le verbe.'},
        {title:'Exprimer une habitude avec 每…都…',example:'每个星期都打电话。',explanation:'每…都… signifie chaque… (sans exception) : chaque semaine, je téléphone.'}
      ],
      vocabulary:[
        {term:'家人',latin:'jiārén',meaning:'les membres de la famille',kind:'Nom'},
        {term:'几口人',latin:'jǐ kǒu rén',meaning:'combien de personnes dans le foyer',kind:'Expression'},
        {term:'兄弟姐妹',latin:'xiōngdì jiěmèi',meaning:'les frères et sœurs',kind:'Nom'},
        {term:'姐姐',latin:'jiějie',meaning:'la grande sœur',kind:'Nom'},
        {term:'弟弟',latin:'dìdi',meaning:'le petit frère',kind:'Nom'},
        {term:'父母',latin:'fùmǔ',meaning:'les parents',kind:'Nom'},
        {term:'南部',latin:'nánbù',meaning:'le sud',kind:'Nom'},
        {term:'打电话',latin:'dǎ diànhuà',meaning:'téléphoner',kind:'Expression verbale'},
        {term:'周末',latin:'zhōumò',meaning:'le week-end',kind:'Nom'},
        {term:'旅行',latin:'lǚxíng',meaning:'voyager, le voyage',kind:'Verbe / nom'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur compte les membres d’un foyer ?',options:['口','杯','张'],accepted:['口'],explanation:'口 est le classificateur utilisé pour les personnes d’une famille.'},
        {type:'text',question:'Complète : « les parents »',prompt:'___',accepted:['父母'],solution:'父母',explanation:'父母 signifie parents.'},
        {type:'text',question:'Traduis : « téléphoner »',prompt:'___',accepted:['打电话'],solution:'打电话',explanation:'打电话 signifie téléphoner.'},
        {type:'choice',question:'Que signifie 常常 ?',options:['Souvent','Jamais','Demain'],accepted:['Souvent'],explanation:'常常 signifie souvent.'}
      ]
    },
    4: {
      title:'在酒店', setting:'Arriver à la réception d’un hôtel',
      dialogue:[
        {speaker:'客人',original:'你好，请问还有空房间吗？',latin:'Nǐ hǎo, qǐngwèn hái yǒu kōng fángjiān ma?',fr:'Bonjour, excusez-moi, avez-vous encore une chambre libre ?'},
        {speaker:'前台',original:'有的。您要单人间还是双人间？',latin:'Yǒu de. Nín yào dānrénjiān háishi shuāngrénjiān?',fr:'Oui. Vous voulez une chambre simple ou double ?'},
        {speaker:'客人',original:'我要一间双人间，住两晚。',latin:'Wǒ yào yì jiān shuāngrénjiān, zhù liǎng wǎn.',fr:'Je voudrais une chambre double pour deux nuits.'},
        {speaker:'前台',original:'好的。房间里有独立卫生间。',latin:'Hǎo de. Fángjiān lǐ yǒu dúlì wèishēngjiān.',fr:'Très bien. La chambre dispose d’une salle de bains privée.'},
        {speaker:'客人',original:'早餐包括在房费里吗？',latin:'Zǎocān bāokuò zài fángfèi lǐ ma?',fr:'Le petit-déjeuner est-il compris dans le prix de la chambre ?'},
        {speaker:'前台',original:'是的，每天早上七点到十点。',latin:'Shì de, měitiān zǎoshang qī diǎn dào shí diǎn.',fr:'Oui, tous les jours de sept à dix heures du matin.'},
        {speaker:'客人',original:'太好了。电梯在哪里？',latin:'Tài hǎo le. Diàntī zài nǎlǐ?',fr:'Parfait. Où est l’ascenseur ?'},
        {speaker:'前台',original:'在右边，房间在三楼。',latin:'Zài yòubian, fángjiān zài sān lóu.',fr:'À droite, votre chambre est au troisième étage.'},
        {speaker:'客人',original:'我可以用信用卡付款吗？',latin:'Wǒ kěyǐ yòng xìnyòngkǎ fùkuǎn ma?',fr:'Puis-je payer par carte bancaire ?'},
        {speaker:'前台',original:'当然可以。祝您住得愉快！',latin:'Dāngrán kěyǐ. Zhù nín zhù de yúkuài!',fr:'Bien sûr. Bon séjour !'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec 还有…吗',example:'还有空房间吗？',explanation:'还有 signifie « y a-t-il encore ». 吗 forme la question oui/non.'},
        {title:'S’adresser poliment avec 您',example:'您要单人间还是双人间？',explanation:'您 (nín) est la forme polie de 你.'},
        {title:'Compter les chambres avec 间',example:'一间双人间。',explanation:'间 est le classificateur des pièces et des chambres.'},
        {title:'Exprimer une inclusion avec 包括在…里',example:'包括在房费里吗？',explanation:'包括在…里 signifie être compris dans…' },
        {title:'Exprimer une capacité avec 可以 + verbe',example:'我可以用信用卡付款吗？',explanation:'可以 signifie pouvoir / être autorisé à et est suivi du verbe.'}
      ],
      vocabulary:[
        {term:'酒店',latin:'jiǔdiàn',meaning:'l’hôtel',kind:'Nom'},
        {term:'空房间',latin:'kōng fángjiān',meaning:'la chambre libre',kind:'Expression'},
        {term:'前台',latin:'qiántái',meaning:'la réception',kind:'Nom'},
        {term:'单人间',latin:'dānrénjiān',meaning:'la chambre simple',kind:'Nom'},
        {term:'双人间',latin:'shuāngrénjiān',meaning:'la chambre double',kind:'Nom'},
        {term:'卫生间',latin:'wèishēngjiān',meaning:'la salle de bains, les toilettes',kind:'Nom'},
        {term:'早餐',latin:'zǎocān',meaning:'le petit-déjeuner',kind:'Nom'},
        {term:'电梯',latin:'diàntī',meaning:'l’ascenseur',kind:'Nom'},
        {term:'信用卡',latin:'xìnyòngkǎ',meaning:'la carte bancaire',kind:'Nom'},
        {term:'付款',latin:'fùkuǎn',meaning:'payer',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur compte une chambre ?',options:['间','口','杯'],accepted:['间'],explanation:'间 est le classificateur des pièces et chambres.'},
        {type:'text',question:'Complète : « l’hôtel »',prompt:'___',accepted:['酒店'],solution:'酒店',explanation:'酒店 signifie hôtel.'},
        {type:'text',question:'Traduis : « l’ascenseur »',prompt:'___',accepted:['电梯'],solution:'电梯',explanation:'电梯 signifie ascenseur.'},
        {type:'choice',question:'Quel pronom est la forme polie de « tu » ?',options:['您','我','他'],accepted:['您'],explanation:'您 est la forme de politesse.'}
      ]
    },
    5: {
      title:'问路', setting:'Demander son chemin en ville',
      dialogue:[
        {speaker:'游客',original:'请问，地铁站怎么走？',latin:'Qǐngwèn, dìtiězhàn zěnme zǒu?',fr:'Excusez-moi, comment aller à la station de métro ?'},
        {speaker:'路人',original:'一直往前走，到红绿灯左转。',latin:'Yìzhí wǎng qián zǒu, dào hónglǜdēng zuǒ zhuǎn.',fr:'Allez tout droit, puis tournez à gauche au feu.'},
        {speaker:'游客',original:'离这里远吗？',latin:'Lí zhèlǐ yuǎn ma?',fr:'Est-ce loin d’ici ?'},
        {speaker:'路人',original:'不远，走路大概十分钟。',latin:'Bù yuǎn, zǒulù dàgài shí fēnzhōng.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'游客',original:'我需要过马路吗？',latin:'Wǒ xūyào guò mǎlù ma?',fr:'Dois-je traverser la rue ?'},
        {speaker:'路人',original:'需要。过马路以后，你会看到一个大商场。',latin:'Xūyào. Guò mǎlù yǐhòu, nǐ huì kàndào yí ge dà shāngchǎng.',fr:'Oui. Après avoir traversé, tu verras un grand centre commercial.'},
        {speaker:'游客',original:'地铁站在商场旁边吗？',latin:'Dìtiězhàn zài shāngchǎng pángbiān ma?',fr:'La station de métro est-elle à côté du centre commercial ?'},
        {speaker:'路人',original:'对，就在商场后面。',latin:'Duì, jiù zài shāngchǎng hòumiàn.',fr:'Oui, juste derrière le centre commercial.'},
        {speaker:'游客',original:'谢谢你！',latin:'Xièxie nǐ!',fr:'Merci !'},
        {speaker:'路人',original:'不客气，祝你玩得开心！',latin:'Bú kèqi, zhù nǐ wán de kāixīn!',fr:'De rien, bonne visite !'}
      ],
      grammar:[
        {title:'Demander un itinéraire avec 怎么走',example:'地铁站怎么走？',explanation:'怎么走 signifie « comment y aller / quel chemin prendre ».'},
        {title:'Donner une direction avec 一直往前走',example:'一直往前走。',explanation:'一直 signifie tout droit / sans s’arrêter ; 往前 signifie vers l’avant.'},
        {title:'Indiquer une distance avec 离…远吗',example:'离这里远吗？',explanation:'离 introduit le point de référence ; 远吗 demande si c’est loin.'},
        {title:'Exprimer une obligation avec 需要',example:'我需要过马路吗？',explanation:'需要 signifie avoir besoin de / devoir et est suivi du verbe.'},
        {title:'Exprimer une position avec 在…旁边 / 后面',example:'在商场旁边 · 在商场后面。',explanation:'旁边 signifie à côté de ; 后面 signifie derrière.'}
      ],
      vocabulary:[
        {term:'问路',latin:'wèn lù',meaning:'demander son chemin',kind:'Expression'},
        {term:'游客',latin:'yóukè',meaning:'le touriste',kind:'Nom'},
        {term:'地铁站',latin:'dìtiězhàn',meaning:'la station de métro',kind:'Nom'},
        {term:'一直',latin:'yìzhí',meaning:'tout droit, continuellement',kind:'Adverbe'},
        {term:'红绿灯',latin:'hónglǜdēng',meaning:'le feu de circulation',kind:'Nom'},
        {term:'左转',latin:'zuǒ zhuǎn',meaning:'tourner à gauche',kind:'Expression'},
        {term:'走路',latin:'zǒulù',meaning:'marcher, à pied',kind:'Verbe'},
        {term:'过马路',latin:'guò mǎlù',meaning:'traverser la rue',kind:'Expression'},
        {term:'旁边',latin:'pángbiān',meaning:'à côté',kind:'Nom localisateur'},
        {term:'后面',latin:'hòumiàn',meaning:'derrière',kind:'Nom localisateur'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie 地铁站 ?',options:['La station de métro','La gare','Le centre commercial'],accepted:['La station de métro'],explanation:'地铁站 signifie station de métro.'},
        {type:'text',question:'Complète : « à côté »',prompt:'___',accepted:['旁边'],solution:'旁边',explanation:'旁边 signifie à côté.'},
        {type:'text',question:'Traduis : « traverser la rue »',prompt:'___ ___',accepted:['过马路'],solution:'过马路',explanation:'过马路 signifie traverser la rue.'},
        {type:'choice',question:'Quel mot signifie « derrière » ?',options:['后面','前面','旁边'],accepted:['后面'],explanation:'后面 signifie derrière.'}
      ]
    }
  }
};
