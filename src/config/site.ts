/**
 * Everything James may need to change lives in this file.
 *
 * Anything marked `confirmed: false` or `null` is waiting on James.
 * The README has the full launch checklist.
 */

export type ImageAsset = {
  /** Path inside /public, for example "/photos/james-portrait.webp" */
  src: string;
  /** Describe the photo for people who cannot see it */
  alt: string;
  width: number;
  height: number;
};

export type ClientTransformation = {
  id: string;
  /** Real first name with consent, or an anonymised label such as "Client A" */
  name: string;
  before: ImageAsset;
  after: ImageAsset;
  /** For example "16 weeks" */
  duration: string;
  /** Only figures James has verified with the client */
  metrics: { label: string; value: string }[];
  /** The client's own approved words */
  testimonial?: string;
};

export const site = {
  /** Set NEXT_PUBLIC_SITE_URL to the live domain. Used for SEO and sharing. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "James Finn",
  wordmarkSub: "PT & Online Coach",
  role: "Personal Trainer & Online Fitness Coach",
  city: "Hull",
  country: "United Kingdom",
} as const;

export const contact = {
  instagram: {
    handle: "@jamesfinnpt",
    url: "https://www.instagram.com/jamesfinnpt/",
  },
  whatsapp: {
    /**
     * Taken from an older promotional graphic.
     * Set `confirmed` to true once James has checked the number. Until then
     * the site shows an "awaiting confirmation" note beside it.
     */
    display: "07719 464275",
    /** International format, digits only, no leading + or 0 */
    international: "447719464275",
    confirmed: false,
  },
  /**
   * Optional. If set, the form POSTs JSON to this address (Formspree, a
   * serverless function and so on). If empty, the form opens WhatsApp with the
   * enquiry already written.
   */
  enquiryEndpoint: process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "",
};

export const gym = {
  name: "PureGym Hull Clough Road",
  /** As listed on the PureGym site, December 2026 */
  address: "Unit 4B, Clough Road Retail Park, Hull, HU6 7PT",
  profileUrl:
    "https://www.puregym.com/gyms/hull-clough-road/personal-trainers/james-finn/",
};

/** Leave a photo as null and a clearly labelled frame is shown in its place. */
export const photos: {
  hero: { wide: ImageAsset; tall: ImageAsset } | null;
  portrait: ImageAsset | null;
} = {
  /**
   * Fills the whole first screen. James's own portrait from his PureGym
   * profile, with only the plain wall behind him extended. `wide` needs clear
   * space on the left for the headline, `tall` is for phones held upright.
   */
  hero: {
    wide: {
      src: "/photos/james/hero-wide.webp",
      alt: "James Finn smiling, in a teal PureGym top",
      width: 2934,
      height: 1630,
    },
    tall: {
      src: "/photos/james/hero-tall.webp",
      alt: "James Finn smiling, in a teal PureGym top",
      width: 1060,
      height: 1630,
    },
  },
  portrait: {
    src: "/photos/james/portrait.webp",
    alt: "Portrait of James Finn",
    width: 1040,
    height: 1300,
  },
};

/**
 * Approved client transformations only. While this list is empty, the section
 * shows the demo gallery below and makes no claims about results.
 */
export const transformations: ClientTransformation[] = [];

export type DemoCard = {
  id: string;
  title: string;
  text: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  beforeLabel: string;
  afterLabel: string;
  /** Photographer, shown under the photo. Links are in CREDITS.md */
  credit: string;
};

/**
 * DEMO ONLY. Free stock photos of people who are not James or his clients.
 * Each card is labelled as a demo. Delete the entries before launch: the
 * section then shows plain equipment pictures until `transformations` is
 * filled in. Never add names, figures or results to these.
 */
export const demoGallery: DemoCard[] = [
  {
    id: "plan",
    title: "Start with a plan",
    text: "Your goal, your week and your starting point come first. Then the work has somewhere to go.",
    before: {
      src: "/photos/gallery/plan.webp",
      alt: "A trainer and a woman sitting in a gym, looking over a training plan",
    },
    after: {
      src: "/photos/gallery/lift.webp",
      alt: "The same woman setting up a deadlift while the trainer watches",
    },
    beforeLabel: "The plan",
    afterLabel: "The lift",
    credit: "Vitaly Gariev",
  },
  {
    id: "coached",
    title: "Know what to do next",
    text: "Clear instruction before the set. Close attention while you do it.",
    before: {
      src: "/photos/gallery/advice.webp",
      alt: "A trainer explaining an exercise to a woman in a busy gym",
    },
    after: {
      src: "/photos/gallery/work.webp",
      alt: "A trainer kneeling beside a woman as she uses a leg press",
    },
    beforeLabel: "The advice",
    afterLabel: "The work",
    credit: "Sergio Kian",
  },
  {
    id: "consistency",
    title: "Turn up again",
    text: "One session changes very little. A long row of ordinary ones changes a lot.",
    before: {
      src: "/photos/gallery/rep-hard.webp",
      alt: "A man in a woolly hat grimacing through a dip on outdoor bars",
    },
    after: {
      src: "/photos/gallery/rep-next.webp",
      alt: "The same man smiling on the next dip",
    },
    beforeLabel: "Hard rep",
    afterLabel: "Next rep",
    credit: "Vitaly Gariev",
  },
  {
    id: "load",
    title: "Add a little, often",
    text: "Nobody starts with a full bar. Small, planned increases are what fill it.",
    before: {
      src: "/photos/gallery/squat-down.webp",
      alt: "A woman at the bottom of a barbell squat, seen from behind",
    },
    after: {
      src: "/photos/gallery/squat-up.webp",
      alt: "A woman standing tall with a barbell across her back",
    },
    beforeLabel: "Down",
    afterLabel: "Up",
    credit: "Sven Mieke",
  },
];

export const PRICE_UNKNOWN = "Enquire for current pricing";

export const programmes = {
  online: {
    title: "Online coaching",
    description:
      "Personalised coaching that keeps you progressing wherever you train.",
    features: [
      "Personalised training plans",
      "Nutrition guidance",
      "Weekly accountability check-ins",
      "Daily habit tracking",
      "WhatsApp support",
      "Structured strength and physique development",
    ],
    /** Set to a confirmed price such as "£120 per month", or leave null */
    price: null as string | null,
    cta: "Enquire about online coaching",
  },
  inPerson: {
    title: "In-person personal training",
    description:
      "Hands-on coaching designed to improve your technique, confidence and performance.",
    features: [
      "One-to-one gym sessions",
      "Personalised exercise guidance",
      "Strength and conditioning",
      "Muscle development",
      "Training structure",
      "Ongoing coaching support",
    ],
    price: null as string | null,
    cta: "Enquire about personal training",
  },
  shred: {
    title: "The 6 week shred",
    /**
     * "past"  the New Year promotion has ended (default until James confirms)
     * "live"  James is running it now, and `price` below is current
     */
    status: "past" as "past" | "live",
    duration: "6 weeks",
    price: "£150",
    priceNote: "total",
    /** Show the old price, clearly marked as old, while status is "past" */
    showPastPrice: true,
    features: [
      "6 × 45-minute one-to-one PT sessions",
      "Personalised training plan",
      "Personalised nutrition plan",
      "Weekly accountability check-ins",
      "24/7 WhatsApp support",
    ],
  },
};

export const consultation = {
  cta: "Book your free consultation",
  /**
   * The PureGym profile lists "First Session Free" and mentions a free
   * consultation and taster session. Check with James that both still stand.
   */
  introSessionConfirmed: false,
};

export const navigation = [
  { label: "Home", id: "home" },
  { label: "Transformations", id: "transformations" },
  { label: "Coaching", id: "coaching" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
] as const;

/** Shared by the quiz and the enquiry form, so answers carry across. */
export const goals = [
  "Build muscle",
  "Lose body fat",
  "Increase strength",
  "Improve overall fitness",
  "Improve athletic performance",
] as const;

export const experienceLevels = [
  "Complete beginner",
  "Less than 1 year",
  "1–3 years",
  "3+ years",
] as const;

export const coachingTypes = [
  "Online coaching",
  "One-to-one personal training",
  "A combination of both",
] as const;

export const trainingDays = ["2 days", "3 days", "4 days", "5+ days"] as const;

export const challenges = [
  "Lack of structure",
  "Nutrition",
  "Consistency",
  "Lack of accountability",
  "Not seeing progress",
] as const;

export type Goal = (typeof goals)[number];
export type Experience = (typeof experienceLevels)[number];
export type CoachingType = (typeof coachingTypes)[number];
export type TrainingDays = (typeof trainingDays)[number];
export type Challenge = (typeof challenges)[number];
