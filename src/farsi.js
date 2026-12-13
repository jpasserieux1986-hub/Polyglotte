export const farsiLessons = {
 A0: {
  1: {
   title:'آشنایی در کافه',
   setting:'یک کافه در تهران',
   dialogue:[
    {speaker:'مشتری',original:'سلام، خسته نباشید.',latin:'Salâm, khaste nabâshid.',fr:'Bonjour. (Formule de politesse adressée à quelqu’un qui travaille.)'},
    {speaker:'فروشنده',original:'سلام، خوش آمدید. بفرمایید.',latin:'Salâm, khosh âm did. Befarmâyid.',fr:'Bonjour, bienvenue. Je vous en prie.'},
    {speaker:'مشتری',original:'یک چای لطفاً.',latin:'Yek chây lotfan.',fr:'Un thé, s’il vous plaît.'},
    {speaker:'فروشنده',original:'چای سیاه یا سبز؟',latin:'Chây-e siyâh yâ sabz?',fr:'Thé noir ou vert ?'},
    {speaker:'مشتری',original:'چای سیاه، ممنون.',latin:'Chây-e siyâh, mamnun.',fr:'Thé noir, merci.'},
    {speaker:'فروشنده',original:'با قند؟',latin:'Bâ qand?',fr:'Avec du sucre en morceaux ?'},
    {speaker:'مشتری',original:'نه، بدون قند.',latin:'Na, bedun-e qand.',fr:'Non, sans sucre.'},
    {speaker:'فروشنده',original:'چیز دیگری می‌خواهید؟',latin:'Chiz-e digari mikhâhid?',fr:'Désirez-vous autre chose ?'},
    {speaker:'مشتری',original:'نه، همین کافی است.',latin:'Na, hamin kâfi ast.',fr:'Non, cela suffit.'},
    {speaker:'فروشنده',original:'بفرمایید، نوش جان.',latin:'Befarmâyid, nush-e jân.',fr:'Voici. Bonne dégustation !'}
   ],
   grammar:[
    {title:'Le mot سلام pour saluer',example:'سلام',explanation:'Salâm signifie « bonjour » ou « salut ». Il est courant dans les situations formelles comme informelles.'},
    {title:'La formule خسته نباشید',example:'خسته نباشید',explanation:'Littéralement « ne soyez pas fatigué », cette formule reconnaît le travail de la personne et s’emploie très fréquemment dans les commerces.'},
    {title:'Demander avec لطفاً',example:'یک چای لطفاً',explanation:'Lotfan signifie « s’il vous plaît ». Il peut être placé à la fin d’une demande courte.'},
    {title:'La négation avec نه',example:'نه، بدون قند',explanation:'Na signifie « non ». Bedun-e signifie « sans » et se construit avec le nom qui suit.'},
    {title:'Employer همین pour désigner précisément',example:'نه، همین کافی است.',explanation:'Hamin signifie « cela même ». Il sert à confirmer que ce qui est proposé suffit, sans demander autre chose.'}
   ],
   vocabulary:[
    {term:'سلام',latin:'salâm',meaning:'bonjour, salut',kind:'Salutation'},
    {term:'چای',latin:'chây',meaning:'thé',kind:'Nom'},
    {term:'آب',latin:'âb',meaning:'eau',kind:'Nom'},
    {term:'لطفاً',latin:'lotfan',meaning:'s’il vous plaît',kind:'Formule de politesse'},
    {term:'ممنون',latin:'mamnun',meaning:'merci',kind:'Formule de politesse'},
    {term:'بله',latin:'bale',meaning:'oui',kind:'Adverbe'},
    {term:'نه',latin:'na',meaning:'non',kind:'Adverbe'},
    {term:'قند',latin:'qand',meaning:'sucre en morceaux',kind:'Nom'},
    {term:'بدون',latin:'bedun',meaning:'sans',kind:'Préposition'},
    {term:'خوش آمدید',latin:'khosh âm did',meaning:'bienvenue',kind:'Expression'}
   ],
   exercises:[
    {type:'choice',question:'Comment dit-on « merci » ?',options:['ممنون','سلام','آب'],accepted:['ممنون'],solution:'ممنون',explanation:'Mamnun signifie « merci ».'},
    {type:'text',question:'Complétez « un thé, s’il vous plaît » :',prompt:'یک چای ___',accepted:['لطفاً'],solution:'لطفاً',explanation:'Lotfan signifie « s’il vous plaît ».'},
    {type:'choice',question:'Que signifie بدون قند ?',options:['Avec du sucre','Sans sucre','Thé vert'],accepted:['Sans sucre'],solution:'Sans sucre',explanation:'Bedun signifie « sans » et qand signifie « sucre en morceaux ».'},
    {type:'text',question:'Écrivez « bonjour » en persan :',prompt:'___',accepted:['سلام'],solution:'سلام',explanation:'Salâm est la salutation la plus courante.'}
   ]
  }
 },
 A1: {
  1: {
   title:'پرسیدن مسیر در شهر',
   setting:'خیابانی در اصفهان',
   dialogue:[
    {speaker:'مسافر',original:'ببخشید، ایستگاه مترو کجاست؟',latin:'Bebakhshid, istgâh-e metro kojâst?',fr:'Excusez-moi, où se trouve la station de métro ?'},
    {speaker:'رهگذر',original:'همین خیابان را مستقیم بروید.',latin:'Hamin khiâbân râ mostaqim beravid.',fr:'Allez tout droit dans cette rue.'},
    {speaker:'مسافر',original:'دور است؟',latin:'Dur ast?',fr:'Est-ce loin ?'},
    {speaker:'رهگذر',original:'نه، حدود پنج دقیقه پیاده است.',latin:'Na, hodud-e panj daqiqe piyâde ast.',fr:'Non, c’est à environ cinq minutes à pied.'},
    {speaker:'مسافر',original:'بعد از چراغ راهنمایی بپیچم؟',latin:'Ba’d az cherâgh-e râhnamâyi bepicham?',fr:'Dois-je tourner après le feu ?'},
    {speaker:'رهگذر',original:'بله، به چپ بپیچید.',latin:'Bale, be chap bepichid.',fr:'Oui, tournez à gauche.'},
    {speaker:'مسافر',original:'تابلوی مترو را می‌بینم؟',latin:'Tâblo-ye metro râ mibinam?',fr:'Vais-je voir le panneau du métro ?'},
    {speaker:'رهگذر',original:'بله، کنار داروخانه است.',latin:'Bale, kenâr-e dâruk-hâne ast.',fr:'Oui, c’est à côté de la pharmacie.'},
    {speaker:'مسافر',original:'خیلی ممنون از راهنمایی شما.',latin:'Kheyli mamnun az râhnamâyi-ye shomâ.',fr:'Merci beaucoup pour vos indications.'},
    {speaker:'رهگذر',original:'خواهش می‌کنم، سفر خوبی داشته باشید.',latin:'Khâhesh mikonam, safar-e khubi dâshte bâshid.',fr:'Je vous en prie, bon voyage.'}
   ],
   grammar:[
    {title:'Demander un lieu avec کجاست',example:'ایستگاه کجاست؟',explanation:'Kojâst est la contraction de « où est ? ». Le nom du lieu précède cette forme interrogative.'},
    {title:'L’impératif poli en -ید',example:'بروید، بپیچید',explanation:'La terminaison -id forme l’impératif poli ou pluriel de nombreux verbes : beravid (« allez »), bepichid (« tournez »).'},
    {title:'Indiquer une direction avec مستقیم',example:'مستقیم بروید',explanation:'Mostaqim signifie « tout droit ». Il se place naturellement avant le verbe de déplacement.'},
    {title:'Exprimer une approximation avec حدود',example:'حدود پنج دقیقه',explanation:'Hodud signifie « environ ». Il précède la quantité ou la durée estimée.'},
    {title:'La relation de voisinage avec کنار',example:'کنار داروخانه',explanation:'Kenâr-e signifie « à côté de ». Le -e relie le nom de relation au lieu qui suit.'}
   ],
   vocabulary:[
    {term:'ایستگاه',latin:'istgâh',meaning:'station, arrêt',kind:'Nom'},
    {term:'خیابان',latin:'khiâbân',meaning:'rue, avenue',kind:'Nom'},
    {term:'مستقیم',latin:'mostaqim',meaning:'tout droit',kind:'Adverbe'},
    {term:'پیاده',latin:'piyâde',meaning:'à pied',kind:'Adverbe'},
    {term:'چراغ راهنمایی',latin:'cherâgh-e râhnamâyi',meaning:'feu de circulation',kind:'Nom composé'},
    {term:'چپ',latin:'chap',meaning:'gauche',kind:'Nom / direction'},
    {term:'راست',latin:'râst',meaning:'droite',kind:'Nom / direction'},
    {term:'تابلو',latin:'tâblo',meaning:'panneau',kind:'Nom'},
    {term:'داروخانه',latin:'dâruk-hâne',meaning:'pharmacie',kind:'Nom'},
    {term:'راهنمایی',latin:'râhnamâyi',meaning:'indication, orientation',kind:'Nom'}
   ],
   exercises:[
    {type:'choice',question:'Que signifie کجاست ?',options:['Où est-ce ?','Combien ?','Quand ?'],accepted:['Où est-ce ?'],solution:'Où est-ce ?',explanation:'Kojâst sert à demander où se trouve un lieu.'},
    {type:'text',question:'Complétez « tout droit » :',prompt:'___ بروید',accepted:['مستقیم'],solution:'مستقیم',explanation:'Mostaqim signifie « tout droit ».'},
    {type:'choice',question:'Quelle forme correspond à un impératif poli ?',options:['بپیچید','می‌پیچم','پیچیدم'],accepted:['بپیچید'],solution:'بپیچید',explanation:'La terminaison -id marque ici l’impératif poli.'},
    {type:'text',question:'Écrivez « pharmacie » en persan :',prompt:'___',accepted:['داروخانه'],solution:'داروخانه',explanation:'Dâruk-hâne signifie « pharmacie ».'}
   ]
  }
 },
 A2: {
  1: {
   title:'رزرو اتاق در هتل',
   setting:'پذیرش یک هتل در شیراز',
   dialogue:[
    {speaker:'مهمان',original:'سلام، برای آخر هفته یک اتاق دو نفره رزرو کرده‌ام.',latin:'Salâm, barâye âkhar-e hafte yek otâq-e do-nafare rezerv karde-am.',fr:'Bonjour, j’ai réservé une chambre double pour le week-end.'},
    {speaker:'پذیرش',original:'خوش آمدید. ممکن است نام خانوادگی‌تان را بگویید؟',latin:'Khosh âm did. Momken ast nâm-e khânevâdegi-tân râ beguyid?',fr:'Bienvenue. Pourriez-vous me donner votre nom de famille ?'},
    {speaker:'مهمان',original:'بله، رزرو به نام مارتن است.',latin:'Bale, rezerv be nâm-e Mârten ast.',fr:'Oui, la réservation est au nom de Martin.'},
    {speaker:'پذیرش',original:'بله، پیدایش کردم. دو شب اقامت دارید، درست است؟',latin:'Bale, peydâ-yash kardam. Do shab eqâmat dârid, dorost ast?',fr:'Oui, je l’ai trouvée. Vous séjournez deux nuits, c’est bien cela ?'},
    {speaker:'مهمان',original:'دقیقاً. آیا صبحانه در قیمت اتاق حساب شده است؟',latin:'Daqiqan. Âyâ sobhâne dar gheymat-e otâq hesâb shode ast?',fr:'Exactement. Le petit-déjeuner est-il compris dans le prix de la chambre ?'},
    {speaker:'پذیرش',original:'بله، صبحانه از ساعت هفت تا ده سرو می‌شود.',latin:'Bale, sobhâne az sâat-e haft tâ dah serv mishavad.',fr:'Oui, le petit-déjeuner est servi de sept heures à dix heures.'},
    {speaker:'مهمان',original:'عالی است. امکان دارد اتاقی در طبقه بالاتر داشته باشیم؟',latin:'Âli ast. Emkân dârad otâqi dar tabaqe-ye bâlâtar dâshte bâshim?',fr:'Parfait. Serait-il possible d’avoir une chambre à un étage plus élevé ?'},
    {speaker:'پذیرش',original:'البته، اگر اتاق آماده باشد، با کمال میل.',latin:'Albatte, agar otâq âmâde bâshad, bâ kamâl-e mil.',fr:'Bien sûr, si une chambre est prête, ce sera avec plaisir.'},
    {speaker:'مهمان',original:'ممنون. ساعت تحویل اتاق چه زمانی است؟',latin:'Mamnun. Sâat-e tahvil-e otâq che zamâni ast?',fr:'Merci. À quelle heure peut-on prendre possession de la chambre ?'},
    {speaker:'پذیرش',original:'از ساعت دو بعدازظهر. تا آن زمان می‌توانید چمدان‌هایتان را اینجا بگذارید.',latin:'Az sâat-e do ba’d-az-zohr. Tâ ân zamân mitavânid chamadân-hâyetân râ injâ bogzârid.',fr:'À partir de quatorze heures. D’ici là, vous pouvez laisser vos valises ici.'}
   ],
   grammar:[
    {title:'Le parfait avec کرده‌ام',example:'رزرو کرده‌ام',explanation:'Le parfait se forme avec le participe passé en -e et une forme de budan (« être »). Il décrit ici une réservation effectuée dont le résultat est valable maintenant.'},
    {title:'La demande polie avec ممکن است',example:'ممکن است نامتان را بگویید؟',explanation:'Momken ast (« est-il possible ? ») adoucit une demande. Le verbe peut être placé à la fin de la proposition.'},
    {title:'La question fermée avec آیا',example:'آیا صبحانه شامل است؟',explanation:'Âyâ introduit une question à laquelle on peut répondre par oui ou non. À l’oral, il peut être omis.'},
    {title:'La condition avec اگر',example:'اگر اتاق آماده باشد',explanation:'Agar signifie « si ». Dans cette condition, bâshad est une forme du subjonctif de budan.'},
    {title:'La possibilité avec امکان دارد',example:'امکان دارد اتاق عوض شود؟',explanation:'Emkân dârad signifie « est-il possible ». La construction est fréquente dans les demandes de service.'}
   ],
   vocabulary:[
    {term:'رزرو کردن',latin:'rezerv kardan',meaning:'réserver',kind:'Verbe composé'},
    {term:'اتاق دو نفره',latin:'otâq-e do-nafare',meaning:'chambre double',kind:'Expression'},
    {term:'نام خانوادگی',latin:'nâm-e khânevâdegi',meaning:'nom de famille',kind:'Nom composé'},
    {term:'اقامت',latin:'eqâmat',meaning:'séjour',kind:'Nom'},
    {term:'صبحانه',latin:'sobhâne',meaning:'petit-déjeuner',kind:'Nom'},
    {term:'قیمت',latin:'gheymat',meaning:'prix',kind:'Nom'},
    {term:'طبقه',latin:'tabaqe',meaning:'étage',kind:'Nom'},
    {term:'آماده',latin:'âmâde',meaning:'prêt',kind:'Adjectif'},
    {term:'تحویل دادن',latin:'tahvil dâdan',meaning:'remettre, délivrer',kind:'Verbe composé'},
    {term:'چمدان',latin:'chamadân',meaning:'valise',kind:'Nom'}
   ],
   exercises:[
    {type:'choice',question:'Que signifie اقامت ?',options:['Séjour','Réservation','Petit-déjeuner'],accepted:['Séjour'],solution:'Séjour',explanation:'Eqâmat signifie « séjour ».'},
    {type:'text',question:'Complétez le parfait : « j’ai réservé »',prompt:'رزرو ___',accepted:['کرده‌ام'],solution:'کرده‌ام',explanation:'Le parfait se construit ici avec le participe کرده et la forme enclitique ام.'},
    {type:'choice',question:'Quel mot introduit une condition (« si ») ?',options:['اگر','آیا','البته'],accepted:['اگر'],solution:'اگر',explanation:'Agar introduit une proposition conditionnelle.'},
    {type:'text',question:'Écrivez « petit-déjeuner » en persan :',prompt:'___',accepted:['صبحانه'],solution:'صبحانه',explanation:'Sobhâne signifie « petit-déjeuner ».'}
   ]
  }
 }
};