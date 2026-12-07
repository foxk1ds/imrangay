// LEVEL UP · C1 Mock Test. Original LEVEL UP material, inspired by the style of C1 Advanced. Not an official exam.
import type { LevelMock } from '../topics/types';

export const MOCK: LevelMock = {
  id: 'mock-c1', level: 'C1', title: 'C1 Advanced-style Mock Test',
  format: 'Academic, exam-style C1 test inspired by C1 Advanced (not official): Use of English (open cloze, word formation, key-word transformations, collocation), a demanding feature article plus a cross-text opinion comparison, a lecture and an academic discussion, an essay and a proposal (220–260 words each) and a three-part speaking test.',
  minutes: 90,
  parts: [
    {
      id: 'cloze', skill: 'use', title: 'Part 1A · Use of English: open cloze',
      instructions: 'The sentences come from an article about the history of maps. Write ONE word in each gap.',
      questions: [
        { id: 'mock-c1-cloze-1', skill: 'grammar', type: 'gap', q: 'Early mapmakers often filled unexplored regions with sea monsters, ___ though they had no evidence that such creatures existed.', answer: ['even'], explain: 'Even though = despite the fact that (emphatic concession).', difficulty: 1 },
        { id: 'mock-c1-cloze-2', skill: 'grammar', type: 'gap', q: '___ was not until the eighteenth century that longitude could be measured accurately at sea.', answer: ['It'], explain: 'It-cleft: It was not until… that…', difficulty: 1 },
        { id: 'mock-c1-cloze-3', skill: 'grammar', type: 'gap', q: 'Maps were valued not only as practical tools ___ also as symbols of royal power.', answer: ['but'], explain: 'Not only… but also…', difficulty: 1 },
        { id: 'mock-c1-cloze-4', skill: 'grammar', type: 'gap', q: 'The more detailed a map became, the ___ it cost to engrave and print.', answer: ['more'], explain: 'The + comparative…, the + comparative…', difficulty: 2 },
        { id: 'mock-c1-cloze-5', skill: 'grammar', type: 'gap', q: 'Some mapmakers were accused of inventing islands to attract funding, a charge ___ was occasionally justified.', answer: ['which'], explain: 'A non-defining relative clause after a noun in apposition needs which (that is not used after a comma).', difficulty: 2 },
        { id: 'mock-c1-cloze-6', skill: 'grammar', type: 'gap', q: 'No ___ had satellite images become freely available than sales of paper road atlases began to collapse.', answer: ['sooner'], explain: 'No sooner had… than… (inversion after a negative adverbial).', difficulty: 3 },
      ],
    },
    {
      id: 'wordform', skill: 'use', title: 'Part 1B · Use of English: word formation',
      instructions: 'Use the word in CAPITALS to form a word that fits the gap.',
      questions: [
        { id: 'mock-c1-wordform-1', skill: 'vocab', type: 'gap', q: 'The report highlighted growing ___ between rich and poor regions of the country. (EQUAL)', answer: ['inequality', 'inequalities'], explain: 'Negative prefix in- + noun suffix -ity: inequality.', difficulty: 1 },
        { id: 'mock-c1-wordform-2', skill: 'vocab', type: 'gap', q: 'Psychologists have repeatedly questioned the ___ of eyewitness testimony in criminal trials. (RELY)', answer: ['reliability'], explain: 'Rely → reliable → reliability (noun).', difficulty: 1 },
        { id: 'mock-c1-wordform-3', skill: 'vocab', type: 'gap', q: 'The trial found no statistically ___ difference between the two treatments. (SIGNIFY)', answer: ['significant'], explain: 'Statistically significant is a fixed academic collocation.', difficulty: 2 },
        { id: 'mock-c1-wordform-4', skill: 'vocab', type: 'gap', q: 'Rainfall in the region has become increasingly ___, making planning difficult for farmers. (PREDICT)', answer: ['unpredictable', 'erratic'], explain: 'The context (planning is difficult) requires the negative form: unpredictable.', difficulty: 2 },
        { id: 'mock-c1-wordform-5', skill: 'vocab', type: 'gap', q: 'The museum has published a ___ guide covering every period of the city\'s history. (COMPREHEND)', answer: ['comprehensive'], explain: 'Comprehensive = complete, covering everything (not comprehensible).', difficulty: 3 },
        { id: 'mock-c1-wordform-6', skill: 'vocab', type: 'gap', q: 'The council\'s highly ___ decision to close the library led to weeks of protest. (CONTROVERSY)', answer: ['controversial'], explain: 'Controversy (noun) → controversial (adjective).', difficulty: 2 },
      ],
    },
    {
      id: 'kwt', skill: 'use', title: 'Part 1C · Use of English: key-word transformations',
      instructions: 'Complete the second sentence so that it means the same as the first. Use the word in brackets and write 2–3 words in the gap.',
      questions: [
        { id: 'mock-c1-kwt-1', skill: 'use', type: 'gap', q: 'I\'m sure the minister didn\'t know about the report. (HAVE) → The minister ___ about the report.', answer: ["can't have known", 'cannot have known', "couldn't have known", 'could not have known'], explain: "Can't/couldn't have + past participle expresses a confident negative deduction about the past.", difficulty: 2 },
        { id: 'mock-c1-kwt-2', skill: 'use', type: 'gap', q: 'We understood the danger only when the results were published. (ONLY) → ___ the results were published did we understand the danger.', answer: ['only when', 'only after', 'only once'], explain: 'Only when + clause, then inversion in the main clause (did we understand).', difficulty: 2 },
        { id: 'mock-c1-kwt-3', skill: 'use', type: 'gap', q: 'People believe that the painting was stolen in the 1970s. (HAVE) → The painting is believed ___ stolen in the 1970s.', answer: ['to have been'], explain: 'Reporting passive + perfect passive infinitive for a past event.', difficulty: 2 },
        { id: 'mock-c1-kwt-4', skill: 'use', type: 'gap', q: 'It was unnecessary for you to bring food, but thank you anyway. (NEED) → You ___ food, but thank you anyway.', answer: ["needn't have brought", 'need not have brought'], explain: "Needn't have + past participle = it was done, but it was not necessary.", difficulty: 3 },
        { id: 'mock-c1-kwt-5', skill: 'use', type: 'gap', q: 'The price surprised me more than anything else. (WHAT) → ___ me most was the price.', answer: ['what surprised'], explain: 'Wh-cleft: What surprised me most was…', difficulty: 1 },
      ],
    },
    {
      id: 'colloc', skill: 'use', title: 'Part 1D · Use of English: collocation',
      instructions: 'Choose the word that best completes each sentence.',
      questions: [
        { id: 'mock-c1-colloc-1', skill: 'vocab', type: 'mcq', q: 'The new evidence ___ serious doubt on the original findings.', options: ["puts", "makes", "gives", "casts"], answer: 3, explain: 'Cast doubt on = make something seem less certain.', difficulty: 1 },
        { id: 'mock-c1-colloc-2', skill: 'vocab', type: 'mcq', q: 'In her paper, the author ___ a clear distinction between short-term and long-term memory.', options: ["takes", "draws", "sets", "does"], answer: 1, explain: 'Draw a distinction between = show that two things are different.', difficulty: 2 },
        { id: 'mock-c1-colloc-3', skill: 'vocab', type: 'mcq', q: 'After years of debate, scientists have yet to ___ a consensus on the issue.', options: ["take", "reach", "make", "do"], answer: 1, explain: 'Reach a consensus is the standard collocation.', difficulty: 1 },
        { id: 'mock-c1-colloc-4', skill: 'vocab', type: 'mcq', q: 'The plan to merge the two departments met with ___ opposition from staff.', options: ["tall", "wide", "fierce", "thick"], answer: 2, explain: 'Fierce opposition = very strong opposition.', difficulty: 2 },
        { id: 'mock-c1-colloc-5', skill: 'vocab', type: 'mcq', q: 'The findings could have far-___ implications for public health policy.', options: ["stretching", "spreading", "going", "reaching"], answer: 3, explain: 'Far-reaching implications = effects that are wide and significant.', difficulty: 2 },
      ],
    },
    {
      id: 'reading', skill: 'reading', title: 'Part 2A · Reading: feature article',
      instructions: 'Read the article and choose the best answer to each question. Focus on implied meaning, the writer\'s attitude and how the text is organised.',
      passage: 'The duty to forget\n\nFor most of human history, forgetting was the default and remembering took effort. Letters were lost, diaries burned, gossip faded along with the people who spread it. A foolish remark made at twenty would, in all likelihood, have been forgotten by thirty, not least by the person who made it. Today the situation has been reversed. Remembering is effortless and automatic; it is forgetting that requires deliberate work, and often a lawyer.\n\nThis reversal is usually discussed as a problem of privacy, and it is one. But to frame it solely in those terms is, I think, to miss something. The more interesting question is not who can see our past, but what a permanently accessible past does to the way we think, individually and collectively.\n\nPsychologists have long argued that forgetting is not a failure of memory but one of its functions. A mind that retained everything with equal clarity would struggle to generalise, to prioritise or to move on. The few people documented as having exceptionally complete autobiographical memory do not, on the whole, describe it as a gift. Several have spoken of being unable to escape old embarrassments or grievances, which return as vividly as on the day they occurred. Forgetting, in other words, is part of how we decide what matters.\n\nSomething similar may be true of societies. Communities have traditionally allowed reputations to be rebuilt: the person who behaved badly in youth could, over time, become a respected figure, partly because the details had softened in public memory. It would be naive to romanticise this, since the same blurring has also allowed genuine wrongdoing to go unpunished. Yet it is hard to see how redemption is possible in a world where the worst moment of a person\'s life is permanently the first result of a search for their name.\n\nDefenders of the permanent record make a serious case. Archives protect the powerless against the powerful, who have always found it convenient for inconvenient facts to disappear. Historians, journalists and courts depend on records that cannot quietly be edited. Any system that allows people to erase their past, they argue, will be used most enthusiastically by precisely those with the most to hide. This objection deserves more than a dismissive reply; it is, to my mind, the strongest argument against any formal "right to be forgotten".\n\nPerhaps the answer lies in distinguishing between what is kept and what is surfaced. Nobody need destroy the archive. But there is a difference between a record that can be found by someone with good reason to look and one that is pushed, unprompted, in front of every prospective employer, landlord or date. Search engines and platforms already make countless decisions about what to rank highly; they are not neutral mirrors of the past but active editors of it. The question is whether those editorial choices should take account of time.\n\nNone of this will be easy to put into practice, and there will be hard cases at every boundary. But the alternative, a culture in which nothing fades, seems to me neither natural nor especially humane. We built our institutions for creatures who forget. It may be time to ask what kind of institutions we need now that, in one crucial sense, we no longer do.',
      questions: [
        { id: 'mock-c1-reading-1', skill: 'reading', type: 'mcq', q: 'What is the main point of the first paragraph?', options: ["People today have worse memories than in the past.", "Remembering and forgetting have swapped places in terms of the effort they require.", "Legal action is the best way to protect one's reputation.", "Diaries and letters were more reliable than digital records."], answer: 1, explain: 'Forgetting used to be the default; now remembering is effortless and forgetting takes deliberate work.', difficulty: 1 },
        { id: 'mock-c1-reading-2', skill: 'reading', type: 'mcq', q: 'In the second paragraph, the writer suggests that treating the issue purely as one of privacy…', options: ["exaggerates the risks that permanent digital records pose.","is mistaken, because privacy is no longer a real concern.","overlooks its effect on how people and societies think.","ignores the question of who is able to see our past."], answer: 2, explain: 'Privacy is "one" problem, but framing it "solely in those terms" misses the effect on thinking.', difficulty: 2 },
        { id: 'mock-c1-reading-3', skill: 'reading', type: 'mcq', q: 'Why does the writer refer to people with exceptionally complete memories?', options: ["To show that a complete memory can be trained with practice.","To suggest that remembering embarrassments helps people learn.","To illustrate how rare and valuable a perfect memory is.","To support the idea that forgetting serves a useful purpose."], answer: 3, explain: 'They find total recall a burden, which supports the claim that forgetting is a function of memory.', difficulty: 2 },
        { id: 'mock-c1-reading-4', skill: 'reading', type: 'mcq', q: 'What is the purpose of the sentence beginning "It would be naive to romanticise this"?', options: ["To suggest that reputations should only rarely be allowed to recover.","To withdraw the claim that forgetting makes redemption possible.","To criticise communities that are too quick to punish wrongdoing.","To admit a drawback of social forgetting before continuing the argument."], answer: 3, explain: 'The writer concedes that blurring lets wrongdoing go unpunished, then returns to the point with "Yet…".', difficulty: 3 },
        { id: 'mock-c1-reading-5', skill: 'reading', type: 'mcq', q: 'What is the writer\'s attitude to those who defend the permanent record?', options: ["Hostile, believing they have the most to hide themselves.","Respectful, considering their objection the most serious one.","Dismissive, regarding their fears as largely exaggerated.","Neutral, presenting their view fairly but without offering any personal opinion."], answer: 1, explain: '"This objection deserves more than a dismissive reply… the strongest argument against…"', difficulty: 2 },
        { id: 'mock-c1-reading-6', skill: 'reading', type: 'mcq', q: 'What solution does the writer propose in the sixth paragraph?', options: ["Destroying records after a fixed period.", "Allowing individuals to edit archives themselves.", "Keeping records but limiting how prominently old information is displayed.", "Banning search engines from ranking personal information."], answer: 2, explain: 'Distinguish between what is kept and what is surfaced: "Nobody need destroy the archive."', difficulty: 2 },
        { id: 'mock-c1-reading-7', skill: 'reading', type: 'mcq', q: 'In the final sentence, what does "we no longer do" refer to?', options: ["Building institutions that suit the way we live now.","Asking hard questions about the society we want.","Behaving humanely towards people who made mistakes.","Forgetting, because our records now remember for us."], answer: 3, explain: 'It refers back to "creatures who forget": collectively, through technology, we no longer forget.', difficulty: 3 },
      ],
    },
    {
      id: 'crosstext', skill: 'reading', title: 'Part 2B · Reading: comparing opinions',
      instructions: 'Four writers give their views on whether universities should replace live lectures with recorded online material. Read the extracts and answer the questions.',
      passage: 'Writer A (a lecturer)\nLectures are often caricatured as passive. Yet a good lecture models how an expert actually thinks: the hesitation, the revision, the enthusiasm. A recording can capture the content, but students who watch it alone at double speed lose the sense of belonging to an intellectual community. That said, the hour-long monologue delivered to four hundred students is hard to defend. Smaller, interactive sessions would serve everyone better.\n\nWriter B (a student representative)\nStudents\' lives have changed; many now work part-time to cover their costs. Recorded material lets them study when they can. The claim that sitting in a lecture hall makes you part of a community strikes me as rather romantic. Universities should spend whatever they save on small-group teaching, where genuine discussion actually happens.\n\nWriter C (an education researcher)\nThe research on recorded teaching is mixed. Students who are already well organised tend to do well with it; those who struggle often fall further behind without the structure of timetabled classes. Any large-scale shift online therefore risks widening existing gaps in attainment unless it is accompanied by targeted support.\n\nWriter D (a university administrator)\nLecture theatres are expensive to maintain and are rarely full after the first few weeks of term. Putting content online is simply efficient. Worries about community are overstated: students find their communities through clubs, societies and shared housing, not by sitting in rows. And every student, whatever their background, gains equally from the flexibility.',
      questions: [
        { id: 'mock-c1-crosstext-1', skill: 'reading', type: 'mcq', q: 'Which writer shares B\'s view that the community value of attending lectures is overstated?', options: ['Writer A', 'Writer C', 'Writer D', 'None of the other writers'], answer: 2, explain: 'D says worries about community are overstated; A takes the opposite view and C does not discuss it.', difficulty: 2 },
        { id: 'mock-c1-crosstext-2', skill: 'reading', type: 'mcq', q: 'Which writer\'s opinion on who benefits from recorded material directly contradicts C\'s?', options: ['Writer A', 'Writer B', 'Writer D', 'None of the other writers'], answer: 2, explain: 'C says weaker students may fall behind; D claims every student gains equally.', difficulty: 2 },
        { id: 'mock-c1-crosstext-3', skill: 'reading', type: 'mcq', q: 'Which writer, like B, favours moving resources towards smaller, more interactive teaching?', options: ['Writer A', 'Writer C', 'Writer D', 'None of the other writers'], answer: 0, explain: 'A says smaller, interactive sessions would serve everyone better.', difficulty: 2 },
        { id: 'mock-c1-crosstext-4', skill: 'reading', type: 'mcq', q: 'Which writer bases their view mainly on research findings rather than personal or institutional priorities?', options: ['Writer A', 'Writer B', 'Writer C', 'Writer D'], answer: 2, explain: 'C refers to research and avoids personal or financial arguments.', difficulty: 1 },
      ],
    },
    {
      id: 'lecture', skill: 'listening', title: 'Part 3A · Listening: lecture extract',
      instructions: 'Listen to part of a university lecture about ecological "tipping points". Choose the best answer. Pay attention to the lecturer\'s stance and what is implied.',
      script: [
        { speaker: 'Lecturer', accent: 'en-GB', text: 'Good morning. Today I want to look at a term that has travelled a long way from where it started: the "tipping point". You\'ll hear it applied to everything from coral reefs to fashion trends, and that, I\'d suggest, is part of the problem.' },
        { speaker: 'Lecturer', accent: 'en-GB', text: 'In ecology, the idea is fairly specific. A system, a lake, say, can absorb a certain amount of pressure, nutrient run-off from farms for instance, without much visible change. Then, beyond some threshold, it shifts quite abruptly into a different state: clear water becomes murky and dominated by algae. And, crucially, reducing the pressure again doesn\'t necessarily bring it back. The lake may stay murky long after the run-off has been cut.' },
        { speaker: 'Lecturer', accent: 'en-GB', text: 'Now, that last feature is what makes tipping points so important for policy. If damage were simply proportional to pressure, we could afford to wait and see. If it isn\'t, waiting may turn out to be the most expensive option of all.' },
        { speaker: 'Lecturer', accent: 'en-GB', text: 'But I want to sound a note of caution. Thresholds are much easier to identify after they\'ve been crossed than before. Some researchers claim to have found early-warning signals, a system recovering more slowly from small disturbances, for example. These are promising. Whether they\'re reliable enough to base regulation on is, frankly, still an open question, and anyone who tells you otherwise is probably selling something.' },
        { speaker: 'Lecturer', accent: 'en-GB', text: 'So where does that leave us? Not, I\'d argue, with paralysis. Uncertainty about exactly where a threshold lies is not a reason to approach it at full speed. If anything, it\'s an argument for leaving a wider margin.' },
      ],
      questions: [
        { id: 'mock-c1-lecture-1', skill: 'listening', type: 'mcq', q: 'Why does the lecturer regard the popularity of the term as "part of the problem"?', options: ["It is too technical for the public.", "It was originally a term from fashion.", "Its meaning has become vague through overuse.", "Ecologists refuse to use it."], answer: 2, explain: 'Applying it to everything from reefs to fashion has stretched its specific meaning.', difficulty: 2 },
        { id: 'mock-c1-lecture-2', skill: 'listening', type: 'mcq', q: 'Which feature of tipping points does the lecturer single out as especially relevant to policy?', options: ["The change may not reverse when the pressure is removed.","The change is slow enough for policy to respond in time.","The threshold can be predicted well before it is reached.","The damage grows in proportion to the pressure applied."], answer: 0, explain: '"That last feature", that reducing pressure may not bring the system back, matters for policy.', difficulty: 1 },
        { id: 'mock-c1-lecture-3', skill: 'listening', type: 'mcq', q: 'What does the lecturer imply by saying waiting "may turn out to be the most expensive option"?', options: ["Delay could allow damage that is very costly or impossible to undo.","Waiting for better research will cost governments a great deal.","Monitoring lakes and other ecosystems for warning signs is becoming very expensive.","Acting early is always the cheapest choice, whatever the situation."], answer: 0, explain: 'If damage is not proportional and may be irreversible, delay risks high costs.', difficulty: 2 },
        { id: 'mock-c1-lecture-4', skill: 'listening', type: 'mcq', q: 'What is the lecturer\'s attitude to early-warning signals?', options: ["Interested, but unsure they are reliable enough yet to base rules on","Enthusiastic, believing they are already reliable enough to guide regulation now","Dismissive, since thresholds can only be found once they are crossed","Neutral, reporting other researchers' claims without judging them"], answer: 0, explain: 'She calls them "promising" but says their reliability for regulation is "still an open question".', difficulty: 3 },
        { id: 'mock-c1-lecture-5', skill: 'listening', type: 'mcq', q: 'What conclusion does the lecturer draw from the uncertainty?', options: ["Tipping points are a myth.", "Uncertainty justifies a more cautious approach.", "Regulation should be abandoned.", "Nothing should be done until thresholds are known."], answer: 1, explain: 'Uncertainty "is an argument for leaving a wider margin".', difficulty: 2 },
      ],
    },
    {
      id: 'discussion', skill: 'listening', title: 'Part 3B · Listening: discussion between academics',
      instructions: 'Listen to two academics discussing whether researchers should be required to publish plain-language summaries. Choose the best answer.',
      script: [
        { speaker: 'Host', accent: 'en-GB', text: 'Joining me are Professor Ana Ruiz, a historian, and Dr Ben Carter, a physicist. The question: should researchers be required to publish plain-language summaries of their work?' },
        { speaker: 'Prof Ruiz', accent: 'en-GB', text: 'I\'d go further than "required". If the public is paying for the research, the least we can do is explain it in a form people can actually read. At the moment we write almost exclusively for each other, and then we\'re surprised when people don\'t trust experts.' },
        { speaker: 'Dr Carter', accent: 'en-GB', text: 'I\'m sympathetic to the principle. Where I get uneasy is with the word "required". A good summary is a genuine skill, and a bad one can do real harm. Oversimplify a medical finding and people may act on it.' },
        { speaker: 'Prof Ruiz', accent: 'en-GB', text: 'But that\'s an argument for training, surely, not for silence.' },
        { speaker: 'Dr Carter', accent: 'en-GB', text: 'Partly. I\'d just point out that the incentives work against it. Nobody gets promoted for a clear summary. Make it compulsory without changing that, and you\'ll get a box-ticking exercise: three hurried sentences written the night before submission.' },
        { speaker: 'Prof Ruiz', accent: 'en-GB', text: 'Fair point. Though the same was once said about ethics statements, and now they\'re taken quite seriously.' },
        { speaker: 'Dr Carter', accent: 'en-GB', text: 'Are they? I\'ve reviewed a few that suggest otherwise.' },
        { speaker: 'Prof Ruiz', accent: 'en-GB', text: 'Well, some of them, then. My point stands: norms change when expectations change.' },
        { speaker: 'Dr Carter', accent: 'en-GB', text: 'I can live with that, provided universities actually reward the work. Otherwise we\'re just adding another unpaid task and calling it public engagement.' },
      ],
      questions: [
        { id: 'mock-c1-discussion-1', skill: 'listening', type: 'mcq', q: 'What is Professor Ruiz\'s main justification for plain-language summaries?', options: ["Clear summaries would make research cheaper to carry out.","Journals already expect researchers to write for the public.","Summaries would help academics in different fields understand each other's work better.","Publicly funded research should be understandable to the public."], answer: 3, explain: '"If the public is paying for the research, the least we can do is explain it…"', difficulty: 1 },
        { id: 'mock-c1-discussion-2', skill: 'listening', type: 'mcq', q: 'What concerns Dr Carter most about making summaries compulsory?', options: ["That summaries will reveal findings before they have been checked.","That, without rewards, summaries will be rushed and of poor quality.","That most members of the public will not read the summaries.","That the public will trust experts less once summaries appear."], answer: 1, explain: 'He predicts "a box-ticking exercise" because nobody is rewarded for a good summary.', difficulty: 2 },
        { id: 'mock-c1-discussion-3', skill: 'listening', type: 'mcq', q: 'How does Professor Ruiz respond to the risk of oversimplification?', options: ["She agrees that summaries should therefore remain optional.","She suggests that summaries should only be written by professionally trained writers.","She argues that it calls for training rather than avoiding summaries.","She claims the risk is exaggerated in most areas of research."], answer: 2, explain: '"That\'s an argument for training, surely, not for silence."', difficulty: 2 },
        { id: 'mock-c1-discussion-4', skill: 'listening', type: 'mcq', q: 'What does Dr Carter imply with "I\'ve reviewed a few that suggest otherwise"?', options: ["He has never read an ethics statement.", "Professor Ruiz has misunderstood ethics rules.", "Ethics statements are not always treated seriously.", "Ethics statements are better than summaries."], answer: 2, explain: 'He hints, with some irony, that some ethics statements he has seen were superficial.', difficulty: 3 },
        { id: 'mock-c1-discussion-5', skill: 'listening', type: 'mcq', q: 'What do the speakers broadly agree on by the end?', options: ["Summaries should become compulsory at once, whether or not universities reward the work.","Summaries should stay optional until researchers have been trained.","Ethics statements show that new rules are rarely taken seriously.","Summaries could become a valued norm if institutions reward the work."], answer: 3, explain: 'Ruiz says norms change with expectations; Carter accepts this "provided universities actually reward the work".', difficulty: 2 },
      ],
    },
  ],
  writing: [
    {
      id: 'mock-c1-w1', title: 'Writing 1 · Essay', genre: 'essay', minWords: 220, maxWords: 260, minutes: 45,
      prompt: 'Your class has attended a panel discussion on how governments can encourage people to lead healthier lives. You have made the notes below.\n\nMethods governments could use:\n• taxing unhealthy food and drink\n• public information campaigns\n• investing in local sports facilities\n\nWrite an essay discussing TWO of the methods. Explain which method you think would be more effective, giving reasons to support your opinion. You may use ideas from the panel, but use your own words.',
      keywords: ['health', 'healthier', 'tax', 'campaign', 'facilities', 'government', 'effective', 'behaviour', 'public', 'diet', 'exercise'],
      criteria: [
        'Content: discusses exactly two of the methods in depth and clearly states which is more effective, with reasons.',
        'Communicative achievement: consistently formal, academic register suitable for an essay; holds the reader\'s attention.',
        'Organisation: clear introduction, developed body paragraphs and a conclusion; ideas linked with varied, unobtrusive cohesive devices.',
        'Language: a wide range of structures (hedging, concession, inversion, cleft sentences) and precise vocabulary, with only occasional slips.',
      ],
    },
    {
      id: 'mock-c1-w2', title: 'Writing 2 · Proposal', genre: 'report', minWords: 220, maxWords: 260, minutes: 45,
      prompt: 'The principal of your college wants to improve the environment for independent study and has invited students to submit proposals. Write a proposal in which you describe the current problems with study spaces, suggest two or three specific improvements, and explain how students and the college would benefit.',
      keywords: ['study', 'students', 'library', 'space', 'quiet', 'proposal', 'recommend', 'improve', 'facilities', 'benefit', 'college'],
      criteria: [
        'Content: identifies current problems, makes specific, realistic suggestions and explains the benefits.',
        'Communicative achievement: persuasive yet formal tone appropriate for the principal; purpose stated at the start.',
        'Organisation: proposal format with clear sections or headings (e.g. Introduction, Current situation, Recommendations, Conclusion).',
        'Language: formal recommendation structures (I propose that…, it is essential that… be), nominalisation and precise vocabulary used accurately.',
      ],
    },
  ],
  speaking: [
    {
      id: 'mock-c1-s1', title: 'Speaking 1 · Interview', prepSeconds: 0, speakSeconds: 90,
      instructions: 'Answer each question in a few sentences. Give reasons and examples, and develop your answers beyond a simple response.',
      prompts: [
        'What do you think has been the most significant change in the way people learn over the past decade?',
        'Is there a skill you would like to master in the future? What draws you to it?',
        'How far do you think your surroundings influence the kind of person you become?',
      ],
    },
    {
      id: 'mock-c1-s2', title: 'Speaking 2 · Long turn: compare and speculate', prepSeconds: 30, speakSeconds: 75,
      instructions: 'Imagine three situations: (1) an apprentice learning a craft from an experienced worker in a workshop; (2) someone following an online course alone at home late at night; (3) students in a crowded university lecture hall. Choose TWO and compare them. Speculate about how the people might be feeling and what they might find most challenging.',
      prompts: [
        'Compare the two situations you have chosen.',
        'Why might the people have chosen to learn in this way?',
        'What might they find most difficult or rewarding?',
        'Which way of learning do you think leads to the deepest understanding, and why?',
      ],
    },
    {
      id: 'mock-c1-s3', title: 'Speaking 3 · Discussion on abstract issues', prepSeconds: 30, speakSeconds: 180,
      instructions: 'Discuss the question as if with a partner: consider each factor, weigh them against each other, and work towards a reasoned decision. Then answer the follow-up questions.',
      prompts: [
        'Central question: How important are these factors in creating a fair society? Education, income, healthcare, access to technology, the legal system.',
        'Which two factors would you prioritise, and why?',
        'Some people say true equality of opportunity is impossible. To what extent do you agree?',
        'Is fairness something that can be measured, or is it essentially subjective?',
        'Should wealthy individuals have greater responsibility for reducing inequality than governments?',
      ],
    },
  ],
};
