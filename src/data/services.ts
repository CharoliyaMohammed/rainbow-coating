export type ServiceCategory =
  | "Architectural"
  | "Industrial & Metal"
  | "Specialty Finishes"
  | "Brand Certified"
  | "Pre-Treatment";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: ServiceCategory;
  image: string;
  summary: string;
  description: string[];
  highlightsLabel: string;
  highlights: string[];
  applications?: string[];
  shadeRange?: string;
  composition?: string;
  specs: {
    label: string;
    value: string;
  }[];
  href?: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "architectural-coating-services",
    title: "Architectural Coating Services",
    shortTitle: "Architectural Coating",
    subtitle: "Powder Coating Service",
    category: "Architectural",
    image: "/images/services/architectural-coating.jpeg",
    summary:
      "International-standard architectural powder coating for new builds, facade profiles, repair, and renovation projects.",
    description: [
      "We are providing the highest quality of Architectural Coating Service within the market. These cater to new structures as well as those that need repair and renovation.",
      "We offer these services timely and use top-quality material sourced from reliable vendors that adhere to international quality standards. This service is accomplished in varied patterns that meet client demand at reasonable prices.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "Superb quality",
      "Pool consists of professional experts",
      "Widely demanded",
    ],
    specs: [
      { label: "Standard", value: "AAMA / Qualicoat Ready" },
      { label: "UV Durability", value: "High Exterior Grade" },
      { label: "Film Thickness", value: "60 – 80 Microns" },
    ],
  },
  {
    slug: "ms-powder-coating-service",
    title: "MS Powder Coating Service",
    shortTitle: "MS Powder Coating",
    subtitle: "Powder Coating Service",
    category: "Industrial & Metal",
    image: "/images/services/ms-powder-coating.jpeg",
    summary:
      "Precision mild steel (MS) powder coating for office exteriors, industrial towers, malls, and structural glazing frames.",
    description: [
      "We take pleasure in introducing ourselves as a leading firm providing MS Powder Coating Service. Assisted by rich industrial experience and modern technical knowledge, we are able to render superior MS Powder Coating Services.",
      "This coating service is widely applied on the outer section of offices, industrial towers, malls, and structural components, adding both weather protection and decorative appeal. Our deft professionals use the best-grade tools as well as ultra-modern techniques for swift and timely execution.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "As per customer demand",
      "Latest technology used",
      "Cost effectiveness",
    ],
    specs: [
      { label: "Substrate", value: "Mild Steel (MS)" },
      { label: "Pre-Treatment", value: "7-Tank Phosphating" },
      { label: "Film Thickness", value: "65 – 90 Microns" },
    ],
  },
  {
    slug: "metal-powder-coating-service",
    title: "Metal Powder Coating Service",
    shortTitle: "Metal Powder Coating",
    subtitle: "Powder Coating Service",
    category: "Industrial & Metal",
    image: "/images/services/metal-powder-coating.jpeg",
    summary:
      "Durable, uniform powder coating for metallic furniture, chairs, tables, stands, racks, and fabricated assemblies.",
    description: [
      "We are a leading organization in the industry providing clients the best quality Metal Powder Coating Service, broadly admired owing to its perfect execution and cost-effectiveness.",
      "Powder coating on metallic products like chairs, tables, stands, and fabricated parts is performed by our dexterous professionals using the best-grade tools and pioneered techniques to achieve complete client satisfaction at reasonable prices.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "Ensures complete satisfaction",
      "Timely rendered",
      "Consistent uniform finish",
    ],
    specs: [
      { label: "Substrates", value: "Steel, Iron, Fabricated Metal" },
      { label: "Finishes", value: "Gloss, Semi-Gloss, Matte, Texture" },
      { label: "Impact Resistance", value: "ASTM D2794 Compliant" },
    ],
  },
  {
    slug: "aluminium-powder-coating-service",
    title: "Aluminium Powder Coating Service",
    shortTitle: "Aluminium Powder Coating",
    subtitle: "Powder Coating Service",
    category: "Architectural",
    image: "/images/services/aluminium-powder-coating.jpeg",
    summary:
      "Flexible, hassle-free aluminium powder coating engineered for extrusions, frames, and precision components.",
    description: [
      "Our valuable clients can avail from us premium quality Aluminium Powder Coating Service performed strictly as per client requirements.",
      "The provided service is highly appreciated owing to its qualitative attributes such as flexibility, hassle-free execution, and reliability. Carried out by highly qualified professionals using excellent grade tools and modern techniques within scheduled time-frames.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "Guided by experts",
      "Ensures complete satisfaction",
      "Use of latest technology",
    ],
    specs: [
      { label: "Substrate", value: "Aluminium Extrusions & Sheets" },
      { label: "Adhesion", value: "Cross-Hatch 5B" },
      { label: "Turnaround", value: "Scheduled Batch Delivery" },
    ],
  },
  {
    slug: "aluminium-coating-service",
    title: "Aluminium Coating Service",
    shortTitle: "Aluminium Coating",
    subtitle: "Powder Coating Service",
    category: "Architectural",
    image: "/images/services/aluminium-coating.jpeg",
    summary:
      "High-reliability aluminium surface coating under expert supervision at competitive industrial pricing.",
    description: [
      "With continuous support and sincere efforts put by our experienced professionals, we provide our clients the best quality Aluminium Coating Service.",
      "Offered service is performed under the strict supervision of our experts using optimum grade tools and latest technology, tailored to client requirements at the most competitive prices.",
    ],
    highlightsLabel: "Other Details",
    highlights: [
      "Crystal clear dealings",
      "Cost-effectiveness",
      "High reliability",
    ],
    specs: [
      { label: "Corrosion Test", value: "Salt Spray Tested" },
      { label: "Surface Prep", value: "Chromate / Non-Chrome Seal" },
      { label: "Quality Check", value: "DFT & Gloss Meter Verified" },
    ],
  },
  {
    slug: "epoxy-polyester-powder-coatings-service",
    title: "Epoxy Polyester Powder Coatings Service",
    shortTitle: "Epoxy Polyester Coatings",
    subtitle: "Powder Coating Service",
    category: "Industrial & Metal",
    image: "/images/services/epoxy-polyester.jpeg",
    summary:
      "Hybrid epoxy-polyester coatings offering superior chemical and corrosion resistance for automotive, electrical, and indoor machinery.",
    description: [
      "With sincerity and dedication of our professionals, we are instrumental in providing best-in-class Epoxy Polyester Powder Coatings Service, widely demanded in the automobile and engineering industries.",
      "Our team utilizes advanced electrostatic guns and precision curing ovens while rendering this coating service, well known for perfect execution, excellent quality work, promptness, and cost-effectiveness.",
    ],
    highlightsLabel: "Key Advantages",
    highlights: [
      "Excellent chemical resistance and corrosion protection",
      "Smooth flow and superior mechanical hardness",
      "Cost-effective indoor & industrial hybrid performance",
    ],
    shadeRange: "In varied colors as per RAL COLOURS",
    applications: [
      "Automobile Components",
      "Electric Motor Covers",
      "Switchgear Boxes",
      "Textile Machinery",
      "Office & Computer Equipment",
      "Microwave Ovens, Mixers & Blenders",
      "Hospital Equipment",
      "Bus Seat Frames & Dryer Drums",
      "Transformer Cases & Bathroom Fixtures",
      "Refrigerators, Racks & Kitchen Furniture",
    ],
    specs: [
      { label: "Chemistry", value: "Epoxy-Polyester Hybrid" },
      { label: "Cure Schedule", value: "180°C – 200°C / 10–15 min" },
      { label: "Chemical Resistance", value: "High (Solvents & Oils)" },
    ],
  },
  {
    slug: "wood-effect-powder-coating-service",
    title: "Wood Effect Powder Coating Service",
    shortTitle: "Wood Effect Coating",
    subtitle: "Powder Coating Service",
    category: "Specialty Finishes",
    image: "/images/services/wood-effect.jpeg",
    summary:
      "Natural wood-grain aesthetics combined with the durability of metal powder coating for extrusions, frames, and automotive parts.",
    description: [
      "Leveraging on our years of experience, we are providing reliable Wood Effect Powder Coating Service across architectural, automobile, electrical, and consumer industries.",
      "Before rendering this coating service, our professionals closely interact with customers to match grain patterns and base shades, delivering hassle-free management, excellent work quality, perfect execution, and reasonable rates.",
    ],
    highlightsLabel: "Key Applications",
    highlights: [
      "White Goods",
      "Aluminium extrusions",
      "Bicycle frames",
      "Wheels",
      "Automotive components",
    ],
    specs: [
      { label: "Finish Type", value: "Sublimation Wood Grain" },
      { label: "Weathering", value: "UV & Scratch Resistant" },
      { label: "Maintenance", value: "Termite & Rot Proof" },
    ],
  },
  {
    slug: "polyester-powder-coating-service",
    title: "Polyester Powder Coating Service",
    shortTitle: "Polyester Powder Coating",
    subtitle: "Powder Coating Service",
    category: "Architectural",
    image: "/images/services/polyester-powder-coating.jpeg",
    summary:
      "Pure outdoor polyester powder coating formulated for maximum UV and exterior weatherability.",
    description: [
      "We are reckoned as a flagship firm affianced in providing Pure Polyester Powder Coating Service for exterior applications such as Window Grills, Architectural Panelling, Automotive Parts, Irrigation Pipes and Fixtures, Outdoor Furniture, and Farm Equipments.",
      "Imparted by our team of skilful professionals using premium quality powders and the latest curing technology, this service is renowned for excellent work quality, hassle-free management, and timely execution.",
    ],
    highlightsLabel: "Pure Polyester (Out Door)",
    highlights: [
      "Carboxyl Terminated & TGIC formulated for maximum exterior weatherability",
      "Available in varied colours as per Shade Card",
      "Superior UV gloss retention and chalking resistance",
    ],
    composition:
      "Polyester Powders are based on Carboxyl Terminated & TGIC formulated to extend maximum exterior weather ability.",
    shadeRange: "In varied Colours as per Shade Card.",
    applications: [
      "Aluminium Extrusion",
      "Window Grills",
      "Architectural Panelling",
      "Automotive Parts",
      "Irrigation Pipe and Fixtures",
      "Outdoor Furniture",
      "Farm Equipments",
    ],
    specs: [
      { label: "Grade", value: "Pure Polyester (Exterior)" },
      { label: "Formulation", value: "Carboxyl Terminated / TGIC" },
      { label: "UV Resistance", value: "Maximum Exterior Grade" },
    ],
  },
  {
    slug: "coating-service-in-ral-color-shade",
    title: "Coating Service In Ral Color Shade",
    shortTitle: "RAL Color Shade Coating",
    subtitle: "Powder Coating Service",
    category: "Specialty Finishes",
    image: "/images/services/ral-color-shade.jpeg",
    summary:
      "Precision color-matched powder coating across the full spectrum of international RAL shades.",
    description: [
      "Supported by a team of skilled and veteran professionals, we are devotedly committed towards providing world-class Coating Service In RAL Color Shade.",
      "Extensively demanded across industries, our RAL shade coating is rendered using qualitative powders, strict batch color verification, and advanced electrostatic technology in accordance with industry-set standards.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "Ensures complete satisfaction",
      "Timely execution",
      "Exact RAL shade consistency",
    ],
    specs: [
      { label: "Color System", value: "RAL Classic & Design" },
      { label: "Batch Control", value: "Delta-E Verified" },
      { label: "Gloss Levels", value: "Matte, Satin, Gloss, Metallic" },
    ],
  },
  {
    slug: "anti-microbial-powders-coating-service",
    title: "Anti-Microbial Powder Coatings",
    shortTitle: "Anti-Microbial Coatings",
    subtitle: "Powder Coating Service",
    category: "Specialty Finishes",
    image: "/images/services/anti-microbial.jpeg",
    summary:
      "Hygienic antibacterial & anti-mould powder coatings engineered for hospitals, food processing, sanitation, and high-touch surfaces.",
    description: [
      "Rainbow Coating offers a range of powder coatings containing an effective antimicrobial agent designed for both interior and exterior use. Specially formulated on selected resins and pigments to give a tough decorative finish with excellent outdoor durability.",
      "The added antibacterial agent inhibits and kills most species of bacteria, fungi, and mould — essential for objects contacted by many people in food, medical care, healthcare, and sanitation environments.",
    ],
    highlightsLabel: "Advantages of This Technology",
    highlights: [
      "Doesn’t require any additional capital investment; conventional powder coating operation can be followed",
      "Cured film exhibits enhanced resistance to bacteria and fungi growth",
      "Provides excellent mechanical properties and corrosion resistance with antimicrobial protection",
    ],
    specs: [
      { label: "Hygiene", value: "Antibacterial & Anti-Fungal" },
      { label: "Use Case", value: "Medical, Food, Public Touchpoints" },
      { label: "Durability", value: "Interior & Exterior Rated" },
    ],
  },
  {
    slug: "akzo-nobel-powder-coating-service",
    title: "Akzo Nobel Powder Coating Service",
    shortTitle: "Akzo Nobel Coating",
    subtitle: "Powder Coating Service",
    category: "Brand Certified",
    image: "/images/services/akzo-nobel.jpeg",
    summary:
      "Authorized-grade application of Akzo Nobel (Interpon) powder coatings conforming to international architectural & industrial norms.",
    description: [
      "We are specialized in offering Akzo Nobel Powder Coating Service, equipped with the requisite electrostatic machines and curing equipment to deliver world-class surface finishes.",
      "Rendered as per industry-laid norms & standards by our knowledgeable specialists, our Akzo Nobel powder coating services are extensively appreciated for durability, color consistency, and precision.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "Ensures complete satisfaction",
      "Timely execution",
      "International specification compliance",
    ],
    specs: [
      { label: "Powder Brand", value: "AkzoNobel / Interpon" },
      { label: "Compliance", value: "ISO / Qualicoat Standards" },
      { label: "Warranty Grade", value: "Architectural & Industrial" },
    ],
  },
  {
    slug: "jotun-powder-coating-service",
    title: "Jotun Powder Coating Service",
    shortTitle: "Jotun Powder Coating",
    subtitle: "Powder Coating Service",
    category: "Brand Certified",
    image: "/images/services/jotun.jpeg",
    summary:
      "High-performance Jotun powder coating application delivering superior weatherability and architectural protection.",
    description: [
      "We are specialized in offering Jotun Powder Coating Service. Equipped with modern pretreatment tanks, electrostatic spray systems, and precision ovens, we meet varied and growing client demands.",
      "Our specialists render Jotun Powder Coating Services strictly as per industry-laid norms and standards, ensuring lasting protection and flawless aesthetics.",
    ],
    highlightsLabel: "Features",
    highlights: [
      "Ensures complete satisfaction",
      "Timely execution",
      "Jotun certified application standards",
    ],
    specs: [
      { label: "Powder Brand", value: "Jotun Powder Coatings" },
      { label: "Protection", value: "High UV & Corrosion Shield" },
      { label: "Finish", value: "Architectural & Heavy Duty" },
    ],
  },
  {
    slug: "7-tank-process-powder-coating-service",
    title: "7-Tank Process Powder Coating Service",
    shortTitle: "7-Tank Process Coating",
    subtitle: "Powder Coating Service",
    category: "Pre-Treatment",
    image: "/images/services/7-tank-process.jpeg",
    summary:
      "Complete 7-tank chemical phosphating pre-treatment and passivation before powder coating for maximum adhesion and rust protection.",
    description: [
      "Our 7-Tank Phosphating Process thoroughly cleans, degreases, derusts, activates, phosphates, and passivates metal surfaces prior to powder coating.",
      "This multi-stage chemical pretreatment forms a micro-crystalline phosphate layer that dramatically boosts corrosion resistance and guarantees long-term paint adhesion.",
    ],
    highlightsLabel: "Process Highlights",
    highlights: [
      "Alkaline degreasing & acidic derusting for zero mill scale",
      "Zinc / Iron phosphate crystal deposition for maximum adhesion",
      "Final passivation seal for long-term corrosion stability",
    ],
    specs: [
      { label: "Stages", value: "8-Step Chemical & Rinse Line" },
      { label: "Coating Type", value: "Iron / Zinc Phosphate" },
      { label: "Benefit", value: "2x–3x Corrosion Life" },
    ],
    href: "/7-tank-process",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
