// Formatage des devises pour l'affichage.

const formatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

export function formatCurrencyAmount(amount: number, currency = "MGA"): string {
  const suffix = currency === "MGA" ? "Ar" : currency;
  return `${formatter.format(amount)} ${suffix}`;
}
