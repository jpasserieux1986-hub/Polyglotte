// Dix premières leçons complémentaires de néerlandais.
// Transcription de travail à partir du PDF fourni : les dialogues restent dans leur ordre
// et leur longueur d'origine. Les aides de prononciation sont indicatives, jamais une
// transcription phonétique scientifique.
export const dutchSupplementaryLessons = [
 {id:'nl-les-1',level:'A1',title:'Ça va ?',subtitle:'Premiers échanges et salutations',dialogue:[
  ['Thomas','Dag!','dakh','Salut !'],
  ['Julia','Hoi!','hoï','Salut !'],
  ['Thomas','Alles goed?','al-les khout','Tout va bien ?'],
  ['Julia','Ja, prima.','ya, pri-ma','Oui, très bien.'],
  ['Thomas','En met jou ook?','èn met yaou ook','Et toi aussi, ça va ?'],
  ['Julia','Ja hoor.','ya hoor','Oui, tout va bien.']
 ],grammar:[
  ['Les salutations familières','Dag! / Hoi!','Dag et hoi sont des salutations courantes et familières. Goedendag est plus neutre ou plus formel.'],
  ['Demander si tout va bien','Alles goed?','Forme abrégée de Gaat alles goed? : « Tout va bien ? ».'],
  ['Répondre avec prima','Ja, prima.','Prima signifie « très bien », « parfait ».'],
  ['Employer hoor','Ja hoor.','Hoor renforce la réponse et lui donne un ton naturel et rassurant.']
 ],vocabulary:[
  ['dag','dakh','salut ; bonjour','salutation'],['hoi','hoï','salut','salutation'],['alles','al-les','tout','pronom'],['goed','khout','bien','adjectif/adverbe'],['prima','pri-ma','très bien, parfait','adjectif'],['en','èn','et','conjonction'],['met','met','avec','préposition'],['jou','yaou','toi','pronom'],['ook','ook','aussi','adverbe'],['hoor','hoor','particule de renforcement','particule']
 ],exercises:[
  {type:'translate',prompt:'Traduis en néerlandais : « Salut, Thomas. »',solution:'Dag, Thomas.'},
  {type:'translate',prompt:'Traduis en néerlandais : « Tout va bien ? »',solution:'Alles goed?'},
  {type:'translate',prompt:'Traduis en néerlandais : « Oui, très bien. »',solution:'Ja, prima.'},
  {type:'translate',prompt:'Traduis en néerlandais : « Et toi ? »',solution:'En met jou?'}
 ],notes:['La transcription de prononciation du document est une aide approximative pour francophones ; elle ne remplace pas l’écoute du néerlandais.']},
 {id:'nl-les-2',level:'A1',title:'Dans un café',subtitle:'Commander poliment',dialogue:[
  ['Client','Mag ik ’t bestellen?','mak ik et bestèl-len','Puis-je commander ?'],
  ['Serveur','Ja, zegt u het maar.','ya, zèkht u et maar','Oui, je vous écoute (dites-moi).'],
  ['Client','Een koffie met appeltaart, alstublieft.','eun kof-fi met ap-pel-taart, als-tu-blieft','Un café avec une part de tarte aux pommes, s’il vous plaît.'],
  ['Serveur','Met of zonder slagroom?','met of zon-der slakh-room','Avec ou sans crème chantilly ?'],
  ['Client','Met graag.','met khraakh','Avec, s’il vous plaît.']
 ],grammar:[
  ['Demander la permission avec mag ik','Mag ik ’t bestellen?','Mag ik + infinitif signifie « puis-je… ? ». Mag est une forme de mogen.'],
  ['La formule polie u','Zegt u het maar.','U est le pronom de politesse « vous ». Le verbe conjugué se place après le sujet u.'],
  ['L’impératif poli','Zegt u het maar.','À l’oral, cette formule signifie « dites-moi / je vous écoute ».'],
  ['Former des mots composés','slagroom, appeltaart','En néerlandais, les noms composés s’écrivent généralement en un seul mot.'],
  ['Exprimer le choix','Met of zonder slagroom?','Of signifie « ou » ; zonder signifie « sans ».']
 ],vocabulary:[
  ['bestellen','bestèl-len','commander','verbe'],['mag','makh','pouvoir (permission)','verbe'],['koffie','kof-fi','café','nom'],['appel','ap-pel','pomme','nom'],['taart','taart','tarte','nom'],['alstublieft','als-tu-blieft','s’il vous plaît','expression'],['zeggen','zèk-khen','dire','verbe'],['maar','maar','donc ; allez-y','particule'],['met','met','avec','préposition'],['zonder','zon-der','sans','préposition'],['slagroom','slakh-room','crème chantilly','nom'],['graag','khraakh','volontiers, s’il vous plaît','adverbe']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Une tarte aux pommes, s’il vous plaît. »',solution:'Een appeltaart, alstublieft.'},
  {type:'translate',prompt:'Traduis : « Un café sans crème. »',solution:'Een koffie zonder slagroom.'},
  {type:'fill',prompt:'Complète : « Avec ou sans crème chantilly ? » — Met of ___ slagroom?',solution:'zonder'},
  {type:'fill',prompt:'Complète : « Oui, je vous écoute. » — Ja, zegt u het ___.',solution:'maar'}
 ],notes:['Dans le dialogue original, la commande est « een koffie met appeltaart » ; l’expression est conservée et expliquée dans son contexte.']},
 {id:'nl-les-3',level:'A1',title:'Le taxi',subtitle:'Indiquer une destination et demander l’arrêt',dialogue:[
  ['Chauffeur','Dag meneer.','dakh me-neer','Bonjour monsieur.'],
  ['Passagère','Goedendag mevrouw.','khout-en-dakh me-vraou','Bonjour madame.'],
  ['Chauffeur','Waar moet u zijn?','vaar mout u zayn','Où allez-vous ?'],
  ['Passagère','Ik woon in de Koningstraat, op nummer tien.','ik voon in de koo-ning-straat, op num-mer teen','J’habite rue du Roi, au numéro dix.'],
  ['Chauffeur','Oh nee, u kunt hier stoppen.','ooh nay, u kunt hier stop-pen','Ah non, vous pouvez vous arrêter ici.']
 ],grammar:[
  ['Le verbe modal moeten','Waar moet u zijn?','Moeten signifie devoir. Il est conjugué ici avec u : moet u. L’infinitif se place à la fin lorsqu’il accompagne un autre verbe.'],
  ['Le verbe kunnen','U kunt hier stoppen.','Kunnen signifie pouvoir. U kunt est la forme polie.'],
  ['La place du verbe à l’infinitif','U kunt hier stoppen.','Après un verbe modal, l’infinitif se place à la fin du groupe verbal.'],
  ['Indiquer une adresse','in de Koningstraat, op nummer tien','In introduit la rue ; op nummer indique le numéro.']
 ],vocabulary:[
  ['meneer','me-neer','monsieur','nom'],['mevrouw','me-vraou','madame','nom'],['waar','vaar','où','adverbe interrogatif'],['moeten','mou-ten','devoir','verbe'],['zijn','zayn','être','verbe'],['wonen','voo-nen','habiter','verbe'],['straat','straat','rue','nom'],['nummer','num-mer','numéro','nom'],['kunnen','kun-nen','pouvoir','verbe'],['stoppen','stop-pen','s’arrêter','verbe']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Vous pouvez vous arrêter. »',solution:'U kunt stoppen.'},
  {type:'translate',prompt:'Traduis : « J’habite ici, au numéro dix. »',solution:'Ik woon hier, op nummer tien.'},
  {type:'translate',prompt:'Traduis : « Où allez-vous ? »',solution:'Waar moet u zijn?'},
  {type:'translate',prompt:'Traduis : « Bonjour, monsieur. »',solution:'Goedendag, meneer.'}
 ],notes:['Dans une phrase avec un verbe modal (kunnen, moeten), l’infinitif se place à la fin.']},
 {id:'nl-les-4',level:'A1',title:'Au foyer d’étudiants',subtitle:'Parler de son origine et de son logement',dialogue:[
  ['Thomas','Waar kom je vandaan?','vaar kom ye van-daan','D’où viens-tu ?'],
  ['Julia','Ik kom uit Argentinië.','ik kom euyt ar-khen-ti-nie','Je viens d’Argentine.'],
  ['Thomas','En jij?','èn yey','Et toi ?'],
  ['Julia','Uit België.','euyt bel-khie','De Belgique.'],
  ['Thomas','En waar is je kamer?','èn vaar is ye kaa-mer','Et où est ta chambre ?'],
  ['Julia','Op de tweede verdieping.','op de tvee-de ver-die-ping','Au deuxième étage.'],
  ['Thomas','Ah, ik heb een kamer op de vierde verdieping.','a, ik hep eun kaa-mer op de vier-de ver-die-ping','Ah, j’ai une chambre au quatrième étage.']
 ],grammar:[
  ['Demander la provenance','Waar kom je vandaan?','Waar… vandaan signifie « d’où ». Le verbe komen est conjugué avec je : kom.'],
  ['Employer uit','Ik kom uit Argentinië.','Uit indique l’origine : venir de.'],
  ['Le pronom accentué jij','En jij?','Jij est la forme accentuée de je, utilisée pour insister ou dans une phrase elliptique.'],
  ['L’article het','het studentenhuis','Het est l’article défini des noms neutres ; de s’emploie avec les noms communs.'],
  ['Les ordinaux','de tweede verdieping, de vierde verdieping','Tweede signifie deuxième et vierde signifie quatrième.']
 ],vocabulary:[
  ['komen','koo-men','venir','verbe'],['vandaan','van-daan','de provenance','adverbe'],['uit','euyt','de (origine)','préposition'],['Argentinië','ar-khen-ti-nie','Argentine','nom propre'],['België','bel-khie','Belgique','nom propre'],['kamer','kaa-mer','chambre','nom'],['verdieping','ver-die-ping','étage','nom'],['tweede','tvee-de','deuxième','ordinal'],['vierde','vier-de','quatrième','ordinal'],['studentenhuis','stu-den-ten-heuys','foyer d’étudiants','nom']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Où est ma chambre ? »',solution:'Waar is mijn kamer?'},
  {type:'translate',prompt:'Traduis : « Je viens de Belgique. »',solution:'Ik kom uit België.'},
  {type:'translate',prompt:'Traduis : « J’habite au troisième étage. »',solution:'Ik woon op de derde verdieping.'},
  {type:'translate',prompt:'Traduis : « Je viens d’Argentine. »',solution:'Ik kom uit Argentinië.'}
 ],notes:['Le document distingue je (forme non accentuée) et jij (forme accentuée).']},
 {id:'nl-les-5',level:'A1',title:'Au cinéma',subtitle:'Proposer une sortie',dialogue:[
  ['Julia','Ik heb zin om vanavond uit te gaan.','ik hep zin om van-aa-vond euyt te khaan','J’ai envie de sortir ce soir.'],
  ['Thomas','Dat is een prima idee.','dat is eun pri-ma i-dee','C’est une très bonne idée.'],
  ['Julia','Waar gaan we naartoe?','vaar khaan ve naar-too','Où allons-nous ?'],
  ['Thomas','Wil je naar de film?','vil ye naar de film','Veux-tu aller au cinéma ?'],
  ['Julia','Oké, leuk!','o-kee, leuk','D’accord, chouette !'],
  ['Thomas','Naar welke voorstelling?','naar vel-ke voor-stel-ling','À quelle séance ?']
 ],grammar:[
  ['Exprimer une envie','Ik heb zin om…','Avoir envie de se dit zin hebben om, suivi d’un infinitif.'],
  ['Parler d’une sortie','uitgaan','Uitgaan signifie sortir (pour se divertir).'],
  ['Construire une question avec wil je','Wil je naar de film?','Wil est la forme de willen avec je dans l’ordre interrogatif.'],
  ['Demander une destination','Waar gaan we naartoe?','Naartoe indique la direction ; waar naartoe signifie « où / vers où ».'],
  ['Employer les adjectifs invariables','prima, leuk','Prima et leuk s’emploient ici comme adjectifs attributs.']
 ],vocabulary:[
  ['zin hebben','zin hè-ben','avoir envie','expression'],['vanavond','van-aa-vond','ce soir','adverbe'],['uitgaan','euyt-khaan','sortir','verbe'],['idee','i-dee','idée','nom'],['gaan','khaan','aller','verbe'],['naartoe','naar-too','vers (où)','adverbe'],['willen','vil-len','vouloir','verbe'],['film','film','film, cinéma','nom'],['leuk','leuk','sympa, chouette','adjectif'],['voorstelling','voor-stel-ling','séance, représentation','nom']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « J’ai envie de sortir ce soir. »',solution:'Ik heb zin om vanavond uit te gaan.'},
  {type:'translate',prompt:'Traduis : « C’est une très bonne idée. »',solution:'Dat is een prima idee.'},
  {type:'translate',prompt:'Traduis : « Où allons-nous ce soir ? »',solution:'Waar gaan we vanavond naartoe?'},
  {type:'translate',prompt:'Traduis : « À quelle séance veux-tu aller ? »',solution:'Naar welke voorstelling wil je?'}
 ],notes:['Le groupe om… te + infinitif exprime ici le but ou l’activité désirée.']},
 {id:'nl-les-6',level:'A1',title:'Un jour de congé',subtitle:'Parler de ses projets et de ses possibilités',dialogue:[
  ['Thomas','Ik heb vandaag een vrije dag.','ik hep van-dakh eun vrie dakh','J’ai un jour de congé aujourd’hui.'],
  ['Julia','Wat kan ik gaan doen?','vat kan ik khaan doon','Que puis-je faire ?'],
  ['Thomas','Een stukje fietsen?','eun stuk-ye fiet-sen','Faire un petit tour à vélo ?'],
  ['Julia','Of naar het strand gaan?','of naar et strand khaan','Ou aller à la plage ?'],
  ['Thomas','Of boodschappen doen?','of bood-skhap-pen doon','Ou faire des courses ?'],
  ['Julia','Nee, ik blijf gewoon thuis!','nay, ik blayf khe-voon theuys','Non, je reste simplement à la maison !']
 ],grammar:[
  ['L’adjectif devant un nom','een vrije dag','L’adjectif épithète prend généralement -e devant un nom commun avec l’article indéfini de genre commun.'],
  ['Le verbe irrégulier hebben','Ik heb…','Hebben signifie avoir ; heb est la première personne du singulier.'],
  ['Le verbe modal kunnen','Wat kan ik doen?','Kunnen signifie pouvoir. Après kan, l’infinitif doen se place à la fin.'],
  ['Le verbe séparable thuisblijven','Ik blijf thuis.','Thuisblijven signifie rester à la maison. Au présent, la particule thuis se place à la fin : ik blijf thuis.'],
  ['Proposer plusieurs activités','fietsen, naar het strand gaan, boodschappen doen','L’infinitif peut être employé seul dans une proposition ou une suggestion.']
 ],vocabulary:[
  ['vandaag','van-dakh','aujourd’hui','adverbe'],['vrij','vray','libre','adjectif'],['vrije dag','vrie dakh','jour de congé','expression'],['kunnen','kun-nen','pouvoir','verbe'],['doen','doon','faire','verbe'],['stukje','stuk-ye','petit morceau / petit tour','nom'],['fietsen','fiet-sen','faire du vélo','verbe'],['strand','strand','plage','nom'],['boodschappen doen','bood-skhap-pen doon','faire les courses','expression'],['blijven','blay-ven','rester','verbe'],['thuis','theuys','à la maison','adverbe'],['gewoon','khe-voon','simplement, tout simplement','adverbe']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Je reste à la maison aujourd’hui. »',solution:'Ik blijf vandaag thuis.'},
  {type:'translate',prompt:'Traduis : « Que puis-je faire ? »',solution:'Wat kan ik doen?'},
  {type:'fill',prompt:'Complète : « Je peux faire du vélo. » — Ik kan ___ .',solution:'fietsen'},
  {type:'translate',prompt:'Traduis : « Veux-tu aller à la plage ? »',solution:'Wil je naar het strand gaan?'}
 ],notes:['Le verbe blijven est irrégulier. Dans le verbe séparable thuisblijven, thuis se place à la fin : Ik blijf thuis.']},
 {id:'nl-les-7',level:'A1',title:'Révision des six premières leçons',subtitle:'Prononciation, articles et conjugaison',dialogue:[
  ['Thomas','Goedendag.','khout-en-dakh','Bonjour.'],
  ['Julia','Dag.','dakh','Salut.'],
  ['Thomas','Alles goed?','al-les khout','Tout va bien ?'],
  ['Julia','Ja, prima.','ya, pri-ma','Oui, très bien.'],
  ['Thomas','Waar kom je vandaan?','vaar kom ye van-daan','D’où viens-tu ?'],
  ['Julia','Uit België.','euyt bel-khie','De Belgique.'],
  ['Thomas','Wil je een koffie met appeltaart?','vil ye eun kof-fi met ap-pel-taart','Veux-tu un café avec une tarte aux pommes ?'],
  ['Julia','Ja, graag.','ya, khraakh','Oui, volontiers.'],
  ['Thomas','Ik heb vandaag een vrije dag.','ik hep van-dakh eun vrie dakh','J’ai un jour de congé aujourd’hui.'],
  ['Julia','Heb je zin om naar het strand te gaan?','hep ye zin om naar et strand te khaan','As-tu envie d’aller à la plage ?'],
  ['Thomas','Oké, leuk!','o-kee, leuk','D’accord, chouette !']
 ],grammar:[
  ['Prononciation : voyelles brèves et longues','man / maan ; bed / beet','Une voyelle suivie d’une consonne dans une syllabe fermée est généralement brève ; dans une syllabe ouverte, elle est souvent longue.'],
  ['Articles définis : de et het','de taxi ; het studentenhuis','De accompagne les noms de genre commun ; het accompagne les noms neutres. Le genre se mémorise avec chaque nom.'],
  ['Article indéfini : een','een koffie','Een est l’article indéfini pour les trois genres.'],
  ['Présent régulier','ik woon ; jij woont ; wij wonen','Pour la première personne, on retire -en de l’infinitif. Avec jij/je, on ajoute généralement -t ; au pluriel, on garde l’infinitif.'],
  ['Verbes irréguliers et modaux','ik heb ; ik kan ; ik mag','Hebben, kunnen et mogen présentent des formes irrégulières à mémoriser.'],
  ['Verbes à particule séparable','Ik blijf thuis.','Dans thuisblijven, la particule thuis se sépare du verbe conjugué et se place en fin de proposition.']
 ],vocabulary:[
  ['de','de','article défini de genre commun','article'],['het','het','article défini neutre','article'],['een','eun','un, une','article'],['ik','ik','je, moi','pronom'],['jij','yay','tu, toi (accentué)','pronom'],['u','u','vous (politesse)','pronom'],['wonen','voo-nen','habiter','verbe'],['bestellen','bestèl-len','commander','verbe'],['blijven','blay-ven','rester','verbe'],['doen','doon','faire','verbe'],['fietsen','fiet-sen','faire du vélo','verbe'],['hebben','heb-ben','avoir','verbe'],['kunnen','kun-nen','pouvoir','verbe'],['mogen','moo-khen','avoir la permission','verbe']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Je commande. »',solution:'Ik bestel.'},
  {type:'translate',prompt:'Traduis : « Je reste à la maison ; nous restons à la maison. »',solution:'Ik blijf thuis; we blijven thuis.'},
  {type:'translate',prompt:'Traduis : « J’habite ; nous habitons ; vous habitez (politesse). »',solution:'Ik woon; we wonen; u woont.'},
  {type:'translate',prompt:'Traduis : « Je peux ; nous pouvons ; je peux (permission). »',solution:'Ik kan; we kunnen; ik mag.'}
 ],notes:['La leçon 7 reprend les notions des six leçons précédentes. Les explications détaillées sur l’orthographe, les articles, les pronoms, les verbes réguliers, irréguliers et séparables sont conservées dans cette synthèse.']},
 {id:'nl-les-8',level:'A1',title:'Amoureuse',subtitle:'Parler des sentiments et deviner une nouvelle',dialogue:[
  ['Julia','Je mag drie keer raden!','ye makh drie keer raa-den','Tu as trois chances de deviner !'],
  ['Thomas','Je bent verliefd.','ye bent ver-lieft','Tu es amoureuse.'],
  ['Julia','Precies, maar hoe weet jij dat nou?','pre-sies, maar hou veet yey dat naou','Exactement, mais enfin, comment peux-tu le savoir ?'],
  ['Thomas','Tja… en wie is de gelukkige?','tya… èn vie is de khe-luk-ki-khe','Eh… et qui est l’heureux élu ?'],
  ['Julia','Hij is groot, blond, sterk en erg lief!','hey is khroot, blond, sterk èn erkh lief','Il est grand, blond, fort et très gentil !'],
  ['Thomas','Maar hoe heet hij?','maar hou heet hey','Mais comment s’appelle-t-il ?'],
  ['Julia','O, hij heet Martin.','o, hey heet mar-tin','Oh, il s’appelle Martin.']
 ],grammar:[
  ['Le verbe modal mogen','Je mag drie keer raden.','Mag est la forme de mogen avec je/jij inversé dans la phrase interrogative ou avec je sujet : ici « tu peux ».'],
  ['Le présent de zijn','Je bent verliefd.','Bent est la deuxième personne du singulier du verbe zijn (être).'],
  ['L’inversion dans la question','Hoe weet jij dat?','Dans une question, le verbe conjugué précède souvent le sujet.'],
  ['Les adjectifs attributs','Hij is groot, blond, sterk en lief.','Après zijn, les adjectifs attributs ne prennent pas de terminaison -e.'],
  ['Le verbe heet','Hoe heet hij?','Heet est la troisième personne du singulier de heten : s’appeler.']
 ],vocabulary:[
  ['raden','raa-den','deviner','verbe'],['drie keer','drie keer','trois fois','expression'],['verliefd','ver-lieft','amoureux / amoureuse','adjectif'],['precies','pre-sies','exactement','adverbe'],['maar','maar','mais','conjonction'],['weten','vee-ten','savoir','verbe'],['gelukkig','khe-luk-kikh','heureux','adjectif'],['groot','khroot','grand','adjectif'],['blond','blond','blond','adjectif'],['sterk','sterk','fort','adjectif'],['lief','lief','gentil, adorable','adjectif'],['heten','hee-ten','s’appeler','verbe']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Martin est amoureux. »',solution:'Martin is verliefd.'},
  {type:'translate',prompt:'Traduis : « Tu as trois chances de deviner. »',solution:'Je mag drie keer raden.'},
  {type:'translate',prompt:'Traduis : « Comment s’appelle-t-il ? »',solution:'Hoe heet hij?'},
  {type:'fill',prompt:'Complète : « Il est grand, blond et fort. » — Hij is groot, blond en ___.',solution:'sterk'}
 ],notes:['Le dialogue source présente une femme amoureuse ; l’adjectif verliefd s’accorde en français, mais reste identique en néerlandais.']},
 {id:'nl-les-9',level:'A1',title:'À la plage',subtitle:'Parler de la chaleur, de la soif et des affaires oubliées',dialogue:[
  ['Thomas','Wat een hitte!','vat eun hit-te','Quelle chaleur !'],
  ['Julia','Nou zeg, warm is het hè?','naou zèkh, varm is et hè','Eh bien, qu’est-ce qu’il fait chaud, hein ?'],
  ['Thomas','Het is zeker dertig graden.','et is zee-ker der-tikh khraa-den','Il fait certainement trente degrés.'],
  ['Julia','Hebben jullie geen dorst?','heb-ben yu-lie khéén dorst','Vous n’avez pas soif ?'],
  ['Thomas','Jawel, we hebben vreselijke dorst.','ya-vel, ve heb-ben vre-se-lik-ke dorst','Si, nous avons une soif terrible.'],
  ['Julia','Waar is de koelbox met het water?','vaar is de koul-boks met et vaa-ter','Où est la glacière avec l’eau ?'],
  ['Thomas','O jee, die staat nog thuis.','o yé, die staat nokh theuys','Oh mince, elle est encore à la maison.']
 ],grammar:[
  ['L’exclamation avec wat een','Wat een hitte!','Wat een + nom exprime une exclamation : « quelle… ! ».'],
  ['La négation avec geen','Hebben jullie geen dorst?','Geen est utilisé devant un nom indéfini. La réponse affirmative à une question négative peut commencer par jawel.'],
  ['Répondre à une question négative','Jawel, we hebben…','Jawel signifie « si » et sert à contredire une négation.'],
  ['L’adjectif épithète','vreselijke dorst','L’adjectif placé devant un nom commun prend généralement -e.'],
  ['Les verbes d’état staan et zijn','Die staat nog thuis.','Staan décrit la position ou la présence d’un objet : la glacière se trouve encore à la maison.']
 ],vocabulary:[
  ['hitte','hit-te','chaleur','nom'],['warm','varm','chaud','adjectif'],['zeker','zee-ker','certainement','adverbe'],['dertig','der-tikh','trente','nombre'],['graad','khraad','degré','nom'],['jullie','yu-lie','vous (pluriel)','pronom'],['geen','khéén','ne… pas de / aucun','déterminant négatif'],['dorst','dorst','soif','nom'],['jawel','ya-vel','si (réponse affirmative)','particule'],['vreselijk','vre-se-lik','terrible','adjectif'],['koelbox','koul-boks','glacière','nom'],['water','vaa-ter','eau','nom'],['staan','staan','être placé, se trouver','verbe'],['nog','nokh','encore','adverbe'],['thuis','theuys','à la maison','adverbe']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Il fait chaud : il fait trente degrés. »',solution:'Het is warm: het is dertig graden.'},
  {type:'translate',prompt:'Traduis : « La glacière avec l’eau est encore à la plage. »',solution:'De koelbox met het water staat nog op het strand.'},
  {type:'translate',prompt:'Traduis : « Nous avons très soif. »',solution:'We hebben vreselijke dorst.'},
  {type:'fill',prompt:'Complète : « Vous n’avez pas soif ? » — Hebben jullie ___ dorst?',solution:'geen'}
 ],notes:['Jawel est une réponse affirmative à une question négative : « si ». Ne pas le confondre avec ja, qui confirme simplement.']},
 {id:'nl-les-10',level:'A1',title:'Chez le marchand de légumes',subtitle:'Acheter des fruits et demander leur qualité',dialogue:[
  ['Marchand','Wie is er aan de beurt?','vie is er aan de beurt','C’est à qui le tour ?'],
  ['Cliente','Ik.','ik','Moi.'],
  ['Marchand','Heeft u bananen?','heeft u ba-naa-nen','Avez-vous des bananes ?'],
  ['Cliente','Nee mevrouw, de bananen zijn op.','nay me-vraou, de ba-naa-nen zayn op','Non madame, les bananes sont épuisées.'],
  ['Cliente','En zijn de aardbeien lekker?','èn zayn de aard-bay-en lek-ker','Et les fraises, sont-elles bonnes ?'],
  ['Marchand','Die zijn heerlijk.','die zayn heer-lik','Elles sont délicieuses.'],
  ['Marchand','En ze zijn niet duur.','èn ze zayn niet duur','Et elles ne sont pas chères.'],
  ['Cliente','Goed, dan neem ik die ook.','khout, dan neem ik die ook','Bien, alors j’en prends aussi.']
 ],grammar:[
  ['Demander qui est le prochain','Wie is er aan de beurt?','Expression courante pour demander à qui est le tour.'],
  ['La forme polie u','Heeft u bananen?','U est le pronom de politesse ; le verbe prend la forme de la troisième personne du singulier.'],
  ['Le pluriel en -en','banaan → bananen','La plupart des noms forment leur pluriel en -en. Les règles d’orthographe déterminent les éventuelles modifications de voyelles.'],
  ['Le démonstratif die','Die zijn heerlijk.','Die remplace ici un nom pluriel déjà mentionné : « celles-ci / elles ».'],
  ['La négation avec niet','Ze zijn niet duur.','Niet nie une qualité ou un adjectif : « elles ne sont pas chères ».']
 ],vocabulary:[
  ['aan de beurt','aan de beurt','être son tour','expression'],['hebben','heb-ben','avoir','verbe'],['banaan','ba-naan','banane','nom'],['op zijn','op zayn','être épuisé, ne plus être disponible','expression'],['aardbei','aard-bay','fraise','nom'],['lekker','lek-ker','bon, délicieux','adjectif'],['heerlijk','heer-lik','délicieux','adjectif'],['duur','duur','cher','adjectif'],['nemen','nee-men','prendre','verbe'],['die','die','celui/celle(s)-ci ; les','pronom démonstratif'],['niet','niet','ne… pas','adverbe de négation'],['mevrouw','me-vraou','madame','nom']
 ],exercises:[
  {type:'translate',prompt:'Traduis : « Donnez-moi un kilo de bananes, s’il vous plaît. »',solution:'Geeft u dan maar een kilo bananen, alstublieft.'},
  {type:'translate',prompt:'Traduis : « Les prunes sont-elles bonnes ? »',solution:'Zijn de pruimen lekker?'},
  {type:'translate',prompt:'Traduis : « Les fraises sont délicieuses et pas chères. »',solution:'De aardbeien zijn heerlijk en niet duur.'},
  {type:'translate',prompt:'Traduis : « C’est à qui le tour ? »',solution:'Wie is er aan de beurt?'}
 ],notes:['Le pluriel de banaan est bananen ; celui de pruim est pruimen. Le démonstratif die peut remplacer le nom pour éviter une répétition.']}
];
