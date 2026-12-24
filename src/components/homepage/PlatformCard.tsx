import Link from "next/link";
import type { IconType } from "react-icons";
import { topics } from "@/data/topicsData";

function TopicCard({ title, href, Icon }: { title: string; href: string; Icon: IconType }) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center gap-3 p-5 card hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="p-3 rounded-xl bg-gradient-to-br from-accent/10 to-accent2/10 group-hover:from-accent/20 group-hover:to-accent2/20 transition-colors duration-200">
        <Icon aria-hidden="true" className="w-8 h-8 text-accent2" />
      </div>
      <span className="text-sm font-semibold text-center text-blue dark:text-platinum leading-tight">{title}</span>
    </Link>
  );
}

export default function PlatformCard() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
      {topics.map((topic) => (
        <TopicCard key={topic.id} title={topic.title} href={topic.link} Icon={topic.icon} />
      ))}
    </div>
  );
}
