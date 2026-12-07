import type { Topic, TQ, TSkill } from './types';
// LEVEL UP · C2 topics. Original LEVEL UP material (not official CEFR, Cambridge or IELTS content).

type D = 1 | 2 | 3;
const M = (id: string, skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D): TQ => ({ id, skill, type: 'mcq', q, options, answer, explain, difficulty });
const G = (id: string, skill: TSkill, q: string, answer: string[], explain: string, difficulty: D): TQ => ({ id, skill, type: 'gap', q, answer, explain, difficulty });
const O = (id: string, skill: TSkill, q: string, words: string[], answer: string[], explain: string, difficulty: D): TQ => ({ id, skill, type: 'order', q, words, answer, explain, difficulty });
const E = (id: string, skill: TSkill, q: string, options: string[], answer: number, explain: string, difficulty: D): TQ => ({ id, skill, type: 'error', q, options, answer, explain, difficulty });

export const TOPICS: Topic[] = [
  // ───────────────────────────── 1 · Sophisticated Academic Texts
  {
    id: 'c2-academic', level: 'C2', n: 1, title: 'Sophisticated Academic Texts',
    objective: 'By the end you can follow dense academic prose with ease, recognise how nominal style shapes meaning and stance, and judge precisely how strongly an author commits to a claim.',
    vocab: [
      { w: 'tenable', m: 'able to be defended or maintained (a tenable position)' },
      { w: 'untenable', m: 'impossible to defend any longer' },
      { w: 'posit', m: 'put forward an idea as a basis for argument' },
      { w: 'purport to', m: 'claim to (often falsely): a study that purports to show…' },
      { w: 'corroborate', m: 'confirm with further evidence' },
      { w: 'conflate', m: 'wrongly treat two different things as one' },
      { w: 'salient', m: 'most noticeable or important' },
      { w: 'attenuate', m: 'make weaker or less intense' },
      { w: 'cogent', m: 'clear, logical and convincing' },
      { w: 'problematise', m: 'present something accepted as open to question' },
      { w: 'the burden of proof', m: 'the duty to show that a claim is true' }
    ],
    grammar: {
      title: 'Nominal style vs verbal style',
      text: 'Academic English often turns processes (verbs) into things (nouns): "prices rose sharply" becomes "the sharp rise in prices". Nominal style packs information densely, lets writers make processes the subject of a sentence, and can hide who did what. Skilled readers "unpack" nominal groups back into clauses; skilled writers use nominalisation where it helps and avoid stacking so many nouns that agency disappears.',
      ex: [
        'Verbal: Because the government delayed the decision, investors grew nervous.',
        'Nominal: The government\'s delay in reaching a decision unsettled investors.',
        'Over-nominal: The implementation of the optimisation of resource allocation was undertaken.',
        'Unpacked: Managers decided how to share resources more efficiently.'
      ]
    },
    examples: [
      'The study purports to demonstrate a causal link, but its design permits only correlation.',
      'Such an interpretation rests on a conflation of measurement with prioritisation.',
      'The authors posit that the decline reflects a change in reporting rather than in behaviour.',
      'Her critique does not render the original thesis untenable, but it does attenuate its force.'
    ],
    practice: [
      M('c2-academic-p1', 'grammar', 'Which is the most natural nominal version of "Because the regulator intervened late, the losses grew"?', ['The regulator\'s late intervention compounded the losses.', 'The regulator intervened late, which is why the losses were growing.', 'Lateness of intervening by the regulator was growing the losses.', 'The losses, because of the regulator, grew late.'], 0, 'The process "intervened late" becomes the noun phrase "late intervention", which can then act as the subject.', 1),
      M('c2-academic-p2', 'vocab', 'A paper that "purports to" prove something…', ['claims to prove it, and the writer may doubt the claim', 'definitely proves it', 'refuses to prove it', 'has been proved by others'], 0, '"Purport to" reports a claim and often signals scepticism about whether it is justified.', 2),
      G('c2-academic-p3', 'vocab', 'Two independent studies ___ the original finding, so it is now widely accepted. (confirm with further evidence)', ['corroborate', 'corroborated'], '"Corroborate" = support or confirm with additional evidence.', 1),
      E('c2-academic-p4', 'grammar', 'The proliferation of indices have been interpreted as a shift away from growth.', ['The proliferation', 'of indices have been', 'interpreted as', 'a shift away from growth'], 1, 'The head noun is "proliferation" (singular), so: "of indices has been".', 2),
      O('c2-academic-p5', 'grammar', 'Build the nominal-style sentence.', ['Their failure', 'to consult', 'residents', 'prompted', 'widespread criticism'], ['Their failure to consult residents prompted widespread criticism'], 'The nominal group "Their failure to consult residents" is the subject of "prompted".', 2),
      M('c2-academic-p6', 'vocab', 'If a point is the most "salient" in an argument, it is…', ['the most prominent or important', 'the most salty or bitter', 'hidden and secondary', 'the most recent'], 0, '"Salient" = standing out; most relevant or noticeable.', 1)
    ],
    test: {
      reading: {
        title: 'Abstract: On the measurement of wellbeing',
        text: `The proliferation of national wellbeing indices over the past two decades has been widely interpreted as evidence of a shift away from gross domestic product as the sole arbiter of progress. Such an interpretation, however, rests on a conflation of measurement with prioritisation. That governments now collect data on life satisfaction does not, in itself, demonstrate that such data inform policy; indeed, the available evidence suggests that the indices are cited far more frequently in ministerial speeches than in budgetary documents.

This paper posits that wellbeing measurement has functioned less as a corrective to economic orthodoxy than as a means of attenuating criticism of it. We do not claim that the indices are without value. Rather, we argue that their value has been assumed rather than demonstrated, and that the burden of proof ought to rest with those who credit them with transformative effects.`
      },
      listening: {
        title: 'Lecture extract: reading a paper critically',
        script: [
          { speaker: 'Professor Hale', accent: 'en-GB', text: 'Let me start with a confession. When I first read the paper we\'re discussing today, I thought it was rather brilliant. I\'ve since revised that view, though perhaps not as far as some of my colleagues would like.' },
          { speaker: 'Professor Hale', accent: 'en-GB', text: 'The authors claim that their data corroborate the hypothesis. Corroborate is a strong verb. What the data actually show is that the hypothesis hasn\'t been falsified, which, as you\'ll appreciate, is a rather more modest achievement.' },
          { speaker: 'Student', accent: 'en-GB', text: 'So are you saying the conclusions are untenable?' },
          { speaker: 'Professor Hale', accent: 'en-GB', text: 'Untenable is your word, not mine. I\'d say they\'re premature. And the prose doesn\'t help. When every process becomes a noun, the implementation of the optimisation of the allocation, it becomes remarkably hard to see who did what to whom.' }
        ]
      },
      questions: [
        M('c2-academic-t1', 'reading', 'What is the authors\' central claim in the abstract?', ["Wellbeing indices have largely replaced GDP as the main guide to government spending.","Wellbeing indices have mainly softened criticism of economic orthodoxy rather than changed policy.","Wellbeing indices are too unreliable statistically to be used in any serious policy work.","Wellbeing indices are valuable, but governments have not yet collected enough reliable data on them."], 1, 'The paper "posits" that measurement functioned "less as a corrective… than as a means of attenuating criticism".', 2),
        M('c2-academic-t2', 'reading', 'The phrase "a conflation of measurement with prioritisation" implies that the usual interpretation…', ["treats the fact of collecting data as proof that the data are given priority","measures life satisfaction in ways that reflect the government's own priorities","gives economic data priority over wellbeing data when the two are compared","confuses two different statistical methods for measuring national progress"], 0, 'To conflate is to treat two things as one: collecting data (measurement) is mistaken for acting on it (prioritisation).', 3),
        M('c2-academic-t3', 'reading', 'What is the function of the sentence "We do not claim that the indices are without value"?', ["It quietly withdraws the paper's main argument about the indices.","It pre-empts a likely misreading by limiting the scope of the claim.","It introduces new evidence suggesting that the indices have, in fact, changed some policies.","It shifts the burden of proof onto the critics of the indices."], 1, 'It is a concession that narrows the claim: the problem is unproven value, not zero value.', 2),
        M('c2-academic-t4', 'listening', 'How has the lecturer\'s view of the paper developed?', ["She disliked it at first but has slowly come round to its arguments.","She admired it at first and is now more critical, though not dismissive.","She still finds it brilliant, despite her colleagues' strong objections.","She admired it at first but now rejects it as firmly as her colleagues."], 1, 'She "thought it was rather brilliant", has "revised that view", but "not as far as some of my colleagues would like".', 2),
        M('c2-academic-t5', 'listening', 'Why does the lecturer comment on the verb the authors chose?', ["It is grammatically incorrect.","It overstates what the evidence shows.","It is too informal for a journal.","It understates a strong result that the data clearly support."], 1, 'Not being falsified is "a rather more modest achievement" than being corroborated.', 2),
        M('c2-academic-t6', 'listening', 'When the lecturer replies to the student\'s question about the conclusions, she…', ["accepts the student's word but suggests it applies only to the prose","distances herself from a stronger judgement than she wishes to make","accuses the student of misquoting what she said earlier in the lecture","avoids giving an opinion, as the paper is still being discussed"], 1, '"___ is your word, not mine" rejects "untenable" in favour of the milder "premature".', 3),
        M('c2-academic-t7', 'listening', 'What is her objection to the authors\' prose style?', ["Its many short sentences make the argument feel disconnected.","Its heavy nominalisation obscures who performed the actions.","Its frequent use of personal pronouns makes it too informal.","Its technical vocabulary is too specialised for most readers."], 1, 'Stacked nouns make it "hard to see who did what to whom": agency is hidden.', 2),
        M('c2-academic-t8', 'vocab', 'In light of the new data, her original position is no longer ___.', ['tenable', 'tenacious', 'tenuous', 'tentative'], 0, '"Tenable" = defensible. "Tenuous" means weak/slight, "tenacious" persistent, "tentative" provisional.', 1),
        M('c2-academic-t9', 'vocab', 'To ___ two distinct concepts is to treat them, wrongly, as the same thing.', ['conflate', 'collate', 'corroborate', 'concede'], 0, '"Conflate" = merge two different things into one. "Collate" = collect and compare.', 1),
        G('c2-academic-t10', 'vocab', 'The argument is ___: tightly reasoned, clearly expressed and hard to resist. (c____)', ['cogent'], '"Cogent" = clear, logical and convincing.', 2),
        M('c2-academic-t11', 'vocab', 'An essay that "problematises" the idea of progress…', ["shows that an apparently simple idea is open to question","offers practical solutions to the problems progress causes","argues that real progress has never actually taken place","describes the problems of progress in chronological order"], 0, 'To problematise is to treat something taken for granted as questionable.', 3),
        E('c2-academic-t12', 'grammar', 'The implementation of the reforms have resulted in a significant reduction in waiting times.', ['The implementation of', 'the reforms have resulted', 'in a significant', 'reduction in waiting times'], 1, 'The subject is "The implementation" (singular): "the reforms has resulted".', 2),
        M('c2-academic-t13', 'grammar', 'Which sentence "unpacks" the nominal group "the government\'s abandonment of the target"?', ['The government gave up the target.', 'The target was government-abandoning.', 'Abandoning governments had targets.', 'The target abandoned the government.'], 0, 'The noun "abandonment" corresponds to the verb "abandon/give up"; "the government" is its agent.', 1),
        G('c2-academic-t14', 'grammar', 'Verbal: "The committee refused to acknowledge the problem, which damaged its credibility." Nominal: "The committee\'s ___ to acknowledge the problem damaged its credibility."', ['refusal', 'failure', 'reluctance', 'unwillingness'], 'The verb clause becomes a noun phrase headed by a noun such as "refusal".', 2),
        O('c2-academic-t15', 'grammar', 'Build the nominal-style sentence.', ['The sharp rise', 'in interest rates', 'led to', 'a marked fall', 'in borrowing'], ['The sharp rise in interest rates led to a marked fall in borrowing'], 'Two nominal groups ("rise in…", "fall in…") linked by a causal verb: typical academic style.', 3)
      ]
    },
    task: { kind: 'writing', minWords: 150, prompt: 'Write a 150–200 word abstract for an imaginary study on a topic you know well. Use nominal style where it helps, but keep agency clear in at least two sentences. Include one sentence that limits the scope of your claim.', checklist: ['I used at least three nominal groups (e.g. "the rapid expansion of…").', 'It is always clear who did what; no sentence is a pile of nouns.', 'I included a scope-limiting sentence ("We do not claim that…").', 'I used at least three words from this topic precisely (e.g. posit, corroborate, tenable).'] }
  },

  // ───────────────────────────── 2 · Advanced Literary Analysis
  {
    id: 'c2-literary', level: 'C2', n: 2, title: 'Advanced Literary Analysis',
    objective: 'By the end you can analyse narrative voice, symbolism and tone in literary prose, and use inversion and fronting to write critical commentary with emphasis and control.',
    vocab: [
      { w: 'unreliable narrator', m: 'a narrator whose account the reader cannot fully trust' },
      { w: 'free indirect discourse', m: 'narration that slips into a character\'s thoughts without quotation marks' },
      { w: 'foreshadowing', m: 'hints of what will happen later' },
      { w: 'bathos', m: 'a sudden, often comic drop from the serious to the trivial' },
      { w: 'pathos', m: 'the quality that makes readers feel pity or sadness' },
      { w: 'elegiac', m: 'mournful, expressing sorrow for something lost' },
      { w: 'ambivalence', m: 'having mixed or contradictory feelings' },
      { w: 'subvert', m: 'undermine an expectation or convention' },
      { w: 'motif', m: 'a recurring image or idea in a work' },
      { w: 'denouement', m: 'the final part of a story, where things are resolved' },
      { w: 'understated', m: 'expressed with restraint, so the effect is quieter but often stronger' }
    ],
    grammar: {
      title: 'Advanced inversion and fronting',
      text: 'For emphasis, critics often move an element to the front of the sentence. After fronted negative or restrictive expressions (Rarely, Not once, Only then, Little, Nowhere) the auxiliary comes before the subject. With "So + adjective" and "Such + be" the verb is also inverted. Fronted participles and adverbials of place can invert the full verb ("Gone are…", "Beneath the surface lies…").',
      ex: [
        'Rarely has a narrator been so disarmingly honest about her own dishonesty.',
        'Not once does the author tell us what the letter contained.',
        'So pervasive is the imagery of water that the drought feels like a betrayal.',
        'Gone are the omniscient narrators of the Victorian novel; in their place stand voices that doubt themselves.'
      ]
    },
    examples: [
      'The ending subverts our expectation that suffering will be rewarded with insight.',
      'Only on a second reading does the reader notice how carefully the clock motif is placed.',
      'The tone is elegiac without ever tipping into sentimentality.',
      'Such is the narrator\'s ambivalence that we cannot tell whether she is relieved or bereft.'
    ],
    practice: [
      G('c2-literary-p1', 'grammar', 'Not once ___ the narrator admit her own part in the quarrel.', ['does', 'did'], 'Fronted "Not once" triggers inversion: auxiliary + subject.', 1),
      M('c2-literary-p2', 'vocab', 'A sudden drop from the solemn to the ridiculous, such as a funeral speech ending with a joke about parking, is…', ['bathos', 'pathos', 'catharsis', 'hubris'], 0, 'Bathos = an anticlimactic fall from the elevated to the trivial.', 1),
      O('c2-literary-p3', 'grammar', 'Build the sentence with inversion.', ['Rarely', 'has a novel', 'divided', 'critics', 'so sharply'], ['Rarely has a novel divided critics so sharply'], '"Rarely" at the front is followed by auxiliary "has" + subject.', 2),
      M('c2-literary-p4', 'vocab', '"She would not cry. Not here, not in front of him." This narration, which gives the character\'s thoughts without quotation marks, is…', ['free indirect discourse', 'direct speech', 'an epigraph', 'a soliloquy'], 0, 'Free indirect discourse blends the character\'s voice into third-person narration.', 2),
      E('c2-literary-p5', 'grammar', 'Only on the final page the reader realises who has been speaking.', ['Only on the final page', 'the reader realises', 'who has been', 'speaking'], 1, 'After fronted "Only on…" we need inversion: "does the reader realise".', 2)
    ],
    test: {
      reading: {
        title: 'Story extract: The removal',
        text: `Mrs Ashdown had always maintained that the house was too large for one person, and she said so again on the morning the removal men came, standing in the hallway in her good coat as though she were the one being collected.

The men were kind in the way of people who are paid by the hour. They wrapped the clock, which had not worked since 1987, in three layers of blanket. She did not tell them it was broken. It seemed important, somehow, that it should arrive safely wherever it was going, and that someone should go on believing it was worth the trouble.

When the van had gone she walked through the rooms one last time, noting with satisfaction how much bigger they looked empty. She had been right, then. It was a small comfort, and she held on to it all the way to the station.`
      },
      listening: {
        title: 'Radio review: two critics on a new novel',
        script: [
          { speaker: 'Helen', accent: 'en-GB', text: 'What struck me about the ending is how little happens. After four hundred pages of foreshadowing, the denouement is a man buying a sandwich.' },
          { speaker: 'Liam', accent: 'en-GB', text: 'Which some readers will find bathetic, and I think that\'s precisely the point. The whole book refuses the idea that suffering pays off in revelation.' },
          { speaker: 'Helen', accent: 'en-GB', text: 'I\'d accept that if the narrator weren\'t so obviously unreliable. We\'re never sure whether the calm at the end is peace or simply exhaustion.' },
          { speaker: 'Liam', accent: 'en-GB', text: 'But isn\'t that ambivalence the achievement? Not once does the author tell us which it is.' },
          { speaker: 'Helen', accent: 'en-GB', text: 'Perhaps. I just wish I didn\'t suspect that the ambiguity was less a choice than a failure of nerve.' }
        ]
      },
      questions: [
        M('c2-literary-t1', 'reading', '"The men were kind in the way of people who are paid by the hour" suggests their kindness was…', ["deeply personal, as if they had known her for years","professional and somewhat impersonal","hurried, because they wanted to finish quickly","motivated mainly by pity for an elderly woman"], 1, 'The comparison implies a courteous but detached, transactional kindness.', 2),
        M('c2-literary-t2', 'reading', 'Why does Mrs Ashdown not mention that the clock is broken?', ["She has forgotten that it stopped working many years ago.","She hopes the men will have it repaired at the new house.","She wants something she values, like herself, to seem worth the trouble.","She fears the men would refuse to wrap and carry a clock that no longer works at all."], 2, 'The clock becomes a symbol: she wants "someone" to go on believing it is worth protecting.', 3),
        M('c2-literary-t3', 'reading', 'The image "as though she were the one being collected" mainly suggests that she…', ["is eager to leave a house she has always disliked","feels like an object being moved rather than a person in control","wants to look her best for the people at her new home","expects the removal men to drive her to the station"], 1, 'She is likened to the furniture: the move is happening to her.', 2),
        M('c2-literary-t4', 'reading', 'How would you best describe the tone of the final paragraph?', ["Quietly triumphant: she is pleased the house has finally been sold","Understated pathos: she clings to being right as a consolation for loss","Openly bitter: she resents being forced to leave the house where she raised her family","Neutral and detached: the narrator simply records what happens"], 1, '"A small comfort… she held on to it" quietly reveals grief beneath the satisfaction.', 3),
        M('c2-literary-t5', 'listening', 'What does Helen find remarkable about the novel\'s ending?', ["It is extremely violent.","It is an anticlimax after so much build-up.","It finally reveals who the narrator really is.","It is longer than the rest of the book."], 1, 'After "four hundred pages of foreshadowing", the ending is trivial: an anticlimax.', 1),
        M('c2-literary-t6', 'listening', 'How does Liam regard the bathos of the ending?', ["As a flaw that the author should have corrected","As a deliberate subversion of readers' expectations","As a sign that the narrator cannot be trusted","As a weakness he admits but finds forgivable"], 1, 'He thinks it is "precisely the point": the book rejects suffering leading to revelation.', 2),
        M('c2-literary-t7', 'listening', 'Helen\'s final remark implies that she suspects the ambiguity is…', ["the book's greatest strength, as Liam has argued","an evasion by the author rather than a deliberate choice","the result of the narrator being too exhausted to explain","a decision that most readers will find frustrating"], 1, '"Less a choice than a failure of nerve" = the author avoided committing.', 3),
        M('c2-literary-t8', 'listening', 'On what point do the two critics agree?', ["The ending fails because nothing important happens.","The narrator's final state is left unresolved.","The novel is too short.","The narrator is completely reliable."], 1, 'Both note we never learn whether the calm is peace or exhaustion; they disagree on whether that is good.', 2),
        G('c2-literary-t9', 'grammar', 'So pervasive ___ the imagery of water in the novel that the drought in the last chapter feels like a betrayal.', ['is'], '"So + adjective" fronted is followed by inversion: "So pervasive is the imagery…".', 2),
        M('c2-literary-t10', 'grammar', '___ the protagonist\'s isolation that even her letters go unanswered.', ['Such is', 'So is', 'As such is', 'Such that is'], 0, '"Such is + noun + that…" is the inverted pattern for emphasis.', 2),
        M('c2-literary-t11', 'grammar', 'Gone ___ the omniscient narrators of the Victorian novel; in their place stand voices that doubt themselves.', ['are', 'is', 'has', 'does'], 0, 'Fronted participle "Gone" + full inversion with "be": "Gone are the narrators" (plural subject).', 1),
        E('c2-literary-t12', 'grammar', 'Little the reader suspects that the gardener has been narrating all along.', ['Little the reader suspects', 'that the gardener', 'has been narrating', 'all along'], 0, 'Fronted negative "Little" needs inversion: "Little does the reader suspect".', 3),
        G('c2-literary-t13', 'vocab', 'The novel\'s ___ tone, mournful yet tender, suits its subject: the loss of a childhood home. (e_______)', ['elegiac'], '"Elegiac" = expressing sorrow for something lost.', 2),
        M('c2-literary-t14', 'vocab', 'A recurring image, such as a stopped clock that appears in several chapters, is best called a…', ['motif', 'denouement', 'pathos', 'prologue'], 0, 'A motif is a repeated image or idea that gathers meaning across a work.', 1),
        M('c2-literary-t15', 'vocab', 'Which describes a narrator whose account we have good reason to doubt?', ['unreliable', 'omniscient', 'elegiac', 'objective'], 0, 'An unreliable narrator\'s version of events is compromised by bias, ignorance or deceit.', 1)
      ]
    },
    task: { kind: 'writing', minWords: 180, prompt: 'Write a 180–220 word critical commentary on the "removal" extract (or a passage you know). Discuss narrative voice and one symbol, and comment on tone. Use at least two different inversion or fronting patterns.', checklist: ['I commented on voice, a symbol and tone, with brief quotations.', 'I used at least two inversion/fronting patterns correctly (e.g. "Not once does…", "Such is…").', 'I interpreted rather than retold the plot.', 'I used precise critical vocabulary (e.g. understated, motif, pathos).'] }
  },

  // ───────────────────────────── 3 · Nuances of Meaning
  {
    id: 'c2-nuance', level: 'C2', n: 3, title: 'Nuances of Meaning',
    objective: 'By the end you can distinguish near-synonyms by connotation, recognise attitude hidden in word choice, and grade adjectives precisely with suitable adverbs.',
    vocab: [
      { w: 'frugal / stingy', m: 'both spend little; frugal approves, stingy criticises' },
      { w: 'steadfast / obstinate', m: 'both refuse to change; steadfast is admirable, obstinate is annoying' },
      { w: 'inquisitive / nosy', m: 'curious (positive) vs too interested in others\' business (negative)' },
      { w: 'slender / scrawny', m: 'attractively thin vs unhealthily thin' },
      { w: 'candid / blunt', m: 'honest (approving) vs honest but tactless' },
      { w: 'renowned / notorious', m: 'famous for good things vs famous for bad things' },
      { w: 'discerning / fussy', m: 'having good judgement vs hard to please' },
      { w: 'assertive / pushy', m: 'confident in a good way vs too forceful' },
      { w: 'connotation', m: 'the feeling or attitude a word carries beyond its basic meaning' },
      { w: 'damn with faint praise', m: 'criticise by praising in a weak, unenthusiastic way' }
    ],
    grammar: {
      title: 'Grading adjectives precisely',
      text: 'Gradable adjectives (cold, interesting, disappointed) combine with very, fairly, rather, slightly, mildly, decidedly. Non-gradable or extreme adjectives (freezing, essential, exhausted, ridiculous) combine with absolutely, utterly, completely, totally, but not with very. Choosing a weak adverb (faintly, mildly, somewhat) or a double negative (not entirely without merit) is a common way to signal reservation politely.',
      ex: [
        'The results were absolutely astonishing. (not "very astonishing")',
        'I was mildly disappointed, but not enough to complain.',
        'Her tone was decidedly cool.',
        'The plan is not entirely without merit. (= it has a little merit, at best)'
      ]
    },
    examples: [
      'He described himself as frugal; his flatmates preferred the word stingy.',
      'The review called the novel "competent", which is damning it with faint praise.',
      'She is renowned for her research and, among students, notorious for her deadlines.',
      'I found the lecture faintly patronising, though perfectly clear.'
    ],
    practice: [
      M('c2-nuance-p1', 'vocab', 'Which word praises someone for spending carefully?', ['frugal', 'stingy', 'miserly', 'tight-fisted'], 0, 'Only "frugal" is approving; the others criticise meanness.', 1),
      M('c2-nuance-p2', 'grammar', 'The view from the summit was ___ breathtaking.', ['absolutely', 'very', 'fairly', 'slightly'], 0, '"Breathtaking" is an extreme adjective, so it takes "absolutely", not "very/fairly/slightly".', 1),
      G('c2-nuance-p3', 'vocab', 'The hotel was ___ for its rude staff and was eventually closed. (famous for bad reasons)', ['notorious'], '"Notorious" = well known for something bad.', 1),
      E('c2-nuance-p4', 'grammar', 'The funding was very essential to the project\'s survival.', ['The funding was', 'very essential', 'to the project\'s', 'survival'], 1, '"Essential" is non-gradable: use "absolutely essential" or just "essential".', 2),
      M('c2-nuance-p5', 'vocab', 'Calling a colleague "obstinate" rather than "steadfast" shows that the speaker…', ['disapproves of his refusal to change his mind', 'admires his loyalty', 'thinks he is undecided', 'thinks he is dishonest'], 0, 'Both words mean unwilling to change, but "obstinate" carries disapproval.', 2)
    ],
    test: {
      listening: {
        title: 'Conversation: first impressions of a consultant',
        script: [
          { speaker: 'Priya', accent: 'en-GB', text: 'So, what did you make of the new consultant?' },
          { speaker: 'Tom', accent: 'en-GB', text: 'Well, he\'s certainly confident. I\'d stop short of saying arrogant.' },
          { speaker: 'Priya', accent: 'en-GB', text: 'That\'s a very careful sentence.' },
          { speaker: 'Tom', accent: 'en-GB', text: 'It\'s a careful week. Restructuring, you know. He described our budget as modest, which I took to mean embarrassing.' },
          { speaker: 'Priya', accent: 'en-GB', text: 'To be fair, he called my report thought-provoking.' },
          { speaker: 'Tom', accent: 'en-GB', text: 'Ah. In consultant language that sits somewhere between wrong and long.' },
          { speaker: 'Priya', accent: 'en-GB', text: 'I\'ll choose to take it as a compliment. Faintly.' }
        ]
      },
      questions: [
        M('c2-nuance-t1', 'listening', 'What is Tom\'s real opinion of the consultant?', ["He is shy, though he hides it behind a confident manner.","He is self-assured to a degree that borders on arrogance.","He is plainly arrogant, though Tom is too polite to say so.","He is confident in a way Tom finds genuinely likeable."], 1, '"Certainly confident… I\'d stop short of saying arrogant" implies he is close to it.', 2),
        M('c2-nuance-t2', 'listening', 'Why does Tom say "It\'s a careful week"?', ["He is tired after a long week and wants to avoid more work.","The situation at work makes it wise to be cautious about what he says.","He has been told to be careful with spending until the restructuring ends.","He wants Priya to know he has been choosing his words to amuse her."], 1, 'He mentions restructuring: open criticism could be risky.', 2),
        M('c2-nuance-t3', 'listening', 'How does Tom interpret the consultant\'s word for the budget?', ["As a genuine compliment on careful spending","As a polite word hiding a much harsher judgement","As a hint that the team will need more money","As a neutral technical term describing a small but sensible budget"], 1, 'He "took it to mean embarrassing": "modest" was a euphemism.', 1),
        M('c2-nuance-t4', 'listening', 'What does Tom suggest about the comment on Priya\'s report?', ["It was sincere praise that Tom finds hard to believe.","It was probably a polite way of being critical.","It meant the report raised several useful questions.","It was a criticism of the report's length only."], 1, '"Somewhere between wrong and long" = the vague praise hides criticism.', 2),
        M('c2-nuance-t5', 'listening', 'Priya\'s final word, "Faintly", shows that she…', ["is genuinely pleased with the consultant's praise","accepts the compliment only with considerable doubt","has decided to ignore Tom's cynical interpretation","is quietly annoyed with Tom for spoiling the moment"], 1, 'She will take it as a compliment, but only weakly: she shares Tom\'s scepticism.', 3),
        M('c2-nuance-t6', 'vocab', 'She\'s wonderfully ___: she always asks thoughtful questions about how things work.', ['inquisitive', 'nosy', 'prying', 'meddlesome'], 0, 'Only "inquisitive" is positive; the others suggest unwelcome interest in others\' affairs.', 1),
        M('c2-nuance-t7', 'vocab', 'A ___ assessment is honest in a way the speaker approves of; a blunt one may be honest but tactless.', ['candid', 'curt', 'brusque', 'terse'], 0, '"Candid" = frank and sincere (approving). The others suggest rudeness or shortness.', 2),
        M('c2-nuance-t8', 'vocab', 'Which pair describes the same person first neutrally, then disapprovingly?', ['thin → scrawny', 'slim → slender', 'thin → slender', 'skinny → svelte'], 0, '"Thin" is neutral; "scrawny" adds disapproval. The others move towards approval.', 3),
        G('c2-nuance-t9', 'vocab', 'Describing a film as merely "competent" is a classic way to damn it with ___ praise.', ['faint'], 'The idiom is "damn with faint praise".', 2),
        M('c2-nuance-t10', 'vocab', 'A ___ diner notices fine differences in quality; a fussy one simply complains about everything.', ['discerning', 'discerned', 'discreet', 'discrete'], 0, '"Discerning" = showing good judgement. "Discreet" = careful not to reveal; "discrete" = separate.', 2),
        M('c2-nuance-t11', 'grammar', 'The heating had broken and the office was ___ freezing.', ['absolutely', 'very', 'fairly', 'a little'], 0, '"Freezing" is extreme: use "absolutely", not "very/fairly/a little".', 1),
        G('c2-nuance-t12', 'grammar', 'I was ___ disappointed by the sequel: a little, but certainly not enough to ask for a refund. (one weak adverb, starts with m)', ['mildly'], 'A weak adverb such as "mildly" grades the gradable adjective "disappointed".', 1),
        O('c2-nuance-t13', 'grammar', 'Build the cautious, understated judgement.', ['The plan', 'is not', 'entirely', 'without', 'merit'], ['The plan is not entirely without merit'], 'The double negative "not entirely without merit" signals a weak, reserved compliment.', 2),
        E('c2-nuance-t14', 'grammar', 'After the marathon she felt very exhausted but extremely proud.', ['After the marathon', 'she felt very exhausted', 'but extremely', 'proud'], 1, '"Exhausted" is extreme/non-gradable: "absolutely/utterly exhausted", not "very exhausted".', 3),
        G('c2-nuance-t15', 'grammar', '"Utterly" normally combines with ___ adjectives such as "ridiculous" or "exhausted", not with ordinary gradable ones like "interesting". (one word, starts with e)', ['extreme'], 'Intensifiers like utterly/absolutely go with extreme (non-gradable) adjectives.', 3)
      ]
    },
    task: { kind: 'writing', minWords: 150, prompt: 'Write two short references (75–100 words each) for the same imaginary colleague: one warmly approving, one that is polite on the surface but signals reservations through word choice. Do not state your opinion directly in the second one.', checklist: ['I used at least four near-synonym pairs with contrasting connotations.', 'The second reference hints at criticism through faint praise or weak adverbs only.', 'All adverb + adjective combinations are natural (no "very essential").', 'Both references are polite and plausible in a workplace.'] }
  },

  // ───────────────────────────── 4 · Rhetoric and Persuasion
  {
    id: 'c2-rhetoric', level: 'C2', n: 4, title: 'Rhetoric and Persuasion',
    objective: 'By the end you can identify rhetorical devices and fallacies in speeches and commentary, explain how they persuade, and use parallel structures to build your own persuasive argument.',
    vocab: [
      { w: 'tricolon', m: 'a series of three parallel elements: "education, opportunity and dignity"' },
      { w: 'anaphora', m: 'repeating words at the start of successive clauses' },
      { w: 'antithesis', m: 'placing contrasting ideas in balanced structures' },
      { w: 'chiasmus', m: 'reversing the order of words in a second phrase: "eat to live, not live to eat"' },
      { w: 'litotes', m: 'understatement using a negative: "not bad" = good' },
      { w: 'apophasis', m: 'mentioning something by saying you will not mention it' },
      { w: 'ethos / pathos / logos', m: 'appeals to credibility / emotion / reason' },
      { w: 'ad hominem', m: 'attacking the person instead of the argument' },
      { w: 'straw man', m: 'misrepresenting an opponent\'s view to defeat it easily' },
      { w: 'rhetorical question', m: 'a question asked for effect, not for an answer' }
    ],
    grammar: {
      title: 'Parallelism and balanced structures',
      text: 'Persuasive writing relies on grammatical parallelism: items in a list or contrast share the same form (to inform, to challenge, to inspire). Balanced frames include "not X but Y", "It is not that… but that…", "The more…, the more…" and "Not because… but because…". Breaking parallelism sounds clumsy and weakens the rhythm.',
      ex: [
        'We act not because it is easy but because it is necessary.',
        'It is not that the policy failed; it is that it was never tried.',
        'The more we learn about the case, the more convinced I become.',
        'We did not wait to be rescued; we organised.'
      ]
    },
    examples: [
      'The speech opens with a tricolon and closes with a chiasmus.',
      'By conceding a minor point, the speaker builds ethos before rejecting the main claim.',
      '"I will not mention my opponent\'s record" is a textbook example of apophasis.',
      'Attacking the scientist\'s accent rather than her data is a crude ad hominem.'
    ],
    practice: [
      M('c2-rhetoric-p1', 'vocab', '"The results were not unimpressive" is an example of…', ['litotes', 'hyperbole', 'anaphora', 'chiasmus'], 0, 'Litotes affirms something by denying its opposite.', 1),
      G('c2-rhetoric-p2', 'grammar', 'We act not because it is easy ___ because it is necessary.', ['but'], 'The balanced frame is "not because… but because…".', 1),
      M('c2-rhetoric-p3', 'vocab', 'Which sentence contains chiasmus?', ['We do not live to eat; we eat to live.', 'We will fight, we will win, we will rebuild.', 'Never has so much been asked of so few.', 'I will not mention his many mistakes.'], 0, 'Chiasmus reverses the elements: live/eat → eat/live.', 2),
      E('c2-rhetoric-p4', 'grammar', 'The campaign aimed to inform voters, to challenge assumptions and inspiring young people.', ['aimed to inform voters', 'to challenge assumptions', 'and inspiring', 'young people'], 2, 'Parallelism requires "and to inspire".', 2),
      M('c2-rhetoric-p5', 'vocab', 'Attacking an opponent\'s character instead of addressing her argument is…', ['an ad hominem attack', 'an appeal to logos', 'a tricolon', 'a concession'], 0, 'Ad hominem = "to the person".', 1)
    ],
    test: {
      reading: {
        title: 'Speech extract: a local election',
        text: `We were told that this town was finished. We were told that the factories would not reopen, that the young would leave, that the high street would empty. And some of that was true.

But a town is not its factories; it is its people. We did not wait to be rescued; we organised. We did not ask what could be done for us; we asked what we could build.

I will not dwell on the years of neglect from those who now come here asking for your vote. You remember them better than I could describe them. I will say only this: the future of this place will not be decided in a distant office. It will be decided here, by you, tomorrow.`
      },
      listening: {
        title: 'Radio analysis: the minister\'s speech',
        script: [
          { speaker: 'Host', accent: 'en-GB', text: 'The minister\'s speech yesterday has been called a masterpiece. Is that fair?' },
          { speaker: 'Commentator', accent: 'en-GB', text: 'It\'s a masterpiece of a particular kind. Technically, it\'s superb: three lists of three in the first minute, a beautifully placed reversal at the end. What it isn\'t, is an argument.' },
          { speaker: 'Host', accent: 'en-GB', text: 'Meaning?' },
          { speaker: 'Commentator', accent: 'en-GB', text: 'Meaning that if you strip out the devices, there\'s remarkably little left. He attacks a position nobody actually holds, and then defeats it with great ceremony.' },
          { speaker: 'Host', accent: 'en-GB', text: 'So it\'s a familiar fallacy, then.' },
          { speaker: 'Commentator', accent: 'en-GB', text: 'A very well-dressed one. And I\'d add that the line about his opponents\' enthusiasm was not, shall we say, intended as a compliment.' }
        ]
      },
      questions: [
        M('c2-rhetoric-t1', 'reading', 'The speaker\'s admission that "some of that was true" mainly serves to…', ["concede that her opponents' predictions were largely right","build credibility before rejecting the larger pessimistic story","remind the audience how much the town has suffered under the current government","shift the blame for the town's problems onto her opponents"], 1, 'A concession builds ethos and makes the following "But…" more convincing.', 2),
        M('c2-rhetoric-t2', 'reading', '"We did not ask what could be done for us; we asked what we could build" relies chiefly on…', ["antithesis in parallel clauses","litotes: understatement by denial","hyperbole: deliberate exaggeration","an ad hominem attack on opponents"], 0, 'Two balanced clauses contrast passive dependence with active building.', 2),
        M('c2-rhetoric-t3', 'reading', 'What device does the speaker use in "I will not dwell on the years of neglect…"?', ["Apophasis: raising a topic while claiming not to","Chiasmus: repeating words in reverse order","A straw man: attacking a weaker version of a view","Litotes: understating a point by denying its opposite"], 0, 'She mentions the neglect precisely by saying she will not dwell on it.', 3),
        M('c2-rhetoric-t4', 'reading', 'The repeated opening "We were told…" is an example of…', ['anaphora', 'apophasis', 'chiasmus', 'bathos'], 0, 'Repetition at the start of successive clauses is anaphora.', 1),
        M('c2-rhetoric-t5', 'listening', 'What is the commentator\'s overall view of the speech?', ["Logically rigorous, though its style is rather showy","Rhetorically skilful but lacking real argument","Well argued, but weakened by too many devices","Effective with voters, and fair to opponents"], 1, '"Technically superb… What it isn\'t, is an argument."', 2),
        M('c2-rhetoric-t6', 'listening', 'Which fallacy does the commentator accuse the minister of committing?', ['A straw man', 'An ad hominem attack', 'A false appeal to authority', 'Circular reasoning'], 0, 'Attacking "a position nobody actually holds" is a straw man.', 2),
        M('c2-rhetoric-t7', 'listening', 'What does "A very well-dressed one" imply?', ["The minister's appearance distracted from his weak points.","The fallacy was polished enough to persuade, though still a fallacy.","The argument was well made and was not really a fallacy at all.","The host has misunderstood which fallacy the minister used."], 1, 'The metaphor suggests the fallacy was disguised by elegant delivery.', 3),
        M('c2-rhetoric-t8', 'listening', 'The remark about the opponents\' enthusiasm was, according to the commentator, …', ["sincere praise","sarcastic and disparaging","a factual description of the opponents' mood","misheard by the press"], 1, '"Not, shall we say, intended as a compliment" is understatement for "meant as an insult".', 2),
        G('c2-rhetoric-t9', 'grammar', 'The more evidence emerges about the scheme, ___ difficult it becomes to defend.', ['the more'], 'The correlative frame is "The more…, the more…".', 2),
        O('c2-rhetoric-t10', 'grammar', 'Build the balanced sentence.', ['It is not', 'that the policy failed', 'but that', 'it was never', 'tried'], ['It is not that the policy failed but that it was never tried'], 'The frame "It is not that… but that…" contrasts two explanations.', 2),
        E('c2-rhetoric-t11', 'grammar', 'She promised to cut waiting times, to reduce costs and that she would listen to patients.', ['to cut waiting times', 'to reduce costs', 'and that she would', 'listen to patients'], 2, 'Keep the parallel infinitives: "and to listen to patients".', 3),
        G('c2-rhetoric-t12', 'vocab', 'A group of three parallel elements, as in "education, opportunity and dignity", is called a ___.', ['tricolon', 'tricolon crescens'], 'Tricolon = three parallel words, phrases or clauses.', 1),
        M('c2-rhetoric-t13', 'vocab', 'When a speaker mentions her twenty years as a nurse before discussing health policy, she is chiefly appealing to…', ['ethos', 'pathos', 'logos', 'bathos'], 0, 'Establishing credibility and authority is an appeal to ethos.', 2),
        M('c2-rhetoric-t14', 'vocab', '"Surely nobody here wants our children to inherit a poisoned planet?" is best described as…', ['a rhetorical question appealing to emotion', 'a neutral request for information', 'a chiasmus', 'litotes'], 0, 'It expects no answer and appeals to feeling (pathos).', 1),
        M('c2-rhetoric-t15', 'vocab', 'Which sentence is an example of litotes?', ['Winning the award was no small achievement.', 'This is the greatest achievement in human history.', 'Achieve, believe, succeed.', 'We achieved; we were achieved.'], 0, '"No small achievement" understates to mean "a big achievement".', 3)
      ]
    },
    task: { kind: 'speaking', prompt: 'Give a 2-minute persuasive speech on a local issue you care about. Use at least one tricolon, one antithesis and one concession, then record yourself and identify each device on playback.', checklist: ['I used a tricolon, an antithesis and a concession.', 'All my parallel structures were grammatically parallel.', 'I appealed to at least two of ethos, pathos and logos.', 'I avoided straw-man and ad hominem moves.'] }
  },

  // ───────────────────────────── 5 · Complex Philosophical Ideas
  {
    id: 'c2-philosophy', level: 'C2', n: 5, title: 'Complex Philosophical Ideas',
    objective: 'By the end you can follow and discuss abstract philosophical arguments, and concede and qualify points with precise, varied structures.',
    vocab: [
      { w: 'epistemology', m: 'the study of knowledge and justified belief' },
      { w: 'ontology', m: 'the study of what exists' },
      { w: 'determinism', m: 'the view that every event is caused by earlier events' },
      { w: 'compatibilism', m: 'the view that free will and determinism can both be true' },
      { w: 'normative', m: 'about how things ought to be, not how they are' },
      { w: 'empirical', m: 'based on observation or experience' },
      { w: 'contingent', m: 'true, but could have been otherwise' },
      { w: 'tautology', m: 'a statement true by its form, saying the same thing twice' },
      { w: 'paradox', m: 'a seemingly true statement that leads to a contradiction' },
      { w: 'moral luck', m: 'when people are judged for outcomes outside their control' },
      { w: 'premise', m: 'a statement an argument starts from' }
    ],
    grammar: {
      title: 'Concession and qualification',
      text: 'C2 arguments rarely reject a view outright; they concede what is reasonable and then qualify. Useful structures include "Granted (that)…", "Admittedly,…", "Be that as it may,…", "For all its…", "However + adjective + subject + verb", "Much as…", "albeit + adjective/adverbial" and "while it may be true that…". Note: "Much as" and "although" are not followed by "but" in the main clause.',
      ex: [
        'Granted that the argument is valid, its premises remain contestable.',
        'However compelling the analogy may be, it proves nothing.',
        'For all its elegance, the theory struggles with ordinary cases.',
        'The view is coherent, albeit somewhat removed from experience.'
      ]
    },
    examples: [
      'Admittedly, determinism is hard to refute; that does not make it easy to live by.',
      'Much as I admire the rigour of the argument, I cannot accept its conclusion.',
      'Be that as it may, a theory that ignores guilt describes no one\'s moral life.',
      'The claim is empirical, not normative: it describes what people do, not what they should do.'
    ],
    practice: [
      G('c2-philosophy-p1', 'grammar', 'The theory is elegant, ___ somewhat removed from ordinary experience. (one word)', ['albeit'], '"Albeit" (= although) is followed by an adjective or adverbial phrase.', 1),
      M('c2-philosophy-p2', 'vocab', 'Claims about how things ought to be, rather than how they are, are…', ['normative', 'empirical', 'descriptive', 'contingent'], 0, 'Normative = concerning norms, values, "ought".', 1),
      E('c2-philosophy-p3', 'grammar', 'Much as I admire his reasoning, but I cannot accept the conclusion.', ['Much as I admire', 'his reasoning,', 'but I cannot', 'accept the conclusion'], 2, '"Much as" already introduces the concession; remove "but": "…reasoning, I cannot accept…".', 2),
      M('c2-philosophy-p4', 'vocab', 'The branch of philosophy concerned with knowledge and justified belief is…', ['epistemology', 'ontology', 'aesthetics', 'etymology'], 0, 'Epistemology studies knowledge; ontology studies being.', 1),
      O('c2-philosophy-p5', 'grammar', 'Build the sentence with a concessive phrase.', ['For all', 'its elegance,', 'the theory', 'fails to', 'persuade'], ['For all its elegance the theory fails to persuade', 'The theory fails to persuade for all its elegance'], '"For all + noun" = despite.', 2)
    ],
    test: {
      reading: {
        title: 'Essay extract: The problem of moral luck',
        text: `Consider a driver who, through no fault of her own, swerves to avoid a fox and strikes a pedestrian. Compare her with an identical driver who swerves in exactly the same way on an empty road. Their choices, their skill and their intentions are the same; only the outcome differs. Yet we would blame the first far more than the second, and, more tellingly, so would she.

This is the problem philosophers call moral luck. Granted, one might argue that our differing reactions are simply irrational, a residue of instinct that careful reflection should correct. Be that as it may, a theory of responsibility that cannot accommodate the guilt the first driver feels risks describing a moral life that no one actually lives.

The more modest conclusion, and perhaps the more honest one, is that our concept of responsibility is not a single coherent principle but a compromise between what we control and what we are.`
      },
      listening: {
        title: 'Tutorial: causes and compulsion',
        script: [
          { speaker: 'Student', accent: 'en-GB', text: 'If every event has a prior cause, then my decision to come to this tutorial was fixed before I was born. So why should I be blamed for missing the last one?' },
          { speaker: 'Tutor', accent: 'en-GB', text: 'An argument I\'ve heard before, usually around essay deadlines. Admittedly, it\'s not a bad one. But notice what you\'ve assumed: that being caused is the same as being compelled.' },
          { speaker: 'Student', accent: 'en-GB', text: 'Isn\'t it?' },
          { speaker: 'Tutor', accent: 'en-GB', text: 'Compatibilists would say not. Your choice was caused, by your reasons, your preferences, your rather relaxed attitude to timetables, but nobody forced you. For them, freedom isn\'t the absence of causes; it\'s the absence of coercion.' },
          { speaker: 'Student', accent: 'en-GB', text: 'That sounds a bit like redefining the word until the problem goes away.' },
          { speaker: 'Tutor', accent: 'en-GB', text: 'That, for what it\'s worth, is exactly what its critics say. You\'re in good company.' }
        ]
      },
      questions: [
        M('c2-philosophy-t1', 'reading', 'The two-driver example is designed to…', ["show that the second driver was simply more careful","isolate the outcome as the only difference between the cases","prove that blaming people for accidents is always irrational","show that intentions matter more than skill when judging drivers"], 1, 'Choices, skill and intentions are identical; "only the outcome differs".', 2),
        M('c2-philosophy-t2', 'reading', 'Why does the writer describe the first driver\'s own self-blame as "more tellingly"?', ["It shows that she would also be found guilty in a court of law.","It shows the intuition is felt by the person judged, not just observers.","It suggests that she secretly knows the accident was her fault.","It proves that only the people directly involved in an accident can judge it fairly."], 1, 'The intuition is so deep that she shares it about herself, which strengthens its claim to be taken seriously.', 3),
        M('c2-philosophy-t3', 'reading', 'What is the writer\'s attitude to the view that our reactions are "simply irrational"?', ["Agrees with it after careful reflection","Acknowledges it but finds it inadequate","Rejects it as a simple matter of instinct","Treats it as the most honest conclusion"], 1, '"Granted… Be that as it may…" concedes the view, then sets it aside.', 2),
        M('c2-philosophy-t4', 'reading', 'The writer\'s final conclusion is that responsibility…', ["depends mainly on intentions, whatever happens","depends mainly on outcomes, whatever was intended","is a compromise between what we control and what we are","is an illusion that careful reflection should correct"], 2, 'It is "not a single coherent principle but a compromise".', 2),
        M('c2-philosophy-t5', 'listening', 'The tutor\'s remark about essay deadlines implies that the argument…', ['is often used to excuse oneself', 'is too difficult for students', 'was invented recently', 'is always presented in written form'], 0, 'Students produce it conveniently when they want to avoid blame: a gently ironic comment.', 2),
        M('c2-philosophy-t6', 'listening', 'What key distinction does the tutor draw?', ["Between having a reason and having an excuse","Between being caused and being compelled","Between moral blame and legal punishment","Between free choices and random events"], 1, 'The student assumed "being caused is the same as being compelled".', 2),
        M('c2-philosophy-t7', 'listening', 'What is the student\'s objection to compatibilism?', ["It ignores scientific evidence that every event has a cause.","It changes the meaning of \"freedom\" to make the problem disappear.","It excuses people from all blame whenever their choices had causes they did not control.","It confuses being forced to act with choosing to act freely."], 1, '"Redefining the word until the problem goes away."', 2),
        M('c2-philosophy-t8', 'listening', 'By saying "You\'re in good company", the tutor suggests that the student\'s objection…', ["is a familiar excuse that he has heard many times","is shared by serious critics and deserves respect","is popular among students but philosophically weak","has already been answered well by compatibilists"], 1, 'Her criticism matches that of established critics: a compliment.', 3),
        G('c2-philosophy-t9', 'grammar', '___ that the argument is formally valid, its premises remain highly questionable.', ['Granted', 'Granting', 'Even granting'], '"Granted (that)…" concedes a point before qualifying it.', 1),
        M('c2-philosophy-t10', 'grammar', 'For all ___ ingenuity, the thought experiment fails to persuade.', ['its', 'it\'s', 'that', 'of'], 0, '"For all + possessive + noun" = despite; "its" is the possessive.', 1),
        O('c2-philosophy-t11', 'grammar', 'Build the concessive sentence.', ['However', 'compelling', 'the analogy', 'may be,', 'it proves nothing'], ['However compelling the analogy may be it proves nothing', 'It proves nothing however compelling the analogy may be'], '"However + adjective + subject + verb" = no matter how.', 3),
        E('c2-philosophy-t12', 'grammar', 'Although the premise is plausible, but the conclusion does not follow from it.', ['Although the premise', 'is plausible,', 'but the conclusion', 'does not follow from it'], 2, 'Do not combine "although" and "but": "…plausible, the conclusion does not follow".', 2),
        M('c2-philosophy-t13', 'vocab', 'A statement such as "It will either rain or not rain" is true by its form alone. It is a…', ['tautology', 'paradox', 'fallacy', 'hypothesis'], 0, 'A tautology is true in every case because of its logical form.', 1),
        G('c2-philosophy-t14', 'vocab', 'The truth of "It is raining in Oslo" is ___: it could easily have been otherwise. (c________)', ['contingent'], 'A contingent truth is not necessary; things could have been different.', 2),
        M('c2-philosophy-t15', 'vocab', 'The view that free will and determinism can both be true is called…', ['compatibilism', 'relativism', 'empiricism', 'nihilism'], 0, 'Compatibilism reconciles free will with causal determinism.', 3)
      ]
    },
    task: { kind: 'writing', minWords: 200, prompt: 'Write a 200–250 word response to the question "Should we be blamed for outcomes we did not intend?" Present one view fairly, concede what is strong in it, then argue your own qualified position.', checklist: ['I stated the opposing view fairly before qualifying it.', 'I used at least three different concession structures (e.g. Granted, Much as, albeit).', 'I did not combine "although/much as" with "but".', 'My conclusion is nuanced, not simply yes or no.'] }
  },

  // ───────────────────────────── 6 · Advanced Scientific Communication
  {
    id: 'c2-science', level: 'C2', n: 6, title: 'Advanced Scientific Communication',
    objective: 'By the end you can evaluate how scientific findings are reported, detect overstatement, and hedge your own claims with precise, layered caution.',
    vocab: [
      { w: 'robust', m: '(of a finding) holding up under different methods and samples' },
      { w: 'replicate', m: 'repeat a study and obtain similar results' },
      { w: 'confounding variable', m: 'a factor that affects both cause and effect, creating a false link' },
      { w: 'correlation vs causation', m: 'things happening together vs one making the other happen' },
      { w: 'effect size', m: 'how large a difference or relationship is, not just whether it exists' },
      { w: 'preliminary', m: 'early and not yet confirmed' },
      { w: 'extrapolate', m: 'extend conclusions beyond the data you have' },
      { w: 'peer review', m: 'evaluation of research by other experts before publication' },
      { w: 'mechanism', m: 'the process explaining how an effect happens' },
      { w: 'warrant', m: 'justify or deserve: the result warrants further study' },
      { w: 'overstate', m: 'describe something as bigger or more certain than it is' }
    ],
    grammar: {
      title: 'Complex hedging',
      text: 'Scientific writers calibrate certainty precisely. Hedges can be stacked and combined: modal verbs (may well, could conceivably), modal perfects (is likely to have contributed), introductory frames (There is some evidence to suggest that…, It would appear that…, It cannot be ruled out that…), limiting phrases (To the best of our knowledge, in this sample) and verbs of tentative reporting (suggest, indicate, point to). Over-hedging sounds evasive; under-hedging sounds unscientific.',
      ex: [
        'These findings suggest that the drug may reduce symptoms in some patients.',
        'Short sleep is likely to have contributed to, rather than caused, the risk.',
        'It cannot be ruled out that the sample was biased.',
        'To the best of our knowledge, this is the first study of its kind in adolescents.'
      ]
    },
    examples: [
      'The association is robust, but a causal mechanism has yet to be identified.',
      'Somewhere between the journal and the headline, "may contribute to" became "causes".',
      'The effect size is modest, which may well matter less than understanding why it occurs.',
      'It would be premature to extrapolate from mice to humans.'
    ],
    practice: [
      M('c2-science-p1', 'grammar', 'Which sentence is most appropriately hedged for a single small study?', ['These findings suggest that the treatment may reduce symptoms in some patients.', 'These findings prove that the treatment cures the disease.', 'The treatment definitely works for everyone.', 'Obviously, the treatment is effective.'], 0, '"Suggest… may… some" matches the strength of limited evidence.', 1),
      G('c2-science-p2', 'grammar', 'To the best of our ___, no previous study has examined this population.', ['knowledge'], 'The fixed hedge is "To the best of our knowledge".', 1),
      M('c2-science-p3', 'vocab', 'A factor that influences both the supposed cause and the effect, creating a misleading association, is a…', ['confounding variable', 'control group', 'placebo', 'sample size'], 0, 'Confounding variables create spurious correlations.', 2),
      E('c2-science-p4', 'grammar', 'There is some evidences to suggest that the effect is temporary.', ['There is some', 'evidences to suggest', 'that the effect', 'is temporary'], 1, '"Evidence" is uncountable: "some evidence to suggest".', 1),
      O('c2-science-p5', 'grammar', 'Build the hedged sentence.', ['It cannot', 'be ruled out', 'that', 'the sample', 'was biased'], ['It cannot be ruled out that the sample was biased'], 'Impersonal frame "It cannot be ruled out that…" expresses a possibility cautiously.', 2)
    ],
    test: {
      reading: {
        title: 'Science column: Sleep, hearts and headlines',
        text: `A study published last month has been widely reported as showing that people who sleep fewer than six hours a night are "twice as likely" to develop heart disease. The study's actual findings are considerably more circumscribed.

The researchers observed an association between short sleep and cardiovascular events in a sample of roughly 4,000 middle-aged office workers, followed for eight years. They adjusted for smoking and body weight, but not for shift work or job stress, both of which might plausibly affect sleep and heart health alike.

The authors themselves are careful: they write that short sleep "may contribute to" cardiovascular risk and that the relationship "warrants further investigation". Somewhere between the journal and the headline, "may contribute to" became "causes", and "warrants further investigation" disappeared altogether.

None of this means the finding is wrong. It means that it is preliminary, which, in science, is not an insult but a description.`
      },
      listening: {
        title: 'Interview: a researcher on her "breakthrough"',
        script: [
          { speaker: 'Interviewer', accent: 'en-GB', text: 'Your team\'s result has been described as a breakthrough. Would you go along with that?' },
          { speaker: 'Dr Okoro', accent: 'en-GB', text: 'I\'d be a little more restrained. We\'ve shown the effect in mice, in one lab, with a fairly small sample. It\'s encouraging. Breakthrough is a word I\'d prefer to save for when someone else has managed to reproduce it.' },
          { speaker: 'Interviewer', accent: 'en-GB', text: 'Some of your competitors say the effect is too small to matter.' },
          { speaker: 'Dr Okoro', accent: 'en-GB', text: 'They\'re entitled to their view, and I\'d note they haven\'t actually run the experiment. But it is modest; I wouldn\'t dispute that. What interests us is how it works. If we understand why it happens, the size may turn out to be the least important thing about it.' },
          { speaker: 'Interviewer', accent: 'en-GB', text: 'So when might we see trials in people?' },
          { speaker: 'Dr Okoro', accent: 'en-GB', text: 'Not soon. Anyone who gives you a date is either very optimistic or selling something.' }
        ]
      },
      questions: [
        M('c2-science-t1', 'reading', 'What is the main point of the column?', ["The study was so badly designed that its finding should be ignored.","Media coverage turned a cautious, preliminary finding into a causal claim.","Short sleep has now been shown to double the risk of heart disease.","The researchers overstated their finding, and journalists repeated it."], 1, 'The writer contrasts the authors\' careful wording with the headline\'s certainty.', 2),
        M('c2-science-t2', 'reading', 'Why does the writer mention shift work and job stress?', ["As factors the researchers adjusted for, alongside smoking and body weight","As possible confounding variables the study did not control for","As proven causes of both short sleep and heart disease","As reasons why office workers were chosen for the study"], 1, 'They "might plausibly affect sleep and heart health alike": classic confounders.', 3),
        M('c2-science-t3', 'reading', 'The final sentence is intended to…', ["criticise the researchers for publishing their results too early","present \"preliminary\" as a normal stage of science, not a weakness","suggest politely that the finding will probably turn out to be wrong","admit that the writer's own headline exaggerated the study's result"], 1, '"Not an insult but a description" defends the study while correcting the coverage.', 2),
        M('c2-science-t4', 'listening', 'Why does Dr Okoro avoid calling her result a breakthrough?', ["She thinks the result will probably not hold up when others test it.","She wants it to be independently reproduced first.","She believes the word is never used in science.","She has been asked not to speak to journalists."], 1, 'She would save the word "for when someone else has managed to reproduce it".', 1),
        M('c2-science-t5', 'listening', 'What is implied by her remark that the competitors "haven\'t actually run the experiment"?', ['Their criticism lacks an empirical basis.', 'They are planning to collaborate with her.', 'They have more data than she does.', 'They agree with her conclusions.'], 0, 'A polite but pointed dig: they are criticising without evidence.', 2),
        M('c2-science-t6', 'listening', 'On which point does she agree with her competitors?', ['The effect is too small to matter.', 'The effect is modest in size.', 'Human trials should start soon.', 'The mechanism is already understood.'], 1, '"It is modest; I wouldn\'t dispute that." She disagrees that it does not matter.', 2),
        M('c2-science-t7', 'listening', 'Her final comment suggests that confident timelines for human trials…', ["are usually accurate","are unreliable and may reflect self-interest","are usually decided by government regulators, not by scientists","are the interviewer's responsibility"], 1, '"Either very optimistic or selling something" implies naivety or commercial motives.', 3),
        G('c2-science-t8', 'grammar', 'The difference in outcomes ___ well reflect differences in diet rather than exercise. (modal verb)', ['may', 'might', 'could'], '"May/might/could well" = it is quite possible that.', 1),
        M('c2-science-t9', 'grammar', 'Which is the best hedged version of "Pollution caused the decline in bee numbers"?', ['Pollution is likely to have contributed to the decline in bee numbers.', 'Pollution definitely caused the decline in bee numbers.', 'Pollution must have caused the decline in bee numbers.', 'Pollution will contribute to the decline in bee numbers.'], 0, 'Modal perfect "is likely to have contributed" hedges both certainty and causation.', 2),
        E('c2-science-t10', 'grammar', 'It would appear that the treatment is effective, although it cannot rule out that the sample was biased.', ['It would appear that', 'the treatment is effective,', 'although it cannot rule out', 'that the sample was biased'], 2, 'Impersonal passive is needed: "although it cannot be ruled out that…".', 3),
        O('c2-science-t11', 'grammar', 'Build the cautious sentence.', ['There is', 'some evidence', 'to suggest', 'that the effect', 'is temporary'], ['There is some evidence to suggest that the effect is temporary'], 'The frame "There is some evidence to suggest that…" is a standard layered hedge.', 2),
        G('c2-science-t12', 'vocab', 'For a result to be trusted, other labs must be able to ___ the experiment and obtain similar results.', ['replicate', 'reproduce', 'repeat'], 'Replication by independent teams is central to scientific confidence.', 1),
        M('c2-science-t13', 'vocab', 'To ___ from data about mice to conclusions about humans is risky.', ['extrapolate', 'interpolate', 'extricate', 'exacerbate'], 0, '"Extrapolate" = extend beyond the observed data.', 2),
        M('c2-science-t14', 'vocab', 'A ___ finding is one that holds up across different methods and samples.', ['robust', 'brittle', 'tentative', 'rugged'], 0, '"Robust" in science = reliable under varied conditions.', 1),
        M('c2-science-t15', 'vocab', 'A large, well-controlled study finds that ice-cream sales and drownings rise together. The most precise comment is that…', ["this is a correlation, probably explained by a third factor such as hot weather","this is a correlation, but the study's size and controls show it is causal","eating ice cream before swimming increases the risk of drowning","drowning incidents lead nearby shops to sell more ice cream"], 0, 'Correlation is not causation; warm weather is a confounding variable.', 3)
      ]
    },
    task: { kind: 'writing', minWords: 180, prompt: 'Find (or imagine) a dramatic science headline. Write a 180–220 word correction for a general audience explaining what the study probably showed, with appropriately hedged language.', checklist: ['I distinguished correlation from causation.', 'I used at least four different hedging devices, including one modal perfect.', 'I did not over-hedge every sentence; key facts are stated clearly.', 'I mentioned at least one limitation (sample, confounders, replication).'] }
  },

  // ───────────────────────────── 7 · Cross-Text Analysis
  {
    id: 'c2-crosstext', level: 'C2', n: 7, title: 'Cross-Text Analysis',
    objective: 'By the end you can compare two or more texts or speakers on the same issue, identify where they converge and diverge, uncover unstated assumptions, and report their positions with precise reporting verbs.',
    vocab: [
      { w: 'converge / diverge', m: 'come together / move apart (of views)' },
      { w: 'at odds with', m: 'in disagreement or conflict with' },
      { w: 'tacit', m: 'understood or assumed without being stated' },
      { w: 'complementary', m: 'different but completing each other' },
      { w: 'common ground', m: 'points on which both sides agree' },
      { w: 'sidestep', m: 'avoid dealing with a question or argument' },
      { w: 'foreground', m: 'give special prominence to' },
      { w: 'echo', m: 'repeat or reflect an idea from another text' },
      { w: 'irreconcilable', m: 'so different they cannot be brought into agreement' },
      { w: 'framing', m: 'the way an issue is presented, which shapes how it is understood' }
    ],
    grammar: {
      title: 'Precise reporting verbs and their patterns',
      text: 'Reporting verbs show your view of a source as well as its content. Learn their patterns: contend/concede/acknowledge/maintain that…; dismiss X as Y; attribute X to Y; accuse someone of -ing; take issue with X; allude to X; refute (prove wrong) vs rebut (argue against) vs deny (say is untrue). "Claim" and "allege" can signal doubt; "demonstrate" and "show" signal acceptance.',
      ex: [
        'Hayes contends that the strike was triggered by management\'s attitude.',
        'Morgan dismisses this explanation as sentimental.',
        'Both writers take issue with the official account.',
        'The second extract alludes to the scandal without naming it.'
      ]
    },
    examples: [
      'The two extracts converge on the facts but diverge sharply on their meaning.',
      'Text A tacitly assumes that residents\' interests are mainly economic.',
      'Rather than rebutting her evidence, he sidesteps it.',
      'The studies are complementary: one measures, the other explains.'
    ],
    practice: [
      G('c2-crosstext-p1', 'grammar', 'Critics have dismissed the report ___ little more than propaganda.', ['as'], 'Pattern: dismiss X as Y.', 1),
      M('c2-crosstext-p2', 'vocab', 'A "tacit" assumption is one that is…', ['understood without being stated', 'clearly stated at the start', 'false', 'shared by all readers'], 0, 'Tacit = implied, unspoken.', 1),
      E('c2-crosstext-p3', 'grammar', 'The author attributes the decline to poor management and accuses the board for ignoring warnings.', ['attributes the decline', 'to poor management', 'accuses the board for', 'ignoring warnings'], 2, 'The pattern is "accuse someone of -ing": "accuses the board of ignoring".', 2),
      M('c2-crosstext-p4', 'vocab', 'The two studies are ___: each fills a gap the other leaves.', ['complementary', 'complimentary', 'contradictory', 'compulsory'], 0, '"Complementary" = completing each other. "Complimentary" = praising or free.', 1),
      O('c2-crosstext-p5', 'grammar', 'Build the sentence.', ['Both writers', 'take issue', 'with', 'the official', 'explanation'], ['Both writers take issue with the official explanation'], 'Pattern: take issue with + noun.', 2)
    ],
    test: {
      reading: {
        title: 'Two extracts on tourism in coastal towns',
        text: `Text A
Mass tourism is the price small coastal towns pay for survival. Without the summer crowds, the shops close, the young leave, and the harbour becomes a postcard nobody sends. Residents may grumble about traffic, but few would trade it for the silence of decline.

Text B
It is often said that tourism keeps small towns alive. It would be more accurate to say that it keeps them open. A town in which half the houses are holiday lets, dark for nine months of the year, is not alive in any sense its residents would recognise. The question is not whether visitors should come, but who the town is being kept for.`
      },
      listening: {
        title: 'Seminar: two historians on the same strike',
        script: [
          { speaker: 'Lecturer', accent: 'en-GB', text: 'So we have two accounts of the same strike. How would you characterise the difference?' },
          { speaker: 'Student', accent: 'en-GB', text: 'Well, Morgan puts it down to wages, full stop. Hayes doesn\'t deny that wages mattered, but she argues that the real trigger was the new management\'s contempt for the workforce.' },
          { speaker: 'Lecturer', accent: 'en-GB', text: 'Contempt is a strong word.' },
          { speaker: 'Student', accent: 'en-GB', text: 'It\'s hers, not mine. And Morgan writes off that kind of explanation as sentimental, though, interestingly, he never actually engages with her evidence.' },
          { speaker: 'Lecturer', accent: 'en-GB', text: 'So he rebuts her?' },
          { speaker: 'Student', accent: 'en-GB', text: 'I\'d say he sidesteps her. Rebutting would mean answering the argument. He just changes the subject to wage tables.' }
        ]
      },
      questions: [
        M('c2-crosstext-t1', 'reading', 'On which point do the two texts converge?', ["Tourism brings economic activity that keeps businesses running.","Tourism brings traffic that most residents are willing to accept.","Tourism keeps small towns alive in every important sense.","Holiday lets help to keep young people living in small towns."], 0, 'B accepts tourism "keeps them open"; A says it prevents shops closing.', 2),
        M('c2-crosstext-t2', 'reading', 'What is the significance of Text B\'s distinction between "alive" and "open"?', ["It separates economic survival from genuine community life.","It contrasts the busy summer season with the quiet winter.","It agrees with Text A that tourism is the price of survival.","It argues that towns would be better off closed to visitors."], 0, 'A town can trade without being a living community.', 2),
        M('c2-crosstext-t3', 'reading', 'Which assumption does Text A make without stating it?', ["That the only alternative to mass tourism is decline","That holiday lets do more harm than good to towns","That most residents secretly dislike the visitors","That young people leave mainly because of tourism"], 0, 'A presents a stark choice: crowds or "the silence of decline".', 3),
        M('c2-crosstext-t4', 'reading', 'How would the writer of Text B most likely respond to Text A\'s claim that "few would trade it"?', ["By agreeing that most residents would choose traffic over decline","By arguing that the choice is falsely framed and the issue is who benefits","By showing that traffic has done more harm to small towns than economic decline would have done","By suggesting that tourists should pay more to visit small towns"], 1, 'B reframes the question: "who the town is being kept for".', 3),
        M('c2-crosstext-t5', 'listening', 'How does Hayes\'s account relate to Morgan\'s?', ["She rejects wages as a cause and blames management.","She accepts that wages mattered but sees another cause as decisive.","She agrees with him about wages but adds some evidence about the new management.","She sees wages and management as equally important."], 1, '"Doesn\'t deny that wages mattered, but… the real trigger was…"', 2),
        M('c2-crosstext-t6', 'listening', 'When the student says "It\'s hers, not mine", she is…', ["admitting that Hayes's word is too strong to be useful","making clear she is reporting Hayes's word, not endorsing it","suggesting that the lecturer has misread Hayes's account","explaining that she personally prefers Morgan's more neutral and careful language"], 1, 'She distances herself from the strong word "contempt".', 2),
        M('c2-crosstext-t7', 'listening', 'Why does the student reject the lecturer\'s suggested verb for Morgan\'s response?', ["Morgan accepts Hayes's evidence but disagrees with her conclusion.","Morgan avoids engaging with Hayes's argument instead of answering it.","Morgan answers Hayes's argument with new evidence about wages.","Morgan has since been proved wrong by later historians of the strike."], 1, 'Rebutting means answering; Morgan "sidesteps" by changing the subject.', 3),
        G('c2-crosstext-t8', 'grammar', 'The historian ___ the collapse of the talks to a misunderstanding over pensions. (gives as the cause)', ['attributes', 'attributed', 'ascribes', 'ascribed'], 'Pattern: attribute/ascribe X to Y.', 1),
        M('c2-crosstext-t9', 'grammar', 'With some reluctance, the minister ___ that her earlier figures had been too optimistic, and promised a revised estimate.', ['conceded', 'contended', 'alleged', 'refuted'], 0, '"Conceded" = admitted, often reluctantly; it fits the revised estimate.', 2),
        M('c2-crosstext-t10', 'grammar', 'To ___ a claim is to prove it false; to rebut it is merely to argue against it.', ['refute', 'repute', 'refuse', 'retort'], 0, 'Refute = disprove. Many writers misuse it to mean "deny".', 2),
        E('c2-crosstext-t11', 'grammar', 'The second extract alludes the scandal without ever naming the people involved.', ['The second extract', 'alludes the scandal', 'without ever naming', 'the people involved'], 1, '"Allude" needs "to": "alludes to the scandal".', 2),
        G('c2-crosstext-t12', 'vocab', 'On the question of funding, Text B is fundamentally at ___ with Text A.', ['odds'], 'The fixed phrase is "at odds with" = in disagreement with.', 1),
        M('c2-crosstext-t13', 'vocab', 'If two critics\' views "converge", they…', ['move towards agreement', 'become more hostile', 'are published together', 'cancel each other out'], 0, 'Converge = come together.', 1),
        M('c2-crosstext-t14', 'vocab', 'The two positions are ___: there is no common ground on which a compromise could be built.', ['irreconcilable', 'complementary', 'interchangeable', 'convergent'], 0, 'Irreconcilable = impossible to bring into agreement.', 3),
        O('c2-crosstext-t15', 'grammar', 'Build the sentence.', ['Morgan', 'dismisses', 'her explanation', 'as', 'sentimental'], ['Morgan dismisses her explanation as sentimental'], 'Pattern: dismiss + object + as + adjective/noun.', 1)
      ]
    },
    task: { kind: 'writing', minWords: 200, prompt: 'Choose two short opinion pieces on the same topic (or use the tourism extracts). Write a 200–250 word comparison: summarise each position, identify where they converge and diverge, and expose one unstated assumption.', checklist: ['I summarised each text fairly in my own words.', 'I used at least five different reporting verbs with correct patterns.', 'I identified a point of convergence and a point of divergence.', 'I identified at least one tacit assumption.'] }
  },

  // ───────────────────────────── 8 · Subtle Language and Register
  {
    id: 'c2-register', level: 'C2', n: 8, title: 'Subtle Language and Register',
    objective: 'By the end you can recognise and control register shifts, decode irony, euphemism and understatement in workplace and public language, and switch between formal and informal grammar appropriately.',
    vocab: [
      { w: 'register', m: 'the level of formality chosen for a situation' },
      { w: 'euphemism', m: 'a mild word used instead of a harsh one: "let go" = dismiss' },
      { w: 'understatement', m: 'presenting something as smaller or less serious than it is' },
      { w: 'deadpan', m: 'said with a completely serious face, often for comic effect' },
      { w: 'tongue-in-cheek', m: 'not meant seriously; ironic' },
      { w: 'condescending', m: 'treating someone as less intelligent or important' },
      { w: 'effusive', m: 'expressing feelings in an excessive, gushing way' },
      { w: 'curt', m: 'rudely brief' },
      { w: 'with all due respect', m: 'a polite formula that often introduces disagreement' },
      { w: 'ironic echo', m: 'repeating someone\'s words to mock or question them' }
    ],
    grammar: {
      title: 'Formal vs informal grammar',
      text: 'Formal registers prefer impersonal and passive structures ("it has been decided"), conditional inversion ("Should you require…", "Were it not for…", "Had we known…"), single Latinate verbs (postpone, investigate) instead of phrasal verbs (put off, look into), and full forms. Informal registers use contractions, ellipsis ("Looking forward to it"), phrasal verbs and direct address. Shifting register mid-text can be a deliberate tool, for example for irony.',
      ex: [
        'Formal: Should you require further assistance, please do not hesitate to contact us.',
        'Formal: Were it not for her intervention, the project would have collapsed.',
        'Informal: Thanks for this. Looking forward to the queue.',
        'Formal: Your complaint will be investigated. / Informal: We\'ll look into it.'
      ]
    },
    examples: [
      '"It has been decided" conveniently hides who decided.',
      'His tongue-in-cheek suggestion that we meet at 6 a.m. was taken seriously by HR.',
      'With all due respect, the figures say otherwise.',
      'She delivered the bad news completely deadpan, which somehow made it worse.'
    ],
    practice: [
      G('c2-register-p1', 'grammar', '___ it not for her intervention, the project would have collapsed.', ['Were'], 'Formal conditional inversion: "Were it not for…" = If it were not for… (compare "Had it not been for…").', 1),
      M('c2-register-p2', 'vocab', '"We had to let twenty staff go" uses a euphemism for…', ['dismiss', 'promote', 'train', 'transfer'], 0, '"Let go" softens "dismiss/make redundant".', 1),
      M('c2-register-p3', 'grammar', 'In a formal report, "put off" is best replaced by…', ['postpone', 'delay off', 'put aside', 'take off'], 0, 'Formal writing prefers single Latinate verbs: postpone.', 1),
      O('c2-register-p4', 'grammar', 'Build the formal sentence.', ['Should you', 'require', 'further assistance,', 'please do not', 'hesitate to contact us'], ['Should you require further assistance please do not hesitate to contact us', 'Please do not hesitate to contact us should you require further assistance'], '"Should you…" = if you…, a formal conditional inversion.', 2),
      M('c2-register-p5', 'vocab', 'Someone who explains something to you very slowly, as if you were a child, is being…', ['condescending', 'conciliatory', 'considerate', 'congenial'], 0, 'Condescending = patronising.', 2)
    ],
    test: {
      reading: {
        title: 'An email and a reply',
        text: `From: Facilities Management
Subject: Kitchen arrangements

Dear all,
Following a review of operational requirements, it has been decided that the third-floor kitchen will be repurposed as additional meeting space with effect from Monday. We appreciate that this may cause some inconvenience. Colleagues are kindly reminded that the second-floor kitchen remains available and is, we are told, perfectly adequate for the purpose.
We thank you for your understanding.

Reply from Sam (sent to all staff):
Thanks for this. "Some inconvenience" is one way of putting it. I make it eighty people and one kettle. Perfectly adequate indeed. Looking forward to the queue.
Sam`
      },
      listening: {
        title: 'Corridor conversation: after the meeting',
        script: [
          { speaker: 'Jess', accent: 'en-GB', text: 'How did the meeting with the director go?' },
          { speaker: 'Marco', accent: 'en-GB', text: 'She said my proposal was brave.' },
          { speaker: 'Jess', accent: 'en-GB', text: 'Oh dear.' },
          { speaker: 'Marco', accent: 'en-GB', text: 'Exactly. And then she said it was certainly one way of approaching the problem.' },
          { speaker: 'Jess', accent: 'en-GB', text: 'Did she say anything you could put on your CV?' },
          { speaker: 'Marco', accent: 'en-GB', text: 'She said she\'d give it some thought. Which, from her, means she\'s already given it all the thought it\'s going to get.' },
          { speaker: 'Jess', accent: 'en-GB', text: 'Well, look on the bright side. She didn\'t call it interesting.' }
        ]
      },
      questions: [
        M('c2-register-t1', 'reading', 'What is the main effect of "it has been decided" in the email?', ['It emphasises that staff voted for the change.', 'It avoids identifying who made the decision.', 'It makes the message more informal.', 'It suggests the decision may change.'], 1, 'The impersonal passive removes the agent, deflecting responsibility.', 2),
        M('c2-register-t2', 'reading', 'Why does the email include "we are told" in the description of the second-floor kitchen?', ["To give the source of the decision about the kitchens","To distance the writers from the claim that it is adequate","To show that staff were consulted properly before the decision was made","To suggest that the writers have used it themselves"], 1, 'The parenthetical hedge avoids taking responsibility for the claim.', 3),
        M('c2-register-t3', 'reading', 'Sam\'s "Perfectly adequate indeed" is best described as…', ["sincere agreement with the email","an ironic echo of the email's wording","a polite formal acknowledgement","an angry and direct rejection of the decision"], 1, 'He repeats the official phrase to mock it.', 2),
        M('c2-register-t4', 'reading', 'How does the register of Sam\'s reply contrast with the email?', ["It is equally formal and impersonal, though a little shorter.","It is informal, personal and sarcastic.","It is more formal and apologetic.","It is technical and neutral."], 1, 'Contractions, ellipsis ("Looking forward to the queue") and irony mark an informal, sarcastic tone.', 1),
        M('c2-register-t5', 'listening', 'Jess reacts to the director\'s description of the proposal with "Oh dear" because she…', ['thinks the director was being rude', 'interprets the word as veiled criticism', 'is worried about Marco\'s health', 'did not hear what he said'], 1, 'In workplace language "brave" often means risky or misguided.', 2),
        M('c2-register-t6', 'listening', 'What does Marco believe the director meant by saying she would think about it?', ["She will approve it after reflection.","She has effectively already rejected it.","She needs more data before she can make a decision.","She will pass it to her manager."], 1, '"She\'s already given it all the thought it\'s going to get" = no further consideration.', 2),
        M('c2-register-t7', 'listening', 'Jess\'s final remark implies that…', ['"interesting" would have been an even worse sign', '"interesting" is the director\'s highest praise', 'Marco should change his proposal', 'the director liked the proposal'], 0, 'Ironic consolation: things could have been worse.', 3),
        G('c2-register-t8', 'grammar', 'Formal: "___ we known about the delay, we would have informed customers earlier."', ['Had'], 'Inverted third conditional: "Had we known…" = If we had known…', 1),
        M('c2-register-t9', 'grammar', 'Which is the most formal version of "We\'ll look into your complaint"?', ['Your complaint will be investigated.', 'We\'re gonna check your complaint out.', 'We will look your complaint into.', 'Your complaint, we\'ll look at it.'], 0, 'Passive + Latinate verb "investigated" = formal register.', 1),
        E('c2-register-t10', 'grammar', 'Were the company to failed to comply, it would face substantial fines.', ['Were the company', 'to failed', 'to comply,', 'it would face substantial fines'], 1, '"Were + subject + to + base form": "Were the company to fail to comply".', 2),
        O('c2-register-t11', 'grammar', 'Build the formal sentence.', ['It has', 'been decided', 'that', 'the office', 'will close early'], ['It has been decided that the office will close early'], 'Impersonal passive "It has been decided that…" is typical of formal announcements.', 2),
        G('c2-register-t12', 'vocab', 'His suggestion that all meetings start at 6 a.m. was clearly ___-in-cheek, but nobody laughed.', ['tongue'], '"Tongue-in-cheek" = ironic, not meant seriously.', 1),
        M('c2-register-t13', 'vocab', 'Her ___ thanks, three paragraphs of them, rather embarrassed the recipient.', ['effusive', 'curt', 'terse', 'laconic'], 0, 'Effusive = gushing. The others mean brief.', 2),
        M('c2-register-t14', 'vocab', 'A comedian who tells absurd stories with a totally straight face has a ___ delivery.', ['deadpan', 'flamboyant', 'effusive', 'condescending'], 0, 'Deadpan = deliberately expressionless.', 2),
        M('c2-register-t15', 'vocab', 'In a meeting, "With all due respect, …" most often signals that the speaker is about to…', ['disagree', 'apologise', 'agree enthusiastically', 'leave'], 0, 'This polite formula usually introduces disagreement, sometimes sharply.', 3)
      ]
    },
    task: { kind: 'writing', minWords: 160, prompt: 'Write the same message twice (80–100 words each): first a formal announcement from management about a change at work; then an informal message from an employee to a friend about the same change, with some irony.', checklist: ['The formal version uses impersonal/passive forms and at least one conditional inversion.', 'The informal version uses contractions, phrasal verbs and ellipsis naturally.', 'The irony in the second message is clear but not crude.', 'Each version stays consistent in its own register.'] }
  },

  // ───────────────────────────── 9 · Complex Arguments and Counterarguments
  {
    id: 'c2-arguments', level: 'C2', n: 9, title: 'Complex Arguments and Counterarguments',
    objective: 'By the end you can analyse complex arguments, name common fallacies, represent opposing views at their strongest, and use cleft sentences to focus and contrast points in debate.',
    vocab: [
      { w: 'false dichotomy', m: 'presenting only two options when more exist' },
      { w: 'slippery slope', m: 'claiming one step will inevitably lead to extreme consequences' },
      { w: 'non sequitur', m: 'a conclusion that does not follow from the premises' },
      { w: 'beg the question', m: '(in logic) assume the conclusion in the premise' },
      { w: 'steelman', m: 'restate an opponent\'s argument in its strongest form' },
      { w: 'cherry-pick', m: 'select only the evidence that supports your case' },
      { w: 'devil\'s advocate', m: 'someone who argues a view they may not hold, to test it' },
      { w: 'caveat', m: 'a warning or limitation attached to a claim' },
      { w: 'burden of proof', m: 'the responsibility to prove a claim' },
      { w: 'sweeping generalisation', m: 'a broad claim that ignores exceptions' },
      { w: 'self-selection', m: 'when participants choose themselves, making a sample unrepresentative' }
    ],
    grammar: {
      title: 'Cleft and pseudo-cleft sentences for focus',
      text: 'Cleft structures move the key information into focus. "It is/was X that/who…" highlights one element, often in contrast ("It was the methodology, not the conclusions, that reviewers questioned"). Pseudo-clefts begin with a what-clause ("What worries me is…", "What the trials have not shown is…"). Other focusing frames include "All (that) we ask is…", "The reason (why) … is that…" and "The thing that…".',
      ex: [
        'What I question is the leap from "it worked here" to "it will work everywhere".',
        'It is the burden of proof, not the idea itself, that I am disputing.',
        'All we ask for is a fair hearing.',
        'The reason the plan failed is that nobody was consulted.'
      ]
    },
    examples: [
      'I don\'t dispute the data; what I dispute is the conclusion drawn from it.',
      'Let me steelman your position before I disagree with it.',
      'That is a false dichotomy: we can regulate phones without banning them.',
      'One caveat: the trials involved only volunteer firms.'
    ],
    practice: [
      G('c2-arguments-p1', 'grammar', '___ worries me is not the cost but the delay.', ['What'], 'Pseudo-cleft: "What worries me is…".', 1),
      M('c2-arguments-p2', 'vocab', '"Either we ban cars from the centre or the city will choke." If other options exist, this is a…', ['false dichotomy', 'steelman', 'caveat', 'tautology'], 0, 'Presenting only two options when more exist is a false dichotomy.', 1),
      O('c2-arguments-p3', 'grammar', 'Build the cleft sentence.', ['It was', 'the methodology,', 'not the conclusions,', 'that', 'reviewers questioned'], ['It was the methodology not the conclusions that reviewers questioned'], '"It was X, not Y, that…" focuses and contrasts.', 2),
      M('c2-arguments-p4', 'vocab', 'To "steelman" an opponent\'s view means to…', ['restate it in its strongest form', 'attack it aggressively', 'misrepresent it', 'ignore it'], 0, 'The opposite of a straw man.', 2),
      E('c2-arguments-p5', 'grammar', 'What the report fails to explaining is why costs rose so quickly.', ['What the report', 'fails to explaining', 'is why', 'costs rose so quickly'], 1, '"Fail to" + base form: "fails to explain".', 1)
    ],
    test: {
      reading: {
        title: 'Opinion column: The four-day week',
        text: `Proponents of the four-day week point to trials in which productivity held steady while staff wellbeing improved. It would be churlish to dismiss these results, and I do not. What I question is the leap from "it worked here" to "it will work everywhere".

The firms that volunteered for the trials were, almost by definition, those most confident they could manage the change: software companies, consultancies, organisations whose output is measured in tasks rather than hours. What the trials have not shown is how a hospital ward or a primary school would cope.

To say this is not to argue that the idea should be abandoned; that would be a false dichotomy of the sort the debate already suffers from. It is to argue that the burden of proof lies with those who would extend it to sectors where an absent worker cannot simply be replaced by a more focused one.`
      },
      listening: {
        title: 'Debate: phones in schools',
        script: [
          { speaker: 'Grace', accent: 'en-GB', text: 'The evidence on attention is fairly clear: phones in classrooms are a distraction.' },
          { speaker: 'Marcus', accent: 'en-GB', text: 'I don\'t dispute that. What I dispute is that a total ban is the only alternative to the status quo. You\'re presenting it as phones everywhere or phones nowhere.' },
          { speaker: 'Grace', accent: 'en-GB', text: 'That\'s not quite fair. I\'ve said schools could allow them at lunch.' },
          { speaker: 'Marcus', accent: 'en-GB', text: 'Fine. Then let me put your case at its strongest: a ban during lessons, with exceptions for teaching. I could live with that. What worries me is the next step. If we ban phones, why not laptops? Why not…' },
          { speaker: 'Grace', accent: 'en-GB', text: 'Now who\'s sliding down the slope?' },
          { speaker: 'Marcus', accent: 'en-GB', text: 'Touché. Though in my defence, I did stop before the bottom.' }
        ]
      },
      questions: [
        M('c2-arguments-t1', 'reading', 'What is the writer\'s attitude to the trial results?', ['Rejects them as fabricated', 'Accepts them as valid within limits', 'Considers them proof the policy works everywhere', 'Has not read them'], 1, '"It would be churlish to dismiss these results, and I do not."', 1),
        M('c2-arguments-t2', 'reading', 'What is the writer\'s main methodological criticism of the trials?', ["The trials were too short to show long-term effects.","The participating firms chose themselves and were unrepresentative.","Productivity was measured in hours rather than in tasks.","The trials ignored the effect of the shorter week on staff wellbeing and stress."], 1, 'Volunteer firms were "those most confident they could manage the change": self-selection.', 2),
        M('c2-arguments-t3', 'reading', 'Why does the writer mention a "false dichotomy"?', ["To accuse supporters of misrepresenting the trial results","To reject the choice between adopting it everywhere and abandoning it","To argue that the trials compared the wrong kinds of organisations","To admit that the case against the policy is not yet proven"], 1, 'The writer refuses both extremes: abandon vs universal adoption.', 3),
        M('c2-arguments-t4', 'reading', 'Which statement would the writer most likely agree with?', ["The four-day week should be introduced in hospitals immediately.","Evidence from sectors such as health and education is needed before wider adoption.","The trials prove that the idea cannot work outside software companies and consultancies.","Wellbeing is irrelevant to productivity."], 1, 'The burden of proof lies with those extending it to such sectors.', 2),
        M('c2-arguments-t5', 'listening', 'What does Marcus initially accuse Grace of?', ['Using a false dichotomy', 'Cherry-picking evidence', 'Attacking his character', 'Begging the question'], 0, '"Phones everywhere or phones nowhere" = presenting only two options.', 2),
        M('c2-arguments-t6', 'listening', 'When Marcus reformulates Grace\'s case, he…', ["exaggerates it on purpose so that it becomes much easier to attack","restates it in its strongest, most reasonable form","abandons his own view","quotes research she has not read"], 1, '"Let me put your case at its strongest" = steelmanning.', 2),
        M('c2-arguments-t7', 'listening', 'What does Grace mean by "Now who\'s sliding down the slope?"', ["Marcus is now committing a slippery-slope fallacy himself.","Marcus is now presenting her case as phones everywhere or nowhere.","Marcus has finally accepted the case for a total ban on phones.","Marcus is trying to move the debate on to a different topic."], 0, 'His "why not laptops?" chain is a slippery-slope argument: she turns his criticism back on him.', 3),
        M('c2-arguments-t8', 'listening', 'Marcus\'s final remark is best described as…', ["an irritated denial","a humorous partial concession","a complete change of position","a formal apology to Grace"], 1, '"Touché" concedes the point; "I did stop before the bottom" defends himself with humour.', 2),
        O('c2-arguments-t9', 'grammar', 'Build the pseudo-cleft sentence.', ['What', 'the trials', 'have not shown', 'is', 'how schools would cope'], ['What the trials have not shown is how schools would cope'], 'Pseudo-cleft: What-clause + be + focused element.', 2),
        M('c2-arguments-t10', 'grammar', 'All ___ is a fair hearing; we are not asking for special treatment.', ['we ask for', 'what we ask for', 'of which we ask', 'we ask it for'], 0, '"All (that) we ask for is…" is the focusing frame.', 2),
        G('c2-arguments-t11', 'grammar', 'The reason ___ the scheme collapsed is that nobody consulted the people it was meant to help.', ['why', 'that'], '"The reason why/that… is that…" focuses on the explanation.', 1),
        E('c2-arguments-t12', 'grammar', 'It was the cost, not the design, who persuaded the council to reject the bid.', ['It was the cost,', 'not the design,', 'who persuaded', 'the council to reject the bid'], 2, 'For things, the cleft uses "that": "that persuaded the council".', 3),
        M('c2-arguments-t13', 'vocab', '"He has never lied, because he always tells the truth." This argument…', ["begs the question by assuming what it claims to prove","is a slippery slope that moves from one claim to another","is an appeal to emotion that avoids giving evidence","uses a false dichotomy between lying and telling the truth"], 0, 'The premise simply restates the conclusion.', 3),
        G('c2-arguments-t14', 'vocab', 'Critics accused the minister of ___-picking statistics that suited her case and ignoring the rest.', ['cherry'], '"Cherry-pick" = choose only favourable evidence.', 1),
        M('c2-arguments-t15', 'vocab', '"The new policy was introduced in May, so it must be responsible for the rise in sales in June." The conclusion simply does not follow. This is a…', ['non sequitur', 'caveat', 'steelman', 'devil\'s advocate'], 0, 'A non sequitur is a conclusion that does not follow logically.', 2),
        M('c2-arguments-t16', 'vocab', 'One important ___: the data only cover urban areas, so rural trends may differ.', ['caveat', 'corollary', 'codicil', 'coda'], 0, 'A caveat is a warning or limitation.', 1)
      ]
    },
    task: { kind: 'speaking', prompt: 'Choose a controversial claim (e.g. "Homework should be abolished"). In 3 minutes: steelman the side you disagree with, then rebut it, using at least two cleft sentences and naming one fallacy that often appears in this debate.', checklist: ['I stated the opposing view in its strongest form first.', 'I used at least two cleft or pseudo-cleft sentences.', 'I named and explained one fallacy accurately.', 'I added a caveat to my own position.'] }
  },

  // ───────────────────────────── 10 · Advanced Professional Communication
  {
    id: 'c2-professional', level: 'C2', n: 10, title: 'Advanced Professional Communication',
    objective: 'By the end you can negotiate, disagree and decline diplomatically in senior professional settings, decode understatement and implied criticism in meetings, and write emails that protect relationships while holding firm.',
    vocab: [
      { w: 'stakeholder', m: 'a person or group with an interest in a project' },
      { w: 'scope creep', m: 'gradual, uncontrolled expansion of a project\'s requirements' },
      { w: 'deliverable', m: 'a specific product or result to be handed over' },
      { w: 'mitigate', m: 'make a risk or problem less severe' },
      { w: 'escalate', m: 'pass an issue to a higher level of management' },
      { w: 'push back', m: 'resist or object to a request or plan' },
      { w: 'keep someone in the loop', m: 'keep them informed' },
      { w: 'reservations', m: 'doubts: I have some reservations about the timeline' },
      { w: 'relitigate', m: 'argue again about something already decided' },
      { w: 'flag (up)', m: 'draw attention to a potential problem' },
      { w: 'a steer', m: 'guidance on which direction to take' }
    ],
    grammar: {
      title: 'Diplomatic softening and distancing',
      text: 'Senior professionals soften requests and criticism with distancing devices: past forms for present meaning ("I was wondering whether…"), modal perfects for tactful criticism ("It might have been preferable to…"), negative questions as suggestions ("Wouldn\'t it make sense to…?"), tentative frames ("It might be worth considering…", "I\'m not entirely convinced that…") and downtoners (slightly, a little, somewhat). Note: after "if" in such suggestions use the past simple, not "would".',
      ex: [
        'I was wondering whether we could revisit the budget.',
        'It might have been preferable to consult the team first.',
        'Wouldn\'t it be better if we postponed the launch?',
        'I\'m not entirely convinced that this is the right approach.'
      ]
    },
    examples: [
      'I should be candid: the additional deliverables fall some way outside the agreed scope.',
      'If I could just push back a little: we flagged this risk in July.',
      'Let\'s not relitigate July. What I need is a realistic date and a mitigation plan.',
      'Could you keep me in the loop as the supplier situation develops?'
    ],
    practice: [
      G('c2-professional-p1', 'grammar', 'I ___ wondering whether we might revisit the budget before Friday.', ['was', 'am', 'have been'], 'The past continuous "I was wondering" is a polite distancing device.', 1),
      M('c2-professional-p2', 'grammar', 'Which is the most diplomatic way to disagree with a senior colleague?', ['I\'m not entirely convinced that this is the best approach.', 'That\'s wrong.', 'You clearly haven\'t thought about this.', 'No way will that work.'], 0, 'Negated tentative frame + downtoner softens disagreement.', 1),
      M('c2-professional-p3', 'vocab', 'To ___ a risk is to reduce its severity or likelihood.', ['mitigate', 'militate', 'migrate', 'mediate'], 0, 'Mitigate = lessen. "Militate against" means to make less likely; it is often confused.', 2),
      E('c2-professional-p4', 'grammar', 'Wouldn\'t it be better if we would postpone the launch until March?', ['Wouldn\'t it be better', 'if we would', 'postpone the launch', 'until March'], 1, 'After "if" in this hypothetical, use the past simple: "if we postponed".', 2),
      O('c2-professional-p5', 'grammar', 'Build the tactful criticism.', ['It might', 'have been', 'preferable', 'to consult', 'the team first'], ['It might have been preferable to consult the team first'], 'Modal perfect + "preferable" criticises past action gently.', 2)
    ],
    test: {
      reading: {
        title: 'Email: responding to a revised brief',
        text: `Dear Ms Okafor,

Thank you for sharing the revised brief. We were pleased to see the project's ambitions growing, and we would very much like to support them.

I should be candid, however: the additional deliverables fall some way outside the scope we agreed in March, and we would not want to commit to them without being confident of delivering them to the standard you rightly expect. It might therefore be worth discussing whether the timeline could be extended, or whether certain elements could be deferred to a second phase.

I wonder, too, whether it would make sense to bring your finance team into that conversation at an early stage, so that any revised costs come as no surprise.

I would be happy to set up a call at your convenience.

With kind regards,
Daniel Reyes`
      },
      listening: {
        title: 'Project meeting: the launch date',
        script: [
          { speaker: 'Karen', accent: 'en-GB', text: 'So, Ben, where are we on the launch date?' },
          { speaker: 'Ben', accent: 'en-GB', text: 'We\'re on track, broadly. There are one or two dependencies that could be described as lively.' },
          { speaker: 'Karen', accent: 'en-GB', text: 'Lively.' },
          { speaker: 'Ben', accent: 'en-GB', text: 'The supplier has been somewhat creative with their delivery estimates.' },
          { speaker: 'Aisha', accent: 'en-GB', text: 'If I could just come in there. We raised the supplier risk in July. It might have been helpful to take it higher at that point.' },
          { speaker: 'Ben', accent: 'en-GB', text: 'That\'s fair. With hindsight, we were perhaps more optimistic than the evidence warranted.' },
          { speaker: 'Karen', accent: 'en-GB', text: 'OK. Let\'s not go back over July. What I need by Friday is a realistic date and a plan for reducing the risk.' }
        ]
      },
      questions: [
        M('c2-professional-t1', 'reading', 'What is the main purpose of the email?', ["To accept the new deliverables while warning about costs","To resist an expansion of scope diplomatically while proposing options","To end the project politely before its scope grows any further than was agreed in March","To ask the finance team to approve a higher price for the work"], 1, 'It declines to commit without changes, and offers timeline extension or phasing.', 2),
        M('c2-professional-t2', 'reading', 'The phrase "the standard you rightly expect" mainly serves to…', ["flatter the client so that the refusal is easier to accept","present the refusal as protecting the client's own interests","suggest gently that the client's expectations are too high","remind the client of the standards agreed in the contract"], 1, 'It reframes caution as care for quality the client values.', 3),
        M('c2-professional-t3', 'reading', 'By suggesting the finance team join the conversation, the writer tactfully indicates that…', ['the extra work will cost more', 'the client has made an accounting error', 'his own company has financial problems', 'the project should be cancelled'], 0, '"So that any revised costs come as no surprise" implies higher costs without stating them bluntly.', 2),
        M('c2-professional-t4', 'listening', 'When Ben calls the dependencies "lively", he is…', ["being genuinely enthusiastic about them","using understatement to signal that they are problematic","describing a team that is very busy and energetic at the moment","joking that there are no real problems to report"], 1, '"Lively" is a playful understatement for "troublesome".', 2),
        M('c2-professional-t5', 'listening', 'What does Ben imply about the supplier?', ["It has delivered earlier than expected.","Its delivery estimates are unreliable.","It has found inventive ways to save time.","It is about to stop working with them."], 1, '"Somewhat creative with their delivery estimates" = the dates are not to be trusted.', 2),
        M('c2-professional-t6', 'listening', 'Aisha\'s contribution implies that Ben\'s team…', ["should have escalated the warning earlier","should change to a more reliable supplier immediately","raised the risk in July","has done nothing wrong"], 0, '"It might have been helpful to take it higher at that point" is tactful criticism.', 2),
        M('c2-professional-t7', 'listening', 'What is Karen\'s priority at the end of the meeting?', ["Finding out why the July warning was ignored","Getting a realistic date and a risk plan","Moving the launch date back by several months","Thanking Ben and Aisha for being so honest"], 1, '"Let\'s not go back over July" refocuses on solutions.', 1),
        G('c2-professional-t8', 'grammar', 'You ___ have told me sooner; it would have saved us a week. (tactful modal)', ['might', 'could', 'should'], 'Modal perfect "might/could have told" is a soft reproach.', 2),
        M('c2-professional-t9', 'grammar', 'Which sentence makes a suggestion most diplomatically?', ['It might be worth considering a phased launch.', 'We must obviously have a phased launch.', 'A phased launch, do it.', 'You will consider a phased launch.'], 0, '"It might be worth considering…" is a tentative frame.', 1),
        E('c2-professional-t10', 'grammar', 'I was wondering if you could possibly to send me the revised figures before Friday.', ['I was wondering', 'if you could possibly to send', 'me the revised figures', 'before Friday'], 1, 'A modal is followed by the bare infinitive: "if you could possibly send".', 3),
        O('c2-professional-t11', 'grammar', 'Build the diplomatic negative question.', ['Wouldn\'t it', 'make sense', 'to involve', 'the finance team', 'at this stage'], ['Wouldn\'t it make sense to involve the finance team at this stage'], 'A negative question presents a suggestion as something the listener might already agree with.', 2),
        G('c2-professional-t12', 'vocab', 'Please keep me in the ___ about any changes to the delivery schedule.', ['loop'], '"Keep someone in the loop" = keep them informed.', 1),
        M('c2-professional-t13', 'vocab', 'If a junior manager cannot resolve a dispute, she may need to ___ it to a director.', ['escalate', 'mitigate', 'deliver', 'defer'], 0, 'Escalate = pass to a higher level.', 1),
        M('c2-professional-t14', 'vocab', 'The gradual, uncontrolled growth of a project\'s requirements beyond what was agreed is called…', ['scope creep', 'mission statement', 'bandwidth', 'a deliverable'], 0, 'Scope creep is a classic project risk.', 2),
        M('c2-professional-t15', 'vocab', 'I have some ___ about the timeline; it looks rather ambitious to me.', ['reservations', 'bookings', 'preservations', 'observances'], 0, '"Have reservations about" = have doubts about.', 3)
      ]
    },
    task: { kind: 'writing', minWords: 180, prompt: 'A client has asked for extra work at no extra cost and an earlier deadline. Write a 180–220 word email that declines diplomatically, protects the relationship and proposes two alternatives.', checklist: ['I opened positively and acknowledged the client\'s goals.', 'I used at least three distancing devices (past forms, modal perfects, tentative frames).', 'I was clear about what I cannot do, without sounding defensive.', 'I proposed two concrete alternatives and a next step.'] }
  }
];
