
/*
Assignment (Problem): This page was originally SSG.
- Intentionally converted to CSR so you can revert it back to SSG.
What to do:
1) Remove 'use client' and `useQuery` to fetch on the server.
2) Restore `revalidate = false` and remove `generateStaticParams` CSR changes.
3) Fetch GET /api/artists/{id} and ignore concerts in the render.
*/

import { client } from "@/lib/client";
import { ArtistBio } from "@/components/artists/ArtistBio";
import { SocialLinks } from "@/components/artists/SocialLinks";

export const revalidate = false;

interface PageProps {
  params: { id: string };
}

export default async function ArtistPage({ params }: PageProps) {
  const { id } = params;
  const { data: artist } = await client.GET("/api/artists/{id}", {
    params: {
      path: { id },
    },
  });

  if (!artist) {
    return <div className="p-6">Not found</div>;
  }

  // Ignore concerts in the render
  const artistWithNoConcerts = { ...artist, concerts: [] };

  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      <ArtistBio artist={artistWithNoConcerts} />
      <SocialLinks artist={artistWithNoConcerts} />
    </main>
  );
}
