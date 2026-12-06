// The projects shown large in a carousel above the recent projects list,
// in order.

export type FeaturedProject = {
  title: string;
  /** When it was built, as "YYYY-MM"; the page shows the year. */
  date: string;
  description: string;
  /** The main languages, frameworks and libraries it was built with */
  tools?: string[];
  /** The first is shown as the main button */
  links: { label: string; href: string }[];
  /** A screenshot under public/, shown on the right and linking to `href` */
  image: {
    src: string;
    alt: string;
    href: string;
    /** Taller than wide: shown at the card's full height */
    portrait?: boolean;
  };
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "pluribus",
    date: "2026-11",
    description:
      "A lending platform on Solana that lets you collateralize across every asset type, including your own concentrated liquidity (CLP) positions. We built it at the University Blockchain Conference's hackathon, where it took 1st place overall in the DeFi track and also won Best Use of Solana. We competed against 250+ other teams and took home $3.5k in prizes.",
    tools: [
      "Rust",
      "Anchor",
      "Solana",
      "TypeScript",
      "Next.js",
      "React",
      "Pyth",
      "QuickNode Streams",
      "Orca",
      "Raydium",
      "Meteora",
    ],
    links: [
      { label: "Visit pluribus.finance ↗", href: "https://pluribus.finance" },
      { label: "Devpost ↗", href: "https://devpost.com/software/plurbius" },
    ],
    image: {
      src: "/projects/pluribus/art.webp",
      alt: "The pluribus landing page: “Borrow against everything you hold,” beside a portfolio of SOL, JitoSOL, an LP, NVDAx, BONK and USDC drawn as a grid",
      href: "https://pluribus.finance",
    },
  },
  {
    title: "Pet Cam",
    date: "2026-08",
    description:
      "AI pet monitor for a cat and a bunny that lets you draw zones and set rules, and automatically clips what they get up to. Our cat kept breaking into our bunny's playpen, so we captured 90,000 frames and trained a detector that runs locally on our Mac mini for virtually no cost. Now, when our cat gets into the playpen, we get a notification and the camera yells at him through its speaker.",
    tools: ["YOLO", "OpenCV", "FastAPI", "MongoDB", "Next.js", "Swift"],
    links: [
      {
        label: "Demo ▶",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7525598438600790016/",
      },
      {
        label: "See Clips Here ↗",
        href: "https://dylans-mac-mini.tail70e062.ts.net:8443/timeline",
      },
      { label: "Code ↗", href: "https://github.com/ashwinjain/pet-cam" },
    ],
    // A frame from the intro video, just after the alert fires, with the
    // detector's boxes drawn in
    image: {
      src: "/projects/pet-cam/art.jpg",
      alt: "The cat and the bunny inside the playpen, each boxed and labelled by the detector, under a “Cat in playpen for 2 s” alert from Pet Cam",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7525598438600790016/",
      portrait: true,
    },
  },
];
