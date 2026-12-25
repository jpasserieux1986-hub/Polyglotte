import unit14 from './amharic/unit14.js';
import unit13 from './amharic/unit13.js';
import unit12 from './amharic/unit12.js';
import unit11 from './amharic/unit11.js';
import unit10 from './amharic/unit10.js';
import unit9 from './amharic/unit9.js';
import unit8 from './amharic/unit8.js';
import unit7 from './amharic/unit7.js';
import unit6 from './amharic/unit6.js';
import unit5 from './amharic/unit5.js';
import unit4 from './amharic/unit4.js';
const baseAmharicLessons = [
  {
    "id": "am-les-1",
    "level": "A0",
    "sourceLessonNumber": 1,
    "title": "Leçon 1 · Salutations",
    "sourceTitle": "ሰላምታ",
    "latinTitle": "sälamta",
    "sourcePages": "PDF p. 32–44 · imprimé p. 19–31",
    "answerPages": "Imprimé p. 331–332",
    "dialogues": [
      {
        "title": "Une rencontre informelle",
        "audio": "1.6 et 1.7",
        "intro": "Hirut et Kebbede sont de vieux amis qui se croisent par hasard dans la rue.",
        "lines": [
          [
            "ከበደ · Käbbädä",
            "ጤና ይስጥልኝ ኂሩት ። እንደምን ነሽ? ደኅና ነሽ?",
            "t’ena yïst’ïllïñ Hirut. ïndämïn näš? dähna näš?",
            "Bonjour, Hirut. Comment vas-tu ? Tu vas bien ?"
          ],
          [
            "ኂሩት · Hirut",
            "ጤና ይስጥልኝ ከበደ ። አዎ ደኅና ነኝ ። አንተስ እንደምን ነህ?",
            "t’ena yïst’ïllïñ Käbbädä. awo, dähna näñ. antäss, ïndämïn näh?",
            "Bonjour, Kebbede. Oui, je vais bien. Et toi, vas-tu bien ?"
          ],
          [
            "ከበደ · Käbbädä",
            "እኔም ደኅና ነኝ እግዜር ይመስገን ።",
            "ïnemm dähna näñ, ïgzer yïmmäsgän.",
            "Je vais bien aussi, merci."
          ],
          [
            "ኂሩት · Hirut",
            "ኃይሉ ደኅና ነው?",
            "Haylu dähna näw?",
            "Haylu va-t-il bien ?"
          ],
          [
            "ከበደ · Käbbädä",
            "አዎ እሱም ደኅና ነው ።",
            "awo, ïssumm dähna näw.",
            "Oui, lui aussi va bien."
          ],
          [
            "ኂሩት · Hirut",
            "አባትና እናትህ ደኅና ናቸው?",
            "abbatïnna ïnnatïh dähna naččäw?",
            "Ton père et ta mère vont bien ?"
          ],
          [
            "ከበደ · Käbbädä",
            "አዎ ደኅና ናቸው ።",
            "awo, dähna naččäw.",
            "Oui, ils vont bien."
          ],
          [
            "ኂሩት · Hirut",
            "በል አሁን መሄድ አለብኝ ። ደኅና ሁን ።",
            "bäl ahun mähed alläbbïñ. dähna hun.",
            "Bon, je dois y aller. Au revoir."
          ],
          [
            "ከበደ · Käbbädä",
            "ደኅና ሁኚ ኂሩት ።",
            "dähna huñi, Hirut.",
            "Au revoir, Hirut."
          ]
        ]
      },
      {
        "title": "Une rencontre formelle",
        "audio": "1.9",
        "intro": "M. Mulugeta et Mme Hiywet se rencontrent. Ils ne se connaissent pas très bien.",
        "lines": [
          [
            "ወይዘሮ ሕይወት · Wäyzäro Hiywät",
            "ጤና ይስጥልኝ አቶ ሙሉጌታ ። እንደምን አደሩ? ደኅና ነዎት?",
            "t’ena yïst’ïllïñ Ato Mulugeta. ïndämïn addäru? dähna näwot?",
            "Bonjour, Monsieur Mulugeta ! Comment allez-vous ? Vous allez bien ?"
          ],
          [
            "አቶ ሙሉጌታ · Ato Mulugeta",
            "ደኅና ነኝ፥ ወይዘሮ ሕይወት ። እግዜር ይመስገን ። እርስዎስ እንደምን ነዎት? ደኅና ነዎት?",
            "dähna näñ, Wäyzäro Hïywät. ïgzer yïmmäsgän. ïrswoss, ïndämïn näwot? dähna näwot?",
            "Je vais bien, Madame Hiywet, merci. Et vous, comment allez-vous ? Vous allez bien ?"
          ],
          [
            "ወይዘሮ ሕይወት · Wäyzäro Hiywät",
            "አዎ ደኅና ነኝ ። የርስዎ ሚስት እንደምን ናቸው?",
            "awo dähna näñ. yärswo mist ïndämïn naččäw?",
            "Oui, je vais bien. Comment va votre épouse ?"
          ],
          [
            "አቶ ሙሉጌታ · Ato Mulugeta",
            "የኔ ሚስት ደኅና ነች ። እግዜር ይመስገን ። እኛ ሁለታችንም ደኅና ነን ።",
            "yäne mist dähna näčč. ïgzer yïmmäsgän. ïñña hulättaččïnïm dähna nän.",
            "Mon épouse va bien, merci. Nous allons bien tous les deux."
          ],
          [
            "ወይዘሮ ሕይወት · Wäyzäro Hiywät",
            "እሺ፥ ደኅና ይዋሉ ።",
            "ïšši, dähna yïwalu.",
            "D'accord, au revoir."
          ],
          [
            "አቶ ሙሉጌታ · Ato Mulugeta",
            "ደኅና ይዋሉ ።",
            "dähna yïwalu.",
            "Au revoir."
          ]
        ]
      }
    ],
    "vocabularyGroups": [
      {
        "title": "Dialogue 1",
        "words": [
          [
            "ጤና ይስጥልኝ",
            "t’ena yïst’ïllïñ",
            "Bonjour ! (litt. Que Dieu vous donne une bonne santé pour moi !)"
          ],
          [
            "እንደምን",
            "ïndämïn",
            "Comment"
          ],
          [
            "ደኅና",
            "dähna",
            "Bien, en bonne santé"
          ],
          [
            "አዎ",
            "awo",
            "Oui"
          ],
          [
            "‑ስ",
            "‑(ï)ss",
            "Et… ? (suffixe ajouté à la fin du mot)"
          ],
          [
            "‑ም",
            "‑(ï)mm",
            "Aussi (suffixe ajouté à la fin du mot)"
          ],
          [
            "እግዜር ይመስገን",
            "ïgzer yïmmäsgän",
            "Merci (litt. Que Dieu soit loué !)"
          ],
          [
            "አባት",
            "abbat",
            "Père"
          ],
          [
            "እናት",
            "ïnnat",
            "Mère"
          ],
          [
            "‑ና",
            "‑(ï)nna",
            "Et… (suffixe ajouté au premier mot : አባትና እናት, abbatïnna ïnnat, père et mère)"
          ],
          [
            "አባትና እናትህ",
            "abbatïnna ïnnatïh",
            "Ton père et ta mère"
          ],
          [
            "በል አሁን",
            "bäl ahun",
            "Eh bien, bon alors"
          ],
          [
            "መሄድ አለብኝ",
            "mähed alläbbïñ",
            "Je dois y aller (litt. Il m'incombe de partir)"
          ]
        ]
      },
      {
        "title": "Dialogue 2",
        "words": [
          [
            "አቶ",
            "ato",
            "Monsieur"
          ],
          [
            "ወይዘሮ",
            "wäyzäro",
            "Madame"
          ],
          [
            "እንደምን አደሩ",
            "ïndämïn addäru",
            "Bonjour (litt. Comment avez-vous passé la nuit ?)"
          ],
          [
            "ሚስት",
            "mist",
            "Épouse (le manuel précise que ባለቤት, baläbet, est de plus en plus employé pour les deux conjoints)"
          ],
          [
            "ሁለታችንም",
            "hulättaččïnïm",
            "Nous deux (litt. Nos deux)"
          ],
          [
            "እሺ",
            "ïšši",
            "D'accord, très bien"
          ],
          [
            "ደኅና ይዋሉ",
            "dähna yïwalu",
            "Au revoir (litt. Passez une bonne journée !)"
          ]
        ]
      }
    ],
    "notes": [
      {
        "title": "Tutoiement et vouvoiement",
        "text": "Dans le registre familier, on distingue le masculin (ነህ), le féminin (ነሽ) et le pluriel (ናችሁ). Dans le registre poli, ነዎት convient à tout interlocuteur. Pour parler d'une tierce personne avec respect, on emploie ናቸው, qui est aussi la forme du pluriel ordinaire. Les formes familières አንተ et አንቺ sont de plus en plus courantes chez les jeunes et en ville."
      },
      {
        "title": "Saluer selon l'heure",
        "text": "ጤና ይስጥልኝ et እንደምን ነህ/ነሽ/ነዎት s’emploient à tout moment. ሰላም (sälam, « paix ») est de plus en plus utilisé comme salutation neutre. እንደምን አደሩ s’emploie après la nuit ; le soir, እንደምን ዋሉ signifie littéralement « Comment avez-vous passé la journée ? »."
      },
      {
        "title": "Formules familières et polies",
        "text": "Les formes suivantes s’ajoutent après እንደምን (ïndämïn). La prononciation de la finale écrite ‑aččïhu est ‑aččuh.",
        "headers": [
          "Registre",
          "Matin",
          "Soir"
        ],
        "rows": [
          [
            "Masculin familier",
            "አደርክ · addärk",
            "ዋልክ · walk"
          ],
          [
            "Féminin familier",
            "አደርሽ · addärš",
            "ዋልሽ · walš"
          ],
          [
            "Pluriel familier",
            "አደራችሁ · addäraččuh",
            "ዋላችሁ · walaččuh"
          ],
          [
            "Poli",
            "አደሩ · addäru",
            "ዋሉ · walu"
          ]
        ]
      }
    ],
    "grammar": [
      {
        "title": "Le verbe être — présent",
        "text": "La forme de citation traditionnelle du verbe est celle de la troisième personne masculine. ነው s’emploie uniquement au présent. Les formes ነች et ናት sont possibles pour le féminin, la première étant la plus fréquente.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "ነኝ",
            "näñ",
            "Je suis"
          ],
          [
            "ነህ",
            "näh",
            "Tu es (masc.)"
          ],
          [
            "ነሽ",
            "näš",
            "Tu es (fém.)"
          ],
          [
            "ነው",
            "näw",
            "Il est"
          ],
          [
            "ነች ou ናት",
            "näčč ou nat",
            "Elle est"
          ],
          [
            "ነን",
            "nän",
            "Nous sommes"
          ],
          [
            "ናችሁ",
            "naččuh",
            "Vous êtes (plur. familier)"
          ],
          [
            "ናቸው",
            "naččäw",
            "Ils/elles sont"
          ],
          [
            "ነዎ ou ነዎት",
            "näwo ou näwot",
            "Vous êtes (politesse)"
          ],
          [
            "ናቸው",
            "naččäw",
            "Il/elle est, ils/elles sont (politesse)"
          ]
        ]
      },
      {
        "title": "Impératif d’être",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "ሁን",
            "hun",
            "Sois ! (masc. familier)"
          ],
          [
            "ሁኝ / ሁኚ",
            "huñ / huñi",
            "Sois ! (fém. familier)"
          ]
        ]
      },
      {
        "title": "Terminaisons personnelles",
        "text": "La base est ነ‑ (nä‑), à laquelle sont ajoutées des marques personnelles. Le suffixe ‑ኝ (‑ñ) revient dans ጤና ይስጥልኝ et መሄድ አለብኝ avec le sens de « moi ».",
        "headers": [
          "Singulier",
          "Pluriel",
          "Politesse"
        ],
        "rows": [
          [
            "‑ñ : je",
            "‑n : nous",
            "‑wo / ‑wot : vous"
          ],
          [
            "‑h : tu (m.)",
            "‑aččuh : vous",
            "‑aččäw : il/elle"
          ],
          [
            "‑š : tu (f.)",
            "‑aččäw : ils/elles",
            ""
          ],
          [
            "‑w : il",
            "",
            ""
          ],
          [
            "‑äčč ou ‑at : elle",
            "",
            ""
          ]
        ]
      },
      {
        "title": "Pronoms personnels indépendants",
        "text": "Ils sont surtout employés pour insister sur le sujet. Par exemple እኔ ነኝ (ïne näñ) signifie « C'est moi ».",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "እኔ",
            "ïne",
            "Je"
          ],
          [
            "አንተ",
            "antä",
            "Tu (masc. familier)"
          ],
          [
            "አንቺ",
            "anči",
            "Tu (fém. familier)"
          ],
          [
            "እሱ / እርሱ",
            "ïssu / ïrsu",
            "Il"
          ],
          [
            "እስዋ / እርስዋ",
            "ïsswa / ïrswa",
            "Elle (aussi እሷ / እርሷ)"
          ],
          [
            "እኛ",
            "ïñña",
            "Nous"
          ],
          [
            "እናንተ",
            "ïnnantä",
            "Vous (pluriel familier)"
          ],
          [
            "እነሱ / እነርሱ",
            "ïnnässu / ïnnärsu",
            "Ils/elles"
          ],
          [
            "እስዎ / እርስዎ",
            "ïsswo / ïrswo",
            "Vous (politesse)"
          ],
          [
            "እሳቸው / እርሳቸው",
            "ïssaččäw / ïrsaččäw",
            "Il/elle (politesse)"
          ]
        ]
      },
      {
        "title": "Possessifs avec የ‑ (yä‑)",
        "text": "Le préfixe የ‑ se fixe sur un nom ou un pronom pour former un possessif. Le possesseur précède toujours le nom possédé. Lorsque deux voyelles se rencontrent, ï cède devant les autres et ä cède devant a, e, i, o, u. Si deux voyelles fortes se suivent, w ou y s’insèrent souvent ; deux a fusionnent.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "የርስዎ ሚስት",
            "yärswo mist",
            "Votre épouse"
          ],
          [
            "የኔ ሚስት",
            "yäne mist",
            "Mon épouse"
          ],
          [
            "የኃይሉ ሚስት",
            "yäHaylu mist",
            "L’épouse de Haylu"
          ],
          [
            "የተማሪ መጽሐፍ",
            "yätämari mäs’haf",
            "Le livre d’un étudiant"
          ],
          [
            "ያባት",
            "yabbat",
            "Du père (yä‑ + abbat)"
          ],
          [
            "ተማሪዎች",
            "tämariwočč",
            "Étudiants (tämari + ‑očč)"
          ],
          [
            "ጓደኛዬ",
            "gwaddäññaye",
            "Mon ami (gwaddäñña + ‑e)"
          ],
          [
            "ጓደኛቸው",
            "gwaddäññaččäw",
            "Leur ami (gwaddäñña + ‑aččäw)"
          ]
        ]
      },
      {
        "title": "Écriture — le sixième ordre du fidäl",
        "text": "Le sixième ordre peut représenter une consonne suivie de ï ou une consonne sans voyelle. Dans ትምሕርት (tïmhïrt, « leçon »), seuls le premier ት et le ሕ sont suivis de ï. Le manuel recommande d’apprendre séparément les formes graphiques.",
        "headers": [
          "Transformation graphique",
          "Lettres",
          "Valeurs"
        ],
        "rows": [
          [
            "Crochet central en haut",
            "ሕ ቅ ት ች እ",
            "hï k’ï tï čï ï"
          ],
          [
            "Trait vertical en haut",
            "ዕ ፅ",
            "ï s’ï"
          ],
          [
            "Trait horizontal à droite",
            "ድ ጅ ጽ ጵ ው",
            "dï jï s’ï p’ï wï"
          ],
          [
            "Trait horizontal à gauche",
            "ብ",
            "bï"
          ],
          [
            "Courbe à droite en haut",
            "ር ፍ",
            "rï fï"
          ],
          [
            "Crochet à gauche en haut",
            "ን ኝ ዝ ዥ",
            "nï ñï zï žï"
          ],
          [
            "Trait incliné en haut",
            "ስ ሽ",
            "sï šï"
          ],
          [
            "Courbe à gauche au milieu",
            "ኅ",
            "hï"
          ],
          [
            "Courbe à gauche en bas",
            "ም ሥ",
            "mï sï"
          ],
          [
            "Angle central",
            "ፕ ህ ክ ኽ ጥ ጭ",
            "pï hï kï hï t’ï č’ï"
          ],
          [
            "Cercle à gauche",
            "ል ግ",
            "lï gï"
          ],
          [
            "Irrégulier",
            "ይ",
            "yï"
          ]
        ],
        "after": "En fin de mot, le sixième ordre est généralement sans voyelle ; un très bref ï peut se faire entendre entre deux mots (አንድ ተማሪ, andï tämari). En début de mot, ï est presque toujours réalisé : ጥሩ t’ïru, ስም sïm, እናት ïnnat, ምሳ mïsa."
      }
    ],
    "exercises": [
      {
        "title": "1 · Registre familier ou poli",
        "instruction": "Indiquez F (familier) ou P (poli).",
        "rows": [
          [
            "እንደምን ነህ? ደኅና ነህ?",
            "F"
          ],
          [
            "ኂሩት ደኀና ነች።",
            "F"
          ],
          [
            "ያንተ አባት ደኅና ናቸው?",
            "P"
          ],
          [
            "እርስዎ እንደምን ነዎት?",
            "P"
          ],
          [
            "አባትና እናትህ እንደምን ናቸው?",
            "F ou P"
          ],
          [
            "ደኅና ናችሁ?",
            "F"
          ],
          [
            "ደኅና ሁን ፡ ከበደ ።",
            "F"
          ]
        ]
      },
      {
        "title": "2 · Le verbe être",
        "instruction": "Complétez avec la forme correcte de ነው.",
        "rows": [
          [
            "ያንተ አባት እንደምን __________ ?",
            "ነው · näw"
          ],
          [
            "ኂሩት : ደኅና __________ ?",
            "ናት · nat"
          ],
          [
            "እኔ በጣም ጥሩ __________ ።",
            "ነኝ · näñ"
          ],
          [
            "እርሳቸው የኔ አባት __________ ።",
            "ናቸው · naččäw"
          ],
          [
            "ወይዘሮ ሕይወት የርሳቸው ሚስት __________ ።",
            "ናቸው · naččäw"
          ],
          [
            "አንተስ ፡ ደኅና __________ ? አዎ ፡ ደኅና __________ ።",
            "ነህ – ነኝ · näh – näñ"
          ]
        ]
      },
      {
        "title": "3 · Pronoms personnels",
        "instruction": "Insérez le ou les pronoms personnels qui conviennent.",
        "rows": [
          [
            "__________ እንደምን ነች?",
            "እርስዋ · ïrswa"
          ],
          [
            "እግዜር ይስጥል __________ ደኅና ነኝ።",
            "እኔ · ïne"
          ],
          [
            "አባትና እናት ደኅና ናቸው? አዎ ፡ __________ ደኅና ናቸው።",
            "እርሳቸው / እነርሱ · ïrsaččäw / ïnnärsu"
          ],
          [
            "ሕይወት፡ __________ እንደምን ነሸ?",
            "አንቺ · anči"
          ],
          [
            "እኔ ደኅና ነኝ። __________ ፡ እንደምን ናችሁ?",
            "እናንተስ · ïnnantäss"
          ]
        ]
      },
      {
        "title": "4 · Groupes possessifs",
        "instruction": "Associez les mots deux par deux pour former des groupes possessifs. Consultez le glossaire si nécessaire.",
        "rows": [
          [
            "እኔ, መጽሐፍ, ቦርሳ, አባት, ኃይሉ, እናት, ገንዘብ, ኂሩት, ሰዓት, ምሳ, ልጃገረድ, ልብስ, ሚስት, ሁለታችን",
            null
          ]
        ]
      },
      {
        "title": "5 · Reconnaissance de mots",
        "instruction": "Identifiez les noms et les mots familiers écrits en fidäl.",
        "rows": [
          [
            "አዲስ አበባ",
            "Addis Abäba"
          ],
          [
            "ኢትዮጵያ",
            "Ityop’p’ïya ou Ityop’ya"
          ],
          [
            "ኃይለ ሥላሴ",
            "Haylä Sïllase"
          ],
          [
            "ፕሮግራም",
            "program"
          ],
          [
            "ሜይ ዴይ",
            "Mey Dey"
          ],
          [
            "ሎጂክ",
            "lojik"
          ],
          [
            "ፖስታ",
            "posta"
          ],
          [
            "ቴያትር",
            "teyatïr"
          ],
          [
            "ፖስታ",
            "pasta (le corrigé donne pasta ; le mot est imprimé deux fois ፖስታ dans l’énoncé)"
          ],
          [
            "ሬፐብሊክ",
            "repäblik"
          ],
          [
            "ኢኮኖሚክስ",
            "ikonomiks"
          ],
          [
            "ቢሲክሌት",
            "bisiklet"
          ]
        ]
      },
      {
        "title": "6 · Écriture",
        "instruction": "Entraînez-vous à recopier les dialogues de cette unité.",
        "rows": [
          [
            "Recopiez le dialogue 1 puis le dialogue 2.",
            null
          ]
        ]
      }
    ],
    "dialogue": [
      [
        "ከበደ · Käbbädä",
        "ጤና ይስጥልኝ ኂሩት ። እንደምን ነሽ? ደኅና ነሽ?",
        "t’ena yïst’ïllïñ Hirut. ïndämïn näš? dähna näš?",
        "Bonjour, Hirut. Comment vas-tu ? Tu vas bien ?"
      ],
      [
        "ኂሩት · Hirut",
        "ጤና ይስጥልኝ ከበደ ። አዎ ደኅና ነኝ ። አንተስ እንደምን ነህ?",
        "t’ena yïst’ïllïñ Käbbädä. awo, dähna näñ. antäss, ïndämïn näh?",
        "Bonjour, Kebbede. Oui, je vais bien. Et toi, vas-tu bien ?"
      ],
      [
        "ከበደ · Käbbädä",
        "እኔም ደኅና ነኝ እግዜር ይመስገን ።",
        "ïnemm dähna näñ, ïgzer yïmmäsgän.",
        "Je vais bien aussi, merci."
      ],
      [
        "ኂሩት · Hirut",
        "ኃይሉ ደኅና ነው?",
        "Haylu dähna näw?",
        "Haylu va-t-il bien ?"
      ],
      [
        "ከበደ · Käbbädä",
        "አዎ እሱም ደኅና ነው ።",
        "awo, ïssumm dähna näw.",
        "Oui, lui aussi va bien."
      ],
      [
        "ኂሩት · Hirut",
        "አባትና እናትህ ደኅና ናቸው?",
        "abbatïnna ïnnatïh dähna naččäw?",
        "Ton père et ta mère vont bien ?"
      ],
      [
        "ከበደ · Käbbädä",
        "አዎ ደኅና ናቸው ።",
        "awo, dähna naččäw.",
        "Oui, ils vont bien."
      ],
      [
        "ኂሩት · Hirut",
        "በል አሁን መሄድ አለብኝ ። ደኅና ሁን ።",
        "bäl ahun mähed alläbbïñ. dähna hun.",
        "Bon, je dois y aller. Au revoir."
      ],
      [
        "ከበደ · Käbbädä",
        "ደኅና ሁኚ ኂሩት ።",
        "dähna huñi, Hirut.",
        "Au revoir, Hirut."
      ],
      [
        "ወይዘሮ ሕይወት · Wäyzäro Hiywät",
        "ጤና ይስጥልኝ አቶ ሙሉጌታ ። እንደምን አደሩ? ደኅና ነዎት?",
        "t’ena yïst’ïllïñ Ato Mulugeta. ïndämïn addäru? dähna näwot?",
        "Bonjour, Monsieur Mulugeta ! Comment allez-vous ? Vous allez bien ?"
      ],
      [
        "አቶ ሙሉጌታ · Ato Mulugeta",
        "ደኅና ነኝ፥ ወይዘሮ ሕይወት ። እግዜር ይመስገን ። እርስዎስ እንደምን ነዎት? ደኅና ነዎት?",
        "dähna näñ, Wäyzäro Hïywät. ïgzer yïmmäsgän. ïrswoss, ïndämïn näwot? dähna näwot?",
        "Je vais bien, Madame Hiywet, merci. Et vous, comment allez-vous ? Vous allez bien ?"
      ],
      [
        "ወይዘሮ ሕይወት · Wäyzäro Hiywät",
        "አዎ ደኅና ነኝ ። የርስዎ ሚስት እንደምን ናቸው?",
        "awo dähna näñ. yärswo mist ïndämïn naččäw?",
        "Oui, je vais bien. Comment va votre épouse ?"
      ],
      [
        "አቶ ሙሉጌታ · Ato Mulugeta",
        "የኔ ሚስት ደኅና ነች ። እግዜር ይመስገን ። እኛ ሁለታችንም ደኅና ነን ።",
        "yäne mist dähna näčč. ïgzer yïmmäsgän. ïñña hulättaččïnïm dähna nän.",
        "Mon épouse va bien, merci. Nous allons bien tous les deux."
      ],
      [
        "ወይዘሮ ሕይወት · Wäyzäro Hiywät",
        "እሺ፥ ደኅና ይዋሉ ።",
        "ïšši, dähna yïwalu.",
        "D'accord, au revoir."
      ],
      [
        "አቶ ሙሉጌታ · Ato Mulugeta",
        "ደኅና ይዋሉ ።",
        "dähna yïwalu.",
        "Au revoir."
      ]
    ],
    "vocabulary": [
      [
        "ጤና ይስጥልኝ",
        "t’ena yïst’ïllïñ",
        "Bonjour ! (litt. Que Dieu vous donne une bonne santé pour moi !)"
      ],
      [
        "እንደምን",
        "ïndämïn",
        "Comment"
      ],
      [
        "ደኅና",
        "dähna",
        "Bien, en bonne santé"
      ],
      [
        "አዎ",
        "awo",
        "Oui"
      ],
      [
        "‑ስ",
        "‑(ï)ss",
        "Et… ? (suffixe ajouté à la fin du mot)"
      ],
      [
        "‑ም",
        "‑(ï)mm",
        "Aussi (suffixe ajouté à la fin du mot)"
      ],
      [
        "እግዜር ይመስገን",
        "ïgzer yïmmäsgän",
        "Merci (litt. Que Dieu soit loué !)"
      ],
      [
        "አባት",
        "abbat",
        "Père"
      ],
      [
        "እናት",
        "ïnnat",
        "Mère"
      ],
      [
        "‑ና",
        "‑(ï)nna",
        "Et… (suffixe ajouté au premier mot : አባትና እናት, abbatïnna ïnnat, père et mère)"
      ],
      [
        "አባትና እናትህ",
        "abbatïnna ïnnatïh",
        "Ton père et ta mère"
      ],
      [
        "በል አሁን",
        "bäl ahun",
        "Eh bien, bon alors"
      ],
      [
        "መሄድ አለብኝ",
        "mähed alläbbïñ",
        "Je dois y aller (litt. Il m'incombe de partir)"
      ],
      [
        "አቶ",
        "ato",
        "Monsieur"
      ],
      [
        "ወይዘሮ",
        "wäyzäro",
        "Madame"
      ],
      [
        "እንደምን አደሩ",
        "ïndämïn addäru",
        "Bonjour (litt. Comment avez-vous passé la nuit ?)"
      ],
      [
        "ሚስት",
        "mist",
        "Épouse (le manuel précise que ባለቤት, baläbet, est de plus en plus employé pour les deux conjoints)"
      ],
      [
        "ሁለታችንም",
        "hulättaččïnïm",
        "Nous deux (litt. Nos deux)"
      ],
      [
        "እሺ",
        "ïšši",
        "D'accord, très bien"
      ],
      [
        "ደኅና ይዋሉ",
        "dähna yïwalu",
        "Au revoir (litt. Passez une bonne journée !)"
      ]
    ]
  },
  {
    "id": "am-les-2",
    "level": "A0",
    "sourceLessonNumber": 2,
    "title": "Leçon 2 · À l’école",
    "sourceTitle": "በትምርት ቤት",
    "latinTitle": "bätïmhïrt bet",
    "sourcePages": "PDF p. 45–65 · imprimé p. 32–52",
    "answerPages": "Imprimé p. 332–333",
    "dialogues": [
      {
        "title": "Poser des questions",
        "audio": "1.10 et 1.11",
        "intro": "Melaku rencontre Hiywet et Almaz, qui viennent d’arriver à l’école. Hiywet pose beaucoup de questions.",
        "lines": [
          [
            "መላኩ · Mälaku",
            "ጤና ይስጥልኝ ። ስሜ መላኩ ነው። የናንተስ?",
            "t’ena yïst’ïllïñ. sïme Mälaku näw. yännantäss?",
            "Bonjour ! Je m’appelle Melaku. Et vous, quels sont vos prénoms ?"
          ],
          [
            "ሕይወት · Hiywät",
            "የኔ ስም ሕይወት ነው ፥ የሷ የጓደኛዬ ስም አልማዝ ነው ። እኔ ተማሪ ነኝ ። አንተስ ፥ ተማሪ ነህ?",
            "yäne sïm Hïywät näw, yässwa yägwaddäññaye sïm Almaz näw. ïne tämari näñ. antäss, tämari näh?",
            "Je m’appelle Hiywet, et mon amie s’appelle Almaz. Je suis étudiante. Et toi, es-tu étudiant ?"
          ],
          [
            "መላኩ · Mälaku",
            "አዎ ፥ እኔም ተማሪ ነኝ ። እናንተ አዲስ ተማሪዎች ናችሁ?",
            "awo, ïnemm tämari näñ. ïnnantä addis tämariwočč naččuh?",
            "Oui, je suis étudiant moi aussi. Vous êtes de nouvelles étudiantes ?"
          ],
          [
            "ሕይወት · Hiywät",
            "አዎ ፥ አዲስ ተማሪዎች ነን ። ያ ሰው ማን ነው? ተማሪ ነው?",
            "awo, addis tämariwočč nän. ya säw man näw? tämari näw?",
            "Oui, nous sommes nouvelles. Qui est cet homme ? Est-il étudiant ?"
          ],
          [
            "መላኩ · Mälaku",
            "ኧኧ – እሳቸው አቶ ከበደ ናቸው ። የኛ አስተማሪ ናቸው ።",
            "ä-ä – ïssaččäw ato Käbbädä naččäw. yäñña astämari naččäw.",
            "Ha-ha, c’est Monsieur Kebbede. C’est notre professeur."
          ],
          [
            "ሕይወት · Hiywät",
            "ጥሩ አስተማሪ ናቸው?",
            "t’ïru astämari naččäw?",
            "Est-ce un bon professeur ?"
          ],
          [
            "መላኩ · Mälaku",
            "አዎ ፥ በጣም ጥሩ አስተማሪ ናቸው ።",
            "awo, bät’am t’ïru astämari naččäw.",
            "Oui, c’est un très bon professeur."
          ],
          [
            "ሕይወት · Hiywät",
            "እሳቸው ምን ያስተምራሉ?",
            "ïssaččäw mïn yastämïrallu?",
            "Quelle matière enseigne-t-il ?"
          ],
          [
            "መላኩ · Mälaku",
            "የንግሊዝኛ ቋንቋ አስተማሪ ናቸው ። የንግሊዝኛ ቋንቋ በጣም አስቸጋሪ ነው ።",
            "yängïlizïñña k’wank’wa astämari naččäw. yängïlizïñña k’wank’wa bät’am asčäggari näw.",
            "Il est professeur d’anglais. La langue anglaise est très difficile !"
          ],
          [
            "ሕይወት · Hiywät",
            "ያችስ ሴት? ማን ናት? እስዋም አስተማሪ ናት?",
            "yaččïss set? man nat? ïsswamm astämari nat?",
            "Et cette femme ? Qui est-elle ? Est-elle aussi professeure ?"
          ],
          [
            "መላኩ · Mälaku",
            "አይደሉም እንዴ! ወይዘሮ ፀሐይ ናቸው ፤ የትምሕርት ቤቱ ጸሐፊ ናቸው ።",
            "aydällum ïnde! Wäyzäro S’ähay naččäw. yätïmhïrtï betu s’ähafi naččäw.",
            "Mais non, certainement pas ! C’est Madame Tsehay. Elle est secrétaire de l’école."
          ],
          [
            "ሕይወት · Hiywät",
            "አሁን የክፍል ጊዜ ነው?",
            "ahun yäkïfïl gize näw?",
            "Est-ce l’heure du cours maintenant ?"
          ],
          [
            "መላኩ · Mälaku",
            "አይደለም ፥ የምሳ ሰዓት ነው!",
            "aydälläm, yämïsa säat näw!",
            "Non, c’est l’heure du déjeuner !"
          ]
        ]
      },
      {
        "title": "Aller au restaurant",
        "audio": "1.13 et 1.14",
        "intro": "Almaz et Hiywet décident d’aller déjeuner seules, mais elles ne connaissent pas le chemin.",
        "lines": [
          [
            "ሕይወት · Hiywät",
            "እኔ ራበኝ። እኔ ጠማኝ። ወደ ምግብ ቤት እንሂድ!",
            "ïne rabäñ. ïne t’ämmañ. wädä mïgïb bet ïnnïhid!",
            "J’ai faim. J’ai soif. Allons au restaurant !"
          ],
          [
            "አልማዝ · Almaz",
            "ምግብ ቤት እዚህ አለ? ወይስ ወደ ከተማ እንሂድ?",
            "mïgïb bet ïzzih allä? wäyïss wädä kätäma ïnnïhid?",
            "Y a-t-il un restaurant ici ? Ou faut-il aller en ville ?"
          ],
          [
            "ሕይወት · Hiywät",
            "በዚች ከተማ ብዙ ምግብ ቤቶች አሉ።",
            "bäzzičč kätäma bïzu mïgïb betočč allu.",
            "Il y a beaucoup de restaurants dans cette ville."
          ],
          [
            "አልማዝ · Almaz",
            "እሺ፥ ወደ ከተማ እንሂድ – ጊዜ አለን? ከምሳ በኋላ ትምሕርት በስንት ሰዓት ነው?",
            "ïšši, wädä kätäma ïnnïhid – gize allän? kämïsa bähwala tïmhïrt bäsïntï säat näw?",
            "D’accord, allons en ville. Avons-nous le temps ? À quelle heure sont les cours après le déjeuner ?"
          ],
          [
            "ሕይወት · Hiywät",
            "ትምሕርት የለም። ስለዚህ ብዙ ጊዜ አለን!",
            "tïmhïrt yälläm. sïläzzih bïzu gize allän!",
            "Il n’y a pas de cours. Nous avons donc beaucoup de temps !"
          ],
          [
            "አልማዝ · Almaz",
            "ጥሩ ነው – ከተማውስ ወዴት በኩል ነው? እኔ አላውቅም።",
            "t’ïru näw – kätämawïss wädet bäkkul näw? ïne alawk’ïm.",
            "Très bien. Mais de quel côté est la ville ? Je ne sais pas."
          ],
          [
            "ሕይወት · Hiywät",
            "እዚያ ላይ አንድ ልጅ አለ። እንጠይቀው! ወንድም፥ ከተማው በዬት በኩል ነው? ሩቅ ነው? ጥሩ ምግብ ቤት ዬት አለ?",
            "ïzziya lay andï lïjj allä. ïnnït’äyyïk’äw! wändïmm, kätämaw bäyet bäkkul näw? ruk’ näw? t’ïru mïgïb bet yet allä?",
            "Il y a un garçon là-bas. Demandons-lui ! Dis donc, de quel côté est la ville ? Est-ce loin ? Où y a-t-il un bon restaurant ?"
          ],
          [
            "ልጅ · Lïjj",
            "እዚያ ታች ፖስታ ቤት አጠገብ ጥሩ ምግብ ቤት አለ። ሩቅ አይደለም፥ በጣም ቅርብ ነው። መጀመሪያ በስተቀኝ ከዚያም ወደ ግራ ይሂዱ።",
            "ïzziya tač posta bet at’ägäb t’ïru mïgïb bet allä. ruk’ aydälläm, bät’am k’ïrbï näw. mäjämmäriya bästäk’äñ, käzziyamm wädä gra yïhidu.",
            "Il y a un bon restaurant là-bas en bas, près de la poste. Ce n’est pas loin, c’est tout près. Allez d’abord à droite, puis à gauche."
          ],
          [
            "ሐይወት · Hiywät",
            "እግዜር ይስጥልኝ።",
            "ïgzer yïst’ïllïñ.",
            "Merci."
          ],
          [
            "አልማዝ · Almaz",
            "ይኸው! ምግብ ቤቱ እዚህ ነው …ኧረ! እምግብ ቤቱ ውስጥ ብዙ ሰው አለ። ቦታ የለም። ወደ ሌላ ምግብ ቤት እንሂድ!",
            "yïhäw! mïgïb betu ïzzih näw … ärä, ïmïgïb betu wïst’ bïzu säw allä. bota yälläm. wädä lela mïgïb bet ïnnïhid!",
            "Voilà le restaurant… Oh, il y a beaucoup de monde dans le restaurant ; il n’y a pas de place. Allons dans un autre restaurant !"
          ],
          [
            "ሕይወት · Hiywät",
            "እሺ፥ ይኸው፥ አሳላፊ እዚህ አለ። እንጠይቀው። ጋሼ ሌላ ምግብ ቤት በዚህ አካባቢ አለ?",
            "ïšši. yïhäw, asallafi ïzzih allä. ïnnït’äyyïk’äw! gašše, lela mïgïb bet bäzzih akkababi allä?",
            "D’accord. Voici un serveur. Demandons-lui. Monsieur, y a-t-il un autre restaurant dans les environs ?"
          ],
          [
            "አሳላፊ · Asallafi",
            "አለ። አዲስ ዓለም ምግብ ቤት ከሲኒማ ቤት በስተጀርባ ማዘጋጃ ቤት ፊት ለፊት አለ።",
            "allä. ‘Addis Aläm’ mïgïb bet käsinima bet bästäjärba mazzägaja bet fit läfit allä.",
            "Oui. Le restaurant « Nouveau Monde » se trouve derrière le cinéma, en face de la mairie."
          ],
          [
            "አልማዝ · Almaz",
            "አሁንስ እኔንም ራበኝ፥ ጠማኝም እንዲሁም ደከመኘ። ቶሎ ቶሎ እንሂድ!",
            "ahunïss ïnenïmm rabäñ, t’ämmañïmm ïndihumm däkkämäñ. tolo tolo ïnnïhid!",
            "Maintenant, moi aussi j’ai faim, j’ai soif et je suis fatiguée. Dépêchons-nous !"
          ]
        ]
      }
    ],
    "vocabularyGroups": [
      {
        "title": "Dialogue 1",
        "words": [
          [
            "ስሜ",
            "sïme",
            "Mon nom (ስም sïm : nom) ; autre manière de dire የኔ ስም."
          ],
          [
            "ጓደኛ",
            "gwaddäñña",
            "Ami, compagnon (ጓደኛዬ gwaddäññaye : mon ami)."
          ],
          [
            "ተማሪ",
            "tämari",
            "Étudiant (ተማሪዎች tämariwočč : étudiants)."
          ],
          [
            "አስተማሪ",
            "astämari",
            "Professeur, enseignant."
          ],
          [
            "ትምሕርት ቤት",
            "tïmhïrtï bet",
            "École (litt. maison d’étude). ትምሕርት : étude, leçon, cours ; parfois prononcé tïmïrt. ትምሕርት ቤቱ : l’école. Le ï bref évite la succession rt+b."
          ],
          [
            "አዲስ",
            "addis",
            "Nouveau"
          ],
          [
            "ጥሩ",
            "t’ïru",
            "Bon"
          ],
          [
            "አስቸጋሪ",
            "asčäggari",
            "Difficile"
          ],
          [
            "በጣም",
            "bät’am",
            "Très"
          ],
          [
            "ሰው",
            "säw",
            "Homme, personne"
          ],
          [
            "ሴት",
            "set",
            "Femme"
          ],
          [
            "ያስተምራሉ",
            "yastämïrallu",
            "Il enseigne (poli)"
          ],
          [
            "እንግሊዝኛ",
            "ïngïlizïñña",
            "Anglais (langue). እንግሊዝ ïngïliz : anglais ; እንግሊዛዊ ïngïlizawi : Anglais ; እንግሊዛዊት ïngïlizawit : Anglaise ; እንግሊዝ አገር ïngïliz agär : Angleterre."
          ],
          [
            "ቋንቋ",
            "k’wank’wa",
            "Langue"
          ],
          [
            "እንዴ",
            "ïnde",
            "Contradiction surprise ; አይደሉም እንዴ aydällum ïnde : certainement pas (registre poli)."
          ],
          [
            "ጸሐፊ",
            "s’ähafi",
            "Secrétaire"
          ],
          [
            "ሰዓት",
            "säat",
            "Heure, temps, midi, montre, horloge"
          ],
          [
            "ምሳ",
            "mïsa",
            "Déjeuner"
          ],
          [
            "አሁን",
            "ahun",
            "Maintenant"
          ],
          [
            "ክፍል",
            "kïfïl",
            "Classe, cours"
          ],
          [
            "ጊዜ",
            "gize",
            "Temps"
          ]
        ]
      },
      {
        "title": "Pronoms et formes verbales complémentaires",
        "words": [
          [
            "ያ",
            "ya",
            "Ce… là (masc.)"
          ],
          [
            "ያች / ያቺ",
            "yačč / yačči",
            "Cette… là (fém.)"
          ],
          [
            "ማን",
            "man",
            "Qui ?"
          ],
          [
            "ምን",
            "mïn",
            "Quoi ?"
          ],
          [
            "አይደለም",
            "aydälläm",
            "Il n’est pas ; ce n’est pas"
          ],
          [
            "አይደሉም",
            "aydällum",
            "Elle n’est pas (poli)"
          ]
        ]
      },
      {
        "title": "Dialogue 2",
        "words": [
          [
            "ምግብ ቤት",
            "mïgïb bet",
            "Restaurant, cantine"
          ],
          [
            "ምግብ ቤቱ",
            "mïgïb betu",
            "Le restaurant"
          ],
          [
            "ፖስታ ቤት",
            "posta bet",
            "Bureau de poste"
          ],
          [
            "ማዘጋጃ ቤት",
            "mazzägaja bet",
            "Mairie"
          ],
          [
            "ሲኒማ ቤት",
            "sinima bet",
            "Cinéma"
          ],
          [
            "ወይስ",
            "wäyïss",
            "Ou (question alternative ou supplémentaire)"
          ],
          [
            "ብዙ",
            "bïzu",
            "Beaucoup de, nombreux"
          ],
          [
            "እሺ",
            "ïšši",
            "D’accord !"
          ],
          [
            "ከተማ",
            "kätäma",
            "Ville"
          ],
          [
            "ከተማው",
            "kätämaw",
            "La ville"
          ],
          [
            "ልጅ",
            "lïjj",
            "Enfant, garçon, fille, fils ou fille (lien de parenté)"
          ],
          [
            "ሩቅ",
            "ruk’",
            "Loin, éloigné"
          ],
          [
            "ቅርብ",
            "k’ïrb",
            "Près, proche"
          ],
          [
            "መጀመሪያ",
            "mäjämmäriya",
            "D’abord"
          ],
          [
            "ቀኝ",
            "k’äñ",
            "Droite"
          ],
          [
            "ግራ",
            "gïra/gra",
            "Gauche"
          ],
          [
            "ይኸው",
            "yïhäw",
            "Le voilà !"
          ],
          [
            "ሌላ",
            "lela",
            "Autre"
          ],
          [
            "ኧረ",
            "ärä",
            "Oh ! Ah ! (surprise ou dépit) ; aussi እረ ïrä ou ኤረ erä. La lettre ኧ représente ici ä en début de mot."
          ],
          [
            "አሳላፊ",
            "asallafi",
            "Serveur"
          ],
          [
            "ጋሼ",
            "gašše",
            "Terme familier d’adresse à un homme plus âgé (litt. mon bouclier)."
          ],
          [
            "ወንድም",
            "wändïmm",
            "Terme familier d’adresse à un homme du même âge ou un peu plus jeune (litt. frère)."
          ],
          [
            "አካባቢ",
            "akkababi",
            "Environs, voisinage"
          ],
          [
            "ዓለም",
            "aläm",
            "Monde"
          ],
          [
            "እንዲሁም",
            "ïndihumm",
            "Et de même, et aussi"
          ],
          [
            "ቶሎ ቶሎ",
            "tolo tolo",
            "(Très) vite"
          ],
          [
            "እዚህ",
            "ïzzih",
            "Ici"
          ],
          [
            "እዚያ",
            "ïzziya",
            "Là-bas"
          ]
        ]
      },
      {
        "title": "Formes verbales",
        "words": [
          [
            "ራበኝ",
            "rabäñ",
            "J’ai faim (litt. cela m’affame)"
          ],
          [
            "ጠማኝ",
            "t’ämmañ",
            "J’ai soif (litt. cela m’assoiffe)"
          ],
          [
            "ደከመኝ",
            "däkkämäñ",
            "Je suis fatigué (litt. cela me fatigue)"
          ],
          [
            "እንሂድ",
            "ïnnïhid",
            "Allons-y !"
          ],
          [
            "እንጠይቀው",
            "ïnnït’äyyïk’äw",
            "Demandons-lui !"
          ],
          [
            "አላውቅም",
            "alawk’ïm",
            "Je ne sais pas"
          ],
          [
            "ይሂዱ",
            "yïhidu",
            "Allez (poli)"
          ]
        ]
      },
      {
        "title": "Prépositions",
        "words": [
          [
            "በ",
            "bä‑",
            "Dans, à, par"
          ],
          [
            "ከ",
            "kä‑",
            "De, depuis"
          ],
          [
            "እ",
            "ï‑",
            "Dans, à, vers"
          ],
          [
            "ወደ",
            "wädä",
            "Vers"
          ],
          [
            "ስለ",
            "sïlä",
            "Au sujet de, à cause de"
          ],
          [
            "ስለዚህ",
            "sïläzzih",
            "Donc, par conséquent (litt. à cause de ceci)"
          ],
          [
            "በስተ",
            "bästä",
            "En direction de"
          ],
          [
            "በስተጀርባ",
            "bästäjärba",
            "Derrière"
          ],
          [
            "በስተቀኝ",
            "bästäk’äñ",
            "À droite"
          ],
          [
            "በስተግራ",
            "bästägra",
            "À gauche"
          ]
        ]
      },
      {
        "title": "Postpositions",
        "words": [
          [
            "በኩል",
            "bäkkul",
            "En ce qui concerne, en direction de"
          ],
          [
            "በኋላ",
            "bähwala",
            "Après"
          ],
          [
            "ታች",
            "tač",
            "En bas"
          ],
          [
            "ላይ",
            "lay",
            "En haut, sur"
          ],
          [
            "አጠገብ",
            "at’ägäb",
            "À côté de"
          ],
          [
            "ውስጥ",
            "wïst’",
            "À l’intérieur"
          ],
          [
            "ፊት ለፊት",
            "fit läfit",
            "En face (litt. face à face)"
          ]
        ]
      },
      {
        "title": "Autres formes d’être et d’avoir",
        "words": [
          [
            "አለ",
            "allä",
            "Il y a"
          ],
          [
            "አሉ",
            "allu",
            "Il y a (pluriel)"
          ],
          [
            "የለም",
            "yälläm",
            "Il n’y a pas"
          ],
          [
            "የሉም",
            "yällum",
            "Il n’y a pas (pluriel)"
          ],
          [
            "አለን",
            "allän",
            "Nous avons"
          ]
        ]
      }
    ],
    "notes": [
      {
        "title": "Objectifs de l’unité",
        "text": "Poser des questions simples, mettre les noms au pluriel, employer les démonstratifs et situer des objets ou des lieux."
      },
      {
        "title": "Notes de prononciation et de transcription",
        "text": "Le ï ajouté devant une succession de consonnes facilite la prononciation, comme dans tïmhïrtï bet. Dans le premier dialogue, certaines consonnes čč manquent dans la translittération imprimée (par exemple naäw ou nauh) : les formes naččäw et naččuh sont rétablies à partir des tableaux de la méthode. La dernière réplique du deuxième dialogue est attribuée à Almaz dans le texte amharique et à Hiywet dans la traduction anglaise ; l’attribution de l’original est conservée."
      },
      {
        "title": "Compréhension et jeu de rôle",
        "text": "Le manuel prévoit une écoute après le premier dialogue (audio 1.12), un jeu de rôle après le deuxième (audio 1.15), puis une activité de compréhension (audio 1.16). Les numéros sont conservés à titre de repère ; les enregistrements du manuel ne sont pas joints."
      },
      {
        "title": "Expressions familières",
        "text": "En s’adressant à un homme de même âge ou plus jeune, ወንድም (wändïmm, « frère ») marque la familiarité. Pour un homme plus âgé, la méthode donne ጋሼ (gašše, « mon bouclier »). ኧረ (ärä) est une interjection de surprise ou de contrariété."
      }
    ],
    "grammar": [
      {
        "title": "L’ordre des mots",
        "text": "En amharique, le verbe est généralement le dernier élément de la phrase, même lorsque celle-ci est longue. Observez la place de ናቸው dans l’exemple.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "አቶ ከበደ የኛ አስተማሪ ናቸው",
            "ato Käbbädä yäñña astämari naččäw",
            "Monsieur Kebbede est notre professeur."
          ]
        ]
      },
      {
        "title": "Former une question",
        "text": "Les questions fermées ne modifient pas l’ordre des mots : une intonation montante suffit. On peut aussi ajouter ወይ (wäy) après le verbe ou le suffixe ‑ን (‑nï), surtout à l’écrit. Pour une question ouverte, le mot interrogatif précède généralement le verbe. Avec ነው, les formes ማነው et ምነው peuvent s’écrire en un mot (ነ se prononce alors ‑nnä‑).",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "ተማሪ ነው?",
            "tämari näw?",
            "Est-il étudiant ?"
          ],
          [
            "ተማሪ ነው።",
            "tämari näw.",
            "Il est étudiant."
          ],
          [
            "ጥሩ ነው ወይ?",
            "t’ïru näw wäy?",
            "Est-ce bon ?"
          ],
          [
            "ያ ሰው ማን ነው?",
            "ya säw man näw?",
            "Qui est cet homme ? (litt. Cet homme est qui ?)"
          ],
          [
            "ማነው",
            "mannäw",
            "Qui est-ce ?"
          ],
          [
            "ምነው",
            "mïnnäw",
            "Qu’est-ce que c’est ? Que se passe-t-il ? Parfois : pourquoi ?"
          ],
          [
            "ምንድን ነው / ምንድነው / ምንድር ነው",
            "mïndïnnäw / mïndïrnäw",
            "Qu’est-ce que c’est ?"
          ]
        ]
      },
      {
        "title": "Les mots interrogatifs",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "ማን",
            "man",
            "Qui ?"
          ],
          [
            "ምን",
            "mïn",
            "Quoi ?"
          ],
          [
            "ዬት / የት",
            "yet / yät",
            "Où ?"
          ],
          [
            "ከዬት",
            "käyet",
            "D’où ?"
          ],
          [
            "ወዴት",
            "wädet",
            "Vers où ?"
          ],
          [
            "መቼ",
            "mäče",
            "Quand ?"
          ],
          [
            "ለምን / ስለምን",
            "lämïn / sïlämïn",
            "Pourquoi ?"
          ],
          [
            "እንደምን / እንዴት",
            "ïndämïn / ïndet",
            "Comment ?"
          ],
          [
            "ስንት",
            "sïnt",
            "Combien ?"
          ],
          [
            "ትምህርት ቤቱ ዬት ነው?",
            "tïmhïrtï betu yet näw?",
            "Où est l’école ?"
          ],
          [
            "መቼ መጣህ?",
            "mäče mät’t’ah?",
            "Quand es-tu venu ?"
          ],
          [
            "እንደምን አደርክ?",
            "ïndämïn addärk?",
            "Comment as-tu passé la nuit ?"
          ],
          [
            "ከበደ ስለምን አልመጣም?",
            "Käbbädä sïlämïn almät’t’am?",
            "Pourquoi Kebbede n’est-il pas venu ?"
          ],
          [
            "ወዴት ትሔዳለህ?",
            "wädet tïhedalläh?",
            "Où vas-tu ?"
          ],
          [
            "ዋጋው ስንት ነው?",
            "wagaw sïntï näw?",
            "Quel est le prix ?"
          ]
        ]
      },
      {
        "title": "Le pluriel des noms",
        "text": "On ajoute ‑wočč aux noms se terminant par une voyelle et ‑očč aux noms se terminant par une consonne. On peut aussi supprimer la voyelle finale d’un nom avant d’ajouter ‑očč. Les nationalités en ‑awi forment leur pluriel en ‑awïyan.",
        "headers": [
          "Singulier",
          "Pluriel",
          "Français"
        ],
        "rows": [
          [
            "ተማሪ · tämari",
            "ተማሪዎች · tämariwočč",
            "Étudiants"
          ],
          [
            "አስተማሪ · astämari",
            "አስተማሪዎች · astämariwočč",
            "Professeurs"
          ],
          [
            "ጸሐፊ · s’ähafi",
            "ጸሐፊዎች · s’ähafiwočč",
            "Secrétaires"
          ],
          [
            "ቋንቋ · k’wank’wa",
            "ቋንቋዎች · k’wank’wawočč",
            "Langues"
          ],
          [
            "ጓደኛ · gwaddäñña",
            "ጓደኛዎች · gwaddäññawočč",
            "Compagnons"
          ],
          [
            "ቤት · bet",
            "ቤቶች · betočč",
            "Maisons"
          ],
          [
            "ሰው · säw",
            "ሰዎች · säwočč",
            "Personnes"
          ],
          [
            "ሴት · set",
            "ሴቶች · setočč",
            "Femmes"
          ],
          [
            "ሚስት · mist",
            "ሚስቶች · mistočč",
            "Épouses"
          ],
          [
            "አባት · abbat",
            "አባቶች · abbatočč",
            "Pères"
          ],
          [
            "ተማሪ · tämari",
            "ተማሮች · tämaročč",
            "Étudiants (autre forme)"
          ],
          [
            "ጓደኛ · gwaddäñña",
            "ጓደኞች · gwaddäññočč",
            "Amis (autre forme)"
          ],
          [
            "እንግሊዛዊ · ïngïlizawi",
            "እንግሊዛውያን · ïngïlizawïyan",
            "Anglais"
          ],
          [
            "ኢትዮጵያዊ · ityop’p’ïyawi",
            "ኢትዮጵያውያን · ityop’p’ïyawïyan",
            "Éthiopiens"
          ]
        ],
        "after": "የኛ አስተማሪዎች ኢትዮጵያውያን ናቸው (yäñña astämariwočč ityop’p’ïyawïyan naččäw) : nos professeurs sont éthiopiens. እኛ እንግሊዛውያን ነን (ïñña ïngïlizawïyan nän) : nous sommes anglais."
      },
      {
        "title": "Genre masculin et féminin",
        "text": "Il y a deux genres au singulier mais un seul au pluriel. Les noms suivent souvent le genre naturel ; les objets inanimés sont généralement masculins. Le soleil (ፀሐይ), le pays (አገር), la ville (ከተማ) et la voiture (መኪና) peuvent être au féminin.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "ያቺ ሴት",
            "yačči set",
            "Cette femme-là"
          ],
          [
            "ያ ሰው",
            "ya säw",
            "Cet homme-là"
          ],
          [
            "ያ መጽሐፍ",
            "ya mäs’haf",
            "Ce livre-là"
          ],
          [
            "ይቺ መኪና የኔ ናት",
            "yïčči mäkina yäne nat",
            "Cette voiture est la mienne."
          ],
          [
            "ይች አገር ቆንጆ ነች",
            "yïčč agär k’onjo näčč",
            "Ce pays est beau."
          ]
        ]
      },
      {
        "title": "Démonstratifs : ce, cette et ces",
        "text": "Les démonstratifs marquent le genre au singulier et le nombre au pluriel, contrairement aux adjectifs qui ne changent pas selon le genre.",
        "headers": [
          "Genre / nombre",
          "Éloigné",
          "Proche"
        ],
        "rows": [
          [
            "Masculin",
            "ያ · ya",
            "ይህ · yïh"
          ],
          [
            "Féminin",
            "ያች / ያቺ · yačč / yačči",
            "ይች / ይቺ · yïčč / yïčči"
          ],
          [
            "Pluriel",
            "እነዚያ · ïnnäzziya",
            "እነዚህ · ïnnäzzih"
          ]
        ],
        "after": "Exemples : ይህ ቤት (yïh bet) cette maison-ci ; ይቺ አስተማሪ (yïčči astämari) cette enseignante-ci ; እነዚህ ተማሪዎች (ïnnäzzih tämariwočč) ces étudiants-ci ; ይህ ጥሩ ሰው (yïh t’ïru säw) ce brave homme ; ይቺ ጥሩ ሴት (yïčči t’ïru set) cette brave femme ; እነዚህ ጥሩዎች ሰዎች (ïnnäzzih t’ïruwočč säwočč) ces bonnes personnes ; እነዚህ ቆንጆዎች ሴቶች (ïnnäzzih k’onjowočč setočč) ces belles femmes."
      },
      {
        "title": "Démonstratifs précédés d’une préposition",
        "text": "Après une préposition comme በ, ከ ou ወደ, les démonstratifs singuliers prennent les formes suivantes ; les formes plurielles ne changent pas.",
        "headers": [
          "Forme simple",
          "Après préposition",
          "Translittération"
        ],
        "rows": [
          [
            "ይህ",
            "ዚህ",
            "zzih"
          ],
          [
            "ይቺ / ይች",
            "ዚቺ / ዚች",
            "zzičči / zzičč"
          ],
          [
            "ያ",
            "ዚያ",
            "zziya"
          ],
          [
            "ያቺ / ያች",
            "ዚያቺ / ዚያች",
            "zziyačči / zziyačč"
          ],
          [
            "እነዚህ / እነዚያ",
            "Inchangés",
            "ïnnäzzih / ïnnäzziya"
          ]
        ],
        "after": "በዚህ ቤት (bäzzih bet) dans cette maison ; ከዚያች ቆንጆ ሴት (käzziyačč k’onjo set) de cette belle femme-là ; በ(እ)ነዚህ ትምሕርት ቤቶች (bännäzzih tïmhïrtï betočč) dans ces écoles."
      },
      {
        "title": "L’accord des adjectifs au pluriel",
        "text": "L’adjectif qualifiant un nom pluriel peut lui aussi prendre ‑(w)očč, mais l’accord en nombre est facultatif.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "አስቸጋሪዎች ቋንቋዎች",
            "asčäggariwočč k’wank’wawočč",
            "Des langues difficiles"
          ],
          [
            "ቆንጆች ሴቶች",
            "k’onjočč setočč",
            "De belles femmes"
          ],
          [
            "ብርቱዎች ተማሪዎች / ብርቱ ተማሪዎች",
            "bïrtuwočč tämariwočč / bïrtu tämariwočč",
            "Des étudiants travailleurs"
          ],
          [
            "እነዚህ ተማሪዎች ብርቱ ናቸው / እነዚህ ተማሪዎች ብርቱዎች ናቸው",
            "ïnnäzzih tämariwočč bïrtu naččäw / ïnnäzzih tämariwočč bïrtuwočč naččäw",
            "Ces étudiants sont travailleurs."
          ]
        ]
      },
      {
        "title": "Dire non",
        "text": "Alors que አዎ (awo) signifie oui, le non se rend souvent par la forme négative d’être accordée avec le sujet. አይደሉም (aydällum) correspond à « elle n’est pas » au registre poli ; አይደለም (aydälläm) à « il/ce n’est pas ». Tous les verbes possèdent une forme négative."
      },
      {
        "title": "Prépositions et postpositions",
        "text": "Les équivalents des prépositions françaises peuvent se placer avant ou après le nom ; on associe souvent une préposition et une postposition. Dans la langue parlée, la préposition peut être omise. Les noms de lieux peuvent s’utiliser sans préposition pour dire « à » ou « vers ». Les prépositions monosyllabiques s’écrivent attachées au mot suivant. Les prépositions de plusieurs syllabes peuvent être attachées ou séparées.",
        "headers": [
          "Amharique",
          "Translittération",
          "Sens"
        ],
        "rows": [
          [
            "በ",
            "bä",
            "Dans, à, avec, par (instrument)"
          ],
          [
            "ከ",
            "kä",
            "De, vers, avec, par, que (comparaison)"
          ],
          [
            "ለ",
            "lä",
            "À, pour (destinataire, bénéficiaire)"
          ],
          [
            "እ",
            "ï",
            "Vers, à"
          ],
          [
            "ወደ",
            "wädä",
            "Vers"
          ],
          [
            "እስከ",
            "ïskä",
            "Jusqu’à, jusqu’en"
          ],
          [
            "እንደ",
            "ïndä",
            "Comme"
          ],
          [
            "ስለ",
            "sïlä",
            "Au sujet de, à cause de"
          ],
          [
            "ያለ",
            "yalä",
            "Sans"
          ],
          [
            "በስተቀኝ",
            "bästäk’äñ",
            "À droite"
          ],
          [
            "በስተግራ",
            "bästägra",
            "À gauche"
          ],
          [
            "በስተኋላ",
            "bästähwala",
            "À l’arrière"
          ],
          [
            "በስተጀርባ",
            "bästäjärba",
            "Derrière"
          ],
          [
            "በስተዚህ",
            "bästäzzih",
            "Dans cette direction"
          ],
          [
            "በስተዚያ",
            "bästäzziya",
            "Dans cette direction-là"
          ]
        ],
        "after": "Exemples : እምግብ ቤቱ ውስጥ (ïmïgïb betu wïst’) à l’intérieur du restaurant ; ፖስታ ቤት አጠገብ (posta bet at’ägäb) près de la poste ; ሎንዶን እኖራለሁ (London ïnorallähw) j’habite à Londres ; አዲስ አበባ እንሂድ (Addis Abäba ïnnïhid) allons à Addis-Abeba. La hiérarchie des voyelles s’applique aussi aux prépositions : ከኔ (käne) de moi ; ወደ አዲስ አበባ / ወዳዲስ አበባ (wädä Addis Abäba / wäd-Addis Abäba) vers Addis-Abeba ; ለአልማዝ / ላልማዝ (lä-Almaz / l-Almaz) pour Almaz."
      },
      {
        "title": "Postpositions usuelles",
        "headers": [
          "Amharique",
          "Translittération",
          "Sens"
        ],
        "rows": [
          [
            "ውስጥ",
            "wïst’",
            "Dedans"
          ],
          [
            "ውጭ",
            "wïč’č’",
            "Dehors"
          ],
          [
            "ላይ",
            "lay",
            "Sur"
          ],
          [
            "ታች",
            "tač",
            "Sous"
          ],
          [
            "ጋር",
            "gar",
            "Avec (accompagnement ; associé à ከ‑)"
          ],
          [
            "ዘንድ",
            "zänd",
            "Chez"
          ],
          [
            "በኋላ",
            "bähwala",
            "Derrière, après"
          ],
          [
            "በፊት",
            "bäfit",
            "Devant, avant"
          ],
          [
            "በቤት ውስጥ",
            "bäbet wïst’",
            "À l’intérieur de la maison"
          ],
          [
            "በጠረጴዛ ላይ",
            "bät’äräp’eza lay",
            "Sur la table"
          ],
          [
            "ከቤት ውስጥ",
            "käbet wïst’",
            "Depuis l’intérieur de la maison"
          ],
          [
            "ከጠረጴዛ ላይ",
            "kät’äräp’eza lay",
            "Du dessus de la table"
          ],
          [
            "እቤት ውስጥ",
            "ïbet wïst’",
            "Dans la maison"
          ],
          [
            "ከተማሮች ጋር",
            "kätämaročč gar",
            "Avec les étudiants"
          ],
          [
            "አልማዝ ጋር",
            "Almaz gar",
            "Avec Almaz"
          ]
        ]
      },
      {
        "title": "Être dans un lieu : አለ et ነው",
        "text": "አለ exprime l’existence (« il y a ») ou la présence dans un lieu. ነው peut aussi exprimer la présence si le lieu est explicitement mentionné.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "በቤት ውስጥ ብዙ ሰው አለ",
            "bäbet wïst’ bïzu säw allä",
            "Il y a beaucoup de monde dans la maison."
          ],
          [
            "አልማዝ እቤት አለች",
            "Almaz ïbet alläčč",
            "Almaz est chez elle."
          ],
          [
            "ተማሮቹ እሲኒማ ቤት አሉ",
            "tämaročču ïsinima bet allu",
            "Les étudiants sont au cinéma."
          ],
          [
            "አልማዝ እቤት ነች",
            "Almaz ïbet näčč",
            "Almaz est chez elle."
          ],
          [
            "ተማሮቹ እሲኒማ ቤት ናቸው",
            "tämaročču ïsinima bet naččäw",
            "Les étudiants sont au cinéma."
          ]
        ]
      },
      {
        "title": "Conjugaison de አለ",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "አለሁ",
            "allähw (écrit allähu)",
            "Je suis"
          ],
          [
            "አለህ",
            "alläh",
            "Tu es (masc.)"
          ],
          [
            "አለሽ",
            "alläš",
            "Tu es (fém.)"
          ],
          [
            "አለ",
            "allä",
            "Il est, il y a (masc.)"
          ],
          [
            "አለች",
            "alläčč",
            "Elle est, il y a (fém.)"
          ],
          [
            "አለን",
            "allän",
            "Nous sommes"
          ],
          [
            "አላችሁ",
            "allaččuh (écrit allaččïhu)",
            "Vous êtes (familier pluriel)"
          ],
          [
            "አሉ",
            "allu",
            "Ils sont, il y a (pluriel) ; il/elle/vous est/êtes (poli)"
          ]
        ],
        "after": "La base allä‑ reçoit les terminaisons suivantes : ‑hw, ‑h, ‑š, ‑ä, ‑äčč, ‑n, ‑aččuh, ‑u. Le dernier ä de la base disparaît devant ‑u ; un seul ä est conservé devant ‑ä et ‑äčč. En fin de mot, ‑hw et ‑aččuh se prononcent autrement que leur orthographe, sauf lorsqu’un suffixe les suit. Tous les verbes sauf ነው utilisent la troisième personne plurielle dans le registre de politesse."
      },
      {
        "title": "Formes négatives de አለ et de ነው",
        "text": "Les bases négatives የለ et አይደለ reçoivent les mêmes terminaisons personnelles que አለ, suivies du suffixe ‑ም.",
        "headers": [
          "Personne",
          "የለ + terminaison + ም",
          "አይደለ + terminaison + ም"
        ],
        "rows": [
          [
            "Je",
            "የለሁም · yällähum",
            "አይደለሁም · aydällähum"
          ],
          [
            "Tu (masc.)",
            "የለህም · yällähïm",
            "አይደለህም · aydällähïm"
          ],
          [
            "Tu (fém.)",
            "የለሽም · yälläšïm",
            "አይደለሽም · aydälläšïm"
          ],
          [
            "Il",
            "የለም · yälläm",
            "አይደለም · aydälläm"
          ],
          [
            "Elle",
            "የለችም · yälläččïm",
            "አይደለችም · aydälläččïm"
          ],
          [
            "Nous",
            "የለንም · yällänïm",
            "አይደለንም · aydällänïm"
          ],
          [
            "Vous (familier pluriel)",
            "የላችሁም · yällaččïhum",
            "አይደላችሁም · aydällaččïhum"
          ],
          [
            "Ils/elles ; poli",
            "የሉም · yällum",
            "አይደሉም · aydällum"
          ]
        ]
      },
      {
        "title": "Écriture : les consonnes géminées",
        "text": "Les doubles consonnes ne sont généralement pas représentées dans le fidäl : እነዚህ (ïnnäzzih) n’a qu’un ነ et un ዚ, እስዋ (ïsswa) un seul ስ, አባት (abbat) un seul ባ. Lorsque deux consonnes identiques se suivent à l’écrit, la première au sixième ordre, le ï les sépare (ትልልቅ tïlïllïk’, አባርሬ abbarïrre). La gémination change parfois complètement le sens.",
        "headers": [
          "Fidäl",
          "Consonne simple",
          "Consonne doublée"
        ],
        "rows": [
          [
            "አለ",
            "alä – il a dit",
            "allä – il y a"
          ],
          [
            "ገና",
            "gäna – encore",
            "gänna – Noël"
          ],
          [
            "ዋና",
            "wana – natation",
            "wanna – important"
          ],
          [
            "ይገባል",
            "yïgäbal – il entre",
            "yïggäbbal – c’est juste"
          ],
          [
            "መፈለግ",
            "mäfälläg – vouloir",
            "mäffäläg – être désiré"
          ],
          [
            "በሉ",
            "bälu – dites !",
            "bällu – ils ont mangé"
          ],
          [
            "አባይ",
            "abay – menteur",
            "abbay – le Nil Bleu"
          ]
        ],
        "after": "Apprenez soigneusement la présence ou l’absence de double consonne pour chaque nouveau mot et chaque forme grammaticale."
      }
    ],
    "exercises": [
      {
        "title": "1 · Mettre au pluriel",
        "instruction": "Réécrivez les phrases au pluriel. Exemple : ይህ ቤት ትልቅ ነው → እነዚህ ቤቶች ትልቅ ናቸው.",
        "rows": [
          [
            "ይች ሴት የኔ እኅት ናት።",
            "እነዚህ ሴቶች የኔ እኅቶች ናቸው ።"
          ],
          [
            "እኔ ተማሪ ነኝ።",
            "እኛ ተማሪዎች ነን ።"
          ],
          [
            "እሱ አስተማሪ ነው።",
            "እነርሱ አስተማሪዎች ናቸው ።"
          ],
          [
            "እርስዋ አስተማሪ ነች።",
            "እነርሱ አስተማሪዎች ናቸው ።"
          ],
          [
            "አንቺ ቆንጆ ልጃገረድ ነሽ።",
            "እናንተ ቆንጆ ልጃገረዶች ናችሁ ።"
          ],
          [
            "የኔ አስተማሪ ኢትዮጵያዊ ናቸው።",
            "የኔ አስተማሪዎች ኢትዮጵያውያን ናቸው ።"
          ]
        ]
      },
      {
        "title": "2 · Compréhension du dialogue",
        "instruction": "Répondez en amharique aux questions suivantes.",
        "rows": [
          [
            "መላኩ ተማሪ ነው?",
            "አዎ፥ መላኩ ተማሪ ነው ።"
          ],
          [
            "የንግሊዝኛ ቋንቋ ቀላል ነው ወይስ አስቸጋሪ?",
            "የእንግሊዝኛ ቋንቋ በጣም አስቸጋሪ ነው ።"
          ],
          [
            "ወይዘሮ ፀሐይ አስተማሪ ናት?",
            "አይደለችም ፥ የትምሕርት ቤቱ ጸሐፊ ናት ።"
          ],
          [
            "አሁን የምሳ ሰዓት ነው?",
            "አዎ ፥ የምሳ ሰዓት ነው ።"
          ],
          [
            "ሕይወት የአልማዝ ጓደኛ ናት?",
            "አዎ ፥ የአልማዝ ጓደኛ ናት ።"
          ],
          [
            "አቶ ከበደ ጸሐፊ ናቸው?",
            "አይደሉም ፥ አስተማሪ ናቸው ።"
          ]
        ]
      },
      {
        "title": "3 · Les démonstratifs",
        "instruction": "Complétez avec les formes correctes du démonstratif. Le corrigé donne parfois la forme complète préfixée.",
        "rows": [
          [
            "አቶ ከበደ በ __________ ትምሕርት ቤት አስተማሪ ናቸው።",
            "በዚህ / በዚያ"
          ],
          [
            "__________ ሴት የኔ ሚስት ነች።",
            "ይች / ያች"
          ],
          [
            "ዬት ነው? እ __________ ነው።",
            "እዚህ / እዚያ"
          ],
          [
            "__________ ሰዎች ጥሩዎች ናቸው።",
            "እነዚህ / እነዚያ"
          ],
          [
            "ከ __________ ብርቱ ተማሪ ጋር ይሂዱ!",
            "ከዚህ / ከዚያ"
          ]
        ]
      },
      {
        "title": "4 · Passer à la forme négative",
        "instruction": "Mettez les phrases à la forme négative. Exemple : አልማዝ እቤት አለች → አልማዝ እቤት የለችም.",
        "rows": [
          [
            "ያች ሴት ወይዘሮ ሕይወት ናት?",
            "ያች ሴት ወይዘሮ ሕይወት አይደለችም?"
          ],
          [
            "እነዚህ ተማሪዎች እንግሊዛውያን ናቸው ።",
            "እነዚህ ተማሪዎች እንግሊዛውያን አይደሉም ።"
          ],
          [
            "ወንድሜ እትምህርት ቤት አለ ።",
            "ወንድሜ እትምህርት ቤት የለም ።"
          ],
          [
            "እሱ የተረፈ አባት ነው?",
            "እሱ የተረፈ አባት አይደለም?"
          ],
          [
            "አሁን ጊዜ አለ ።",
            "አሁን ጊዜ የለም ።"
          ],
          [
            "እሲኒማ ቤት አለን ።",
            "እሲኒማ ቤት የለንም ።"
          ]
        ]
      },
      {
        "title": "5 · Accord du verbe",
        "instruction": "Réécrivez les phrases pour que les verbes entre parenthèses s’accordent avec le sujet.",
        "rows": [
          [
            "እነዚህ መጽሐፎች (አይደለም) ።",
            "አይደሉም"
          ],
          [
            "ብዙዎች ሰዎች እዚህ (አለ) ።",
            "አሉ"
          ],
          [
            "እናንተ ጥሩዎች ልጆች (ነው) ።",
            "ናችሁ"
          ],
          [
            "አልማዝና ሕይወት ተማሪዎች (አይደለም) ።",
            "አይደሉም"
          ],
          [
            "አቶ መላኩ፥ እንደምን (አለ)?",
            "አሉ"
          ],
          [
            "ከሲኒማ ቤት በስተኋላ ብዙዎች ቤቶች (አለ) ።",
            "አሉ"
          ],
          [
            "አንቺ ደህና (ነው)? አዎ፥ እግዜር ይመስገን ደህና (ነው) ።",
            "ነሽ – ነኝ"
          ],
          [
            "እኔና ውንድሜ ተማሮች (አይደለም) ።",
            "አይደለንም"
          ],
          [
            "ልጆች እዚህ (የለም) ።",
            "የሉም"
          ],
          [
            "አንተ ጥሩ ልጅ (አይደለም) ።",
            "አይደለህም"
          ]
        ]
      },
      {
        "title": "6 · Les adjectifs contraires",
        "instruction": "Associez chaque adjectif à son contraire parmi : ቀላል · መጥፎ · ሩቅ · አሮጌ · ትንሽ.",
        "rows": [
          [
            "ጥሩ",
            "መጥፎ"
          ],
          [
            "ትልቅ",
            "ትንሽ"
          ],
          [
            "አዲስ",
            "አሮጌ"
          ],
          [
            "አስቸጋሪ",
            "ቀላል"
          ],
          [
            "ቅርብ",
            "ሩቅ"
          ]
        ]
      },
      {
        "title": "7 · Localisation",
        "instruction": "Répondez avec les expressions suivantes : እቤት፥ ከከተማ ሩቅ፥ ከማዘጋጃ ቤት በስተቀኝ፥ እዚህ ታች፥ በጠረጴዛ ላይ፥ እትምህርት ቤት፥ ከቴያትር ፊት ለፊት፥ እቤት ውስጥ፥. Exemple : ተማሮች ዬት ናቸው? → እትምህርት ቤት ናቸው ።",
        "rows": [
          [
            "የኔ መጽሐፍ ዬት ነው?",
            "በጠረጴዛ ላይ ነው ።"
          ],
          [
            "አንድ ጥሩ ምግብ ቤት ዬት አለ?",
            "እዚህ ታች ጥሩ ምግብ ቤት አለ ።"
          ],
          [
            "ያንቺ ቤት ቅርብ ነው? አይደለም፥ __________",
            "አይደለም ፥ ከከተማ ሩቅ ነው ።"
          ],
          [
            "ፖስታ ቤት በስተግራ ነው? አይደለም፥ __________",
            "አይደለም ፥ ከማዘጋጃ ቤት በስተቀኝ ነው ።"
          ],
          [
            "በዚህ ከተማ ባንክ አለ?",
            "አዎ ፥ ከቴያትር ፊት ለፊት ባንክ አለ ።"
          ],
          [
            "አልማዝና መላኩ ዬት ናቸው?",
            "እትምህርት ቤት ናቸው ።"
          ],
          [
            "ጠረጴዛ ዬት ነው?",
            "እቤት ውስጥ ነው ።"
          ],
          [
            "አልማዝና ከበደ ዬት ናቸው?",
            "እቤት ናቸው ።"
          ]
        ]
      },
      {
        "title": "8 · Écrire en fidäl",
        "instruction": "Réécrivez les mots translittérés en écriture éthiopienne. Le corrigé imprimé déplace ቁጣ dans la série et présente quelques différences avec la transcription ; les réponses sont associées aux mots correspondants.",
        "rows": [
          [
            "wäddo",
            "ወዶ"
          ],
          [
            "säñño",
            "ሰኞ"
          ],
          [
            "hïzb",
            "ሕዝብ"
          ],
          [
            "azzo",
            "አዞ"
          ],
          [
            "assab",
            "አሳብ"
          ],
          [
            "mällïso",
            "መልሶ"
          ],
          [
            "k’ät’t’ïlo",
            "ቀጥሎ"
          ],
          [
            "bärr",
            "በር"
          ],
          [
            "zär",
            "ዘር"
          ],
          [
            "gïmmaš",
            "ግማሽ"
          ],
          [
            "wanna",
            "ዋና"
          ],
          [
            "agäññä",
            "አገኘ"
          ],
          [
            "ïsat",
            "እሳት"
          ],
          [
            "gazet’a",
            "ጋዜጣ"
          ],
          [
            "k’ut’t’a",
            "ቁጣ"
          ],
          [
            "mäto",
            "መቶ"
          ],
          [
            "gänna",
            "ገና"
          ],
          [
            "gäna",
            "ገና"
          ],
          [
            "duda",
            "ዱዳ"
          ],
          [
            "rädda",
            "ረዳ"
          ],
          [
            "s’ät’t’ïta",
            "ሰጥታ (forme du corrigé)"
          ],
          [
            "ïttïm",
            "እትም"
          ],
          [
            "ayyale",
            "አያሌ"
          ],
          [
            "tïnnïš",
            "ትንሽ"
          ],
          [
            "t’ïnt",
            "ጥንት"
          ],
          [
            "tïrf",
            "ትርፍ"
          ],
          [
            "tärräfä",
            "ተረፈ"
          ],
          [
            "gabïa",
            "ጋብቻ (forme du corrigé ; la transcription imprimée paraît incomplète)"
          ],
          [
            "t’äk’lalla",
            "ጠቅላላ"
          ],
          [
            "lela",
            "ሌላ"
          ],
          [
            "hïggu",
            "ሕጉ"
          ],
          [
            "tïgu",
            "ትጉ"
          ]
        ]
      },
      {
        "title": "9 · Écriture",
        "instruction": "Entraînez-vous à recopier les dialogues de cette unité.",
        "rows": [
          [
            "Recopiez les deux dialogues.",
            null
          ]
        ]
      }
    ],
    "dialogue": [
      [
        "መላኩ · Mälaku",
        "ጤና ይስጥልኝ ። ስሜ መላኩ ነው። የናንተስ?",
        "t’ena yïst’ïllïñ. sïme Mälaku näw. yännantäss?",
        "Bonjour ! Je m’appelle Melaku. Et vous, quels sont vos prénoms ?"
      ],
      [
        "ሕይወት · Hiywät",
        "የኔ ስም ሕይወት ነው ፥ የሷ የጓደኛዬ ስም አልማዝ ነው ። እኔ ተማሪ ነኝ ። አንተስ ፥ ተማሪ ነህ?",
        "yäne sïm Hïywät näw, yässwa yägwaddäññaye sïm Almaz näw. ïne tämari näñ. antäss, tämari näh?",
        "Je m’appelle Hiywet, et mon amie s’appelle Almaz. Je suis étudiante. Et toi, es-tu étudiant ?"
      ],
      [
        "መላኩ · Mälaku",
        "አዎ ፥ እኔም ተማሪ ነኝ ። እናንተ አዲስ ተማሪዎች ናችሁ?",
        "awo, ïnemm tämari näñ. ïnnantä addis tämariwočč naččuh?",
        "Oui, je suis étudiant moi aussi. Vous êtes de nouvelles étudiantes ?"
      ],
      [
        "ሕይወት · Hiywät",
        "አዎ ፥ አዲስ ተማሪዎች ነን ። ያ ሰው ማን ነው? ተማሪ ነው?",
        "awo, addis tämariwočč nän. ya säw man näw? tämari näw?",
        "Oui, nous sommes nouvelles. Qui est cet homme ? Est-il étudiant ?"
      ],
      [
        "መላኩ · Mälaku",
        "ኧኧ – እሳቸው አቶ ከበደ ናቸው ። የኛ አስተማሪ ናቸው ።",
        "ä-ä – ïssaččäw ato Käbbädä naččäw. yäñña astämari naččäw.",
        "Ha-ha, c’est Monsieur Kebbede. C’est notre professeur."
      ],
      [
        "ሕይወት · Hiywät",
        "ጥሩ አስተማሪ ናቸው?",
        "t’ïru astämari naččäw?",
        "Est-ce un bon professeur ?"
      ],
      [
        "መላኩ · Mälaku",
        "አዎ ፥ በጣም ጥሩ አስተማሪ ናቸው ።",
        "awo, bät’am t’ïru astämari naččäw.",
        "Oui, c’est un très bon professeur."
      ],
      [
        "ሕይወት · Hiywät",
        "እሳቸው ምን ያስተምራሉ?",
        "ïssaččäw mïn yastämïrallu?",
        "Quelle matière enseigne-t-il ?"
      ],
      [
        "መላኩ · Mälaku",
        "የንግሊዝኛ ቋንቋ አስተማሪ ናቸው ። የንግሊዝኛ ቋንቋ በጣም አስቸጋሪ ነው ።",
        "yängïlizïñña k’wank’wa astämari naččäw. yängïlizïñña k’wank’wa bät’am asčäggari näw.",
        "Il est professeur d’anglais. La langue anglaise est très difficile !"
      ],
      [
        "ሕይወት · Hiywät",
        "ያችስ ሴት? ማን ናት? እስዋም አስተማሪ ናት?",
        "yaččïss set? man nat? ïsswamm astämari nat?",
        "Et cette femme ? Qui est-elle ? Est-elle aussi professeure ?"
      ],
      [
        "መላኩ · Mälaku",
        "አይደሉም እንዴ! ወይዘሮ ፀሐይ ናቸው ፤ የትምሕርት ቤቱ ጸሐፊ ናቸው ።",
        "aydällum ïnde! Wäyzäro S’ähay naččäw. yätïmhïrtï betu s’ähafi naččäw.",
        "Mais non, certainement pas ! C’est Madame Tsehay. Elle est secrétaire de l’école."
      ],
      [
        "ሕይወት · Hiywät",
        "አሁን የክፍል ጊዜ ነው?",
        "ahun yäkïfïl gize näw?",
        "Est-ce l’heure du cours maintenant ?"
      ],
      [
        "መላኩ · Mälaku",
        "አይደለም ፥ የምሳ ሰዓት ነው!",
        "aydälläm, yämïsa säat näw!",
        "Non, c’est l’heure du déjeuner !"
      ],
      [
        "ሕይወት · Hiywät",
        "እኔ ራበኝ። እኔ ጠማኝ። ወደ ምግብ ቤት እንሂድ!",
        "ïne rabäñ. ïne t’ämmañ. wädä mïgïb bet ïnnïhid!",
        "J’ai faim. J’ai soif. Allons au restaurant !"
      ],
      [
        "አልማዝ · Almaz",
        "ምግብ ቤት እዚህ አለ? ወይስ ወደ ከተማ እንሂድ?",
        "mïgïb bet ïzzih allä? wäyïss wädä kätäma ïnnïhid?",
        "Y a-t-il un restaurant ici ? Ou faut-il aller en ville ?"
      ],
      [
        "ሕይወት · Hiywät",
        "በዚች ከተማ ብዙ ምግብ ቤቶች አሉ።",
        "bäzzičč kätäma bïzu mïgïb betočč allu.",
        "Il y a beaucoup de restaurants dans cette ville."
      ],
      [
        "አልማዝ · Almaz",
        "እሺ፥ ወደ ከተማ እንሂድ – ጊዜ አለን? ከምሳ በኋላ ትምሕርት በስንት ሰዓት ነው?",
        "ïšši, wädä kätäma ïnnïhid – gize allän? kämïsa bähwala tïmhïrt bäsïntï säat näw?",
        "D’accord, allons en ville. Avons-nous le temps ? À quelle heure sont les cours après le déjeuner ?"
      ],
      [
        "ሕይወት · Hiywät",
        "ትምሕርት የለም። ስለዚህ ብዙ ጊዜ አለን!",
        "tïmhïrt yälläm. sïläzzih bïzu gize allän!",
        "Il n’y a pas de cours. Nous avons donc beaucoup de temps !"
      ],
      [
        "አልማዝ · Almaz",
        "ጥሩ ነው – ከተማውስ ወዴት በኩል ነው? እኔ አላውቅም።",
        "t’ïru näw – kätämawïss wädet bäkkul näw? ïne alawk’ïm.",
        "Très bien. Mais de quel côté est la ville ? Je ne sais pas."
      ],
      [
        "ሕይወት · Hiywät",
        "እዚያ ላይ አንድ ልጅ አለ። እንጠይቀው! ወንድም፥ ከተማው በዬት በኩል ነው? ሩቅ ነው? ጥሩ ምግብ ቤት ዬት አለ?",
        "ïzziya lay andï lïjj allä. ïnnït’äyyïk’äw! wändïmm, kätämaw bäyet bäkkul näw? ruk’ näw? t’ïru mïgïb bet yet allä?",
        "Il y a un garçon là-bas. Demandons-lui ! Dis donc, de quel côté est la ville ? Est-ce loin ? Où y a-t-il un bon restaurant ?"
      ],
      [
        "ልጅ · Lïjj",
        "እዚያ ታች ፖስታ ቤት አጠገብ ጥሩ ምግብ ቤት አለ። ሩቅ አይደለም፥ በጣም ቅርብ ነው። መጀመሪያ በስተቀኝ ከዚያም ወደ ግራ ይሂዱ።",
        "ïzziya tač posta bet at’ägäb t’ïru mïgïb bet allä. ruk’ aydälläm, bät’am k’ïrbï näw. mäjämmäriya bästäk’äñ, käzziyamm wädä gra yïhidu.",
        "Il y a un bon restaurant là-bas en bas, près de la poste. Ce n’est pas loin, c’est tout près. Allez d’abord à droite, puis à gauche."
      ],
      [
        "ሐይወት · Hiywät",
        "እግዜር ይስጥልኝ።",
        "ïgzer yïst’ïllïñ.",
        "Merci."
      ],
      [
        "አልማዝ · Almaz",
        "ይኸው! ምግብ ቤቱ እዚህ ነው …ኧረ! እምግብ ቤቱ ውስጥ ብዙ ሰው አለ። ቦታ የለም። ወደ ሌላ ምግብ ቤት እንሂድ!",
        "yïhäw! mïgïb betu ïzzih näw … ärä, ïmïgïb betu wïst’ bïzu säw allä. bota yälläm. wädä lela mïgïb bet ïnnïhid!",
        "Voilà le restaurant… Oh, il y a beaucoup de monde dans le restaurant ; il n’y a pas de place. Allons dans un autre restaurant !"
      ],
      [
        "ሕይወት · Hiywät",
        "እሺ፥ ይኸው፥ አሳላፊ እዚህ አለ። እንጠይቀው። ጋሼ ሌላ ምግብ ቤት በዚህ አካባቢ አለ?",
        "ïšši. yïhäw, asallafi ïzzih allä. ïnnït’äyyïk’äw! gašše, lela mïgïb bet bäzzih akkababi allä?",
        "D’accord. Voici un serveur. Demandons-lui. Monsieur, y a-t-il un autre restaurant dans les environs ?"
      ],
      [
        "አሳላፊ · Asallafi",
        "አለ። አዲስ ዓለም ምግብ ቤት ከሲኒማ ቤት በስተጀርባ ማዘጋጃ ቤት ፊት ለፊት አለ።",
        "allä. ‘Addis Aläm’ mïgïb bet käsinima bet bästäjärba mazzägaja bet fit läfit allä.",
        "Oui. Le restaurant « Nouveau Monde » se trouve derrière le cinéma, en face de la mairie."
      ],
      [
        "አልማዝ · Almaz",
        "አሁንስ እኔንም ራበኝ፥ ጠማኝም እንዲሁም ደከመኘ። ቶሎ ቶሎ እንሂድ!",
        "ahunïss ïnenïmm rabäñ, t’ämmañïmm ïndihumm däkkämäñ. tolo tolo ïnnïhid!",
        "Maintenant, moi aussi j’ai faim, j’ai soif et je suis fatiguée. Dépêchons-nous !"
      ]
    ],
    "vocabulary": [
      [
        "ስሜ",
        "sïme",
        "Mon nom (ስም sïm : nom) ; autre manière de dire የኔ ስም."
      ],
      [
        "ጓደኛ",
        "gwaddäñña",
        "Ami, compagnon (ጓደኛዬ gwaddäññaye : mon ami)."
      ],
      [
        "ተማሪ",
        "tämari",
        "Étudiant (ተማሪዎች tämariwočč : étudiants)."
      ],
      [
        "አስተማሪ",
        "astämari",
        "Professeur, enseignant."
      ],
      [
        "ትምሕርት ቤት",
        "tïmhïrtï bet",
        "École (litt. maison d’étude). ትምሕርት : étude, leçon, cours ; parfois prononcé tïmïrt. ትምሕርት ቤቱ : l’école. Le ï bref évite la succession rt+b."
      ],
      [
        "አዲስ",
        "addis",
        "Nouveau"
      ],
      [
        "ጥሩ",
        "t’ïru",
        "Bon"
      ],
      [
        "አስቸጋሪ",
        "asčäggari",
        "Difficile"
      ],
      [
        "በጣም",
        "bät’am",
        "Très"
      ],
      [
        "ሰው",
        "säw",
        "Homme, personne"
      ],
      [
        "ሴት",
        "set",
        "Femme"
      ],
      [
        "ያስተምራሉ",
        "yastämïrallu",
        "Il enseigne (poli)"
      ],
      [
        "እንግሊዝኛ",
        "ïngïlizïñña",
        "Anglais (langue). እንግሊዝ ïngïliz : anglais ; እንግሊዛዊ ïngïlizawi : Anglais ; እንግሊዛዊት ïngïlizawit : Anglaise ; እንግሊዝ አገር ïngïliz agär : Angleterre."
      ],
      [
        "ቋንቋ",
        "k’wank’wa",
        "Langue"
      ],
      [
        "እንዴ",
        "ïnde",
        "Contradiction surprise ; አይደሉም እንዴ aydällum ïnde : certainement pas (registre poli)."
      ],
      [
        "ጸሐፊ",
        "s’ähafi",
        "Secrétaire"
      ],
      [
        "ሰዓት",
        "säat",
        "Heure, temps, midi, montre, horloge"
      ],
      [
        "ምሳ",
        "mïsa",
        "Déjeuner"
      ],
      [
        "አሁን",
        "ahun",
        "Maintenant"
      ],
      [
        "ክፍል",
        "kïfïl",
        "Classe, cours"
      ],
      [
        "ጊዜ",
        "gize",
        "Temps"
      ],
      [
        "ያ",
        "ya",
        "Ce… là (masc.)"
      ],
      [
        "ያች / ያቺ",
        "yačč / yačči",
        "Cette… là (fém.)"
      ],
      [
        "ማን",
        "man",
        "Qui ?"
      ],
      [
        "ምን",
        "mïn",
        "Quoi ?"
      ],
      [
        "አይደለም",
        "aydälläm",
        "Il n’est pas ; ce n’est pas"
      ],
      [
        "አይደሉም",
        "aydällum",
        "Elle n’est pas (poli)"
      ],
      [
        "ምግብ ቤት",
        "mïgïb bet",
        "Restaurant, cantine"
      ],
      [
        "ምግብ ቤቱ",
        "mïgïb betu",
        "Le restaurant"
      ],
      [
        "ፖስታ ቤት",
        "posta bet",
        "Bureau de poste"
      ],
      [
        "ማዘጋጃ ቤት",
        "mazzägaja bet",
        "Mairie"
      ],
      [
        "ሲኒማ ቤት",
        "sinima bet",
        "Cinéma"
      ],
      [
        "ወይስ",
        "wäyïss",
        "Ou (question alternative ou supplémentaire)"
      ],
      [
        "ብዙ",
        "bïzu",
        "Beaucoup de, nombreux"
      ],
      [
        "እሺ",
        "ïšši",
        "D’accord !"
      ],
      [
        "ከተማ",
        "kätäma",
        "Ville"
      ],
      [
        "ከተማው",
        "kätämaw",
        "La ville"
      ],
      [
        "ልጅ",
        "lïjj",
        "Enfant, garçon, fille, fils ou fille (lien de parenté)"
      ],
      [
        "ሩቅ",
        "ruk’",
        "Loin, éloigné"
      ],
      [
        "ቅርብ",
        "k’ïrb",
        "Près, proche"
      ],
      [
        "መጀመሪያ",
        "mäjämmäriya",
        "D’abord"
      ],
      [
        "ቀኝ",
        "k’äñ",
        "Droite"
      ],
      [
        "ግራ",
        "gïra/gra",
        "Gauche"
      ],
      [
        "ይኸው",
        "yïhäw",
        "Le voilà !"
      ],
      [
        "ሌላ",
        "lela",
        "Autre"
      ],
      [
        "ኧረ",
        "ärä",
        "Oh ! Ah ! (surprise ou dépit) ; aussi እረ ïrä ou ኤረ erä. La lettre ኧ représente ici ä en début de mot."
      ],
      [
        "አሳላፊ",
        "asallafi",
        "Serveur"
      ],
      [
        "ጋሼ",
        "gašše",
        "Terme familier d’adresse à un homme plus âgé (litt. mon bouclier)."
      ],
      [
        "ወንድም",
        "wändïmm",
        "Terme familier d’adresse à un homme du même âge ou un peu plus jeune (litt. frère)."
      ],
      [
        "አካባቢ",
        "akkababi",
        "Environs, voisinage"
      ],
      [
        "ዓለም",
        "aläm",
        "Monde"
      ],
      [
        "እንዲሁም",
        "ïndihumm",
        "Et de même, et aussi"
      ],
      [
        "ቶሎ ቶሎ",
        "tolo tolo",
        "(Très) vite"
      ],
      [
        "እዚህ",
        "ïzzih",
        "Ici"
      ],
      [
        "እዚያ",
        "ïzziya",
        "Là-bas"
      ],
      [
        "ራበኝ",
        "rabäñ",
        "J’ai faim (litt. cela m’affame)"
      ],
      [
        "ጠማኝ",
        "t’ämmañ",
        "J’ai soif (litt. cela m’assoiffe)"
      ],
      [
        "ደከመኝ",
        "däkkämäñ",
        "Je suis fatigué (litt. cela me fatigue)"
      ],
      [
        "እንሂድ",
        "ïnnïhid",
        "Allons-y !"
      ],
      [
        "እንጠይቀው",
        "ïnnït’äyyïk’äw",
        "Demandons-lui !"
      ],
      [
        "አላውቅም",
        "alawk’ïm",
        "Je ne sais pas"
      ],
      [
        "ይሂዱ",
        "yïhidu",
        "Allez (poli)"
      ],
      [
        "በ",
        "bä‑",
        "Dans, à, par"
      ],
      [
        "ከ",
        "kä‑",
        "De, depuis"
      ],
      [
        "እ",
        "ï‑",
        "Dans, à, vers"
      ],
      [
        "ወደ",
        "wädä",
        "Vers"
      ],
      [
        "ስለ",
        "sïlä",
        "Au sujet de, à cause de"
      ],
      [
        "ስለዚህ",
        "sïläzzih",
        "Donc, par conséquent (litt. à cause de ceci)"
      ],
      [
        "በስተ",
        "bästä",
        "En direction de"
      ],
      [
        "በስተጀርባ",
        "bästäjärba",
        "Derrière"
      ],
      [
        "በስተቀኝ",
        "bästäk’äñ",
        "À droite"
      ],
      [
        "በስተግራ",
        "bästägra",
        "À gauche"
      ],
      [
        "በኩል",
        "bäkkul",
        "En ce qui concerne, en direction de"
      ],
      [
        "በኋላ",
        "bähwala",
        "Après"
      ],
      [
        "ታች",
        "tač",
        "En bas"
      ],
      [
        "ላይ",
        "lay",
        "En haut, sur"
      ],
      [
        "አጠገብ",
        "at’ägäb",
        "À côté de"
      ],
      [
        "ውስጥ",
        "wïst’",
        "À l’intérieur"
      ],
      [
        "ፊት ለፊት",
        "fit läfit",
        "En face (litt. face à face)"
      ],
      [
        "አለ",
        "allä",
        "Il y a"
      ],
      [
        "አሉ",
        "allu",
        "Il y a (pluriel)"
      ],
      [
        "የለም",
        "yälläm",
        "Il n’y a pas"
      ],
      [
        "የሉም",
        "yällum",
        "Il n’y a pas (pluriel)"
      ],
      [
        "አለን",
        "allän",
        "Nous avons"
      ]
    ]
  },
  {
    "id": "am-les-3",
    "level": "A0",
    "sourceLessonNumber": 3,
    "title": "Leçon 3 · Une rencontre fortuite",
    "sourceTitle": "ድንገተኛ ግንኙነት",
    "latinTitle": "dïngätäñña gïnïññunnät",
    "sourcePages": "PDF p. 66–87 · imprimé p. 53–74",
    "answerPages": "Imprimé p. 333–336",
    "dialogues": [
      {
        "title": "Poser des questions",
        "audio": "1.17 et 1.18",
        "intro": "Almaz et Hiywet rencontrent M. Mulugeta.",
        "lines": [
          [
            "አልማዝ · Almaz",
            "እንግዲህ አሁን ምግብ ቤቱ ደረስን።",
            "ïngïdih, ahun mïgïb betu därräsïn.",
            "Bon, nous voilà arrivées au restaurant."
          ],
          [
            "ሕይወት · Hiywät",
            "አዎ፥ መልካም ነው። እዚህ ቦታ አለ።",
            "awo, mälkam näw. ïzzih bota allä.",
            "Oui, très bien. Il y a de la place ici."
          ],
          [
            "አልማዝ · Almaz",
            "ኧረ! አቶ ሙሉጌታ አሉ። እሳቸው ካባቴ ጓደኞች አንዱ ናቸው። እንደምን ዋሉ አቶ ሙሉጌታ? ደህና ነዎት?",
            "ärä! ato Mulugeta allu. ïssaččäw kabbate gwaddäññočč andu naččäw … ïndämïn walu ato Mulugeta? dähna näwot?",
            "Oh ! Monsieur Mulugeta est ici. C'est l'un des amis de mon père… Comment allez-vous, Monsieur Mulugeta ? Vous allez bien ?"
          ],
          [
            "አቶ ሙሉጌታ · Ato Mulugeta",
            "ጤና ይስጥልኝ አልማዝ። ደህና ነኝ። እግዜር ይመስገን። እንደምን ዋልሽ? አንቺ ዛሬ ትምሕርት የለሽም እንዴ?",
            "t’ena yïst’ïllïñ Almaz. dähna näñ, ïgzer yïmmäsgän. ïndämïn walš? anči zare tïmhïrt yälläšïm ïnde?",
            "Bonjour, Almaz. Je vais bien, merci. Comment vas-tu ? Tu n'as pas cours aujourd'hui, dis donc ?"
          ],
          [
            "አልማዝ · Almaz",
            "ደህና ነኝ እግዜር ይመስገን። አይ፥ ዛሬ ከሰዓት በኋላ ክፍል የለንም። ሕይወት ጓደኛዬ ናት። እሷም እንደኔ ተማሪ ናት። እኔና ሕይወት ወደ አንድ ሌላ ምግብ ቤት ሄድን ነገር ግን ቦታ አላገኘንም። ምሳ መብላት ፈለግን።",
            "dähna näñ, ïgzer yïmmäsgän. ay, zare käsäat bähwala kïfïl yällänïm. Hïywät gwaddäññaye nat. ïsswamm ïndäne tämari nat. ïnenna Hïywät wädandï lela mïgïb bet hedïn, nägär gïn bota alagäññänïmm. mïsa mäblat fällägïn.",
            "Je vais bien, merci. Non, nous n'avons pas cours cet après-midi. Hiywet est mon amie. Nous sommes toutes les deux étudiantes. Hiywet et moi sommes allées dans un autre restaurant, mais nous n'avons pas trouvé de place. Nous voulions déjeuner."
          ],
          [
            "አቶ ሙሉጌታ · Ato Mulugeta",
            "እባካቸሁ፥ ኖር! እኔም ከናንተ ትምህርት ቤት ከብዙ ዓመት በፊት ነበርኩ። እኔና ያልማዝ አባት አብረን ተማርን። አገርሽ ዬት ነው ሕይወት? አዲስ አበባ?",
            "ïbakkaččuh, nor! … ïnemm kännantä tïmhïrtï bet käbïzu amät bäfit näbbärkw. ïnenna y-Almaz abbat abrän tämarn. agärïš yet näw Hïywät? Addis Abäba?",
            "Je vous en prie, joignez-vous à moi ! J'ai moi aussi fréquenté votre école il y a de nombreuses années. Le père d'Almaz et moi avons étudié ensemble. D'où viens-tu, Hiywet ? D'Addis-Abeba ?"
          ],
          [
            "ሕይወት · Hiywät",
            "አይደለም፥ አገሬ ጂማ ነው። የዛሬ ሁለት ሳምንት አዲስ አበባ ገባሁ። አባቴ በጂማ የመንግሥት ሠራተኛ ናቸው፥ ነገር ግን እዚህ አዲስ አበባ ተወለዱ። ወደዚህ ከተማ መምጣት አልፈለግሁም። አሁን ግን ካልማዝ ጋር ተዋወቅንና የከተማውን ኑሮ በጣም ለመድኩት። ትምሕርቴንም ስጨርስ እዚህ ለመኖር እፈልጋለሁ።",
            "aydälläm, agäre Jimma näw. yäzare hulätt sammïnt Addis Abäba gäbbahw. abbate bäJimma yämängïst särratäñña naččäw, nägär gïn ïzzih Addis Abäba täwällädu. wädäzzih kätäma mämt’at alfälläghum. ahun gïn k-Almaz gar täwawwäk’ïnïnna yäkätämawn nuro bät’am lämmädkut. tïmhïrtenïmm sïč’ärrïs ïzzih lämänor ïfällïgallähw.",
            "Non, je viens de Jimma. Je suis arrivée à Addis-Abeba il y a deux semaines. Mon père est fonctionnaire à Jimma, mais il est né ici, à Addis-Abeba. Au départ, je ne voulais pas venir en ville. Mais maintenant, j'ai fait connaissance avec Almaz et je me suis bien habituée à la vie citadine. Lorsque j'aurai terminé mes études, je voudrais vivre ici."
          ]
        ]
      }
    ],
    "readings": [
      {
        "title": "Lecture · Le premier livre de Terrefe",
        "intro": "Texte de lecture en fin d’unité, traduction française réalisée d’après le corrigé du manuel. La source ne propose pas de translittération pour cette lecture.",
        "lines": [
          [
            "የተረፈ አባት የመንግሥት ሠራተኛ ነበረ ።",
            "",
            "Le père de Terrefe était fonctionnaire."
          ],
          [
            "እናቱም ባንድ ትልቅ ቢሮ ፀሐፊ ነበረች ።",
            "",
            "Sa mère était secrétaire dans un grand bureau."
          ],
          [
            "ሁለታቸው በከተማ ውስጥ ሠሩ ።",
            "",
            "Tous les deux travaillaient en ville."
          ],
          [
            "አባትና እናቱ በጣም ደግ ሰዎች ነበሩ ።",
            "",
            "Son père et sa mère étaient des gens très gentils."
          ],
          [
            "አንድ ቀን አባትዬው ከሥራው ገባና አንድ ትልቅ መጽሐፍ ለልጁ ሰጠው ።",
            "",
            "Un jour, son père rentra du travail et donna un grand livre à son fils."
          ],
          [
            "ይህም መጽሐፍ ገና ዛሬ አለው ።",
            "",
            "Il possède encore ce livre aujourd'hui."
          ],
          [
            "በዚህም መጽሐፍ ብዙዎች ቆንጆዎች ሥዕሎች አሉ ።",
            "",
            "Dans ce livre, il y a de nombreuses belles images."
          ],
          [
            "ስለዚህም ተረፈ መጽሐፉን በጣም ወደደ ።",
            "",
            "Terrefe aime donc beaucoup ce livre."
          ],
          [
            "የመጀመሪያው መጽሐፉ ነበረው ።",
            "",
            "C'était son premier livre."
          ]
        ]
      }
    ],
    "vocabularyGroups": [
      {
        "title": "Dialogue",
        "words": [
          [
            "እንግዲህ",
            "ïngïdih",
            "Eh bien, bon alors"
          ],
          [
            "መልካም",
            "mälkam",
            "Excellent, bien"
          ],
          [
            "አንዱ",
            "andu",
            "L’un de (avec la préposition ከ, ici « parmi, de »)"
          ],
          [
            "እንዴ",
            "ïnde",
            "Comment ! Particule de surprise ; seule ou en fin d’énoncé, ex. አይደሉም እንዴ (aydällum ïnde!)"
          ],
          [
            "ዛሬ",
            "zare",
            "Aujourd’hui"
          ],
          [
            "ክፍል",
            "kïfïl",
            "Classe, section, pièce"
          ],
          [
            "ነገር ግን",
            "nägär gïn",
            "Mais, cependant"
          ],
          [
            "ግን",
            "gïn",
            "Mais, cependant (souvent après le premier mot ou groupe de la phrase)"
          ],
          [
            "እባካችሁ",
            "ïbakkaččuh",
            "S’il vous plaît (plur. familier)"
          ],
          [
            "እባክህ",
            "ïbakkïh",
            "S’il te plaît (masc.)"
          ],
          [
            "እባክሽ",
            "ïbakkïš",
            "S’il te plaît (fém.)"
          ],
          [
            "እባክዎ",
            "ïbakkïwo",
            "S’il vous plaît (poli)"
          ],
          [
            "ያው",
            "yaw",
            "Le même ; démonstratif ያ + ‑w. ወደዚያው est ወደ + ያው."
          ],
          [
            "አገር",
            "agär",
            "Pays, terre, région d’origine"
          ],
          [
            "ሳምንት",
            "sammïnt",
            "Semaine"
          ],
          [
            "የዛሬ ሁለት ሳምንት",
            "yäzare hulätt sammïnt",
            "Il y a deux semaines (litt. aujourd'hui deux semaines)"
          ],
          [
            "መንግሥት",
            "mängïst",
            "Gouvernement, État"
          ],
          [
            "ሠራተኛ",
            "särratäñña",
            "Travailleur"
          ],
          [
            "ኑሮ",
            "nuro",
            "Vie, mode de vie"
          ]
        ]
      },
      {
        "title": "Formes verbales",
        "words": [
          [
            "ደረስን",
            "därräsïn",
            "Nous sommes arrivés ; un bref ï facilite la prononciation du groupe final sn, comme dans hedïn et fällägïn."
          ],
          [
            "ደረስኩ",
            "därräskw",
            "Je suis arrivé (‑ኩ se prononce ‑kw si aucun suffixe ne suit)"
          ],
          [
            "ገባሁ",
            "gäbbahw",
            "Je suis entré, arrivé"
          ],
          [
            "ሄድን",
            "hedïn",
            "Nous sommes allés"
          ],
          [
            "ሄድኩ",
            "hedkw",
            "Je suis allé"
          ],
          [
            "ነበርኩ",
            "näbbärkw",
            "J’étais"
          ],
          [
            "ፈለግን",
            "fällägïn",
            "Nous voulions"
          ],
          [
            "መብላት ፈለግን",
            "mäblat fällägïn",
            "Nous voulions manger"
          ],
          [
            "አልፈለግሁም",
            "alfälläghum",
            "Je ne voulais pas"
          ],
          [
            "መምጣት አልፈለግሁም",
            "mämt’at alfälläghum",
            "Je ne voulais pas venir"
          ],
          [
            "አላገኘንም",
            "alagäññänïm",
            "Nous n’avons pas trouvé"
          ],
          [
            "ተማርን",
            "tämarn",
            "Nous avons étudié"
          ],
          [
            "አብረን ተማርን",
            "abrän tämarn",
            "Nous avons étudié ensemble (litt. étant ensemble, nous avons étudié)"
          ],
          [
            "ተወለዱ",
            "täwällädu",
            "Il est né (poli)"
          ],
          [
            "ተዋወቅን",
            "täwawwäk’ïn",
            "Nous avons fait connaissance"
          ],
          [
            "ለመድኩ",
            "lämmädkw",
            "Je me suis habitué, familiarisé"
          ],
          [
            "ለመድኩት",
            "lämmädkut",
            "Je m’y suis habitué"
          ],
          [
            "ስጨርስ",
            "sïč’ärrïs",
            "Quand je termine"
          ],
          [
            "መቀመጥ",
            "mäk’k’ämät’",
            "Habiter, s’installer"
          ],
          [
            "የለሽም",
            "yälläšïm",
            "Tu n’as pas (fém.)"
          ],
          [
            "የለንም",
            "yällänïm",
            "Nous n’avons pas"
          ],
          [
            "ኖር",
            "nor",
            "Bienvenue ! Formule d’accueil à une personne qui arrive"
          ]
        ]
      },
      {
        "title": "Verbes usuels au passé simple (forme de citation)",
        "words": [
          [
            "ነገረ",
            "näggärä",
            "Parler"
          ],
          [
            "አወቀ",
            "awwak’ä",
            "Savoir, connaître"
          ],
          [
            "ወሰደ",
            "wässädä",
            "Prendre, emporter"
          ],
          [
            "ወጣ",
            "wät’t’a",
            "Monter, sortir"
          ],
          [
            "በላ",
            "bälla",
            "Manger"
          ],
          [
            "ጠጣ",
            "t’ät’t’a",
            "Boire"
          ],
          [
            "ገዛ",
            "gäzza",
            "Acheter"
          ],
          [
            "ሼጠ",
            "šet’ä",
            "Vendre"
          ],
          [
            "ጀመረ",
            "jämmärä",
            "Commencer"
          ],
          [
            "ጨረሰ",
            "č’ärräsä",
            "Finir"
          ],
          [
            "ሰማ",
            "sämma",
            "Entendre"
          ],
          [
            "አየ",
            "ayyä",
            "Voir"
          ],
          [
            "ከፈተ",
            "käffätä",
            "Ouvrir"
          ],
          [
            "ዘጋ",
            "zägga",
            "Fermer"
          ],
          [
            "ሠራ",
            "särra",
            "Faire, travailler"
          ],
          [
            "ቆየ",
            "k’oyyä",
            "Attendre, rester sur place"
          ],
          [
            "ጻፈ",
            "s’afä",
            "Écrire"
          ],
          [
            "ላከ",
            "lakä",
            "Envoyer"
          ]
        ]
      },
      {
        "title": "Lecture",
        "words": [
          [
            "ተመለሰ",
            "tämälläsä",
            "Il est retourné, revenu"
          ],
          [
            "ሰጠው",
            "sät’t’äw",
            "Il lui a donné"
          ]
        ]
      }
    ],
    "notes": [
      {
        "title": "Objectifs de l’unité",
        "text": "Exprimer la possession avec les équivalents d’« avoir », conjuguer le passé simple et utiliser l’article défini."
      },
      {
        "title": "1 · Un des amis de mon père",
        "text": "ካባቴ ጓደኞች አንዱ (kabbate gwaddäññočč andu) signifie « un des amis de mon père », littéralement « l’un parmi les amis de mon père ». La préposition possessive የ‑ disparaît si une autre préposition est ajoutée au début du groupe : ያባቴ ጓደኞች (yabbate gwaddäññočč) les amis de mon père ; ካባቴ ጓደኞች (kabbate gwaddäññočč) parmi les amis de mon père."
      },
      {
        "title": "2 · Accueillir une personne",
        "text": "ኖር (nor) signifie « bienvenue ! » lorsqu’un visiteur rejoint un groupe. Les personnes assises se lèvent généralement. Certaines régions emploient ኑሩ (nuru) ou ይኑሩ (yïnuru, poli), formes liées au verbe ኖረ (norä), rester. On peut répondre በግዜር (bägzer) ou በግዜር አይገባም (bägzer ayïggäbbam), littéralement « par Dieu, ce n’est pas juste ! ». Une formule plus générale est እንኳን ደኅና መጡ (ïnkwan dähna mät’t’u), littéralement « comme c’est bien que vous soyez arrivé sain et sauf ! ».",
        "headers": [
          "Registre",
          "Forme du verbe venir",
          "Translittération"
        ],
        "rows": [
          [
            "Masculin familier",
            "መጣህ",
            "mät’t’ah"
          ],
          [
            "Féminin familier",
            "መጣሽ",
            "mät’t’aš"
          ],
          [
            "Pluriel familier",
            "መጣችሁ",
            "mät’t’aččuh"
          ],
          [
            "Poli",
            "መጡ",
            "mät’t’u"
          ]
        ]
      },
      {
        "title": "3 · Les verbes réciproques",
        "text": "ካልማዝ ጋር ተዋወቅን (k-Almaz gar täwawwäk’ïn) signifie « j’ai fait connaissance avec Almaz », littéralement « nous avons fait connaissance l’un avec l’autre, avec Almaz ». Puisque l’action implique les deux personnes, le verbe est à la première personne du pluriel même si Hiywet parle d’elle seule. De même, ተገናኘ (tägänaññä) signifie se rencontrer ; ካንተ ጋር ተገናኘን (kantä gar tägänaññän) : littéralement « nous nous sommes rencontrés avec toi », donc « je t’ai rencontré »."
      },
      {
        "title": "Repères de compréhension",
        "text": "Le manuel prévoit une pratique de compréhension (audio 1.19). La photographie de la page 58 porte la légende ባሕላዊ ምግብ, nourriture traditionnelle. La lecture finale est présentée dans l’onglet Dialogue sans scan. Son texte ne comporte pas de transcription latine dans le manuel."
      }
    ],
    "grammar": [
      {
        "title": "Exprimer la possession : avoir",
        "text": "Il n’existe pas de verbe autonome « avoir » : on emploie አለ (il y a), ou son négatif የለም, avec un suffixe qui désigne le possesseur. Le sujet est la chose possédée ; le verbe s’accorde avec elle au masculin, au féminin ou au pluriel. አንድ ልጅ አለኝ (andï lïjj alläñ) : j’ai un fils ; ሁለት ልጆች አሉኝ (hulätt lïjjočč alluñ) : j’ai deux fils ; አንዲት ልጅ አለችኝ (andit lïjj alläččïñ) : j’ai une fille. Le suffixe du possesseur se place avant le -ም négatif : መጽሐፍ አለኝ (mäs’haf alläñ) / መጽሐፍ የለኝም (mäs’haf yälläñïm).",
        "headers": [
          "Possesseur",
          "Terminaison"
        ],
        "rows": [
          [
            "À moi",
            "-ñ, -ïñ"
          ],
          [
            "À toi (m.)",
            "-h, -ïh"
          ],
          [
            "À toi (f.)",
            "-š, -ïš"
          ],
          [
            "À lui",
            "-w (m.), -ïw (f.), -t (pl.)"
          ],
          [
            "À elle",
            "-at"
          ],
          [
            "À nous",
            "-n, -ïn"
          ],
          [
            "À vous (pl.)",
            "-aččuh"
          ],
          [
            "À eux/elles",
            "-aččäw"
          ],
          [
            "À vous (poli)",
            "-wo/-wot"
          ],
          [
            "À lui/elle (poli)",
            "-aččäw"
          ]
        ],
        "after": "Les suffixes -h, -š, -n prennent ï après les formes féminines አለች, የለች-, ነበረች et አልነበረች-."
      },
      {
        "title": "Avoir : tableau affirmatif",
        "headers": [
          "Possesseur",
          "Objet masc.",
          "Objet fém.",
          "Objet pluriel"
        ],
        "rows": [
          [
            "Je",
            "አለኝ · alläñ",
            "አለችኝ · alläččïñ",
            "አሉኝ · alluñ"
          ],
          [
            "Tu (m.)",
            "አለህ · alläh",
            "አለችህ · alläččïh",
            "አሉህ · alluh"
          ],
          [
            "Tu (f.)",
            "አለሽ · alläš",
            "አለችሽ · alläččïš",
            "አሉሽ · alluš"
          ],
          [
            "Il",
            "አለው · alläw",
            "አለችው · alläččïw",
            "አሉት · allut"
          ],
          [
            "Elle",
            "አላት · allat",
            "አለቻት · alläččat",
            "አሉዋት · alluwat"
          ],
          [
            "Nous",
            "አለን · alläñ (transcription imprimée ; lire allän)",
            "አለችን · alläččïn",
            "አሉን · allun"
          ],
          [
            "Vous (pl.)",
            "አላችሁ · allaččuh",
            "አለቻችሁ · alläččaččuh",
            "አሉዋችሁ · alluwaččuh"
          ],
          [
            "Ils/elles",
            "አላቸው · allaččäw",
            "አለቻቸው · alläččaččäw",
            "አሉዋቸው · alluwaččäw"
          ],
          [
            "Vous (poli)",
            "አለዎ · alläwo",
            "አለችዎ · alläččwo",
            "አሉዎ · alluwo"
          ]
        ],
        "after": "አለህ, አለሽ, አላችሁ et አለን peuvent, selon le contexte, exprimer « être » ou « avoir ». Le registre poli de la 3e personne correspond au pluriel."
      },
      {
        "title": "Ne pas avoir : tableau négatif",
        "headers": [
          "Possesseur",
          "Objet masc.",
          "Objet fém.",
          "Objet pluriel"
        ],
        "rows": [
          [
            "Je",
            "የለኝም · yälläñïm",
            "የለችኝም · yälläččïñïm",
            "የሉኝም · yälluñïm"
          ],
          [
            "Tu (m.)",
            "የለህም · yällähïm",
            "የለችህም · yälläččïhïm",
            "የሉህም · yälluhïm"
          ],
          [
            "Tu (f.)",
            "የለሽም · yälläšïm",
            "የለችሽም · yälläččïšïm",
            "የሉሽም · yällušïm"
          ],
          [
            "Il",
            "የለውም · yälläwm",
            "የለችውም · yälläččïwm",
            "የሉትም · yällutïm"
          ],
          [
            "Elle",
            "የላትም · yällatïm",
            "የለቻትም · yälläččatïm",
            "የሉዋትም · yälluwatïm"
          ],
          [
            "Nous",
            "የለንም · yällänïm",
            "የለችንም · yälläččïnïm",
            "የሉንም · yällunïm"
          ],
          [
            "Vous (pl.)",
            "የላችሁም · yällaččïhum",
            "የለቻችሁም · yälläččaččïhum",
            "የሉዋችሁም · yälluwaččïhum"
          ],
          [
            "Ils/elles",
            "የላቸውም · yällaččäwm",
            "የለቻቸውም · yälläččaččäwm",
            "የሉዋቸውም · yälluwaččäwm"
          ],
          [
            "Vous (poli)",
            "የለዎትም · yälläwotïm",
            "የለችዎትም · yälläččwotïm",
            "የሉዎትም · yälluwotïm"
          ]
        ]
      },
      {
        "title": "Avoir au passé",
        "text": "Remplacer አለ, አለች, አሉ par ነበረ, ነበረች, ነበሩ (näbbärä, näbbäräčč, näbbäru). Au négatif : አልነበረ-, አልነበረች-, አልነበሩ- et ajouter -ም après le suffixe du possesseur. ልጅ ነበረኝ (lïjj näbbäräñ) : j’avais un fils ; ልጅ አልነበረኝም (lïjj alnäbbäräñïm) : je n’avais pas de fils."
      },
      {
        "title": "Le passé simple : les six classes",
        "text": "Le passé simple (perfectif) est le temps de base. La troisième personne masculine est la forme de citation dans les dictionnaires. Les verbes de trois consonnes (trilitères) ont trois signes du premier ordre ; les bilitères présentent cinq formes. Apprendre la classe aide à former les autres temps. Certains verbes sont dérivés, par exemple አገኘ de *ገኘ (2-lit2), ተማረ de *ማረ (2-lit3), ተዋወቀ de አወቀ et ተወለደ de ወለደ.",
        "headers": [
          "Classe",
          "Exemple",
          "Radical"
        ],
        "rows": [
          [
            "3-lit",
            "ደረሰ, ፈለገ",
            "därräs-, fälläg-"
          ],
          [
            "2-lit1",
            "መጣ (1er + 4e ordre)",
            "mät’t’a-"
          ],
          [
            "2-lit2",
            "ሰጠ (1er + 1er ordre)",
            "sät’t’ä-"
          ],
          [
            "2-lit3",
            "ጻፈ (4e + 1er ordre)",
            "s’af-"
          ],
          [
            "2-lit4",
            "ሄደ (5e + 1er ordre)",
            "hed-"
          ],
          [
            "2-lit5",
            "ሆነ (7e + 1er ordre)",
            "hon-"
          ]
        ],
        "after": "Les classes 2-lit1 et 2-lit2 ont un radical terminé par une voyelle ; les autres par une consonne. አለ (allä-) ressemble à un passé simple de classe 2-lit2 mais signifie « être » au présent."
      },
      {
        "title": "Terminaisons personnelles du passé simple",
        "headers": [
          "Personne",
          "Terminaison"
        ],
        "rows": [
          [
            "Je",
            "-hw, -kw (après consonne seulement)"
          ],
          [
            "Tu (m.)",
            "-h, -k (après consonne seulement)"
          ],
          [
            "Tu (f.)",
            "-š"
          ],
          [
            "Il",
            "-ä"
          ],
          [
            "Elle",
            "-äčč"
          ],
          [
            "Nous",
            "-n, -ïn"
          ],
          [
            "Vous",
            "-aččuh"
          ],
          [
            "Ils/elles et formes polies",
            "-u (remplace la voyelle finale)"
          ]
        ],
        "after": "La voyelle ï évite certains groupes consonantiques : ነገርን (näggärn), nous avons parlé ; ደረስን (därräsïn), nous sommes arrivés. Sauf ነው, les verbes utilisent la 3e personne plurielle aux 2e et 3e personnes polies."
      },
      {
        "title": "3-lit · ደረሰ — arriver",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "ደረስኩ/ደረስሁ",
            "därräskw, därräshw"
          ],
          [
            "Tu (m.)",
            "ደረስክ/ደረስህ",
            "därräsk, därräsh"
          ],
          [
            "Tu (f.)",
            "ደረስሽ",
            "därräsš"
          ],
          [
            "Il",
            "ደረሰ",
            "därräsä"
          ],
          [
            "Elle",
            "ደረሰች",
            "därräsäčč"
          ],
          [
            "Nous",
            "ደረስን",
            "därräsïn"
          ],
          [
            "Vous (pl.)",
            "ደረሳችሁ",
            "därräsaččuh"
          ],
          [
            "Ils/elles, poli",
            "ደረሱ",
            "därräsu"
          ]
        ]
      },
      {
        "title": "2-lit1 · መጣ — venir",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "መጣሁ",
            "mät’t’ahw"
          ],
          [
            "Tu (m.)",
            "መጣህ",
            "mät’t’ah"
          ],
          [
            "Tu (f.)",
            "መጣሽ",
            "mät’t’aš"
          ],
          [
            "Il",
            "መጣ",
            "mät’t’a"
          ],
          [
            "Elle",
            "መጣች",
            "mät’t’ačč"
          ],
          [
            "Nous",
            "መጣን",
            "mät’t’an"
          ],
          [
            "Vous (pl.)",
            "መጣችሁ",
            "mät’t’aččuh"
          ],
          [
            "Ils/elles, poli",
            "መጡ",
            "mät’t’u"
          ]
        ]
      },
      {
        "title": "2-lit2 · ሰጠ — donner",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "ሰጠሁ",
            "sät’t’ähw"
          ],
          [
            "Tu (m.)",
            "ሰጠህ",
            "sät’t’äh"
          ],
          [
            "Tu (f.)",
            "ሰጠሽ",
            "sät’t’äš"
          ],
          [
            "Il",
            "ሰጠ",
            "sät’t’ä"
          ],
          [
            "Elle",
            "ሰጠች",
            "sät’t’äčč"
          ],
          [
            "Nous",
            "ሰጠን",
            "sät’t’än"
          ],
          [
            "Vous (pl.)",
            "ሰጣችሁ",
            "sät’t’aččuh"
          ],
          [
            "Ils/elles, poli",
            "ሰጡ",
            "sät’t’u"
          ]
        ]
      },
      {
        "title": "2-lit3 · ጻፈ — écrire",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "ጻፍኩ/ጻፍሁ",
            "s’afkw, s’afhw"
          ],
          [
            "Tu (m.)",
            "ጻፍክ/ጻፍህ",
            "s’afk, s’afh"
          ],
          [
            "Tu (f.)",
            "ጻፍሽ",
            "s’afš"
          ],
          [
            "Il",
            "ጻፈ",
            "s’afä"
          ],
          [
            "Elle",
            "ጻፈች",
            "s’afäčč"
          ],
          [
            "Nous",
            "ጻፍን",
            "s’afïn"
          ],
          [
            "Vous (pl.)",
            "ጻፋችሁ",
            "s’afaččuh"
          ],
          [
            "Ils/elles, poli",
            "ጻፉ",
            "s’afu"
          ]
        ]
      },
      {
        "title": "2-lit4 · ሄደ — aller",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "ሄድኩ/ሄድሁ",
            "hedkw, hedhw"
          ],
          [
            "Tu (m.)",
            "ሄድክ/ሄድህ",
            "hedk, hedh"
          ],
          [
            "Tu (f.)",
            "ሄድሽ",
            "hedš"
          ],
          [
            "Il",
            "ሄደ",
            "hedä"
          ],
          [
            "Elle",
            "ሄደች",
            "hedäčč"
          ],
          [
            "Nous",
            "ሄድን",
            "hedïn"
          ],
          [
            "Vous (pl.)",
            "ሄዳችሁ",
            "hedaččuh"
          ],
          [
            "Ils/elles, poli",
            "ሄዱ",
            "hedu"
          ]
        ]
      },
      {
        "title": "2-lit5 · ሆነ — devenir",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "ሆንኩ/ሆንሁ",
            "honkw, honhw"
          ],
          [
            "Tu (m.)",
            "ሆንክ/ሆንህ",
            "honk, honh"
          ],
          [
            "Tu (f.)",
            "ሆንሽ",
            "honš"
          ],
          [
            "Il",
            "ሆነ",
            "honä"
          ],
          [
            "Elle",
            "ሆነች",
            "honäčč"
          ],
          [
            "Nous",
            "ሆንን/ሆን",
            "honïn, honn"
          ],
          [
            "Vous (pl.)",
            "ሆናችሁ",
            "honaččuh"
          ],
          [
            "Ils/elles, poli",
            "ሆኑ",
            "honu"
          ]
        ]
      },
      {
        "title": "Le passé simple négatif",
        "text": "Ajouter le préfixe አል- et le suffixe -ም : ነበረ (näbbärä, il était) → አልነበረም (alnäbbäräm, il n’était pas). Si le verbe débute par l, le double l peut s’écrire አልለመደም ou አለመደም (allämmädäm, il ne s’est pas habitué) ; አልላከም ou አላከም (allakäm, il n’a pas envoyé). Avec a initial : አወቀ (awwäk’ä, il savait) → አላወቀም (alawwäk’äm, il ne savait pas). Exemple : ፈለገ (vouloir).",
        "headers": [
          "Personne",
          "Amharique",
          "Translittération"
        ],
        "rows": [
          [
            "Je",
            "አልፈለግሁም",
            "alfälläghum"
          ],
          [
            "Tu (m.)",
            "አልፈለግህም",
            "alfälläghïm"
          ],
          [
            "Tu (f.)",
            "አልፈለግሽም",
            "alfällägšïm"
          ],
          [
            "Il",
            "አልፈለገም",
            "alfällägäm"
          ],
          [
            "Elle",
            "አልፈለገችም",
            "alfällägäččïm"
          ],
          [
            "Nous",
            "አልፈለግንም",
            "alfällägnïm"
          ],
          [
            "Vous (pl.)",
            "አልፈለጋችሁም",
            "alfällägaččïhum"
          ],
          [
            "Ils/elles, poli",
            "አልፈለጉም",
            "alfällägum"
          ]
        ],
        "after": "Au négatif, les finales de la 1re personne du singulier et de la 2e du pluriel se prononcent comme elles s’écrivent : ከፈልኩ (käffälkw, j’ai payé) → አልከፈልኩም (alkäffälkum) ; ከፈላችሁ (käffälaččuh) → አልከፈላችሁም (alkäffälaččïhum)."
      },
      {
        "title": "L’article défini",
        "text": "L’article défini est un suffixe du nom ou du pronom et s’emploie pour une chose déjà connue des interlocuteurs, moins souvent qu’en français. Masculin et pluriel : -u après consonne, -w après voyelle ; féminin : -wa.",
        "headers": [
          "Suffixe",
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "-u",
            "ቤቱ",
            "betu",
            "la maison"
          ],
          [
            "-u",
            "ልጁ",
            "lïjju",
            "l’enfant, le garçon"
          ],
          [
            "-u",
            "ቤቶቹ",
            "betočču",
            "les maisons"
          ],
          [
            "-u",
            "ከተማዎቹ",
            "kätämawočču",
            "les villes"
          ],
          [
            "-w",
            "ተማሪው",
            "tämariw",
            "l’étudiant"
          ],
          [
            "-w",
            "ምሳው",
            "mïsaw",
            "le déjeuner"
          ],
          [
            "-w",
            "ኑሮው",
            "nurow",
            "la vie"
          ],
          [
            "-wa",
            "ከተማዋ",
            "kätämawa",
            "la ville"
          ],
          [
            "-wa",
            "ልጅዋ",
            "lïjjwa",
            "la fille"
          ]
        ],
        "after": "Autres formes féminines : -itu / -itwa (après voyelle -yitu / -yitwa) : ልጂቱ, ልጂቷ (lïjjitu, lïjjitwa) ; ከተማዪቱ, ከተማዪቷ (kätämayitu, kätämayitwa). Formes étendues : ሰውዬው (säwïyyew, l’homme), ሴትዮዋ (setïyyowa, la femme), አባትዬው (abbatïyyew, le père), እናትዮዋ (ïnnatïyyowa, la mère). Avec un adjectif, l’article se reporte sur lui : ትልቁ ቤት (tïllïk’u bet, la grande maison) ; ትንሽዋ ልጅ (tïnnïšwa lïjj, la petite fille)."
      },
      {
        "title": "Suffixes possessifs",
        "text": "L’usage le plus courant est le suffixe possessif : የኔ ስም (yäne sïm) = ስሜ (sïme), mon nom. Dans le dialogue : አባቴ, mon père ; አገሬ, ma région natale ; አገርሽ, ta région natale ; ሁለታችን, nous deux. Pour -aččïn/-aččuh/-aččäw, après o/u on insère w, après i/e on insère y, après a on élide le a du suffixe.",
        "headers": [
          "Possesseur",
          "Après consonne",
          "Après voyelle",
          "Exemples"
        ],
        "rows": [
          [
            "Mon",
            "-e",
            "-ye",
            "ቤቴ, ተማሪዬ · bete, tämariye"
          ],
          [
            "Ton (m.)",
            "-ïh",
            "-h",
            "ቤትህ, ተማሪህ · betïh, tämarih"
          ],
          [
            "Ton (f.)",
            "-ïš",
            "-š",
            "ቤትሽ, ተማሪሽ · betïš, tämariš"
          ],
          [
            "Son (à lui)",
            "-u",
            "-w",
            "ቤቱ, ተማሪው · betu, tämariw"
          ],
          [
            "Son (à elle)",
            "-wa",
            "-wa",
            "ቤትዋ, ተማሪዋ · betwa, tämariwa"
          ],
          [
            "Son (poli)",
            "-aččäw",
            "-aččäw/-yaččäw/-waččäw",
            "ቤታቸው, ተማሪያቸው, ዳቦዋቸው · betaččäw, tämariyaččäw, dabbowaččäw"
          ],
          [
            "Notre",
            "-aččïn",
            "-aččïn/-yaččïn/-waččïn",
            "ቤታችን, ተማሪያችን, ዳቦዋችን · betaččïn, tämariyaččïn, dabbowaččïn"
          ],
          [
            "Votre (pl.)",
            "-aččuh",
            "-aččuh/-yaččuh/-waččuh",
            "ቤታችሁ, ተማሪያችሁ, ዳቦዋችሁ · betaččuh, tämariyaččuh, dabbowaččuh"
          ],
          [
            "Leur",
            "-aččäw",
            "-aččäw/-yaččäw/-waččäw",
            "ቤታቸው, ተማሪያቸው, ዳቦዋቸው · betaččäw, tämariyaččäw, dabbowaččäw"
          ],
          [
            "Votre (poli)",
            "-wo",
            "-wo",
            "ቤትዎ, ተማሪዎ · betwo, tämariwo"
          ]
        ],
        "after": "Les suffixes de 3e personne singulière et les articles définis ont la même forme : ተማሪው = l’étudiant ou son étudiant (à lui) ; መኪናዋ = la voiture ou sa voiture (à elle) ; ልጆቹ = les enfants ou ses enfants (à lui)."
      },
      {
        "title": "Adjectifs et noms avec possessif",
        "text": "Un nom portant un possessif est défini ; l’adjectif qui l’accompagne porte donc l’article défini.",
        "headers": [
          "Amharique",
          "Translittération",
          "Français"
        ],
        "rows": [
          [
            "ቤቴ",
            "bete",
            "ma maison"
          ],
          [
            "ትልቁ ቤት",
            "tïllïk’u bet",
            "la grande maison"
          ],
          [
            "ትልቁ ቤቴ",
            "tïllïk’u bete",
            "ma grande maison"
          ],
          [
            "እኅትህ",
            "ïhïtïh",
            "ta sœur"
          ],
          [
            "ትንሽዋ እኅት",
            "tïnnïšwa ïhït",
            "la petite sœur"
          ],
          [
            "ትንሽዋ እኅትህ",
            "tïnnïšwa ïhïtïh",
            "ta petite sœur"
          ],
          [
            "ተማሪዎቻችን",
            "tämariwoččaččïn",
            "nos étudiants"
          ],
          [
            "ትጉዎቹ ተማሪዎች",
            "tïguwočču tämariwočč",
            "les étudiants travailleurs"
          ],
          [
            "ትጉዎቹ ተማሪዎቻችን",
            "tïguwočču tämariwoččaččïn",
            "nos étudiants travailleurs"
          ]
        ]
      },
      {
        "title": "Écriture : les lettres homophones",
        "text": "ትምሕርት et ትምህርት se prononcent tïmhïrt. Plusieurs signes anciennement distincts en guèze représentent aujourd’hui le même son en amharique ; certains restent distincts en tigrinya. Les graphies varient : ሦስት et ሶስት (sost, trois). Les appellations traditionnelles distinguent les signes, avec des variantes.",
        "headers": [
          "Signe",
          "Nom",
          "Translittération"
        ],
        "rows": [
          [
            "ሰ",
            "ሰ እሳት / እሳቱ ሰ",
            "sä ïsat / ïsatu sä"
          ],
          [
            "ሠ",
            "ሠ ንጉሥ / ንጉሡ ሠ",
            "sä nïgus / nïgusu sä"
          ],
          [
            "ጸ",
            "ጸ ጸሎት / ጸሎቱ ጸ",
            "s’ä s’älot / s’älotu s’ä"
          ],
          [
            "ፀ",
            "ፀ ፀሐይ / ፀሐዩ ፀ",
            "s’ä s’ähay / s’ähayu s’ä"
          ],
          [
            "አ",
            "አ አሌፍ / አሌፉ አ",
            "a alef / alefu a"
          ],
          [
            "ዐ",
            "ዐ ዓይን / ዓይኑ ዐ",
            "a ayn / aynu a"
          ],
          [
            "ሀ",
            "ሀ ሃሌታ / ሃሌታው ሀ",
            "ha halleta / halletaw ha"
          ],
          [
            "ሐ",
            "ሐ ሐመር / ሐመሩ ሐ",
            "ha hamär / hamäru ha"
          ],
          [
            "ኀ",
            "ኀ ብዙኃን / ብዙኃኑ ኀ",
            "ha bïzuhan / bïzuhanu ha"
          ],
          [
            "ኸ",
            "ኸ",
            "hä"
          ]
        ],
        "after": "Le quatrième signe de h, ኸ, se prononce hä au premier ordre et c’est aussi son nom."
      }
    ],
    "exercises": [
      {
        "title": "Exercice 1",
        "instruction": "Complétez les phrases avec la forme correcte de « avoir ».",
        "rows": [
          [
            "እኔ ወንድም __________ ።",
            "አለኝ"
          ],
          [
            "እኛ ዛሬ ትምሕርት __________ ።",
            "አለን"
          ],
          [
            "አልማዝ ትንሽ እኅት __________ ።",
            "አለቻት"
          ],
          [
            "ተረፈ ስንት መጽሐፍ __________ ?",
            "አለው"
          ],
          [
            "አንተ ሁለት መኪናዎች __________ ?",
            "አሉህ"
          ],
          [
            "ወይዘሮ ፀሐይ ሁለት ልጆች __________ ።",
            "አሉዋቸው"
          ],
          [
            "አንቺ ብዙ ገንዘብ __________ ? አዎ ፥ ብዙ ገንዘብ __________ ።",
            "አለሽ — አለኝ"
          ]
        ]
      },
      {
        "title": "Exercice 2",
        "instruction": "Reprenez les phrases de l’exercice 1 : a) mettez-les à la forme négative ; b) mettez-les au passé.",
        "rows": [
          [
            "እኔ ወንድም __________ ።",
            "a) የለኝም ። b) ነበረኝ ።"
          ],
          [
            "እኛ ዛሬ ትምሕርት __________ ።",
            "a) የለንም ። b) ነበረንም ። (forme imprimée dans le corrigé ; attendu au passé affirmatif : ነበረን)"
          ],
          [
            "አልማዝ ትንሽ እኅት __________ ።",
            "a) የለቻትም ። b) ነበረቻት ።"
          ],
          [
            "ተረፈ ስንት መጽሐፍ __________ ?",
            "a) የለውም? b) ነበረው?"
          ],
          [
            "አንተ ሁለት መኪናዎች __________ ?",
            "a) የሉህም? b) ነበሩህ?"
          ],
          [
            "ወይዘሮ ፀሐይ ሁለት ልጆች __________ ።",
            "a) የሉዋቸውም ። b) ነበሩዋቸው ።"
          ],
          [
            "አንቺ ብዙ ገንዘብ __________ ? አዎ ፥ ብዙ ገንዘብ __________ ።",
            "a) የለሽም? አይደለም … የለኝም ። b) ነበረሸ? አዎ ፥ … ነበረኝ ።"
          ]
        ]
      },
      {
        "title": "Exercice 3",
        "instruction": "Comment diriez-vous en amharique ?",
        "rows": [
          [
            "Asäffa et Hirut ont quatre enfants.",
            "አሰፋና ኂሩት አራት ልጆች አሉዋቸው ።"
          ],
          [
            "Nous n’avons pas beaucoup d’argent.",
            "ብዙ ገንዘብ የለንም ።"
          ],
          [
            "La femme de M. Mulugeta a une voiture rouge.",
            "ያቶ ሙሉጌታ ሚስት ቀይ መኪና አላቸው/አላት ።"
          ],
          [
            "J’ai eu beaucoup de cours hier.",
            "ትናንትና ብዙ ትምሕርት (ክፍሎች) ነበረኝ/ነበሩኝ ።"
          ],
          [
            "Mme Tsehay avait un beau restaurant.",
            "ወይዘሮ ፀሐይ ቆንጆ ምግብ ቤት ነበራት/ነበራቸው ።"
          ],
          [
            "L’enseignant n’avait pas de livres.",
            "አስተማሪው መጽሐፍ አልነበራቸውም/አልነበረውም ።"
          ],
          [
            "As-tu beaucoup de frères ? Non, je n’ai pas de frère.",
            "ብዙ ውንድሞች አሉህ/አሉሽ/አሉዎ? አይ ፥ ወንድም የለኝም ።"
          ]
        ]
      },
      {
        "title": "Exercice 4",
        "instruction": "Dites en amharique a) que vous avez les éléments suivants ; b) que vous ne les avez pas.",
        "rows": [
          [
            "አዲስ መኪና",
            "a) አለኝ b) የለኝም (formes données par le manuel)"
          ],
          [
            "ሦስት ሚስቶች",
            "a) አሉኝ b) የሉኝም"
          ],
          [
            "ሁለት ወንድሞችና አንዲት እህት",
            "a) አሉኝ b) የሉኝም"
          ],
          [
            "ጥሩ መንግሥት",
            "a) አለኝ b) የለኝም"
          ],
          [
            "ብዙ ኢትዮጵያውያን አስተማሪዎች",
            "a) አሉኝ b) የሉኝም"
          ]
        ]
      },
      {
        "title": "Exercice 5",
        "instruction": "Réécrivez chaque phrase en conjuguant le verbe entre parenthèses. Vous pouvez consulter le glossaire si nécessaire.",
        "rows": [
          [
            "ሕይወት ምሳ (አልፈለገም) ።",
            "አልፈለገችም"
          ],
          [
            "እኔና ተረፈ ወደ ፖስታ ቤት (ሄደ) ።",
            "ሄድን"
          ],
          [
            "አቶ ሙሉጌታ ስንት ገንዘብ (አለው)? ብዙ ገንዘብ (የለውም) ።",
            "አላቸው — የላቸውም"
          ],
          [
            "አንተ ምሳ መቼ (በላ)? ከሁለት ሰዓት በፊት (በላ) ።",
            "በላህ — በላሁ"
          ],
          [
            "እነዚህ ተማሪዎች ዳቦ (በላ)ና ቡና (ጠጣ) ።",
            "በሉ — ጠጡ"
          ],
          [
            "እናቴ ቡናና ስኳር (ገዛ) ።",
            "ገዛች"
          ],
          [
            "እናንተ ከዬት (ደረሰ)? ከአሥመራ (ደረሰ) ።",
            "ደረሳችሁ — ደረስን"
          ],
          [
            "አቶ ከበደ ነጋዴ ነበሩ ፤ ሻይና ቡና (ሼጠ) ።",
            "ሼጡ"
          ]
        ]
      },
      {
        "title": "Exercice 6",
        "instruction": "Comment diriez-vous en amharique ?",
        "rows": [
          [
            "Je ne voulais pas déjeuner.",
            "ምሳ ለመብላት አልፈለግሁም ።"
          ],
          [
            "Almaz et Kebbede ont acheté une voiture neuve.",
            "አልማዝና ከበደ አዲስ መኪና ገዙ ።"
          ],
          [
            "Mme Tsehay est allée à la poste.",
            "ወይዘሮ ፀሐይ ወደ ፖስታ ቤት ሔደች ።"
          ],
          [
            "As-tu pris du café ?",
            "ቡና ጠጣህ/ጠጣሽ/ጠጡ?"
          ],
          [
            "Où sont allés les étudiants ?",
            "ተማሪዎቹ ወዴት ሔዱ?"
          ],
          [
            "M. Mohammed n’a pas payé l’addition.",
            "አቶ መሐመድ ሒሳቡን አልከፈሉም ።"
          ],
          [
            "Almaz, quand as-tu vu le film ?",
            "አልማዝ ፡ ፊልሙን መቼ አየሽ?"
          ],
          [
            "Ma mère a ouvert la porte.",
            "እናቴ በሩን ከፈተች ።"
          ]
        ]
      },
      {
        "title": "Exercice 7",
        "instruction": "Transformez les possessifs en የ- en suffixes possessifs, puis traduisez en français.",
        "rows": [
          [
            "የኔ አባት አስተማሪ ናቸው ።",
            "አባቴ አስተማሪ ናቸው ። — Mon père est enseignant."
          ],
          [
            "ይቺ ያንቺ መኪና ነች?",
            "ይቺ መኪናሽ ነች? — Est-ce ta voiture ?"
          ],
          [
            "የሱ ትልቅ ወንድም ከአዲስ አበባ ደረሰ ።",
            "ትልቁ ወንድሙ ከአዲስ አበባ ደረሰ ። — Son grand frère est arrivé d’Addis-Abeba (le corrigé anglais indique « à Addis-Abeba »)."
          ],
          [
            "የርስዎ ተማሪዎች ትጉ ናቸው? አዎ ፥ የኔ ተማሪዎች በጣም ትጉ ናቸው ።",
            "ተማሪዎችዎ ትጉ ናቸው? አዎ ፡ ተማሪዎቼ በጣም ትጉ ናቸው ። — Vos étudiants sont-ils travailleurs ? Oui, mes étudiants sont très travailleurs."
          ],
          [
            "የኔ እናት ወዴት ሄደች? ወደርስዋ እኅት ቤት ሄደች ።",
            "እናቴ ወዴት ሄደች? ወደእኅትዋ ቤት ሄደች ። — Où est allée ma mère ? Elle est allée chez sa sœur."
          ],
          [
            "የነርሱ ጓደኛ ብዙ ገንዘብ አለው ።",
            "ጓደኛቸው ብዙ ገንዘብ አለው ። — Leur ami a beaucoup d’argent."
          ],
          [
            "ያንተ ስም ማን ነው? የኔ ስም ዳዊት ነው ።",
            "ስምህ ማን ነው? ስሜ ዳዊት ነው ። — Comment t’appelles-tu ? Je m’appelle Dawit."
          ],
          [
            "መላኩ ከርሱ ወንድም ጋር ወደ ሲኒማ ቤት ሔደ ።",
            "መላኩ ከወንድሙ ጋር ወደ ሲኒማ ቤት ሔደ ። — Melaku est allé au cinéma avec son frère."
          ]
        ]
      },
      {
        "title": "Exercice 8",
        "instruction": "Associez les adjectifs aux noms déjà pourvus de suffixes possessifs, puis traduisez. Exemple : ልጅዋ → ትንሹ ልጅዋ (sa petite fille). Adjectifs : አዲስ addis (neuf), አሮጌ aroge (vieux), ሀብታም habtam (riche), ድሃ dïha (pauvre), ቀይ k’äyy (rouge), ጥቁር t’ïk’ur (noir), ጥሩ t’ïru (bon), መጥፎ mät’fo (mauvais), ትልቅ tïllïk’ (grand), ትንሽ tïnnïš (petit). D’autres réponses sont possibles.",
        "rows": [
          [
            "__________ መኪናዬ ።",
            "ቀዩ መኪናዬ — ma voiture rouge"
          ],
          [
            "__________ ጃኬትህ ።",
            "አዲሱ ጃኬትህ — ta veste neuve"
          ],
          [
            "__________ ወንድማችን ።",
            "ትልቁ ወንድማችን — notre grand frère"
          ],
          [
            "__________ ልብስዋ ።",
            "ጥቁሩ ልብስዋ — sa robe noire"
          ],
          [
            "__________ ቤታችሁ ።",
            "አሮጌው ቤታችሁ — votre vieille maison"
          ],
          [
            "__________ ጓደኛችን ።",
            "ሀብታሙ ጓደኛችን — notre ami riche"
          ],
          [
            "__________ ከተማው ።",
            "ትንሹ ከተማው — sa petite ville"
          ],
          [
            "__________ አገሬ ።",
            "ድሃው አገሬ — mon pays pauvre"
          ],
          [
            "__________ ክፍላቸው ።",
            "ትልቁ ክፍላቸው — leur grande pièce/classe"
          ],
          [
            "__________ እኅቱ ።",
            "ትንሸዋ እኅቱ — sa petite sœur"
          ]
        ]
      },
      {
        "title": "Exercice 9",
        "instruction": "Réécrivez les mots avec les lettres homophones lorsque c’est possible. Consultez le glossaire pour les mots inconnus. D’autres réponses sont possibles.",
        "rows": [
          [
            "ሠራተኛ",
            "ሰራተኛ"
          ],
          [
            "ዓለም",
            "አለም"
          ],
          [
            "ጽጌረዳ",
            "ፅጌረዳ"
          ],
          [
            "ውሐ",
            "ውሃ/ውሀ"
          ],
          [
            "መሀንድስ",
            "መሐንዲስ"
          ],
          [
            "ኃይለኛ",
            "ሐይለኛ/ሃይለኛ"
          ],
          [
            "ሲሶ",
            "ሢሦ"
          ],
          [
            "ፀሐፊ",
            "ጸሃፊ"
          ],
          [
            "ገለጸ",
            "ገለፀ"
          ],
          [
            "ስራ",
            "ሥራ"
          ],
          [
            "ሥነ ፅሑፍ",
            "ስነ ጽሁፍ"
          ],
          [
            "ሰንደቅ አላማ",
            "ሠንደቅ ዓላማ"
          ],
          [
            "መስሪያ ቤት",
            "መሥሪያ ቤት"
          ],
          [
            "ህንፃ",
            "ሕንጻ/ኅንጻ"
          ],
          [
            "ሕዝብ",
            "ህዝብ"
          ]
        ]
      }
    ],
    "dialogue": [
      [
        "አልማዝ · Almaz",
        "እንግዲህ አሁን ምግብ ቤቱ ደረስን።",
        "ïngïdih, ahun mïgïb betu därräsïn.",
        "Bon, nous voilà arrivées au restaurant."
      ],
      [
        "ሕይወት · Hiywät",
        "አዎ፥ መልካም ነው። እዚህ ቦታ አለ።",
        "awo, mälkam näw. ïzzih bota allä.",
        "Oui, très bien. Il y a de la place ici."
      ],
      [
        "አልማዝ · Almaz",
        "ኧረ! አቶ ሙሉጌታ አሉ። እሳቸው ካባቴ ጓደኞች አንዱ ናቸው። እንደምን ዋሉ አቶ ሙሉጌታ? ደህና ነዎት?",
        "ärä! ato Mulugeta allu. ïssaččäw kabbate gwaddäññočč andu naččäw … ïndämïn walu ato Mulugeta? dähna näwot?",
        "Oh ! Monsieur Mulugeta est ici. C'est l'un des amis de mon père… Comment allez-vous, Monsieur Mulugeta ? Vous allez bien ?"
      ],
      [
        "አቶ ሙሉጌታ · Ato Mulugeta",
        "ጤና ይስጥልኝ አልማዝ። ደህና ነኝ። እግዜር ይመስገን። እንደምን ዋልሽ? አንቺ ዛሬ ትምሕርት የለሽም እንዴ?",
        "t’ena yïst’ïllïñ Almaz. dähna näñ, ïgzer yïmmäsgän. ïndämïn walš? anči zare tïmhïrt yälläšïm ïnde?",
        "Bonjour, Almaz. Je vais bien, merci. Comment vas-tu ? Tu n'as pas cours aujourd'hui, dis donc ?"
      ],
      [
        "አልማዝ · Almaz",
        "ደህና ነኝ እግዜር ይመስገን። አይ፥ ዛሬ ከሰዓት በኋላ ክፍል የለንም። ሕይወት ጓደኛዬ ናት። እሷም እንደኔ ተማሪ ናት። እኔና ሕይወት ወደ አንድ ሌላ ምግብ ቤት ሄድን ነገር ግን ቦታ አላገኘንም። ምሳ መብላት ፈለግን።",
        "dähna näñ, ïgzer yïmmäsgän. ay, zare käsäat bähwala kïfïl yällänïm. Hïywät gwaddäññaye nat. ïsswamm ïndäne tämari nat. ïnenna Hïywät wädandï lela mïgïb bet hedïn, nägär gïn bota alagäññänïmm. mïsa mäblat fällägïn.",
        "Je vais bien, merci. Non, nous n'avons pas cours cet après-midi. Hiywet est mon amie. Nous sommes toutes les deux étudiantes. Hiywet et moi sommes allées dans un autre restaurant, mais nous n'avons pas trouvé de place. Nous voulions déjeuner."
      ],
      [
        "አቶ ሙሉጌታ · Ato Mulugeta",
        "እባካቸሁ፥ ኖር! እኔም ከናንተ ትምህርት ቤት ከብዙ ዓመት በፊት ነበርኩ። እኔና ያልማዝ አባት አብረን ተማርን። አገርሽ ዬት ነው ሕይወት? አዲስ አበባ?",
        "ïbakkaččuh, nor! … ïnemm kännantä tïmhïrtï bet käbïzu amät bäfit näbbärkw. ïnenna y-Almaz abbat abrän tämarn. agärïš yet näw Hïywät? Addis Abäba?",
        "Je vous en prie, joignez-vous à moi ! J'ai moi aussi fréquenté votre école il y a de nombreuses années. Le père d'Almaz et moi avons étudié ensemble. D'où viens-tu, Hiywet ? D'Addis-Abeba ?"
      ],
      [
        "ሕይወት · Hiywät",
        "አይደለም፥ አገሬ ጂማ ነው። የዛሬ ሁለት ሳምንት አዲስ አበባ ገባሁ። አባቴ በጂማ የመንግሥት ሠራተኛ ናቸው፥ ነገር ግን እዚህ አዲስ አበባ ተወለዱ። ወደዚህ ከተማ መምጣት አልፈለግሁም። አሁን ግን ካልማዝ ጋር ተዋወቅንና የከተማውን ኑሮ በጣም ለመድኩት። ትምሕርቴንም ስጨርስ እዚህ ለመኖር እፈልጋለሁ።",
        "aydälläm, agäre Jimma näw. yäzare hulätt sammïnt Addis Abäba gäbbahw. abbate bäJimma yämängïst särratäñña naččäw, nägär gïn ïzzih Addis Abäba täwällädu. wädäzzih kätäma mämt’at alfälläghum. ahun gïn k-Almaz gar täwawwäk’ïnïnna yäkätämawn nuro bät’am lämmädkut. tïmhïrtenïmm sïč’ärrïs ïzzih lämänor ïfällïgallähw.",
        "Non, je viens de Jimma. Je suis arrivée à Addis-Abeba il y a deux semaines. Mon père est fonctionnaire à Jimma, mais il est né ici, à Addis-Abeba. Au départ, je ne voulais pas venir en ville. Mais maintenant, j'ai fait connaissance avec Almaz et je me suis bien habituée à la vie citadine. Lorsque j'aurai terminé mes études, je voudrais vivre ici."
      ]
    ],
    "vocabulary": [
      [
        "እንግዲህ",
        "ïngïdih",
        "Eh bien, bon alors"
      ],
      [
        "መልካም",
        "mälkam",
        "Excellent, bien"
      ],
      [
        "አንዱ",
        "andu",
        "L’un de (avec la préposition ከ, ici « parmi, de »)"
      ],
      [
        "እንዴ",
        "ïnde",
        "Comment ! Particule de surprise ; seule ou en fin d’énoncé, ex. አይደሉም እንዴ (aydällum ïnde!)"
      ],
      [
        "ዛሬ",
        "zare",
        "Aujourd’hui"
      ],
      [
        "ክፍል",
        "kïfïl",
        "Classe, section, pièce"
      ],
      [
        "ነገር ግን",
        "nägär gïn",
        "Mais, cependant"
      ],
      [
        "ግን",
        "gïn",
        "Mais, cependant (souvent après le premier mot ou groupe de la phrase)"
      ],
      [
        "እባካችሁ",
        "ïbakkaččuh",
        "S’il vous plaît (plur. familier)"
      ],
      [
        "እባክህ",
        "ïbakkïh",
        "S’il te plaît (masc.)"
      ],
      [
        "እባክሽ",
        "ïbakkïš",
        "S’il te plaît (fém.)"
      ],
      [
        "እባክዎ",
        "ïbakkïwo",
        "S’il vous plaît (poli)"
      ],
      [
        "ያው",
        "yaw",
        "Le même ; démonstratif ያ + ‑w. ወደዚያው est ወደ + ያው."
      ],
      [
        "አገር",
        "agär",
        "Pays, terre, région d’origine"
      ],
      [
        "ሳምንት",
        "sammïnt",
        "Semaine"
      ],
      [
        "የዛሬ ሁለት ሳምንት",
        "yäzare hulätt sammïnt",
        "Il y a deux semaines (litt. aujourd'hui deux semaines)"
      ],
      [
        "መንግሥት",
        "mängïst",
        "Gouvernement, État"
      ],
      [
        "ሠራተኛ",
        "särratäñña",
        "Travailleur"
      ],
      [
        "ኑሮ",
        "nuro",
        "Vie, mode de vie"
      ],
      [
        "ደረስን",
        "därräsïn",
        "Nous sommes arrivés ; un bref ï facilite la prononciation du groupe final sn, comme dans hedïn et fällägïn."
      ],
      [
        "ደረስኩ",
        "därräskw",
        "Je suis arrivé (‑ኩ se prononce ‑kw si aucun suffixe ne suit)"
      ],
      [
        "ገባሁ",
        "gäbbahw",
        "Je suis entré, arrivé"
      ],
      [
        "ሄድን",
        "hedïn",
        "Nous sommes allés"
      ],
      [
        "ሄድኩ",
        "hedkw",
        "Je suis allé"
      ],
      [
        "ነበርኩ",
        "näbbärkw",
        "J’étais"
      ],
      [
        "ፈለግን",
        "fällägïn",
        "Nous voulions"
      ],
      [
        "መብላት ፈለግን",
        "mäblat fällägïn",
        "Nous voulions manger"
      ],
      [
        "አልፈለግሁም",
        "alfälläghum",
        "Je ne voulais pas"
      ],
      [
        "መምጣት አልፈለግሁም",
        "mämt’at alfälläghum",
        "Je ne voulais pas venir"
      ],
      [
        "አላገኘንም",
        "alagäññänïm",
        "Nous n’avons pas trouvé"
      ],
      [
        "ተማርን",
        "tämarn",
        "Nous avons étudié"
      ],
      [
        "አብረን ተማርን",
        "abrän tämarn",
        "Nous avons étudié ensemble (litt. étant ensemble, nous avons étudié)"
      ],
      [
        "ተወለዱ",
        "täwällädu",
        "Il est né (poli)"
      ],
      [
        "ተዋወቅን",
        "täwawwäk’ïn",
        "Nous avons fait connaissance"
      ],
      [
        "ለመድኩ",
        "lämmädkw",
        "Je me suis habitué, familiarisé"
      ],
      [
        "ለመድኩት",
        "lämmädkut",
        "Je m’y suis habitué"
      ],
      [
        "ስጨርስ",
        "sïč’ärrïs",
        "Quand je termine"
      ],
      [
        "መቀመጥ",
        "mäk’k’ämät’",
        "Habiter, s’installer"
      ],
      [
        "የለሽም",
        "yälläšïm",
        "Tu n’as pas (fém.)"
      ],
      [
        "የለንም",
        "yällänïm",
        "Nous n’avons pas"
      ],
      [
        "ኖር",
        "nor",
        "Bienvenue ! Formule d’accueil à une personne qui arrive"
      ],
      [
        "ነገረ",
        "näggärä",
        "Parler"
      ],
      [
        "አወቀ",
        "awwak’ä",
        "Savoir, connaître"
      ],
      [
        "ወሰደ",
        "wässädä",
        "Prendre, emporter"
      ],
      [
        "ወጣ",
        "wät’t’a",
        "Monter, sortir"
      ],
      [
        "በላ",
        "bälla",
        "Manger"
      ],
      [
        "ጠጣ",
        "t’ät’t’a",
        "Boire"
      ],
      [
        "ገዛ",
        "gäzza",
        "Acheter"
      ],
      [
        "ሼጠ",
        "šet’ä",
        "Vendre"
      ],
      [
        "ጀመረ",
        "jämmärä",
        "Commencer"
      ],
      [
        "ጨረሰ",
        "č’ärräsä",
        "Finir"
      ],
      [
        "ሰማ",
        "sämma",
        "Entendre"
      ],
      [
        "አየ",
        "ayyä",
        "Voir"
      ],
      [
        "ከፈተ",
        "käffätä",
        "Ouvrir"
      ],
      [
        "ዘጋ",
        "zägga",
        "Fermer"
      ],
      [
        "ሠራ",
        "särra",
        "Faire, travailler"
      ],
      [
        "ቆየ",
        "k’oyyä",
        "Attendre, rester sur place"
      ],
      [
        "ጻፈ",
        "s’afä",
        "Écrire"
      ],
      [
        "ላከ",
        "lakä",
        "Envoyer"
      ],
      [
        "ተመለሰ",
        "tämälläsä",
        "Il est retourné, revenu"
      ],
      [
        "ሰጠው",
        "sät’t’äw",
        "Il lui a donné"
      ]
    ]
  }
];

export const amharicLessons = [...baseAmharicLessons, unit4, unit5, unit6, unit7, unit8, unit9, unit10, unit11, unit12, unit13, unit14];
