import { DEFAULT_NOTIFICATION_EMAIL } from "@/lib/forms/mail-addresses";
import { quantity } from "@/lib/booth-plan";

export function EmailInquiry({
  topic,
  choice,
  badges,
  tables,
  area,
}: {
  topic: string;
  choice?: string;
  badges?: string;
  tables?: string;
  area?: string;
}) {
  const sponsor = topic === "Sponsorship";
  const subject = "Midwest Pixel Fest 2027 – " + topic + " inquiry";
  const selection =
    [choice, area].filter(Boolean).join(" · ") || "Help me choose";
  const details = sponsor
    ? selection
    : selection +
      " · Extra badges " +
      (quantity(badges, 20) ?? 0) +
      " · Extra tables " +
      (quantity(tables, 10) ?? 0);
  const body = [
    "Hello Midwest Pixel Fest,",
    "",
    "I’m interested in " + topic + " for October 16–17, 2027.",
    details,
    "",
    "My name and organization: ",
    sponsor
      ? "Our goals for the weekend: "
      : "What I sell and a link to my work: ",
    "",
    "Please send availability and next steps.",
  ].join("\r\n");
  return (
    <section
      className="my-6 rounded-lg border border-cyan/50 bg-panel p-5 sm:p-8"
      data-email-inquiry
    >
      <h2 className="font-display text-2xl uppercase text-gold">
        Contact the team by email
      </h2>
      <p className="my-3">
        The online form is temporarily unavailable. Send us your{" "}
        {sponsor
          ? "goals and preferred sponsorship level"
          : "product details and space preferences"}{" "}
        and we’ll follow up about availability.
      </p>
      <p className="mb-4 font-bold text-cyan">{details}</p>
      <a
        className="fest-ticket inline-flex min-h-12 items-center justify-center"
        href={
          "mailto:" +
          DEFAULT_NOTIFICATION_EMAIL +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body)
        }
      >
        Open email draft
      </a>
      <p className="mt-4 break-words">
        You can also write to{" "}
        <strong className="break-all">{DEFAULT_NOTIFICATION_EMAIL}</strong>.
        Include your name and organization. Please leave out payment details.
      </p>
      <p className="mt-3 text-sm text-muted">
        Send the draft in your email app to reach us. This inquiry does not
        reserve space or create a commitment.
      </p>
    </section>
  );
}
