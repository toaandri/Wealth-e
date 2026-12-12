import { formatCurrencyAmount } from "../lib/currency-format";

type MoneyValueProps = {
  amount: number | null;
  currency?: string;
  className?: string;
};

export function MoneyValue({
  amount,
  currency = "MGA",
  className
}: MoneyValueProps) {
  if (amount === null) {
    return (
      <span className={className} aria-label="Valeur indisponible">
        —
      </span>
    );
  }

  return (
    <span className={className}>
      {formatCurrencyAmount(amount, currency)}
    </span>
  );
}
