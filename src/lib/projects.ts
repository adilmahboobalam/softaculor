export const projectCategories = [
  "All",
  "Business Websites",
  "Online Stores",
  "Platforms & Media",
] as const;
export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;
export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  tags: string[];
  image: string;
  link: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "digitalvibez",
    title: "Digital Vibez",
    category: "Business Websites",
    summary:
      "Digital marketing agency website presenting marketing, SEO and business growth services.",
    tags: ["Digital Marketing", "Agency"],
    image: "/images/projects/digitalvibez.webp",
    link: "https://digitalvibez.us/",
  },
    {
    slug: "premierinnexpress",
    title: "Premier Inn Express",
    category: "Business Websites",
    summary: "Hospitality website introducing hotel accommodation and guest services.",
    tags: ["Hospitality", "Hotel"],
    image: "/images/projects/premierinnexpress.webp",
    link: "https://premierinnexpress.pk/",
  },
  {
    slug: "bit-appliance-repair",
    title: "Bit Appliance Repair",
    category: "Business Websites",
    summary:
      "Appliance repair service website in Long Island, NY, featuring same-day service booking and repair requests.",
    tags: ["Appliance Repair", "Services"],
    image: "/images/projects/bit-appliance-repair.webp",
    link: "https://bitappliancerepair.com/",
  },
   {
    slug: "isorixengineering",
    title: "Isorix Engineering",
    category: "Business Websites",
    summary:
      "Industrial engineering website covering consultancy, process safety and risk assessment.",
    tags: ["Engineering", "Consultancy"],
    image: "/images/projects/isorixengineering.webp",
    link: "https://isorixengineering.com/",
  },
  {
    slug: "drmichelepelliccioni",
    title: "Dr. Michele Pelliccioni",
    category: "Business Websites",
    summary: "Medical practice website presenting plastic surgery and aesthetic medicine services.",
    tags: ["Healthcare", "Medical Practice"],
    image: "/images/projects/drmichelepelliccioni.webp",
    link: "https://www.drmichelepelliccioni.it/",
  },
  {
    slug: "footytalent",
    title: "FootyTalent",
    category: "Platforms & Media",
    summary:
      "Global football player discovery platform connecting rising athletes with scouts, agents and clubs worldwide.",
    tags: ["Football", "Sports Platform"],
    image: "/images/projects/footytalent.webp",
    link: "https://footytalent.com/",
  },
  {
    slug: "alkuwaitcarpenter",
    title: "Al Kuwait Carpenter",
    category: "Business Websites",
    summary: "Business website for Al Kuwait Carpenter.",
    tags: ["Business", "Services"],
    image: "/images/projects/alkuwaitcarpenter.svg",
    link: "https://alkuwaitcarpenter.com/",
  },
  {
    slug: "schengenbridge",
    title: "Schengen Bridge",
    category: "Business Websites",
    summary:
      "Visa consultation website helping UK applicants explore Schengen visa services and eligibility.",
    tags: ["Travel", "Visa Services"],
    image: "/images/projects/schengenbridge.webp",
    link: "https://schengenbridge.co.uk/",
  },
  {
    slug: "zoitex",
    title: "Zoitex",
    category: "Business Websites",
    summary:
      "Business process outsourcing website presenting customer support and operational services.",
    tags: ["BPO", "Customer Support"],
    image: "/images/projects/zoitex.webp",
    link: "https://zoitex.co.uk/",
  },
 

  {
    slug: "haf-event-planner",
    title: "HAF Event Planner",
    category: "Business Websites",
    summary:
      "Event management and catering company website presenting bespoke weddings, corporate events and private gatherings.",
    tags: ["Events", "Wedding & Corporate"],
    image: "/images/projects/haf-event-planner.webp",
    link: "https://hafeventplanner.com/",
  },
  {
    slug: "lizard-lounge",
    title: "Lizard Lounge",
    category: "Online Stores",
    summary: "Specialist pet store showcasing reptiles, aquatics and pet care equipment.",
    tags: ["Pet Supplies", "Retail"],
    image: "/images/projects/lizard-lounge.webp",
    link: "https://www.lizard-lounge.at/",
  },
  {
    slug: "schweissmaschinen",
    title: "Schweissmaschinen Gierlinger",
    category: "Online Stores",
    summary:
      "Welding equipment website presenting machines, accessories and current product offers.",
    tags: ["Welding", "Industrial Equipment"],
    image: "/images/projects/schweissmaschinen.webp",
    link: "https://www.schweissmaschinen.at/",
  },
  {
    slug: "aranartstudio",
    title: "Aran Art Studio",
    category: "Online Stores",
    summary: "Irish art studio website showcasing its products and collections.",
    tags: ["Art", "Retail"],
    image: "/images/projects/aranartstudio.webp",
    link: "https://aranartstudio.com/",
  },
  {
    slug: "ziwa",
    title: "ziwa Parks",
    category: "Business Websites",
    summary:
      "Shopping centre website helping visitors discover retail locations, shops and amenities.",
    tags: ["Shopping Centres", "Retail"],
    image: "/images/projects/ziwa.webp",
    link: "https://ziwa.at/",
  },
  {
    slug: "vertragsexpert",
    title: "Vertragsexpert",
    category: "Platforms & Media",
    summary:
      "Property contract service guiding customers through preparing and requesting purchase contracts.",
    tags: ["Property", "Legal Services"],
    image: "/images/projects/vertragsexpert.webp",
    link: "https://www.vertragsexpert.com/",
  },
  {
    slug: "onderdeelspecialist",
    title: "Onderdeelspecialist",
    category: "Online Stores",
    summary: "Online store for household appliance parts and accessories.",
    tags: ["Appliance Parts", "E-commerce"],
    image: "/images/projects/onderdeelspecialist.webp",
    link: "https://onderdeelspecialist.nl/",
  },
  {
    slug: "minerva",
    title: "Minerva",
    category: "Platforms & Media",
    summary: "Company website showcasing software products, applications and updates.",
    tags: ["Software", "Applications"],
    image: "/images/projects/minerva.webp",
    link: "https://minerva.in.net/",
  },
  {
    slug: "matchyourskin",
    title: "MatchYourSkin",
    category: "Online Stores",
    summary: "Skincare website showcasing cosmetic formulas and product collections.",
    tags: ["Skincare", "Cosmetics"],
    image: "/images/projects/matchyourskin.webp",
    link: "https://matchyourskin.it/",
  },
  {
    slug: "bvoautomotive",
    title: "BvO Automotive",
    category: "Business Websites",
    summary: "Luxury automotive website showcasing vehicles and specialist dealership services.",
    tags: ["Automotive", "Luxury Cars"],
    image: "/images/projects/bvoautomotive.webp",
    link: "https://www.bvoautomotive.nl/",
  },
  {
    slug: "lm",
    title: "Leif Mohr",
    category: "Business Websites",
    summary:
      "Electrical services and products website presenting technical solutions and company updates.",
    tags: ["Electrical", "Technical Services"],
    image: "/images/projects/lm.webp",
    link: "https://lm.fo/",
  },
  {
    slug: "kcpredict",
    title: "KC Predict",
    category: "Platforms & Media",
    summary: "Football platform featuring match predictions, daily tips and sports news.",
    tags: ["Football", "Sports Platform"],
    image: "/images/projects/kcpredict.webp",
    link: "https://kcpredict.com/",
  },
  {
    slug: "jouwofferte",
    title: "JouwOfferte",
    category: "Business Websites",
    summary:
      "Service comparison website connecting visitors with local businesses and quote requests.",
    tags: ["Business", "Website"],
    image: "/images/projects/jouwofferte.svg",
    link: "https://jouwofferte.com/",
  },
  {
    slug: "iverkshow",
    title: "Iverk Show",
    category: "Business Websites",
    summary: "Event website providing show information, dates and visitor resources.",
    tags: ["Events", "Agricultural Show"],
    image: "/images/projects/iverkshow.webp",
    link: "https://www.iverkshow.ie/",
  },
  {
    slug: "investbro",
    title: "InvestBro",
    category: "Platforms & Media",
    summary: "Indonesian financial literacy publication covering investing and personal finance.",
    tags: ["Finance", "Publishing"],
    image: "/images/projects/investbro.webp",
    link: "https://investbro.id/",
  },
  {
    slug: "framskak",
    title: "Framskak",
    category: "Business Websites",
    summary:
      "IT services website presenting managed operations, workplace technology and business solutions.",
    tags: ["IT Services", "Business Technology"],
    image: "/images/projects/framskak.webp",
    link: "https://framskak.fo/",
  },
  {
    slug: "africatvl",
    title: "Africa Travel Centre",
    category: "Business Websites",
    summary: "Travel website showcasing African journeys, destinations and safari experiences.",
    tags: ["Business", "Website"],
    image: "/images/projects/africatvl.webp",
    link: "https://africatvl.com/",
  },
  {
    slug: "select",
    title: "SELECT Concept Studio",
    category: "Online Stores",
    summary:
      "Concept studio website showcasing fine jewellery, gifting and curated luxury collections.",
    tags: ["Luxury", "Jewellery"],
    image: "/images/projects/select.webp",
    link: "https://select.xyz/",
  },
  {
    slug: "heldwein",
    title: "Heldwein",
    category: "Business Websites",
    summary: "Jewellery brand website showcasing fine jewellery, watches and collections.",
    tags: ["Brand", "Website"],
    image: "/images/projects/heldwein.webp",
    link: "https://heldwein.at/",
  },
  {
    slug: "amarant",
    title: "Amarant",
    category: "Business Websites",
    summary: "Company landing page providing contact information and website updates.",
    tags: ["Business", "Landing Page"],
    image: "/images/projects/amarant.webp",
    link: "https://amarant.fo/",
  },
  {
    slug: "burn",
    title: "BURN",
    category: "Business Websites",
    summary: "Fitness website presenting gym memberships, training options and news.",
    tags: ["Fitness", "Memberships"],
    image: "/images/projects/burn.webp",
    link: "https://burn.fo/",
  },
  {
    slug: "rts",
    title: "RTS Contractors",
    category: "Business Websites",
    summary:
      "Construction services website covering excavation, roads and infrastructure projects.",
    tags: ["Construction", "Infrastructure"],
    image: "/images/projects/rts.webp",
    link: "https://rts.fo/",
  },
  {
    slug: "isf",
    title: "ISF",
    category: "Business Websites",
    summary:
      "Faroe Islands sports federation website providing organisational information and updates.",
    tags: ["Sports", "Federation"],
    image: "/images/projects/isf.webp",
    link: "https://isf.fo/",
  },
  {
    slug: "vinnbilar",
    title: "Vinnbilar",
    category: "Business Websites",
    summary: "Automotive website presenting imported vehicles and dealership services.",
    tags: ["Automotive", "Vehicle Imports"],
    image: "/images/projects/vinnbilar.webp",
    link: "https://vinnbilar.fo/",
  },
  {
    slug: "lunnar",
    title: "Lunnar",
    category: "Business Websites",
    summary:
      "Digital services website presenting design, development, applications and technology solutions.",
    tags: ["Digital Services", "Design & Technology"],
    image: "/images/projects/lunnar.webp",
    link: "https://lunnar.fo/",
  },
  {
    slug: "in",
    title: "in.fo",
    category: "Platforms & Media",
    summary: "Faroese news portal publishing current affairs, community news and listings.",
    tags: ["News", "Publishing"],
    image: "/images/projects/in.webp",
    link: "https://www.in.fo/",
  },
];
