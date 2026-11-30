import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Online Tools",
  alternates: { canonical: "/OnlineTools" },
  // Placeholder until real content lands — keep it out of search results.
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PlaceholderPage title="Online Tools" />;
}
