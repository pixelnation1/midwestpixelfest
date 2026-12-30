export type NewsSection = {
  heading?: string;
  paragraphs: string[];
};

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  category: string;
  image?: string;
  seoTitle: string;
  seoDescription: string;
  related: Array<{ href: string; label: string }>;
  body: NewsSection[];
};

export const newsArticles: NewsArticle[] = [
  {
    slug:"share-the-fest",
    title:"Share the fest with your local game shop",
    excerpt:"Download the official flyer, social artwork and calendar listing for October 16–17 in Emporia.",
    publishedAt:"2026-12-29",
    category:"Community",
    seoTitle:"Midwest Pixel Fest 2027 flyer and press kit",
    seoDescription:"Download the Midwest Pixel Fest flyer, social artwork, logo and event information for local coverage in Emporia, Kansas.",
    related:[{href:"/press#resources",label:"Get the press kit"},{href:"/about",label:"Meet the team"},{href:"/press/inquiry",label:"Request an interview"},{href:"/tickets",label:"Get tickets"}],
    body:[
    {heading:"Pin it to the board",paragraphs:["Have a favorite game shop, library or campus club? Ask if you can post our new letter-size flyer. The QR code takes readers straight to the festival website for tickets and updates."]},
    {heading:"Invite your group",paragraphs:["The press kit includes a graphic for group chats and social posts, plus a short listing you can paste into a community calendar. We’ll meet October 16–17, 2027, in Webb Hall at Emporia State University’s Memorial Union."]},
    {heading:"Cover the first year",paragraphs:["Reporters and creators can download our fact sheet and logo now. For interviews, send your topic and deadline through the press inquiry form. Credential applications are separate and have yet to open."]}]
  },
  {
    slug: "webb-hall-confirmed",
    title: "Webb Hall confirmed for Midwest Pixel Fest 2027",
    excerpt: "Meet us at Emporia State University on October 16–17. Tickets and vendor applications are open.",
    publishedAt: "2026-12-29",
    category: "Venue announcement",
    seoTitle: "Midwest Pixel Fest confirms Webb Hall in Emporia",
    seoDescription: "Join us October 16–17, 2027 at Webb Hall inside ESU Memorial Union, 1331 Market St., Emporia, Kansas.",
    related: [
      { href: "/tickets", label: "Buy Tickets" },
      { href: "/travel", label: "Get Directions" },
      { href: "/vendors/apply", label: "Apply to Exhibit" },
      { href: "/sponsors", label: "Sponsor the Fest" },
      { href: "/guests/inquiry", label: "Guest Inquiry" },
    ],
    body: [
      { paragraphs: [
        "We’ve secured Webb Hall for the first Midwest Pixel Fest. Join us Saturday and Sunday, October 16–17, 2027, inside the Memorial Union at Emporia State University, 1331 Market St., Emporia, KS 66801.",
        "Weekend passes are $30, Saturday is $20 and Sunday is $15 before fees. Kids 12 and under get in free with a paid adult.",
      ] },
      { heading: "Bring your work to Emporia", paragraphs: [
        "Vendor Hall, Artist Alley and cosplay creator applications are open. We’re also welcoming sponsor inquiries, panel proposals and guest introductions.",
        "Check Travel for directions. We’ll post parking, accessible routes and check-in details as we finalize the layout.",
      ] },
    ],
  },
  {
    slug: "webb-hall-selected-as-planned-venue",
    title: "Our venue tour at Webb Hall",
    excerpt:
      "We toured the Memorial Union at Emporia State University. December update: Webb Hall is confirmed for October 16–17, 2027.",
    publishedAt: "2026-11-06",
    updatedAt: "2026-12-29",
    category: "Venue update",
    seoTitle: "Inside Webb Hall at Emporia State University",
    seoDescription:
      "See why we chose Webb Hall in Emporia for Midwest Pixel Fest 2027.",
    related: [
      { href: "/travel", label: "Plan Your Visit" },
      { href: "/vendors", label: "Vendor Applications" },
      { href: "/sponsors", label: "Sponsorship Opportunities" },
      { href: "/tickets", label: "Buy Tickets" },
    ],
    body: [
      {
        paragraphs: [
          "We chose Webb Hall after touring the Memorial Union at Emporia State University.",
          "December 29 update: Webb Hall is confirmed for October 16–17, 2027 at 1331 Market St., Emporia, KS 66801.",
        ],
      },
      {
        heading: "Why Webb Hall?",
        paragraphs: [
          "The venue offers a large event hall and adjoining lobby space that would let us bring gaming, cosplay, indie creators, comic books, vendors, and panels together in one place.",
          "During our tour, the venue team outlined tables, large displays, security, signage, setup support, food service, and a possible panel stage. Final amenities, room layout, capacity, and arrangements are subject to the venue contract and required approvals.",
        ],
      },
      {
        heading: "What happens next",
        paragraphs: [
          "Tickets are available through Ticketleap. See Travel for directions and check back for event parking and arrival instructions.",
        ],
      },
    ],
  },

  {
    slug: "midwest-pixel-fest-2027-dates-announced",
    title: "Midwest Pixel Fest 2027 Dates Announced: October 16–17",
    excerpt:
      "Midwest Pixel Fest will be Saturday, October 16 and Sunday, October 17, 2027 in Emporia, Kansas. Webb Hall at ESU is confirmed.",
    publishedAt: "2026-08-31",
    updatedAt: "2026-12-29",
    category: "Announcement",
    seoTitle: "Midwest Pixel Fest 2027 Dates Announced: October 16–17",
    seoDescription:
      "Midwest Pixel Fest 2027 is October 16–17 in Emporia, Kansas. Webb Hall at ESU is confirmed. Tickets, gaming, cosplay, and vendor details continue to roll out.",
    related: [
      { href: "/tickets", label: "Tickets" },
      { href: "/travel", label: "Travel" },
      { href: "/schedule", label: "Schedule" },
      { href: "/faq", label: "FAQ" },
    ],
    body: [
      {
        paragraphs: [
          "Midwest Pixel Fest 2027 will take place Saturday, October 16 and Sunday, October 17, 2027 in Emporia, Kansas.",
          "Public opening is currently planned for Saturday at 10:00 AM, with Sunday currently planned through 5:00 PM. Final daily hours will appear on the Schedule page.",
        ],
      },
      {
        heading: "Our venue",
        paragraphs: [
          "Webb Hall in the ESU Memorial Union is confirmed for both days.",
        ],
      },
      {
        heading: "What rolls out from here",
        paragraphs: [
          "Visit Tickets to choose a pass. Check the schedule for programming updates.",
          "Join the update list for guest announcements and programming news.",
        ],
      },
    ],
  },
  {
    slug: "midwest-pixel-fest-coming-to-emporia-kansas-2027",
    title: "Midwest Pixel Fest Is Coming to Emporia, Kansas in 2027",
    excerpt:
      "A new regional convention for gaming, cosplay, collectibles, and community is being built in Emporia for October 16–17, 2027.",
    publishedAt: "2026-08-31",
    updatedAt: "2026-12-29",
    category: "Announcement",
    seoTitle: "Midwest Pixel Fest Coming to Emporia, Kansas in 2027",
    seoDescription:
      "Midwest Pixel Fest is a gaming, cosplay, and pop culture convention in Emporia, Kansas on October 16–17, 2027. Join us at Webb Hall at ESU.",
    related: [
      { href: "/about", label: "About" },
      { href: "/travel", label: "Travel" },
      { href: "/gaming", label: "Gaming" },
      { href: "/faq", label: "FAQ" },
    ],
    body: [
      {
        paragraphs: [
          "Midwest Pixel Fest is a new regional convention being built in Emporia, Kansas for October 16–17, 2027. The weekend is meant for people who play games, wear costumes, hunt collectibles, sell their work, and show up for a packed convention floor.",
          "Find tickets, guests, vendor applications and travel information on this site.",
        ],
      },
      {
        heading: "What we can say now",
        paragraphs: [
          "The inaugural weekend is October 16–17, 2027 at Webb Hall in Emporia. Midwest Pixel Fest is independently organized.",
          "If you are planning a trip from Kansas City, Wichita, Topeka, Lawrence, Manhattan, or farther into the Midwest, bookmark the Travel page. Hotel blocks and parking notes will land there when confirmed.",
        ],
      },
      {
        heading: "What happens next",
        paragraphs: [
          "Ticket sales and vendor applications are open. Join the update list for guest and exhibitor announcements.",
        ],
      },
    ],
  },
  {
    slug: "what-to-expect-at-midwest-pixel-fest",
    title: "What to Expect at Midwest Pixel Fest",
    excerpt:
      "A look at the floor we are building: gaming, cosplay, vendors, creators, panels, and a weekend that is supposed to be played, not just walked.",
    publishedAt: "2026-08-25",
    category: "Guide",
    seoTitle: "What to Expect at Midwest Pixel Fest | Gaming, Cosplay & More",
    seoDescription:
      "What Midwest Pixel Fest is planning for 2027 in Emporia, Kansas: retro and console gaming, TCGs, tabletop, cosplay, vendors, guests, and panels.",
    related: [
      { href: "/gaming", label: "Gaming" },
      { href: "/cosplay", label: "Cosplay" },
      { href: "/vendors", label: "Vendors" },
      { href: "/guests", label: "Guests" },
      { href: "/schedule", label: "Schedule" },
    ],
    body: [
      {
        paragraphs: [
          "Midwest Pixel Fest is being designed as a play-first pop culture weekend. That means dedicated space for games, costumes, makers, and people who just want to walk the floor.",
          "Official event lists, game titles, and hour-by-hour programming will publish with the schedule. What follows is the shape of the convention — not a locked menu of titles or guests.",
        ],
      },
      {
        heading: "Games on the floor",
        paragraphs: [
          "Gaming is a core pillar. Planned areas include retro hardware and arcade-style play, console free play and competitive brackets, tabletop tables, and trading card space. Specific titles and tournament formats will be posted once they are confirmed.",
          "If you want the latest on brackets and free play, use the Gaming page. It will grow as partners and game lists are announced.",
        ],
      },
      {
        heading: "Cosplay, vendors, and the rest of the weekend",
        paragraphs: [
          "A cosplay contest is planned, along with meetups and photo-friendly space. Rules, divisions, and registration will be published on the Cosplay page.",
          "Vendor Hall and Artist Alley applications are open. See the Guests page for official appearance announcements.",
        ],
      },
    ],
  },
  {
    slug: "vendor-sponsor-and-guest-announcements-are-coming",
    title: "Vendor, Sponsor and Guest Announcements Are Coming",
    excerpt:
      "Vendor applications and sponsorship inquiries are open. Find out how to participate.",
    publishedAt: "2026-08-18",
    category: "Planning",
    seoTitle: "Vendor, Sponsor & Guest Announcements | Midwest Pixel Fest",
    seoDescription:
      "Explore Midwest Pixel Fest vendor applications, sponsor packages and guest updates for Emporia, Kansas.",
    related: [
      { href: "/vendors", label: "Vendors" },
      { href: "/sponsors", label: "Sponsors" },
      { href: "/guests", label: "Guests" },
      { href: "/press", label: "Press" },
    ],
    body: [
      {
        paragraphs: [
          "Apply for vendor space, explore a partnership or introduce yourself through Guest Inquiry.",
          "That is intentional. We would rather publish a real window than collect forms we cannot answer.",
        ],
      },
      {
        heading: "Vendors and artists",
        paragraphs: [
          "Visit Vendors to compare pricing, space options and credentials, then apply for Vendor Hall, Artist Alley or Cosplay Creator space.",
        ],
      },
      {
        heading: "Sponsors and guests",
        paragraphs: [
          "Sponsorship levels and benefits are on the Sponsors page. Check Guests and News for confirmed appearances.",
          "If you are press or a creator covering the show, the Press page is where credentials and assets will be posted. Those processes are not open yet either.",
        ],
      },
    ],
  },
];

export function getAllNews(): NewsArticle[] {
  return [...newsArticles].sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0,
  );
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}

export function getLatestNews(count = 3): NewsArticle[] {
  return getAllNews().slice(0, count);
}

export function formatNewsDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  }).format(new Date(Date.UTC(year, month - 1, day, 12)));
}
