// Классы акцентного цвета. Полные строки нужны, чтобы Tailwind их увидел при сборке.
export type Accent = "mint" | "terracotta" | "lavender" | "sand";

export const accentText: Record<Accent, string> = {
  mint: "text-mint",
  terracotta: "text-terracotta",
  lavender: "text-lavender",
  sand: "text-sand",
};
export const accentSoftBg: Record<Accent, string> = {
  mint: "bg-mint/10",
  terracotta: "bg-terracotta/10",
  lavender: "bg-lavender/10",
  sand: "bg-sand/10",
};
export const accentCoverBg: Record<Accent, string> = {
  mint: "bg-mint/20",
  terracotta: "bg-terracotta/20",
  lavender: "bg-lavender/20",
  sand: "bg-sand/20",
};
export const accentBorder: Record<Accent, string> = {
  mint: "border-mint",
  terracotta: "border-terracotta",
  lavender: "border-lavender",
  sand: "border-sand",
};
