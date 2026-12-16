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
 ]},
{
  "id": "de-les-11",
  "sourceLessonNumber": 11,
  "level": "A1",
  "title": "Un message",
  "subtitle": "Laisser un message et parler d’un rendez-vous",
  "sourcePages": {
    "dialogue": [
      5,
      6
    ],
    "grammar": [
      5,
      6
    ],
    "exercises": [
      7
    ]
  },
  "dialogue": [
    [
      "",
      "Hallo Thorsten, hier ist Janina.",
      "",
      "Allô (Salut) Thorsten, c’est (ici est) Janina."
    ],
    [
      "",
      "Sag mal, wo bist du?",
      "",
      "Dis donc (fois), où es-tu ?"
    ],
    [
      "",
      "Wann kommst du nach Hause?",
      "",
      "Quand rentreras-tu (viens-tu à maison) ?"
    ],
    [
      "",
      "Dein Handy antwortet nicht.",
      "",
      "Ton portable ne répond pas."
    ],
    [
      "",
      "Ich habe zwei Plätze für die Oper heute Abend.",
      "",
      "J’ai deux places pour l’opéra ce (aujourd’hui) soir."
    ],
    [
      "",
      "Ruf mich schnell an!",
      "",
      "Appelle-moi vite !"
    ],
    [
      "",
      "Ich bleibe jetzt zu Hause.",
      "",
      "Je reste à la maison maintenant."
    ],
    [
      "",
      "Auf Wiederhören!",
      "",
      "Au revoir (Au ré-entendre) !"
    ]
  ],
  "sourceRefs": [
    [],
    [
      1,
      2
    ],
    [
      7
    ],
    [
      5
    ],
    [
      5
    ],
    [
      6
    ],
    [
      7
    ],
    []
  ],
  "sourceNotes": [
    {
      "number": 1,
      "text": "En général, l’impératif de la 2e personne du singulier se forme sur le radical de l’infinitif auquel on peut ajouter un -e (mais c’est de moins en moins courant) : Sag(e)!, « Dis ! » ; Komm(e)!, « Viens ! »."
    },
    {
      "number": 2,
      "text": "Mal, « fois », pour le renforcer — disent les uns —, pour l’adoucir — disent les autres. Mal est d’ailleurs une forme abrégée de einmal, « une fois » (voir leçon 9, note 3)."
    },
    {
      "number": 3,
      "text": "Voici la 2e personne du singulier de sein, « être » : du bist, « tu es »."
    },
    {
      "number": 5,
      "text": "Pour les verbes dont le radical se termine par -t ou -d, un e vient s’intercaler entre le radical et la terminaison aux 2e et 3e personnes du singulier et à la 2e personne du pluriel : du antwortest, « tu réponds », er antwortet, « il répond », ihr antwortet, « vous répondez »."
    },
    {
      "number": 6,
      "text": "L’infinitif de ruf an!, « appelle ! », est anrufen, « appeler » (par téléphone), et non rufen qui veut dire appeler dans le sens de crier. La particule an se sépare du verbe de base rufen dans toute la conjugaison : ich rufe an, « j’appelle », du rufst an, etc. S’il y a d’autres éléments, ils se mettent entre le verbe de base et la particule qui se retrouve toujours à la fin de la phrase : Rufen Sie mich schnell an!, « Appelez-moi vite ! ». Notez aussi que l’accent porte sur la particule ! Nous reparlerons bientôt de cette histoire de particules."
    },
    {
      "number": 7,
      "text": "Das Haus, « la maison », die Häuser, « les maisons ». L’expression nach Hause ou nach Haus (le e est facultatif) est employée pour dire « à la maison / chez soi » quand on y va : Ich gehe nach Haus(e), « Je vais à la maison / chez moi ». En revanche, on dit zu Haus(e) quand on s’y trouve : ich bin zu Haus(e), « je suis à la maison / chez moi ». Il y a donc une différence entre le directionnel (le lieu où l’on va) et le locatif (le lieu où l’on se trouve). En effet, nach, « vers, à », est une préposition de mouvement. Cependant la locution zu Haus(e) est une exception, car généralement la préposition zu, « à », indique le mouvement."
    }
  ],
  "exercises": [
    {
      "direction": "de-fr",
      "prompt": "Warum sind die Kinder nicht zu Hause?",
      "solution": "Pourquoi les enfants ne sont-ils pas à la maison ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Entschuldigung, bist du Julia oder bist du Anna?",
      "solution": "Pardon, es-tu Julia ou es-tu Anna ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Haben Sie noch Plätze für die Oper morgen?",
      "solution": "Avez-vous encore [des] places pour l’opéra demain ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Wann müssen wir nach Hause gehen?",
      "solution": "Quand devons-nous rentrer (aller à la maison) ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Ich bin im Büro, rufen Sie mich an!",
      "solution": "Je suis au bureau, appelez-moi !"
    },
    {
      "direction": "fr-de",
      "prompt": "Wo …? Das Handy … nicht.",
      "translation": "Où es-tu ? Le portable ne répond pas.",
      "solution": "Wo bist du? Das Handy antwortet nicht."
    },
    {
      "direction": "fr-de",
      "prompt": "Sie … Thorsten …, aber er ist nicht … .",
      "translation": "Elle appelle Thorsten, mais il n’est pas à la maison.",
      "solution": "Sie ruft Thorsten an, aber er ist nicht zu Hause."
    },
    {
      "direction": "fr-de",
      "prompt": "Sag mal, hast du … von Janina?",
      "translation": "Dis (fois), as-tu un message de Janina ?",
      "solution": "Sag mal, hast du eine Nachricht von Janina?"
    },
    {
      "direction": "fr-de",
      "prompt": "Entschuldigung, ist … frei?",
      "translation": "Pardon, la place est-elle libre ?",
      "solution": "Entschuldigung, ist der Platz frei?"
    },
    {
      "direction": "fr-de",
      "prompt": "Er geht … und … Deutsch.",
      "translation": "Il va à la maison et il apprend l’allemand.",
      "solution": "Er geht nach Hause und lernt Deutsch."
    }
  ]
},
{
  "id": "de-les-11",
  "sourceLessonNumber": 11,
  "level": "A1",
  "title": "Un message",
  "subtitle": "Laisser un message et parler d’un rendez-vous",
  "sourcePages": {
    "dialogue": [
      5,
      6
    ],
    "grammar": [
      5,
      6
    ],
    "exercises": [
      7
    ]
  },
  "dialogue": [
    [
      "",
      "Hallo Thorsten, hier ist Janina.",
      "",
      "Allô (Salut) Thorsten, c’est (ici est) Janina."
    ],
    [
      "",
      "Sag mal, wo bist du?",
      "",
      "Dis donc (fois), où es-tu ?"
    ],
    [
      "",
      "Wann kommst du nach Hause?",
      "",
      "Quand rentreras-tu (viens-tu à maison) ?"
    ],
    [
      "",
      "Dein Handy antwortet nicht.",
      "",
      "Ton portable ne répond pas."
    ],
    [
      "",
      "Ich habe zwei Plätze für die Oper heute Abend.",
      "",
      "J’ai deux places pour l’opéra ce (aujourd’hui) soir."
    ],
    [
      "",
      "Ruf mich schnell an!",
      "",
      "Appelle-moi vite !"
    ],
    [
      "",
      "Ich bleibe jetzt zu Hause.",
      "",
      "Je reste à la maison maintenant."
    ],
    [
      "",
      "Auf Wiederhören!",
      "",
      "Au revoir (Au ré-entendre) !"
    ]
  ],
  "sourceRefs": [
    [],
    [
      1,
      2
    ],
    [
      7
    ],
    [
      5
    ],
    [
      5
    ],
    [
      6
    ],
    [
      7
    ],
    []
  ],
  "sourceNotes": [
    {
      "number": 1,
      "text": "En général, l’impératif de la 2e personne du singulier se forme sur le radical de l’infinitif auquel on peut ajouter un -e (mais c’est de moins en moins courant) : Sag(e)!, « Dis ! » ; Komm(e)!, « Viens ! »."
    },
    {
      "number": 2,
      "text": "Mal, « fois », pour le renforcer — disent les uns —, pour l’adoucir — disent les autres. Mal est d’ailleurs une forme abrégée de einmal, « une fois » (voir leçon 9, note 3)."
    },
    {
      "number": 3,
      "text": "Voici la 2e personne du singulier de sein, « être » : du bist, « tu es »."
    },
    {
      "number": 5,
      "text": "Pour les verbes dont le radical se termine par -t ou -d, un e vient s’intercaler entre le radical et la terminaison aux 2e et 3e personnes du singulier et à la 2e personne du pluriel : du antwortest, « tu réponds », er antwortet, « il répond », ihr antwortet, « vous répondez »."
    },
    {
      "number": 6,
      "text": "L’infinitif de ruf an!, « appelle ! », est anrufen, « appeler » (par téléphone), et non rufen qui veut dire appeler dans le sens de crier. La particule an se sépare du verbe de base rufen dans toute la conjugaison : ich rufe an, « j’appelle », du rufst an, etc. S’il y a d’autres éléments, ils se mettent entre le verbe de base et la particule qui se retrouve toujours à la fin de la phrase : Rufen Sie mich schnell an!, « Appelez-moi vite ! ». Notez aussi que l’accent porte sur la particule ! Nous reparlerons bientôt de cette histoire de particules."
    },
    {
      "number": 7,
      "text": "Das Haus, « la maison », die Häuser, « les maisons ». L’expression nach Hause ou nach Haus (le e est facultatif) est employée pour dire « à la maison / chez soi » quand on y va : Ich gehe nach Haus(e), « Je vais à la maison / chez moi ». En revanche, on dit zu Haus(e) quand on s’y trouve : ich bin zu Haus(e), « je suis à la maison / chez moi ». Il y a donc une différence entre le directionnel (le lieu où l’on va) et le locatif (le lieu où l’on se trouve). En effet, nach, « vers, à », est une préposition de mouvement. Cependant la locution zu Haus(e) est une exception, car généralement la préposition zu, « à », indique le mouvement."
    }
  ],
  "exercises": [
    {
      "direction": "de-fr",
      "prompt": "Warum sind die Kinder nicht zu Hause?",
      "solution": "Pourquoi les enfants ne sont-ils pas à la maison ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Entschuldigung, bist du Julia oder bist du Anna?",
      "solution": "Pardon, es-tu Julia ou es-tu Anna ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Haben Sie noch Plätze für die Oper morgen?",
      "solution": "Avez-vous encore [des] places pour l’opéra demain ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Wann müssen wir nach Hause gehen?",
      "solution": "Quand devons-nous rentrer (aller à la maison) ?"
    },
    {
      "direction": "de-fr",
      "prompt": "Ich bin im Büro, rufen Sie mich an!",
      "solution": "Je suis au bureau, appelez-moi !"
    },
    {
      "direction": "fr-de",
      "prompt": "Wo …? Das Handy … nicht.",
      "translation": "Où es-tu ? Le portable ne répond pas.",
      "solution": "Wo bist du? Das Handy antwortet nicht."
    },
    {
      "direction": "fr-de",
      "prompt": "Sie … Thorsten …, aber er ist nicht … .",
      "translation": "Elle appelle Thorsten, mais il n’est pas à la maison.",
      "solution": "Sie ruft Thorsten an, aber er ist nicht zu Hause."
    },
    {
      "direction": "fr-de",
      "prompt": "Sag mal, hast du … von Janina?",
      "translation": "Dis (fois), as-tu un message de Janina ?",
      "solution": "Sag mal, hast du eine Nachricht von Janina?"
    },
    {
      "direction": "fr-de",
      "prompt": "Entschuldigung, ist … frei?",
      "translation": "Pardon, la place est-elle libre ?",
      "solution": "Entschuldigung, ist der Platz frei?"
    },
    {
      "direction": "fr-de",
      "prompt": "Er geht … und … Deutsch.",
      "translation": "Il va à la maison et il apprend l’allemand.",
      "solution": "Er geht nach Hause und lernt Deutsch."
    }
  ]
}
];