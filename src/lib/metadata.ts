import type { Metadata } from "next";
import type { Topic } from "@/data/topicsData";

export function topicMetadata(topic: Topic): Metadata {
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: topic.link },
    openGraph: { title: topic.title, description: topic.description, url: topic.link },
  };
}
