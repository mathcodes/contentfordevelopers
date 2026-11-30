import type { Metadata } from "next";
import ProblemTable from "@/components/leetcode/ProblemTable";
import { leetCodeData } from "@/data/leetCode";
import { LeetCodeSolutions } from "@/data/solutionLC";

export const metadata: Metadata = {
  title: "LeetCode Problems & Walkthroughs",
  description:
    "LeetCode practice problems with explained JavaScript solutions, complexity analysis, diagrams and video walkthroughs.",
  alternates: { canonical: "/leetcode" },
};

const solvedIds = new Set(LeetCodeSolutions.map((s) => s.id));

export default function LeetCodePage() {
  return (
    <main className="flex-1">
      <section className="py-16 bg-slate-50 dark:bg-slate-800/30">
        <div className="site-container">
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/leetcode-logo.png" alt="" width={32} height={32} className="h-8 w-auto dark:invert" />
            <h1 className="heading-1">LeetCode</h1>
          </div>
          <p className="body-lg text-slate-600 dark:text-slate-400 mb-2">
            Practice problems and solutions to sharpen your interview skills.
          </p>
          <p className="body text-slate-500 dark:text-slate-400">
            {solvedIds.size} problems have a full walkthrough; the rest link to the problem on LeetCode.
          </p>
        </div>
      </section>
      <section className="py-8">
        <div className="site-container">
          <ProblemTable data={leetCodeData} solvedIds={solvedIds} />
        </div>
      </section>
    </main>
  );
}
