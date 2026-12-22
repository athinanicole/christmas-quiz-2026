const Q=(q,a,points=1)=>({q,a,points});
const R=(name,tag,desc,qs,kind="standard")=>({name,tag,desc,qs,kind});
const B=(level,q,a)=>({...Q(q,a,2),level});
const W=(category,q,a)=>({...Q(q,a),category});
const N=(q,value,unit="")=>({...Q(q,value.toLocaleString("en-GB")+(unit?" "+unit:"")),value,unit});
const banks={
eve:[
R("The Christmas Pub Quiz","GENERAL KNOWLEDGE","Eight proper pub-quiz questions. One point each.",[
Q("Which European capital stands at the meeting of the rivers Sava and Danube?","Belgrade"),
Q("Which artist painted The Persistence of Memory, featuring melting clocks?","Salvador Dalí"),
Q("What is the largest island in the Mediterranean?","Sicily"),
Q("Which British monarch was on the throne when the Great Fire of London occurred?","Charles II"),
Q("What is the name of the currency used in Hungary?","Forint"),
Q("In which country was the composer Frédéric Chopin born?","Poland"),
Q("Which gas makes up approximately 78% of the Earth's atmosphere?","Nitrogen"),
Q("Which tennis Grand Slam is held at Roland-Garros?","The French Open")]),
R("The Listening Lounge","MUSIC","Name the song AND artist. One point for each. No phones!",[],"music"),
R("Christmas on Screen","FILM & TV","Classic festive films, TV and a few details only superfans will know.",[
Q("In The Holiday, what is the first name of Cameron Diaz's character?","Amanda"),
Q("Which actor plays the conductor in The Polar Express?","Tom Hanks"),
Q("Which author wrote the 1843 novella A Christmas Carol?","Charles Dickens"),
Q("In Elf, which department store does Buddy work in?","Gimbels"),
Q("Who directed the 1990 film Home Alone?","Chris Columbus"),
Q("What is the name of the fictional village in the Vicar of Dibley?","Dibley"),
Q("In The Santa Clause, what is the name of Tim Allen's character?","Scott Calvin"),
Q("Which film features the song 'Walking in the Air'?","The Snowman")]),
R("The Category Wheel","SPIN THE WHEEL","Spin to reveal the next mystery category. Every question is worth one point.",[
W("History","Which treaty formally ended the war between Germany and the Allied powers after World War I?","Treaty of Versailles"),
W("Sport","In snooker, how many points is the blue ball worth?","5"),
W("Food & drink","Which French cheese is traditionally made in the village of Camembert in Normandy?","Camembert"),
W("Geography","Which country contains the city of Dubrovnik?","Croatia"),
W("Science","Which organ produces insulin?","Pancreas"),
W("Entertainment","Who played the title character in the 2000 film Billy Elliot?","Jamie Bell"),
W("Literature","Which novel begins with the words 'Call me Ishmael'?","Moby-Dick"),
W("Music","Which band released the album Rumours in 1977?","Fleetwood Mac")],"wheel"),
R("A Taste of the Mediterranean","CYPRUS & BEYOND","History, food and culture from around the Mediterranean.",[
Q("Which Cypriot village is famous for traditional lace embroidery known as lefkaritika?","Lefkara"),
Q("Which sea lies between Greece and Türkiye?","Aegean Sea"),
Q("What is the Greek Easter bread typically flavoured with mahleb?","Tsoureki"),
Q("Which ancient Cypriot city is famous for its Roman mosaics in Kato Paphos?","Paphos"),
Q("What is the name of the large amphitheatre in Rome completed under Emperor Titus?","The Colosseum"),
Q("In which city would you find the Alhambra palace complex?","Granada"),
Q("What is the main ingredient of the Greek dip taramasalata?","Fish roe"),
Q("What is the name of the mountain range that dominates central Cyprus?","Troodos Mountains")]),
R("Fact or Fiction","TRUE OR FALSE","Decide whether each surprising statement is true or false.",[
Q("The planet Venus rotates in the opposite direction to Earth.","TRUE"),
Q("The inventor of the World Wide Web was born in the United States.","FALSE — Tim Berners-Lee was born in London"),
Q("A typical adult octopus has three hearts.","TRUE"),
Q("The largest desert on Earth is the Sahara.","FALSE — Antarctica is the largest desert"),
Q("The original London Underground opened before the Eiffel Tower.","TRUE — 1863 versus 1889"),
Q("A standard deck of playing cards contains four queens.","TRUE"),
Q("The human body's smallest bone is located in the hand.","FALSE — the stapes is in the ear"),
Q("The chemical symbol for silver is Si.","FALSE — Ag")]),
R("Closest Wins","NUMBER CHALLENGE","Every team writes a number. The closest answer earns one point; ties both score.",[
N("How many minutes are in a non-leap year?",525600),
N("How many kilometres long is the Channel Tunnel, rounded to the nearest kilometre?",50,"km"),
N("How many squares are there on a standard chessboard?",64),
N("How many episodes of Fawlty Towers were made?",12),
N("How many metres high is the London Eye?",135,"m"),
N("How many tiles are in a standard English-language Scrabble set?",100)],"closest"),
R("The Last Ones Standing","BRAIN LADDER","Original logic puzzles get harder every step. Two points per correct answer; no bonus or wager.",[
B("Warm-up","What comes next? 2, 6, 12, 20, 30, ?","42 — consecutive products 1×2, 2×3, etc."),
B("Easy","What word becomes shorter when two letters are added to it?","Short — add ER."),
B("Tricky","If the day before yesterday was Thursday, what day is the day after tomorrow?","Monday"),
B("Challenging","A box holds 6 red and 6 green socks. In the dark, what is the fewest socks you must take to guarantee a matching pair?","3"),
B("Hard","What three-digit number is twice its reverse? Hint: read the question carefully.","None — if ABC = 2CBA, the hundreds digit must be even and the units digit constraint is incompatible."),
B("Very hard","A clock shows 3:15 exactly. What is the smaller angle between the hands?","7.5° — the hour hand advances a quarter of the way to 4."),
B("Expert","Three friends finish a race. Sam is not first. Alex finishes before Jo. Jo is not last. Who finishes last?","Sam — Alex, Jo, Sam"),
B("Final boss","Using exactly four 4s and only +, −, ×, ÷ and parentheses, make the number 9.","4 + 4 + 4 ÷ 4 = 9")],"logic")
],
day:[
R("The Christmas Pub Quiz","GENERAL KNOWLEDGE","Eight proper pub-quiz questions. One point each.",[
Q("Which European capital is built across 14 islands and connected by bridges?","Stockholm"),
Q("What is the name of the artist who painted The Birth of Venus?","Sandro Botticelli"),
Q("What is the only country that shares a land border with Portugal?","Spain"),
Q("Who was the longest-reigning British monarch before Queen Elizabeth II?","Queen Victoria"),
Q("Which country uses the zloty as its currency?","Poland"),
Q("Which composer wrote the opera The Magic Flute?","Wolfgang Amadeus Mozart"),
Q("Which chemical element has the symbol W?","Tungsten"),
Q("Which country won the inaugural men's FIFA World Cup in 1930?","Uruguay")]),
R("The Listening Lounge","MUSIC","Name the song AND artist. One point for each. No phones!",[],"music"),
R("Christmas on Screen","FILM & TV","Classic festive films, TV and a few details only superfans will know.",[
Q("In Love Actually, what is the name of Bill Nighy's ageing rock star?","Billy Mack"),
Q("Which actor plays the villain Hans Gruber in Die Hard?","Alan Rickman"),
Q("Which fictional town is the setting of It's a Wonderful Life?","Bedford Falls"),
Q("In Home Alone 2, what is the name of the toy shop Kevin visits?","Duncan's Toy Chest"),
Q("Who voices Jack Skellington's speaking role in The Nightmare Before Christmas?","Chris Sarandon"),
Q("What is the name of the hotel in The Shining?","The Overlook Hotel"),
Q("In The Holiday, what is the profession of Kate Winslet's character Iris?","Journalist / wedding columnist"),
Q("Which British sitcom Christmas special is titled 'Time on Our Hands'?","Only Fools and Horses")]),
R("The Category Wheel","SPIN THE WHEEL","Spin to reveal the next mystery category. Every question is worth one point.",[
W("History","Which year saw the signing of Magna Carta at Runnymede?","1215"),
W("Sport","What is the maximum standard break in snooker, not counting a free ball?","147"),
W("Food & drink","Which Italian cheese is traditionally used in a classic tiramisu?","Mascarpone"),
W("Geography","Which river flows through Budapest?","Danube"),
W("Science","Which planet has the longest orbital period in the solar system?","Neptune"),
W("Entertainment","Who directed the 1994 film Pulp Fiction?","Quentin Tarantino"),
W("Literature","Which author created the character Hercule Poirot?","Agatha Christie"),
W("Music","What was the real surname of Freddie Mercury at birth?","Bulsara")],"wheel"),
R("A Taste of the Mediterranean","CYPRUS & BEYOND","History, food and culture from around the Mediterranean.",[
Q("What is the name of the traditional Cypriot New Year cake with a hidden coin?","Vasilopita"),
Q("Which sea lies immediately east of Italy, between Italy and the Balkan peninsula?","Adriatic Sea"),
Q("What is the Greek name for the pasta shaped like grains of rice?","Kritharaki / orzo"),
Q("In which year did the Republic of Cyprus join the European Union?","2004"),
Q("Which ancient city near Limassol is known for its Greco-Roman theatre?","Kourion"),
Q("Which Italian city is the original home of pizza Margherita?","Naples"),
Q("Which spice gives traditional Spanish paella its distinctive golden colour?","Saffron"),
Q("What is the highest peak in Cyprus?","Mount Olympus / Chionistra")]),
R("Fact or Fiction","TRUE OR FALSE","Decide whether each surprising statement is true or false.",[
Q("The first modern Olympic Games took place in Athens.","TRUE — 1896"),
Q("The chemical symbol for potassium is P.","FALSE — K"),
Q("The human body normally has the same number of neck vertebrae as a giraffe.","TRUE — seven"),
Q("The capital of New Zealand is Auckland.","FALSE — Wellington"),
Q("The Moon is slowly moving away from Earth.","TRUE"),
Q("The United Kingdom once had a prime minister named Spencer Perceval.","TRUE"),
Q("The world's largest island, excluding continents, is Madagascar.","FALSE — Greenland"),
Q("The Nobel Prize in Literature has been awarded to a British prime minister.","TRUE — Winston Churchill, 1953")]),
R("Closest Wins","NUMBER CHALLENGE","Every team writes a number. The closest answer earns one point; ties both score.",[
N("How many gifts are given in total across all verses of The Twelve Days of Christmas?",364),
N("How many metres tall is Mount Everest to the nearest metre, per the 2020 survey?",8849,"m"),
N("How many minutes long is the movie Titanic (1997), standard theatrical cut?",194),
N("How many keys are on a standard full-size piano?",88),
N("How many metres tall is the Eiffel Tower including its antenna, as of 2022?",330,"m"),
N("How many days were in the ten years 2000 through 2009 inclusive?",3653)],"closest"),
R("The Last Ones Standing","BRAIN LADDER","Original logic puzzles get harder every step. Two points per correct answer; no bonus or wager.",[
B("Warm-up","Which month can be found hidden in the phrase 'a major decision'?","May? No month appears as contiguous letters — replace this question."),
B("Easy","A farmer has 17 sheep. All but 9 run away. How many remain?","9"),
B("Tricky","If 5 machines make 5 decorations in 5 minutes, how many minutes do 100 machines take to make 100 decorations?","5 minutes"),
B("Challenging","A word contains every vowel A, E, I, O, U exactly once, in that order. It means deliberately amusing. What is it?","Facetious"),
B("Hard","If a number is tripled and then reduced by 12, the result is twice the original number. What was it?","12"),
B("Very hard","A clock strikes six times in five seconds. At the same rate, how long does it take to strike twelve times?","11 seconds — count the gaps."),
B("Expert","A two-digit number has digits that add to 9. Reversing the digits makes it 27 smaller. What is the number?","63"),
B("Final boss","There are 24 people at a dinner. Every person shakes hands with every other person exactly once. How many handshakes are there?","276 — 24 × 23 ÷ 2")],"logic")
]};
const musicAnswers={
eve:["Love Is All Around — Wet Wet Wet","Live Forever — Oasis","Disco 2000 — Pulp","Step On — Happy Mondays","Saturday Night — Whigfield","Brimful of Asha — Cornershop","Dub Be Good to Me — Beats International","Bitter Sweet Symphony — The Verve","No Scrubs — TLC","The Fly — U2"],
day:["Kung Fu Fighting — Carl Douglas","Mickey — Toni Basil","My Sharona — The Knack","In the Year 2525 — Zager & Evans","Macarena — Los del Río","Teenage Dirtbag — Wheatus","Shaddap You Face — Joe Dolce","Video Killed the Radio Star — The Buggles","Sugar, Sugar — The Archies","The One and Only — Chesney Hawkes"]};
for(const k of ["eve","day"]) banks[k][1].qs=musicAnswers[k].map((a,i)=>({...Q("Name the song AND the artist",a,2),track:i}));
banks.day[7].qs[0]=B("Warm-up","What number comes next? 1, 4, 9, 16, 25, ?","36 — square numbers");
banks.eve[7].qs[4]=B("Hard","A number is increased by 25% and then decreased by 20%. What is the overall percentage change?","0% — 1.25 × 0.8 = 1");
