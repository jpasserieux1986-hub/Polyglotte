// Countries of official or established regional use, not diaspora-by-default.
// Several languages span borders; the index deliberately permits multiple matches.
const countryCodes={
  albanian:'AL XK MK ME RS', german:'DE AT CH LI LU BE', amharic:'ET', english:'GB IE US CA AU NZ ZA NG GH KE UG TZ ZM ZW BW NA MW SL LR GM CM RW SS SD IN PK PH SG MT BZ JM TT BS BB GY AG DM KN LC VC GD FJ PG SB VU WS TO KI TV NR FM MH PW', masri:'EG', sudanese:'SD', arabic:'MA DZ TN LY EG SD MR IQ SY LB JO PS IL SA YE OM AE QA BH KW DJ KM SO TD ER', armenian:'AM', azeri:'AZ IR', bambara:'ML', basque:'ES FR', bhojpuri:'IN NP', belarusian:'BY', burmese:'MM', bosnian:'BA ME RS', breton:'FR', bulgarian:'BG', catalan:'ES AD FR IT', chinese:'CN TW SG MY', korean:'KR KP', croatian:'HR BA ME', danish:'DK FO GL', dari:'AF', darija:'MA', egyptian_ancient:'EG', spanish:'ES MX GT HN SV NI CR PA CU DO PR CO VE EC PE BO CL AR UY PY GQ US', estonian:'EE', finnish:'FI SE', fon:'BJ TG', scottish_gaelic:'GB', georgian:'GE', greek:'GR CY', greek_ancient:'GR CY', gujarati:'IN', hausa:'NG NE GH BJ TG TD CM SD', hebrew:'IL', hungarian:'HU RO SK RS UA AT', igbo:'NG', indonesian:'ID', irish:'IE GB', icelandic:'IS', italian:'IT CH SM VA HR SI', japanese:'JP', kabyle:'DZ', kannada:'IN', khmer:'KH VN', kyrgyz:'KG CN', kurmanji:'TR SY IQ IR AM', lao:'LA TH', latin:'IT VA', latvian:'LV', lingala:'CD CG AO CF', lithuanian:'LT', macedonian:'MK', malayalam:'IN', malagasy:'MG', maltese:'MT', marathi:'IN', mongolian:'MN CN', dutch:'NL BE SR AW CW SX', nepali:'NP IN BT', norwegian:'NO', occitan:'FR ES IT', odia:'IN', uzbek:'UZ AF TJ KG KZ', pashto:'AF PK', punjabi:'IN PK', farsi:'IR', polish:'PL', portuguese_br:'BR', portuguese:'PT AO MZ CV GW ST TL GQ', pular:'GN SN GM MR ML GW SL', quechua:'PE BO AR CL', romanian:'RO MD', russian:'RU BY KZ KG UA EE LV LT', serbian:'RS BA ME XK', shona:'ZW MZ', sindhi:'PK IN', slovak:'SK CZ RS', slovenian:'SI IT AT', swedish:'SE FI', swahili:'TZ KE UG CD RW BI MZ KM SO', tagalog:'PH', tamazight:'MA', tamil:'IN LK SG MY', czech:'CZ SK', chechen:'RU', telugu:'IN', thai:'TH', tigrinya:'ER ET', turkish:'TR CY BG', ukrainian:'UA', vietnamese:'VN', wolof:'SN GM MR', xhosa:'ZA ZW', zulu:'ZA', welsh:'GB', somali:'SO DJ ET KE', afrikaans:'ZA NA BW', urdu:'PK IN', malay:'MY BN SG', kazakh:'KZ CN MN', hindi:'IN FJ', arabic_lebanese:'LB', arabic_algerian:'DZ', arabic_tunisian:'TN', arabic_jordanian:'JO', arabic_saudi:'SA', tajik:'TJ UZ AF', bengali:'BD IN',
};
const continents={
 'Europe':'AL XK MK ME RS DE AT CH LI LU BE GB IE FR ES AD IT HR SI BA BG DK FO EE FI SE GR CY HU RO SK UA IS VA SM LT LV MD MT NL NO PL PT RU CZ BY',
 'Afrique':'ET ZA NG GH KE UG TZ ZM ZW BW NA MW SL LR GM CM RW SS SD MA DZ TN LY EG MR DJ KM SO TD ER BF ML BJ TG NE CD CG AO CF CV GW ST MZ MG GQ GN BI',
 'Asie':'IN PK PH SG AF IQ SY LB JO PS IL SA YE OM AE QA BH KW AM AZ IR MM CN TW MY KR KP GE ID JP KH VN KG TR LA NP BT LK MN TH UZ TJ KZ BD BN CY TL RU',
 'Amérique du Nord':'US CA MX GT HN SV NI CR PA CU DO PR BZ JM TT BS BB AG DM KN LC VC GD GL AW CW SX',
 'Amérique du Sud':'CO VE EC PE BO CL AR UY PY BR GY SR',
 'Océanie':'AU NZ FJ PG SB VU WS TO KI TV NR FM MH PW',
};
const regionCountries={
 'Maghreb':'MA DZ TN LY MR',
 'Moyen-Orient':'IQ SY LB JO PS IL SA YE OM AE QA BH KW IR TR EG',
 'Caraïbes':'CU DO PR JM TT BS BB AG DM KN LC VC GD AW CW SX',
 'Balkans':'AL XK MK ME RS BA HR SI BG GR RO',
 'Caucase':'AM AZ GE',
 'Asie centrale':'KZ KG TJ UZ',
 'Afrique de l’Ouest':'SN GM MR ML GN GW SL LR GH NG BJ TG NE BF',
 'Afrique de l’Est':'ET ER DJ SO KE UG TZ RW BI SS SD',
 'Amérique latine':'MX GT HN SV NI CR PA CU DO PR CO VE EC PE BO CL AR UY PY BR',
 'Amérique':'US CA MX GT HN SV NI CR PA CU DO PR CO VE EC PE BO CL AR UY PY BR BZ JM TT BS BB GY SR AG DM KN LC VC GD AW CW SX GL',
};
const countryAliases={
 GB:'Grande-Bretagne Royaume Uni UK United Kingdom Britain',US:'USA Etats Unis États-Unis Amérique États Unis d’Amérique United States',CZ:'République tchèque Czech Republic',CI:'Cote Ivoire Côte d’Ivoire',CD:'RDC RD Congo Congo Kinshasa République démocratique du Congo Congo-Kinshasa',CG:'Congo Brazzaville Congo-Brazzaville République du Congo',KR:'Corée Corée du Sud South Korea',KP:'Corée Corée du Nord North Korea',CN:'Chine China',TW:'Taïwan Taiwan',MM:'Birmanie Myanmar Burma',RU:'Russie Russie fédération Tchétchénie',MA:'Maroc Morocco',GE:'Géorgie Georgia',AZ:'Azerbaïdjan Azerbaijan',IR:'Iran Perse Persia',TR:'Turquie Türkiye',AE:'Émirats Arabes Unis UAE',PS:'Palestine Territoires palestiniens',XK:'Kosovo',MK:'Macédoine Macédoine du Nord',NL:'Hollande Pays Bas Netherlands',CH:'Suisse Switzerland',CV:'Cap Vert Cabo Verde',SZ:'Swaziland Eswatini',TL:'Timor Oriental Timor-Leste',BN:'Brunei',TZ:'Tanzanie Tanzania',SA:'Arabie Saoudite Arabie saoudienne Saudi Arabia',EG:'Égypte Egypte Egypt',ES:'Espagne Spain',FR:'France France métropolitaine',BE:'Belgique Belgium',GR:'Grèce Greece',PT:'Portugal',BR:'Brésil Brasil Brazil',ZA:'Afrique du Sud South Africa',BA:'Bosnie Bosnie Herzégovine',IN:'Inde India',PK:'Pakistan',AF:'Afghanistan',MX:'Mexique Mexico',CA:'Canada',AU:'Australie Australia',NZ:'Nouvelle Zélande New Zealand',FO:'Féroé Îles Féroé',GL:'Groenland',SO:'Somalie Somaliland'
};
const languageAliases={
 darija:'darija marocain arabe marocain marocain maghribi darja', masri:'masri arabe egyptien egyptien dialectal', arabic:'arabe moderne arabe littéral arabe classique arabe standard moderne fusha', farsi:'farsi persan perse iranien', dari:'dari persan afghan', arabic_lebanese:'libanais levantin arabe levantin', arabic_algerian:'algérien darja arabe dziriya', arabic_tunisian:'tunisien derja', arabic_jordanian:'jordanien levantin', arabic_saudi:'saoudien hijazi hedjazi', greek:'grec moderne hellénique', greek_ancient:'grec ancien antique', egyptian_ancient:'égyptien ancien hiéroglyphes hieroglyphes ancien égypte', portuguese:'portugais portugal lusitanien', portuguese_br:'brésilien portugais brésil brasileiro', irish:'gaélique irlandais irish gaeilge', scottish_gaelic:'écossais gaélique gaelic scottish gàidhlig', basque:'basque euskara euskera pays basque', breton:'breton brezhoneg bretagne', occitan:'occitan occitanie langue d’oc', catalan:'catalan catalunya catalogne', chinese:'mandarin chinois putonghua', hebrew:'hebreu ivrit', pular:'peul pulaar fulfulde fulani', tamazight:'amazigh berbère atlas', kabyle:'berbère kabylie taqbaylit', kurmanji:'kurde kurmandji kurmanji', ukrainian:'ukrainien ukrainian', pashto:'pachto pashto pashtoun', kyrgyz:'kirghiz kirghize kyrgyz kirghizstan', azeri:'azéri azerbaïdjanais', thai:'thaï thaïlandais thai', burmese:'birman burmese myanmar', czech:'tchèque tchécoslovaque', punjabi:'pendjabi punjabi panjabi pendjab', odia:'odia oriya', quechua:'quechua quichua quechua du sud runasimi', tigrinya:'tigrigna tigrinya tigré', malay:'malais bahasa melayu', indonesian:'bahasa indonesia indonésien', wolof:'wolof ouolof', tajik:'tadjik tajik', bengali:'bengali bangla', tagalog:'tagalog filipino philippin', malagasy:'malgache madagascar', hindi:'hindi hindoustani hindustani',
};
const regionalAliases={
 breton:'Bretagne',basque:'Pays basque Euskadi Navarre',catalan:'Catalogne Pays catalans Valence Îles Baléares',occitan:'Occitanie Provence',welsh:'Pays de Galles Wales Cymru',scottish_gaelic:'Écosse Scotland',irish:'Irlande du Nord',chechen:'Tchétchénie',tamazight:'Atlas central',kabyle:'Kabylie',gujarati:'Gujarat',punjabi:'Pendjab Punjab',hindi:'Inde du Nord',bhojpuri:'Bihar Uttar Pradesh',marathi:'Maharashtra',kannada:'Karnataka',telugu:'Andhra Pradesh Telangana',tamil:'Tamil Nadu',malayalam:'Kerala',odia:'Odisha Orissa',sindhi:'Sindh',kurmanji:'Kurdistan',
};
const countryNameOverrides={CD:'République démocratique du Congo',CG:'Congo-Brazzaville',XK:'Kosovo'};
const countryNames=new Intl.DisplayNames(['fr'],{type:'region'});
const names=code=>countryNameOverrides[code]||countryNames.of(code)||code;
export function searchNormalize(value){
 return String(value??'').toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu,'').replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/[’'–—-]/g,' ').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
}
const split=s=>String(s||'').split(' ').filter(Boolean);
const countryGroups=Object.entries(continents).map(([name,codes])=>[name,new Set(split(codes))]);
const regionGroups=Object.entries(regionCountries).map(([name,codes])=>[name,new Set(split(codes))]);
export function buildLanguageIndex(languages){
 return languages.map(language=>{
  const codes=split(countryCodes[language.id]);const countries=codes.map(code=>({code,name:names(code),match:searchNormalize(names(code)+' '+(countryAliases[code]||''))}));
  const continentNames=countryGroups.filter(([,set])=>codes.some(c=>set.has(c))).map(([name])=>name);
  const regions=regionGroups.filter(([,set])=>codes.some(c=>set.has(c))).map(([name])=>name);
  const languageText=searchNormalize([language.name,language.native,language.id.replaceAll('_',' '),languageAliases[language.id]].filter(Boolean).join(' '));
  const placeText=searchNormalize([regionalAliases[language.id],...countries.map(c=>c.match),...continentNames,...regions].filter(Boolean).join(' '));
  return {...language,countries,continents:continentNames,regions,languageText,placeText};
 });
}
export function findLanguages(index,query){
 const q=searchNormalize(query);if(!q)return index.map(language=>({language,matchedCountries:[],rank:0}));
 const words=q.split(' ');
 const exactContinent=Object.entries(continents).find(([name])=>searchNormalize(name)===q)?.[0];
 const exactRegion=Object.entries(regionCountries).find(([name])=>searchNormalize(name)===q)?.[0];
 const localRegions={
  'ecosse':['english','scottish_gaelic'],'scotland':['english','scottish_gaelic'],'pays de galles':['english','welsh'],'wales':['english','welsh'],'angleterre':['english'],'england':['english'],'irlande du nord':['english','irish'],'pays basque':['basque'],'bretagne':['breton'],'occitanie':['occitan'],'catalogne':['catalan'],'tchetchenie':['chechen','russian'],
 };
 const localIds=localRegions[q];
 const allCountries=[...new Map(index.flatMap(l=>l.countries.map(c=>[c.code,c]))).values()];
 const shorthand={'rdc':['CD'],'congo':['CD','CG'],'coree':['KR','KP'],'hollande':['NL'],'usa':['US'],'uk':['GB'],'republique tcheque':['CZ'],'birmanie':['MM'],'tchequie':['CZ']};
 const exactCodes=shorthand[q]||allCountries.filter(c=>searchNormalize(c.name)===q).map(c=>c.code);
 return index.flatMap(language=>{
  if(exactContinent&&!language.continents.includes(exactContinent))return [];
  if(exactRegion&&!language.regions.includes(exactRegion))return [];
  if(localIds&&!localIds.includes(language.id))return [];
  if(exactCodes.length&&!language.countries.some(c=>exactCodes.includes(c.code)))return [];

  const primary=searchNormalize(language.name), native=searchNormalize(language.native);
  const languageMatch=words.every(word=>language.languageText.includes(word));
  const placeMatch=words.every(word=>language.placeText.includes(word));
  const mixed=words.every(word=>language.languageText.includes(word)||language.placeText.includes(word));
  if(!mixed&&!localIds&&!exactCodes.length)return [];
  const matchedCountries=language.countries.filter(c=>exactCodes.length?exactCodes.includes(c.code):words.every(w=>c.match.includes(w)));
  const rank=exactContinent||exactRegion?0:primary===q||native===q?0:primary.startsWith(q)||native.startsWith(q)?1:languageMatch?2:placeMatch?3:4;
  return [{language,matchedCountries,rank}];
 }).sort((a,b)=>a.rank-b.rank||a.language.name.localeCompare(b.language.name,'fr'));
}
export const continentFilters=['Europe','Afrique','Asie','Amérique du Nord','Amérique du Sud','Océanie'];
