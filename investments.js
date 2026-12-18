/* Major investments: who put money in, the company it went to, and the listed companies linked to it.
   Written from official announcements and news reports (sources on each). Share counts and prices are as announced;
   today's values and moves are worked out on the page from the daily closes. "status" says whether a deal is final. */
window.CTC_INVEST = {
  updated: "2026-12-18",
  // Holdings behind the headline: a news story, the listed companies it could move, and who in government holds them.
  // Holdings and returns are worked out on the page from the filings; only the story itself is written here.
  stories: [
    {
      id: "lutnick-entity-list", date: "2026-12-18",
      title: "Commerce blacklists 47 more companies after the Lutnick hearing on Nvidia chips",
      news: "Commerce Secretary Howard Lutnick testified for a little over three hours before the Senate Banking Committee on 17 December about Nvidia chips diverted to China. Chairman Tim Scott said he would call Nvidia general counsel Tim Teter and the head of the Bureau of Industry and Security, Jeffrey Kessler, to testify, and threatened subpoenas. On 18 December Commerce added 47 companies, including Megaspeed's Indonesia operation, to its Entity List, citing \"the significant risk of these entities being or becoming involved in the diversion of advanced computing commodities\", CNBC reports. Nvidia rose more than 11% on the day of the hearing, against just under 4% for the Nasdaq Composite.",
      angle: "Entity List additions require licences for exports to the listed firms, so they can narrow the routes by which Nvidia chips reach China; the reports do not say what effect that would have on Nvidia's sales.",
      tickers: ["NVDA"],
      committees: [
        { tk: "NVDA", m: "B001319", role: "Banking, Housing, and Urban Affairs Committee", why: "Sits on the committee that held the 17 December hearing with Lutnick", short: "held the hearing" },
        { tk: "NVDA", m: "M001157", role: "Foreign Affairs Committee", why: "Oversees export controls, which the Entity List enforces", short: "export controls" },
        { tk: "NVDA", m: "K000389", role: "Select Committee on the CCP", why: "Its remit is US competition with China, which includes chip access", short: "China select panel" }
      ],
      sources: [
        { name: "CNBC, 17 Dec 2026: 'That's not nice': Six takeaways from Howard Lutnick going on defense before Senate panel", url: "https://www.cnbc.com/2026/12/17/howard-lutnick-testimony-congress-nvidia.html" },
        { name: "CNBC, 18 Dec 2026: Commerce blacklists Megaspeed Indonesia, dozens more entities after Lutnick Senate hearing", url: "https://www.cnbc.com/2026/12/18/commerce-megaspeed-indonesia-lutnick-nvidia.html" }
      ]
    },
    {
      id: "nvidia-probes", date: "2026-12-09",
      title: "Nvidia's filing discloses investigations by the SEC and the Justice Department",
      news: "Nvidia filed its delayed quarterly report on 9 December. It disclosed that the SEC, the Department of Justice and multiple state authorities are investigating the company, and that the Justice and Commerce Departments are also examining \"matters related to Megaspeed\", CNBC reports. Nvidia's shares rose more than 2% after the filing, then closed down more than 5% on 10 December in a broad sell-off of AI stocks.",
      angle: "The filing names the agencies but, as CNBC reports it, gives no outcome, so any effect on Nvidia would depend on what the investigations find.",
      tickers: ["NVDA"],
      committees: [
        { tk: "NVDA", m: "F000110", role: "Financial Services Committee", why: "Oversees the SEC, one of the agencies investigating Nvidia", short: "oversees the SEC" },
        { tk: "NVDA", m: "B001319", role: "Banking, Housing, and Urban Affairs Committee", why: "Oversees the SEC, and held the 3 December hearing on Nvidia chips reaching China", short: "oversees the SEC" },
        { tk: "NVDA", m: "M001157", role: "Foreign Affairs Committee", why: "Oversees export controls, which the Commerce Department's Megaspeed probe touches", short: "export controls" }
      ],
      sources: [
        { name: "CNBC, 10 Dec 2026: Dow drops 1,500 points for worst day since early November as Nvidia nears new 2026 low", url: "https://www.cnbc.com/2026/12/09/stock-market-today-live-updates.html" }
      ]
    },
    {
      id: "nvidia-china-hearing", date: "2026-12-03",
      title: "Nvidia's CEO faces a Senate hearing over chips reaching China",
      news: "Nvidia CEO Jensen Huang testified for about three hours before the Senate Banking Committee on 3 December about Nvidia chips reaching China. He acknowledged at least one instance of Nvidia chips found in China and said he believes computers are being smuggled with Nvidia chips. Chairman Tim Scott called the prospect of selling advanced chips to China a \"colossal\" mistake, and Elizabeth Warren said the hearing was \"the first step\" of an inquiry. Commerce Department rules tightening Chinese remote access to advanced Nvidia compute took effect on 19 November.",
      angle: "Tighter oversight and export rules could change how many Nvidia chips reach Chinese customers. Nvidia fell nearly 8% on 4 December; CNBC links that day's fall to a Semafor report that it expects to delay its 10-Q filing.",
      tickers: ["NVDA"],
      committees: [
        { tk: "NVDA", m: "B001319", role: "Banking, Housing, and Urban Affairs Committee", why: "Sits on the committee that held the hearing on chips reaching China", short: "held the hearing" },
        { tk: "NVDA", m: "K000389", role: "Select Committee on the CCP", why: "Its remit is US competition with China, which includes chip access", short: "China select panel" }
      ],
      sources: [
        { name: "CNBC, 3 Dec 2026: Six takeaways from Nvidia CEO Jensen Huang's Senate testimony", url: "https://www.cnbc.com/2026/12/03/jensen-huang-senate-testimony-takeaways.html" },
        { name: "CNBC, 3 Dec 2026: How the U.S. crackdown on China is reshaping the market for Nvidia's chips", url: "https://www.cnbc.com/2026/12/03/nvidia-china-chip-access-rules.html" },
        { name: "CNBC, 4 Dec 2026: Stock market today, live updates", url: "https://www.cnbc.com/2026/12/03/stock-market-today-live-updates.html" }
      ]
    },
    {
      id: "gov-stakes-oversight", date: "2026-11-11",
      title: "Democrats could scrutinise the government's company stakes",
      news: "CNBC reports that once Democrats take control of Congress in January, the administration's equity stakes in private companies could become a target for investigation. CATO Institute's tracker counts stakes in 14 companies by January 2026 and 41 by November 2026, and the government has not revealed a new one since the 3 November midterm election. The White House says it has made \"voluntary equity investments in willing companies\".",
      angle: "Intel (10% government stake) and MP Materials ($400M Pentagon deal) are two of the stakes the report names, so tougher oversight could matter for their shares.",
      tickers: ["INTC", "MP"],
      committees: [
        { tk: "INTC", m: "K000389", role: "Oversight and Government Reform Committee", why: "Investigates how the executive branch, which holds the stakes, operates", short: "executive oversight" }
      ],
      sources: [
        { name: "CNBC, 11 Nov 2026: How Democrats could snarl Trump administration stakes in private sector companies", url: "https://www.cnbc.com/2026/11/11/trump-company-equity-takes.html" }
      ]
    },
    {
      id: "f35-deal", date: "2026-10-22",
      title: "Lockheed agrees a 10-year F-35 deal with the Pentagon",
      news: "Lockheed Martin reached an initial agreement with the Pentagon to build 850 F-35 jets over 10 years at 156 a year, ending the yearly contract cycle. Its order backlog hit a record $292 billion and the stock rose about 9% on the deal and its results.",
      angle: "RTX's Pratt & Whitney makes the F-35's engine and Northrop Grumman builds part of its body, so a steady order book helps them too.",
      tickers: ["LMT", "RTX", "NOC"],
      committees: [
        { tk: "LMT", m: "C001123", role: "Armed Services Committee", why: "Oversees Pentagon programs, the F-35 among them", short: "oversees the F-35" },
        { tk: "LMT", m: "F000472", role: "Appropriations Committee", why: "Sets Pentagon spending, including jet purchases", short: "Pentagon spending" },
        { tk: "RTX", m: "B001236", role: "Appropriations Committee", why: "Sets Pentagon spending, including jet purchases", short: "Pentagon spending" }
      ],
      sources: [
        { name: "MarketScreener (Dow Jones), 22 Oct 2026: Lockheed Martin stock rises on F-35 framework deal with government, record backlog", url: "https://www.marketscreener.com/news/lockheed-martin-stock-rises-on-f-35-framework-deal-with-government-record-backlog-ce785cded88af523" },
        { name: "GuruFocus: Lockheed stock rises as Pentagon backs 850 F-35 jets", url: "https://www.gurufocus.com/news/9136340/lockheed-stock-rises-as-pentagon-backs-850-f35-jets" }
      ]
    },
    {
      id: "oil-spr", date: "2026-10-19",
      title: "US emergency oil reserve falls to its lowest since 1982",
      news: "The Strategic Petroleum Reserve fell to its lowest level since 1982 while oil stayed near $110 a barrel on Middle East and Russia–Ukraine worries. A smaller reserve leaves less to release if supply is cut, which tends to keep prices high.",
      angle: "High oil prices lift producers' profits. Congressional Democrats estimated in August that Trump's oil and gas stocks could be worth up to $61 million.",
      tickers: ["XOM", "CVX", "COP", "OXY"],
      committees: [
        { tk: "XOM", m: "K000383", role: "Energy and Natural Resources Committee", why: "Oversees the Strategic Petroleum Reserve", short: "oil reserve" },
        { tk: "XOM", m: "W000798", role: "Natural Resources Committee", why: "Oversees oil drilling on federal land and waters", short: "federal drilling" },
        { tk: "CVX", m: "W000798", role: "Natural Resources Committee", why: "Oversees oil drilling on federal land and waters", short: "federal drilling" },
        { tk: "COP", m: "M001157", role: "Foreign Affairs Committee", why: "Shapes Middle East and Russia policy, which drives oil prices", short: "Middle East policy" }
      ],
      sources: [
        { name: "Reuters, 19 Oct 2026: Oil stocks in US strategic petroleum reserve fall to lowest level since 1982", url: "https://news.google.com/search?q=Oil%20stocks%20in%20US%20strategic%20petroleum%20reserve%20fall%20to%20lowest%20level%20since%201982" },
        { name: "Yahoo Finance, 25 Aug 2026: Trump discloses over 1,000 new stock trades as Democrats highlight his profitable oil sector holdings", url: "https://finance.yahoo.com/markets/article/trump-discloses-over-1000-new-stock-trades-as-democrats-highlight-his-profitable-oil-sector-holdings-155232209.html" }
      ]
    },
    {
      id: "nuclear-dc", date: "2026-10-17",
      title: "US and Russia discuss joint nuclear-powered data centres",
      news: "Kirill Dmitriev, Putin's investment envoy, said at Russian Energy Week that the US and Russia are discussing joint data-centre projects, some possibly run on small nuclear power plants. Nothing is agreed, and he named US sanctions as the main obstacle.",
      angle: "Power and small-reactor companies could benefit if projects like this go ahead.",
      tickers: ["GEV", "CEG", "VST", "OKLO"],
      // members whose committee touches this story; m is the member's Bioguide id (only members whose filings show the stock)
      committees: [
        { tk: "GEV", m: "M001157", role: "Foreign Affairs Committee", why: "Shapes Russia sanctions policy, the deal's main obstacle", short: "Russia sanctions" },
        { tk: "GEV", m: "K000389", role: "Armed Services Committee", why: "Oversees the military, which is testing small nuclear reactors", short: "military reactors" },
        { tk: "CEG", m: "C001047", role: "Chair, Environment and Public Works Committee", why: "Oversees the Nuclear Regulatory Commission, which licenses reactors", short: "nuclear regulator" }
      ],
      sources: [
        { name: "TASS: Russia, US discuss joint data center projects (envoy)", url: "https://tass.com/economy/2203163" },
        { name: "Business Today, 18 Oct 2026: Russia in talks with US to power data centers with nuclear energy", url: "https://www.businesstoday.in/world/story/from-diesel-to-data-russia-in-talks-with-us-to-power-data-centers-with-nuclear-energy-562278-2026-10-18" },
        { name: "Techstrong IT: US and Russia explore joint data centers despite sanctions obstacles", url: "https://techstrong.it/featured/us-and-russia-explore-joint-data-centers-despite-sanctions-obstacles/" }
      ]
    },
    {
      id: "pharma-orphan", date: "2026-10-16",
      title: "Democrats: Trump's drug stocks grew in companies spared Medicare price talks",
      news: "A report from Joint Economic Committee Democrats says Trump's drug-company stocks rose from up to $1.7 million in 2024 to up to $56.2 million at the end of 2025. Up to $39.1 million is in companies that gained from the 2025 tax law's wider orphan-drug exemption from Medicare price negotiations, including Merck (Keytruda), Bristol Myers Squibb (Opdivo) and AbbVie. The White House says outside firms manage his portfolio.",
      angle: "The exemption delays or excludes some costly drugs from Medicare negotiation, which protects their prices.",
      tickers: ["MRK", "BMY", "ABBV"],
      committees: [
        { tk: "ABBV", m: "A000383", role: "Health, Education, Labor and Pensions Committee", why: "Oversees the FDA, which decides which drugs count as orphan drugs", short: "oversees the FDA" },
        { tk: "BMY", m: "A000383", role: "Health, Education, Labor and Pensions Committee", why: "Oversees the FDA, which decides which drugs count as orphan drugs", short: "oversees the FDA" },
        { tk: "BMY", m: "T000278", role: "Health, Education, Labor and Pensions Committee", why: "Oversees the FDA, which decides which drugs count as orphan drugs", short: "oversees the FDA" }
      ],
      sources: [
        { name: "AP via PBS NewsHour, 16 Oct 2026: Democrats say Trump increased investments in drugmakers that were given Medicare exemptions", url: "https://www.pbs.org/newshour/politics/democrats-say-trump-increased-investments-in-drugmakers-that-were-given-medicare-exemptions" },
        { name: "STAT, 16 Oct 2026: Pharmalittle", url: "https://www.statnews.com/pharmalot/2026/10/16/hhs-peptide-push-trump-pharma-stock-holdings/" }
      ]
    }
  ],
  deals: [
    {
      id: "helion", date: "2026-10-22", status: "Letter of intent (not final)",
      title: "Government to take a stake in fusion company Helion",
      center: { name: "Helion", sub: "Fusion power · private", value: "$15.5B (June 2026 valuation)" },
      tiles: [{ label: "US gov't stake in GFS", stake: { tk: "GFS", shares: 9907399, price: 37.85, date: "2026-09-03" } }],
      summary: "The Commerce Department signed a letter of intent to put up to $175M of CHIPS research money into Helion over three years, in return for a non-voting equity stake, for power-electronics chips used in fusion machines. Helion adds $50M of its own. The stake only starts once a final agreement is signed.",
      inflows: [
        { name: "Dept. of Commerce", amount: "up to $175M", note: "CHIPS R&D funding, paid as equity", kind: "gov" },
        { name: "Sam Altman", amount: "~⅓ owner", note: "OpenAI CEO; said in court he owns about a third; left Helion's board in March 2026", kind: "person" },
        { name: "Peter Thiel", amount: "investor", note: "via Mithril Capital, an existing investor in the 2021 round", kind: "person" },
        { name: "SoftBank and others", amount: "$425M + $465M", note: "2025 Series F and June 2026 Series G rounds", kind: "company" }
      ],
      links: [
        { tk: "MSFT", role: "Buys 50 MW", note: "Agreed in 2023 to buy power from Helion's first plant (target 2028)" },
        { tk: "CEG", role: "Sells the power", note: "Constellation agreed to market and deliver Helion's power to Microsoft" },
        { tk: "GFS", role: "Chip R&D (unconfirmed)", note: "Named as a chip R&D partner in the r/TrumpsTrades post; not confirmed by Helion or GlobalFoundries. The government owns GFS shares" }
      ],
      trump: ["MSFT", "CEG", "GFS"],
      sources: [
        { name: "GeekWire: Helion lines up potential $175M CHIPS award", url: "https://www.geekwire.com/2026/fusion-startup-helion-lines-up-potential-175m-chips-award-to-develop-advanced-semiconductors/" },
        { name: "Pulse 2.0: Helion signs LOI for up to $175M", url: "https://pulse2.com/helion-signs-loi-for-up-to-175-million-in-chips-act-funding-supporting-225-million-semiconductor-investment/" },
        { name: "GeekWire: Altman's Helion stake (about a third)", url: "https://www.geekwire.com/2026/openai-ceo-sam-altmans-stake-in-helion-energy-draws-scrutiny-in-musk-trial-and-on-capitol-hill/" },
        { name: "Goodwin: Helion's 2021 $500M Series E (Mithril an existing investor)", url: "https://www.goodwinlaw.com/en/news-and-events/news/2021/11/11_08-helion-completes-500m-series-e-financing" },
        { name: "r/TrumpsTrades post", url: "https://www.reddit.com/r/TrumpsTrades/comments/1xdnm39/trump_administration_plans_175m_investment_in/" }
      ]
    },
    {
      id: "gfs", date: "2026-09-03", status: "Done (September); second stake agreed in October",
      title: "Government becomes a GlobalFoundries shareholder",
      center: { name: "GlobalFoundries", sub: "US chipmaker · GFS", tk: "GFS" },
      summary: "As the equity part of a CHIPS research award of up to $375M for a secure US quantum-chip foundry, Commerce received 9.9M GlobalFoundries shares at $37.85 (about 1%). In October it agreed to take about 4% more, alongside Japan's plan to put up to $21B into two New York chip plants run by GlobalFoundries.",
      inflows: [
        { name: "Dept. of Commerce", amount: "9.9M shares at $37.85", note: "≈$375M, about 1% (3 Sep 2026). Commerce has moved to register these shares for resale; the earliest sale is about early 2027", kind: "gov", stake: { tk: "GFS", shares: 9907399, price: 37.85, date: "2026-09-03" } },
        { name: "Dept. of Commerce", amount: "+≈4% stake", note: "Agreed 14 Oct 2026; terms not disclosed", kind: "gov" },
        { name: "Japan", amount: "up to $21B", note: "Two New York fabs, co-owned with the US government", kind: "gov" }
      ],
      links: [
        { tk: "GFS", role: "The company", note: "Runs the new fabs and the quantum foundry" }
      ],
      trump: ["GFS"],
      sources: [
        { name: "Crypto Briefing: Commerce files to sell its 9.91M GFS shares", url: "https://cryptobriefing.com/commerce-department-globalfoundries-shares-sale/" },
        { name: "Cleary Gottlieb: GlobalFoundries share issuance to Commerce", url: "https://www.clearygottlieb.com/news-and-insights/news-listing/globalfoundries-in-issuance-of-ordinary-shares-to-us-department-of-commerce" },
        { name: "Korea Times: Japan to invest up to $21B in GlobalFoundries-run fabs", url: "https://www.koreatimes.co.kr/world/20261014/japan-to-invest-up-to-21-billion-in-two-us-chip-factories-to-be-run-by-globalfoundries" },
        { name: "TradeZero: administration doubles its GlobalFoundries stake", url: "https://tradezero.com/blog/trump-administration-doubles-its-equity-stake-in-globalfoundries" }
      ]
    },
    {
      id: "openai", date: "2025-09-22", status: "Agreed in stages (2025)",
      title: "The AI money circle around OpenAI",
      center: { name: "OpenAI", sub: "ChatGPT maker · private" },
      summary: "Money goes round in a circle: Nvidia invests in OpenAI, which buys Nvidia chips; AMD gives OpenAI the right to buy up to about 10% of AMD as OpenAI buys AMD chips; Oracle and CoreWeave rent OpenAI computing power that runs on Nvidia chips, and Nvidia owns part of CoreWeave. Critics compare it to the vendor financing before the dot-com crash.",
      inflows: [
        { name: "Nvidia", amount: "up to $100B", note: "Invested as OpenAI builds 10 GW of data centres", kind: "company" },
        { name: "Microsoft", amount: "~27% owner", note: "After OpenAI's 2025 restructuring", kind: "company" },
        { name: "SoftBank", amount: "$40B+", note: "Led OpenAI's 2025 funding round; Stargate partner", kind: "company" }
      ],
      links: [
        { tk: "NVDA", role: "Sells chips", note: "OpenAI's data centres are built on Nvidia chips" },
        { tk: "AMD", role: "6 GW of chips", note: "OpenAI can earn warrants for up to 160M AMD shares" },
        { tk: "ORCL", role: "Rents computing", note: "Reported ~$300B, 5-year contract (Stargate)" },
        { tk: "CRWV", role: "Rents computing", note: "Contracts worth over $22B; Nvidia owns part of CoreWeave" },
        { tk: "MSFT", role: "Owner + cloud", note: "Biggest outside owner and cloud partner" }
      ],
      trump: ["NVDA", "AMD", "ORCL", "CRWV", "MSFT"],
      sources: [
        { name: "The Register: AI's trillion-dollar deal wheel", url: "https://www.theregister.com/2025/11/04/the_circular_economy_of_ai/" },
        { name: "Morningstar: what are circular AI chip deals?", url: "https://global.morningstar.com/en-gb/stocks/what-are-circular-ai-chip-deals-should-investors-be-worried" },
        { name: "BNN Bloomberg: CoreWeave expands OpenAI pact", url: "https://www.bnnbloomberg.ca/business/2025/09/25/coreweave-expands-openai-pact-with-new-us65-billion-contract-sees-the-quarter-of-diversification/" }
      ]
    },
    {
      id: "intel", date: "2025-08-22", status: "Done (August–September 2025)",
      title: "The government buys 10% of Intel",
      center: { name: "Intel", sub: "US chipmaker · INTC", tk: "INTC" },
      summary: "The US government turned $8.9B of CHIPS Act grants into about 433M Intel shares at $20.47, a 9.9% stake. SoftBank bought $2B of shares days earlier, and Nvidia bought $5B of shares in September and agreed to design chips with Intel.",
      inflows: [
        { name: "US government", amount: "$8.9B for 9.9%", note: "433M shares at $20.47 (22 Aug 2025)", kind: "gov", stake: { tk: "INTC", shares: 433300000, price: 20.47, date: "2025-08-22" } },
        { name: "Nvidia", amount: "$5B", note: "Shares at $23.28; joint chip design (Sep 2025)", kind: "company", stake: { tk: "INTC", shares: 214776632, price: 23.28, date: "2025-09-18" } },
        { name: "SoftBank", amount: "$2B", note: "Shares at $23 (Aug 2025)", kind: "company", stake: { tk: "INTC", shares: 86956521, price: 23.0, date: "2025-08-18" } }
      ],
      links: [
        { tk: "INTC", role: "The company", note: "Uses the money for US chip factories" },
        { tk: "NVDA", role: "Partner", note: "Nvidia chips paired with Intel processors" }
      ],
      trump: ["INTC", "NVDA"],
      sources: [
        { name: "Quartz: the companies the government owns stakes in", url: "https://qz.com/trump-government-stake-intel-us-steel-investment-companies" },
        { name: "XTB: the government takes stakes in Intel, MP Materials and more", url: "https://www.xtb.com/sca-en/market-analysis/news-and-research/is-the-united-states-copying-china-the-government-takes-stakes-in-intel-mp-materials-and-more" }
      ]
    },
    {
      id: "mp", date: "2025-07-10", status: "Done (July 2025)",
      title: "The Pentagon becomes the biggest owner of America's rare-earth miner",
      center: { name: "MP Materials", sub: "Rare-earth magnets · MP", tk: "MP" },
      summary: "The Defense Department bought $400M of MP Materials stock (about 15%, the largest stake), guaranteed a minimum price for its rare earths for 10 years and agreed to buy all the magnets from a new factory, to cut reliance on China. Apple then signed a $500M deal for US-made magnets.",
      inflows: [
        { name: "Dept. of Defense", amount: "$400M ≈15%", note: "Preferred stock convertible at $30.03; 10-year price floor", kind: "gov", stake: { tk: "MP", shares: 13320013, price: 30.03, date: "2025-07-10" } },
        { name: "JPMorgan + Goldman", amount: "$1B", note: "Loans for the new magnet factory", kind: "company" },
        { name: "Apple", amount: "$500M", note: "Long-term order for US-made magnets (Jul 2025)", kind: "company" }
      ],
      links: [
        { tk: "MP", role: "The company", note: "Only US rare-earth mine (Mountain Pass, California)" },
        { tk: "AAPL", role: "Customer", note: "Buys magnets for its devices" }
      ],
      trump: ["MP", "AAPL"],
      sources: [
        { name: "Quartz: the companies the government owns stakes in", url: "https://qz.com/trump-government-stake-intel-us-steel-investment-companies" },
        { name: "CNN (via WRAL): Uncle Sam is outperforming the S&P 500", url: "https://www.wral.com/uncle-sam-is-outperforming-the-s-p-500/22250231/" }
      ]
    },
    {
      id: "lac", date: "2025-10-01", status: "Done (October 2025)",
      title: "A stake in America's biggest lithium mine",
      center: { name: "Lithium Americas", sub: "Thacker Pass lithium · LAC", tk: "LAC" },
      summary: "In return for reworking a $2.26B Energy Department loan, the government took warrants for 5% of Lithium Americas and 5% of its Thacker Pass mine venture in Nevada, where General Motors is a partner.",
      inflows: [
        { name: "Dept. of Energy", amount: "5% + 5%", note: "Of the company and of the Thacker Pass venture", kind: "gov" },
        { name: "General Motors", amount: "partner", note: "Owns part of Thacker Pass; buys the lithium", kind: "company" }
      ],
      links: [
        { tk: "LAC", role: "The company", note: "Building the Thacker Pass mine" },
        { tk: "GM", role: "Customer + partner", note: "Lithium for its electric-car batteries" }
      ],
      trump: ["GM"],
      sources: [
        { name: "Quartz: the companies the government owns stakes in", url: "https://qz.com/trump-government-stake-intel-us-steel-investment-companies" }
      ]
    },
    {
      id: "tmq", date: "2025-10-06", status: "Done (October 2025)",
      title: "10% of a copper miner, and a road to reach it",
      center: { name: "Trilogy Metals", sub: "Alaska copper · TMQ", tk: "TMQ" },
      summary: "The government took about 10% of Trilogy Metals (plus warrants) for about $35.6M, alongside approving the Ambler Road that opens Alaska's copper and cobalt district.",
      inflows: [
        { name: "US government", amount: "$35.6M ≈10%", note: "Plus warrants for 7.5% more", kind: "gov" }
      ],
      links: [
        { tk: "TMQ", role: "The company", note: "Copper and zinc projects in Alaska's Ambler district" }
      ],
      trump: [],
      sources: [
        { name: "Quartz: the companies the government owns stakes in", url: "https://qz.com/trump-government-stake-intel-us-steel-investment-companies" },
        { name: "CNN (via WRAL): Uncle Sam is outperforming the S&P 500", url: "https://www.wral.com/uncle-sam-is-outperforming-the-s-p-500/22250231/" }
      ]
    }
  ]
};
