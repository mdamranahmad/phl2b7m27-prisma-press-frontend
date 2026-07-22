"use client"
// import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
// import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, CreditCard, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

// export const Route = createFileRoute("/pricing")({
//   head: () => ({
//     meta: [
//       { title: "Subscribe — Ledger Plans & Pricing" },
//       { name: "description", content: "Choose a Ledger plan. Reader, Premium, or Newsroom — monthly or annual pricing with a 14-day trial." },
//       { property: "og:title", content: "Subscribe — Ledger Plans & Pricing" },
//       { property: "og:description", content: "Plans and pricing for The Ledger." },
//     ],
//   }),
//   component: Pricing,
// });

type Plan = {
    id: string;
    name: string;
    tagline: string;
    monthly: number;
    annual: number;
    features: string[];
    featured?: boolean;
};

const plans: Plan[] = [
    {
        id: "reader",
        name: "Reader",
        tagline: "For occasional readers",
        monthly: 0,
        annual: 0,
        features: [
            "All public news, forever free",
            "Daily headline newsletter",
            "Comment on public stories",
            "Save up to 10 articles",
        ],
    },
    {
        id: "premium",
        name: "Premium",
        tagline: "Our full journalism",
        monthly: 12,
        annual: 108,
        featured: true,
        features: [
            "Everything in Reader",
            "Full access to premium investigations",
            "Weekly Editor's Briefing",
            "Ad-free reading experience",
            "Downloadable data & long reads",
        ],
    },
    {
        id: "newsroom",
        name: "Newsroom",
        tagline: "For teams and classrooms",
        monthly: 39,
        annual: 348,
        features: [
            "Up to 10 seats",
            "Everything in Premium",
            "Team analytics dashboard",
            "Priority support",
            "API access to article metadata",
        ],
    },
];

export default function Pricing() {
    const [billing, setBilling] = useState<"monthly" | "annual">("annual");
    const [selected, setSelected] = useState<Plan>(plans[1]);
    const [step, setStep] = useState<"plans" | "checkout">("plans");

    const price = billing === "monthly" ? selected.monthly : selected.annual;
    const perLabel = billing === "monthly" ? "/mo" : "/yr";

    return (
        <div className="min-h-screen">
            {/* <SiteHeader /> */}
            <Toaster />
            <main className="mx-auto max-w-6xl px-6 py-12">
                {step === "plans" ? (
                    <>
                        <div className="text-center">
                            <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                                <Sparkles className="h-3 w-3 text-accent" />{" "}
                                14-day free trial · cancel anytime
                            </div>
                            <h1 className="mt-4 font-serif text-4xl md:text-5xl">
                                Support the reporting that matters.
                            </h1>
                            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                                Choose the plan that fits how you read. All
                                plans include our public news archive.
                            </p>

                            <div className="mx-auto mt-8 inline-flex items-center rounded-full border border-border bg-card p-1 text-sm">
                                {(["monthly", "annual"] as const).map((b) => (
                                    <button
                                        key={b}
                                        onClick={() => setBilling(b)}
                                        className={`rounded-full px-4 py-1.5 capitalize transition-colors ${billing === b ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                                    >
                                        {b}
                                        {b === "annual" && (
                                            <span className="ml-1.5 text-xs opacity-80">
                                                − save 25%
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-12 grid gap-6 md:grid-cols-3">
                            {plans.map((p) => {
                                const amount =
                                    billing === "monthly"
                                        ? p.monthly
                                        : p.annual;
                                return (
                                    <div
                                        key={p.id}
                                        className={`relative flex flex-col rounded-2xl border p-8 ${p.featured ? "border-accent bg-card shadow-lg" : "border-border bg-card"}`}
                                    >
                                        {p.featured && (
                                            <div className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                                                Most popular
                                            </div>
                                        )}
                                        <h2 className="font-serif text-2xl">
                                            {p.name}
                                        </h2>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {p.tagline}
                                        </p>
                                        <div className="mt-6 flex items-baseline gap-1">
                                            <span className="font-serif text-5xl">
                                                ${amount}
                                            </span>
                                            <span className="text-muted-foreground">
                                                {amount === 0
                                                    ? ""
                                                    : billing === "monthly"
                                                      ? "/mo"
                                                      : "/yr"}
                                            </span>
                                        </div>
                                        <ul className="mt-6 flex-1 space-y-3 text-sm">
                                            {p.features.map((f) => (
                                                <li
                                                    key={f}
                                                    className="flex items-start gap-2"
                                                >
                                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                                    <span>{f}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Button
                                            className="mt-8 w-full"
                                            variant={
                                                p.featured
                                                    ? "default"
                                                    : "outline"
                                            }
                                            onClick={() => {
                                                setSelected(p);
                                                if (p.monthly === 0) {
                                                    toast.success(
                                                        "You're on the Reader plan.",
                                                    );
                                                } else {
                                                    setStep("checkout");
                                                }
                                            }}
                                        >
                                            {p.monthly === 0
                                                ? "Continue free"
                                                : `Choose ${p.name}`}
                                        </Button>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="mt-10 text-center text-xs text-muted-foreground">
                            Prices in USD. Taxes may apply. Student and
                            non-profit discounts available on request.
                        </p>
                    </>
                ) : (
                    <CheckoutForm
                        plan={selected}
                        price={price}
                        perLabel={perLabel}
                        onBack={() => setStep("plans")}
                    />
                )}
            </main>
            {/* <SiteFooter /> */}
        </div>
    );
}

function CheckoutForm({
    plan,
    price,
    perLabel,
    onBack,
}: {
    plan: Plan;
    price: number;
    perLabel: string;
    onBack: () => void;
}) {
    const [submitting, setSubmitting] = useState(false);

    return (
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.2fr_1fr]">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitting(true);
                    setTimeout(() => {
                        setSubmitting(false);
                        toast.success(
                            `Welcome to PrismaPress ${plan.name} — your trial has started.`,
                        );
                    }, 900);
                }}
                className="space-y-6"
            >
                <div>
                    <button
                        type="button"
                        onClick={onBack}
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        ← Change plan
                    </button>
                    <h1 className="mt-2 font-serif text-3xl md:text-4xl">
                        Complete your subscription
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Start your 14-day free trial. We'll email a reminder
                        before billing begins.
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-6">
                    <h2 className="font-serif text-lg">Account</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <Label htmlFor="first">First name</Label>
                            <Input
                                id="first"
                                required
                                className="mt-1.5"
                                placeholder="Ada"
                            />
                        </div>
                        <div>
                            <Label htmlFor="last">Last name</Label>
                            <Input
                                id="last"
                                required
                                className="mt-1.5"
                                placeholder="Lovelace"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                className="mt-1.5"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-6">
                    <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-accent" />
                        <h2 className="font-serif text-lg">Payment</h2>
                    </div>
                    <div className="mt-4 grid gap-4">
                        <div>
                            <Label htmlFor="card">Card number</Label>
                            <Input
                                id="card"
                                required
                                className="mt-1.5"
                                placeholder="4242 4242 4242 4242"
                                inputMode="numeric"
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <Label htmlFor="exp">Expiry</Label>
                                <Input
                                    id="exp"
                                    required
                                    className="mt-1.5"
                                    placeholder="MM/YY"
                                />
                            </div>
                            <div>
                                <Label htmlFor="cvc">CVC</Label>
                                <Input
                                    id="cvc"
                                    required
                                    className="mt-1.5"
                                    placeholder="123"
                                />
                            </div>
                            <div>
                                <Label htmlFor="zip">Postal code</Label>
                                <Input
                                    id="zip"
                                    required
                                    className="mt-1.5"
                                    placeholder="10001"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={submitting}
                >
                    {submitting
                        ? "Starting your trial…"
                        : `Start free trial — then $${price}${perLabel}`}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                    By subscribing you agree to our terms. This is a demo
                    checkout — no real card is charged.
                </p>
            </form>

            <aside className="h-fit rounded-xl border border-border bg-secondary/40 p-6">
                <h2 className="font-serif text-lg">Order summary</h2>
                <div className="mt-4 flex items-center justify-between border-b border-border pb-4">
                    <div>
                        <p className="font-medium">Ledger {plan.name}</p>
                        <p className="text-xs text-muted-foreground">
                            {plan.tagline}
                        </p>
                    </div>
                    <p className="font-serif text-xl">
                        ${price}
                        {perLabel}
                    </p>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                    {plan.features.slice(0, 5).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                            <span>{f}</span>
                        </li>
                    ))}
                </ul>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                    <span>Due today</span>
                    <span className="font-medium">$0.00</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                    Then ${price}
                    {perLabel} after 14-day trial.
                </p>
            </aside>
        </div>
    );
}
