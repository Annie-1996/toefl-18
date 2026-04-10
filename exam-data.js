window.EXAM_DATA = {
  meta: { testNumber: 17 },

  r1: {
    segs: [
      "For decades, space agencies around the world have competed to push the boundaries of human knowledge by launching ambitious missions beyond Earth's atmosphere.",
      " advances ",
      " allowed ",
      " to ",
      " spacecraft ",
      " of surviving extreme interplanetary conditions. ",
      " worldwide ",
      " data ",
      " by ",
      " probes ",
      " the surface of Mars and analyzing soil composition.",
      " These findings have brought humanity closer to answering whether life could exist on other planets. Space exploration continues to inspire new generations of scientists, engineers, and dreamers worldwide."
    ],
    blanks: [
      { prefix: "Rec",   suffix: "ent",    ans: "recent"      },
      { prefix: "ha",    suffix: "ve",     ans: "have"        },
      { prefix: "engi",  suffix: "neers",  ans: "engineers"   },
      { prefix: "des",   suffix: "ign",    ans: "design"      },
      { prefix: "cap",   suffix: "able",   ans: "capable"     },
      { prefix: "Scien", suffix: "tists",  ans: "scientists"  },
      { prefix: "rec",   suffix: "eive",   ans: "receive"     },
      { prefix: "gath",  suffix: "ered",   ans: "gathered"    },
      { prefix: "rob",   suffix: "otic",   ans: "robotic"     },
      { prefix: "expl",  suffix: "oring",  ans: "exploring"   }
    ]
  },

  r2: {
    texts: [
      {
        title: "Weekend Plans",
        tag: "Text Messages",
        content: "[Group: Weekend Crew]\nJake: Hey, anyone up for hiking at Pine Ridge on Saturday? Found a trail up to the viewpoint — about 4 hours round trip.\nLily: I'm in! What's the difficulty?\nJake: The trail app says moderate. Nothing too intense.\nLily: Perfect. Should we pack lunch?\nJake: Definitely bring food and plenty of water. The last section is pretty steep.\nTom: I'll come but I'm a bit out of shape lately. Is there a shorter option?\nJake: There's a 2-hour loop that skips the summit. Easier, still great views.\nTom: That sounds more my speed. Let's do it.\nLily: Great — meet at the trailhead at 8 AM?\nJake: 8 works. Dress in layers, it gets cold up top.",
        qi: [0, 1, 2]
      },
      {
        title: "Quick Start Guide — AirPure 3 Air Purifier",
        tag: "Product Instructions",
        content: "Step 1: Remove all packaging and place the unit on a flat, stable surface at least 20 cm from walls and furniture. Step 2: Slide open the back panel and confirm the pre-installed filter is secure. Replace filters every 6–8 months for optimal performance. Step 3: Plug into a standard outlet. Press and hold the power button for 2 seconds to start. Step 4: Select a fan speed using the Mode button. Auto Mode adjusts fan speed based on real-time air quality readings. Note: The red indicator light signals poor air quality — the unit will increase fan speed automatically until conditions improve. Do not expose the unit to direct sunlight or moisture.",
        qi: [3, 4, 5]
      },
      {
        title: "Customer Review: The Lantern Bookshop",
        tag: "Online Review",
        content: "★★★★☆ — Posted by readingbird_88\n\nI've been coming to The Lantern Bookshop for about three years and it remains one of my favorite places in the city. The staff genuinely know their inventory — ask for a recommendation and you'll leave with something you didn't know you needed. The selection leans heavily toward literary fiction and independent presses, so if you're after mainstream bestsellers, you might be better served elsewhere.\n\nMy only gripe is the layout. Books are organized by theme rather than author or genre, which is charming in theory but frustrating in practice when you're looking for something specific. On one visit, it took me fifteen minutes to find a book I'd seen on the front table two weeks earlier.\n\nThat said, the café corner in the back serves excellent coffee. Worth visiting if you enjoy browsing without a destination in mind.",
        qi: [6, 7, 8]
      },
      {
        title: "Tech Swap Fair — Community Event",
        tag: "Event Flyer",
        content: "GOT OLD GADGETS? DON'T DUMP THEM — SWAP THEM.\nTECH SWAP FAIR | Saturday, May 10 | 10 AM – 4 PM | Civic Hall, Ground Floor\n\nBring your working or repairable electronics — phones, tablets, laptops, cameras, gaming devices — and trade, sell, or donate them.\n\nFREE entry for all residents. Sellers keep 100% of their earnings.\nRepair Corner: Volunteer technicians on site to assess and fix minor issues at no charge.\nDonation Bin: Donated devices go to a local school technology program.\n\nRules: All items must be clean and in working condition or clearly labeled 'for repair.' No large appliances. Sellers must register at the door. Arrive early — space is limited and first-come, first-served.",
        qi: [9, 10, 11]
      },
      {
        title: "Wellness at Work — Monthly Newsletter",
        tag: "Newsletter",
        content: "SPOTLIGHT: THE CASE FOR MICRO-BREAKS\n\nNew internal data from our HR team shows that employees who take short, intentional breaks every 60–90 minutes report significantly higher focus and lower end-of-day fatigue than those who work through long uninterrupted stretches.\n\nWhat counts as a micro-break? Even two to five minutes away from the screen — stretching, refilling a water bottle, or simply looking out the window — appears to be enough to reset concentration. The key is consistency rather than duration.\n\nStarting next month, team leads are encouraged to build a 5-minute buffer into meeting schedules. We are also adding a 'Focus Hours' feature to the company calendar: from 10–12 AM daily, non-urgent messages will be automatically flagged for later review. We hope these small changes make a meaningful difference in how we all feel by Friday.",
        qi: [12, 13, 14]
      }
    ],
    qs: [
      {
        q: "What is the primary purpose of these text messages?",
        opts: [
          "To discuss the physical fitness levels of each group member in detail",
          "To coordinate plans for a group outdoor activity on the weekend",
          "To recommend a hiking app to friends planning an upcoming trip",
          "To debate the safety of attempting a difficult mountain trail"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about Tom based on his messages?",
        opts: [
          "Tom has never been hiking before and is trying it for the first time",
          "Tom prefers the summit trail but is being polite about his preference",
          "Tom is willing to join but has concerns about the physical demands of the hike",
          "Tom wants to cancel the trip but does not want to disappoint the others"
        ],
        ans: 2
      },
      {
        q: "What does Jake most likely mean by 'Dress in layers'?",
        opts: [
          "The trail requires hikers to wear specific types of certified outdoor clothing",
          "Temperatures at higher elevations may be considerably colder than at the starting point",
          "The weather along the trail changes rapidly and unpredictably throughout the day",
          "The trailhead entrance enforces a strict clothing policy that all visitors must follow"
        ],
        ans: 1
      },
      {
        q: "What is the main purpose of this product guide?",
        opts: [
          "To advertise the health benefits of using an air purifier in the home",
          "To explain how to set up and operate the AirPure 3 correctly",
          "To compare the AirPure 3 with other air purifier models on the market",
          "To provide troubleshooting steps for a unit that is not functioning properly"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about Auto Mode from the guide?",
        opts: [
          "Auto Mode requires the user to check air quality manually before it can activate",
          "Auto Mode is available only on the premium models within the AirPure product line",
          "Auto Mode is designed to reduce the need for manual adjustments by the user",
          "Auto Mode shuts the unit down automatically once air quality has been restored"
        ],
        ans: 2
      },
      {
        q: "What does the red indicator light most likely signal to the user?",
        opts: [
          "The filter has reached the end of its recommended lifespan and must be replaced",
          "The unit is currently operating at its maximum possible fan speed",
          "The surrounding air quality has dropped to an unhealthy level",
          "The unit is overheating and should be unplugged from the outlet immediately"
        ],
        ans: 2
      },
      {
        q: "What is the reviewer's main purpose in writing this review?",
        opts: [
          "To warn potential customers about a seriously negative experience at the store",
          "To offer a balanced assessment of the bookshop for people considering a visit",
          "To recommend the bookshop primarily for its café and overall atmosphere",
          "To pressure the store into changing its current organizational system"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about the reviewer's approach to reading?",
        opts: [
          "The reviewer reads exclusively from independent press publications",
          "The reviewer primarily purchases mainstream bestsellers from larger chain stores",
          "The reviewer values literary quality and the experience of discovery over popular trends",
          "The reviewer visits the bookshop mainly for its café rather than the books themselves"
        ],
        ans: 2
      },
      {
        q: "What does the reviewer most likely mean by 'charming in theory but frustrating in practice'?",
        opts: [
          "The bookshop's layout looks attractive in photos but feels cramped when visited in person",
          "The organizational concept is appealing as an idea but creates real inconvenience for shoppers",
          "The theme-based sections contain interesting books that are difficult to find at a reasonable price",
          "The staff describe the layout warmly but are ultimately unhelpful when asked for directions"
        ],
        ans: 1
      },
      {
        q: "What is the main purpose of this event flyer?",
        opts: [
          "To recruit volunteer technicians for an ongoing electronics repair service",
          "To promote a community event centered on reusing and exchanging electronics",
          "To raise funds for a local school technology initiative through device sales",
          "To advertise a business that professionally buys and resells secondhand devices"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about the organizers of this event?",
        opts: [
          "The organizers are primarily motivated by generating profit from device transactions",
          "The organizers are affiliated with a national electronics recycling corporation",
          "The organizers aim to reduce electronic waste while supporting the local community",
          "The organizers intend to develop the event into a permanent secondhand electronics store"
        ],
        ans: 2
      },
      {
        q: "What does 'first-come, first-served' most likely imply for attendees?",
        opts: [
          "Sellers who arrive earliest will receive a larger percentage of their total earnings",
          "Only the first fifty attendees of the day will be permitted to enter the hall",
          "Arriving early increases the chance of securing a favorable selling or browsing position",
          "Donors who arrive first will have their items displayed prominently near the entrance"
        ],
        ans: 2
      },
      {
        q: "What is the primary purpose of this newsletter section?",
        opts: [
          "To announce new mandatory productivity rules that will apply to all company staff",
          "To share internal findings and introduce workplace changes that support employee well-being",
          "To report that employee productivity has declined significantly over the past quarter",
          "To advertise a new wellness application available for employees to download"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about the company's current meeting culture?",
        opts: [
          "Employees at this company rarely experience back-to-back meetings during the workday",
          "The company has already implemented a focus hours policy on a trial basis this year",
          "Back-to-back meetings currently leave employees little time to mentally transition between tasks",
          "Team leads have actively resisted proposed changes to the existing meeting schedule"
        ],
        ans: 2
      },
      {
        q: "What does the phrase 'reset concentration' most likely suggest?",
        opts: [
          "Employees need to relearn how to focus effectively after extended periods of remote work",
          "A brief mental pause allows the brain to recover and return to productive work more effectively",
          "Concentration drops permanently in employees who work without any formally scheduled breaks",
          "Employees must fully disconnect from all work in order to benefit meaningfully from any break"
        ],
        ans: 1
      }
    ]
  },

  r3: {
    passages: [
      {
        title: "The Black Death and the Reshaping of Medieval Europe",
        sub: "History",
        qi: [0, 1, 2, 3, 4],
        content: "The Black Death, which swept across Europe between 1347 and 1351, killed an estimated one-third to one-half of the continent's population. Carried by fleas on rats traveling along trade routes from Central Asia, the disease arrived through Mediterranean port cities and spread with devastating speed. Within four years, it had reached nearly every corner of the continent, from Sicily to Scandinavia.\n\nThe immediate human toll was catastrophic, but the long-term consequences proved equally transformative. The sudden loss of labor created unprecedented demand for workers, fundamentally shifting the power dynamic between landowners and peasants. Surviving laborers could now negotiate higher wages and greater freedoms, a development that accelerated the decline of the feudal system that had organized medieval society for centuries.\n\nThe Church, which had been the dominant institution in European life, suffered a severe crisis of authority. Unable to explain or prevent the plague, many clergy abandoned their duties, and those who stayed often died alongside their communities. Public confidence in religious institutions weakened considerably, contributing to the currents of doubt that would later fuel both the Renaissance and the Reformation.\n\nHistorians today view the Black Death not merely as a tragedy but as a catalyst for social, economic, and intellectual change — an event that, despite its horror, helped accelerate Europe's transition into the modern era."
      },
      {
        title: "Coral Reef Bleaching: A Warning from the Ocean",
        sub: "Life Sciences",
        qi: [5, 6, 7, 8, 9],
        content: "Coral reefs cover less than one percent of the ocean floor yet support approximately 25 percent of all marine species. These ecosystems depend on a delicate partnership between coral animals and microscopic algae called zooxanthellae, which live within coral tissue and supply up to 90 percent of the coral's energy through photosynthesis. When water temperatures rise even slightly above the normal range, corals become stressed and expel the algae, turning white in a process known as bleaching.\n\nBleached coral is not immediately dead. If temperatures return to normal quickly, algae can recolonize the tissue and the coral may recover. However, prolonged bleaching leaves coral severely weakened and highly susceptible to disease. If elevated temperatures persist for eight or more weeks, mortality rates rise sharply. The 2016 bleaching event on the Great Barrier Reef killed approximately 30 percent of its shallow-water corals in a single season.\n\nRising ocean temperatures driven by climate change have made mass bleaching events more frequent and more severe. Scientists warn that at current warming trajectories, bleaching events that once occurred every 25 to 30 years may occur annually by mid-century, leaving reefs no time to recover between episodes.\n\nThe decline of coral reefs carries consequences far beyond the ocean. Hundreds of millions of people worldwide rely on reef ecosystems for food, coastal protection, and income from tourism and fisheries."
      },
      {
        title: "The Bystander Effect: When Crowds Discourage Action",
        sub: "Social Sciences",
        qi: [10, 11, 12, 13, 14],
        content: "In 1964, the murder of Kitty Genovese in New York City sparked widespread public outrage when reports claimed that 38 witnesses had observed the attack without intervening or calling for help. Though later investigations challenged the accuracy of those early accounts, the case prompted social psychologists John Darley and Bibb Latané to investigate a troubling question: why do people sometimes fail to help in emergencies when others are present?\n\nTheir research identified a phenomenon now called the bystander effect — the finding that individuals are less likely to offer assistance in an emergency when other people are nearby. Two key psychological mechanisms explain this pattern. The first is diffusion of responsibility: when a group witnesses an emergency, each person assumes that someone else will act, reducing the felt obligation of any single individual. The second is pluralistic ignorance: when people observe others remaining calm and passive, they interpret this as evidence that the situation is not actually an emergency, even when it is.\n\nImportantly, the bystander effect is not a sign of indifference or cruelty. Research shows that bystanders often feel strong distress but are paralyzed by uncertainty about what to do or fear of embarrassment. Awareness of the effect has practical consequences: safety training programs now teach people to overcome it by directly designating a specific person — 'You, in the red jacket, call 911' — rather than making a general appeal to a crowd."
      }
    ],
    qs: [
      {
        q: "What is the main argument of this passage?",
        opts: [
          "The Black Death was caused primarily by poor sanitation conditions in medieval European cities",
          "The Black Death was a tragedy whose consequences were entirely negative for European civilization",
          "Despite its enormous human cost, the Black Death also acted as a driver of major historical change",
          "The Black Death was primarily responsible for ending institutional religious influence in Europe"
        ],
        ans: 2
      },
      {
        q: "The word 'catalyst' in the final paragraph most nearly means:",
        opts: [
          "A tragedy that causes long-term psychological damage to an affected community",
          "A negotiated resolution designed to settle a long-standing social conflict",
          "Something that accelerates or triggers significant change in a system",
          "A solution developed by authorities in direct response to a recurring crisis"
        ],
        ans: 2
      },
      {
        q: "What can be inferred about the relationship between landowners and peasants before the Black Death?",
        opts: [
          "Landowners held considerably more power over laborers than they would after the plague",
          "Peasants regularly negotiated wages and moved freely between estates before the outbreak",
          "Landowners and peasants maintained generally cooperative and equal working relationships",
          "The medieval labor market already favored skilled agricultural workers who could demand better wages"
        ],
        ans: 0
      },
      {
        q: "Why does the author devote the third paragraph specifically to discussing the Church?",
        opts: [
          "To show that the plague eroded a key institution of medieval authority, with lasting effects on European thought",
          "To argue that the Catholic Church was primarily responsible for allowing the plague to spread",
          "To explain how religious leaders developed the first systematic medical responses to the crisis",
          "To compare the Church's institutional response with that of secular European governments"
        ],
        ans: 0
      },
      {
        q: "What does the phrase 'despite its horror' in the final sentence most strongly suggest?",
        opts: [
          "Historians believe the Black Death's death toll has been significantly overstated over time",
          "The author acknowledges that even deeply catastrophic events can generate meaningful historical change",
          "The Black Death would have caused even greater damage had it occurred in the modern era",
          "The author believes the plague's long-term positive effects clearly outweigh its human cost"
        ],
        ans: 1
      },
      {
        q: "What is the primary purpose of this passage?",
        opts: [
          "To argue that climate change is the sole cause of all current threats to marine biodiversity",
          "To explain the process of coral bleaching and why its increasing frequency is cause for alarm",
          "To compare the resilience of different coral reef systems found around the world",
          "To describe the complete lifecycle of a coral reef ecosystem from formation to death"
        ],
        ans: 1
      },
      {
        q: "As used in the passage, 'susceptible' most closely means:",
        opts: [
          "Resistant to harm due to prior environmental exposure or conditioning",
          "Capable of recovering quickly once surrounding conditions return to normal",
          "Vulnerable to damage or harm from additional stressors",
          "Dependent on a specific partner organism for basic nutritional survival"
        ],
        ans: 2
      },
      {
        q: "What can be inferred about zooxanthellae's role in coral health?",
        opts: [
          "The algae are responsible for the white color that bleached coral displays after expulsion",
          "The algae are capable of surviving independently in open ocean water without any coral host",
          "The loss of algae deprives coral of a critical energy source, leaving it severely weakened",
          "The algae are more sensitive to rising water temperatures than the coral animals that host them"
        ],
        ans: 2
      },
      {
        q: "What does the comparison between bleaching occurring 'every 25 to 30 years' versus 'annually by mid-century' most effectively illustrate?",
        opts: [
          "That accelerating bleaching frequency may leave reefs insufficient time to recover between events",
          "That scientists remain uncertain about the actual pace at which ocean temperatures are rising",
          "That bleaching frequencies differ significantly between reef systems in various parts of the world",
          "That coral reefs have historically shown strong resilience against temporary ocean warming events"
        ],
        ans: 0
      },
      {
        q: "What does the final paragraph most likely suggest about the stakes of coral reef decline?",
        opts: [
          "The economic losses from reef decline will be limited primarily to the coastal tourism industry",
          "Scientists have already developed effective strategies to halt further reef deterioration at scale",
          "The consequences of reef decline extend well beyond marine environments to directly affect human communities globally",
          "Governments in reef-dependent regions are already taking sufficiently effective protective action"
        ],
        ans: 2
      },
      {
        q: "What is the main idea of this passage?",
        opts: [
          "The Genovese case proved conclusively that urban residents are less helpful than those in rural areas",
          "Psychological research has shown that the presence of others can reduce individuals' willingness to help in emergencies",
          "People who fail to assist in emergencies are primarily driven by personal indifference or self-interest",
          "Responsibility for public safety should always be formally assigned to trained emergency professionals"
        ],
        ans: 1
      },
      {
        q: "As used in the passage, 'paralyzed' most nearly means:",
        opts: [
          "Physically unable to move due to a sudden and unexpected medical episode",
          "Overwhelmed with emotion to the point of becoming openly distressed in a public setting",
          "Rendered temporarily inactive by psychological pressure, uncertainty, or fear of embarrassment",
          "Motivated to take action but legally prevented from doing so by formal social restrictions"
        ],
        ans: 2
      },
      {
        q: "What can be inferred about why directly naming a bystander is more effective than making a general appeal?",
        opts: [
          "Most people in crowds respond more readily to loud voices than to quieter requests for help",
          "Named individuals feel their personal responsibility is clearly identified and cannot be shared with others",
          "General appeals to crowds fail because bystanders assume they are not the intended recipient",
          "Specifically named individuals are assumed by onlookers to have prior emergency response experience"
        ],
        ans: 1
      },
      {
        q: "Why does the author open the passage with the Kitty Genovese case?",
        opts: [
          "To suggest that early media reporting on public indifference has historically exaggerated the facts",
          "To criticize the legal system for failing to hold bystanders formally accountable for their inaction",
          "To present a real-world case that directly motivated the scientific research the passage explores",
          "To argue that urban environments produce measurably higher rates of bystander inaction than rural ones"
        ],
        ans: 2
      },
      {
        q: "What does the passage most strongly suggest about the relationship between awareness and behavior?",
        opts: [
          "Simply learning about the bystander effect is sufficient to eliminate it in real emergency situations",
          "People who understand psychological biases are more likely to act heroically in any public situation",
          "Understanding the mechanisms behind a psychological tendency can help people actively work to override it",
          "Psychological research on bystander behavior produces its most reliable results in laboratory settings only"
        ],
        ans: 2
      }
    ]
  },

  w1: [
    {
      ctx: "What do you usually do when you have free time?",
      words: ["at", "I", "reading", "home", "enjoy", "often"],
      ans: "I often enjoy reading at home."
    },
    {
      ctx: "What is one quality you look for in a good friend?",
      words: ["value", "who", "I", "honest", "is", "someone"],
      ans: "I value someone who is honest."
    },
    {
      ctx: "What would you say to someone nervous before a job interview?",
      words: ["deeply", "and", "just", "yourself", "breathe", "be"],
      ans: "Just breathe deeply and be yourself."
    },
    {
      ctx: "What is one benefit of reading regularly?",
      words: ["critical", "improves", "and", "thinking", "reading", "vocabulary"],
      ans: "Reading improves vocabulary and critical thinking."
    },
    {
      ctx: "What is one challenge of living in a big city?",
      words: ["often", "in", "expensive", "is", "very", "housing", "cities"],
      ans: "Housing in cities is often very expensive."
    },
    {
      ctx: "How do you prepare for an important exam?",
      words: ["the", "before", "my", "notes", "I", "night", "review"],
      ans: "I review my notes the night before."
    },
    {
      ctx: "What do you enjoy most about traveling?",
      words: ["to", "love", "discover", "I", "new", "places"],
      ans: "I love to discover new places."
    },
    {
      ctx: "How can someone improve their English skills?",
      words: ["day", "practice", "to", "try", "every", "speaking"],
      ans: "Try to practice speaking every day."
    },
    {
      ctx: "What makes working in a team valuable?",
      words: ["manageable", "more", "makes", "tasks", "teamwork"],
      ans: "Teamwork makes tasks more manageable."
    },
    {
      ctx: "How has technology changed the way people work?",
      words: ["anywhere", "work", "almost", "now", "can", "people"],
      ans: "People can now work almost anywhere."
    }
  ],

  w2: {
    situation: "You are a regular member of a local gym. Recently, the gym replaced its group fitness class schedule with a new one that significantly reduced the number of available sessions. Several classes you attended regularly have been removed entirely, including an early morning yoga session that you relied on before work. You have also noticed that the revised schedule has longer gaps between time slots, making it harder to fit any classes into your daily routine.",
    tasks: [
      "Specify which class or classes were removed from the schedule that most affected your regular routine.",
      "Explain how the new schedule has impacted your ability to use the gym consistently.",
      "Suggest a concrete change to the schedule that would better serve your needs as a member."
    ],
    toLine: "info@peakfitnessgym.com",
    subLine: "Feedback on the Updated Group Class Schedule",
    range: [80, 120],
    rubric: "A gym member writing a professional email to provide feedback about a newly revised class schedule that has removed sessions they relied on, explaining the personal impact and proposing an improvement."
  },

  w3: {
    course: "Introduction to Environmental Studies",
    prof: {
      name: "Prof. Nguyen",
      msg: "This week we are examining one of the most debated questions in environmental policy: should governments ban single-use plastics entirely, or is it more practical to focus on improving plastic recycling infrastructure? Both approaches aim to reduce plastic pollution, but they rely on very different assumptions about where the solution lies. Which strategy do you believe would be more effective, and why?"
    },
    sa: {
      name: "Sophie",
      txt: "I believe an outright ban is the only real solution. Recycling programs have existed for decades and plastic pollution has only gotten worse. The problem is that most plastic is simply not recyclable in practice — too contaminated or too costly to process. A ban removes the problem at the source rather than just managing consequences, which is the only approach that can actually work at scale."
    },
    sb: {
      name: "David",
      txt: "A blanket ban sounds appealing but ignores practical reality. Single-use plastics serve critical functions in medicine, food safety, and low-income communities where alternatives are simply unaffordable. Improving recycling technology and infrastructure is a more realistic and equitable path forward, especially if paired with producer responsibility laws that hold manufacturers accountable for the waste their products generate."
    },
    inst: "Share your own position on this debate. Support your argument with at least one specific reason or real-world example. Your response should be between 100 and 150 words.",
    range: [100, 150],
    rubric: "Student contributing to an academic discussion on whether governments should ban single-use plastics outright or invest in improving plastic recycling infrastructure as the primary strategy for reducing plastic pollution."
  }
};
