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
  {direction:'nl-fr',prompt:'Hoi Ingrid.',solution:'Salut Ingrid.'},
  {direction:'nl-fr',prompt:'Dag.',solution:'Salut.'},
  {direction:'nl-fr',prompt:'Alles goed met Luuk?',solution:'Tout va bien avec Luuk ?'},
  {direction:'nl-fr',prompt:'Alles prima.',solution:'Tout va très bien.'},
  {direction:'nl-fr',prompt:'Ja Thomas.',solution:'Oui Thomas.'},
  {direction:'fr-nl',prompt:'Complète : « Salut Tim. » — ___ Tim.',solution:'Hoi Tim.'},
  {direction:'fr-nl',prompt:'Complète : « Parfait. » — ___.',solution:'Prima.'},
  {direction:'fr-nl',prompt:'Complète : « Ça va ? » — Alles ___?',solution:'Alles goed?'},
  {direction:'fr-nl',prompt:'Complète : « Et toi ? » — ___ jou ook?',solution:'En met jou ook?'},
  {direction:'fr-nl',prompt:'Complète : « Mais bien sûr. » — Ja ___.',solution:'Ja hoor.'}
 ],notes:['La transcription de prononciation du document est une aide approximative pour francophones ; elle ne remplace pas l’écoute du néerlandais.']},
 {id:'nl-les-2',level:'A1',title:'Dans un café',subtitle:'Commander poliment',dialogue:[
  ['Client','Mag ik ’t bestellen?','mak ik et bestèl-len','Puis-je commander ?'],
  ['Serveur','Ja, zegt u het maar.','ya, zèkht u et maar','Oui, je vous écoute (dites-moi).'],
  ['Client','Een koffie met appeltaart, alstublieft.','eun kof-fi met ap-pel-taart, als-tu-blieft','Un café avec une part de tarte aux pommes, s’il vous plaît.'],
  ['Serveur','Met of zonder slagroom?','met of zon-der slakh-room','Avec ou sans crème chantilly ?'],
  ['Client','Met graag.','met khraakh','Avec, s’il vous plaît.']
 ],grammar:[
  ['Demander la permission avec mag ik','Mag ik ’t bestellen?','Mag ik + infinitif signifie « puis-je… ? ». Mag est une forme de mogen.'],
  ['La formule polie u','Zegt u het maar.','U est le pronom de politesse « vous ». Dans cette formule de politesse à valeur d’invitation (« je vous écoute »), le verbe précède u : zeg(t) u. Dans une phrase déclarative, u commande normalement la forme verbale de la troisième personne du singulier.'],
  ['L’impératif poli','Zegt u het maar.','À l’oral, cette formule signifie « dites-moi / je vous écoute ».'],
  ['Former des mots composés','slagroom, appeltaart','En néerlandais, les noms composés s’écrivent généralement en un seul mot.'],
  ['Exprimer le choix','Met of zonder slagroom?','Of signifie « ou » ; zonder signifie « sans ».']
 ],vocabulary:[
  ['bestellen','bestèl-len','commander','verbe'],['mag','makh','pouvoir (permission)','verbe'],['koffie','kof-fi','café','nom'],['appel','ap-pel','pomme','nom'],['taart','taart','tarte','nom'],['alstublieft','als-tu-blieft','s’il vous plaît','expression'],['zeggen','zèk-khen','dire','verbe'],['maar','maar','donc ; allez-y','particule'],['met','met','avec','préposition'],['zonder','zon-der','sans','préposition'],['slagroom','slakh-room','crème chantilly','nom'],['graag','khraakh','volontiers, s’il vous plaît','adverbe']
 ],exercises:[
  {
    direction: "nl-fr",
    prompt: "Een appeltaart graag.",
    solution: "Une tarte aux pommes, s’il vous plaît."
  },
  {
    direction: "nl-fr",
    prompt: "Een koffie zonder room.",
    solution: "Un café sans crème."
  },
  {
    direction: "nl-fr",
    prompt: "Zegt u het maar.",
    solution: "Je vous écoute ; dites-moi."
  },
  {
    direction: "nl-fr",
    prompt: "Gaat alles goed?",
    solution: "Tout va bien ?"
  },
  {
    direction: "nl-fr",
    prompt: "Mag ik bestellen?",
    solution: "Puis-je commander ?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Avec de la crème chantilly. » — ___ slagroom.",
    solution: "Met slagroom."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Je vous écoute. » — ___ u het maar.",
    solution: "Zegt u het maar."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Un café, s’il vous plaît. » — Een koffie ___.",
    solution: "Een koffie alstublieft."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Dans un café. » — In ___ café.",
    solution: "In een café."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Bonjour. » — ___.",
    solution: "Goedendag."
  }
],notes:['Dans le dialogue original, la commande est « een koffie met appeltaart » ; l’expression est conservée et expliquée dans son contexte.']},
 {id:'nl-les-3',level:'A1',title:'Le taxi',subtitle:'Indiquer une destination et demander l’arrêt',dialogue:[
  ['Chauffeur','Dag meneer.','dakh me-neer','Bonjour monsieur.'],
  ['Passagère','Goedendag mevrouw.','khout-en-dakh me-vraou','Bonjour madame.'],
  ['Chauffeur','Waar moet u zijn?','vaar mout u zayn','Où allez-vous (*où devez-vous être ?*) ?'],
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
  {
    direction: "nl-fr",
    prompt: "U kunt stoppen.",
    solution: "Vous pouvez vous arrêter."
  },
  {
    direction: "nl-fr",
    prompt: "Ik woon hier, op nummer tien.",
    solution: "J’habite ici, au numéro dix."
  },
  {
    direction: "nl-fr",
    prompt: "Waar moet u zijn?",
    solution: "Où allez-vous ? / Où devez-vous être ?"
  },
  {
    direction: "nl-fr",
    prompt: "Goedendag mevrouw.",
    solution: "Bonjour madame."
  },
  {
    direction: "nl-fr",
    prompt: "Zegt u het maar.",
    solution: "Je vous écoute ; dites-moi."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Bonjour madame. » — ___ mevrouw.",
    solution: "Goedendag mevrouw."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Où pouvez-vous vous arrêter ? » — Waar kunt u ___?",
    solution: "Waar kunt u stoppen?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « J’habite rue du Roi. » — Ik woon in de ___.",
    solution: "Ik woon in de Koningstraat."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Au numéro un. » — Op nummer ___.",
    solution: "Op nummer één."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Vous pouvez commander un café avec une tarte aux pommes. » — U kunt een koffie met appeltaart ___.",
    solution: "U kunt een koffie met appeltaart bestellen."
  }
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
  {
    direction: "nl-fr",
    prompt: "Waar is je kamer?",
    solution: "Où est ta chambre ?"
  },
  {
    direction: "nl-fr",
    prompt: "En jij? Waar kom je vandaan?",
    solution: "Et toi ? D’où viens-tu ?"
  },
  {
    direction: "nl-fr",
    prompt: "Ik kom uit Amsterdam.",
    solution: "Je viens d’Amsterdam."
  },
  {
    direction: "nl-fr",
    prompt: "Ik heb een appeltaart.",
    solution: "J’ai une tarte aux pommes."
  },
  {
    direction: "nl-fr",
    prompt: "Ik woon op de derde verdieping.",
    solution: "J’habite au troisième étage."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Salut Karin. Tout va bien ? » — Hallo Karin. Gaat ___ goed?",
    solution: "Hallo Karin. Gaat alles goed?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Où est Thomas ? » — Waar ___ Thomas?",
    solution: "Waar is Thomas?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Madame, vous pouvez commander ici. » — Mevrouw, u ___ hier bestellen.",
    solution: "Mevrouw, u kunt hier bestellen."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « J’ai le numéro dix. » — Ik ___ nummer tien.",
    solution: "Ik heb nummer tien."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Ça va très bien, tu sais. » — Het ___ is prima hoor.",
    solution: "Het is prima hoor."
  }
],notes:['Le document distingue je (forme non accentuée) et jij (forme accentuée).']},
 {id:'nl-les-5',level:'A1',title:'Au cinéma',subtitle:'Proposer une sortie',dialogue:[
  ['Julia','Ik heb zin om vanavond uit te gaan.','ik hep zin om van-aa-vond euyt te khaan','J’ai envie de sortir ce soir.'],
  ['Thomas','Dat is een prima idee.','dat is eun pri-ma i-dee','C’est une très bonne idée.'],
  ['Julia','Waar gaan we naartoe?','vaar khaan ve naar-too','Où allons-nous (*vers où allons-nous ?*) ?'],
  ['Thomas','Wil je naar de film?','vil ye naar de film','Veux-tu aller au cinéma ?'],
  ['Julia','Oké, leuk!','o-kee, leuk','D’accord, chouette !'],
  ['Thomas','Naar welke voorstelling?','naar vel-ke voor-stel-ling','À quelle séance ?']
 ],grammar:[
  ['Exprimer une envie avec om… te','Ik heb zin om vanavond uit te gaan.','Avoir envie de se dit zin hebben om + te + infinitif. Avec le verbe séparable uitgaan, on place te entre la particule et le verbe : uit te gaan.'],
  ['Parler d’une sortie','uitgaan','Uitgaan signifie sortir (pour se divertir).'],
  ['Construire une question avec wil je','Wil je naar de film?','Wil est la forme de willen avec je dans l’ordre interrogatif.'],
  ['Demander une destination','Waar gaan we naartoe?','Naartoe indique la direction ; waar naartoe signifie « où / vers où ».'],
  ['Les adjectifs attributs','Dat is prima ; het is leuk.','Après un verbe comme zijn (être), l’adjectif attribut ne prend généralement pas la terminaison -e.']
 ],vocabulary:[
  ['zin hebben','zin hè-ben','avoir envie','expression'],['vanavond','van-aa-vond','ce soir','adverbe'],['uitgaan','euyt-khaan','sortir','verbe'],['idee','i-dee','idée','nom'],['gaan','khaan','aller','verbe'],['naartoe','naar-too','vers (où)','adverbe'],['willen','vil-len','vouloir','verbe'],['film','film','film, cinéma','nom'],['leuk','leuk','sympa, chouette','adjectif'],['voorstelling','voor-stel-ling','séance, représentation','nom']
 ],exercises:[
  {
    direction: "nl-fr",
    prompt: "Ik heb zin om uit te gaan.",
    solution: "J’ai envie de sortir."
  },
  {
    direction: "nl-fr",
    prompt: "Dat is een prima film.",
    solution: "C’est un très bon film."
  },
  {
    direction: "nl-fr",
    prompt: "Wil je vanavond komen?",
    solution: "Veux-tu venir ce soir ?"
  },
  {
    direction: "nl-fr",
    prompt: "Welke voorstelling?",
    solution: "Quelle séance ?"
  },
  {
    direction: "nl-fr",
    prompt: "Leuk!",
    solution: "Chouette !"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Je viens de Belgique. » — Ik kom ___ België.",
    solution: "Ik kom uit België."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Où allons-nous ce soir ? » — Waar gaan we vanavond ___?",
    solution: "Waar gaan we vanavond naartoe?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « C’est très bien. » — Dat ___ prima.",
    solution: "Dat is prima."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « À quelle séance veux-tu aller ? » — Naar ___ voorstelling wil je?",
    solution: "Naar welke voorstelling wil je?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Où est le foyer d’étudiants ? » — Waar is ___ studentenhuis?",
    solution: "Waar is het studentenhuis?"
  }
],notes:['Le groupe om… te + infinitif exprime ici le but ou l’activité désirée.']},
 {id:'nl-les-6',level:'A1',title:'Un jour de congé',subtitle:'Parler de ses projets et de ses possibilités',dialogue:[
  ['Thomas','Ik heb vandaag een vrije dag.','ik hep van-dakh eun vrie dakh','J’ai un jour de congé aujourd’hui.'],
  ['Julia','Wat kan ik gaan doen?','vat kan ik khaan doon','Que puis-je faire (*que puis-je aller faire ?*) ?'],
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
  {
    direction: "nl-fr",
    prompt: "Ik blijf vandaag thuis.",
    solution: "Je reste à la maison aujourd’hui."
  },
  {
    direction: "nl-fr",
    prompt: "Wat kan ik doen?",
    solution: "Que puis-je faire ?"
  },
  {
    direction: "nl-fr",
    prompt: "Ik kan gaan fietsen of boodschappen doen.",
    solution: "Je peux faire du vélo ou faire les courses."
  },
  {
    direction: "nl-fr",
    prompt: "Ik heb een vrije dag.",
    solution: "J’ai un jour de congé."
  },
  {
    direction: "nl-fr",
    prompt: "Wil je naar het strand gaan?",
    solution: "Veux-tu aller à la plage ?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Puis-je rester à la maison ce soir ? » — ___ ik vanavond thuisblijven?",
    solution: "Kan ik vanavond thuisblijven?"
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Vous devez faire des courses aujourd’hui. » — U moet vandaag boodschappen ___.",
    solution: "U moet vandaag boodschappen doen."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « J’habite au foyer d’étudiants. » — ___ in het studentenhuis.",
    solution: "Ik woon in het studentenhuis."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Faire du vélo, c’est une bonne idée. » — Fietsen, ___ dat is een prima idee.",
    solution: "Fietsen, ja, dat is een prima idee."
  },
  {
    direction: "fr-nl",
    prompt: "Complète : « Que veux-tu faire ? » — Wat ___ je doen?",
    solution: "Wat wil je doen?"
  }
],notes:['Le verbe blijven est irrégulier. Dans le verbe séparable thuisblijven, thuis se place à la fin : Ik blijf thuis.']},
 {id:'nl-les-7',level:'A1',title:'Révision des six premières leçons',subtitle:'Prononciation, articles et conjugaison',dialogue:[
  ['Thomas','Goedendag.','khout-en-dakh','Bonjour.'],
  ['Julia','Dag. Alles goed?','dakh, al-les khout','Salut. Ça va ?'],
  ['Thomas','Ja, prima.','ya, pri-ma','Oui, très bien.'],
  ['Julia','Waar kom je vandaan?','vaar kom ye van-daan','D’où viens-tu ?'],
  ['Thomas','Uit België.','euyt bel-khie','De Belgique.'],
  ['Julia','Wil je een koffie met appeltaart?','vil ye eun kof-fi met ap-pel-taart','Veux-tu un café avec une tarte aux pommes ?'],
  ['Thomas','Ja, graag.','ya, khraakh','Oui, volontiers.'],
  ['Julia','Ik heb vandaag een vrije dag.','ik hep van-dakh eun vrie dakh','J’ai un jour de congé aujourd’hui.'],
  ['Thomas','Heb je zin om naar het strand te gaan?','hep ye zin om naar et strand te khaan','As-tu envie d’aller à la plage ?'],
  ['Julia','Oké, leuk!','o-kee, leuk','D’accord, chouette !']
 ],grammar:[
  ['Prononciation : voyelles brèves et longues','man / maan ; bed / beet','Une voyelle suivie d’une consonne dans une syllabe fermée est généralement brève ; dans une syllabe ouverte, elle est souvent longue.'],
  ['Orthographe des voyelles','man → mannen ; maan → manen','Pour conserver le son bref, on double généralement la consonne quand on ajoute une terminaison. Pour conserver une voyelle longue dans une syllabe fermée, on adapte le nombre de voyelles.'],
  ['Articles définis : de et het','de taxi ; het studentenhuis','De accompagne les noms de genre commun ; het accompagne les noms neutres. Le genre se mémorise avec chaque nom.'],
  ['Article indéfini : een','een koffie','Een est l’article indéfini pour les trois genres.'],
  ['Présent régulier','ik woon ; jij woont ; wij wonen','Pour la première personne, on retire -en de l’infinitif. Avec jij/je, on ajoute généralement -t ; au pluriel, on garde l’infinitif.'],
  ['Verbes irréguliers et modaux','ik heb ; ik kan ; ik mag','Hebben, kunnen et mogen présentent des formes irrégulières à mémoriser.'],
  ['Verbes à particule séparable','Ik blijf thuis.','Dans thuisblijven, la particule thuis se sépare du verbe conjugué et se place en fin de proposition.']
 ],vocabulary:[
  ['de','de','article défini de genre commun','article'],['het','het','article défini neutre','article'],['een','eun','un, une','article'],['ik','ik','je, moi','pronom'],['jij','yay','tu, toi (accentué)','pronom'],['u','u','vous (politesse)','pronom'],['wonen','voo-nen','habiter','verbe'],['bestellen','bestèl-len','commander','verbe'],['blijven','blay-ven','rester','verbe'],['doen','doon','faire','verbe'],['fietsen','fiet-sen','faire du vélo','verbe'],['hebben','heb-ben','avoir','verbe'],['kunnen','kun-nen','pouvoir','verbe'],['mogen','moo-khen','avoir la permission','verbe']
 ],exercises:[
  {
    direction: "nl-fr",
    prompt: "Ik bestel; we bestellen.",
    solution: "Je commande ; nous commandons."
  },
  {
    direction: "nl-fr",
    prompt: "Ik blijf thuis; we blijven thuis.",
    solution: "Je reste à la maison ; nous restons à la maison."
  },
  {
    direction: "nl-fr",
    prompt: "Ik woon; we wonen; u woont.",
    solution: "J’habite ; nous habitons ; vous habitez (politesse)."
  },
  {
    direction: "nl-fr",
    prompt: "Ik mag; we mogen.",
    solution: "J’ai la permission / je peux ; nous avons la permission / nous pouvons."
  },
  {
    direction: "nl-fr",
    prompt: "Je woont; u woont.",
    solution: "Tu habites ; vous habitez."
  },
  {
    direction: "nl-fr",
    prompt: "Je moet; u moet; moet je?",
    solution: "Tu dois ; vous devez ; dois-tu ?"
  },
  {
    direction: "nl-fr",
    prompt: "Wil je; wilt u?",
    solution: "Veux-tu ? ; voulez-vous ?"
  }
],notes:['La leçon 7 reprend les notions des six leçons précédentes. Les explications détaillées sur les voyelles brèves et longues, l’orthographe, l’assimilation des consonnes, les articles, les pronoms, les verbes réguliers, irréguliers et séparables sont conservées dans cette synthèse.']},
 {id:'nl-les-8',level:'A1',title:'Amoureuse',subtitle:'Parler des sentiments et deviner une nouvelle',dialogue:[
  ['Julia','Je mag drie keer raden!','ye makh drie keer raa-den','Tu as trois chances de deviner (*tu peux deviner trois fois*) !'],
  ['Thomas','Je bent verliefd.','ye bent ver-lieft','Tu es amoureuse.'],
  ['Julia','Precies, maar hoe weet jij dat nou?','pre-sies, maar hou veet yey dat naou','Exactement, mais enfin, comment peux-tu le savoir ?'],
  ['Thomas','Tja… en wie is de gelukkige?','tya… èn vie is de khe-luk-ki-khe','Eh… et qui est l’heureux élu ?'],
  ['Julia','Hij is groot, blond, sterk en erg lief!','hey is khroot, blond, sterk èn erkh lief','Il est grand, blond, fort et très gentil !'],
  ['Thomas','Maar hoe heet hij?','maar hou heet hey','Mais comment s’appelle-t-il ?'],
  ['Julia','O, hij heet Martin.','o, hey heet mar-tin','Oh, il s’appelle Martin.']
 ],grammar:[
  ['Le verbe modal mogen','Je mag drie keer raden.','Mogen exprime ici la permission ou la possibilité. À la deuxième personne du singulier, on emploie mag : je mag (« tu peux / tu as le droit de »). La réplique du dialogue signifie littéralement « Tu peux deviner trois fois ! ».'],
  ['Le présent de zijn','Je bent verliefd.','Bent est la deuxième personne du singulier du verbe zijn (être).'],
  ['L’inversion dans la question','Hoe weet jij dat?','Dans une question, le verbe conjugué précède souvent le sujet.'],
  ['Les adjectifs attributs','Hij is groot, blond, sterk en lief.','Après zijn, les adjectifs attributs ne prennent pas de terminaison -e.'],
  ['Le verbe heet','Hoe heet hij?','Heet est la troisième personne du singulier de heten : s’appeler.']
 ],vocabulary:[
  ['raden','raa-den','deviner','verbe'],['drie keer','drie keer','trois fois','expression'],['verliefd','ver-lieft','amoureux / amoureuse','adjectif'],['precies','pre-sies','exactement','adverbe'],['maar','maar','mais','conjonction'],['weten','vee-ten','savoir','verbe'],['gelukkig','khe-luk-kikh','heureux','adjectif'],['groot','khroot','grand','adjectif'],['blond','blond','blond','adjectif'],['sterk','sterk','fort','adjectif'],['lief','lief','gentil, adorable','adjectif'],['heten','hee-ten','s’appeler','verbe']
 ],exercises:[
  {direction:"nl-fr",prompt:"Martin is verliefd.",solution:"Martin est amoureux."},
  {direction:"nl-fr",prompt:"Je mag twee keer raden.",solution:"Tu as deux chances de deviner."},
  {direction:"nl-fr",prompt:"Hoe heet hij precies?",solution:"Comment s’appelle-t-il exactement ?"},
  {direction:"nl-fr",prompt:"Wie is groot, blond en sterk?",solution:"Qui est grand, blond et fort ?"},
  {direction:"nl-fr",prompt:"Hoe weet jij dat?",solution:"Comment sais-tu cela ?"},
  {direction:"fr-nl",prompt:"La chambre au quatrième étage est grande. — De kamer op de ___ verdieping is groot.",solution:"De kamer op de vierde verdieping is groot."},
  {direction:"fr-nl",prompt:"Veux-tu faire du vélo ou rester à la maison ? — Wil je gaan fietsen of ___?",solution:"Wil je gaan fietsen of thuisblijven?"},
  {direction:"fr-nl",prompt:"Comment puis-je commander un café ? — ___ kan ik een koffie bestellen?",solution:"Hoe kan ik een koffie bestellen?"},
  {direction:"fr-nl",prompt:"Thomas est très fort. — Thomas is ___ sterk.",solution:"Thomas is erg sterk."},
  {direction:"fr-nl",prompt:"Madame, d’où venez-vous ? — Mevrouw, waar komt u ___?",solution:"Mevrouw, waar komt u vandaan?"}
],notes:['Le dialogue source présente une femme amoureuse ; l’adjectif verliefd s’accorde en français, mais reste identique en néerlandais.']},
 {id:'nl-les-9',level:'A1',title:'À la plage',subtitle:'Parler de la chaleur, de la soif et des affaires oubliées',dialogue:[
  ['Thomas','Wat een hitte!','vat eun hit-te','Quelle chaleur !'],
  ['Julia','Nou zeg, warm is het hè?','naou zèkh, varm is et hè','Comme tu dis, il fait chaud, hein ?'],
  ['Thomas','Het is zeker dertig graden.','et is zee-ker der-tikh khraa-den','Il fait largement trente degrés.'],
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
  {direction:"nl-fr",prompt:"Het is warm: het is dertig graden.",solution:"Il fait chaud : il fait trente degrés."},
  {direction:"nl-fr",prompt:"De koelbox met het water staat nog thuis.",solution:"La glacière avec l’eau est encore à la maison."},
  {direction:"nl-fr",prompt:"We hebben vreselijke dorst.",solution:"Nous avons terriblement soif."},
  {direction:"nl-fr",prompt:"Wat een hitte!",solution:"Quelle chaleur !"},
  {direction:"nl-fr",prompt:"Hij is nog thuis.",solution:"Il est encore à la maison."},
  {direction:"fr-nl",prompt:"Complète : « La glacière est sur la plage. » — De koelbox staat op het ___.",solution:"De koelbox staat op het strand."},
  {direction:"fr-nl",prompt:"Complète : « Vous avez soif ? » — Hebben jullie ___?",solution:"Hebben jullie dorst?"},
  {direction:"fr-nl",prompt:"Complète : « Il fait trente degrés. » — Het is dertig ___.",solution:"Het is dertig graden."},
  {direction:"fr-nl",prompt:"Complète : « Quelle chaleur ! » — Wat een ___!",solution:"Wat een hitte!"},
  {direction:"fr-nl",prompt:"Complète : « Elle est encore à la maison. » — Ze is nog ___.",solution:"Ze is nog thuis."}
],notes:['Jawel est une réponse affirmative à une question négative : « si ». Ne pas le confondre avec ja, qui confirme simplement.']},
 {id:'nl-les-10',level:'A1',title:'Chez le marchand de légumes',subtitle:'Acheter des fruits et demander leur qualité',dialogue:[
  ['Marchand','Wie is er aan de beurt?','vie is er aan de beurt','C’est à qui le tour ?'],
  ['Cliente','Ik.','ik','Moi.'],
  ['Cliente','Heeft u bananen?','heeft u ba-naa-nen','Avez-vous des bananes ?'],
  ['Marchand','Nee mevrouw, de bananen zijn op.','nay me-vraou, de ba-naa-nen zayn op','Non madame, les bananes sont épuisées.'],
  ['Cliente','Geeft u dan maar een kilo pruimen.','kheeft u dan maar eun kie-lo pruymen','Alors donnez-moi un kilo de prunes.'],
  ['Cliente','En zijn de aardbeien lekker?','èn zayn de aard-bay-en lek-ker','Et les fraises, sont-elles bonnes ?'],
  ['Marchand','Die zijn heerlijk.','die zayn heer-lik','Elles sont délicieuses.'],
  ['Marchand','En ze zijn niet duur.','èn ze zayn niet duur','Et elles ne sont pas chères.'],
  ['Cliente','Goed, dan neem ik die ook.','khout, dan neem ik die ook','Bien, alors j’en prends aussi.']
 ],grammar:[
  ['Demander qui est le prochain','Wie is er aan de beurt?','Expression courante pour demander à qui est le tour.'],
  ['La forme polie u','Heeft u bananen?','U est le pronom de politesse ; le verbe prend la forme de la troisième personne du singulier.'],
  ['Le pluriel en -en','banaan → bananen','La plupart des noms forment leur pluriel en -en. Les règles d’orthographe déterminent les éventuelles modifications de voyelles.'],
  ['Le démonstratif die','Die zijn heerlijk.','Die remplace ici un nom pluriel déjà mentionné : « celles-ci / elles ».'],
  ['La négation avec niet','Ze zijn niet duur.','Niet se place ici devant l’adjectif duur pour nier la qualité : « elles ne sont pas chères ».']
 ],vocabulary:[
  ['aan de beurt','aan de beurt','être son tour','expression'],['hebben','heb-ben','avoir','verbe'],['banaan','ba-naan','banane','nom'],['op zijn','op zayn','être épuisé, ne plus être disponible','expression'],['aardbei','aard-bay','fraise','nom'],['lekker','lek-ker','bon, délicieux','adjectif'],['heerlijk','heer-lik','délicieux','adjectif'],['duur','duur','cher','adjectif'],['nemen','nee-men','prendre','verbe'],['die','die','celui/celle(s)-ci ; les','pronom démonstratif'],['niet','niet','ne… pas','adverbe de négation'],['mevrouw','me-vraou','madame','nom']
 ],exercises:[
  {direction:"nl-fr",prompt:"Geeft u dan maar een kilo bananen.",solution:"Alors donnez-moi un kilo de bananes."},
  {direction:"nl-fr",prompt:"Zijn de pruimen lekker?",solution:"Les prunes sont-elles bonnes ?"},
  {direction:"nl-fr",prompt:"Wie is er aan de beurt?",solution:"C’est à qui le tour ?"},
  {direction:"nl-fr",prompt:"De aardbeien zijn heerlijk en niet duur.",solution:"Les fraises sont délicieuses et ne sont pas chères."},
  {direction:"nl-fr",prompt:"Zegt u het maar.",solution:"Je vous écoute ; dites-moi."},
  {direction:"fr-nl",prompt:"Les prunes et les fraises sont délicieuses. — De pruimen ___ de aardbeien zijn heerlijk.",solution:"De pruimen en de aardbeien zijn heerlijk."},
  {direction:"fr-nl",prompt:"Je prends aussi un kilo de bananes. — Ik ___ ook een kilo bananen.",solution:"Ik neem ook een kilo bananen."},
  {direction:"fr-nl",prompt:"Veux-tu faire des courses chez le marchand de légumes ? — Wil je boodschappen gaan doen bij de ___?",solution:"Wil je boodschappen gaan doen bij de groenteman?"},
  {direction:"fr-nl",prompt:"Je peux rester à la maison aujourd’hui. — Ik ___ vandaag thuisblijven.",solution:"Ik kan vandaag thuisblijven."},
  {direction:"fr-nl",prompt:"Il est très grand et il s’appelle Erik. — ___ is erg groot en ___ Erik.",solution:"Hij is erg groot en heet Erik."}
],notes:['Le pluriel de banaan est bananen ; celui de pruim est pruimen. Le démonstratif die peut remplacer le nom pour éviter une répétition.']}
];
