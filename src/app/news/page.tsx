import { Suspense } from "react";
import { Announcements } from "@/components/promotion/Announcements";
import type { Metadata } from "next";
import { EmailSignup } from "@/components/home/EmailSignup";
import { TripHeader } from "@/components/visit/TripHeader";
import { Container } from "@/components/ui/Container";
import { NewsCard } from "@/components/news/NewsCard";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { getAllNews } from "@/content/news";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Guest & Exhibitor News | Midwest Pixel Fest 2027",
  description:
    "Official Midwest Pixel Fest news and announcements for the Emporia, Kansas convention — dates, vendors, guests, and planning updates.",
  path: "/news",
});

export const dynamic = "force-dynamic";
export default function NewsPage() {
  const articles = getAllNews();

  return (
    <>
      <TripHeader page="news" />
      <Container className="trip-guide">
        {" "}
        <Suspense fallback={<p>Loading the public lineup…</p>}>
          <Announcements />
        </Suspense>
        <h2 className="mb-6 font-display text-3xl uppercase">
          Festival announcements
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <NewsCard article={article} />
            </li>
          ))}
        </ul>
        <RelatedLinks
          links={[
            { href: "/about", label: "About" },
            { href: "/faq", label: "FAQ" },
            { href: "/schedule", label: "Schedule" },
            { href: "/tickets", label: "Tickets" },
          ]}
        />
      </Container>
      <EmailSignup
        title="Get lineup alerts"
        description="Join the festival list for guest announcements, vendors and tournament news."
      />
    </>
  );
}
