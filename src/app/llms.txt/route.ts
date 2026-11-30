import { topics } from "@/data/topicsData";
import { LeetCodeSolutions } from "@/data/solutionLC";
import { getArticles } from "@/lib/aiNews";
import { REPO_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// llms.txt (https://llmstxt.org): a plain-markdown map of the site for AI agents and crawlers.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Open source: ${REPO_URL}`,
    "",
    "## Topics",
    ...topics.map((t) => `- [${t.title}](${SITE_URL}${t.link}): ${t.description}`),
    "",
    "## LeetCode walkthroughs",
    `- [All problems](${SITE_URL}/leetcode): problem list with links to written solutions`,
    ...LeetCodeSolutions.map((s) => `- [${s.id}. ${s.title}](${SITE_URL}/leetcode/${s.id})`),
    "",
    "## AI News (weekly briefings, newest first)",
    ...getArticles().map((a) => `- [${a.title}](${SITE_URL}/ainews/${a.slug})${a.summary ? `: ${a.summary}` : ""}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
