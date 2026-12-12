export const japaneseLessons = {
  A0: {
    1: {
      title:'はじめまして', setting:'Première rencontre à Kyoto',
      dialogue:[
        {speaker:'あき',original:'こんにちは。',latin:'Konnichiwa.',fr:'Bonjour.'},
        {speaker:'ルイ',original:'こんにちは。',latin:'Konnichiwa.',fr:'Bonjour.'},
        {speaker:'あき',original:'お名前は何ですか。',latin:'Onamae wa nan desu ka.',fr:'Comment vous appelez-vous ?'},
        {speaker:'ルイ',original:'ルイです。',latin:'Rui desu.',fr:'Je m’appelle Louis.'},
        {speaker:'あき',original:'フランス人ですか。',latin:'Furansujin desu ka.',fr:'Êtes-vous français ?'},
        {speaker:'ルイ',original:'はい、フランス人です。',latin:'Hai, Furansujin desu.',fr:'Oui, je suis français.'},
        {speaker:'あき',original:'日本語を話しますか。',latin:'Nihongo o hanashimasu ka.',fr:'Parlez-vous japonais ?'},
        {speaker:'ルイ',original:'少し話します。',latin:'Sukoshi hanashimasu.',fr:'J’en parle un peu.'},
        {speaker:'あき',original:'そうですか。よろしくお願いします。',latin:'Sō desu ka. Yoroshiku onegaishimasu.',fr:'Je vois. Enchantée.'},
        {speaker:'ルイ',original:'こちらこそ、よろしくお願いします。',latin:'Kochira koso, yoroshiku onegaishimasu.',fr:'Enchanté également.'}
      ],
      grammar:[
        {title:'La particule は pour le thème',example:'お名前は何ですか。',explanation:'は (wa) indique le thème de la phrase. Elle s’écrit は mais se prononce wa.'},
        {title:'Former une question avec か',example:'フランス人ですか。',explanation:'か placé à la fin transforme une phrase polie en question, sans changer l’ordre des mots.'},
        {title:'La copule polie です',example:'フランス人です。',explanation:'です (desu) correspond à « être » dans une phrase nominale polie. Elle se place après le nom ou l’adjectif.'},
        {title:'La réponse affirmative はい',example:'はい、フランス人です。',explanation:'はい signifie « oui ». On reprend souvent ensuite l’information principale de la question.'},
        {title:'La particule を pour le complément',example:'日本語を話します。',explanation:'を (o) marque le complément d’objet direct. Elle s’écrit を et se prononce o.'}
      ],
      vocabulary:[
        {term:'こんにちは',latin:'konnichiwa',meaning:'bonjour',kind:'Salutation'},
        {term:'お名前',latin:'onamae',meaning:'le nom (forme polie)',kind:'Nom'},
        {term:'何',latin:'nan',meaning:'quoi, quel',kind:'Pronom interrogatif'},
        {term:'です',latin:'desu',meaning:'être (forme polie)',kind:'Copule'},
        {term:'フランス人',latin:'furansujin',meaning:'Français(e)',kind:'Nom'},
        {term:'日本語',latin:'nihongo',meaning:'la langue japonaise',kind:'Nom'},
        {term:'話します',latin:'hanashimasu',meaning:'parler (poli)',kind:'Verbe'},
        {term:'少し',latin:'sukoshi',meaning:'un peu',kind:'Adverbe'},
        {term:'よろしくお願いします',latin:'yoroshiku onegaishimasu',meaning:'enchanté / je compte sur vous',kind:'Expression'},
        {term:'こちらこそ',latin:'kochira koso',meaning:'moi également',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie こんにちは ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'こんにちは est une salutation utilisée pendant la journée.'},
        {type:'text',question:'Complétez : « Je suis français. »',prompt:'フランス人___。',accepted:['です'],solution:'です',explanation:'です est la copule polie.'},
        {type:'text',question:'Traduisez : « un peu »',prompt:'___',accepted:['少し'],solution:'少し',explanation:'少し se lit sukoshi et signifie un peu.'},
        {type:'choice',question:'Quelle particule marque le complément d’objet ?',options:['を','は','か'],accepted:['を'],explanation:'を marque le complément d’objet direct.'}
      ]
    },
    2: {
      title:'わたしの家族', setting:'Présenter sa famille à un nouvel ami',
      dialogue:[
        {speaker:'みか',original:'ご家族は何人ですか。',latin:'Gokazoku wa nan-nin desu ka.',fr:'Combien êtes-vous dans votre famille ?'},
        {speaker:'アレックス',original:'四人です。',latin:'Yonin desu.',fr:'Nous sommes quatre.'},
        {speaker:'みか',original:'お父さんとお母さんがいますか。',latin:'Otōsan to okāsan ga imasu ka.',fr:'Avez-vous un père et une mère ?'},
        {speaker:'アレックス',original:'はい。それから、妹が一人います。',latin:'Hai. Sorekara, imōto ga hitori imasu.',fr:'Oui. Et j’ai aussi une petite sœur.'},
        {speaker:'みか',original:'妹さんは何歳ですか。',latin:'Imōto-san wa nan-sai desu ka.',fr:'Quel âge a votre petite sœur ?'},
        {speaker:'アレックス',original:'十五歳です。',latin:'Jūgo-sai desu.',fr:'Elle a quinze ans.'},
        {speaker:'みか',original:'お兄さんもいますか。',latin:'Oniisan mo imasu ka.',fr:'Avez-vous aussi un grand frère ?'},
        {speaker:'アレックス',original:'いいえ、兄弟は妹だけです。',latin:'Iie, kyōdai wa imōto dake desu.',fr:'Non, je n’ai que ma petite sœur comme frère ou sœur.'},
        {speaker:'みか',original:'そうですか。家族は近くに住んでいますか。',latin:'Sō desu ka. Kazoku wa chikaku ni sunde imasu ka.',fr:'Je vois. Votre famille habite-t-elle près d’ici ?'},
        {speaker:'アレックス',original:'いいえ、フランスに住んでいます。',latin:'Iie, Furansu ni sunde imasu.',fr:'Non, elle habite en France.'}
      ],
      grammar:[
        {title:'Compter les personnes avec 人',example:'四人です。',explanation:'Le compteur 人 (にん, nin) sert à compter les personnes. Deux personnes se dit 二人 (ふたり), quatre personnes 四人 (よにん).'},
        {title:'La particule と pour « et »',example:'お父さんとお母さん',explanation:'と relie des noms dans une énumération : « le père et la mère ».'},
        {title:'La particule が avec います',example:'妹が一人います。',explanation:'います s’emploie pour l’existence ou la présence d’êtres animés. が marque ici ce qui existe.'},
        {title:'Demander l’âge avec 何歳',example:'妹さんは何歳ですか。',explanation:'何歳 (なんさい) signifie « quel âge ». Le compteur 歳 (さい) sert à exprimer l’âge.'},
        {title:'La particule だけ pour « seulement »',example:'妹だけです。',explanation:'だけ se place après le mot concerné et signifie « seulement / ne… que ».'}
      ],
      vocabulary:[
        {term:'家族',latin:'kazoku',meaning:'la famille',kind:'Nom'},
        {term:'何人',latin:'nan-nin',meaning:'combien de personnes',kind:'Expression interrogative'},
        {term:'お父さん',latin:'otōsan',meaning:'le père',kind:'Nom respectueux'},
        {term:'お母さん',latin:'okāsan',meaning:'la mère',kind:'Nom respectueux'},
        {term:'妹',latin:'imōto',meaning:'la petite sœur',kind:'Nom'},
        {term:'兄',latin:'ani',meaning:'le grand frère (le sien)',kind:'Nom'},
        {term:'兄弟',latin:'kyōdai',meaning:'les frères et sœurs',kind:'Nom'},
        {term:'十五歳',latin:'jūgo-sai',meaning:'quinze ans',kind:'Âge'},
        {term:'近く',latin:'chikaku',meaning:'près',kind:'Adverbe'},
        {term:'住んでいます',latin:'sunde imasu',meaning:'habiter (état durable)',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « quatre personnes » ?',options:['四人','四歳','四本'],accepted:['四人'],explanation:'四人 se lit yonin et compte quatre personnes.'},
        {type:'text',question:'Complétez : « J’ai une petite sœur. »',prompt:'妹が一人___。',accepted:['います'],solution:'います',explanation:'います exprime la présence ou l’existence d’un être animé.'},
        {type:'text',question:'Traduisez : « seulement ma petite sœur »',prompt:'妹___',accepted:['だけ'],solution:'だけ',explanation:'だけ signifie seulement.'},
        {type:'choice',question:'Quelle particule relie « le père et la mère » ?',options:['と','が','を'],accepted:['と'],explanation:'と relie deux noms dans une énumération.'}
      ]
    },
    3: {
      title:'カフェで注文する', setting:'Dans un café de Tokyo',
      dialogue:[
        {speaker:'店員',original:'いらっしゃいませ。',latin:'Irasshaimase.',fr:'Bienvenue.'},
        {speaker:'客',original:'こんにちは。コーヒーを一つお願いします。',latin:'Konnichiwa. Kōhī o hitotsu onegaishimasu.',fr:'Bonjour. Un café, s’il vous plaît.'},
        {speaker:'店員',original:'ホットですか、アイスですか。',latin:'Hotto desu ka, aisu desu ka.',fr:'Chaud ou glacé ?'},
        {speaker:'客',original:'ホットでお願いします。',latin:'Hotto de onegaishimasu.',fr:'Chaud, s’il vous plaît.'},
        {speaker:'店員',original:'砂糖とミルクはいかがですか。',latin:'Satō to miruku wa ikaga desu ka.',fr:'Du sucre et du lait ?'},
        {speaker:'客',original:'砂糖は入れないでください。ミルクは少しお願いします。',latin:'Satō wa irenaide kudasai. Miruku wa sukoshi onegaishimasu.',fr:'Sans sucre, s’il vous plaît. Un peu de lait.'},
        {speaker:'店員',original:'かしこまりました。店内でお召し上がりですか。',latin:'Kashikomarimashita. Tennai de omeshiagari desu ka.',fr:'Très bien. Vous consommez sur place ?'},
        {speaker:'客',original:'はい、ここで飲みます。',latin:'Hai, koko de nomimasu.',fr:'Oui, je le bois ici.'},
        {speaker:'店員',original:'四百五十円です。',latin:'Yonhyaku gojū-en desu.',fr:'Cela fait 450 yens.'},
        {speaker:'客',original:'はい、どうぞ。ありがとうございます。',latin:'Hai, dōzo. Arigatō gozaimasu.',fr:'Voilà. Merci beaucoup.'}
      ],
      grammar:[
        {title:'Commander avec を一つお願いします',example:'コーヒーを一つお願いします。',explanation:'を marque l’objet commandé ; 一つ est le compteur général pour un objet.'},
        {title:'Choisir avec ですか',example:'ホットですか、アイスですか。',explanation:'Répéter ですか après deux possibilités permet de demander « A ou B ? ».'},
        {title:'Exprimer une manière avec で',example:'ホットでお願いします。',explanation:'で indique ici la modalité souhaitée : « chaud, s’il vous plaît ».'},
        {title:'Demander de ne pas faire avec ないでください',example:'砂糖は入れないでください。',explanation:'ないでください est la forme négative en てください : « veuillez ne pas… ».'},
        {title:'Le lieu de l’action avec で',example:'ここで飲みます。',explanation:'で indique le lieu où se déroule une action. Il se distingue de に, souvent utilisé avec un lieu d’existence ou une destination.'}
      ],
      vocabulary:[
        {term:'いらっしゃいませ',latin:'irasshaimase',meaning:'bienvenue (formule commerciale)',kind:'Expression'},
        {term:'コーヒー',latin:'kōhī',meaning:'le café',kind:'Nom'},
        {term:'ホット',latin:'hotto',meaning:'chaud',kind:'Adjectif emprunté'},
        {term:'アイス',latin:'aisu',meaning:'glacé',kind:'Adjectif emprunté'},
        {term:'砂糖',latin:'satō',meaning:'le sucre',kind:'Nom'},
        {term:'ミルク',latin:'miruku',meaning:'le lait',kind:'Nom'},
        {term:'入れる',latin:'ireru',meaning:'mettre, ajouter',kind:'Verbe'},
        {term:'店内',latin:'tennai',meaning:'à l’intérieur du magasin',kind:'Nom'},
        {term:'飲みます',latin:'nomimasu',meaning:'boire (poli)',kind:'Verbe'},
        {term:'どうぞ',latin:'dōzo',meaning:'tenez / je vous en prie',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle formule signifie « sans sucre, s’il vous plaît » ?',options:['砂糖は入れないでください','砂糖を一つください','砂糖はいかがですか'],accepted:['砂糖は入れないでください'],explanation:'入れないでください demande de ne pas ajouter le sucre.'},
        {type:'text',question:'Complétez : « Je bois ici. »',prompt:'ここ___飲みます。',accepted:['で'],solution:'で',explanation:'で marque le lieu où se déroule l’action.'},
        {type:'text',question:'Traduisez : « le sucre »',prompt:'___',accepted:['砂糖'],solution:'砂糖',explanation:'砂糖 se lit satō.'},
        {type:'choice',question:'Que signifie いらっしゃいませ ?',options:['Bienvenue','Merci','Au revoir'],accepted:['Bienvenue'],explanation:'C’est la formule d’accueil utilisée par les commerçants.'}
      ]
    },
    4: {
      title:'駅で切符を買う', setting:'À la gare avant un trajet en train',
      dialogue:[
        {speaker:'旅行者',original:'すみません。京都までの切符を買いたいです。',latin:'Sumimasen. Kyōto made no kippu o kaitai desu.',fr:'Excusez-moi. Je voudrais acheter un billet pour Kyoto.'},
        {speaker:'駅員',original:'片道ですか、往復ですか。',latin:'Katamichi desu ka, ōfuku desu ka.',fr:'Un aller simple ou un aller-retour ?'},
        {speaker:'旅行者',original:'片道です。',latin:'Katamichi desu.',fr:'Un aller simple.'},
        {speaker:'駅員',original:'新幹線ですか、それとも普通電車ですか。',latin:'Shinkansen desu ka, soretomo futsū densha desu ka.',fr:'Le Shinkansen ou un train ordinaire ?'},
        {speaker:'旅行者',original:'新幹線でお願いします。何時に出ますか。',latin:'Shinkansen de onegaishimasu. Nanji ni demasu ka.',fr:'Le Shinkansen, s’il vous plaît. À quelle heure part-il ?'},
        {speaker:'駅員',original:'次の電車は十時十五分に出ます。',latin:'Tsugi no densha wa jūji jūgo-fun ni demasu.',fr:'Le prochain train part à 10 h 15.'},
        {speaker:'旅行者',original:'ホームは何番ですか。',latin:'Hōmu wa nan-ban desu ka.',fr:'Quel est le numéro du quai ?'},
        {speaker:'駅員',original:'三番ホームです。出発の十分前に来てください。',latin:'San-ban hōmu desu. Shuppatsu no juppun mae ni kite kudasai.',fr:'C’est le quai numéro 3. Veuillez venir dix minutes avant le départ.'},
        {speaker:'旅行者',original:'ありがとうございます。カードで払えますか。',latin:'Arigatō gozaimasu. Kādo de haraemasu ka.',fr:'Merci beaucoup. Puis-je payer par carte ?'},
        {speaker:'駅員',original:'はい、もちろんです。こちらにカードを入れてください。',latin:'Hai, mochiron desu. Kochira ni kādo o irete kudasai.',fr:'Oui, bien sûr. Insérez votre carte ici, s’il vous plaît.'}
      ],
      grammar:[
        {title:'Exprimer un souhait avec たい',example:'切符を買いたいです。',explanation:'La forme en たい se construit sur la base en -ます sans ます, puis たい : 買います → 買いたい.'},
        {title:'Indiquer une destination avec まで',example:'京都まで',explanation:'まで signifie « jusqu’à ». Dans 京都までの切符, の relie la destination au nom 切符.'},
        {title:'Proposer une alternative avec それとも',example:'新幹線ですか、それとも普通電車ですか。',explanation:'それとも signifie « ou bien » et relie deux choix dans une question.'},
        {title:'Indiquer l’heure avec に',example:'十時十五分に出ます。',explanation:'に marque le moment précis auquel l’action a lieu.'},
        {title:'Demander poliment avec てください',example:'カードを入れてください。',explanation:'La forme en て + ください sert à donner une consigne polie : « veuillez… ».'}
      ],
      vocabulary:[
        {term:'駅',latin:'eki',meaning:'la gare',kind:'Nom'},
        {term:'切符',latin:'kippu',meaning:'le billet',kind:'Nom'},
        {term:'片道',latin:'katamichi',meaning:'l’aller simple',kind:'Nom'},
        {term:'往復',latin:'ōfuku',meaning:'l’aller-retour',kind:'Nom'},
        {term:'新幹線',latin:'shinkansen',meaning:'le train à grande vitesse',kind:'Nom'},
        {term:'普通電車',latin:'futsū densha',meaning:'le train ordinaire',kind:'Nom'},
        {term:'次',latin:'tsugi',meaning:'le prochain, le suivant',kind:'Nom'},
        {term:'ホーム',latin:'hōmu',meaning:'le quai',kind:'Nom'},
        {term:'出発',latin:'shuppatsu',meaning:'le départ',kind:'Nom'},
        {term:'払います',latin:'haraimasu',meaning:'payer',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle forme signifie « je voudrais acheter » ?',options:['買いたいです','買いました','買いません'],accepted:['買いたいです'],explanation:'La forme en たい exprime le souhait.'},
        {type:'text',question:'Complétez : « à 10 h 15 »',prompt:'十時十五分___',accepted:['に'],solution:'に',explanation:'に marque une heure précise.'},
        {type:'text',question:'Traduisez : « le billet »',prompt:'___',accepted:['切符'],solution:'切符',explanation:'切符 se lit kippu.'},
        {type:'choice',question:'Que signifie 往復 ?',options:['Aller-retour','Aller simple','Quai'],accepted:['Aller-retour'],explanation:'往復 signifie aller-retour.'}
      ]
    },
    5: {
      title:'道を聞く', setting:'Demander son chemin dans une rue de Tokyo',
      dialogue:[
        {speaker:'旅行者',original:'すみません。東京駅はどこですか。',latin:'Sumimasen. Tōkyō-eki wa doko desu ka.',fr:'Excusez-moi. Où se trouve la gare de Tokyo ?'},
        {speaker:'通行人',original:'まっすぐ行って、二つ目の信号を右に曲がってください。',latin:'Massugu itte, futatsume no shingō o migi ni magatte kudasai.',fr:'Allez tout droit et tournez à droite au deuxième feu.'},
        {speaker:'旅行者',original:'ここから遠いですか。',latin:'Koko kara tōi desu ka.',fr:'Est-ce loin d’ici ?'},
        {speaker:'通行人',original:'いいえ、歩いて十分ぐらいです。',latin:'Iie, aruite juppun gurai desu.',fr:'Non, environ dix minutes à pied.'},
        {speaker:'旅行者',original:'橋を渡りますか。',latin:'Hashi o watarimasu ka.',fr:'Dois-je traverser le pont ?'},
        {speaker:'通行人',original:'はい。橋を渡ったら、左に小さな公園があります。',latin:'Hai. Hashi o watattara, hidari ni chiisana kōen ga arimasu.',fr:'Oui. Après avoir traversé le pont, il y a un petit parc sur la gauche.'},
        {speaker:'旅行者',original:'駅は公園の近くですか。',latin:'Eki wa kōen no chikaku desu ka.',fr:'La gare est-elle près du parc ?'},
        {speaker:'通行人',original:'そうです。公園の向かいに大きな建物があります。',latin:'Sō desu. Kōen no mukai ni ōkina tatemono ga arimasu.',fr:'Oui. En face du parc, il y a un grand bâtiment.'},
        {speaker:'旅行者',original:'その建物が駅ですか。',latin:'Sono tatemono ga eki desu ka.',fr:'Ce bâtiment est la gare ?'},
        {speaker:'通行人',original:'はい、その建物の中に駅の入口があります。',latin:'Hai, sono tatemono no naka ni eki no iriguchi ga arimasu.',fr:'Oui, l’entrée de la gare se trouve à l’intérieur de ce bâtiment.'}
      ],
      grammar:[
        {title:'Indiquer un itinéraire avec la forme en て',example:'まっすぐ行って、右に曲がってください。',explanation:'La forme en て relie des actions successives : allez tout droit, puis tournez.'},
        {title:'Situer un élément avec に + あります',example:'左に公園があります。',explanation:'あります exprime l’existence d’un objet ou d’un lieu. に indique l’endroit où il se trouve.'},
        {title:'Exprimer une durée approximative avec ぐらい',example:'十分ぐらいです。',explanation:'ぐらい placé après une quantité signifie « environ ».'},
        {title:'Exprimer « après avoir » avec たら',example:'橋を渡ったら、左に公園があります。',explanation:'La forme passée en たら exprime ici une action qui doit être terminée avant la suivante : « une fois le pont traversé ».'},
        {title:'Localiser avec の向かい et の中',example:'公園の向かい · 建物の中',explanation:'の relie deux noms. 向かい signifie « en face de » et 中 « à l’intérieur de ».'}
      ],
      vocabulary:[
        {term:'道',latin:'michi',meaning:'la route, le chemin',kind:'Nom'},
        {term:'まっすぐ',latin:'massugu',meaning:'tout droit',kind:'Adverbe'},
        {term:'信号',latin:'shingō',meaning:'le feu de circulation',kind:'Nom'},
        {term:'右',latin:'migi',meaning:'la droite',kind:'Nom'},
        {term:'左',latin:'hidari',meaning:'la gauche',kind:'Nom'},
        {term:'橋',latin:'hashi',meaning:'le pont',kind:'Nom'},
        {term:'渡ります',latin:'watarimasu',meaning:'traverser',kind:'Verbe'},
        {term:'公園',latin:'kōen',meaning:'le parc',kind:'Nom'},
        {term:'向かい',latin:'mukai',meaning:'en face',kind:'Nom / position'},
        {term:'入口',latin:'iriguchi',meaning:'l’entrée',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « à droite » ?',options:['右','左','中'],accepted:['右'],explanation:'右 se lit migi et signifie la droite.'},
        {type:'text',question:'Complétez : « environ dix minutes »',prompt:'十分___',accepted:['ぐらい'],solution:'ぐらい',explanation:'ぐらい indique une quantité approximative.'},
        {type:'text',question:'Traduisez : « l’entrée »',prompt:'___',accepted:['入口'],solution:'入口',explanation:'入口 se lit iriguchi.'},
        {type:'choice',question:'Que signifie 橋を渡ったら ?',options:['Après avoir traversé le pont','Avant le pont','À côté du pont'],accepted:['Après avoir traversé le pont'],explanation:'渡ったら exprime une action achevée avant la suivante.'}
      ]
    }
  }
};
