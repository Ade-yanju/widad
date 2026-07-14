# 🎂 Celebrating Ayeni Widad Ifebiyi — founder of Quirky Lass

A single-page birthday website — hero, live countdown, her founder story,
photo gallery, poem, an auto-playing video message, a **realtime**
notes-of-love wall where friends post messages that appear instantly, and
footer. Built with Next.js (App Router), Tailwind CSS v4, Framer Motion,
and Firebase Firestore for the live wall. No server code — deploys as a
static site.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Everything you'd want to edit is in one file

[`src/config.ts`](src/config.ts) holds the celebrant's name, brand name,
birthday date, story milestones, poem, photo list, the video message, and
social links. (The notes wall is live-data — see the Firebase section.)

## How the birthday experience works

**Until the birthday moment, the site is locked.** Every visitor sees only a
full-screen countdown — her name, the live clock, and the date — with the
content hidden underneath. The second the countdown hits zero, the lock
fades away for good.

Then, on **July 18** (the visitor's local date), the site opens with a
full-screen welcome — *"Happy Birthday, Widad — tap to begin."* That tap is what browsers
require before a page may play media with sound. From that moment the video
message plays **automatically** in a floating mini-player that stays with her
while she scrolls through the site (pause / expand / close always available).
She can pop it out to a full theater view, and playback carries over
seamlessly.

On any other day there's no overlay and nothing auto-plays — the video is
simply playable by hand in its section (tapping it opens the theater).

### Add the video message

Drop the mp4 at `public/videos/birthday-message.mp4` (or change
`videoMessage.file` in `src/config.ts`). Edit `videoMessage.label` and
`videoMessage.from` to change the caption and sign-off shown on the player.
Until the file exists, the section shows a friendly "on its way" note.
Phone recordings (mp4, H.264 + AAC) play everywhere as-is.

### Change the birthday date

In `src/config.ts`:

```ts
birthdayDate: "2026-07-18T00:00:00",
```

Format is `YYYY-MM-DDTHH:mm:ss` (visitor's local time). The countdown runs to
that instant, then flips to the "Happy Birthday!" state with confetti. The
welcome overlay + autoplay happen only on the birthday date itself.

### Add photos

Drop files into `public/images/`:

| File | Used for |
| --- | --- |
| `hero.jpg` | Full-screen hero background (1920px+ wide looks best) |
| `photo-1.jpg` … `photo-16.jpg` | Gallery |

Then adjust the `images` array in `src/config.ts` for different filenames,
more/fewer photos, alt text, or tile shapes (`portrait`, `landscape`,
`square`, `tall`). Missing files show an elegant placeholder — nothing
breaks.

### Edit her story

`milestones` in `src/config.ts` — the chapters of the Quirky Lass journey
shown on the timeline. Each is `{ label, title, text }`.

### Edit the poem

`poem` is an array of lines — one string per line, `""` for a stanza break.
Each line reveals as you scroll.

### Social links

`socialLinks` in `src/config.ts` holds the footer links — replace the `#`
placeholders with real URLs.

## The realtime Notes of Love wall (Firebase setup, ~5 minutes)

Friends write notes directly on the site and they appear on everyone's
screen instantly. This uses Firebase Firestore's free tier — no server, no
credit card.

1. Go to [console.firebase.google.com](https://console.firebase.google.com),
   **Add project** (any name, Analytics off is fine).
2. In the project: **Build → Firestore Database → Create database** →
   choose *Production mode* and a region near you.
3. Open the **Rules** tab and replace the contents with:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /notes/{note} {
         allow read: if true;
         allow create: if
           request.resource.data.keys().hasOnly(['name', 'message', 'createdAt']) &&
           request.resource.data.name is string &&
           request.resource.data.name.size() >= 1 &&
           request.resource.data.name.size() <= 50 &&
           request.resource.data.message is string &&
           request.resource.data.message.size() >= 1 &&
           request.resource.data.message.size() <= 500 &&
           request.resource.data.createdAt == request.time;
         allow update, delete: if false;
       }
     }
   }
   ```

   Click **Publish**. (Anyone can read and post notes; nobody can edit or
   delete them from the site.)
4. **Project settings (gear icon) → General → Your apps → Web app (</>)**,
   register an app (no hosting needed), and copy the config values.
5. Copy `.env.local.example` to `.env.local` and paste the values in.
   Restart `npm run dev` — the wall is live.
6. On Vercel: **Project → Settings → Environment Variables**, add the same
   six `NEXT_PUBLIC_FIREBASE_*` variables, then redeploy.

**Moderating:** to remove a note, delete its document in the Firebase
console under **Firestore Database → notes**. The wall updates for everyone
the moment you do.

Until the keys are set, the section shows "The notes wall isn't connected
yet" — the rest of the site works normally.

### Colors & fonts

The palette (soft golds, blush, cream, deep plum) lives in
[`src/app/globals.css`](src/app/globals.css) in the `@theme` block — Tailwind
v4 reads design tokens from CSS, there is no `tailwind.config` file. Fonts
(Playfair Display, Cormorant Garamond, Great Vibes, Geist) are set in
[`src/app/layout.tsx`](src/app/layout.tsx).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, add the
   six `NEXT_PUBLIC_FIREBASE_*` environment variables (for the live notes
   wall), and click **Deploy** — everything else is default.
3. Every `git push` redeploys automatically.

The page has no server code, so it's prerendered to static HTML at build time
(`npm run build` marks the route `○ Static`) and served from Vercel's CDN,
with image optimization included.

## Project structure

```
src/
  config.ts               ← edit this
  lib/birthday.ts         shared 1-second clock + birthday state
  lib/firebase.ts         Firestore client for the live notes wall
  app/
    layout.tsx            fonts + metadata
    globals.css           palette (@theme) + base styles
    page.tsx              assembles the sections
  components/
    Navbar.tsx  Hero.tsx  Countdown.tsx  Timeline.tsx  Gallery.tsx
    Poem.tsx  VideoMessage.tsx  NotesWall.tsx  Footer.tsx
    experience/BirthdayExperience.tsx   welcome gate + video player (mini/theater)
    experience/LockScreen.tsx           full-screen countdown lock (pre-birthday)
    ui/        SmartImage, SectionHeading, CountdownUnits
    effects/   ConfettiBurst, FloatingParticles
public/
  images/                 ← drop photos here
  videos/                 ← drop birthday-message.mp4 here
```
