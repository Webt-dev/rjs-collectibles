import React from "react";
import { useApp } from "../context/AppContext";
import { COUNTRIES } from "../utils/currency";

/**
 * Currency / market switcher.
 * Changing it re-fetches Shopify prices in that market's presentment currency.
 */
export default function CurrencySelector({ className = "" }) {
  const { country, setCountry } = useApp();

  return (
    <>
      <label htmlFor="currency-select" className="sr-only">
        Choose currency
      </label>
      <select
        id="currency-select"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        aria-label="Choose currency"
        className={`rounded-xl bg-transparent border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300 px-2 py-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#dc2626]/40 hover:border-[#dc2626] transition-colors ${className}`}
      >
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code} className="text-zinc-900">
            {c.flag} {c.currency}
          </option>
        ))}
      </select>
    </>
  );
}
