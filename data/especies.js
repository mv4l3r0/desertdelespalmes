// Fichas de flora, fauna y geología del Parc Natural del Desert de les Palmes.
// Fuentes: PRUG del Parc Natural (Decreto 95/1995), IGME (Mapa Geológico 1:50.000, hojas 616 y 641) y listas de campo.
window.ESPECIES = [
  /* ==================== FLORA ==================== */
  {
    "tipo": "Flora",
    "nombre": {
      "es": "madroño",
      "va": "arboç",
      "en": "strawberry tree"
    },
    "cientifico": "Arbutus unedo",
    "texto": {
      "es": "Arbusto perennifolio muy abundante en las umbrías y barrancos silíceos del parque, donde forma parte del maquis mediterráneo junto al brezo y el durillo.",
      "va": "Arbust perennifoli molt abundant a les obagues i barrancs silicis del parc, on forma part de la màquia mediterrània al costat del bruc i el marfull.",
      "en": "Evergreen shrub abundant on shaded siliceous slopes and ravines of the park, forming Mediterranean maquis alongside tree heath and laurustinus."
    },
    "inatObs": "418443787",
    "inatPhoto": "476691466",
    "credito": { "autor": "Francisco Valverde", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "durillo",
      "va": "marfull",
      "en": "laurustinus"
    },
    "cientifico": "Viburnum tinus",
    "texto": {
      "es": "Arbusto característico de los bosques frescos y laderas orientadas al norte, reconocible por sus ramilletes de flores blancas invernales y frutos azul metálico.",
      "va": "Arbust característic dels boscos frescos i vessants orientats al nord, reconeixible pels seus ramells de flors blanques hivernals i fruits blau metàl·lic.",
      "en": "Characteristic shrub of cool woodlands and north-facing slopes, recognisable by its winter clusters of white flowers and metallic-blue berries."
    },
    "inatPhoto": "476690949",
    "credito": { "autor": "Francisco Valverde", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "brezo",
      "va": "bruc boal",
      "en": "tree heath"
    },
    "cientifico": "Erica arborea",
    "texto": {
      "es": "Indicador fiel de los suelos ácidos desarrollados sobre areniscas de rodeno. Florece a finales de invierno cubriendo las laderas de blanco.",
      "va": "Indicador fidel dels sòls àcids desenvolupats sobre gresos de rodeno. Floreix a finals d'hivern cobrint els vessants de blanc.",
      "en": "Faithful indicator of acidic soils developed over red sandstone (rodeno). It blooms in late winter, blanketing the slopes in white."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "enebro de la miera",
      "va": "ginebre",
      "en": "prickly juniper"
    },
    "cientifico": "Juniperus oxycedrus",
    "texto": {
      "es": "Conífera arbustiva resistente a la sequía y los suelos pedregosos, identificable por las dos bandas blancas en el haz de sus acículas punzantes.",
      "va": "Conífera arbustiva resistent a la sequera i als sòls pedregosos, identificable per les dues bandes blanques a l'anvers de les seues acícules punxants.",
      "en": "Drought-hardy shrubby conifer of rocky slopes, identifiable by the two white stomatal bands on the upper side of its sharp needles."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "sabina",
      "va": "savina",
      "en": "Phoenician juniper"
    },
    "cientifico": "Juniperus phoenicea",
    "texto": {
      "es": "Presente especialmente en los afloramientos calizos y espolones rocosos más secos y soleados del macizo.",
      "va": "Present especialment als afloraments calcaris i esperons rocosos més secs i assolellats del massís.",
      "en": "Found especially on limestone outcrops and the driest, sun-exposed rocky spurs of the massif."
    },
    "inatObs": "207129802",
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "palmito",
      "va": "margalló",
      "en": "European fan palm"
    },
    "cientifico": "Chamaerops humilis",
    "texto": {
      "es": "Única palmera autóctona de la Europa continental y especie emblemática que da nombre al paraje; muy común en solanas y matorrales litorales.",
      "va": "Única palmera autòctona de l'Europa continental i espècie emblemàtica que dóna nom al paratge; molt comuna a solanes i matollars litorals.",
      "en": "The only native palm of mainland Europe and the emblematic species after which the park is named; common on sunny coastal scrublands."
    },
    "inatObs": "204526000",
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "romero",
      "va": "romer",
      "en": "rosemary"
    },
    "cientifico": "Rosmarinus officinalis",
    "texto": {
      "es": "Mata aromática omnipresente en los matorrales heliófilos del parque, con floración casi continua durante los meses templados.",
      "va": "Mata aromàtica omnipresent als matollars heliòfils del parc, amb floració quasi contínua durant els mesos temperats.",
      "en": "Aromatic shrub ubiquitous across sun-drenched scrublands in the park, blooming nearly year-round in mild weather."
    },
    "inatObs": "204523973",
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "tomillo",
      "va": "farigola",
      "en": "common thyme"
    },
    "cientifico": "Thymus vulgaris",
    "texto": {
      "es": "Pequeño arbusto aromático de los claros pedregosos y bordes de senda, clave para los polinizadores mediterráneos en primavera.",
      "va": "Xicotet arbust aromàtic dels clars pedregosos i vores de senda, clau per als pol·linitzadors mediterranis a la primavera.",
      "en": "Small aromatic subshrub of stony clearings and trail edges, vital for Mediterranean pollinators in spring."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "jara blanca",
      "va": "estepa blanca",
      "en": "grey-leaved cistus"
    },
    "cientifico": "Cistus albidus",
    "texto": {
      "es": "Jara de hojas aterciopeladas grisáceas y grandes flores rosadas, habitual en matorrales soleados y zonas en regeneración.",
      "va": "Estepa de fulles vellutades grisoses i grans flors rosades, habitual en matollars assolellats i zones en regeneració.",
      "en": "Rockrose with velvety greyish leaves and large pink flowers, common in sunny scrub and regenerating clearings."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "jara negra",
      "va": "estepa negra",
      "en": "Montpellier cistus"
    },
    "cientifico": "Cistus monspeliensis",
    "texto": {
      "es": "Jara de hojas estrechas, pegajosas y muy aromáticas con flores blancas, abundante sobre suelos silíceos de rodeno.",
      "va": "Estepa de fulles estretes, apegaloses i molt aromàtiques amb flors blanques, abundant sobre sòls silicis de rodeno.",
      "en": "Rockrose with narrow, sticky, resinous leaves and white flowers, thriving on acidic red-sandstone soils."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "pino rodeno",
      "va": "pinastre",
      "en": "maritime pine"
    },
    "cientifico": "Pinus pinaster",
    "texto": {
      "es": "Pino de corteza gruesa y rojiza adaptado a los suelos silíceos ácidos del corazón del macizo y a la influencia húmeda de las brisas marinas.",
      "va": "Pi d'escorça gruixuda i rogenca adaptat als sòls silicis àcids del cor del massís i a la influència humida de les brises marines.",
      "en": "Thick, reddish-barked pine adapted to the acidic siliceous soils at the heart of the massif and humid sea breezes."
    },
    "inatObs": "62749702",
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "pino carrasco",
      "va": "pi blanc",
      "en": "Aleppo pine"
    },
    "cientifico": "Pinus halepensis",
    "texto": {
      "es": "Conífera dominante en las cotas bajas y vertientes calizas más secas del entorno del parque.",
      "va": "Conífera dominant a les cotes baixes i vessants calcaris més secs de l'entorn del parc.",
      "en": "Dominant conifer on lower elevations and drier limestone slopes surrounding the park."
    },
    "inatObs": "207718145",
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "encina",
      "va": "carrasca / alzina",
      "en": "holm oak"
    },
    "cientifico": "Quercus ilex",
    "texto": {
      "es": "Arbolado esclerófilo perennifolio clave en las umbrías y barrancos del macizo, formando bosques densos o formaciones arbustivas en laderas frescas.",
      "va": "Arbrat escleròfil perennifoli clau a les obagues i barrancs del massís, formant boscos densos o formacions arbustives en vessants frescos.",
      "en": "Key evergreen sclerophyllous tree in shaded ravines and slopes of the massif, forming dense woods or shrub formations."
    },
    "inatPhoto": "756784291",
    "credito": { "autor": "joanfeliu", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "alcornoque",
      "va": "surera",
      "en": "cork oak"
    },
    "cientifico": "Quercus suber",
    "texto": {
      "es": "Árbol de corteza suberosa gruesa y agrietada característico de los suelos silíceos y areniscas de rodeno, con manchas forestales singulares en el parque.",
      "va": "Arbre d'escorça surera gruixuda i clivellada característic dels sòls silicis i gresos de rodeno, amb taques forestals singulars al parc.",
      "en": "Thick, fissured cork-barked tree characteristic of siliceous soils and red sandstone, with notable groves in the park."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "coscoja",
      "va": "coscoll",
      "en": "kermes oak"
    },
    "cientifico": "Quercus coccifera",
    "texto": {
      "es": "Arbusto perenne de hojas coriáceas y espinosas muy extendido en matorrales mediterráneos secos y laderas soleadas del macizo.",
      "va": "Arbust perenne de fulles coriàcies i espinoses molt estés en matollars mediterranis secs i vessants assolellats del massís.",
      "en": "Evergreen shrub with leathery, spiny leaves widespread in dry Mediterranean scrub and sunny slopes."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "lentisco",
      "va": "llentiscle",
      "en": "mastic tree"
    },
    "cientifico": "Pistacia lentiscus",
    "texto": {
      "es": "Arbusto perennifolio de hojas compuestas aromáticas y frutos rojizos oscuros, habitual en matorrales mediterráneos y solanas abrigadas.",
      "va": "Arbust perennifoli de fulles compostes aromàtiques i fruits rogencs foscos, habitual en matollars mediterranis i solanes abrigades.",
      "en": "Evergreen shrub with aromatic compound leaves and dark reddish berries, common in Mediterranean scrub and sheltered sunny slopes."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "mirto",
      "va": "murta / arrayán",
      "en": "common myrtle"
    },
    "cientifico": "Myrtus communis",
    "texto": {
      "es": "Arbusto aromático de hojas brillantes y flores blancas en verano, vinculado a barrancos frescos y enclaves con mayor humedad.",
      "va": "Arbust aromàtic de fulles brillants i flors blanques a l'estiu, vinculat a barrancs frescos i enclavaments amb major humitat.",
      "en": "Aromatic shrub with glossy leaves and summer white flowers, linked to cool ravines and moister spots."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "zarragatillo",
      "va": "aladern de fulla estreta",
      "en": "narrow-leaved mock privet"
    },
    "cientifico": "Phillyrea angustifolia",
    "texto": {
      "es": "Arbusto esclerófilo de hojas estrechas y opuestas propio del maquis y los matorrales mediterráneos de suelos silíceos y calizos.",
      "va": "Arbust escleròfil de fulles estretes i oposades propi de la màquia i els matollars mediterranis de sòls silicis i calcaris.",
      "en": "Sclerophyllous shrub with narrow opposite leaves typical of maquis and Mediterranean scrub on siliceous and calcareous soils."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "ladierno",
      "va": "aladern",
      "en": "green olive tree"
    },
    "cientifico": "Phillyrea latifolia",
    "texto": {
      "es": "Arbusto o arbolillo de hoja ancha y lustrosa presente en umbrías, barrancos frescos y bordes de bosque mediterráneo.",
      "va": "Arbust o arbret de fulla ampla i llustrosa present en obagues, barrancs frescos i vores de bosc mediterrani.",
      "en": "Broad-, glossy-leaved shrub or small tree found in shaded spots, cool ravines and Mediterranean woodland edges."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "aliaga",
      "va": "argelaga",
      "en": "small gorse"
    },
    "cientifico": "Ulex parviflorus",
    "texto": {
      "es": "Mata espinosa de flores amarillas muy frecuente en matorrales degradados, claros de pinar y laderas soleadas del parque.",
      "va": "Mata espinosa de flors grogues molt freqüent en matollars degradats, clars de pinar i vessants assolellats del parc.",
      "en": "Spiny yellow-flowered shrub common in degraded scrub, pine clearings and sunny slopes."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "lavanda dentada",
      "va": "cap d'ase dentat",
      "en": "fringed lavender"
    },
    "cientifico": "Lavandula dentata",
    "texto": {
      "es": "Subarbusto aromático de hojas aserradas y espigas moradas, característico de matorrales termomediterráneos y laderas soleadas cercanas al litoral.",
      "va": "Subarbust aromàtic de fulles aserrades i espigues morades, característic de matollars termomediterranis i vessants assolellats prop del litoral.",
      "en": "Aromatic subshrub with toothed leaves and purple spikes, characteristic of warm coastal Mediterranean scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "cantueso / lavanda de cabeza",
      "va": "cap d'ase / cantonès",
      "en": "topped lavender"
    },
    "cientifico": "Lavandula stoechas",
    "texto": {
      "es": "Mata aromática mediterránea reconocible por sus espigas densas coronadas por brácteas moradas en laderas soleadas y matorrales del entorno.",
      "va": "Mata aromàtica mediterrània reconeixible per les seues espigues denses coronades per bràctees morades en vessants assolellats i matollars de l'entorn.",
      "en": "Mediterranean aromatic shrub recognisable by dense flower spikes topped with purple bracts on sunny slopes and scrub."
    },
    "inatPhoto": "367128535",
    "credito": { "autor": "Mery Riba", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "espliego",
      "va": "espígol",
      "en": "spike lavender"
    },
    "cientifico": "Lavandula latifolia",
    "texto": {
      "es": "Mata aromática de tallos florales alargados y hojas estrechas grisáceas, habitual en claros pedregosos y matorrales secos.",
      "va": "Mata aromàtica de tiges florals allargades i fulles estretes grisoses, habitual en clars pedregosos i matollars secs.",
      "en": "Aromatic shrub with elongated flower stalks and narrow greyish leaves, common in stony clearings and dry scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "manzanilla bastarda",
      "va": "perpetuà / flor de Sant Joan",
      "en": "curry plant"
    },
    "cientifico": "Helichrysum stoechas",
    "texto": {
      "es": "Planta aromática de porte bajo y capítulos amarillos dorados, muy frecuente en arenas, pedregales y claros de matorral.",
      "va": "Planta aromàtica de port baix i capítols grocs daurats, molt freqüent en arenes, pedregars i clars de matollar.",
      "en": "Low-growing aromatic plant with golden-yellow flower heads, common on sandy spots, scree and scrub clearings."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "zarzaparrilla",
      "va": "arítjol",
      "en": "Mediterranean smilax"
    },
    "cientifico": "Smilax aspera",
    "texto": {
      "es": "Liana leñosa trepadora con hojas acorazonadas o sagitadas y tallos espinosos, frecuente en barrancos, setos y matorrales densos.",
      "va": "Liana llenyosa enfiladissa amb fulles acorazonades o sagitades i tiges espinoses, freqüent en barrancs, bardisses i matollars densos.",
      "en": "Woody climbing vine with heart- or arrow-shaped leaves and spiny stems, common in ravines, hedgerows and dense scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "hiedra",
      "va": "heura",
      "en": "common ivy"
    },
    "cientifico": "Hedera helix",
    "texto": {
      "es": "Trepadora perenne de umbría que cubre troncos, paredes rocosas y taludes frescos en los barrancos más sombríos del macizo.",
      "va": "Enfiladissa perenne d'obaga que cobreix troncs, parets rocoses i talussos frescos als barrancs més ombrívols del massís.",
      "en": "Evergreen shade climber covering trunks, rock faces and cool banks in the shadiest ravines of the massif."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "adelfa",
      "va": "baladre",
      "en": "oleander"
    },
    "cientifico": "Nerium oleander",
    "texto": {
      "es": "Arbusto de flores rosadas o blancas ligado a los cauces pedregosos y barrancos con humedad freática estacional del entorno.",
      "va": "Arbust de flors rosades o blanques lligat als llits pedregosos i barrancs amb humitat freàtica estacional de l'entorn.",
      "en": "Pink- or white-flowered shrub associated with stony watercourses and ravines with seasonal groundwater."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "helecho común",
      "va": "falguera comuna",
      "en": "bracken"
    },
    "cientifico": "Pteridium aquilinum",
    "texto": {
      "es": "Helecho de gran porte presente en suelos ácidos frescos y umbrías silíceas del macizo, donde forma rodales densos.",
      "va": "Falguera de gran port present en sòls àcids frescos i obagues silícies del massís, on forma clapes denses.",
      "en": "Large fern found on cool acidic soils and siliceous shaded slopes of the massif, forming dense stands."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "ombligo de Venus",
      "va": "barretets / omelic de Venus",
      "en": "wall pennywort"
    },
    "cientifico": "Umbilicus rupestris",
    "texto": {
      "es": "Planta crasa de hojas redondeadas y carnosas que coloniza grietas sombrías, muros de piedra seca y rocas húmedas.",
      "va": "Planta crassa de fulles arredonides i carnoses que colonitza esquerdes ombrívoles, parets de pedra seca i roques humides.",
      "en": "Succulent plant with rounded fleshy leaves colonising shaded crevices, dry-stone walls and damp rocks."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "siempreviva de roca",
      "va": "raïm de pastor",
      "en": "pale stonecrop"
    },
    "cientifico": "Sedum sediforme",
    "texto": {
      "es": "Planta crasa de hojas cilíndricas y flores amarillas, adaptada a roquedos, losas de arenisca y muros secos expuestos al sol.",
      "va": "Planta crassa de fulles cilíndriques i flors grogues, adaptada a roquissars, lloses de gres i parets seques exposades al sol.",
      "en": "Succulent with cylindrical leaves and yellow flowers, adapted to rocky outcrops, sandstone slabs and sunny dry walls."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "brezo de invierno",
      "va": "bruc d'hivern / cepell",
      "en": "Mediterranean heath"
    },
    "cientifico": "Erica multiflora",
    "texto": {
      "es": "Brezo de flores rosadas otoño-invernales habitual en matorrales calcícolas y suelos básicos o menos ácidos del entorno.",
      "va": "Bruc de flors rosades tardor-hivernals habitual en matollars calcícoles i sòls bàsics o menys àcids de l'entorn.",
      "en": "Autumn- to winter-blooming pink heath common in calcareous scrub and less acidic soils around the massif."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "jara estepa",
      "va": "estepa borrera",
      "en": "sage-leaved rockrose"
    },
    "cientifico": "Cistus salvifolius",
    "texto": {
      "es": "Jara de hojas ovaladas arrugadas y flores blancas con centro amarillo, frecuente en claros de pinar y matorrales mediterráneos.",
      "va": "Estepa de fulles ovalades arrugades i flors blanques amb centre groc, freqüent en clars de pinar i matollars mediterranis.",
      "en": "Rockrose with wrinkled oval leaves and white yellow-centred flowers, common in pine clearings and Mediterranean scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "jara rizada",
      "va": "estepa crespa",
      "en": "wrinkled-leaved rockrose"
    },
    "cientifico": "Cistus crispus",
    "texto": {
      "es": "Jara de hojas rizadas y flores rosado-purpúreas presente en matorrales abiertos y suelos mediterráneos.",
      "va": "Estepa de fulles arrissades i flors rosaci-purpúries present en matollars oberts i sòls mediterranis.",
      "en": "Rockrose with crinkled leaves and purplish-pink flowers found in open scrub and Mediterranean soils."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "esparto",
      "va": "espart",
      "en": "esparto grass"
    },
    "cientifico": "Macrochloa tenacissima",
    "texto": {
      "es": "Gramínea perenne de macollos densos propia de laderas secas, soleadas y pedregosas de los flancos mediterráneos.",
      "va": "Gramínia perenne de mates denses pròpia de vessants secs, assolellats i pedregosos dels flancs mediterranis.",
      "en": "Dense perennial tussock grass characteristic of dry, sunny, stony slopes along the Mediterranean flanks."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "lastón",
      "va": "llistó",
      "en": "Mediterranean false brome"
    },
    "cientifico": "Brachypodium retusum",
    "texto": {
      "es": "Gramínea rizomatosa muy abundante en el sotobosque abierto y matorrales mediterráneos secos del parque.",
      "va": "Gramínia rizomatosa molt abundant al sotabosc obert i matollars mediterranis secs del parc.",
      "en": "Rhizomatous grass abundant in open woodland understorey and dry Mediterranean scrub in the park."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "carrasca / chaparro",
      "va": "carrasca",
      "en": "round-leaved holm oak"
    },
    "cientifico": "Quercus rotundifolia",
    "texto": {
      "es": "Encina de hoja redondeada y coriácea adaptada a ambientes mediterráneos más secos y soleados que la encina de umbría.",
      "va": "Alzina de fulla arredonida i coriàcia adaptada a ambients mediterranis més secs i assolellats que l'alzina d'obaga.",
      "en": "Round-leaved, leathery holm oak adapted to drier, sunnier Mediterranean conditions than shaded-ravine holm oak."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "quejigo",
      "va": "roure valencià / quejigo",
      "en": "Portuguese oak"
    },
    "cientifico": "Quercus faginea",
    "texto": {
      "es": "Frondosa submediterránea de hoja marcescente que aparece en barrancos frescos y suelos más profundos del macizo.",
      "va": "Frondosa submediterrània de fulla marcescent que apareix en barrancs frescos i sòls més profunds del massís.",
      "en": "Sub-Mediterranean marcescent oak found in cool ravines and deeper soils of the massif."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "almez",
      "va": "lledoner",
      "en": "European nettle tree"
    },
    "cientifico": "Celtis australis",
    "texto": {
      "es": "Árbol caducifolio de copa amplia asociado a barrancos, fondos de valle y entornos de fuentes y antiguas huertas.",
      "va": "Arbre caducifoli de capçada ampla associat a barrancs, fons de vall i entorns de fonts i antigues hortes.",
      "en": "Broad-crowned deciduous tree associated with ravines, valley bottoms, springs and old orchards."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "higuera",
      "va": "figuera",
      "en": "common fig"
    },
    "cientifico": "Ficus carica",
    "texto": {
      "es": "Árbol o arbusto leñoso naturalizado y cultivado en bancales, barrancos y proximidades de fuentes y masías.",
      "va": "Arbre o arbust llenyós naturalitzat i cultivat en bancals, barrancs i proximitats de fonts i masies.",
      "en": "Naturalised and cultivated woody tree or shrub along terraces, ravines, springs and farmsteads."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "algarrobo",
      "va": "garrofer",
      "en": "carob tree"
    },
    "cientifico": "Ceratonia siliqua",
    "texto": {
      "es": "Arbolado mediterráneo perennifolio de las cotas bajas y laderas abrigadas cercanas a la costa y antiguos bancales.",
      "va": "Arbrat mediterrani perennifoli de les cotes baixes i vessants abrigats prop de la costa i antics bancals.",
      "en": "Evergreen Mediterranean tree of lower elevations, sheltered slopes near the coast and old agricultural terraces."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "almendro",
      "va": "ametler",
      "en": "almond tree"
    },
    "cientifico": "Prunus dulcis",
    "texto": {
      "es": "Árbol frutal muy vinculado al paisaje agrícola histórico de bancales del macizo, con floración temprana a finales de invierno.",
      "va": "Arbre fruiter molt vinculat al paisatge agrícola històric de bancals del massís, amb floració primerenca a finals d'hivern.",
      "en": "Fruit tree closely tied to the historic terraced landscape of the massif, blooming early in late winter."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "olivo",
      "va": "olivera / ullastre",
      "en": "olive tree"
    },
    "cientifico": "Olea europaea",
    "texto": {
      "es": "Presente tanto en su forma cultivada en bancales tradicionales como en su variante silvestre (acebuche) en matorrales mediterráneos.",
      "va": "Present tant en la seua forma cultivada en bancals tradicionals com en la variant silvestre (ullastre) en matollars mediterranis.",
      "en": "Present both as cultivated trees on traditional terraces and as wild olive (oleaster) in Mediterranean scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "roble valenciano",
      "va": "roure valencià",
      "en": "Valencian oak"
    },
    "cientifico": "Quercus valentina",
    "texto": {
      "es": "Roble de porte arbustivo o arbolillo propio de matorrales y laderas mediterráneas del este peninsular.",
      "va": "Roure de port arbustiu o arbret propi de matollars i vessants mediterranis de l'est peninsular.",
      "en": "Shrubby oak or small tree characteristic of eastern Iberian Mediterranean scrub and slopes."
    },
    "inatObs": "383309211",
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "retama de olor",
      "va": "ginesta borda",
      "en": "Spanish broom"
    },
    "cientifico": "Spartium junceum",
    "texto": {
      "es": "Arbusto de tallos verdes junciformes y flores amarillas muy aromáticas en taludes, bordes de camino y claros soleados.",
      "va": "Arbust de tiges verdes junciformes i flors grogues molt aromàtiques en talussos, vores de camí i clars assolellats.",
      "en": "Rush-stemmed shrub with fragrant yellow flowers on banks, trail edges and sunny clearings."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "ajedrea",
      "va": "timó reial / sajolida",
      "en": "mountain savory"
    },
    "cientifico": "Satureja intricata",
    "texto": {
      "es": "Pequeña mata aromática leñosa de roquedos, pedregales y matorrales secos mediterráneos.",
      "va": "Xicoteta mata aromàtica llenyosa de roquissars, pedregars i matollars secs mediterranis.",
      "en": "Small woody aromatic subshrub of rocky outcrops, scree and dry Mediterranean scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "ruda",
      "va": "ruda",
      "en": "narrow-leaved rue"
    },
    "cientifico": "Ruta angustifolia",
    "texto": {
      "es": "Planta perenne de olor intenso y flores amarillas en panícula, habitual en pedregales, laderas secas y matorrales.",
      "va": "Planta perenne d'olor intensa i flors grogues en panícula, habitual en pedregars, vessants secs i matollars.",
      "en": "Strong-smelling perennial with yellow paniculate flowers, common on scree, dry slopes and scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "candilera / gordolobo",
      "va": "trepó / blener",
      "en": "wavyleaf mullein"
    },
    "cientifico": "Verbascum sinuatum",
    "texto": {
      "es": "Bienal de hojas sinuadas y vara floral ramificada con flores amarillas, frecuente en bordes de senda, claros y suelos removidos.",
      "va": "Biennal de fulles sinuades i vara floral ramificada amb flors grogues, freqüent en vores de senda, clars i sòls remoguts.",
      "en": "Biennial with wavy leaves and branched yellow-flowered spike, frequent along paths, clearings and disturbed ground."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "hinojo",
      "va": "fonoll",
      "en": "fennel"
    },
    "cientifico": "Foeniculum vulgare",
    "texto": {
      "es": "Planta herbácea perenne de porte alto y olor anisado, muy común en bordes de camino, barrancos y bancales.",
      "va": "Planta herbàcia perenne de port alt i olor anisada, molt comuna en vores de camí, barrancs i bancals.",
      "en": "Tall perennial herb with an anise scent, common along paths, ravines and terraces."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "caña común",
      "va": "canya",
      "en": "giant reed"
    },
    "cientifico": "Arundo donax",
    "texto": {
      "es": "Gramínea de gran porte en cañaverales ligados a ramblas, barrancos y fondos con humedad freática.",
      "va": "Gramínia de gran port en canyars lligats a rambles, barrancs i fons amb humitat freàtica.",
      "en": "Tall reed grass forming stands along seasonal watercourses, ravines and damp valley floors."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "junco",
      "va": "jonc marí",
      "en": "spiny rush"
    },
    "cientifico": "Juncus acutus",
    "texto": {
      "es": "Planta herbácea de hojas punzantes asociada a rezumes, fuentes y suelos húmedos o temporalmente encharcados.",
      "va": "Planta herbàcia de fulles punxants associada a degotalls, fonts i sòls humits o temporalment entollats.",
      "en": "Sharp-leaved rush associated with seeps, springs and damp or seasonally waterlogged ground."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "culantrillo de pozo",
      "va": "falzia de pou",
      "en": "southern maidenhair fern"
    },
    "cientifico": "Adiantum capillus-veneris",
    "texto": {
      "es": "Helecho delicado de frondes verde claro ligado a paredes rezumantes, fuentes y oquedades húmedas de barrancos.",
      "va": "Falguera delicada de frondes verd clar lligada a parets degotejants, fonts i cavitats humides de barrancs.",
      "en": "Delicate light-green fern tied to weeping rock walls, springs and damp ravine hollows."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "doradilla",
      "va": "dauradella",
      "en": "rustyback fern"
    },
    "cientifico": "Asplenium ceterach",
    "texto": {
      "es": "Pequeño helecho rupícola con el envés cubierto de escamas pardas, adaptadísimo a fisuras de roca, muros y paredes sombrías.",
      "va": "Xicoteta falguera rupícola amb el revers cobert d'escates brunes, adaptadíssima a fissures de roca, parets i murs ombrívols.",
      "en": "Small rock fern with brown scales underneath, well adapted to rock crevices, walls and shaded ledges."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "polipodio",
      "va": "polipodi",
      "en": "southern polypody"
    },
    "cientifico": "Polypodium cambricum",
    "texto": {
      "es": "Helecho perenne de frondes pinnadas que tapiza rocas, taludes frescos y bases de árboles en umbrías del parque.",
      "va": "Falguera perenne de frondes pinnades que entapissa roques, talussos frescos i bases d'arbres en obagues del parc.",
      "en": "Evergreen pinnate fern carpeting rocks, cool banks and tree bases in shaded spots of the park."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "liquen de mapa / costroso",
      "va": "liquen de mapa / crostós",
      "en": "map lichen"
    },
    "cientifico": "Rhizocarpon geographicum",
    "texto": {
      "es": "Liquen crustáceo de tonalidades amarillo-verdosas que coloniza superficies rocosas silíceas y areniscas expuestas.",
      "va": "Liquen crostós de tonalitats groc-verdens que colonitza superfícies rocoses silícies i gresos exposats.",
      "en": "Yellow-green crustose lichen colonising exposed siliceous rock surfaces and sandstone."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "argán / plata",
      "va": "argà / plata",
      "en": "silvery kidney vetch"
    },
    "cientifico": "Argyrolobium zanonii",
    "texto": {
      "es": "Subarbusto leguminoso de tallos plateados y flores amarillas en roquedos y laderas mediterráneas del entorno de Castellón.",
      "va": "Subarbust lleguminós de tiges platejades i flors grogues en roquissars i vessants mediterranis de l'entorn de Castelló.",
      "en": "Silvery-stemmed leguminous subshrub with yellow flowers on rocky outcrops and Mediterranean slopes near Castellón."
    },
    "inatPhoto": "5377753",
    "credito": { "autor": "kongost", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "barba de cabrón",
      "va": "barba de cabró",
      "en": "Dalechamp's urospermum"
    },
    "cientifico": "Urospermum dalechampii",
    "texto": {
      "es": "Planta herbácea perenne con capítulos amarillos pálidos en prados secos, bordes de camino y laderas mediterráneas.",
      "va": "Planta herbàcia perenne amb capítols grocs pàl·lids en prats secs, vores de camí i vessants mediterranis.",
      "en": "Perennial herb with pale yellow flower heads in dry grasslands, along paths and on Mediterranean slopes."
    },
    "inatPhoto": "286374913",
    "credito": { "autor": "Ana Pons", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "madreselva mediterránea",
      "va": "xuclamel mediterrani",
      "en": "Mediterranean honeysuckle"
    },
    "cientifico": "Lonicera implexa",
    "texto": {
      "es": "Trepadora leñosa perennifolia de hojas coriáceas y frutos anaranjados o rojizos en matorrales y barrancos mediterráneos.",
      "va": "Enfiladissa llenyosa perennifòlia de fulles coriàcies i fruits ataronjats o rogencs en matollars i barrancs mediterranis.",
      "en": "Evergreen woody climber with leathery leaves and orange-red berries in Mediterranean scrub and ravines."
    },
    "inatPhoto": "476690747",
    "credito": { "autor": "Francisco Valverde", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "coronilla fina",
      "va": "coroneta fina",
      "en": "least crown vetch"
    },
    "cientifico": "Coronilla minima ssp. lotoides",
    "texto": {
      "es": "Mata o subarbusto de flores amarillas en umbelas presente en laderas soleadas, pedregales y matorrales mediterráneos.",
      "va": "Mata o subarbust de flors grogues en umbel·les present en vessants assolellats, pedregars i matollars mediterranis.",
      "en": "Yellow-umbelled subshrub found on sunny slopes, scree and Mediterranean scrub."
    },
    "inatPhoto": "478678195",
    "credito": { "autor": "Francisco Valverde", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "lechuga de monte / lechetrezna serrada",
      "va": "lleteresa serrada",
      "en": "saw-leaved spurge"
    },
    "cientifico": "Euphorbia serrata",
    "texto": {
      "es": "Planta herbácea perenne con hojas de margen aserrado y sumas florales amarillo-verdosas en matorrales y laderas del entorno.",
      "va": "Planta herbàcia perenne amb fulles de marge serrat i sumes florals groc-verdens en matollars i vessants de l'entorn.",
      "en": "Perennial herb with toothed leaves and yellowish-green flower clusters in surrounding scrub and slopes."
    },
    "inatPhoto": "478993439",
    "credito": { "autor": "Francisco Valverde", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "bupleuro rígido",
      "va": "orella de llebre rígida",
      "en": "stiff hare's-ear"
    },
    "cientifico": "Bupleurum rigidum",
    "texto": {
      "es": "Planta perenne de hojas basales coriáceas y alargadas, habitual en matorrales abiertos, claros y laderas del macizo.",
      "va": "Planta perenne de fulles basals coriàcies i allargades, habitual en matollars oberts, clars i vessants del massís.",
      "en": "Perennial with elongated leathery basal leaves, common in open scrub, clearings and massif slopes."
    },
    "inatPhoto": "100592447",
    "credito": { "autor": "Ángel Fernández Cancio", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Flora",
    "nombre": {
      "es": "roya de los enebros / lenguas de fuego",
      "va": "rovell dels ginebres",
      "en": "juniper rust"
    },
    "cientifico": "Gymnosporangium clavariiforme",
    "texto": {
      "es": "Hongo basidiomiceto que forma vistosas proyecciones gelatinosas anaranjadas sobre enebros y sabinas en el Desierto de las Palmas.",
      "va": "Fong basidiomicet que forma vistoses projeccions gelatinoses ataronjades sobre ginebres i savines al Desert de les Palmes.",
      "en": "Basidiomycete fungus forming showy orange gelatinous horns on junipers in the Desert de les Palmes."
    },
    "inatPhoto": "116756277",
    "credito": { "autor": "mariadorce", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },

  /* ==================== FAUNA · AVES ==================== */
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "halcón peregrino",
      "va": "falcó pelegrí",
      "en": "peregrine falcon"
    },
    "cientifico": "Falco peregrinus",
    "texto": {
      "es": "Rapaz rupícola que aprovecha los cortados de rodeno y las crestas rocosas del macizo para nidificar y cazar aves en vuelo.",
      "va": "Rapinyaire rupícola que aprofita els cingles de rodeno i les crestes rocoses del massís per a nidificar i caçar aus en vol.",
      "en": "Cliff-nesting raptor that uses the red-sandstone crags and rocky ridges of the massif to breed and hunt birds on the wing."
    },
    "foto": null,
    "commonsQuery": "File:Peregrine_falcon_025.jpg",
    "credito": {
      "autor": "Tonynirappathu",
      "licencia": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Peregrine_falcon_025.jpg"
    },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "águila perdicera",
      "va": "àguila cuabarrada",
      "en": "Bonelli's eagle"
    },
    "cientifico": "Aquila fasciata",
    "texto": {
      "es": "Gran rapaz mediterránea protegida ligada a las sierras litorales y prelitorales de Castellón, donde campea sobre matorrales abiertos.",
      "va": "Gran rapinyaire mediterrània protegida lligada a les serres litorals i prelitorals de Castelló, on campeja sobre matollars oberts.",
      "en": "Protected Mediterranean eagle tied to Castellón's coastal ranges, hunting over open scrubland."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "cernícalo vulgar",
      "va": "xoriguer",
      "en": "common kestrel"
    },
    "cientifico": "Falco tinnunculus",
    "texto": {
      "es": "Pequeño halcón frecuente en zonas abiertas, bancales antiguos y crestas, fácil de reconocer cuando se cierne inmóvil contra el viento.",
      "va": "Xicotet falcó freqüent en zones obertes, bancals antics i crestes, fàcil de reconéixer quan es manté immòbil contra el vent.",
      "en": "Small falcon common over open slopes, old terraces and ridges, easily recognised hovering motionless into the wind."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "búho real",
      "va": "duc",
      "en": "Eurasian eagle-owl"
    },
    "cientifico": "Bubo bubo",
    "texto": {
      "es": "La mayor rapaz nocturna del parque; cría en repisas de rodeno y barrancos tranquilos, desde donde se escucha su canto grave al anochecer.",
      "va": "La major rapinyaire nocturna del parc; cria en lleixes de rodeno i barrancs tranquils, des d'on s'escolta el seu cant greu al capvespre.",
      "en": "The largest nocturnal raptor in the park, breeding on sandstone ledges and quiet ravines where its deep call carries at dusk."
    },
    "inatObs": "414356155",
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "gavilán común",
      "va": "esparver",
      "en": "Eurasian sparrowhawk"
    },
    "cientifico": "Accipiter nisus",
    "texto": {
      "es": "Pequeña rapaz forestal de vuelo ágil entre el arbolado, ligada a los pinares maduros y barrancos boscosos del parque.",
      "va": "Xicoteta rapinyaire forestal de vol àgil entre l'arbrat, lligada als pinars madurs i barrancs boscosos del parc.",
      "en": "Small agile woodland raptor tied to mature pine woods and wooded ravines in the park."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "autillo europeo",
      "va": "xot",
      "en": "Eurasian scops owl"
    },
    "cientifico": "Otus scops",
    "texto": {
      "es": "La rapaz nocturna más pequeña de la península, estival en el parque y fácil de detectar en las noches templadas por su reclamo aflautado.",
      "va": "La rapinyaire nocturna més xicoteta de la península, estival al parc i fàcil de detectar en les nits temperades pel seu reclam aflautat.",
      "en": "Smallest nocturnal raptor on the peninsula, a summer resident in the park easily detected on warm nights by its flute-like call."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "mochuelo europeo",
      "va": "gamellot / mussol comú",
      "en": "little owl"
    },
    "cientifico": "Athene noctua",
    "texto": {
      "es": "Pequeña rapaz de ojos amarillos asociada a zonas abiertas, antiguos bancales de olivos y muros de piedra seca.",
      "va": "Xicoteta rapinyaire d'ulls grocs associada a zones obertes, antics bancals d'oliveres i parets de pedra seca.",
      "en": "Small yellow-eyed owl associated with open areas, old olive terraces and dry-stone walls."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "lechuza común",
      "va": "òliba",
      "en": "western barn owl"
    },
    "cientifico": "Tyto alba",
    "texto": {
      "es": "Rapaz nocturna de silueta blanca que campea sobre claros y laderas abiertas, aprovechando oquedades rocosas y construcciones rurales.",
      "va": "Rapinyaire nocturna de silueta blanca que campeja sobre clars i vessants oberts, aprofitant cavitats rocoses i construccions rurals.",
      "en": "Pale-silhouetted nocturnal owl hunting over clearings and open slopes, using rock cavities and rural buildings."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "búho chico",
      "va": "mussol banyut",
      "en": "long-eared owl"
    },
    "cientifico": "Asio otus",
    "texto": {
      "es": "Rapaz nocturna estrictamente forestal que ocupa pinares densos del macizo para descansar durante el día.",
      "va": "Rapinyaire nocturna estrictament forestal que ocupa pinars densos del massís per a descansar durant el dia.",
      "en": "Strictly woodland owl roosting by day in dense pine stands across the massif."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "abubilla",
      "va": "puput",
      "en": "Eurasian hoopoe"
    },
    "cientifico": "Upupa epops",
    "texto": {
      "es": "Ave inconfundible por su cresta eréctil y pico largo y curvado, habitual en claros de matorral, bordes de senda y bancales.",
      "va": "Au inconfusible per la seua cresta erèctil i bec llarg i corbat, habitual en clars de matollar, vores de senda i bancals.",
      "en": "Unmistakable bird with erectile crest and long curved bill, common in scrub clearings, along trails and on terraces."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "abejaruco europeo",
      "va": "abellerol",
      "en": "European bee-eater"
    },
    "cientifico": "Merops apiaster",
    "texto": {
      "es": "Ave migradora de plumaje muy vistoso que sobrevuela los matorrales soleados del parque entre primavera y finales de verano cazando insectos en vuelo.",
      "va": "Au migradora de plomatge molt vistós que sobrevola els matollars assolellats del parc entre primavera i finals d'estiu caçant insectes en vol.",
      "en": "Colourful migratory bird hawking insects over sunny park scrub from spring through late summer."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "alcaudón real",
      "va": "botxí meridional",
      "en": "Iberian grey shrike"
    },
    "cientifico": "Lanius meridionalis",
    "texto": {
      "es": "Paseriforme depredador propio de matorrales mediterráneos abiertos y soleados, donde vigila desde lo alto de arbustos y aliagas.",
      "va": "Passeriforme depredador propi de matollars mediterranis oberts i assolellats, on vigila des de dalt d'arbustos i argelagues.",
      "en": "Predatory passerine of open sunny Mediterranean scrub, scanning from prominent perches on bushes and gorse."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "collalba rubia",
      "va": "còlit ros",
      "en": "black-eared wheatear"
    },
    "cientifico": "Oenanthe hispanica",
    "texto": {
      "es": "Ave estival ligada a laderas pedregosas, claros abiertos y afloramientos rocosos soleados del macizo.",
      "va": "Au estival lligada a vessants pedregosos, clars oberts i afloraments rocosos assolellats del massís.",
      "en": "Summer visitor tied to stony slopes, open clearings and sunny rock outcrops on the massif."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "torcecuello euroasiático",
      "va": "formiguer",
      "en": "Eurasian wryneck"
    },
    "cientifico": "Jynx torquilla",
    "texto": {
      "es": "Pájaro carpintero de plumaje críptico que busca hormigas en el suelo de claros forestales y antiguos cultivos.",
      "va": "Picot de plomatge críptic que busca formigues a terra en clars forestals i antics conreus.",
      "en": "Cryptically plumaged woodpecker foraging for ants on the ground in woodland clearings and old groves."
    },
    "inatPhoto": "13288554",
    "credito": { "autor": "brian fisher", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "perdiz roja",
      "va": "perdiu roja",
      "en": "red-legged partridge"
    },
    "cientifico": "Alectoris rufa",
    "texto": {
      "es": "Gallinácea mediterránea ligada a mosaicos de matorral, claros, laderas pedregosas y antiguos bancales del parque.",
      "va": "Gallinàcia mediterrània lligada a mosaics de matollar, clars, vessants pedregosos i antics bancals del parc.",
      "en": "Mediterranean gamebird tied to mosaics of scrub, clearings, stony slopes and old terraces."
    },
    "inatPhoto": "200447159",
    "credito": { "autor": "Jerry Lanfear", "licencia": "CC BY" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "cuervo grande",
      "va": "corb",
      "en": "northern raven"
    },
    "cientifico": "Corvus corax",
    "texto": {
      "es": "El mayor de los córvidos, habitual en cortados rocosos, crestas y zonas agrestes del macizo.",
      "va": "El més gran dels còrvids, habitual en cingles rocosos, crestes i zones agrestes del massís.",
      "en": "Largest of the corvids, frequent around rock cliffs, ridges and rugged areas of the massif."
    },
    "inatPhoto": "54389687",
    "credito": { "autor": "arbyreed", "licencia": "CC BY-NC-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "reyezuelo listado",
      "va": "reiet de capell rogenc",
      "en": "common firecrest"
    },
    "cientifico": "Regulus ignicapillus",
    "texto": {
      "es": "Una de las aves más pequeñas de Europa, fácil de observar entre las copas de pinos y encinas buscando pequeños invertebrados.",
      "va": "Una de les aus més xicotetes d'Europa, fàcil d'observar entre les capçades de pins i alzines buscant xicotets invertebrats.",
      "en": "One of Europe's smallest birds, easily spotted in pine and oak canopies foraging for tiny invertebrates."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "roquero solitario",
      "va": "merla blava",
      "en": "blue rock thrush"
    },
    "cientifico": "Monticola solitarius",
    "texto": {
      "es": "Ave rupícola de plumaje azul pizarra en los machos, característica de espolones rocosos, agujas y cantiles soleados.",
      "va": "Au rupícola de plomatge blau pissarra en els mascles, característica d'esperons rocosos, agulles i cingles assolellats.",
      "en": "Cliff-dwelling thrush with slate-blue males, characteristic of rocky spurs, spires and sunny crags."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "curruca cabecinegra",
      "va": "tallarol capnegre",
      "en": "Sardinian warbler"
    },
    "cientifico": "Curruca melanocephala",
    "texto": {
      "es": "Paseriforme residente muy activo entre coscojares, palmitos y romerales, reconocible por su capirote negro y anillo ocular rojo.",
      "va": "Passeriforme resident molt actiu entre coscollars, margallonars i romanissars, reconeixible pel seu casquet negre i anell ocular roig.",
      "en": "Active resident warbler of kermes oak, fan palm and rosemary scrub, recognisable by its black cap and red eye-ring."
    },
    "inatPhoto": "28196832",
    "credito": { "autor": "Paul", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "curruca rabilarga",
      "va": "tallarol de casquet / cua-roja",
      "en": "Dartford warbler"
    },
    "cientifico": "Curruca undata",
    "texto": {
      "es": "Pequeña ave ligada a los matorrales densos de brezo, aliaga y jara en laderas silíceas.",
      "va": "Xicoteta au lligada als matollars densos de bruc, argelaga i estepa en vessants silicis.",
      "en": "Small warbler tied to dense heath, gorse and rockrose scrub on siliceous slopes."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "piquituerto común",
      "va": "trencapinyes",
      "en": "red crossbill"
    },
    "cientifico": "Loxia curvirostra",
    "texto": {
      "es": "Fringílido especialista de los pinares maduros, con mandíbulas cruzadas adaptadas para extraer piñones de las piñas.",
      "va": "Fringíl·lid especialista dels pinars madurs, amb mandíbules creuades adaptades per a extraure pinyons de les pinyes.",
      "en": "Finch specialising in mature pine woods, with crossed bill tips adapted to pry seeds from pine cones."
    },
    "inatPhoto": "743694712",
    "credito": { "autor": "Tom_Reichner", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "arrendajo euroasiático",
      "va": "gaig",
      "en": "Eurasian jay"
    },
    "cientifico": "Garrulus glandarius",
    "texto": {
      "es": "Córvido forestal habitual en alcornocales, encinares y barrancos umbríos, clave en la dispersión de bellotas.",
      "va": "Còrvids forestal habitual en suredes, alzinars i barrancs obacs, clau en la dispersió de glans.",
      "en": "Woodland corvid common in cork oak, holm oak and shaded ravines, key to acorn dispersal."
    },
    "inatPhoto": "168146456",
    "credito": { "autor": "Luc Viatour", "licencia": "CC BY-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "ratonero común",
      "va": "aligot comú",
      "en": "common buzzard"
    },
    "cientifico": "Buteo buteo",
    "texto": {
      "es": "Rapaz diurna de alas anchas y cola redondeada que planea sobre bosques, barrancos y laderas abiertas del macizo.",
      "va": "Rapinyaire diürn d'ales amples i cua arredonida que planeja sobre boscos, barrancs i vessants oberts del massís.",
      "en": "Broad-winged, rounded-tail diurnal raptor soaring over woods, ravines and open slopes of the massif."
    },
    "inatPhoto": "457121231",
    "credito": { "autor": "Manuel Raab", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "aguililla calzada",
      "va": "àguila calçada",
      "en": "booted eagle"
    },
    "cientifico": "Hieraaetus pennatus",
    "texto": {
      "es": "Rapaz estival de tamaño medio con fases de plumaje claras y oscuras, presente en zonas arboladas y laderas mediterráneas.",
      "va": "Rapinyaire estival de mida mitjana amb fases de plomatge clares i fosques, present en zones arbrades i vessants mediterranis.",
      "en": "Medium-sized summer raptor with light and dark morphs, found in wooded areas and Mediterranean slopes."
    },
    "inatPhoto": "232821016",
    "credito": { "autor": "Nikolay V Dorofeev", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "culebrera europea",
      "va": "àguila marcenca",
      "en": "short-toed snake eagle"
    },
    "cientifico": "Circaetus gallicus",
    "texto": {
      "es": "Rapaz especializada en la captura de reptiles, habitual en matorrales abiertos, pedregales y solanas mediterráneas.",
      "va": "Rapinyaire especialitzada en la captura de rèptils, habitual en matollars oberts, pedregars i solanes mediterrànies.",
      "en": "Snake-hunting raptor common over open scrub, stony slopes and sunny Mediterranean hillsides."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "chotacabras cuellirrojo",
      "va": "siboc",
      "en": "red-necked nightjar"
    },
    "cientifico": "Caprimulgus ruficollis",
    "texto": {
      "es": "Ave crepuscular y nocturna de plumaje críptico que ocupa claros de matorral, pinares y laderas pedregosas durante los meses cálidos.",
      "va": "Au crepuscular i nocturna de plomatge críptic que ocupa clars de matollar, pinars i vessants pedregosos durant els mesos càlids.",
      "en": "Cryptic crepuscular and nocturnal bird occupying scrub clearings, pine woods and stony slopes in warmer months."
    },
    "inatPhoto": "47101287",
    "credito": { "autor": "naturpel", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "petirrojo europeo",
      "va": "cotxa / pit-roig",
      "en": "European robin"
    },
    "cientifico": "Erithacus rubecula",
    "texto": {
      "es": "Pequeño paseriforme de pecho anaranjado muy frecuente en sotobosques frescos, barrancos y zonas arboladas, especialmente en otoño e invierno.",
      "va": "Xicotet passeriforme de pit ataronjat molt freqüent en sotaboscos frescos, barrancs i zones arbrades, especialment a la tardor i l'hivern.",
      "en": "Orange-breasted small passerine frequent in cool understorey, ravines and woodlands, especially in autumn and winter."
    },
    "inatPhoto": "94987526",
    "credito": { "autor": "조흥상", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "mirlo común",
      "va": "merla",
      "en": "Eurasian blackbird"
    },
    "cientifico": "Turdus merula",
    "texto": {
      "es": "Paseriforme muy extendido en barrancos, bosquetes y matorrales densos del parque, donde se alimenta de frutos silvestres e invertebrados.",
      "va": "Passeriforme molt estés en barrancs, bosquets i matollars densos del parc, on s'alimenta de fruits silvestres i invertebrats.",
      "en": "Widespread thrush in ravines, groves and dense scrub of the park, feeding on wild berries and invertebrates."
    },
    "inatPhoto": "356885346",
    "credito": { "autor": "Luiz Lapa", "licencia": "CC BY" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "carbonero común",
      "va": "mallerenga carbonera",
      "en": "great tit"
    },
    "cientifico": "Parus major",
    "texto": {
      "es": "Párido forestal activo en encinares, pinares y alcornocales, fácil de reconocer por su cabeza negra con mejillas blancas y corbata ventral.",
      "va": "Pàrid forestal actiu en alzinars, pinars i suredes, fàcil de reconéixer pel seu cap negre amb galtes blanques i corbata ventral.",
      "en": "Active woodland tit in holm oak, pine and cork oak woods, recognisable by its black head, white cheeks and dark belly stripe."
    },
    "inatPhoto": "340613122",
    "credito": { "autor": "Oscar Valencoso - Salomé Planas", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "herrerillo capuchino",
      "va": "mallerenga emplomallada",
      "en": "European crested tit"
    },
    "cientifico": "Lophophanes cristatus",
    "texto": {
      "es": "Pequeño párido con cresta moteada en blanco y negro ligado a pinares y bosques frescos del macizo.",
      "va": "Xicotet pàrid amb cresta clapejada en blanc i negre lligat a pinars i boscos frescos del massís.",
      "en": "Small black-and-white crested tit tied to pine woods and cool forests of the massif."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "verderón común",
      "va": "verdum",
      "en": "European greenfinch"
    },
    "cientifico": "Chloris chloris",
    "texto": {
      "es": "Fringílido de tonos verdosos y amarillos en las alas, habitual en bordes de bosque, matorrales y zonas de arbolado disperso.",
      "va": "Fringíl·lid de tons verdosos i grocs a les ales, habitual en vores de bosc, matollars i zones d'arbrat dispers.",
      "en": "Greenish finch with yellow wing markings, common along woodland edges, scrub and scattered trees."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "jilguero europeo",
      "va": "cadernera",
      "en": "European goldfinch"
    },
    "cientifico": "Carduelis carduelis",
    "texto": {
      "es": "Pequeño fringílido de careta roja y franja alar amarilla, frecuente en claros, bordes de caminos y bancales con herbáceas.",
      "va": "Xicotet fringíl·lid de careta roja i franja alar groga, freqüent en clars, vores de camins i bancals amb herbàcies.",
      "en": "Small red-faced finch with a yellow wing bar, frequent in clearings, along paths and on weedy terraces."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "carbonero garrapinos",
      "va": "mallerenga petita / blaveta de pi",
      "en": "coal tit"
    },
    "cientifico": "Periparus ater",
    "texto": {
      "es": "Pequeño párido forestal de mancha nucal blanca y dorso grisáceo, habitual en pinares y zonas arboladas.",
      "va": "Xicotet pàrid forestal de taca nucal blanca i dors grisenc, habitual en pinars i zones arbrades.",
      "en": "Small woodland tit with a white nape patch and greyish back, frequent in pine woods and forested areas."
    },
    "inatPhoto": "436734934",
    "credito": { "autor": "Luiz Lapa", "licencia": "CC BY" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aves",
    "nombre": {
      "es": "papamoscas gris",
      "va": "papamosques gris",
      "en": "spotted flycatcher"
    },
    "cientifico": "Muscicapa striata",
    "texto": {
      "es": "Pequeño paseriforme insectívoro de paso y cría que caza al vuelo desde perchas expuestas en arbolado, barrancos y laderas.",
      "va": "Xicotet passeriforme insectívor de pas i cria que caça al vol des de perxes exposades en arbrat, barrancs i vessants.",
      "en": "Small insectivorous passerine migrant and breeder sallying from exposed perches in woods, ravines and slopes."
    },
    "inatPhoto": "302918905",
    "credito": { "autor": "Antti Henttonen", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },

  /* ==================== FAUNA · MAMÍFEROS ==================== */
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "gineta",
      "va": "geneta",
      "en": "common genet"
    },
    "cientifico": "Genetta genetta",
    "texto": {
      "es": "Carnívoro nocturno y ágil trepador ligado a las manchas densas de madroño, encina y pino en los barrancos húmedos.",
      "va": "Carnívor nocturn i àgil enfilador lligat a les taques denses d'arboç, carrasca i pi als barrancs humits.",
      "en": "Nocturnal, agile climbing carnivore associated with dense patches of strawberry tree, holm oak and pine in damp ravines."
    },
    "inatObs": "395052106",
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "tejón",
      "va": "teixó",
      "en": "European badger"
    },
    "cientifico": "Meles meles",
    "texto": {
      "es": "Mustélido crepuscular y nocturno que excava sus tejoneras en taludes terrosos de barrancos y antiguos bancales forestales.",
      "va": "Mustèlid crepuscular i nocturn que excava les teixoneres en talussos terrers de barrancs i antics bancals forestals.",
      "en": "Crepuscular and nocturnal mustelid digging setts in earthy banks of ravines and former wooded terraces."
    },
    "inatObs": "405550743",
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "jabalí",
      "va": "senglar",
      "en": "wild boar"
    },
    "cientifico": "Sus scrofa",
    "texto": {
      "es": "Mamífero muy abundante en todo el macizo, que encuentra refugio en el matorral denso y hoza en busca de raíces, bellotas e invertebrados.",
      "va": "Mamífer molt abundant en tot el massís, que troba refugi en el matollar dens i furga buscant arrels, glans i invertebrats.",
      "en": "Abundant mammal across the massif, sheltering in dense scrub and rooting for roots, acorns and invertebrates."
    },
    "foto": null,
    "commonsQuery": "File:Locha(js).jpg",
    "credito": {
      "autor": "Jerzy Strzelecki",
      "licencia": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Locha(js).jpg"
    },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "zorro",
      "va": "rabosa / guineu",
      "en": "red fox"
    },
    "cientifico": "Vulpes vulpes",
    "texto": {
      "es": "Carnívoro generalista presente desde las cumbres del Bartolo hasta el piedemonte, de dieta muy variada que incluye frutos silvestres como el madroño.",
      "va": "Carnívor generalista present des dels cims del Bartolo fins al peu de muntanya, de dieta variada que inclou fruits silvestres com l'arboç.",
      "en": "Generalist carnivore from Bartolo's summits to the piedmont, eating a varied diet including wild fruits like strawberry tree."
    },
    "inatObs": "418378913",
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "ardilla roja",
      "va": "esquirol roig",
      "en": "red squirrel"
    },
    "cientifico": "Sciurus vulgaris",
    "texto": {
      "es": "Roedor arborícola muy vinculado a los pinares de rodeno y pino carrasco, detectable por las piñas roídas al pie de los árboles.",
      "va": "Rosegador arborícola molt vinculat als pinars de rodeno i pi blanc, detectable per les pinyes rosegades al peu dels arbres.",
      "en": "Arboreal rodent closely linked to maritime and Aleppo pine woods, often revealed by gnawed pine cones below trees."
    },
    "inatPhoto": "486282429",
    "credito": { "autor": "Marc Fàbregas Vila-Puig", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "garduña",
      "va": "fagina",
      "en": "beech marten"
    },
    "cientifico": "Martes foina",
    "texto": {
      "es": "Carnívoro nocturno y ágil trepador que aprovecha roquedos, muros de piedra seca y ruinas del interior del parque.",
      "va": "Carnívor nocturn i àgil enfilador que aprofita roquissars, parets de pedra seca i ruïnes de l'interior del parc.",
      "en": "Nocturnal agile climber using rocky outcrops, dry-stone walls and ruins inside the park."
    },
    "inatPhoto": "161528563",
    "credito": { "autor": "janconl", "licencia": "CC BY-NC-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "comadreja común",
      "va": "mostela",
      "en": "least weasel"
    },
    "cientifico": "Mustela nivalis",
    "texto": {
      "es": "El mustélido más pequeño y ágil del entorno, presente entre matorrales, pedregales y márgenes de piedra seca.",
      "va": "El mustèlid més xicotet i àgil de l'entorn, present entre matollars, pedregars i marges de pedra seca.",
      "en": "Smallest, most agile local mustelid, found in scrub, scree and dry-stone field margins."
    },
    "inatPhoto": "26264455",
    "credito": { "autor": "Robert Briggs", "licencia": "CC BY-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "erizo europeo",
      "va": "eriçó comú",
      "en": "European hedgehog"
    },
    "cientifico": "Erinaceus europaeus",
    "texto": {
      "es": "Mamífero insectívoro nocturno presente en bosques frescos, matorrales y bancales con muros de piedra seca.",
      "va": "Mamífer insectívor nocturn present en boscos frescos, matollars i bancals amb parets de pedra seca.",
      "en": "Nocturnal insectivorous mammal in cool woods, scrub and terraced slopes with dry-stone walls."
    },
    "inatPhoto": "132296376",
    "credito": { "autor": "Michael Gäbler", "licencia": "CC BY-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "mamiferos",
    "nombre": {
      "es": "murciélago grande de herradura",
      "va": "ratpenat de ferradura gros",
      "en": "greater horseshoe bat"
    },
    "cientifico": "Rhinolophus ferrumequinum",
    "texto": {
      "es": "Quiróptero protegido que utiliza oquedades y cavidades del macizo como refugio y caza insectos en claros forestales.",
      "va": "Quiròpter protegit que utilitza cavitats del massís com a refugi i caça insectes en clars forestals.",
      "en": "Protected bat roosting in massif cavities and foraging for insects in woodland clearings."
    },
    "inatPhoto": "128304706",
    "credito": { "autor": "jeanmarcmeuse55", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },

  /* ==================== FAUNA · REPTILES Y ANFIBIOS ==================== */
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "lagarto ocelado",
      "va": "fardatxo",
      "en": "ocellated lizard"
    },
    "cientifico": "Timon lepidus",
    "texto": {
      "es": "El mayor saurio de la península ibérica, reconocible por los ocelos azules en sus costados; frecuente en muros de piedra seca y roquedos soleados.",
      "va": "El major sàurid de la península Ibèrica, reconeixible pels ocels blaus als costats; freqüent en parets de pedra seca i roquissars assolellats.",
      "en": "Largest lizard of the Iberian Peninsula, recognised by blue flank ocelli; common on dry-stone walls and sunny rocks."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "culebra bastarda",
      "va": "serp verda / colobra bastarda",
      "en": "Montpellier snake"
    },
    "cientifico": "Malpolon monspessulanus",
    "texto": {
      "es": "Ofidio mediterráneo diurno y veloz, habitual en matorrales abiertos, claros soleados y antiguos bancales de secano.",
      "va": "Ofidi mediterrani diürn i veloç, habitual en matollars oberts, clars assolellats i antics bancals de secà.",
      "en": "Fast diurnal Mediterranean snake common in open scrub, sunny clearings and old dry-farmed terraces."
    },
    "foto": null,
    "commonsQuery": "File:Montpellier_Snake_(Malpolon_monspessulanus)_male_(36270779232).jpg",
    "credito": {
      "autor": "Bernard DUPONT from FRANCE",
      "licencia": "CC BY-SA 2.0",
      "url": "https://commons.wikimedia.org/wiki/File:Montpellier_Snake_(Malpolon_monspessulanus)_male_(36270779232).jpg"
    },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "rana común",
      "va": "granota verda",
      "en": "Iberian water frog"
    },
    "cientifico": "Pelophylax perezi",
    "texto": {
      "es": "Anfibio ligado a las balsas de riego antiguas, fuentes monásticas y pozas temporales de los barrancos del parque.",
      "va": "Amfibi lligat a les basses de reg antigues, fonts monàstiques i tolls temporals dels barrancs del parc.",
      "en": "Amphibian tied to old irrigation ponds, monastic springs and temporary ravine pools in the park."
    },
    "inatObs": "208906899",
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "sapo corredor",
      "va": "gripau corredor",
      "en": "natterjack toad"
    },
    "cientifico": "Epidalea calamita",
    "texto": {
      "es": "Anfibio adaptado a ambientes mediterráneos secos que aprovecha charcos efímeros tras las lluvias otoñales y primaverales para reproducirse.",
      "va": "Amfibi adaptat a ambients mediterranis secs que aprofita tolls efímers després de les pluges de tardor i primavera per a reproduir-se.",
      "en": "Toad adapted to dry Mediterranean habitats, breeding in ephemeral puddles after autumn and spring rains."
    },
    "foto": null,
    "commonsQuery": "File:Epidalea_calamita_CH_Bern_AMeyer_017.jpg",
    "credito": {
      "autor": "Andreas Meyer",
      "licencia": "CC BY 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Epidalea_calamita_CH_Bern_AMeyer_017.jpg"
    },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "lagartija ibérica",
      "va": "sargantana ibèrica",
      "en": "Iberian wall lizard"
    },
    "cientifico": "Podarcis hispanicus",
    "texto": {
      "es": "Muy abundante sobre bloques de rodeno, muros de piedra seca y ermitas, donde se solea desde primeras horas de la mañana.",
      "va": "Molt abundant sobre blocs de rodeno, parets de pedra seca i ermites, on pren el sol des de primeres hores del matí.",
      "en": "Abundant on sandstone boulders, dry-stone walls and hermitages, basking from early morning."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "culebra de escalera",
      "va": "colobra d'escala",
      "en": "ladder snake"
    },
    "cientifico": "Zamenis scalaris",
    "texto": {
      "es": "Serpiente mediterránea no venenosa habitual en matorrales, linderos de pinar y bancales antiguos.",
      "va": "Serp mediterrània no verinosa habitual en matollars, vores de pinar i bancals antics.",
      "en": "Non-venomous Mediterranean snake common in scrub, pine margins and old terraces."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "culebra de herradura",
      "va": "colobra de ferradura",
      "en": "horseshoe whip snake"
    },
    "cientifico": "Hemorrhois hippocrepis",
    "texto": {
      "es": "Ofidio de marcado carácter termófilo y gran agilidad, presente en laderas rocosas soleadas y muros de piedra seca.",
      "va": "Ofidi de marcat caràcter termòfil i gran agilitat, present en vessants rocosos assolellats i parets de pedra seca.",
      "en": "Agile, heat-loving snake found on sunny rocky slopes and dry-stone walls."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "sapo partero común",
      "va": "gripau llevador",
      "en": "common midwife toad"
    },
    "cientifico": "Alytes obstetricans",
    "texto": {
      "es": "Pequeño anfibio ligado a fuentes y barrancos frescos del macizo; el macho transporta la puesta enrollada en sus patas traseras.",
      "va": "Xicotet amfibi lligat a fonts i barrancs frescos del massís; el mascle transporta la posta enrotllada a les potes posteriors.",
      "en": "Small toad tied to springs and cool ravines of the massif, with males carrying egg strings wrapped around their hind legs."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "lagartija colilarga",
      "va": "sargantana cua-llarga",
      "en": "large psammodromus"
    },
    "cientifico": "Psammodromus algirus",
    "texto": {
      "es": "Lacértido de cola muy larga ligado a matorrales mediterráneos, jarales, romerales y laderas con cobertura arbustiva.",
      "va": "Lacèrtid de cua molt llarga lligat a matollars mediterranis, estepars, romanissars i vessants amb cobertura arbustiva.",
      "en": "Long-tailed lizard tied to Mediterranean scrub, rockrose, rosemary and shrub-covered slopes."
    },
    "inatPhoto": "412720919",
    "credito": { "autor": "Louis TON", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "reptiles_anfibios",
    "nombre": {
      "es": "salamanquesa común",
      "va": "dragó comú",
      "en": "Moorish gecko"
    },
    "cientifico": "Tarentola mauritanica",
    "texto": {
      "es": "Geco nocturno de piel tuberculada y dedos laminados, habitual en paredes rocosas, muros de piedra seca y construcciones del entorno.",
      "va": "Dragó nocturn de pell tuberculada i dits laminats, habitual en parets rocoses, parets de pedra seca i construccions de l'entorn.",
      "en": "Nocturnal tuberculate gecko with lamellate toes, common on rock faces, dry-stone walls and buildings."
    },
    "inatPhoto": "347496702",
    "credito": { "autor": "Marek R. Swadzba", "licencia": "All rights reserved" },
    "estado": "verificado"
  },

  /* ==================== FAUNA · INSECTOS ==================== */
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "mariposa del madroño",
      "va": "papa de l'arboç",
      "en": "two-tailed pasha"
    },
    "cientifico": "Charaxes jasius",
    "texto": {
      "es": "Gran mariposa diurna de vuelo potente cuyas orugas se alimentan exclusivamente de hojas de madroño en los barrancos del parque.",
      "va": "Gran papallona diürna de vol potent les erugues de la qual s'alimenten exclusivament de fulles d'arboç als barrancs del parc.",
      "en": "Large, powerful-flying butterfly whose caterpillars feed exclusively on strawberry tree leaves in park ravines."
    },
    "inatPhoto": "765115220",
    "credito": { "autor": "juliagonpay", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "caballito del diablo azul",
      "va": "cavall del diable coure / blau",
      "en": "copper demoisele"
    },
    "cientifico": "Calopteryx haemorrhoidalis",
    "texto": {
      "es": "Odonato de reflejos metálicos ligado a fuentes, balsas y cursos de agua con vegetación de ribera en los barrancos.",
      "va": "Odonat de reflexos metàl·lics lligat a fonts, basses i cursos d'aigua amb vegetació de ribera als barrancs.",
      "en": "Metallic-sheened damselfly associated with springs, ponds and riparian vegetation along ravines."
    },
    "inatPhoto": "737524152",
    "credito": { "autor": "Raniero Panfili", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "macaón",
      "va": "papallona rei",
      "en": "Old World swallowtail"
    },
    "cientifico": "Papilio machaon",
    "texto": {
      "es": "Gran mariposa diurna de alas amarillas con ocelos y colas, presente en laderas soleadas, claros y prados mediterráneos.",
      "va": "Gran papallona diürna d'ales grogues amb ocels i cues, present en vessants assolellats, clars i prats mediterranis.",
      "en": "Large yellow swallowtail butterfly with eyespots and tails on sunny slopes, clearings and Mediterranean meadows."
    },
    "inatPhoto": "84864834",
    "credito": { "autor": "Martin Grimm", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "cleopatra",
      "va": "cleòpatra",
      "en": "Cleopatra"
    },
    "cientifico": "Gonepteryx cleopatra",
    "texto": {
      "es": "Mariposa diurna cuyos machos muestran un intenso color amarillo con el centro de las alas anteriores anaranjado, ligada a matorrales mediterráneos.",
      "va": "Papallona diürna els mascles de la qual mostren un intens color groc amb el centre de les ales anteriors ataronjat, lligada a matollars mediterranis.",
      "en": "Butterfly whose males have bright yellow wings with orange forewing centres, linked to Mediterranean scrub."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "escarabajo rinoceronte europeo",
      "va": "escarabat rinoceront europeu",
      "en": "European rhinoceros beetle"
    },
    "cientifico": "Oryctes nasicornis",
    "texto": {
      "es": "Gran coleóptero lamelicornio cuyas larvas se desarrollan en madera en descomposición y restos vegetales acumulados en bosques y tocones.",
      "va": "Gran coleòpter lamel·licorni les larves del qual es desenvolupen en fusta en descomposició i restes vegetals acumulades en boscos i socs.",
      "en": "Large scarab beetle whose larvae develop in decaying wood and plant litter in forests and stumps."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "cochinilla china de la cera",
      "va": "cotxinilla xinesa de la cera",
      "en": "Chinese wax scale"
    },
    "cientifico": "Ceroplastes sinensis",
    "texto": {
      "es": "Insecto hemíptero cóccido cubierto por un escudo céreo blanquecino-amarillento con manchas oscuras.",
      "va": "Insecte hemípter còccid cobert per un escut ceri blanquinós-groguenc amb taques fosques.",
      "en": "Scale insect covered by a whitish-yellow waxy test with dark markings."
    },
    "inatPhoto": "155929721",
    "credito": { "autor": "Cricket Raspet", "licencia": "CC BY" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "medioluto ibérica / festón blanco",
      "va": "banda acotada / migdol ibèric",
      "en": "stripped grayling"
    },
    "cientifico": "Hipparchia fidia",
    "texto": {
      "es": "Mariposa satúrida de alas pardas con bandas claras y ocelos oscuros, habitual en laderas pedregosas y roquedos.",
      "va": "Papallona satùrida d'ales brunes amb bandes clares i ocels foscos, habitual en vessants pedregosos i roquissars.",
      "en": "Brown satyrid butterfly with pale bands and dark eyespots, frequent on stony slopes and rocky outcrops."
    },
    "inatPhoto": "1088891",
    "credito": { "autor": "Ramón", "licencia": "CC BY-NC-ND" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "avispa aterciopelada",
      "va": "formiga de vellut / vespa vellutada",
      "en": "velvet ant"
    },
    "cientifico": "Ronisia barbarula",
    "texto": {
      "es": "Himenóptero mutílido de marcado contraste cromático en suelos pedregosos y matorrales mediterráneos secos.",
      "va": "Himenòpter mutíl·lid de marcat contrast cromàtic en sòls pedregosos i matollars mediterranis secs.",
      "en": "Contrasting velvet ant on stony ground and dry Mediterranean scrub."
    },
    "inatPhoto": "1995667",
    "credito": { "autor": "Valter Jacinto", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "abejorro común / de tierra",
      "va": "borinot / abellot comú",
      "en": "buff-tailed bumblebee"
    },
    "cientifico": "Bombus terrestris",
    "texto": {
      "es": "Abejorro polinizador robusto de bandas amarillas y extremo claro, muy activo sobre flores silvestres y aromáticas del macizo.",
      "va": "Borinot pol·linitzador robust de bandes grogues i extrem clar, molt actiu sobre flors silvestres i aromàtiques del massís.",
      "en": "Sturdy yellow-banded bumblebee with a pale tail tip, active on wildflowers and aromatic herbs of the massif."
    },
    "inatPhoto": "350226322",
    "credito": { "autor": "Dani Rth", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "zygaena de la lavanda",
      "va": "zigena de l'espígol",
      "en": "lavender burnet"
    },
    "cientifico": "Zygaena lavandulae",
    "texto": {
      "es": "Polilla diurna de alas azul oscuro o verdoso con manchas rojas perfiladas de claro, frecuente en prados y matorrales mediterráneos.",
      "va": "Arna diürna d'ales blau fosc o verdós amb taques roges perfilades de clar, freqüent en prats i matollars mediterranis.",
      "en": "Day-flying burnet moth with dark blue-green wings and pale-bordered red spots in Mediterranean meadows and scrub."
    },
    "inatPhoto": "5270480",
    "credito": { "autor": "Rafael Diez Corcuera", "licencia": "CC BY-NC-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "chupaleche / podalirio ibérico",
      "va": "xuclamel / podaliri ibèric",
      "en": "Iberian scarce swallowtail"
    },
    "cientifico": "Iphiclides feisthamelii",
    "texto": {
      "es": "Gran mariposa papiliónida de alas crema con bandas oscuras y colas largas, habitual en laderas soleadas y matorrales.",
      "va": "Gran papallona papiliònida d'ales crema amb bandes fosques i cues llargues, habitual en vessants assolellats i matollars.",
      "en": "Large cream-and-dark-striped swallowtail butterfly with long tails on sunny slopes and scrub."
    },
    "inatPhoto": "60444694",
    "credito": { "autor": "Agustín Povedano", "licencia": "CC BY-NC-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "canastera / mariposa canastera",
      "va": "blaveta de les lleguminoses",
      "en": "pea blue"
    },
    "cientifico": "Lampides boeticus",
    "texto": {
      "es": "Pequeña mariposa licénida de vuelo rápido con colas finas y diseño estriado en el reverso, ligada a leguminosas mediterráneas.",
      "va": "Xicoteta papallona licènida de vol ràpid amb cues fines i disseny estriat al revers, lligada a lleguminoses mediterrànies.",
      "en": "Fast-flying small lycaenid butterfly with fine tails and striated undersides, linked to Mediterranean legumes."
    },
    "inatPhoto": "47345225",
    "credito": { "autor": "chengailim", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "blanquita verdosa",
      "va": "blanqueta verdosa",
      "en": "Bath white"
    },
    "cientifico": "Pontia daplidice",
    "texto": {
      "es": "Mariposa piérida diurna de alas blancas con manchas oscuras apicales y reverso verdoso reticulado en zonas abiertas y soleadas.",
      "va": "Papallona pièrida diürna d'ales blanques amb taques fosques apicals i revers verdós reticulat en zones obertes i assolellades.",
      "en": "White pierid butterfly with dark wingtips and green-mottled undersides in open, sunny habitats."
    },
    "inatPhoto": "1458884",
    "credito": { "autor": "Ferran Turmo Gort", "licencia": "CC BY-NC-SA" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "insectos",
    "nombre": {
      "es": "forma helice de la colias azafranada",
      "va": "forma helice de la colias ensafranada",
      "en": "clouded yellow f. helice"
    },
    "cientifico": "Colias crocea helice",
    "texto": {
      "es": "Variante cromática pálida o blanquecina de hembra de Colias crocea observada en prados y matorrales mediterráneos de Castellón.",
      "va": "Variant cromàtica pàl·lida o blanquinosa de femella de Colias crocea observada en prats i matollars mediterranis de Castelló.",
      "en": "Pale or whitish female form of the clouded yellow observed in Mediterranean meadows and scrub of Castellón."
    },
    "inatPhoto": "581602487",
    "credito": { "autor": "Jesús María Moro Deordal", "licencia": "All rights reserved" },
    "estado": "verificado"
  },

  /* ==================== FAUNA · ARÁCNIDOS Y MIRIÁPODOS ==================== */
  {
    "tipo": "Fauna",
    "grupo": "aracnidos_miriapodos",
    "nombre": {
      "es": "arañas tejedoras / araneidos",
      "va": "aranyes teixidores / araneids",
      "en": "orb-weaver spiders"
    },
    "cientifico": "Araneidae",
    "texto": {
      "es": "Familia de arañas orbitelares presentes en matorrales y zonas boscosas del Parque Natural del Desierto de las Palmas.",
      "va": "Família d'aranyes orbitel·lars presents en matollars i zones boscoses del Parc Natural del Desert de les Palmes.",
      "en": "Orb-weaving spider family present in scrub and woodlands of the Desert de les Palmes Natural Park."
    },
    "inatPhoto": "642425197",
    "credito": { "autor": "Eduardo Salvador Cabrera", "licencia": "All rights reserved" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aracnidos_miriapodos",
    "nombre": {
      "es": "araña angular",
      "va": "aranya angular",
      "en": "angular orbweaver"
    },
    "cientifico": "Araneus angulatus",
    "texto": {
      "es": "Araña tejedora de tela geométrica observable en roquedos, matorrales y entornos forestales.",
      "va": "Aranya teixidora de teranyina geomètrica observable en roquissars, matollars i entorns forestals.",
      "en": "Orb-weaving spider observable on rocky outcrops, scrub and wooded surroundings."
    },
    "inatPhoto": "182697243",
    "credito": { "autor": "Martin Galli", "licencia": "CC BY-NC" },
    "estado": "verificado"
  },
  {
    "tipo": "Fauna",
    "grupo": "aracnidos_miriapodos",
    "nombre": {
      "es": "escolopendra mediterránea",
      "va": "escolopendra mediterrània",
      "en": "Mediterranean banded centipede"
    },
    "cientifico": "Scolopendra cingulata",
    "texto": {
      "es": "Quilópodo depredador de cuerpo alargado y segmentado con bandas oscuras y patas amarillentas, frecuente bajo piedras y hojarasca.",
      "va": "Quilòpode depredador de cos allargat i segmentat amb bandes fosques i potes groguenques, freqüent sota pedres i fullaraca.",
      "en": "Predatory banded centipede with dark segments and yellowish legs, frequent under stones and leaf litter."
    },
    "inatPhoto": "432365866",
    "credito": { "autor": "Juan Rodríguez", "licencia": "CC BY" },
    "estado": "verificado"
  },

  /* ==================== GEOLOGÍA ==================== */
  {
    "tipo": "Geología",
    "nombre": {
      "es": "rodeno y agujas de Santa Águeda",
      "va": "rodeno i agulles de Santa Àgueda",
      "en": "rodeno and Santa Àgueda needles"
    },
    "cientifico": "Triásico inferior · Facies Buntsandstein (ca. 250–245 Ma)",
    "texto": {
      "es": "Areniscas rojas, limolitas y conglomerados silíceos depositados por grandes sistemas fluviales en una llanura continental árida. Su cementación silícea y fracturación vertical originan las crestas ruinosas de las Agujas de Santa Águeda y dan lugar a suelos ácidos singulares en el litoral castellonense.",
      "va": "Gresos rojos, llimolites i conglomerats silicis depositats per grans sistemes fluvials en una plana continental àrida. La cimentació silícia i la fracturació vertical originen les crestes ruïnoses de les Agulles de Santa Àgueda i donen lloc a sòls àcids singulars al litoral castellonenc.",
      "en": "Red sandstones, siltstones and siliceous conglomerates deposited by braided rivers on an arid continental plain, forming the craggy Santa Àgueda needles and acidic coastal soils."
    },
    "foto": null,
    "commonsQuery": "File:Desierto_de_las_Palmas,_geología,_areniscas_rojizas.jpg",
    "credito": {
      "autor": "Juan Emilio Prades Bel",
      "licencia": "CC BY-SA 4.0",
      "url": "https://commons.wikimedia.org/wiki/File:Desierto_de_las_Palmas,_geolog%C3%ADa,_areniscas_rojizas.jpg"
    },
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "calizas marinas del Muschelkalk y Cretácico",
      "va": "calcàries marines del Muschelkalk i el Cretaci",
      "en": "Muschelkalk and Cretaceous marine limestones"
    },
    "cientifico": "Triásico medio y Cretácico (ca. 242–100 Ma)",
    "texto": {
      "es": "Sobre el zócalo rojo continental avanzaron los mares cálidos y someros del antiguo Tetis, acumulando potentes paquetes de calizas y dolomías grises y ocres. Afloran en los flancos del macizo (Miravet, collado de la Mola, Les Santes) y contrastan con el rodeno por su vegetación calcícola.",
      "va": "Sobre el sòcol roig continental van avançar els mars càlids i somers de l'antic Tetis, acumulant potents paquets de calcàries i dolomies grises i ocres. Afloren als flancs del massís (Miravet, coll de la Mola, Les Santes) i contrasten amb el rodeno per la vegetació calcícola.",
      "en": "Warm shallow Tethyan seas deposited thick grey and ochre limestones and dolomites over the red basement, cropping out on the massif flanks and supporting calcicolous flora."
    },
    "foto": null,
    "commonsSearch": "Castell de Miravet Cabanes",
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "fósiles marinos en la montaña",
      "va": "fòssils marins a la muntanya",
      "en": "marine fossils in the mountains"
    },
    "cientifico": "Fauna marina mesozoica (bivalvos, equínidos y braquiópodos)",
    "texto": {
      "es": "En los estratos calizos que envuelven el macizo —y en bloques elevados cerca de los collados y laderas del Bartolo— se conservan conchas de bivalvos (como Daonella o Myophoria), braquiópodos y crinoideos del Triásico medio, así como erizos de mar (equínidos) y rudistas del Cretácico inferior.",
      "va": "Als estrats calcaris que envolten el massís —i en blocs elevats prop dels colls i vessants del Bartolo— es conserven petxines de bivalves (com Daonella o Myophoria), braquiòpodes i crinoïdeus del Triàsic mitjà, així com eriçons de mar (equínids) i rudistes del Cretaci inferior.",
      "en": "Limestone beds around the massif and uplifted blocks near Bartolo preserve Middle Triassic bivalves, brachiopods and crinoids alongside Lower Cretaceous sea urchins and rudists."
    },
    "foto": null,
    "commonsSearch": "Echinoid fossil",
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "levantamiento alpino y relieve en bloques",
      "va": "aixecament alpí i relleu en blocs",
      "en": "Alpine uplift and block relief"
    },
    "cientifico": "Orogenia alpina · Estructura de horst y graben (Mioceno, ca. 25–15 Ma)",
    "texto": {
      "es": "La compresión alpina plegó y fracturó los materiales mesozoicos elevando el bloque del Bartolo hasta los 729 metros sobre el nivel del mar, mientras que la posterior distensión mediterránea hundió la fosa costera actual, explicando por qué los antiguos fondos marinos coronan hoy la sierra.",
      "va": "La compressió alpina va plegar i fracturar els materials mesozoics elevant el bloc del Bartolo fins als 729 metres sobre el nivell del mar, mentre que la posterior distensió mediterrània va afonar la fossa costanera actual, explicant per què els antics fons marins coronen avui la serra.",
      "en": "Alpine compression and later Mediterranean extension created a horst-and-graben block structure, lifting Bartolo to 729 m while sinking the adjacent coastal basin."
    },
    "foto": null,
    "commonsSearch": "Desert de les Palmes",
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "barrancos y redes de drenaje del macizo",
      "va": "barrancs i xarxes de drenatge del massís",
      "en": "ravines and drainage networks of the massif"
    },
    "cientifico": "Geomorfología fluvial y torrencial · Cuaternario",
    "texto": {
      "es": "Los barrancos encajados del macizo articulan el drenaje entre las cumbres y el litoral, excavando sobre areniscas, calizas y materiales detríticos bajo un régimen mediterráneo con episodios de escorrentía torrencial.",
      "va": "Els barrancs encaixats del massís articulen el drenatge entre els cims i el litoral, excavant sobre gresos, calcàries i materials detrítics sota un règim mediterrani amb episodis d'escorrentia torrencial.",
      "en": "Incised ravines link the summits to the coast, cutting through sandstone, limestone and detrital beds under a Mediterranean regime with torrential runoff events."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "piedemonte y abanicos aluviales litorales",
      "va": "peu de muntanya i ventalls al·luvials litorals",
      "en": "piedmont and coastal alluvial fans"
    },
    "cientifico": "Depósitos detríticos · Plioceno–Cuaternario",
    "texto": {
      "es": "En el contacto entre el relieve montañoso y la llanura costera se acumulan cantos, gravas y arenas erosionadas del macizo, configurando suelos más profundos en las zonas bajas y bancales.",
      "va": "En el contacte entre el relleu muntanyós i la plana costanera s'acumulen còdols, graves i arenes erosionades del massís, configurant sòls més profunds a les zones baixes i bancals.",
      "en": "Cobbles, gravels and sands eroded from the massif accumulate where mountain relief meets the coastal plain, forming deeper soils on lower slopes and terraces."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "diaclasado y formas ruiniformes en arenisca",
      "va": "diaclasat i formes ruïniformes en gres",
      "en": "jointing and ruiniform sandstone landforms"
    },
    "cientifico": "Meteorización física y química en rodeno",
    "texto": {
      "es": "La red de fracturas y planos de estratificación del rodeno, unida a la alternancia de humedad y insolación, modela bloques redondeados, cornisas y siluetas ruiniformes características del interior de la sierra.",
      "va": "La xarxa de fractures i plans d'estratificació del rodeno, unida a l'alternança d'humitat i insolació, modela blocs arredonits, cornises i siluetes ruïniformes característiques de l'interior de la serra.",
      "en": "Joints, bedding planes and alternating moisture and insolation weather rodeno sandstone into rounded boulders, ledges and ruiniform silhouettes."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "fuentes y surgencias en el contacto litológico",
      "va": "fonts i surgències en el contacte litològic",
      "en": "springs and seeps along lithological contacts"
    },
    "cientifico": "Hidrogeología de acuíferos fisurados y kársticos",
    "texto": {
      "es": "La infiltración del agua de lluvia por fracturas y niveles permeables favorece la aparición de fuentes y puntos de agua en barrancos y laderas, fundamentales para la vegetación fresca y la fauna del parque.",
      "va": "La infiltració de l'aigua de pluja per fractures i nivells permeables afavoreix l'aparició de fonts i punts d'aigua en barrancs i vessants, fonamentals per a la vegetació fresca i la fauna del parc.",
      "en": "Rainfall infiltrating fractures and permeable beds feeds springs and seeps in ravines and slopes, vital for lush flora and park wildlife."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "facies Keuper: arcillas, margas y yesos triásicos",
      "va": "fàcies Keuper: argiles, margues i guixos triàsics",
      "en": "Keuper facies: Triassic clays, marls and gypsum"
    },
    "cientifico": "Triásico superior · Facies Keuper (ca. 237–201 Ma)",
    "texto": {
      "es": "Nivel arcilloso y margoso de colores abigarrados (rojos, grises y verdosos) con intercalaciones evaporíticas que actúa como nivel de despegue tectónico y condiciona laderas más blandas y deslizamientos frente a las areniscas y calizas competentes.",
      "va": "Nivell argilós i margós de colors abigarrats (rojos, grisos i verdosos) amb intercalacions evaporítiques que actua com a nivell de desenganxament tectònic i condiciona vessants més blans i lliscaments enfront de les gresos i calcàries competents.",
      "en": "Variegated red, grey and greenish clays and marls with evaporite beds acting as a tectonic detachment horizon and forming softer slopes prone to mass movement."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "coluviones y canchales de ladera",
      "va": "col·luvions i tarteres de vessant",
      "en": "colluvium and slope scree"
    },
    "cientifico": "Formaciones superficiales gravitacionales · Cuaternario",
    "texto": {
      "es": "Acumulaciones de cantos y bloques angulosos o subangulosos al pie de escarpes y laderas fracturadas, generadas por gelifracción, gravedad y arroyada en el macizo.",
      "va": "Acumulacions de còdols i blocs angulosos o subangulosos al peu d'escarps i vessants fracturats, generades per gelifracció, gravetat i arrossegament al massís.",
      "en": "Accumulations of angular to subangular clasts and boulders at the foot of scarps and fractured slopes, shaped by frost weathering, gravity and slope wash."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "fallas y fracturación del macizo del Bartolo",
      "va": "falles i fracturació del massís del Bartolo",
      "en": "faulting and fracturing of the Bartolo massif"
    },
    "cientifico": "Tectónica extensional y compresiva · Cenozoico",
    "texto": {
      "es": "Sistema de fallas normales y de desgarre que compartimenta el macizo en bloques elevados y hundidos, orientando valles, collados y contactos entre materiales paleozoicos/triásicos y coberteras más modernas.",
      "va": "Sistema de falles normals i d'encavalcament/esquinçament que compartimenta el massís en blocs elevats i afonats, orientant valls, colls i contactes entre materials paleozoics/triàsics i coberteres més modernes.",
      "en": "Normal and strike-slip fault network compartmentalising the massif into uplifted and downthrown blocks, guiding valleys, passes and geological contacts."
    },
    "foto": null,
    "estado": "verificado"
  },
  {
    "tipo": "Geología",
    "nombre": {
      "es": "suelos ranker y pardos sobre rodeno",
      "va": "sòls rànquer i bruns sobre rodeno",
      "en": "ranker and brown soils on rodeno"
    },
    "cientifico": "Edafología sobre sustrato silíceo · Suelos ácidos",
    "texto": {
      "es": "Suelos arenosos o franco-arenosos de pH ácido o ligeramente ácido formados a partir de areniscas del Buntsandstein, con menor fertilidad natural que los calizos pero esenciales para alcornocales, brezos y pinares de rodeno.",
      "va": "Sòls arenosos o franco-arenosos de pH àcid o lleugerament àcid formats a partir de gresos del Buntsandstein, amb menor fertilitat natural que els calcaris però essencials per a suredes, brucs i pinars de rodeno.",
      "en": "Sandy or sandy-loam acidic soils weathered from Buntsandstein sandstone, less naturally fertile than calcareous soils yet vital for cork oak, heath and rodeno pinewoods."
    },
    "foto": null,
    "estado": "verificado"
  }
];
