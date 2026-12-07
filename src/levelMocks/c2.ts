import type { LevelMock, TQ, TSkill } from '../topics/types';
// LEVEL UP · C2 Mastery Mock Test. Original LEVEL UP material, inspired by the demands of C2-level exams such as C2 Proficiency.
// It is not an official Cambridge, IELTS or CEFR test.

type D = 1 | 2 | 3;
const M = (id: string, skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D): TQ => ({ id, skill, type: 'mcq', q, options, answer, explain, difficulty });
const G = (id: string, skill: TSkill, q: string, answer: string[], explain: string, difficulty: D): TQ => ({ id, skill, type: 'gap', q, answer, explain, difficulty });

const ESSAY = `There is a particular kind of email that arrives, with dispiriting reliability, within hours of any transaction: a bicycle repair, a dental appointment, a parcel left (as requested, or more often not) behind the bins. It asks, with a cheerfulness bordering on the desperate, how I would rate my experience. The scale runs from one to five, but anyone who has used it knows that it does not, in any meaningful sense, run from one to five. It runs from five to catastrophe. A four, I have learned, is not a compliment; it is a formal complaint with the edges sanded off.

How did we arrive here? The official story is one of empowerment. Customers, once at the mercy of whoever happened to be behind the counter, were handed a voice, and a cumulative, democratic one at that. A thousand diners could now tell me what a single restaurant critic once could, and with rather less interest in the wine list. It is a pleasing story, and like most pleasing stories it is not entirely false. No one who has avoided a genuinely dreadful hotel on the strength of other people's misfortune would wish the old opacity back.

But a voice that can only shout is not much of a voice. Once every rating below the maximum came to be read as a black mark (by the platforms that rank workers, by the managers who discipline them, and eventually by customers themselves) the scale collapsed into a binary dressed up as a spectrum. Most of us, unwilling to jeopardise a stranger's livelihood over a slightly cold coffee, now award five stars almost by reflex. The result is a system in which nearly everything is excellent, which is another way of saying that nothing is.

Economists, characteristically unsentimental, have a name for this: grade inflation. But the phrase undersells what has been lost. It is not merely that the numbers have drifted upwards; it is that a whole vocabulary of moderate judgement has been squeezed out. "Fine", "perfectly decent", "nothing special, but I'd go back": these were never glamorous verdicts, but they were useful ones. They described most of life, which is, after all, conducted largely in the region of three stars.

There is also something faintly absurd in the spectacle itself. A plumber who has spent an afternoon on his back beneath my sink is asked to wait, invoice in hand, while I decide how many stars his afternoon deserved; a hotel receptionist reminds me, as I leave, that anything less than "excellent" counts as a fail. Nobody involved appears to enjoy this. The customer feels obliged, the worker feels judged, and the only party with any real enthusiasm for the arrangement is the platform, which has acquired, at no cost to itself, an unpaid inspectorate of several million people.

I should declare an interest. I am, by temperament, a three-star person. I have eaten many meals that were perfectly pleasant and have no wish to pretend they were transcendent. For years I gave ratings to match, until a delivery driver, a polite young man who had, admittedly, left my shopping in a neighbour's porch, explained to me, without any apparent resentment, that my "good" had cost him a bonus. I have not given a three since. I mention this not to excuse myself but because it seems to me the clearest illustration of how the system works: not by changing our opinions, but by making it costly to express them.

Defenders of the five-star norm will say that none of this matters, because readers have adjusted. We all know that 4.8 means "good" and 4.3 means "approach with caution", in the same way that we know a job reference describing a candidate as "punctual" is not intended as praise. This is true, and it is rather the problem. A rating system that can be read only by those fluent in its private code has not democratised judgement; it has simply moved it somewhere less visible. The newcomer, the occasional user, the person who still believes that a four is a four: these are precisely the people the system once claimed to serve, and they are now the ones most likely to be misled.

None of this calls for a return to the age of the lone, lordly critic, whose pronouncements were at least as arbitrary as the crowd's and considerably harder to appeal against. Nor is it obvious that the platforms could reverse the inflation even if they wished to; one cannot simply instruct people to be harsher with strangers. What might help is more modest: scales that ask what we actually want to know (Would you go back? Was it as described?) rather than demanding that we compress an afternoon into a single digit. Some services have begun to experiment along these lines. It would be pleasant to report that the results are excellent. They are, so far, perfectly decent.`;

const CROSS = `Extract A
The decline of handwriting is usually discussed as a matter of nostalgia, which allows it to be dismissed as one. But the research on note-taking is not sentimental. Students who write by hand, being unable to transcribe a lecture word for word, are forced to select, summarise and rephrase, and it is in that compression that understanding takes place. To abandon handwriting in schools on the grounds that keyboards are faster is to mistake speed for the point of the exercise.

Extract B
Every generation mourns the tools of its childhood. Fountain pens were once accused of ruining penmanship; ballpoints, of ruining character. The claim that handwriting produces deeper understanding deserves a hearing, but the studies cited most often compare handwriting with verbatim typing, not with typing done thoughtfully. What matters, it seems, is not the instrument but the habit of selection, a habit that can, with a little effort, be taught on any device.`;

export const MOCK: LevelMock = {
  id: 'mock-c2', level: 'C2', title: 'C2 Mastery Mock Test',
  format: 'Highly advanced diagnostic inspired by C2 Proficiency-style demands (not an official test): Use of English (open cloze, word formation, key-word transformations, collocation and connotation), a long ironic essay plus a two-extract comparison, a nuanced panel and a talk full of understatement, a summary-and-evaluation essay and a register-specific review, and an abstract speaking test with counterargument challenges.',
  minutes: 100,
  parts: [
    {
      id: 'use', skill: 'use', title: 'Part 1 · Use of English: structure, word formation, transformation and nuance',
      instructions: 'Items 1–4: write ONE word in each gap. Items 5–8: form a word from the word in capitals. Items 9–12: complete the second sentence so that it means the same as the first, using the word in capitals (do not change it); write only the missing words (2–4 words). Items 13–16: choose the best option.',
      questions: [
        G('mock-c2-use-1', 'grammar', 'Try ___ she might, she could not persuade the board to reconsider.', ['as'], '"Try as she might" = however hard she tried (concessive inversion).', 2),
        G('mock-c2-use-2', 'grammar', 'On no account ___ the samples be left unrefrigerated overnight.', ['should', 'must', 'can'], 'Fronted negative "On no account" triggers inversion: modal + subject.', 2),
        G('mock-c2-use-3', 'grammar', 'The proposal was rejected, not ___ it was flawed, but because it arrived three days late.', ['because'], 'Parallel frame: "not because… but because…".', 1),
        G('mock-c2-use-4', 'grammar', '___ it not been for the mediator\'s late intervention, the talks would have collapsed.', ['Had'], 'Inverted third conditional: "Had it not been for…" = If it had not been for…', 2),
        G('mock-c2-use-5', 'vocab', 'The minister\'s remarks were widely condemned as ___ to the families of the victims. (SENSE)', ['insensitive'], 'Negative prefix + adjective: insensitive (to).', 1),
        G('mock-c2-use-6', 'vocab', 'On closer inspection, most of the report\'s more dramatic claims turn out to be ___. (SUBSTANCE)', ['unsubstantiated', 'insubstantial'], 'Unsubstantiated = not supported by evidence.', 3),
        G('mock-c2-use-7', 'vocab', 'The scale of the response was ___ in the organisation\'s sixty-year history. (PRECEDENT)', ['unprecedented'], 'Unprecedented = never having happened before.', 1),
        G('mock-c2-use-8', 'vocab', 'Shareholders demanded greater ___ from senior managers for the losses. (ACCOUNT)', ['accountability'], 'Accountability = responsibility for one\'s decisions and actions.', 2),
        G('mock-c2-use-9', 'use', 'He had barely sat down when the fire alarm went off. (HARDLY) → ___ sat down when the fire alarm went off.', ['Hardly had he'], '"Hardly had + subject + past participle… when…" (negative inversion).', 2),
        G('mock-c2-use-10', 'use', 'Perhaps the minister was unaware of the report. (MAY) → The minister ___ unaware of the report.', ['may have been', 'may well have been'], 'Modal perfect for past possibility: "may have been".', 1),
        G('mock-c2-use-11', 'use', 'Her resignation surprised everyone. (CAME) → Her resignation ___ surprise to everyone.', ['came as a', 'came as a complete', 'came as something of a', 'came as quite a'], 'Fixed expression: "come as a surprise (to someone)".', 2),
        G('mock-c2-use-12', 'use', 'I have no plans to stand for re-election. (INTENTION) → I have ___ standing for re-election.', ['no intention of'], '"Have no intention of + -ing".', 2),
        M('mock-c2-use-13', 'vocab', 'It goes without ___ that everything discussed at this meeting is strictly confidential.', ['saying', 'telling', 'speaking', 'mentioning'], 0, 'Fixed expression: "It goes without saying that…".', 1),
        M('mock-c2-use-14', 'vocab', 'Which word suggests that the writer ADMIRES the negotiator\'s refusal to give up?', ['tenacious', 'obstinate', 'pig-headed', 'intransigent'], 0, 'All describe persistence; only "tenacious" is approving.', 2),
        M('mock-c2-use-15', 'vocab', 'The inquiry\'s final report pulled no ___ in its criticism of the board.', ['punches', 'blows', 'strings', 'stops'], 0, 'Idiom: "pull no punches" = criticise without holding back.', 2),
        M('mock-c2-use-16', 'vocab', 'Which word best describes an answer that is deliberately vague in order to avoid commitment?', ['equivocal', 'ambiguous', 'unequivocal', 'candid'], 0, '"Equivocal" implies intentional evasion; "ambiguous" can be accidental.', 3)
      ]
    },
    {
      id: 'read', skill: 'reading', title: 'Part 2A · Reading: an essay on tone, irony and stance',
      instructions: 'Read the essay "In Defence of the Three-Star Review". Choose the best answer. Many questions test what the writer implies, not what is stated.',
      passage: ESSAY,
      questions: [
        M('mock-c2-read-1', 'reading', 'When the writer says the scale "runs from five to catastrophe", he means that in practice…', ["only the very lowest scores are read as a sign of real failure","any score below the maximum is treated as a serious failure","customers give five stars only when a service is truly excellent","the number of services that fail badly has risen sharply"], 1, 'The nominal one-to-five range has effectively become "five or disaster".', 2),
        M('mock-c2-read-2', 'reading', 'The phrase "a formal complaint with the edges sanded off" suggests that a four…', ['is understood as criticism, merely softened', 'is a generous score', 'is mainly given by professional critics', 'is rarely noticed by anyone'], 0, 'The image implies a complaint made smoother, but still a complaint.', 2),
        M('mock-c2-read-3', 'reading', 'What is the writer\'s attitude to the "official story" of empowerment in paragraph 2?', ["Firm rejection, although he admits it once sounded convincing","Partial acceptance, while implying it is incomplete","Full acceptance, apart from a light joke about critics","Open scepticism, as its benefits never really existed"], 1, '"Not entirely false" grants some truth, and the "But" that opens paragraph 3 qualifies it.', 2),
        M('mock-c2-read-4', 'reading', 'What does "a binary dressed up as a spectrum" mean in context?', ["A scale that looks as if it offers many grades but in effect offers only two","A choice between two options made to look simpler than it really is","A scale whose five grades are too close together for most customers to tell them apart","A wide range of opinions reduced to a single average score"], 0, 'Five apparent options have collapsed into "five" vs "not five".', 3),
        M('mock-c2-read-5', 'reading', 'The phrase "an unpaid inspectorate of several million people" implies that the platforms…', ["have transferred the work of quality control to customers without paying for it","have hired millions of customers as part-time inspectors to check the quality of services","rely on customers to check quality but reward the most active reviewers","have made quality control fairer by letting millions of customers take part"], 0, 'Customers do the inspecting for free; only the platform benefits.', 3),
        M('mock-c2-read-6', 'reading', 'Why does the writer tell the story about the delivery driver?', ['To show he was right to complain', 'To illustrate how the system discourages honest judgement by attaching costs to it', 'To criticise the driver for leaving the shopping next door', 'To show that drivers resent customers'], 1, 'The system works "not by changing our opinions, but by making it costly to express them".', 2),
        M('mock-c2-read-7', 'reading', 'In paragraph 6, the writer argues that readers\' adjustment to inflated ratings…', ["means the problem no longer matters, since most people now read the code","shows that ratings now work as well as job references, despite their flaws","disadvantages inexperienced users, whom the system once claimed to serve","protects occasional users, who can rely on experienced readers' reviews"], 2, 'Only those "fluent in its private code" can read it, so newcomers are misled.', 3),
        M('mock-c2-read-8', 'reading', 'How does the writer regard the traditional professional critic?', ["As more reliable than the crowd, though harder to challenge","As no less arbitrary than the crowd, and less accountable","As arbitrary, but easier to appeal against than the crowd","As the model that rating platforms should now return to"], 1, 'The critic\'s verdicts were "at least as arbitrary as the crowd\'s and considerably harder to appeal against".', 2),
        M('mock-c2-read-9', 'reading', 'The final sentence, "They are, so far, perfectly decent", is best read as…', ["a sincere complaint that the new scales have not yet produced excellent results","a wry understatement using the moderate language the writer has defended","an ironic hint that the new experiments will soon fail like the five-star system","a neutral summary showing that the writer has no strong view on the experiments"], 1, 'He refuses to inflate his verdict, enacting his own argument with gentle irony.', 3)
      ]
    },
    {
      id: 'cross', skill: 'reading', title: 'Part 2B · Reading: cross-text comparison',
      instructions: 'Read the two extracts about handwriting in education. Choose the best answer.',
      passage: CROSS,
      questions: [
        M('mock-c2-cross-1', 'reading', 'On which point would both writers agree?', ['Handwriting should be compulsory in all schools.', 'Selecting and rephrasing information supports understanding.', 'Keyboards damage students\' concentration.', 'Research on note-taking is unreliable.'], 1, 'A locates understanding in "compression"; B says what matters is "the habit of selection".', 2),
        M('mock-c2-cross-2', 'reading', 'Which objection does Extract A anticipate and try to neutralise?', ['That handwriting is too slow for exams', 'That concern for handwriting is merely nostalgic', 'That teachers prefer keyboards', 'That research is too expensive'], 1, 'It notes the issue is often "discussed as a matter of nostalgia" and insists the research "is not sentimental".', 2),
        M('mock-c2-cross-3', 'reading', 'What is the purpose of Extract B\'s references to fountain pens and ballpoints?', ["To show that older writing tools also helped students understand more","To set today's worry in a history of similar fears that proved exaggerated","To argue that each new writing tool has slowly damaged the quality of handwriting a little more","To suggest that schools should return to more traditional writing tools"], 1, 'Earlier panics about writing tools make today\'s alarm look like a recurring pattern.', 3),
        M('mock-c2-cross-4', 'reading', 'How does Extract B challenge the kind of evidence Extract A relies on?', ["It argues that the studies were too small and too old to show that handwriting improves understanding at all.","It says the studies compared handwriting with word-for-word typing, so the habit, not the tool, may explain the result.","It argues that the studies measured only speed, so they cannot show how well the students actually understood.","It accepts the studies' results but claims that typing, done thoughtfully, teaches the habit of selection more effectively than writing."], 1, 'B accepts the claim "deserves a hearing" but questions the comparison group.', 3)
      ]
    },
    {
      id: 'panel', skill: 'listening', title: 'Part 3A · Listening: panel discussion',
      instructions: 'Listen to a radio panel discussing plans for public libraries. Choose the best answer. Pay attention to irony and implied meaning.',
      script: [
        { speaker: 'Fiona (chair)', accent: 'en-GB', text: 'The council describes its plan to replace three branch libraries with a single digital hub as an exciting modernisation. Siobhan, you\'ve worked in those branches for twenty years. Excited?' },
        { speaker: 'Siobhan', accent: 'en-GB', text: 'Thrilled, obviously. No, look, I\'m not against modernisation. We\'ve been modernising for two decades; I\'ve run more coding clubs than I can count. What I\'d question is the idea that a building full of screens three bus rides away serves the same people as one at the end of their street.' },
        { speaker: 'Raj', accent: 'en-GB', text: 'With respect, the usage figures for the branches have been falling for years. At some point sentiment has to give way to the numbers.' },
        { speaker: 'Siobhan', accent: 'en-GB', text: 'It\'s interesting which numbers get chosen. Book loans have fallen, yes. Nobody seems to have counted the people who come in to stay warm, or to get help filling in a benefits claim online, which, I\'d point out, the council itself requires them to do.' },
        { speaker: 'Raj', accent: 'en-GB', text: 'That\'s a fair point, and I\'d concede the hub needs to be accessible. But you can\'t run a library service as a social service by default.' },
        { speaker: 'Siobhan', accent: 'en-GB', text: 'Can\'t you? I rather thought that\'s what we\'d been doing all along. Unofficially, and without the budget.' },
        { speaker: 'Fiona (chair)', accent: 'en-GB', text: 'Well, on that cheerful note. Raj, a final word?' },
        { speaker: 'Raj', accent: 'en-GB', text: 'Only that I think we agree on more than it sounds. The real question is who pays for the parts nobody measures.' }
      ],
      questions: [
        M('mock-c2-panel-1', 'listening', 'How should Siobhan\'s first two words be understood?', ["As sincere enthusiasm, which she then limits by questioning the hub's location","As sarcasm, which she then qualifies by saying she is not against modernisation","As sarcasm aimed at the chair, whom she suspects of supporting the council","As a joke showing that she has not yet taken the council's plan seriously"], 1, '"Thrilled, obviously" is ironic; she immediately clarifies her actual position.', 2),
        M('mock-c2-panel-2', 'listening', 'What is Siobhan\'s main objection to the plan?', ["Digital services cannot replace the coding clubs the branches already run.","The hub's location will exclude people the local branches currently serve.","The council has not been modernising the branches quickly enough.","Staff in the branches were not consulted before the plan was made."], 1, 'A hub "three bus rides away" does not serve those who use the branch "at the end of their street".', 2),
        M('mock-c2-panel-3', 'listening', 'What does Siobhan imply about the figures Raj mentions?', ["They are accurate, and they show that the branches are no longer needed.","They have been selected in a way that ignores important uses of the libraries.","They have been deliberately exaggerated by the council in order to justify closing the branches.","They are out of date, because usage has started to rise again recently."], 1, '"It\'s interesting which numbers get chosen" suggests selective measurement.', 3),
        M('mock-c2-panel-4', 'listening', 'Why does Siobhan mention that the council requires people to apply online?', ["To praise the council for moving its services online so efficiently","To point out the irony that the council creates a need it now overlooks","To argue that benefits claims should go back to being made on paper","To explain why the number of book loans at the three branches has been falling for years"], 1, 'The council\'s own policy drives people to the library for help, yet it ignores this use.', 3),
        M('mock-c2-panel-5', 'listening', 'Raj\'s final comment suggests that the core disagreement is really about…', ["whether the new hub can be made accessible to everyone","who should fund the libraries' unmeasured social functions","whether falling book loans justify closing the branches","how the libraries' social role should be measured in future"], 1, '"Who pays for the parts nobody measures."', 2)
      ]
    },
    {
      id: 'talk', skill: 'listening', title: 'Part 3B · Listening: a farewell talk',
      instructions: 'Listen to an editor giving a short farewell talk to colleagues. Choose the best answer. Much of what she means is implied rather than stated.',
      script: [
        { speaker: 'Margaret', accent: 'en-GB', text: 'Thank you. I\'ve been asked to say a few words, which, as anyone who has worked with me knows, is a request I have always treated as a starting point for negotiation.' },
        { speaker: 'Margaret', accent: 'en-GB', text: 'When I joined this company, we published books. We now, I\'m told, deliver content solutions. I\'m sure the books haven\'t noticed the difference, but I have.' },
        { speaker: 'Margaret', accent: 'en-GB', text: 'I don\'t want to be one of those people who think everything was better in the past. Much of it was worse. The coffee was worse. The pay, in some departments, was considerably worse, though I note that the departments in question have changed less than one might hope.' },
        { speaker: 'Margaret', accent: 'en-GB', text: 'What has changed is the way we talk. We used to say, this chapter doesn\'t work. Now we say, there may be an opportunity to revisit the narrative architecture. Both mean the same thing, but only one of them gets the chapter fixed by Friday.' },
        { speaker: 'Margaret', accent: 'en-GB', text: 'I\'m told the new style is kinder. Perhaps. But in my experience writers are rarely hurt by clarity. What hurts them is discovering, six months later, that the gentle suggestion was in fact a final warning.' },
        { speaker: 'Margaret', accent: 'en-GB', text: 'So my parting advice to those of you staying on, for what it\'s worth, is modest: say what you mean, and then be kind about it. In that order. I gather it\'s not considered a scalable model.' }
      ],
      questions: [
        M('mock-c2-talk-1', 'listening', 'What does Margaret imply in her opening remark about being asked to speak?', ["She was only told about the speech at the last minute.","She usually speaks for longer than she is asked to.","She has always found it hard to say no to requests.","She expects the audience to interrupt and argue with her."], 1, 'Treating "a few words" as "a starting point for negotiation" humorously admits she talks at length.', 1),
        M('mock-c2-talk-2', 'listening', 'What does her comment about the company now delivering "content solutions" suggest?', ["The company now sells digital products and fewer printed books.","The change is mostly one of language, not substance, and she regrets it.","The new name describes what the company really does more accurately.","Authors have noticed the change and are unhappy with the new approach."], 1, '"The books haven\'t noticed the difference, but I have" implies the label changed, not the work.', 2),
        M('mock-c2-talk-3', 'listening', 'What is implied by her remark about pay in certain departments?', ["Pay in those departments has improved more than anywhere else.","Some long-standing pay inequalities have still not been fixed.","Pay was worse in the past, but it is now fair across the company.","Those departments have been reorganised many times since then."], 1, 'The departments "have changed less than one might hope": an understated criticism.', 3),
        M('mock-c2-talk-4', 'listening', 'What is her main criticism of current workplace language?', ["It is kinder to writers, but it makes editorial meetings and decisions take much longer.","Its indirectness delays clear feedback and can harm writers more in the end.","It is too direct, so writers feel hurt when their chapters are criticised.","It is too informal for a serious publishing company like theirs."], 1, 'Gentle suggestions that turn out to be "a final warning" are worse than clarity.', 2),
        M('mock-c2-talk-5', 'listening', 'Her last sentence, about a "scalable model", is best understood as…', ["a sincere suggestion that her advice be used across the company","an ironic dig at the company's corporate values and jargon","an admission that her advice would not work in a large company","a complaint that her advice was ignored when she was a manager"], 1, 'She borrows corporate jargon to suggest her simple, humane advice does not fit current priorities.', 3)
      ]
    }
  ],
  writing: [
    {
      id: 'mock-c2-w1', title: 'Writing 1 · Summary and evaluation essay',
      prompt: 'Read the two texts below. Write an essay that summarises and evaluates the key points in both texts, and gives your own view on the issue. Use your own words throughout.\n\nText 1: Unseen written exams remain the fairest way to assess university students. Everyone faces the same questions, under the same conditions, at the same time. As AI tools make it ever easier to produce polished coursework that a student did not write, the exam hall may be the last place where a degree certifies what its holder actually knows.\n\nText 2: The three-hour exam rewards a narrow set of abilities: speed, memory and composure under artificial pressure. Few professions ask anyone to produce their best thinking without notes, sources or time to reflect. Assessment should resemble the work graduates will actually do; if AI has made coursework harder to police, the answer is to redesign it, not to retreat to the exam hall.',
      minWords: 240, maxWords: 280, minutes: 50, genre: 'essay',
      keywords: ['exam', 'exams', 'assessment', 'coursework', 'fair', 'fairness', 'AI', 'students', 'university', 'pressure', 'memory', 'evaluate'],
      criteria: [
        'Content: summarises both texts accurately and concisely in your own words (no lifting of phrases), evaluates their assumptions, and develops an independent, nuanced position.',
        'Communicative achievement: formal, academic register held throughout; the reader is persuaded and fully informed; a summary-evaluation purpose is clear.',
        'Organisation: controlled, unobtrusive cohesion; paragraphs move logically from summary to evaluation to your own view.',
        'Language: sophisticated range (concession, hedging, nominal style, precise reporting verbs) with virtually no errors; rhythm varied for effect.'
      ]
    },
    {
      id: 'mock-c2-w2', title: 'Writing 2 · Review in a specified register',
      prompt: 'A serious cultural magazine has invited readers to submit reviews for a section called "Overrated or Underrated?". Write a review of a book, film, exhibition, building or public space you know well. Your review should be in a polished, wry, literary register (thoughtful but not stiff), give a clear evaluation, and consider who it is really for and why its reputation is or is not deserved.',
      minWords: 280, maxWords: 320, minutes: 50, genre: 'opinion',
      keywords: ['review', 'overrated', 'underrated', 'reputation', 'audience', 'deserved', 'recommend', 'film', 'book', 'exhibition'],
      criteria: [
        'Content: describes the work only as much as needed, gives a clear and justified evaluation, and addresses audience and reputation.',
        'Communicative achievement: sustains the requested wry, literary register; uses irony or understatement to engage the magazine\'s readers without becoming flippant.',
        'Organisation: an engaging opening, a developed middle and a memorable close; ideas linked with subtle, varied devices.',
        'Language: precise connotation, idiom and imagery; confident use of advanced structures (inversion, cleft sentences, concession) with virtually no errors.'
      ]
    }
  ],
  speaking: [
    {
      id: 'mock-c2-s1', title: 'Speaking 1 · Abstract discussion',
      instructions: 'Answer each question with a developed, nuanced response. Examine the wording of the question, consider more than one angle, and reach a position.',
      prepSeconds: 15, speakSeconds: 120,
      prompts: [
        'Is originality overrated in art, science or everyday life?',
        'Can a society be too tolerant? Where, if anywhere, should the line be drawn?',
        'Does the language we speak shape how we think, or merely reflect it?'
      ]
    },
    {
      id: 'mock-c2-s2', title: 'Speaking 2 · Long turn on a quotation',
      instructions: 'Choose ONE statement. Explain how you interpret it, discuss how far you agree, and support your view with examples. Speak for about three minutes.',
      prepSeconds: 60, speakSeconds: 180,
      prompts: [
        '"Every convenience is paid for, eventually, in a currency we did not notice we were spending."',
        '"A tradition is simply an argument that people have stopped noticing."',
        '"We praise honesty in general and punish it in particular."'
      ]
    },
    {
      id: 'mock-c2-s3', title: 'Speaking 3 · Responding to challenges',
      instructions: 'Each prompt challenges a position you have taken. Respond to the counterargument directly: concede what is fair, rebut what is not, and refine your view.',
      prepSeconds: 15, speakSeconds: 90,
      prompts: [
        'Someone says your view is really just nostalgia dressed up as principle. How do you respond?',
        'Isn\'t "nuance" often just a sophisticated way of avoiding commitment?',
        'If experts so often disagree with each other, why should anyone defer to experts at all?'
      ]
    }
  ]
};
