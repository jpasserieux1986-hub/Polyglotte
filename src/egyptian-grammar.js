// Adaptation française de Egyptian Arabic Grammar, v1.1, © 2007–2020 Mike Green.
// Source : www.lisaanmasry.org — usage éducatif non commercial.
const examples=s=>s.trim().split('\n').map(l=>l.split('|'))
const topic=(title,body,s='')=>({title,body,examples:s?examples(s):[]})
const chapter=(id,title,sourceTitle,pages,group,topics)=>({id,title,sourceTitle,pages,group,topics})
export const egyptianGrammar=[
chapter('essentials','Les bases','Essentials','4–12','Les bases',[
topic('La structure de la phrase','On peut commencer une phrase par le sujet, poursuivre par le verbe, puis le complément. Le verbe s’accorde avec le sujet ; l’ordre du sujet et du complément change le sens.',`أَحْمَد بِيِحِبّ سَارَة|'ahmad biyihibb saara|Ahmed aime Sarah.
سَارَة بِتِحِبّ أَحْمَد|saara bitihibb 'ahmad|Sarah aime Ahmed.`),
topic('L’article et les compléments','L’indéfini courant n’a pas d’article ; le défini prend il-. Les compléments pronominaux se soudent au mot qui les reçoit.',`أَنَا بَحِبَّهَا|'ana bahibbaha|Je l’aime (elle).
هِيَّ بِتِحِبِّنِي|hiya bitihibbni|Elle m’aime.`),
topic('La phrase sans verbe être','Au présent, le prédicat nominal, adjectival ou prépositionnel suit immédiatement le sujet. Le passé utilise kaan ; le futur haykoon.',`اِلْقُطَط فِي الْجِنِينَة|il'uTaT fi ilgineena|Les chats sont dans le jardin.
أَحْمَد هَيِكُون تَعْبَان|'ahmad hayikoon taAbaan|Ahmed sera fatigué.`),
topic('Genre, nombre et description','Les noms ont un genre féminin ou masculin. Les pluriels peuvent être suffixés ou internes. L’adjectif suit le nom et s’accorde avec lui, avec certaines particularités au pluriel non humain. Les adverbes modifient une action ou un qualificatif.',`أَحْمَد شَاطِر جِدًّا|'ahmad shaaTir giddan|Ahmed est très doué.
أَحْمَد بِيِمْشِي بِسُرْعَة|'ahmad biyimshi bisuraAa|Ahmed marche vite.`),
topic('Prépositions et conjonctions','Les prépositions introduisent un complément de lieu, temps, manière, etc. Les conjonctions relient des termes ou propositions ; avant + nom et avant que + verbe ne se construisent pas pareil.',`اِغْسِل إِيدِيك قَبْل الْعَشَا|'iGsil ieedeek 'abl ilAasha'|Lave-toi les mains avant le dîner.
اِغْسِل إِيدِيك قَبْل مَا تِتْعَشَّى|'iGsil ieedeek 'abl ma titAashsha|Lave-toi les mains avant de dîner.`)
]),
chapter('nouns','Les noms','Nouns','13–17','Grammaire',[
topic('Masculin et féminin','La terminaison -a (ة) indique généralement le féminin. Plusieurs noms féminins n’ont pas cette terminaison : le genre doit être appris avec le mot.',`فِكْرَة|fikra|idée (f.)
سِتّ|sitt|femme (f.)
بِنْت|bint|fille (f.)
نَار|naar|feu (f.)
رَاس|raas|tête (f.)
رِجْل|rigl|jambe (f.)
وِدْن|widn|oreille (f.)`),
topic('Pluriels réguliers et internes','Les pluriels réguliers utilisent souvent -een au masculin et -aat au féminin. Beaucoup de noms forment cependant leur pluriel en modifiant le schème intérieur ; mémoriser simultanément le singulier et le pluriel.',`مُحَاسِب — مُحَاسْبِين|muhaasib — muhasbeen|comptable(s)
مُحَاسْبَة — مُحَاسْبَات|muhasba — muhasbaat|comptable(s) féminin
رَاجِل — رِجَالَة|raagil — rigaela|homme(s)
كَلْب — كِلَاب|kalb — kilaeb|chien(s)
كِتَاب — كُتُب|kitaab — kutub|livre(s)
قِصَّة — قِصَص|QiSSa — QiSaS|histoire(s)
يُوم — تِيَّام|yoom — tiyaam|jour(s), notamment de 3 à 10`),
topic('Les métiers, les collectifs et les paires','Les métiers emploient souvent -een, parfois -iyya ; les féminins professionnels ont souvent -aat. Les noms collectifs d’aliments ou de matières prennent -a pour désigner une unité. Une paire se distingue d’un objet seul par fardit.',`نَجَّار — نَجَّارِين|naggaar — naggareen|menuisier(s)
مُدَرِّسَة — مُدَرِّسَات|mudarrisa — mudarrisaat|enseignante(s)
بِيض — بِيضَة|biyD — biyDa|œufs — un œuf
سَمَك — سَمَكَة|samak — samaka|poissons — un poisson
خَشَب — خَشَبَة|Kashab — Kashaba|bois — un morceau de bois
فَرْدِة جَزْمَة|fardit gazma|une chaussure (d’une paire)`),
topic('Le duel','Pour deux objets, -een s’ajoute généralement au masculin, -teen à un nom féminin en -a, et -iyyeen à certains noms en -i.',`كِتَابِين|kitabeen|deux livres
كُرْسِيِّين|kursiyyin|deux chaises
دِقِقْتِين|di'i'teen|deux minutes`),
topic('Le génitif et la possession','Le nom possédé précède le possesseur. La finale ة se prononce -it en annexion ; avec les suffixes possessifs, elle s’écrit ت. Un génitif peut aussi exprimer le contenu ou la quantité.',`كِتَاب أَحْمَد|kitaab 'ahmad|le livre d’Ahmed
لِعْبِة سَارَة|liAbit sara|le jouet de Sarah
إِزَّازِة مَيَّة|'izzazit mayyah|une bouteille d’eau
فِكْرِتَك|fikritak|ton idée (m.)`),
topic('Les noms composés','Un second nom peut désigner la matière. Il reste au singulier ; si le premier est défini, le second porte également il- dans la construction présentée.',`كِيس بْلَاسْتِك|kees blastik|un sac en plastique
اِلْكِيس الْبْلَاسْتِك|ilkees ilblastik|le sac en plastique
أَكْيَاس بْلَاسْتِك|'akyaas blastik|des sacs en plastique`)
]),
chapter('pronouns','Les pronoms','Pronouns','18–21','Grammaire',[
topic('Pronoms personnels sujets','Huit formes sujet. Le pronom est souvent facultatif devant un verbe conjugué mais utile pour insister ou pour clarifier le sujet d’un participe.',`أَنَا|'ana|je
إِحْنَا|'ihna|nous
إِنْتَ|'inta|tu (m.)
إِنْتِ|'inti|tu (f.)
إِنْتُوا|'intu|vous
هُوَّ|huwwa|il
هِيَّ|hiya|elle
هُمَّا|humma|ils, elles`),
topic('Suffixes pronominaux','Attachés au verbe, ils marquent le complément ; attachés à une préposition, ils peuvent être le sujet logique ; attachés au nom, ils correspondent au possessif. La première personne comme objet verbal prend normalement -ni.',`ـنِي / ـي|-ni / -i|me / mon, ma
ـنَا|-na|nous / notre
ـَك|-ak|toi, ton (m.)
ـِك|-ik|toi, ton (f.)
ـكُمْ|-kum|vous, votre
ـُه|-u(h)|lui, son (m.)
ـهَا|-ha|elle, son (f.)
ـهُمْ|-hum|eux, elles, leur
أَنَا بَحِبَّهَا|'ana baahibbaha|Je l’aime.
أَنَا أَفْتِكِر إِنَّك غَلْطَان|'ana 'aftikir 'innak Galtan|Je pense que tu as tort.`),
topic('Possessifs autonomes et réfléchis','Le mot milk (« propriété ») muni d’un suffixe signifie le mien, le tien, etc. Nafs (« soi ») avec un suffixe forme les réfléchis.',`اِلْبِيت دَه مِلْكِي|ilbiyt dah milki|Cette maison est à moi.
نَفْسِي|nafsi|moi-même
نَفْسُه|nafsuh|lui-même`),
topic('Démonstratifs, indéfinis et relatifs','Dah/di/dool désignent des êtres ou choses ; les indéfinis renvoient à une personne ou chose non précisée. Le relatif invariable illi introduit une relative après un nom défini.',`دَه|dah|celui-ci (m.)
دِي|di|celle-ci (f.)
دُول|dool|ceux-ci, celles-ci
حَدّ|hadd|quelqu’un
حَاجَة|haaga|quelque chose
اِلِّلِي|illi|qui, que, dont`)
]),
chapter('adjectives','Les adjectifs','Adjectives','22–30','Grammaire',[
topic('Place et accord','L’adjectif qualificatif est après le nom ; au féminin il se termine souvent par -a, au pluriel humain par -een. Avec des groupes d’animaux ou de choses, le féminin singulier est fréquent (selon le contexte et l’adjectif). Lorsque le nom défini est qualifié, l’adjectif est aussi défini.',`اِلْأَطْفَال شَاطْرِين|il'aTfaal shaTreen|Les enfants sont doués.
اِلْكِتَاب الْكِبِير|ilkitaab ilkibiir|le grand livre
اِلْكِلَاب كِبِيرَة|ilkilaab kibiira|Les chiens sont grands.`),
topic('Adjectifs relationnels et nationalités','On forme de nombreux adjectifs par des finales comme -i, -aani, -aawi. Certains qualificatifs et nationalités sont invariables pour les pluriels non humains.',`فَرَنْسَا — فَرَنْسَاوِي|faransa — faransaawi|France — français
اِلنِّمْسَا — نِمْسَاوِي|ilnimsa — nimsaawi|Autriche — autrichien
اِلْعَرَبِيَّات أَمْرِيكَانِي|ilAarabiyaat 'amrikaani|Les voitures sont américaines.`),
topic('Couleurs et nuances','Les couleurs primaires ont souvent des formes propres au masculin, au féminin et parfois au pluriel. Les noms de matière employés comme couleur (café, olive, lait…) peuvent former d’autres nuances.',`أَحْمَر — حَمْرَا|'ahmar — hamra|rouge (m./f.)
أَزْرَق — زَرْقَا|'azra' — zar'a|bleu (m./f.)
أَبْيَض — بَيْضَا|'abyaD — bayDa|blanc (m./f.)
بَنَفْسِجِي|banafsigi|violet`),
topic('Intensité et comparaison','On place souvent shwayya, giddan ou awi après le qualificatif. Le comparatif, généralement invariable, est suivi de min (« que »). Les formes courantes suivent fréquemment un schème du type afʿal, avec des exceptions. Avec les adjectifs complexes, utiliser aktar ou a’all.',`تَعْبَان قَوِي|taAbaan 'awi|très fatigué
أَحْسَن شُوَيَّة|'ahsan shuwaya|un peu meilleur
هُوَّ أَغْبَى مِن مَا كُنْت فَاكِر|huwwa 'aGba min makunt faakir|Il est plus bête que je ne pensais.
اَلطَّالِب الْأَطْوَل|ilTaalib il'aTwal|l’étudiant le plus grand`),
topic('Superlatif','Le superlatif se forme avec le comparatif dans une construction définie ou en annexion ; consulter les exemples de la p. 28–30.',`أَحْسَن يُوم|'ahsan yoom|le meilleur jour`)
]),
chapter('verbs','Les verbes','Verbs','31–38','Grammaire',[
topic('Racines et compléments','Beaucoup de verbes s’organisent autour d’une racine consonantique. Le schème et les affixes donnent les différentes formes. Les objets directs se soudent au verbe, et les indirects s’ajoutent avec -l-.',`أَحْمَد بِيِحْسِدْنِي|'ahmad biyihsadni|Ahmed m’envie.
مَحَدِّش سَاعِدْنَا|mahaddish saaAidna|Personne ne nous a aidés.
اِدِّيهَالِي|iddeehaali|Donne-la-moi.`),
topic('Les quatre formes verbales','Le parfait exprime généralement une action passée et accomplie. L’imparfait simple s’emploie après un modal, un autre verbe ou certaines conjonctions. Bi- marque le présent habituel ou en cours ; ha- (aussi écrit حـ) marque le futur.',`هُوَّ كَتَب|huwwa katab|Il a écrit.
هُوَّ لَازِم يِكْتِب|huwwa laazim yiktib|Il doit écrire.
هُوَّ بِيِكْتِب|huwwa biyiktib|Il écrit.
هُوَّ هَيِكْتِب|huwwa hayiktib|Il écrira.`),
topic('Parfait : écrire','Les marques personnelles sont principalement des suffixes.',`كَتَبْت|katabt|j’ai écrit
كَتَبْنَا|katabna|nous avons écrit
كَتَبْت|katabt|tu as écrit (m.)
كَتَبْتِي|katabti|tu as écrit (f.)
كَتَبْتُوا|katabtu|vous avez écrit
كَتَب|katab|il a écrit
كَتَبِت|katabit|elle a écrit
كَتَبُوا|katabu|ils ont écrit`),
topic('Imparfait simple : écrire','Le radical de l’imparfait prend des préfixes et, pour quelques personnes, des suffixes. Exemple après laazim (« devoir »).',`أَكْتِب|'aktib|que j’écrive
نِكْتِب|niktib|que nous écrivions
تِكْتِب|tiktib|que tu écrives (m.)
تِكْتِبِي|tiktibi|que tu écrives (f.)
تِكْتِبُوا|tiktibu|que vous écriviez
يِكْتِب|yiktib|qu’il écrive
تِكْتِب|tiktib|qu’elle écrive
يِكْتِبُوا|yiktibu|qu’ils écrivent`),
topic('Présent bi-','Ajout de bi- à l’imparfait simple ; la voyelle initiale peut se modifier.',`بَكْتِب|baktib|j’écris
بِنِكْتِب|biniktib|nous écrivons
بِتِكْتِب|bitiktib|tu écris (m.)
بِتِكْتِبِي|bitiktibi|tu écris (f.)
بِتِكْتِبُوا|bitiktibu|vous écrivez
بِيِكْتِب|biyiktib|il écrit
بِتِكْتِب|bitiktib|elle écrit
بِيِكْتِبُوا|biyiktibu|ils écrivent`),
topic('Futur ha-','Ajout de ha- à l’imparfait simple.',`هَكْتِب|haktib|j’écrirai
هَنِكْتِب|haniktib|nous écrirons
هَتِكْتِب|hatiktib|tu écriras (m.)
هَتِكْتِبِي|hatiktibi|tu écriras (f.)
هَتِكْتِبُوا|hatiktibu|vous écrirez
هَيِكْتِب|hayiktib|il écrira
هَتِكْتِب|hatiktib|elle écrira
هَيِكْتِبُوا|hayiktibu|ils écriront`),
topic('Participes, impératif et noms dérivés','Le participe actif exprime souvent un état résultant ou une action en cours (en particulier avec les verbes de mouvement) ; le passif désigne le résultat subi. L’impératif a trois formes : m., f. et pl. On trouve également le nom verbal et le nom de lieu.',`كَاتِب|kaatib|écrivant / qui a écrit
مَكْتُوب|maktoob|écrit
اِكْتِب|'iktib|écris !
كِتَابَة|kitaaba|écriture
مَكْتَب|maktab|bureau`),
topic('Être au passé et au futur','Kaan seul situe un état dans le passé ; suivi d’un bi-imparfait, une action passée continue ou habituelle ; suivi d’un ha-imparfait, une action qui a failli arriver. Au futur : haykoon.',`كُنْت|kunt|j’étais / tu étais (m.)
كُنَّا|kunna|nous étions
كُنْتِي|kunti|tu étais (f.)
كُنْتُوا|kuntu|vous étiez
كَان|kaan|il était
كَانِت|kaanit|elle était
كَانُوا|kanu|ils étaient
كَان بِيِشْرَب سِجَايَر|kaan biyishrab sigaayar|Il fumait des cigarettes.
هَكُون|hakoon|je serai
هَنِكُون|hankoon|nous serons
هَتْكُون|hatkoon|tu seras (m.) / elle sera
هَتْكُونِي|hatkooni|tu seras (f.)
هَتْكُونُوا|hatkoonu|vous serez
هَيِكُون|haykoon|il sera
هَيِكُونُوا|haykoonu|ils seront`)
]),
chapter('adverbs','Les adverbes','Adverbs','39–44','Grammaire',[
topic('Lieu et direction','Les adverbes peuvent indiquer le lieu de l’action, la direction ou la distance.',`هِنَا|hina|ici
هِنَاك|hinaak|là-bas
فُوق|foo'|en haut
تَحْت|taht|en bas
جُوَّه|guwwa|à l’intérieur
بَرَّه|barra|à l’extérieur`),
topic('Temps et succession','Les marqueurs du temps situent l’action ; baAdein exprime la succession.',`دِلْوَقْتِي|dilwa'ti|maintenant
اِمْبَارِح|'imbaarih|hier
بُكْرَة|bukra|demain
بَعْد بُكْرَة|baAd bukra|après-demain
بَعْدِين|baAdein|ensuite
كَمَان|kamaan|encore, aussi
مِن زَمَان|min zamaan|depuis longtemps`),
topic('Fréquence et durée','Dayman, aaw’aat et d’autres adverbes de fréquence se placent dans la phrase selon le sens et l’usage. Les constructions avec Tool expriment la durée totale.',`دَايْمًا|dayman|toujours
أَحْيَانًا|'ahyaanan|parfois
أَوْقَات|'aoo'aat|quelquefois
طُول الْيُوم|Tool ilyoom|toute la journée
طُول عُمْرُه|Tool Aumruh|toute sa vie`),
topic('Manière et degré','La préposition bi- suivie d’un nom forme souvent un adverbe de manière. Les intensificateurs suivent généralement le mot qu’ils modifient.',`بِسُرْعَة|bisuraAa|rapidement
بِاعْتِدَال|bi'iAtidaal|modérément
بِالظَّبْط|bizzabT|exactement
مَع بَعْض|maA baAD|ensemble
أَحْمَد بِيِمْشِي دَايْمًا|'ahmad biyimshi dayman|Ahmed marche toujours.`)
]),
chapter('prepositions','Les prépositions','Prepositions','45–49','Grammaire',[
topic('Temps, origine et destination','Les prépositions se placent devant leur complément ; elles peuvent recevoir un suffixe pronominal. Les principales marques de temps et d’origine sont les suivantes.',`قَبْل|'abl|avant
بَعْد|baAd|après
أَثْنَاء|'asnaa'|pendant
لَحَدّ|lahadd|jusqu’à
مِن|min|de, depuis
لِـ|li-|à, pour`),
topic('Position, accompagnement et moyen','Les prépositions de lieu indiquent la relation entre les éléments ; d’autres indiquent l’accompagnement ou l’instrument.',`فِي|fi|dans, à
عَلَى|Aala|sur
تَحْت|taht|sous
قُدَّام|'uddaam|devant
وَرَا|wara|derrière
جَنْب|ganb|à côté de
بِين|been|entre
مَع|maA|avec
بِـ|bi-|avec, au moyen de`),
topic('Autres relations','Les constructions prépositionnelles permettent d’exprimer la ressemblance, l’exclusion, le remplacement, la concession ou une opinion. Fi signale également l’existence ; aand la possession.',`زَيّ|zayy|comme
حَسَب|hasab|selon
بَدَل|badal|au lieu de
مَا عَدَا|ma Aada|excepté
رَغْم|raGm|malgré
عَنْدِي عَرَبِيَّة|Aandi Aarabiya|J’ai une voiture.
فِي مَيَّة|fi mayya|Il y a de l’eau.`)
]),
chapter('conjunctions','Les conjonctions','Conjunctions','50–54','Grammaire',[
topic('Coordination et subordination','Les conjonctions relient des éléments ou propositions : addition, opposition, alternative, temps, cause et but.',`وَ|wa|et
أَوْ|'aw|ou
لَكِن|lakin|mais
لَمَّا|lamma|quand, lorsque
عَلَشَان|Aalashaan|parce que, pour que
قَبْل مَا|'abl ma|avant que
بَعْد مَا|baAd ma|après que`),
topic('Les propositions en inn','Inn introduit une complétive (« que ») ; son sujet pronominal peut se joindre sous forme de suffixe.',`أَنَا قُلْتِلُه إِنِّي كُنْت مَشْغُول|'ana 'ultiluh 'inni kunt mashGool|Je lui ai dit que j’étais occupé.
أَفْتِكِر إِنَّك غَلْطَان|'aftikir 'innak Galtan|Je pense que tu as tort.`),
topic('Condition réelle et hypothèse','Iza introduit une condition possible ; law + kaan peut introduire une condition hypothétique. Le temps de la conséquence traduit la différence de sens.',`إِذَا عَنْدِي وَقْت، هَقْرَا الْكِتَاب|'iza Aandi waqt, ha'ra ilkitaab|Si j’ai le temps, je lirai le livre.
لَوْ كَان عَنْدِي وَقْت، كُنْت قَرِيت الْكِتَاب|law kaan Aandi waqt, kunt 'areet ilkitaab|Si j’avais le temps, je lirais le livre.`)
]),
chapter('determiners','Les déterminants','Determiners','55–58','Grammaire',[
topic('Articles et quantité','Il- est l’article défini. L’article indéfini français n’a généralement pas d’équivalent ; certains noms de quantité peuvent déterminer un autre nom.',`اِلرَّاجِل|ilraagil|l’homme
رَاجِل|raagil|un homme
شُوَيِّة لَبَن|shuwayit laban|un peu de lait
مَعَنْدِيش فِلُوس كِفَايَة|maAandeesh filoos kifaaya|Je n’ai pas assez d’argent.`),
topic('Possessifs suffixés','Avec un nom en consonne, on ajoute le suffixe directement. Sur les noms en ة, la finale devient -it- et la ة s’écrit ت. Les mots terminés par une voyelle ont des variantes.',`كِتَابِي|kitaabi|mon livre
كِتَابَك|kitaabak|ton livre (m.)
كِتَابِك|kitaabik|ton livre (f.)
كِتَابُه|kitaabuh|son livre (à lui)
كِتَابْهَا|kitaabha|son livre (à elle)
كِتَابْنَا|kitaabna|notre livre
كِتَابْكُم|kitaabkum|votre livre
كِتَابْهُم|kitaabhum|leur livre
فِكْرِتَك|fikritak|ton idée
اِسْمَك إِيه؟|'ismak 'ieeh?|Comment t’appelles-tu ?`),
topic('Démonstratifs','Ils viennent normalement après le nom défini. Le genre et le nombre déterminent la forme.',`اِلرَّاجِل دَه|ilraagil dah|cet homme
اِلسِّتّ دِي|ilsitt di|cette femme
اِلرِّجَالَة دُول|ilrigaala dool|ces hommes`)
]),
chapter('courtesies','Les formules de politesse','Courtesies','59–64','Usage',[
topic('Saluer et prendre congé','Les salutations et leurs réponses sont souvent des formules fixes. Ya s’emploie pour interpeller une personne.',`اَلسَّلَام عَلِيكُمْ|issalaam Aaleekum|Que la paix soit sur vous.
وَعَلِيكُم السَّلَام|wa Aaleekum ilsalaam|Et sur vous la paix.
صَبَاح الْخِير|Sabaah ilKeer|Bonjour (matin).
صَبَاح النُّور|Sabaah ilnoor|Réponse : bonjour.
مَسَاء الْخِير|misa' ilKeer|Bonsoir.
مَسَاء النُّور|misa' ilnoor|Réponse : bonsoir.`),
topic('Présentations, accueil, remerciements','Adapter les marques de genre à la personne à qui on s’adresse. Les formules conventionnelles ont souvent une réponse spécifique.',`تِشَرَّفْنَا|tisharrafna|Enchanté.
تِشْرَب إِيه؟|tishrab 'ieeh?|Que veux-tu boire ? (m.)
تِشْرَبِي إِيه؟|tishrabi 'ieeh?|Que veux-tu boire ? (f.)
مُتْشَكِّر قَوِي|mutshakir 'awi|Merci beaucoup (dit par un homme).
اَللَّه يِبَارِك فِيكِي|'allah yibaarik feeki|Que Dieu te bénisse (f.).
أَنَا مِش فَاهْمَة|'ana mish fahma|Je ne comprends pas (f.).`)
]),
chapter('orders','Ordres et demandes','Orders and requests','65–67','Usage',[
topic('Impératif et interdiction','L’impératif s’adresse au masculin, au féminin ou au pluriel. Une interdiction se forme normalement avec ma-…-sh autour de l’imparfait de la deuxième personne.',`اِمْشِي|'imshi|Va-t’en !
مَتِمْشِيش|matimsheesh|Ne pars pas !
مَتْبُصِّش|matbuSSish|Ne regarde pas !`),
topic('Suggestions et demandes polies','Mumkin + imparfait exprime une possibilité ou demande. Yalla + imparfait à la première personne du pluriel propose une activité. Law samaht rend une demande plus polie.',`مُمْكِن تِسْأَل أَبُوك|mumkin tis'al 'abook|Tu pourrais demander à ton père.
يَلَّا نِرُوح السِّينِمَا|yalla nirooh ilseeneema|Allons au cinéma.
مُمْكِن تِفْتَح الْبَاب، لَوْ سَمَحْت؟|mumkin tiftah ilbaeb, law samaht?|Pourrais-tu ouvrir la porte, s’il te plaît ?`)
]),
chapter('questions','Les questions','Questions','68–72 (reprises p. 92–96)','Usage',[
topic('Questions fermées et interrogatifs','Une question fermée peut se construire uniquement par intonation. Les mots interrogatifs sont souvent après le terme sur lequel porte la question.',`إِيه؟|'ieeh?|quoi ?
مِين؟|meen?|qui ?
فِين؟|feen?|où ?
إِمْتَى؟|'imta?|quand ?
إِزَّاي؟|'izzay?|comment ?
لِيه؟|leeh?|pourquoi ?
كَام؟|kaam?|combien ?
بِتِعْمِل إِيه؟|bitaAamil 'ieeh?|Que fais-tu ?
اَلْمَحَطَّة فِين؟|ilmahaTTa feen?|Où est la gare ?
عَنْدَك كَام وَلَد؟|Aandak kaam walad?|Combien as-tu d’enfants ?`),
topic('Questions indirectes et confirmation','Pour une demande indirecte, précéder la question de mumkin ti’uli (« peux-tu me dire »). Mish kidah et Sahh appellent une confirmation.',`مُمْكِن تِقُولِّي فِين الْمَحَطَّة؟|mumkin ti'uli feen ilmahaTTa?|Peux-tu me dire où est la gare ?
مِش كِدَه؟|mish kidah?|N’est-ce pas ?
صَحّ؟|Sahh?|C’est bien ça ?`)
]),
chapter('negation','La négation','Negation','73–74','Usage',[
topic('Ma-…-sh et mish','La négation discontinue encadre couramment le verbe conjugué ou certaines prépositions. Mish précède généralement les participes, prédicats nominaux et adjectivaux, et couramment le futur. Il existe des variantes contextuelles.',`عَنْدِي سِجَايَر — مَعَنْدِيش سِجَايَر|Aandi sagaayar — maAandeesh sagaayar|J’ai des cigarettes — je n’en ai pas.
فِي مَيَّة — مَفِيش مَيَّة|fi mayyah — mafeesh mayyah|Il y a de l’eau — il n’y en a pas.
أَنَا مَكُنْتِش هِنَاك|'ana makuntish hinaak|Je n’étais pas là-bas.
أَنَا مَشُفْتِش أَحْمَد|'ana mashuftish 'ahmad|Je n’ai pas vu Ahmed.
أَنَا مِش عَارِف|'ana mish Aaarif|Je ne sais pas.
مَبَحِبِّش الْكِتَاب دَه|mabahibbsh ilkitaab dah|Je n’aime pas ce livre.
مِش هَشْتِرِي الْكِتَاب|mish hashtiri ilkitaab|Je n’achèterai pas le livre.`)
]),
chapter('numbers','Les nombres','Numbers','75–83','Usage',[
topic('Cardinaux de 0 à 10','La forme de « un » s’accorde (waahid/wahda). Le nombre deux peut s’exprimer par itneen ou le duel. De 3 à 10, un nom pluriel est généralement utilisé ; de 11 à 99, un nom singulier. Certains noms ont un pluriel spécial après 3–10.',`صِفْر — ٠|Sifr|0
وَاحِد — ١|waahid|1
اِتْنِين — ٢|'itneen|2
تَلَاتَة — ٣|talaata|3
أَرْبَعَة — ٤|'arbaAa|4
خَمْسَة — ٥|Kamsa|5
سِتَّة — ٦|sitta|6
سَبْعَة — ٧|sabAa|7
تَمَانْيَة — ٨|tamaanya|8
تِسْعَة — ٩|tisAa|9
عَشَرَة — ١٠|Aashara|10`),
topic('Dizaines, centaines, milliers','Les nombres composés de 21 à 99 se construisent unité + wa + dizaine. Les centaines et milliers ont certaines formes particulières lorsqu’ils déterminent un nom.',`حِدَاشَر|hidaashar|11
اِتْنَاشَر|'itnaashar|12
سَبَعْتَاشَر|sabaAtashar|17
عِشْرِين|Aishreen|20
تَلَاتِين|talaateen|30
أَرْبَعِين|'arbaAeen|40
خَمْسِين|Kamseen|50
سِتِّين|sitteen|60
سَبْعِين|sabaAeen|70
تَمَانِين|tamaneen|80
تِسْعِين|tisAeen|90
مِيَّة|meyya|100
أَلْف|'alf|1000`),
topic('Ordinaux et fractions','Les ordinaux suivent le nom défini et se comportent comme des adjectifs. La moitié, le tiers et le quart ont une forme propre.',`أَوَّل|'awwil|premier
تَانِي|taani|deuxième
تَالِت|taalit|troisième
رَابِع|raabiA|quatrième
خَامِس|Kaamis|cinquième
نُصّ|nuSS|moitié
تُلْت|tult|tiers
رُبْع|rubA|quart
تَلَات أَرْبَاع|talaat 'arbaaA|trois quarts`)
]),
chapter('ownership','La possession','Ownership','84–89','Usage',[
topic('Possession suffixée et génitif','Le suffixe se joint au nom possédé. L’annexion relie directement le possédé et le possesseur, et permet des chaînes plus complexes.',`اِسْمِي|'ismi|mon nom
اِسْمَك|'ismak|ton nom (m.)
بِيتِي|biyti|ma maison
أَبُوه|'abooh|son père
اِسْم الرَّاجِل|'ism ilraagil|le nom de l’homme
مَحَطِّة الْقَطْر فِين؟|mahaTit il'aTr feen?|Où est la gare ferroviaire ?`),
topic('Bitaaʿ et ses variantes','Bitaaʿ permet d’exprimer l’appartenance : bitaaʿ au masculin, bitaaʿit au féminin suivi d’un possesseur, bitwaaʿ au pluriel. Il reçoit des suffixes également.',`اَلْبَاسْبُورْت بِتَاعِي|ilbasboor bitaaAi|mon passeport
اَلْفِيلَّا بِتَاعْتَك|ilveela bitaAtak|ta villa
اَلْمُدَرِّسِين بِتُوعَك|ilmudarriseen bitwaAak|tes enseignants`),
topic('Avoir et posséder','Aand exprime la possession générale ; maA la possession immédiate ou ce que l’on a sur soi ; li- le bénéficiaire ou une relation d’appartenance. Milk met l’accent sur la propriété.',`عَنْدِي|Aandi|j’ai
عَنْدِنَا|Aandina|nous avons
عَنْدَك|Aandak|tu as (m.)
عَنْدِك|Aandik|tu as (f.)
عَنْدُكُم|Aandukum|vous avez
عَنْدُه|Aanduh|il a
عَنْدَهَا|Aandaha|elle a
عَنْدُهُم|Aanduhum|ils ont
مَعَاك|maAaak|tu as sur toi (m.)
لِيه رِجْل وَاحْدَة بَسّ|leeh rigl wahda bas|Il n’a qu’une jambe.
عَنْدُه بِيت مِلْكُه|Aanduh biyt milkuh|Il possède sa propre maison.`)
]),
chapter('quantities','Les quantités','Quantities','90–91','Usage',[
topic('Mesures exactes','On exprime les mesures au moyen d’un nom d’unité, souvent en annexion avec le produit.',`اِتْنِين كِيلُو بَطَاطِس، لَوْ سَمَحْت|'itneen keelw baTaaTis, law samaht|Deux kilos de pommes de terre, s’il vous plaît.
مِيت جْرَام|meet garam|cent grammes
رُبْع كِيلُو|rubaA keelw|un quart de kilo
اَلشَّنْطَة دِي بِعِشْرِين جِنِيه|ilshanTa di bi Aishreen gineeh|Ce sac coûte vingt livres.`),
topic('Quantités approximatives','Shuwayyit exprime « un peu de », kifaaya « assez », et l’absence de quantité définie se traduit souvent par un nom seul.',`شُوَيِّة لَبَن|shuwayit laban|un peu de lait
شَاي مِن غِير سُكَّر|shaai min Geer sukkar|du thé sans sucre
شَاي خَفِيف|shaai Kafeef|du thé léger
شَاي تِقِيل|shaai ti'eel|du thé fort.`)
]),
chapter('which','Lequel ? Définir et désigner','Which one?','97–99','Usage',[
topic('Défini, indéfini et démonstratif','Le défini porte il-. L’indéfini courant ne porte rien. Le démonstratif dah/di/dool se place après le nom défini ; il précise de quel élément on parle.',`اَلْكِتَاب دَه|ilkitaab dah|ce livre
اَلْحَاجَة دِي|ilhaaga di|cette chose
اَلسِّتَّات دُول|ilsittaat dool|ces femmes
اَلْكُتُب دِي|ilkutoob di|ces livres`),
topic('Choisir et comparer','Le superlatif et les qualificatifs définis permettent de désigner un élément d’un groupe.',`كَان أَحْسَن يُوم فِي حَيَاتِي|kaan 'ahsan yoom fi hayaati|C’était le meilleur jour de ma vie.`)
]),
chapter('time','Le temps, l’heure et les dates','Time','100–102','Usage',[
topic('Dire l’heure','On introduit l’heure par issaaAa. Les minutes se disent en addition avec wa, ou en soustraction avec illa. NuSS désigne la demi-heure et rubA le quart.',`اَلسَّاعَة سَبْعَة|issaaAa sabAa|sept heures
اَلسَّاعَة سَبْعَة وَرُبْع|issaaAa sabAa wa rubA|sept heures et quart
اَلسَّاعَة سَبْعَة وَنُصّ|issaaAa sabAa wa nuSS|sept heures et demie
اَلسَّاعَة تَمَانْيَة إِلَّا رُبْع|issaaAa tamaanya illa rubA|huit heures moins le quart`),
topic('Temps relatif et calendrier','Les jours relatifs se disent par des mots fixes ; pour les semaines et mois, on peut employer qui vient (illi gaai) ou passé (illi faat).',`أَوِّل اِمْبَارِح|'awil 'imbaarih|avant-hier
اِمْبَارِح|'imbaarih|hier
اَلنَّهَارْدَه|innahaar dah|aujourd’hui
بُكْرَة|bukra|demain
اَلْأُسْبُوع اِلِّلِي جَاي|il'oosbooA illi gaai|la semaine prochaine
٢٥ يَنَايِر ٢٠١١|25 yanaeyir 2011|25 janvier 2011`)
]),
chapter('alphabet','Alphabet et translittération','Arabic writing / Arabic alphabet','103–116','Annexes',[
topic('Écriture','Le texte arabe se lit de droite à gauche. Les lettres ont différentes formes selon leur position. Les lettres ا د ذ ر ز و ne se joignent pas à la lettre suivante. Les signes vocaliques courts sont généralement omis dans les textes courants ; ils sont conservés ici à titre d’aide.',`بَ|ba|fatha : a
بِ|bi|kasra : i
بُ|bu|damma : u
بْ|b|soukoun : absence de voyelle
بّ|bb|shadda : redoublement
ة|-a / -it|tā marbūṭa`),
topic('Translittération utilisée dans le manuel','Les lettres capitales ne sont pas des majuscules de phrase : A désigne ع, H/ḥ peut désigner ح, K désigne خ dans le système de la source, G désigne غ, S/D/T/Z les emphatiques, et l’apostrophe peut noter la hamza ou le qāf prononcé comme une occlusion glottale. Les voyelles doubles indiquent une voyelle longue.',`ج|g|g égyptien
ق|' / q|qāf : souvent coup de glotte en égyptien urbain
ع|A|ʿayn
خ|K|kh
غ|G|gh
ص|S|s emphatique
ض|D|d emphatique
ط|T|t emphatique`)
]),
chapter('pronunciation','Prononciation égyptienne','Egyptian pronunciation rules','117–118','Annexes',[
topic('Accent et syllabes','L’accent dépend de la structure syllabique, et non uniquement de la graphie. Le manuel distingue voyelles longues et brèves et insiste sur les consonnes géminées ; une syllabe lourde en fin de mot peut attirer l’accent.',`كُتُب|kutub|livres
اِفْتَكَر|'iftakar|il s’est souvenu
مُدَخَّن|mudaKan|fumé`)
]),
chapter('irregular','Verbes irréguliers','Irregular verbs','119–122','Annexes',[
topic('Quelques formes fréquentes','Les principaux verbes à connaître ont parfois un radical différent au parfait, à l’imparfait et à l’impératif. Les exemples ci-dessous sont un repère de départ ; le document source détaille les paradigmes.',`كَان — يِكُون|kaan — yikoon|être
كَل — يَاكُل — كُل|kal — yaakul — kul|manger
شَاف — يِشُوف — شُوف|shaaf — yishoof — shoof|voir
رَاح — يِرُوح — رُوح|raah — yirooh — rooh|aller
اِدَّى — يِدِّي — اِدِّي|idda — yiddi — iddi|donner
وِقِع — يِقَع|wi'iA — yi'aA|tomber`)
]),
chapter('roots','Racine et schèmes verbaux','Verbs: Root and Stem','123','Annexes',[
topic('Racine et dérivation','Une racine est souvent constituée de trois consonnes. Les schèmes ajoutent voyelles, redoublements ou préfixes, qui peuvent modifier le sens (causatif, réfléchi, réciproque, passif…). L’apprentissage d’une famille de mots permet de reconnaître ces relations.',`فِهِم|fihim|il a compris
فَهَّم|fahhim|il a fait comprendre
كَتَب|katab|il a écrit
كِتَاب|kitaab|livre
مَكْتُوب|maktoob|écrit
مَكْتَب|maktab|bureau`)
])
]
