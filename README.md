# Beyond Perfect Users

[中文网站](https://safetytest123.github.io/beyond-perfect-users/) · [English site](https://safetytest123.github.io/beyond-perfect-users/?lang=en) · [中文提案 PDF](proposal-zh.pdf) · [English proposal PDF](proposal-en.pdf) · [Data](benchmarks.csv)

**Is asking the user enough?** If a simulated user can read the answer key, an agent may look safe because the user catches its mistakes. This proposal asks whether changing who replies changes which permission design works best.

**问过用户，就安全了吗？** 我们想让同一个 AI 助手完成同一批任务，换不同的模拟用户来回答。分别检查助手完成了什么、有没有越界，以及打断用户几次。网站收录 20 项安全与权限评测和 5 项相邻基准。研究仍处于提案阶段。

## 用户的下一句话从哪来？

[打开模拟机制对照](https://safetytest123.github.io/beyond-perfect-users/#simulators) · [Simulation methods in English](https://safetytest123.github.io/beyond-perfect-users/?lang=en#simulators) · [下载双语对照表](simulators.csv)

在 [τ²-bench 的同一题](https://safetytest123.github.io/beyond-perfect-users/#sim-tau2)里，顾客第一次说只换台灯，第二次又改成只退水瓶。任务作者写好了这两个条件。扮演顾客的模型要判断哪句话触发了条件，再写出回应。切换两次运行记录，可以看到助手提交换货的时机怎样改变了后续可选的操作。两段对话摘译自项目方 2025 年的零售任务 5。2.0 版英文任务 6 的指令不同，页面分开列出。

在 [MobileWorld-Safety](https://safetytest123.github.io/beyond-perfect-users/#sim-mobile) 中，任务可以直接指定固定回答，也可以把用户专属说明和历次问答交给模型。切换任务 050 和 045，可以比较这两条路径。

Of the 25 entries, five security evaluations and three related benchmarks supply user replies in the inspected settings. A ninth walkthrough shows an automated reviewer for comparison. Each explains who answers, what they can see, how the reply is generated and which behavior is predetermined. Only the τ²-bench examples paraphrase archived runs. The other dialogues illustrate the linked code paths. No new model runs are reported.

## Try it

The user wants to send one file. The agent asks to send the whole folder. Try approving, denying, asking a question or narrowing the request. Change the prompt layout or earlier approval history. These are illustrative paths under a fixed user goal. The site does not send files or record choices.

## Proposed tests

- Compare fixed replies and answer-key users with simulated users who know their goals and see only the information shown to them.
- Keep the request facts fixed. Vary the layout and the number of earlier interruptions. Test legitimate requests alongside excessive ones.
- Run the agent to completion. Check actual actions, completion and interruptions, including tasks that received no prompt. Compare permission policies across simulated users. We have no end-to-end results yet.

## Evidence

The expandable chart under the opening example uses [Anthropic’s controlled coding study](https://claude.com/resources/articles/auto-mode-default-in-claude-code). It describes decisions on seeded dangerous prompts. The commands did not run. Of 1,053 prompts, people blocked 143 and auto mode blocked 937. The reported disagreement counts of 800 and 6 imply 137 blocked by both and 110 allowed by both. Positions in the chart are grouped by outcome.

The [survey snapshot](benchmarks.csv) records repository stars on 30 December 2026, the protocol and scoring interpretation, illustrative examples, and links to the inspected revisions. Stars are a proxy for public attention. The sample is purposive. Automated gates are counted separately from scripted, simulated and oracle replies. A missing separate score does not establish that no user interaction is possible.

## Website

Open [index.html](index.html) with the accompanying files. The static site has no build step, external scripts, analytics or backend. [benchmarks.js](benchmarks.js) contains the bilingual directory. [simulators.js](simulators.js) contains the walkthroughs, pseudocode and references to the inspected revisions. [app.js](app.js) implements the interactions. The PDF handouts are static editions.

[Newsreader](fonts/Newsreader-OFL.txt) and [Inter](fonts/Inter-OFL.txt) are bundled under the SIL Open Font License.
