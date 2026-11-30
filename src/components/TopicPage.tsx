import Link from "next/link";
import { FaExternalLinkAlt } from "react-icons/fa";
import { resourcesByTopicId, type ResourceItem } from "@/data/resourcesData";
import type { Topic } from "@/data/topicsData";
import { CONTRIBUTING_URL } from "@/lib/site";

function ResourceCard({ item }: { item: ResourceItem }) {
  const { title, url, description, icon: ItemIcon, internal } = item;
  const cardInner = (
    <div className="card p-5 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-2">
        {ItemIcon && <ItemIcon aria-hidden="true" className="w-5 h-5 text-accent2 flex-shrink-0" />}
        <h3 className="heading-3 text-base">{title}</h3>
        {!internal && (
          <FaExternalLinkAlt aria-hidden="true" className="w-3 h-3 text-slate-500 dark:text-slate-400 ml-auto flex-shrink-0" />
        )}
      </div>
      {description && <p className="body text-sm text-slate-600 dark:text-slate-400">{description}</p>}
    </div>
  );

  return internal ? (
    <Link href={url} className="no-underline text-inherit">
      {cardInner}
    </Link>
  ) : (
    <a href={url} target="_blank" rel="noreferrer" className="no-underline text-inherit">
      {cardInner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function TopicHeader({ topic }: { topic: Topic }) {
  const { title, description, point1, point2, point3, icon: Icon } = topic;
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <Icon aria-hidden="true" className="w-8 h-8 text-accent2" />
        <h1 className="heading-1">{title}</h1>
      </div>
      <p className="body-lg text-slate-600 dark:text-slate-400 max-w-2xl mb-6">{description}</p>
      <ul className="space-y-2">
        {[point1, point2, point3].filter(Boolean).map((point) => (
          <li key={point} className="flex items-start gap-2 body text-slate-600 dark:text-slate-400">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent2 flex-shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContributeBox({ eyebrow, heading, body }: { eyebrow: string; heading: string; body: string }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-10 text-center">
      <p className="eyebrow text-slate-500 dark:text-slate-400 mb-2">{eyebrow}</p>
      <h2 className="heading-3 text-slate-500 dark:text-slate-400">{heading}</h2>
      <p className="body text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">{body}</p>
      <a className="btn-primary mt-5 inline-flex" href={CONTRIBUTING_URL} target="_blank" rel="noreferrer">
        Contribute
      </a>
    </div>
  );
}

export default function TopicPage({ topic }: { topic: Topic }) {
  const resources = resourcesByTopicId[topic.id];

  return (
    <main className="flex-1">
      <section className="py-16 bg-slate-50 dark:bg-slate-800/30">
        <div className="site-container">
          <TopicHeader topic={topic} />
          {resources?.note && (
            <p className="body text-sm text-slate-500 dark:text-slate-400 max-w-2xl border-l-2 border-accent2 pl-4 mt-8">
              {resources.note}
            </p>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="site-container space-y-12">
          {resources ? (
            <>
              {resources.sections.map((sec) => (
                <div key={sec.category}>
                  <h2 className="heading-2 mb-5">{sec.category}</h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {sec.items.map((item) => (
                      <ResourceCard key={item.title} item={item} />
                    ))}
                  </div>
                </div>
              ))}
              <ContributeBox
                eyebrow="Know a better resource?"
                heading="Help keep this list current"
                body="Links and best practices age fast — open a PR if something here is outdated or missing."
              />
            </>
          ) : (
            <ContributeBox
              eyebrow="In Progress"
              heading="Content Coming Soon"
              body="This section is actively being built. Want to help shape it?"
            />
          )}
        </div>
      </section>
    </main>
  );
}
