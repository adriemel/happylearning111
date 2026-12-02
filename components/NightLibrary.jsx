"use client";

// "Raum" view of "Deine Themen": the Nachtbibliothek, a room with a cabinet holding one book or object per subject.
// Click a subject to open a book with its pages. The scene itself is plain DOM (components/nightLibrary/scene.js);
// this wrapper only mounts it and rebuilds it when the catalog or language changes.

import { useEffect, useRef } from "react";
import { T } from "@/lib/i18n";
import { SUBJECT_META } from "@/lib/subjects";
import { ICONS, FALLBACK } from "./SubjectIcon";
import { mountNightLibrary } from "./nightLibrary/scene";
import "./nightLibrary/nightLibrary.css";

export default function NightLibrary({ panels, lang }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const destroy = mountNightLibrary(hostRef.current, { panels, meta: SUBJECT_META, lang, t: T[lang], icons: ICONS, fallbackIcon: FALLBACK });
    return destroy;
  }, [panels, lang]);

  return <div ref={hostRef} className="night-library" />;
}
