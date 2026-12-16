// Dialogues complémentaires issus du PDF de méthode allemand.
export const germanSupplementaryLessons = [
 {id:'de-les-9',sourceLessonNumber:9,level:'A1',title:"Qui a de l’argent ?",subtitle:"Payer l’addition et parler d’argent",dialogue:[
  ['','Bitte, wir möchten zahlen.','','S’il vous plaît, nous voudrions payer.'],
  ['','Wie viel macht alles zusammen, bitte?','','Combien (comment beaucoup) ça fait en tout (tout ensemble), s’il vous plaît ?'],
  ['','Ja, also ein Bier, ein Kännchen Kaffee und zweimal Bratwurst mit Pommes,','','Oui, alors une bière, une petite cafetière de café et deux saucisses à griller avec des frites,'],
  ['','das macht fünfzehn Euro fünfzig.','','cela fait quinze euros cinquante.'],
  ['','Mist, ich habe kein Geld.','','Zut, je n’ai pas d’argent.'],
  ['','Hast du Geld?','','As-tu de l’argent ?'],
  ['','Klar, ich bezahle, ich habe genug.','','Bien sûr, je paie, j’ai assez.']
 ],sourceNotes:[
  {number:1,text:'Vous avez appris que la 3e personne du singulier se forme en ajoutant -t au radical : machen, faire, das macht, cela fait. Hat, il a, est une exception, car le -b de haben, avoir, disparaît. De même pour la 2e personne du singulier : du hast, tu as.'},
  {number:2,text:'Wie viel ?, combien ? (littéralement « comment beaucoup »), est suivi d’un verbe : Wie viel macht das, bitte ?, Combien cela fait-il, s’il vous plaît ?, soit immédiatement d’un nom (sans aucune préposition) : Wie viel Geld hat er ?, Combien d’argent a-t-il ?'},
  {number:3,text:'Einmal, une fois, zweimal, deux fois, dreimal, trois fois… Rien ne vous empêche de continuer vous-même : viermal, fünfmal… Les chiffres en bas de page vous aideront.'},
  {number:4,text:'Comme beaucoup de mots d’origine étrangère, der Euro, l’euro, forme son pluriel en -s : die Euros. Cependant, on dit bien fünf Euro (sans -s). Précédés d’un nombre, les noms d’unité de mesure sont invariables lorsqu’ils sont masculins ou neutres.'},
  {number:5,text:'Mist ! est une exclamation fréquemment utilisée pour exprimer un regret ou une désagréable surprise, qui équivaut à notre « zut », même si sa traduction littérale est « fumier » !'},
  {number:6,text:'Geld est neutre : das Geld, l’argent. L’article partitif (de, du, de la, des) n’existe pas en allemand : Ich habe Geld, j’ai [de l’]argent. En revanche, il existe un article négatif : kein(e), aucun(e), pas de, pas un(e).'}
 ],exercises:[
  {direction:'de-fr',prompt:'Ich möchte bitte zahlen.',solution:'Je voudrais payer, s’il vous plaît.'},
  {direction:'de-fr',prompt:'Gut, zwei Bier und ein Tee, das macht sechs Euro vierzig.',solution:'Bien, deux bières et un thé, cela fait six euros quarante.'},
  {direction:'de-fr',prompt:'Wie viel Geld hast du?',solution:'Combien d’argent as-tu ?'},
  {direction:'de-fr',prompt:'Sie haben kein Glück, wir haben kein Zimmer frei.',solution:'Vous n’avez pas de chance, nous n’avons pas de chambre libre.'},
  {direction:'de-fr',prompt:'Das macht zehn Euro fünfzig.',solution:'Cela fait dix euros cinquante.'},
  {direction:'fr-de',prompt:'Wer bezahlt? Ich habe … Geld, du hast … Geld und er hat … Geld.',translation:'Qui paie ? Je n’ai pas d’argent, tu n’as pas d’argent et lui non plus.',solution:'Wer bezahlt? Ich habe kein Geld, du hast kein Geld und er hat kein Geld.'},
  {direction:'fr-de',prompt:'Das macht … acht Euro … .',translation:'Cela fait en tout huit euros cinquante.',solution:'Das macht zusammen acht Euro fünfzig.'},
  {direction:'fr-de',prompt:'Was machen wir? — Ich möchte gern … . Und du?',translation:'Que faisons-nous ? — J’aimerais boire une bière, et toi ?',solution:'Was machen wir? — Ich möchte gern ein Bier trinken. Und du?'}
 ]}

,
 {id:'de-les-10',sourceLessonNumber:10,level:'A1',title:'Ce n’est pas bête !',subtitle:'Parler du dimanche et des économies',dialogue:[
  ['','Was machst du morgen, Anna?','','Que fais-tu demain, Anna ?'],
  ['','Ich gehe mit Peter in die Stadt.','','Je vais en ville avec Peter.'],
  ['','Was macht ihr denn dort?','','Qu’allez-vous donc faire là-bas ?'],
  ['','Geschäfte ansehen.','','Regarder les magasins.'],
  ['','Aber morgen ist Sonntag.','','Mais demain, c’est dimanche.'],
  ['','Die Geschäfte sind geschlossen!','','Les magasins sont fermés !'],
  ['','Glücklicherweise! Wir müssen sparen.','','Heureusement ! Nous devons économiser (épargner).']
 ],sourceNotes:[
  {number:1,text:'La seule différence entre le nom der Morgen, le matin, et l’adverbe morgen, demain, est la majuscule.'},
  {number:2,text:'Le futur s’exprime souvent en allemand par un présent, du moment qu’il est suggéré par un adverbe ou par le contexte.'},
  {number:3,text:'Attention, ici, il ne s’agit pas de la forme de politesse que l’on trouve avec Sie. Ihr, vous, est le pronom de du, tu, c’est-à-dire la 2e personne du pluriel, qui s’emploie pour s’adresser à plusieurs personnes que l’on tutoie.'},
  {number:4,text:'Ansehen, regarder, est un verbe à particule séparable : la particule se place à la fin de la phrase. Le complément pluriel précède l’infinitif : Geschäfte ansehen, regarder les magasins ; Geld sparen, économiser de l’argent.'},
  {number:5,text:'Geschäft signifie le magasin, la boutique ou l’affaire. Geschlossen, fermé, est le participe passé de schließen, fermer.'},
  {number:6,text:'Glücklich, heureux, fait partie des rares adjectifs comportant une forme adverbiale. Celle-ci se construit en ajoutant -erweise à l’adjectif : glücklicherweise, heureusement.'}
 ],exercises:[
  {direction:'de-fr',prompt:'Was machen Sie Sonntag, Herr und Frau Bachmann?',solution:'Que faites-vous dimanche, monsieur et madame Bachmann ?'},
  {direction:'de-fr',prompt:'Wir gehen in die Stadt, ein Bier trinken.',solution:'Nous allons en ville boire une bière.'},
  {direction:'de-fr',prompt:'Das Café ist heute geschlossen.',solution:'Le café est fermé aujourd’hui.'},
  {direction:'de-fr',prompt:'Was macht ihr morgen, Kinder?',solution:'Qu’allez-vous faire demain, les enfants ?'},
  {direction:'de-fr',prompt:'Ihr spart nicht, das ist sehr dumm.',solution:'Vous n’économisez pas, c’est très bête.'}
 ]}
];