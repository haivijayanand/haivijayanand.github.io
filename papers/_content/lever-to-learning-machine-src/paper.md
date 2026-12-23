---
title: "From Lever to Learning Machine: The Evolution of Today's AI"
author: "K Vijay Anand"
date: "December 2026"
abstract: |
  Human progress can be read as a history of leverage. Hand tools multiplied force, engines multiplied energy, factories multiplied organisation and computers multiplied calculation. Artificial intelligence now multiplies the work of thinking, and it has begun to help build its own successors. This article traces that line from the crowbar to the large language model. It separates what is established about self-improving AI from what is still expectation, and compares the leading models at the end of 2026 by measured ability, cost and openness. Anthropic, OpenAI and Google form the leading group, while open-weight models, mostly from China, trail in ability but give their users control. The experience of the Industrial Revolution suggests that the gains will be real but unevenly shared, and that human judgement will become more valuable as machine effort becomes cheap.
keywords: "artificial intelligence, large language models, recursive self-improvement, industrial revolution, technology history, AI benchmarks, open-weight models"
---

# Introduction

A person working steadily by hand can sustain roughly 75 watts over a working day [1], about as much as an old light bulb. Almost everything we call progress has come from finding ways around that limit.

The lever multiplied our force. The steam engine replaced our muscle, and the factory multiplied our organisation. The computer took over our arithmetic. Artificial intelligence (AI) is the next step in that line, because it multiplies the work of thinking.

It also breaks the pattern in one respect. A lever never designed a better lever, but AI systems now write much of the code, and run many of the experiments, from which their successors are built. People still choose the goals, and how long that remains true is the most important open question in the field.

# Leverage: From Hand Tools to Industry

## Tools multiplied force

Take a 2 m crowbar with its pivot 0.2 m from the load. With arms $a$ on the side of the hand and $b$ on the side of the load, the mechanical advantage is

$$\frac{W}{F} = \frac{a}{b} = \frac{1.8}{0.2} = 9$$

A push of 50 kgf therefore lifts 450 kgf. The price is distance, since the load rises only one-ninth as far as the hand moves.

The wedge, the wheel, the pulley and the screw make the same bargain. They redistribute human effort without adding any energy to it, so a civilisation built on them still ran on muscle, animals, wind and water.

## Machines multiplied energy

Thomas Newcomen's engine of 1712 pumped water out of a coal mine at Dudley by burning coal, and James Watt's separate condenser of 1769 made such engines far more economical [2]. One horsepower is 746 watts, about ten people working without rest. For the first time, useful work could grow without more bodies to do it.

## Industry multiplied organisation

The factory added a different kind of leverage by dividing work into small, repeatable steps. By early 1914 Ford's moving lines had cut the assembly of a Model T from 12½ hours to 93 minutes [3]. The individual tools had changed little. The gain came from arranging people, parts and time.

## Every step moved the human role

| Era | What was multiplied | What people still supplied | Where the cost fell |
|:-----|:-----|:-----|:-----|
| Hand tools | Force | Energy, skill, judgement | Distance and time |
| Steam and electricity | Energy | Skill, control, judgement | Fuel, pollution, displaced crafts |
| Factory and assembly line | Organisation | Supervision, design, judgement | Monotony, loss of craft autonomy |
| Computers | Calculation and memory | Instructions, judgement | Clerical jobs, dependence on software |
| Today's AI | Language, analysis, code | Goals, verification, responsibility | Still being settled |

: Five eras of leverage

Read down the third column of Table I and the human share changes: energy drops out first, then routine skill, then calculation. At every stage people moved up to the work the machine could not do, and that work became the valuable part.

# Leverage of the Mind: The Road to Today's AI

## Seventy years of false starts

Alan Turing asked in 1950 whether machines could think, and the Dartmouth workshop of 1956 gave the field its name. Two ideas then competed for decades. One wrote human knowledge down as rules. The other let a network of simple units learn from examples, beginning with Frank Rosenblatt's perceptron in 1958.

Both disappointed at first. Funding collapsed in the mid-1970s and again around 1990, in what are now called the AI winters [4]. The rule-based systems broke when the world failed to match their rules, and the learning systems lacked the data and computing power to show what they could do.

## Why learning finally won

Three things arrived together: the internet supplied data, graphics processors supplied cheap parallel arithmetic, and better training methods used both. In 2012 the neural network now known as AlexNet won the ImageNet image-recognition contest with an error rate of 15.3%, against 26.2% for the runner-up [5], and the field changed direction.

The decisive design came in 2017 with the transformer [6], which lets a model weigh every word in a passage against every other. Its work divides neatly across many processors, so it could be made very large. When ChatGPT opened to the public in November 2022, the result left the laboratory.

## From answering to doing

Early chatbots predicted the next word. Three later changes turned them into something closer to a colleague:

- **Reasoning:** models are trained to work through a problem in steps before they answer.
- **Tools:** they can search, run code, read files and operate software.
- **Persistence:** they can carry a task for hours, checking and correcting their own work.

The research group METR measures the third change by asking how long a task, in human working time, a model can finish half the time. In March 2025 the best result was about one hour [7]. By November 2026 it was up to 27 hours on a newer and harder set of checkable tasks, with the measure doubling roughly every 3.6 months [8].

A 50% success rate is not reliability. An engineer would not accept a bearing that survives half its duty cycles, and the same caution applies here.

# Machines That Help Build Themselves

AI is already speeding up the making of AI. It does not yet design its own successors without people. Both statements matter, and public discussion usually keeps only one of them.

![The self-improvement loop as it works today. AI can run the loop, but people still set the goal.](fig/fig1_loop)

The loop in Fig. 1 works well where a result can be scored automatically, such as faster code or a lower error. It works poorly where someone must judge whether the question was worth asking.

## What is real

**Better components.** In 2025 Google DeepMind's AlphaEvolve sped up a key routine inside Gemini by 23%, which cut Gemini's own training time by 1% [9]. A small gain, but a machine had improved the process that makes it.

**AI-written code.** A November 2026 review by the Forecasting Research Institute reports that Claude wrote over 90% of contributions to Anthropic's codebase by September 2026 [10].

**Longer unaided work.** The same review reports that OpenAI's success rate without human help on 4–8 hour tasks rose from 13% to 35% between March and October 2026 [10].

**A company declaring it.** On 10 November 2026 Anthropic told investors it had met its own policy threshold for AI-accelerated research, roughly a doubling of the pace of progress. The decision rested on expectations for future models, not current ones alone [11].

## What is not yet real

**Independent choice of direction.** Anthropic itself says large gaps remain in choosing research goals, and OpenAI credits people with the key ideas behind GPT-6 Astra [10].

**A visible take-off.** METR found no strong acceleration or deceleration across public models on its combined index. It added that present evidence cannot rule out a drastic acceleration within a couple of years [8].

**Agreement among experts.** Individual forecasts for highly automated AI research run from 2027 to about 2035 [10].

Much of the strongest evidence comes from the companies themselves, which have products to sell and investors to persuade. It deserves the scrutiny we give any manufacturer's own test certificate.

# The Race: Who Leads, and by How Much

Anthropic, OpenAI and Google form the leading group at the end of 2026 (Fig. 2). The order among them changes within weeks, so any ranking is a photograph of a moving vehicle.

![Best model from each developer on the Artificial Analysis Intelligence Index [12], read on 23 December 2026. Thirteen points separate third place from fourth. The source lists xAI as SpaceXAI.](fig/fig2_index)

The index tests models on a common set of tasks [12]. Readers should know that this article was drafted with help from Claude, a model made by Anthropic, which tops this chart.

Other yardsticks give other winners. On the Text Arena, where people vote between anonymous answers, GPT-6.3 Astra ranked first on 17 December, Gemini 4 Carbon second and Claude Fable 5.2 sixth [13].

## What each contender brings

| Developer | Leading models | Access | Main strength |
|:-----|:-----|:-----|:-----|
| Anthropic (US) | Claude Opus 5.6, Fable 5.2 | Closed | Software engineering, long autonomous work |
| OpenAI (US) | GPT-6.3 Astra, GPT-6.2 Sol | Closed | General work, preferred writing; Sol is cheap for its score |
| Google (US) | Gemini 4 Neon, Carbon, Helium | Closed | Images, video and audio; its own chips |
| Meta (US) | Muse Wonder | Hosted, no public weights confirmed | Conversation; fifth on Text Arena |
| xAI (US) | Grok 4.7 | Closed | Low token price; trails on the hardest tests |
| Moonshot AI (China) | Kimi K3.1 Pro | Open weights, custom licence | Highest-scoring open-weight model |
| DeepSeek (China) | V4.1 Flash | Open weights, MIT licence | Very low cost, few restrictions |
| Alibaba (China) | Qwen4 Max, Qwen4-35B | Top model closed, smaller ones open | Wide range of sizes, huge download base |
| Mistral (France) | Mistral 5 Flash | Hosted preview | Low-cost European option |

: The main contenders, December 2026 (compiled from [12]–[14])

Table II summarises the field. The word "closed" means that the model can be used only through its owner's service.

## How far along is the technology?

The leading models now share the same broad abilities. They read very long inputs, reason in steps, write and test software, and use tools. The differences lie in reliability over long tasks, in cost and in judgement.

Their ability is also uneven. METR reports that the strongest models placed in the 96th to 98th percentile of human entrants in optimisation contests. The same study found them below expert level at criticising a philosophical argument [8]. A machine can outrun most specialists at one desk and be a poor colleague at the next.

## India's position

India is building capacity but is not yet in the leading group. Twelve organisations were selected to develop models under the IndiaAI Mission, and Sarvam AI, BharatGen and Gnani AI presented theirs in February 2026, aimed at Indian languages. Shared capacity passed 45 000 graphics processors by June, though the processors themselves are imported [15].

June 2026 also showed the risk of dependence. A US government order led Anthropic to suspend two of its models for all customers until the restriction was lifted at the end of the month [15].

# What the Race Is Really About

A leaderboard shows only the finishing order. Three quieter contests will decide who benefits.

## Cost

The last few points of ability are very expensive (Fig. 3). On the same test, Claude Fable 5.2 scores 62 at \$32.63 a task, while GPT-6.3 Astra scores 61 at \$8.06. GPT-6.2 Sol scores 54 at \$1.14 [12]. For most everyday work, a slightly weaker model at a fraction of the price is the better engineering choice.

![Score against the average cost of running one index task, for models from the same page [12]. The three models compared in the text are in blue; some others are left unlabelled for clarity.](fig/fig3_cost)

## Computing power

Amazon, Alphabet, Microsoft and Meta together plan to spend about \$720–740 billion on capital projects in 2026, much of it on data centres and AI hardware [16]. The Industrial Revolution was tied to coalfields. This one is tied to chips, electricity and cooling.

## Openness

Closed models are rented, and the owner can change the price, the terms or the access. Open-weight models can be downloaded, run on one's own machines and adapted. They trail the leaders, but they give a factory, a university or a country control over its own tool.

This is also where China competes hardest. Stanford's 2026 AI Index put the best American model at 1 503 and the best Chinese one at 1 464 on a scale built from human preferences, a gap of under 3% [17]. The gap is much wider on the harder technical index in Fig. 2. Which figure matters depends on the job.

# Who Benefits, and What History Warns

Leverage has always enriched societies in the end, but rarely everyone at once. Between 1780 and 1840, British output per worker rose by 46% while real wages rose by only 12%, by the figures the economic historian Robert Allen used. He called the period Engels' pause [18]. Later work by Nicholas Crafts finds a smaller gap [19], but not that gains were shared evenly.

Early signs today point both ways. A Stanford study of US payroll data to June 2026 finds no widespread loss of jobs. It also finds employment of 22–25 year-olds in AI-exposed work 19% below where it would be had it kept pace with less-exposed jobs. The shortfall appears where AI replaces tasks, not where it assists the worker [20].

That finding carries a warning for every profession that trains by apprenticeship. If machines do the junior work, we must find another way to produce seniors. Judgement is learnt by doing small things, getting them wrong and being corrected.

Three habits served earlier generations with their machines, and they fit this one:

1. **Measure before trusting.** Test the tool on work whose answer is already known.
2. **Keep a hand on the brake.** Give a system authority in proportion to its proven reliability.
3. **Name the responsible person.** A machine can do the work, but it cannot answer for it.

# Conclusion

Archimedes is said to have asked for a long enough lever and a place to stand, and promised to move the earth. We have spent two thousand years lengthening the lever. AI lengthens it again, and for the first time the lever helps to forge the next one.

The race between companies will be settled many times over, and today's leader may be forgotten in a few years. The place to stand matters more: clear goals, honest measurement and people who understand the work well enough to know when the machine is wrong.

# Acknowledgement {.unnumbered}

This article was prepared with the assistance of Claude, a large language model made by Anthropic, one of the companies discussed. Rankings were taken from third parties for that reason. Model scores, prices and rankings are as read on 23 December 2026 and will date quickly.

# References {.unnumbered}

::: refs
[1] "Human power," EPFL Graph Search (text from Wikipedia). <https://graphsearch.epfl.ch/en/concept/15525260>

[2] "The steam engine in the British Industrial Revolution," *World History Encyclopedia*. <https://worldhistory.org/article/2166>

[3] The Henry Ford, "Ford methods and the Ford shops." <https://www.thehenryford.org/explore/blog/ford-methods-and-the-ford-shops>

[4] "History of artificial intelligence," *Wikipedia*. <https://en.wikipedia.org/wiki/History_of_artificial_intelligence>

[5] A. Krizhevsky, I. Sutskever and G. E. Hinton, "ImageNet classification with deep convolutional neural networks," *Communications of the ACM*, vol. 60, no. 6, pp. 84–90, 2017 (first published 2012). <https://doi.org/10.1145/3065386>

[6] A. Vaswani et al., "Attention is all you need," arXiv:1706.03762, 2017. <https://arxiv.org/abs/1706.03762>

[7] METR, "Measuring AI ability to complete long tasks," 19 Mar. 2025. <https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/>

[8] METR, "AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure," 20 Nov. 2026. <https://metr.org/blog/2026-11-20-q4-2026-capability-update/>

[9] Google DeepMind, "AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms," 14 May 2025. <https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/>

[10] Forecasting Research Institute, "How close is recursive self-improvement? A review of the evidence," Nov. 2026. <https://forecastingresearch.org/research/recursive-self-improvement-v1>

[11] "Anthropic tells investors it has met its AI R&D acceleration threshold," *Control Plane*, 11 Nov. 2026. <https://controlplane.news/article/anthropic-ipo-filing-ai-research-acceleration-threshold-met/>

[12] Artificial Analysis, "LLM leaderboard," read 23 Dec. 2026. <https://artificialanalysis.ai/leaderboards/models>

[13] "Best AI models in December 2026," *Toolify*, 19 Dec. 2026. <https://www.toolify.ai/learn/best-ai-models>

[14] "Qwen," *Wikipedia*, read 23 Dec. 2026. <https://en.wikipedia.org/wiki/Qwen>

[15] "India's sovereign AI ambitions in 2026: What changed and what comes next," *Business Standard*, 8 Dec. 2026. <https://www.business-standard.com/technology/tech-news/india-s-sovereign-ai-ambitions-in-2026-what-changed-and-what-comes-next-126120800823_1.html>

[16] "Hyperscalers hold 2026 capex plans," *DataCentres.com*, Oct. 2026. <https://www.datacentres.com/news/hyperscaler-capex-guidance-q3-2026-earnings>

[17] Stanford Institute for Human-Centered AI, "The 2026 AI Index Report," Apr. 2026. <https://hai.stanford.edu/ai-index/2026-ai-index-report>

[18] R. C. Allen, "Engels' pause: Technical change, capital accumulation, and inequality in the British industrial revolution," *Explorations in Economic History*, vol. 46, no. 4, pp. 418–435, 2009. <https://www.nuffield.ox.ac.uk/Users/Allen/engelspause.pdf>

[19] N. Crafts, "Slow real wage growth during the Industrial Revolution: Productivity paradox or pro-rich growth?" CAGE working paper 474, University of Warwick, 2020. <https://warwick.ac.uk/fac/soc/economics/research/centres/cage/wp474.2020.pdf>

[20] E. Brynjolfsson, B. Chandar and R. Chen, "Canaries in the coal mine? Six facts about the recent employment effects of artificial intelligence," Stanford Digital Economy Lab, Aug. 2026. <https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf>
:::
