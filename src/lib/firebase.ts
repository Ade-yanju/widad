"use client";

import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

/**
 * Firebase powers the realtime Notes of Love wall. Configuration comes
 * from NEXT_PUBLIC_* env vars (see .env.local.example and the README);
 * these are inlined at build time, so `firebaseConfigured` is identical
 * on server and client — safe to branch on during render.
 *
 * When unconfigured, the wall shows a gentle "not connected" state
 * instead of breaking.
 */
export const firebaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
);

let db: Firestore | null = null;

/** Lazy Firestore singleton — call from effects/handlers, never render. */
export function getDb(): Firestore | null {
  if (!firebaseConfigured) return null;
  if (db) return db;

  const app: FirebaseApp =
    getApps()[0] ??
    initializeApp({
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    });

  db = getFirestore(app);
  return db;
}
