window.EXAM_DATA = {
  meta: { testNumber: 18 },

  // r1 topic: AI in healthcare
  r1: {
    segs: [
      "Artificial intelligence is quietly transforming the way doctors diagnose and treat patients, offering tools that can process vast amounts of medical data with remarkable speed and precision.",
      " currently ",
      " these ",
      " report ",
      " cases ",
      " with greater accuracy and speed. ",
      " diagnosis, ",
      " systems ",
      " helping ",
      " accelerate ",
      " discovery worldwide.",
      " While questions about privacy and accountability remain unresolved, the potential for AI to improve health outcomes on a global scale is increasingly difficult to ignore. Experts agree that human oversight will remain essential as these technologies continue to evolve."
    ],
    blanks: [
      { prefix: "Physi", suffix: "cians",   ans: "physicians"  },
      { prefix: "us",    suffix: "ing",     ans: "using"       },
      { prefix: "to",    suffix: "ols",     ans: "tools"       },
      { prefix: "com",   suffix: "plex",    ans: "complex"     },
      { prefix: "han",   suffix: "dled",    ans: "handled"     },
      { prefix: "Bey",   suffix: "ond",     ans: "beyond"      },
      { prefix: "intel", suffix: "ligent",  ans: "intelligent" },
      { prefix: "a",     suffix: "re",      ans: "are"         },
      { prefix: "resear",suffix: "chers",   ans: "researchers" },
      { prefix: "dr",    suffix: "ug",      ans: "drug"        }
    ]
  },

  r2: {
    texts: [
      {
        title: "Your Enrollment is Confirmed — Digital Photography Basics",
        tag: "Order Confirmation",
        content: "Thank you for enrolling in Digital Photography Basics! Your registration has been confirmed.\nCourse Start Date: Monday, April 14\nFormat: 100% online, self-paced\nAccess Duration: 90 days from enrollment\nWhat's included: 12 video lessons, downloadable worksheets, and a final project with instructor feedback.\nYour login credentials have been sent to the email address on file. Please check your spam folder if you do not receive them within 10 minutes.\nImportant: Refunds are available within 7 days of purchase, provided no more than two lessons have been accessed. After this window, no refunds will be issued.\nFor support, contact help@learnhub.com or visit our Help Center.",
        qi: [0, 1, 2]
      },
      {
        title: "Scheduled Maintenance Notice — Maple Court Residents",
        tag: "Building Notice",
        content: "Dear Residents, Please be informed that scheduled maintenance of the building's water supply system will take place on Thursday, April 17th, between 9:00 AM and 3:00 PM. Water service will be suspended for all units during this period. We recommend that residents store sufficient water in advance for drinking, cooking, and other essential needs. The elevator in Block B will also be temporarily out of service during the same period while electrical inspection work is carried out. Residents requiring mobility assistance should contact the building office by Wednesday, April 16th, so that arrangements can be made. We apologize for any inconvenience and appreciate your understanding. — Maple Court Management",
        qi: [3, 4, 5]
      },
      {
        title: "Career Advice Needed: Stay or Switch?",
        tag: "Online Forum Post",
        content: "Posted by quietquitter_92:\nI've been at my current company for four years. The pay is good, my manager is supportive, and the work-life balance is the best I've had. But lately I feel completely unchallenged — I do the same tasks every week and I've stopped learning anything new. A competitor just reached out with an offer: higher pay, a senior title, and a more demanding role. But I'd be giving up a lot of stability, and honestly, I'm scared of failing in a new environment.\nHas anyone faced something like this? How did you decide? Did you regret it?",
        qi: [6, 7, 8]
      },
      {
        title: "Lisbon Long Weekend — Day-by-Day Plan",
        tag: "Travel Itinerary",
        content: "Day 1 — Arrival & Alfama\nAfternoon: Check in near Rossio Square. Stroll through Alfama, Lisbon's oldest neighborhood, and visit São Jorge Castle for panoramic views.\nEvening: Dinner at a local tasca — try bacalhau (salt cod). Optional: Fado music show (book in advance, popular venues fill quickly).\n\nDay 2 — Belém & Culture\nMorning: Tram to Belém. Visit Jerónimos Monastery (allow 90 min) and the Tower of Belém.\nAfternoon: Pastéis de Belém for custard tarts — expect a queue. Nearby: MAAT contemporary art museum.\nEvening: Sunset drinks at a Chiado rooftop bar.\n\nDay 3 — Sintra Day Trip\nFull day: Train from Rossio Station (40 min). Visit Pena Palace and the surrounding forests. Return by early evening for a final dinner.",
        qi: [9, 10, 11]
      },
      {
        // AI content here
        title: "Are AI Chatbots Replacing Human Customer Service?",
        tag: "Article",
        content: "Over the past few years, companies ranging from small startups to global retailers have deployed AI-powered chatbots to handle customer inquiries. These systems respond instantly, operate around the clock, and manage thousands of conversations simultaneously — capabilities no human team can match at scale. Proponents argue that chatbots free up human agents to focus on complex, emotionally sensitive cases that require genuine empathy and judgment.\n\nCritics, however, point out that chatbots frequently misunderstand nuanced requests and leave frustrated customers stuck in repetitive loops before reaching a real person. Studies have found that satisfaction scores drop significantly when chatbot interactions fail to resolve an issue, particularly among older users less comfortable with automated systems.\n\nThe emerging consensus among industry experts is that the most effective model combines both: AI handles routine, high-volume queries while human agents are reserved for cases that require a personal touch.",
        qi: [12, 13, 14]
      }
    ],
    qs: [
      {
        q: "What is the main purpose of this order confirmation?",
        opts: [
          "To provide login instructions for accessing a newly purchased online course",
          "To confirm enrollment and outline the key details students need to get started",
          "To advertise additional courses available on the LearnHub platform",
          "To explain LearnHub's cancellation and refund policy in detail"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about LearnHub's refund policy?",
        opts: [
          "Refunds are available to any student who requests one within thirty days of purchase",
          "Students who request a refund must wait several business days for manual review",
          "The policy is designed to prevent students from accessing significant course content before claiming a refund",
          "Students who watch more than two lessons are automatically charged a cancellation fee"
        ],
        ans: 2
      },
      {
        q: "What does the instruction to check the spam folder most likely suggest?",
        opts: [
          "Automated emails containing account credentials are sometimes intercepted by security filters",
          "LearnHub sends multiple emails at once, which can cause delivery delays of several hours",
          "The course confirmation and the credentials email are sent from two different addresses",
          "Students must add LearnHub to their contacts list before any emails can be delivered"
        ],
        ans: 0
      },
      {
        q: "What is the main purpose of this building notice?",
        opts: [
          "To apologize to residents for a water supply malfunction that has already occurred",
          "To inform residents about upcoming maintenance that will temporarily affect essential services",
          "To announce a permanent change to the building's elevator operating schedule",
          "To remind residents of building rules regarding water usage during peak hours"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about residents requiring mobility assistance?",
        opts: [
          "They will be required to vacate their units during the full maintenance period",
          "They are expected to manage the elevator outage independently without any support",
          "The management has arranged support options that are available to them upon request",
          "They will be given exclusive access to a separate staircase during the outage"
        ],
        ans: 2
      },
      {
        q: "What does 'store sufficient water in advance' most likely suggest to residents?",
        opts: [
          "The building's pipes have been malfunctioning for an extended period of time",
          "Residents may have no access to running water for the duration of the maintenance window",
          "The maintenance team will be consuming the building's water supply during their work",
          "Residents will be billed for any water used after the suspension officially begins"
        ],
        ans: 1
      },
      {
        q: "What is the main purpose of this forum post?",
        opts: [
          "To seek advice from others who have faced a similar career crossroads",
          "To announce a decision to leave their current job for a better opportunity",
          "To ask for specific salary negotiation strategies before responding to the job offer",
          "To complain about a lack of recognition and growth at their current workplace"
        ],
        ans: 0
      },
      {
        q: "What can be inferred about the poster's current job?",
        opts: [
          "The poster's current role is in a highly competitive and fast-moving industry",
          "The poster's manager has actively blocked them from taking on new responsibilities",
          "The poster's current role provides comfort and security but limited professional growth",
          "The poster is likely to be offered a promotion if they decide to stay at the company"
        ],
        ans: 2
      },
      {
        q: "What does 'scared of failing in a new environment' most likely reveal about the poster?",
        opts: [
          "The poster lacks the formal qualifications required by the role they were offered",
          "The poster believes the competing company has unrealistically high performance expectations",
          "The poster values stability and fears the uncertainty that major career changes bring",
          "The poster had a previous negative experience when they last changed jobs"
        ],
        ans: 2
      },
      {
        q: "What is the main purpose of this travel itinerary?",
        opts: [
          "To recommend Lisbon as the most affordable destination for European travelers",
          "To provide a structured day-by-day guide for exploring Lisbon over a long weekend",
          "To compare different neighborhoods in Lisbon for tourists planning an extended stay",
          "To advertise specific hotels and dining venues in the greater Lisbon area"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about the Fado music show from the itinerary?",
        opts: [
          "It is typically included in the price of most hotel packages in the Alfama area",
          "It is an obscure tradition that most tourists visiting Lisbon are unaware of",
          "It is popular enough that last-minute attendance may not always be possible",
          "It is most authentically experienced during daytime when performers are most active"
        ],
        ans: 2
      },
      {
        q: "What does the note 'expect a queue' at Pastéis de Belém most likely suggest?",
        opts: [
          "The café is chronically understaffed and known for poor service at all hours",
          "The reputation of this specific location draws a consistently large number of visitors",
          "Visitors are required to purchase timed entry tickets before arriving at the café",
          "The queue moves slowly due to the complex nature of the custard tart ordering process"
        ],
        ans: 1
      },
      {
        q: "What is the primary purpose of this article?",
        opts: [
          "To argue that companies should immediately replace all human service agents with AI systems",
          "To examine both the advantages and the limitations of AI chatbots in customer service",
          "To present satisfaction data from companies that have recently adopted chatbot technology",
          "To explain how AI chatbots are programmed and trained to handle customer inquiries"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about older users from the article?",
        opts: [
          "Older users uniformly prefer telephone calls to any form of digital customer service",
          "Older users tend to contact customer service with more complex or unusual problems",
          "Older users may be disproportionately affected when automated systems fail to resolve issues",
          "Older users give lower satisfaction scores regardless of the quality of service they receive"
        ],
        ans: 2
      },
      {
        q: "What does 'reserved for cases that require a personal touch' most likely suggest?",
        opts: [
          "Human agents are better trained than AI to handle detailed technical product questions",
          "Some customer service situations demand qualities — such as empathy and judgment — that AI lacks",
          "Human agents are available only during limited hours when customer demand is at its highest",
          "Companies intend to gradually phase out human roles as AI systems become more sophisticated"
        ],
        ans: 1
      }
    ]
  },

  r3: {
    passages: [
      {
        title: "The Science of Sleep: Why Rest is Not Optional",
        sub: "Life Sciences",
        qi: [0, 1, 2, 3, 4],
        content: "Sleep is far more than a passive state of rest. During sleep, the brain undergoes an active maintenance process, consolidating memories formed during the day and clearing out metabolic waste products that accumulate during waking hours. Research has linked chronic sleep deprivation to a wide range of serious health outcomes, including cardiovascular disease, impaired immune function, and increased risk of type 2 diabetes.\n\nOne of the most significant discoveries in sleep research involves a network of fluid-filled channels called the glymphatic system, which becomes dramatically more active during sleep. This system flushes waste proteins — including those associated with Alzheimer's disease — out of brain tissue. Scientists believe that disrupted sleep over many years may allow these proteins to accumulate, potentially contributing to cognitive decline in later life.\n\nSleep architecture — the cyclical pattern of sleep stages a person moves through each night — is equally important. Rapid eye movement (REM) sleep, in particular, plays a critical role in emotional processing and creative thinking. Disrupting REM sleep, even while preserving total sleep time, has been shown to impair mood regulation and problem-solving ability the following day.\n\nPublic health experts now argue that sleep should be treated with the same seriousness as diet and exercise. Yet cultural attitudes in many societies continue to frame insufficient sleep as a badge of productivity rather than a health risk."
      },
      {
        // AI content here
        title: "Automation and Anxiety: AI's Impact on the Workforce",
        sub: "Social Sciences",
        qi: [5, 6, 7, 8, 9],
        content: "The rapid advancement of artificial intelligence has renewed longstanding debates about the relationship between technology and employment. Unlike previous waves of automation — which primarily displaced routine manual labor — modern AI systems are increasingly capable of performing complex cognitive tasks, including legal research, financial analysis, and medical imaging interpretation. This has raised concerns that automation may, for the first time, be felt acutely by white-collar and professional workers.\n\nEconomists are divided on the long-term outlook. Optimists point to historical precedent: the industrial revolution and the rise of computers each initially displaced workers but ultimately generated more jobs than they eliminated, as new industries and roles emerged. Pessimists counter that AI differs from prior technologies in its speed of development and breadth of application, leaving workers and educational systems insufficient time to adapt.\n\nResearch from the McKinsey Global Institute estimates that up to 30 percent of current job tasks could be automated by the mid-2030s. However, analysts note that automating tasks is not equivalent to automating entire jobs; most roles involve a mix of automatable and non-automatable activities. Social intelligence, complex ethical judgment, and original creative thinking remain particularly resistant to automation.\n\nThe policy debate centers on how societies should prepare. Proposals range from expanded investment in retraining programs and lifelong learning to more ambitious ideas such as universal basic income as a buffer against structural unemployment."
      },
      {
        title: "The Printing Press: Technology as Social Revolution",
        sub: "History",
        qi: [10, 11, 12, 13, 14],
        content: "When Johannes Gutenberg developed the movable-type printing press around 1440, the impact on European society was far beyond what anyone could have anticipated. Before the press, books were laboriously copied by hand, primarily by monks, making them both scarce and prohibitively expensive. Literacy was largely confined to clergy and the ruling classes, who controlled what was written and who could read it.\n\nThe printing press shattered this monopoly on information. Within decades of its invention, millions of books and pamphlets were circulating across Europe. The cost of producing a text fell dramatically, making written material accessible to a much broader population and spurring a significant increase in literacy rates. Ideas could now travel faster than any political or religious authority could suppress them.\n\nThe consequences were profound and destabilizing. Martin Luther's Ninety-Five Theses, published in 1517, spread across Germany within weeks — a speed of dissemination that would have been impossible without the printing press. The Reformation that followed fundamentally restructured the religious landscape of Europe and contributed to decades of conflict. Scientific ideas also circulated more freely, providing the intellectual infrastructure for the Scientific Revolution of the seventeenth century.\n\nHistorians have called the printing press the first mass medium and, in many ways, the prototype for every information revolution that followed — from the telegraph to the internet. The lesson it offers is that technologies enabling rapid information spread rarely leave the societies that adopt them unchanged."
      }
    ],
    qs: [
      {
        q: "What is the main argument of this passage?",
        opts: [
          "Sleep deprivation is the primary driver of rising cardiovascular disease rates globally",
          "The main function of sleep is to allow muscles and organs to recover from daily physical activity",
          "Sleep serves essential biological functions that make adequate rest a genuine medical necessity",
          "REM sleep is the single most important stage of sleep for overall physical health"
        ],
        ans: 2
      },
      {
        q: "The word 'consolidating' in the first paragraph most nearly means:",
        opts: [
          "Organizing and strengthening so that something becomes more permanent",
          "Reviewing and categorizing information so it can be retrieved in the future",
          "Erasing unnecessary or outdated information to free up mental resources",
          "Transferring information between different regions of the brain during rest"
        ],
        ans: 0
      },
      {
        q: "What can be inferred about the glymphatic system from the passage?",
        opts: [
          "The glymphatic system is unique to humans and is absent in other mammalian species",
          "The glymphatic system primarily regulates body temperature during the sleep cycle",
          "The brain's waste-clearing process depends significantly on adequate sleep to function properly",
          "The glymphatic system can compensate for missed sleep by working more efficiently when active"
        ],
        ans: 2
      },
      {
        q: "Why does the author specifically mention Alzheimer's disease in the second paragraph?",
        opts: [
          "To argue that Alzheimer's disease is directly caused by a lifetime of chronic sleep deprivation",
          "To identify a specific waste protein that the brain produces in large quantities during sleep",
          "To illustrate the potential long-term consequences of disrupting the brain's natural cleaning process",
          "To suggest that current Alzheimer's treatments should focus primarily on improving patients' sleep"
        ],
        ans: 2
      },
      {
        q: "What does the final paragraph most likely suggest about cultural attitudes toward sleep?",
        opts: [
          "Experts believe public attitudes toward sleep will naturally improve as more research becomes widely known",
          "Cultural norms that treat insufficient sleep as a virtue may actively work against health at both individual and societal levels",
          "The medical community has already succeeded in changing public behavior around diet and exercise and will replicate this with sleep",
          "Insufficient sleep is primarily a problem in highly competitive, achievement-oriented professional environments"
        ],
        ans: 1
      },
      {
        q: "What is the main idea of this passage?",
        opts: [
          "AI will inevitably eliminate more jobs than it creates, resulting in widespread structural unemployment",
          "The impact of AI on employment is a genuinely contested issue with significant and unresolved policy implications",
          "Historical precedent conclusively demonstrates that concerns about AI-driven unemployment are exaggerated",
          "White-collar workers are categorically more vulnerable to automation than workers in manual labor sectors"
        ],
        ans: 1
      },
      {
        q: "The word 'breadth' in the second paragraph most nearly means:",
        opts: [
          "The speed at which a new technology develops within a rapidly changing field",
          "The potential for causing economic disruption across an entire national economy",
          "The range or extent across many different domains or areas of application",
          "The depth of specialized capability concentrated within a single domain"
        ],
        ans: 2
      },
      {
        q: "What can be inferred about how modern AI differs from previous waves of automation?",
        opts: [
          "Previous automation technologies were primarily developed by governments rather than private companies",
          "Previous automation mainly affected physical and repetitive tasks rather than knowledge-based professional work",
          "Previous automation happened too gradually for most workers to notice any meaningful impact on their roles",
          "Previous automation was strictly confined to manufacturing and had no measurable effect on the service sector"
        ],
        ans: 1
      },
      {
        q: "Why does the author reference the industrial revolution and the rise of computers?",
        opts: [
          "To argue that these historical patterns prove AI poses no genuine threat to modern employment",
          "To illustrate why economists have repeatedly been wrong in their predictions about technology",
          "To provide historical examples that support the view that transformative technologies can ultimately create new jobs",
          "To suggest that today's workers should accept displacement as an inevitable feature of economic progress"
        ],
        ans: 2
      },
      {
        q: "What does the passage's discussion of policy proposals most likely suggest?",
        opts: [
          "Governments around the world have already agreed on a coordinated approach to AI-related job displacement",
          "Retraining programs alone are widely considered sufficient to manage the full scale of the transition",
          "The potential scale of disruption has prompted serious consideration of wide-ranging societal responses",
          "Universal basic income is the most broadly accepted solution among economists studying automation"
        ],
        ans: 2
      },
      {
        q: "What is the main argument of this passage?",
        opts: [
          "The printing press was significant primarily because it made books more affordable for ordinary people",
          "Gutenberg's invention transformed Europe mainly through its effect on the institutional Church",
          "The printing press illustrates how a single technology can fundamentally transform society by democratizing access to information",
          "The printing press was the direct and sole cause of both the Reformation and the Scientific Revolution"
        ],
        ans: 2
      },
      {
        q: "The word 'prohibitively' in the first paragraph most nearly means:",
        opts: [
          "Excessively, to a degree that prevents most people from obtaining something",
          "Widely, such that a product becomes available to many different types of buyers",
          "Gradually, in a way that takes many generations to become fully apparent",
          "Selectively, in a way that restricts access to a specific and narrow group"
        ],
        ans: 0
      },
      {
        q: "What can be inferred about literacy before the invention of the printing press?",
        opts: [
          "Literacy was broadly valued but restricted by religious authorities who viewed it as dangerous",
          "Literacy was rare and concentrated among those who held social, religious, or political power",
          "Literacy rates were already growing steadily before the printing press significantly accelerated the trend",
          "Literacy was primarily a practical tool used by merchants rather than a marker of social status"
        ],
        ans: 1
      },
      {
        q: "Why does the author specifically mention Luther's Ninety-Five Theses?",
        opts: [
          "To argue that the Protestant Reformation was entirely caused by the invention of the printing press",
          "To give an example of a religious document that would not have survived without printed copies",
          "To illustrate how printing technology could amplify the reach of ideas in ways that produced major historical consequences",
          "To compare the speed of sixteenth-century information spread with communication speeds in the modern world"
        ],
        ans: 2
      },
      {
        q: "What does the final sentence most strongly suggest about transformative information technologies?",
        opts: [
          "Every technology that enables rapid information sharing eventually becomes obsolete and is superseded",
          "The internet is a more historically significant information technology than Gutenberg's printing press",
          "Societies that adopt technologies enabling fast information spread should expect significant and lasting transformation",
          "The printing press had a deeper and more lasting impact than any subsequent information technology in history"
        ],
        ans: 2
      }
    ]
  },

  w1: [
    {
      ctx: "What is one reason you enjoy working from home?",
      words: ["commute", "from", "saves", "Working", "home", "time"],
      ans: "Working from home saves commute time."
    },
    {
      ctx: "How do you deal with a heavy workload?",
      words: ["big", "break", "into", "tasks", "I", "steps", "smaller"],
      ans: "I break big tasks into smaller steps."
    },
    {
      ctx: "What advice would you give about time management?",
      words: ["daily", "try", "follow", "a", "schedule", "to"],
      ans: "Try to follow a daily schedule."
    },
    {
      ctx: "How do you feel about learning new skills?",
      words: ["new", "feel", "excited", "skills", "about", "I", "learning"],
      ans: "I feel excited about learning new skills."
    },
    {
      ctx: "What is one characteristic of a successful company?",
      words: ["company", "to", "A", "its", "listens", "successful", "customers"],
      ans: "A successful company listens to its customers."
    },
    {
      ctx: "What would you recommend to someone moving to a new country?",
      words: ["embrace", "the", "local", "to", "culture", "try"],
      ans: "Try to embrace the local culture."
    },
    {
      ctx: "How do you stay motivated during a long project?",
      words: ["myself", "small", "for", "set", "I", "goals", "weekly"],
      ans: "I set small weekly goals for myself."
    },
    {
      ctx: "What is one downside of using social media too much?",
      words: ["much", "It", "your", "wastes", "time", "too", "of"],
      ans: "It wastes too much of your time."
    },
    {
      ctx: "How important is sleep for daily performance?",
      words: ["your", "of", "sleep", "affects", "concentration", "lack"],
      ans: "Lack of sleep affects your concentration."
    },
    {
      ctx: "What do you think about the rise of AI tools?",
      words: ["cannot", "AI", "creativity", "replace", "human", "tools"],
      ans: "AI tools cannot replace human creativity."
    }
  ],

  w2: {
    situation: "You work as a junior designer at a creative agency. Your team recently completed a major branding project for a client, and you played a significant role in developing the visual concepts. However, in the final project summary email sent to the client and your manager, your contribution was not mentioned — only your senior colleague's work was highlighted. You feel your work deserved acknowledgment, and you want to raise this professionally.",
    tasks: [
      "Briefly describe your specific contribution to the branding project that was not mentioned in the summary.",
      "Explain how the omission made you feel and why recognition matters to you professionally.",
      "Politely request that your contribution be acknowledged in any future communications or documentation related to the project."
    ],
    toLine: "manager@creativeagency.com",
    subLine: "Regarding Contribution Credit — Recent Branding Project",
    range: [80, 120],
    rubric: "A junior employee writing a professional email to their manager to raise the issue of unacknowledged work, describing their contribution, expressing how the omission felt, and requesting appropriate recognition."
  },

  w3: {
    course: "Media and Communication Studies",
    prof: {
      name: "Prof. Castellano",
      msg: "This week we're debating how social media algorithms shape the information people encounter online. Some argue that algorithm-driven feeds create 'echo chambers' — exposing users only to content that reinforces existing views — and are therefore harmful to democratic discourse. Others believe individuals have the ability and responsibility to seek out diverse perspectives, and that algorithms simply serve existing preferences. Where do you stand on this issue, and why?"
    },
    sa: {
      name: "Yuki",
      txt: "I think echo chambers are a serious and underappreciated danger. Most people don't actively seek out views that challenge their own — they rely on what the algorithm delivers. When platforms are designed to maximize engagement, they tend to amplify outrage and reinforce existing beliefs. This isn't a personal failure; it's a structural one, and it requires structural solutions like algorithmic transparency and meaningful platform regulation."
    },
    sb: {
      name: "Omar",
      txt: "I'd push back on blaming the algorithm. People have always sought out information that confirms their worldview — this predates social media entirely. Pointing to algorithms lets individuals off the hook for their own media literacy. The real solution is education, not regulation. Teach people how recommendation systems actually work and they'll make better, more intentional choices."
    },
    inst: "Share your own position on this debate. Support your argument with at least one specific reason or real-world example. Your response should be between 100 and 150 words.",
    range: [100, 150],
    rubric: "Student contributing to a discussion on whether social media algorithms bear primary responsibility for creating harmful echo chambers, or whether individual media literacy and responsibility is the more important factor."
  }
};
