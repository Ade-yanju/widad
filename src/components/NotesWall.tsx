"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { Heart, Loader2, Quote, Send } from "lucide-react";
import { siteConfig } from "@/config";
import { firebaseConfigured, getDb } from "@/lib/firebase";
import SectionHeading from "@/components/ui/SectionHeading";

const NAME_MAX = 50;
const MESSAGE_MAX = 300;

type NoteDoc = {
  id: string;
  name: string;
  message: string;
  createdAt: Date | null;
};

/** "just now", "4m ago", "2h ago", then a short date. */
function timeAgo(date: Date | null): string {
  if (!date) return "just now";
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86_400) return `${Math.floor(seconds / 3600)}h ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function NotesWall() {
  // null = first snapshot not received yet (loading)
  const [notes, setNotes] = useState<NoteDoc[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [posting, setPosting] = useState(false);
  const [posted, setPosted] = useState(false);
  const [postError, setPostError] = useState(false);

  // Live feed: every note anyone posts appears here instantly.
  useEffect(() => {
    const db = getDb();
    if (!db) return;
    const q = query(
      collection(db, "notes"),
      orderBy("createdAt", "desc"),
      limit(100),
    );
    return onSnapshot(
      q,
      (snapshot) => {
        setNotes(
          snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              name: typeof data.name === "string" ? data.name : "Someone",
              message: typeof data.message === "string" ? data.message : "",
              createdAt:
                data.createdAt instanceof Timestamp
                  ? data.createdAt.toDate()
                  : null,
            };
          }),
        );
      },
      () => setLoadError(true),
    );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = getDb();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!db || posting || !trimmedName || !trimmedMessage) return;

    setPosting(true);
    setPostError(false);
    try {
      await addDoc(collection(db, "notes"), {
        name: trimmedName.slice(0, NAME_MAX),
        message: trimmedMessage.slice(0, MESSAGE_MAX),
        createdAt: serverTimestamp(),
      });
      setMessage("");
      setPosted(true);
      setTimeout(() => setPosted(false), 4000);
    } catch {
      setPostError(true);
    } finally {
      setPosting(false);
    }
  };

  return (
    <section id="notes" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Notes of Love"
          title="Leave a note for the birthday girl"
          subtitle="Write something for Widad — it appears on the wall instantly"
        />

        {!firebaseConfigured ? (
          /* Owner-facing state: env vars not set yet (see README) */
          <p className="mx-auto max-w-md text-center font-serif text-lg italic text-deep-500">
            The notes wall isn&rsquo;t connected yet — add the Firebase keys
            from the README to switch it on.
          </p>
        ) : (
          <>
            {/* Post a note */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto mb-14 max-w-xl overflow-hidden rounded-2xl border border-blush-200/70 bg-white/80 p-5 shadow-sm sm:p-7"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
              />
              <label htmlFor="note-name" className="sr-only">
                Your name
              </label>
              <input
                id="note-name"
                type="text"
                required
                maxLength={NAME_MAX}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-blush-200 bg-cream/60 px-4 py-3 text-sm text-deep-800 placeholder:text-deep-500/50 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-200"
              />
              <label htmlFor="note-message" className="sr-only">
                Your note
              </label>
              <textarea
                id="note-message"
                required
                maxLength={MESSAGE_MAX}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Write something for ${siteConfig.celebrantShortName}…`}
                className="mt-3 w-full resize-none rounded-xl border border-blush-200 bg-cream/60 px-4 py-3 text-sm text-deep-800 placeholder:text-deep-500/50 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-200"
              />
              <div className="mt-1 text-right text-xs text-deep-500/60">
                {message.length}/{MESSAGE_MAX}
              </div>

              <div className="mt-3 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <span
                  aria-live="polite"
                  className={`text-center text-sm sm:text-left ${postError ? "text-blush-500" : "text-gold-600"}`}
                >
                  {postError
                    ? "Couldn't post — please try again."
                    : posted
                      ? "Posted — it's on the wall! 💛"
                      : ""}
                </span>
                <button
                  type="submit"
                  disabled={posting || !name.trim() || !message.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-deep-900 shadow-md shadow-gold-400/20 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:translate-y-0"
                >
                  {posting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden />
                  )}
                  Post your note
                </button>
              </div>
            </motion.form>

            {/* The wall */}
            {loadError ? (
              <p className="text-center font-serif text-lg italic text-deep-500">
                The wall is taking a breather — refresh to try again.
              </p>
            ) : notes === null ? (
              <div className="flex justify-center py-10 text-gold-500">
                <Loader2 className="h-7 w-7 animate-spin" aria-hidden />
                <span className="sr-only">Loading notes</span>
              </div>
            ) : notes.length === 0 ? (
              <p className="text-center font-serif text-lg italic text-deep-500">
                No notes yet — be the first to make her smile 💌
              </p>
            ) : (
              /* Masonry wall — cards keep their natural heights and sit
                 with a hint of hand-placed tilt */
              <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
                <AnimatePresence initial={false}>
                  {notes.map((note, index) => (
                    <motion.article
                      key={note.id}
                      initial={{ opacity: 0, y: 24, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className={`group relative mb-6 flex break-inside-avoid flex-col rounded-2xl border border-blush-200/70 bg-white/80 p-6 shadow-sm transition-all hover:rotate-0 hover:shadow-lg sm:p-7 ${
                        index % 2 === 0 ? "rotate-[0.5deg]" : "-rotate-[0.5deg]"
                      }`}
                    >
                      <Quote
                        aria-hidden
                        className="mb-4 h-6 w-6 text-gold-400 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      />
                      <p className="flex-1 whitespace-pre-line leading-relaxed text-deep-600">
                        {note.message}
                      </p>
                      <footer className="mt-6 flex items-center gap-2 border-t border-blush-100 pt-4">
                        <Heart
                          aria-hidden
                          className="h-3.5 w-3.5 fill-blush-400 text-blush-400"
                        />
                        <cite className="min-w-0 flex-1 truncate font-display text-sm not-italic text-deep-800">
                          {note.name}
                        </cite>
                        <span className="shrink-0 text-xs text-deep-500/60">
                          {timeAgo(note.createdAt)}
                        </span>
                      </footer>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
