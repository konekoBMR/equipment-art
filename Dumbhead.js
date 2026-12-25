(() => {
  const mc = MESSAGECAST;
  const id = -8072102;
  const words = {
    "i don't understand": ["my brain just went poof", "my brain is buffering"],
    "i don't know": ["no clue bestie", "my brain says nope"],
    "i have no idea": ["my brain is giving blank", "zero thoughts up here"],
    "i forgot": ["it fell outta my head", "my brain deleted it"],
    "i think": ["my one brain cell says", "i'm prettty sure"],
    "i mean": ["what i was trying to say is", "i meannn"],
    "what do you mean": ["what does that even mean bestie", "say it in little words"],
    "can you explain": ["can you say it in tiny words", "can you dumb down"],
    "in my opinion": ["according to my one brain cell", "if you ask lil me"],
    "of course": ["duhhh", "obvi"],
    "i'm serious": ["i'm being for realies", "i'm sooo for real right now"],
    "let me think": ["gimme a brain second", "hold on, brain loading"],
    "i can't decide": ["my brain can't pick a cute one", "picking is too hard"],
    understand: ["get it", "kinda get"],
    remember: ["keep in my brain", "brain-save"],
    explain: ["say in tiny words", "make it easy-peasy"],
    information: ["brain stuff", "all those details"],
    situation: ["this whole thingy", "whatever is happening"],
    complicated: ["way too brainy", "twisty for my brain"],
    difficult: ["super hard", "way too brainy"],
    confusing: ["all swirly in my head", "making my brain go huh"],
    important: ["super-duper serious", "extra major"],
    decision: ["pickie thing", "big brain pick"],
    strategy: ["brain plan", "fancy plan thingy"],
    plan: ["plan thingy", "little plan-plan"],
    problem: ["oopsie situation", "big uh-oh"],
    mistake: ["oopsie", "brain fart"],
    probably: ["prolly", "maybe-probs"],
    definitely: ["totes", "for realies"],
    obviously: ["obvi", "duhhh"],
    really: ["reeeally", "for real-real"],
    very: ["sooo", "super-duper"],
    because: ["cuz", "cuzzz"],
    therefore: ["sooo", "so then"],
    however: ["buttt", "okay but"],
    actually: ["actuallly", "for real though"],
    seriously: ["seriouslyyy", "for realies"],
    perhaps: ["mayyybe", "maybe-probs"],
    nothing: ["not a thingy", "literally zero"],
    something: ["some lil thingy", "a whatchamacallit"],
    everything: ["all the stuffies", "like, all of it"],
    whatever: ["whatevs", "whateverrr"],
    yes: ["yesss", "yuppies"],
    no: ["nooo", "nope-a-roo"],
    okay: ["okie", "okie-dokie"],
    please: ["pwease", "pretty please"],
    sorry: ["oopsie, sorries", "sorrry"],
    thanks: ["thankies", "thaaanks"],
    good: ["cute", "super cute"],
    bad: ["not cute", "icky"],
    big: ["biiig", "huge-ish"],
    just: ["juuust", "onlyyy"],
    little: ["lil", "teeny"],
    going: ["goin'", "gonna be"],
    trying: ["tryin'", "doing my lil best"],
    know: ["knowww", "kinda know"],
    think: ["brain-think", "guess"],
    want: ["wannaaa", "kinda want"],
    like: ["liiike", "kinda like"],
    wait: ["hang onnn", "one lil sec"],
  };
  const hard = {
    intelligent: ["intelli... intel... okay, really smart", "brainy as heck"],
    intelligence: ["intelli... brain power", "smartypants energy"],
    sophisticated: ["sophis... sophisti... fancy-schmancy", "super fancy"],
    mathematics: ["mathe... mathematicky... number stuff", "scary number math"],
    psychology: ["psych... psycholology... mind stuff", "brain science"],
    philosophy: ["philo... filosoffy... thinky stuff", "super deep thoughts"],
    complicated: ["compli... complicky... too hard", "all twisty in my head"],
    responsibility: ["responsi... responsibibbity... grown-up stuff", "big grown-up jobs"],
    concentration: ["concen... concentra... brain focus", "paying attention and stuff"],
    communication: ["communi... commucation... talking", "chitty-chat"],
    comprehension: ["compre... brain getting stuff", "getting the point and stuff"],
    pronunciation: ["pronun... pronuncy... word sounds", "saying stuff right"],
    vocabulary: ["voca... vocabulal... words", "a whole bunch of words"],
    information: ["infor... informashun... brain stuff", "all those details"],
    instructions: ["instru... instruckies... what to do", "the little steps"],
    necessary: ["nece... necesserary... gotta have it", "super needed"],
    unfortunately: ["unfor... unforchu... bad news", "sadly-wadly"],
    approximately: ["approxi... appros... more or less", "around-ish"],
    hypothetically: ["hypo... hypotheticky... what if", "in pretend land"],
    extraordinary: ["extra... extraord... wowie", "extra-extra special"],
    technology: ["techno... technolol... gizmos", "fancy gadget stuff"],
    consequences: ["conse... consequin... the uh-ohs after", "what happens after"],
    independent: ["inde... independy... all by myself", "doing it solo"],
    professional: ["profess... professy... a pro", "a fancy expert"],
    experiment: ["experi... experiminty... a test", "a science thingy"],
    scientific: ["scien... scientiffy... sciencey", "for smart science people"],
    relationship: ["relat... relashy... couple stuff", "being together and stuff"],
    imagination: ["imagi... imaginashy... daydreams", "pretend stuff"],
    educational: ["educa... educash... school stuff", "learny stuff"],
    economics: ["econo... economicky... money math", "money stuff for grown-ups"],
    opportunity: ["oppor... opportun... a chance", "a cute little chance"],
    organization: ["organi... organizashy... a group", "a club thing"],
    alternative: ["alter... alterny... another one", "the other choice"],
    explanation: ["expla... explana... telling me why", "the why thingy"],
    understand: ["under... understan... get it", "kinda get"],
    impossible: ["impo... impossibibble... way too hard", "like, cannot happen"],
    embarrassing: ["embar... embarr... oopsie", "mega awkward"],
    interesting: ["inter... intresty... kinda cool", "ooh, tell me more"],
  };
  Object.assign(words, {
    "i forgot the": ["the thingy i forgot is the", "i totally brain-dropped the"],
    "i believe": ["i kinda think", "my one brain cell reckons"],
    "i want to": ["i wanna", "i sooo wanna"],
    "i need to": ["i gotta", "i guess i gotta"],
    "i have to": ["i hafta", "i totally gotta"],
    "i am going to": ["i'm gonna", "i'm sooo gonna"],
    "i'm going to": ["i'm gonna", "i'm sooo gonna"],
    "kind of": ["kinda", "sorta"],
    "sort of": ["sorta", "kinda"],
    "thank you": ["thankies", "awww thanks"],
    "give me": ["gimme", "gimme gimme"],
    "let me": ["lemme", "gimme a sec to"],
    favorite: ["fave", "absolute fave"],
    friend: ["bestie", "girlie"],
    answer: ["answer thingy", "the brain answer"],
    question: ["questiony thing", "little question"],
    confused: ["confuzzled", "a lil lost"],
    amazing: ["amazeballs", "amaziiing"],
    perfect: ["perf", "perfeeect"],
    anything: ["any thingy", "any of that stuff"],
  });
  Object.assign(words, {
    bag: ["stuff purse", "little baggie"],
    money: ["shopping pennies", "sparkle cash"],
    food: ["tummy stuff", "snackies"],
    water: ["sippy water", "sip-sip juice"],
    drink: ["sippy", "little drinkie"],
    work: ["grown-up stuff", "workies"],
    job: ["grown-up jobbie", "work thingy"],
    room: ["little roomie", "indoor spot"],
    house: ["home box", "housey"],
    phone: ["glowy phone thing", "little beep box"],
    book: ["word brick", "word sandwich"],
    shoes: ["foot outfits", "shoe-shoes"],
    clothes: ["outfit stuff", "body decorations"],
    keys: ["door thingies", "jingly keys"],
    bed: ["nap throne", "sleepy spot"],
    sleep: ["go night-night", "do sleepy time"],
    tired: ["all out of sparkle", "super snoozy"],
    hungry: ["snack-needy", "tummy grumbly"],
    thirsty: ["sip-needy", "all out of sippies"],
    happy: ["all giggly", "sparkly inside"],
    sad: ["all pouty", "a lil gloomy"],
    angry: ["all grumpy-pouty", "sooo mad"],
    scared: ["kinda eeky", "doing tiny panics"],
    easy: ["baby easy", "easy-peasy"],
    hard: ["too brainy", "big brain hard"],
    small: ["teeny-tiny", "purse-sized"],
    fast: ["zoomy", "super speedy"],
    slow: ["snail-speed", "slooow"],
    hot: ["toasty", "super warmies"],
    cold: ["brrr-cold", "all chilly"],
    cute: ["adorbs", "super-duper cute"],
    pretty: ["prettypretty", "sooo pretty"],
    buy: ["shop for", "do a lil buy-buy for"],
    eat: ["nom on", "do a lil munch on"],
    walk: ["do a lil walkie", "toddle"],
    run: ["zoom", "go all zoom-zoom"],
    talk: ["do a lil chitchat", "go chatty-chat"],
    help: ["gimme a tiny hand", "do a little helping"],
    look: ["take a lil peek", "lookie-look"],
    hear: ["hear with my lil ears", "hear-hear"],
    see: ["see with my eyeballs", "peek at"],
    tell: ["spill", "say-say"],
    guess: ["brain-guess", "take a lil guess"],
    later: ["laterz", "after a bitty bit"],
    now: ["right nowies", "like, right now"],
    today: ["todayyy", "this very dayie"],
    tomorrow: ["tomorrowies", "next-day me time"],
    "i am tired": ["my sparkle battery is empty", "i'm running on one sleepy brain cell"],
    "i'm tired": ["my sparkle battery is empty", "i'm basically a sleepy cupcake"],
    "i'm hungry": ["my tummy wants snackies", "my stomach is throwing a lil tantrum"],
    "i need help": ["i need a lil helping hand", "can somebody borrow me a brain cell"],
    "i lost my keys": ["my jingly door thingies went missing", "the door thingies have vanished again"],
    "i forgot my bag": ["i left my stuff purse behind", "my baggie and my brain stayed home"],
  });
  const corrections = {
    "we need a better strategy": ["we need a better strate— okay, a better plan. with arrows", "we need a smarter plan thingy. maybe with a drawing"],
    "highly improbable": ["highly improba— probably not gonna happen", "like, suuuper unlikely. i said it fancy first"],
    "i calculated the risk": ["i calcu-lated the risk. i did the numbers", "i did the scary math to see how risky it is"],
    "let me clarify": ["lemme clari-fy— i mean, say it in tiny words", "lemme say it again but without the brain gymnastics"],
    "i reconsidered": ["i reconsi— okay, i changed my mind", "i thought about it twice and changed my mind"],
    "that's contradictory": ["that's contra-dic— those two things don't match", "those two things are fighting each other in my brain"],
    strategy: ["strate— a plan with arrows", "the fancy plan thingy"],
    calculate: ["calcu-late— do the numbers", "do the scary math"],
    clarify: ["clari-fy— say it in tiny words", "make it less brain-melty"],
    prioritize: ["priori-tize— pick the first thing", "do the big-deal thing first"],
    summarize: ["summa-rize— give the tiny version", "do the short-short version"],
    hypothetically: ["hypo-theti— okay, pretend for a sec", "in pretend land"],
    approximately: ["approxi— okay, around-ish", "somewhere around that number"],
  };
  const recent = new Map();
  const pick = (options, key) => {
    const choices = options.length > 1 ? options.filter(value => value !== recent.get(key)) : options;
    const value = choices[Math.floor(Math.random() * choices.length)];
    recent.set(key, value);
    return value;
  };
  const conversational = {
    "can you help me": ["can ya gimme a hand bestie", "could you help lil old me"],
    "what are you doing": ["whatcha up tooo", "what are ya doin' over there"],
    "where are we going": ["where are we even headed", "ooh, where we goin'"],
    "what should we do": ["okayyy, what's the move", "what do we dooo now"],
    "i'll be right back": ["brb, gimme a sec", "i'll be back in a lil bit"],
    "i'll see you later": ["see ya laterrr", "catch you later, bestie"],
    "i'm looking for": ["i'm tryna find", "i'm hunting for"],
    "i need a minute": ["gimme a tiny sec", "i need one lil minute"],
    "i found it": ["ooh, found it", "omg there it is"],
    "i love it": ["okayyy i'm obsessed", "i absolutely looove it"],
    "look at this": ["omg look at this", "lookie over here"],
    "that's a good idea": ["wait, that's actually genius", "okayyy, cute idea"],
    "it's up to you": ["you pick, bestie", "you get to choose"],
    "do you want to": ["do ya wanna", "wanna"],
    "are you going to": ["are ya gonna", "you gonna"],
    "going to": ["gonna", "so gonna"],
    "want to": ["wanna", "kinda wanna"],
    "have to": ["hafta", "gotta"],
    "let's go": ["let's gooo", "c'mon, we're going"],
    "right now": ["right nowww", "like, right this second"],
    "a little bit": ["a teeny bit", "a lil bit"],
    "all right": ["alrighty", "okie dokie"],
    definitely: ["totally", "for suuuure"],
    important: ["a big deal", "super important"],
    "i need help": ["i need a lil help", "can someone help me out real quick"],
  };
  const everyday = {
  "hello": [
    "hiii"
  ],
  "hey": [
    "heyyy bestie",
    "oh hiii"
  ],
  "bye": [
    "byeee"
  ],
  "you": [
    "ya",
    "youuu"
  ],
  "your": [
    "yer"
  ],
  "my": [
    "myyy"
  ],
  "this": [
    "thiiis"
  ],
  "that": [
    "thaaat"
  ],
  "there": [
    "thereee"
  ],
  "here": [
    "hereee"
  ],
  "they": [
    "theyyy"
  ],
  "them": [
    "'em"
  ],
  "those": [
    "thooose"
  ],
  "these": [
    "theeese"
  ],
  "soon": [
    "soonish"
  ],
  "again": [
    "againnn"
  ],
  "already": [
    "alreadyyy"
  ],
  "still": [
    "stillll"
  ],
  "always": [
    "like always"
  ],
  "even": [
    "eeeven"
  ],
  "maybe": [
    "maybeee"
  ],
  "almost": [
    "almosttt"
  ],
  "too": [
    "toooo"
  ],
  "much": [
    "muchhh"
  ],
  "more": [
    "moreee"
  ],
  "enough": [
    "enoughhh"
  ],
  "better": [
    "way better"
  ],
  "great": [
    "amaaazing"
  ],
  "fine": [
    "fiiine"
  ],
  "nice": [
    "so niceee",
    "super cute"
  ],
  "fun": [
    "fun-fun"
  ],
  "cool": [
    "coool"
  ],
  "weird": [
    "super weird"
  ],
  "new": [
    "brand-newww"
  ],
  "old": [
    "old-old"
  ],
  "late": [
    "lateee"
  ],
  "early": [
    "earlyyy"
  ],
  "ready": [
    "all readyyy"
  ],
  "busy": [
    "busy-busy"
  ],
  "free": [
    "freeee"
  ],
  "clean": [
    "all clean"
  ],
  "dirty": [
    "all yucky"
  ],
  "soft": [
    "sooo soft"
  ],
  "loud": [
    "loud-loud"
  ],
  "quiet": [
    "super quiet"
  ],
  "warm": [
    "toasty"
  ],
  "shirt": [
    "lil top"
  ],
  "pants": [
    "leg outfits"
  ],
  "dress": [
    "dressie"
  ],
  "hair": [
    "head fluff"
  ],
  "makeup": [
    "face sparkles"
  ],
  "mirror": [
    "lookie glass"
  ],
  "car": [
    "little vroom box"
  ],
  "bus": [
    "big ride"
  ],
  "door": [
    "doorie"
  ],
  "window": [
    "glass thingy"
  ],
  "table": [
    "table thingy",
    "flat-top thing"
  ],
  "chair": [
    "sit spot"
  ],
  "cup": [
    "sippy cup"
  ],
  "shop": [
    "shop-shop"
  ],
  "store": [
    "shopping spot"
  ],
  "snack": [
    "snackie"
  ],
  "dinner": [
    "dindin"
  ],
  "lunch": [
    "lunchies"
  ],
  "breakfast": [
    "brekkie"
  ],
  "head": [
    "noggin"
  ],
  "face": [
    "facey"
  ],
  "hands": [
    "handies"
  ],
  "feet": [
    "feetsies"
  ],
  "brain": [
    "lil brain cell"
  ],
  "idea": [
    "thought bubble"
  ],
  "question": [
    "asky thing"
  ],
  "answer": [
    "brain answer"
  ],
  "game": [
    "lil game"
  ],
  "movie": [
    "movieee"
  ],
  "song": [
    "songie"
  ],
  "music": [
    "tunes"
  ],
  "party": [
    "partyyy"
  ],
  "picture": [
    "piccy"
  ],
  "photo": [
    "lil pic"
  ],
  "check": [
    "look over"
  ],
  "find": [
    "go finddd"
  ],
  "bring": [
    "grab and bring"
  ],
  "take": [
    "takeee"
  ],
  "leave": [
    "head out"
  ],
  "start": [
    "get goin'"
  ],
  "finish": [
    "finish uppp"
  ],
  "open": [
    "pop open"
  ],
  "close": [
    "close uppp"
  ],
  "pick": [
    "pick out"
  ],
  "send": [
    "send overrr"
  ],
  "read": [
    "read through"
  ],
  "write": [
    "write downnn"
  ],
  "say": [
    "sayyy"
  ],
  "back": [
    "backkk"
  ],
  "done": [
    "all doneee"
  ],
  "forgot": [
    "totally forgot"
  ],
  "found": [
    "founddd",
    "totally found"
  ],
  "need": [
    "needdd"
  ],
  "want": [
    "wanttt"
  ],
  "love": [
    "looove"
  ],
  "thanks": [
    "thankies"
  ],
  "phone": [
    "little beep box",
    "glowy phone thing"
  ],
  "bag": [
    "stuff purse",
    "little baggie"
  ],
  "good": [
    "super cute",
    "really good"
  ]
};
  const amplified = {
  "i am": [
    "I'm like",
    "I'm sooo"
  ],
  "we are": [
    "we're like",
    "we're sooo"
  ],
  "would you": [
    "would ya",
    "could ya maybe"
  ],
  "could you": [
    "could ya",
    "can ya maybe"
  ],
  "do you have": [
    "d'ya have",
    "you got"
  ],
  "are you sure": [
    "are ya suuure",
    "like, for real"
  ],
  "i'll get": [
    "i'll go get",
    "i'm gonna grab"
  ],
  "i got it": [
    "i got ittt",
    "my lil brain got it"
  ],
  "i'm ready": [
    "i'm all readyyy",
    "look at me, all ready"
  ],
  "i'm on my way": [
    "i'm comin' overrr",
    "on my wayyy"
  ],
  "i have a question": [
    "i have a lil questiony thing",
    "can i ask a thingy"
  ],
  "what is that": [
    "what's thaaat",
    "what's that lil thingy"
  ],
  "how does it work": [
    "how does the thingy work",
    "how do ya make it do stuff"
  ],
  "let me see": [
    "lemme lookie",
    "gimme a lil peek"
  ],
  "give it to me": [
    "gimme gimme",
    "hand it overrr"
  ],
  "we can": [
    "we can totally",
    "we can sooo"
  ],
  "on the table": [
    "on the flat table thingy",
    "on the tableee"
  ],
  "at home": [
    "at my lil place",
    "at homeee"
  ],
  "somewhere": [
    "somewhere-ish",
    "some placey"
  ],
  "outside": [
    "outdoorsies",
    "out thereee"
  ],
  "inside": [
    "indoorsies",
    "in thereee"
  ],
  "together": [
    "all together-y",
    "with each other and stuff"
  ],
  "alone": [
    "all by myself",
    "solo-solo"
  ],
  "everyone": [
    "everybodyyy",
    "all the peeps"
  ],
  "someone": [
    "somebodyyy",
    "some person"
  ],
  "people": [
    "peeps",
    "people and stuff"
  ],
  "person": [
    "lil human",
    "person thingy"
  ],
  "name": [
    "namie",
    "name thingy"
  ],
  "number": [
    "number thingy",
    "digit thing"
  ],
  "time": [
    "timey-time",
    "clock stuff"
  ],
  "minute": [
    "lil minnie",
    "minutey"
  ],
  "hours": [
    "clock hours",
    "hoursss"
  ],
  "week": [
    "whole weekie",
    "weekkk"
  ],
  "morning": [
    "mornin'",
    "sleepy morning time"
  ],
  "night": [
    "nighty time",
    "nighttt"
  ],
  "school": [
    "learny place",
    "schoolie"
  ],
  "office": [
    "worky room",
    "office thingy"
  ],
  "park": [
    "outside hangout",
    "parkie"
  ],
  "street": [
    "road thingy",
    "streetie"
  ],
  "road": [
    "car path",
    "roadie"
  ],
  "bathroom": [
    "potty room",
    "bathroomie"
  ],
  "kitchen": [
    "snacky room",
    "food room"
  ],
  "floor": [
    "walky surface",
    "floorie"
  ],
  "wall": [
    "standy wall thing",
    "wallie"
  ],
  "light": [
    "glowy thing",
    "lightie"
  ],
  "sound": [
    "noisey thing",
    "soundie"
  ],
  "noise": [
    "noisy stuff",
    "noiseee"
  ],
  "voice": [
    "talky voice",
    "voicey"
  ],
  "text": [
    "textie",
    "phone words"
  ],
  "message": [
    "message thingy",
    "lil textie"
  ],
  "word": [
    "wordie",
    "tiny word thing"
  ],
  "words": [
    "wordies",
    "talky bits"
  ],
  "story": [
    "storytime thing",
    "storyyy"
  ],
  "secret": [
    "shushy gossip",
    "lil secret"
  ],
  "gift": [
    "prezzie",
    "giftie"
  ],
  "cake": [
    "cakie",
    "cake-cake"
  ],
  "coffee": [
    "coffie",
    "wake-up sippy"
  ],
  "tea": [
    "tea-tea",
    "warm sippy"
  ],
  "bottle": [
    "sippy bottle",
    "bottle thingy"
  ],
  "plate": [
    "food circle",
    "platey"
  ],
  "fork": [
    "stabby food thing",
    "forkie"
  ],
  "spoon": [
    "scoop thingy",
    "spoonie"
  ],
  "coat": [
    "wearable blankie",
    "coat thingy"
  ],
  "hat": [
    "head outfit",
    "hatty"
  ],
  "glasses": [
    "lookie glasses",
    "face windows"
  ],
  "watch": [
    "wrist clockie",
    "watchie"
  ],
  "clock": [
    "time box",
    "clockie"
  ],
  "ring": [
    "finger bling",
    "ringie"
  ],
  "wallet": [
    "money pouch",
    "cash pocket thing"
  ],
  "ticket": [
    "little pass thingy",
    "ticketie"
  ],
  "paper": [
    "flat word stuff",
    "paperie"
  ],
  "pen": [
    "writey stick",
    "ink thingy"
  ],
  "box": [
    "boxie",
    "little square thing"
  ],
  "list": [
    "listie",
    "stuff on paper"
  ],
  "stuff": [
    "stuffies",
    "all the thingies"
  ],
  "things": [
    "thingies",
    "bits and bobs"
  ],
  "thing": [
    "thingy",
    "doohickey"
  ],
  "stuffed": [
    "all full up",
    "totally stuffed"
  ],
  "full": [
    "all fullll",
    "full-full"
  ],
  "empty": [
    "all emptyyy",
    "empty-empty"
  ],
  "strong": [
    "super stronggg",
    "strongie"
  ],
  "weak": [
    "all wimpy",
    "weakie"
  ],
  "smart": [
    "brainy-brainy",
    "smartypants"
  ],
  "silly": [
    "silly-willy",
    "sillyyy"
  ],
  "wrong": [
    "all mixed up",
    "wrongie"
  ],
  "right": [
    "rightie",
    "right-right"
  ],
  "same": [
    "same-same",
    "matchy"
  ],
  "different": [
    "different-y",
    "not matchy"
  ],
  "fridge": [
    "snack locker",
    "cold snack box"
  ],
  "computer": [
    "clicky screen thing",
    "computer thingy"
  ],
  "screen": [
    "glowy rectangle",
    "lookie screen"
  ],
  "button": [
    "pushy thing",
    "buttonie"
  ],
  "click": [
    "clickie",
    "give it a lil click"
  ],
  "press": [
    "pushie",
    "give it a lil push"
  ],
  "turn": [
    "turnie",
    "give it a lil turn"
  ],
  "move": [
    "scooch",
    "go moveee"
  ],
  "stay": [
    "stayyy",
    "hang right here"
  ],
  "come": [
    "come on overrr",
    "come-eere"
  ],
  "go": [
    "gooo",
    "head over"
  ],
  "get": [
    "gettt",
    "grab"
  ],
  "put": [
    "puttt",
    "plop"
  ],
  "keep": [
    "keepie",
    "hang onto"
  ],
  "look at": [
    "lookie at",
    "take a lil peek at"
  ],
  "listen": [
    "listen up bestie",
    "use yer ears"
  ],
  "speak": [
    "talkie",
    "use yer words"
  ],
  "wait here": [
    "hang hereee",
    "stay right hereee"
  ],
  "sit down": [
    "take a lil seat",
    "sit-sit"
  ],
  "stand up": [
    "up ya go",
    "standie up"
  ],
  "turn on": [
    "switch onnn",
    "switch on"
  ],
  "turn off": [
    "switch offie",
    "switch off"
  ],
  "woke up": [
    "got all awakey",
    "woke uppp"
  ],
  "wake up": [
    "get awakey",
    "wakey wakey"
  ],
  "going home": [
    "goin' homeee",
    "headin' to my lil place"
  ],
  "all done": [
    "done-done",
    "all doneee"
  ],
  "see you soon": [
    "see ya soooon",
    "catch ya in a bit"
  ],
  "thank you so much": [
    "thankies sooo much",
    "omg thank youuu"
  ],
  "that's so funny": [
    "omg that's funnyyy",
    "that made me giggly"
  ],
  "really good": [
    "sooo good",
    "like actually amazing"
  ]
};
  const valley = {
  "i'm trying to find": [
    "i'm like, looking everywhere for",
    "i'm doing a lil hunt for"
  ],
  "i forgot where i put": [
    "i totally blanked on where i put",
    "my brain dropped the location of"
  ],
  "have you seen": [
    "have ya seen",
    "okay, where did ya last see"
  ],
  "where did i put": [
    "where did my lil brain put",
    "okay, where did i leave"
  ],
  "i was thinking": [
    "i was doing a lil thinky-think",
    "so my brain was like"
  ],
  "i was confused": [
    "my brain went kinda sparkly-static",
    "i was sooo confuzzled"
  ],
  "i thought it was": [
    "i fully thought it was",
    "my brain was sooo sure it was"
  ],
  "i just realized": [
    "it just clicked in my lil brain",
    "omg i just figured out"
  ],
  "i changed my mind": [
    "my brain did a lil U-turn",
    "okayyy, i changed my mind"
  ],
  "what happened": [
    "wait, what even happened",
    "what just went down"
  ],
  "what does that mean": [
    "what's that supposed to mean bestie",
    "can ya put that in tiny words"
  ],
  "i'll figure it out": [
    "i'll get there eventuallyyy",
    "my brain's gonna figure it out"
  ],
  "i can do that": [
    "i can totally do that",
    "i can do thaaat"
  ],
  "i'm almost ready": [
    "i'm basically readyyy",
    "i'm like two seconds from ready"
  ],
  "i need to get ready": [
    "i gotta get all cute and ready",
    "i gotta do my lil getting-ready thing"
  ],
  "i need to buy": [
    "i gotta go shopping for",
    "i need to grab"
  ],
  "how much is it": [
    "how much sparkle cash is it",
    "what's it cost though"
  ],
  "i'll pay for it": [
    "i got it, i'll payyy",
    "i'll cover it bestie"
  ],
  "that's too much": [
    "that's like, way too muchhh",
    "that's a whole lot bestie"
  ],
  "that's really easy": [
    "that's literally easy-peasy",
    "omg, that's like baby easy"
  ],
  "that's really hard": [
    "that's sooo much brain work",
    "that's super mega tricky"
  ],
  "this is confusing": [
    "my brain is buffering over this",
    "this is giving me brain spaghetti"
  ],
  "this is a mess": [
    "this is a full-on glitter spill",
    "this whole thing is sooo messy"
  ],
  "everything is fine": [
    "we're all good and sparkly",
    "everything's fiiine"
  ],
  "i'm having fun": [
    "i'm having sooo much fun",
    "this is like, super fun for me"
  ],
  "you look great": [
    "you look totally fab",
    "omg you look sooo good"
  ],
  "i like your outfit": [
    "your outfit is sooo cute",
    "i looove what you're wearing"
  ],
  "look over there": [
    "lookie over thereee",
    "ooh, look that way"
  ],
  "look at me": [
    "look over at lil me",
    "eyes on meee"
  ],
  "come with me": [
    "c'mon, come with meee",
    "wanna come along with me"
  ],
  "give me a second": [
    "gimme a lil sec",
    "gimme one brain second"
  ],
  "see you tomorrow": [
    "see ya tomorrowww",
    "catch ya tomorrow bestie"
  ],
  "put it back": [
    "put it right backkk",
    "plop it back where it goes"
  ],
  "pick it up": [
    "grab it uppp",
    "scoop it up real quick"
  ],
  "take it easy": [
    "take it easyyy",
    "keep it chill bestie"
  ],
  "hurry up": [
    "go a lil fasterrr",
    "c'mon, faster bestie"
  ],
  "really tired": [
    "sooo ready for a nap",
    "totally out of sparkle"
  ],
  "very small": [
    "like, teeny-tiny",
    "super teeny"
  ],
  "very big": [
    "like, biiig big",
    "mega huge"
  ],
  "so cute": [
    "sooo adorbs",
    "literally so cute"
  ],
  "very nice": [
    "sooo lovely",
    "actually super cute"
  ],
  "forgotten": [
    "brain-dropped",
    "totally forgotten"
  ],
  "thinking": [
    "doing a lil thinky-think",
    "brain-ing"
  ],
  "confusion": [
    "brain spaghetti",
    "sparkly static"
  ],
  "schedule": [
    "timey list",
    "clock plan"
  ],
  "appointment": [
    "calendar thingy",
    "little scheduled thing"
  ],
  "meeting": [
    "group chitchat",
    "the meet-up thingy"
  ],
  "location": [
    "the where-thing",
    "the spot"
  ],
  "direction": [
    "the way to go",
    "the pointy-arrow way"
  ],
  "directions": [
    "the little go-this-way steps",
    "the arrow stuff"
  ],
  "problem": [
    "big uh-oh",
    "oopsie situation"
  ],
  "problems": [
    "big uh-ohs",
    "oopsie situations"
  ],
  "solution": [
    "fixy idea",
    "the thing that fixes it"
  ],
  "difficult": [
    "brain-melty",
    "really really tricky"
  ],
  "exhausted": [
    "out of sparkle batteries",
    "super nap-needy"
  ],
  "surprised": [
    "all omigosh about it",
    "like, suuuper surprised"
  ],
  "excited": [
    "all squealy",
    "sooo hyped"
  ],
  "exciting": [
    "squee-worthy",
    "super excitinggg"
  ],
  "boring": [
    "boringgg",
    "sooo snoozy"
  ],
  "funny": [
    "giggly-funny",
    "sooo funny"
  ],
  "fancy": [
    "fancy-schmancy",
    "extra glam"
  ],
  "glitter": [
    "sparkle dust",
    "glitterrr"
  ],
  "shopping": [
    "shop-shop time",
    "shoppinggg"
  ],
  "forgot": [
    "totally blanked on",
    "brain-dropped"
  ],
  "remembered": [
    "kept it in my lil brain",
    "actually remembered"
  ],
  "understood": [
    "got it in my lil brain",
    "actually got it"
  ],
  "noticed": [
    "totally spotted",
    "only just noticed"
  ],
  "ordered": [
    "put in a lil order for",
    "totally ordered"
  ],
  "bought": [
    "went and bought",
    "got on a lil shopping trip"
  ],
  "paid": [
    "paiddd",
    "covered the cost"
  ],
  "called": [
    "gave a lil ring to",
    "called uppp"
  ],
  "texted": [
    "sent a lil text to",
    "texted real quick"
  ],
  "opened": [
    "popped open",
    "opened uppp"
  ],
  "closed": [
    "shut uppp",
    "closed back up"
  ],
  "broken": [
    "all busted",
    "big-time broken"
  ],
  "fixed": [
    "fixed up all cute",
    "totally fixed"
  ],
  "missing": [
    "playing hide-and-seek",
    "totally missing"
  ],
  "ready": [
    "all settt",
    "all ready and cute"
  ],
  "messy": [
    "glitter-spill messy",
    "a whole lil mess"
  ],
  "quick": [
    "super quick",
    "quick-quick"
  ],
  "quickly": [
    "real quick",
    "super speedily"
  ],
  "slowly": [
    "slooowly",
    "at snail speed"
  ],
  "clearly": [
    "pretty obviously",
    "like, really clearly"
  ],
  "exactly": [
    "exactlyyy",
    "that's literally it"
  ],
  "especially": [
    "espeeeshally",
    "extra especially"
  ],
  "mainly": [
    "mostly-mostly",
    "pretty much mostly"
  ],
  "basically": [
    "like, pretty much",
    "basi-callyyy"
  ],
  "literally": [
    "lit-er-ally",
    "literallyyy"
  ]
};
  const dialogue = {
  "i left it": [
    "i left the thingy",
    "i totally left it"
  ],
  "i left my": [
    "i went and left my lil",
    "i left myyy"
  ],
  "bring it over": [
    "bring the thingy overrr",
    "can ya bring it over here"
  ],
  "where did it go": [
    "where'd the thingy gooo",
    "where did it disappear to"
  ],
  "i put it": [
    "i plopped it",
    "i totally put the thingy"
  ],
  "put it in": [
    "pop it into",
    "plop the thingy in"
  ],
  "put it on": [
    "plop it onto",
    "put the thingy on"
  ],
  "i got there": [
    "i made it thereee",
    "i finally got there"
  ],
  "come over here": [
    "come over hereee",
    "c'mere bestie"
  ],
  "look for it": [
    "go hunt for the thingy",
    "look for it real quick"
  ],
  "i am looking for": [
    "i'm tryna find",
    "i'm doing a lil hunt for"
  ],
  "i have it": [
    "i got it right hereee",
    "it's with lil me"
  ],
  "you have it": [
    "ya got it",
    "youuu have the thingy"
  ],
  "can i see it": [
    "can i have a lookie",
    "lemme see it real quick"
  ],
  "what is it called": [
    "what's the name thingy",
    "what do ya call it again"
  ],
  "how do i use it": [
    "how do i make it do the thing",
    "how do ya work this thingy"
  ],
  "what do i do": [
    "what do i even dooo",
    "okay, what's my lil job"
  ],
  "i'll wait here": [
    "i'll hang hereee",
    "i'll stay right here"
  ],
  "in a minute": [
    "in a lil minute",
    "in a tiny sec"
  ],
  "a few minutes": [
    "a few lil minutes",
    "a couple minnie-minutes"
  ],
  "at the same time": [
    "at the same exact timeee",
    "both at once, somehow"
  ],
  "the other one": [
    "the other lil one",
    "the other thingy"
  ],
  "that one over there": [
    "thaaat one over thereee",
    "the lil one over there"
  ],
  "the thing next to": [
    "the thingy beside",
    "the lil thing next to"
  ],
  "i'm ready to go": [
    "i'm all readyyy to go",
    "i'm ready to head outtt"
  ],
  "i have to go": [
    "i gotta gooo",
    "i hafta head out"
  ],
  "i'll come back": [
    "i'll be backkk",
    "i'm gonna come back in a lil bit"
  ],
  "can you wait": [
    "can ya hang on a lil sec",
    "could ya wait a tiny bit"
  ],
  "give it back": [
    "gimme it backkk",
    "can ya hand it back"
  ],
  "can i try": [
    "can i have a lil go",
    "lemme tryyy"
  ],
  "i want the other one": [
    "i want the other lil one",
    "i totally want the other one"
  ],
  "it looks like": [
    "it kinda looks like",
    "it's giving"
  ],
  "i heard that": [
    "i heard thaaat",
    "my lil ears heard that"
  ],
  "that makes sense": [
    "okayyy, my brain gets it",
    "that totally makes sense"
  ],
  "i see what you mean": [
    "okay, i get the thing you're saying",
    "ooh, i totally get it now"
  ],
  "i got confused": [
    "my brain went kinda fuzzy",
    "i got all confuzzled"
  ],
  "i lost track": [
    "my train of thought wandered off",
    "i kinda lost where i was"
  ],
  "i mixed them up": [
    "i did a lil switcheroo by accident",
    "my brain swapped 'em around"
  ],
  "i made a mistake": [
    "i did a lil oopsie",
    "i totally got that mixed up"
  ],
  "i got distracted": [
    "my brain went ooh, shiny",
    "i got a lil distracted"
  ],
  "i forgot again": [
    "it fell outta my head againnn",
    "my brain dropped it again"
  ],
  "i remember now": [
    "ooh, my brain found it",
    "okayyy, i remember now"
  ],
  "that's my favorite": [
    "that's my absolute fave",
    "omg that's my favorite favorite"
  ],
  "i love that": [
    "i looove thaaat",
    "okayyy i'm obsessed with that"
  ],
  "that's good": [
    "that's super cute",
    "that's actually so good"
  ],
  "that's funny": [
    "that made me giggly",
    "omg that's funnyyy"
  ],
  "sounds good": [
    "sounds gooddd",
    "okie, that works"
  ],
  "looks good": [
    "looks sooo cute",
    "that looks super good"
  ],
  "feels weird": [
    "feels sooo weird",
    "that feels all wonky"
  ],
  "all set": [
    "all settt",
    "ready-ready"
  ],
  "almost there": [
    "almost thereee",
    "super close now"
  ],
  "around the corner": [
    "just around the lil corner",
    "round the corner thereee"
  ],
  "down the hall": [
    "down the hallway thingy",
    "a lil way down the hall"
  ],
  "next to": [
    "besideee",
    "right next to"
  ],
  "on top of": [
    "right on toppp of",
    "on the top bit of"
  ],
  "underneath": [
    "under the bottom bit of",
    "right underneathhh"
  ],
  "in front of": [
    "right in front of",
    "in front-front of"
  ],
  "behind": [
    "right behinddd",
    "round the back of"
  ],
  "cupboard": [
    "the lil cabinet thingy",
    "the shelf with a door"
  ],
  "drawer": [
    "slidey drawer thing",
    "lil pull-out box"
  ],
  "shelf": [
    "the lil ledge",
    "shelfie"
  ],
  "pocket": [
    "pocketie",
    "lil stuff pocket"
  ],
  "couch": [
    "squishy couch",
    "sitty sofa"
  ],
  "stairs": [
    "steppy stairs",
    "all those steps"
  ],
  "lamp": [
    "glowy lamp",
    "lil light thing"
  ],
  "jacket": [
    "cozy top thingy",
    "lil jacket"
  ],
  "socks": [
    "foot cozies",
    "sock-socks"
  ],
  "charger": [
    "phone juice cable",
    "lil charge thingy"
  ],
  "remote": [
    "clicky remote",
    "button thingy"
  ],
  "headphones": [
    "ear speakers",
    "lil ear thingies"
  ],
  "laptop": [
    "flippy computer",
    "lil laptop"
  ],
  "calendar": [
    "day planner thingy",
    "date list"
  ],
  "map": [
    "where-to-go picture",
    "little direction map"
  ],
  "receipt": [
    "shopping paper thingy",
    "the lil receipt"
  ],
  "change": [
    "lil change",
    "the changeee"
  ],
  "carry": [
    "carryyy",
    "bring along"
  ],
  "hide": [
    "tuck away",
    "hidey-hide"
  ],
  "search": [
    "hunt around",
    "lookie for"
  ],
  "choose": [
    "pick the one",
    "chooseee"
  ],
  "almost": [
    "almosttt",
    "prettty close to"
  ],
  "lovely": [
    "super lovelyyy",
    "sooo sweet"
  ],
  "bright": [
    "super brighttt",
    "all glowy"
  ],
  "dark": [
    "all darky",
    "super dark"
  ],
  "quietly": [
    "all quiet-like",
    "super quietlyyy"
  ],
  "careful": [
    "careful-careful",
    "super careful"
  ],
  "carefully": [
    "all careful-like",
    "reallyyy carefully"
  ]
};
  const playful = {
  "hey hello": [
    "hiii bestie,",
    "oh heyyy,"
  ],
  "how are you": [
    "how ya doin'",
    "how are yaaa"
  ],
  "by any chance": [
    "like, any chance",
    "okay, random question:"
  ],
  "a book about magic and curses": [
    "a spellbook with all the spooky curse stuff",
    "one of those magic books with the spooky curse bits"
  ],
  "i am trying to find one": [
    "i'm on a lil hunt for one",
    "i'm tryna find one with my two lil eyeballs"
  ],
  "but no luck": [
    "and sooo far, zero luck",
    "but my lil hunt is coming up empty"
  ],
  "no luck": [
    "zero luck",
    "still coming up empty"
  ],
  "i have no idea": [
    "my brain is giving blank",
    "absolute zero thoughts on that"
  ],
  "magic": [
    "magic-y stuff",
    "sparkly spell stuff"
  ],
  "curse": [
    "spooky spell",
    "curse thingy"
  ],
  "curses": [
    "spooky spellies",
    "all the curse stuff"
  ],
  "spell": [
    "spelly thing",
    "little magic trick"
  ],
  "spells": [
    "spelly things",
    "magic tricks"
  ],
  "spellbook": [
    "magic word brick",
    "spell bookie"
  ],
  "potion": [
    "magic sippy",
    "potion thingy"
  ],
  "potions": [
    "magic sippies",
    "spell juice bottles"
  ],
  "wand": [
    "spell stick",
    "sparkly magic stick"
  ],
  "ritual": [
    "the whole magic routine",
    "the fancy spell steps"
  ],
  "enchantment": [
    "fancy magic on it",
    "sparkly spell work"
  ],
  "library": [
    "bookie room",
    "room full of word bricks"
  ],
  "ingredients": [
    "bits that go in it",
    "the mixing stuff"
  ],
  "i'll check": [
    "lemme go lookie",
    "i'll do a lil check-check"
  ],
  "i got lost": [
    "i did a whole wrong-way adventure",
    "my feet went one way and my brain went another"
  ],
  "i found the way": [
    "my lil brain found the way",
    "ooh, i figured out where to go"
  ],
  "that was close": [
    "that was a lil too close for my lip gloss",
    "wow, that was close-close"
  ],
  "i'm looking at": [
    "i'm having a lil lookie at",
    "i'm staring right at"
  ],
  "what do you think": [
    "what's your lil brain saying",
    "okay, what's your take bestie"
  ],
  "can you show me": [
    "can ya show me with your actual finger",
    "could ya point me to"
  ],
  "let's try again": [
    "round two, my brain gets another turn",
    "let's do it againnn"
  ],
  "that explains it": [
    "ohhh, it clicked in my lil brain",
    "okay, that makes sense now"
  ],
  "i was wrong": [
    "my lil brain took a wrong turn",
    "oopsie, i got that mixed up"
  ],
  "pencil": [
    "scribbly stick",
    "lil pencil thing"
  ],
  "desk": [
    "worky table",
    "lil deskie"
  ],
  "notes": [
    "brain reminder things",
    "lil note-notes"
  ],
  "reading": [
    "lookin' at all the words",
    "readin'"
  ],
  "writing": [
    "puttin' words down",
    "scribbly writing"
  ],
  "boots": [
    "stompy shoes",
    "booties"
  ],
  "hungry": [
    "snack-o'clock hungry",
    "tummy-talkin' hungry"
  ],
  "tired": [
    "running on one sleepy brain cell",
    "snoozy-snoozy"
  ],
  "shiny": [
    "ooh-shiny",
    "extra sparkly"
  ]
};
  const airhead = {
  "hey hello": [
    "Hiii, babe!",
    "Ohmigosh, hiii!"
  ],
  "how are you": [
    "how're ya doin', cutie",
    "how's your lil day goin'"
  ],
  "by any chance": [
    "okayyy, lil question",
    "wait, question for ya:"
  ],
  "have you seen": [
    "have ya seen",
    "did ya happen to see"
  ],
  "i am trying to find one": [
    "I'm tryna find one with, like, my one working brain cell",
    "I'm on a lil bookie hunt and my brain is just along for the ride"
  ],
  "but no luck": [
    "and my brain found, like, absolutely zilch",
    "and sooo far I've found a whole lotta nothing"
  ],
  "a book about magic and curses": [
    "a magic bookie with all the spooky curse-y stuff",
    "one of those spelly books with the scary little words"
  ],
  "i think": [
    "my lil brain is telling me",
    "I'm gonna guess with my one thought"
  ],
  "i have no idea": [
    "my brain is just, like, sparkles right now",
    "I got, like, zero thoughts on that"
  ],
  "i know": [
    "I totally know that one",
    "ooh, my brain knows this"
  ],
  "i understand": [
    "ooh, it clicked in my lil head",
    "okayyy, my brain finally got it"
  ],
  "i forgot": [
    "it fell right outta my lil head",
    "my brain dropped it like an earring"
  ],
  "i remember": [
    "ooh, it's still in my lil brain",
    "ohhh right, my brain kept that one"
  ],
  "i got lost": [
    "I got all turned around and just kept walkin'",
    "my feet had a plan and my brain was, like, absent"
  ],
  "i don't know": [
    "I have, like, zero clue",
    "my brain's giving blank"
  ],
  "what do you mean": [
    "what does that meannn, babe",
    "can ya say that in, like, tiny words"
  ],
  "can you explain": [
    "can ya put into teeny words",
    "can ya explain to lil me"
  ],
  "that makes sense": [
    "omg the dots connected in my lil brain",
    "okayyy, that actually went into my head"
  ],
  "that was easy": [
    "that was, like, baby easy",
    "omg I did that and everything"
  ],
  "i did it": [
    "omg I did it, look at meee",
    "I did it with, like, my own two hands"
  ],
  "i need to": [
    "I sooo gotta",
    "okayyy, I gotta"
  ],
  "i want to": [
    "I totally wanna",
    "I sooo wanna"
  ],
  "i am going to": [
    "I'm, like, gonna",
    "I'm sooo gonna"
  ],
  "let's go": [
    "c'mon, let's gooo",
    "okayyy, off we go"
  ],
  "come here": [
    "c'mere, cutie",
    "come over hereee"
  ],
  "look at this": [
    "omg lookie at this",
    "okay, eyes on this lil thing"
  ],
  "give me a second": [
    "gimme a sec, my thought's loading",
    "hold onnn, I nearly have a thought"
  ],
  "i'm looking for": [
    "I'm tryna find",
    "I'm doin' a lil lookie-look for"
  ],
  "i'll be right back": [
    "brb, my lil feet are on it",
    "I'll be right backkk, promise"
  ],
  "are you sure": [
    "are ya, like, suuure sure",
    "are ya totally sure about that"
  ],
  "hello": [
    "hiii",
    "ohmigosh hiiii"
  ],
  "hey": [
    "heyyy babes",
    "oh hiii"
  ],
  "okay": [
    "okieee",
    "okayyy"
  ],
  "please": [
    "pretty pleeease",
    "pleeease, babe"
  ],
  "thanks": [
    "thankies, babe",
    "omg, thank youuu"
  ],
  "because": [
    "cuz, like,",
    "cuz"
  ],
  "probably": [
    "prollyyy",
    "like, probs"
  ],
  "really": [
    "sooo",
    "reeeally"
  ],
  "very": [
    "super-duper",
    "like, sooo"
  ],
  "confusing": [
    "making my brain go all fizzy",
    "a total brain tangle"
  ],
  "complicated": [
    "all compli-whatever... super tricky",
    "giving me, like, a full brain knot"
  ],
  "problem": [
    "uh-oh thingy",
    "lil disaster"
  ],
  "plan": [
    "plan-plan",
    "lil brain plan"
  ],
  "idea": [
    "lil thought bubble",
    "tiny brain sparkle"
  ],
  "strategy": [
    "strat... stratee... okay, the plan",
    "big fancy plan thingy"
  ],
  "instructions": [
    "instructio— okay, the tiny steps",
    "little do-this-do-that words"
  ],
  "book": [
    "word brick",
    "bookie"
  ],
  "phone": [
    "beepy lil phone",
    "talky rectangle"
  ],
  "keys": [
    "jingly door thingies",
    "my lil clinky-clanks"
  ],
  "bag": [
    "little baggie",
    "stuff purse"
  ],
  "magic": [
    "sparkly spell stuff",
    "magic-y stuff"
  ],
  "wand": [
    "sparkle stick",
    "magic pointy thing"
  ],
  "potion": [
    "magic sippy",
    "spell juice"
  ],
  "weird": [
    "sooo weirdies",
    "all wonky and stuff"
  ],
  "nice": [
    "sooo cute",
    "actually adorable"
  ],
  "tired": [
    "all outta brain battery",
    "snoozy-snoozy"
  ],
  "look": [
    "lookie",
    "take a teeny peek"
  ],
  "tell": [
    "spillll",
    "tell lil me"
  ],
  "think": [
    "do a lil thinky-think",
    "brain-guess"
  ],
  "remember": [
    "keep it in my lil head",
    "brain-save"
  ],
  "understand": [
    "get it in my lil brain",
    "follow the lil thought"
  ],
  "found": [
    "founddd",
    "actually managed to find"
  ],
  "finished": [
    "got all doneee with",
    "finished, like, all of"
  ],
  "wait": [
    "hold uppp",
    "hang onnn"
  ]
};
  const lookup = { ...words, ...everyday, ...hard, ...corrections, ...conversational, ...amplified, ...valley, ...dialogue, ...playful, ...airhead };
  const pattern = new RegExp("\\b(?:" + Object.keys(lookup).sort((a, b) => b.length - a.length).map(key => key.replace(/\x27/g, "[\x27’]")).join("|") + ")\\b", "gi");
  const protectedSpeech = /^\s*(?:[\/!]|\(\(|\[\[|OOC\b)|\b(?:no|nope|never|stop|pause|safeword|red light|yellow light|refuse|unsafe|boundary|leave me alone|do not|don['’]t|can't|can’t|cannot|won['’]t|wouldn['’]t|not okay)\b/i;
  const transform = line => {
    if (/(?:https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}|[@#][\w-]|\x60|\b[a-z]+n['’]t\b)/i.test(line) || protectedSpeech.test(line.replace(/\b(?:no luck|(?:i have|i've got|i had) no idea)\b/gi, "")) || /^\s*(?:yes|yep|yeah|ok|okay)[.!?]*\s*$/i.test(line)) return line;
    const size = line.trim().split(/\s+/).length;
    const budget = size;
    if (/^\s*(?:\*|>)|\b(?:uncomfortable|withdraw consent|not interested|hands off|back off|let me go|i said no|i need space|don't touch|emergency)\b/i.test(line)) return line;
    const quoted = [];
    const source = line.replace(/"[^"\n]*"|“[^”\n]*”/g, quote => {
      quoted.push(quote);
      return "\u0001" + (quoted.length - 1) + "\u0002";
    });
    let count = 0;
    let corrected = false;
    let shaped = false;
    let output = source.replace(/^was that (a )?(joke|date|party|test) or just (?:a )?\2[?]$/i, (_, article, noun) => {
      shaped = true;
      return "Was that " + (article || "") + noun + "-" + noun + "?";
    }).replace(/^i left (my (?:bag|phone|coat|wallet)) (in|on|at) (the (?:car|room|table|shop))[.!]?$/i, (_, object, where, place) => {
      shaped = true;
      return object + "? I left it " + where + " " + place + ".";
    }).replace(/\babout (?=\d+(?:[.,]\d+)?\s+(?:seconds?|minutes?|hours?|days?|dollars?|euros?|pounds?)\b)/i, () => {
      count++;
      return "like, ";
    }).replace(/\b(i|you|he|she|we|they)\s+said,?(?=\s+\u0001)/gi, (whole, subject) => {
      count++;
      const verb = /^(i|he|she)$/i.test(subject) ? "was" : "were";
      return subject + " " + verb + " like,";
    }).replace(pattern, match => {
      const key = match.toLowerCase().replace(/’/g, "'");
      if (count >= budget) return match;
      const isCorrection = Object.hasOwn(corrections, key);
      if (isCorrection && corrected && !Object.hasOwn(amplified, key) && !Object.hasOwn(airhead, key)) return match;
      count++;
      if (isCorrection) corrected = true;
      const replacement = pick(lookup[key], key);
      return /^[A-Z]/.test(match) ? replacement.replace(/^[a-z]/, c => c.toUpperCase()) : replacement;
    });
    if (count < budget) {
      let clipped = false;
      output = output.replace(/\b(?:going|coming|doing|looking|waiting|trying|getting|talking|walking|working|thinking)\b/gi, word => {
        if (count >= budget) return word;
        count++;
        clipped = true;
        return word.slice(0, -1) + "'";
      });
      if (!clipped && !count) output = output.replace(/\b(?:hey|hi|bye|wow|so|cute|please|really|okay|cool|love|nice|sure)\b/i, word =>
        word.replace(/([aeiou])(?!.*[aeiou])/i, "$1$1$1")
      );
    }
    if (size >= 12 && !shaped && !corrected && Math.random() < 0.24) {
      output = output.replace(/,\s+(?=(?:and|but|so)\b)/i, () =>
        pick([", uh— my brain skipped a beat, ", ", hang on— train of thought, ", ", brain loading... okay, "], "detour")
      );
    }
    if (!shaped && output === line && /[a-z]/i.test(line) && !quoted.length) {
      output = pick(["Okayyy, so, ", "Like, ", "Ooh, okay, ", "Wait, okayyy, "], "plain-line") + output;
    }
    if (!shaped && count && Math.random() < 0.035) output = pick(["umm... ", "okie, sooo... ", "ohmigawd, "], "intro") + output;
    if (!shaped && Math.random() < 0.025) output += pick([" ...brain buffering.", " ...i think?", " ...where was i?"], "outro");
    output = output.replace(/\bi(?=\s|['’])/g, "I").replace(/^[a-z]/, c => c.toUpperCase());
    output = output.replace(/[ \t]+([,.!?])/g, "$1");
    return output.replace(/\u0001(\d+)\u0002/g, (_, index) => quoted[Number(index)]);
  };
  mc.loadCustomSpeech();
  mc.removeSpeechRule(id);
  mc.addMultipleRules([{ regex: /.+/g, function: transform, id }]);
})();
