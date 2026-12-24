import type { Metadata } from "next";
import Hero from "@/components/homepage/Hero";
import Learn from "@/components/homepage/Learn";
import Contribute from "@/components/homepage/Contribute";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Homepage() {
  return (
    <main className="flex-1">
      <Hero
        preTitle="Welcome to"
        title="ContentForDevelopers"
        description="An open-source project aimed at providing learning tools for developers that cover a wide range of learning styles."
      />
      <Learn />
      <Contribute />
    </main>
  );
}
