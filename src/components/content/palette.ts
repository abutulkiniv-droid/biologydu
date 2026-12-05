export const coverPalettes: Record<string, string> = {
  emerald: "from-emerald-600 via-emerald-700 to-emerald-900",
  forest: "from-teal-700 via-emerald-800 to-emerald-950",
  moss: "from-green-600 via-emerald-700 to-teal-900",
  jade: "from-teal-600 via-emerald-700 to-green-900",
  pine: "from-emerald-800 via-teal-900 to-slate-950",
  fern: "from-lime-700 via-emerald-700 to-emerald-900",
};

export function coverPalette(palette: string): string {
  return coverPalettes[palette] ?? coverPalettes.emerald;
}
