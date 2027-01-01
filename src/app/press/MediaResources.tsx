import Image from "next/image";
import Link from "next/link";
import { assets, blurb, credit, kit } from "@/lib/press";

export function MediaResources() {
  return (
    <section id="resources" className="mb-12">
      <p className="trip-label">Official media resources</p>
      <div className="trip-arrive">
        <div>
          <h2>2027 press kit</h2>
          <p className="mt-4 text-lg">
            Writing a story, posting an event listing or putting up a flyer at
            your local game shop? Get all {assets.length} files together or
            choose one below.
          </p>
          <div className="trip-actions">
            <a href={"/press/download/" + kit} download>
              Download kit (ZIP)
            </a>
            <Link href="/news">Official news</Link>
          </div>
        </div>
        <Image
          src="/share/festival"
          width={1200}
          height={630}
          unoptimized
          alt="Midwest Pixel Fest social artwork with three adventurers overlooking the prairie at sunset"
          className="w-full rounded-lg border border-line"
        />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          {assets.map(([file, title, format]) => (
            <a
              key={file}
              download
              href={"/press/download/" + file}
              className="flex items-center justify-between gap-3 border-b border-line py-3 hover:text-cyan"
            >
              <span>
                <strong className="block text-lg">{title}</strong>
                <span className="text-muted">{format}</span>
              </span>
              <span className="text-xl text-cyan" aria-hidden>
                ↓
              </span>
            </a>
          ))}
        </div>
        <div className="trip-tools">
          <h3>For your calendar</h3>
          <p className="mt-4 text-lg leading-relaxed">{blurb}</p>
          <p className="mt-4 font-semibold">
            1331 Market St., Emporia, KS 66801
          </p>
          <Link
            href="/about#team"
            className="mt-4 inline-block font-bold text-cyan"
          >
            Meet organizer Nate Jobe →
          </Link>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Image
          src="/logo.jpg"
          width={92}
          height={92}
          className="rounded-full"
          alt="Midwest Pixel Fest logo"
        />
        <div className="max-w-3xl">
          <h3>Using the artwork</h3>
          <p className="mt-2 text-muted">
            {credit} This is our first year. Site imagery illustrates the event
            and does not document previous attendance.
          </p>
        </div>
      </div>
    </section>
  );
}
