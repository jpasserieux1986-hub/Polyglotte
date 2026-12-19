const lesson = (n,sourceTitle,title,sourceTitleRefs,rows,notes,translations,gaps)=>({
 id:'ru-les-'+n,level:'A0',sourceLessonNumber:n,sourceTitle,title,sourceTitleRefs,
 dialogue:rows.map(([ru,latin,fr])=>['',ru,latin,fr]),
 sourceInlineRefs:rows.map(row=>row[3]||[]),
 sourceNotes:notes.map((text,i)=>({number:i+1,text})),
 exercises:[...translations.map(([prompt,solution])=>({direction:'ru-fr',prompt,solution})),
 ...gaps.map(([prompt,translation,solution])=>({direction:'fr-ru',prompt,translation,solution}))]
})
export const russianSupplementaryLessons=[
lesson(1,'Как дела́?','Comment ça va ?',[],[
 ['Добрый день, Надя!','dobRîï diégnᵉ nadia','Bonjour *(Bon jour)*, Nadia !',[['день',[1]]]],
 ['Привет, Саша!','pRiviét sacha','Salut, Sacha !',[['Саша',[2]]]],
 ['Как дела?','kak diLa','Comment ça va *(Comment affaires)* ?',[['дела',[3]]]],
 ['Хорошо, спасибо.','HaRacho spassibᵃ','Bien, merci.'],
 ['А у вас?','a ou vass','Et vous *(Et chez vous)* ?',[['вас',[4]]]],
 ['Спасибо, всё хорошо.','spassibᵃ fsio HaRacho','Merci, tout [va] bien.']
],[
 'On salue par до́брый день [dobRîï diégnᵉ] dans la journée, approximativement jusqu’à six heures du soir.',
 'Са́ша [sacha] est le diminutif de Алекса́ндр [aliksa-ndR], où le son [an] n’est pas nasal et se prononce comme dans âne ou banane, tout comme На́дя [nadia] est celui de Наде́жда [nadiéjda]. Et même si les deux versions d’un même prénom ne se ressemblent pas beaucoup, il faudra que vous vous y habituiez, car les Russes adorent les diminutifs et les utilisent beaucoup !',
 'Как дела́? [kak diLa], littéralement “Comment [vont les] affaires ?”, s’utilise très souvent dans la langue parlée. C’est l’équivalent du Ça va ? français. Mais ne vous étonnez pas si au lieu d’une réponse de politesse courte un Russe commence à vous raconter sa vie…',
 'En russe, l’ordre des mots dans la phrase est très souple. Au lieu de dire tout simplement Как дела́? [kak diLa] vous pouvez ajouter у вас? [ou vass] et intercaler cette expression de la façon suivante : Как у вас дела́? [kak ou vass diLa], Comment allez-vous ?'
],[
 ['– Саша, добрый день! – Привет!','– Bonjour Sacha ! – Salut !'],['Как дела?','Comment ça va ?'],['Спасибо, Надя!','Merci Nadia !'],['Всё хорошо.','Tout va bien.'],['Как у вас дела?','Comment allez-vous ?']
],[
 ['... дела?','Comment ça va ?','Как дела?'],['Хорошо, ....... .','Bien, merci.','Хорошо, спасибо.'],['......!','Salut !','Привет!'],['Добрый ....!','Bonjour !','Добрый день!'],['... хорошо.','Tout va bien.','Всё хорошо.']
]),
lesson(2,'Кто́ это?','Qui est-ce ?',[1],[
 ['Здравствуйте!','zdRastvouïtié','Bonjour !',[['Здравствуйте',[2]]]],
 ['Кто это?','ktoétᵃ','Qui [est-] ce ?',[['это',[3,4]]]],
 ['Это – Надежда и Виктор.','étᵃ nadiéjda i viktᵃR','Ce [sont] Nadiejda et Victor.'],
 ['Надя – журналистка.','nadia jouRnalistka','Nadia [est] journaliste.',[['журналистка',[5]]]],
 ['А Виктор тоже журналист?','a viktᵃR tojᵉ jouRnalist','Et Victor [est-il] aussi journaliste ?',[['журналист',[6]]]],
 ['Нет, он – студент.','niét o-n stoudiént','Non, il [est] étudiant.']
],[
 'кто [kto], qui, s’emploie pour désigner tout être animé (personnes et animaux).',
 'здра́вствуйте! est un mot très utile, car il peut être utilisé à tout moment de la journée pour saluer quelqu’un que l’on vouvoie. Il se traduit littéralement par portez-vous bien. Et puis… Félicitations ! vous avez appris un des mots parmi les plus difficiles à prononcer de la langue russe…',
 'Comme vous pouvez le constater (phrases 3–6), au présent de l’indicatif, à la forme affirmative ou interrogative, le verbe être, быть [bîtᵉ], n’est pas exprimé. À l’écrit, on le remplace souvent par un tiret. À l’oral, il est marqué par une pause.',
 'Le pronom démonstratif э́то [étᵃ] se traduit comme c’est ou ce sont. Tout dépend du sujet. L’omission du verbe être au présent aide beaucoup : vous n’avez même pas à vous demander quelle forme utiliser (singulier ou pluriel), ou quel genre (masculin ou féminin). Facile !',
 'журнали́ст [jouRnalist] / журнали́стка [jouRnalistka] se traduit par un/une journaliste ; mais faites attention : l’article n’existe pas en russe, et le genre des mots est indiqué par leur terminaison. En règle générale, les mots se terminant par une consonne : журнали́ст [jouRnalist], студе́нт [stoudiént], etc. sont du masculin, et ceux qui se terminent par -а, comme журнали́стка [jouRnalistka] sont du féminin.',
 'L’ordre des mots dans une phrase interrogative peut rester le même que dans une phrase affirmative. Dans ce cas, seule l’intonation change.'
],[
 ['– Здравствуйте, Надя! – Добрый день, Виктор!','– Bonjour Nadia ! – Bonjour, Victor !'],['– Это Надя.','– C’est Nadia.'],['– Кто Виктор? – Он журналист.','– Qui est Victor ? – Il est journaliste.'],['Нет, Надя журналистка.','Non, Nadia est journaliste.'],['Это он.','C’est lui.']
],[
 ['............!','Bonjour !','Здравствуйте!'],['... это?','Qui est-ce ?','Кто это?'],['Он .........?','Est-il journaliste ?','Он журналист?'],['. Виктор .... студент?','Et Victor aussi est étudiant ?','А Виктор тоже студент?'],['... это .. .','Non, c’est lui.','Нет, это он.']
])]
