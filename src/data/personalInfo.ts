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
  summary: "hello people, i’m vishal. codeforces expert (1734) · codechef 5★ (2029). into problem solving, backend engineering, and figuring out why a system is slow. if you’ve made it this far, get a like :)",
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
