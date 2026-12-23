<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>Human progress can be read as a history of leverage. Hand tools multiplied force, engines multiplied energy, factories multiplied organisation and computers multiplied calculation. Artificial intelligence now multiplies the work of thinking, and it has begun to help build its own successors. This article traces that line from the crowbar to the large language model. It separates what is established about self-improving AI from what is still expectation, and compares the leading models at the end of 2026 by measured ability, cost and openness. Anthropic, OpenAI and Google form the leading group, while open-weight models, mostly from China, trail in ability but give their users control. The experience of the Industrial Revolution suggests that the gains will be real but unevenly shared, and that human judgement will become more valuable as machine effort becomes cheap.</p>

<p><b>Index Terms</b>—Artificial intelligence, large language models, recursive self-improvement, industrial revolution, technology history, AI benchmarks, open-weight models.</p>

## 1. Introduction

<p>A person working steadily by hand can sustain roughly 75 watts over a working day [1], about as much as an old light bulb. Almost everything we call progress has come from finding ways around that limit.</p>

<p>The lever multiplied our force. The steam engine replaced our muscle, and the factory multiplied our organisation. The computer took over our arithmetic. Artificial intelligence (AI) is the next step in that line, because it multiplies the work of thinking.</p>

<p>It also breaks the pattern in one respect. A lever never designed a better lever, but AI systems now write much of the code, and run many of the experiments, from which their successors are built. People still choose the goals, and how long that remains true is the most important open question in the field.</p>

## 2. Leverage: From Hand Tools to Industry

### 2.1 Tools multiplied force

<p>Take a 2 m crowbar with its pivot 0.2 m from the load. With arms <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>a</mi><annotation encoding="application/x-tex">a</annotation></semantics></math> on the side of the hand and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>b</mi><annotation encoding="application/x-tex">b</annotation></semantics></math> on the side of the load, the mechanical advantage is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mi>W</mi><mi>F</mi></mfrac><mo>=</mo><mfrac><mi>a</mi><mi>b</mi></mfrac><mo>=</mo><mfrac><mn>1.8</mn><mn>0.2</mn></mfrac><mo>=</mo><mn>9</mn></mrow><annotation encoding="application/x-tex">\frac{W}{F} = \frac{a}{b} = \frac{1.8}{0.2} = 9</annotation></semantics></math></p>

<p>A push of 50 kgf therefore lifts 450 kgf. The price is distance, since the load rises only one-ninth as far as the hand moves.</p>

<p>The wedge, the wheel, the pulley and the screw make the same bargain. They redistribute human effort without adding any energy to it, so a civilisation built on them still ran on muscle, animals, wind and water.</p>

### 2.2 Machines multiplied energy

<p>Thomas Newcomen’s engine of 1712 pumped water out of a coal mine at Dudley by burning coal, and James Watt’s separate condenser of 1769 made such engines far more economical [2]. One horsepower is 746 watts, about ten people working without rest. For the first time, useful work could grow without more bodies to do it.</p>

### 2.3 Industry multiplied organisation

<p>The factory added a different kind of leverage by dividing work into small, repeatable steps. By early 1914 Ford’s moving lines had cut the assembly of a Model T from 12½ hours to 93 minutes [3]. The individual tools had changed little. The gain came from arranging people, parts and time.</p>

### 2.4 Every step moved the human role

<div class="tcap"><b>Table 1.</b> Five eras of leverage</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Era</th>
<th style="text-align: left;">What was multiplied</th>
<th style="text-align: left;">What people still supplied</th>
<th style="text-align: left;">Where the cost fell</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Hand tools</td>
<td style="text-align: left;">Force</td>
<td style="text-align: left;">Energy, skill, judgement</td>
<td style="text-align: left;">Distance and time</td>
</tr>
<tr class="even">
<td style="text-align: left;">Steam and electricity</td>
<td style="text-align: left;">Energy</td>
<td style="text-align: left;">Skill, control, judgement</td>
<td style="text-align: left;">Fuel, pollution, displaced crafts</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Factory and assembly line</td>
<td style="text-align: left;">Organisation</td>
<td style="text-align: left;">Supervision, design, judgement</td>
<td style="text-align: left;">Monotony, loss of craft autonomy</td>
</tr>
<tr class="even">
<td style="text-align: left;">Computers</td>
<td style="text-align: left;">Calculation and memory</td>
<td style="text-align: left;">Instructions, judgement</td>
<td style="text-align: left;">Clerical jobs, dependence on software</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Today’s AI</td>
<td style="text-align: left;">Language, analysis, code</td>
<td style="text-align: left;">Goals, verification, responsibility</td>
<td style="text-align: left;">Still being settled</td>
</tr>
</tbody>
</table>

<p>Read down the third column of Table 1 and the human share changes: energy drops out first, then routine skill, then calculation. At every stage people moved up to the work the machine could not do, and that work became the valuable part.</p>

## 3. Leverage of the Mind: The Road to Today’s AI

### 3.1 Seventy years of false starts

<p>Alan Turing asked in 1950 whether machines could think, and the Dartmouth workshop of 1956 gave the field its name. Two ideas then competed for decades. One wrote human knowledge down as rules. The other let a network of simple units learn from examples, beginning with Frank Rosenblatt’s perceptron in 1958.</p>

<p>Both disappointed at first. Funding collapsed in the mid-1970s and again around 1990, in what are now called the AI winters [4]. The rule-based systems broke when the world failed to match their rules, and the learning systems lacked the data and computing power to show what they could do.</p>

### 3.2 Why learning finally won

<p>Three things arrived together: the internet supplied data, graphics processors supplied cheap parallel arithmetic, and better training methods used both. In 2012 the neural network now known as AlexNet won the ImageNet image-recognition contest with an error rate of 15.3%, against 26.2% for the runner-up [5], and the field changed direction.</p>

<p>The decisive design came in 2017 with the transformer [6], which lets a model weigh every word in a passage against every other. Its work divides neatly across many processors, so it could be made very large. When ChatGPT opened to the public in November 2022, the result left the laboratory.</p>

### 3.3 From answering to doing

<p>Early chatbots predicted the next word. Three later changes turned them into something closer to a colleague:</p>

<ul>
<li><strong>Reasoning:</strong> models are trained to work through a problem in steps before they answer.</li>
<li><strong>Tools:</strong> they can search, run code, read files and operate software.</li>
<li><strong>Persistence:</strong> they can carry a task for hours, checking and correcting their own work.</li>
</ul>

<p>The research group METR measures the third change by asking how long a task, in human working time, a model can finish half the time. In March 2025 the best result was about one hour [7]. By November 2026 it was up to 27 hours on a newer and harder set of checkable tasks, with the measure doubling roughly every 3.6 months [8].</p>

<p>A 50% success rate is not reliability. An engineer would not accept a bearing that survives half its duty cycles, and the same caution applies here.</p>

## 4. Machines That Help Build Themselves

<p>AI is already speeding up the making of AI. It does not yet design its own successors without people. Both statements matter, and public discussion usually keeps only one of them.</p>

<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/lever-to-learning-machine/fig1_loop.png" target="_blank" rel="noopener"><img src="img/lever-to-learning-machine/fig1_loop.png" alt="The self-improvement loop as it works today. AI can run the loop, but people still set the goal." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 1.</b> The self-improvement loop as it works today. AI can run the loop, but people still set the goal.<span class="credit">Figure by the author</span></figcaption></figure></div>

<p>The loop in Fig. 1 works well where a result can be scored automatically, such as faster code or a lower error. It works poorly where someone must judge whether the question was worth asking.</p>

### 4.1 What is real

<p><strong>Better components.</strong> In 2025 Google DeepMind’s AlphaEvolve sped up a key routine inside Gemini by 23%, which cut Gemini’s own training time by 1% [9]. A small gain, but a machine had improved the process that makes it.</p>

<p><strong>AI-written code.</strong> A November 2026 review by the Forecasting Research Institute reports that Claude wrote over 90% of contributions to Anthropic’s codebase by September 2026 [10].</p>

<p><strong>Longer unaided work.</strong> The same review reports that OpenAI’s success rate without human help on 4–8 hour tasks rose from 13% to 35% between March and October 2026 [10].</p>

<p><strong>A company declaring it.</strong> On 10 November 2026 Anthropic told investors it had met its own policy threshold for AI-accelerated research, roughly a doubling of the pace of progress. The decision rested on expectations for future models, not current ones alone [11].</p>

### 4.2 What is not yet real

<p><strong>Independent choice of direction.</strong> Anthropic itself says large gaps remain in choosing research goals, and OpenAI credits people with the key ideas behind GPT-6 Astra [10].</p>

<p><strong>A visible take-off.</strong> METR found no strong acceleration or deceleration across public models on its combined index. It added that present evidence cannot rule out a drastic acceleration within a couple of years [8].</p>

<p><strong>Agreement among experts.</strong> Individual forecasts for highly automated AI research run from 2027 to about 2035 [10].</p>

<p>Much of the strongest evidence comes from the companies themselves, which have products to sell and investors to persuade. It deserves the scrutiny we give any manufacturer’s own test certificate.</p>

## 5. The Race: Who Leads, and by How Much

<p>Anthropic, OpenAI and Google form the leading group at the end of 2026 (Fig. 2). The order among them changes within weeks, so any ranking is a photograph of a moving vehicle.</p>

<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/lever-to-learning-machine/fig2_index.png" target="_blank" rel="noopener"><img src="img/lever-to-learning-machine/fig2_index.png" alt="Best model from each developer on the Artificial Analysis Intelligence Index [12], read on 23 December 2026. Thirteen points separate third place from" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 2.</b> Best model from each developer on the Artificial Analysis Intelligence Index [12], read on 23 December 2026. Thirteen points separate third place from fourth. The source lists xAI as SpaceXAI.<span class="credit">Figure by the author</span></figcaption></figure></div>

<p>The index tests models on a common set of tasks [12]. Readers should know that this article was drafted with help from Claude, a model made by Anthropic, which tops this chart.</p>

<p>Other yardsticks give other winners. On the Text Arena, where people vote between anonymous answers, GPT-6.3 Astra ranked first on 17 December, Gemini 4 Carbon second and Claude Fable 5.2 sixth [13].</p>

### 5.1 What each contender brings

<div class="tcap"><b>Table 2.</b> The main contenders, December 2026 (compiled from [12]–[14])</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Developer</th>
<th style="text-align: left;">Leading models</th>
<th style="text-align: left;">Access</th>
<th style="text-align: left;">Main strength</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Anthropic (US)</td>
<td style="text-align: left;">Claude Opus 5.6, Fable 5.2</td>
<td style="text-align: left;">Closed</td>
<td style="text-align: left;">Software engineering, long autonomous work</td>
</tr>
<tr class="even">
<td style="text-align: left;">OpenAI (US)</td>
<td style="text-align: left;">GPT-6.3 Astra, GPT-6.2 Sol</td>
<td style="text-align: left;">Closed</td>
<td style="text-align: left;">General work, preferred writing; Sol is cheap for its score</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Google (US)</td>
<td style="text-align: left;">Gemini 4 Neon, Carbon, Helium</td>
<td style="text-align: left;">Closed</td>
<td style="text-align: left;">Images, video and audio; its own chips</td>
</tr>
<tr class="even">
<td style="text-align: left;">Meta (US)</td>
<td style="text-align: left;">Muse Wonder</td>
<td style="text-align: left;">Hosted, no public weights confirmed</td>
<td style="text-align: left;">Conversation; fifth on Text Arena</td>
</tr>
<tr class="odd">
<td style="text-align: left;">xAI (US)</td>
<td style="text-align: left;">Grok 4.7</td>
<td style="text-align: left;">Closed</td>
<td style="text-align: left;">Low token price; trails on the hardest tests</td>
</tr>
<tr class="even">
<td style="text-align: left;">Moonshot AI (China)</td>
<td style="text-align: left;">Kimi K3.1 Pro</td>
<td style="text-align: left;">Open weights, custom licence</td>
<td style="text-align: left;">Highest-scoring open-weight model</td>
</tr>
<tr class="odd">
<td style="text-align: left;">DeepSeek (China)</td>
<td style="text-align: left;">V4.1 Flash</td>
<td style="text-align: left;">Open weights, MIT licence</td>
<td style="text-align: left;">Very low cost, few restrictions</td>
</tr>
<tr class="even">
<td style="text-align: left;">Alibaba (China)</td>
<td style="text-align: left;">Qwen4 Max, Qwen4-35B</td>
<td style="text-align: left;">Top model closed, smaller ones open</td>
<td style="text-align: left;">Wide range of sizes, huge download base</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Mistral (France)</td>
<td style="text-align: left;">Mistral 5 Flash</td>
<td style="text-align: left;">Hosted preview</td>
<td style="text-align: left;">Low-cost European option</td>
</tr>
</tbody>
</table>

<p>Table 2 summarises the field. The word “closed” means that the model can be used only through its owner’s service.</p>

### 5.2 How far along is the technology?

<p>The leading models now share the same broad abilities. They read very long inputs, reason in steps, write and test software, and use tools. The differences lie in reliability over long tasks, in cost and in judgement.</p>

<p>Their ability is also uneven. METR reports that the strongest models placed in the 96th to 98th percentile of human entrants in optimisation contests. The same study found them below expert level at criticising a philosophical argument [8]. A machine can outrun most specialists at one desk and be a poor colleague at the next.</p>

### 5.3 India’s position

<p>India is building capacity but is not yet in the leading group. Twelve organisations were selected to develop models under the IndiaAI Mission, and Sarvam AI, BharatGen and Gnani AI presented theirs in February 2026, aimed at Indian languages. Shared capacity passed 45 000 graphics processors by June, though the processors themselves are imported [15].</p>

<p>June 2026 also showed the risk of dependence. A US government order led Anthropic to suspend two of its models for all customers until the restriction was lifted at the end of the month [15].</p>

## 6. What the Race Is Really About

<p>A leaderboard shows only the finishing order. Three quieter contests will decide who benefits.</p>

### 6.1 Cost

<p>The last few points of ability are very expensive (Fig. 3). On the same test, Claude Fable 5.2 scores 62 at $32.63 a task, while GPT-6.3 Astra scores 61 at $8.06. GPT-6.2 Sol scores 54 at $1.14 [12]. For most everyday work, a slightly weaker model at a fraction of the price is the better engineering choice.</p>

<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/lever-to-learning-machine/fig3_cost.png" target="_blank" rel="noopener"><img src="img/lever-to-learning-machine/fig3_cost.png" alt="Score against the average cost of running one index task, for models from the same page [12]. The three models compared in the text are in blue; some " loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 3.</b> Score against the average cost of running one index task, for models from the same page [12]. The three models compared in the text are in blue; some others are left unlabelled for clarity.<span class="credit">Figure by the author</span></figcaption></figure></div>

### 6.2 Computing power

<p>Amazon, Alphabet, Microsoft and Meta together plan to spend about $720–740 billion on capital projects in 2026, much of it on data centres and AI hardware [16]. The Industrial Revolution was tied to coalfields. This one is tied to chips, electricity and cooling.</p>

### 6.3 Openness

<p>Closed models are rented, and the owner can change the price, the terms or the access. Open-weight models can be downloaded, run on one’s own machines and adapted. They trail the leaders, but they give a factory, a university or a country control over its own tool.</p>

<p>This is also where China competes hardest. Stanford’s 2026 AI Index put the best American model at 1 503 and the best Chinese one at 1 464 on a scale built from human preferences, a gap of under 3% [17]. The gap is much wider on the harder technical index in Fig. 2. Which figure matters depends on the job.</p>

## 7. Who Benefits, and What History Warns

<p>Leverage has always enriched societies in the end, but rarely everyone at once. Between 1780 and 1840, British output per worker rose by 46% while real wages rose by only 12%, by the figures the economic historian Robert Allen used. He called the period Engels’ pause [18]. Later work by Nicholas Crafts finds a smaller gap [19], but not that gains were shared evenly.</p>

<p>Early signs today point both ways. A Stanford study of US payroll data to June 2026 finds no widespread loss of jobs. It also finds employment of 22–25 year-olds in AI-exposed work 19% below where it would be had it kept pace with less-exposed jobs. The shortfall appears where AI replaces tasks, not where it assists the worker [20].</p>

<p>That finding carries a warning for every profession that trains by apprenticeship. If machines do the junior work, we must find another way to produce seniors. Judgement is learnt by doing small things, getting them wrong and being corrected.</p>

<p>Three habits served earlier generations with their machines, and they fit this one:</p>

<ol type="1">
<li><strong>Measure before trusting.</strong> Test the tool on work whose answer is already known.</li>
<li><strong>Keep a hand on the brake.</strong> Give a system authority in proportion to its proven reliability.</li>
<li><strong>Name the responsible person.</strong> A machine can do the work, but it cannot answer for it.</li>
</ol>

## 8. Conclusion

<p>Archimedes is said to have asked for a long enough lever and a place to stand, and promised to move the earth. We have spent two thousand years lengthening the lever. AI lengthens it again, and for the first time the lever helps to forge the next one.</p>

<p>The race between companies will be settled many times over, and today’s leader may be forgotten in a few years. The place to stand matters more: clear goals, honest measurement and people who understand the work well enough to know when the machine is wrong.</p>

## Acknowledgement

<p>This article was prepared with the assistance of Claude, a large language model made by Anthropic, one of the companies discussed. Rankings were taken from third parties for that reason. Model scores, prices and rankings are as read on 23 December 2026 and will date quickly.</p>

## References

1. “Human power,” EPFL Graph Search (text from Wikipedia). <a class="uri" href="https://graphsearch.epfl.ch/en/concept/15525260">https://graphsearch.epfl.ch/en/concept/15525260</a>
2. “The steam engine in the British Industrial Revolution,” <em>World History Encyclopedia</em>. <a class="uri" href="https://worldhistory.org/article/2166">https://worldhistory.org/article/2166</a>
3. The Henry Ford, “Ford methods and the Ford shops.” <a class="uri" href="https://www.thehenryford.org/explore/blog/ford-methods-and-the-ford-shops">https://www.thehenryford.org/explore/blog/ford-methods-and-the-ford-shops</a>
4. “History of artificial intelligence,” <em>Wikipedia</em>. <a class="uri" href="https://en.wikipedia.org/wiki/History_of_artificial_intelligence">https://en.wikipedia.org/wiki/History_of_artificial_intelligence</a>
5. A. Krizhevsky, I. Sutskever and G. E. Hinton, “ImageNet classification with deep convolutional neural networks,” <em>Communications of the ACM</em>, vol. 60, no. 6, pp. 84–90, 2017 (first published 2012). <a class="uri" href="https://doi.org/10.1145/3065386">https://doi.org/10.1145/3065386</a>
6. A. Vaswani et al., “Attention is all you need,” arXiv:1706.03762, 2017. <a class="uri" href="https://arxiv.org/abs/1706.03762">https://arxiv.org/abs/1706.03762</a>
7. METR, “Measuring AI ability to complete long tasks,” 19 Mar. 2025. <a class="uri" href="https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/">https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/</a>
8. METR, “AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure,” 20 Nov. 2026. <a class="uri" href="https://metr.org/blog/2026-11-20-q4-2026-capability-update/">https://metr.org/blog/2026-11-20-q4-2026-capability-update/</a>
9. Google DeepMind, “AlphaEvolve: A Gemini-powered coding agent for designing advanced algorithms,” 14 May 2025. <a class="uri" href="https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/">https://deepmind.google/discover/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/</a>
10. Forecasting Research Institute, “How close is recursive self-improvement? A review of the evidence,” Nov. 2026. <a class="uri" href="https://forecastingresearch.org/research/recursive-self-improvement-v1">https://forecastingresearch.org/research/recursive-self-improvement-v1</a>
11. “Anthropic tells investors it has met its AI R&D acceleration threshold,” <em>Control Plane</em>, 11 Nov. 2026. <a class="uri" href="https://controlplane.news/article/anthropic-ipo-filing-ai-research-acceleration-threshold-met/">https://controlplane.news/article/anthropic-ipo-filing-ai-research-acceleration-threshold-met/</a>
12. Artificial Analysis, “LLM leaderboard,” read 23 Dec. 2026. <a class="uri" href="https://artificialanalysis.ai/leaderboards/models">https://artificialanalysis.ai/leaderboards/models</a>
13. “Best AI models in December 2026,” <em>Toolify</em>, 19 Dec. 2026. <a class="uri" href="https://www.toolify.ai/learn/best-ai-models">https://www.toolify.ai/learn/best-ai-models</a>
14. “Qwen,” <em>Wikipedia</em>, read 23 Dec. 2026. <a class="uri" href="https://en.wikipedia.org/wiki/Qwen">https://en.wikipedia.org/wiki/Qwen</a>
15. “India’s sovereign AI ambitions in 2026: What changed and what comes next,” <em>Business Standard</em>, 8 Dec. 2026. <a class="uri" href="https://www.business-standard.com/technology/tech-news/india-s-sovereign-ai-ambitions-in-2026-what-changed-and-what-comes-next-126120800823_1.html">https://www.business-standard.com/technology/tech-news/india-s-sovereign-ai-ambitions-in-2026-what-changed-and-what-comes-next-126120800823_1.html</a>
16. “Hyperscalers hold 2026 capex plans,” <em>DataCentres.com</em>, Oct. 2026. <a class="uri" href="https://www.datacentres.com/news/hyperscaler-capex-guidance-q3-2026-earnings">https://www.datacentres.com/news/hyperscaler-capex-guidance-q3-2026-earnings</a>
17. Stanford Institute for Human-Centered AI, “The 2026 AI Index Report,” Apr. 2026. <a class="uri" href="https://hai.stanford.edu/ai-index/2026-ai-index-report">https://hai.stanford.edu/ai-index/2026-ai-index-report</a>
18. R. C. Allen, “Engels’ pause: Technical change, capital accumulation, and inequality in the British industrial revolution,” <em>Explorations in Economic History</em>, vol. 46, no. 4, pp. 418–435, 2009. <a class="uri" href="https://www.nuffield.ox.ac.uk/Users/Allen/engelspause.pdf">https://www.nuffield.ox.ac.uk/Users/Allen/engelspause.pdf</a>
19. N. Crafts, “Slow real wage growth during the Industrial Revolution: Productivity paradox or pro-rich growth?” CAGE working paper 474, University of Warwick, 2020. <a class="uri" href="https://warwick.ac.uk/fac/soc/economics/research/centres/cage/wp474.2020.pdf">https://warwick.ac.uk/fac/soc/economics/research/centres/cage/wp474.2020.pdf</a>
20. E. Brynjolfsson, B. Chandar and R. Chen, “Canaries in the coal mine? Six facts about the recent employment effects of artificial intelligence,” Stanford Digital Economy Lab, Aug. 2026. <a class="uri" href="https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf">https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf</a>
