/** Site copy and brand — swap `brand.name` / `brand.domain` when you register a domain. */
export const brand = {
  name: "Benchline",
  domain: "benchline.media",
} as const;

export const positioning = {
  oneLiner:
    "Digital experiences built by people who actually create.",
  heroHeadline: "Growing the game off the field.",
  heroSub: "A group of real creatives — not a firm.",
} as const;

export const pillars = [
  {
    title: "Social-native craft",
    body: "Formats built for TikTok, Instagram, and X—not repurposed TV spots.",
  },
  {
    title: "Volume + taste",
    body: "Sprints and game-day coverage that keep feeds consistent when staff is stretched.",
  },
  {
    title: "Scalable bench, national bar",
    body: "A vetted roster that scales with your calendar—creators who understand campus culture and what recruits actually watch.",
  },
] as const;

export const serviceBuckets = [
  {
    slug: "content",
    title: "Content & production",
    short: "Video, photo, game day, athlete features, and always-on social volume.",
    outcomes: [
      "Campaign concepts and shot lists aligned to recruiting windows",
      "High-tempo edits for moments that matter on each platform",
      "Athlete-forward storytelling your compliance team can stand behind",
    ],
  },
  {
    slug: "growth",
    title: "Growth & community",
    short: "Audience strategy and formats engineered for saves, shares, and identity.",
    outcomes: [
      "Editorial calendars tied to season arcs and NIL moments",
      "Fan identity and loyalty loops—beyond generic hype reels",
      "Platform-specific packaging so the same moment wins in different feeds",
    ],
  },
  {
    slug: "partnerships",
    title: "Brand & partnerships",
    short: "Sponsor-ready packages and co-branded activations with rights in mind.",
    outcomes: [
      "Asset systems brands can actually use—clean, repeatable, on-brand",
      "Activation concepts that connect partners to fans, not just logos on a graphic",
      "Workflows that respect school marks, athletes, and platform rules",
    ],
  },
  {
    slug: "measurement",
    title: "Measurement & learning",
    short: "Reporting cadence and optimization—not vanity metrics for slide decks.",
    outcomes: [
      "Dashboards focused on watch time, engagement quality, and conversion signals",
      "Test-and-learn sprints: what to double down on each month",
      "Research and fan intelligence layered into creative decisions as we scale with you",
    ],
  },
] as const;

export const recruitingThread =
  " ";

export const faq = [
  {
    q: "Who is Benchline for?",
    a: "Athletic departments and campus marketing teams that need more creative firepower than their full-time roster can cover—especially mid-majors and programs covering many sports with a small staff.",
  },
  {
    q: "How do engagements work?",
    a: "We scope in sprints: single campaigns, monthly content retainers, key recruiting weekends, or full season support. See our Approach page for typical timelines and what we need from you day one.",
  },
  {
    q: "Can you work with our NIL and compliance rules?",
    a: "Yes. We follow your school, conference, and platform guidelines and build approval-friendly workflows. For contract or policy questions, we defer to your counsel—we're the creative execution layer.",
  },
  {
    q: "Do you travel or work remotely?",
    a: "Yes. We plug in on-site for key weekends and tournaments when you need a crew, and remotely for ongoing edits, strategy, and volume. Scope drives the model.",
  },
  {
    q: "I'm a creative—how do I join the bench?",
    a: "Head to For creatives and tell us what you shoot, edit, or strategize. We're always building the roster.",
  },
] as const;
