import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/notes";
import { OG_IMAGE, SITE_URL } from "@/lib/constants";
import NoteDetailsClient from "../NoteDetails.client";

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

const shorten = (text: string, maxLength = 150) =>
  text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;

export async function generateMetadata({
  params,
}: NoteDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const url = `${SITE_URL}/notes/${id}`;

  try {
    const note = await fetchNoteById(id);
    const title = `${note.title} | NoteHub`;
    const description = shorten(note.content || `Note "${note.title}"`);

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
  } catch {
    const title = "Note | NoteHub";
    const description = "Note details in NoteHub.";

    return {
      title,
      description,
      openGraph: { title, description, url, images: [OG_IMAGE] },
    };
  }
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}
