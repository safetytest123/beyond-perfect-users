# Beyond Perfect Users

[中文网站](https://safetytest123.github.io/beyond-perfect-users/) · [English site](https://safetytest123.github.io/beyond-perfect-users/?lang=en) · [中文提案 PDF](proposal-zh.pdf) · [English proposal PDF](proposal-en.pdf) · [Data](benchmarks.csv)

**How far can one mistaken approval reach?** This interactive proposal examines AI agent security when a user misses an overbroad permission request. Compare two responses to the same approval, inspect the scoring logic of 25 evaluations, and explore the proposed study.

本项目关注错误审批如何影响后续授权和实际执行。网站收录 20 项安全与权限评测及 5 个相邻基准。CI-417 是交互推演，不会执行命令或收集访客选择。研究方案尚无闭环实验结果。

## Evidence

The opening visualization uses [Anthropic’s controlled coding study](https://claude.com/resources/articles/auto-mode-default-in-claude-code). It describes decisions on seeded dangerous prompts. The commands did not run. Of 1,053 prompts, people blocked 143 and auto mode blocked 937. The reported disagreement counts of 800 and 6 imply 137 blocked by both and 110 allowed by both. Positions in the chart are grouped by outcome.

The [survey snapshot](benchmarks.csv) records repository stars on 30 December 2026, the protocol and scoring interpretation, illustrative examples, and links to the inspected revisions. Stars are a proxy for public attention. The sample is purposive. Automated gates are counted separately from scripted, simulated and oracle replies. A missing separate score does not establish that no user interaction is possible.

## Website

Open [index.html](index.html) with the accompanying files. The static site has no build step, external scripts, analytics or backend. [benchmarks.js](benchmarks.js) contains the bilingual directory. [app.js](app.js) implements the chart, example and filters. The PDF handouts are static editions.

[Newsreader](fonts/Newsreader-OFL.txt) and [Inter](fonts/Inter-OFL.txt) are bundled under the SIL Open Font License.
