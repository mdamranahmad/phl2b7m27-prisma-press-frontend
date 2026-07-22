// import { createFileRoute, Link } from "@tanstack/react-router";
// import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Badge } from "@/components/ui/badge";
import { premiumArticles } from "@/lib/articles";
import { Lock, Sparkles } from "lucide-react";
import Link from "next/link";

// export const Route = createFileRoute("/premium")({
//   head: () => ({
//     meta: [
//       { title: "Premium — The Ledger" },
//       { name: "description", content: "In-depth investigations, exclusive datasets and long-form journalism for Ledger Premium subscribers." },
//       { property: "og:title", content: "Premium — The Ledger" },
//       { property: "og:description", content: "Investigations and long-form reporting for subscribers." },
//     ],
//   }),
//   component: PremiumNews,
// });

export default function PremiumNews() {
    return (
        <div className="min-h-screen">
            {/* <SiteHeader /> */}
            <main className="mx-auto max-w-6xl px-6 py-12">
                <div className="border-b border-border pb-8">
                    <div className="inline-flex items-center gap-2 rounded-full bg-premium/20 px-3 py-1 text-xs font-medium text-premium-foreground">
                        <Sparkles className="h-3 w-3" /> Ledger Premium
                    </div>
                    <h1 className="mt-3 font-serif text-4xl md:text-5xl">
                        Premium Reporting
                    </h1>
                    <p className="mt-3 max-w-2xl text-muted-foreground">
                        Investigations, exclusive datasets, and the long reads
                        our editors think best explain the week.
                    </p>
                </div>

                <div className="grid gap-10 py-10 md:grid-cols-2">
                    {premiumArticles.map((a, i) => (
                        <Link
                            key={a.id}
                            href={`/news/${a.id}`}
                            className={`group flex flex-col ${i === 0 ? "md:col-span-2" : ""}`}
                        >
                            <div className="relative overflow-hidden rounded-lg">
                                <img
                                    src={a.image}
                                    alt={a.title}
                                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i === 0 ? "aspect-[21/9]" : "aspect-[4/3]"}`}
                                />
                                <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
                                    <Lock className="h-3 w-3" /> Premium
                                </div>
                            </div>
                            <Badge
                                variant="outline"
                                className="mt-4 self-start rounded-sm text-[10px] uppercase tracking-widest"
                            >
                                {a.category}
                            </Badge>
                            <h2
                                className={`mt-2 font-serif leading-snug group-hover:text-accent transition-colors ${i === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}
                            >
                                {a.title}
                            </h2>
                            <p className="mt-2 text-muted-foreground">
                                {a.dek}
                            </p>
                            <p className="mt-3 text-xs text-muted-foreground">
                                By {a.author} · {a.readTime}
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="mt-10 rounded-xl border border-border bg-primary p-10 text-center text-primary-foreground">
                    <h2 className="font-serif text-3xl">
                        Read every premium story
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">
                        Subscribe to unlock the full archive, weekly briefings,
                        and our data downloads.
                    </p>
                    <Link
                        href="/pricing"
                        className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-background px-6 text-sm font-medium text-foreground hover:opacity-90"
                    >
                        View plans
                    </Link>
                </div>
            </main>
            {/* <SiteFooter /> */}
        </div>
    );
}
