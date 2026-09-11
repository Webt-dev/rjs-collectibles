import React from "react";
import { Truck } from "lucide-react";
import PolicyLayout, { Section } from "../components/PolicyLayout";

export default function ShippingPage() {
  return (
    <PolicyLayout icon={Truck} title="Shipping & Import Policy" updated="September 2026">
      <p>
        This page explains how we process, ship and deliver orders — including
        what to expect when ordering from outside the United States.
      </p>

      <Section title="1. Order processing">
        <p>
          Orders are typically processed within 1–2 business days. Business days
          are Monday to Friday, excluding public holidays. You will receive a
          confirmation email with tracking as soon as your parcel leaves us.
        </p>
      </Section>

      <Section title="2. Shipping rates and delivery times">
        <p>
          Shipping rates and estimated delivery times are calculated at checkout
          based on your destination, the weight of your order and the shipping
          method you select. Delivery estimates are provided by the carrier and
          are not guaranteed.
        </p>
      </Section>

      <Section title="3. International shipping">
        <p>
          International shipping is available to select countries. If your
          country appears at checkout, we can ship to you. If it does not,
          contact us before ordering and we will let you know whether we can
          arrange delivery.
        </p>
      </Section>

      <Section title="4. Customs, duties and import taxes — orders outside the USA">
        <p>
          <strong>
            This section is important if you are ordering from outside the United
            States.
          </strong>
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Prices shown at checkout <strong>do not include</strong> import
            duties, customs fees, VAT/GST or any other charges applied by the
            destination country.
          </li>
          <li>
            Any such charges are set by your local customs authority and are the
            responsibility of the recipient. They are collected by the carrier or
            customs office on delivery, not by us.
          </li>
          <li>
            We are required to declare the full value and accurate contents of
            every shipment. We cannot mark orders as "gift" or declare a lower
            value.
          </li>
          <li>
            Customs inspections can delay delivery beyond the carrier's estimate.
            These delays are outside our control.
          </li>
          <li>
            If a parcel is refused, abandoned or returned to us because duties
            were not paid, we will refund the order value minus outbound and
            return shipping costs and any fees charged to us.
          </li>
        </ul>
        <p>
          We recommend checking your country's import rules and de minimis
          thresholds for collectibles and trading cards before ordering.
        </p>
      </Section>

      <Section title="5. Lost, delayed or damaged parcels">
        <p>
          If your tracking has not updated for an extended period, or your order
          arrives damaged, contact us with your order number and photos where
          relevant. We will work with the carrier to resolve it. Claims must be
          raised within 30 days of the shipping date.
        </p>
      </Section>

      <Section title="6. Incorrect addresses">
        <p>
          Please double-check your shipping address at checkout. We are not able
          to reroute a parcel once it has shipped, and we cannot be held
          responsible for orders sent to an address entered incorrectly. Contact
          us immediately if you spot a mistake — if the order has not yet
          shipped, we will do our best to correct it.
        </p>
      </Section>
    </PolicyLayout>
  );
}
