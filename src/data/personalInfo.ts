export type NowEntry = {
  label: string
  text: string
}

export const personalInfo = {
  name: "Buyyarapu Vishal",
  location: "Hyderabad, India",
  contact: {
    email: "buyyarapuvishalgaurav616@gmail.com",
    linkedin: "buyyarapuvishal",
    codeforces: "ArminArlert69"
  },
  /** One-line stance under the name — specific beats generic labels */
  tagline: "currently building things at hsbc · previously interned at hsbc and providence",
  summary: "hello people, i’m vishal. codeforces expert (1734) · codechef 5★ (2029). into problem solving and backend engineering. if you’ve made it this far, get a life instead of stalking my profile :) ",
  now: [
    {
      label: "problem solving",
      text: "getting back to the cp grind, clearing project euler problems, and becoming candidate master before my birthday. ambitious, but the deadline has entered the chat."
    },
    {
      label: "currently reading",
      text: "frank herbert’s dune. preparation for dune 3 is already underway, mainly so i can point out every plot detail the movie got confidently wrong."
    },
    {
      label: "weekend build queue",
      text: "two things: something close to haproxy, which may be aggressively optimistic, and backtesting us market strategies on the engine i built for the day the bubble finally gets humbled."
    }
  ] satisfies NowEntry[],
  /** Locked spine for copy + layout decisions (“broadcast / signal”) */
  metaphorCue: {
    label: "current process",
    line: "read the constraint → remove the waste → ship, measure, repeat."
  },
  /** Chapter: how you work (Experience → Method → Projects on the page) */
  method: {
    eyebrow: "Method",
    title: "How I work",
    blurb:
      "I start with the sharpest constraint in front of me, then simplify until the next move feels obvious.",
    paragraphs: [
      "I like work that stays calm under pressure. That usually means readable traces, clear API contracts, and data models that do not collapse when usage grows.",
      "I ship in small, real slices instead of waiting for a big reveal. A thin vertical cut gets feedback fast, then I harden the parts that people actually touch.",
      "When trade-offs show up, I choose clarity over cleverness: explicit limits, observability from day one, and rollbacks that are boring to execute."
    ]
  }
}

export type PersonalInfo = typeof personalInfo
