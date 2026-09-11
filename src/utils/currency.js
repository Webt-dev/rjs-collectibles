// Multi-currency support.
// Shopify returns prices already converted when we pass @inContext(country: ...),
// so here we only need to (a) hold the list of markets and (b) format the money.

export const COUNTRIES = [
  { code: "US", label: "United States", currency: "USD", flag: "🇺🇸" },
  { code: "CA", label: "Canada", currency: "CAD", flag: "🇨🇦" },
  { code: "GB", label: "United Kingdom", currency: "GBP", flag: "🇬🇧" },
  { code: "AU", label: "Australia", currency: "AUD", flag: "🇦🇺" },
  { code: "DE", label: "Europe", currency: "EUR", flag: "🇪🇺" },
  { code: "JP", label: "Japan", currency: "JPY", flag: "🇯🇵" },
  { code: "BR", label: "Brazil", currency: "BRL", flag: "🇧🇷" },
];

export const DEFAULT_COUNTRY = "US";

export function getCountry(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
}

// Formats a number with the right symbol/locale for the given currency code.
export function formatMoney(amount, currencyCode = "USD") {
  const value = Number(amount) || 0;
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currencyCode || "USD",
      // JPY has no decimals; everything else keeps 2
      minimumFractionDigits: currencyCode === "JPY" ? 0 : 2,
      maximumFractionDigits: currencyCode === "JPY" ? 0 : 2,
    }).format(value);
  } catch {
    return `${currencyCode} ${value.toFixed(2)}`;
  }
}
