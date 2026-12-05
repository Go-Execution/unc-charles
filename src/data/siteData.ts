export interface BookEdition {
  id: string;
  label: string;
  price: string;
  detail: string;
}

export interface UpcomingBook {
  volume: string;
  status: string;
  title: string;
  summary: string;
  eta: string;
}

export interface MerchProduct {
  id: string;
  category: "cups" | "hats" | "shirts";
  categoryLabel: string;
  badge: string;
  title: string;
  price: number;
  description: string;
  image: string;
  imageAlt: string;
  variants: string[];
  featuredSpan?: boolean;
}

export interface BlogDispatch {
  id: string;
  issue: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  pairedProductId: string;
  pairedLabel: string;
  paragraphs: string[];
  takeawayRule: string;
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

export const UPCOMING_BOOKS: UpcomingBook[] = [
  {
    volume: "VOLUME II",
    status: "IN MANUSCRIPT",
    title: "Staying Steady When Plans Change",
    summary:
      "A practical follow-up on second acts, keeping your word to yourself, and navigating curveballs without losing your footing.",
    eta: "Upcoming Amazon Release",
  },
  {
    volume: "VOLUME III",
    status: "IN OUTLINE",
    title: "The Kitchen-Table Field Guide",
    summary:
      "Short daily frameworks, people skills, and honest checklists designed to pair directly with Charles Geer's upcoming courses.",
    eta: "Series Companion Title",
  },
];

export const MERCH_PRODUCTS: MerchProduct[] = [
  {
    id: "mug-porch",
    category: "cups",
    categoryLabel: "Cups & Mugs",
    badge: "Reader Bestseller",
    title: "The Morning Porch Ceramic Mug",
    price: 22,
    description:
      "Heavyweight 14 oz glazed ceramic mug built to hold heat through two chapters of morning reading.",
    image: "/images/merch-mug.jpg",
    imageAlt: "Freshly brewed morning coffee in a heavyweight white ceramic mug on a warm oak table",
    variants: ["Warm Ivory Glaze • 14 oz", "Speckled Stone • 14 oz"],
    featuredSpan: true,
  },
  {
    id: "hat-dad-cap",
    category: "hats",
    categoryLabel: "Hats & Caps",
    badge: "Washed Twill",
    title: "Broken-In Washed Cotton Dad Cap",
    price: 28,
    description:
      "Unstructured garment-washed charcoal cotton twill cap with low-profile crown and antique brass strap.",
    image: "/images/merch-hat-alt.jpg",
    imageAlt: "Washed charcoal cotton twill baseball dad cap with curved brim",
    variants: ["Washed Charcoal • One Size", "Forest Slate • One Size"],
  },
  {
    id: "tee-signature",
    category: "shirts",
    categoryLabel: "T-Shirts",
    badge: "6.5 oz Ring-Spun",
    title: "Signature Everyday Cotton Tee",
    price: 32,
    description:
      "Combed heavyweight cotton tee tailored for a relaxed drape that softens wash after wash without losing its collar.",
    image: "/images/merch-tshirt.jpg",
    imageAlt: "Clean white cotton t-shirt styled flat beside an open hardcover book",
    variants: [
      "Natural White • Size L",
      "Natural White • Size M",
      "Natural White • Size XL",
      "Natural White • Size 2XL",
      "Natural White • Size S",
    ],
  },
  {
    id: "cup-fireside",
    category: "cups",
    categoryLabel: "Cups & Mugs",
    badge: "Small-Batch Glaze",
    title: "The Study Matte Stoneware Cup",
    price: 26,
    description:
      "Matte espresso-charcoal stoneware cup with a squared architectural handle and unglazed raw clay base.",
    image: "/images/merch-cup.jpg",
    imageAlt: "Matte black ceramic coffee cup resting on a dark walnut reading desk",
    variants: ["Matte Charcoal • 12 oz", "Deep Pine • 12 oz"],
  },
  {
    id: "hat-trucker",
    category: "hats",
    categoryLabel: "Hats & Caps",
    badge: "Weekend Cap",
    title: "Crisp Fairway Mesh-Back Cap",
    price: 30,
    description:
      "Structured breathable crown with curved sun visor built for Saturday errands, golf rounds, and backyard barbecues.",
    image: "/images/merch-hat.jpg",
    imageAlt: "Clean structured white breathable mesh-back baseball cap",
    variants: ["Chalk White • Snapback", "Sand & Stone • Snapback"],
  },
  {
    id: "tee-hangtag",
    category: "shirts",
    categoryLabel: "T-Shirts",
    badge: "Reader Edition",
    title: "Porch Club Relaxed Pocket Tee",
    price: 34,
    description:
      "Breathable everyday jersey tee designed for layering under a flannel or wearing solo through warm Nevada afternoons.",
    image: "/images/merch-tee-alt.jpg",
    imageAlt: "Crisp white cotton t-shirt hanging on a minimalist rack",
    variants: [
      "Crisp White • Size L",
      "Crisp White • Size M",
      "Crisp White • Size XL",
      "Crisp White • Size 2XL",
      "Crisp White • Size S",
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
    issue: "DISPATCH 01",
    category: "Decision Making",
    readTime: "4 min read",
    title: "The Two-Cup Rule: Why Big Choices Never Belong in a Hurry",
    excerpt:
      "Most expensive mistakes happen when pride and false urgency team up before breakfast. Here is the twenty-minute pause that protects your peace, wallet, and relationships.",
    pairedProductId: "mug-porch",
    pairedLabel: "Pairs with The Morning Porch Mug ($22)",
    paragraphs: [
      "Urgency makes a decent servant and a terrible boss. Anytime someone tells you a deal disappears in ten minutes—or whenever frustration tells you to fire off a text right this second—that is your signal to pour a second cup and sit back down.",
      "Over the years I have watched smart, capable people talk themselves into avoidable headaches simply because they confused speed with strength. Real steadiness asks one quiet question first: Will I still be proud of how I handled this next Tuesday morning?",
      "Try the Two-Cup Rule this week. First cup is for getting every worry or impulse out of your head onto paper. Second cup is for crossing out everything driven by ego and circling the one calm step that actually fixes the problem.",
    ],
    takeawayRule:
      "First cup clears the noise; second cup chooses the next right inch.",
  },
  {
    id: "second-acts",
    issue: "DISPATCH 02",
    category: "Momentum & Craft",
    readTime: "5 min read",
    title: "Starting Your Next Chapter Without Throwing Out the Old Ones",
    excerpt:
      "Whether you are twenty-five finding your lane or past fifty publishing books and building something new, lived mileage is your sharpest unfair advantage.",
    pairedProductId: "hat-dad-cap",
    pairedLabel: "Pairs with Washed Cotton Dad Cap ($28)",
    paragraphs: [
      "People talk about starting something new as if you have to erase every mile you already walked. That is backwards. Your detours, repairs, and hard lessons are the exact reason younger folks lean in when you speak.",
      "You do not need every piece of the puzzle finished on day one. You publish Book One while outlining Book Two. You help ten readers well before worrying about ten thousand. Consistency beats theatrics every day of the week.",
    ],
    takeawayRule:
      "Keep your promises small, daily, and non-negotiable.",
  },
  {
    id: "ask-uncle-charles",
    issue: "DISPATCH 03",
    category: "Reader Mailbag",
    readTime: "3 min read",
    title: "Ask Uncle Charles: Helping Someone Who Refuses Advice",
    excerpt:
      "Unsolicited lectures close ears before you finish your first sentence. Here is how to remain the person people actually call when plans go sideways.",
    pairedProductId: "tee-signature",
    pairedLabel: "Pairs with Signature Cotton Tee ($32)",
    paragraphs: [
      "Nobody ever turned their life around because someone won an argument against them across the dinner table. When someone you care about is headed toward a pothole and refuses to listen, trade speeches for one honest question.",
      "Ask them: Do you want a hand mapping options right now, or do you just want someone in your corner while you vent? Leaving the porch light on without shoving people through the door is why they eventually call back and ask what you would do.",
    ],
    takeawayRule:
      "Leave the porch light on; good counsel waits to be invited.",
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
