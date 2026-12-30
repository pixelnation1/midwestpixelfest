import Link from "next/link";
export default function Organizer() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-paper">
      <p className="font-bold uppercase tracking-widest text-gold">
        Midwest Pixel Fest
      </p>
      <h1 className="mt-6 font-display text-4xl uppercase">Organizer access</h1>
      <p className="my-6">
        This site no longer hosts a staff login. Organizers can use their
        existing private Command Center bookmark and festival mailbox.
      </p>
      <Link className="text-cyan underline" href="/">
        Return to the festival
      </Link>
    </div>
  );
}
