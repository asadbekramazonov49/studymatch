// @ts-nocheck
// Studymatch+: original mock tests and SAT prep content. Answers are indexes into opts; ex is a short explanation.
// These are practice questions written for Studymatch, in the style of the digital SAT and IELTS. They are not official test items.

const q = (q, opts, ans, ex = '') => ({ q, opts, ans, ex });

// ---------- SAT adaptive mock: module 1, then an easier or harder module 2, for each section ----------
export const SAT_MOCK = {
  rw: {
    m1: [
      q('Despite the initial skepticism of her colleagues, Dr. Osei’s hypothesis was eventually ______ by a series of careful experiments.', ['refuted', 'vindicated', 'obscured', 'neglected'], 1, '“Despite skepticism” signals a contrast: the experiments supported (vindicated) the hypothesis.'),
      q('The novelist’s prose is notably ______: she rarely uses two words where one will do.', ['verbose', 'ornate', 'economical', 'ambiguous'], 2, 'Using few words is economical. Verbose and ornate mean the opposite.'),
      q('Many assume that deserts are lifeless. In fact, the Sonoran Desert supports more than 2,000 plant species, including the saguaro cactus. What is the main function of the second sentence?', ['It introduces the assumption.', 'It challenges a common belief with specific evidence.', 'It explains why cacti grow slowly.', 'It compares two deserts.'], 1, '“In fact” plus a number pushes back against the assumption in sentence one.'),
      q('The orchestra performed three pieces______ a symphony by Brahms, a concerto by Grieg, and a new work by a local composer. Which choice completes the text?', [';', ':', ', and', '(no punctuation)'], 1, 'A colon introduces a list after a complete clause.'),
      q('The collection of rare manuscripts, gathered over four decades by the museum’s founders, ______ now available online.', ['are', 'is', 'were', 'have been'], 1, 'The subject is “collection” (singular), so the verb is “is.”'),
      q('Honeybees share the location of food through a “waggle dance.” ______, some ant species leave chemical trails to guide nestmates to food.', ['Similarly', 'Therefore', 'For instance', 'Nevertheless'], 0, 'Both sentences describe insects communicating where food is: a similarity.'),
      q('The bridge was designed to last a century. ______, it needed major repairs after only twenty years.', ['Moreover', 'However', 'Thus', 'Likewise'], 1, 'Expected a century, needed repairs after twenty years: a contrast.'),
      q('In a survey, 62% of respondents preferred online classes in 2020, but only 41% did in 2023. Which choice best describes the data?', ['Preference for online classes rose.', 'Preference fell by 21 percentage points.', 'Preference fell by 41%.', 'Preference stayed the same.'], 1, '62 − 41 = 21 percentage points. That is not the same as a 41% fall.'),
      q('When the researchers presented ______ findings, the audience asked many questions.', ['its', 'their', 'they’re', 'there'], 1, '“Researchers” is plural, so the possessive is “their.”'),
      q('Urban gardens do more than produce vegetables. Studies show they lower nearby temperatures, give residents a place to meet, and teach children where food comes from. Which choice best states the main idea?', ['Urban gardens produce many vegetables.', 'Urban gardens offer several benefits beyond food.', 'Children should learn to garden.', 'Cities are getting hotter.'], 1, 'The text lists benefits other than food.'),
      q('In the 1800s, many scientists believed the brain worked as a single unit. However, when patients with damage to one small area lost only their ability to speak, researchers began to suspect that ______', ['the brain is not involved in speech.', 'different areas of the brain may have different functions.', 'speech is controlled by the whole brain equally.', 'brain damage always causes memory loss.'], 1, 'Damage to one area affected one ability, which suggests areas specialise.'),
      q('Notes: the Lascaux cave paintings are in France; they were discovered in 1940; they are about 17,000 years old. The student wants to emphasise the paintings’ age. Which choice does this?', ['The Lascaux paintings were found in France in 1940.', 'The Lascaux cave paintings in France were made about 17,000 years ago.', 'Lascaux is in France.', 'Many people visit caves in France.'], 1, 'Only this choice puts the age forward.'),
    ],
    easy: [
      q('The weather was so ______ that the picnic was moved indoors.', ['pleasant', 'stormy', 'calm', 'sunny'], 1, 'Bad weather is the reason to move indoors.'),
      q('My brother and ______ went to the library.', ['me', 'I', 'myself', 'mine'], 1, 'It is part of the subject: “I went.”'),
      q('She studied hard; ______, she passed the exam.', ['however', 'as a result', 'for example', 'instead'], 1, 'Passing is the result of studying.'),
      q('The dogs wagged ______ tails.', ['it’s', 'its', 'their', 'there'], 2, '“Dogs” is plural: their.'),
      q('Which sentence is punctuated correctly?', ['I bought apples, oranges, and pears.', 'I bought, apples oranges and pears.', 'I bought apples oranges, and, pears.', 'I bought: apples, oranges and, pears.'], 0, 'Items in a list are separated by commas; no comma after the verb.'),
      q('The museum is open every day ______ Monday.', ['except', 'accept', 'expect', 'excess'], 0, '“Except” means “but not.”'),
      q('Ali is taller ______ his sister.', ['then', 'than', 'that', 'as'], 1, 'Comparisons use “than.”'),
      q('In “We had a brief meeting,” the word “brief” most nearly means', ['short', 'important', 'loud', 'formal'], 0, 'Brief = short.'),
      q('Each of the students ______ a notebook.', ['have', 'has', 'are having', 'were having'], 1, '“Each” is singular.'),
      q('Tomatoes were once thought to be poisonous in parts of Europe. Today, they are one of the most widely eaten foods in the world. What is the main idea?', ['Tomatoes are poisonous.', 'Views about tomatoes have changed greatly.', 'Europe grows few tomatoes.', 'Tomatoes are hard to grow.'], 1, 'Once feared, now loved: a change in views.'),
      q('Rain was forecast. ______, we brought umbrellas.', ['Therefore', 'Although', 'Unless', 'Despite'], 0, 'Umbrellas are a result of the forecast.'),
      q('The team finished the project ______.', ['early', 'early, before the time it was due', 'in an early way', 'at a time that was early'], 0, 'The most concise choice says the same thing in one word.'),
    ],
    hard: [
      q('The critic praised the film’s ______ structure, noting that its many storylines converged with remarkable precision.', ['haphazard', 'intricate', 'derivative', 'perfunctory'], 1, 'Many storylines fitting together precisely = intricate.'),
      q('Far from being ______, the ancient trade routes changed constantly as empires rose and fell.', ['static', 'dynamic', 'extensive', 'perilous'], 0, '“Far from being X … changed constantly” means X is the opposite of changing: static.'),
      q('Although the policy was intended to ______ inequality, critics argued that it in fact deepened it.', ['exacerbate', 'ameliorate', 'perpetuate', 'illustrate'], 1, '“Although … deepened” contrasts with the goal, so the goal was to improve (ameliorate) it.'),
      q('Marie Curie, who won Nobel Prizes in both physics and chemistry______ remains the only person honoured in two different sciences.', [',', ';', '—', '(no punctuation)'], 0, 'The clause opened with a comma must close with a comma.'),
      q('The data, which the team had collected over several years______ suggested a clear trend.', [',', ';', ':', ' and'], 0, 'Close the non-essential clause with a matching comma.'),
      q('Having finished the experiment, ______', ['the results were recorded by the students.', 'the students recorded the results.', 'recording the results was next.', 'the results needed recording.'], 1, 'The people who finished the experiment (the students) must come right after the comma.'),
      q('Researchers found that bilingual children often outperform monolingual peers on tasks requiring attention control. ______, some studies suggest these advantages fade in adulthood.', ['Accordingly', 'Moreover', 'Nonetheless', 'Specifically'], 2, 'The second sentence limits the first: a contrast.'),
      q('Coral reefs cover less than 1% of the ocean floor, yet they support roughly a quarter of all marine species. Scientists therefore worry that the loss of reefs would ______', ['affect only a few species.', 'harm marine biodiversity far more than reefs’ small area suggests.', 'increase the size of the ocean floor.', 'mainly harm coastal tourism.'], 1, 'Small area, many species: losing reefs would have an outsized effect.'),
      q('A researcher claims that a new fertiliser increases wheat yield. Which finding would most weaken this claim?', ['Fields with the fertiliser had higher yields.', 'With equal rainfall, fields with and without the fertiliser had the same yields.', 'Farmers liked the fertiliser.', 'The fertiliser is cheap.'], 1, 'If yields are equal when other factors are controlled, the fertiliser made no difference.'),
      q('The ______ of the evidence—from fossils, from DNA, and from direct observation—makes the theory hard to dismiss.', ['scarcity', 'convergence', 'ambiguity', 'irrelevance'], 1, 'Many sources pointing the same way = convergence.'),
      q('Neither of the proposals ______ the committee’s full support.', ['have won', 'has won', 'are winning', 'were winning'], 1, '“Neither” is singular.'),
      q('Notes: Jane Goodall studied chimpanzees through long-term observation in the wild. Some researchers study primate behaviour in controlled lab experiments. The student wants to contrast the two approaches. Which choice does this?', ['Jane Goodall studied chimpanzees.', 'Whereas Goodall observed chimpanzees in the wild for many years, some researchers study primates through controlled lab experiments.', 'Many scientists study primates.', 'Lab experiments are controlled.'], 1, '“Whereas” sets up the contrast and names both approaches.'),
    ],
  },
  math: {
    m1: [
      q('If 5x − 4 = 3x + 10, what is x?', ['5', '6', '7', '8'], 2, '2x = 14, so x = 7.'),
      q('If 2y/3 = 8, what is y?', ['8', '10', '12', '16'], 2, '2y = 24, y = 12.'),
      q('A car travels 180 miles in 3 hours at a constant speed. How far does it travel in 5 hours?', ['240', '270', '300', '360'], 2, '60 miles per hour × 5 = 300.'),
      q('What is the y-intercept of y = −2x + 5?', ['−2', '2', '5', '−5'], 2, 'In y = mx + b, b is the y-intercept.'),
      q('If x + y = 10 and x − y = 4, what is x?', ['3', '6', '7', '14'], 2, 'Add the equations: 2x = 14.'),
      q('30% of a number is 45. What is the number?', ['135', '150', '160', '15'], 1, '45 ÷ 0.3 = 150.'),
      q('If f(x) = x² − 4x, what is f(−2)?', ['12', '4', '−4', '−12'], 0, '(−2)² − 4(−2) = 4 + 8 = 12.'),
      q('A right triangle has legs 6 and 8. How long is the hypotenuse?', ['10', '12', '14', '7'], 0, '√(36 + 64) = 10.'),
      q('A shirt costs $40 after a 20% discount. What was the original price?', ['$48', '$50', '$52', '$60'], 1, '0.8p = 40, so p = 50.'),
      q('What is the median of 3, 9, 4, 7, 12?', ['4', '7', '8', '9'], 1, 'Sorted: 3, 4, 7, 9, 12. The middle value is 7.'),
      q('Which expression is equivalent to 3(x − 2) + 2x?', ['5x − 6', '5x − 2', '3x − 6', '5x + 6'], 0, '3x − 6 + 2x = 5x − 6.'),
    ],
    easy: [
      q('What is 4 + 3 × 2?', ['14', '10', '9', '24'], 1, 'Multiply first: 4 + 6 = 10.'),
      q('If x/4 = 3, what is x?', ['7', '12', '0.75', '1'], 1, 'x = 3 × 4.'),
      q('The ratio of boys to girls in a class is 2 : 3. There are 30 students. How many are girls?', ['12', '15', '18', '20'], 2, '3/5 of 30 = 18.'),
      q('What is the area of a circle with radius 3?', ['3π', '6π', '9π', '12π'], 2, 'πr² = 9π.'),
      q('What is the slope of the line through (1, 2) and (3, 8)?', ['2', '3', '4', '6'], 1, '(8 − 2)/(3 − 1) = 3.'),
      q('If 2x + 1 = 9, what is 4x + 2?', ['16', '17', '18', '20'], 2, '4x + 2 is 2(2x + 1) = 18. No need to find x.'),
      q('15 is what percent of 60?', ['20%', '25%', '30%', '40%'], 1, '15/60 = 0.25.'),
      q('A square has an area of 49. What is its perimeter?', ['14', '21', '28', '49'], 2, 'Side 7, perimeter 4 × 7.'),
      q('If a = 3 and b = −2, what is a² − b?', ['7', '11', '5', '13'], 1, '9 − (−2) = 11.'),
      q('What is the mean of 70, 80 and 90?', ['75', '80', '85', '90'], 1, '240 ÷ 3 = 80.'),
      q('Which inequality is the solution of 3x − 5 > 7?', ['x > 4', 'x < 4', 'x > 2/3', 'x > 12'], 0, '3x > 12, so x > 4.'),
    ],
    hard: [
      q('What is the product of the solutions of x² − 9x + 20 = 0?', ['9', '−9', '20', '−20'], 2, 'The product of the roots is c/a = 20 (roots 4 and 5).'),
      q('If f(x) = 3x − 2 and g(x) = x², what is f(g(2))?', ['10', '16', '4', '8'], 0, 'g(2) = 4, f(4) = 10.'),
      q('A population of 500 doubles every 3 years. What is it after 9 years?', ['1,500', '2,000', '4,000', '4,500'], 2, 'Three doublings: 500 × 2³ = 4,000.'),
      q('The system 2x + 3y = 12 and 4x + ky = 7 has no solution. What is k?', ['3', '6', '−6', '12'], 1, 'No solution means parallel lines: 4/2 = k/3, so k = 6 (and 7 ≠ 24).'),
      q('What is the radius of the circle x² + y² − 6x + 4y = 12?', ['√12', '5', '25', '√13'], 1, 'Complete the squares: (x − 3)² + (y + 2)² = 25.'),
      q('In a right triangle, sin A = 3/5. What is cos A?', ['3/4', '4/5', '5/3', '4/3'], 1, 'A 3-4-5 triangle: adjacent 4, hypotenuse 5.'),
      q('What is the vertex of y = 2(x − 3)² + 5?', ['(−3, 5)', '(3, 5)', '(3, −5)', '(2, 5)'], 1, 'Vertex form a(x − h)² + k has vertex (h, k).'),
      q('If (x + 2)/(x − 1) = 4, what is x?', ['1', '2', '3', '−2'], 1, 'x + 2 = 4x − 4, so 3x = 6.'),
      q('The mean of five numbers is 12. A sixth number makes the mean 13. What is the sixth number?', ['13', '15', '18', '20'], 2, '6 × 13 − 5 × 12 = 78 − 60 = 18.'),
      q('The parabola y = ax² + bx + c passes through (0, 4) and has its vertex at (2, 0). What is a?', ['1', '2', '−1', '4'], 0, 'y = a(x − 2)². At x = 0: 4a = 4.'),
      q('A price rises 20% and then falls 20%. What is the overall change?', ['No change', '4% decrease', '4% increase', '2% decrease'], 1, '1.2 × 0.8 = 0.96.'),
    ],
  },
};
export const SAT_MOCK_MINS = { rw: 15, math: 17 };

// ---------- IELTS Academic Reading mock ----------
export const IELTS_MOCK = {
  mins: 15,
  title: 'The return of the night train',
  passage: `Across Europe, night trains are making a comeback. In the 1990s and 2000s, many overnight services were cancelled. Cheap flights had made them seem slow and old-fashioned, and rail companies found that sleeping carriages were expensive to maintain. By the mid-2010s, only a handful of routes remained.

Several factors have reversed this decline. The first is concern about climate change: a train journey typically produces far less carbon dioxide per passenger than the same trip by plane. The second is convenience. A traveller who boards at ten in the evening and arrives in another capital at eight the next morning saves the cost of a hotel night, and arrives in the city centre rather than at a distant airport.

Austria’s national railway played a leading role. In 2016 it took over several routes that a German operator had given up, and it has since added new destinations. Other companies, including small private start-ups, have followed.

Challenges remain. Each country has its own rules for trains, so a single journey may need several different locomotives and crews. Tickets can also be hard to find, because sleeping cars carry far fewer passengers than ordinary seating cars. Some experts argue that governments should support night trains in the same way that they support airports, while others believe the services must prove they can make a profit on their own.`,
  questions: [
    q('Night trains had disappeared completely from Europe by the mid-2010s.', ['True', 'False', 'Not given'], 1, '“Only a handful of routes remained.”'),
    q('Sleeping carriages were costly to maintain.', ['True', 'False', 'Not given'], 0, '“Sleeping carriages were expensive to maintain.”'),
    q('Most passengers on night trains are students.', ['True', 'False', 'Not given'], 2, 'The passage says nothing about who the passengers are.'),
    q('Arriving in the city centre is one advantage of night trains.', ['True', 'False', 'Not given'], 0, '“Arrives in the city centre rather than at a distant airport.”'),
    q('In 2016, Austria’s railway began running routes that another company had stopped.', ['True', 'False', 'Not given'], 0, 'Paragraph 3.'),
    q('All of the new night train operators are owned by governments.', ['True', 'False', 'Not given'], 1, 'Some are “small private start-ups.”'),
    q('Why can tickets be hard to find?', ['Sleeping cars hold fewer passengers.', 'Trains run only in summer.', 'Tickets are sold only at stations.', 'Prices are fixed by law.'], 0, 'Paragraph 4.'),
    q('What problem does crossing borders cause?', ['Passengers need extra visas.', 'A journey may need different locomotives and crews.', 'Trains must stop for a day.', 'Tickets cost more.'], 1, '“Each country has its own rules for trains.”'),
    q('What do some experts recommend?', ['Closing small airports', 'Government support like that given to airports', 'Banning cheap flights', 'Raising ticket prices'], 1, 'Last sentence.'),
    q('Which is the best title for the passage?', ['Why Europe stopped flying', 'The decline and revival of night trains', 'How to build a sleeping car', 'A history of Austrian railways'], 1, 'The passage covers the fall and the comeback.'),
  ],
};

// ---------- SAT drills by official content domain ----------
export const SAT_DRILLS = [
  { id: 'alg', sec: 'Math', name: 'Algebra', qs: [
    q('If 7 − 2x = 15, what is x?', ['−4', '4', '−11', '11'], 0, '−2x = 8.'),
    q('A gym charges a $25 sign-up fee plus $15 per month. Which expression gives the total cost after m months?', ['15 + 25m', '25 + 15m', '40m', '25m − 15'], 1, 'One-time fee plus 15 for each month.'),
    q('Which line has slope 4 and passes through (2, 3)?', ['y = 4x + 3', 'y = 4x − 5', 'y = 4x − 2', 'y = 2x + 3'], 1, '3 = 4(2) + b, so b = −5.'),
    q('If 2x + y = 11 and x − y = 1, what is y?', ['2', '3', '4', '5'], 1, 'Add: 3x = 12, x = 4, so y = 3.'),
    q('What are the solutions of |x − 3| = 5?', ['8 only', '8 and −2', '−8 and 2', '2 and −8'], 1, 'x − 3 = 5 or x − 3 = −5.'),
  ] },
  { id: 'adv', sec: 'Math', name: 'Advanced Math', qs: [
    q('Which is the factored form of x² − 49?', ['(x − 7)²', '(x − 7)(x + 7)', '(x + 7)²', 'x(x − 49)'], 1, 'Difference of squares.'),
    q('What is the positive solution of x² + 4x − 21 = 0?', ['3', '7', '−3', '21'], 0, '(x + 7)(x − 3) = 0.'),
    q('Which is equivalent to (x⁵)(x³)/x²?', ['x⁶', 'x¹⁰', 'x¹⁵', 'x⁴'], 0, '5 + 3 − 2 = 6.'),
    q('If f(x) = 2ˣ, what is f(5) − f(3)?', ['4', '8', '16', '24'], 3, '32 − 8 = 24.'),
    q('How many real solutions does x² + 6x + 9 = 0 have?', ['0', '1', '2', 'Infinitely many'], 1, '(x + 3)² = 0 has one solution. The discriminant is 0.'),
  ] },
  { id: 'psd', sec: 'Math', name: 'Problem-Solving and Data Analysis', qs: [
    q('A recipe uses 3 cups of flour for 12 cookies. How much flour is needed for 30 cookies?', ['6', '7.5', '8', '10'], 1, '3/12 = x/30.'),
    q('A jacket costs $80 plus 15% sales tax. What is the total?', ['$92', '$95', '$88', '$96'], 0, '80 × 1.15.'),
    q('For the data 2, 4, 4, 5, 10, which is greatest?', ['Mean', 'Median', 'Mode', 'They are all equal'], 0, 'Mean 5, median 4, mode 4.'),
    q('What is 3.6 km per hour in metres per second?', ['1', '3.6', '10', '36'], 0, '3,600 m in 3,600 s.'),
    q('A random sample of 200 students at a school found that 120 prefer morning classes. Which conclusion is best supported?', ['About 60% of students at that school likely prefer morning classes.', 'All students in the country prefer morning classes.', 'Exactly 120 students at the school prefer morning classes.', 'Morning classes improve grades.'], 0, 'A random sample supports an estimate for that school only.'),
  ] },
  { id: 'geo', sec: 'Math', name: 'Geometry and Trigonometry', qs: [
    q('Two angles of a triangle are 50° and 60°. What is the third?', ['60°', '70°', '80°', '90°'], 1, '180 − 110.'),
    q('A circle has a circumference of 10π. What is its area?', ['10π', '25π', '50π', '100π'], 1, 'r = 5, area = 25π.'),
    q('What is the volume of a box that is 2 × 3 × 4?', ['9', '12', '24', '26'], 2, 'Multiply the three sides.'),
    q('In a 30°-60°-90° triangle the shortest side is 4. How long is the hypotenuse?', ['4√3', '8', '6', '4√2'], 1, 'The hypotenuse is twice the shortest side.'),
    q('A circle has radius 8. How long is the arc of a 90° central angle?', ['2π', '4π', '8π', '16π'], 1, '¼ of 2π(8).'),
  ] },
  { id: 'ii', sec: 'Reading and Writing', name: 'Information and Ideas', qs: [
    q('Octopuses can change the colour and texture of their skin within milliseconds. Researchers believe this helps them hide from predators and sneak up on prey. What is the main idea?', ['Octopuses’ skin changes likely help them survive.', 'Octopuses are the fastest sea animals.', 'Predators cannot see colours.', 'Researchers study only octopuses.'], 0, 'The second sentence explains the purpose: hiding and hunting.'),
    q('Sales of a café’s iced drinks rose every month from March to July, then fell steadily through December. Which month most likely had the highest sales?', ['March', 'July', 'October', 'December'], 1, 'Rising until July, falling after.'),
    q('Claim: reading on paper improves comprehension compared with reading on screens. Which finding best supports it?', ['Students who read a text on paper scored higher on comprehension tests than students who read it on screens.', 'Many students own tablets.', 'Paper books are older than screens.', 'Some students prefer screens.'], 0, 'Only this compares comprehension directly.'),
    q('Ana always arrives at the station ten minutes early. Today, she arrived just as the train was leaving. What can be inferred?', ['Ana’s routine was disrupted today.', 'Ana dislikes trains.', 'The train is early every day.', 'Ana missed the train on purpose.'], 0, 'Today differs from “always.”'),
    q('Though often called a “living fossil,” the coelacanth has in fact continued to evolve; its genes show changes over millions of years. What is the main point?', ['The label “living fossil” is misleading for the coelacanth.', 'The coelacanth is extinct.', 'Fossils cannot be studied.', 'The coelacanth has not changed at all.'], 0, '“Though … in fact” corrects the label.'),
  ] },
  { id: 'cs', sec: 'Reading and Writing', name: 'Craft and Structure', qs: [
    q('The speaker’s tone was ______; he joked all through the serious meeting.', ['somber', 'flippant', 'reverent', 'anxious'], 1, 'Joking when it is serious = flippant.'),
    q('In “The new policy will curb spending,” “curb” most nearly means', ['increase', 'limit', 'explain', 'record'], 1, 'To curb = to restrain.'),
    q('Some argue that homework improves learning. Others counter that too much homework causes stress without benefit. A recent study suggests the amount matters most. What is the purpose of the text?', ['To present a debate and a finding that adds nuance', 'To argue homework should be banned', 'To describe one student’s experience', 'To list homework subjects'], 0, 'Two views, then a study that refines them.'),
    q('The author calls the market “a beehive of activity” mainly to', ['suggest the market is busy and lively', 'say the market sells honey', 'criticise the market', 'show the market is quiet'], 0, 'A beehive is a picture of busy movement.'),
    q('In “Her argument was cogent,” “cogent” most nearly means', ['weak', 'convincing', 'lengthy', 'emotional'], 1, 'Cogent = clear and persuasive.'),
  ] },
  { id: 'ei', sec: 'Reading and Writing', name: 'Expression of Ideas', qs: [
    q('The museum was crowded. ______, we could still see every painting.', ['Nevertheless', 'Therefore', 'Likewise', 'For example'], 0, 'Crowded, but still saw everything: contrast.'),
    q('Solar panels lower electricity bills. ______, they reduce pollution.', ['In addition', 'In contrast', 'Instead', 'Otherwise'], 0, 'A second benefit is added.'),
    q('Many birds migrate long distances. ______, the Arctic tern travels between the Arctic and the Antarctic every year.', ['For example', 'However', 'As a result', 'Meanwhile'], 0, 'The tern is an example of migration.'),
    q('Notes: Tashkent and Samarkand are both in Uzbekistan; both were cities on the historic Silk Road. The student wants to stress a similarity. Which choice does this?', ['Tashkent is the capital of Uzbekistan.', 'Like Samarkand, Tashkent was a city on the historic Silk Road.', 'Samarkand has many tourists.', 'Uzbekistan has many cities.'], 1, '“Like” signals the similarity.'),
    q('The test was difficult. ______, most students passed.', ['Still', 'Thus', 'Similarly', 'Specifically'], 0, 'Difficult, yet passed: contrast.'),
  ] },
  { id: 'sec', sec: 'Reading and Writing', name: 'Standard English Conventions', qs: [
    q('The team ______ celebrating its victory.', ['is', 'are', 'were', 'have been'], 0, '“Its” shows the team is treated as singular.'),
    q('It’s important to check ______ answers.', ['you’re', 'your', 'yours', 'you'], 1, 'Possessive: your.'),
    q('She has two goals______ to win a scholarship and to study medicine.', [',', ':', ';', '(no punctuation)'], 1, 'A colon introduces what the goals are.'),
    q('The students finished their essays; ______ submitted them early.', ['they', 'them', 'their', 'themselves'], 0, 'A subject pronoun is needed after the semicolon.'),
    q('Walking to school, ______', ['the rain soaked Aziz.', 'Aziz got caught in the rain.', 'the umbrella broke.', 'it started to rain.'], 1, 'Aziz is the one walking, so he must follow the comma.'),
  ] },
];

export const FORMULAS = [
  { t: 'Given on the reference sheet', items: [
    ['Circle', 'A = πr²,  C = 2πr'], ['Rectangle', 'A = lw'], ['Triangle', 'A = ½bh'], ['Pythagorean theorem', 'c² = a² + b²'],
    ['Special right triangles', '30-60-90: x, x√3, 2x · 45-45-90: s, s, s√2'], ['Box', 'V = lwh'], ['Cylinder', 'V = πr²h'],
    ['Sphere', 'V = 4/3 πr³'], ['Cone', 'V = 1/3 πr²h'], ['Pyramid', 'V = 1/3 lwh'], ['Circle facts', '360° = 2π radians; triangle angles add to 180°'],
  ] },
  { t: 'Know by heart (not on the sheet)', items: [
    ['Slope', 'm = (y₂ − y₁)/(x₂ − x₁)'], ['Line', 'y = mx + b;  parallel: same m; perpendicular: m₁·m₂ = −1'],
    ['Quadratic formula', 'x = (−b ± √(b² − 4ac)) / 2a'], ['Discriminant', 'b² − 4ac > 0: two, = 0: one, < 0: no real roots'],
    ['Sum and product of roots', 'x₁ + x₂ = −b/a,  x₁·x₂ = c/a'], ['Vertex form', 'y = a(x − h)² + k, vertex (h, k);  x of vertex = −b/2a'],
    ['Circle equation', '(x − h)² + (y − k)² = r²'], ['Exponential growth', 'y = a(1 + r)ᵗ;  decay: a(1 − r)ᵗ'],
    ['Percent change', '(new − old)/old × 100%'], ['SOH CAH TOA', 'sin = opp/hyp, cos = adj/hyp, tan = opp/adj;  sin x = cos(90° − x)'],
    ['Arc and sector', 'arc = (θ/360)·2πr,  sector = (θ/360)·πr²'], ['Distance and midpoint', '√((x₂−x₁)² + (y₂−y₁)²),  ((x₁+x₂)/2, (y₁+y₂)/2)'],
    ['Mean, median, range', 'mean = sum/count; median = middle value; range = max − min'],
  ] },
];

// word, definition, Russian, Uzbek
export const WORDS = [
  ['abate', 'to become less strong', 'ослабевать, утихать', 'pasaymoq, susaymoq'],
  ['ambiguous', 'having more than one possible meaning', 'двусмысленный', 'noaniq, ikki ma’noli'],
  ['benevolent', 'kind and wanting to help', 'доброжелательный', 'mehribon, xayrixoh'],
  ['candid', 'honest and direct', 'откровенный', 'ochiq, samimiy'],
  ['coherent', 'logical and clearly connected', 'связный, логичный', 'izchil, mantiqiy'],
  ['concise', 'short and clear', 'краткий, сжатый', 'qisqa va aniq'],
  ['conventional', 'usual or traditional', 'обычный, традиционный', 'an’anaviy, odatiy'],
  ['credible', 'able to be believed', 'правдоподобный, надёжный', 'ishonchli'],
  ['diligent', 'careful and hard-working', 'усердный', 'tirishqoq, mehnatkash'],
  ['discern', 'to notice or understand something not obvious', 'различать, распознавать', 'farqlamoq, ilg‘amoq'],
  ['elusive', 'hard to find, catch or understand', 'неуловимый', 'tutqich bermas'],
  ['empirical', 'based on observation or experiment', 'эмпирический, опытный', 'tajribaga asoslangan'],
  ['exacerbate', 'to make a problem worse', 'усугублять', 'yomonlashtirmoq'],
  ['feasible', 'possible to do', 'осуществимый', 'amalga oshirsa bo‘ladigan'],
  ['hypothesis', 'an idea to be tested', 'гипотеза', 'gipoteza, faraz'],
  ['impartial', 'not favouring one side', 'беспристрастный', 'xolis'],
  ['inevitable', 'certain to happen', 'неизбежный', 'muqarrar'],
  ['meticulous', 'very careful about details', 'дотошный, тщательный', 'sinchkov, puxta'],
  ['mitigate', 'to make less severe', 'смягчать', 'yumshatmoq, kamaytirmoq'],
  ['novel', 'new and unusual', 'новаторский, новый', 'yangi, noodatiy'],
  ['obscure', 'not well known; hard to understand', 'малоизвестный; неясный', 'kam ma’lum; tushunarsiz'],
  ['plausible', 'seeming reasonable or likely', 'правдоподобный', 'ehtimolga yaqin'],
  ['pragmatic', 'practical rather than ideal', 'прагматичный', 'amaliy, pragmatik'],
  ['prevalent', 'common or widespread', 'распространённый', 'keng tarqalgan'],
  ['profound', 'very great or deep', 'глубокий', 'chuqur'],
  ['reconcile', 'to make two things agree', 'примирять, согласовывать', 'yarashtirmoq, muvofiqlashtirmoq'],
  ['scrutinize', 'to examine closely', 'тщательно изучать', 'sinchiklab tekshirmoq'],
  ['substantiate', 'to support with evidence', 'обосновывать', 'dalillar bilan asoslamoq'],
  ['tenuous', 'very weak or thin', 'слабый, шаткий', 'zaif, mo‘rt'],
  ['undermine', 'to weaken gradually', 'подрывать', 'putur yetkazmoq'],
];

export const STRATEGIES = [
  { en: 'Take a full practice test in the Bluebook app first. Your score report shows which skills to work on.', ru: 'Сначала пройдите полный пробный тест в приложении Bluebook. Отчёт покажет, какие навыки подтянуть.', uz: 'Avval Bluebook ilovasida to‘liq sinov testini yeching. Natija hisoboti qaysi ko‘nikmalar ustida ishlashni ko‘rsatadi.' },
  { en: 'Module 1 decides how hard module 2 is. Be careful on the first module: easy points there unlock higher scores.', ru: 'Первый модуль определяет сложность второго. Будьте внимательны в первом модуле: он открывает высокие баллы.', uz: '1-modul 2-modul qanchalik qiyin bo‘lishini belgilaydi. Birinchi modulda ehtiyot bo‘ling: u yuqori ballga yo‘l ochadi.' },
  { en: 'There is no penalty for wrong answers. Never leave a question blank.', ru: 'За неправильный ответ баллы не снимают. Не оставляйте вопросы без ответа.', uz: 'Noto‘g‘ri javob uchun ball ayrilmaydi. Hech bir savolni javobsiz qoldirmang.' },
  { en: 'Pace: about 71 seconds per Reading and Writing question and about 95 seconds per Math question. Flag hard ones and come back.', ru: 'Темп: около 71 секунды на вопрос Reading and Writing и около 95 секунд на вопрос Math. Отмечайте трудные и возвращайтесь.', uz: 'Sur’at: Reading and Writing savoliga taxminan 71 soniya, Math savoliga taxminan 95 soniya. Qiyinlarini belgilab, keyin qayting.' },
  { en: 'Learn the built-in Desmos calculator. Graphing an equation is often faster than solving it by hand.', ru: 'Освойте встроенный калькулятор Desmos. Построить график часто быстрее, чем решать вручную.', uz: 'Ichki Desmos kalkulyatorini o‘rganing. Tenglama grafigini chizish ko‘pincha qo‘lda yechishdan tezroq.' },
  { en: 'In Reading and Writing, each question has its own short text. Read the question first, then the text, and find proof for your answer.', ru: 'В Reading and Writing у каждого вопроса свой короткий текст. Сначала прочитайте вопрос, затем текст, и найдите доказательство ответа.', uz: 'Reading and Writing’da har bir savolning o‘z qisqa matni bor. Avval savolni, keyin matnni o‘qing va javobingizga dalil toping.' },
  { en: 'For grammar questions, learn the rules for commas, semicolons, colons and subject–verb agreement. They come up in every test.', ru: 'Для грамматики выучите правила запятых, точки с запятой, двоеточия и согласования подлежащего и сказуемого. Они есть в каждом тесте.', uz: 'Grammatika uchun vergul, nuqtali vergul, ikki nuqta va ega–kesim moslashuvi qoidalarini o‘rganing. Ular har bir testda uchraydi.' },
  { en: 'Keep an error log: write down every mistake, why you made it, and the rule. Review it every week.', ru: 'Ведите журнал ошибок: записывайте каждую ошибку, её причину и правило. Повторяйте его каждую неделю.', uz: 'Xatolar daftarini yuriting: har bir xato, sababi va qoidasini yozing. Har hafta takrorlang.' },
];

export const SAT_LINKS = [
  { l: 'Bluebook practice tests', u: 'https://bluebook.collegeboard.org/' },
  { l: 'Khan Academy Digital SAT', u: 'https://www.khanacademy.org/test-prep/digital-sat' },
  { l: 'SAT Question Bank', u: 'https://satsuitequestionbank.collegeboard.org/' },
  { l: 'SAT registration and dates', u: 'https://satsuite.collegeboard.org/sat/registration' },
  { l: 'Desmos calculator', u: 'https://www.desmos.com/calculator' },
];

// ---------- Full-length digital SAT practice test (same length and timing as the real test) ----------
const RW_M1_FULL = [
  q('The museum’s new exhibit is ______: it changes every few weeks as new pieces arrive.', ['permanent', 'rotating', 'ancient', 'restricted'], 1, 'Changing every few weeks = rotating.'),
  q('Although the evidence was ______, the jury needed more than hints to reach a verdict.', ['suggestive', 'conclusive', 'irrelevant', 'fabricated'], 0, 'The evidence only hinted: suggestive, not conclusive.'),
  q('Farmers in the region have ______ the new irrigation method, using it on nearly every field.', ['rejected', 'adopted', 'debated', 'forgotten'], 1, 'Using it everywhere means they adopted it.'),
  q('The author’s argument is ______: each point builds logically on the one before it.', ['disjointed', 'methodical', 'impulsive', 'sentimental'], 1, 'Logical step-by-step = methodical.'),
  q('Scientists were ______ by the results, which contradicted decades of earlier research.', ['reassured', 'puzzled', 'bored', 'flattered'], 1, 'Unexpected, contradictory results puzzle people.'),
  q('Some historians argue that the printing press caused the Reformation. Others note that reform movements existed long before printing. A third view holds that printing sped up changes already under way. Which choice best describes the structure of the text?', ['It presents three views on a historical question.', 'It explains how the printing press worked.', 'It argues that historians are usually wrong.', 'It describes a single event in detail.'], 0, 'Some… others… a third view.'),
  q('In her memoir, the chef describes her grandmother’s kitchen in detail: the smell of bread, the worn wooden table, the radio playing softly. The details mainly serve to', ['convey the warmth of a remembered place', 'criticise old-fashioned cooking', 'explain how to bake bread', 'describe a restaurant'], 0, 'Sensory details create a warm memory.'),
  q('Text 1: Remote work raises productivity because employees avoid commuting. Text 2: Studies of remote teams show gains for focused tasks but losses for tasks that require collaboration. How would the author of Text 2 most likely respond to Text 1?', ['By agreeing completely', 'By saying the gains depend on the type of task', 'By arguing remote work always lowers productivity', 'By saying commuting is enjoyable'], 1, 'Text 2 finds mixed results by task type.'),
  q('Mangrove forests grow where land meets sea. Their tangled roots slow waves, which protects coastlines from storms, and they shelter young fish. Which choice best states the main idea?', ['Mangroves protect coasts and support marine life.', 'Mangroves grow only in deep water.', 'Storms are getting stronger.', 'Young fish live only in mangroves.'], 0, 'Both benefits together.'),
  q('The Silk Road was not a single road but a network of routes connecting China with the Mediterranean. Along it travelled silk, spices, paper and ideas. According to the text, what was the Silk Road?', ['A single paved highway', 'A network of trade routes', 'A river in China', 'A type of fabric'], 1, 'Stated directly.'),
  q('Claim: regular exercise improves sleep quality. Which finding would best support this claim?', ['People who exercised three times a week fell asleep faster and woke less often than people who did not.', 'Many people own running shoes.', 'Gyms are busiest in the evening.', 'Some people sleep eight hours.'], 0, 'Only this links exercise to better sleep.'),
  q('A town’s population was 12,000 in 2000, 15,000 in 2010 and 18,000 in 2020. Which statement is supported by the data?', ['The population grew by 3,000 each decade.', 'The population doubled from 2000 to 2020.', 'The population fell after 2010.', 'The population was largest in 2000.'], 0, '+3,000 and +3,000.'),
  q('Lena’s plants wilted while she was away. Her neighbour, who had promised to water them, looked surprised when he saw them. It can most reasonably be inferred that', ['the neighbour forgot to water the plants', 'Lena dislikes plants', 'the plants needed no water', 'Lena was away for one hour'], 0, 'The promise plus the surprise point to forgetting.'),
  q('Early maps of the Americas often showed California as an island. Later explorers who travelled overland found no strait separating it from the mainland. This suggests that', ['the early maps were based on incomplete information', 'California was once an island', 'explorers never reached California', 'maps are always accurate'], 0, 'New evidence showed the maps were wrong.'),
  q('The scientists______ studied the volcano for years, predicted the eruption accurately.', [' who', ', who', ' which', ' whom'], 1, 'The clause ends with a comma after “years,” so it must open with one too.'),
  q('Each of the paintings ______ been restored.', ['have', 'has', 'are', 'were'], 1, '“Each” is singular.'),
  q('The coach praised the players for ______ effort.', ['their', 'there', 'they’re', 'its'], 0, 'Plural possessive.'),
  q('Tashkent is the largest city in Uzbekistan______ it is also the capital.', [', and', ',', ' and', '(no punctuation)'], 0, 'Two complete sentences: join them with a comma and “and.” A comma alone is a comma splice.'),
  q('The results were clear______ the new treatment worked.', [':', ',', '; and', '(no punctuation)'], 0, 'A colon introduces what the clear results showed.'),
  q('By the time the guests arrived, the hosts ______ the meal.', ['prepare', 'had prepared', 'will prepare', 'are preparing'], 1, 'An earlier past action uses the past perfect.'),
  q('Neither the director nor the actors ______ satisfied with the first rehearsal.', ['was', 'were', 'is', 'has been'], 1, 'With “neither … nor,” the verb agrees with the nearer subject, “actors.”'),
  q('The theory was popular for decades. ______, new evidence eventually showed it to be wrong.', ['However', 'Similarly', 'For example', 'Therefore'], 0, 'Popular, but wrong: contrast.'),
  q('Bees pollinate many crops. ______, without bees, harvests of apples and almonds would fall sharply.', ['Consequently', 'Nevertheless', 'In contrast', 'Meanwhile'], 0, 'The second sentence is a result of the first.'),
  q('The city added new bike lanes. ______, it lowered speed limits near schools.', ['Additionally', 'Instead', 'Nonetheless', 'Conversely'], 0, 'Another action is added.'),
  q('Some birds, such as penguins, cannot fly. ______, they are excellent swimmers.', ['However', 'Likewise', 'Thus', 'For instance'], 0, 'Cannot fly, but swim well: contrast.'),
  q('Notes: Ulugh Beg was a 15th-century ruler of Samarkand; he built an observatory there; his star catalogue listed more than 1,000 stars. The student wants to highlight his scientific achievement. Which choice does this?', ['Ulugh Beg ruled Samarkand in the 15th century.', 'Ulugh Beg built an observatory in Samarkand and produced a catalogue of more than 1,000 stars.', 'Samarkand is an old city.', 'Many rulers lived in the 15th century.'], 1, 'Only this choice names the science.'),
  q('Notes: the Aral Sea was once the world’s fourth-largest lake; it has shrunk dramatically since the 1960s; the rivers that fed it were diverted for irrigation. The student wants to explain a cause of the change. Which choice does this?', ['The Aral Sea was once very large.', 'The Aral Sea shrank after the rivers that fed it were diverted for irrigation.', 'The Aral Sea is in Central Asia.', 'There are many lakes in the world.'], 1, 'It gives the cause: diverted rivers.'),
];
const RW_HARD_EXTRA = [
  q('The diplomat’s reply was deliberately ______, allowing both sides to read it as support.', ['equivocal', 'emphatic', 'candid', 'hostile'], 0, 'Open to two readings = equivocal.'),
  q('Critics dismissed the novel as ______, arguing that it merely repeated the plots of earlier works.', ['innovative', 'derivative', 'profound', 'esoteric'], 1, 'Copying earlier works = derivative.'),
  q('The mayor’s plan was ______ in theory but proved unworkable once put into practice.', ['sound', 'flawed', 'obscure', 'trivial'], 0, '“But unworkable in practice” contrasts with good in theory.'),
  q('Rather than ______ the findings from criticism, the team invited others to test them.', ['scrutinize', 'corroborate', 'shield', 'publish'], 2, 'The opposite of inviting tests is shielding the work.'),
  q('Text 1: Ancient cities declined mainly because of climate change. Text 2: While drought hurt some cities, many survived it; those that collapsed also faced war and failing trade. The author of Text 2 would most likely say that Text 1', ['oversimplifies the causes of decline', 'ignores climate entirely', 'correctly identifies a single cause', 'focuses only on trade'], 0, 'Text 2 adds other causes.'),
  q('A researcher notes that a drug reduced symptoms in mice but cautions that results in mice do not always apply to humans. The caution mainly serves to', ['limit how far the findings can be generalised', 'reject the findings', 'praise the researchers', 'describe the drug’s chemistry'], 0, 'It narrows the conclusion.'),
  q('Many mountain rivers depend on summer meltwater from glaciers. If glaciers keep shrinking, these regions may eventually face ______', ['more reliable river flow in summer.', 'water shortages in summer.', 'colder winters.', 'fewer mountains.'], 1, 'Less ice eventually means less summer meltwater.'),
  q('Group A slept 8 hours and scored 85 on a memory test; Group B slept 5 hours and scored 70. The researcher concludes that sleep improves memory. Which finding would most strengthen this conclusion?', ['The groups were similar in age, health and earlier test scores.', 'Group A liked the test more.', 'The test was given in the morning.', 'Group B had more members.'], 0, 'It rules out other explanations.'),
  q('The expedition’s goals were ambitious______ to map the coastline, to record wildlife and to collect soil samples.', [':', ';', ',', ' — and'], 0, 'A colon introduces the list of goals.'),
  q('Few scientists have contributed as much to genetics as Barbara McClintock, ______ discovery of “jumping genes” earned a Nobel Prize in 1983.', ['who’s', 'whose', 'who', 'which'], 1, 'Possessive relative pronoun: whose.'),
  q('The committee, along with its advisers, ______ expected to announce a decision today.', ['are', 'is', 'were', 'have been'], 1, '“Along with” does not change the subject: committee (singular).'),
  q('Walking through the ancient city, ______', ['the ruins impressed the visitors.', 'the visitors were impressed by the ruins.', 'it was impressive.', 'the guide’s stories were fascinating.'], 1, 'The visitors are walking, so they follow the comma.'),
  q('Lichens are not single organisms______ they are partnerships between fungi and algae or bacteria.', [';', ',', ' and', ' that'], 0, 'Two complete sentences: a semicolon joins them.'),
  q('The first trial produced promising results. ______, the second trial, which used a larger sample, found no effect.', ['By contrast', 'Likewise', 'Accordingly', 'In other words'], 0, 'Promising vs. no effect.'),
  q('Notes: Ibn Sina (Avicenna) was born near Bukhara around 980; he wrote The Canon of Medicine; it was used in European universities for centuries. The student wants to emphasise the lasting influence of his work. Which choice does this?', ['Ibn Sina was born near Bukhara around 980.', 'Ibn Sina’s Canon of Medicine was used in European universities for centuries.', 'Bukhara is an ancient city.', 'Ibn Sina wrote many books.'], 1, '“For centuries” shows lasting influence.'),
];
const RW_EASY_EXTRA = [
  q('The kitten was so ______ that it fit in my hand.', ['tiny', 'angry', 'loud', 'heavy'], 0, 'Fitting in a hand = tiny.'),
  q('We ______ to the park yesterday.', ['go', 'went', 'will go', 'going'], 1, '“Yesterday” needs the past tense.'),
  q('She is the ______ student in the class.', ['taller', 'tallest', 'more tall', 'most tallest'], 1, 'Comparing with everyone: superlative.'),
  q('Please put the books over ______.', ['their', 'there', 'they’re', 'theirs'], 1, '“There” is a place.'),
  q('I wanted to go outside, ______ it was raining.', ['so', 'but', 'because', 'or'], 1, 'Wanted to, but could not: contrast.'),
  q('In “The soup was bland,” the word “bland” most nearly means', ['tasteless', 'spicy', 'hot', 'sweet'], 0, 'Bland = without much taste.'),
  q('He finished his homework. ______, he played football.', ['Then', 'Although', 'Unless', 'Because'], 0, 'Order of events.'),
  q('Which sentence is correct?', ['She don’t like coffee.', 'She doesn’t like coffee.', 'She not like coffee.', 'She doesn’t likes coffee.'], 1, '“Doesn’t” + base verb.'),
  q('The children ______ playing in the garden.', ['is', 'are', 'was', 'has'], 1, 'Plural subject.'),
  q('My friend lives in Samarkand, ______ is a beautiful city.', ['who', 'which', 'what', 'where'], 1, '“Which” for a thing or place used as a subject.'),
  q('Bicycles are cheap, quiet and produce no pollution. In many cities, more people now ride bikes to work. What is the main idea?', ['Bicycles are becoming more popular for good reasons.', 'Cars are expensive.', 'Cities have no pollution.', 'Bikes are loud.'], 0, 'Benefits, then growing use.'),
  q('The library was quiet; ______, I could study well.', ['therefore', 'however', 'instead', 'although'], 0, 'Studying well is a result of the quiet.'),
  q('The test was ______, so everyone finished early.', ['easy', 'hard', 'long', 'confusing'], 0, 'Finishing early fits an easy test.'),
  q('I have lived here ______ 2019.', ['for', 'since', 'from', 'at'], 1, '“Since” + a point in time.'),
  q('Amir wakes up at 6:00, eats breakfast at 6:30 and leaves for school at 7:15. When does Amir eat breakfast?', ['6:00', '6:30', '7:15', '7:30'], 1, 'Stated in the text.'),
];
const M_M1_FULL = [
  q('If 4x + 3 = 19, what is x?', ['3', '4', '5', '16'], 1, '4x = 16.'),
  q('If 3(x − 1) = 2x + 5, what is x?', ['2', '6', '8', '−8'], 2, '3x − 3 = 2x + 5.'),
  q('Which point lies on the line y = 2x − 1?', ['(1, 3)', '(2, 2)', '(3, 5)', '(0, 1)'], 2, '2(3) − 1 = 5.'),
  q('Tickets cost $12 each, plus a $5 booking fee per order. What is the total for 4 tickets in one order?', ['$48', '$53', '$60', '$65'], 1, '12 × 4 + 5.'),
  q('Which expression is equivalent to (2x + 3) − (x − 4)?', ['x − 1', 'x + 7', '3x − 1', 'x + 1'], 1, '2x + 3 − x + 4.'),
  q('If f(x) = 5x − 2 and f(a) = 13, what is a?', ['2', '3', '13', '63'], 1, '5a − 2 = 13.'),
  q('A $80 price is reduced by 25%. What is the new price?', ['$20', '$55', '$60', '$65'], 2, '80 × 0.75.'),
  q('What is the slope of a line perpendicular to y = 3x + 1?', ['3', '−3', '1/3', '−1/3'], 3, 'Negative reciprocal of 3.'),
  q('If y = x + 2 and y = 3x − 4, what is y?', ['3', '5', '6', '2'], 1, 'x + 2 = 3x − 4 gives x = 3, so y = 5.'),
  q('What are the solutions of x² − 16 = 0?', ['4 only', '−4 and 4', '16', '−8 and 8'], 1, 'x² = 16.'),
  q('A train travels 120 km in 1.5 hours. What is its average speed in km per hour?', ['60', '80', '90', '180'], 1, '120 ÷ 1.5.'),
  q('A bag has 3 red, 5 blue and 2 green marbles. What is the probability of picking a blue one?', ['1/5', '3/10', '1/2', '5/8'], 2, '5 out of 10.'),
  q('A rectangle’s length is twice its width, and its perimeter is 36. What is its area?', ['36', '54', '72', '81'], 2, '6w = 36, w = 6, l = 12.'),
  q('A triangle has a base of 10 and a height of 6. What is its area?', ['16', '30', '60', '36'], 1, '½ × 10 × 6.'),
  q('Which expression is equivalent to (x + 4)(x − 2)?', ['x² − 8', 'x² + 2x − 8', 'x² − 2x − 8', 'x² + 6x − 8'], 1, 'x² − 2x + 4x − 8.'),
  q('If 2ˣ = 32, what is x?', ['4', '5', '6', '16'], 1, '2⁵ = 32.'),
  q('For x = 0, 1, 2, a linear function gives y = 3, 7, 11. Which equation fits?', ['y = 3x + 4', 'y = 4x + 3', 'y = 7x', 'y = 4x + 7'], 1, 'Starts at 3, rises by 4.'),
  q('The mean of six numbers is 10. What is their sum?', ['16', '50', '60', '66'], 2, '6 × 10.'),
  q('A circle has a diameter of 14. What is its circumference?', ['7π', '14π', '28π', '49π'], 1, 'πd.'),
  q('What is |−7| + |3|?', ['−4', '4', '10', '−10'], 2, '7 + 3.'),
  q('Which is the solution of 2x + 3 ≤ 11?', ['x ≤ 4', 'x ≥ 4', 'x ≤ 7', 'x < 4'], 0, '2x ≤ 8.'),
  q('In a survey, 40% of 250 students walk to school. How many students walk?', ['40', '100', '150', '210'], 1, '0.4 × 250.'),
];
const M_HARD_EXTRA = [
  q('If x + 1/x = 5, what is x² + 1/x²?', ['23', '25', '27', '10'], 0, 'Square both sides: x² + 2 + 1/x² = 25.'),
  q('The graph of y = x² − 6x + k touches the x-axis at exactly one point. What is k?', ['3', '6', '9', '36'], 2, 'Discriminant 36 − 4k = 0.'),
  q('Which line passes through (2, 5) and is parallel to 3x − y = 4?', ['y = 3x − 1', 'y = −3x + 11', 'y = 3x + 5', 'y = (1/3)x + 5'], 0, 'Slope 3; 5 = 6 + b.'),
  q('If f(x) = (x − 3)(x + 5), what is the sum of its x-intercepts?', ['2', '−2', '15', '−15'], 1, '3 + (−5).'),
  q('A car worth $20,000 loses 10% of its value each year. What is it worth after 2 years?', ['$16,000', '$16,200', '$18,000', '$17,100'], 1, '20,000 × 0.9².'),
  q('If cos x = sin 40° and 0° < x < 90°, what is x?', ['40°', '50°', '60°', '140°'], 1, 'sin θ = cos(90° − θ).'),
  q('What is the volume of a sphere with radius 3?', ['12π', '27π', '36π', '108π'], 2, '4/3 π × 27.'),
  q('The system 3x + 2y = 6 and 6x + ky = 12 has infinitely many solutions. What is k?', ['2', '3', '4', '6'], 2, 'The second equation must be 2 × the first.'),
  q('Data set A is 10, 10, 10, 10. Data set B is 5, 10, 15, 10. Which statement is true?', ['A has the larger standard deviation.', 'B has the larger standard deviation.', 'They have the same mean and standard deviation.', 'B has the smaller mean.'], 1, 'Both means are 10, but B is spread out.'),
  q('For x ≠ 3, what is the value of (x² − 9)/(x − 3) when x = 7?', ['4', '7', '10', '16'], 2, 'It simplifies to x + 3.'),
  q('If 3ˣ⁺¹ = 81, what is x?', ['2', '3', '4', '27'], 1, '81 = 3⁴, so x + 1 = 4.'),
];
const M_EASY_EXTRA = [
  q('What is 9 − 4 + 2?', ['3', '7', '11', '5'], 1, 'Left to right: 5 + 2.'),
  q('If x + 8 = 15, what is x?', ['7', '8', '23', '−7'], 0, '15 − 8.'),
  q('A pack has 12 pencils. How many pencils are in 5 packs?', ['50', '60', '65', '70'], 1, '12 × 5.'),
  q('What is half of 3/4?', ['3/8', '3/2', '1/4', '2/3'], 0, '3/4 × 1/2.'),
  q('What is the perimeter of a 5 by 3 rectangle?', ['8', '15', '16', '30'], 2, '2(5 + 3).'),
  q('What is 0.5 written as a percent?', ['5%', '50%', '0.5%', '500%'], 1, '0.5 × 100.'),
  q('If y = 2x, what is y when x = 6?', ['3', '8', '12', '26'], 2, '2 × 6.'),
  q('Which number is greatest?', ['0.7', '2/3', '65%', '0.66'], 0, '0.7 > 0.667 > 0.66 > 0.65.'),
  q('Two angles form a straight line. One is 110°. What is the other?', ['70°', '80°', '90°', '250°'], 0, '180 − 110.'),
  q('The temperature rose from −3 °C to 5 °C. By how many degrees did it rise?', ['2', '5', '8', '−8'], 2, '5 − (−3).'),
  q('If 3x = 21, what is x?', ['6', '7', '18', '63'], 1, '21 ÷ 3.'),
];

export const SAT_TESTS = [
  { id: 'mini', title: 'Digital SAT mini mock', badge: 'Short', mins: SAT_MOCK_MINS, ...SAT_MOCK },
  { id: 'full1', title: 'Full-length Digital SAT practice test', badge: 'Full length', mins: { rw: 32, math: 35 },
    rw: { m1: RW_M1_FULL, easy: [...SAT_MOCK.rw.easy, ...RW_EASY_EXTRA], hard: [...SAT_MOCK.rw.hard, ...RW_HARD_EXTRA] },
    math: { m1: M_M1_FULL, easy: [...SAT_MOCK.math.easy, ...M_EASY_EXTRA], hard: [...SAT_MOCK.math.hard, ...M_HARD_EXTRA] } },
];

// ---------- IELTS Academic Reading mock 2 ----------
export const IELTS_MOCK2 = {
  mins: 15,
  title: 'Farming in the city',
  passage: `In a converted warehouse on the edge of the city, lettuce grows in stacked trays under pink LED lights. No soil is used; instead, the roots hang in a mist of water and nutrients. This is vertical farming, a method that its supporters say could change how cities are fed.

The advantages are clear. Because crops are grown indoors, they are protected from storms, droughts and pests, so pesticides are rarely needed. Water is recycled, and some farms claim to use up to 95 percent less water than conventional fields. Since the farms can be built close to customers, vegetables travel short distances and reach shops fresher.

However, the method has serious limitations. The lights and climate control use large amounts of electricity, which makes production expensive, particularly where energy prices are high. For this reason, most vertical farms grow leafy greens and herbs, which are light, grow quickly and sell at high prices. Staple crops such as wheat and rice would be far too costly to produce this way.

Several well-funded vertical farming companies have closed in recent years, partly because of rising energy costs. Supporters remain optimistic. They argue that cheaper renewable energy and more efficient lighting will make the farms profitable, and that in regions with little farmland or extreme climates, growing food indoors may become a necessity rather than a luxury.`,
  questions: [
    q('Vertical farms grow plants in soil mixed with nutrients.', ['True', 'False', 'Not given'], 1, '“No soil is used.”'),
    q('Pesticides are rarely needed in vertical farms.', ['True', 'False', 'Not given'], 0, 'Paragraph 2.'),
    q('Every vertical farm uses 95 percent less water than conventional fields.', ['True', 'False', 'Not given'], 1, '“Some farms claim … up to 95 percent.”'),
    q('Vertical farms can be built near the people who buy the food.', ['True', 'False', 'Not given'], 0, '“Built close to customers.”'),
    q('Growing rice in vertical farms is cheaper than growing it in fields.', ['True', 'False', 'Not given'], 1, 'Staple crops would be “far too costly.”'),
    q('The first vertical farm was built in Japan.', ['True', 'False', 'Not given'], 2, 'The passage does not say where the first one was.'),
    q('Why do most vertical farms grow leafy greens and herbs?', ['They grow fast and sell at high prices.', 'They need no light.', 'They are easy to export.', 'They need the most water.'], 0, 'Paragraph 3.'),
    q('What is the main drawback of vertical farming?', ['High electricity use', 'Poor taste', 'Too many pests', 'A lack of workers'], 0, 'Lights and climate control use a lot of electricity.'),
    q('Why have some vertical farming companies closed?', ['Partly because of rising energy costs', 'Because of storms', 'Because customers disliked lettuce', 'Because of new laws'], 0, 'Paragraph 4.'),
    q('What do supporters believe?', ['Vertical farms will replace all fields.', 'Cheaper renewable energy may make the farms profitable.', 'Energy prices will rise sharply.', 'Staple crops will be easy to grow indoors.'], 1, 'Last paragraph.'),
  ],
};

// ---------- IELTS Writing Task 2 mock ----------
export const WRITING_PROMPTS = [
  'Some people believe that university education should be free for everyone. Others think that students should pay for their own studies. Discuss both views and give your own opinion.',
  'In many countries, more and more young people are choosing to study abroad. Do the advantages of this outweigh the disadvantages?',
  'Some people think that technology has made our lives more complicated, while others believe it has made life easier. Discuss both views and give your own opinion.',
];
export const BAND_CRITERIA = [
  ['Task response', ['Did I answer every part of the question?', 'Is my opinion clear from the introduction to the conclusion?', 'Did I support each main idea with an explanation or example?']],
  ['Coherence and cohesion', ['Does each paragraph have one clear central idea?', 'Did I use linking words naturally, not too often?', 'Is the order of ideas logical?']],
  ['Lexical resource', ['Did I use a range of vocabulary, not the same words again and again?', 'Did I use some less common words correctly?', 'Is my spelling mostly correct?']],
  ['Grammatical range and accuracy', ['Did I use a mix of simple and complex sentences?', 'Are most of my sentences free of errors?', 'Is my punctuation correct?']],
];
