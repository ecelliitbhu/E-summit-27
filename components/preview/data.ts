export type EventCard = {
  title: string;
  mark: [string, string?];
  icon: "pitch" | "expo" | "junction" | "talks" | "gambit" | "case" | "crucible" | "design" | "verse" | "adventure" | "forge" | "verdict" | "tesseract" | "shipwreck";
  description: string;
  website: string;
  register: string;
};

export const EVENTS: EventCard[] = [
  {
    title: "Million Dollar Pitch",
    mark: ["MILLION", "DOLLAR PITCH"],
    icon: "pitch",
    description: "From rigorous screening to Demo Day, Million Dollar Pitch connects standout startups with serious investors.",
    website: "/milliondollarpitch",
    register: "/milliondollarpitch",
  },
  {
    title: "Startup Expo",
    mark: ["STARTUP", "EXPO"],
    icon: "expo",
    description: "Two days on Rajputana Ground. Set up a stall and demo your product to the whole summit.",
    website: "/startup-expo",
    register: "/payment?type=StartupExpo",
  },
  {
    title: "Startup Junction",
    mark: ["STARTUP", "JUNCTION"],
    icon: "junction",
    description: "The summit on the road, with editions in Delhi, Mumbai and Bangalore.",
    website: "/SJ",
    register: "/SJ",
  },
  {
    title: "Talks and Panels",
    mark: ["TALKS", "& PANELS"],
    icon: "talks",
    description: "Keynotes, fireside chats and panels on AI, gaming, venture capital and a Shark Tank panel.",
    website: "/guest-talks",
    register: "/payment?type=esummit",
  },
  {
    title: "The Founder’s Gambit",
    mark: ["FOUNDER’S", "GAMBIT"],
    icon: "gambit",
    description: "A decision-driven startup simulation where every choice shapes your venture’s future.",
    website: "/events",
    register: "/events",
  },
  {
    title: "Case X",
    mark: ["CASE X"],
    icon: "case",
    description: "A fast-paced case study where teams solve real startup challenges with bold ideas.",
    website: "/events",
    register: "/events",
  },
  {
    title: "Innovation Crucible",
    mark: ["INNOVATION", "CRUCIBLE"],
    icon: "crucible",
    description: "A deep-tech challenge blending technology evaluation, IP strategy and high-stakes pitching.",
    website: "/events",
    register: "/events",
  },
  {
    title: "Design Rush",
    mark: ["DESIGN", "RUSH"],
    icon: "design",
    description: "A UI/UX competition turning real startup challenges into working digital experiences.",
    website: "/events",
    register: "/events",
  },
  {
    title: "Venture Verse",
    mark: ["VENTURE", "VERSE"],
    icon: "verse",
    description: "A VC challenge where participants evaluate startups and make investment decisions.",
    website: "/events",
    register: "/events",
  },
  {
    title: "AdVenture",
    mark: ["ADVENTURE"],
    icon: "adventure",
    description: "A branding challenge built on creativity and strategic marketing.",
    website: "/events",
    register: "/events",
  },
  {
    title: "Fusion Forge",
    mark: ["FUSION", "FORGE"],
    icon: "forge",
    description: "Design a hybrid product and present a two-slide plan: purpose, pricing, promotion and audience.",
    website: "/events",
    register: "/events",
  },
  {
    title: "Verdict Arena",
    mark: ["VERDICT", "ARENA"],
    icon: "verdict",
    description: "A challenge where startups meet global law and strategy.",
    website: "/events",
    register: "/events",
  },
];

export type Person = { name: string; role: string; photo: string };

export const INVESTORS: Person[] = [
  { name: "Deepak Gupta", role: "General Partner, WEH Ventures", photo: "/presentspeaker/deepakgupta.png" },
  { name: "Saurabh Singh", role: "General Partner, Trifecta Capital", photo: "/presentspeaker/saurabhsingh.png" },
  { name: "Sahil Makkar", role: "Partner, India Quotient", photo: "/presentspeaker/sahilmakkar.png" },
  { name: "Rajesh Mane", role: "Co-founder and Managing Partner, Spotlight", photo: "/presentspeaker/rajeshmane.png" },
  { name: "Chinmaya Sharma", role: "Partner, Info Edge Ventures", photo: "/presentspeaker/chinmaya.jpg" },
  { name: "Amit Somani", role: "Managing Partner, Prime Venture Partners", photo: "/pastspeaker/Amit Somani.jpg" },
  { name: "BV Jagadeesh", role: "Managing Director, Kaaj Ventures", photo: "/pastspeaker/BV Jagadeesh.jpg" },
  { name: "Ganesh Rengaswamy", role: "Co-founder and Managing Partner, Quona Capital", photo: "/pastspeaker/Ganesh Rengaswamy.jpg" },
  { name: "Avi Dutt", role: "Head, IIT BHU Seed Fund", photo: "/presentspeaker/avi.png" },
  { name: "Pranav Mahajani", role: "Head of Investments, LVX", photo: "/presentspeaker/pranavMahajani.png" },
  { name: "Gautam Ravi", role: "Early-stage Investor, WEH Ventures", photo: "/presentspeaker/gautam.jpg" },
  { name: "Manan Anand", role: "Investor, GrowX Ventures", photo: "/presentspeaker/anand.jpg" },
  { name: "Sahil Kumrah", role: "Investor, GrowX Ventures", photo: "/presentspeaker/sahilkumrah.png" },
  { name: "Kritika Julka", role: "Senior Associate, Inflection Point Ventures", photo: "/presentspeaker/kritikaj.png" },
  { name: "Shagun Shah", role: "Investor, Bitkraft Ventures", photo: "/presentspeaker/shagun3.png" },
  { name: "Nikhil Suthar", role: "Lead Partnerships, India Accelerator", photo: "/presentspeaker/nikhilsuthar.png" },
  { name: "Khushi Aggarwal", role: "Investment Analyst, 247VC", photo: "/presentspeaker/khushiag.png" },
  { name: "Ashish Elias", role: "Investment Analyst, 247VC", photo: "/presentspeaker/ashishelias.png" },
];
