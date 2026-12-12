export const chineseA1Lessons = {
  A1: {
    1: {
      title:'在餐厅点菜', setting:'Commander un repas dans un restaurant',
      dialogue:[
        {speaker:'服务员',original:'晚上好！几位？',latin:'Wǎnshang hǎo! Jǐ wèi?',fr:'Bonsoir ! Vous êtes combien ?'},
        {speaker:'客人',original:'两位。我们想坐在窗户旁边。',latin:'Liǎng wèi. Wǒmen xiǎng zuò zài chuānghu pángbiān.',fr:'Deux personnes. Nous aimerions nous asseoir près de la fenêtre.'},
        {speaker:'服务员',original:'没问题。这是菜单。',latin:'Méi wèntí. Zhè shì càidān.',fr:'Pas de problème. Voici le menu.'},
        {speaker:'客人',original:'你们有什么推荐的菜？',latin:'Nǐmen yǒu shénme tuījiàn de cài?',fr:'Quels plats recommandez-vous ?'},
        {speaker:'服务员',original:'红烧鱼和宫保鸡丁都很受欢迎。',latin:'Hóngshāo yú hé gōngbǎo jīdīng dōu hěn shòu huānyíng.',fr:'Le poisson braisé et le poulet Gong Bao sont très appréciés.'},
        {speaker:'客人',original:'那我们要一份宫保鸡丁和两碗米饭。',latin:'Nà wǒmen yào yí fèn gōngbǎo jīdīng hé liǎng wǎn mǐfàn.',fr:'Alors nous prendrons une portion de poulet Gong Bao et deux bols de riz.'},
        {speaker:'服务员',original:'好的。需要喝点什么？',latin:'Hǎo de. Xūyào hē diǎn shénme?',fr:'Très bien. Désirez-vous quelque chose à boire ?'},
        {speaker:'客人',original:'来一壶茶吧。',latin:'Lái yì hú chá ba.',fr:'Apportez une théière de thé.'},
        {speaker:'服务员',original:'好的，请稍等。',latin:'Hǎo de, qǐng shāo děng.',fr:'Très bien, veuillez patienter un instant.'},
        {speaker:'客人',original:'谢谢。',latin:'Xièxie.',fr:'Merci.'}
      ],
      grammar:[
        {title:'Demander le nombre de personnes avec 几位',example:'几位？',explanation:'位 est un classificateur poli pour les personnes. 几位 demande combien de personnes.'},
        {title:'Exprimer une préférence avec 想 + verbe',example:'我们想坐在窗户旁边。',explanation:'想 signifie vouloir / souhaiter. 坐在 indique s’asseoir à un endroit.'},
        {title:'Demander une recommandation avec 有什么推荐的',example:'你们有什么推荐的菜？',explanation:'推荐 signifie recommander. 的 relie l’expression à 菜, les plats.'},
        {title:'Commander avec 一份 / 两碗',example:'一份宫保鸡丁，两碗米饭。',explanation:'份 est le classificateur des portions ; 碗 celui des bols.'},
        {title:'Faire une suggestion avec 吧',example:'来一壶茶吧。',explanation:'吧 en fin de phrase adoucit une suggestion ou une demande.'}
      ],
      vocabulary:[
        {term:'餐厅',latin:'cāntīng',meaning:'le restaurant',kind:'Nom'},
        {term:'位',latin:'wèi',meaning:'classificateur poli pour une personne',kind:'Classificateur'},
        {term:'窗户',latin:'chuānghu',meaning:'la fenêtre',kind:'Nom'},
        {term:'菜单',latin:'càidān',meaning:'le menu',kind:'Nom'},
        {term:'推荐',latin:'tuījiàn',meaning:'recommander',kind:'Verbe'},
        {term:'菜',latin:'cài',meaning:'le plat, le légume',kind:'Nom'},
        {term:'受欢迎',latin:'shòu huānyíng',meaning:'être apprécié',kind:'Expression'},
        {term:'一份',latin:'yí fèn',meaning:'une portion',kind:'Classificateur'},
        {term:'米饭',latin:'mǐfàn',meaning:'le riz cuit',kind:'Nom'},
        {term:'一壶茶',latin:'yì hú chá',meaning:'une théière de thé',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur poli compte les personnes ?',options:['位','份','碗'],accepted:['位'],explanation:'位 est un classificateur poli pour les personnes.'},
        {type:'text',question:'Complète : « le menu »',prompt:'___',accepted:['菜单'],solution:'菜单',explanation:'菜单 signifie menu.'},
        {type:'text',question:'Traduis : « recommander »',prompt:'___',accepted:['推荐'],solution:'推荐',explanation:'推荐 signifie recommander.'},
        {type:'choice',question:'Quel classificateur compte les bols ?',options:['碗','份','位'],accepted:['碗'],explanation:'碗 compte les bols.'}
      ]
    },
    2: {
      title:'在商店买东西', setting:'Acheter un vêtement dans un magasin',
      dialogue:[
        {speaker:'店员',original:'您好！请问您想买什么？',latin:'Nín hǎo! Qǐngwèn nín xiǎng mǎi shénme?',fr:'Bonjour ! Que souhaitez-vous acheter ?'},
        {speaker:'顾客',original:'我想买一件外套。',latin:'Wǒ xiǎng mǎi yí jiàn wàitào.',fr:'Je voudrais acheter un manteau.'},
        {speaker:'店员',original:'您喜欢什么颜色？',latin:'Nín xǐhuan shénme yánsè?',fr:'Quelle couleur aimez-vous ?'},
        {speaker:'顾客',original:'我喜欢黑色或者深蓝色。',latin:'Wǒ xǐhuan hēisè huòzhě shēn lánsè.',fr:'J’aime le noir ou le bleu foncé.'},
        {speaker:'店员',original:'这两种颜色都有。您穿多大码？',latin:'Zhè liǎng zhǒng yánsè dōu yǒu. Nín chuān duō dà mǎ?',fr:'Nous avons ces deux couleurs. Quelle taille faites-vous ?'},
        {speaker:'顾客',original:'我平时穿中码，可以试一下吗？',latin:'Wǒ píngshí chuān zhōng mǎ, kěyǐ shì yíxià ma?',fr:'Je porte habituellement du M. Puis-je essayer ?'},
        {speaker:'店员',original:'当然可以，试衣间在那边。',latin:'Dāngrán kěyǐ, shìyījiān zài nàbiān.',fr:'Bien sûr, la cabine d’essayage est là-bas.'},
        {speaker:'顾客',original:'这件很合适。多少钱？',latin:'Zhè jiàn hěn héshì. Duōshao qián?',fr:'Ce manteau me va très bien. Combien coûte-t-il ?'},
        {speaker:'店员',original:'三百八十块，今天打九折。',latin:'Sān bǎi bāshí kuài, jīntiān dǎ jiǔ zhé.',fr:'Trois cent quatre-vingts yuans, avec dix pour cent de réduction aujourd’hui.'},
        {speaker:'顾客',original:'好，我买了。',latin:'Hǎo, wǒ mǎi le.',fr:'Très bien, je le prends.'}
      ],
      grammar:[
        {title:'Compter les vêtements avec 件',example:'一件外套。',explanation:'件 est le classificateur des vêtements et de nombreux objets.'},
        {title:'Exprimer une alternative avec 或者',example:'黑色或者深蓝色。',explanation:'或者 signifie ou dans une phrase affirmative.'},
        {title:'Exprimer une habitude avec 平时',example:'我平时穿中码。',explanation:'平时 signifie habituellement / d’ordinaire.'},
        {title:'Demander la permission avec 可以…吗',example:'可以试一下吗？',explanation:'可以…吗 demande si quelque chose est possible ou autorisé.'},
        {title:'Exprimer une réduction avec 打折',example:'今天打九折。',explanation:'打九折 signifie payer 90 % du prix, donc bénéficier de 10 % de réduction.'}
      ],
      vocabulary:[
        {term:'商店',latin:'shāngdiàn',meaning:'le magasin',kind:'Nom'},
        {term:'外套',latin:'wàitào',meaning:'le manteau, la veste',kind:'Nom'},
        {term:'颜色',latin:'yánsè',meaning:'la couleur',kind:'Nom'},
        {term:'黑色',latin:'hēisè',meaning:'noir',kind:'Adjectif'},
        {term:'深蓝色',latin:'shēn lánsè',meaning:'bleu foncé',kind:'Adjectif'},
        {term:'平时',latin:'píngshí',meaning:'habituellement',kind:'Adverbe'},
        {term:'中码',latin:'zhōng mǎ',meaning:'taille moyenne',kind:'Expression'},
        {term:'试衣间',latin:'shìyījiān',meaning:'la cabine d’essayage',kind:'Nom'},
        {term:'合适',latin:'héshì',meaning:'adapté, convenable',kind:'Adjectif'},
        {term:'打折',latin:'dǎ zhé',meaning:'faire une réduction',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur compte les vêtements ?',options:['件','杯','口'],accepted:['件'],explanation:'件 est le classificateur des vêtements.'},
        {type:'text',question:'Complète : « la couleur »',prompt:'___',accepted:['颜色'],solution:'颜色',explanation:'颜色 signifie couleur.'},
        {type:'text',question:'Traduis : « habituellement »',prompt:'___',accepted:['平时'],solution:'平时',explanation:'平时 signifie habituellement.'},
        {type:'choice',question:'Que signifie 打九折 ?',options:['10 % de réduction','90 % de réduction','Aucune réduction'],accepted:['10 % de réduction'],explanation:'打九折 signifie payer 90 % du prix.'}
      ]
    },
    3: {
      title:'坐火车去上海', setting:'Acheter un billet de train',
      dialogue:[
        {speaker:'旅客',original:'你好，我想买一张去上海的火车票。',latin:'Nǐ hǎo, wǒ xiǎng mǎi yì zhāng qù Shànghǎi de huǒchē piào.',fr:'Bonjour, je voudrais acheter un billet de train pour Shanghai.'},
        {speaker:'售票员',original:'您想买哪一天的票？',latin:'Nín xiǎng mǎi nǎ yì tiān de piào?',fr:'Pour quel jour souhaitez-vous le billet ?'},
        {speaker:'旅客',original:'星期五早上。',latin:'Xīngqīwǔ zǎoshang.',fr:'Vendredi matin.'},
        {speaker:'售票员',original:'您想坐高铁还是普通列车？',latin:'Nín xiǎng zuò gāotiě háishi pǔtōng lièchē?',fr:'Vous souhaitez prendre le train à grande vitesse ou le train classique ?'},
        {speaker:'旅客',original:'高铁要多长时间？',latin:'Gāotiě yào duō cháng shíjiān?',fr:'Combien de temps faut-il en train à grande vitesse ?'},
        {speaker:'售票员',original:'大约五个小时，比普通列车快很多。',latin:'Dàyuē wǔ ge xiǎoshí, bǐ pǔtōng lièchē kuài hěn duō.',fr:'Environ cinq heures, beaucoup plus rapide que le train classique.'},
        {speaker:'旅客',original:'那我要一张二等座。',latin:'Nà wǒ yào yì zhāng èrděngzuò.',fr:'Alors je voudrais une place en deuxième classe.'},
        {speaker:'售票员',original:'请出示您的身份证。',latin:'Qǐng chūshì nín de shēnfènzhèng.',fr:'Veuillez présenter votre carte d’identité.'},
        {speaker:'旅客',original:'给您。请问，火车几点出发？',latin:'Gěi nín. Qǐngwèn, huǒchē jǐ diǎn chūfā?',fr:'La voici. À quelle heure part le train ?'},
        {speaker:'售票员',original:'早上八点十五分。祝您旅途愉快！',latin:'Zǎoshang bā diǎn shíwǔ fēn. Zhù nín lǚtú yúkuài!',fr:'À huit heures quinze. Bon voyage !'}
      ],
      grammar:[
        {title:'Compter les billets avec 张',example:'一张火车票。',explanation:'张 est le classificateur utilisé pour les objets plats, comme les billets.'},
        {title:'Exprimer une destination avec 去',example:'去上海的火车票。',explanation:'去 signifie aller vers. Il précède la destination.'},
        {title:'Exprimer une comparaison avec 比',example:'比普通列车快很多。',explanation:'比 introduit le deuxième terme de comparaison : A 比 B + adjectif.'},
        {title:'Exprimer une durée avec 多长时间',example:'要多长时间？',explanation:'多长时间 signifie combien de temps.'},
        {title:'Demander une heure avec 几点',example:'火车几点出发？',explanation:'几点 demande à quelle heure. 出发 signifie partir.'}
      ],
      vocabulary:[
        {term:'火车',latin:'huǒchē',meaning:'le train',kind:'Nom'},
        {term:'火车票',latin:'huǒchē piào',meaning:'le billet de train',kind:'Nom'},
        {term:'星期五',latin:'xīngqīwǔ',meaning:'vendredi',kind:'Nom'},
        {term:'高铁',latin:'gāotiě',meaning:'le train à grande vitesse',kind:'Nom'},
        {term:'普通',latin:'pǔtōng',meaning:'ordinaire, classique',kind:'Adjectif'},
        {term:'列车',latin:'lièchē',meaning:'le train',kind:'Nom'},
        {term:'大约',latin:'dàyuē',meaning:'environ',kind:'Adverbe'},
        {term:'二等座',latin:'èrděngzuò',meaning:'la deuxième classe',kind:'Nom'},
        {term:'身份证',latin:'shēnfènzhèng',meaning:'la carte d’identité',kind:'Nom'},
        {term:'出发',latin:'chūfā',meaning:'partir',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur compte un billet ?',options:['张','件','间'],accepted:['张'],explanation:'张 est le classificateur des objets plats comme les billets.'},
        {type:'text',question:'Complète : « le train »',prompt:'___',accepted:['火车'],solution:'火车',explanation:'火车 signifie train.'},
        {type:'text',question:'Traduis : « partir »',prompt:'___',accepted:['出发'],solution:'出发',explanation:'出发 signifie partir.'},
        {type:'choice',question:'Quel mot introduit une comparaison ?',options:['比','因为','如果'],accepted:['比'],explanation:'比 introduit le deuxième terme de comparaison.'}
      ]
    },
    4: {
      title:'我的工作', setting:'Parler de son travail et de ses horaires',
      dialogue:[
        {speaker:'小王',original:'你现在在哪里工作？',latin:'Nǐ xiànzài zài nǎlǐ gōngzuò?',fr:'Où travailles-tu actuellement ?'},
        {speaker:'安娜',original:'我在一家医院工作。',latin:'Wǒ zài yì jiā yīyuàn gōngzuò.',fr:'Je travaille dans un hôpital.'},
        {speaker:'小王',original:'你是医生吗？',latin:'Nǐ shì yīshēng ma?',fr:'Es-tu médecin ?'},
        {speaker:'安娜',original:'不是，我是护士。',latin:'Bú shì, wǒ shì hùshi.',fr:'Non, je suis infirmière.'},
        {speaker:'小王',original:'你每天几点上班？',latin:'Nǐ měitiān jǐ diǎn shàngbān?',fr:'À quelle heure commences-tu le travail chaque jour ?'},
        {speaker:'安娜',original:'我早上七点半上班，下午三点下班。',latin:'Wǒ zǎoshang qī diǎn bàn shàngbān, xiàwǔ sān diǎn xiàbān.',fr:'Je commence à sept heures et demie et je termine à quinze heures.'},
        {speaker:'小王',original:'你喜欢你的工作吗？',latin:'Nǐ xǐhuan nǐ de gōngzuò ma?',fr:'Aimes-tu ton travail ?'},
        {speaker:'安娜',original:'喜欢。虽然有时候很忙，但是很有意思。',latin:'Xǐhuan. Suīrán yǒu shíhou hěn máng, dànshì hěn yǒu yìsi.',fr:'Oui. Même si je suis parfois très occupée, c’est intéressant.'},
        {speaker:'小王',original:'你下班以后做什么？',latin:'Nǐ xiàbān yǐhòu zuò shénme?',fr:'Que fais-tu après le travail ?'},
        {speaker:'安娜',original:'我通常回家做饭，然后看一会儿书。',latin:'Wǒ tōngcháng huí jiā zuò fàn, ránhòu kàn yíhuìr shū.',fr:'En général, je rentre préparer le repas, puis je lis un peu.'}
      ],
      grammar:[
        {title:'Indiquer un lieu de travail avec 在',example:'我在一家医院工作。',explanation:'在 + lieu + verbe indique où se déroule l’action.'},
        {title:'Compter les établissements avec 家',example:'一家医院。',explanation:'家 est le classificateur des entreprises, magasins et établissements.'},
        {title:'Exprimer une fréquence avec 每天',example:'你每天几点上班？',explanation:'每天 signifie chaque jour et se place avant le verbe.'},
        {title:'Exprimer une concession avec 虽然…但是…',example:'虽然很忙，但是很有意思。',explanation:'虽然…但是… signifie bien que… cependant… et relie deux propositions contrastées.'},
        {title:'Exprimer une succession avec 然后',example:'做饭，然后看书。',explanation:'然后 signifie ensuite / puis et organise les actions.'}
      ],
      vocabulary:[
        {term:'工作',latin:'gōngzuò',meaning:'le travail, travailler',kind:'Nom / verbe'},
        {term:'医院',latin:'yīyuàn',meaning:'l’hôpital',kind:'Nom'},
        {term:'医生',latin:'yīshēng',meaning:'le médecin',kind:'Nom'},
        {term:'护士',latin:'hùshi',meaning:'l’infirmier / l’infirmière',kind:'Nom'},
        {term:'每天',latin:'měitiān',meaning:'chaque jour',kind:'Adverbe'},
        {term:'上班',latin:'shàngbān',meaning:'commencer le travail',kind:'Verbe'},
        {term:'下班',latin:'xiàbān',meaning:'terminer le travail',kind:'Verbe'},
        {term:'虽然',latin:'suīrán',meaning:'bien que',kind:'Conjonction'},
        {term:'通常',latin:'tōngcháng',meaning:'habituellement',kind:'Adverbe'},
        {term:'然后',latin:'ránhòu',meaning:'ensuite',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel classificateur compte un hôpital ou une entreprise ?',options:['家','张','杯'],accepted:['家'],explanation:'家 est le classificateur des établissements.'},
        {type:'text',question:'Complète : « l’hôpital »',prompt:'___',accepted:['医院'],solution:'医院',explanation:'医院 signifie hôpital.'},
        {type:'text',question:'Traduis : « ensuite »',prompt:'___',accepted:['然后'],solution:'然后',explanation:'然后 signifie ensuite.'},
        {type:'choice',question:'Quelle structure exprime une concession ?',options:['虽然…但是…','因为…所以…','一边…一边…'],accepted:['虽然…但是…'],explanation:'虽然…但是… signifie bien que… cependant…'}
      ]
    },
    5: {
      title:'周末去爬山', setting:'Organiser une randonnée avec des amis',
      dialogue:[
        {speaker:'小陈',original:'这个周末你有什么计划？',latin:'Zhège zhōumò nǐ yǒu shénme jìhuà?',fr:'Quels sont tes projets pour ce week-end ?'},
        {speaker:'小林',original:'我想和朋友一起去爬山。',latin:'Wǒ xiǎng hé péngyou yìqǐ qù páshān.',fr:'Je voudrais aller faire une randonnée avec des amis.'},
        {speaker:'小陈',original:'你们准备去哪里？',latin:'Nǐmen zhǔnbèi qù nǎlǐ?',fr:'Où comptez-vous aller ?'},
        {speaker:'小林',original:'我们想去郊外的一座山。',latin:'Wǒmen xiǎng qù jiāowài de yí zuò shān.',fr:'Nous voulons aller sur une montagne à la campagne.'},
        {speaker:'小陈',original:'要走多长时间？',latin:'Yào zǒu duō cháng shíjiān?',fr:'Combien de temps faudra-t-il marcher ?'},
        {speaker:'小林',original:'大概三个小时，中间可以休息一次。',latin:'Dàgài sān ge xiǎoshí, zhōngjiān kěyǐ xiūxi yí cì.',fr:'Environ trois heures, avec une pause au milieu.'},
        {speaker:'小陈',original:'天气预报怎么样？',latin:'Tiānqì yùbào zěnmeyàng?',fr:'Que dit la météo ?'},
        {speaker:'小林',original:'星期六天气很好，但是早上有点儿冷。',latin:'Xīngqīliù tiānqì hěn hǎo, dànshì zǎoshang yǒudiǎnr lěng.',fr:'Samedi, il fera beau, mais il fera un peu froid le matin.'},
        {speaker:'小陈',original:'记得带水和一件外套。',latin:'Jìde dài shuǐ hé yí jiàn wàitào.',fr:'Pense à prendre de l’eau et une veste.'},
        {speaker:'小林',original:'没问题。我们星期六早上七点出发。',latin:'Méi wèntí. Wǒmen xīngqīliù zǎoshang qī diǎn chūfā.',fr:'Pas de problème. Nous partons samedi à sept heures du matin.'}
      ],
      grammar:[
        {title:'Parler d’un projet avec 有什么计划',example:'你有什么计划？',explanation:'计划 signifie projet / plan. 有什么计划 demande quels sont les projets.'},
        {title:'Exprimer une activité commune avec 和…一起',example:'和朋友一起去爬山。',explanation:'和 signifie avec ; 一起 signifie ensemble.'},
        {title:'Exprimer une durée avec 多长时间',example:'要走多长时间？',explanation:'多长时间 demande combien de temps.'},
        {title:'Exprimer une possibilité avec 可以',example:'中间可以休息一次。',explanation:'可以 signifie pouvoir / être possible.'},
        {title:'Donner un conseil avec 记得 + verbe',example:'记得带水。',explanation:'记得 signifie se souvenir de / penser à. Il est suivi du verbe.'}
      ],
      vocabulary:[
        {term:'周末',latin:'zhōumò',meaning:'le week-end',kind:'Nom'},
        {term:'计划',latin:'jìhuà',meaning:'le projet, le plan',kind:'Nom'},
        {term:'朋友',latin:'péngyou',meaning:'l’ami',kind:'Nom'},
        {term:'一起',latin:'yìqǐ',meaning:'ensemble',kind:'Adverbe'},
        {term:'爬山',latin:'páshān',meaning:'faire de la randonnée',kind:'Verbe'},
        {term:'郊外',latin:'jiāowài',meaning:'la campagne, la périphérie',kind:'Nom'},
        {term:'休息',latin:'xiūxi',meaning:'se reposer, la pause',kind:'Verbe / nom'},
        {term:'天气预报',latin:'tiānqì yùbào',meaning:'la météo',kind:'Nom'},
        {term:'有点儿',latin:'yǒudiǎnr',meaning:'un peu',kind:'Expression'},
        {term:'记得',latin:'jìde',meaning:'se souvenir, penser à',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « ensemble avec » ?',options:['和…一起','虽然…但是…','然后'],accepted:['和…一起'],explanation:'和…一起 signifie avec… ensemble.'},
        {type:'text',question:'Complète : « faire de la randonnée »',prompt:'___',accepted:['爬山'],solution:'爬山',explanation:'爬山 signifie faire de la randonnée en montagne.'},
        {type:'text',question:'Traduis : « la météo »',prompt:'___',accepted:['天气预报'],solution:'天气预报',explanation:'天气预报 signifie prévisions météo.'},
        {type:'choice',question:'Que signifie 记得 ?',options:['Penser à / se souvenir','Partir','Se reposer'],accepted:['Penser à / se souvenir'],explanation:'记得 signifie se souvenir ou penser à faire quelque chose.'}
      ]
    }
  }
};
