export type NowEntry = {
  label: string
  text: string
  href?: string
}

export type TasteItem = {
  name: string
  href?: string
  artist?: string
}

export type TasteEntry = {
  label: string
  items: TasteItem[]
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
  summary: "hello people, i’m vishal. codeforces expert (1734). codechef 5★ (2029). into problem solving and backend engineering. if you’ve made it this far, get a life instead of stalking me:) ",
  now: [
    {
      label: "cp",
      text: "project euler + codeforces gym. trying to hit candidate master before my birthday."
    },
    {
      label: "reading",
      text: "frank herbert’s dune. preparing to nitpick dune 3."
    },
    {
      label: "reading",
      text: "designing data-intensive applications by martin kleppmann.",
      href: "https://www.google.com/search?kgmid=%2Fg%2F11b7q92jq_&q=designing+data-intensive+applications+martin+kleppmann"
    },
    {
      label: "building",
      text: "a haproxy-inspired proxy + us-market backtests on my trading engine."
    }
  ] satisfies NowEntry[],
  taste: [
    {
      label: "movies",
      items: [
        { name: "dune" },
        { name: "arrival" },
        { name: "inception" },
        { name: "joker" },
        { name: "interstellar" }
      ]
    },
    {
      label: "series",
      items: [
        { name: "the big bang theory" },
        { name: "how i met your mother" },
        { name: "dark" },
        { name: "arcane" }
      ]
    },
    {
      label: "comics",
      items: [
        { name: "batman: the long halloween" },
        { name: "ultimate spider-man" },
        { name: "watchmen" }
      ]
    },
    {
      label: "manga",
      items: [
        { name: "berserk" },
        { name: "vinland saga" },
        { name: "vagabond" },
        { name: "monster" }
      ]
    },
    {
      label: "music",
      items: [
        { name: "kun faya kun", artist: "a.r. rahman · javed ali · mohit chauhan", href: "https://open.spotify.com/search/Kun%20Faya%20Kun" },
        { name: "kabira encore", artist: "arijit singh · harshdeep kaur", href: "https://open.spotify.com/search/Kabira%20Encore" },
        { name: "nadaan parindey", href: "https://open.spotify.com/search/Nadaan%20Parindey" },
        { name: "safarnama", href: "https://open.spotify.com/search/Safarnama" },
        { name: "the night we met", href: "https://open.spotify.com/search/The%20Night%20We%20Met" },
        { name: "yellow", href: "https://open.spotify.com/search/Yellow%20Coldplay" }
      ]
    }
  ] satisfies TasteEntry[],
  /** Locked spine for copy + layout decisions (“broadcast / signal”) */
  metaphorCue: {
    label: "broadcast signal",
    line: "i try to understand the actual problem first, then build the simplest thing that solves it."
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
