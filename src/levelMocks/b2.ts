// LEVEL UP · B2 Mock Test. Original LEVEL UP material, inspired by the general design of B2 First and IELTS-style tasks.
// It is not an official Cambridge or IELTS test and produces no official score or band.
import type { LevelMock, TQ, TSkill } from '../topics/types';

type D = 1 | 2 | 3;
const mcq = (id: string, skill: TSkill, difficulty: D, q: string, options: string[], answer: number, explain: string): TQ =>
  ({ id, skill, type: 'mcq', q, options, answer, explain, difficulty });
const gap = (id: string, skill: TSkill, difficulty: D, q: string, answer: string[], explain: string): TQ =>
  ({ id, skill, type: 'gap', q, answer, explain, difficulty });

export const MOCK: LevelMock = {
  id: 'mock-b2',
  level: 'B2',
  title: 'B2 Mock Test · Upper Intermediate',
  format: 'Advanced general English inspired by B2 First and IELTS-style formats (not official): Use of English (multiple-choice cloze, word formation, key-word transformation), a ~500-word magazine article, a radio discussion plus a short talk focused on attitude and opinion, a data report and an opinion essay, and a three-part speaking test.',
  minutes: 60,
  parts: [
    {
      id: 'use1', skill: 'use',
      title: 'Part 1 · Use of English: multiple-choice cloze',
      instructions: 'These sentences come from an article about repair cafés. Choose the word or phrase that best fits each gap.',
      questions: [
        mcq('mock-b2-use1-1', 'vocab', 1, 'Repair cafés have ___ in popularity across Europe over the last decade.', ['grown', 'raised', 'enlarged', 'developed'], 0, '"Grow in popularity" is the natural collocation.'),
        mcq('mock-b2-use1-2', 'vocab', 1, 'Most visitors arrive with household items that have ___ down, such as toasters, lamps and radios.', ['broken', 'fallen', 'let', 'turned'], 0, 'Machines "break down" when they stop working.'),
        mcq('mock-b2-use1-3', 'vocab', 2, 'Organisers hope the events will ___ awareness of how much we throw away.', ['rise', 'raise', 'grow', 'lift'], 1, 'The collocation is "raise awareness".'),
        mcq('mock-b2-use1-4', 'grammar', 2, '___ the fact that most repairs take less than an hour, many people never consider fixing things.', ['Although', 'Despite', 'However', 'Whereas'], 1, '"Despite the fact that" + clause; "although" cannot be followed by "the fact that" here.'),
        mcq('mock-b2-use1-5', 'vocab', 2, 'Some manufacturers are accused of designing products that are ___ difficult to open, so customers have to buy new ones.', ['nearly', 'deliberately', 'hardly', 'accidentally'], 1, '"Deliberately" (on purpose) fits the accusation.'),
        mcq('mock-b2-use1-6', 'grammar', 2, 'Campaigners want a legal "right to repair", ___ would force companies to sell spare parts for at least ten years.', ['that', 'what', 'which', 'who'], 2, 'A non-defining relative clause after a comma uses "which", never "that".'),
        mcq('mock-b2-use1-7', 'grammar', 3, 'If such a law had been introduced twenty years ago, millions of devices ___ in landfill over the following decade.', ['wouldn’t end up', 'wouldn’t have ended up', 'didn’t end up', 'won’t have ended up'], 1, 'Third conditional result: would (not) have + past participle.'),
        mcq('mock-b2-use1-8', 'vocab', 3, 'For many visitors the social side matters just as much: they often ___ chatting with neighbours for hours while they wait.', ['end up', 'take up', 'make up', 'give up'], 0, '"End up + -ing" = find yourself doing something you had not planned.'),
      ],
    },
    {
      id: 'use2', skill: 'use',
      title: 'Part 2 · Use of English: word formation',
      instructions: 'Use the word in CAPITALS to form a word that fits the gap. Write one word only.',
      questions: [
        gap('mock-b2-use2-1', 'vocab', 1, 'GROW → The company has seen a dramatic ___ in online sales this year.', ['growth'], 'After "a dramatic" we need a noun: growth.'),
        gap('mock-b2-use2-2', 'vocab', 1, 'CONFUSE → Many older customers find the new banking app ___ to use.', ['confusing'], '"Find something + adjective"; the app causes the feeling → confusing.'),
        gap('mock-b2-use2-3', 'vocab', 2, 'CONSTRUCT → The ___ of the new library was delayed for two years because of rising costs.', ['construction'], 'After "the" and before "of" we need a noun: construction.'),
        gap('mock-b2-use2-4', 'vocab', 2, 'LEGAL → In most countries it is ___ to drive without insurance.', ['illegal'], 'Negative prefix il- before l: illegal.'),
        gap('mock-b2-use2-5', 'vocab', 2, 'PASSION → She spoke ___ about her year volunteering in a refugee camp.', ['passionately'], 'An adverb describes the verb "spoke": passionately.'),
        gap('mock-b2-use2-6', 'vocab', 3, 'EMPLOY → There has been a sharp rise in graduate ___, so many young people are struggling to find jobs.', ['unemployment'], 'The context (struggling to find jobs) needs the negative noun: unemployment.'),
      ],
    },
    {
      id: 'use3', skill: 'use',
      title: 'Part 3 · Use of English: key-word transformation',
      instructions: 'Complete the second sentence so that it means the same as the first. Use the word in brackets, which is already included or must be used, and write 1–3 words.',
      questions: [
        gap('mock-b2-use3-1', 'grammar', 2, 'People believe that the painting was stolen in 1990. (BELIEVED) → The painting is believed ___ stolen in 1990.', ['to have been'], 'Passive reporting + perfect passive infinitive: is believed to have been stolen.'),
        gap('mock-b2-use3-2', 'grammar', 2, 'Perhaps she missed the last train. (MIGHT) → She ___ the last train.', ['might have missed'], 'Past possibility: might have + past participle.'),
        gap('mock-b2-use3-3', 'grammar', 2, 'I didn’t go to the meeting because nobody told me about it. (HAD) → If someone ___ me about the meeting, I would have gone.', ['had told'], 'Third conditional: if + past perfect.'),
        gap('mock-b2-use3-4', 'grammar', 2, 'Although it rained heavily, the match continued. (DESPITE) → The match continued ___ heavy rain.', ['despite the', 'despite'], 'Despite + noun phrase: despite (the) heavy rain.'),
        gap('mock-b2-use3-5', 'vocab', 3, 'They will have to postpone the conference. (PUT) → The conference will have to be ___.', ['put off'], '"Put off" = postpone; passive: be put off.'),
        gap('mock-b2-use3-6', 'grammar', 3, 'I’m sure he didn’t write this email himself. (HAVE) → He ___ written this email himself.', ["can't have", 'cannot have', "couldn't have", 'could not have'], 'Near-certainty that something did not happen: can’t / couldn’t have + past participle.'),
      ],
    },
    {
      id: 'read', skill: 'reading',
      title: 'Part 4 · Reading: magazine article',
      instructions: 'Read the article about the four-day working week and answer the questions.',
      passage: 'When a mid-sized software company in Bristol announced that its staff would work four days a week for the same salary, the reaction online was predictable. Some people called it the future of work; others called it a publicity stunt that would end in lost customers and missed deadlines. Two years on, the truth turns out to be more interesting than either prediction.\n\nThe company’s managing director, Helen Osei, admits she was nervous at the start. "I assumed we would lose about a fifth of our output," she says. "The real question was whether happier, less exhausted staff could make up the difference." According to the company’s own figures, they more than did: productivity rose by around eight per cent in the first year, and sick days fell by almost half. Staff turnover, which had been a constant problem, also dropped sharply, saving the company thousands of pounds in recruitment costs.\n\nHow is this possible? Part of the answer is that the extra day off forced the company to look hard at how time was being used. Meetings were cut from an hour to twenty-five minutes by default, and internal emails were replaced by a shared task board. "We discovered that a surprising amount of our week was spent talking about work rather than doing it," Osei says.\n\nNot everyone has found the change easy, however. Customer support staff, whose job is to be available when clients need them, had to be divided into two teams with different days off, which some found isolating. A few employees also say the shorter week has made their working days more intense. "I get more done," one developer admits, "but there’s no time to chat or think. Tuesday to Friday can feel like a sprint."\n\nEconomists who have studied similar trials are cautiously positive. Most agree that the model works best in office-based jobs where output can be measured and tasks can be reorganised. It is much harder to apply in hospitals, schools or shops, where the work depends on someone physically being there. In those sectors, a four-day week would usually mean hiring more staff — and that costs money. Some public-sector trials have tried to get round this by offering compressed hours, the same total hours over four longer days, but that is a different idea entirely.\n\nThere is also a question of who benefits. Critics point out that the employees most likely to be offered a shorter week are already well-paid professionals, while those in lower-paid, shift-based jobs are left out. If the idea spreads only among the privileged, it could widen rather than narrow existing inequalities.\n\nOsei herself is careful not to oversell the experiment. "This isn’t a magic formula," she says. "It worked for us because we were willing to change how we work, not just when we work. A company that simply removes Fridays and changes nothing else will probably fail."',
      questions: [
        mcq('mock-b2-read-1', 'reading', 1, 'What was the public reaction when the company announced the four-day week?', ['Almost everyone supported it', 'People were divided between enthusiasm and suspicion', 'Most people ignored it', 'Customers threatened to leave immediately'], 1, 'Some called it "the future of work", others "a publicity stunt".'),
        mcq('mock-b2-read-2', 'reading', 2, 'What did Helen Osei expect to happen at first?', ["Productivity would rise by about eight per cent","The company would lose around 20% of its output","Staff would work harder but take more sick days","The company would lose some of its customers"], 1, 'She "assumed we would lose about a fifth of our output".'),
        mcq('mock-b2-read-3', 'reading', 2, 'According to paragraph 3, what helped the company maintain productivity?', ["Hiring extra staff to cover the day people had off","Using time more efficiently, for example through shorter meetings","Asking staff to work longer hours on the other four days of the week instead","Sending more internal emails to keep everyone informed"], 1, 'Meetings were cut and emails replaced by a task board.'),
        mcq('mock-b2-read-4', 'reading', 2, 'What does the developer’s comment suggest about the shorter week?', ["It has made the developer less productive than before, despite the extra day off","It has removed time for informal conversation and reflection","It has made Tuesdays harder than the rest of the week","It has made the working day more relaxed and enjoyable"], 1, '"There’s no time to chat or think" — the days are more intense.'),
        mcq('mock-b2-read-5', 'reading', 3, 'In paragraph 4, the word "isolating" suggests that some support staff felt…', ['bored by their tasks', 'cut off from colleagues', 'tired from working longer', 'confused about their duties'], 1, 'Splitting staff into two teams with different days off made some feel separated from others.'),
        mcq('mock-b2-read-6', 'reading', 3, 'What is the economists’ view of the four-day week?', ['It should be introduced in all sectors', 'It is positive in some types of work but difficult in others', 'It always reduces productivity', 'It is too new to judge'], 1, 'They are "cautiously positive": it works best in office-based jobs, not in hospitals, schools or shops.'),
        mcq('mock-b2-read-7', 'reading', 3, 'What concern do critics raise in paragraph 6?', ["Shorter weeks may mainly benefit people who are already advantaged","Well-paid professionals may lose their jobs to cheaper workers","Shift workers may have to work much longer hours to cover the gaps left by others","Companies may reduce salaries to pay for the extra day off"], 0, 'They say it could "widen rather than narrow existing inequalities".'),
        mcq('mock-b2-read-8', 'reading', 3, 'What is the writer’s overall attitude to the four-day week?', ["Doubtful: the early success is real, but it will fade once the novelty wears off","Enthusiastic: it should be introduced in every sector","Balanced: interested in its success but aware of its limits","Critical: it mainly benefits the company's managers"], 2, 'The writer presents benefits, problems and conditions without overselling it.'),
      ],
    },
    {
      id: 'listen1', skill: 'listening',
      title: 'Part 5 · Listening: radio discussion',
      instructions: 'Listen to a radio discussion about gap years. Answer the questions about the speakers’ views and attitudes.',
      script: [
        { speaker: 'Presenter', accent: 'en-GB', text: 'Today we are asking whether young people should take a gap year between school and university. With me are Dr Grace Liu, an education researcher, and Marcus Bell, who took a gap year and now runs a recruitment company. Grace, let us start with you.' },
        { speaker: 'Grace', accent: 'en-GB', text: 'I think the gap year has been rather romanticised. The image is of a teenager returning from a year abroad, wiser and more independent. That certainly happens. But our research shows that students from wealthier families are three times more likely to take one, because they can afford to travel or do unpaid work. For others, a year out often means a year in a low-paid job, and some of them never go back to education at all.' },
        { speaker: 'Marcus', accent: 'en-GB', text: 'I would not disagree with the figures, but I think they miss something. My gap year was not glamorous. I worked in a warehouse for six months to save money and then volunteered on a farm. What it gave me was a clear idea of what I did not want to do. I had been about to study law simply because my parents expected it. I ended up studying engineering, and I have never regretted it.' },
        { speaker: 'Grace', accent: 'en-GB', text: 'And that is a real benefit. Students who choose a course more deliberately are less likely to drop out. My concern is that we present the gap year as a universal good, when what really matters is whether the year is planned and has a purpose.' },
        { speaker: 'Marcus', accent: 'en-GB', text: 'On that, I am with you completely. When I interview graduates, I am not impressed by someone who says they spent a year on a beach. I am impressed by someone who can explain what they learned and how it changed their choices, whether they did that in another country or in a supermarket down the road.' },
        { speaker: 'Presenter', accent: 'en-GB', text: 'So should universities encourage gap years?' },
        { speaker: 'Grace', accent: 'en-GB', text: 'Only if they also offer financial support, so the opportunity is not limited to those who can already afford it. Otherwise we risk turning a good idea into another advantage for the privileged.' },
      ],
      questions: [
        mcq('mock-b2-listen1-1', 'listening', 2, 'What does Grace mean when she says the gap year has been "romanticised"?', ["It is presented in an unrealistically positive way","It is described as harder than it really is","It is becoming less popular with wealthy families","It is too expensive for most families, so only rich students can take one"], 0, 'She contrasts the idealised image with the reality for many students.'),
        mcq('mock-b2-listen1-2', 'listening', 2, 'What does Grace’s research show?', ["Students who take a gap year are three times more likely to drop out","Students from richer families are much more likely to take a gap year","Most students who take a gap year never return to education","Students from poorer families usually spend the year travelling or doing unpaid work"], 1, 'Wealthier students are "three times more likely" to take one.'),
        mcq('mock-b2-listen1-3', 'listening', 2, 'What was the main benefit of Marcus’s gap year?', ["He earned enough money in the warehouse to pay for his studies","He realised which career he did not want","He learned a foreign language","He met his future business partner"], 1, 'It gave him "a clear idea of what I did not want to do" and he changed from law to engineering.'),
        mcq('mock-b2-listen1-4', 'listening', 3, 'On which point do Grace and Marcus clearly agree?', ["Gap years should be abroad","The value of a gap year depends on having a plan and a purpose","Gap years should be banned","Universities should give financial support to every student who takes a gap year"], 1, 'Grace says what matters is whether the year is planned and has a purpose; Marcus says "I am with you completely".'),
        mcq('mock-b2-listen1-5', 'listening', 3, 'What impresses Marcus when he interviews graduates?', ["Experience of working or volunteering in another country","An ability to explain what they learned and how it changed their choices","A year spent in a demanding job, such as warehouse work","A clear career plan made before they started university, not after their gap year"], 1, 'He values someone who can explain what they learned and how it changed their choices.'),
        mcq('mock-b2-listen1-6', 'listening', 3, 'What is Grace’s final position on universities encouraging gap years?', ["They should encourage them for all students, without conditions","They should discourage them, as they mainly help students who are already privileged","They should encourage them only if financial support is available","They should leave the decision entirely to students and families"], 2, 'She says universities should do so "only if they also offer financial support".'),
      ],
    },
    {
      id: 'listen2', skill: 'listening',
      title: 'Part 6 · Listening: short talk',
      instructions: 'Listen to a short talk about rooftop gardens and answer the questions.',
      script: [
        { speaker: 'Speaker', accent: 'en-GB', text: 'When people hear the phrase "rooftop garden", they usually picture something decorative: a few plants and a bench for office workers at lunchtime. That is part of the story, but the more important benefits are less visible.' },
        { speaker: 'Speaker', accent: 'en-GB', text: 'First, temperature. A flat black roof in summer can reach seventy degrees, and that heat passes into the building below and into the street. Covering a roof with plants keeps it dramatically cooler, which reduces the need for air conditioning. In a city with thousands of such roofs, the difference is measurable across whole neighbourhoods.' },
        { speaker: 'Speaker', accent: 'en-GB', text: 'Second, water. During heavy storms, drains in many cities simply cannot cope. A green roof acts like a sponge, holding rainwater and releasing it slowly, which can reduce local flooding.' },
        { speaker: 'Speaker', accent: 'en-GB', text: 'Now, I do not want to give the impression that every roof should be turned into a garden tomorrow. Older buildings often cannot support the extra weight without expensive strengthening, and a badly installed green roof can cause leaks. But for new buildings, the extra cost is small, and in my view it should be required by planning rules rather than left as an optional extra.' },
      ],
      questions: [
        mcq('mock-b2-listen2-1', 'listening', 1, 'According to the speaker, what do most people imagine when they hear "rooftop garden"?', ["A place to grow food","A decorative space for relaxing","A solution to flooding","An expensive luxury found mainly on top of hotels and offices"], 1, 'People picture "something decorative: a few plants and a bench".'),
        mcq('mock-b2-listen2-2', 'listening', 2, 'How do green roofs help with flooding?', ["They direct rainwater straight into the drains and nearby rivers","They store rainwater and release it slowly","They stop rain from falling on buildings","They make drains larger"], 1, 'A green roof "acts like a sponge", holding rainwater and releasing it slowly.'),
        mcq('mock-b2-listen2-3', 'listening', 2, 'What problem does the speaker mention with older buildings?', ["They are often too tall for plants to survive the wind","They may not be strong enough to carry the weight","Their roofs are usually already too hot for plants","They cost much more to cool than new buildings do"], 1, 'Older buildings often cannot support the extra weight without strengthening.'),
        mcq('mock-b2-listen2-4', 'listening', 3, 'What is the speaker’s opinion about new buildings?', ["Green roofs should be optional","Green roofs should be compulsory for them","Green roofs cost too much to add to them without strengthening","New buildings do not need green roofs"], 1, 'She says they should be "required by planning rules rather than left as an optional extra".'),
      ],
    },
  ],
  writing: [
    {
      id: 'mock-b2-w1', title: 'Writing Task 1 · Short report on survey data',
      prompt: 'A city council surveyed 1,000 residents about how they travelled to work in 2014 and in 2024. Results: travelling by car fell from 58% to 41%; bus use fell slightly from 20% to 18%; cycling rose from 6% to 19%; walking rose from 10% to 12%; working from home rose from 6% to 10%. Write a short report for the council summarising the main changes. Select and compare the most important information; you do not need to give your opinion.',
      minWords: 120, maxWords: 150, minutes: 20, genre: 'report',
      keywords: ['car', 'bus', 'cycling', 'walking', 'home', 'percentage', 'rose', 'fell', '2014', '2024', 'survey', 'residents', 'travel', 'work'],
      criteria: [
        'Content: summarises the key changes accurately (especially the fall in car use and the rise in cycling) without listing every number mechanically.',
        'Communicative achievement: neutral, factual report style with a clear purpose statement; no personal opinion.',
        'Organisation: introduction, overview of main trends, and logically grouped details with varied linking (whereas, while, by contrast).',
        'Language: accurate comparison and trend language (rose sharply, fell by 17 percentage points, more than tripled) with a range of structures.',
      ],
    },
    {
      id: 'mock-b2-w2', title: 'Writing Task 2 · Opinion essay',
      prompt: 'Some people believe that university education should be free for everyone, paid for by taxes. Others think students should pay for their own studies because they benefit most from a degree. Discuss both views and give your own opinion, with reasons and examples.',
      minWords: 180, maxWords: 250, minutes: 40, genre: 'opinion',
      keywords: ['university', 'education', 'free', 'taxes', 'students', 'fees', 'degree', 'society', 'benefit', 'opinion', 'however', 'cost'],
      criteria: [
        'Content: discusses both views fairly and develops a clear personal position with relevant reasons and examples.',
        'Communicative achievement: appropriate semi-formal essay register; concedes and hedges where suitable (admittedly, it could be argued that).',
        'Organisation: clear introduction, body paragraphs with topic sentences, and a conclusion that follows from the argument; varied cohesive devices.',
        'Language: range of B2 grammar (conditionals, passives, relative clauses) and less common vocabulary used with good control; errors do not impede meaning.',
      ],
    },
  ],
  speaking: [
    {
      id: 'mock-b2-s1', title: 'Speaking Part 1 · Interview',
      instructions: 'Answer each question in two to four sentences. Give reasons and examples rather than one-word answers.',
      prepSeconds: 0, speakSeconds: 120,
      prompts: [
        'How has technology changed the way you study or work in the last few years?',
        'Is there anything you wish you had learned earlier in life? Why?',
        'What do you usually do to relax when you feel stressed?',
        'Would you prefer to live in a big city or a small town in the future? Why?',
      ],
    },
    {
      id: 'mock-b2-s2', title: 'Speaking Part 2 · Long turn: compare two options',
      instructions: 'Your city has money for one project: (A) a large new park in the centre, or (B) a free electric bus service for all residents. Compare the two options, explain who would benefit from each, and say which one you would choose and why.',
      prepSeconds: 60, speakSeconds: 90,
      prompts: [
        'What are the main advantages of each option?',
        'Who would benefit most from each one?',
        'Are there any drawbacks or costs to consider?',
        'Which would you choose, and why?',
      ],
    },
    {
      id: 'mock-b2-s3', title: 'Speaking Part 3 · Discussion',
      instructions: 'Give extended answers to these broader questions. Justify your opinions, consider other points of view and give examples.',
      prepSeconds: 15, speakSeconds: 180,
      prompts: [
        'Should governments or individuals be mainly responsible for protecting the environment?',
        'Some people say social media has made us better informed; others say it has made us more misinformed. What do you think?',
        'How might the way people work have changed by 2040, and will those changes be positive?',
      ],
    },
  ],
};
