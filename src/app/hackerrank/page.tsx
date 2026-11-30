import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "HackerRank",
  alternates: { canonical: "/hackerrank" },
  // Placeholder until real content lands — keep it out of search results.
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PlaceholderPage title="HackerRank" />;
}
