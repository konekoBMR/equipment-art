(() => {
  const mc = MESSAGECAST;
  const id = -8072103;
  const variants = {
    "hola hola": ["holiii, guapi", "ay, holaaa, reina"],
    "hola": ["holiii", "holaaa, guapi"],
    "qué tal": ["qué talll, guapi", "cómo va tu díaaa"],
    "cómo estás": ["cómo estaaás, guapi", "qué tal vas, reina"],
    "por casualidad": ["en plan, por casualidaaad", "oye, una preguntita"],
    "estoy intentando encontrar": ["estoy en plan buscando", "ando de mini búsqueda de"],
    "estoy buscando": ["ando buscandooo", "estoy en plena misión de encontrar"],
    "has visto": ["has visto por ahíii", "te suena haber visto"],
    "un libro de magia y maldiciones": ["un librito de magia con cositas chungas", "un libro de hechicitos y maldiciones de esas que dan yuyu"],
    "libro": ["librito", "tocho de palabritas"],
    "grimorio": ["librito de hechicitos", "tocho mágico ese"],
    "hechizos": ["hechicitos", "truquitos de magia"],
    "hechizo": ["hechicito", "truquito de magia"],
    "maldiciones": ["cositas mágicas que dan yuyu", "maldiciones chunguitas"],
    "poción": ["bebidita mágica", "zumo de hechicitos"],
    "varita": ["palito mágico", "palito de hacer brillitos"],
    "biblioteca": ["sala de los libritos", "sitio ese lleno de libros"],
    "sin suerte": ["con cero suerte, literal", "y mi suerte está de vacaciones"],
    "no hay manera": ["cero resultados, literal", "sigo igual de perdida"],
    "ni idea": ["mi neurona está en blanco", "cero ideas en mi cabecita"],
    "no me acuerdo": ["mi neurona se lo ha dejado atrás", "se me ha borrado de la cabecita"],
    "no sé dónde": ["mi cabecita no sabe por dónde", "ni idea de dónde"],
    "no tengo ni idea": ["mi neurona está haciendo la siesta", "mi cabecita se ha quedado en blanco"],
    "creo que": ["mi única neurona dice que", "en plan, yo diría que"],
    "ya lo entiendo": ["ay, mira, mi neurona lo ha pillado", "vale, ¡ahora sí me hace clic la cabecita!"],
    "se me ha olvidado": ["se me ha escapado de la cabecita", "mi neurona lo ha borrado, ups"],
    "me he perdido": ["mis pies iban por libre y me he perdido", "me he liado con el camino, tía"],
    "me he confundido": ["mi cabecita ha hecho un lío", "uy, lo he mezclado todo"],
    "no lo encuentro": ["sigo buscandooo y nada", "sigue jugando al escondite conmigo"],
    "dónde está": ["dóndeee está", "por dónde anda esa cosita"],
    "qué hago": ["qué hago ahoraaa", "vale, cuál es mi misión"],
    "me ayudas": ["me echas una manita", "me ayudas un pelín, guapi"],
    "puedes explicarme": ["me puedes explicar con palabritas fáciles", "me explicas en plan facilito"],
    "dame un segundo": ["dame un segundito, que mi neurona está cargando", "un momentitooo, que ya casi tengo el pensamiento"],
    "ahora mismo": ["ahora mismito", "ya mismooo"],
    "ya vuelvo": ["vuelvo en un segunditooo", "ahora vuelvo, guapi"],
    "muchas gracias": ["graciaaas, guapi", "ay, mil gracias, reina"],
    "por favor": ["porfiii", "porfi porfi"],
    "vale": ["valeee", "vale, en plan"],
    "genial": ["idealísimo", "súper mono"],
    "quizá": ["igual sí, en plan", "a lo mejorrr"],
    "probablemente": ["lo más segurooo", "en plan, seguramente"],
    "de verdad": ["literal, de verdad", "de verdaddd"],
    "muy": ["súper", "mega"],
    "complicado": ["un lío para mi neurona", "mega complicado, en plan mucho pensar"],
    "difícil": ["súper difícil", "de esos que hacen trabajar a la neurona"],
    "idea": ["ideíta", "mini pensamiento"],
    "plan": ["planecito", "plan-plan"],
    "problema": ["mini drama", "lío de los chunguitos"],
    "teléfono": ["móvilito", "cacharro de hablar"],
    "móvil": ["móvilito", "pantallita de los mensajes"],
    "bolso": ["bolsito", "bolsito de mis cositas"],
    "llaves": ["llavecitas", "cositas que hacen tilín y abren puertas"],
    "mesa": ["mesita", "mesa esa de dejar cositas"],
    "zapatos": ["zapatitos", "los zapatos monos"],
    "comida": ["comidita", "cositas para picar"],
    "agua": ["agüita", "un traguito de agua"],
    "cansada": ["sin batería de neurona", "súper cansadita"],
    "bonito": ["monísimo", "súper cuqui"],
    "qué bonito": ["ay, qué monooo", "omg, es súper cuqui"],
    "mira": ["miraaa", "ay, mira"],
  };
  Object.assign(variants, {
  "buenas": [
    "holiii, guapi",
    "ey, buenasss"
  ],
  "buenos días": [
    "buenísimos díasss",
    "holiii, buenos días"
  ],
  "buenas noches": [
    "buenas nochesss",
    "que descanses, guapi"
  ],
  "hasta luego": [
    "hasta lueguitooo",
    "nos vemoooos"
  ],
  "hasta mañana": [
    "hasta mañanita",
    "nos vemos mañanaaa"
  ],
  "qué pasa": [
    "qué pasaaa, guapi",
    "qué me cuentaaas"
  ],
  "qué haces": [
    "qué hacesss",
    "qué andas haciendo, reina"
  ],
  "qué quieres decir": [
    "qué quieres decir, en plan",
    "me lo dices con palabras chiquitas"
  ],
  "qué significa": [
    "qué significa esooo",
    "cómo se traduce eso a mi idioma"
  ],
  "cómo funciona": [
    "cómo se hace que funcione",
    "cómo va el cacharrito ese"
  ],
  "a ver": [
    "a verrr",
    "vale, a ver"
  ],
  "espera": [
    "esperaaa",
    "un segundito"
  ],
  "espera un momento": [
    "un segundito, que estoy procesando",
    "esperaaa, que mi neurona acaba de llegar"
  ],
  "un momento": [
    "un momentitooo",
    "un mini segundo"
  ],
  "enseguida": [
    "en un plis",
    "ahora mismito"
  ],
  "ahora": [
    "ahorita mismo",
    "ahoraaa"
  ],
  "luego": [
    "lueguito",
    "luegooo"
  ],
  "después": [
    "despueees",
    "un poquito después"
  ],
  "antes": [
    "antesss",
    "un pelín antes"
  ],
  "ayer": [
    "ayerrr",
    "ayer, el día ese de antes"
  ],
  "mañana": [
    "mañanita",
    "mañanaaa"
  ],
  "esta tarde": [
    "esta tardecita",
    "esta tarde, en plan luego"
  ],
  "esta noche": [
    "esta nochecita",
    "esta nocheee"
  ],
  "temprano": [
    "tempranito",
    "súper temprano"
  ],
  "tarde": [
    "tardecito",
    "tardeee"
  ],
  "pronto": [
    "prontito",
    "en nadita"
  ],
  "rápido": [
    "rapidito",
    "en plan exprés"
  ],
  "despacio": [
    "despacito",
    "con calmita"
  ],
  "cerca": [
    "cerquita",
    "a dos pasitos"
  ],
  "lejos": [
    "lejitos",
    "súper lejos"
  ],
  "aquí": [
    "aquí mismito",
    "aquíii"
  ],
  "allí": [
    "alliii",
    "justo allí"
  ],
  "por aquí": [
    "por aquí cerquita",
    "por aquíii"
  ],
  "por ahí": [
    "por ahíii",
    "por algún rinconcito"
  ],
  "delante": [
    "justo delantito",
    "por delanteee"
  ],
  "detrás": [
    "justo por detráaas",
    "por el ladito de atrás"
  ],
  "al lado": [
    "al ladito",
    "justo al ladooo"
  ],
  "izquierda": [
    "izquierdita",
    "lado izquierdo, ese"
  ],
  "derecha": [
    "derechita",
    "lado derecho, ese"
  ],
  "arriba": [
    "arribita",
    "por arribaaa"
  ],
  "abajo": [
    "abajito",
    "por abajooo"
  ],
  "dentro": [
    "dentro mismito",
    "por dentrooo"
  ],
  "fuera": [
    "afuerita",
    "por fueraaa"
  ],
  "un poco": [
    "un poquito",
    "un pelín"
  ],
  "mucho": [
    "muchísimo",
    "un montónnn"
  ],
  "un montón": [
    "un montonazo",
    "una barbaridad, literal"
  ],
  "casi": [
    "casi casi",
    "por un pelín"
  ],
  "todavía": [
    "todavíaaa",
    "aún, en plan todavía"
  ],
  "ya está": [
    "hala, ya estáaa",
    "listísimo, mira qué bien"
  ],
  "ya sé": [
    "ay, ya séee",
    "uy, me ha venido a la neurona"
  ],
  "ya entiendo": [
    "ay, ya me ha hecho clic",
    "vale, mi neurona ya lo pilla"
  ],
  "lo entiendo": [
    "lo pillooo",
    "mi neurona lo ha pillado"
  ],
  "lo entendí": [
    "me hizo clic en la cabecita",
    "lo pillé, tía"
  ],
  "me acuerdo": [
    "mi neurona se acuerda",
    "ay, sí, me suena"
  ],
  "me olvidé": [
    "se me fue de la cabecita",
    "mi neurona se lo dejó atrás"
  ],
  "lo he encontrado": [
    "lo he encontradooo, mira tú",
    "lo he visto por fin, guapi"
  ],
  "lo encontré": [
    "lo encontréee",
    "mi neurona y yo lo encontramos"
  ],
  "lo tengo": [
    "lo tengooo",
    "lo tengo aquí mismito"
  ],
  "lo tienes": [
    "lo tienesss",
    "tú tienes la cosita esa"
  ],
  "lo vi": [
    "lo viii",
    "mis ojitos lo vieron"
  ],
  "lo veo": [
    "lo veooo",
    "ay, sí, lo veo"
  ],
  "lo busco": [
    "voy a buscar la cosita esa",
    "lo buscooo"
  ],
  "voy a buscar": [
    "me voy de mini búsqueda de",
    "voy a ver si encuentro"
  ],
  "he visto": [
    "he visto con mis dos ojitos",
    "he vistooo"
  ],
  "he oído": [
    "he oído con mis dos orejitas",
    "he escuchado por ahí"
  ],
  "me suena": [
    "le suena algo a mi neurona",
    "me suena un pelín"
  ],
  "quiero": [
    "me apetece un montón",
    "quierooo"
  ],
  "necesito": [
    "necesitooo",
    "me hace faltita"
  ],
  "tengo que": [
    "me toca",
    "tengo queee"
  ],
  "voy a": [
    "voy a, en plan,",
    "estoy a puntito de"
  ],
  "vamos a": [
    "hala, vamos a",
    "venga, vamos a"
  ],
  "ya voy": [
    "ya voyyy",
    "voy en un plis"
  ],
  "vente": [
    "venteee",
    "ven pa'cá, guapi"
  ],
  "ven aquí": [
    "vente aquí cerquita",
    "ven pa'quí, guapi"
  ],
  "mira esto": [
    "mira esta cositaaa",
    "mirita a esto un segundo"
  ],
  "escucha": [
    "escuchaaa",
    "orejitas atentas"
  ],
  "dime": [
    "cuéntameee",
    "dime, guapi"
  ],
  "cuéntame": [
    "cuéntame el chismecito",
    "cuéntameee"
  ],
  "te cuento": [
    "te cuento el chismecito",
    "te lo cuento, tía"
  ],
  "te aviso": [
    "te avisooo",
    "te doy un toque, guapi"
  ],
  "te escribo": [
    "te mando un mensajito",
    "te escribooo"
  ],
  "mándame": [
    "pásameee",
    "mándamelo en un plis"
  ],
  "dámelo": [
    "dámelooo",
    "pásame la cosita esa"
  ],
  "tráeme": [
    "tráeme un momentito",
    "tráemeee"
  ],
  "déjalo": [
    "déjalo ahí mismito",
    "déjalo tal cual, guapi"
  ],
  "ponlo": [
    "ponlo ahí mismito",
    "coloca la cosita ahí"
  ],
  "cógelo": [
    "coge la cosita esa",
    "cógelooo"
  ],
  "guárdalo": [
    "guárdalo bien, que luego se pierde",
    "guárdalooo"
  ],
  "abre": [
    "abre un poquito",
    "abreee"
  ],
  "cierra": [
    "cierra con cuidadito",
    "cierraaa"
  ],
  "entra": [
    "entraaa",
    "pasa para dentro, guapi"
  ],
  "sal": [
    "sal un momentito",
    "sal para fueraaa"
  ],
  "sube": [
    "sube arribita",
    "subeee"
  ],
  "baja": [
    "baja abajito",
    "bajaaa"
  ],
  "gira": [
    "da un girito",
    "giraaa"
  ],
  "dame": [
    "dameee",
    "pásame"
  ],
  "toma": [
    "toma, guapi",
    "toma, aquí lo tienes"
  ],
  "vamos": [
    "vamooos",
    "venga, guapi"
  ],
  "perfecto": [
    "perfectísimo",
    "ideal, literal"
  ],
  "estupendo": [
    "súper biennn",
    "estupendísimo"
  ],
  "increíble": [
    "increíbleee",
    "de locos, literal"
  ],
  "impresionante": [
    "impresionanteee",
    "en plan, wow"
  ],
  "me gusta": [
    "me gustaaa",
    "ay, qué mono, me gusta"
  ],
  "me encanta": [
    "me encantaaa",
    "estoy obsesionadita con eso"
  ],
  "qué gracia": [
    "ay, qué graciaaa",
    "me da la risita"
  ],
  "qué raro": [
    "qué rarito, tía",
    "súper raro, literal"
  ],
  "qué miedo": [
    "ay, qué yuyu",
    "qué mieditooo"
  ],
  "qué pena": [
    "ay, qué penita",
    "qué penita, guapi"
  ],
  "qué fuerte": [
    "qué fuerteee, tía",
    "omg, qué fuerte"
  ],
  "qué lío": [
    "mi neurona se ha hecho un lacito",
    "qué lío más lioso"
  ],
  "qué desastre": [
    "esto va fatalito",
    "menudo mini desastre"
  ],
  "estoy lista": [
    "estoy listita",
    "ya estoy lista, mira qué bien"
  ],
  "estoy cansada": [
    "se me ha gastado la batería mental",
    "estoy cansadísima, tía"
  ],
  "tengo hambre": [
    "mi tripita pide picoteo",
    "me ruge la tripita"
  ],
  "tengo sueño": [
    "estoy en modo siestita",
    "se me cierran los ojitos"
  ],
  "tengo sed": [
    "me pide agüita el cuerpo",
    "necesito un traguito"
  ],
  "estoy contenta": [
    "estoy súper contentita",
    "me hace ilusiónnn"
  ],
  "estoy nerviosa": [
    "tengo maripositas de nervios",
    "estoy nerviosita"
  ],
  "estoy confundida": [
    "mi neurona se ha liado",
    "tengo la cabecita hecha un lío"
  ],
  "me he liado": [
    "se me ha hecho un nudito en la neurona",
    "me he liado, literal"
  ],
  "me equivoqué": [
    "hice un mini ups",
    "mi neurona se fue por otro lado"
  ],
  "me salió bien": [
    "me salió biennn, mira tú",
    "lo hice bien con mi neurona y todo"
  ],
  "me salió mal": [
    "me salió regularcito",
    "hice un mini desastre"
  ],
  "es fácil": [
    "es facilitooo",
    "eso se hace sin gastar neurona"
  ],
  "es difícil": [
    "eso ya gasta neurona",
    "es súper difícil, literal"
  ],
  "es importante": [
    "es importantísimo",
    "es, en plan, súper importante"
  ],
  "es verdad": [
    "es verdaddd",
    "literal, es verdad"
  ],
  "por cierto": [
    "ay, por cierto",
    "uy, otra cosita"
  ],
  "además": [
    "y encimaaa",
    "y aparte de eso"
  ],
  "porque": [
    "porque, en plan,",
    "porqueee"
  ],
  "entonces": [
    "entonceees",
    "o sea, entonces"
  ],
  "así que": [
    "así queee",
    "conque, en plan,"
  ],
  "por eso": [
    "por esooo",
    "eso es justo por lo que"
  ],
  "por ejemplo": [
    "en plan, por ejemplo",
    "por ponerte un mini ejemplo"
  ],
  "al parecer": [
    "por lo vistooo",
    "según parece, guapi"
  ],
  "supongo que": [
    "mi neurona apuesta a que",
    "yo diría queee"
  ],
  "puede ser": [
    "puede seeer",
    "igual sí, quién sabe"
  ],
  "a lo mejor": [
    "igual sí, en plan",
    "a lo mejorrr"
  ],
  "seguro": [
    "segurísimo",
    "segurooo"
  ],
  "exactamente": [
    "exactamenteee",
    "literal, eso mismo"
  ],
  "en serio": [
    "en seriooo",
    "literal, en serio"
  ],
  "de acuerdo": [
    "vale, trato hecho",
    "vale, de acuerditooo"
  ],
  "perdona": [
    "perdón, guapi",
    "uy, perdonaaa"
  ],
  "lo siento": [
    "ay, lo sientooo",
    "perdón, guapi"
  ],
  "gracias": [
    "graciaaas",
    "mil gracias, guapi"
  ],
  "de nada": [
    "de nadaaa",
    "nada, guapi"
  ],
  "casa": [
    "casita",
    "mi sitio de estar a gustito"
  ],
  "habitación": [
    "cuartito",
    "habitación esa"
  ],
  "cama": [
    "camita",
    "sitio de las siestitas"
  ],
  "puerta": [
    "puertita",
    "cosita que se abre y se cierra"
  ],
  "ventana": [
    "ventanita",
    "cristalito de mirar"
  ],
  "silla": [
    "sillita",
    "sitio de sentarse"
  ],
  "sofá": [
    "sofá blandito",
    "sitio de estar tiradita"
  ],
  "armario": [
    "armarito",
    "caja grande de guardar cosas"
  ],
  "cajón": [
    "cajoncito",
    "cajita que tira para fuera"
  ],
  "mochila": [
    "mochilita",
    "bolsa de colgar en la espalda"
  ],
  "cartera": [
    "carterita",
    "bolsita de los dineros"
  ],
  "dinero": [
    "dinerito",
    "mis dineros"
  ],
  "tienda": [
    "tiendita",
    "sitio de comprar cositas"
  ],
  "compras": [
    "compritas",
    "cositas de ir de tiendas"
  ],
  "regalo": [
    "regalito",
    "sorpresita"
  ],
  "ropa": [
    "ropita",
    "cositas de ponerse"
  ],
  "vestido": [
    "vestidito",
    "vestido mono"
  ],
  "camiseta": [
    "camisetita",
    "topcito"
  ],
  "chaqueta": [
    "chaquetita",
    "ropita de abrigo"
  ],
  "calcetines": [
    "calcetincitos",
    "cositas de los pies"
  ],
  "pelo": [
    "pelito",
    "melenita"
  ],
  "maquillaje": [
    "maquillajito",
    "cositas de ponerse mona"
  ],
  "espejo": [
    "espejito",
    "cristalito de mirarme"
  ],
  "coche": [
    "cochecito",
    "cacharro que hace brum"
  ],
  "autobús": [
    "bus grandote",
    "autobucito"
  ],
  "calle": [
    "callecita",
    "calle esa"
  ],
  "camino": [
    "caminito",
    "ruta de los pasitos"
  ],
  "mapa": [
    "mapita",
    "dibujito de por dónde ir"
  ],
  "esquina": [
    "esquinita",
    "rinconcito ese"
  ],
  "parque": [
    "parquecito",
    "sitio de los arbolitos"
  ],
  "luz": [
    "lucecita",
    "cosita que brilla"
  ],
  "ruido": [
    "ruidito",
    "sonidito ese"
  ],
  "voz": [
    "vocecita",
    "sonidito de hablar"
  ],
  "música": [
    "musiquita",
    "soniditos monos"
  ],
  "canción": [
    "cancioncita",
    "temita"
  ],
  "película": [
    "peli",
    "peliculita"
  ],
  "foto": [
    "fotito",
    "pic del momento"
  ],
  "vídeo": [
    "videíto",
    "clipcito"
  ],
  "juego": [
    "jueguito",
    "juego ese"
  ],
  "pantalla": [
    "pantallita",
    "rectángulo brillante"
  ],
  "botón": [
    "botoncito",
    "cosita que se pulsa"
  ],
  "ordenador": [
    "ordenadorcito",
    "cacharro de teclear"
  ],
  "cargador": [
    "cablecito de la batería",
    "cacharro de darle vidita al móvil"
  ],
  "mensaje": [
    "mensajito",
    "textito"
  ],
  "pregunta": [
    "preguntita",
    "dudita"
  ],
  "respuesta": [
    "respuestita",
    "lo que me contestas"
  ],
  "palabra": [
    "palabrita",
    "cosita que se dice"
  ],
  "palabras": [
    "palabritas",
    "cositas que se dicen"
  ],
  "historia": [
    "historieta",
    "cuentecito"
  ],
  "secreto": [
    "secretito",
    "chismecito privado"
  ],
  "chisme": [
    "chismecito",
    "cotilleíto"
  ],
  "amiga": [
    "amigui",
    "amiguita"
  ],
  "amigo": [
    "amigui",
    "amiguito"
  ],
  "gente": [
    "gentecita",
    "la peña"
  ],
  "persona": [
    "personita",
    "alguien de por ahí"
  ],
  "nombre": [
    "nombrecito",
    "cómo se llama la cosa"
  ],
  "número": [
    "numerito",
    "numerín"
  ],
  "tiempo": [
    "tiempito",
    "ratito"
  ],
  "minuto": [
    "minutito",
    "mini ratito"
  ],
  "hora": [
    "horita",
    "ratito largo"
  ],
  "día": [
    "diíta",
    "día enterito"
  ],
  "semana": [
    "semanita",
    "semana enterita"
  ],
  "desayuno": [
    "desayunito",
    "lo de comer al despertarse"
  ],
  "cena": [
    "cenita",
    "comidita de la noche"
  ],
  "café": [
    "cafecito",
    "bebidita de espabilar"
  ],
  "té": [
    "tecito",
    "agüita calentita con sabor"
  ],
  "vaso": [
    "vasito",
    "cosita de beber"
  ],
  "botella": [
    "botellita",
    "cacharro de llevar agüita"
  ],
  "cuchara": [
    "cucharita",
    "cosita de dar vueltas"
  ],
  "tenedor": [
    "tenedorcito",
    "cosita de pinchar comida"
  ],
  "plato": [
    "platito",
    "círculo para la comidita"
  ],
  "galleta": [
    "galletita",
    "mordisquito dulce"
  ],
  "chocolate": [
    "chocolatito",
    "choco"
  ],
  "dulce": [
    "dulcecito",
    "cosita dulzona"
  ],
  "mojado": [
    "mojadito",
    "súper mojado"
  ],
  "frío": [
    "fresquito",
    "fríooo"
  ],
  "calor": [
    "calorcito",
    "calorazo"
  ],
  "grande": [
    "grandote",
    "súper grande"
  ],
  "pequeño": [
    "chiquitito",
    "minúsculooo"
  ],
  "pequeña": [
    "chiquitita",
    "minúsculaaa"
  ],
  "largo": [
    "larguito",
    "súper largo"
  ],
  "corto": [
    "cortito",
    "mini"
  ],
  "nuevo": [
    "nuevecito",
    "nuevo de estrenar"
  ],
  "viejo": [
    "viejito",
    "de hace un montón"
  ],
  "limpio": [
    "limpito",
    "súper limpio"
  ],
  "sucio": [
    "suciete",
    "todo guarrete"
  ],
  "vacío": [
    "vaciiito",
    "con cero cosas"
  ],
  "lleno": [
    "llenito",
    "a tope de cosas"
  ],
  "fuerte": [
    "súper fuerte",
    "fuertísimo"
  ],
  "suave": [
    "suavecito",
    "súper blandito"
  ],
  "raro": [
    "rarito",
    "súper raro"
  ],
  "gracioso": [
    "graciosillo",
    "de dar risita"
  ],
  "aburrido": [
    "aburridísimo",
    "en plan, qué sueñito"
  ],
  "divertido": [
    "súper divertido",
    "de pasarlo biennn"
  ],
  "feo": [
    "feíto",
    "poquito mono"
  ],
  "precioso": [
    "preciosísimo",
    "súper precioso"
  ],
  "hechicera": [
    "chica de los hechicitos",
    "bruji de los brillitos"
  ],
  "mago": [
    "chico de los hechicitos",
    "mago de los brillitos"
  ],
  "pergamino": [
    "papel enrolladito",
    "papel mágico de palabritas"
  ],
  "conjuro": [
    "hechicito dicho en voz alta",
    "palabritas mágicas"
  ],
  "caldero": [
    "olla mágica",
    "cacharro de mezclar pociones"
  ],
  "cristal": [
    "cristalito",
    "piedrita brillante"
  ],
  "amuleto": [
    "colgantito mágico",
    "cosita de la suerte"
  ],
  "mazmorra": [
    "sótano de dar yuyu",
    "cuarto oscuro chungo"
  ],
  "castillo": [
    "castillito",
    "casa gigante con torres"
  ],
  "tesoro": [
    "tesorito",
    "cositas brillantes"
  ],
  "misión": [
    "misioncita",
    "cosita que me toca hacer"
  ],
  "enemigo": [
    "malote",
    "tipo chungo"
  ],
  "monstruo": [
    "monstruito",
    "bicho de dar yuyu"
  ],
  "dragón": [
    "dragoncito",
    "lagarto que hace fuego"
  ],
  "fantasma": [
    "fantasmita",
    "cosita de hacer buuu"
  ],
  "espada": [
    "espadita",
    "palo brillante que corta"
  ],
  "escudo": [
    "escudito",
    "tapa para que no te den"
  ]
});
  const normalize = value => value.toLocaleLowerCase("es").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
  const table = new Map(Object.entries(variants).map(([key, choices]) => [normalize(key), choices]));
  const accentClasses = { a: "[aá]", e: "[eé]", i: "[ií]", o: "[oó]", u: "[uúü]", n: "[nñ]", " ": "[ \\t]+" };
  const rules = [...table.keys()].sort((a, b) => b.length - a.length)
    .map(key => [...key].map(ch => accentClasses[ch] || ch).join(""));
  const pattern = new RegExp("(?<![\\p{L}\\p{N}_])(?:" + rules.join("|") + ")(?![\\p{L}\\p{N}_])", "giu");
  const protectedText = /^(?:\s*(?:[\/!*>]|\(\(|\[\[|ooc\b))|(?:https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}|[@#][\w-]|\x60)|\b(?:no|para ya|para un momento|para un segundo|párate|detente|pausa|basta|déjame|suéltame|no me toques|no quiero|sin consentimiento|palabra de seguridad|luz roja|luz amarilla|emergencia)\b/iu;
  const idioms = /\b(?:no tengo ni idea|no lo encuentro|no hay manera|no me acuerdo|no sé dónde)\b/giu;
  const previous = new Map();
  function pick(key, choices) {
    const next = choices.filter(value => value !== previous.get(key));
    const selected = (next.length ? next : choices)[Math.floor(Math.random() * (next.length || choices.length))];
    previous.set(key, selected);
    return selected;
  }
  function transform(line) {
    if (protectedText.test(line.replace(idioms, "")) || /^\s*(?:sí|si|vale|ok|de acuerdo|sal|déjalo|fuera|para|espera|espera un momento)[.!?]*\s*$/iu.test(line)) return line;
    let changes = 0;
    const output = line.replace(/"[^"\n]*"|«[^»\n]*»|“[^”\n]*”|[^"«“]+|./gu, part => {
      if (/^["«“]/u.test(part)) return part;
      return part.replace(pattern, match => {
        changes++;
        const key = normalize(match);
        const replacement = pick(key, table.get(key));
        return /^\p{Lu}/u.test(match) ? replacement.replace(/^\p{L}/u, c => c.toLocaleUpperCase("es")) : replacement;
      });
    });
    if (changes || !/\p{L}/u.test(line) || /^["«“]/u.test(line.trim())) return output;
    return pick("inicio", ["En plan, ", "Ay, vale, ", "O sea, "]) + output.replace(/^\p{Lu}/u, c => c.toLocaleLowerCase("es"));
  }
  mc.loadCustomSpeech();
  mc.removeSpeechRule(id);
  mc.addMultipleRules([{ regex: /.+/g, function: transform, id }]);
})();
