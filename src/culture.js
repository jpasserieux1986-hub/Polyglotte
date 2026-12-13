const notes={
albanian:"En Albanie, les traditions diffèrent entre les régions côtières, les villes et les montagnes. L’hospitalité et les liens familiaux sont souvent valorisés.",
german:"L’espace germanophone réunit plusieurs pays et de fortes différences régionales. Le vocabulaire et les formules de politesse varient entre Allemagne, Autriche et Suisse.",
masri:"L’arabe égyptien est très présent dans les conversations, les films et la musique. Il coexiste avec l’arabe standard, davantage utilisé dans les contextes formels.",
sudanese:"Le Soudan rassemble une grande diversité de langues et de traditions. L’arabe soudanais varie selon les régions et les interlocuteurs.",
armenian:"L’arménien possède deux grandes normes, orientale et occidentale, liées à des communautés et des histoires différentes.",
chinese:"Le mandarin standard coexiste en Chine avec une grande diversité de langues et de variétés régionales.",
darija:"La darija marocaine varie selon les régions. Elle coexiste avec l’amazighe, le français et l’arabe standard, selon les interlocuteurs.",
farsi:"Le persan est parlé en Iran, en Afghanistan sous le nom de dari, et au Tadjikistan sous une forme différente. Les registres varient selon les pays.",
georgian:"En Géorgie, la supra, table traditionnelle ponctuée de toasts, est un moment de convivialité. Les pratiques varient selon les familles.",
greek:"La Grèce possède des traditions régionales diverses, entre continent et îles. Les cafés, les places et les repas partagés sont des lieux de sociabilité.",
hebrew:"L’hébreu moderne est la langue quotidienne d’une société multilingue. En Israël, il coexiste notamment avec l’arabe et de nombreuses langues familiales.",
italian:"L’Italie présente une forte diversité régionale, perceptible dans les accents, le vocabulaire et les cuisines locales.",
japanese:"Au Japon, les niveaux de politesse et les formes d’adresse dépendent de la relation entre les interlocuteurs et du cadre de l’échange.",
dutch:"Le néerlandais est parlé aux Pays-Bas et en Belgique, où le flamand présente des différences de vocabulaire, d’accent et d’usage.",
pashto:"Le pachto possède plusieurs variétés régionales, notamment en Afghanistan et au Pakistan. Les formes de politesse peuvent varier.",
portuguese:"Le portugais européen se distingue du portugais brésilien par la prononciation, certains mots et des usages grammaticaux.",
romanian:"La Roumanie réunit des traditions régionales variées, des Carpates au delta du Danube. Certaines régions connaissent un multilinguisme quotidien.",
russian:"Le russe est parlé dans un vaste espace géographique. Les diminutifs et les formules d’adresse jouent un rôle important selon la proximité.",
swahili:"Le swahili est une langue majeure de communication en Afrique de l’Est. Les variantes tanzanienne et kényane présentent quelques différences.",
tigrinya:"Le tigrigna est parlé principalement en Érythrée et dans le nord de l’Éthiopie. Il s’écrit avec le système guèze.",
wolof:"Le wolof joue un rôle majeur au Sénégal et coexiste avec le français et de nombreuses langues nationales."
};
export function getCultureNote(id,c){const base=notes[id]||"Les usages linguistiques varient selon les régions, les générations et les personnes. Observez les formules et le degré de politesse.";return c?.setting?`${base} Dans cette scène (${c.setting.toLowerCase()}), prêtez attention au registre choisi et à la manière dont les interlocuteurs adaptent leurs formulations.`:base;}
