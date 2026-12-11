export type NowEntry = {
  label: string
  text: string
  href?: string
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
      label: "cp",
      text: "back on the grind. project euler, deeper problem solving, and candidate master before my birthday."
    },
    {
      label: "reading",
      text: "dune by frank herbert. needed context before dune 3 becomes an argument."
    },
    {
      label: "reading",
      text: "designing data-intensive applications by martin kleppmann.",
      href: "https://www.google.com/search?kgmid=%2Fg%2F11b7q92jq_&q=designing+data-intensive+applications+martin+kleppmann"
    },
    {
      label: "building",
      text: "a haproxy-like side project and backtests for us-market strategies on my trading engine."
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
