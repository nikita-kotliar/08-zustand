import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/notes";
import { OG_IMAGE, SITE_URL } from "@/lib/constants";
import { NOTE_TAGS } from "@/types/note";
import type { NoteTag } from "@/types/note";
import NotesClient from "./Notes.client";

interface FilteredNotesProps {
  params: Promise<{ slug: string[] }>;
}

const isNoteTag = (value: string): value is NoteTag =>
  (NOTE_TAGS as readonly string[]).includes(value);

export async function generateMetadata({
  params,
}: FilteredNotesProps): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0];
  const filterName = filter === "all" ? "All notes" : filter;

  const title = `${filterName} | NoteHub`;
  const description =
    filter === "all"
      ? "Browse all your notes in NoteHub."
      : `Browse notes with the "${filter}" tag in NoteHub.`;
  const url = `${SITE_URL}/notes/filter/${filter}`;

  return {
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
}

export default async function FilteredNotes({ params }: FilteredNotesProps) {
  const { slug } = await params;
  const filter = slug[0];

  if (slug.length > 1 || (filter !== "all" && !isNoteTag(filter))) {
    notFound();
  }

  const tag = filter === "all" ? undefined : filter;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1, tag],
    queryFn: () => fetchNotes({ page: 1, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
