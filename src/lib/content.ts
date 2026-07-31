// PLACEHOLDER CONTENT — swap in real figures, contact details, and testimonials before launch.

export const contact = {
  phoneDisplay: "(248) 264-3845",
  phoneHref: "+12482643845",
  email: "info@capitalfundai.com",
  addressLine1: "23211 Ryan Rd, Ste E",
  addressLine2: "Warren, MI 48091",
};

export const stats = [
  { value: "$180M+", label: "Funded to small and medium-sized businesses" },
  { value: "11,400+", label: "Businesses evaluated for capital" },
  { value: "24 hrs", label: "Average time to a funding decision" },
];

export type Program = {
  slug: string;
  name: string;
  summary: string;
  detail: string;
  range: string;
};

export const programs: Program[] = [
  {
    slug: "equipment-financing",
    name: "Equipment Financing",
    summary:
      "Bring in the equipment and technology your business needs without tying up cash reserves.",
    detail:
      "Spread the cost of vehicles, machinery, or technology over time, with the equipment itself securing the loan.",
    range: "$10,000 – $1,000,000",
  },
  {
    slug: "traditional-financing",
    name: "Traditional Business Financing",
    summary:
      "A lump-sum loan with a fixed term and predictable payments — one of the most common ways to fund growth.",
    detail:
      "Best for a defined project or expansion where you know the total cost up front and want a fixed repayment schedule.",
    range: "$25,000 – $2,000,000",
  },
  {
    slug: "line-of-credit",
    name: "Business Line of Credit",
    summary:
      "Draw capital on your terms, only pay interest on what you use, and reuse the line as you repay it.",
    detail:
      "Built for businesses that need standing access to cash for recurring expenses, payroll gaps, or opportunistic buys.",
    range: "$10,000 – $500,000",
  },
  {
    slug: "merchant-cash-advance",
    name: "Merchant Cash Advance",
    summary:
      "An advance against future receivables, repaid as a fixed percentage of daily sales.",
    detail:
      "Approval leans on revenue, not credit score — funding often lands within 24–48 hours of a signed offer.",
    range: "$5,000 – $500,000",
  },
  {
    slug: "working-capital",
    name: "Working Capital",
    summary:
      "Keep the lights on and the doors open — capital sized to your day-to-day operating needs.",
    detail:
      "Flexible terms from 3 to 24 months, structured around the cash flow patterns of your specific industry.",
    range: "$5,000 – $350,000",
  },
];

export const whyUs = [
  "Funding does not depend on your personal credit score.",
  "No collateral required on most funding products.",
  "Flexible terms ranging from 3 to 24 months.",
  "Approvals with minimal paperwork — often same-day.",
  "Underwriting model draws on data most lenders never look at.",
];

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Apply online",
    description:
      "Give us your business and ownership information. Most applicants finish in about 5 minutes.",
  },
  {
    index: "02",
    title: "Get a decision",
    description:
      "Our underwriting model scores your application against data from dozens of sources; a specialist reviews the result within 24 hours.",
  },
  {
    index: "03",
    title: "Get funded",
    description:
      "Sign your documents electronically and funds are sent directly to your business checking account.",
  },
];

export type Industry = {
  name: string;
  blurb: string;
};

export const industries: Industry[] = [
  { name: "Manufacturing", blurb: "Cash flow to cover the gap between production and payment." },
  { name: "Business Services", blurb: "Capital to keep client commitments on schedule." },
  { name: "Trucking & Freight", blurb: "Funding for fleet, fuel, and fluctuating fuel costs." },
  { name: "Retail", blurb: "Inventory financing timed to seasonal demand." },
  { name: "Restaurants", blurb: "Working capital for staffing, supply, and renovation." },
  { name: "Auto Dealerships", blurb: "Floorplan and operating capital for lot turnover." },
  { name: "Medical & Dental", blurb: "Equipment and expansion financing for practices." },
  { name: "Liquor Stores", blurb: "Steady capital access through economic cycles." },
  { name: "Hotels & Motels", blurb: "Renovation and seasonal cash flow financing." },
  { name: "Distribution & Wholesale", blurb: "Capital to bridge supply chain payment terms." },
  { name: "Construction", blurb: "Funding for equipment, crews, and project mobilization." },
  { name: "Beauty & Spa", blurb: "Capital for build-out, inventory, and staffing." },
  { name: "Bars & Nightlife", blurb: "Working capital for inventory and event costs." },
  { name: "Auto Repair", blurb: "Equipment financing and day-to-day working capital." },
  { name: "Sporting Goods", blurb: "Inventory financing to compete on selection." },
  { name: "Real Estate Management", blurb: "Capital for logistics, staffing, and upkeep." },
  { name: "Home Services", blurb: "Fast capital for trucks, tools, and crews." },
  { name: "Aerospace Services", blurb: "Financing for certified equipment and compliance costs." },
  { name: "Commercial Cleaning", blurb: "Working capital to staff up for new contracts." },
  { name: "Convenience Stores", blurb: "Inventory and equipment financing for quick turnover." },
  { name: "Electronics", blurb: "Capital to keep pace with inventory turnover cycles." },
  { name: "Fitness", blurb: "Equipment and expansion financing for studios and gyms." },
  { name: "Furniture", blurb: "Inventory financing for showroom and warehouse stock." },
  { name: "Gas Stations", blurb: "Working capital where traditional lenders often pass." },
];

export type Testimonial = {
  quote: string;
  name: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We had funds in our account two days after applying. The underwriting felt like it actually understood our business, not just our credit score.",
    name: "Dana Whitfield",
    company: "Summit Accounting Solutions",
  },
  {
    quote:
      "No collateral, no mountain of paperwork. We financed a full equipment upgrade in under a week.",
    name: "Marco Reyes",
    company: "Green Meadows Landscaping",
  },
  {
    quote:
      "Our specialist walked us through every option before we signed anything. It never felt like a sales pitch.",
    name: "Priya Anand",
    company: "Mosaic Woodworking",
  },
  {
    quote:
      "The working capital line smoothed out our slow season. Draw it down, pay it back, draw it again — exactly what we needed.",
    name: "Ken Osei",
    company: "Best Choice Roofing",
  },
];

export const clientWordmarks = [
  "Summit Accounting",
  "Green Meadows",
  "Mosaic Woodworking",
  "Best Choice Roofing",
  "Global Neighborhood Co.",
  "Game On LLC",
  "Exquisite Experiences",
  "Life Empowerment Inc.",
];

export const nav = [
  { label: "Programs", href: "#programs" },
  { label: "Industries", href: "#industries" },
  { label: "How It Works", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
];
