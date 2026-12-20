import { aiBlogs } from "@/data/ai-blogs";
import BlogArticleLayout from "../_components/BlogArticleLayout";

const post = aiBlogs.find((entry) => entry._id === "ai-blog-pulse")!;
export const metadata = { title: post.title, description: post.excerpt };

const sections = [
  {
    title: "A group booking exposed two problems",
    content: `Imagine a show with three seats. One buyer takes two tickets. Counting booking rows says two seats remain. Summing ticket quantities says one. Even with the right arithmetic, two buyers could read that last seat before either had written a reservation.

Pulse now locks the event row in PostgreSQL, sums the quantities of pending and confirmed tickets, then writes the reservation in the same transaction. Buyers for different events can still proceed independently. The cost is that buyers for one popular show have to wait their turn.`,
  },
  {
    title: "Testing the race and the retry",
    content: `In a disposable PostgreSQL database, two customers raced for the last seat. One succeeded. The other received a capacity error. The stored ticket quantities were two and one. Cancelling the single ticket made the seat available again.

A lost response creates a different problem. The checkout dialog generates a key for each new booking attempt. If the same customer retries with that key, the API returns the original reservation. A browser test on a hosted database checked that the QR ticket appeared and only one booking existed after a retry.`,
  },
  {
    title: "When ranking takes too long",
    content: `Pulse first retrieves candidates using ordinary filters. A Python service compares 384-dimensional event embeddings with the average of the events a user interacted with. If ranking fails or exceeds two seconds, the API keeps the original search order. With the recommendation endpoint unreachable, both synthetic events still appeared.

I measured 20 warmed searches with two concurrent clients, a local API and recommender, and a Mumbai Supabase database. The fixture contained a jazz show and a bread workshop. After a jazz interaction, all 20 responses ranked jazz first. On the final run median latency was 195 ms, p95 was 270 ms and the maximum was 1,080 ms. An earlier run had a p95 of 504 ms.

That last number matters. With only 20 observations, the nearest-rank p95 excludes the slowest request. A production capacity estimate would need a larger catalogue, a longer run and real traffic patterns.`,
  },
];

export default function PulseArticle() {
  return <BlogArticleLayout {...post} sections={sections} />;
}
