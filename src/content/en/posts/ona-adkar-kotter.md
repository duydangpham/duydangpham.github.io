---
title: "Combining ONA with ADKAR and Kotter's 8-step model"
seoTitle: "Combining ONA with ADKAR and Kotter"
description: "ADKAR and Kotter tell you what successful change requires. ONA tells you whom to do it with. How to combine all three in one change program."
routeSlug: "ona-adkar-kotter"
lang: "en"
changeManagementOrder: 5
date: 2026-12-02
tags: ["ONA","change management","ADKAR","Kotter"]
excerpt: "ADKAR and Kotter tell you what to do. ONA tells you whom to do it with. This article shows how network data helps at each step of these two familiar models."
ogImage: "/images/en/change-management/ona-adkar-kotter.webp"
imageAlt: "A network diagram linking Kotter's eight steps with the five ADKAR stages"
---

ADKAR and Kotter's 8-step model are the two most widely used change management frameworks. Both describe clearly **what needs to happen**: building awareness, forming a guiding coalition, communicating the vision, reinforcing new behaviors. What the two models say much less about is **whom to do it with, and through which relationships**. [Organizational network analysis](/en/concepts/organizational-network-analysis/) (ONA) fills that gap with quantitative data on how people in the organization are really connected.

This article does not propose replacing either model. Instead, it shows which steps network data can help you carry out better, and why the combination is especially valuable for organizations going through major change.

## Two models, two perspectives

**ADKAR** (Hiatt, 2006), developed by Prosci, looks at change from the **individual's** perspective. In this model, an organization only changes when the individuals in it change, and each person has to pass through five conditions in order: Awareness of why change is needed, Desire to take part, Knowledge of how to change, Ability to apply it in real work, and Reinforcement to sustain it. ADKAR's strength is that it helps diagnose precisely where a person or group is "stuck".

**Kotter's 8-step model** (1996) looks at change from the **organization's** perspective: create a sense of urgency, build a guiding coalition, form a vision, communicate the vision, empower action, generate short-term wins, consolidate gains and produce more change, and anchor the change in the culture. Kotter's strength is a clear roadmap for leaders, with a logical sequence and warnings about common mistakes.

ONA adds a third perspective: **the relationships that connect individuals to the organization**. How quickly someone moves through the ADKAR stages depends partly on the people around them. If the colleagues they usually ask for advice have all adopted the new way of working, their desire and knowledge will develop faster. Likewise, the strength of a guiding coalition depends partly on how many parts of the organization its members are connected to. Both of these can be measured with ONA.

## ONA at each ADKAR stage

| ADKAR stage | Network question | How ONA helps |
| --- | --- | --- |
| Awareness | Is information about the change reaching every group? | Find isolated groups, and people with high closeness centrality who can spread information quickly |
| Desire | Who can make colleagues want to change? | Identify people with high in-degree centrality in the influence network; listen to influential people who still have doubts |
| Knowledge | Whom do employees learn the new way from? | Prioritize in-depth training for the people most asked in the advice network |
| Ability | When they hit problems applying it, is there someone nearby to ask? | Make sure every cluster has on-the-spot support, and monitor super users so they are not overloaded |
| Reinforcement | Is the new behavior being sustained between colleagues? | Map the network again to see whether reciprocity and density have increased |

**Awareness.** Most change programs measure awareness by the number of people who received the email or attended the briefing. But real awareness only forms when people hear about the change from someone they trust and have a chance to ask that person questions. ONA shows which groups sit at the edge of the network with few connections to the rest of the organization. Those groups often receive only the official announcement, with no conversation alongside it to help them understand why the change is needed.

**Desire.** This is the stage where many change programs stall longest, and also where social influence is strongest. An employee who does not yet see a reason to change will watch the attitudes of colleagues they respect. If those colleagues still have doubts, the employee will wait too. By identifying who really holds influence with data rather than impressions, leaders can focus their time on exactly the people who need convincing.

**Knowledge and Ability.** Formal training passes on knowledge, but real skills only develop when employees apply them in their daily work. At that point, when they get stuck, they ask a colleague, not the trainer. ONA shows who will receive those questions, so the organization can train them more thoroughly and make sure they are not overloaded.

**Reinforcement.** This is the hardest ADKAR stage to measure, because new behaviors can fade after a program ends without anyone noticing. ONA lets you measure this stage in numbers. For example, in the case study on [applying ONA to cybersecurity](/en/netiq/case-study/ona-cybersecurity/), the follow-up measurement showed a 100% increase in two-way exchanges in the network of behavioral influence. That is a sign the new behavior is being sustained between colleagues, not just imposed from above.

## A story through the ADKAR lens

The cybersecurity case study shows how the three tools work together in practice. A company with more than 300 office employees wanted to improve information security behaviors, such as spotting phishing emails and reporting incidents. The traditional approach would be for the IT department to send announcements, run training and measure results by course completion rates.

Once the cybersecurity advice network was mapped, a very different picture emerged. Most questions across the whole organization were funneling to just two IT contacts. Seen through the ADKAR lens, this meant employees might already have awareness and desire, but when they faced a real situation, there was no one nearby to ask. In other words, the entire organization's Ability stage was bottlenecked at two people.

Based on that data, the intervention was redesigned: 50 Champions were selected from the network, spread evenly across the organization's clusters, and acted as on-the-spot support for the colleagues around them. The follow-up measurement showed that two-way exchanges in the cybersecurity advice network rose by 256% and dependence on a small group fell by 44.5%. In other words, the Ability stage no longer depended on two people, and the Reinforcement stage had quantitative evidence behind it.

## ONA in Kotter's 8-step model

| Kotter step | How ONA helps |
| --- | --- |
| 1. Create a sense of urgency | Show the problem with data, for example two departments that need to coordinate but have very low [connection density](/en/concepts/ona/network-density/) |
| 2. Build a guiding coalition | Choose members not only by title but by influence and network reach |
| 3. Form a strategic vision | Listen to perspectives from bridges and from different clusters, so the vision reflects the reality of the whole organization |
| 4. Communicate the vision | Communicate through trusted people and bridges, not only through official channels |
| 5. Empower action | Find bottlenecks, the people everything has to pass through, measured by [network centralization](/en/concepts/ona/network-centralization/) |
| 6. Generate short-term wins | Choose a pilot group with good bridges so its wins become widely known |
| 7. Consolidate gains, produce more change | Expand from the pilot group to neighboring communities through brokers |
| 8. Anchor the change in the culture | Measure again periodically to see whether the new behavior has become part of how groups work together |

**Step 1: Create a sense of urgency.** Kotter argues that more than half of change programs fail at this very first step, because leaders underestimate how comfortable people are with the status quo. Network data can turn a vague problem, such as "the two divisions don't coordinate well", into a concrete number, such as the share of employees in division A who have ever asked someone in division B for advice. A number like that usually creates a far stronger sense of urgency than words.

**Step 2: Build a guiding coalition.** This is where ONA makes the clearest difference. A guiding coalition made up entirely of department heads will have formal authority but may lack the people employees actually listen to. An experiment by Thomas Valente and colleagues at the University of Southern California, published in the *American Journal of Public Health* in 2003, shows how much difference the way you choose leaders can make.

The researchers ran a student-led smoking prevention program in 84 sixth-grade classes at 16 schools in the Los Angeles area, involving nearly 2,000 students. In each class, students were divided into small groups, each with a student leader to run the activities. The difference lay in how the leaders were chosen. In some classes, leaders were elected by the whole class and students were assigned to groups at random. In others, the teacher chose the leaders and formed the groups, much as a department head nominates change leaders. In a third set of classes, the researchers asked each student whom they would like as a leader, chose the students named most often, and then used an algorithm to place each student in the group led by a classmate they had named.

The results clearly favored the network-based approach. Students in these classes liked the program more, had improved attitudes toward smoking, felt more confident about refusing cigarettes, and had lower intentions to smoke than under the other two approaches. Notably, letting teachers choose was even less effective than random assignment. The authors also noted that the study measured attitudes and intentions, not actual smoking behavior.

The lesson for Kotter's step 2 is clear. People with formal authority, however well they know the organization and however good their intentions, do not always choose the people others are willing to follow. When leaders are chosen using network data and connected with the very people who trust them, the change message is received markedly better. See also [Choosing change agents](/en/insights/choosing-change-agents/).

**Step 4: Communicate the vision.** Kotter stresses that the vision has to be communicated many times and through many channels. ONA adds that the most effective channel is usually personal relationships, and shows who will have the most people listening when they talk about the vision.

**Step 5: Empower action.** The biggest barrier at this step is usually not rules but bottlenecks: every decision waiting on one person, or all information passing through one contact. Network centralization measures exactly how severe this is.

**Steps 6 and 7: Short-term wins and expansion.** A short-term win only builds momentum when many people hear about it. A pilot group with many bridges to the outside will spread its results far faster than an equally successful group that is isolated.

## Kotter also looked toward networks

In *Accelerate* (2014), Kotter proposed a "dual operating system": the organization keeps its hierarchy for day-to-day operations while running a network of volunteers from many levels and departments to drive strategic change. According to Kotter, hierarchies are very good at running things reliably but slow to adapt, while networks are more flexible and quicker to respond.

This idea is very close to the ONA approach. What ONA adds is **data**. It does not just assert that the organization needs a parallel network; it shows who that network should include to cover the whole organization, how far it currently reaches, and which areas it has not yet touched.

## Where to start, and how NetIQ helps

Combining the three tools does not mean doing three separate things. In a change program, each tool answers a different question. Kotter provides the **overall roadmap** at the organizational level. ADKAR shows **where each group is** on its individual journey. ONA shows **whom to do it with, and through which relationships**. The greatest value comes from overlaying ADKAR assessment results on the network map. For example, if a whole cluster is stuck at the Desire stage, it is quite likely being influenced by a respected person who still has doubts. See also [Who does resistance to change spread through?](/en/insights/resistance-to-change-networks/)

This integration calls for several kinds of expertise at once: understanding change management models, designing network surveys suited to each stage, and interpreting the data in the context of the program. What is more, network metrics are not equally suitable for every stage and every type of change. **NetIQ** can deliver the ONA component in full and embed it in whichever change management framework the organization already uses, and adds value in two main ways.

**First, NetIQ tailors the choice of metrics to each stage and context of the program.** A few examples:

| Situation in the change program | Metric that often matters more | Why |
| --- | --- | --- |
| The change message must reach everyone fast, at the Awareness stage or Kotter's step 4 | Closeness centrality | You need people who can reach the most colleagues in the fewest steps |
| A whole cluster is stuck at the Desire stage | Eigenvector centrality combined with attitude data | You need to know whom that cluster listens to, and what those people think |
| A guiding coalition for a change that spans several divisions | Betweenness centrality and coverage by cluster | The coalition needs people who connect divisions that rarely interact |
| The Ability stage is bottlenecked at a few support contacts | Network centralization and in-degree centrality | You need to know how dependent you are on a few individuals, and who can share the role |
| Evaluating Reinforcement or Kotter's step 8 | Comparing reciprocity and network density before and after | You need evidence that the new behavior is being sustained between colleagues |

In practice, a change program passes through several stages, so the best answer is often to shift the weighting between metrics from stage to stage rather than using one fixed set from start to finish.

**Second, NetIQ has proprietary metrics.** Alongside standard network metrics, NetIQ has developed its own algorithms and formulas that combine basic metrics into unique ones. In past client projects, these metrics have proven considerably more effective than standard network metrics.

The whole process is tailored to the stages and specific goals of each change program. Learn more on the [ONA consulting](/en/netiq/ona-consulting/) page. An overview of how ONA supports an entire change program is in [ONA for change management](/en/insights/ona-for-change-management/).

## Frequently asked questions

**Should we choose ADKAR or Kotter?** The two models answer different questions, so they are often used together. Kotter provides the roadmap for the whole organization, while ADKAR describes each individual's journey.

**Is ONA a change management model?** No. ONA is an analytical method that provides data for decisions within any change management model.

**Do small businesses need all three?** Not necessarily. In a small team, a manager's experience may be enough to know who is influential. Once an organization has a few dozen people or more, multiple locations or several shifts, network data helps avoid missing anyone.

## References

- Hiatt, J. M. (2006). *ADKAR: A Model for Change in Business, Government and Our Community*. Prosci.
- Kotter, J. P. (1996). *Leading Change*. Harvard Business School Press.
- Kotter, J. P. (2014). *Accelerate: Building Strategic Agility for a Faster-Moving World*. Harvard Business Review Press.
- Valente, T. W., Hoffman, B. R., Ritt-Olson, A., Lichtman, K., & Johnson, C. A. (2003). Effects of a social-network method for group assignment strategies on peer-led tobacco prevention programs in schools. *American Journal of Public Health*, 93(11), 1837–1843.
