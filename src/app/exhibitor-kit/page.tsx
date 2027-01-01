import Link from "next/link";
import { listPublishedVendors } from "@/lib/persistence/directory";
import { absoluteUrl } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
import { artPath, kitLink } from "@/lib/exhibitor-kit";
import { Copy } from "./Copy";

export const metadata = createPageMetadata({
  title: "Exhibitor Social Graphics & Captions | Midwest Pixel Fest 2027",
  description: "Download free Midwest Pixel Fest graphics and captions for your booth, Artist Alley table or cosplay business in Emporia, Kansas.",
  path: "/exhibitor-kit",
  exhibitorImage: artPath(undefined, "wide", "invite"),
});

export default async function Kit({ searchParams }: {
  searchParams: Promise<{ profile?: string; voice?: string }>;
}) {
  const q = await searchParams;
  const vendors = await listPublishedVendors();
  const vendor = vendors.find(v => v.id === q.profile);
  const voice = q.voice === "spotlight" ? "spotlight" : "invite";
  const spotlight = voice === "spotlight";
  const url = absoluteUrl(kitLink(vendor?.id));
  const intro = spotlight
    ? (vendor ? "Meet " + vendor.displayName + " at Midwest Pixel Fest! " + vendor.shortDescription : "Discover independent artists, game vendors and collectibles at Midwest Pixel Fest!")
    : (vendor ? vendor.displayName + " is exhibiting at Midwest Pixel Fest!" : "We’re exhibiting at Midwest Pixel Fest!");
  const place = vendor?.boothLocation ? " Find us at " + vendor.boothLocation + "." : "";
  const caption = intro + "\n\nOctober 16–17, 2027 • Webb Hall, Emporia State University, Emporia, Kansas." +
    (spotlight ? place.replace("Find us", "Find them") : place);
  const tab = (mode: string) => "/exhibitor-kit?voice=" + mode + (vendor ? "&profile=" + encodeURIComponent(vendor.id) : "");
  return <section className="mx-auto max-w-6xl px-5 py-12 text-paper">
    <Link className="font-bold text-cyan" href="/exhibitors">← Exhibitor directory</Link>
    <h1 className="mt-6 font-display text-4xl uppercase sm:text-6xl">Exhibitor <span className="text-gold">media kit</span></h1>
    <p className="mt-4 max-w-2xl text-lg">Share your appearance after the festival team clears your announcement. Choose a format, download the artwork and copy a caption.</p>
    {q.profile && !vendor && <p role="status" className="mt-4 text-gold">That profile is unavailable. Showing general festival artwork.</p>}
    {vendors.length ? <form action="/exhibitor-kit" className="mt-6 flex flex-wrap items-end gap-3">
      <input type="hidden" name="voice" value={voice}/>
      <label className="min-w-0">Public profile<select name="profile" className="mt-1 block min-h-12 w-full max-w-sm bg-white p-2 text-black" defaultValue={vendor?.id ?? ""}>
        <option value="">General artwork</option>
        {vendors.map(v => <option value={v.id} key={v.id}>{v.displayName}</option>)}
      </select></label>
      <button className="min-h-12 bg-cyan px-5 font-bold text-ink">Load kit</button>
    </form> : <p className="mt-4 text-cyan">Personalized kits appear when exhibitor profiles go public.</p>}
    <nav aria-label="Caption perspective" className="my-7 flex flex-wrap gap-2">
      {(["invite","spotlight"] as const).map(m=><Link href={tab(m)} key={m} aria-current={voice===m ? "page" : undefined}
        className={"inline-flex min-h-12 items-center border px-4 font-bold " + (voice===m ? "border-gold bg-gold text-ink" : "border-cyan text-cyan")}>
        {m==="invite" ? "We’re exhibiting" : "Festival spotlight"}</Link>)}
    </nav>
    <div className="grid gap-8 md:grid-cols-2">
      <div className="min-w-0">
        {/* Native PNG downloads keep the artwork at its original size. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="w-full border border-cyan/40" src={artPath(vendor?.id,"square",voice)} alt={intro} width="1080" height="1080"/>
        <div className="mt-4 flex flex-wrap gap-3">{(["square","wide"] as const).map(size=>
          <a key={size} className="inline-flex min-h-12 items-center bg-gold px-4 font-bold text-ink" download href={artPath(vendor?.id,size,voice)+"&download=1"}>
            ↓ {size==="square" ? "Square 1080 × 1080" : "Wide 1200 × 630"}</a>)}</div>
      </div>
      <div className="min-w-0 space-y-4">
        <Copy label={vendor ? "Personalized link" : "Directory link"} value={url}/>
        <Copy label="Facebook" value={caption+"\n\nPlan your visit: "+url}/>
        <Copy label="Instagram" value={caption+"\n\nSave the date and visit midwestpixelfest.com for tickets.\n#MidwestPixelFest #EmporiaKS #KansasGaming"}/>
        <p>For Instagram, add the link to your bio or a Story link sticker.</p>
      </div>
    </div>
  </section>;
}
