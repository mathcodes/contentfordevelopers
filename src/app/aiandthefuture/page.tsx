import TopicPage from "@/components/TopicPage";
import { topicMetadata } from "@/lib/metadata";
import { topics } from "@/data/topicsData";

const topic = topics[5];

export const metadata = topicMetadata(topic);

export default function Page() {
  return <TopicPage topic={topic} />;
}
