import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

/**
 * Shared shell for the policy / information pages so they all look the same
 * and match the existing Privacy Policy page styling.
 */
export default function PolicyLayout({ icon: Icon, title, updated, children }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 animate-page-enter">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#dc2626]/10 to-[#b8901f]/10 grid place-items-center shrink-0">
          <Icon className="w-6 h-6 text-[#dc2626]" />
        </div>
        <div>
          {updated && (
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              Last updated: {updated}
            </p>
          )}
          <h1 className="font-display font-black text-3xl text-zinc-950 dark:text-white">
            {title}
          </h1>
        </div>
      </div>

      <div className="prose prose-zinc dark:prose-invert max-w-none space-y-6 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {children}

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-bold text-sm bg-gradient-to-r from-[#dc2626] to-[#b8901f] text-white hover:scale-105 transition-transform shadow-lg"
          >
            <Mail className="w-4 h-4" />
            Contact Us
          </Link>
          <span className="text-xs text-zinc-500">
            Questions about this policy? We're happy to help.
          </span>
        </div>
      </div>
    </div>
  );
}

export function Section({ title, children }) {
  return (
    <section>
      <h2 className="font-display font-black text-lg text-zinc-950 dark:text-white">
        {title}
      </h2>
      {children}
    </section>
  );
}
