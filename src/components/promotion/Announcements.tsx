import Link from "next/link";
import { getAllGuests } from "@/content/guests";
import { listPublishedVendors } from "@/lib/persistence/directory";
import { listPublicGuestExperiences } from "@/lib/persistence/guest-experiences";
import { ShareLink } from "./ShareLink";
export async function Announcements() {
  const [guests, shops] = await Promise.all([
    listPublicGuestExperiences(),
    listPublishedVendors(),
  ]);
  const talent = [
    ...guests.map((g) => ({
      slug: g.slug,
      name: g.display_name,
      role: g.role_label,
    })),
    ...getAllGuests().filter((g) => !guests.some((p) => p.slug === g.slug)),
  ];
  const groups = [
    {
      label: "Guests & creators",
      url: "/guests",
      empty:
        "Get the first announcements and follow signing and photo schedules.",
      items: talent.map((g) => ({
        title: g.name,
        role: g.role,
        path: "/guests/" + g.slug,
      })),
    },
    {
      label: "Vendors & artists",
      url: "/exhibitors",
      empty:
        "Follow the exhibitor directory for shops, artists and booth details.",
      items: shops.map((v) => ({
        title: v.displayName,
        role: v.exhibitorType,
        path: "/exhibitors/" + v.id,
      })),
    },
  ];
  return (
    <section className="mb-12">
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((g) => (
          <div
            key={g.url}
            className="min-w-0 rounded-lg border border-line border-t-4 border-t-gold bg-panel p-6"
          >
            <h2 className="font-display text-3xl uppercase">{g.label}</h2>
            {g.items.length ? (
              g.items.slice(0, 3).map((r) => (
                <div key={r.path} className="mt-4 border-b border-line">
                  <p className="text-sm text-muted">{r.role}</p>
                  <Link
                    className="inline-block py-2 text-xl font-bold wrap-anywhere text-cyan"
                    href={r.path}
                  >
                    {r.title} →
                  </Link>
                  <ShareLink
                    title={r.title + " at Midwest Pixel Fest"}
                    path={r.path}
                  />
                </div>
              ))
            ) : (
              <p className="mt-4 text-muted">{g.empty}</p>
            )}
            <Link
              href={g.url}
              className="mt-3 inline-flex min-h-11 items-center font-bold text-cyan"
            >
              Explore {g.label.toLowerCase()} →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
