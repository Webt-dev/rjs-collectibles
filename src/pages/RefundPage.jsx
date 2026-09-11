import React from "react";
import { RotateCcw } from "lucide-react";
import PolicyLayout, { Section } from "../components/PolicyLayout";

export default function RefundPage() {
  return (
    <PolicyLayout
      icon={RotateCcw}
      title="Refund & Cancellation Policy"
      updated="September 2026"
    >
      <p>
        We want you to be happy with your order. This page covers returns,
        refunds and cancellations.
      </p>

      <Section title="1. Returns">
        <p>
          Unopened sealed products may be returned within 14 days of delivery.
          Please contact us before sending anything back so we can begin the
          return process and give you a return address.
        </p>
        <p>
          Returns sent back without contacting us first may not be accepted.
        </p>
      </Section>

      <Section title="2. Items we cannot accept">
        <ul className="list-disc pl-5 space-y-1">
          <li>Sealed products that have been opened, unwrapped or resealed.</li>
          <li>Single cards, graded cards and loose collectibles, unless they arrived damaged or were not as described.</li>
          <li>Items returned more than 14 days after delivery.</li>
          <li>Items damaged after delivery.</li>
        </ul>
      </Section>

      <Section title="3. Damaged or incorrect items">
        <p>
          If your order arrives damaged, incomplete or is not what you ordered,
          contact us within 7 days of delivery with your order number and photos.
          We will arrange a replacement or a full refund, including return
          shipping, at no cost to you.
        </p>
      </Section>

      <Section title="4. Refunds">
        <p>
          Once your return is received and inspected, we will notify you of the
          outcome. Approved refunds are issued to the original payment method,
          normally within 5–10 business days depending on your bank or card
          issuer.
        </p>
        <p>
          Original shipping costs are non-refundable unless the return is due to
          our error. Return shipping is the customer's responsibility unless the
          item arrived damaged or incorrect.
        </p>
      </Section>

      <Section title="5. Order cancellations">
        <p>
          You may cancel an order for a full refund at any time before it ships.
          Because we process orders within 1–2 business days, please contact us
          as soon as possible. Once an order has shipped, it can no longer be
          cancelled and the return policy above applies.
        </p>
      </Section>

      <Section title="6. International returns">
        <p>
          International returns follow the same 14-day window. Return shipping,
          duties and any customs charges on a returned parcel are the customer's
          responsibility unless the item arrived damaged or incorrect. See our
          Shipping &amp; Import Policy for details.
        </p>
      </Section>

      <Section title="7. How to start a return">
        <p>
          Contact us with your order number, the item you would like to return
          and the reason. We will reply with instructions and a return address.
        </p>
      </Section>
    </PolicyLayout>
  );
}
