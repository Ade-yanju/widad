/**
 * ─────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the only file you need to edit.
 *
 *  Assets live in /public:
 *    • Photos → public/images/  (hero.jpg, photo-1.jpg … photo-16.jpg)
 *    • Video  → public/videos/birthday-message.mp4
 *
 *  Anything missing shows a tasteful placeholder instead of breaking.
 * ─────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** Full name shown in the hero and page title. */
  celebrantName: "Ayeni Widad Ifebiyi",

  /** Short/pet name used in headings and the poem sign-off. */
  celebrantShortName: "Widad",

  /** Her brand — shown in the hero tagline, navbar, and footer. */
  brandName: "Quirky Lass",

  /**
   * Birthday moment (visitor's local time). Countdown runs to this
   * instant, then the site switches to its "Happy Birthday!" state.
   * On the day itself, the welcome overlay appears and the video
   * message plays automatically once she taps in.
   * Format: YYYY-MM-DDTHH:mm:ss
   */
  birthdayDate: "2026-07-18T00:00:00",

  /** Drop your hero background photo at public/images/hero.jpg */
  heroImage: "/images/hero.jpg",

  /**
   * Gallery photos — drop the files into public/images/ and list them
   * here. `aspect` controls the tile shape in the masonry grid.
   */
  images: [
    {
      src: "/images/photo-1.jpg",
      alt: "Widad, radiant as always",
      aspect: "portrait",
    },
    { src: "/images/photo-2.jpg", alt: "Golden-hour glow", aspect: "portrait" },
    {
      src: "/images/photo-3.jpg",
      alt: "A moment worth keeping",
      aspect: "portrait",
    },
    {
      src: "/images/photo-4.jpg",
      alt: "The founder herself",
      aspect: "portrait",
    },
    {
      src: "/images/photo-5.jpg",
      alt: "Effortlessly elegant",
      aspect: "portrait",
    },
    { src: "/images/photo-6.jpg", alt: "Standing tall", aspect: "tall" },
    { src: "/images/photo-7.jpg", alt: "In her element", aspect: "portrait" },
    { src: "/images/photo-8.jpg", alt: "That smile", aspect: "portrait" },
    { src: "/images/photo-9.jpg", alt: "Grace in motion", aspect: "tall" },
    { src: "/images/photo-10.jpg", alt: "A beautiful day", aspect: "portrait" },
    { src: "/images/photo-11.jpg", alt: "Simply stunning", aspect: "tall" },
    {
      src: "/images/photo-12.jpg",
      alt: "Caught mid-laugh",
      aspect: "portrait",
    },
    { src: "/images/photo-13.jpg", alt: "Poise and presence", aspect: "tall" },
    { src: "/images/photo-14.jpg", alt: "Glowing", aspect: "portrait" },
    { src: "/images/photo-15.jpg", alt: "One of a kind", aspect: "portrait" },
    {
      src: "/images/photo-16.jpg",
      alt: "The birthday girl",
      aspect: "portrait",
    },
  ] as GalleryImage[],

  /**
   * The video message — drop the mp4 at public/videos/birthday-message.mp4
   * (or change the path). On her birthday it plays automatically in a
   * floating player while she browses.
   */
  videoMessage: {
    label: "A message for you",
    /** Small line under the label — sign it however you like. EDIT ME. */
    from: "With all my love",
    file: "/videos/birthday-message.mp4",
  } as VideoMessage,

  /** The poem — one array item per line; use "" for a stanza break. */
  poem: [
    "For Widad, on her day —",
    "",
    "Some people carry light the way",
    "the morning carries gold,",
    "and everything they touch becomes",
    "a story worth being told.",
    "",
    "You built a dream with steady hands,",
    "you gave it wings and name,",
    "and still you make the room feel warm",
    "for everyone who came.",
    "",
    "So here's to you — to years that shine,",
    "to laughter yet unheard,",
    "to every dream your heart still keeps,",
    "and every kept one, heard.",
    "",
    "Happy birthday, Widad.",
  ],

  /**
   * Her story — the journey behind Quirky Lass, shown as a timeline.
   * EDIT these to the real chapters (add or remove freely).
   */
  milestones: [
    {
      label: "The Spark",
      title: "A girl with a notebook full of ideas",
      text: "Long before the name existed, Widad was already sketching, scheming, and dreaming bigger than the room she was in.",
    },
    {
      label: "The Leap",
      title: "Quirky Lass is born",
      text: "She took the idea everyone said could wait and refused to wait. One brave decision became a brand with her heartbeat in it.",
    },
    {
      label: "The Grind",
      title: "Building it brick by brick",
      text: "Late nights, early mornings, a hundred quiet wins nobody saw — and a community that grew because she showed up every single day.",
    },
    {
      label: "Today",
      title: "The founder, celebrated",
      text: "Quirky Lass is no longer just an idea — it's proof of her. And today, the woman behind it all gets her flowers.",
    },
  ] as Milestone[],

  /*
   * The Notes of Love wall is live: friends post notes on the site
   * itself and they appear for everyone in realtime (Firebase Firestore
   * — see the README to connect it). Notes are moderated/deleted from
   * the Firebase console, not here.
   */

  /** Footer social links — swap the # placeholders for real URLs. */
  socialLinks: [
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "X (Twitter)", href: "#", icon: "x" },
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Email", href: "mailto:hello@example.com", icon: "mail" },
  ] as SocialLink[],

  /** Footer sign-off line. */
  signOff: "Made with love, for a woman who gives it freely.",
} as const;

export type GalleryImage = {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square" | "tall";
};

export type VideoMessage = {
  /** Card title, e.g. "A message for you". */
  label: string;
  /** Sign-off line shown under the label. */
  from: string;
  /** Path under /public, e.g. "/videos/birthday-message.mp4". */
  file: string;
};

export type Milestone = { label: string; title: string; text: string };

export type SocialLink = {
  label: string;
  href: string;
  icon: "instagram" | "x" | "facebook" | "mail";
};
