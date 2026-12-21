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
  const recent = new Map();
  const pick = (options, key) => {
    const choices = options.length > 1 ? options.filter(value => value !== recent.get(key)) : options;
    const value = choices[Math.floor(Math.random() * choices.length)];
    recent.set(key, value);
    return value;
  };
  const lookup = { ...words, ...hard };
  const pattern = new RegExp("\\b(?:" + Object.keys(lookup).sort((a, b) => b.length - a.length).join("|") + ")\\b", "gi");
  const protectedSpeech = /^\s*(?:[\/!]|\(\(|\[\[|OOC\b)|\b(?:no|nope|never|stop|pause|safeword|red light|yellow light|refuse|unsafe|boundary|leave me alone|do not|don['’]t|can't|can’t|cannot|won['’]t|wouldn['’]t|not okay)\b/i;
  const transform = line => {
    if (protectedSpeech.test(line) || /^\s*(?:yes|yep|yeah|ok|okay)[.!?]*\s*$/i.test(line)) return line;
    let count = 0;
    let output = line.replace(/’/g, "'").replace(pattern, match => {
      const key = match.toLowerCase();
      if (Math.random() >= (Object.hasOwn(hard, key) ? 0.9 : 0.8)) return match;
      count++;
      return pick(lookup[key], key);
    });
    if (count < 2) {
      output = output.replace(/\b[a-z]{4,}\b/gi, word => {
        if (count >= 2 || !/[aeiou]/i.test(word)) return word;
        count++;
        return word.replace(/([aeiou])/i, "$1$1");
      });
    }
    if (Math.random() < 0.04) output = pick(["umm... ", "okie, sooo... ", "ohmigawd, "], "intro") + output;
    if (Math.random() < 0.03) output += pick([" ...brain buffering.", " ...i think?", " ...where was i?"], "outro");
    return output;
  };
  mc.loadCustomSpeech();
  mc.removeSpeechRule(id);
  mc.addMultipleRules([{ regex: /.+/g, function: transform, id }]);
})();
