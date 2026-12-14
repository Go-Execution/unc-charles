export interface BookEdition {
  id: string;
  label: string;
  price: string;
  detail: string;
}

export interface BookChapterItem {
  number: string;
  title: string;
  summary: string;
  keyQuestion: string;
}

export interface UpcomingBook {
  volume: string;
  status: string;
  title: string;
  summary: string;
  eta: string;
  focusPoints: string[];
}

export interface BlogDispatch {
  id: string;
  slug: string;
  issue: string;
  dateLabel: string;
  category: "Decision Making" | "Momentum & Craft" | "Reader Mailbag" | "Everyday Habits";
  readTime: string;
  title: string;
  excerpt: string;
  pairedLabel: string;
  coverImage: string;
  coverAlt: string;
  paragraphs: string[];
  takeawayRule: string;
}

export interface CourseModule {
  number: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLIENT_INFO = {
  brandName: "Uncle Charles Can Help",
  authorName: "Charles Geer",
  email: "duffergp@outlook.com",
  phoneDisplay: "(702) 824-4811",
  phoneHref: "tel:7028244811",
  locationLabel: "Las Vegas, NV & Nationwide",
  amazonUrl: "https://www.amazon.com",
} as const;

export const BOOK_EDITIONS: BookEdition[] = [
  {
    id: "paperback",
    label: "Amazon Paperback",
    price: "$16.95",
    detail: "Trade paperback • Ships Prime",
  },
  {
    id: "hardcover",
    label: "Collector Hardcover",
    price: "$24.95",
    detail: "Clothbound • Stamped spine",
  },
  {
    id: "kindle",
    label: "Kindle Digital",
    price: "$9.99",
    detail: "Instant delivery to any device",
  },
];

export const BOOK_ONE_CHAPTERS: BookChapterItem[] = [
  {
    number: "CHAPTER 01",
    title: "Pull Up a Chair Before You Swing",
    summary:
      "Why most bad calls come from trying to untangle three separate problems while standing up in noise—and how twenty quiet minutes changes the outcome.",
    keyQuestion: "What is the one decision that actually counts before sundown today?",
  },
  {
    number: "CHAPTER 02",
    title: "The Two-Cup Rule for High-Stakes Choices",
    summary:
      "A kitchen-table protocol for separating ego and false urgency from calm, durable judgment in money, family, and work.",
    keyQuestion: "Will I still be proud of how I handled this next Tuesday morning?",
  },
  {
    number: "CHAPTER 03",
    title: "Fifty-Cent Words That Fix Ten-Dollar Headaches",
    summary:
      "How to speak plainly, set clean boundaries without burning bridges, and ask the question that lowers the temperature in any room.",
    keyQuestion: "Am I trying to win an argument or actually solve the problem?",
  },
  {
    number: "CHAPTER 04",
    title: "Keeping Small Promises When Motivation Wears Off",
    summary:
      "Why momentum is built out of ordinary Tuesday habits rather than New Year speeches—and how to rebuild self-trust one inch at a time.",
    keyQuestion: "What daily promise is small enough that I will keep it on my worst day?",
  },
  {
    number: "CHAPTER 05",
    title: "Second Acts & Using Every Mile You Already Walked",
    summary:
      "Turning past detours, career shifts, and hard lessons into practical wisdom instead of starting over from scratch.",
    keyQuestion: "Which past lesson have I been treating like baggage instead of leverage?",
  },
  {
    number: "CHAPTER 06",
    title: "Leaving the Porch Light On",
    summary:
      "How to be a steady anchor for your family, friends, and community without lecturing or carrying weight that belongs to someone else.",
    keyQuestion: "Did they ask for a blueprint, or do they just need someone steady beside them?",
  },
];

export const UPCOMING_BOOKS: UpcomingBook[] = [
  {
    volume: "VOLUME II",
    status: "IN MANUSCRIPT",
    title: "Staying Steady When Plans Change",
    summary:
      "A practical follow-up on second acts, keeping your word to yourself, and navigating unexpected curveballs without losing your footing.",
    eta: "Upcoming Amazon Release",
    focusPoints: [
      "Rebuilding momentum after an unexpected career or life pivot",
      "Financial & emotional steadiness when timelines shift",
      "End-of-chapter reset checklists for turbulent weeks",
    ],
  },
  {
    volume: "VOLUME III",
    status: "IN OUTLINE",
    title: "The Kitchen-Table Field Guide",
    summary:
      "Short daily frameworks, people skills, and honest checklists designed to pair directly with Charles Geer's upcoming courses.",
    eta: "Series Companion Title",
    focusPoints: [
      "52 one-page weekly reflections & decision scorecards",
      "Plain-English conversation scripts for tough talks",
      "Built as the hands-on companion to Uncle Charles courses",
    ],
  },
];

export const SAMPLE_CHAPTER = {
  kicker: "FREE SAMPLE CHAPTER • BOOK ONE ON AMAZON",
  title: "Chapter One: Pull Up a Chair Before You Swing",
  paragraphs: [
    "Most folks do not get stuck because they lack intelligence or work ethic. They get stuck because they are trying to untangle three separate knots at the exact same time while standing up in the middle of noise. Whenever someone sits down across the table from me with a problem that feels too heavy to carry, the first thing we do is pour a hot cup, set the phone face-down, and name the single decision that actually counts today.",
    "When I set out to write this book—and the volumes following right behind it—I made a simple promise: every chapter would sound like an honest conversation with someone steady in your corner. No ten-dollar academic jargon when fifty-cent plain English gets the job done faster.",
    "Write down what you would tell a younger cousin standing in your exact shoes right now, then read those three lines out loud. Nine times out of ten, you already know the right move. You simply needed twenty quiet minutes to hear yourself think.",
  ],
  takeawayRule:
    "Kitchen-Table Rule No. 01: Never make a permanent decision on a rushed morning mood.",
};

export const BLOG_DISPATCHES: BlogDispatch[] = [
  {
    id: "two-cup-rule",
    slug: "two-cup-rule",
    issue: "DISPATCH 01",
    dateLabel: "Tuesday Porch Letter",
    category: "Decision Making",
    readTime: "4 min read",
    title: "The Two-Cup Rule: Why Big Choices Never Belong in a Hurry",
    excerpt:
      "Most expensive mistakes happen when pride and false urgency team up before breakfast. Here is the twenty-minute pause that protects your peace, wallet, and relationships.",
    pairedLabel: "Featured Theme • Book One on Amazon",
    coverImage: "/images/book-open.jpg",
    coverAlt: "Ceramic morning coffee cup beside an open hardcover book in golden window sunlight",
    paragraphs: [
      "Urgency makes a decent servant and a terrible boss. Anytime someone tells you a deal disappears in ten minutes—or whenever frustration tells you to fire off a text right this second—that is your signal to pour a second cup and sit back down.",
      "Over the years I have watched smart, capable people talk themselves into avoidable headaches simply because they confused speed with strength. Real steadiness asks one quiet question first: Will I still be proud of how I handled this next Tuesday morning?",
      "Try the Two-Cup Rule this week. First cup is for getting every worry or impulse out of your head onto paper. Second cup is for crossing out everything driven by ego and circling the one calm step that actually fixes the problem.",
      "When you slow your breathing and put ink on paper, urgent emergencies shrink back down to their actual size. That twenty-minute buffer has saved more marriages, partnerships, and bank accounts than any clever negotiation trick ever invented.",
    ],
    takeawayRule:
      "First cup clears the noise; second cup chooses the next right inch.",
  },
  {
    id: "second-acts",
    slug: "second-acts",
    issue: "DISPATCH 02",
    dateLabel: "Field Note",
    category: "Momentum & Craft",
    readTime: "5 min read",
    title: "Starting Your Next Chapter Without Throwing Out the Old Ones",
    excerpt:
      "Whether you are twenty-five finding your lane or past fifty publishing books and building something new, lived mileage is your sharpest unfair advantage.",
    pairedLabel: "Preview • Courses & Coaching Track",
    coverImage: "/images/author-desk.jpg",
    coverAlt: "Black and gold fountain pen resting on an open manuscript notebook",
    paragraphs: [
      "People talk about starting something new as if you have to erase every mile you already walked. That is backwards. Your detours, repairs, and hard lessons are the exact reason younger folks lean in when you speak.",
      "You do not need every piece of the puzzle finished on day one. You publish Book One while outlining Book Two. You help ten readers well before worrying about ten thousand. Consistency beats theatrics every day of the week.",
      "Whenever self-doubt shows up and whispers that you are starting late, flip the ledger over. An experienced beginner knows how to read people, knows how to survive a bad Tuesday, and knows the difference between shiny distractions and real work.",
    ],
    takeawayRule:
      "Keep your promises small, daily, and non-negotiable.",
  },
  {
    id: "ask-uncle-charles",
    slug: "ask-uncle-charles",
    issue: "DISPATCH 03",
    dateLabel: "Reader Q&A",
    category: "Reader Mailbag",
    readTime: "3 min read",
    title: "Ask Uncle Charles: Helping Someone Who Refuses Advice",
    excerpt:
      "Unsolicited lectures close ears before you finish your first sentence. Here is how to remain the person people actually call when plans go sideways.",
    pairedLabel: "Reader Q&A • Tuesday Porch Letter",
    coverImage: "/images/merch-mug.jpg",
    coverAlt: "Freshly brewed morning coffee mug on a warm oak kitchen table",
    paragraphs: [
      "Nobody ever turned their life around because someone won an argument against them across the dinner table. When someone you care about is headed toward a pothole and refuses to listen, trade speeches for one honest question.",
      "Ask them: Do you want a hand mapping options right now, or do you just want someone in your corner while you vent? Leaving the porch light on without shoving people through the door is why they eventually call back and ask what you would do.",
      "Respecting adults enough to let them own their choices preserves dignity on both sides of the table. And when they finally are ready for straight talk, yours will be the first number they dial.",
    ],
    takeawayRule:
      "Leave the porch light on; good counsel waits to be invited.",
  },
  {
    id: "sunday-evening-reset",
    slug: "sunday-evening-reset",
    issue: "DISPATCH 04",
    dateLabel: "Practical Habit",
    category: "Everyday Habits",
    readTime: "4 min read",
    title: "The 15-Minute Sunday Reset That Saves Your Entire Week",
    excerpt:
      "Monday mornings feel chaotic when you wake up negotiating with your own calendar. Three lines on an index card on Sunday night fixes ninety percent of the drift.",
    pairedLabel: "Worksheet Preview • Playbook Course",
    coverImage: "/images/book-hero.jpg",
    coverAlt: "Open pages of a hardcover book fanned out in warm studio light",
    paragraphs: [
      "Most stressful weeks are lost on Sunday night—not because people are lazy, but because they walk into Monday morning with seventeen half-promises rattling around in their head and zero priorities written in ink.",
      "Before you turn the lamp off on Sunday, grab one index card and write down three things: the one obligation you must finish by Wednesday noon, the one person you need to call back properly, and the one thing you are saying no to so you have room to breathe.",
      "Tape that card beside your coffee maker. When Monday tries to hijack your attention before 9:00 AM, you do not have to rely on willpower—you just read your own handwriting and get to work.",
    ],
    takeawayRule:
      "Decide on Sunday night so Monday morning only has to execute.",
  },
  {
    id: "cutting-the-noise",
    slug: "cutting-the-noise",
    issue: "DISPATCH 05",
    dateLabel: "Porch Essay",
    category: "Decision Making",
    readTime: "4 min read",
    title: "Why More Information Rarely Fixes an Honest Hesitation",
    excerpt:
      "At a certain point, researching ten more opinions is just procrastination wearing a necktie. Here is how to tell when you have enough facts to move.",
    pairedLabel: "Chapter 04 Companion • Book One",
    coverImage: "/images/library-warm.jpg",
    coverAlt: "Warm wooden library shelves lined with classic hardcover volumes",
    paragraphs: [
      "There is a big difference between doing your homework and hiding behind your homework. Doing your homework takes an afternoon or a week; hiding behind it can eat five good years if you let it.",
      "Once you understand eighty percent of the facts and know the worst-case downside can be survived, gathering twenty more opinions from people who do not have to live with the result only muddies the water.",
      "Take the step you can verify this week, measure what actually happens in the real world, and adjust on the move. Clarity loves motion.",
    ],
    takeawayRule:
      "Homework informs the step; only walking reveals the road.",
  },
];

export const COACHING_TRACKS = [
  {
    code: "TRACK 01 • SELF-PACED COURSES",
    status: "Curriculum In Production",
    title: "The Practical Decision & Habit Playbooks",
    description:
      "Concise, plain-spoken video lessons and printable kitchen-table workbooks expanding on Charles Geer's books—built so you can work through real life decisions at your own pace.",
    highlights: [
      "Bite-sized 12-minute modules with zero filler",
      "Downloadable decision checklists & reflection sheets",
      "Lifetime access + reader Q&A recordings",
    ],
  },
  {
    code: "TRACK 02 • DIRECT MENTORSHIP",
    status: "Limited Founding Seats",
    title: "1-on-1 & Small-Table Coaching with Charles",
    description:
      "Private clarity sessions and small-group accountability circles for readers who want a seasoned, straight-talking sounding board in their corner.",
    highlights: [
      "Private 45-minute strategy & clarity calls",
      "Monthly small-table reader accountability cohort",
      "25% Founding Reader credit for early waitlist members",
    ],
  },
] as const;

export const COURSE_MODULES: CourseModule[] = [
  {
    number: "MODULE 01",
    title: "Naming the One Knot That Counts",
    duration: "3 Lessons • 34 Mins",
    summary:
      "Strip away background noise, separate symptoms from the real decision, and define what a clean win looks like thirty days from now.",
    deliverable: "Includes: Single-Page Clarity Ledger PDF",
  },
  {
    number: "MODULE 02",
    title: "The Two-Cup Decision & Risk Filter",
    duration: "4 Lessons • 46 Mins",
    summary:
      "Walk big career, family, or personal crossroads through Charles's plain-English downside check and Tuesday-morning pride test.",
    deliverable: "Includes: Decision Scorecard & Downside Audit",
  },
  {
    number: "MODULE 03",
    title: "Small Promises & Tuesday Momentum",
    duration: "3 Lessons • 38 Mins",
    summary:
      "Design daily habits small enough to survive tough weeks so your word to yourself becomes rock-solid again.",
    deliverable: "Includes: 4-Week Index-Card Habit Tracker",
  },
  {
    number: "MODULE 04",
    title: "Straight-Talk Conversations & Boundaries",
    duration: "4 Lessons • 42 Mins",
    summary:
      "Practical language for saying no cleanly, navigating hard family or work talks, and staying steady when others panic.",
    deliverable: "Includes: Kitchen-Table Conversation Prompts",
  },
];

export const COACHING_FAQS: FaqItem[] = [
  {
    question: "When do the self-paced courses and 1-on-1 coaching sessions officially open?",
    answer:
      "Charles Geer is currently finalizing the first cohort materials alongside Volume II. Joining the Founding Reader Waitlist locks in priority notification before public enrollment opens plus a 25% Founding Reader credit.",
  },
  {
    question: "How does a 1-on-1 Kitchen-Table Coaching call with Charles work?",
    answer:
      "Before your call, you fill out a short 5-question brief naming what you are navigating. You then meet privately for 45 minutes focused strictly on practical options, trade-offs, and your next concrete step—followed by a written action summary.",
  },
  {
    question: "Do I need to read Book One before joining a course or coaching cohort?",
    answer:
      "Not required, though reading Book One gives you a great head start on Charles's frameworks. Waitlist subscribers automatically receive Chapter One free right away.",
  },
  {
    question: "Can I submit a question for the Porch Blog without booking coaching?",
    answer:
      "Absolutely. Visit the Contact & Mailbag page and choose 'Ask Uncle Charles'—reader questions are regularly answered anonymously in Tuesday blog dispatches.",
  },
];
