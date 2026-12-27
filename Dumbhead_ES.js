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
  const normalize = value => value.toLocaleLowerCase("es").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
  const table = new Map(Object.entries(variants).map(([key, choices]) => [normalize(key), choices]));
  const accentClasses = { a: "[aá]", e: "[eé]", i: "[ií]", o: "[oó]", u: "[uúü]", n: "[nñ]", " ": "[ \\t]+" };
  const rules = [...table.keys()].sort((a, b) => b.length - a.length)
    .map(key => [...key].map(ch => accentClasses[ch] || ch).join(""));
  const pattern = new RegExp("(?<![\\p{L}\\p{N}_])(?:" + rules.join("|") + ")(?![\\p{L}\\p{N}_])", "giu");
  const protectedText = /^(?:\s*(?:[\/!*>]|\(\(|\[\[|ooc\b))|(?:https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}|[@#][\w-]|\x60)|\b(?:no|para ya|párate|detente|pausa|basta|déjame|suéltame|no me toques|no quiero|sin consentimiento|palabra de seguridad|luz roja|luz amarilla|emergencia)\b/iu;
  const idioms = /\b(?:no tengo ni idea|no lo encuentro|no hay manera)\b/giu;
  const previous = new Map();
  function pick(key, choices) {
    const next = choices.filter(value => value !== previous.get(key));
    const selected = (next.length ? next : choices)[Math.floor(Math.random() * (next.length || choices.length))];
    previous.set(key, selected);
    return selected;
  }
  function transform(line) {
    if (protectedText.test(line.replace(idioms, "")) || /^\s*(?:sí|si|vale|ok|de acuerdo)[.!?]*\s*$/iu.test(line)) return line;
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
