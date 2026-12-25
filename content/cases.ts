/**
 * Our Work. Two layers:
 *   1. CASES: the ten case studies (challenge, mandate, what we built, impact, what's next).
 *   2. CLIENTS: everyone else with a write-up, as a compact index: headline, the challenge, what we did.
 *
 * Source (Dec 2026): the DreamSVin Client Testimonial Deck and "Client Stories: What We Did" (Isha, 25 Nov).
 * Every "what we did" step is written as "The <name>. <what happened>." The step name renders in bold
 * (see `step` below). The deck says every number in it comes from our audits, proposals and client records.
 *
 * Honesty rules: nothing invented. Figures on the earlier site that the deck doesn't carry (169K views, 10K in
 * two weeks, 2K → 7K, 0 → 15K, named sponsors and partners, a founder's age) are left out until there is a
 * screenshot, link or record behind them. Where there is no verified result, `impact` says what is in progress.
 * Priyanshi Yadav 5K → 23K followers: confirmed by the founder, 18 Dec 2026.
 * `quote.approved` stays false until the client signs off; unapproved quotes don't render in production.
 */

export type Track = "Build" | "Grow" | "Launch" | "Scale";

export type Quote = { text: string; by: string; approved: boolean };

export type Case = {
  slug: string;
  client: string;
  line: string; // the headline: what we did for them, in one sentence
  before: string; // the challenge in one line, for the client index
  track: Track;
  sector: string;
  focus: string;
  challenge: string; // the challenge, told in full on the case page
  mandate: string;
  built: string[];
  impact: string;
  impactInProgress: boolean;
  next: string;
  quote?: Quote;
  result?: { v: string; k: string };
  featured?: boolean;
  /** Art direction for the card: which brand colour leads. */
  tone: "coral" | "gold" | "charcoal" | "cream";
};

/** "The X-ray. Audited Instagram…" → ["The X-ray", "Audited Instagram…"]. Plain lines come back unsplit. */
export const step = (d: string): [string | null, string] => {
  const m = /^(The [^.]{1,40})\. (.+)$/.exec(d);
  return m ? [m[1], m[2]] : [null, d];
};

export const CASES: Case[] = [
  {
    slug: "snjb",
    client: "SNJB",
    line: "We rebuilt a 98-year-old institution's brand for its next 100 years.",
    before: "17 respected institutions, each with its own identity, ready to be seen as one group.",
    track: "Build",
    sector: "Education",
    focus: "Institutional transformation",
    challenge: "Founded in 1928, SNJB runs 17 institutions, and each had grown its own identity. With its centenary coming in 2028, the next step was one brand that carries its full strength well beyond Nashik, and web pages that make it easy for students to enquire.",
    mandate: "Find what was holding the group back, rebuild the brand as one system, and plan the road to the 2028 centenary.",
    built: [
      "The diagnosis. Benchmarked SNJB on a 25-point institutional growth framework and mapped the path to the top.",
      "The website review. Reviewed 12 institute web pages across 4 platforms and set out what to improve first.",
      "The ground audit. Audited every institute on the ground with principals, HODs and faculty.",
      "The master brand. One brand system for 17 institutions: logo system, palette, typography and brand book.",
      "The centenary. Created the ANEKANT centenary identity, a trademark plan and a roadmap to 2028.",
      "The students. Ran a Student Development Program for the Polytechnic.",
    ],
    impact: "17 institutions now share one brand system. Improving the enquiry path comes first, and the centenary has its own identity, a trademark plan and a roadmap to 2028.",
    impactInProgress: true,
    next: "Rolling the brand out institute by institute, and putting an enquiry path on every page.",
    quote: { text: "A 100-year legacy, reborn for the digital age.", by: "SNJB", approved: false },
    result: { v: "17", k: "institutions, one brand system" },
    featured: true,
    tone: "charcoal",
  },
  {
    slug: "nagarsheth-group",
    client: "Nagarsheth Group",
    line: "We turned a family legacy from the 1800s into a global founder brand.",
    before: "A heritage developer selling to NRI buyers, with a founder whose story deserved a wider audience.",
    track: "Grow",
    sector: "Real estate",
    focus: "Founder-led brand",
    challenge: "Nagarsheth Group builds in Diu and Daman and sells to NRI buyers in Mumbai, London and beyond. Its story goes back to the 1800s. The next step was to put founder Dhaval Upendrakumar at the front of that story, with a steady publishing rhythm and a smooth path from interest to enquiry.",
    mandate: "A 6-month founder-brand partnership: position Dhaval for NRI buyers, and run the Content, Community and Collaborations engine around him.",
    built: [
      "The positioning. Made Dhaval the Diu & Daman expert NRI buyers can trust, built on 4 content pillars.",
      "The rhythm. Ran a 3-day shoot and a daily publishing rhythm from one shared tracker.",
      "The creator play. Landed an experiential podcast with creator Chintan Vasani.",
      "The IPs. Launched 3 founder properties: Ponto de Vista, Beyond Wealth and Decoding Real Estate.",
      "The NRI lead system. Designed a flow where a buyer registers in a minute and gets an instant WhatsApp reply in their own time zone.",
      "The room. Hosted the BNC Real Estate Room in Mumbai.",
    ],
    impact: "3 founder IPs launched in one season, a daily publishing rhythm run from one tracker, and an NRI lead system designed to answer every buyer in their own time zone.",
    impactInProgress: true,
    next: "Growing the three IPs through the season and putting the NRI lead system to work.",
    quote: { text: "They didn't grow my page. They built my ecosystem.", by: "Dhaval Upendrakumar, Nagarsheth Group", approved: false },
    result: { v: "3", k: "founder IPs launched in one season" },
    featured: true,
    tone: "gold",
  },
  {
    slug: "bandma",
    client: "Bandma",
    line: "We built the systems that let a founder step back and the business step up.",
    before: "A business with more opportunity than hours in the day, ready for systems to match its ambition.",
    track: "Scale",
    sector: "Manufacturing",
    focus: "Systems for scale",
    challenge: "Bandma makes packaging machinery in Delhi. The opportunity was bigger than one founder's calendar. To grow into it, the business needed systems that let the whole team move.",
    mandate: "A 90-day transformation with two engines: systems to free the founder, and a sales engine that grows without them.",
    built: [
      "The X-ray. Audited Instagram, LinkedIn and the website before a single rupee changed hands.",
      "The blueprint. Designed a 90-day transformation with two engines: one for systems, one for sales.",
      "The Founder Freedom Sprint. Installed KPIs, weekly dashboards and SOPs across 8 functions in 30 days.",
      "The rulebook. Wrote \"The Bandma Way\", the operating manual the whole company runs on.",
      "The sales seat. Sat inside sales and accounts, right down to IndiaMART lead conversations.",
    ],
    impact: "8 business functions running on KPIs, weekly dashboards and SOPs within 30 days, and an operating manual the whole company works from.",
    impactInProgress: true,
    next: "Building the sales engine on top of the new systems.",
    quote: { text: "They transformed our entire business, not just our marketing.", by: "Bandma", approved: false },
    result: { v: "8", k: "business functions systemised in 30 days" },
    featured: true,
    tone: "coral",
  },
  {
    slug: "audex",
    client: "Audex",
    line: "We built a B2B sales engine from the ground up.",
    before: "Deep logistics expertise, ready for a sales engine to match.",
    track: "Build",
    sector: "Logistics",
    focus: "B2B sales engine",
    challenge: "Audex runs freight audits for businesses. It had deep logistics expertise and was ready to take it to more companies, with a defined buyer, a steady outbound rhythm and a pipeline everyone could see.",
    mandate: "Define who buys, build the machine that reaches them, and sit inside the team to run it.",
    built: [
      "The target. Defined exactly who buys freight audits, and how to reach them.",
      "The machine. Built an automated outbound engine: Apollo research, cold email and timed follow-ups.",
      "The pipeline. Gave every hot lead an owner, a next step and a place in the CRM.",
      "The embedded squad. Placed a dedicated DreamSVin sales pod inside the Audex team.",
      "The voice. Launched LinkedIn and founder content to warm the market before the pitch.",
    ],
    impact: "12 sales KPIs tracked every week, and every hot lead has an owner, a next step and a place in the CRM.",
    impactInProgress: true,
    next: "Scaling outbound while founder content warms the market.",
    result: { v: "12", k: "sales KPIs tracked every week" },
    tone: "charcoal",
  },
  {
    slug: "ekoham",
    client: "Ekoham",
    line: "We turned a founder's method into products that sell.",
    before: "Deep psychology and movement expertise, ready to be known for much more than yoga.",
    track: "Grow",
    sector: "Wellness",
    focus: "Signature programmes",
    challenge: "Ekoham brings psychology and movement together in Pune. The method had real depth. The next step was to make that depth easy to see, and to package it into programmes people and companies could buy.",
    mandate: "A 90-day founder sprint: package the method into signature programmes and build the engines to sell them.",
    built: [
      "The signature IP. Packaged SOS Reset: one 90-minute experience, sold to groups, companies and individuals.",
      "The corporate play. Built Switch Off Your Work Brain, a workplace programme with its own deck, pricing and outreach kit.",
      "The repositioning. Moved the brand from \"studio\" to a fix for back pain, stress, sleep and desk-job strain.",
      "The experiences. Hosted Women in Business Reset and an Ice Bath & Breathwork event with Palmonas.",
      "The growth stack. Launched Google Ads, a 5,000-flyer drive and a pipeline of 20+ collaborations.",
    ],
    impact: "A 90-minute signature programme built from scratch, a corporate offer ready to sell, and a pipeline of 20+ collaborations.",
    impactInProgress: false,
    next: "Turning the event calendar into a steady community and corporate engine.",
    quote: { text: "More presence, more events, more customers.", by: "Ekoham Holistic Wellness", approved: false },
    result: { v: "90-min", k: "signature programme, built from scratch" },
    tone: "gold",
  },
  {
    slug: "contiq",
    client: "ContIQ",
    line: "We built the growth foundations for an AI platform.",
    before: "A powerful product and a hands-on founder, ready for a clear position in the market.",
    track: "Build",
    sector: "SaaS",
    focus: "Startup foundation",
    challenge: "ContIQ is an AI platform for YouTube and Instagram creators. The product was powerful. The next step was a clear position, a brand to match and a content system the business could run on.",
    mandate: "Find where ContIQ can win, then build the brand and content system to get there, before a single post goes out.",
    built: [
      "The triple audit. Audited brand, social media and market positioning, all before the first post.",
      "The competitor teardown. Ran a UX audit of rival websites to find where ContIQ could win.",
      "The new face. Designed the website UX and UI, and an updated brand book.",
      "The content system. Built the ICP, pillars, formats, a calendar and YouTube scripts in the founder's voice.",
      "The founder unlock. Scoped a Founder's Office role to take operations off the founder's plate.",
    ],
    impact: "3 deep audits done before the first post. ContIQ now has a new website design, an updated brand book and a content system written in the founder's voice.",
    impactInProgress: true,
    next: "Moving from plan to live content, and filling the Founder's Office role so the founder can step back from operations.",
    result: { v: "3", k: "deep audits before a single post" },
    tone: "coral",
  },
  {
    slug: "kodly",
    client: "Kodly",
    line: "We made a suite of AI agents instantly understandable.",
    before: "A suite of brilliant AI agents, each ready for its own clear story.",
    track: "Grow",
    sector: "Tech & AI",
    focus: "Go-to-market",
    challenge: "Kodly builds AI agents for developers. The agents were brilliant, and each one did something different. Buyers needed a simple way to see which agent does what.",
    mandate: "Write the go-to-market story for every agent, and run Kodly's organic channels.",
    built: [
      "The GTM story. Wrote go-to-market messaging for every single agent.",
      "The channels. Ran LinkedIn and X as Kodly's content and organic team.",
      "The AI studio. Produced AI-made product films, with every script approved first.",
      "The use-case library. Turned features into stories developers actually remember.",
    ],
    impact: "Every agent positioned, from Scout and Spark to Lens, with content running on LinkedIn and X.",
    impactInProgress: false,
    next: "Growing the use-case library as new agents ship.",
    tone: "cream",
  },
  {
    slug: "priyanshi-yadav",
    client: "Priyanshi Yadav",
    line: "We helped a Chartered Accountant grow from 5K to 23K followers, and built the whole system behind her.",
    before: "A Chartered Accountant with 8 years' experience and 5K followers, ready to turn her expertise into a brand.",
    track: "Grow",
    sector: "Professional services",
    focus: "Growth partnership",
    challenge: "Priyanshi came to us as a Chartered Accountant with 8 years' experience and about 5K followers. The expertise was real, and she wanted to build something lasting on it: a clear niche, formats of her own, a steady rhythm and a page that supports a business. She didn't need someone to post for her. She needed a partner to work out what she should be known for, and to build everything around it.",
    mandate: "Be her growth partner, not her posting service: find her position, build the system that runs it, and turn the attention into a business.",
    built: [
      "The clarity. Worked out with her what she should be known for: the CA who explains money in plain language, ranks what's worth it and tells you what she'd do in your place.",
      "The signature formats. Built that position into two series she owns, \"Priyanshi Ranks It\" and \"If I Were Your CA\".",
      "The complete system. Set up the whole engine from idea to post: research, scripts, shoot plans, editing, covers, captions and publishing. She shows up to record, and the system does the rest.",
      "The long game. Launched \"Smart Paisa with Priyanshi\", her long-form YouTube channel, so her expertise has room to go deep.",
      "The business. Turned attention into income with paid consultations on Topmate.",
      "The next door. Opened brand and creator collaborations, so her growth doesn't depend on the algorithm alone.",
    ],
    impact: "From 5K to 23K followers, with a clear position, two signature series, a long-form channel and paid consultations. Behind it is a complete system she doesn't have to run herself.",
    impactInProgress: false,
    next: "Growing the YouTube channel and turning collaboration outreach into brand partnerships.",
    quote: { text: "10,000 followers in just two weeks.", by: "CA Priyanshi Yadav", approved: false },
    result: { v: "5K → 23K", k: "followers, with a complete system behind her" },
    tone: "cream",
  },
  {
    slug: "strongher-after-40",
    client: "StrongHer After 40",
    line: "We turned fitness content into an accountability business.",
    before: "A coach with an audience of her own, ready to build a product around it.",
    track: "Launch",
    sector: "Health and fitness",
    focus: "Accountability business",
    challenge: "Meghna Dharamsey coaches women over 40. She had built an audience on her own and was ready for the next step: a product and a business around the people who already trusted her.",
    mandate: "A 6-month growth and accountability partnership: find what her audience really needs, and build the business around it.",
    built: [
      "The insight. Mined forms and DMs to find the real need. It wasn't fitness. It was accountability.",
      "The product ladder. Designed the path: community, then challenge, then membership, then coaching.",
      "The launches. Built StrongHer Foundations and a Lifestyle Audit Framework.",
      "The first offer. Piloted a 1:1 Accountability Partner programme.",
      "The tribe. Built a WhatsApp community with weekly challenges, plus a rate card for brand deals.",
    ],
    impact: "A clear product ladder, two launches, a 1:1 offer piloted with her first clients, and a community that meets every week.",
    impactInProgress: false,
    next: "Growing the community into a paid membership.",
    quote: { text: "Real, organic growth, and a community that cares.", by: "Meghna Dharamsey, StrongHer After 40", approved: false },
    result: { v: "6-month", k: "growth and accountability partnership" },
    tone: "coral",
  },
  {
    slug: "resurgence-capital",
    client: "Resurgence Capital",
    line: "We secured a capital firm's domain and built its website from scratch in code.",
    before: "A credible firm, ready for an online presence as strong as its work.",
    track: "Build",
    sector: "Financial services",
    focus: "Website and domain",
    challenge: "Resurgence Capital is a capital advisory firm with real credibility. It wanted an online home to match: its own domain under its own control, and a website that shows the quality of the work.",
    mandate: "Secure the firm's home on the web, then rebuild how it shows up there: website, brand and search.",
    built: [
      "The domain. Secured the firm's domain and put it under the firm's own control.",
      "The website, from scratch. Designed and built a new site entirely in code: no templates and no page builder, so it looks sharp and loads fast.",
      "The launch. Hosted the new site on the firm's own domain and took it live.",
      "The brand foundation. Planned the brand book, corporate deck and templates.",
      "The search layer. Added SEO: an audit, keyword research and on-page fixes.",
    ],
    impact: "The firm controls its own domain, and a fast, good-looking website built from scratch in code lives on it. The brand foundation and search work are built in.",
    impactInProgress: false,
    next: "Building search visibility on the new site as the brand rolls out.",
    quote: { text: "Website done right, from start to finish.", by: "Resurgence Capital", approved: false },
    result: { v: "Secured", k: "domain, with a website built from scratch in code live on it" },
    tone: "charcoal",
  },
];

export type Client = {
  name: string;
  category: string;
  group: "Businesses" | "Creators" | "Institutions & events";
  headline: string;
  before: string;
  did: string[];
  result?: string;
  quote?: Quote;
};

/** Everyone else with a write-up. `result` is the deck's proof line for the client. */
export const CLIENTS: Client[] = [
  {
    name: "Chandani Academy",
    category: "English and communication training",
    group: "Creators",
    headline: "We rebuilt a classroom business for online-first growth.",
    before: "A brilliant teacher with a classroom business, ready to reach far beyond the room.",
    did: [
      "The clarity sprint. Locked her niche and audience through 3 founder clarity exercises.",
      "The offer rebuild. Redesigned offers and pricing, including a corporate training track.",
      "The entry product. Created a 3-Day Communication Crash Course to open the funnel.",
      "The revival. Reactivated every demo lead that never enrolled.",
      "The shift. Moved the business towards a scalable, online-first model.",
    ],
    result: "A growth partner in the room: 4 strategy sessions a month with our founder",
    quote: { text: "From the classroom to a thriving online brand.", by: "Chandani Academy", approved: false },
  },
  {
    name: "Karishma Rathod",
    category: "Bridal makeup artist",
    group: "Creators",
    headline: "We became the growth partner behind a premium bridal brand.",
    before: "A talented bridal artist, ready to be known as a premium brand.",
    did: [
      "The repositioning. Moved her from makeup artist to premium bridal brand.",
      "The booking machine. Built an Instagram-to-WhatsApp enquiry and booking flow.",
      "The rulebook. Wrote clear client policies on inclusions, payments and exclusions.",
      "The alliances. Mapped partnerships with wedding planners, photographers and studios.",
      "The second engine. Designed a masterclass roadmap as a new revenue line.",
    ],
    result: "A 90-day Brand & Revenue Accelerator: new position, booking system and a second income line",
    quote: { text: "From zero to 15K, and a real business.", by: "Karishma Rathod", approved: false },
  },
  {
    name: "Meher On Money",
    category: "Finance creator",
    group: "Creators",
    headline: "We gave an established finance creator a new position and an engine for her next stage.",
    before: "An established finance voice, ready for her next stage of growth.",
    did: [
      "The diagnosis. Audited every post's reach and engagement to find where the next growth would come from.",
      "The repositioning. Rebuilt her voice, narrative and content pillars.",
      "The content engine. Delivered a 30-day engine: 20 pieces with hooks and script outlines.",
      "The monetisation base. Laid the foundation for her first product and offer.",
    ],
    result: "A full diagnosis, a new position and a 30-day content engine",
    quote: { text: "They broke my plateau and took me viral.", by: "Meher On Money", approved: false },
  },
  {
    name: "Priya Jain",
    category: "Fitness coach · Get Fit With Priya",
    group: "Creators",
    headline: "We helped a fitness creator become a brand owner.",
    before: "An engaged audience, ready for a programme and offer of her own.",
    did: [
      "The niche lock. Focused her authority on one clear niche.",
      "The programme. Structured her complete coaching programme and offer.",
      "The engines. Built a content engine plus a lead and conversion system.",
      "The automation. Set up processes and basic automation behind the scenes.",
      "The deal desk. Handled inbound paid collaborations and media requests with her.",
    ],
    result: "A 90-day done-with-you partnership: niche, programme, lead system and deal desk",
    quote: { text: "They helped me build my own brand.", by: "Priya Jain", approved: false },
  },
  {
    name: "Will Power Star",
    category: "Creator · events",
    group: "Institutions & events",
    headline: "We took an online audience into the real world.",
    before: "A creator with an online audience and no real-world touchpoint.",
    did: [
      "The events. Co-hosted AI events together.",
      "The execution. Planned and ran every event.",
      "The bridge. Brought online audiences into offline experiences.",
      "The content. Turned each event into social media content.",
    ],
    result: "AI events, co-hosted",
    quote: { text: "Bringing our brand into the real world.", by: "Will Power Star", approved: false },
  },
  {
    name: "Mengo",
    category: "AI startup · founder Jainam Jain",
    group: "Businesses",
    headline: "We took a founder from idea to a launch-ready business.",
    before: "A big idea, ready to move from vision to execution.",
    did: [
      "The partnership. Ran a done-with-you mentorship and execution programme.",
      "The foundation. Defined positioning, brand and the first offer.",
      "The build. Structured Prototype 1 and its full delivery plan.",
      "The network. Opened our ecosystem of experts and collaborators to him.",
    ],
    result: "2 deep-dive strategy calls every week",
  },
  {
    name: "Yogsadhak",
    category: "Yoga coaching · Pune",
    group: "Businesses",
    headline: "We built a clear path from Instagram to bookings.",
    before: "A credentialed teacher, ready for a content rhythm that brings in students.",
    did: [
      "The audit. Benchmarked the page and set clear growth targets.",
      "The new identity. Refreshed the brand kit and bio, and turned highlights into mini landing pages.",
      "The content machine. Planned 12–15 reels and 8–10 carousels a month.",
      "The shoot. Shot on location in Pune and designed the carousel system.",
      "The booking path. Connected reels directly to WhatsApp bookings for offline batches.",
    ],
    result: "12–15 reels and 8–10 carousels planned every month",
  },
  {
    name: "Spectratix Pharma",
    category: "Pharma brand",
    group: "Businesses",
    headline: "We drove business growth end to end, from the back office to the brand.",
    before: "A growing pharma business, ready for the systems and engines to scale.",
    did: [
      "The business streamline. Streamlined how the business runs: processes, structure and day-to-day operations.",
      "The content engine. Built a content engine that tells the Spectratix story consistently and builds trust.",
      "The collaboration engine. Put the brand in front of the right partners and audiences.",
      "The community engine. Built a community around the brand that keeps customers close and coming back.",
      "The digital front door. Designed, built and launched the Spectratix website end to end.",
    ],
    result: "4 growth engines for one business: operations, content, collaborations, community",
    quote: { text: "From a regular pharmacy to a complete ecosystem.", by: "Spectratix Pharma", approved: false },
  },
  {
    name: "Entrelogy Business School",
    category: "Founder education · Pune",
    group: "Institutions & events",
    headline: "We designed an event built to fill a programme.",
    before: "It needed high-quality founders applying for its August programmes.",
    did: [
      "The format. Designed an invite-only founder mixer around one sharp pain point.",
      "The network. Opened BNC's community of about 250 Pune founders.",
      "The filter. Added an application form so only qualified founders got in.",
      "The calendar. Planned 4 events in a month for a steady flow of leads.",
    ],
    result: "250 Pune founders in the BNC network we opened up",
  },
  {
    name: "Prustlr",
    category: "Food brand",
    group: "Businesses",
    headline: "We built a founder-led content engine.",
    before: "A founder with a clear vision, ready to share it consistently.",
    did: [
      "The story. Built founder storytelling into the brand.",
      "The scripts. Wrote founder-ready scripts every week.",
      "The position. Set the brand's social media positioning.",
      "The rulebook. Created the brand guidelines.",
    ],
    result: "Weekly strategy calls with founder-ready scripts",
    quote: { text: "Like having an in-house creative powerhouse.", by: "Prustlr", approved: false },
  },
  {
    name: "Supremm Bhagar",
    category: "Packaged food",
    group: "Businesses",
    headline: "We gave a food brand a look people remember.",
    before: "A new product that needed a recognisable presence.",
    did: [
      "The creative system. Designed product, festive and carousel creatives.",
      "The strategy. Built the social media strategy.",
      "The amplifiers. Ran influencer marketing for the brand.",
    ],
    result: "3 creative formats: product, festive, carousel",
    quote: { text: "Built from scratch, powered by influence.", by: "Supremm Bhagar", approved: false },
  },
  {
    name: "Eureka Forbes",
    category: "Legacy consumer brand",
    group: "Businesses",
    headline: "We gave a legacy brand a modern growth set-up.",
    before: "A household name, ready for a digital presence to match.",
    did: [
      "The audit. Reviewed the brand's full digital presence.",
      "The reputation play. Ran an online reputation strategy with partners.",
      "The upgrade. Set up a modern growth system.",
    ],
    result: "A full audit of the brand's digital presence",
  },
  {
    name: "Oceanman Goa",
    category: "International open-water swimming",
    group: "Institutions & events",
    headline: "We built a category India didn't have.",
    before: "An international open-water swimming event, ready to establish itself in India.",
    did: [
      "The category. Positioned Goa as a premium sports destination.",
      "The strategy. Built the full event strategy from scratch.",
      "The backers. Brought in premium sponsors.",
      "The athlete journey. Designed the complete athlete experience.",
      "The IP. Created brand and media assets for long-term scale.",
    ],
    result: "Goa, positioned as a premium sports destination",
    quote: { text: "DreamSVin turned Goa into a world-class sports destination.", by: "Oceanman Goa", approved: false },
  },
  {
    name: "Mumbai 10K Challenge",
    category: "Community running event",
    group: "Institutions & events",
    headline: "We built an event system made to scale.",
    before: "A large community run that needed partners and a repeatable system.",
    did: [
      "The run. Managed the event end to end.",
      "The partners. Secured brand partners.",
      "The crew. Coordinated the volunteer team.",
      "The system. Built a repeatable participant system.",
    ],
    result: "A 10K run, managed end to end",
  },
  {
    name: "Pickle Palooza 2.0",
    category: "Pickleball event",
    group: "Institutions & events",
    headline: "We ran sponsorship like a sales campaign.",
    before: "An event that needed sponsors aligned with health and sport.",
    did: [
      "The map. Shortlisted health, nutrition and sports brands that fit the audience.",
      "The pitches. Wrote a tailored partnership proposal for every brand.",
      "The campaign. Ran outreach as one tracked pipeline.",
    ],
    result: "20+ brands pitched with tailored proposals",
  },
  {
    name: "Redefined",
    category: "Career community · non-profit",
    group: "Institutions & events",
    headline: "We helped take a community national.",
    before: "A city community ready to go national.",
    did: [
      "The tour. Supported the Own Your Career · India Tour 2026.",
      "The venues. Opened venue partnership conversations for the tour.",
      "The playbook. Built a repeatable launch system for every new city.",
    ],
    result: "Own Your Career · India Tour 2026",
  },
];

/** Also on the client list, with no write-up yet. Shown by name or logo only. */
export const ALSO_WORKED_WITH = ["Culture Circle", "Analogy Design", "Estoquie", "Rise Global", "Here Comes The Bride", "House of Ekketa", "Ironman Kapil Arora", "Transform with Purva", "With Love Hitay", "PharmaGyan Academy"] as const;

/**
 * Every client in one list, for the client index on the home page: the case studies first (they link to
 * their story), then the rest of the roster.
 */
export type RosterEntry = { name: string; category: string; group: Client["group"]; headline: string; before: string; did: string[]; result?: string; slug?: string };
const CASE_GROUP: Record<string, Client["group"]> = { snjb: "Institutions & events", "priyanshi-yadav": "Creators", "strongher-after-40": "Creators" };
export const ROSTER: RosterEntry[] = [
  ...CASES.map((c) => ({ name: c.client, category: c.sector, group: CASE_GROUP[c.slug] ?? ("Businesses" as const), headline: c.line, before: c.before, did: c.built, result: c.result ? `${c.result.v} · ${c.result.k}` : undefined, slug: c.slug })),
  ...CLIENTS.map((c) => ({ name: c.name, category: c.category, group: c.group, headline: c.headline, before: c.before, did: c.did, result: c.result })),
];

/**
 * Results strip. Every figure is from the Dec 2026 testimonial deck ("every number comes from our audits,
 * proposals and client records"). Set `verified: false` on any figure a client hasn't cleared, and it drops out.
 * The curves on the board are illustrative, not data.
 */
export const RESULTS = [
  { v: 17, suffix: "", prefix: "", k: "institutions brought into one brand system", who: "SNJB, est. 1928", verified: true },
  { v: 8, suffix: "", prefix: "", k: "business functions put on one operating system in 30 days", who: "Bandma", verified: true },
  { v: 3, suffix: "", prefix: "", k: "founder IPs launched for an NRI-focused developer", who: "Nagarsheth Group", verified: true },
  { v: 23, suffix: "K", prefix: "", k: "followers, up from 5K, for a CA with a complete system behind her", who: "CA Priyanshi Yadav", verified: true },
  { v: 90, suffix: "-min", prefix: "", k: "signature programme built from a founder's method", who: "Ekoham", verified: true },
] as const;

/**
 * The hero's proof card. A different set from the results strip on purpose (team feedback, 11 Nov: the same
 * names kept coming up). `n` is set where the figure is a plain number, so it counts up.
 */
export const HERO_PROOF: { who: string; tag: string; big: string; n?: number; k: string }[] = [
  { who: "Audex", tag: "Logistics, B2B", big: "12", n: 12, k: "sales KPIs tracked every week, in a pipeline built from zero" },
  { who: "ContIQ", tag: "AI platform for creators", big: "3", n: 3, k: "deep audits before a single post" },
  { who: "Chandani Academy", tag: "Communication training", big: "4", n: 4, k: "strategy sessions a month with our founder, as her growth partner" },
  { who: "Resurgence Capital", tag: "Capital advisory", big: "Secured", k: "domain, now home to a website built from scratch in code" },
  { who: "Spectratix Pharma", tag: "Pharma brand", big: "4", n: 4, k: "growth engines built for one business" },
];

export const SHOW_DRAFT_QUOTES = process.env.NEXT_PUBLIC_SHOW_DRAFT_QUOTES === "1";
export const VISIBLE_RESULTS = RESULTS.filter((r) => r.verified || SHOW_DRAFT_QUOTES);
export const showQuote = (q?: Quote): q is Quote => Boolean(q && (q.approved || SHOW_DRAFT_QUOTES));

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug);
export const FEATURED = CASES.filter((c) => c.featured);
