export const portugueseLessons = {
  A2: {
    1: {
      title:'À chegada ao aeroporto', setting:'Levantar um carro alugado no aeroporto de Lisboa',
      dialogue:[
        {speaker:'Cliente',original:'Bom dia. Tenho uma reserva de carro em nome de Martin.',latin:'bõ dɨ-a. tẽyu uma rɨzérva dɨ káru ẽ nó-mɨ dɨ martĩ.',fr:'Bonjour. J’ai une réservation de voiture au nom de Martin.'},
        {speaker:'Funcionária',original:'Bom dia. Pode mostrar-me a sua carta de condução?',latin:'bõ dɨ-a. pódɨ moʃtrár-mɨ a súa kárta dɨ kõdu-sãw?',fr:'Bonjour. Pouvez-vous me montrer votre permis de conduire ?'},
        {speaker:'Cliente',original:'Claro. Aqui está. O carro é automático?',latin:'kláru. akí ɨʃtá. u káru é awtumátiku?',fr:'Bien sûr. Le voici. La voiture est-elle automatique ?'},
        {speaker:'Funcionária',original:'Sim, é automático e tem ar condicionado.',latin:'sĩ, é awtumátiku ɨ tẽ ar kõdisiunádu.',fr:'Oui, elle est automatique et dispose de la climatisation.'},
        {speaker:'Cliente',original:'Ótimo. O seguro está incluído no preço?',latin:'ótimu. u sɨgúru ɨʃtá ẽkluídu nu pré-su?',fr:'Très bien. L’assurance est-elle comprise dans le prix ?'},
        {speaker:'Funcionária',original:'O seguro básico está incluído, mas pode acrescentar uma cobertura completa.',latin:'u sɨgúru bá-ziku ɨʃtá ẽkluídu, maʃ pódɨ a-krɨsẽtár uma kubɨrtúra kõpléta.',fr:'L’assurance de base est comprise, mais vous pouvez ajouter une couverture complète.'},
        {speaker:'Cliente',original:'Quanto custa por dia?',latin:'kwãtu kúʃta pur día?',fr:'Combien cela coûte-t-il par jour ?'},
        {speaker:'Funcionária',original:'São mais doze euros por dia.',latin:'sãw maiʃ dózɨ éwruʃ pur día.',fr:'C’est douze euros de plus par jour.'},
        {speaker:'Cliente',original:'Está bem. Também preciso de uma cadeira para criança.',latin:'ɨʃtá bẽi. tãbẽi prɨsízu dɨ uma kadéira pá-ra kri-ã-sa.',fr:'D’accord. J’ai aussi besoin d’un siège pour enfant.'},
        {speaker:'Funcionária',original:'Sem problema. A cadeira está na bagageira. Boa viagem!',latin:'sẽ pru-bléma. a kadéira ɨʃtá na ba-ga-jéira. bó-a vi-á-jẽi!',fr:'Pas de problème. Le siège est dans le coffre. Bon voyage !'}
      ],
      grammar:[
        {title:'Exprimer une réservation avec ter + nom',example:'Tenho uma reserva em nome de Martin.',explanation:'Ter signifie avoir. Reserva est le nom courant pour une réservation ; em nome de indique le nom associé.'},
        {title:'Demander poliment avec pode + infinitif',example:'Pode mostrar-me a carta?',explanation:'Pode est la forme de politesse de poder. En portugais européen, le pronom complément peut se placer après le verbe à l’infinitif ou dans une construction avec trait d’union.'},
        {title:'Former une question fermée avec intonation',example:'O carro é automático?',explanation:'Une question oui/non peut garder l’ordre déclaratif ; l’intonation montante marque l’interrogation.'},
        {title:'Parler d’un service inclus avec estar incluído',example:'O seguro está incluído no preço.',explanation:'Estar + participe/adjectif décrit un état ou une inclusion actuelle. Incluído s’accorde avec seguro, masculin singulier.'},
        {title:'Exprimer un besoin avec precisar de',example:'Preciso de uma cadeira para criança.',explanation:'Precisar de signifie avoir besoin de et est suivi de de + nom ou de + infinitif.'}
      ],
      vocabulary:[
        {term:'a reserva',latin:'a rɨzérva',meaning:'la réservation',kind:'Nom féminin'},
        {term:'o carro',latin:'u káru',meaning:'la voiture',kind:'Nom masculin'},
        {term:'a carta de condução',latin:'a kárta dɨ kõdu-sãw',meaning:'le permis de conduire',kind:'Expression'},
        {term:'automático',latin:'awtumátiku',meaning:'automatique',kind:'Adjectif'},
        {term:'o ar condicionado',latin:'u ar kõdisiunádu',meaning:'la climatisation',kind:'Nom masculin'},
        {term:'o seguro',latin:'u sɨgúru',meaning:'l’assurance',kind:'Nom masculin'},
        {term:'a cobertura',latin:'a kubɨrtúra',meaning:'la couverture',kind:'Nom féminin'},
        {term:'por dia',latin:'pur día',meaning:'par jour',kind:'Expression'},
        {term:'a cadeira para criança',latin:'a kadéira pá-ra kri-ã-sa',meaning:'le siège enfant',kind:'Expression'},
        {term:'a bagageira',latin:'a ba-ga-jéira',meaning:'le coffre',kind:'Nom féminin'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « le permis de conduire » ?',options:['a carta de condução','a bagageira','o seguro'],accepted:['a carta de condução'],explanation:'A carta de condução est le permis de conduire.'},
        {type:'text',question:'Complétez : « J’ai une réservation. »',prompt:'Tenho uma ___.',accepted:['reserva'],solution:'reserva',explanation:'Reserva signifie réservation.'},
        {type:'text',question:'Traduisez : « par jour »',prompt:'___',accepted:['por dia'],solution:'por dia',explanation:'Por dia signifie par jour.'},
        {type:'choice',question:'Que signifie preciso de ?',options:['J’ai besoin de','Je préfère','Je réserve'],accepted:['J’ai besoin de'],explanation:'Precisar de exprime un besoin.'}
      ]
    },
    2: {
      title:'No hotel', setting:'Demander des informations à la réception',
      dialogue:[
        {speaker:'Hóspede',original:'Boa tarde. O quarto ainda não está pronto?',latin:'bó-a tárdɨ. u kwártu ɐĩda nãw ɨʃtá prõtu?',fr:'Bonjour. La chambre n’est-elle pas encore prête ?'},
        {speaker:'Rececionista',original:'Peço desculpa. Estamos a preparar o quarto neste momento.',latin:'pé-su dɨʃkúlpa. ɨʃtá-muʃ a prɨparár u kwártu néʃtɨ mumẽtu.',fr:'Je suis désolée. Nous préparons la chambre en ce moment.'},
        {speaker:'Hóspede',original:'Quanto tempo vai demorar?',latin:'kwãtu tẽpu vai dɨmurár?',fr:'Combien de temps cela va-t-il prendre ?'},
        {speaker:'Rececionista',original:'Cerca de vinte minutos. Pode deixar as malas aqui.',latin:'sérka dɨ vĩtɨ minútuʃ. pódɨ dɨiʃár aʃ málaʃ akí.',fr:'Environ vingt minutes. Vous pouvez laisser les valises ici.'},
        {speaker:'Hóspede',original:'Obrigado. O pequeno-almoço começa a que horas?',latin:'obrigádu. u pɨké-nu almósu kumésa a kɨ óraʃ?',fr:'Merci. À quelle heure commence le petit-déjeuner ?'},
        {speaker:'Rececionista',original:'É servido das sete às dez, na sala ao lado.',latin:'é sɨrvídu daʃ sétɨ aʃ déʃ, na sá-la aw ládu.',fr:'Il est servi de sept à dix heures, dans la salle à côté.'},
        {speaker:'Hóspede',original:'Há algum restaurante perto do hotel?',latin:'á algũ rɨʃtaw-rãtɨ pértu du otél?',fr:'Y a-t-il un restaurant près de l’hôtel ?'},
        {speaker:'Rececionista',original:'Sim, há vários. Posso recomendar um restaurante típico.',latin:'sĩ, á váriuʃ. pósu rɨkumẽdár ũ rɨʃtaw-rãtɨ típiku.',fr:'Oui, il y en a plusieurs. Je peux vous recommander un restaurant typique.'},
        {speaker:'Hóspede',original:'Agradecia muito. Gosto de experimentar a comida local.',latin:'agrɐdɨsí-a múĩtu. góʃtu dɨ ɨʃpɨrimẽtár a kumída lukál.',fr:'Je vous en serais très reconnaissant. J’aime goûter la cuisine locale.'},
        {speaker:'Rececionista',original:'Com certeza. Quando o quarto estiver pronto, aviso-o.',latin:'kõ sɨrtéza. kwãdu u kwártu ɨʃtivér prõtu, avízu-u.',fr:'Bien sûr. Lorsque la chambre sera prête, je vous préviendrai.'}
      ],
      grammar:[
        {title:'Parler d’une action en cours avec estar a + infinitif',example:'Estamos a preparar o quarto.',explanation:'En portugais européen, estar a + infinitif exprime une action en train de se dérouler : « nous sommes en train de préparer ».'},
        {title:'Demander une durée avec quanto tempo',example:'Quanto tempo vai demorar?',explanation:'Quanto tempo demande une durée. Ir + infinitif forme ici le futur proche : vai demorar.'},
        {title:'Exprimer l’existence avec há',example:'Há algum restaurante perto?',explanation:'Há est la forme impersonnelle de haver et signifie « il y a ».'},
        {title:'Exprimer une habitude avec gostar de',example:'Gosto de experimentar a comida local.',explanation:'Gostar de signifie aimer. Il est suivi de de + nom ou de + infinitif.'},
        {title:'Former une proposition temporelle avec quando',example:'Quando o quarto estiver pronto…',explanation:'Quando introduit un repère temporel. Pour une situation future encore incertaine, le futur du subjonctif est fréquent : estiver.'}
      ],
      vocabulary:[
        {term:'o hóspede',latin:'u óʃpɨdɨ',meaning:'le client de l’hôtel',kind:'Nom masculin'},
        {term:'o quarto',latin:'u kwártu',meaning:'la chambre',kind:'Nom masculin'},
        {term:'ainda',latin:'ɐĩda',meaning:'encore',kind:'Adverbe'},
        {term:'demorar',latin:'dɨmurár',meaning:'prendre du temps',kind:'Verbe'},
        {term:'as malas',latin:'aʃ málaʃ',meaning:'les valises',kind:'Nom féminin pluriel'},
        {term:'o pequeno-almoço',latin:'u pɨké-nu almósu',meaning:'le petit-déjeuner',kind:'Nom masculin'},
        {term:'ao lado',latin:'aw ládu',meaning:'à côté',kind:'Expression'},
        {term:'perto de',latin:'pértu dɨ',meaning:'près de',kind:'Préposition'},
        {term:'típico',latin:'típiku',meaning:'typique',kind:'Adjectif'},
        {term:'a comida local',latin:'a kumída lukál',meaning:'la cuisine locale',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure exprime une action en cours en portugais européen ?',options:['estar a + infinitif','ter de + nom','ir a + nom'],accepted:['estar a + infinitif'],explanation:'Estar a + infinitif correspond à « être en train de ».'},
        {type:'text',question:'Complétez : « le petit-déjeuner »',prompt:'o ___',accepted:['pequeno-almoço'],solution:'pequeno-almoço',explanation:'Pequeno-almoço est le terme utilisé au Portugal.'},
        {type:'text',question:'Traduisez : « près de »',prompt:'___',accepted:['perto de'],solution:'perto de',explanation:'Perto de signifie près de.'},
        {type:'choice',question:'Que signifie há ?',options:['Il y a','Il va','Il a fait'],accepted:['Il y a'],explanation:'Há est la forme impersonnelle de haver.'}
      ]
    },
    3: {
      title:'Apanhar o comboio', setting:'Acheter un billet à la gare',
      dialogue:[
        {speaker:'Passageiro',original:'Bom dia. Queria um bilhete para o Porto, por favor.',latin:'bõ dɨ-a. kɨrí-a ũ bilhétɨ pá-ra u pó rtu, pur favór.',fr:'Bonjour. Je voudrais un billet pour Porto, s’il vous plaît.'},
        {speaker:'Funcionário',original:'Só ida ou ida e volta?',latin:'só ída ow ída i vó lta?',fr:'Aller simple ou aller-retour ?'},
        {speaker:'Passageiro',original:'Ida e volta. Quero voltar no domingo à tarde.',latin:'ída i vó lta. kéru vurtár nu dumĩgu a tárdɨ.',fr:'Un aller-retour. Je veux revenir dimanche après-midi.'},
        {speaker:'Funcionário',original:'Prefere o comboio rápido ou o intercidades?',latin:'prɨférɨ u kõbói-u rápidu ow u ĩtɨrsidá dɨʃ?',fr:'Préférez-vous le train rapide ou l’Intercidades ?'},
        {speaker:'Passageiro',original:'Qual é a diferença de preço?',latin:'kwál é a difɨrẽsa dɨ pré-su?',fr:'Quelle est la différence de prix ?'},
        {speaker:'Funcionário',original:'O rápido custa mais cinco euros, mas chega meia hora antes.',latin:'u rápidu kúʃta maiʃ sĩku éwruʃ, maʃ chéga méia óra ãtɨʃ.',fr:'Le rapide coûte cinq euros de plus, mais arrive une demi-heure plus tôt.'},
        {speaker:'Passageiro',original:'Nesse caso, escolho o comboio rápido.',latin:'néʃɨ kázu, ɨʃkólhu u kõbói-u rápidu.',fr:'Dans ce cas, je choisis le train rapide.'},
        {speaker:'Funcionário',original:'Tem desconto para jovens?',latin:'tẽ dɨʃkõtu pá-ra jóvẽʃ?',fr:'Y a-t-il une réduction pour les jeunes ?'},
        {speaker:'Passageiro',original:'Não, mas tenho cartão de desconto.',latin:'nãw, maʃ tẽyu kartãw dɨ dɨʃkõtu.',fr:'Non, mais j’ai une carte de réduction.'},
        {speaker:'Funcionário',original:'Perfeito. Aqui tem os bilhetes e o horário.',latin:'pɨrféitu. akí tẽ uʃ bilhétɨʃ i u uráriu.',fr:'Parfait. Voici les billets et les horaires.'}
      ],
      grammar:[
        {title:'Exprimer un souhait poli avec queria',example:'Queria um bilhete para o Porto.',explanation:'Queria est l’imparfait de querer utilisé comme formule polie : « je voudrais ».'},
        {title:'Parler d’un aller-retour avec ida e volta',example:'Ida e volta.',explanation:'Ida e volta signifie aller-retour ; só ida signifie aller simple.'},
        {title:'Exprimer une préférence avec preferir',example:'Prefere o comboio rápido?',explanation:'Preferir signifie préférer. À la troisième personne, prefere s’emploie pour « vous » de politesse ou « il/elle ».'},
        {title:'Comparer avec mais… do que / mais + adjectif',example:'Custa mais cinco euros.',explanation:'Mais indique une quantité ou un degré supérieur. Dans cette phrase, le prix est cinq euros plus élevé.'},
        {title:'Exprimer une condition avec nesse caso',example:'Nesse caso, escolho o rápido.',explanation:'Nesse caso signifie « dans ce cas » et introduit une décision qui dépend de l’information précédente.'}
      ],
      vocabulary:[
        {term:'o comboio',latin:'u kõbói-u',meaning:'le train',kind:'Nom masculin'},
        {term:'o bilhete',latin:'u bilhétɨ',meaning:'le billet',kind:'Nom masculin'},
        {term:'só ida',latin:'só ída',meaning:'aller simple',kind:'Expression'},
        {term:'ida e volta',latin:'ída i vó lta',meaning:'aller-retour',kind:'Expression'},
        {term:'rápido',latin:'rápidu',meaning:'rapide',kind:'Adjectif'},
        {term:'a diferença',latin:'a difɨrẽsa',meaning:'la différence',kind:'Nom féminin'},
        {term:'o desconto',latin:'u dɨʃkõtu',meaning:'la réduction',kind:'Nom masculin'},
        {term:'o cartão',latin:'u kartãw',meaning:'la carte',kind:'Nom masculin'},
        {term:'o horário',latin:'u uráriu',meaning:'l’horaire',kind:'Nom masculin'},
        {term:'chegar',latin:'chɨgár',meaning:'arriver',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Comment dit-on « le train » au Portugal ?',options:['o comboio','o trem','o autocarro'],accepted:['o comboio'],explanation:'Au Portugal, le train se dit comboio.'},
        {type:'text',question:'Complétez : « aller-retour »',prompt:'___ e volta',accepted:['ida'],solution:'ida',explanation:'Ida e volta signifie aller-retour.'},
        {type:'text',question:'Traduisez : « la réduction »',prompt:'___',accepted:['desconto'],solution:'desconto',explanation:'Desconto signifie réduction.'},
        {type:'choice',question:'Que signifie queria dans une demande ?',options:['Je voudrais','Je voulais hier','Je dois'],accepted:['Je voudrais'],explanation:'L’imparfait queria sert souvent de formule polie.'}
      ]
    },
    4: {
      title:'Na farmácia', setting:'Demander un produit courant à la pharmacie',
      dialogue:[
        {speaker:'Cliente',original:'Boa tarde. Tem alguma coisa para a dor de garganta?',latin:'bó-a tárdɨ. tẽ algũ-a koiza pá-ra a dor dɨ gɐr-gãta?',fr:'Bonsoir. Avez-vous quelque chose contre le mal de gorge ?'},
        {speaker:'Farmacêutica',original:'Tem febre ou só dor?',latin:'tẽ fébrɨ ow só dor?',fr:'Avez-vous de la fièvre ou seulement mal ?'},
        {speaker:'Cliente',original:'Só dor e um pouco de tosse.',latin:'só dor i ũ púku dɨ tóʃɨ.',fr:'Seulement mal et un peu de toux.'},
        {speaker:'Farmacêutica',original:'Há quantos dias se sente assim?',latin:'á kwãtuʃ días sɨ sĩtɨ assĩ?',fr:'Depuis combien de jours vous sentez-vous ainsi ?'},
        {speaker:'Cliente',original:'Desde ontem à noite.',latin:'déʒdɨ õtẽ a nóitɨ.',fr:'Depuis hier soir.'},
        {speaker:'Farmacêutica',original:'Pode experimentar estas pastilhas. Siga as instruções da embalagem.',latin:'pódɨ ɨʃpɨrimẽtár éʃtaʃ paʃtílhaʃ. síga aʃ ĩʃtrusõĩʃ da ẽbalájẽi.',fr:'Vous pouvez essayer ces pastilles. Suivez les instructions de l’emballage.'},
        {speaker:'Cliente',original:'Quantas devo tomar por dia?',latin:'kwãtaʃ dévu tumár pur día?',fr:'Combien dois-je en prendre par jour ?'},
        {speaker:'Farmacêutica',original:'Siga a dose indicada na embalagem. Se não melhorar, consulte um médico.',latin:'síga a dózɨ ĩdikáda na ẽbalájẽi. sɨ nãw mɨlhorár, kõsúltɨ ũ médiku.',fr:'Suivez la dose indiquée sur l’emballage. Si cela ne s’améliore pas, consultez un médecin.'},
        {speaker:'Cliente',original:'Está bem. Quanto custa?',latin:'ɨʃtá bẽi. kwãtu kúʃta?',fr:'D’accord. Combien cela coûte-t-il ?'},
        {speaker:'Farmacêutica',original:'São seis euros e cinquenta.',latin:'sãw séiʃ éwruʃ i sĩkwẽta.',fr:'Six euros cinquante.'}
      ],
      grammar:[
        {title:'Demander un produit avec tem alguma coisa para',example:'Tem alguma coisa para a dor?',explanation:'Tem alguma coisa para… signifie « avez-vous quelque chose pour / contre… ? ».'},
        {title:'Exprimer une durée avec há quantos dias',example:'Há quantos dias se sente assim?',explanation:'Há quantos dias demande depuis combien de jours. Há marque ici le temps écoulé.'},
        {title:'Exprimer un point de départ avec desde',example:'Desde ontem à noite.',explanation:'Desde signifie « depuis » et introduit le moment où la situation a commencé.'},
        {title:'Donner une consigne polie avec l’impératif',example:'Siga as instruções.',explanation:'Siga est l’impératif de politesse de seguir, adressé à você.'},
        {title:'Exprimer une condition avec se',example:'Se não melhorar, consulte um médico.',explanation:'Se signifie « si » et introduit une condition. Le présent peut exprimer une situation future possible.'}
      ],
      vocabulary:[
        {term:'a farmácia',latin:'a farmásia',meaning:'la pharmacie',kind:'Nom féminin'},
        {term:'a dor de garganta',latin:'a dor dɨ gɐr-gãta',meaning:'le mal de gorge',kind:'Expression'},
        {term:'a febre',latin:'a fébrɨ',meaning:'la fièvre',kind:'Nom féminin'},
        {term:'a tosse',latin:'a tóʃɨ',meaning:'la toux',kind:'Nom féminin'},
        {term:'desde',latin:'déʒdɨ',meaning:'depuis',kind:'Préposition'},
        {term:'a pastilha',latin:'a paʃtílha',meaning:'la pastille',kind:'Nom féminin'},
        {term:'a instrução',latin:'a ĩʃtrusãw',meaning:'l’instruction',kind:'Nom féminin'},
        {term:'a embalagem',latin:'a ẽbalájẽi',meaning:'l’emballage',kind:'Nom féminin'},
        {term:'a dose',latin:'a dózɨ',meaning:'la dose',kind:'Nom féminin'},
        {term:'melhorar',latin:'mɨlhorár',meaning:'s’améliorer',kind:'Verbe'}
      ],
      exercises:[
        {type:'choice',question:'Quelle préposition signifie « depuis » ?',options:['desde','para','com'],accepted:['desde'],explanation:'Desde introduit le point de départ temporel.'},
        {type:'text',question:'Complétez : « la pharmacie »',prompt:'a ___',accepted:['farmácia'],solution:'farmácia',explanation:'Farmácia signifie pharmacie.'},
        {type:'text',question:'Traduisez : « la toux »',prompt:'a ___',accepted:['tosse'],solution:'tosse',explanation:'Tosse signifie toux.'},
        {type:'choice',question:'Que signifie se não melhorar ?',options:['Si cela ne s’améliore pas','Quand cela va mieux','Depuis hier'],accepted:['Si cela ne s’améliore pas'],explanation:'Se introduit une condition.'}
      ]
    },
    5: {
      title:'Um passeio ao fim de semana', setting:'Organiser une excursion près de Sintra',
      dialogue:[
        {speaker:'Joana',original:'O que vais fazer este fim de semana?',latin:'u kɨ vaiʃ fɐzér éʃtɨ fĩ dɨ sɨ-mána?',fr:'Qu’est-ce que tu vas faire ce week-end ?'},
        {speaker:'Miguel',original:'Ainda não sei. Estava a pensar ir a Sintra.',latin:'ɐĩda nãw séi. ɨʃtáva a pẽsár ir a sĩtra.',fr:'Je ne sais pas encore. Je pensais aller à Sintra.'},
        {speaker:'Joana',original:'Boa ideia! Podemos visitar o palácio e passear no centro.',latin:'bó-a idéia! pudémuʃ vizitár u palásiu i pasɨár nu sẽtru.',fr:'Bonne idée ! Nous pouvons visiter le palais et nous promener dans le centre.'},
        {speaker:'Miguel',original:'Como vamos até lá? De comboio?',latin:'kómu vámuʃ até lá? dɨ kõbói-u?',fr:'Comment allons-nous jusque-là ? En train ?'},
        {speaker:'Joana',original:'Sim. O comboio sai da estação do Rossio.',latin:'sĩ. u kõbói-u sai da ɨʃtasãw du rosíu.',fr:'Oui. Le train part de la gare du Rossio.'},
        {speaker:'Miguel',original:'A que horas devemos sair?',latin:'a kɨ óraʃ dɨvé-muʃ sair?',fr:'À quelle heure devons-nous partir ?'},
        {speaker:'Joana',original:'Se sairmos às nove, chegamos antes das dez.',latin:'sɨ saírmuʃ aʃ nóvɨ, chɨgá-muʃ ãtɨʃ daʃ déʃ.',fr:'Si nous partons à neuf heures, nous arrivons avant dix heures.'},
        {speaker:'Miguel',original:'Perfeito. Levo água e alguma coisa para comer.',latin:'pɨrféitu. lévu água i algũ-a koiza pá-ra kumér.',fr:'Parfait. J’emporte de l’eau et quelque chose à manger.'},
        {speaker:'Joana',original:'Eu levo fruta. Encontramo-nos às oito e meia na estação?',latin:'éw lévu frúta. ẽkõtrá-mu-nuʃ aʃ óitu i méia na ɨʃtasãw?',fr:'J’emporte des fruits. On se retrouve à huit heures et demie à la gare ?'},
        {speaker:'Miguel',original:'Combinado. Até sábado!',latin:'kõbinádu. até sábadu!',fr:'Entendu. À samedi !'}
      ],
      grammar:[
        {title:'Exprimer un projet avec ir + infinitif',example:'Vou fazer uma excursão.',explanation:'Ir au présent + infinitif exprime un futur proche ou un projet : vou, vais, vai, vamos…'},
        {title:'Exprimer une intention avec estar a pensar',example:'Estava a pensar ir a Sintra.',explanation:'Estar a pensar + infinitif signifie « penser à / envisager de ». L’imparfait adoucit la proposition.'},
        {title:'Proposer une activité avec podemos',example:'Podemos visitar o palácio.',explanation:'Podemos est la première personne du pluriel de poder : « nous pouvons ».'},
        {title:'La condition future avec le futur du subjonctif',example:'Se sairmos às nove, chegamos antes das dez.',explanation:'Après se dans une condition future, le portugais emploie souvent le futur du subjonctif : sairmos.'},
        {title:'Exprimer une obligation avec dever',example:'A que horas devemos sair?',explanation:'Dever + infinitif signifie devoir. Devemos correspond à « nous devons ».'}
      ],
      vocabulary:[
        {term:'o fim de semana',latin:'u fĩ dɨ sɨ-mána',meaning:'le week-end',kind:'Expression'},
        {term:'ainda não',latin:'ɐĩda nãw',meaning:'pas encore',kind:'Expression'},
        {term:'pensar em',latin:'pẽsár ẽi',meaning:'penser à',kind:'Verbe + préposition'},
        {term:'o palácio',latin:'u palásiu',meaning:'le palais',kind:'Nom masculin'},
        {term:'passear',latin:'pasɨár',meaning:'se promener',kind:'Verbe'},
        {term:'a estação',latin:'a ɨʃtasãw',meaning:'la gare, la station',kind:'Nom féminin'},
        {term:'sair',latin:'sair',meaning:'partir, sortir',kind:'Verbe'},
        {term:'antes de',latin:'ãtɨʃ dɨ',meaning:'avant de',kind:'Préposition'},
        {term:'levar',latin:'lɨvár',meaning:'emporter',kind:'Verbe'},
        {term:'combinado',latin:'kõbinádu',meaning:'entendu, convenu',kind:'Expression'}
      ],
      exercises:[
        {type:'choice',question:'Quelle structure exprime un projet proche ?',options:['ir + infinitif','estar + adjectif','ter + nom'],accepted:['ir + infinitif'],explanation:'Ir + infinitif exprime un projet ou un futur proche.'},
        {type:'text',question:'Complétez : « le week-end »',prompt:'o ___ de semana',accepted:['fim'],solution:'fim',explanation:'Fim de semana signifie week-end.'},
        {type:'text',question:'Traduisez : « se promener »',prompt:'___',accepted:['passear'],solution:'passear',explanation:'Passear signifie se promener.'},
        {type:'choice',question:'Quelle forme suit souvent se pour une condition future ?',options:['Le futur du subjonctif','Le passé composé','L’infinitif personnel'],accepted:['Le futur du subjonctif'],explanation:'Le futur du subjonctif est courant dans les propositions conditionnelles introduites par se.'}
      ]
    }
  }
};
