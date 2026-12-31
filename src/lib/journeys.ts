/**
 * Before → after pair for each case-study thumbnail.
 * Every figure comes from the matching entry in case-studies.ts or its screenshot.
 */
export type Journey = {
  /** Thumbnail colour for the "after" side. */
  tone: string;
  /** Ad creative made for this client. Falls back to the account screenshot. */
  photo?: { src: string; width: number; height: number };
  /** Share of the screenshot to trim from the top, for browser tabs and account details. */
  trim?: number;
  from: [value: string, label: string];
  to: [value: string, label: string];
  change: string;
  /** One bold line about the result, shown inside the box on the home page. */
  win?: string;
  /** The words in that line to highlight, and the colour they take on a dark label. */
  mark?: [words: string, color: string];
};

export const journeys: Record<string, Journey> = {
  "kimith-athleisure": {
    tone: "#f4e04d",
    photo: { src: "/portfolio/creative/kimith-limoncello.jpg", width: 815, height: 1024 },
    from: ["$106.60", "per sale, before me"],
    to: ["$44.29", "per sale, over five weeks"],
    change: "Switched off four of seven campaigns and put the money behind the other three.",
    win: "Cut the cost of a sale from $106 to $44 in five weeks.",
    mark: ["$44", "#8cc4ee"],
  },
  "performance-ac-home-services": {
    tone: "#8cc4ee",
    photo: { src: "/portfolio/creative/performance-ac-technicians.jpg", width: 1024, height: 1022 },
    from: ["$370+", "per booking, ads I paused"],
    to: ["$139", "per booking, ads I kept"],
    change: "Scored every ad on booked appointments instead of form fills.",
    win: "Moved the budget from $370 to $139 bookings in seven weeks.",
    mark: ["$139", "#f4e04d"],
  },
  "wojo-media-investor-education": {
    tone: "#ff9f80",
    from: ["$36.4K", "spent on ads"],
    to: ["$150.1K", "in program sales"],
    change: "Traced all 28 sales back to the ads that started them.",
    win: "Turned $36.4K in ads into $150.1K in program sales in 30 days.",
    mark: ["$150.1K", "#f4e04d"],
  },
  "the-lovery-jewelry": {
    tone: "#f3b6c6",
    from: ["$385", "per order, week 1"],
    to: ["$162", "per order, week 16"],
    change: "Showed shoppers the exact pieces they had already looked at.",
    win: "Cut the cost of a jewelry order from $385 to $162 in 16 weeks.",
    mark: ["$162", "#a5d86e"],
  },
  "keto-food-google-search": {
    tone: "#a5d86e",
    from: ["CA$21K", "spent on Search"],
    to: ["CA$633K", "in sales"],
    change: "Protected the brand name, then kept only the keywords that paid back.",
    win: "Turned CA$21K of Google Ads into CA$633K in sales.",
    mark: ["CA$633K", "#f79cbd"],
  },
  "training-school-google-search": {
    tone: "#f7b944",
    trim: 0.14,
    from: ["35,238", "clicks"],
    to: ["4,269", "course enquiries"],
    change: "Gave each course line its own Search campaign and budget.",
  },
  "skincare-7x": {
    tone: "#ffc2a1",
    from: ["1.8X", "return on static ads"],
    to: ["6.6X", "return on video ads"],
    change: "Tested eight ads side by side, then moved 90% of the budget to four videos.",
  },
  "beauty-catalog-20x": {
    tone: "#f79cbd",
    from: ["$3.5K", "spent on ads"],
    to: ["$70.6K", "in sales"],
    change: "Dropped the engagement campaigns and advertised the whole catalog.",
  },
  "fashion-summer-scale": {
    tone: "#bcaaf4",
    from: ["$65.6K", "spent on ads"],
    to: ["$361K", "in sales"],
    change: "Scaled step by step, with 91% of the budget going to new buyers.",
  },
  "premium-apparel-440-aov": {
    tone: "#d3c5ab",
    from: ["$21.1K", "spent on ads"],
    to: ["$116.8K", "in sales"],
    change: "Tested audiences until one could support a $440 order.",
  },
  "two-year-store-53x": {
    tone: "#84d6c6",
    from: ["119", "campaigns tested"],
    to: ["53.71X", "return on the best one"],
    change: "Kept refreshing the ads for a client who stayed more than two years.",
  },
  "eu-dtc-8294-orders": {
    tone: "#a3baf7",
    from: ["€43.7K", "spent on ads"],
    to: ["€202K", "in sales"],
    change: "Tested hooks until clicks cost €0.15, then fixed the leaks in the funnel.",
  },
};

/** Search result titles, short enough to show in full. */
export const caseTitles: Record<string, string> = {
  "kimith-athleisure": "KIMITH Meta Ads Case Study: $106 to $44 per Sale",
  "performance-ac-home-services": "HVAC Meta Ads Case Study: 447 Booked Appointments",
  "wojo-media-investor-education": "High-Ticket Lead Gen Case Study: $150K in 30 Days",
  "the-lovery-jewelry": "Fine Jewelry Meta Ads Case Study: $385 to $162 per Order",
  "keto-food-google-search": "Meal Delivery Google Ads Case Study: CA$633K in Sales",
  "training-school-google-search": "Training School Google Ads Case Study: 4,269 Enquiries",
  "skincare-7x": "Skincare Meta Ads Case Study: $11.5K to $80.5K in Sales",
  "beauty-catalog-20x": "Beauty Catalog Ads Case Study: 20.15X ROAS",
  "fashion-summer-scale": "Apparel Meta Ads Case Study: $361K in One Summer",
  "premium-apparel-440-aov": "Premium Apparel Ads Case Study: $440 Orders at 5.53X",
  "two-year-store-53x": "E-commerce Ads Case Study: $196K Managed Over 2 Years",
  "eu-dtc-8294-orders": "DTC Ads Case Study: 8,294 Orders at €5.27 Each",
};
