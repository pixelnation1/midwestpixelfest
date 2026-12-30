import Image from "next/image";
import Link from "next/link";
import { TicketCta } from "@/components/cta/TicketCta";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";
import "./program.css";

type Section = "schedule" | "gaming" | "tournaments" | "cosplay" | "panels";
export function ProgramPage({
  section,
  title,
  accent,
  photo,
  intro,
  action,
  children,
  after,
}: {
  section: Section;
  title: string;
  accent: string;
  photo: string;
  intro: string;
  action: [string, string];
  children: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <div className="program">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: title + " " + accent, path: "/" + section },
        ])}
      />
      <header className="program-hero">
        <Image
          src={"/images/" + photo + ".jpg"}
          fill
          priority
          alt=""
          sizes="(min-width: 900px) 73vw, 100vw"
        />
        <Container>
          <p className="program-label">
            Oct 16–17, 2027 · Webb Hall · Emporia, KS
          </p>
          <h1>
            {title} <span>{accent}</span>
          </h1>
          <p className="program-intro">{intro}</p>
          <div className="program-actions">
            <Link href={action[0]}>{action[1]}</Link>
            <TicketCta source={section} variant="secondary" />
          </div>
        </Container>
      </header>
      <Container className="program-body">
        {children}
        <section className="program-end">
          <div>
            <h2>Make it a weekend</h2>
            <p>
              Compare single-day and weekend passes. Check each activity for
              separate registration or fees.
            </p>
          </div>
          <div className="program-actions">
            {section !== "schedule" && (
              <Link href="/schedule">Weekend planner</Link>
            )}
            <TicketCta source={section} />
          </div>
        </section>
      </Container>
      {after}
    </div>
  );
}
