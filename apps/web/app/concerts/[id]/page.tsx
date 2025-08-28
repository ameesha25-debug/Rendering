/*

Assignment (Problem): This page was originally SSR and fully implemented.
- All rendering and data fetching have been intentionally removed.
Your task:
1) Keep this page as SSR.
2) Fetch GET /api/concerts/{id} on the server using the provided `client`.
3) Render the header, venue info, price list, and a checkout link.
4) Avoid hydration issues (e.g., date formatting) and keep imports server-safe.
*/
import { ConcertHeader } from "@/components/concerts/ConcertHeader";
import { PriceList } from "@/components/concerts/PriceList";
import { VenueInfo } from "@/components/venues/VenueInfo";
import { client } from "@/lib/client";
import { Button } from "@workspace/ui/components/button";

interface PageProps {
  params: { id: string };
}

export default async function ConcertDetailsPage({ params }: PageProps) {
  const { id } = params;
  const { data: concert } = await client.GET("/api/concerts/{id}", {
    params: {
      path: {
        id: +id,
      },
    },
  });

  if (!concert) {
    return <p>Failed to load concert details.</p>;
  }

  return (
    <main className="space-y-6 p-4">
      <ConcertHeader concert={concert} />
      <VenueInfo concert={concert} />
      <PriceList concert={concert} />
      <a href={`/checkout/${concert.id}`}><Button>Proceed to checkout</Button></a>
      </main>);
      }