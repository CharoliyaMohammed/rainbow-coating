export interface ProcessStep {
  stepNo: number;
  name: string;
  purpose: string;
  temperature?: string;
  duration?: string;
}

export const sevenTankSteps: ProcessStep[] = [
  {
    stepNo: 1,
    name: "Degreasing",
    purpose:
      "Removes oil, grease, and dust from the metal surface using an alkaline cleaner. Ensures a clean base for treatment.",
    temperature: "55°C – 65°C",
    duration: "10 – 15 min",
  },
  {
    stepNo: 2,
    name: "Water Rinse",
    purpose:
      "Washes away any remaining alkaline residues to prevent contamination in the next step.",
    temperature: "Ambient",
    duration: "2 – 3 min",
  },
  {
    stepNo: 3,
    name: "Derusting",
    purpose:
      "Removes rust, mill scale, and oxide layers using an acidic solution. Cleans the metal surface.",
    temperature: "Ambient",
    duration: "10 – 15 min",
  },
  {
    stepNo: 4,
    name: "Water Rinse",
    purpose:
      "Eliminates acid residues and rust particles before the next treatment.",
    temperature: "Ambient",
    duration: "2 – 3 min",
  },
  {
    stepNo: 5,
    name: "Activation",
    purpose:
      "Prepares the metal surface for uniform phosphating by creating fine nucleation sites. Improves phosphate crystal formation.",
    temperature: "Ambient",
    duration: "1 – 2 min",
  },
  {
    stepNo: 6,
    name: "Phosphating",
    purpose:
      "Deposits a phosphate coating (iron or zinc phosphate) that enhances corrosion resistance and coating adhesion.",
    temperature: "45°C – 55°C",
    duration: "10 – 12 min",
  },
  {
    stepNo: 7,
    name: "Water Rinse",
    purpose:
      "Removes excess phosphate sludge or residues to ensure a smooth, clean surface.",
    temperature: "Ambient",
    duration: "2 – 3 min",
  },
  {
    stepNo: 8,
    name: "Passivation",
    purpose:
      "Final treatment using chromic or non-chrome sealant. Improves corrosion resistance and surface stability before coating.",
    temperature: "Ambient / Warm",
    duration: "1 – 2 min",
  },
];
