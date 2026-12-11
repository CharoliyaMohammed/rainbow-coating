export interface RalSwatch {
  code: string;
  name: string;
  hex: string;
  category: "Classic" | "Architectural" | "Industrial" | "Metallic";
}

export const ralSwatches: RalSwatch[] = [
  { code: "RAL 9005", name: "Jet Black", hex: "#0A0A0D", category: "Architectural" },
  { code: "RAL 9016", name: "Traffic White", hex: "#F1F0EA", category: "Architectural" },
  { code: "RAL 7016", name: "Anthracite Grey", hex: "#383E42", category: "Architectural" },
  { code: "RAL 7035", name: "Light Grey", hex: "#CBD0CC", category: "Industrial" },
  { code: "RAL 5010", name: "Gentian Blue", hex: "#0E4C8B", category: "Industrial" },
  { code: "RAL 3020", name: "Traffic Red", hex: "#C1121C", category: "Classic" },
  { code: "RAL 1023", name: "Traffic Yellow", hex: "#F7B500", category: "Classic" },
  { code: "RAL 6005", name: "Moss Green", hex: "#114232", category: "Classic" },
  { code: "RAL 2004", name: "Pure Orange", hex: "#E25303", category: "Industrial" },
  { code: "RAL 9006", name: "White Aluminium", hex: "#A1A5A8", category: "Metallic" },
  { code: "RAL 9007", name: "Grey Aluminium", hex: "#878581", category: "Metallic" },
  { code: "RAL 8017", name: "Chocolate Brown", hex: "#442F29", category: "Architectural" },
];
