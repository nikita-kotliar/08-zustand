import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/constants";
import css from "./Home.module.css";

const title = "Page not found | NoteHub";
const description = "Sorry, this page does not exist in NoteHub.";
const url = `${SITE_URL}/404`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    images: [OG_IMAGE],
  },
};

export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}
