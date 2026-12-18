---
title: "ONA for change management: a complete guide for leaders"
seoTitle: "ONA for change management: a guide for leaders"
description: "Change spreads through relationships, not just through directives. How to use ONA to choose who leads the change, decide where to start and measure whether the change has taken hold."
routeSlug: "ona-for-change-management"
lang: "en"
changeManagementOrder: 1
date: 2026-12-02
tags: ["ONA","change management","change agents","spread of change"]
excerpt: "An overview for leaders: five questions ONA answers in a change program, from who should lead and which team to start with, to when you can say the change has taken hold."
ogImage: "/images/en/change-management/ona-for-change-management.webp"
imageAlt: "Four network diagrams illustrating the diagnosis, design, rollout and reinforcement stages"
---

Change programs usually travel down the org chart: the leadership team announces, department heads roll it out, and employees carry it out. Whether employees actually change the way they work, however, depends far more on the people they trust and turn to for advice every day. **[Organizational network analysis (ONA)](/en/concepts/organizational-network-analysis/)** lets leaders see that layer of relationships and measure it in numbers, so they can pick the right people to lead, start with the right team and know how far the change has spread.

This article brings together how ONA supports each stage of a change program, the key research evidence, and the mistakes organizations most often make when applying it.

## Why formal channels are not enough

See how to spot [the informal organization behind the org chart](/en/insights/informal-organization/).

When a new process is announced, employees rarely start by reading the guidelines. They ask the person sitting next to them, someone who has done something similar, or the colleague they believe "knows how things work". These people are not necessarily managers. They might be a long-serving specialist, a shift supervisor, or a tech-savvy junior employee the whole team relies on.

Three things make informal channels decisive:

1. **Trust follows relationships.** People are more likely to follow a colleague they trust than a company-wide announcement. A quick "this new way actually works" from someone they know carries more weight than pages of communication slides.
2. **New behaviors need repeated reinforcement.** Centola (2010) showed that behaviors requiring people to change their habits spread better in groups with many overlapping ties, where each person sees several acquaintances making the same change. Hearing about it once is not enough; people need to see many of those around them changing too.
3. **Information gets filtered at the junctions.** When every exchange between two departments goes through one person, that person ends up deciding, often unintentionally, which information gets passed on and how it is framed.

The org chart shows none of this. ONA does, and more importantly, it turns these patterns into data that can be measured, compared and tracked over time.

## Five questions ONA answers in a change program

| Management question | Common ONA metrics | Further reading |
| --- | --- | --- |
| Who should lead the change? | In-degree centrality in the advice and influence networks; eigenvector centrality | [Centrality](/en/concepts/ona/centrality/) |
| Who connects the groups? | Betweenness centrality | [Betweenness centrality](/en/concepts/ona/centrality/) |
| Which team should go first? | Community detection, within-group density | [Cliques and communities](/en/concepts/ona/cliques-and-communities/) |
| Where are the risks? | Network centralization, cut points | [Network centralization](/en/concepts/ona/network-centralization/) |
| Has the change taken hold? | Comparing network density and reciprocity before and after | [Network density](/en/concepts/ona/network-density/), [Dyads](/en/concepts/ona/dyads-and-reciprocity/) |

### 1. Who should lead the change

See how to [choose change agents using network data](/en/insights/choosing-change-agents/).

Many organizations choose their change leaders (change agents, champions or change ambassadors) by job title or by manager nomination. It is quick, but it rests on a handful of people's impressions of who is "influential". Those impressions tend to favor people who show up in meetings with senior management, and they easily miss the people colleagues turn to most in their day-to-day work.

ONA approaches the question from the other direction. Instead of asking managers who is influential, it asks employees themselves whom they go to for advice and whose opinion makes them change the way they work. Each time a colleague names someone, that counts as a tie pointing toward that person. The total number of ties pointing toward a person is their **in-degree centrality**. People with high in-degree centrality are natural candidates for leading the change.

The key point is that this metric is **measured quantitatively**, not based on impressions. With ONA data, leaders can rank every employee by how often they are sought out, compare departments, and check how closely the original nomination list matches the data. In practice, the gap between the two lists is often the most valuable finding of the whole project. ONA also goes beyond a single number: **eigenvector centrality** shows whether a person is sought out not only by many colleagues but also by colleagues who are themselves influential, which means their influence travels further.

### Research at the NHS: network position matters more than job title

The clearest evidence for this approach comes from research by Julie Battilana (Harvard Business School) and Tiziana Casciaro (University of Toronto) at the UK's National Health Service (NHS), a public organization with more than a million employees across hundreds of units. During a period of reform, the NHS launched hundreds of change initiatives, each led within its own unit by a clinical manager, that is, a manager with a medical background such as a doctor or nurse.

The researchers followed 68 initiatives for a year from their launch. They gathered data on informal networks through surveys, site visits and interviews with the change leaders and their colleagues, then checked 12 months later whether the change had actually been adopted. The first result surprised even the authors: **change leaders who were central in the informal network had a clear advantage, regardless of their formal rank**. A higher position in the hierarchy did not make adoption more likely.

One story from the study illustrates the point. John, a senior doctor who had recently moved to the unit, wanted to set up a nurse-led pre-operative assessment service. This was a change that touched on how roles were divided between doctors and nurses. Despite his seniority, John had few relationships in the unit and struggled to win colleagues over. The turning point came when Carol, a nurse with less seniority but a great deal of respect from everyone, stepped in to help. Through Carol's network, the people who had been hesitant gradually came around. In other words, the initiative succeeded not because of John's authority but because of Carol's position in the network.

The study also produced two subtler findings with direct implications for how leaders choose and support change leaders:

- **Being close to the undecided always helps.** People who have not yet decided whether to support or oppose a change (the authors call them *fence-sitters*) are the easiest to influence. Change leaders with close ties to them were more successful, whatever the type of change. Close ties to people who already supported the change, on the other hand, made little difference.
- **Close ties to resisters cut both ways.** For small changes, those ties helped persuade. For large changes that went against deep-rooted habits, resisters felt more threatened and were less swayed by social pressure, so close ties could become a burden instead.

The practical lesson is that knowing who is influential is only the first step. Leaders also need to know whom their change leaders are connected to, where the undecided sit in the network, and who stands between the two camps. ONA can map and quantify all of this.

### 2. Who connects the groups

A company-wide change program has to cross the boundaries between departments, branches and shifts. Those boundaries are rarely bridged by formal reporting lines. They are bridged by a small number of people with relationships on both sides: an engineer who once worked in sales, a team leader who often coordinates with a branch, an administrator who works with every department.

In ONA, this role is measured by **betweenness centrality**: the more "shortest paths" between pairs of other people a person lies on, the higher their betweenness centrality. These people stand at the junctions of the organization. If they support the change, the message passes through easily and gets "translated" into language that fits each group. If they are skeptical, they can slow down an entire branch of the organization without ever meaning to resist.

Battilana and Casciaro's research adds an important angle: the right kind of network depends on how big the change is. The authors distinguish between two types of network a change leader might have. In a **cohesive network**, the people you know also know each other. In a **bridging network**, you know people who do not know each other. They found that:

- For **large changes** that go against established roles (for example, moving some responsibility for discharging patients from doctors to nurses), leaders with bridging networks were more successful. Resisters who do not know each other find it harder to form a united front, and the change leader can tailor the message and timing for each group separately.
- For **small changes** that build on existing practices (for example, a computerized scheduling system), cohesive networks worked better, because dense trust helped the change gain acceptance quickly.

The study describes two nurses introducing the same major change to the discharge process. The first had a bridging network: she worked with management first, then with the nurses, and only then with the doctors, adjusting her pitch for each group. The second had a tightly cohesive network and could not overcome the resistance. Conversely, with the scheduling system, a manager with a cohesive network finished in a few months, while a manager with a bridging network was still struggling to build support after more than six months.

The takeaway for leaders is that there is no single "champion profile" that fits every program. Before choosing people, work out what kind of change you are about to make, then use network data to choose people whose relationships suit it.

### 3. Which team should go first

Rather than rolling out everywhere at once, many organizations start with a pilot group. A common approach is to pick the department with the most enthusiastic manager or the unit with the strongest business results. The trouble is that these criteria say nothing about whether the pilot's results will spread.

ONA helps answer that question through **community detection**: algorithms that find clusters of people who interact with each other far more than with anyone outside. These clusters often do not match department boundaries, which is exactly what makes them valuable. An ideal pilot group has two features at once: **high internal density**, so the new behavior is reinforced through many overlapping ties as Centola describes, and **good bridges to the outside**, so the pilot's results have a path to neighboring groups.

An isolated pilot group, by contrast, may succeed, but that success stays where it is. Nobody outside hears about it, or they hear about it but do not believe it because they have no one in the group they can check with. This is why so many pilots look great in reports and never scale.

### 4. Where are the risks

See also the network patterns that let [resistance to change spread](/en/insights/resistance-to-change-networks/) and how to [protect key connections during a restructure](/en/insights/mergers-restructuring-ona/).

Every change program adds load to certain people: they answer questions, solve problems and act as the bridge between the old way and the new. When that load falls on too few people, the program becomes fragile.

ONA measures this risk through **network centralization**: the degree to which most interactions run through a handful of people. ONA also identifies **cut points**, people whose absence would split part of the network off from the rest. These are the people the organization cannot afford to lose during a change, yet they often go unrecognized until they resign.

In the case study on [applying ONA to cybersecurity](/en/netiq/case-study/ona-cybersecurity/), before the intervention, two IT contacts handled most of the cybersecurity conversations across the whole organization. This was both a bottleneck, leaving employees' questions waiting in a queue, and a risk if either person left or burned out. Spotting this in the data allowed the organization to spread the role deliberately, instead of finding out after an incident.

### 5. Has the change taken hold

See the guide to [measuring change through the network before and after](/en/insights/measuring-change-before-after/).

Most organizations measure the results of change with indicators that are easy to collect: the number of people who completed training, login rates for the new system, satisfaction survey scores. These are useful, but they do not tell you whether the new behavior is being sustained and passed on between colleagues. Someone can finish the course and log in every day, yet still ask the same old person and fall back on the old way whenever a problem comes up.

ONA measures this directly by **comparing the network before and after the intervention**. If the change has taken hold, you will see specific signs: **network density** on the relevant topic goes up, **reciprocity** goes up, meaning conversations become two-way instead of one person asking and another answering, and centralization goes down, meaning knowledge no longer sits with a few people.

In the cybersecurity case study mentioned above, after a rollout through 50 Champions selected with ONA, two-way exchanges in the cybersecurity advice network rose by 256%, while dependence on a small group fell by 44.5%. This is the kind of evidence a satisfaction survey cannot provide: it shows that the structure of relationships in the organization has genuinely changed.

## Building ONA into the change roadmap

See how to [combine ONA with ADKAR and Kotter's 8-step model](/en/insights/ona-adkar-kotter/).

ONA does not replace familiar change management models such as ADKAR or Kotter's 8 steps. It adds data to the steps those models describe without explaining how to carry out, such as "build a guiding coalition" or "create awareness". Kotter says you need a strong enough coalition, but not how to know who belongs in it. ONA fills that gap.

| Stage | What needs to happen | What ONA contributes |
| --- | --- | --- |
| Diagnosis | Define the scope and who is affected | Map the current network, find bottlenecks and isolated groups |
| Design | Choose change leaders and a pilot group | Choose champions by in-degree and betweenness centrality to suit the type of change; choose a pilot community with good bridges |
| Rollout | Communication, training, support | Place champions so every community is covered; track the undecided and the groups not yet reached |
| Reinforcement | Sustain the new behavior | Map the network again after a period of time and compare it with the first round |

## What the research says

Using networks to drive behavior change has been studied widely in public health and organizational science. Valente (2012) summarized four network intervention strategies: selecting well-placed individuals, selecting groups, encouraging spread through existing relationships, and changing the network structure itself. Rogers' diffusion of innovations theory likewise stresses that people tend to adopt something new once they see people close to them using it and being satisfied. Battilana and Casciaro's NHS research, described above, brings these ideas into organizational change management and shows that they make a measurable difference to success rates.

In Vietnam, a [case study at a construction and interior design company](/en/netiq/case-study/ona-cybersecurity/) with more than 300 office employees shows that the approach can be applied and measured in local businesses.

## Five common mistakes

1. **Choosing champions by job title.** Senior people are not necessarily the ones colleagues consult most. As the NHS research shows, rank does not make a change more likely to be adopted.
2. **Piling everything onto a few central people.** Cross, Rebele and Grant (2016) estimate that 20–35% of value-adding collaboration comes from just 3–5% of employees. Adding a champion role on top for these same people can overload them and push them to leave midway.
3. **Publishing maps with individual names.** This can damage trust and make the next survey less candid. Detailed results should only go to the people who need them to make decisions.
4. **Measuring only once.** Without a second measurement, you cannot tell whether the intervention worked.
5. **Analyzing and then shelving it.** ONA is only valuable when it leads to a concrete decision about people or how work is organized.

## Where to start

Not every change program needs a large-scale ONA project from day one. What matters is starting from a clear management question, such as "who should lead this transformation?" or "why hasn't the new system caught on at branch X?", and letting network data answer it. An effective ONA project usually follows three broad directions: **diagnose** the current network, **design interventions** based on what the data shows, and **measure again** to see how far the change has taken hold.

Behind those three directions sit many expert decisions: choosing survey questions that fit the goal, securing a good response rate and confidentiality, choosing metrics and algorithms that suit the type of change, interpreting results in the cultural context of each organization, and turning the results into decisions leaders can act on. A mistake at any of these steps can lead to wrong conclusions about people, which an organization will find hard to undo.

**NetIQ** can run the entire ONA process for your organization, from survey design and data collection and analysis to interpreting the results and recommending interventions. Each project is tailored to the goals, size and particular character of the organization rather than following a one-size-fits-all template. Learn more on the [ONA consulting](/en/netiq/ona-consulting/) page. If your change program involves AI, the [AI Champions](/en/concepts/ai-champions/) page introduces the AI champion program approach.

## Frequently asked questions

**Does ONA replace the ADKAR or Kotter models?** No. ONA provides data that helps you carry out the steps in those models better, especially choosing change leaders and measuring results.

**How many people need to take part in the survey?** The more complete the better, because ONA analyzes relationships between pairs of people. A low response rate can cause some influential people to be missed.

**How long should we wait before measuring again?** Usually 3–6 months after the intervention, long enough for new behaviors to form but before other changes muddy the picture. The exact timing should follow the rhythm of each program.

## References

- Battilana, J., & Casciaro, T. (2013). The network secrets of great change agents. *Harvard Business Review*, 91(7/8).
- Battilana, J., & Casciaro, T. (2013). Overcoming resistance to organizational change: Strong ties and affective cooptation. *Management Science*, 59(4), 819–836.
- Centola, D. (2010). The spread of behavior in an online social network experiment. *Science*, 329(5996), 1194–1197.
- Cross, R., Rebele, R., & Grant, A. (2016). Collaborative overload. *Harvard Business Review*, 94(1).
- Rogers, E. M. (2003). *Diffusion of Innovations* (5th ed.). Free Press.
- Valente, T. W. (2012). Network interventions. *Science*, 337(6090), 49–53.
