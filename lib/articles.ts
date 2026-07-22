export type Article = {
  id: string;
  title: string;
  dek: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  premium?: boolean;
  body: string[];
};

const img = (seed: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const publicArticles: Article[] = [
  {
    id: "global-markets-rally",
    title: "Global markets rally as central banks signal a softer path",
    dek: "Investors welcomed dovish commentary from policymakers in Frankfurt and Washington, sending equities to fresh highs.",
    category: "Markets",
    author: "Elena Marsh",
    date: "Jul 21, 2026",
    readTime: "4 min read",
    image: img("photo-1559526324-4b87b5e36e44"),
    body: [
      "Equity markets climbed for a third consecutive session as investors parsed a batch of central bank communications suggesting a measured pace of policy easing through the second half of the year.",
      "Analysts cautioned that the rally remains narrow, concentrated in a handful of large-cap technology names, and that breadth will need to improve for the move to be sustained into the autumn.",
    ],
  },
  {
    id: "climate-summit-opens",
    title: "Climate summit opens in Nairobi with ambitious finance pledges",
    dek: "Delegates from 140 countries convened to negotiate a new framework for climate adaptation financing.",
    category: "World",
    author: "Kwame Osei",
    date: "Jul 20, 2026",
    readTime: "6 min read",
    image: img("photo-1466611653911-95081537e5b7"),
    body: [
      "The two-week summit opened with a keynote from the UN Secretary-General urging wealthy nations to triple their adaptation funding commitments before 2030.",
    ],
  },
  {
    id: "ai-regulation-europe",
    title: "Europe finalizes landmark AI oversight regime",
    dek: "The new rules impose tiered obligations on model developers and deployers across the single market.",
    category: "Technology",
    author: "Marta Ruiz",
    date: "Jul 19, 2026",
    readTime: "5 min read",
    image: img("photo-1518770660439-4636190af475"),
    body: [
      "After eighteen months of trilogue negotiations, EU institutions reached final agreement on a comprehensive framework governing the development and deployment of general-purpose AI systems.",
    ],
  },
  {
    id: "cycling-tour-finale",
    title: "A dramatic finale reshapes the Grand Tour standings",
    dek: "A last-kilometer attack in the Pyrenees flipped the general classification with two stages remaining.",
    category: "Sports",
    author: "Julien Petit",
    date: "Jul 18, 2026",
    readTime: "3 min read",
    image: img("photo-1517649763962-0c623066013b"),
    body: [
      "The peloton splintered on the final climb as the young Colombian rider launched a decisive attack that opened a ninety-second gap by the summit.",
    ],
  },
];

export const premiumArticles: Article[] = [
  {
    id: "inside-fed-transcripts",
    title: "Inside the transcripts: what the Fed said behind closed doors",
    dek: "A months-long investigation into unpublished staff memos reveals divisions on the pace of quantitative tightening.",
    category: "Investigation",
    author: "Priya Anand",
    date: "Jul 22, 2026",
    readTime: "14 min read",
    image: img("photo-1526304640581-d334cdbbf45e"),
    premium: true,
    body: [
      "For six months, this newsroom filed freedom-of-information requests, cross-referenced calendars, and interviewed twenty-three current and former officials to reconstruct the deliberations that shaped the Federal Reserve's balance-sheet strategy.",
      "The picture that emerges is one of a policy committee more divided than public statements have suggested, with staff economists repeatedly warning that the announced runoff pace risked destabilizing money markets.",
      "This article is available to Ledger Premium subscribers. Continue reading with a subscription.",
    ],
  },
  {
    id: "supply-chain-deepdive",
    title: "The new geography of semiconductors: an exclusive dataset",
    dek: "We mapped every fabrication plant announced since 2022. The result: a supply chain being redrawn in real time.",
    category: "Data",
    author: "Chen Wei",
    date: "Jul 21, 2026",
    readTime: "18 min read",
    image: img("photo-1518770660439-4636190af475"),
    premium: true,
    body: [
      "Our team assembled a proprietary dataset covering 214 semiconductor facilities announced or under construction across 27 countries.",
    ],
  },
  {
    id: "long-read-arctic",
    title: "The long thaw: dispatches from a warming Arctic",
    dek: "A three-part narrative from the Svalbard archipelago, where researchers race to document a vanishing ecosystem.",
    category: "Long Read",
    author: "Ingrid Sørensen",
    date: "Jul 20, 2026",
    readTime: "22 min read",
    image: img("photo-1454789548928-9efd52dc4031"),
    premium: true,
    body: [
      "The helicopter cleared the ridge and the glacier came into view — a river of ice split by a widening seam of meltwater.",
    ],
  },
  {
    id: "premium-earnings",
    title: "Earnings preview: the twelve companies that will define the quarter",
    dek: "Our analysts break down the setups, the whisper numbers, and the options market's implied moves.",
    category: "Markets",
    author: "Elena Marsh",
    date: "Jul 19, 2026",
    readTime: "11 min read",
    image: img("photo-1590283603385-17ffb3a7f29f"),
    premium: true,
    body: [
      "The coming two weeks will bring results from twelve companies that together account for a quarter of index earnings.",
    ],
  },
];
