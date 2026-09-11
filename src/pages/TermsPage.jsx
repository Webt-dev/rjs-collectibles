import React from "react";
import { FileText } from "lucide-react";
import { Link } from "react-router-dom";
import PolicyLayout, { Section } from "../components/PolicyLayout";

export default function TermsPage() {
  return (
    <PolicyLayout icon={FileText} title="Terms & Conditions" updated="September 2026">
      <p>
        These terms govern your use of the RJS Collectibles website and any
        order you place with us. By using this site or placing an order, you
        agree to them.
      </p>

      <Section title="1. Products and availability">
        <p>
          All products are subject to availability and stock is updated
          continuously. We reserve the right to limit quantities or to cancel an
          order if an item is out of stock or listed in error. If we cancel an
          order for either reason, you will receive a full refund.
        </p>
      </Section>

      <Section title="2. Pricing and currency">
        <p>
          Prices can be displayed in several currencies. Converted prices are
          indicative and the final amount charged is the one shown at checkout.
          Your bank may apply its own conversion rate or fees. We reserve the
          right to correct pricing errors at any time before an order ships.
        </p>
      </Section>

      <Section title="3. Authenticity">
        <p>
          Every item we sell is carefully reviewed to ensure authenticity. Graded
          cards are sold as slabbed by the respective grading company; grades are
          assigned by those companies and not by us. Condition descriptions for
          ungraded items reflect our honest assessment.
        </p>
      </Section>

      <Section title="4. Orders and payment">
        <p>
          An order is accepted once payment has been confirmed and you have
          received a confirmation email. Payments are processed securely through
          Shopify and its payment providers. We do not store your card details.
        </p>
      </Section>

      <Section title="5. Shipping, returns and refunds">
        <p>
          Delivery, customs and import charges are covered in our{" "}
          <Link to="/shipping" className="text-[#dc2626] underline">
            Shipping &amp; Import Policy
          </Link>
          . Returns, refunds and cancellations are covered in our{" "}
          <Link to="/refunds" className="text-[#dc2626] underline">
            Refund &amp; Cancellation Policy
          </Link>
          . Both form part of these terms.
        </p>
      </Section>

      <Section title="6. Selling your collection to us">
        <p>
          Any valuation or offer we provide is an estimate based on the
          information and images you supply. Final offers are confirmed only
          after we have inspected the items in person and either party may
          decline before a sale is agreed.
        </p>
      </Section>

      <Section title="7. Acceptable use">
        <p>
          You agree not to use this site for any unlawful purpose, to attempt to
          gain unauthorised access to it, or to copy, scrape or reproduce its
          content for commercial use without permission. All site content,
          branding and images are the property of RJS Collectibles or its
          licensors.
        </p>
      </Section>

      <Section title="8. Limitation of liability">
        <p>
          To the fullest extent permitted by law, our liability in connection
          with any order is limited to the amount you paid for that order. We are
          not liable for indirect or consequential losses, or for delays caused
          by carriers, customs authorities or events outside our reasonable
          control.
        </p>
      </Section>

      <Section title="9. Privacy">
        <p>
          Your data is handled as described in our{" "}
          <Link to="/privacy" className="text-[#dc2626] underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="10. Changes to these terms">
        <p>
          We may update these terms from time to time. The version published on
          this page at the moment you place an order is the version that applies
          to it.
        </p>
      </Section>
    </PolicyLayout>
  );
}
