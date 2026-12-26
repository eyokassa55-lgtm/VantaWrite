"use client";

import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

import { Check, Gift, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { isClerkEnabled } from "@/lib/auth-config";
import {
  CREDIT_TOPUPS,
  PRICING_PLANS,
  pricingPlanFeatures,
  type PricingPlan,
} from "@/lib/landing-data";
import { cn } from "@/lib/utils";

function formatUsPrice(amount: number) {
  return `US$${amount.toFixed(2)}`;
}

function monthlyEquivalent(yearlyPrice: number) {
  return (yearlyPrice / 12).toFixed(2);
}

export function PricingSection({
  headingLevel = "h2",
}: {
  headingLevel?: "h1" | "h2";
}) {
  if (!isClerkEnabled) {
    return (
      <PricingSectionInner headingLevel={headingLevel} isSignedIn={false} />
    );
  }

  return <PricingSectionWithAuth headingLevel={headingLevel} />;
}

function PricingSectionWithAuth({
  headingLevel,
}: {
  headingLevel: "h1" | "h2";
}) {
  const { isSignedIn } = useAuth();
  return (
    <PricingSectionInner
      headingLevel={headingLevel}
      isSignedIn={Boolean(isSignedIn)}
    />
  );
}

function PricingSectionInner({
  headingLevel,
  isSignedIn,
}: {
  headingLevel: "h1" | "h2";
  isSignedIn: boolean;
}) {
  const [yearly, setYearly] = useState(false);
  const [loadingProductKey, setLoadingProductKey] = useState<string | null>(
    null,
  );
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const paidPlans = useMemo(
    () => PRICING_PLANS.filter((plan) => !plan.isFree),
    [],
  );

  const startCheckout = useCallback((productKey: string) => {
    setCheckoutError(null);
    setLoadingProductKey(productKey);
    window.location.assign(
      `/api/checkout/polar?productKey=${encodeURIComponent(productKey)}`,
    );
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("checkout_error");
    if (!error) return;
    setCheckoutError(error);
    params.delete("checkout_error");
    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`,
    );
  }, []);

  useEffect(() => {
    if (!isSignedIn) return;
    const params = new URLSearchParams(window.location.search);
    const productKey = params.get("checkout");
    if (!productKey) return;
    params.delete("checkout");
    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`,
    );
    startCheckout(productKey);
  }, [isSignedIn, startCheckout]);

  const TitleTag = headingLevel;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className={headingLevel === "h1" ? "standalone" : "chapter"}
    >
      <Container className="max-w-6xl">
        <div className="plan-intro">
          <div>
            <span className="kicker">Pricing</span>
            <TitleTag id="pricing-heading">
              {headingLevel === "h1" ? (
                "Plans and pricing"
              ) : (
                <>
                  Pick your <em>writing plan</em>
                </>
              )}
            </TitleTag>
            <p>
              {isSignedIn ? (
                <Link className="text-primary underline underline-offset-4" href={ROUTES.humanizer}>
                  Open the editor
                </Link>
              ) : (
                <Link className="text-primary underline underline-offset-4" href={ROUTES.signUp}>
                  Sign up free
                </Link>
              )}{" "}
              {isSignedIn ? "to revise a draft." : "for 300 credits each month."} Each input word uses one credit.
            </p>
          </div>
          {headingLevel === "h1" && (
            <aside>
              <div>
                Credit usage <strong>1 per word</strong>
              </div>
              <div>
                Annual savings <strong>50%</strong>
              </div>
              <p>
                Every paid plan includes writing styles, version history, and
                export tools.
              </p>
            </aside>
          )}
        </div>
        <div className="gift" id="annual">
          <div className="tag">
            <Gift size={44} />A gift for you
            <strong>
              50%<small>off</small>
            </strong>
            On yearly plans
          </div>
          <div>
            <span>❄ &nbsp; Holiday gift</span>
            <h2>
              Unwrap <b>50% off</b>
              <br />
              yearly plans
            </h2>
            <p>
              Enjoy a full year of natural, clear writing for half the monthly
              price.
            </p>
          </div>
          <div>
            <small>Annual billing</small>
            <button
              onClick={() => {
                setYearly(true);
                document.getElementById("billing")?.scrollIntoView();
              }}
            >
              {" "}
              <Gift size={18} /> Unwrap 50% off <ArrowRight size={16} />
            </button>
            <p>Yearly billing · cancel anytime</p>
          </div>
        </div>
        <div id="billing" className="mb-12 flex flex-col items-center gap-3">
          <div
            className="inline-flex max-w-full flex-wrap items-center justify-center rounded-full border border-border/80 bg-card p-1 shadow-[0_1px_2px_rgba(15,23,20,0.04),0_8px_20px_rgba(13,92,69,0.08)]"
            role="group"
            aria-label="Billing period"
          >
            <button
              type="button"
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-shadow",
                !yearly
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted hover:text-foreground",
              )}
            >
              Monthly billing
            </button>
            <button
              type="button"
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
              className={cn(
                "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-shadow",
                yearly
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted hover:text-foreground",
              )}
            >
              Yearly billing
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                  yearly
                    ? "bg-accent-light text-primary"
                    : "bg-accent/15 text-primary",
                )}
              >
                Save 50%
              </span>
            </button>
          </div>
          <p className="max-w-xl text-center text-sm text-muted">
            {yearly
              ? "Annual prices include 50% off every paid plan — billed once per year until cancelled. A full year of words is added up front."
              : "Monthly prices below are billed every month and renew each month until cancelled."}
          </p>
          {checkoutError ? (
            <p
              role="alert"
              className="max-w-xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
            >
              {checkoutError}
            </p>
          ) : null}
        </div>

        <div className="mx-auto grid max-w-6xl items-stretch gap-4 lg:grid-cols-3 md:gap-5">
          {paidPlans.map((plan) => {
            const productKey = yearly
              ? plan.yearlyProductKey
              : plan.monthlyProductKey;
            const isOpening = Boolean(
              productKey && loadingProductKey === productKey,
            );
            const featured = Boolean(plan.featured);

            return (
              <article
                key={plan.name}
                className={cn(
                  "relative mx-auto flex w-full max-w-sm flex-col rounded-xl border px-4 pb-4 pt-6 lg:mx-0 lg:max-w-none sm:px-5 sm:pb-5 sm:pt-7",
                  featured
                    ? "z-10 border-primary bg-primary text-white shadow-[0_16px_40px_rgba(13,92,69,0.24)] md:-mt-1 md:mb-1"
                    : "border-border/80 bg-card text-foreground shadow-[0_1px_2px_rgba(15,23,20,0.04)]",
                )}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent-light px-3 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-foreground">
                    Most popular
                  </span>
                )}

                <div className="text-center">
                  <p
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-[0.2em]",
                      featured ? "text-white/75" : "text-muted",
                    )}
                  >
                    {plan.name}
                  </p>

                  <PlanPrice plan={plan} yearly={yearly} featured={featured} />

                  <p
                    className={cn(
                      "mx-auto mt-3 text-base font-medium leading-5",
                      featured ? "text-white/80" : "text-muted",
                    )}
                  >
                    {pricingPlanFeatures(plan, yearly)[0]}
                  </p>

                  {!productKey ? (
                    <Button
                      href={plan.href}

                      className={cn(
                        "mt-4 w-full rounded-full py-2.5 text-xs font-bold",
                        featured
                          ? "bg-white text-primary hover:bg-white/90"
                          : "border border-border bg-transparent text-foreground hover:bg-mint-dark/40",
                      )}
                    >
                      {plan.cta}
                    </Button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startCheckout(productKey)}
                      disabled={Boolean(loadingProductKey)}
                      className={cn(
                        "mt-4 inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-xs font-bold transition-colors disabled:opacity-50",
                        featured
                          ? "bg-white text-primary hover:bg-white/90"
                          : "border border-border bg-transparent text-foreground hover:bg-mint-dark/40",
                      )}
                    >
                      {isOpening ? "Subscribing..." : plan.cta}
                    </button>
                  )}

                  <p
                    className={cn(
                      "mt-2 text-[10px]",
                      featured ? "text-white/85" : "text-muted",
                    )}
                  >
                    No hidden fees · Cancel anytime
                  </p>
                </div>

                <ul
                  className={cn(
                    "mt-4 flex-1 space-y-2 border-t pt-4 text-left",
                    featured ? "border-white/15" : "border-border/40",
                  )}
                >
                  {pricingPlanFeatures(plan, yearly)
                    .slice(1)
                    .map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-2 text-xs leading-snug",
                          featured ? "text-white/92" : "text-foreground/90",
                        )}
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            featured ? "text-accent-light" : "text-accent",
                          )}
                          aria-hidden
                        />
                        {feature}
                      </li>
                    ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-accent/20 bg-accent-light/40 p-3 sm:mt-8 sm:p-4">
          <div className="flex flex-col gap-1 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                One-time top-ups
              </p>
              <p className="mt-0.5 text-sm font-medium text-foreground">
                Extra credits without changing your plan
              </p>
            </div>
            <p className="text-[11px] leading-5 text-muted sm:max-w-xs sm:text-right">
              Billed once through Polar. Does not renew.
            </p>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-2.5">
            {CREDIT_TOPUPS.map((topup) => (
              <article
                key={topup.name}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2.5",
                  topup.featured ? "border-primary/70" : "border-border/70",
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="truncate text-xs font-semibold text-foreground">
                      {topup.name}
                    </h4>
                    {topup.featured && (
                      <span className="shrink-0 rounded-full bg-primary px-1.5 py-px text-[9px] font-semibold text-primary-foreground">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[10px] text-muted">
                    {topup.credits.toLocaleString()} credits ·{" "}
                    {formatUsPrice(topup.price)}
                  </p>
                </div>

                <Button
                  onClick={() => startCheckout(topup.productKey)}
                  disabled={Boolean(loadingProductKey)}
                  variant={topup.featured ? "primary" : "secondary"}
                  size="sm"
                  className={cn(
                    "shrink-0 rounded-lg px-3 py-1.5 text-[11px]",
                    topup.featured && "bg-primary hover:bg-primary-hover",
                  )}
                >
                  {loadingProductKey === topup.productKey ? "..." : "Buy"}
                </Button>
              </article>
            ))}
          </div>
        </div>
        {headingLevel === "h1" && (
          <nav aria-label="Plan help" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-primary underline underline-offset-4">
            <Link href={ROUTES.faq}>Credits and billing FAQ</Link>
            <Link href={ROUTES.refunds}>Refunds and cancellation</Link>
            <Link href={ROUTES.contact}>Contact support</Link>
          </nav>
        )}
      </Container>
    </section>
  );
}

function PlanPrice({
  plan,
  yearly,
  featured = false,
}: {
  plan: PricingPlan;
  yearly: boolean;
  featured?: boolean;
}) {
  const mutedClass = featured ? "text-white/85" : "text-muted";
  const strikeClass = featured ? "text-white/80" : "text-muted";

  if (plan.isFree) {
    return (
      <div className="mt-4 flex items-baseline justify-center gap-1">
        <span className="text-4xl font-bold tracking-[-0.03em]">$0.00</span>
        <span className={cn("text-sm", mutedClass)}>/mo</span>
      </div>
    );
  }

  if (yearly) {
    return (
      <>
        <p className={cn("mt-3 text-xs line-through", strikeClass)}>
          {formatUsPrice(plan.monthlyPrice)}
        </p>
        <div className="mt-0.5 flex items-baseline justify-center gap-1">
          <span className="text-[1.85rem] font-bold leading-none tracking-[-0.03em] sm:text-[2rem]">
            {formatUsPrice(Number(monthlyEquivalent(plan.yearlyPrice)))}
          </span>
          <span className={cn("text-xs font-medium", mutedClass)}>/mo</span>
        </div>
        <p className={cn("mt-1.5 text-[10px]", mutedClass)}>
          Billed annually at {formatUsPrice(plan.yearlyPrice)}
        </p>
      </>
    );
  }

  return (
    <>
      <div className="mt-3 flex items-baseline justify-center gap-1">
        <span className="text-[1.85rem] font-bold leading-none tracking-[-0.03em] sm:text-[2rem]">
          {formatUsPrice(plan.monthlyPrice)}
        </span>
        <span className={cn("text-xs font-medium", mutedClass)}>/mo</span>
      </div>
      <p className={cn("mt-1.5 text-[10px]", mutedClass)}>Billed monthly</p>
    </>
  );
}
