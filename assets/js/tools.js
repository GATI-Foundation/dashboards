/* ============================================================================
   TOOLS REGISTRY
   The one place to add, remove or re-point a tool on the hub. Each entry
   becomes a row in the "Tools" section, a step in the pathway strip and a
   link in the footer. Order here is the order on the page.

   status:
     "live"      updated on a schedule (news tracker)
     "snapshot"  dated extract
     "official"  compiled from official and published sources
     "beta"      public but still being tested (versions only)
     "soon"      placeholder for a tool still in development. Leave url empty:
                 the row shows "Coming soon" and nothing links out. When the
                 tool goes live, add its url and change the status.
   ============================================================================ */
window.GATI_TOOLS = [
  {
    id: "demand",
    lens: "Demand",
    question: "Where are employers hiring?",
    title: "Labour Demand Dashboard",
    url: "https://job-demand-dashboard.vercel.app/",      /* main link: the current StepStone version */
    icon: "bars",
    summary: "German job postings classified to ISCO-08 occupations, with views by sector, role, region, employer and visa signal. Available in versions built on different data sources, so results can be compared sector by sector.",
    facts: [
      ["Coverage", "Germany, by sector and state"],
      ["Sources", "StepStone Germany, Bundesagentur f\u00fcr Arbeit (BA)"]
    ],
    /* Versions of this tool. Each version carries its own status and link,
       so the row shows no single status or "Open tool" button. Each becomes a sub-row under the tool.
       status takes the same values as a tool, plus "beta".
       Leave url empty with status "soon" for a version still in development. */
    versions: [
      {
        name: "StepStone",
        note: "Job postings from StepStone Germany, 6 May to 18 Jun 2026, also classified to ISIC Rev.4 employer sectors. Covers healthcare, hospitality, logistics and construction.",
        url: "https://job-demand-dashboard.vercel.app/",
        status: "snapshot"
      },
      {
        name: "Bundesagentur f\u00fcr Arbeit (BA)",
        note: "Job postings from the Federal Employment Agency's Jobb\u00f6rse, coded from KldB 2010 to ISCO-08 and mapped to German states. Same structure as the StepStone version.",
        url: "https://beta-job-demand-version.vercel.app/germany.html",
        status: "beta"
      },
      {
        name: "StepStone and BA combined",
        note: "Both sources in one view, so commercial postings can be read against official job-board data.",
        url: "",                                         /* PLACEHOLDER: add the live URL at launch */
        status: "soon"
      }
    ]
  },
  {
    id: "supply",
    lens: "Supply",
    question: "Who is ready to go from India?",
    title: "Labour Supply Dashboard",
    url: "",                                          /* PLACEHOLDER: add the live URL at launch */
    icon: "people",
    summary: "Candidates and trained workers available for jobs abroad, starting with Assam. Brings together data now held across separate state systems, so gaps in supply and readiness are visible to state governments.",
    facts: [
      ["Coverage", "Assam first, more states to follow"],
      ["Source", "State government and skilling systems"],
      ["Launch", "To be announced"]
    ],
    status: "soon"
  },
  {
    id: "mobility",
    lens: "Mobility",
    question: "Where does Indian talent already work?",
    title: "Indian Global Mobility Dashboard",
    url: "https://population-velocity-dashboard.vercel.app/",
    icon: "globe",
    summary: "Indians living and working abroad across 10 destination countries. Population, employment and the nursing workforce, shown as stocks and annual flows and benchmarked against all foreign nationals.",
    facts: [
      ["Coverage", "10 destination countries"],
      ["Source", "National statistics offices, OECD, Eurostat"],
      ["Measures", "Stocks and annual flows"]
    ],
    status: "official"
  },
  {
    id: "readiness",
    lens: "Readiness",
    question: "Where can candidates train in India?",
    title: "Language & Health Infrastructure Map",
    url: "https://gati-health-lang-infra-maps.vercel.app/",
    /* the same map is also deployed at https://infrastructure-maps-dashboard.vercel.app/ */
    icon: "pin",
    summary: "German language institutes, skilling centres, hospitals, and medical and nursing colleges, mapped at true coordinates across 15 hotspot cities and all of India.",
    facts: [
      ["Coverage", "India, 15 hotspot cities"],
      ["Source", "Goethe-Institut, telc, NSDC, NABH, NMC, INC"],
      ["Method", "Raw counts, no derived scores"]
    ],
    status: "official"
  },
  {
    id: "signals",
    lens: "Signals",
    question: "What changed in mobility policy?",
    title: "Global Skills Mobility News Tracker",
    url: "https://gsm-news-tracker.vercel.app/",
    icon: "news",
    summary: "Daily mobility and migration news, each item tagged positive, neutral or negative for India's labour-mobility goals. Trend views run from 7 days to a full year.",
    facts: [
      ["Coverage", "Global news"],
      ["Source", "GATI Daily Mobility & Migration Briefing"],
      ["Format", "Daily briefings, tagged by impact"]
    ],
    status: "live"
  }
];
