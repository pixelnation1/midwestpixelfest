import { EventCta } from "@/components/cta/EventCta";
import {
  artistAlleySetup,
  getArtistAlleyApplyCta,
  getCosplayVendorApplyCta,
  getVendorHallApplyCta,
  vendorPricing,
} from "@/lib/vendors";
import { ANALYTICS_EVENTS } from "@/lib/analytics";
export function MarketOptions({
  founding,
  online,
}: {
  founding: boolean;
  online: boolean;
}) {
  const rate = founding ? "founding" : "regular";
  const paths = [
    {
      key: "vendor",
      title: "Vendor Hall",
      label: "Retailers",
      price: vendorPricing.standard10x10[rate],
      copy: "Bring games, trading cards, collectibles or apparel. Choose a 10×10 or 10×20 booth.",
      cta: getVendorHallApplyCta(),
    },
    {
      key: "artist",
      title: "Artist Alley",
      label: "Independent artists",
      price: vendorPricing.artistAlley[rate],
      copy: "Sell your original prints, comics, books and handmade goods. " + artistAlleySetup.summary,
      cta: getArtistAlleyApplyCta(),
    },
    {
      key: "cosplay",
      title: "Cosplay creators",
      label: "Costume & prop makers",
      price: vendorPricing.artistAlley[rate],
      copy: "Sell props, accessories or character prints. Request a table or booth. Guest appearances are separate.",
      cta: getCosplayVendorApplyCta(),
    },
  ];
  return (
    <div className="market-options" id="vendor-fit">
      {paths.map(({ key, title, label, price, copy, cta }) => (
        <article
          key={key}
          id={
            key === "artist"
              ? "artists"
              : key === "cosplay"
                ? "cosplay-creators"
                : "vendor-hall"
          }
        >
          <p className="market-label">{label}</p>
          <h2>{title}</h2>
          <p>{copy}</p>
          <strong>
            From ${price} <small>/ weekend</small>
          </strong>
          <EventCta
            href={cta.href}
            external={cta.external}
            className="fest-ticket"
            label={
              cta.mode === "apply"
                ? (online ? "Apply · " : "Ask about ") + title
                : cta.label
            }
            eventName={ANALYTICS_EVENTS.vendor_path_select}
            eventPayload={{ channel: key }}
          />
        </article>
      ))}
    </div>
  );
}
