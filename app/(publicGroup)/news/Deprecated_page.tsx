// import { createFileRoute, Link } from "@tanstack/react-router";
// import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Badge } from "@/components/ui/badge";
import { publicArticles } from "@/lib/articles";
import Link from "next/link";

// export const Route = createFileRoute("/news/")({
//   head: () => ({
//     meta: [
//       { title: "Public News — The Ledger" },
//       { name: "description", content: "Free reporting from The Ledger newsroom. Markets, world, technology and sports updates published daily." },
//       { property: "og:title", content: "Public News — The Ledger" },
//       { property: "og:description", content: "Free daily reporting from The Ledger." },
//     ],
//   }),
//   component: PublicNews,
// });

export default function PublicNews() {
    return (
        <div className="min-h-screen">
            {/* <SiteHeader /> */}
            <main className="mx-auto max-w-6xl px-6 py-12">
                <div className="border-b border-border pb-8">
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        Free to read
                    </p>
                    <h1 className="mt-2 font-serif text-4xl md:text-5xl">
                        Public News
                    </h1>
                    <p className="mt-3 max-w-2xl text-muted-foreground">
                        Daily reporting from our global newsroom — free for
                        everyone, forever. Support this work by subscribing to
                        Premium.
                    </p>
                </div>

                <div className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-3">
                    {publicArticles.map((a) => (
                        <Link
                            key={a.id}
                            href={`/news/${a.id}`}
                            className="group flex flex-col"
                        >
                            <div className="overflow-hidden rounded-lg">
                                <img
                                    src={a.image}
                                    alt={a.title}
                                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <Badge
                                variant="secondary"
                                className="mt-4 self-start rounded-sm text-[10px] uppercase tracking-widest"
                            >
                                {a.category}
                            </Badge>
                            <h2 className="mt-2 font-serif text-2xl leading-snug group-hover:text-accent transition-colors">
                                {a.title}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                {a.dek}
                            </p>
                            <p className="mt-3 text-xs text-muted-foreground">
                                By {a.author} · {a.readTime}
                            </p>
                        </Link>
                    ))}
                </div>
            </main>
            {/* <SiteFooter /> */}
        </div>
    );
}


