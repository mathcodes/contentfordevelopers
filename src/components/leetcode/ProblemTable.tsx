import Link from "next/link";
import type { LeetCodeProblem } from "@/data/leetCode";

const difficultyColor: Record<string, string> = {
  Easy: "text-teal",
  Medium: "text-lcyellow",
  Hard: "text-accent",
};

/**
 * Server-rendered problem list. Rows with a written-up solution link to the
 * on-site walkthrough; the rest link out to the problem on LeetCode.
 */
export default function ProblemTable({ data, solvedIds }: { data: LeetCodeProblem[]; solvedIds: Set<number> }) {
  return (
    <div className="overflow-x-auto rounded-lg ring-1 ring-slate-200 dark:ring-slate-700">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700 text-sm">
        <caption className="sr-only">LeetCode problems and available walkthroughs</caption>
        <thead className="bg-slate-50 dark:bg-slate-800">
          <tr>
            <th scope="col" className="py-3.5 pl-6 pr-3 text-left font-semibold">Problem</th>
            <th scope="col" className="px-3 py-3.5 text-left font-semibold">Difficulty</th>
            <th scope="col" className="px-3 py-3.5 text-left font-semibold">Tags</th>
            <th scope="col" className="py-3.5 pl-3 pr-6 text-right font-semibold">Learn</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {data.map((problem) => {
            const hasSolution = solvedIds.has(problem.id);
            return (
              <tr key={problem.id}>
                <td className="py-4 pl-6 pr-3 font-medium">{problem.title}</td>
                <td className={`px-3 py-3.5 font-semibold ${difficultyColor[problem.difficulty] ?? ""}`}>{problem.difficulty}</td>
                <td className="px-3 py-3.5">
                  <ul className="flex flex-wrap gap-1">
                    {problem.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 text-xs">
                        {tag.replace(/_/g, " ")}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="py-3.5 pl-3 pr-6 text-right">
                  {hasSolution ? (
                    <Link href={`/leetcode/${problem.id}`} className="btn-primary px-3 py-1.5 text-xs">
                      Walkthrough<span className="sr-only">: {problem.title}</span>
                    </Link>
                  ) : (
                    <a
                      href={problem.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-accent2 hover:text-accent"
                    >
                      On LeetCode<span className="sr-only">: {problem.title} (opens in a new tab)</span>
                    </a>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
