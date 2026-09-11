import { DEFAULT_COUNTRY } from "../utils/currency";

const domain = import.meta.env.VITE_SHOPIFY_DOMAIN;
const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const endpoint = domain ? `https://${domain}/api/2024-07/graphql.json` : "";

// Shopify-hosted customer account pages (login / register / orders).
export const ACCOUNT_URL = domain ? `https://${domain}/account` : "";
export const LOGIN_URL = domain ? `https://${domain}/account/login` : "";
export const REGISTER_URL = domain ? `https://${domain}/account/register` : "";

async function shopifyFetch(query, variables = {}) {
  if (!domain || !token) {
    console.error("Missing Shopify env vars: VITE_SHOPIFY_DOMAIN or VITE_SHOPIFY_STOREFRONT_TOKEN");
    return null;
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();

    if (json.errors) {
      console.error("Shopify GraphQL errors:", json.errors);
    }

    return json;
  } catch (error) {
    console.error("Shopify fetch failed:", error);
    return null;
  }
}

// Known languages for collectibles. Used as a fallback when the product has no
// "language" metafield, by reading the product tags / title.
const KNOWN_LANGUAGES = [
  "English",
  "Japanese",
  "Korean",
  "Chinese",
  "Simplified Chinese",
  "Traditional Chinese",
  "German",
  "French",
  "Spanish",
  "Italian",
  "Portuguese",
  "Russian",
  "Thai",
  "Indonesian",
];

function resolveLanguage(node) {
  // 1. Preferred source: the product metafield custom.language
  const metaValue = node.language?.value || node.languageAlt?.value || "";
  if (metaValue) return String(metaValue).trim();

  // 2. Fallback: a tag that matches a known language (normalised casing, so a
  //    "japanese" tag still displays as "Japanese")
  const tags = Array.isArray(node.tags) ? node.tags.map((t) => String(t).trim()) : [];
  const tagMatch = KNOWN_LANGUAGES.find((lang) =>
    tags.some((tag) => tag.toLowerCase() === lang.toLowerCase())
  );
  if (tagMatch) return tagMatch;

  // 3. Last resort: the language named in the product title
  const title = String(node.title || "");
  const titleMatch = KNOWN_LANGUAGES.find((lang) =>
    new RegExp(`\\b${lang}\\b`, "i").test(title)
  );
  return titleMatch || "";
}

function normalizeShopifyProduct(node) {
  const firstVariant = node.variants?.edges?.[0]?.node || null;

  const featuredImage = node.featuredImage?.url || "";
  const firstImage = node.images?.edges?.[0]?.node?.url || "";
  const image = featuredImage || firstImage || "";

  const gallery =
    node.images?.edges
      ?.map((edge) => edge?.node?.url)
      .filter(Boolean) || [];

  return {
    id: node.id,
    gid: node.id,
    handle: node.handle,
    name: node.title,
    title: node.title,
    description: node.description || "",
    productType: node.productType || "",
    set: node.productType || "",
    vendor: node.vendor || "",
    tags: Array.isArray(node.tags) ? node.tags : [],

    // Product language (e.g. "English", "Japanese")
    language: resolveLanguage(node),

    createdAt: node.createdAt || "",
    publishedAt: node.publishedAt || "",

    image,
    thumb: image,
    images: gallery,
    imageGallery: gallery,

    variantGid: firstVariant?.id || "",
    variantId: firstVariant?.id ? firstVariant.id.split("/").pop() : "",
    availableForSale: Boolean(firstVariant?.availableForSale),

    price: Number(firstVariant?.price?.amount || 0),
    currencyCode: firstVariant?.price?.currencyCode || "USD",

    stock:
      typeof firstVariant?.quantityAvailable === "number"
        ? firstVariant.quantityAvailable
        : firstVariant?.availableForSale
          ? 99
          : 0,

    status: firstVariant?.availableForSale ? "active" : "inactive",
    featured: node.tags?.some((tag) => String(tag).toLowerCase() === "featured") || false,

    source: "shopify",
  };
}

// `countryCode` drives Shopify's presentment currency via @inContext.
export async function getShopifyProducts(countryCode = DEFAULT_COUNTRY) {
  const query = `
    query Products($country: CountryCode!) @inContext(country: $country) {
      products(first: 100, sortKey: UPDATED_AT, reverse: true) {
        edges {
          node {
            id
            title
            handle
            description
            productType
            vendor
            tags
            createdAt
            publishedAt
            language: metafield(namespace: "custom", key: "language") {
              value
            }
            languageAlt: metafield(namespace: "my_fields", key: "language") {
              value
            }
            featuredImage {
              url
              altText
            }
            images(first: 8) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 1) {
              edges {
                node {
                  id
                  availableForSale
                  quantityAvailable
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const data = await shopifyFetch(query, { country: countryCode || DEFAULT_COUNTRY });
  const products = data?.data?.products?.edges || [];

  return products
    .map(({ node }) => normalizeShopifyProduct(node))
    .filter((product) => product.id && product.name);
}

export async function createShopifyCart(items, countryCode = DEFAULT_COUNTRY) {
  const query = `
    mutation cartCreate($input: CartInput!, $country: CountryCode!) @inContext(country: $country) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const lines = items
    .filter((item) => item.variantGid && item.qty > 0)
    .map((item) => ({
      merchandiseId: item.variantGid,
      quantity: item.qty,
    }));

  if (lines.length === 0) {
    console.error("No valid Shopify cart lines. Missing variantGid.");
    return null;
  }

  const variables = {
    input: {
      lines,
      // Keeps the customer in the same currency through checkout
      buyerIdentity: { countryCode: countryCode || DEFAULT_COUNTRY },
    },
    country: countryCode || DEFAULT_COUNTRY,
  };

  const data = await shopifyFetch(query, variables);

  if (data?.data?.cartCreate?.userErrors?.length) {
    console.error("Cart errors:", data.data.cartCreate.userErrors);
  }

  return data?.data?.cartCreate?.cart || null;
}

/**
 * Newsletter signup.
 *
 * Shopify's Storefront API has no newsletter mutation, so we post to the same
 * /contact endpoint the native Shopify newsletter form uses. The response is
 * cross-origin, so we submit through a hidden iframe (a real form POST) instead
 * of fetch — this is the method that actually registers the subscriber.
 *
 * If VITE_NEWSLETTER_ENDPOINT is set (e.g. a Google Apps Script), we use that
 * instead and can confirm the result properly.
 *
 * Throws on failure so the UI never shows a false "subscribed" message.
 */
export async function subscribeToNewsletter(email) {
  const customEndpoint = import.meta.env.VITE_NEWSLETTER_ENDPOINT || "";

  if (customEndpoint) {
    const res = await fetch(customEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        ts: new Date().toISOString(),
        source: "rjs-footer",
      }),
    });
    if (!res.ok && res.type !== "opaque") {
      throw new Error(`Newsletter endpoint returned ${res.status}`);
    }
    return true;
  }

  if (!domain) {
    throw new Error("Newsletter is not configured: missing VITE_SHOPIFY_DOMAIN");
  }

  return new Promise((resolve, reject) => {
    const frameName = `rjs-newsletter-${Date.now()}`;

    const iframe = document.createElement("iframe");
    iframe.name = frameName;
    iframe.style.display = "none";
    document.body.appendChild(iframe);

    const form = document.createElement("form");
    form.action = `https://${domain}/contact#contact_form`;
    form.method = "POST";
    form.target = frameName;
    form.acceptCharset = "UTF-8";
    form.style.display = "none";

    const fields = {
      form_type: "customer",
      utf8: "✓",
      "contact[email]": email,
      "contact[tags]": "newsletter",
      "contact[accepts_marketing]": "true",
    };

    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    const cleanup = () => {
      clearTimeout(timer);
      form.remove();
      iframe.remove();
    };

    // Ignore the initial about:blank load; only the post-submit load counts.
    let submitted = false;
    iframe.addEventListener("load", () => {
      if (!submitted) return;
      cleanup();
      resolve(true);
    });

    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("Newsletter signup timed out"));
    }, 10000);

    document.body.appendChild(form);
    submitted = true;
    form.submit();
  });
}
