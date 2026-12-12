export const georgianLessons = {
  A0: {
    1: {
      title:'გავიცნოთ ერთმანეთი', setting:'Faire connaissance à Tbilissi',
      dialogue:[
        {speaker:'ნინო',original:'გამარჯობა!',latin:'Gamarjoba!',fr:'Bonjour !'},
        {speaker:'პოლი',original:'გამარჯობა! როგორ ხარ?',latin:'Gamarjoba! Rogor khar?',fr:'Bonjour ! Comment vas-tu ?'},
        {speaker:'ნინო',original:'კარგად ვარ, მადლობა. შენ?',latin:'Kargad var, madloba. Shen?',fr:'Je vais bien, merci. Et toi ?'},
        {speaker:'პოლი',original:'მეც კარგად ვარ.',latin:'Mets kargad var.',fr:'Moi aussi, je vais bien.'},
        {speaker:'ნინო',original:'რა გქვია?',latin:'Ra gkvia?',fr:'Comment t’appelles-tu ?'},
        {speaker:'პოლი',original:'მე პოლი მქვია. შენ?',latin:'Me Poli mkvia. Shen?',fr:'Je m’appelle Paul. Et toi ?'},
        {speaker:'ნინო',original:'მე ნინო მქვია.',latin:'Me Nino mkvia.',fr:'Je m’appelle Nino.'},
        {speaker:'პოლი',original:'საიდან ხარ?',latin:'Saidan khar?',fr:'D’où viens-tu ?'},
        {speaker:'ნინო',original:'საქართველოდან ვარ, თბილისიდან.',latin:'Sakartvelodan var, Tbilisidan.',fr:'Je viens de Géorgie, de Tbilissi.'},
        {speaker:'პოლი',original:'სასიამოვნოა შენი გაცნობა!',latin:'Sasiamovnoa sheni gatsnoba!',fr:'Enchanté de faire ta connaissance !'}
      ],
      grammar:[
        {title:'Saluer avec გამარჯობა',example:'გამარჯობა!',explanation:'გამარჯობა (gamarjoba) est la salutation courante « bonjour ».'},
        {title:'Demander comment ça va avec როგორ ხარ',example:'როგორ ხარ?',explanation:'როგორ ხარ signifie « comment vas-tu ? ». La forme polie est როგორ ხართ.'},
        {title:'Se présenter avec მე … მქვია',example:'მე ნინო მქვია.',explanation:'მქვია signifie « je m’appelle ». Le prénom est placé entre მე et მქვია.'},
        {title:'Demander l’origine avec საიდან',example:'საიდან ხარ?',explanation:'საიდან signifie « d’où ». Il se combine avec ხარ, tu es.'},
        {title:'Exprimer l’origine avec -დან',example:'საქართველოდან ვარ.',explanation:'Le suffixe -დან signifie « depuis / de » et s’ajoute au nom du lieu.'}
      ],
      vocabulary:[
        {term:'გამარჯობა',latin:'gamarjoba',meaning:'bonjour',kind:'Salutation'},
        {term:'როგორ',latin:'rogor',meaning:'comment',kind:'Adverbe interrogatif'},
        {term:'კარგად',latin:'kargad',meaning:'bien',kind:'Adverbe'},
        {term:'მადლობა',latin:'madloba',meaning:'merci',kind:'Expression'},
        {term:'მე',latin:'me',meaning:'je, moi',kind:'Pronom'},
        {term:'შენ',latin:'shen',meaning:'tu, toi',kind:'Pronom'},
        {term:'რა',latin:'ra',meaning:'quoi',kind:'Pronom interrogatif'},
        {term:'მქვია',latin:'mkvia',meaning:'je m’appelle',kind:'Verbe'},
        {term:'საიდან',latin:'saidan',meaning:'d’où',kind:'Adverbe interrogatif'},
        {term:'გაცნობა',latin:'gatsnoba',meaning:'la rencontre, faire connaissance',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie გამარჯობა ?',options:['Bonjour','Merci','Au revoir'],accepted:['Bonjour'],explanation:'გამარჯობა est la salutation courante.'},
        {type:'text',question:'Complète : « Je m’appelle Nino. »',prompt:'მე ნინო ___',accepted:['მქვია'],solution:'მქვია',explanation:'მქვია signifie je m’appelle.'},
        {type:'text',question:'Traduis : « merci »',prompt:'___',accepted:['მადლობა'],solution:'მადლობა',explanation:'მადლობა signifie merci.'},
        {type:'choice',question:'Quel mot signifie « d’où » ?',options:['საიდან','როგორ','რა'],accepted:['საიდან'],explanation:'საიდან demande l’origine.'}
      ]
    },
    2: {
      title:'კაფეში', setting:'Commander un café à Tbilissi',
      dialogue:[
        {speaker:'მიმტანი',original:'გამარჯობა! რას ინებებთ?',latin:'Gamarjoba! Ras inebebt?',fr:'Bonjour ! Que désirez-vous ?'},
        {speaker:'კლიენტი',original:'ერთ ყავას, თუ შეიძლება.',latin:'Ert qavas, tu sheidzleba.',fr:'Un café, s’il vous plaît.'},
        {speaker:'მიმტანი',original:'შაქრით თუ უშაქროდ?',latin:'Shaqrit tu ushakrod?',fr:'Avec du sucre ou sans sucre ?'},
        {speaker:'კლიენტი',original:'უშაქროდ, მადლობა.',latin:'Ushakrod, madloba.',fr:'Sans sucre, merci.'},
        {speaker:'მიმტანი',original:'წყალიც ხომ არ გნებავთ?',latin:'Tskhalits khom ar gnebavt?',fr:'Voulez-vous aussi de l’eau ?'},
        {speaker:'კლიენტი',original:'დიახ, ერთი ჭიქა წყალი.',latin:'Diakh, erti chika tskhali.',fr:'Oui, un verre d’eau.'},
        {speaker:'მიმტანი',original:'კიდევ რამე?',latin:'Kidev rame?',fr:'Autre chose ?'},
        {speaker:'კლიენტი',original:'არა, მხოლოდ ყავა.',latin:'Ara, mkholod qava.',fr:'Non, seulement un café.'},
        {speaker:'მიმტანი',original:'სამი ლარი და ორმოცდაათი თეთრი.',latin:'Sami lari da ormotsdaati tetri.',fr:'Trois lari et cinquante tetri.'},
        {speaker:'კლიენტი',original:'აი, გთხოვთ. დიდი მადლობა.',latin:'Ai, gtkhovt. Didi madloba.',fr:'Voilà, tenez. Merci beaucoup.'}
      ],
      grammar:[
        {title:'Commander avec ერთ + nom',example:'ერთ ყავას, თუ შეიძლება.',explanation:'ერთ signifie un/une. Le nom prend ici la forme de l’objet direct.'},
        {title:'Exprimer une alternative avec თუ',example:'შაქრით თუ უშაქროდ?',explanation:'თუ signifie ou et relie deux possibilités.'},
        {title:'Exprimer « sans » avec უ-…-ო',example:'უშაქროდ.',explanation:'Le préfixe უ- et la terminaison -ო peuvent former un adjectif ou un adverbe privatif : sans sucre.'},
        {title:'Exprimer une quantité avec ერთი ჭიქა',example:'ერთი ჭიქა წყალი.',explanation:'ჭიქა signifie verre. La quantité est exprimée par le nombre suivi du contenant.'},
        {title:'Limiter avec მხოლოდ',example:'მხოლოდ ყავა.',explanation:'მხოლოდ signifie seulement et se place avant l’élément concerné.'}
      ],
      vocabulary:[
        {term:'კაფე',latin:'kape',meaning:'le café',kind:'Nom'},
        {term:'ყავა',latin:'qava',meaning:'le café (boisson)',kind:'Nom'},
        {term:'შაქარი',latin:'shaqari',meaning:'le sucre',kind:'Nom'},
        {term:'უშაქროდ',latin:'ushakrod',meaning:'sans sucre',kind:'Adverbe'},
        {term:'წყალი',latin:'tskali',meaning:'l’eau',kind:'Nom'},
        {term:'ჭიქა',latin:'chika',meaning:'le verre',kind:'Nom'},
        {term:'კიდევ',latin:'kidev',meaning:'encore, autre',kind:'Adverbe'},
        {term:'მხოლოდ',latin:'mkholod',meaning:'seulement',kind:'Adverbe'},
        {term:'ლარი',latin:'lari',meaning:'le lari (monnaie)',kind:'Nom'},
        {term:'გთხოვთ',latin:'gtkhovt',meaning:'s’il vous plaît',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « seulement » ?',options:['მხოლოდ','კიდევ','თუ'],accepted:['მხოლოდ'],explanation:'მხოლოდ signifie seulement.'},
        {type:'text',question:'Complète : « l’eau »',prompt:'___',accepted:['წყალი'],solution:'წყალი',explanation:'წყალი signifie eau.'},
        {type:'text',question:'Traduis : « le sucre »',prompt:'___',accepted:['შაქარი'],solution:'შაქარი',explanation:'შაქარი signifie sucre.'},
        {type:'choice',question:'Que signifie გთხოვთ ?',options:['S’il vous plaît','Merci','Bonjour'],accepted:['S’il vous plaît'],explanation:'გთხოვთ est une formule de politesse.'}
      ]
    },
    3: {
      title:'ჩემი ოჯახი', setting:'Présenter sa famille',
      dialogue:[
        {speaker:'თამარი',original:'დიდი ოჯახი გყავს?',latin:'Didi ojakhi gqavs?',fr:'As-tu une grande famille ?'},
        {speaker:'ლუკა',original:'არა, ჩვენ ოთხნი ვართ.',latin:'Ara, chven otkhni vart.',fr:'Non, nous sommes quatre.'},
        {speaker:'თამარი',original:'და-ძმა გყავს?',latin:'Da-dzma gqavs?',fr:'As-tu des frères et sœurs ?'},
        {speaker:'ლუკა',original:'კი, ერთი და მყავს.',latin:'Ki, erti da mqavs.',fr:'Oui, j’ai une sœur.'},
        {speaker:'თამარი',original:'რამდენი წლის არის?',latin:'Ramdeni tslis aris?',fr:'Quel âge a-t-elle ?'},
        {speaker:'ლუკა',original:'ოცი წლისაა.',latin:'Otsi tslisaa.',fr:'Elle a vingt ans.'},
        {speaker:'თამარი',original:'შენი მშობლები სად ცხოვრობენ?',latin:'Sheni mshoblebi sad tskhovroben?',fr:'Où vivent tes parents ?'},
        {speaker:'ლუკა',original:'ისინი ქუთაისში ცხოვრობენ.',latin:'Isini Kutais shi tskhovroben.',fr:'Ils vivent à Koutaïssi.'},
        {speaker:'თამარი',original:'ხშირად ნახულობ მათ?',latin:'Khშირad nakhulob mat?',fr:'Leur rends-tu souvent visite ?'},
        {speaker:'ლუკა',original:'დიახ, თვეში ერთხელ მივდივარ მათთან.',latin:'Diakh, tveshi ertkhel mivdivar mattan.',fr:'Oui, je vais les voir une fois par mois.'}
      ],
      grammar:[
        {title:'Exprimer la possession avec გყავს',example:'დიდი ოჯახი გყავს?',explanation:'გყავს est une forme de « avoir » utilisée pour les êtres animés : as-tu ?'},
        {title:'Compter les personnes avec ოთხნი',example:'ჩვენ ოთხნი ვართ.',explanation:'ოთხნი signifie « nous quatre » et compte les membres d’un groupe.'},
        {title:'Exprimer l’âge avec წლისაა',example:'ოცი წლისაა.',explanation:'L’âge se construit avec le nombre + წლის + être.'},
        {title:'Localiser avec -ში',example:'ქუთაისში ცხოვრობენ.',explanation:'Le suffixe -ში signifie « dans / à » et indique un lieu.'},
        {title:'Exprimer une fréquence avec ერთხელ',example:'თვეში ერთხელ.',explanation:'ერთხელ signifie une fois. თვეში signifie par mois / dans le mois.'}
      ],
      vocabulary:[
        {term:'ოჯახი',latin:'ojakhi',meaning:'la famille',kind:'Nom'},
        {term:'ოთხნი',latin:'otkhni',meaning:'nous quatre / quatre personnes',kind:'Nombre collectif'},
        {term:'და',latin:'da',meaning:'la sœur',kind:'Nom'},
        {term:'ძმა',latin:'dzma',meaning:'le frère',kind:'Nom'},
        {term:'წლის',latin:'tslis',meaning:'an(s) (pour l’âge)',kind:'Expression'},
        {term:'მშობლები',latin:'mshoblebi',meaning:'les parents',kind:'Nom pluriel'},
        {term:'ცხოვრება',latin:'tskhovreba',meaning:'la vie, vivre',kind:'Nom / verbe'},
        {term:'ხშირად',latin:'khშირad',meaning:'souvent',kind:'Adverbe'},
        {term:'თვეში',latin:'tveshi',meaning:'par mois',kind:'Expression'},
        {term:'ერთხელ',latin:'ertkhel',meaning:'une fois',kind:'Adverbe'}
      ],
      exercises:[
        {type:'choice',question:'Quel mot signifie « la sœur » ?',options:['და','ძმა','ოჯახი'],accepted:['და'],explanation:'და signifie sœur.'},
        {type:'text',question:'Complète : « les parents »',prompt:'___',accepted:['მშობლები'],solution:'მშობლები',explanation:'მშობლები signifie parents.'},
        {type:'text',question:'Traduis : « souvent »',prompt:'___',accepted:['ხშირად'],solution:'ხშირად',explanation:'ხშირად signifie souvent.'},
        {type:'choice',question:'Quel suffixe signifie « dans / à » ?',options:['-ში','-დან','-თან'],accepted:['-ში'],explanation:'-ში indique le lieu.'}
      ]
    },
    4: {
      title:'სასტუმროში', setting:'Demander une chambre à la réception',
      dialogue:[
        {speaker:'სტუმარი',original:'გამარჯობა. თავისუფალი ოთახი გაქვთ?',latin:'Gamarjoba. Tavisupali otakhi gakvt?',fr:'Bonjour. Avez-vous une chambre disponible ?'},
        {speaker:'ადმინისტრატორი',original:'დიახ, ორადგილიანი ოთახი გვაქვს.',latin:'Diakh, oradgiliani otakhi gvakvs.',fr:'Oui, nous avons une chambre double.'},
        {speaker:'სტუმარი',original:'რა ღირს ერთი ღამე?',latin:'Ra ghirs erti ghame?',fr:'Combien coûte une nuit ?'},
        {speaker:'ადმინისტრატორი',original:'ასი ლარი, საუზმის ჩათვლით.',latin:'Asi lari, sauzmis chatvlit.',fr:'Cent lari, petit-déjeuner compris.'},
        {speaker:'სტუმარი',original:'ოთახში საკუთარი აბაზანა არის?',latin:'Otakhi shi sakutari abaz ana aris?',fr:'La chambre dispose-t-elle d’une salle de bains privée ?'},
        {speaker:'ადმინისტრატორი',original:'დიახ, და აივანიც აქვს.',latin:'Diakh, da aianits akvs.',fr:'Oui, et elle a aussi un balcon.'},
        {speaker:'სტუმარი',original:'ბარათით გადახდა შეიძლება?',latin:'Baratit gadakhda sheidzleba?',fr:'Peut-on payer par carte ?'},
        {speaker:'ადმინისტრატორი',original:'რა თქმა უნდა. პასპორტი მომეცით, გთხოვთ.',latin:'Ra tkma unda. Pasporti mometsit, gtkhovt.',fr:'Bien sûr. Donnez-moi votre passeport, s’il vous plaît.'},
        {speaker:'სტუმარი',original:'აი, ინებეთ. დიდი მადლობა.',latin:'Ai, inebet. Didi madloba.',fr:'Le voici. Merci beaucoup.'},
        {speaker:'ადმინისტრატორი',original:'გმადლობთ. სასიამოვნო დასვენებას გისურვებთ.',latin:'Gmadlobt. Sasiamovno dasvenebas gisurvebt.',fr:'Merci. Je vous souhaite un agréable séjour.'}
      ],
      grammar:[
        {title:'Demander une disponibilité avec გაქვთ',example:'თავისუფალი ოთახი გაქვთ?',explanation:'გაქვთ signifie « avez-vous ? » à la forme polie ou plurielle.'},
        {title:'Demander un prix avec რა ღირს',example:'რა ღირს ერთი ღამე?',explanation:'რა ღირს signifie combien coûte.'},
        {title:'Exprimer une inclusion avec ჩათვლით',example:'საუზმის ჩათვლით.',explanation:'ჩათვლით signifie compris / inclus, et suit le nom.'},
        {title:'Exprimer une possibilité avec შეიძლება',example:'ბარათით გადახდა შეიძლება?',explanation:'შეიძლება signifie « est-il possible / peut-on ».'},
        {title:'Demander poliment avec მომეცით',example:'პასპორტი მომეცით.',explanation:'მომეცით est l’impératif poli de donner à moi : donnez-moi.'}
      ],
      vocabulary:[
        {term:'სასტუმრო',latin:'sastumro',meaning:'l’hôtel',kind:'Nom'},
        {term:'თავისუფალი',latin:'tavisupali',meaning:'libre, disponible',kind:'Adjectif'},
        {term:'ოთახი',latin:'otakhi',meaning:'la chambre',kind:'Nom'},
        {term:'ორადგილიანი',latin:'oradgiliani',meaning:'double',kind:'Adjectif'},
        {term:'ღამე',latin:'ghame',meaning:'la nuit',kind:'Nom'},
        {term:'საუზმე',latin:'sauzme',meaning:'le petit-déjeuner',kind:'Nom'},
        {term:'აბაზანა',latin:'abazana',meaning:'la salle de bains',kind:'Nom'},
        {term:'აივანი',latin:'aivani',meaning:'le balcon',kind:'Nom'},
        {term:'ბარათი',latin:'barati',meaning:'la carte',kind:'Nom'},
        {term:'პასპორტი',latin:'pasporti',meaning:'le passeport',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Que signifie რა ღირს ?',options:['Combien ça coûte ?','Où est-ce ?','Comment allez-vous ?'],accepted:['Combien ça coûte ?'],explanation:'რა ღირს demande le prix.'},
        {type:'text',question:'Complète : « la chambre »',prompt:'___',accepted:['ოთახი'],solution:'ოთახი',explanation:'ოთახი signifie chambre.'},
        {type:'text',question:'Traduis : « le passeport »',prompt:'___',accepted:['პასპორტი'],solution:'პასპორტი',explanation:'პასპორტი signifie passeport.'},
        {type:'choice',question:'Quelle expression signifie « est-il possible ? » ?',options:['შეიძლება','გაქვთ','გმადლობთ'],accepted:['შეიძლება'],explanation:'შეიძლება exprime la possibilité.'}
      ]
    },
    5: {
      title:'გეგმები შაბათ-კვირისთვის', setting:'Organiser une sortie le week-end',
      dialogue:[
        {speaker:'თემო',original:'რას აპირებ ამ შაბათ-კვირას?',latin:'Ras apireb am shabat-kviras?',fr:'Que comptes-tu faire ce week-end ?'},
        {speaker:'მარი',original:'მეგობრებთან ერთად მთაში წასვლა მინდა.',latin:'Megobrebtan ertad mtashi tsasvla minda.',fr:'J’aimerais aller à la montagne avec des amis.'},
        {speaker:'თემო',original:'რომელ მთაში?',latin:'Romel mtashi?',fr:'Dans quelle montagne ?'},
        {speaker:'მარი',original:'ყაზბეგში. იქ ლამაზი ბუნებაა.',latin:'Kazbegshi. Ik lamazi bunebaa.',fr:'À Kazbegui. La nature y est belle.'},
        {speaker:'თემო',original:'რამდენი დღით მიდიხართ?',latin:'Ramdeni dghit midikhart?',fr:'Combien de jours partez-vous ?'},
        {speaker:'მარი',original:'ორი დღით. პატარა სასტუმრო დავჯავშნეთ.',latin:'Ori dghit. Patara sastumro davj avshnet.',fr:'Deux jours. Nous avons réservé un petit hôtel.'},
        {speaker:'თემო',original:'რა უნდა წაიღოთ?',latin:'Ra unda tsaighot?',fr:'Que devez-vous emporter ?'},
        {speaker:'მარი',original:'თბილი ტანსაცმელი და კომფორტული ფეხსაცმელი.',latin:'Tbili tansatsmeli da komfortuli pekhsatsmeli.',fr:'Des vêtements chauds et des chaussures confortables.'},
        {speaker:'თემო',original:'კარგ დასვენებას გისურვებთ!',latin:'Karg dasvenebas gisurvebt!',fr:'Je vous souhaite un bon séjour !'},
        {speaker:'მარი',original:'მადლობა. დაბრუნების შემდეგ მოგიყვები.',latin:'Madloba. Dabrunebis shemdeg mogikvebi.',fr:'Merci. Je te raconterai à mon retour.'}
      ],
      grammar:[
        {title:'Exprimer un projet avec აპირებ',example:'რას აპირებ ამ შაბათ-კვირას?',explanation:'აპირებ signifie « tu as l’intention de ». Il est suivi du verbe à l’infinitif ou d’un nom verbal.'},
        {title:'Exprimer un souhait avec მინდა',example:'წასვლა მინდა.',explanation:'მინდა signifie « je veux ». Le nom verbal ou l’action souhaitée précède მინდა.'},
        {title:'Indiquer une durée avec -ით',example:'ორი დღით.',explanation:'Le suffixe -ით peut indiquer une durée : pour deux jours.'},
        {title:'Exprimer une obligation avec უნდა',example:'რა უნდა წაიღოთ?',explanation:'უნდა signifie devoir / il faut et est suivi du verbe.'},
        {title:'Exprimer une postériorité avec შემდეგ',example:'დაბრუნების შემდეგ.',explanation:'შემდეგ signifie après. Il suit le nom verbal ou la forme nominalisée de l’action.'}
      ],
      vocabulary:[
        {term:'გეგმა',latin:'ge gma',meaning:'le plan, le projet',kind:'Nom'},
        {term:'შაბათ-კვირა',latin:'shabat-kvira',meaning:'le week-end',kind:'Nom'},
        {term:'მეგობარი',latin:'megobari',meaning:'l’ami',kind:'Nom'},
        {term:'მთა',latin:'mta',meaning:'la montagne',kind:'Nom'},
        {term:'ბუნება',latin:'buneba',meaning:'la nature',kind:'Nom'},
        {term:'დღე',latin:'dghe',meaning:'le jour',kind:'Nom'},
        {term:'დაჯავშნა',latin:'dajavshna',meaning:'réserver',kind:'Verbe'},
        {term:'წაიღო',latin:'tsaigho',meaning:'emporter',kind:'Verbe'},
        {term:'თბილი',latin:'tbili',meaning:'chaud',kind:'Adjectif'},
        {term:'ფეხსაცმელი',latin:'pekhsatsmeli',meaning:'les chaussures',kind:'Nom'}
      ],
      exercises:[
        {type:'choice',question:'Quelle expression signifie « je veux » ?',options:['მინდა','უნდა','შემდეგ'],accepted:['მინდა'],explanation:'მინდა exprime un souhait.'},
        {type:'text',question:'Complète : « la montagne »',prompt:'___',accepted:['მთა'],solution:'მთა',explanation:'მთა signifie montagne.'},
        {type:'text',question:'Traduis : « les chaussures »',prompt:'___',accepted:['ფეხსაცმელი'],solution:'ფეხსაცმელი',explanation:'ფეხსაცმელი signifie chaussures.'},
        {type:'choice',question:'Que signifie შემდეგ ?',options:['Après','Avant','Pendant'],accepted:['Après'],explanation:'შემდეგ signifie après.'}
      ]
    }
  }
};
