const pairs=s=>s.trim().split('\n').map(l=>l.split('|'))
const situation=(v,d)=>({vocabulary:pairs(v),lines:pairs(d)})
const exercise=(title,rows)=>({title,rows:pairs(rows)})
const grammar=(title,text,rows)=>({title,text,rows:rows?pairs(rows):[]})
const unit=(n,sourcePages,sourceTitle,frTitle,sections)=>{
 const {dialogue,exercises,...rest}=sections
 return {id:'sq-les-'+n,level:'A0',sourceLessonNumber:n,title:'Unit '+n+' · '+frTitle,sourceTitle,sourcePages,...rest,dialogueSection:dialogue,exerciseGroups:exercises,dialogue:dialogue.lines.map(([speaker,original,fr])=>({speaker,original,fr})),vocabulary:[...rest.situations.flatMap(s=>s.vocabulary),...(rest.readingSection?.vocabulary||[]),...dialogue.vocabulary,...(dialogue.extra||[]).flatMap(e=>e.rows)].map(([term,meaning])=>({term,meaning})),exercises:[]}
}
export const albanianLessons=[
unit(1,'p. 12–18','NË PRISHTINË','À Pristina',{
situations:[
situation(`tungjatjeta|salut, bonjour
unë|je, moi
jam|je suis
ti|tu, toi
po ti?|et toi ?`,`A|Tungjatjeta! Unë jam Besniku. Po ti?|Bonjour ! Je suis Besnik. Et toi ?
B|Unë jam Besa.|Je suis Besa.`),
situation(`a|particule interrogative
je|tu es
po|oui
ky|celui-ci (masc.)
është|est
kjo|celle-ci (fém.)
student|étudiant
studente|étudiante
ai|il, celui-là
ajo|elle, celle-là`,`A|A je ti Marku?|Es-tu Mark ?
B|Po, unë jam Marku. Ky është Denisi. Denisi është student. Kjo është Nora. Nora është studente. Ai është Xhoni. Ajo është Beti.|Oui, je suis Mark. Voici Denis. Denis est étudiant. Voici Nora. Nora est étudiante. Là, c’est John. Là, c’est Betty.`),
situation(`jo|non
këta|ceux-ci (masc. pl.)
po këta?|et ceux-ci ?
nuk|ne… pas
janë|sont
me|avec
ne|nous
ata|ils, ceux-là
ato|elles, celles-là
ju|vous`,`A|A është ajo Alisa?|Est-ce Alice ?
B|Jo, ajo nuk është Alisa.|Non, ce n’est pas Alice.
A|Po këta?|Et ceux-ci ?
B|Këta nuk janë me ne.|Ceux-ci ne sont pas avec nous.
A|A janë ata me ju?|Sont-ils avec vous ?
B|Jo, ata nuk janë me ne.|Non, ils ne sont pas avec nous.`),
situation(`si|comment
shumë|très, beaucoup
mirë|bien`,`A|Si je?|Comment vas-tu ?
B|Shumë mirë. Po ti?|Très bien. Et toi ?
A|Mirë, falemnderit.|Bien, merci.`),
situation(`e lodhur|fatiguée
e|et
pak|un peu
të lodhura|fatiguées
i lodhur|fatigué
të lodhur|fatigués
këto|celles-ci
vajza|filles`,`A|A je e lodhur, Nora?|Es-tu fatiguée, Nora ?
B|Pak. Beti e Meri janë të lodhura.|Un peu. Betty et Mary sont fatiguées.
A|Po ti, Mark, a je i lodhur?|Et toi, Mark, es-tu fatigué ?
C|Jo. Riçardi e Denisi janë të lodhur.|Non. Richard et Denis sont fatigués.
A|A janë këto vajza me ju?|Ces filles sont-elles avec vous ?`),
],
grammar:[grammar('The Present Tense of the Verb “to be”','Au présent, le verbe jam (« être ») varie selon la personne. Les sujets masculins et féminins ont la même forme verbale.',`Unë jam|Je suis
Ti je|Tu es
Ai është|Il est
Ajo është|Elle est
Ne jemi|Nous sommes
Ju jeni|Vous êtes
Ata janë|Ils sont
Ato janë|Elles sont`)],
dialogue:{title:'NË PRISHTINË',frTitle:'À Pristina',lines:pairs(`Petriti|Mirëdita. Unë jam Petriti. Po ti?|Bonjour. Je suis Petrit. Et toi ?
Marku|Unë jam Marku.|Je suis Mark.
Petriti|Si je, Mark?|Comment vas-tu, Mark ?
Marku|Mirë, falemnderit, po ti?|Bien, merci, et toi ?
Petriti|Shumë mirë. … Vetëm je?|Très bien. … Es-tu seul ?
Marku|Jo, jam me disa shokë e shoqe.|Non, je suis avec quelques amis et amies.
Petriti|A jeni të gjithë nga Londra?|Êtes-vous tous de Londres ?
Marku|Jo të gjithë. Disa jemi nga Londra, disa nga Oksfordi.|Pas tous. Certains d’entre nous viennent de Londres, d’autres d’Oxford.
Petriti|Sa veta jeni?|Combien êtes-vous ?
Marku|Shtatë. Ky është Xhoni. Xhoni është student nga Londra. Kjo është Nora. Nora është studente nga Oksfordi. Të gjithë jemi studentë.|Sept. Voici John. John est étudiant et vient de Londres. Voici Nora. Nora est étudiante et vient d’Oxford. Nous sommes tous étudiants.
Petriti|Edhe unë jam student. Po ata, me ju janë?|Moi aussi je suis étudiant. Et eux, sont-ils avec vous ?
Marku|Jo, ata nuk janë me ne.|Non, ils ne sont pas avec nous.
Petriti|Ku janë të tjerët?|Où sont les autres ?
Marku|Meri, Riçardi, Beti dhe Denisi janë në hotel. Janë shumë të lodhur.|Mary, Richard, Betty et Denis sont à l’hôtel. Ils sont très fatigués.
Petriti|A nuk je i lodhur ti?|N’es-tu pas fatigué, toi ?
Marku|Jo, nuk jam i lodhur.|Non, je ne suis pas fatigué.
Petriti|Po ti, Nora, a je e lodhur?|Et toi, Nora, es-tu fatiguée ?
Nora|Jam pakëz, por jo shumë.|Je le suis un peu, mais pas beaucoup.
Marku|A është Prishtina qytet i madh, Petrit?|Pristina est-elle une grande ville, Petrit ?
Petriti|Jo, Prishtina nuk është qytet i madh. Është qytet i vogël. Ja, kjo është rruga kryesore. Ai është Fakulteti Filozofik. Ajo është shkollë fillore.|Non, Pristina n’est pas une grande ville. C’est une petite ville. Voici la rue principale. Là, c’est la faculté de philosophie. Là-bas, c’est une école primaire.
Nora|Bankë është kjo këtu?|Est-ce une banque, ici ?
Petriti|Po, kjo këtu është bankë. Ai atje është teatër.|Oui, ici, c’est une banque. Là-bas, c’est un théâtre.`),
vocabulary:pairs(`në Prishtinë|à Pristina
mirëdita|bonjour, bon après-midi (litt. bonne journée)
shumë mirë|très bien
vetëm|seul
disa|quelques
shokë|amis
shoqe|amies
të gjithë|tous
nga|de, depuis
sa|combien
veta|personnes
shtatë|sept
studentë|étudiants
studente|étudiantes
edhe|aussi, et
edhe unë|moi aussi
ku|où
të tjerët|les autres
dhe|et
në|dans, à
pakëz|un petit peu
por|mais
jo shumë|pas beaucoup
qytet|ville
i madh|grand
i vogël|petit
ja|voici
rruga|la rue
kryesore|principale
Fakulteti Filozofik|faculté de philosophie
shkollë|école
fillore|primaire
bankë|banque
këtu|ici
atje|là-bas
teatër|théâtre
mirëmëngjesi|bonjour (le matin)
mirëmbrëma|bonsoir`)},
exercises:[
exercise('1. Answer the following questions on the dialogue',`Si është Marku?|Marku është mirë.
Ku është Marku me disa shokë dhe shoqe?|Është në Prishtinë.
A është Marku student?|Po, është student.
Sa studentë nga Britania e Madhe (Grande-Bretagne) janë në Prishtinë?|Janë shtatë.
A janë të gjithë nga Londra?|Jo, disa janë nga Londra, disa nga Oksfordi.
A është Marku i lodhur?|Jo, nuk është i lodhur.
A është Nora e lodhur?|Po, pakëz.
A janë Riçardi e Denisi të lodhur?|Po, janë shumë të lodhur.
A janë Meri e Beti të lodhura?|Po, janë të lodhura.
Ku janë ato?|Janë në hotel.
Po Riçardi e Denisi?|Edhe ata janë në hotel.
A është Petriti student?|Po, është student.
A është Prishtina qytet i madh?|Jo, është qytet i vogël.
Po Londra?|Londra është qytet i madh.`),
exercise('2. Fill in the blanks',`(a) Mirëdita, Brenda. Si je? — …, falemnderit. Vetëm je në Prishtinë? — Jo, jam me … shokë e shoqe. … janë të tjerët? Të tjerët … në hotel.|Mirë; disa; Ku; janë
(b) …, Mark. … janë disa shokë e shoqe nga Britania e Madhe. … është Nora, … është Denisi, … është Meri, … është Riçardi. Sa … jeni? Jemi … veta. A jeni të gjithë … Londra? … jemi … Londra, … jemi … Oksfordi.|Mirëdita; Këta; Kjo; ky; kjo; ai; veta; pesë; nga; Disa; nga; disa; nga
(c) Prishtina është … i vogël. Kjo është … kryesore. Kjo … është bankë. … atje është Fakulteti … . Ajo është … fillore.|qytet; rruga; këtu; Ai; Filozofik; shkollë
(d) Disa studentë dhe studente nga Britania e Madhe … në Prishtinë. Marku … është … lodhur. Ai … (nég.) në hotel. Denisi e Riçardi … në hotel. Ata … . Marku e Nora janë me një shok … Prishtina. Nora nuk është shumë … . Ajo është … e lodhur. Meri e Beti janë të … . Ato … në hotel.|janë; nuk; i; nuk është; janë; janë të lodhur; nga; e lodhur; pak; lodhura; janë`),
exercise('3. Translate the following sentences into Albanian',`Je suis … (votre prénom).|Unë jam …
Je viens de Londres.|Unë jam nga Londra.
Londres est une grande ville.|Londra është qytet i madh.
Oxford n’est pas une grande ville, Oxford est une petite ville.|Oksfordi nuk është qytet i madh, Oksfordi është qytet i vogël.
Nora vient d’Oxford.|Nora është nga Oksfordi.
Mark vient de Londres.|Marku është nga Londra.
Il est étudiant.|Ai është student.
Richard et Denis sont aussi étudiants.|Riçardi e Denisi janë edhe studentë.
Nora et Mary sont étudiantes.|Nora e Meri janë studente.
Nora est fatiguée, Mary n’est pas fatiguée.|Nora është e lodhur, Meri nuk është e lodhur.
Betty et Nora sont fatiguées.|Beti e Nora janë të lodhura.
Mark n’est pas très fatigué.|Marku nuk është shumë i lodhur.
Denis et Richard sont très fatigués.|Denisi e Riçardi janë shumë të lodhur.
Petrit est avec quelques amis de Grande-Bretagne.|Petriti është me disa shokë nga Britania e Madhe.`),
exercise('4. Make sentences using the demonstratives',`Exemple : Marku → Ky është Marku. Ai është Marku. — Student|Ky është student. Ai është student.
Studentë|Këta janë studentë. Ata janë studentë.
Studente|Këto janë studente. Ato janë studente.
Hotel|Ky është hotel. Ai është hotel.
Rruga kryesore|Kjo është rruga kryesore. Ajo është rruga kryesore.
Bankë|Kjo është bankë. Ajo është bankë.
Shkollë|Kjo është shkollë. Ajo është shkollë.`)
]
}),
unit(2,'p. 18–24','TE PETRITI','Chez Petrit',{
situations:[
situation(`babai|le père
yt|ton (nom masc. sing.)
im|mon (nom masc. sing.)
ç’|quoi
mjek|médecin`,`A|A është ky babai yt?|Est-ce ton père ?
B|Po, ky është babai im.|Oui, c’est mon père.
A|Ç’është babai yt?|Que fait ton père ?
B|Babai im është mjek.|Mon père est médecin.`),
situation(`çanta|le sac
jote|ta (nom fém. sing.)
zotëri|monsieur
ime|ma (nom fém. sing.)
me nder qofsh|je t’en prie (litt. que tu sois honoré)`,`A|A është kjo çanta jote, zotëri?|Est-ce votre sac, monsieur ?
B|Po, kjo është çanta ime. Falemnderit.|Oui, c’est mon sac. Merci.
A|Me nder qofsh.|Je vous en prie.`),
situation(`vëllai|le frère
i Petritit|de Petrit (après un nom masc.)
motra|la sœur
e Petritit|de Petrit (après un nom fém.)
i Zanës|de Zana (après un nom masc.)
nëna|la mère
e Zanës|de Zana (après un nom fém.)`,`|Ky është vëllai i Petritit.|Voici le frère de Petrit.
|Kjo është motra e Petritit.|Voici la sœur de Petrit.
|Ai është babai i Zanës.|C’est le père de Zana.
|Ajo është nëna e Zanës.|C’est la mère de Zana.`),
situation(`lapsi|le crayon
i saj|son (à elle, nom masc.)
i tij|son (à lui, nom masc.)
fletorja|le cahier
e tij|son (à lui, nom fém.)
e saj|son (à elle, nom fém.)`,`A|A është ky lapsi i saj?|Est-ce son crayon (à elle) ?
B|Jo, ky nuk është lapsi i saj. Ky është lapsi i tij.|Non, ce n’est pas son crayon à elle. C’est le sien à lui.
A|A është kjo fletorja e tij?|Est-ce son cahier (à lui) ?
B|Jo, kjo nuk është fletorja e tij. Kjo është fletorja e saj.|Non, ce n’est pas son cahier à lui. C’est le sien à elle.`)
],
grammar:[
grammar('Possessives','Le lien i s’emploie lorsque l’objet possédé est masculin ; e lorsque l’objet est féminin. Les noms propres du possesseur prennent une terminaison de génitif (détaillée aux unités 4 et 6).',`shoku im / yt / i tij / i saj|mon / ton / son ami (à lui) / son ami (à elle)
shoqja ime / jote / e tij / e saj|mon / ton / son amie (à lui) / son amie (à elle)
babai i Agimit / i Markut / i Zanës|le père d’Agim / de Mark / de Zana
nëna e Agimit / e Markut / e Zanës|la mère d’Agim / de Mark / de Zana`),
grammar('Numbers to 100','De 11 à 19, le modèle est unité + mbë + dhjetë. De 21 à 29, njëzet e + unité.',`1 një|12 dymbëdhjetë
2 dy|13 trembëdhjetë
3 tre (m.) / tri (f.)|14 katërmbëdhjetë
4 katër|15 pesëmbëdhjetë
5 pesë|16 gjashtëmbëdhjetë
6 gjashtë|17 shtatëmbëdhjetë
7 shtatë|18 tetëmbëdhjetë
8 tetë|19 nëntëmbëdhjetë
9 nëntë|20 njëzet
10 dhjetë|21 njëzet e një
11 njëmbëdhjetë|22 njëzet e dy
23 njëzet e tre/tri|30 tridhjetë
40 dyzet|50 pesëdhjetë
60 gjashtëdhjetë|70 shtatëdhjetë
80 tetëdhjetë|90 nëntëdhjetë
100 njëqind|cent`),
grammar('Definite and Indefinite Forms of Nouns','L’article défini est suffixé : -i ou -u pour les masculins, -(j)a pour les féminins. Les noms propres possèdent eux aussi une forme définie. On observe parfois une modification du radical : bankë + a → banka ; shoqe + a → shoqja ; motër + a → motra.',`qytet → qyteti|une ville → la ville
shok → shoku|un ami → l’ami
fakultet → fakulteti|une faculté → la faculté
baba → babai|un père → le père
vëlla → vëllai|un frère → le frère
laps → lapsi|un crayon → le crayon
bankë → banka|une banque → la banque
shoqe → shoqja|une amie → l’amie
rrugë → rruga|une rue → la rue
shkollë → shkolla|une école → l’école
nënë → nëna|une mère → la mère
motër → motra|une sœur → la sœur
Petrit → Petriti|Zanë → Zana
Agron → Agroni|Teutë → Teuta
Mark → Marku|Dritë → Drita
Oksford → Oksfordi|Prishtinë → Prishtina
Prizren → Prizreni|Londër → Londra`)
],
dialogue:{title:'TE PETRITI',frTitle:'Chez Petrit',lines:pairs(`Petriti|Nënë, këta janë disa shokë dhe shoqe nga Anglia. Kjo është nëna ime.|Maman, voici quelques amis et amies d’Angleterre. Voici ma mère.
Nëna|Mirë se vini. Urdhëroni brenda.|Bienvenue. Entrez, je vous en prie.
Petriti|Ja edhe disa anëtarë të familjes. Kjo është motra ime e vogël, Zana. Ky është vëllai im i madh, Agroni.|Voici aussi quelques membres de la famille. Voici ma petite sœur, Zana. Voici mon grand frère, Agron.
Nëna|Zana është nxënëse, kurse Agroni është mjek. Uluni, ju lutem.|Zana est élève, tandis qu’Agron est médecin. Asseyez-vous, s’il vous plaît.
Denisi|Ku është babai yt, Petrit?|Où est ton père, Petrit ?
Petriti|Në shkollë.|À l’école.
Denisi|Ç’është ai?|Que fait-il ?
Petriti|Mësues.|Il est enseignant.
Meri|Po nëna jote, mësuese është?|Et ta mère, est-elle enseignante ?
Petriti|Jo, nëna ime nuk është mësuese. Ajo është amvisë.|Non, ma mère n’est pas enseignante. Elle est femme au foyer.
Beti|Sa vjeçe je, Zanë?|Quel âge as-tu, Zana ?
Zana|Jam shtatë vjeçe.|J’ai sept ans.
Beti|Sa vjeç është Petriti?|Quel âge a Petrit ?
Zana|Ai është njëzet vjeç.|Il a vingt ans.
Nëna|Sivjet Zana është nxënëse.|Cette année, Zana est élève.
Nora|A është Zana nxënëse e mirë?|Zana est-elle une bonne élève ?
Nëna|Po, shumë e mirë.|Oui, très bonne.
Beti|Zanë, a është shkolla jote larg nga shtëpia?|Zana, ton école est-elle loin de la maison ?
Zana|Jo, shkolla ime është shumë afër.|Non, mon école est tout près.
Beti|Sa veta jeni në klasë?|Combien êtes-vous dans la classe ?
Zana|Në klasë jemi tridhjetë veta.|Nous sommes trente en classe.
Beti|Sa vajza jeni?|Combien êtes-vous de filles ?
Zana|Jemi katërmbëdhjetë vajza dhe gjashtëmbëdhjetë djem.|Nous sommes quatorze filles et seize garçons.`),
vocabulary:pairs(`te|chez
Anglia|l’Angleterre
mirë se vini|bienvenue (pl.)
urdhëroni brenda|entrez
anëtarë|membres
të familjes|de la famille
e vogël|petite
nxënëse|élève (f.)
kurse|tandis que
uluni|asseyez-vous
ju lutem|s’il vous plaît
mësues|enseignant
mësuese|enseignante
amvisë|femme au foyer
sa vjeçe je?|quel âge as-tu ? (f.)
sa vjeç je?|quel âge as-tu ? (m.)
sivjet|cette année
e mirë|bonne
larg|loin
shtëpia|la maison
afër|près
klasë|classe
vajza|filles
djem|garçons`),extra:[{title:'Occupations',text:'Les formes se terminant par -e sont féminines.',rows:pairs(`bankier/e|banquier/banquière
shofer|chauffeur
inxhinier/e|ingénieur/e
nëpunës/e|employé/e
punëtor/e|ouvrier/ouvrière
gazetar/e|journaliste
pensionist/e|retraité/e
mekanik|mécanicien
kamarier/e|serveur/serveuse
murator|maçon
biznesmen|homme d’affaires
ndërtimtar|constructeur
sekretar/e|secrétaire
infermier/e|infirmier/infirmière
pemëshitës|marchand de légumes
bukëpjekës|boulanger
farmacist/e|pharmacien/ne
shkrimtar/e|écrivain/e`)}]},
exercises:[
exercise('1. Answer the questions on the dialogue',`Ç’është babai i Petritit?|Është mësues.
A është babai i Petritit në shtëpi?|Jo, nuk është në shtëpi.
Ku është ai?|Në shkollë.
A është nëna e Petritit mësuese?|Jo, nuk është mësuese.
Ç’është ajo?|Është amvisë.
A është ajo në shtëpi?|Po, është në shtëpi.
Ç’është Zana?|Është nxënëse.
Sa vjeçe është ajo?|Është shtatë vjeçe.
A është ajo nxënëse e mirë?|Po, është shumë e mirë.
A është shkolla e Zanës larg nga shtëpia?|Jo, është shumë afër.
A është vëllai i madh i Petritit inxhinier?|Jo, nuk është inxhinier.
Ç’është ai?|Është mjek.`),
exercise('2. Fill in the blanks',`(a) Nënë, këta janë … shokë … shoqe … Anglia. — … se vini! … brenda. Uluni, … .|disa; dhe; nga; Mirë; Urdhëroni; ju lutem
(b) Ja çanta …, zotëri. Falemnderit. — … qofsh.|jote; Me nder
(c) Kjo është shtëpia … Petritit. Ky është babai … Petritit. Motra … vogël … Petritit është nxënëse. Vëllai … madh … Petritit është mjek. Kjo është shkolla … Zanës.|e; i; e; e; i; i; e
(d) A është shkolla jote … nga shtëpia? Jo, është shumë … . Sa veta jeni … klasë? Tridhjetë. Sa … dhe sa … jeni? Jemi … vajza dhe … djem.|larg; afër; në; vajza; djem; katërmbëdhjetë; gjashtëmbëdhjetë
(e) … është babai i Petritit? Në shkollë. … ai? Ai është mësues.|Ku; Ç’është`),
exercise('3. Translate into French',`Petriti dhe Marku janë shokë. Petriti është student nga Prishtina, Marku është student nga Londra. Marku me disa shokë nga Anglia është në Prishtinë. Ata janë te Petriti. Nëna e Petritit, vëllai i madh i Petritit, Agroni, dhe motra e vogël e Petritit, Zana, janë në shtëpi. Babai i Petritit nuk është në shtëpi. Ai është mësues. Ai është në shkollë. Vëllai i madh i Petritit, Agroni, është mjek. Motra e vogël e Petritit, Zana, është nxënëse. Ajo është shtatë vjeçe. Ajo nuk është në shkollë. Shkolla e Zanës është afër. Zana është nxënëse e mirë.|Petrit et Mark sont amis. Petrit est étudiant et vient de Pristina, Mark est étudiant et vient de Londres. Mark est à Pristina avec quelques amis d’Angleterre. Ils sont chez Petrit. La mère de Petrit, son grand frère Agron et sa petite sœur Zana sont à la maison. Son père n’est pas à la maison. Il est enseignant. Il est à l’école. Le grand frère de Petrit, Agron, est médecin. Sa petite sœur Zana est élève. Elle a sept ans. Elle n’est pas à l’école. L’école de Zana est proche. Zana est une bonne élève.`),
exercise('4. Translate into Albanian',`Nora et Drita sont amies. Elles sont étudiantes. Nora est à Pristina. Drita est à Londres (Londër). La mère de Nora n’est pas femme au foyer. Elle est enseignante. Elle n’est pas à l’école. Elle est à la maison. Le frère de Nora est élève. Il a dix ans. Il est à l’école. Son école est très loin de sa maison.|Nora e Drita janë shoqe. Ato janë studente. Nora është në Prishtinë. Drita është në Londër. Nëna e Norës nuk është amvisë. Ajo është mësuese. Ajo nuk është në shkollë. Ajo është në shtëpi. Vëllai i Norës është nxënës. Ai është dhjetë vjeç. Ai është në shkollë. Shkolla e tij është shumë larg nga shtëpia e tij.`)
]
})
]
albanianLessons.push(unit(3,'p. 25–32','NORA E DRITA','Nora et Drita',{
reading:true,
situations:[
situation(`ke|tu as
kam|j’ai
banesë|appartement
veturë|voiture`,`A|A ke shtëpi?|As-tu une maison ?
B|Jo, nuk kam shtëpi. Kam banesë.|Non, je n’ai pas de maison. J’ai un appartement.
A|Po veturë?|Et une voiture ?
B|Kam!|J’en ai une !`),
situation(`quhesh|tu t’appelles
quhem|je m’appelle
quhet|il/elle s’appelle`,`A|Si quhesh?|Comment t’appelles-tu ?
B|Quhem Ylber.|Je m’appelle Ylber.
A|Si quhet motra jote?|Comment s’appelle ta sœur ?
B|Ajo quhet Fatmire.|Elle s’appelle Fatmire.`),
situation(`flet|tu parles, il/elle parle
flas|je parle
kupton|tu comprends, il/elle comprend
shqip|albanais
por|mais
kuptoj|je comprends
anglisht|anglais`,`A|A flet shqip?|Parles-tu albanais ?
B|Po, flas shqip shumë mirë.|Oui, je parle très bien albanais.
A|Po ajo, a flet shqip?|Et elle, parle-t-elle albanais ?
B|Kupton, por nuk flet mirë.|Elle comprend, mais ne parle pas bien.
A|Edhe unë kuptoj anglisht, por nuk flas mirë.|Moi aussi je comprends l’anglais, mais je ne le parle pas bien.`),
situation(`çka|quoi
po bën|il/elle fait, tu fais (actuellement)
po punon|il/elle travaille, tu travailles (actuellement)
kopsht|jardin`,`A|Çka po bën Besniku?|Que fait Besnik ?
B|Po punon në kopsht.|Il travaille dans le jardin.`)
],
grammar:[
grammar('The Present Tense','Cinq modèles du présent : avoir, parler, s’appeler, faire et travailler. Les pronoms sujets entre parenthèses sont facultatifs.',`(Unë) kam|je possède, j’ai
(Ti) ke|tu as
(Ai/Ajo) ka|il/elle a
(Ne) kemi|nous avons
(Ju) keni|vous avez
(Ata/Ato) kanë|ils/elles ont
(Unë) flas|je parle
(Ti) flet|tu parles
(Ai/Ajo) flet|il/elle parle
(Ne) flasim|nous parlons
(Ju) flisni|vous parlez
(Ata/Ato) flasin|ils/elles parlent
(Unë) quhem|je m’appelle
(Ti) quhesh|tu t’appelles
(Ai/Ajo) quhet|il/elle s’appelle
(Ne) quhemi|nous nous appelons
(Ju) quheni|vous vous appelez
(Ata/Ato) quhen|ils/elles s’appellent
(Unë) bëj|je fais
(Ti) bën|tu fais
(Ai/Ajo) bën|il/elle fait
(Ne) bëjmë|nous faisons
(Ju) bëni|vous faites
(Ata/Ato) bëjnë|ils/elles font
(Unë) punoj|je travaille
(Ti) punon|tu travailles
(Ai/Ajo) punon|il/elle travaille
(Ne) punojmë|nous travaillons
(Ju) punoni|vous travaillez
(Ata/Ato) punojnë|ils/elles travaillent`),
grammar('The Present Tense — other verbs','Les verbes suivants se conjuguent comme punoj. Le dictionnaire albanais cite les verbes à la première personne du singulier du présent.',`kuptoj|comprendre
vizitoj|visiter
jetoj|vivre
mësoj|apprendre, enseigner`),
grammar('The Interrogative','La particule a précède le verbe, ou l’interrogation est indiquée seulement par l’intonation.',`A flet shqip? / Flet shqip?|Parles-tu albanais ?`),
grammar('The Negative','La particule nuk ou s’ se place avant le verbe.',`Nuk flas anglisht. / S’flas anglisht.|Je ne parle pas anglais.`)
],
dialogue:{title:'NORA E DRITA',frTitle:'Nora et Drita',lines:pairs(`|Nora ka një shoqe në Prizren. Shoqja e Norës quhet Drita. Nora e Drita janë moshatare. Ato janë shoqe shumë të mira. Çdo verë ato vizitojnë njëra-tjetrën. Këtë verë Nora është mysafire e Dritës. Sot ajo shkon me autobus nga Prishtina në Prizren.|Nora a une amie à Prizren. L’amie de Nora s’appelle Drita. Nora et Drita sont du même âge. Elles sont de très bonnes amies. Chaque été elles se rendent visite. Cet été Nora est l’invitée de Drita. Aujourd’hui elle va de Pristina à Prizren en autobus.
|Prizreni është një qytet i vogël por shumë i bukur. Prindërit e Dritës kanë shtëpi. Ata janë shumë mikpritës. Drita ka dy vëllezër dhe dy motra. Njëri vëlla i saj quhet Ylber. Ai është farmacist dhe punon në barnatore. Tjetri quhet Agim. Ai është mësues. Njëra motër e Dritës quhet Fatmire. Tjetra quhet Bardha. Bardha është nxënëse kurse Fatmirja është mjeke dhe punon në spital. Fatmirja është e martuar. Burri i saj, Skënderi, është piktor. Fatmirja e Skënderi kanë dy fëmijë. Ata jetojnë në një banesë.|Prizren est une petite ville, mais très belle. Les parents de Drita ont une maison. Ils sont très accueillants. Drita a deux frères et deux sœurs. L’un de ses frères s’appelle Ylber. Il est pharmacien et travaille dans une pharmacie. L’autre s’appelle Agim. Il est enseignant. L’une des sœurs de Drita s’appelle Fatmire. L’autre s’appelle Bardha. Bardha est élève, tandis que Fatmire est médecin et travaille à l’hôpital. Fatmire est mariée. Son mari, Skënder, est peintre. Fatmire et Skënder ont deux enfants. Ils vivent dans un appartement.
|Nora është angleze. Ajo është studente e letërsisë. Drita është shqiptare. Ajo është studente e gjuhës angleze. Nora mëson shqip, kurse Drita mëson anglisht. Nora kupton nga pak shqip, por nuk flet mirë. Kur janë në Prizren, Nora e Drita flasin shqip. Kur janë në Angli, ato flasin anglisht.|Nora est anglaise. Elle étudie la littérature. Drita est albanaise. Elle étudie la langue anglaise. Nora apprend l’albanais, tandis que Drita apprend l’anglais. Nora comprend un peu l’albanais, mais ne le parle pas bien. Quand elles sont à Prizren, Nora et Drita parlent albanais. Quand elles sont en Angleterre, elles parlent anglais.`),vocabulary:pairs(`moshatare|du même âge (f.)
çdo|chaque
verë|été
njëra-tjetrën|l’une l’autre
këtë|ce, cette
mysafir|invité
mysafire|invitée
sot|aujourd’hui
autobus|autobus
i bukur|beau
prindërit|les parents
mikpritës|hospitalier, accueillant
vëllezër|frères
motra|sœurs
njëri|l’un (m.)
farmacist|pharmacien
barnatore|pharmacie
tjetri|l’autre (m.)
njëra|l’une (f.)
tjetra|l’autre (f.)
spital|hôpital
i/e martuar|marié/e
burri|le mari
piktor|peintre
fëmijë|enfant(s)
jetojnë|ils/elles vivent
anglez|anglais
angleze|anglaise
e letërsisë|de la littérature
shqiptar|albanais (m.)
shqiptare|albanaise
e gjuhës|de la langue
mëson|apprend
kupton|comprend
nga pak|un peu
nga|de, d’où
kur|quand`),extra:[{title:'Countries and Provinces — Nationalities — Languages',text:'Les formes définies des pays sont indiquées à l’aide du suffixe. Les nationalités féminines se terminent en -e. Les appellations géopolitiques anciennes sont conservées telles que dans le manuel.',rows:pairs(`Shqipëri, -a — shqiptar/e — shqip|Albanie — albanais — albanais
Bullgari, -a — bullgar/e — bullgarisht|Bulgarie — bulgare — bulgare
Kinë, -a — kinez/e — kinezisht|Chine — chinois — chinois
Çekosllovaki, -a — çekosllovak/e — çekisht|Tchécoslovaquie — tchécoslovaque — tchèque
Danimarkë, -a — danez/e — danisht|Danemark — danois — danois
Angli, -a — anglez/e — anglisht|Angleterre — anglais — anglais
Finlandë, -a — finlandez/e — finlandisht|Finlande — finlandais — finnois
Francë, -a — frëng/e — frëngjisht|France — français — français
Gjermani, -a — gjerman/e — gjermanisht|Allemagne — allemand — allemand
Greqi, -a — grek/e — greqisht|Grèce — grec — grec
Holandë, -a — holandez/e — holandisht|Pays-Bas — néerlandais — néerlandais
Hungari, -a — hungarez/e — hungarisht|Hongrie — hongrois — hongrois
Itali, -a — italian/e — italisht|Italie — italien — italien
Japoni, -a — japonez/e — japonisht|Japon — japonais — japonais
Norvegji, -a — norvegjez/e — norvegjisht|Norvège — norvégien — norvégien
Poloni, -a — polonez/e — polonisht|Pologne — polonais — polonais
Rumani, -a — rumun/e — rumanisht|Roumanie — roumain — roumain
Bashkimi Sovjetik — rus/e — rusisht|Union soviétique — russe — russe
Spanjë, -a — spanjol/e — spanjisht|Espagne — espagnol — espagnol
Suedi, -a — suedez/e — suedisht|Suède — suédois — suédois
Zvicër, -a — zviceran/e|Suisse — suisse
Turqi, -a — turk/e — turqisht|Turquie — turc — turc
Shtetet e Bashkuara — amerikan/e — anglisht|États-Unis — américain — anglais
Jugosllavi, -a — jugosllav/e|Yougoslavie — yougoslave
Serbi, -a — serb/e — serbokroatisht|Serbie — serbe — serbo-croate
Kosovë, -a — kosovar/e|Kosovo — kosovar
Vojvodinë, -a — vojvodinas/e|Voïvodine — voïvodin
Kroaci, -a — kroat/e — serbokroatisht|Croatie — croate — serbo-croate
Slloveni, -a — slloven/e — sllovenisht|Slovénie — slovène — slovène
Bosnjë e Hercegovinë — boshnjak/e, hercegovas/e — serbokroatisht|Bosnie-Herzégovine — bosniaque, herzégovinien — serbo-croate
Mali i Zi — malazias/e — serbokroatisht|Monténégro — monténégrin — serbo-croate
Maqedoni, -a — maqedon/e — maqedonisht|Macédoine — macédonien — macédonien`)}]},
exercises:[
exercise('1. Answer the questions on the reading passage',`Nga është shoqja e Norës?|Nga Prizreni.
Si quhet ajo?|Quhet Drita.
A janë Nora e Drita moshatare?|Po, janë moshatare.
A janë ato shoqe të mira?|Po, janë shoqe shumë të mira.
A është Drita angleze?|Jo, është shqiptare.
A është Nora shqiptare?|Jo, është angleze.
Ku shkon Nora sot?|Në Prizren.
Si shkon Nora në Prizren?|Me autobus.
A kanë prindërit e Dritës banesë?|Jo, kanë shtëpi.
Sa vëllezër ka Drita?|Dy.
Si quhen ata?|Ylber dhe Agim.
Ç’është Ylberi dhe ku punon ai?|Është farmacist dhe punon në barnatore.
Ç’është Agimi?|Është mësues.
Sa motra ka Drita?|Dy.
Si quhen ato?|Fatmire dhe Bardha.
Ç’është Fatmirja dhe ku punon ajo?|Është mjeke dhe punon në spital.
Ç’është Bardha?|Është nxënëse.
A është Fatmirja e martuar?|Po.
Si quhet burri i saj?|Skënder.
Sa fëmijë kanë Fatmirja e Skënderi?|Dy.
A kanë ata shtëpi?|Jo, jetojnë në një banesë.
A është Nora studente e letërsisë?|Po.
A është Drita studente e letërsisë?|Jo, është studente e gjuhës angleze.
A mëson Nora shqip?|Po.
A flet ajo shqip?|Po, por nuk flet mirë.
Si flasin Nora e Drita kur janë në Prizren?|Flasin shqip.
Si flasin ato kur janë në Angli?|Flasin anglisht.`),
exercise('2. Fill in the blanks',`(a) Kjo … shoqja ime, Nora. Unë … Nora … shoqe shumë të mira. Ne jemi … . Nora … shqip, por nuk … mirë. Unë dhe Nora çdo verë vizitojmë … . Kur jemi në Prizren … shqip. Kur jemi në Angli, flasim … . Nora është …, kurse unë jam shqiptare. Nora është … e letërsisë. Unë jam studente … angleze.|është; e; jemi; moshatare; kupton; flet; njëra-tjetrën; flasim; anglisht; angleze; studente; e gjuhës
(b) Drita ka dy … dhe dy … . Vëllezërit e Dritës … Ylber dhe Agim. Njëri vëlla i Dritës është farmacist, kurse … është … . … motër e Dritës është mjeke, kurse tjetra është nxënëse.|vëllezër; motra; quhen; tjetri; mësues; Njëra
(c) Motra e Dritës, Fatmirja, është … martuar. Burri … quhet Skënder. Ai është … . Fatmirja e Skënderi kanë dy … . Ata jetojnë në një … .|e; i saj; piktor; fëmijë; banesë
(d) Prindërit e Dritës … në Prizren. Ata kanë … . Ata janë shumë … .|jetojnë; shtëpi; mikpritës
(e) Ti je shoku im. Ti … Agim. Unë … Mark. Ajo … Arta. Arta është shumë … bukur.|quhesh; quhem; quhet; e`),
exercise('3. Make sentences using the given example as a model',`Exemple : unë/laps → Unë kam një laps. Ky është lapsi im. — ti/motër|Ti ke një motër. Kjo është motra jote.
ai/fletore|Ai ka një fletore. Kjo është fletorja e tij.
ajo/shtëpi|Ajo ka një shtëpi. Kjo është shtëpia e saj.
ti/shok|Ti ke një shok. Ky është shoku yt.
ajo/shoqe|Ajo ka një shoqe. Kjo është shoqja e saj.
unë/vëlla|Unë kam një vëlla. Ky është vëllai im.`),
exercise('4. Translate into French',`Kam dy shokë në Prishtinë. Njëri është student dhe quhet Fatmir, kurse tjetri është mjek dhe quhet Gazmend. Fatmiri është student i gjuhës frënge, por ai mëson edhe anglisht. Ai është student shumë i mirë. Gazmendi punon në një spital. Këtë verë ai vjen në Angli. Ai ka disa shokë në Angli. Disa janë nga Londra kurse disa janë nga Oksfordi.|J’ai deux amis à Pristina. L’un est étudiant et s’appelle Fatmir, tandis que l’autre est médecin et s’appelle Gazmend. Fatmir étudie le français, mais il apprend aussi l’anglais. C’est un très bon étudiant. Gazmend travaille dans un hôpital. Cet été il vient en Angleterre. Il a quelques amis en Angleterre. Certains viennent de Londres, d’autres d’Oxford.`),
exercise('5. Translate into Albanian',`Je vis en Angleterre. Je suis anglais et je parle anglais. J’apprends l’albanais. Je ne parle pas bien albanais, mais je comprends un peu. J’ai quelques amis albanais. Ils vivent au Kosovo. Je vais au Kosovo chaque été. J’ai des amis dans chaque ville du Kosovo. Certains parlent un peu anglais, d’autres ne parlent pas anglais. Quand je suis au Kosovo, je parle albanais.|Jetoj në Angli. Jam anglez dhe flas anglisht. Mësoj shqip. Nuk flas mirë shqip, por kuptoj nga pak. Kam disa shokë shqiptarë. Ata jetojnë në Kosovë. Shkoj në Kosovë çdo verë. Kam shokë në çdo qytet të Kosovës. Disa flasin pak anglisht, disa nuk flasin anglisht. Kur jam në Kosovë, flas shqip.`)
]
}))

// Verified against the printed Key to Exercises, pp. 268–273.
// For translations from Albanian, the English answer key is rendered in French.
const official=(n,group,answers)=>{
 const rows=albanianLessons[n-1].exerciseGroups[group-1].rows
 if(rows.length!==answers.length)throw Error('Correction count mismatch, unit '+n+' exercise '+group)
 rows.forEach((row,i)=>row[1]=answers[i])
}
albanianLessons[0].answerPages='268–269'
albanianLessons[1].answerPages='270–271'
albanianLessons[2].answerPages='271–273'
official(1,1,`Marku është mirë.
Në Prishtinë.
Po, Marku është student.
Shtatë.
Jo, disa janë nga Londra, disa nga Oksfordi.
Jo, Marku nuk është i lodhur.
Nora është pakëz e lodhur.
Po, ata janë shumë të lodhur.
Po, ato janë shumë të lodhura.
Ato janë në hotel.
Edhe ata janë në hotel.
Po, Petriti është student.
Jo, Prishtina nuk është qytet i madh.
Londra është qytet shumë i madh.`.split('\n'))
official(1,2,[
 'Mirëdita, Brenda.\nMirëdita, Agron. Si je?\nMirë, falemnderit.\nVetëm je në Prishtinë?\nJo, jam me disa shokë e shoqe.\nKu janë të tjerët?\nNë hotel.',
 'Mirëdita, Petrit.\nMirëdita, Mark.\nKëta janë disa shokë e shoqe nga Britania e Madhe.\nKjo është Nora, ky është Denisi, ajo është Meri, ai është Riçardi.\nSa veta jeni?\nJemi shtatë veta.\nA jeni të gjithë nga Londra?\nDisa jemi nga Londra, disa jemi nga Oksfordi.',
 'Prishtina është qytet i vogël. Kjo është rruga kryesore. Kjo këtu është bankë. Ai atje është Fakulteti Filozofik. Ajo është shkollë fillore.',
 'Disa studentë dhe studente nga Britania e Madhe janë në Prishtinë. Marku nuk është i lodhur. Ai nuk është në hotel. Denisi e Riçardi janë në hotel. Ata janë të lodhur. Marku e Nora janë me një shok nga Prishtina. Nora nuk është shumë e lodhur. Ajo është pakëz e lodhur. Meri e Beti janë të lodhura. Ato janë në hotel.'
])
albanianLessons[0].exerciseGroups[1].rows[0][0]='(a) Mirëdita, Brenda. — …, Agron. Si je? — …, falemnderit. Vetëm je në Prishtinë? — Jo, jam me … shokë e shoqe. … janë të tjerët? … hotel.'
albanianLessons[0].exerciseGroups[1].rows[1][0]='(b) …, Petrit. — Mirëdita, Mark. … janë disa shokë e shoqe nga Britania e Madhe. … është Nora, … është Denisi, … është Meri, … është Riçardi. Sa … jeni? Jemi … veta. A jeni të gjithë … Londra? … jemi … Londra, … jemi … Oksfordi.'
official(1,3,`Unë jam …
Jam nga Londra.
Londra është qytet i madh.
Oksfordi nuk është qytet i madh, Oksfordi është qytet i vogël.
Nora është nga Oksfordi.
Marku është nga Londra.
Ai është student.
Edhe Riçardi e Denisi janë studentë.
Nora e Meri janë studente.
Nora është e lodhur, Meri nuk është e lodhur.
Beti e Nora janë të lodhura.
Marku nuk është shumë i lodhur.
Denisi e Riçardi janë shumë të lodhur.
Petriti është me disa shokë nga Britania e Madhe.`.split('\n'))
official(1,4,`Ky/Ai është student.
Këta/Ata janë studentë.
Kjo/Ajo është studente.
Ky/Ai është hotel.
Kjo/Ajo është rruga kryesore.
Kjo/Ajo është bankë.
Kjo/Ajo është shkollë.`.split('\n'))
albanianLessons[0].exerciseGroups[3].rows.unshift(['Nora','Kjo/Ajo është Nora.'])
official(2,1,`Babai i Petritit është mësues.
Jo, babai i Petritit nuk është në shtëpi.
Në shkollë.
Jo, nëna e Petritit nuk është mësuese.
Ajo është amvisë.
Po, ajo është në shtëpi.
Zana është nxënëse.
Ajo është shtatë vjeçe.
Po, ajo është nxënëse shumë e mirë.
Jo, shkolla e Zanës është afër.
Jo, ai nuk është inxhinier.
Ai është mjek.`.split('\n'))
official(2,2,[
 'A: Nënë, këta janë disa shokë e shoqe nga Anglia.\nB: Mirë se vini. Urdhëroni brenda. Uluni, ju lutem.',
 'A: Ja çanta jote, zotëri.\nB: Falemnderit.\nA: Me nder qofsh.',
 'Kjo është shtëpia e Petritit.\nKy është babai i Petritit.\nMotra e vogël e Petritit është nxënëse.\nVëllai i madh i Petritit është mjek.\nKjo është shkolla e Zanës.',
 'A: A është shkolla jote larg nga shtëpia?\nB: Jo, është shumë afër.\nA: Sa veta jeni në klasë?\nB: Tridhjetë.\nA: Sa vajza dhe sa djem jeni?\nB: Jemi katërmbëdhjetë vajza dhe gjashtëmbëdhjetë djem.',
 'A: Ku është babai i Petritit?\nB: Në shkollë.\nA: Ç’është ai?\nB: Ai është mësues.'
])
official(2,4,['Nora e Drita janë shoqe. Ato janë studente. Nora është në Prishtinë. Drita është në Londër. Nëna e Norës nuk është amvisë. Ajo është mësuese. Ajo nuk është në shkollë. Ajo është në shtëpi. Vëllai i Norës është nxënës. Ai është dhjetë vjeç. Ai është në shkollë. Shkolla e tij është shumë larg nga shtëpia.'])
official(3,1,`Shoqja e Norës është nga Prizreni.
Ajo quhet Drita.
Po, ato janë moshatare.
Po, ato janë shoqe shumë të mira.
Jo, Drita nuk është angleze.
Jo, Nora nuk është shqiptare.
Sot Nora shkon në Prizren.
Ajo shkon me autobus.
Jo, ata kanë shtëpi.
Drita ka dy vëllezër.
Ata quhen Ylber dhe Agim.
Ylberi është farmacist dhe punon në barnatore.
Agimi është mësues.
Drita ka dy motra.
Ato quhen Fatmire dhe Bardha.
Fatmirja është mjeke dhe punon në spital.
Bardha është nxënëse.
Po, Fatmirja është e martuar.
Burri i saj quhet Skënder.
Fatmirja e Skënderi kanë dy fëmijë.
Jo, ata kanë banesë.
Po, ajo është studente e letërsisë.
Jo, Drita nuk është studente e letërsisë.
Po, Nora mëson shqip.
Ajo kupton nga pak por nuk flet mirë shqip.
Kur janë në Prizren ato flasin shqip.
Kur janë në Angli flasin anglisht.`.split('\n'))
official(3,2,[
 'Kjo është shoqja ime, Nora. Unë e Nora jemi shoqe shumë të mira. Ne jemi moshatare. Nora kupton shqip por nuk flet mirë. Unë dhe Nora çdo verë vizitojmë njëra-tjetrën. Kur jemi në Prizren flasim shqip. Kur jemi në Angli, flasim anglisht. Nora është angleze, kurse unë jam shqiptare. Nora është studente e letërsisë. Unë jam studente e gjuhës angleze.',
 'Drita ka dy vëllezër dhe dy motra. Vëllezërit e Dritës quhen Ylber dhe Agim. Njëri vëlla i Dritës është farmacist, kurse tjetri është mësues. Njëra motër e Dritës është mjeke, kurse tjetra është nxënëse.',
 'Motra e Dritës, Fatmirja, është e martuar. Burri i saj quhet Skënder. Ai është piktor. Fatmirja e Skënderi kanë dy fëmijë. Ata jetojnë në një banesë.',
 'Prindërit e Dritës jetojnë në Prizren. Ata kanë shtëpi. Ata janë shumë mikpritës.',
 'Ti je shoku im. Ti quhesh Agim. Unë quhem Mark. Ajo quhet Arta. Arta është shumë e bukur.'
])
official(3,5,['Unë jetoj në Angli. Jam anglez dhe flas anglisht. Po mësoj shqip. Nuk flas shqip mirë por kuptoj nga pak. Kam disa shokë shqiptarë. Ata jetojnë në Kosovë. Unë shkoj në Kosovë çdo verë. Kam shokë në çdo qytet në Kosovë. Disa flasin anglisht nga pak, disa nuk flasin anglisht. Kur jam në Kosovë, flas shqip.'])
albanianLessons.push(unit(4,'p. 32–39','NORA NË PRIZREN','Nora à Prizren',{
situations:[
situation(`kush|qui
i/e kujt|à qui, de qui`,`A|Kush është ky?|Qui est-ce ?
B|Ky është shoku im, Agroni.|C’est mon ami, Agron.
A|I kujt është ky laps?|À qui est ce crayon ?
B|I Zanës.|À Zana.
A|E kujt është kjo fletore?|À qui est ce cahier ?
B|E Gencit.|À Genc.`),
situation(`cili|lequel, qui (m.)
cila|laquelle, qui (f.)`,`A|Cili është shoku i Riçardit?|Lequel est l’ami de Richard ?
B|Ai atje.|Celui-là.
A|Cila është shoqja e Merit?|Laquelle est l’amie de Mary ?
B|Kjo këtu.|Celle-ci.`),
situation(`qeni|le chien
i ziu|le noir
i bardhi|le blanc
macja|le chat
e zeza|la noire
e bardha|la blanche`,`|Cili është qeni yt?|Lequel est ton chien ?
|I ziu. / I bardhi.|Le noir. / Le blanc.
|Cila është macja jote?|Laquelle est ta chatte ?
|E zeza. / E bardha.|La noire. / La blanche.`),
situation(`kë|qui (complément)
me Petritin|avec Petrit (préposition + accusatif)`,`A|Me kë është Denisi?|Avec qui est Denis ?
B|Denisi është me Petritin.|Denis est avec Petrit.
A|Me kë është Agimi?|Avec qui est Agim ?
B|Agimi është me Zanën.|Agim est avec Zana.
A|Me kë janë Nora e Drita?|Avec qui sont Nora et Drita ?
B|Ato janë me Markun.|Elles sont avec Mark.
A|Me kë janë Meri e Beti?|Avec qui sont Mary et Betty ?
B|Me Denisin.|Avec Denis.`),
situation(`tash|maintenant
hamë|nous mangeons
drekë|déjeuner
pastaj|ensuite
pushojmë|nous nous reposons
ha|je mange, tu manges, il/elle mange
restorant|restaurant
hani|vous mangez
hanë|ils/elles mangent`,`A|Tash hamë drekë, pastaj pushojmë. Ku ha drekë ti?|Maintenant nous déjeunons, puis nous nous reposons. Où déjeunes-tu ?
B|Në shtëpi. Nuk ha drekë në restorant. Petriti ha drekë në restorant.|À la maison. Je ne déjeune pas au restaurant. Petrit déjeune au restaurant.
A|A hani ju drekë në restorant?|Déjeunez-vous au restaurant ?
B|Jo. Ata hanë drekë në restorant.|Non. Eux déjeunent au restaurant.`)
],
grammar:[
grammar('Nominative, Accusative and Genitive of Singular Nouns','Les trois cas présentés ici sont le nominatif (sujet), l’accusatif (objet) et le génitif (possession). Voici les formes interrogatives, indéfinies et définies ; au génitif i/e dépend du genre du nom possédé.',`kush|kë · i/e kujt
cili|cilin · i/e cilit
cila|cilën · i/e cilës
(një) student|një student · i/e një studenti
(një) shok|një shok · i/e një shoku
(një) vajzë|një vajzë · i/e një vajze
(një) shoqe|një shoqe · i/e një shoqeje
studenti|studentin · i/e studentit
shoku|shokun · i/e shokut
vajza|vajzën · i/e vajzës
shoqja|shoqen · i/e shoqes
Petriti|Petritin · i/e Petritit
Marku|Markun · i/e Markut
Zana|Zanën · i/e Zanës`),
grammar('The Present Tense of ha and vij','Conjugaisons au présent de ha (« manger ») et vij (« venir »).',`(Unë) ha|je mange
(Ti) ha|tu manges
(Ai/Ajo) ha|il/elle mange
(Ne) hamë|nous mangeons
(Ju) hani|vous mangez
(Ata/Ato) hanë|ils/elles mangent
(Unë) vij|je viens
(Ti) vjen|tu viens
(Ai/Ajo) vjen|il/elle vient
(Ne) vijmë|nous venons
(Ju) vini|vous venez
(Ata/Ato) vijnë|ils/elles viennent`)
],
dialogue:{title:'NORA NË PRIZREN',frTitle:'Nora à Prizren',lines:pairs(`Drita|Nënë, sa është ora?|Maman, quelle heure est-il ?
Nëna|Dhjetë.|Dix heures.
Drita|Po shkoj në stacionin e autobusëve. Sot vjen Nora.|Je vais à la gare routière. Nora arrive aujourd’hui.
Nëna|Ani, bija ime. Ti shko në stacion, e unë po e bëj drekën gati.|Très bien, ma fille. Va à la gare, et moi je prépare le déjeuner.
Drita|Mirë se vjen, Norë.|Bienvenue, Nora.
Nora|Dritë, unë flas shumë pak shqip. Çka duhet të them?|Drita, je parle très peu albanais. Que dois-je dire ?
Drita|Thuaj, “Mirë se të gjej!”.|Dis : « Heureuse de te retrouver ! »
Nora|Mirë se të gjej, Dritë. Si je?|Heureuse de te retrouver, Drita. Comment vas-tu ?
Drita|Shumë mirë. Po ti?|Très bien. Et toi ?
Nora|Mirë jam, por pak e lodhur.|Je vais bien, mais je suis un peu fatiguée.
Drita|Tash shkojmë në shtëpi dhe pushojmë.|Maintenant, nous allons à la maison et nous nous reposons.
Nora|A është shtëpia jote larg?|Ta maison est-elle loin ?
Drita|Jo, është shumë afër. Shkojmë më këmbë. Për pesë minuta jemi atje.|Non, elle est tout près. Nous y allons à pied. Dans cinq minutes nous y serons.
Nora|Por valixhja ime është e rëndë.|Mais ma valise est lourde.
Drita|Shkojmë ngadalë.|Nous allons marcher lentement.
Nëna|Mirë se vjen, Norë.|Bienvenue, Nora.
Nora|Prit. … Mirë se ju gjej. … Si jeni?|Attends. … Heureuse de vous retrouver. … Comment allez-vous ?
Nëna|Mirë jemi. Po ti?|Nous allons bien. Et toi ?
Nora|Shumë mirë.|Très bien.
Drita|Nënë, Nora është pak e lodhur. Po shkojmë në dhomën e saj.|Maman, Nora est un peu fatiguée. Nous allons dans sa chambre.
Nëna|Ani, bija ime. Shkoni e pushoni pak.|Très bien, ma fille. Allez vous reposer un peu.
Drita|Eja, Norë. … Ja, këtu kemi tri dhoma të fjetjes. Atje është banja. Poshtë është kuzhina dhe dhoma e ndejës. Kjo është dhoma jote. Ky është shtrati yt. Ky është dollapi. Nëse ke të ftohtë, në dollap është një batanije. Kjo është tryeza. Kjo është karrigia. Dritarja shikon nga kopshti.|Viens, Nora. … Voici, nous avons ici trois chambres à coucher. Là-bas, c’est la salle de bains. En bas se trouvent la cuisine et le salon. Voici ta chambre. Voici ton lit. Voici l’armoire. Si tu as froid, il y a une couverture dans l’armoire. Voici la table. Voici la chaise. La fenêtre donne sur le jardin.
Nëna|Dritë, dreka është gati.|Drita, le déjeuner est prêt.
Drita|Ani, nënë, tash po vijmë edhe ne.|D’accord, maman, nous arrivons aussi.`),vocabulary:pairs(`ora|l’heure, la montre, l’horloge
po|particule progressive
po shkoj|je vais (en ce moment)
stacion|gare, station
stacion i autobusëve|gare routière
në stacionin e autobusëve|à la gare routière
ani|d’accord
bija|la fille
bija ime|ma fille
unë po e bëj|je fais
gati|prêt
se|que
duhet|il faut, devoir
të them|dire (que je dise)
thuaj!|dis !
mirë se të gjej!|heureux de te retrouver (litt. puissé-je te trouver en bonne santé)
pushojmë|nous nous reposons
këmbë|pied, jambe
më këmbë|à pied
për|pour, en
minuta|minutes
për pesë minuta|en cinq minutes
valixhja|la valise
e rëndë|lourde
ngadalë|lentement
prit!|attends !
dhomë|pièce, chambre
eja!|viens !
dhoma të fjetjes|chambres à coucher
banja|la salle de bains
poshtë|en bas
kuzhina|la cuisine
dhoma e ndejës|le salon
shtrati|le lit
dollapi|l’armoire
nëse|si
batanije|couverture
tryeza|la table
karrigia|la chaise
dritarja|la fenêtre
shikoj|regarder
nga|vers, en direction de
kopshti|le jardin`)},
exercises:[
exercise('1. Answer the following questions on the dialogue',`Sa është ora?|Dhjetë.
Ku shkon Drita?|Drita shkon në stacionin e autobusëve.
Kush vjen në Prizren sot?|Sot Nora vjen në Prizren.
A është Nora e lodhur?|Po, ajo është pak e lodhur.
A është shtëpia e Dritës larg?|Jo, shtëpia e Dritës është shumë afër.
Si shkojnë Nora e Drita në shtëpi?|Më këmbë.
Për sa minuta shkojnë në shtëpi?|Për pesë minuta.
A është valixhja e Dritës e rëndë? (Le manuel écrit Drita ; dans le dialogue c’est la valise de Nora.)|Po, valixhja e Dritës është e rëndë.
Sa dhoma të fjetjes kanë prindërit e Dritës?|Ata kanë tri dhoma të fjetjes.
Çka ka Nora në dhomën e saj?|Ka një shtrat, një dollap, një tryezë dhe një karrige.
Çka ka në dollap?|Në dollap ka një batanije.
Nga shikon dritarja?|Dritarja shikon nga kopshti.`),
{title:'2. Fill in the blanks',rows:[]},
exercise('3. Fill in the blanks with the appropriate interrogative (cili, cila, çka, ku, i/e kujt, sa, si)',`… shkon në Prizren sot? — Nora.|Cila
… shkon Nora në Prizren? — Me autobus.|Si
… është ora? — Dhjetë.|Sa
… është qeni yt? — I ziu.|Cili
… është ky laps? — I Petritit.|I kujt
… është macja jote? — E zeza.|Cila
… është kjo shtëpi? — E Gencit.|E kujt
… është Marku? — Me Petritin.|Ku
… është kjo fletore? — E një shoqeje.|E kujt
… është shoqja jote? — Studente.|Çka
… po bën Petriti? — Po punon në kopsht.|Çka`),
exercise('4. Change the following sentences as in the given example',`Exemple : Marku e Petriti po flasin shqip. → Marku po flet shqip me Petritin. — Nora e Drita po shkojnë në shtëpi.|Nora po shkon në shtëpi me Dritën.
Beti e Denisi po hanë drekë.|Beti po ha drekë me Denisin.
Agroni e Genci po pushojnë në kopsht.|Agroni po pushon në kopsht me Gencin.
Zana e Teuta po vijnë në shtëpi.|Zana po vjen në shtëpi me Teutën.
Meri e Marku po mësojnë shqip.|Meri po mëson shqip me Markun.
Nora e nëna po e bëjnë drekën gati.|Nora po e bën drekën gati me nënën.
Riçardi e Marku nuk po flasin.|Riçardi nuk po flet me Markun.
Meri, Beti e Riçardi po pushojnë.|Meri po pushon me Betin e Riçardin.
Drita e Nora janë moshatare.|Drita është moshatare me Norën.
Genci e Zana shkojnë në shkollë.|Genci shkon në shkollë me Zanën.`),
exercise('5. Put the nouns in brackets in their possessive form',`Ky është lapsi (një shoqe) …|i një shoqeje
Kjo është motra (një shoku) …|e një shoku
Ai është kopshti (Mark) …|i Markut
Ajo është shkolla (Zanë) …|e Zanës
Shtëpia (mësuesi) … është e vogël.|e mësuesit
Burri (Fatmire) … është piktor.|i Fatmirës
Vëllai (një shok) … është mjek.|i një shoku
Dritarja (dhoma) … është e madhe.|e dhomës
Kopshti (Fatmir) … është i bukur.|i Fatmirit
Valixhja (Nora) … është e rëndë.|e Norës`),
exercise('6. Translate into French',`Sot Nora është në Prizren. Ajo është te shoqja e saj, Drita. Në shtëpi janë vetëm Nora, Drita dhe nëna e saj. Babai i Dritës nuk është në shtëpi. Motra e Dritës është te një shoqe. Nëna e Dritës është në kuzhinë. Ajo po e bën drekën gati. Nora është në dhomë me Dritën. Ato po pushojnë.|Aujourd’hui Nora est à Prizren. Elle est chez son amie Drita. Seules Nora, Drita et sa mère sont à la maison. Le père de Drita n’est pas à la maison. La sœur de Drita est chez une amie. La mère de Drita est dans la cuisine. Elle prépare le déjeuner. Nora est dans la chambre avec Drita. Elles se reposent.`),
exercise('7. Translate into Albanian',`Il est dix heures maintenant. À onze heures, je vais à Oxford en autobus. J’y ai quelques amis. Ils sont tous étudiants. Ils sont très accueillants. Oxford est une belle ville et elle n’est pas grande. Oxford n’est pas loin de Londres. En une heure de bus, tu y es. Il y a un très grand théâtre à Oxford. J’y vais chaque été avec Mark et Betty. Mark est étudiant en littérature anglaise, tandis que Betty étudie le russe.|Tash ora është dhjetë. Në njëmbëdhjetë shkoj në Oksford me autobus. Kam disa shokë atje. Ata të gjithë janë studentë. Janë shumë mikpritës. Oksfordi është qytet i bukur dhe nuk është shumë i madh. Oksfordi nuk është larg nga Londra. Për një orë me autobus je atje. Është një teatër shumë i madh në Oksford. Shkoj atje çdo verë me Markun e Betin. Marku është student i letërsisë angleze, kurse Beti është studente e rusishtes.`)
]
}))
albanianLessons[3].answerPages='273–274'
// The answer key for exercise 2 uses line breaks. The compact pair format above
// is kept for the source prompt, with the full keyed solution restored here.
albanianLessons[3].exerciseGroups[1].rows = [
 ['(a) A: Mirë se vjen, Norë. B: …, Dritë. …? A: … . Po ti? B: … jam, por … e lodhur. A: … shkojmë në shtëpi dhe … . Shtëpia ime është … . Shkojmë më … . Për pesë … jemi atje. B: … është e rëndë.', 'A: Mirë se vjen, Norë.\nB: Mirë se të gjej, Dritë. Si je?\nA: Mirë, falemnderit. Po ti?\nB: Mirë jam, por pak e lodhur.\nA: Tash shkojmë në shtëpi dhe pushojmë. Shtëpia ime është afër. Shkojmë më këmbë. Për pesë minuta jemi atje.\nB: Valixhja ime është e rëndë.\nA: Shkojmë ngadalë.'],
 ['(b) A: Nënë, Nora është … e lodhur. Po shkojmë në … e saj. B: Ani, … ime. Ju …, e unë po e bëj … gati.', 'A: Nënë, Nora është pak e lodhur. Po shkojmë në dhomën e saj.\nB: Ani, bija ime. Ju pushoni, e unë po e bëj drekën gati.'],
 ['(c) A: Dritë, dreka … gati. B: …, nënë. Tash po … edhe ne.', 'A: Dritë, dreka është gati.\nB: Ani, nënë. Tash po vijmë edhe ne.']
]

const cases=albanianLessons[3].grammar[0]
cases.headers=['Nominative','Accusative','Genitive']
cases.rows=cases.rows.map(([nom,other])=>[nom,...other.split(' · ')])

albanianLessons.push(unit(5,'p. 40–49','Ç’DO TË BËJMË SOT?','Qu’allons-nous faire aujourd’hui ?',{
situations:[
situation(`të dehur|ivres (masc. pl.)
bisedojnë|ils discutent
kafene|café
më fal|excuse-moi
më falni|excusez-moi (pluriel ou politesse)
a e di|sais-tu`,`|Dy të dehur bisedojnë në një kafene:|Deux hommes ivres discutent dans un café :
A|Më fal, a e di sa është ora?|Excuse-moi, sais-tu quelle heure il est ?
B|Po.|Oui.
A|Falemnderit.|Merci.`),
situation(`dëshiroj|je désire, je souhaite
të shkoj|aller
kinema|cinéma
sonte|ce soir
më vjen keq|je suis désolé(e)
kohë|temps
ndonjëherë tjetër|une autre fois`,`A|Dëshiroj të shkoj në kinema sonte. A vjen edhe ti?|Je voudrais aller au cinéma ce soir. Tu viens aussi ?
B|Më vjen keq, por nuk kam kohë. Shkojmë ndonjëherë tjetër.|Je suis désolé, mais je n’ai pas le temps. Nous irons une autre fois.`),
situation(`pse|pourquoi
i mërzitur|qui s’ennuie (masc. sing.)
rrimë|nous restons
asgjë|rien
të të këndoj|veux-tu que je te chante… ?
këngë|chanson
mos, të lutem|non, s’il te plaît
të shëtisim|allons-nous nous promener ?
bën ftohtë|il fait froid
darkë|dîner
të hamë darkë?|dînons-nous ?
herët|tôt
atëherë|alors
të bisedojmë|discutons
për|pour, au sujet de`,`A|Pse je i mërzitur?|Pourquoi t’ennuies-tu ?
B|Ja, rrimë këtu e s’bëjmë asgjë.|Eh bien, nous restons ici sans rien faire.
A|Të të këndoj një këngë?|Veux-tu que je te chante une chanson ?
B|O, jo. Mos, të lutem.|Oh, non. S’il te plaît, ne fais pas ça.
A|Të shëtisim pak?|Allons-nous nous promener un peu ?
B|Jo, bën shumë ftohtë.|Non, il fait très froid.
A|Të hamë darkë?|On dîne ?
B|Jo, është herët.|Non, il est tôt.
A|Ç’të bëjmë atëherë?|Que faisons-nous alors ?
B|Të bisedojmë.|Discutons.
A|Për çka?|De quoi ?`),
situation(`do të bëjmë|nous ferons
nesër|demain
bjeshkë|montagne
do të ecim|nous marcherons
pasnesër|après-demain
a do të vijsh|viendras-tu
do të vij|je viendrai
do të udhëtojmë|nous voyagerons
bashkë|ensemble`,`A|Çka do të bëjmë nesër, Dritë?|Que ferons-nous demain, Drita ?
B|Do të shkojmë në bjeshkë.|Nous irons à la montagne.
A|Si do të shkojmë?|Comment irons-nous ?
B|Me veturë. Pastaj do të ecim.|En voiture. Puis nous marcherons.
A|A do të vijsh pasnesër në Prishtinë?|Viendras-tu après-demain à Pristina ?
B|Po, do të vij.|Oui, je viendrai.
A|Shumë mirë. Do të udhëtojmë bashkë.|Très bien. Nous voyagerons ensemble.`),
situation(`doni|vous voulez
të pini|boire
kafe|café
sheqer|sucre
zakonisht|habituellement
pa|sans`,`A|Çka doni të pini?|Que voulez-vous boire ?
B|Një kafe me pak sheqer, ju lutem. Zakonisht pi kafe pa sheqer.|Un café avec un peu de sucre, s’il vous plaît. D’habitude, je bois le café sans sucre.`)
],
grammar:[
grammar('The Present Tense of di, eci and dua','Les verbes bisedoj (discuter), dëshiroj (désirer) et peshkoj (pêcher) se conjuguent comme punoj. Pi (boire) et rri (rester) se conjuguent comme di. Voici les paradigmes irréguliers.'),
grammar('di — know','Savoir.',`(Unë) di|je sais
(Ti) di|tu sais
(Ai/Ajo) di|il/elle sait
(Ne) dimë|nous savons
(Ju) dini|vous savez
(Ata/Ato) dinë|ils/elles savent`),
grammar('eci — walk','Marcher.',`(Unë) eci|je marche
(Ti) ecën|tu marches
(Ai/Ajo) ecën|il/elle marche
(Ne) ecim|nous marchons
(Ju) ecni|vous marchez
(Ata/Ato) ecin|ils/elles marchent`),
grammar('dua — want','Vouloir.',`(Unë) dua|je veux
(Ti) do|tu veux
(Ai/Ajo) do|il/elle veut
(Ne) duam|nous voulons
(Ju) doni|vous voulez
(Ata/Ato) duan|ils/elles veulent`),
grammar('The Progressive Form of the Verb','Pour exprimer une action en cours au présent, on peut placer la particule po devant le verbe. Cette construction correspond à la forme anglaise en -ing.',`Po punoj.|Je suis en train de travailler.`),
grammar('The Subjunctive','Le subjonctif joue notamment le rôle de l’infinitif français après les verbes exprimant une intention. Il se construit avec të et les formes du présent, sauf certaines formes de deuxième et troisième personnes du singulier. À partir de cette unité, les pronoms sujets sont omis dans les tableaux du manuel.',`Dëshiroj të punoj në kopsht.|Je voudrais travailler dans le jardin.`),
{title:'Subjunctive — punoj, jam, kam',text:'Travailler, être et avoir, conjugués au subjonctif.',headers:['Personne','punoj','jam','kam'],rows:pairs(`1re sing.|të punoj|të jem|të kem
2e sing.|të punosh|të jesh|të kesh
3e sing.|të punojë|të jetë|të ketë
1re pl.|të punojmë|të jemi|të kemi
2e pl.|të punoni|të jeni|të keni
3e pl.|të punojnë|të jenë|të kenë`)},
grammar('Future Tense','Le futur est formé en faisant précéder le subjonctif de la particule do.',`do të punoj|je travaillerai
do të punosh|tu travailleras
do të punojë|il/elle travaillera
do të punojmë|nous travaillerons
do të punoni|vous travaillerez
do të punojnë|ils/elles travailleront`),
grammar('Sa është ora? — What time is it?','Dire l’heure en albanais.',`Ora është dy.|2 h
dy e pesë (minuta)|2 h 05
dy e dhjetë (minuta)|2 h 10
dy e një çerek|2 h 15
dy e njëzet e pesë (minuta)|2 h 25
dy e gjysmë (e tridhjetë minuta)|2 h 30
tre pa njëzet (minuta)|2 h 40
tre pa një çerek|2 h 45
tre pa pesë (minuta)|2 h 55
tre|3 h
nëntë në mëngjes|9 h du matin
nëntë në mbrëmje|21 h
çerek|quart
mesditë|midi
mesnatë|minuit`),
{title:'Definite and Indefinite Forms of Nouns',text:'Le tableau distingue singulier et pluriel, formes indéfinie et définie. Les noms masculins terminés par [k], [g], [h] ou une voyelle accentuée prennent généralement -u au défini singulier (shok — shoku, mi — miu), avec des exceptions comme vëlla — vëllai, pasha — pashai, baba — babai et sy — syri. Des sons non accentués peuvent disparaître : shoqe — shoqja, motër — motra, teatër — teatri, djalë — djali, vajzë — vajza. Les pluriels masculins typiques sont -ë et -a, féminins -e et -a. Certains pluriels inanimés en -e deviennent féminins (hotel, qytet). L’article défini pluriel est -t(ë) ou -(i)t.',headers:['Sing. indéfini','Sing. défini','Pl. indéfini','Pl. défini'],rows:pairs(`banesë|banesa|banesa|banesat
motër|motra|motra|motrat
amvisë|amvisja|amvise|amviset
mësuese|mësuesja|mësuese|mësueset
mjeke|mjekja|mjeke|mjeket
letërsi|letërsia|letërsi|letërsitë
shtëpi|shtëpia|shtëpi|shtëpitë
autobus|autobusi|autobusë|autobusët
mjek|mjeku|mjekë|mjekët
burrë|burri|burra|burrat
hotel|hoteli|hotele|hotelet
kat (étage)|kati|kate|katet
qytet|qyteti|qytete|qytetet
spital|spitali|spitale|spitalet
mësues|mësuesi|mësues|mësuesit
nxënës|nxënësi|nxënës|nxënësit
baba|babai|baballarë|baballarët
djalë|djali|djem|djemtë
vëlla|vëllai|vëllezër|vëllezërit
teatër|teatri|teatro|teatrot
fëmijë|fëmija|fëmijë|fëmijët`)},
{title:'Nouns and adjective agreement',text:'Le nombre, le genre et le caractère défini ou indéfini du nom déterminent la forme des adjectifs.',headers:['Masculine','Feminine'],rows:pairs(`student i mirë|studente e mirë
studenti i mirë|studentja e mirë
studentë të mirë|studente të mira
studentët e mirë|studentet e mira`)},
{title:'Proper Names',text:'En albanais, les noms propres ont aussi une forme indéfinie et une forme définie. Le manuel indique Unë quhem Petrit (Je m’appelle Petrit), mais Unë jam Petriti (Je suis Petrit).',headers:['Indéfini','Défini','Indéfini','Défini'],rows:pairs(`Agim|Agimi|Agron|Agroni
Zanë|Zana|Fatmire|Fatmirja
Mark|Marku|Dimitër|Dimitri
Arbër|Arbri|Norë|Nora
Londër|Londra|Oksford|Oksfordi
Prishtinë|Prishtina|Prizren|Prizreni`)}
],
dialogue:{title:'Ç’DO TË BËJMË SOT?',frTitle:'Qu’allons-nous faire aujourd’hui ?',lines:pairs(`|Është ora tetë në mëngjes. Studentët anglezë janë në restorantin e hotelit. Ata po hanë mëngjes dhe po bisedojnë për planet e sotme.|Il est huit heures du matin. Les étudiants anglais sont au restaurant de l’hôtel. Ils prennent leur petit-déjeuner et discutent des projets pour aujourd’hui.
Marku|Ku do të shkosh sot ti, Meri?|Où iras-tu aujourd’hui, Mary ?
Meri|Te një shoqe.|Chez une amie.
Marku|Cila është ajo?|Qui est-ce ?
Meri|Quhet Merita. Është studente e gjuhës angleze. Ajo shpesh shkon në fshat. Gjyshi e gjyshja e saj jetojnë në fshat. Do të shkojmë në fshat sot.|Elle s’appelle Merita. Elle étudie l’anglais. Elle va souvent à la campagne. Son grand-père et sa grand-mère vivent au village. Nous irons à la campagne aujourd’hui.
Beti|Edhe unë kam dëshirë të shkoj në fshat.|Moi aussi, j’ai envie d’aller à la campagne.
Meri|Eja me ne. Babai i Meritës na çon me veturë. Ka vend edhe për ty.|Viens avec nous. Le père de Merita nous emmène en voiture. Il y a de la place pour toi aussi.
Nora|Po ti, Denis, ç’do të bësh?|Et toi, Denis, que feras-tu ?
Denisi|Do të shkoj me Antonin në Deçan. Është një manastir i vjetër atje.|J’irai avec Anton à Deçan. Il y a là-bas un vieux monastère.
Marku|Mos shko sot në Deçan, Denis. Atje do të shkojmë një ditë tjetër të gjithë bashkë. Unë e Petriti do të shkojmë në peshkim. Ejani edhe ju me ne.|Ne va pas aujourd’hui à Deçan, Denis. Nous y irons tous ensemble un autre jour. Petrit et moi, nous irons pêcher. Venez aussi avec nous.
Denisi|Ide e mirë! Po me Norën ç’do të bëjmë?|Bonne idée ! Mais qu’allons-nous faire avec Nora ?
Nora|Jam pak e lodhur. Ndoshta rri në hotel e pushoj.|Je suis un peu fatiguée. Peut-être vais-je rester à l’hôtel et me reposer.
Marku|Mos rri vetëm, Norë. Eja edhe ti me ne.|Ne reste pas seule, Nora. Viens aussi avec nous.
Nora|Mirë, atëherë. Po vij edhe unë me ju. Derisa ju peshkoni, unë do të pushoj.|D’accord, alors. Je viens aussi avec vous. Pendant que vous pêcherez, je me reposerai.
Riçardi|Ç’të bëj unë? Unë s’kam asnjë plan.|Que vais-je faire, moi ? Je n’ai aucun projet.
Nora|Ti zgjedh. Ose shko me Merin e Betin, ose eja me ne.|À toi de choisir. Soit tu vas avec Mary et Betty, soit tu viens avec nous.
Riçardi|Po shkoj me Merin e Betin.|Je vais avec Mary et Betty.
Marku|Petriti do të vijë në orën nëntë. Në nëntë e gjysmë do të nisemi. Më mirë të nisemi herët sesa vonë.|Petrit viendra à neuf heures. À neuf heures et demie, nous partirons. Mieux vaut partir tôt que tard.`),vocabulary:pairs(`mëngjes|petit-déjeuner, matin
planet|les projets
planet e sotme|les projets d’aujourd’hui
shpesh|souvent
fshat|village, campagne
gjyshi|le grand-père
gjyshja|la grand-mère
dëshirë|souhait, désir
na çon|nous emmène
vend|place
ka vend|il y a de la place
për ty|pour toi
manastir|monastère
i vjetër|vieux, ancien
mos shko|ne va pas
ditë|jour
tjetër|autre
peshkim|pêche
ejani!|venez !
ide e mirë|bonne idée
ndoshta|peut-être
mos|ne… pas (impératif)
derisa|pendant que
asnjë|aucun
zgjedh!|choisis !
ose|ou
ose … ose|soit… soit
do të nisemi|nous partirons
më mirë|mieux
sesa|que (comparaison)
vonë|tard
sot|aujourd’hui
i sotëm|d’aujourd’hui (m. sing.)
e sotme|d’aujourd’hui (f. sing.)
të sotëm|d’aujourd’hui (m. pl.)
të sotme|d’aujourd’hui (f. pl.)
plani i sotëm|le projet d’aujourd’hui
gazeta e sotme|le journal d’aujourd’hui`)},
exercises:[
exercise('1. Answer the following questions on the dialogue',`Sa është ora?|Ora është tetë në mëngjes.
Ku janë studentët anglezë?|Në restorantin e hotelit.
Çka po bëjnë ata?|Po bisedojnë.
Për çka po bisedojnë?|Për planet e sotme.
Kush do të shkojë në fshat?|Meri do të shkojë në fshat.
A ka Beti dëshirë të shkojë në fshat?|Po, Beti ka dëshirë të shkojë në fshat.
A ka vend për Betin në veturë?|Po, ka.
Kush tjetër shkon me Merin e Betin?|Riçardi shkon me Merin e Betin.
A do të shkojnë Denisi me Antonin në Deçan sot?|Jo, do të shkojnë një ditë tjetër.
Kush do të shkojë në peshkim?|Marku e Petriti do të shkojnë në peshkim.
Ku do të shkojnë Denisi, Antoni e Nora?|Edhe ata do të shkojnë në peshkim.
Çka do të bëjë Nora derisa të tjerët peshkojnë?|Derisa të tjerët peshkojnë, Nora do të pushojë.
Në orën sa do të vijë Petriti? (à quelle heure)|Petriti do të vijë në orën nëntë.
Në orën sa do të nisen?|Në nëntë e gjysmë.`),
{title:'2. Fill in the blanks',rows:[
['(a) A: …, a shkon ky autobus për Prizren? B: Po.','A: Më falni, a shkon ky autobus për Prizren?\nB: Po.'],
['(b) A: Çka doni …? B: Një kafe me pak sheqer, … .','A: Çka doni të pini?\nB: Një kafe me pak sheqer, ju lutem.'],
['(c) Studentët anglezë po hanë … në restorant. Ata po bisedojnë për … e sotme. Meri … te një shoqe. Ajo … Merita. Gjyshi dhe … e saj jetojnë në fshat. Edhe Beti dëshiron … në fshat.','Studentët anglezë po hanë mëngjes në restorant. Ata po bisedojnë për planet e sotme. Meri do të shkojë te një shoqe. Ajo quhet Merita. Gjyshi dhe gjyshja e saj jetojnë në fshat. Edhe Beti dëshiron të shkojë në fshat.'],
['(d) Nora dëshiron … në hotel …, por edhe ajo shkon në peshkim me Markun e Petritin. Ajo thotë (dit) : « Derisa ju …, unë … ».','Nora dëshiron të rrijë në hotel e të pushojë, por edhe ajo shkon në peshkim me Markun e Petritin. Ajo thotë: «Derisa ju peshkoni unë do të pushoj.»']
]},
exercise('3. Put the following sentences in the Future Tense',`Exemple : Sot po punoj në kopsht. — Nesër/punoj → Nesër do të punoj në kopsht. — Unë zakonisht ha drekë në shtëpi. (Nesër/restorant)|Nesër do të ha drekë në restorant.
Ai shpesh shkon në teatër. (Nesër/kinema)|Nesër do të shkojë në kinema.
Ata shpesh shkojnë në kafene. (Nesër/teatër)|Nesër do të shkojnë në teatër.
Sot vjen Meri nga fshati. (Nesër/Nora e Drita nga Prizreni)|Nesër Nora e Drita do të vijnë nga Prizreni.
Tash po flasim shqip. (Pastaj/anglisht)|Pastaj do të flasim anglisht.`)
]
}))
albanianLessons[4].answerPages='275'

albanianLessons.push(unit(6,'p. 49–63','HOBI I SKËNDERIT','Le loisir de Skënder',{
reading:true,
situations:[
situation(`më jep|donne-moi
biletë|billet
në orën sa|à quelle heure
doni biletën|vous voulez le billet
ka|il y a, il/elle a
urdhëroni|voici, tenez
sa bën|combien cela coûte-t-il ?
treqind|trois cents
dinar|dinar
ditën e mirë|bonne journée (en partant)
rruga e mbarë|bon voyage`,`A|Më jep një biletë për Pejë, të lutem.|Donne-moi un billet pour Pejë, s’il te plaît.
B|Për në orën sa e doni biletën?|Pour quelle heure souhaitez-vous le billet ?
A|Për në orën tetë.|Pour huit heures.
B|Më vjen keq, por nuk ka vend në autobusin e orës tetë.|Je suis désolé, mais il n’y a plus de place dans le bus de huit heures.
A|Kur ka autobus tjetër për Pejë?|Quand y a-t-il un autre bus pour Pejë ?
B|Në orën nëntë.|À neuf heures.
A|Atëherë më jep një biletë për orën nëntë.|Alors donne-moi un billet pour neuf heures.
B|Urdhëroni.|Tenez.
A|Falemnderit. Sa bën?|Merci. Combien cela coûte-t-il ?
B|Treqind dinarë.|Trois cents dinars.
A|Ditën e mirë!|Bonne journée !
B|Ditën e mirë. Rruga e mbarë!|Bonne journée. Bon voyage !`),
situation(`a të pëlqen|aimes-tu ?
më pëlqen|j’aime
muzika angleze|la musique anglaise
Bardhës|à Bardha
a i pëlqen|aime-t-elle ?`,`A|A të pëlqen muzika angleze?|Aimes-tu la musique anglaise ?
B|Po, më pëlqen shumë.|Oui, je l’aime beaucoup.
A|Po Bardhës, a i pëlqen muzika angleze?|Et Bardha, aime-t-elle la musique anglaise ?
B|Po, edhe Bardhës i pëlqen shumë muzika angleze.|Oui, Bardha aime également beaucoup la musique anglaise.`),
situation(`Shtëpia e Mallrave|grand magasin
blesh|tu achètes
do t’i blej|je lui achèterai (à lui/elle)
dhuratë|cadeau
ditëlindje|anniversaire`,`A|Ku po shkon?|Où vas-tu ?
B|Në Shtëpinë e Mallrave.|Au grand magasin.
A|Çka do të blesh?|Qu’achèteras-tu ?
B|Do t’i blej Norës një dhuratë për ditëlindje.|J’achèterai à Nora un cadeau pour son anniversaire.`),
situation(`ç’i do|pourquoi les veux-tu ?
kartolina|cartes postales
do t’u shkruaj|je leur écrirai
shokëve|aux amis (datif)
e ka ditëlindjen|c’est son anniversaire
këto ditë|ces jours-ci`,`A|Ç’i do ato kartolina?|Pourquoi veux-tu ces cartes postales ?
B|Do t’u shkruaj shokëve në Angli. Njëra është për Gencin. Ai e ka ditëlindjen këto ditë.|J’écrirai à mes amis en Angleterre. L’une est pour Genc. C’est son anniversaire ces jours-ci.`)
],
grammar:[
grammar('Case Endings for Nouns','L’albanais possède cinq cas. Le nominatif marque le sujet, l’accusatif l’objet direct, le datif l’objet indirect, le génitif la possession et l’ablatif s’emploie surtout après des prépositions, notamment prej (« de »). Plusieurs cas partagent les mêmes formes.',`Mësuesi ia jep librin studentit.|L’enseignant donne le livre à l’étudiant. (Sujet : Mësuesi ; clitique : ia ; objet direct : librin ; objet indirect : studentit.)
Mësuesi i Zanës ia jep librin e Teutës vëllait të Dritës.|L’enseignant de Zana donne le livre de Teuta au frère de Drita.
Studenti e merr librin prej mësuesit.|L’étudiant prend le livre de l’enseignant.`),
{title:'I — Masculine singular nouns',text:'Modèle student.',headers:['Case','Indefinite','Definite'],rows:pairs(`Nom.|(një) student|studenti
Acc.|(një) student|studentin
Gen.|(i/e) një studenti|studentit
Dat.|një studenti|studentit
Abl.|prej një studenti|studentit`)},
{title:'II — Masculine singular nouns',text:'Modèle shok.',headers:['Case','Indefinite','Definite'],rows:pairs(`Nom.|(një) shok|shoku
Acc.|(një) shok|shokun
Gen.|(i/e) një shoku|shokut
Dat.|një shoku|shokut
Abl.|prej një shoku|shokut`)},
{title:'III — Feminine singular nouns',text:'Modèle studente.',headers:['Case','Indefinite','Definite'],rows:pairs(`Nom.|(një) studente|studentja
Acc.|(një) studente|studenten
Gen.|(i/e) një studenteje|studentes
Dat.|një studenteje|studentes
Abl.|prej një studenteje|studentes`)},
{title:'IV — Neuter singular nouns',text:'Modèle të ftohtë.',headers:['Case','Indefinite','Definite'],rows:pairs(`Nom.|(një) të ftohtë|të ftohtët
Acc.|(një) të ftohtë|të ftohtët
Gen.|(i/e) një të ftohti|të ftohtit
Dat.|një të ftohti|të ftohtit
Abl.|prej një të ftohti|të ftohtit`)},
{title:'V — Plural nouns',text:'Au pluriel, la forme ablative en -sh est facultative. Il n’existe pas de pluriel neutre ; les noms se déclinent de la même façon quel que soit leur genre.',headers:['Case','Indefinite','Definite'],rows:pairs(`Nom.|(ca) studentë|studentët
Acc.|(ca) studentë|studentët
Gen.|(i/e) ca studentëve|studentëve
Dat.|ca studentëve|studentëve
Abl.|prej ca studentëve / studentësh|studentëve`)},
grammar('Case endings — examples','Observer les différents cas dans des phrases indéfinies et définies, au singulier et au pluriel.',`Një djalë i një fshati merr një lule prej një kopshti dhe ia jep një vajze të një qyteti.|Un garçon d’un village prend une fleur dans un jardin et la donne à une fille d’une ville.
Djali i fshatit e merr lulen prej kopshtit dhe ia jep vajzës së qytetit.|Le garçon du village prend la fleur du jardin et la donne à la fille de la ville.
Ca djem të ca fshatrave marrin ca lule prej ca kopshtesh dhe ua japin ca vajzave të ca qyteteve.|Des garçons de certains villages prennent des fleurs dans des jardins et les donnent à des filles de certaines villes.
Djemtë e fshatrave i marrin lulet prej kopshteve dhe ua japin vajzave të qyteteve.|Les garçons des villages prennent les fleurs dans les jardins et les donnent aux filles des villes.`),
{title:'The Genitive Particle — NOM. followed by GEN.',text:'La particule du génitif peut être i, e, të ou së suivant genre, nombre, détermination et cas du nom qui précède.',headers:['Genre / nombre','Indefinite','Definite'],rows:pairs(`Masc. sing.|një student i një kolegji|studenti i kolegjit
Masc. pl.|ca studentë të ca kolegjeve|studentët e kolegjeve
Fém. sing.|një studente e një shkolle|studentja e shkollës
Fém. pl.|ca studente të ca shkollave|studentet e shkollave`)},
{title:'ACC. followed by GEN.',text:'Alternance de të et e selon la détermination.',headers:['Genre / nombre','Indefinite','Definite'],rows:pairs(`Masc. sing.|një student të një kolegji|studentin e kolegjit
Masc. pl.|ca studentë të ca kolegjeve|studentët e kolegjeve
Fém. sing.|një studente të një shkolle|studenten e shkollës
Fém. pl.|ca studente të ca shkollave|studentet e shkollave`)},
{title:'GEN./DAT./ABL. followed by GEN.',text:'Rappel : i/e précède le génitif, prej l’ablatif. Au féminin singulier défini, la particule devient së.',headers:['Genre / nombre','Indefinite','Definite'],rows:pairs(`Masc. sing.|një studenti të një kolegji|studentit të kolegjit
Masc. pl.|ca studentëve (ou studentësh) të ca kolegjeve|studentëve të kolegjeve
Fém. sing.|një studenteje të një shkolle|studentes së shkollës
Fém. pl.|ca studenteve (ou studentesh) të ca shkollave|studenteve të shkollave`)},
grammar('The Declension of Personal Pronouns and Clitics','Les clitiques sont des formes de pronoms personnels placées avant le verbe. Ils s’emploient avec un objet défini ou un objet indéfini particularisé. Avec un objet indirect au datif, un clitique datif est obligatoire.',`unë bleva libër|J’ai acheté un livre.
unë e bleva një libër|J’ai acheté un livre (un livre précis ou particulier).
unë i shkrova nënës|J’ai écrit à ma mère.`),
{title:'Singular — personal pronouns and clitics',text:'Chaque cellule présente le pronom puis son clitique (quand il existe).',headers:['Case','1re pers.','2e pers.','3e masc.','3e fém.'],rows:pairs(`Nom.|unë —|ti —|ai —|ajo —
Acc.|mua / më|ty / të|atë / e|atë / e
Gen.|—|—|—|—
Dat.|mua / më|ty / të|atij / i|asaj / i
Abl.|meje —|teje —|(a)tij —|(a)saj —`)},
{title:'Plural — personal pronouns and clitics',text:'Chaque cellule présente le pronom puis son clitique (quand il existe).',headers:['Case','1re pers.','2e pers.','3e masc.','3e fém.'],rows:pairs(`Nom.|ne —|ju —|ata —|ato —
Acc.|ne / na|ju / ju|ata / i|ato / i
Gen.|—|—|—|—
Dat.|neve / na|juve / ju|atyre / u|atyre / u
Abl.|nesh —|jush —|(a)tyre —|(a)tyre —`)},
{title:'Combination of two clitics',text:'Le clitique datif précède l’accusatif et les deux fusionnent, sauf na e et na i qui restent en deux mots. Petriti ia jep librin Markut. (Petrit donne le livre à Mark.)',headers:['Dative + accusative','Combined form','Example'],rows:pairs(`më + e|ma|Ma jep librin
të + e|ta|Ta jep librin
i + e|ia|Ia jep librin
na + e|na e|Na e jep librin
ju + e|jua|Jua jep librin
u + e|ua|Ua jep librin
më + i|m’i|M’i jep librat
të + i|t’i|T’i jep librat
i + i|ia|Ia jep librat
na + i|na i|Na i jep librat
ju + i|jua|Jua jep librat
u + i|ua|Ua jep librat`)},
{title:'Demonstratives — Singular',text:'Déclinaison des démonstratifs.',headers:['Case','ky','kjo','ai','ajo'],rows:pairs(`Nom.|ky|kjo|ai|ajo
Acc.|këtë|këtë|atë|atë
Gen./Dat./Abl.|këtij|kësaj|atij|asaj`)},
{title:'Demonstratives — Plural',text:'Les formes du génitif, du datif et de l’ablatif sont identiques (précédées de i/e au génitif et prej à l’ablatif).',headers:['Case','këta','këto','ata','ato'],rows:pairs(`Nom.|këta|këto|ata|ato
Acc.|këta|këto|ata|ato
Gen./Dat./Abl.|këtyre|këtyre|atyre|atyre`)},
{title:'Possessive Adjectives',text:'Formes du nominatif selon le genre et le nombre de l’objet possédé et défini. Ky është libri im (Voici mon livre) ; Kjo është shkolla ime (Voici mon école) ; Këta janë lapsat e mi (Voici mes crayons) ; Këto janë fletoret e mia (Voici mes cahiers).',headers:['Possesseur','Masc. sing.','Fém. sing.','Masc. pl.','Fém. pl.'],rows:pairs(`Mon/mes|im|ime|e mi|e mia
Ton/tes|yt|jote|e tu|e tua
Son/ses (lui)|i tij|e tij|e tij|e tij
Son/ses (elle)|i saj|e saj|e saj|e saj
Notre/nos|ynë|jonë|tanë|tona
Votre/vos|juaj|juaj|tuaj|tuaja
Leur/leurs|i tyre|e tyre|e tyre|e tyre`)},
grammar('Construction with the verb pëlqej','La formulation est littéralement « La musique plaît à moi / à toi / à lui, etc. ».',`(Mua) më pëlqen muzika.|J’aime la musique.
(Ty) të pëlqen muzika.|Tu aimes la musique.
(Atij) i pëlqen muzika.|Il aime la musique.`)
],
dialogue:{title:'HOBI I SKËNDERIT',frTitle:'Le loisir de Skënder',lines:pairs(`|Fqinji i Petritit, Skënderi, ka një hobi të vjetër. Ai çdo të diel shkon në peshkim. Zakonisht shkon vetëm në peshkim. Ndonjëherë e merr edhe Petritin me vete. Skënderi nuk ka fat në peshkim. Shpesh në grep i bie ndonjë çizme e vjetër. Petriti është peshkatar i mirë. Ai zë shumë peshq.|Skënder, le voisin de Petrit, a un loisir de longue date. Il va à la pêche tous les dimanches. Habituellement il va pêcher seul. Parfois il emmène aussi Petrit avec lui. Skënder n’a pas de chance à la pêche. Il attrape souvent une vieille botte à son hameçon. Petrit est un bon pêcheur. Il attrape beaucoup de poissons.
|Skënderi vetëm e kalon kohën e lirë në peshkim. Ai nuk ka shumë dëshirë të zërë shumë peshq. Pasi që i zë ai shpesh i lëshon peshqit përsëri në ujë. Shokët ndonjëherë e tallin për këtë, por ai nuk lodhet për talljet e tyre.|Skënder ne fait que passer son temps libre à la pêche. Il ne tient pas particulièrement à attraper beaucoup de poissons. Après les avoir attrapés, il les relâche souvent dans l’eau. Ses amis se moquent parfois de lui à ce sujet, mais il ne s’inquiète pas de leurs moqueries (litt. ne se fatigue pas).
|Të dielën e ardhshme Skënderi do të shkojë në peshkim me Petritin dhe disa nga shokët e tij anglezë. Ata do të nisen herët në mëngjes dhe nuk do të kthehen deri në mbrëmje. Nuk do të marrin ushqim me vete. Drekë do të hanë në një motel buzë liqenit. Shpresojnë se moti do të jetë i mirë. Skënderi pret me padurim t’i takojë shokët e Petritit nga Anglia.|Dimanche prochain, Skënder ira pêcher avec Petrit et quelques-uns de ses amis anglais. Ils partiront tôt le matin et ne rentreront que le soir. Ils n’emporteront pas de nourriture. Ils déjeuneront dans un motel au bord du lac. Ils espèrent qu’il fera beau. Skënder est impatient de rencontrer les amis de Petrit venus d’Angleterre.`),vocabulary:pairs(`hobi|loisir
fqinji|le voisin
e diel|dimanche
peshkim|pêche
ndonjëherë|parfois
e|le/la (clitique accusatif)
me vete|avec lui, avec soi
fat|chance
grep|hameçon
i|à lui/elle (clitique datif)
i bie|lui tombe, lui arrive
ndonjë|quelque
çizme|botte
peshkatar|pêcheur
zë|attrape
peshq|poissons (pl. de peshk)
kaloj|passer
kohë e lirë|temps libre
zërë|attraper
pasi që|puisque, après
i lëshon|il les relâche
përsëri|de nouveau
ujë|eau
e tallin|ils se moquent de lui
nuk lodhet|cela ne le préoccupe pas (litt. ne se fatigue pas)
tallje|moquerie
e ardhshme|prochaine (litt. future)
kthehen|ils reviennent
deri|jusqu’à
mbrëmje|soir
do të marrin|ils prendront
ushqim|nourriture
motel|motel
buzë liqenit|au bord du lac
shpresojnë|ils espèrent
se|que
moti|le temps (météo)
pret|attend
me padurim|avec impatience
t’i takojë|les rencontrer`),extra:[
{title:'The Year — Seasons',rows:pairs(`viti|l’année
stinët|les saisons
pranvera|printemps
vera|été
vjeshta|automne
dimri|hiver`)},
{title:'The Year — Months',rows:pairs(`muajt|les mois
janar|janvier
shkurt|février
mars|mars
prill|avril
maj|mai
qershor|juin
korrik|juillet
gusht|août
shtator|septembre
tetor|octobre
nëntor|novembre
dhjetor|décembre`)},
{title:'The Year — Days of the week',rows:pairs(`ditët e javës|jours de la semaine
e hënë|lundi
e martë|mardi
e mërkurë|mercredi
e enjte|jeudi
e premte|vendredi
e shtunë|samedi
e diel|dimanche`) }
]},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Si quhet fqinji i Petritit?|Fqinji i Petritit quhet Skënder.
Cili është hobi i tij i vjetër?|Hobi i tij i vjetër është peshkimi.
Ç’ditë shkon ai në peshkim?|Çdo të diel.
A shkon vetëm apo (ou) me shokë?|Zakonisht shkon vetëm.
Kë e merr me vete ndonjëherë?|Ndonjëherë e merr Petritin me vete.
A ka Skënderi fat në peshkim?|Jo, Skënderi nuk ka fat në peshkim.
A është Petriti peshkatar i mirë?|Po, Petriti është peshkatar i mirë.
Ç’i bie ndonjëherë në grep Skënderit?|Ndonjë çizme e vjetër.
A ka dëshirë Skënderi të zërë peshq?|Jo, nuk ka.
Ç’bën ai shpesh me peshqit kur i zë?|Shpesh i lëshon në ujë.
A e tallin shokët shpesh?|Po, e tallin.
A lodhet ai për talljet e tyre?|Jo, ai nuk lodhet për talljet e tyre.
Me kë do të shkojë Skënderi në peshkim të dielën e ardhshme?|Me Petritin dhe disa nga shokët e tij anglezë.
A do të marrin ushqim me vete?|Jo, nuk do të marrin.
Ku do të hanë drekë?|Në një motel buzë liqenit.
Si do të jetë moti?|Shpresojnë se do të jetë i mirë.
A pret Skënderi me padurim t’i takojë shokët e Petritit?|Po, Skënderi pret me padurim t’i takojë shokët e Petritit.`),
exercise('2. Fill in the blanks with the appropriate form of the pronoun',`Norë, eja me … (unë).|mua
Ti, Riçard shko me … (ai).|atë
Mësuesi do të na japë disa libra … (ne), e jo … (ju).|neve ; juve
Ky nuk është libri im, është libri … (ajo).|i saj
Kjo nuk është shkolla juaj, është shkolla … (ata).|e tyre
…, (ti) të kam shok të mirë, por edhe … (ai) e kam shok të mirë.|ty ; atë
Ti do të marrësh disa libra prej … (unë).|meje
Unë do të marr disa fletore prej … (ti).|teje
Ata mund (peuvent) të marrin disa lapsa prej … (ne).|nesh
Dëshiroj të marr një kartolinë prej … (ju).|jush`),
exercise('3. Put the appropriate pronoun instead of the names given in bold script',`Shtëpia **e Dritës** është e bukur.|e saj
Do t’u jap **Dritës e Norës** dy bileta për teatër.|atyre
Kjo është shkolla ime dhe **e Gencit**.|jonë
Këta janë shokët e mi dhe **të Agronit**.|tanë
Këto janë fletoret e mia dhe **të Zanës**.|tona
Ky është fakulteti im dhe **i Agimit**.|ynë
Ky është vëllai **i Teutës**.|i saj
Kjo është motra **e Skënderit**.|e tij`),
exercise('4. Construct sentences using the verb pëlqej',`Exemple : Unë / muzika klasike → Mua më pëlqen muzika klasike. — Ti / neg. peshkimi|Ty nuk të pëlqen peshkimi.
Ne / filmat e vjetër|Neve na pëlqejnë filmat e vjetër.
Ai / të shkojë në fshat|Atij i pëlqen të shkojë në fshat.
Ato / të punojnë në kopsht|Atyre u pëlqen të punojnë në kopsht.
Ju / të vizitoni shokët|Juve ju pëlqen të vizitoni shokët.
Ato / teatri|Atyre u pëlqen teatri.
Ajo / të lexojë libra|Asaj i pëlqen të lexojë libra.
Unë / neg. të shikoj televizionin|Mua nuk më pëlqen të shikoj televizionin.`),
exercise('5. Translate into Albanian',`Agim a une sœur. Sa sœur est mariée et vit dans un village non loin de la ville. Agim rend souvent visite à sa sœur. En été, il va au village tous les dimanches. Il y reste généralement toute la journée. Sa sœur a trois enfants, deux garçons et une fille. Quand il fait beau, Agim et les enfants vont pêcher. Quand ils ont de la chance, ils attrapent un poisson.|Agimi ka një motër. Motra e tij është e martuar dhe jeton në një fshat jo larg nga qyteti. Agimi shpesh e viziton motrën. Në verë shkon në fshat çdo të diel. Ai zakonisht rri atje gjithë (tërë) ditën. Motra e tij ka tre fëmijë, dy djem dhe një vajzë. Kur moti është i mirë Agimi dhe fëmijët shkojnë në peshkim. Kur kanë fat e zënë një peshk.`)
]
}))
albanianLessons[5].answerPages='276–277'

albanianLessons.push(unit(7,'p. 64–72','NORA U SHKRUAN PRINDËRVE','Nora écrit à ses parents',{
situations:[
situation(`sa bëjnë|combien coûtent-ils ?
vetë|les œufs
të thyerat|les cassés (f. pl.)
m’i thyej|casse-les-moi`,`A|Sa bëjnë vetë?|Combien coûtent les œufs ?
B|Tridhjetë dinarë.|Trente dinars.
A|Po këto të thyerat?|Et ceux-ci, les cassés ?
B|Pesëmbëdhjetë.|Quinze.
A|M’i thyej njëzet, të lutem.|Casse-m’en vingt, s’il te plaît.`),
situation(`duhet të shkoj|je dois aller
mund|pouvoir
mund të shkosh|tu peux aller
taksi, -a|taxi
para (+ Abl.)|devant`,`A|Duhet të shkoj te Petriti, por nuk ka autobus.|Je dois aller chez Petrit, mais il n’y a pas de bus.
B|Mund të shkosh me taksi.|Tu peux y aller en taxi.
A|Ku mund të gjej taksi?|Où puis-je trouver un taxi ?
B|Para hotelit.|Devant l’hôtel.`),
situation(`sepse|parce que
shoh|je vois
përditë|tous les jours`,`A|Pse nuk shkon me shokët e tu?|Pourquoi ne vas-tu pas avec tes amis ?
B|Sepse ata i shoh përditë, kurse ty nuk të shoh përditë. Dua të jem me ty sot.|Parce que je les vois tous les jours, alors que je ne te vois pas tous les jours. Je veux être avec toi aujourd’hui.`),
situation(`ke qenë|tu as été
më parë|auparavant
hera e parë|la première fois
ndonjëherë|quelquefois, déjà
kam qenë|j’ai été
herë|fois`,`A|A ke qenë më parë në Kosovë?|As-tu déjà été au Kosovo ?
B|Jo, kjo është hera e parë. Po ti, a ke qenë ndonjëherë në Angli?|Non, c’est la première fois. Et toi, es-tu déjà allé en Angleterre ?
A|Po, kam qenë dy herë në Angli.|Oui, je suis allé deux fois en Angleterre.`),
situation(`kam punuar|j’ai travaillé
gjatë (+ Abl.)|pendant
vikend|week-end
çka keni bërë|qu’avez-vous fait
kam shkuar|je suis allé
kam pushuar|je me suis reposé
gjithë|tout, entier
pakëz|un peu`,`Genci|Unë kam punuar në kopsht gjatë vikendit. Po ju, çka keni bërë?|J’ai travaillé dans le jardin pendant le week-end. Et vous, qu’avez-vous fait ?
Marku|Unë kam shkuar në kinema me Merin.|Je suis allé au cinéma avec Mary.
Beti|Unë kam shkuar në restorant me Riçardin.|Je suis allée au restaurant avec Richard.
Nora|Unë kam pushuar gjatë gjithë vikendit dhe përsëri jam pakëz e lodhur.|Je me suis reposée tout le week-end et je suis encore un peu fatiguée.`)
],
grammar:[
grammar('Modal Verbs','Duhet et mund s’utilisent comme verbes modaux ; devant un verbe principal, leur forme ne varie pas selon les personnes. Le verbe principal est toujours au subjonctif. Avec duhet, la présence du clitique et de patjetër indique différents degrés d’obligation.',`duhet të shkoj|je devrais aller
më duhet të shkoj|je dois aller
më duhet patjetër (par tous les moyens) të shkoj|il faut absolument que j’y aille
A mund të vijsh nesër tek unë?|Peux-tu venir chez moi demain ?
Po, mund të vij. / Po, mundem.|Oui, je peux. (Sans verbe principal, mund prend les terminaisons personnelles.)`),
grammar('The Perfect Tense','Le parfait correspond généralement au passé composé français. Il se forme avec kam (« avoir ») et le participe pour les verbes actifs, jam (« être ») et le participe pour les verbes non actifs, c’est-à-dire passifs et réfléchis. Le participe de punoj est punuar.',`kam punuar|j’ai travaillé
ke punuar|tu as travaillé
ka punuar|il/elle a travaillé
kemi punuar|nous avons travaillé
keni punuar|vous avez travaillé
kanë punuar|ils/elles ont travaillé`),
grammar('Perfect of a non-active verb — quhem','Exemple : quhem, s’appeler. Ne pas confondre le parfait non actif avec le passif au présent.',`jam quajtur|je me suis appelé
je quajtur|tu t’es appelé
është quajtur|il/elle s’est appelé(e)
jemi quajtur|nous nous sommes appelés
jeni quajtur|vous vous êtes appelés
janë quajtur|ils/elles se sont appelés
Quaj.|J’appelle (quelqu’un d’un nom).
Kam quajtur.|J’ai appelé (quelqu’un d’un nom).
Quhem.|Je m’appelle.
Jam quajtur.|Je me suis appelé.`),
grammar('Perfect and adjective derived from a participle','Le parfait non actif se distingue de jam suivi d’un adjectif dérivé d’un participe. Lodh signifie fatiguer, lodhem se fatiguer.',`Jam i lodhur.|Je suis fatigué.
Jam lodhur.|Je me suis fatigué.`),
{title:'Present, Participle, Imperative',text:'Liste des verbes introduits jusque-là, avec participe et impératif singulier. L’impératif sera traité en détail à l’unité 21.',headers:['Present','Participle','Imperative','Meaning (français)'],rows:pairs(`bisedoj|biseduar|bisedo|discuter
çoj|çuar|ço|emmener, envoyer
dërgoj|dërguar|dërgo|envoyer
dëshiroj|dëshiruar|dëshiro|souhaiter
jetoj|jetuar|jeto|vivre
punoj|punuar|puno|travailler
shkoj|shkuar|shko|aller
shkruaj|shkruar|shkruaj|écrire
dua|dashur|duaj|vouloir
eci|ecur|ec|marcher
fal|falur|fal|donner, pardonner
flas|folur|fol|parler
di|ditur|di|savoir
gjej|gjetur|gjej|trouver
luaj|luajtur|luaj|jouer
lodh|lodhur|lodh|fatiguer quelqu’un
përshëndet|përshëndetur|përshëndet|saluer
pres|pritur|prit|attendre
shes|shitur|shit|vendre
shëtit|shëtitur|shëtit|se promener
zgjedh|zgjedhur|zgjedh|choisir
ul|ulur|ul|asseoir
vij|ardhur|eja|venir
rri|ndenjur|rri|rester
këmbej|këmbyer|këmbe|échanger
thyej|thyer|thyej|casser
bëj|bërë|bëj|faire
blej|blerë|blij|acheter
pi|pirë|pi|boire
zë|zënë|zër|attraper
ha|ngrënë|ha|manger
bie|rënë|bjer|tomber
jap|dhënë|jep|donner
them|thënë|thuaj|dire
shoh|parë|shih|voir
marr|marrë|merr|prendre
jam|qenë|ji|être
kam|pasur|ki|avoir`)}
],
dialogue:{title:'NORA U SHKRUAN PRINDËRVE',frTitle:'Nora écrit à ses parents',lines:pairs(`Nora|Merita, a vjen me mua? Më duhet të blej disa zarfa.|Merita, viens-tu avec moi ? Je dois acheter quelques enveloppes.
Merita|Do të shkruash letra?|Vas-tu écrire des lettres ?
Nora|Po, kam disa shokë e shoqe të cilëve më duhet t’u shkruaj. Por së pari do t’u shkruaj prindërve. Nuk i kam shkruar askujt qysh se kam ardhur. Përtoj të shkruaj letra.|Oui, j’ai quelques amis et amies auxquels je dois écrire. Mais d’abord, j’écrirai à mes parents. Je n’ai écrit à personne depuis que je suis arrivée. J’ai la flemme d’écrire des lettres.
Merita|Edhe unë jam përtace. Shumë rrallë shkruaj letra. Por gëzohem shumë kur marr letra.|Moi aussi, je suis paresseuse. J’écris très rarement des lettres. Mais je suis très contente quand j’en reçois.
Nora|Edhe unë jam e tillë. Përtoj të shkruaj, por më pëlqen të marr letra.|Moi aussi, je suis comme ça. J’ai la flemme d’écrire, mais j’aime recevoir des lettres.
Merita|Unë shpesh nuk di çka të shkruaj.|Souvent, je ne sais pas quoi écrire.
Nora|Edhe mua shpesh më ndodh ashtu. Por tash kam çka t’u tregoj prindërve. Do t’u tregoj se po kaloj shumë mirë në Kosovë. Do t’u tregoj se e kam vizituar Dritën në Prizren; se prindërit e Dritës më kanë pritur mirë. Do t’u tregoj se kemi qenë në peshkim. A kam çka t’u tregoj tjetër?|Cela m’arrive souvent aussi. Mais maintenant, j’ai des choses à raconter à mes parents. Je leur dirai que je passe un très bon séjour au Kosovo, que j’ai rendu visite à Drita à Prizren, que les parents de Drita m’ont bien accueillie. Je leur dirai que nous sommes allés pêcher. Ai-je autre chose à leur raconter ?
Merita|Sigurisht do t’u shkruash për motin. Për ju anglezët moti është shumë me rëndësi.|Tu leur écriras certainement au sujet du temps. Pour vous, les Anglais, la météo est très importante.
Nora|O po, patjetër. Do t’u shkruaj se moti ka qenë i mirë; se kemi pasur ditë të bukura me diell.|Oh oui, absolument. Je leur écrirai qu’il a fait beau et que nous avons eu de belles journées ensoleillées.
Merita|A kanë shkuar prindërit e tu në pushim këtë verë?|Tes parents sont-ils partis en vacances cet été ?
Nora|Jo, ende nuk kanë shkuar. Ndoshta do të shkojnë kur të kthehem unë. Ata zakonisht shkojnë në Spanjë.|Non, ils ne sont pas encore partis. Peut-être partiront-ils quand je rentrerai. D’habitude, ils vont en Espagne.
Merita|Përshëndeti prindërit për mua, të lutem.|Salue tes parents de ma part, s’il te plaît.
Nora|Gjithsesi. Ti i ke takuar prindërit e mi kur ke qenë në Angli.|Certainement. Tu as rencontré mes parents quand tu étais en Angleterre.
Merita|Po. Ke prindër shumë të mirë. A di çka, Norë. Po u dërgoj një kartolinë. A t’u dërgoj një kartolinë me një pamje të qytetit apo një me veshje kombëtare?|Oui. Tu as de très gentils parents. Tu sais quoi, Nora ? Je vais leur envoyer une carte postale. Dois-je leur envoyer une carte avec une vue de la ville ou une carte montrant un costume national ?
Nora|Një me veshje kombëtare do t’u pëlqejë më shumë. Merita, mos të harrojmë të kthejmë në bankë pastaj. Do të këmbej ca para. I kam shpenzuar gati të gjitha.|Une carte avec un costume national leur plaira davantage. Merita, n’oublions pas de passer à la banque ensuite. Je vais changer de l’argent. Je l’ai presque entièrement dépensé.
Merita|Ani, Norë, pasi t’i blejmë zarfat e pullat postale, shkojmë në bankë.|D’accord, Nora, après avoir acheté les enveloppes et les timbres, nous irons à la banque.`),vocabulary:pairs(`zarfa|enveloppes
letra|lettres
të cilëve|auxquels (pl.)
së pari|d’abord
prindërve|aux parents
askujt|à personne / à qui que ce soit
qysh se|depuis que
përtoj|j’ai la flemme
përtace|paresseuse
rrallë|rarement
gëzohem|je me réjouis
marr letra|recevoir des lettres
e tillë|telle, ainsi (f.)
më ndodh|cela m’arrive
ashtu|ainsi
tjetër|autre
se|que
çka tjetër|quoi d’autre
sigurisht|certainement
me rëndësi|important (litt. avec importance)
patjetër|absolument
pushim|vacances
ende|encore
ndoshta|peut-être
përshëndeti|salue-les (impératif)
gjithsesi|bien sûr, certainement
a di çka|tu sais quoi
pamje|vue
veshje kombëtare|costume national
mos të harrojmë|n’oublions pas
këmbej ca para|je change de l’argent
i kam shpenzuar|je les ai dépensés
gati të gjitha|presque tous/toutes
pasi|après
pullat postale|les timbres`)},
exercises:[
exercise('1. Answer the following questions on the dialogue',`Çka i duhet Norës të blejë?|Norës i duhet të blejë disa zarfa.
Kujt do t’i shkruajë Nora?|Do t’u shkruajë disa shokëve e shoqeve.
Kujt do t’i shkruajë së pari?|Së pari do t’u shkruajë prindërve.
A i ka shkruar kujt qysh se ka ardhur në Kosovë?|Jo, nuk i ka shkruar askujt.
Pse nuk shkruan ajo letra shpesh?|Sepse është përtace.
A shkruan Merita letra shpesh?|Jo, Merita nuk shkruan letra shpesh.
A u pëlqen Norës e Meritës të marrin letra?|Po, atyre u pëlqen të marrin letra.
Çka do t’u tregojë Nora prindërve?|Do t’u tregojë se po kalon mirë në Kosovë.
A do t’u shkruajë për motin?|Patjetër.
Si ka qenë moti?|Moti ka qenë i mirë.
Ku shkojnë zakonisht prindërit e Norës në pushim?|Në Spanjë.
A i ka takuar Merita prindërit e Norës?|Po, i ka takuar.
Kur i ka takuar?|Kur ka qenë në Angli.
Çka thotë ajo për prindërit e Norës?|Thotë se Nora ka prindër shumë të mirë.
Çka do t’u dërgojë ajo atyre?|Do t’u dërgojë një kartolinë.
Ku do të shkojnë Nora e Merita pasi t’i blejnë zarfat e pullat postale?|Ato do të shkojnë në bankë.
Pse do të shkojnë atje?|Nora do të këmbejë ca para.`),
exercise('2. Put the following sentences in the second and third person singular',`Exemple : Unë do të punoj në kopsht. → Ti do të punosh në kopsht. Ai/ajo do të punojë në kopsht. — Do të lexoj (lire) një libër.|do të lexosh / do të lexojë
Do të blej një veturë.|do të blesh / do të blejë
Do të ha drekë në restorant.|do të hash / do të hajë
Do t’i shkruaj një letër shoqes.|do t’i shkruash / do t’i shkruajë
Do të këmbej ca para në bankë.|do të këmbesh / do të këmbejë
Do t’i dërgoj vëllait një dhuratë për ditëlindje.|do t’i dërgosh / do t’i dërgojë
Do të zgjedh ca kartolina për shokët.|do të zgjedhësh / do të zgjedhë
Sot do të flas shqip.|do të flasësh / do të flasë
Nesër do të rri në shtëpi.|do të rrish / do të rrijë`),
exercise('3. Supply the Perfect Tense of the verbs in brackets',`(unë) Para disa ditësh (il y a quelques jours) e … (lexoj) një libër.|kam lexuar
Ky libër më … (pëlqej) shumë.|ka pëlqyer
Kur e … (vizitoj) Nora shokun?|ka vizituar
I … (tregoj) shokut se do të vijsh.|kam treguar
Nora e Riçardi … (shkoj) në restorant.|kanë shkuar
Nora … (pushoj) por përsëri është e lodhur.|ka pushuar
Petriti e Genci i … (dërgoj) një letër shokut në shqip.|kanë dërguar
Unë e ti nuk … (marr) letër nga shoku.|kemi marrë
A … (zë) peshq ndonjëherë, Mark?|ke zënë
(unë) E … (gjej) një restorant të mirë. Quhet ‘Tratoria Romantika’.|kam gjetur
(unë) Ende nuk e … (takoj) shoqen e saj.|kam takuar
(ata) Nuk e … (kuptoj) mësimin mirë.|kanë kuptuar
Ai gjithnjë (toujours) … (dëshiroj) të bëhet (devenir) mjek.|ka dëshiruar
Ju e … (shëtit) gjithë Evropën.|keni shëtitur`),
exercise('4. Do as in the example',`Exemple : Do të shkoj në kino / bashkë në teatër → Mos shko në kino. Të shkojmë bashkë në teatër. — Sot do të udhëtoj për Prizren / nesër bashkë|Mos udhëto sot për Prizren. Të udhëtojmë nesër bashkë.
Do të shkoj me autobus / bashkë me taksi|Mos shko me autobus. Të shkojmë bashkë me taksi.
Do të blej cigare / çokolatë|Mos blij cigare. Të blejmë çokolatë.
Do të flas anglisht / shqip|Mos fol anglisht. Të flasim shqip.
Do të zë peshq sot / bashkë të dielën|Mos zër peshq sot. Të zëmë bashkë të dielën.
Do t’i dërgoj Norës një kartolinë nesër / një bashkë sot|Mos i dërgo Norës një kartolinë nesër. T’i dërgojmë një bashkë sot.
Do të mësoj frëngjisht / bashkë turqisht|Mos mëso frëngjisht. Të mësojmë bashkë turqisht.`),
{title:'5. Complete the following situations using the Perfect Tense',rows:[
['(a) Moti … (jam) shumë i keq (mauvais). Ka qenë ftohtë dhe nuk … (shkoj) në kinema unë e Agimi.','Moti ka qenë shumë i keq. Ka qenë ftohtë dhe nuk kemi shkuar në kinema unë e Agimi.'],
['(b) — Je e lodhur, Norë. — Sigurisht. … (punoj) në kopsht dy orë.','— Je e lodhur, Norë.\n— Sigurisht. Kam punuar në kopsht dy orë.'],
['(c) — Je i gëzuar, Genc. — Sigurisht. … (marr) një dhuratë për ditëlindje nga një shoqe angleze.','— Je i gëzuar, Genc.\n— Sigurisht. Kam marrë një dhuratë për ditëlindje nga një shoqe angleze.'],
['(d) — Kur e ke … (blej) këtë veturë? — Para tri vjetësh. — A të ka … (punoj) mirë? — Shumë mirë.','— Kur e ke blerë këtë veturë?\n— Para tri vjetësh.\n— A të ka punuar mirë?\n— Shumë mirë.'],
['(e) — A ke … (ha) drekë? — Jo, nuk kam … (ha) ende. — Pse? — Nuk dëshiroj të ha vetëm.','— A ke ngrënë drekë?\n— Jo, nuk kam ngrënë ende.\n— Pse?\n— Nuk dëshiroj të ha vetëm.']
]}
]
}))
albanianLessons[6].answerPages='277–278'
albanianLessons.push(unit(8,'p. 73–83','ZANA E BËN BLERJEN','Zana fait les courses',{
situations:[
situation(`humbur|perdu
shpallje|annonce
sa vlen|à quoi bon ?
lexoj|lire`,`A|Më ka humbur qeni.|J’ai perdu mon chien.
B|Pse s’e jep një shpallje në gazetë?|Pourquoi ne passes-tu pas une annonce dans le journal ?
A|Sa vlen? Qeni im s’di të lexojë.|À quoi bon ? Mon chien ne sait pas lire.`),
situation(`shpejtësi|vitesse
dritë|lumière
arrij|arriver
tepër herët|trop tôt`,`Mësuesi|A di të më tregosh me ç’shpejtësi udhëton drita?|Sais-tu me dire à quelle vitesse se propage la lumière ?
Nxënësi|Jo, por e di se këtu arrin tepër herët.|Non, mais je sais qu’ici elle arrive trop tôt.`),
situation(`njerëz|gens
duke|en, pendant que
kafe|café
i pari|le premier
tha|dit (passé)
aq … sa|si … que
(i/e) mençur|intelligent
ta dërgoj|l’envoyer
u merr erë|les renifle
kuti|boîte
(i/e) freskët|frais
i dyti|le deuxième
gjithnjë|toujours
cigare|cigarette
më së shumti|le plus
të dy|tous les deux
pyes|demander
i treti|le troisième
dëgjoj|entendre
për ndonjë qen|au sujet d’un chien quelconque
njeri|homme, personne
e mundshme|possible (fém.)
udhëheq|diriger
dyqan|magasin
blerje|courses, achats`,`|Disa njerëz, duke pirë kafe, bisedojnë për qentë e tyre. I pari tha:|Quelques personnes, en buvant du café, discutent de leurs chiens. Le premier dit :
I pari|Qeni im është aq i mençur sa që mund ta dërgoj të më blejë vezë. Ai u merr erë kutive dhe nuk i merr vezët nëse nuk janë të freskëta.|Mon chien est si intelligent que je peux l’envoyer m’acheter des œufs. Il renifle les boîtes et ne prend pas les œufs s’ils ne sont pas frais.
I dyti|Qeni im është aq i mençur sa që gjithnjë shkon të më blejë cigare. Ai e di cilat më pëlqejnë më së shumti.|Mon chien est si intelligent qu’il va toujours m’acheter des cigarettes. Il sait lesquelles je préfère.
Të dy njerëzit|A ke dëgjuar për ndonjë qen që është më i mençur sesa qentë tanë?|As-tu entendu parler d’un chien plus intelligent que les nôtres ?
Njeriu i tretë|Është vetëm një qen më i mençur sesa qentë tuaj. Qeni im.|Il n’existe qu’un seul chien plus intelligent que les vôtres. Le mien.
Dy njerëzit e tjerë|Nuk është e mundshme.|Ce n’est pas possible.
I treti|Qeni im e udhëheq dyqanin ku e bëjnë blerjen qentë tuaj.|Mon chien dirige le magasin où vos chiens font leurs courses.`)
],
grammar:[
{title:'The Simple Past (Past Definite)',text:'Le passé simple (aoriste, e kryera e thjeshtë) emploie les séries de terminaisons suivantes. Pour les verbes dont le radical se termine par une voyelle, on insère souvent la consonne v à la première et à la deuxième personne du singulier. Certains verbes ont une formation irrégulière.',headers:['Personne','Singular','Plural'],rows:pairs(`1re|-a|-am/-ëm/-më
2e|-e|-at/-ët/-të
3e|-i/-u|-an/-ën/-në`)},
{title:'I. Example: punoj',text:'Tous les verbes dont la première personne du singulier au présent finit en -oj se conjuguent ainsi : bisedoj (discuter), çoj (emmener, envoyer), dërgoj (envoyer), dëshiroj (désirer).',headers:['Singular','Plural'],rows:pairs(`punova|punuam
punove|punuat
punoi|punuan`)},
{title:'II. Example: gjej',text:'Autres verbes du même type : mbaj (tenir, garder), di (savoir), luaj (jouer).',headers:['Singular','Plural'],rows:pairs(`gjeta|gjetëm
gjete|gjetët
gjeti|gjetën`)},
{title:'III. Example: blej',text:'Autres verbes du même type : kthej (tourner, retourner), këmbej (échanger), fryj (souffler).',headers:['Singular','Plural'],rows:pairs(`bleva|blemë
bleve|bletë
bleu|blenë`)},
{title:'IV. Example: shkruaj',text:'Paguaj (payer) se conjugue de la même façon.',headers:['Singular','Plural'],rows:pairs(`shkrova|shkruam
shkrove|shkruat
shkroi|shkruan`)},
{title:'V. Example: hyj',text:'Hyj (entrer). Le verbe bëj (faire) se conjugue de la même façon.',headers:['Singular','Plural'],rows:pairs(`hyra|hymë
hyre|hytë
hyri|hynë`)},
{title:'VI. Example: lut',text:'Lut (prier, supplier, demander). Les verbes fal (donner, pardonner) et nis (commencer, envoyer) se conjuguent ainsi.',headers:['Singular','Plural'],rows:pairs(`luta|lutëm
lute|lutët
luti|lutën`)},
{title:'VII. Example: marr',text:'Ces verbes changent de radical, mais suivent les terminaisons précédentes. Exemples : zgjedh — zgjodha (choisir), heq — hoqa (enlever), sjell — solla (apporter), flas — fola (parler), shes — shita (vendre), pres — prita (attendre), zë — zura (attraper), vë — vura (mettre), dua — desha (vouloir, aimer). Note : le manuel imprime morëm à la 3e personne du pluriel, ici corrigé en morën.',headers:['Singular','Plural'],rows:pairs(`mora|morëm
more|morët
mori|morën`)},
{title:'VIII. Example: ha',text:'Pour certains verbes, le changement de radical est plus important, parfois complet. Autres exemples : rri — ndenja (rester), vij — erdha (venir). Les terminaisons restent celles des autres verbes.',headers:['Singular','Plural'],rows:pairs(`hëngra|hëngrëm
hëngre|hëngrët
hëngri|hëngrën`)},
{title:'IX. Example: them',text:'Autres verbes du même type : jap — dhashë (donner), shoh — pashë (voir), lë — lashë (laisser).',headers:['Singular','Plural'],rows:pairs(`thashë|thamë
the|thatë
tha|thanë`)},
{title:'The Simple Past of jam and kam',text:'Être et avoir au passé simple.',headers:['jam (sing.)','jam (pl.)','kam (sing.)','kam (pl.)'],rows:pairs(`qeshë|qemë|pata|patëm
qe|qetë|pate|patët
qe|qenë|pati|patën`)}
],
readingSection:{title:'ZANA NË DYQANIN E PEMËVE DHE PERIMEVE',frTitle:'Zana au magasin de fruits et légumes',lines:pairs(`|Sot Zana do ta bëjë blerjen për herë të parë. Ajo mendon se tash është e madhe dhe di ta bëjë blerjen. Nëna e lejoi ta bëjë blerjen pa qenë e sigurt se do ta bëjë si duhet.|Aujourd’hui, Zana va faire les courses pour la première fois. Elle pense qu’elle est grande maintenant et qu’elle sait faire les courses. Sa mère l’a autorisée à les faire sans être sûre qu’elle s’y prendra correctement.
|Zana mori paratë dhe shportën, veshi pallton, mbathi këpucët dhe shkoi. Dyqani i pemëve dhe perimeve nuk është larg shtëpisë së Zanës. Nëna e Zanës e njeh pemëshitësin. Ai quhet Shpend. Shpendi është një njeri shumë i mirë dhe i sjellshëm. Ai i njeh pothuaj të gjithë blerësit, të cilët e duan dhe e nderojnë shumë. Të gjithë blerësit e quajnë Baca Shpend. Ai gjithnjë shet pemë dhe perime të freskëta. Nga pemët shet mollë, dardhë, rrush, limonë, qershi, portokaj, banane, fiq, kumbulla, pjeshkë e të tjera. Nga perimet shet speca, hudhra, qepë, domate, patate, tranguj, karota, groshë e të tjera. Shpendi ndonjëherë shet edhe bulmete të ndryshme si qumësht, kos, gjalpë, djathë e të tjera.|Zana a pris l’argent et le panier, a mis son manteau et ses chaussures, puis est partie. Le magasin de fruits et légumes n’est pas loin de chez Zana. Sa mère connaît le marchand de fruits et légumes. Il s’appelle Shpend. Shpend est un homme très gentil et poli. Il connaît presque tous ses clients, qui l’aiment et le respectent beaucoup. Tous les clients l’appellent Oncle Shpend. Il vend toujours des fruits et légumes frais. Parmi les fruits, il vend des pommes, poires, raisins, citrons, cerises, oranges, bananes, figues, prunes, pêches et autres. Parmi les légumes, il vend des poivrons, de l’ail, des oignons, des tomates, pommes de terre, concombres, carottes, haricots et autres. Shpend vend aussi parfois différents produits laitiers, comme du lait, du yaourt, du beurre, du fromage, etc.
|Meqë nëna e Zanës e njeh Shpendin, edhe nëse bën Zana ndonjë gabim në blerje, nuk prish punë.|Puisque la mère de Zana connaît Shpend, même si Zana se trompe en faisant ses courses, ce n’est pas grave.`),vocabulary:pairs(`pemë|fruit
perime|légume
për herë të parë|pour la première fois
mendoj|penser
lejoj|permettre, laisser
i/e sigurt|sûr
si duhet|comme il faut
shportë|panier
vesh|mettre (un vêtement)
pallto|manteau
mbath|chausser, enfiler (chaussettes)
këpucë|chaussures
njoh|connaître (quelqu’un)
pemëshitës|marchand de fruits et légumes
njeri|homme, personne
i sjellshëm|poli (masc.)
pothuaj|presque
blerës|acheteur, client
nderoj|respecter
Bacë|« oncle », appellation affectueuse pour un aîné ou un frère
gjithnjë|toujours
shes|vendre
i/e freskët|frais
mollë|pomme
dardhë|poire
rrush|raisin
limonë|citron(s)
qershi|cerise
portokall|orange
banane|banane
fik|figue
kumbull|prune
pjeshkë|pêche
e të tjera|et ainsi de suite
spec|poivron vert
hudhër|ail
qepë|oignon
domate|tomate
trangull|concombre
karotë|carotte
groshë|haricot
bulmet|produit laitier
të ndryshme|différents (fém. pl.)
qumësht|lait
kos|lait fermenté, yaourt
gjalpë|beurre
djathë|fromage
gabim|erreur
nuk prish punë|ce n’est pas grave`)},
dialogue:{title:'ZANA E BËN BLERJEN',frTitle:'Zana fait les courses',lines:pairs(`Petriti|Ku shkoi Zana, nënë?|Où est allée Zana, maman ?
Nëna|Shkoi në dyqanin e Bacës Shpend.|Elle est allée au magasin d’Oncle Shpend.
Petriti|Çka i the të blejë?|Qu’est-ce que tu lui as dit d’acheter ?
Nëna|I thashë të na blejë ca pemë e perime.|Je lui ai dit de nous acheter quelques fruits et légumes.
Petriti|Nuk besoj se Zana di ta bëjë blerjen.|Je ne crois pas que Zana sache faire les courses.
Nëna|As unë, por nuk prish punë edhe nëse gabon. Shpendi na njeh.|Moi non plus, mais ce n’est pas grave même si elle se trompe. Shpend nous connaît.
Petriti|Ja po vjen Zana me shportën plot. Eja, Zanë, e na trego si e bëre blerjen?|Voilà Zana qui arrive avec le panier plein. Viens, Zana, et raconte-nous comment tu as fait les courses.
Zana|Prit… Sapo hyra në dyqan, i thashë Bacës Shpend, «Puna mbarë, Baca Shpend!». Ai më tha, «Mbarë paç, çupa ime. Urdhëro, ç’dëshiron të blesh?». Pastaj unë i kërkova një kilogram rrush, gjysmë kilogrami qepë, dy kilogramë mollë… krejt çka më porositi nëna. Ja, këtu i kam të gjitha në shportë.|Attends… Dès que je suis entrée dans le magasin, j’ai dit à Oncle Shpend : « Bon travail, Oncle Shpend ! » Il m’a dit : « Que tout aille bien pour toi, ma petite. Je t’en prie, que veux-tu acheter ? » Ensuite, je lui ai demandé un kilo de raisin, un demi-kilo d’oignons, deux kilos de pommes… tout ce que maman m’avait demandé. Voilà, j’ai tout ici dans le panier.
Petriti|Sa kushtuan të gjitha këto, Zanë?|Combien tout cela a-t-il coûté, Zana ?
Zana|Nuk di. Baca Shpend nuk më tregoi.|Je ne sais pas. Oncle Shpend ne me l’a pas dit.
Petriti|Pse nuk e pyete kur ia dhe të hollat, Zanë?|Pourquoi ne lui as-tu pas demandé quand tu lui as donné l’argent, Zana ?
Zana|Uh, paskam harruar t’ia jap të hollat. Më fal nënë…|Oh, j’ai oublié de lui donner l’argent ! Pardonne-moi, maman…
Nëna|S’ka gjë, bija ime. Ia jap unë më vonë. Por, mos harro, kur të blesh diçka, duhet edhe të paguash.|Ce n’est rien, ma fille. Je le lui donnerai plus tard. Mais n’oublie pas, quand tu achètes quelque chose, tu dois aussi payer.`),vocabulary:pairs(`besoj|croire
as unë|moi non plus
gaboj|se tromper
plot|plein
prit!|attends !
sapo|dès que
hyj (në)|entrer (dans)
puna mbarë!|bon travail ! Que votre travail aille bien !
mbarë paç|que tout aille bien pour toi (réponse à la formule précédente)
çupë|petite fille (terme affectueux)
urdhëro|je t’en prie, que puis-je faire pour toi ?
kërkoj|demander, réclamer
kilogram|kilogramme
krejt|entièrement, tout
porosit|commander
kushtoj|coûter
të holla|argent (seulement au pluriel)
paskam|j’ai (forme exprimant la surprise)
s’ka gjë|ce n’est rien, ce n’est pas grave
gjë|chose
më vonë|plus tard
diçka|quelque chose
paguaj|payer`),extra:[{title:'Notice',text:'Les expressions de poids sont suivies du nominatif.',rows:[['një kilogram rrush','un kilo de raisin']]}]},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Çka do të bëjë Zana sot?|Sot Zana do ta bëjë blerjen.
Çka mendon ajo?|Mendon se tash është e madhe dhe di ta bëjë blerjen.
Si e lejon nëna ta bëjë blerjen?|E lejon pa qenë e sigurt se do ta bëjë si duhet.
Çka mori Zana?|Zana e mori shportën.
Çka veshi ajo?|Ajo veshi pallton.
Çka mbathi ajo?|Ajo mbathi këpucët.
Ku është dyqani i pemëve dhe perimeve?|Është afër shtëpisë së Zanës.
A e njeh nëna e Zanës pemëshitësin?|Po, e njeh.
Si quhet pemëshitësi?|Pemëshitësi quhet Shpend.
Si e quajnë blerësit atë?|Atë blerësit e quajnë Baca Shpend.
Çfarë është ai? (Comment est-il ?)|Ai është njeri i mirë dhe i sjellshëm.
A e nderojnë blerësit atë?|Po, e nderojnë.
Çka shet Shpendi nga pemët?|Nga pemët shet: mollë, dardhë, rrush, limonë, qershi, portokaj, banane, fiq, kumbulla, pjeshkë e të tjera.
Po nga perimet?|Nga perimet shet: speca, hudhra, qepë, domate, patate, tranguj, karota, groshë e të tjera.
Çka shet tjetër ndonjëherë?|Ndonjëherë shet edhe bulmete të ndryshme.`),
exercise('2. Fill in the blanks',`(a) Sot Zana … blerjen për … të parë. Ajo … se di … blerjen. Nëna e … ta bëjë blerjen pa … e sigurt se do ta bëjë si … .|Sot Zana do ta bëjë blerjen për herë të parë. Ajo mendon se di ta bëjë blerjen. Nëna e lejoi ta bëjë blerjen pa qenë e sigurt se do ta bëjë si duhet.
(b) Zana … shportën, … pallton, … këpucët dhe … .|Zana mori shportën, veshi pallton, mbathi këpucët dhe shkoi.
(c) Dyqani … dhe … nuk është larg … së … . Nëna e Zanës … pemëshitësin. Ai … Shpend. Shpendi është … shumë i mirë dhe … . Ai … pothuaj të gjithë … . Ai shet … dhe perime … . Ndonjëherë shet edhe … të ndryshme.|Dyqani i pemëve dhe perimeve nuk është larg shtëpisë së Zanës. Nëna e Zanës e njeh pemëshitësin. Ai quhet Shpend. Shpendi është njeri shumë i mirë dhe i sjellshëm. Ai i njeh pothuaj të gjithë blerësit. Ai shet pemë dhe perime të freskëta. Ndonjëherë shet edhe bulmete të ndryshme.
(d) Sapo hyri në dyqan, Zana i tha pemëshitësit: «…». Pemëshitësësi i tha Zanës: «…».|Sapo hyri në dyqan, Zana i tha pemëshitësit: «Puna mbarë, Baca Shpend». Pemëshitësësi i tha Zanës: «Mbarë paç, çupa ime. Ç’dëshiron të blesh?»
(e) Zana i … shitësit një … rrush, … kilogrami qepë dhe dy … mollë.|Zana i kërkoi shitësit një kilogram rrush, gjysmë kilogrami qepë dhe dy kilogramë mollë.
(f) Zana … t’ia japë të hollat shitësit. Nëna e Zanës … më vonë.|Zana harroi t’ia japë të hollat shitësit. Nëna e Zanës ia jep më vonë.`),
{title:'3. Change the person in the following sentences as in the example',example:'Punova në kopsht. (Ai) → Punoi në kopsht.',rows:pairs(`Bleva një libër. (Ti)|Bleve një libër.
E takova Petritin. (Ne)|E takuam Petritin.
Shkova në kinema. (Ata)|Shkuan në kinema.
Më tha ta takoj këtu. (Ata)|Më thanë ta takoj këtu.
Erdha vonë. (Ju)|Erdhët vonë.
Fola me Petritin. (Ne)|Folëm me Petritin.
Hyra në dhomë. (Ata)|Hynë në dhomë.
Lexova një libër. (Ai)|Lexoi një libër.
I shkrova shokut një letër. (Ai)|I shkroi shokut një letër.
Mora një letër nga prindërit. (Ne)|Morëm një letër nga prindërit.`)},
{title:'4. Put the verb in the Simple Past as in the example',example:'Çdo ditë shkoj në punë në orën nëntë. (Sot … në dhjetë) → Sot shkova në orën dhjetë.',rows:[
['Çdo ditë e lexoj gazetën. (Sot …, forme négative)','Sot nuk e lexova gazetën.'],
['Çdo javë i vizitoj prindërit. (Këtë javë …, forme négative)','Këtë javë nuk i vizitova prindërit.'],
['Zakonisht ha drekë në shtëpi. (Sot … në restorant)','Sot hëngra drekë në restorant.'],
['Çdo të diel shkojnë në peshkim. (Këtë të diel …, forme négative)','Këtë të diel nuk shkuan në peshkim.\nLe corrigé du livre imprime « nuk shkova » (1re personne) ; ici la forme est adaptée au sujet pluriel shkojnë.'],
['Petriti zë shumë peshq. (Këtë të diel …, forme négative)','Këtë të diel Petriti nuk zuri shumë peshq.'],
['Zakonisht nëna e bën blerjen. (Sot … Zana)','Sot Zana e bëri blerjen.'],
['Çdo mbrëmje jam në shtëpi. (Dje — hier — …, forme négative)','Dje nuk qeshë në shtëpi.'],
['Çdo ditë kam shumë punë. (Sot …, forme négative)','Sot nuk pata shumë punë.'],
['Çdo ditë shkoj në punë me veturë. (Sot … me autobus)','Sot shkova në punë me autobus.'],
['Çdo ditë vij në shkollë në orën dhjetë. (Sot … në orën njëmbëdhjetë)','Sot erdha në shkollë në orën njëmbëdhjetë.']
]}
]
}))
albanianLessons[7].answerPages='278–280'
albanianLessons.push(unit(9,'p. 83–90','NË PIKNIK','Au pique-nique',{
reading:true,
situations:[
situation(`konstruktoj|construire, fabriquer
kompjuter|ordinateur
sillet|se comporte
si ashtu|comment ça ?
sa herë|chaque fois que
fajësoj|accuser, rejeter la faute sur`,`A|E kam konstruktuar një kompjuter që sillet pothuaj si njeri.|J’ai construit un ordinateur qui se comporte presque comme un être humain.
B|Si ashtu?|Comment ça ?
A|Sa herë bën ndonjë gabim, e fajëson kompjuterin tjetër.|Chaque fois qu’il fait une erreur, il accuse l’autre ordinateur.`),
situation(`heq|enlever, retirer
gjips|plâtre
duart|les mains
kurrë|jamais`,`A|Shok mjek, kur të ma hiqni gjipsin nga duart, a do të mund të luaj në piano?|Camarade docteur, quand vous m’aurez enlevé le plâtre des mains, pourrai-je jouer du piano ?
B|Sigurisht.|Bien sûr.
A|Shumë mirë. Më parë kurrë s’kam mundur të luaj në piano.|Très bien. Avant, je n’ai jamais su jouer du piano.`),
{vocabulary:[],lines:pairs(`Babai|Çka ke mësuar sot, Luli?|Qu’as-tu appris aujourd’hui, Luli ?
Luli|Sot mësova të shkruaj.|Aujourd’hui, j’ai appris à écrire.
Babai|O, shumë mirë. Çka shkrove?|Oh, très bien. Qu’as-tu écrit ?
Luli|Nuk di. Ende nuk kam mësuar të lexoj.|Je ne sais pas. Je n’ai pas encore appris à lire.`)},
situation(`kanal|chaîne
televizor|téléviseur`,`A|Ku është Kanali Anglez?|Où est la chaîne anglaise ?
B|Nuk di, nuk na e zë televizori.|Je ne sais pas, notre téléviseur ne la capte pas.`),
situation(`duke + participe|indique une action en cours
mbrapsht|à l’envers
po si jo|bien sûr
lehtë|facile`,`A|A e di se je duke e lexuar gazetën mbrapsht?|Sais-tu que tu lis le journal à l’envers ?
B|E di, po si jo. Mos po mendon se është lehtë.|Je le sais, bien sûr. Ne va pas croire que c’est facile.`)
],
grammar:[
{title:'The Simple Past of Non-active Verbs',text:'Comparaison du passé simple de laj (laver, actif) et lahem (se laver, être lavé, non actif). Les terminaisons sont identiques, sauf à la troisième personne du singulier de la forme non active, qui n’a pas de terminaison. Toutes les formes non actives sont précédées du clitique u. U lava veut dire « je me suis lavé » ou « j’ai été lavé ».',headers:['laj (sing.)','laj (pl.)','lahem (sing.)','lahem (pl.)'],rows:pairs(`lava|lamë|u lava|u lamë
lave|latë|u lave|u latë
lau|lanë|u la|u lanë`)},
{title:'The third person singular — active and non-active',text:'La connaissance du participe aide à deviner la forme du passé simple.',headers:['Active','Non-active','Français'],rows:pairs(`punoi|u punua|a travaillé / a été travaillé
gjeti|u gjet|a trouvé / a été trouvé
bleu|u ble|a acheté / a été acheté
shkroi|u shkrua|a écrit / a été écrit
foli|u fol|a parlé / a été parlé
mori|u mor|a pris / a été pris
zgjodhi|u zgjodh|a choisi / a été choisi`)},
{title:'The Plural of Nouns',text:'Voici quelques terminaisons caractéristiques du pluriel. Certains noms masculins au singulier deviennent féminins au pluriel avec -e, comme kujtim. La terminaison -a s’utilise avec les noms féminins et masculins, sans forcément changer le genre du nom. Les autres terminaisons données avant -a sont masculines.',headers:['Ending','Singular','Plural','Français'],rows:pairs(`-ë|fshatar|fshatarë|villageois
-nj|bari|barinj|berger
-enj|lumë|lumenj|rivière
-inj|shkop|shkopinj|bâton
-llarë|baba|baballarë|père
-rë|bri|brirë|corne
-ër|prind|prindër|parent
-a|vajzë|vajza|fille
-e|kujtim|kujtime|souvenir
-ra|gjë|gjëra|chose
—|shtëpi|shtëpi|maison`)},
{title:'Changes in the stem',text:'Certains noms forment leur pluriel en modifiant le radical. Ils constituent parfois de petits groupes qui facilitent la mémorisation.',headers:['Singular','Plural','Français'],rows:pairs(`fik|fiq|figue
mik|miq|ami
armik|armiq|ennemi
zog|zogj|oiseau
portokall|portokaj|orange
shekull|shekuj|siècle
buall|buaj|buffle
bir|bij|fils
lepur|lepuj|lièvre, lapin`)},
{title:'Changes in the stem and plural ending',text:'D’autres noms combinent modification du radical et terminaison du pluriel.',headers:['Singular','Plural','Français'],rows:pairs(`rrezik|rreziqe|danger
lëng|lëngje|jus
breg|brigje|colline`)},
{title:'Irregular plurals',text:'Le pluriel sera désormais indiqué avec chaque nouveau nom dans le vocabulaire du manuel. Le mieux est de l’apprendre en même temps que le singulier.',headers:['Singular','Plural','Français'],rows:pairs(`dorë|duar|main
derë|dyer|porte
grua|gra|femme
djalë|djem|garçon
dash|desh|bélier
thes|thasë|sac
kalë|kuaj|cheval
ka|qe|bœuf
rreth|rrathë|cercle`)}
],
dialogue:{title:'NË PIKNIK',frTitle:'Au pique-nique',lines:pairs(`|Dje, të rinjtë dhe të rejat nga Anglia, bashkë me disa shokë e shoqe nga Prishtina, e kaluan një ditë në piknik. Herët në mëngjes u takuan para hotelit.|Hier, les jeunes gens et les jeunes filles venus d’Angleterre ont passé une journée en pique-nique avec quelques amis et amies de Pristina. Tôt le matin, ils se sont retrouvés devant l’hôtel.
|Në orën tetë u nisën për në Deçan. Deçani është një qytezë rreth pesëmbëdhjetë kilometra larg Pejës. Aty gjendet një manastir i vjetër të cilin e vizituan studentët sapo arritën atje. Manastiri ndodhet në një grykë të bukur malesh. Nëpër grykë gjarpëron një lumë i vogël me ujë të pastër si loti.|À huit heures, ils sont partis pour Deçan. Deçan est une petite ville à environ quinze kilomètres de Peja. Il s’y trouve un ancien monastère que les étudiants ont visité dès leur arrivée. Le monastère est situé dans de magnifiques gorges montagneuses. Une petite rivière serpente dans les gorges, dont l’eau est limpide comme une larme.
|Pak më lart nga manastiri, midis pishave të larta, është një motel. Aty studentët hëngrën drekë pasi që e vizituan manastirin. Pas drekës ata shëtitën nëpër malin me drunj të lartë dhe buzë lumit. Pas një shëtitjeje bukur të gjatë shumica u ndien të lodhur, veçanërisht Nora. Pastaj të gjithë zbritën buzë lumit, gjetën një vend të përshtatshëm dhe u ulën për të pushuar. Pushuan aty disa orë duke dëgjuar muzikë, duke biseduar, duke treguar shaka. Me vete patën lëngje pemësh dhe pije të tjera. Disa prej tyre patën aparate fotografike dhe bënë shumë fotografi të bukura. Moti qe i bukur, me diell. Të gjithë u kënaqën.|Un peu plus haut que le monastère, au milieu de grands pins, se trouve un motel. Les étudiants y ont déjeuné après avoir visité le monastère. Après le déjeuner, ils se sont promenés dans la forêt aux grands arbres et au bord de la rivière. Après une assez longue promenade, la plupart se sont sentis fatigués, particulièrement Nora. Puis ils sont tous descendus au bord de la rivière, ont trouvé un endroit approprié et se sont assis pour se reposer. Ils s’y sont reposés quelques heures en écoutant de la musique, en discutant et en racontant des blagues. Ils avaient emporté du jus de fruits et d’autres boissons. Certains avaient des appareils photo et ont pris beaucoup de belles photographies. Il faisait beau et ensoleillé. Tous ont passé un bon moment.
|Rreth orës pesë pasdite u nisën për në Prishtinë. Në Prishtinë arritën rreth orës shtatë.|Vers cinq heures de l’après-midi, ils sont repartis pour Pristina. Ils y sont arrivés vers sept heures.`),
vocabulary:pairs(`piknik, -ë|pique-nique
të rinjtë|les jeunes (masc. pl.)
të rejat|les jeunes (fém. pl.)
kaloj|passer (du temps)
nis|commencer, partir
për në|vers, pour
qytezë, -a|petite ville
rreth|environ, autour
kilometër, -ra|kilomètre
aty|là
gjendem|se trouver
ndodhem|se trouver
grykë, -a|gorge
mal, -e|forêt (fém. au pluriel), montagne
nëpër|à travers, dans
gjarpëroj|serpenter
lumë, -enj|rivière
ujë, -ra|eau
i/e pastër|propre, limpide
lot, -|larme
pak më lart|un peu plus haut
midis|au milieu de
pishë, -a|pin
lartë|haut, élevé
pas|après
dru, druri, drunj|arbre
buzë lumit|au bord de la rivière
shëtitje, -|promenade
gjatë|long
shumica|la plupart
ndihem|se sentir
veçanërisht|particulièrement
zbres|descendre
i përshtatshëm|approprié (masc.)
e përshtatshme|appropriée (fém.)
duke dëgjuar|en écoutant
duke treguar|en racontant
shaka, -ja, -|blague
lëng pemësh|jus de fruits
pije, -|boisson
aparate fotografike|appareils photo
me diell|ensoleillé
kënaqem|s’amuser, passer un bon moment
pasdite|après-midi`)},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Çka bënë dje të rinjtë dhe të rejat nga Anglia?|Shkuan në piknik.
Me kë shkuan në piknik?|Me disa shokë e shoqe nga Prishtina.
Ku shkuan në piknik?|Në Deçan.
Ku është Deçani?|Deçani është pesëmbëdhjetë kilometra larg Pejës.
Çka ka në Deçan?|Aty gjendet një manastir i vjetër.
Çka bënë studentët pasi që e vizituan manastirin?|Hëngrën drekë në një motel.
Po pasi që hëngrën drekë?|Shëtitën nëpër malin me drunj të lartë dhe buzë lumit.
A u ndien të lodhur pas shëtisë?|Po, shumica u ndien të lodhur.
Kush qe veçanërisht e lodhur?|Veçanërisht qe e lodhur Nora.
Ku shkuan pastaj?|Shkuan buzë lumit dhe u ulën për të pushuar.
Çka bënë aty?|Dëgjuan muzikë, biseduan, treguan shaka.
Kur u nisën për në Prishtinë?|Rreth orës pesë pasdite.
Kur arritën në Prishtinë?|Në Prishtinë arritën rreth orës shtatë.`),
{title:'2. Put the object noun in the plural',example:'E dua shokun. → I dua shokët.',rows:pairs(`E pashë një student.|I pashë ca studentë.
E takova shoqen.|I takova shoqet.
Bleva një libër.|Bleva ca libra.
Mora një letër.|Mora ca letra.
Hëngra një mollë.|Hëngra ca mollë.
Bleva një gazetë.|Bleva ca gazeta.
Vizitova një fshat.|Vizitova ca fshatra.
E kuptova mësimin (leçon).|I kuptova mësimet.
Bisedova me një djalë.|Bisedova me ca djem.`)},
{title:'3. Change the following sentences using the dative case instead of the accusative',example:'Po flas me shokun. → Po i flas shokut.',rows:pairs(`Po flas me Norën.|Po i flas Norës.
Po flas me ty.|Po të flas ty.
Po flas me disa shokë.|Po u flas disa shokëve.
Po flas me ty e me Denisin.|Po të flas ty e Denisit.
Po flas me motrat.|Po u flas motrave.
Po flas me vëllanë.|Po i flas vëllait.
Po flas me nënën.|Po i flas nënës.
Po flas me Merin shqip.|Po i flas Merit shqip.
Drita po flet me Norën anglisht.|Drita po i flet Norës anglisht.
Nora po flet me Dritën shqip.|Nora po i flet Dritës shqip.`)},
{title:'4. Put the noun in brackets in the right case',example:'Pushojmë buzë (lumë). → Pushojmë buzë lumit.',rows:pairs(`Po shkojmë te (Petrit).|Po shkojmë te Petriti.
Erdha nga (Prizren).|Erdha nga Prizreni.
Nora është nga (Londër).|Nora është nga Londra.
Ky libër është (Zanë).|Ky libër është i Zanës.
Ia dhashë gazetën (Riçard).|Ia dhashë gazetën Riçardit.
U nisën për në (Deçan).|U nisën për në Deçan.
E mora librin prej një (shok).|E mora librin prej një shoku.
U shkrova një letër (prindër).|U shkrova një letër prindërve.
I telefonova (motër).|I telefonova motrës.
E mora një kartolinë prej një (studente).|E mora një kartolinë prej një studenteje.`)},
{title:'5. Make sentences following the pattern in the example',example:'Bardhi — kafe, çaj → Bardhi e do kafenë, por më shumë i pëlqen çaji.',rows:pairs(`Ata — skijim (ski), not (natation)|Ata e duan skijimin, por më shumë u pëlqen noti.
Unë — futboll, basketboll|Unë e dua futbollin, por më shumë më pëlqen basketbolli.
Beti — qytet, fshat|Beti e do qytetin, por më shumë i pëlqen fshati.
Ai — shi (pluie), dëborë (neige)|Ai e do shiun, por më shumë i pëlqen dëbora.
Marku — film, teatër|Marku e do filmin, por më shumë i pëlqen teatri.
Riçardi — punë, pushim|Riçardi e do punën, por më shumë i pëlqen pushimi.
Petriti — televizion, radio|Petriti e do televizionin, por më shumë i pëlqen radioja.
Meri — Londër, Oksford|Meri e do Londrën, por më shumë i pëlqen Oksfordi.
Ti — pemë (pl.), perime|Ti i do pemët, por më shumë të pëlqejnë perimet.
Ajo — mollë (pl.), portokaj|Ajo i do mollët, por më shumë i pëlqejnë portokajt.`)}
]
}))
albanianLessons[8].answerPages='280–281'
albanianLessons.push(unit(10,'p. 90–98','NËNA E BRENGOSUR','La mère inquiète',{
reading:true,situationHeading:'I/ SITUATIONS AND PROVERBS',
situations:[
situation(`koprrac, -ë|avare (homme)
nga një gotë|un verre chacun
tavolinë|table
pranë|à côté de
sharmante|charmante (fém.)
liker|liqueur
thërras|inviter, appeler
edhe pak|encore un peu
mu|juste, précisément
kam ndërmend|avoir l’intention de`,`|Dy koprracë po e pinin nga një gotë në një kafene. Në tavolinën pranë tyre dy shoqe sharmante po pinin kafe e liker.|Deux avares buvaient chacun un verre dans un café. À la table voisine, deux charmantes amies buvaient du café et de la liqueur.
Njëri|A t’i thërrasim në tavolinën tonë?|Les invitons-nous à notre table ?
Tjetri|Më mirë të presim edhe pak. Mu tash e kanë ndërmend të paguajnë.|Mieux vaut attendre encore un peu. Justement, elles s’apprêtent à payer.`),
situation(`përgjigjem|répondre
thirrje|appel
ishte|était
bukuroshe, -|belle femme, beauté
përtej|de l’autre côté
desha|je voulus (le manuel indique « imparfait » ; il s’agit du passé simple)
gjithçka|tout
fik|éteindre`,`|Derisa burri po shikonte në dritare, gruaja iu përgjigj thirrjes në telefon.|Pendant que son mari regardait par la fenêtre, la femme répondit au téléphone.
Burri|Kush ishte?|Qui était-ce ?
Gruaja|Bukuroshja e shtëpisë përtej rrugës.|La belle femme de la maison de l’autre côté de la rue.
Burri|Ç’deshi në këtë kohë?|Que voulait-elle à cette heure-ci ?
Gruaja|Pyeti a shikove gjithçka dhe a mund ta fikë dritën tash.|Elle a demandé si tu avais tout vu et si elle pouvait maintenant éteindre la lumière.`),
{label:'Proverb',vocabulary:pairs(`hap|ouvrir
pus, -e|puits (fém. au pluriel)
(i) ri|nouveau
pështyj|cracher
i vjetri|l’ancien (masc.)`),lines:pairs(`|Nëse hap pus të ri, mos pështyj në të vjetrin.|Si tu creuses un nouveau puits, ne crache pas dans l’ancien.`)}
],
grammar:[
{title:'The Imperfect',text:'L’imparfait correspond aux actions habituelles ou en cours dans le passé. Voici ses terminaisons caractéristiques.',headers:['Singular','Plural'],rows:pairs(`-ja|-nim
-je|-nit
-te/-nte/-ste|-nin`)},
{title:'Example: punoj',text:'Exemple avec punoj (travailler).',headers:['Singular','Plural'],rows:pairs(`punoja|punonim
punoje|punonit
punonte|punonin`)},
{title:'The Imperfect of jam, kam and them',text:'Seul l’imparfait de jam, kam et them diffère un peu de celui des autres verbes.',headers:['jam (sing.)','jam (pl.)','kam (sing.)','kam (pl.)','them (sing.)','them (pl.)'],rows:pairs(`isha|ishim|kisha|kishim|thosha|thoshim
ishe|ishit|kishe|kishit|thoshe|thoshit
ishte|ishin|kishte|kishin|thoshte|thoshin`)},
{title:'Changes in the stem',text:'Pour les verbes dont la deuxième personne du pluriel du présent change de radical, ce changement se maintient à toutes les personnes de l’imparfait.',headers:['Verb','Present (2nd pl.)','Imperfect (1st sing.)','Français'],rows:pairs(`heq|hiqni|hiqja|enlever, retirer
blej|blini|blija|acheter
pjek|piqni|piqja|cuire
vras|vritni|vritja|tuer
zë|zini|zija|attraper
bie|bini|bija|apporter, tomber
dua|doni|doja|vouloir
djeg|digjni|digjja|brûler`)},
{title:'The Imperfect of non-active verbs',text:'Voici les terminaisons de l’imparfait des verbes non actifs.',headers:['Singular','Plural'],rows:pairs(`-(h)esha|-(h)eshim
-(h)eshe|-(h)eshit
-(h)ej|-(h)eshin`)},
{title:'Active and non-active forms of laj',text:'Comparaison du verbe laj (laver) et lahem (se laver / être lavé).',headers:['Active (sing.)','Active (pl.)','Non-active (sing.)','Non-active (pl.)'],rows:pairs(`laja|lanim|lahesha|laheshim
laje|lanit|laheshe|laheshit
lante|lanin|lahej|laheshin`)},
grammar('Uses of the Imperfect','L’imparfait décrit une action qui se déroule dans le passé, sans préciser son début ou sa fin. Avec la particule po, il exprime une action en cours à un moment donné. Il exprime aussi une habitude passée et s’utilise au discours indirect en concordance avec le temps du verbe principal.',`po punoja|je travaillais
po lahesha|je me lavais / j’étais lavé
Atëherë shkoja shpesh në teatër.|À cette époque, j’allais souvent au théâtre.
Atëherë lahesha shpesh në lumë.|À cette époque, je me baignais souvent dans la rivière.
Nora tha se nuk donte të shkonte në peshkim.|Nora a dit qu’elle ne voulait pas aller à la pêche.
Nora tha se donte të lahej.|Nora a dit qu’elle voulait se laver.`),
{title:'The Imperfect Subjunctive',text:'Le subjonctif imparfait se forme en ajoutant të devant les formes de l’imparfait.',headers:['punoj (sing.)','punoj (pl.)','nisem (sing.)','nisem (pl.)'],rows:pairs(`të punoja|të punonim|të nisesha|të niseshim
të punoje|të punonit|të niseshe|të niseshit
të punonte|të punonin|të nisej|të niseshin`)},
grammar('Uses of the Imperfect Subjunctive','Le subjonctif imparfait est souvent employé en concordance avec le passé simple ou l’imparfait du verbe principal.',`Filloi të punonte në kopsht.|Il/elle commença à travailler dans le jardin.
Filloi të zhdukej në errësirë.|Il/elle commença à disparaître dans l’obscurité.`)
],
dialogue:{title:'NËNA E BRENGOSUR',frTitle:'La mère inquiète',lines:pairs(`|Një mbrëmje, Vjollca u brengos shumë për birin e saj, Shkumbinin. Shkumbini rrallëherë del në mbrëmje. Pothuaj kurrë nuk shkon në kafene me shokë. Nuk pi alkohol, nuk pi cigare, është i përpiktë në çdo punë.|Un soir, Vjollca s’inquiéta beaucoup pour son fils, Shkumbin. Shkumbin sort rarement le soir. Il ne va presque jamais au café avec ses amis. Il ne boit pas d’alcool, ne fume pas et est toujours ponctuel.
|Vjollca kishte arsye të brengosej. Kur u bë bukur vonë, ajo filloi t’u telefononte shokëve të Shkumbinit. Të gjithë shokët e Shkumbinit i thanë se nuk dinin gjë për të. «Diçka nuk është në rregull», mendoi ajo. «Do ta qortoj kur të vijë në shtëpi», tha me vete.|Vjollca avait de bonnes raisons de s’inquiéter. Lorsqu’il se fit assez tard, elle commença à téléphoner aux amis de Shkumbin. Tous lui dirent qu’ils ne savaient rien à son sujet. « Quelque chose ne va pas », pensa-t-elle. « Je vais le gronder lorsqu’il rentrera à la maison », se dit-elle.
|Ora ishte gati dymbëdhjetë kur cingëroi zilja e derës. Vjollca e hapi derën. Ishte Shkumbini. Në fytyrë i vërehej një ndjenjë faji. Kundërmonte alkohol.|Il était presque minuit lorsque la sonnette de la porte retentit. Vjollca ouvrit la porte. C’était Shkumbin. On lisait un sentiment de culpabilité sur son visage. Il sentait l’alcool.
|«Mos je i dehur, Shkumbin?» e pyeti Vjollca.|« Tu ne serais pas ivre, Shkumbin ? », demanda Vjollca.
|«Jo, nuk jam i dehur fare», u përgjigj ai.|« Non, je ne suis pas du tout ivre », répondit-il.
|«Po të vjen era alkohol», i tha e ëma.|« Mais tu sens l’alcool », lui dit sa mère.
|«E piva vetëm një gotë me një shok», shtoi Shkumbini.|« J’ai seulement bu un verre avec un ami », ajouta Shkumbin.
|«Me cilin shok ishe? U telefonova të gjithë shokëve të tu. Ulu dhe më trego ku ke qenë», i tha ajo.|« Avec quel ami étais-tu ? J’ai téléphoné à tous tes amis. Assieds-toi et raconte-moi où tu étais », lui dit-elle.
|«Në të vërtetë isha me një shoqe», tha Shkumbini turpshëm.|« En réalité, j’étais avec une amie », dit timidement Shkumbin.
|«S’ka asgjë të keqe në këtë, biri i nënës, por ti kurrë nuk shkon në kafene.»|« Il n’y a rien de mal à cela, mon fils, mais tu ne vas jamais au café. »
|«E di, nënë, është dashur të të lajmëroj se do të vonohem», tha Shkumbini pa pritur ta mbarojë fjalën e ëma.|« Je sais, maman, j’aurais dû te prévenir que j’allais rentrer tard », dit Shkumbin sans attendre que sa mère termine sa phrase.
|«A s’do të më tregosh cila është ajo shoqe?» e pyeti e ëma.|« Ne vas-tu pas me dire qui est cette amie ? », lui demanda sa mère.
|«Do të të tregoj, nënë, por jo tash. Ende është herët. Çdo gjë me kohë», tha Shkumbini.|« Je te le dirai, maman, mais pas maintenant. C’est encore trop tôt. Chaque chose en son temps », dit Shkumbin.
|«Ani, biri im. Ti e di më së miri. Kur ta merr mendja se është koha, mund ta sjellësh në drekë. Do t’ju bëj një drekë të mirë», i tha e ëma.|« D’accord, mon fils. Tu sais mieux que moi. Quand tu penseras que le moment est venu, tu pourras l’amener déjeuner. Je vous préparerai un bon déjeuner », lui dit sa mère.
|«Falemnderit, nënë», i tha Shkumbini nënës së tij të zhbrengosur.|« Merci, maman », dit Shkumbin à sa mère rassurée.`),
vocabulary:pairs(`i/e brengosur|inquiet
brengosem|s’inquiéter
bir, bij|fils
rrallëherë|rarement
dal|sortir
alkohol|alcool
pi cigare|fumer
i/e përpiktë|ponctuel
arsye, -|raison
u bë vonë|il s’est fait tard
filloj|commencer
në rregull|en ordre, ça va
qortoj|gronder
me vete|à soi-même
cingëroj|sonner
zile, -|sonnette
fytyrë, -a|visage
vërehem|être remarqué
ndjenjë, -a|sentiment
faj, -e|faute, culpabilité (fém. au pl.)
kundërmoj|sentir, exhaler une odeur
pyes|demander
fare|du tout
erë, -ra|odeur, parfum ; vent
të vjen era|tu sens (une odeur)
e ëma|sa mère
shtoj|ajouter
në të vërtetë|en réalité
turpshëm|timidement
s’ka asgjë të keqe|il n’y a rien de mal
është dashur të …|j’aurais dû …
lajmëroj|informer, prévenir
vonohem|être en retard
pa pritur|sans attendre
mbaroj|finir
mbaroj fjalën|finir de parler (litt. terminer la parole)
çdo gjë me kohë|chaque chose en son temps
më së miri|le mieux
mendje, -|esprit
ma merr mendja|je pense
sjell|apporter, amener
i/e zhbrengosur|rassuré, apaisé`)},
exercises:[
exercise('1. Answer the following questions on the reading passage',`Për kë u brengos Vjollca një mbrëmje?|Për birin e saj, Shkumbinin.
A del Shkumbini shpesh?|Jo, ai nuk del shpesh.
A shkon ai shpesh në kafene me shokë?|Jo, pothuaj kurrë nuk shkon në kafene me shokë.
Çfarë është Shkumbini?|Është i përpiktë.
Ç’bëri Vjollca kur u bë vonë?|U telefonoi shokëve të Shkumbinit.
Ç’i thanë shokët e Shkumbinit?|I thanë se nuk dinin gjë për të.
Ç’tha ajo me vete?|Tha: «Diçka nuk është në rregull».
Sa ishte ora kur erdhi Shkumbini në shtëpi?|Ora ishte gati dymbëdhjetë.
Ç’i vërehej në fytyrë Shkumbinit?|Një ndjenjë faji.
Me kë ishte Shkumbini në kafene?|Me një shoqe.`),
{title:'2. Put the following sentences into indirect speech',example:'Mos je i dehur? Vjollca e pyeti Shkumbinin … → Vjollca e pyeti Shkumbinin mos ishte i dehur.',rows:pairs(`Nuk jam i dehur fare. Shkumbini i tha Vjollcës se …|Shkumbini i tha Vjollcës se nuk ishte i dehur.
Me cilin shok ishe? Vjollca e pyeti Shkumbinin …|Vjollca e pyeti Shkumbinin me cilin shok ishte.
Ulu dhe më trego ku ke qenë. Vjollca i tha Shkumbinit të ulej dhe …|Vjollca i tha Shkumbinit të ulej dhe t’i tregonte ku kishte qenë.
Në të vërtetë isha me një shoqe. Shkumbini i tha Vjollcës se …|Shkumbini i tha Vjollcës se në të vërtetë ishte me një shoqe.
Ti kurrë nuk shkon në kafene. Vjollca i tha Shkumbinit se …|Vjollca i tha Shkumbinit se ai kurrë nuk shkonte në kafene.`)},
{title:'3. Put the following sentences into indirect speech',example:'Po e lexoj një libër. → Tha se po e lexonte një libër.',rows:pairs(`Po mësoj shqip.|Tha se po mësonte shqip.
Po u shkruaj prindërve.|Tha se po u shkruante prindërve.
Po punoj në kopsht.|Tha se po punonte në kopsht.
Qeni po luan me macen.|Tha se qeni po luante me macen.
Po e shikoj një film në televizion.|Tha se po e shikonte një film në televizion.
Po blej ca pemë e perime.|Tha se po blinte ca pemë e perime.
Po pi kafe me Petritin.|Tha se po pinte kafe me Petritin.
Nora e Drita po hanë drekë.|Tha se Nora e Drita po hanin drekë.
Riçardi e Denisi po pushojnë.|Tha se Riçardi e Denisi po pushonin.
Drita po bisedon me disa turistë.|Tha se Drita po bisedonte me turistë.`)},
{title:'4. Complete the following sentences with the imperfect subjunctive',example:'Filloi / shkruaj një letër → Filloi të shkruante një letër.',rows:[
['Desha / blej një libër','Desha të blija një libër.'],
['Shkuan / luaj futboll','Shkuan të luanin futboll.'],
['U ulëm / pushoj nën hije (à l’ombre)','U ulëm të pushonim nën hije.\nLe corrigé imprime « të pushonin » ; la forme est adaptée au sujet de la première personne du pluriel.'],
['Doli / blej gazetën','Doli ta blinte gazetën.\nLe corrigé imprime « ta blinin » ; la forme est adaptée au sujet singulier.'],
['Erdhën / bisedoj me ne','Erdhën të bisedonin me ne.'],
['U ulën / ha darkë','U ulën të hanin darkë.'],
['Filluan / analizoj (analyser) filmin','Filluan ta analizonin filmin.'],
['Deshën / shpëtoj (sauver) shokun','Deshën ta shpëtonin shokun.'],
['Erdhën / rri me mua','Erdhën të rrinin me mua.'],
['Më thanë / marr ombrellën (parapluie) me vete','Më thanë ta merrja ombrellën me vete.']
]},
exercise('5. Translate the following sentences into Albanian',`Quand la sonnette a retenti, j’étais en train de m’habiller (vishem).|Kur cingëroi zilja, unë po vishesha.
Quand le téléphone a sonné, il était en train de se raser (rruhem).|Kur cingëroi telefoni, ai po rruhej.
Quand Drita est arrivée, Nora se lavait.|Kur erdhi Drita, Nora po lahej.
Quand maman est arrivée, Drita se coiffait (krihem).|Kur erdhi nëna, Drita po krihej.
Quand Mary est arrivée, Betty se reposait (çlodhem).|Kur erdhi Meri, Beti po pushonte.
Quand nous sommes sortis, il pleuvait (bie shi).|Kur dolëm jashtë, po binte shi.
Quand Liz est rentrée, Nora dormait (fle).|Kur u kthye Liza, Nora po flinte.
Quand Nora s’est réveillée (zgjohem), Liz lisait.|Kur u zgjua Nora, Liza po lexonte.`),
exercise('6. Translate into Albanian',`Mark devait se laver et s’habiller rapidement ce matin. Il devait se rendre à Brighton aujourd’hui pour rendre visite à un ami. En sortant, il vit qu’il pleuvait. Il rentra et prit son parapluie. Ensuite, il courut (vrapoj) pour attraper le train. Lorsqu’il arriva, le train attendait encore. Il n’eut pas le temps d’acheter son billet, mais il savait qu’il pouvait l’acheter dans le train. Lorsqu’il arriva à Brighton, son ami l’attendait à la gare. Ils avaient beaucoup de choses à se raconter (njëri-tjetrin), car leur dernière (fundit) rencontre remontait à juin dernier (kaluar). Mark raconta à son ami sa visite au Kosovo. Ils passèrent toute la journée ensemble. Mark rentra chez lui en train. Lorsqu’il arriva chez lui vers dix heures et demie, il pleuvait encore.|Marku duhej të lahej e të vishej shpejt këtë mëngjes. I duhej të shkonte në Brajton ta vizitonte një shok. Kur doli jashtë pa se po binte shi. U kthye dhe e mori ombrellën. Pastaj vrapoi që ta zinte trenin. Kur arriti treni ende po priste. Nuk pati kohë ta blinte biletën por e dinte se mund ta blinte në tren. Kur arriti në Brajton shoku po e priste në stacion. Patën shumë t’i tregonin njëri-tjetrit sepse hera e fundit që u takuan ishte në qershorin e kaluar. Marku i tregoi shokut për vizitën në Kosovë. E kaluan gjithë ditën bashkë. Marku u kthye në shtëpi me tren. Kur arriti në shtëpi rreth orës dhjetë e gjysmë ende po binte shi.`),
{title:'7. Translate into French',note:'Le manuel indique qu’à partir de cette unité, les traductions vers l’anglais ne figurent plus dans le corrigé. La traduction française proposée ci-dessous est donc une adaptation, non un corrigé imprimé.',rows:[[
'Dje, Petriti e Marku shkuan e i morën fotografitë që i bënë në Deçan. Kur u kthyen te hoteli, i gjetën shokët dhe shoqet e tyre ulur përjashta. Ata po pinin kafe dhe po bisedonin. Marku e Petriti u ulën me ta. Marku i nxori fotografitë nga çanta dhe filluan t’i shikonin. Kishte shumë fotografi. Të gjitha ishin të bukura. Fotografitë kalonin nga dora në dorë. Në një fotografi shiheshin disa prej tyre duke pushuar pranë lumit. Në një tjetër Meri e Beti po freskoheshin në lumë. Në shumë prej tyre shihej mali me pisha të larta.\n«Shikoni sa bukur ka dalë Nora këtu!» tha njëri.\n«Nuk po shihet se është e lodhur fare», tha tjetri.\n«Shikojeni këtë», tha një tjetër. «A nuk po shihet këtu se Riçardi ka uri (faim)?»\nTë gjithë qeshën (rire). Ata vazhduan (continuer) t’i shikonin fotografitë, të talleshin (plaisanter) e të qeshnin deri sa erdhi koha të shkonin në darkë.',
'Hier, Petrit et Mark sont allés chercher les photographies qu’ils avaient prises à Deçan. En revenant à l’hôtel, ils ont trouvé leurs amis et amies assis dehors. Ils buvaient du café et discutaient. Mark et Petrit se sont assis avec eux. Mark a sorti les photographies de son sac et ils ont commencé à les regarder. Il y en avait beaucoup. Elles étaient toutes belles. Les photos passaient de main en main. Sur l’une des photos, on voyait certains d’entre eux se reposer près de la rivière. Sur une autre, Mary et Betty se rafraîchissaient dans la rivière. Sur beaucoup d’entre elles, on voyait la forêt aux grands pins.\n« Regardez comme Nora est réussie sur cette photo ! », dit l’un.\n« On ne voit pas du tout qu’elle est fatiguée », dit l’autre.\n« Regardez celle-ci », dit un autre. « Ne voit-on pas ici que Richard a faim ? »\nTous éclatèrent de rire. Ils continuèrent à regarder les photos, à plaisanter et à rire jusqu’à l’heure du dîner.'
]]}
]
}))
albanianLessons[9].answerPages='281–283'
