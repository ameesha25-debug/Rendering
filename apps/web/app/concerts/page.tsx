

/*
  Assignment (Problem): This page was originally SSR.
  1) Fetch GET /api/concerts on the server using the provided `client`.
  2) Implement Incremental Static Regeneration (ISR) to revalidate every 60 seconds.
  3) Render a grid of upcoming concerts using the `ConcertGrid` component.
  4) Avoid hydration issues and keep imports server-safe.
*/

import { client } from "@/lib/client";
import { ConcertGrid } from "@/components/concerts/ConcertGrid";

export const revalidate = 60; // ISR: revalidate every 60 seconds

export default async function UpcomingShowsPage() {
  const throttleMs = Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0);

  const { data, error } = await client.GET("/api/concerts", {
    params: { query: { throttle: throttleMs } },
  });

  if (error) {
    return (
      <main className="container mx-auto px-4 py-6">
        Failed to load shows
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Upcoming Shows</h1>
      {!data ? <p>Loading...</p> : <ConcertGrid concerts={data ?? []} />}
    </main>
  );
}
