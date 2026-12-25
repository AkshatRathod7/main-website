/**
 * The five service pages. Names, headlines and opening lines are from the Website Copy doc
 * ("a proposal. Isha's brief confirms five pages but not their names"). Each page follows the doc's template:
 * headline, who it's for, what you get, how it runs in 90 days, one related case, CTA.
 * "What you get" draws only on the stage lists and the capabilities list in the same doc.
 */
import type { StageKey } from "./site";

export type Service = {
  slug: string;
  name: string;
  headline: string;
  opening: string;
  stage: StageKey;
  icon: "grid" | "eye" | "play" | "chat" | "connect";
  forWho: string[];
  get: string[];
  sprint: [string, string, string, string]; // what each 90-day phase looks like for this service
  related: string; // case slug
  /** Shown on the page and in its FAQPage schema. Client facts must already be in content/cases.ts. */
  faq: { q: string; a: string }[];
  /** Search title (the layout adds " - DreamSVin"; keep ≤ 48 characters) and description (≤ 155). */
  seoTitle: string;
  seoDescription: string;
};

export const SERVICES: Service[] = [
  {
    slug: "business-strategy-and-positioning",
    name: "Business Strategy and Positioning",
    headline: "Know exactly who you serve and why they choose you.",
    opening: "We turn a blurry offer into a clear position your market can repeat.",
    stage: "foundation",
    icon: "grid",
    forWho: ["Founders starting out or rebuilding", "Established businesses whose growth has levelled off", "Leadership teams entering a new market"],
    get: ["Business audit and gap analysis", "Business model design", "Market research", "Positioning and messaging", "Offers and pricing", "Go-to-market plan"],
    sprint: [
      "Audit the business, the market and the competition. Name the leaks.",
      "Agree your position, your offers and your pricing. Owners and dates on everything.",
      "Put the new position to work: sales conversations, pitch, website and launch.",
      "Review what the market repeated back, tighten, and plan the next stage.",
    ],
    related: "contiq",
    faq: [
      { q: "What does positioning work change in practice?", a: "What you say in a sales conversation, what your website leads with, what you charge and who you turn away. If the position is clear, your team and your customers can repeat it." },
      { q: "Is this useful for an established business?", a: "Yes. Growth often levels off because the market, the offer or the pricing moved and the business did not. The audit in the first 15 days shows which." },
      { q: "Do you stop at the strategy?", a: "No. We make the plan and help you carry it out. In days 31 to 60 the new position goes to work in your pitch, your website and your launch." },
    ],
    seoTitle: "Business Strategy and Positioning for Founders",
    seoDescription: "Clear positioning, offers and pricing for founder-led businesses in India, delivered as a 90-day Growth Sprint: diagnose, plan, execute, optimise.",
  },
  {
    slug: "brand-identity-and-websites",
    name: "Brand Identity and Websites",
    headline: "A brand that looks as serious as your work.",
    opening: "Identity, messaging and a website built to earn trust in the first ten seconds.",
    stage: "foundation",
    icon: "eye",
    forWho: ["Institutions whose brand lags behind their standing", "Firms that need to look as credible as they are", "New ventures that need an identity from day one"],
    get: ["Brand identity: logo, colour and typography", "Messaging and tone of voice", "Website design and development", "Brand guidelines your team can use", "Launch and rollout materials"],
    sprint: [
      "Audit how the brand reads today, to the people who matter.",
      "Agree the direction: identity, message and the site map.",
      "Design and build the identity and the website with your team.",
      "Launch, roll out across touchpoints, and review what's working.",
    ],
    related: "snjb",
    faq: [
      { q: "Can you do only the website, or only the identity?", a: "Yes, if the diagnosis says that is the gap. We start with an audit of how the brand reads today, then agree what needs to change." },
      { q: "Do you work with colleges and institutions?", a: "Yes. We built one brand system for the 17 institutions of SNJB, a Maharashtra group founded in 1928: logo system, palette, typography and brand book." },
      { q: "Will our team be able to use the brand without you?", a: "That is what the guidelines are for. You get rules for the logo, colour, typography and tone of voice that your team can apply on its own." },
    ],
    seoTitle: "Brand Identity and Website Design, India",
    seoDescription: "Brand identity, messaging and websites for colleges, institutions and founder-led firms in India. Built in a 90-day sprint, from audit to launch.",
  },
  {
    slug: "content-and-personal-branding",
    name: "Content and Personal Branding",
    headline: "Be the name people think of first.",
    opening: "A content system built around your expertise, your voice and your goals.",
    stage: "growth",
    icon: "play",
    forWho: ["Founders and leaders whose story is not yet an asset", "Experts and creators who need a consistent presence", "Brands that post a lot and are remembered little"],
    get: ["Content strategy and production", "Personal branding and positioning", "Scripts, hooks and editing", "A posting system your week can sustain", "Growth reviews against agreed numbers"],
    sprint: [
      "Audit your presence and find the story only you can tell.",
      "Set the content system: pillars, formats, calendar and owners.",
      "Produce and publish, every week, with your voice intact.",
      "Review what moved, double down, and plan the next quarter.",
    ],
    related: "nagarsheth-group",
    faq: [
      { q: "Do I have to be on camera?", a: "Some of the time, yes. A founder brand needs the founder. We plan formats around your week so it does not take over your calendar." },
      { q: "Is this a social media package?", a: "No. DreamSVin is a growth partner, not a social media agency. The work starts with your position and your story, and every post has a purpose in the plan." },
      { q: "How do you decide what to talk about?", a: "We look for the story only you can tell: your expertise, your proof and the questions your customers ask. That sets the pillars, the formats and the calendar." },
    ],
    seoTitle: "Founder Content and Personal Branding",
    seoDescription: "A content system built around a founder's expertise and voice: strategy, production and a posting rhythm your week can sustain, run as a 90-day sprint.",
  },
  {
    slug: "community-and-collaborations",
    name: "Community and Collaborations",
    headline: "Grow through people who already trust you.",
    opening: "Events, partnerships and creator collaborations that bring the right audience to you.",
    stage: "growth",
    icon: "chat",
    forWho: ["Brands with loyal customers and no community around them", "Businesses that grow through trust and referral", "Institutions that want to be seen in the real world"],
    get: ["Community building", "Events and activations", "Creator and brand collaborations", "Partnerships with institutions", "Offline and online, joined up"],
    sprint: [
      "Map who already trusts you, and who they trust.",
      "Plan the community, the events and the partners worth having.",
      "Host, collaborate and show up, with content from every moment.",
      "Review reach and response, and plan the next season.",
    ],
    related: "ekoham",
    faq: [
      { q: "Do we need an existing audience to start?", a: "No. We begin by mapping who already trusts you, which is usually your customers, partners and referrers. The community starts there." },
      { q: "What kinds of collaborations do you set up?", a: "Creators, brands and institutions whose audience overlaps with yours. We look for partners who can put you in front of the right people." },
      { q: "How does this fit with content?", a: "Community and collaborations are two of the three parts of our 3C growth model. Content is the third, and events and partnerships give you real moments to share." },
    ],
    seoTitle: "Community Building and Brand Collaborations",
    seoDescription: "Events, partnerships and creator collaborations that bring the right audience to your business. Part of the CCC growth engine, run in 90-day sprints.",
  },
  {
    slug: "growth-systems-and-scale",
    name: "Growth Systems and Scale",
    headline: "Growth that doesn't depend on you doing everything.",
    opening: "Funnels, automation and playbooks that keep working as you add customers.",
    stage: "scale",
    icon: "connect",
    forWho: ["Businesses ready to grow beyond the founder", "Teams moving into a new city or market", "Owners who want growth without more chaos"],
    get: ["Lead generation and sales funnels", "Automation", "SOPs and systems", "New revenue channels", "Strategic alliances and market expansion"],
    sprint: [
      "Trace how leads, sales and delivery actually move. Find where they stall.",
      "Design the funnels, systems and playbooks, with an owner for each.",
      "Build and run them alongside your team until they hold.",
      "Review the numbers, tighten the system, and plan the next market.",
    ],
    related: "strongher-after-40",
    faq: [
      { q: "When is a business ready for this?", a: "When the offer already works and people buy it, but growth still depends on the founder. If the offer or pricing is unclear, we start at Foundation instead." },
      { q: "Do we have to change the tools we use?", a: "Not by default. We first trace how leads, sales and delivery move today, then decide what to keep, fix or automate." },
      { q: "Who runs the system after 90 days?", a: "Your team. Every funnel, system and playbook has an owner, and we run them alongside your people until they hold." },
    ],
    seoTitle: "Growth Systems, Funnels and Automation",
    seoDescription: "Funnels, automation and SOPs so growth stops depending on the founder doing everything. Built and run with your team in a 90-day Growth Sprint.",
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** Case studies that aren't the `related` pick of a service, and the service they show. */
const MORE_CASES: Record<string, string> = {
  "priyanshi-yadav": "content-and-personal-branding",
  "resurgence-capital": "brand-identity-and-websites",
  bandma: "growth-systems-and-scale",
  audex: "growth-systems-and-scale",
  kodly: "content-and-personal-branding",
};
export const serviceForCase = (caseSlug: string) => SERVICES.find((s) => s.related === caseSlug || s.slug === MORE_CASES[caseSlug]);
