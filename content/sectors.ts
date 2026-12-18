/**
 * The industries DreamSVin has grown, built from CASES and CLIENTS (content/cases.ts).
 * Honesty rule (same as cases.ts): every proof line is a figure or fact already stated in the client docs.
 * No invented numbers; a sector without a stated figure shows what was done instead.
 */
export type SectorKey = "education" | "realestate" | "wellness" | "creators" | "finance" | "tech" | "b2b" | "events" | "consumer";

export type Sector = {
  key: SectorKey;
  name: string;
  line: string;
  clients: string[];
  proof: { v: string; k: string; who: string };
};

export const SECTORS: Sector[] = [
  {
    key: "education",
    name: "Education",
    line: "Institutions with a century behind them, and the founders and students ahead.",
    clients: ["SNJB", "Entrelogy Business School", "Chandani Academy"],
    proof: { v: "17", k: "institutions brought into one brand system", who: "SNJB" },
  },
  {
    key: "realestate",
    name: "Real estate",
    line: "Heritage developers, positioned for the buyers who matter most.",
    clients: ["Nagarsheth Group"],
    proof: { v: "3", k: "founder IPs launched in one season", who: "Nagarsheth Group" },
  },
  {
    key: "wellness",
    name: "Health & wellness",
    line: "Coaches and studios whose expertise is now something people can buy.",
    clients: ["Ekoham", "StrongHer After 40", "Yogsadhak", "Priya Jain"],
    proof: { v: "90-min", k: "signature programme built from a founder's method", who: "Ekoham" },
  },
  {
    key: "creators",
    name: "Creators & experts",
    line: "We don't just post for creators. We're the growth partner behind the page: the clarity, the system and the business.",
    clients: ["CA Priyanshi Yadav", "Karishma Rathod", "Meher On Money", "Will Power Star"],
    proof: { v: "5K → 23K", k: "followers for a CA who started out unsure what to post, with a complete system behind her", who: "CA Priyanshi Yadav" },
  },
  {
    key: "finance",
    name: "Finance",
    line: "Firms and finance voices, given a presence as strong as their advice.",
    clients: ["Resurgence Capital", "CA Priyanshi Yadav", "Meher On Money"],
    proof: { v: "Rescued", k: "a capital firm's lost domain, now home to a website built from scratch in code", who: "Resurgence Capital" },
  },
  {
    key: "tech",
    name: "Tech & AI",
    line: "Products made clear enough to sell.",
    clients: ["ContIQ", "Kodly", "Mengo"],
    proof: { v: "3", k: "deep audits before a single post", who: "ContIQ" },
  },
  {
    key: "b2b",
    name: "Industrial & B2B",
    line: "Operators with deep expertise and no system around it. Until now.",
    clients: ["Bandma", "Audex"],
    proof: { v: "8", k: "business functions systemised in 30 days", who: "Bandma" },
  },
  {
    key: "events",
    name: "Sport, events & community",
    line: "Events and communities built to run again, and to run bigger.",
    clients: ["Oceanman Goa", "Pickle Palooza 2.0", "Mumbai 10K Challenge", "Redefined", "Entrelogy Business School", "Will Power Star"],
    proof: { v: "20+", k: "brands pitched with tailored proposals", who: "Pickle Palooza 2.0" },
  },
  {
    key: "consumer",
    name: "Consumer brands",
    line: "Brands people buy, given a story and a system behind it.",
    clients: ["Spectratix Pharma", "Eureka Forbes", "Prustlr", "Supremm Bhagar"],
    proof: { v: "4", k: "growth engines built for one pharma business", who: "Spectratix Pharma" },
  },
];

/** Case-study sector (cases.ts) → the motif it wears. */
export const SECTOR_OF: Record<string, SectorKey> = {
  Education: "education",
  "Real estate": "realestate",
  SaaS: "tech",
  "Professional services": "finance",
  "Financial services": "finance",
  "Health and fitness": "wellness",
  Wellness: "wellness",
  Manufacturing: "b2b",
  Logistics: "b2b",
  "Tech & AI": "tech",
};
