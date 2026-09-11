import React from "react";
import { Users, ShieldCheck, Globe, Package } from "lucide-react";
import { Link } from "react-router-dom";
import PolicyLayout, { Section } from "../components/PolicyLayout";

const HIGHLIGHTS = [
  {
    Icon: ShieldCheck,
    title: "Authenticity first",
    text: "Every item we sell is carefully reviewed to ensure authenticity before it ships.",
  },
  {
    Icon: Package,
    title: "Sealed, singles & graded",
    text: "Sealed product, individual cards and professionally graded slabs, with stock changing regularly.",
  },
  {
    Icon: Globe,
    title: "Collectors worldwide",
    text: "We ship internationally to select countries, with rates calculated at checkout.",
  },
];

export default function AboutPage() {
  return (
    <PolicyLayout icon={Users} title="About Us">
      <p>
        RJS Collectibles is a collectibles shop built by collectors. We buy and
        sell trading cards and sealed product — from everyday singles to graded
        slabs and full collections — and we care about getting the details right.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 not-prose my-8">
        {HIGHLIGHTS.map(({ Icon, title, text }) => (
          <div
            key={title}
            className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800"
          >
            <Icon className="w-5 h-5 text-[#dc2626] mb-2" />
            <h3 className="font-display font-black text-sm text-zinc-950 dark:text-white mb-1">
              {title}
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {text}
            </p>
          </div>
        ))}
      </div>

      <Section title="What we do">
        <p>
          We source, verify and list collectibles so you can buy with
          confidence. Inventory is updated continuously, and product listings
          include the details that matter to collectors — condition, set and
          language — so you know exactly what you are getting.
        </p>
      </Section>

      <Section title="Selling to us">
        <p>
          We buy individual cards, sealed products, graded cards and full
          collections. If you have something you would like to sell, head to{" "}
          <Link to="/sell" className="text-[#dc2626] underline">
            Sell Your Collection
          </Link>{" "}
          or get in touch and we will walk you through it.
        </p>
      </Section>

      <Section title="Get in touch">
        <p>
          Whether you have a question about an order, a product or a collection
          you would like valued, our team is happy to help.
        </p>
      </Section>
    </PolicyLayout>
  );
}
