import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Notes & Resources",
  alternates: { canonical: "/notes" },
  // Placeholder until real content lands — keep it out of search results.
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PlaceholderPage title="Notes & Resources" />;
}
