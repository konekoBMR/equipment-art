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
  const pick = options => options[Math.floor(Math.random() * options.length)];
  const pattern = new RegExp("\\b(?:" + Object.keys(words).sort((a,b)=>b.length-a.length).join("|") + ")\\b", "gi");
  const transform = line => {
    let count = 0;
    let output = line.replace(/’/g, "'").replace(pattern, match => {
      count++;
      return pick(words[match.toLowerCase()]);
    });
    if (count < 2) {
      output = output.replace(/\b[a-z]{4,}\b/gi, word => {
        if (count >= 2 || !/[aeiou]/i.test(word)) return word;
        count++;
        return word.replace(/([aeiou])/i, "$1$1");
      });
    }
    if (Math.random() < 0.06) output = pick(["umm... ", "okie, sooo... "]) + output;
    if (Math.random() < 0.05) output += pick([" ...does that make sense?", " ...i think?"]);
    return output;
  };
  mc.loadCustomSpeech();
  mc.removeSpeechRule(id);
  mc.addMultipleRules([{ regex: /.+/g, function: transform, id }]);
})();
