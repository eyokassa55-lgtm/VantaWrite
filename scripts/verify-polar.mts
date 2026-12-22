// Read-only check of the same product catalog used by checkout and fulfillment.
import { config } from "dotenv";
import { Polar } from "@polar-sh/sdk";

config({ path: ".env.local", override: true });
config({ override: false });

const { POLAR_PRODUCTS, getBillingProductByProductId } = await import("../src/lib/billing");
const { getConfiguredPolarServer } = await import("../src/lib/polar-config");
const server = getConfiguredPolarServer();
const accessToken = process.env.POLAR_ACCESS_TOKEN?.trim();
if (!accessToken) throw new Error("Missing POLAR_ACCESS_TOKEN");
const polar = new Polar({ accessToken, server });
const org = process.env.NEXT_PUBLIC_POLAR_ORGANIZATION_ID?.trim();
console.log("Checking Polar products on", server);

for (const plan of Object.values(POLAR_PRODUCTS)) {
  try {
    const product = await polar.products.get({ id: plan.productId });
    const valid = !product.isArchived &&
      (!org || product.organizationId === org) &&
      product.name === plan.name &&
      (product.recurringInterval ?? "one_time") === plan.interval &&
      product.prices.some(price => price.amountType === "fixed" &&
        price.priceCurrency === "usd" && price.priceAmount === Math.round(plan.price * 100)) &&
      getBillingProductByProductId(product.id)?.key === plan.key;
    console.log(plan.key, valid ? "OK" : "Catalog mismatch");
    if (!valid) process.exitCode = 1;
  } catch (error) {
    const status = (error as { statusCode?: number }).statusCode;
    console.error(plan.key, "Polar lookup failed", status ?? "network or SDK error");
    process.exitCode = 1;
  }
}
