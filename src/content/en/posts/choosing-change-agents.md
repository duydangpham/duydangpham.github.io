---
title: "Choosing change agents: why manager-nominated lists often miss the people with real influence"
seoTitle: "Choosing change agents with network data"
description: "Who are change agents, and how do you choose the right ones? Why nominating by job title misses influential people, and how ONA measures influence with data."
routeSlug: "choosing-change-agents"
lang: "en"
changeManagementOrder: 2
date: 2026-12-02
tags: ["ONA","change management","change agents","champions"]
excerpt: "Lists nominated by department heads tend to reflect the people managers trust, not necessarily the people colleagues turn to. A study in Indian villages shows how much difference choosing the right first messengers makes."
ogImage: "/images/en/change-management/choosing-change-agents.webp"
imageAlt: "Comparison of change agents clustered in one group with change agents spread evenly across groups"
---

At the start of a change program, the first question is usually: *who will be our change agents?* The most common answer is to ask department heads to nominate one or two people each. It is quick and easy to get buy-in for. The problem is that nominated lists tend to reflect the people **managers** trust, not necessarily the people **colleagues** turn to and follow.

This article explains why that gap appears, the kinds of influential people that [organizational network analysis](/en/concepts/organizational-network-analysis/) (ONA) can reveal and measure in numbers, and the guiding principles for choosing change agents with data.

## Who change agents are

Change agents (also called champions, change ambassadors or early adopters) are the people who help colleagues understand, try and stick with a new way of working. They are not necessarily the project manager, nor necessarily the most technically skilled person. Their role is closer to "the first person people ask" than "the person who makes the decision".

When employees run into trouble with a new process, they rarely open the user guide or email the project team. They turn to a colleague they believe knows the job and is happy to explain. That colleague's answer, including the attitude that comes with it ("this actually works" or "just tick the box"), directly affects whether the employee keeps trying the new way or slips back to the old one.

So the most important criterion for choosing change agents is not job title but **position in the network of relationships**: how many people go to them, which groups they connect, and whether their opinion makes others change. All of this can be **measured quantitatively** with ONA instead of guessed.

## Why nominated lists are often skewed

Manager-nominated lists are not skewed because managers lack goodwill or knowledge. They are skewed because a manager's view has structural limits: influence in a network mostly plays out away from senior eyes, and seeing it takes data managers usually do not have.

**Managers look from the top down.** Managers see clearly who does good work, who speaks up in meetings and who reports on time. These things are real and valuable. But managers rarely see whom colleagues ask when they get stuck, because those conversations happen at desks, in group chats or over lunch, not in front of the boss.

**Proximity bias.** People who work directly with the manager, on the same floor and the same hours, are more likely to be nominated than people on another shift, at another branch or with little contact with management. As a result, the groups furthest from the center, which often need the most support during a change, end up with the fewest champions.

**Mistaking expertise for influence.** The most technically skilled person is not always the one people ask most. Some highly skilled people are hard to approach, busy or short on patience. Others are not the best but are always willing to explain, and so become the go-to person for the whole team.

**Nominating by quota.** "One person per department" sounds fair, but real networks are not divided evenly by department. A large department may have three separate working clusters that need three people, while a cross-department team (say, the coordinators between sales and the warehouse) belongs to no department that would think to nominate someone from it.

## A story from villages in India

The gap between formal roles and real influence is not unique to companies. One of the most convincing studies on the subject comes from economists Abhijit Banerjee, Arun Chandrasekhar, Esther Duflo and Matthew Jackson, published in *Science* in 2013.

In 2006, the research team surveyed the social networks of residents in 75 villages in Karnataka, southern India: who asked whom for advice, who borrowed from whom, who visited whose home. Six months later, the microfinance institution BSS began introducing its lending program in 43 of those villages, and the researchers followed the results through 2011.

The way BSS introduced the program closely resembles how many companies choose change agents. When entering a village, it did not inform everyone. Instead, it first invited a group of "people with standing" to a meeting: teachers, shopkeepers, leaders of self-help savings groups. These were people who, by common sense, would be well known and trusted in the village, and BSS asked them to spread the word. The criteria were perfectly reasonable, but they were based on **social role**, not on **network position**.

The network data revealed what BSS could not see with the naked eye. Among teachers and shopkeepers alike, some were connected "in the right way" to many households, while others sat at the edge of the network. As Banerjee put it, some of these people were genuinely well connected and others were not, and the latter did not pass information on effectively. The researchers measured the position of the first people informed using a metric called **diffusion centrality**, a close relative of eigenvector centrality that accounts for how far information from one person can travel through several intermediate steps. The result was clear: in villages where the first people informed were in the top 10% for diffusion centrality, participation in the program was **about 11 percentage points higher** than in villages where they were in the bottom 10%.

The lesson for businesses is direct. Choosing change agents by job title or role, much as BSS chose teachers and shopkeepers, is not wrong. But within the same role group, individual network positions vary enormously, and that variation can be **measured in numbers** and determines how far a change spreads.

## Four kinds of influential people ONA reveals

ONA does not just tell you who is "influential" in general. It distinguishes several kinds of influence, each measured by a different [centrality](/en/concepts/ona/centrality/) metric and each suited to a different role in a change program.

| Type | What it looks like in the network | Metric | Best-suited role |
| --- | --- | --- | --- |
| The go-to person | Named by many colleagues when asked "who do you ask when you get stuck?" | In-degree centrality | Hands-on support, answering questions |
| The bridge | Sits on the paths between groups that rarely interact | [Betweenness centrality](/en/concepts/ona/centrality/) | Carrying change into new groups, relaying feedback between departments |
| The person close to the influential | Not necessarily many ties, but ties to people many others turn to | Eigenvector centrality | Building consensus among groups whose voice carries weight |
| The fast spreader | Can reach many people through few intermediate steps | Closeness centrality | Spreading information quickly in the early stages |

**The go-to person** is the easiest type to understand. Each time a colleague names them counts as a tie pointing toward them, and the total of those ties is their in-degree centrality. If these people adopt the new way of working, many of those around them will see it and follow.

**The bridge** may not be sought out by many people, but they sit at the point where information between two groups has to pass. A warehouse employee who works closely with the sales team, or an engineer who once rotated through customer service, are typical examples. For a change that needs to cross department lines, they matter more than the most popular person in each department.

**The person close to the influential** is the hardest type to spot with the naked eye. They may have only a few relationships, but those relationships are with the very people the whole group listens to. Eigenvector centrality measures exactly this: a person's influence comes not just from how many people they know, but from how influential those people are.

**The fast spreader** is a short distance from most of the network. A message that passes through them reaches the most people in the fewest steps, which is especially useful early on, when everyone needs to hear about the change.

One person can fit several types at once. What matters is that the final champion list **covers every cluster** in the network rather than consisting only of the most prominent people. And because every metric above is calculated from data, leaders can compare, verify and explain their choices transparently.

## When the best-connected people are not the best choice

At this point you might think: just choose the people with the highest centrality and you are done. A large field experiment led by Nicholas Christakis at Yale University, published in *The Lancet* in 2015, shows that the story is more complicated.

The research team mapped the social networks of 5,773 people in 32 villages in the Lempira region of Honduras. They wanted to know whom to "seed" a new health behavior with so that it would spread furthest. In each village, they chose 5% of the population as initial adopters in one of three ways: at random; by picking the people named most often by others, that is, those with the highest **in-degree centrality**; or by choosing some people at random, asking each of them to name a friend, and selecting those named friends. The initial adopters received one of two products, multivitamins or chlorine solution for purifying water, along with vouchers to pass on to others in the village. The number of vouchers redeemed showed how far the new behavior spread.

The multivitamin results surprised many people. In villages using the "nominated friend" approach, 74.3% of vouchers were redeemed. In villages using random selection, the figure was 66.2%. In villages that chose the most-named people, it was only 61.0%, **lower even than random selection**, even though those people were sought out more than twice as often. The authors explained that the best-connected people tend to be friends with each other. Choosing them creates an "echo chamber" in which influence bounces around within the same central group without reaching the more distant parts of the network.

With chlorine, the results were entirely different: all three approaches produced almost the same rate, around 55%. According to the authors, using chlorine required learning something new and changing how people used a familiar product, a much deeper behavior change than taking vitamins. Changes like that usually need reinforcement from several relationships at once before they spread, and may call for a completely different way of choosing initial adopters. The researchers' conclusion deserves reflection: **no single targeting method is optimal for every type of intervention**.

For business leaders, the message is not "don't trust network metrics" but that **which metric fits depends on the nature of the change**. In the same organization, with the same network map, rolling out new software and changing a long-standing work habit may call for two very different lists of change agents.

## Guiding principles for choosing change agents with data

Choosing change agents with ONA does not mean letting an algorithm decide on behalf of leaders. The most effective approach combines network data with managers' knowledge, following a few broad principles.

**Survey questions must match the substance of the change.** The person people ask about technical matters is not necessarily the one they ask about processes, and the person who influences how people use a new tool is not necessarily influential in a cultural change. Badly designed questions produce the wrong list, however sound the analysis.

**Coverage matters more than ranking.** The goal is not to pick the 20 highest scorers but to make sure every cluster in the network has at least one person with real influence there. That requires combining [community](/en/concepts/ona/cliques-and-communities/) analysis with centrality metrics.

**Data and managers' judgment complement each other.** The gap between the ONA list and the nominated list is where discussion is most needed. Managers often know things the data cannot see, such as current workloads, planned rotations or a person's attitude toward the change.

**How you invite people matters as much as whom you choose.** Champions do their best work when they volunteer and understand why they were invited, without needing to know their ranking or see their colleagues' network map.

Each of these principles involves many expert decisions, from designing questions and securing a good response rate to choosing suitable metrics and protecting personal data.

## How NetIQ helps choose change agents

The network metrics above are powerful tools, but as the Honduras experiment shows, using them as selection criteria does not suit every situation. A metric that is exactly right for one change can perform worse than random selection for another. **NetIQ** can run the whole process of choosing change agents with ONA, from the survey and analysis to the recommended list, and adds value in two main ways.

**First, NetIQ tailors the choice of metrics to the context of each change.** Instead of applying a single formula, NetIQ identifies the metrics most relevant to the nature of the change, its goals and the structure of the organization's network. A few examples of how context changes which metric matters most:

| Change context | Metric that often matters more | Why |
| --- | --- | --- |
| Rolling out a new tool or form, where employees need someone to ask "how do I do this?" | In-degree centrality | You need people colleagues already go to when they get stuck |
| A new process that needs cross-department coordination, or integration after a merger | Betweenness centrality | The change has to cross the boundaries between groups, and bridges are where it passes through |
| A sensitive change that needs buy-in from influential groups, such as reward policy or cultural values | Eigenvector centrality | You need people whom the influential listen to |
| An urgent message that must reach everyone fast, such as a cybersecurity rule effective immediately | Closeness centrality | You need people who can reach the most colleagues in the fewest steps |
| Changing a long-standing, risky or effortful habit | Spreading change agents across clusters rather than picking a few top scorers | Difficult behaviors need reinforcement from several nearby colleagues before they spread |

In practice, a change program usually has several stages and several audiences, so the best answer is often a weighted combination of metrics rather than a single one.

**Second, NetIQ has proprietary metrics.** Alongside standard network metrics, NetIQ has developed its own algorithms and formulas that combine basic metrics into unique ones. In past client projects, these metrics have proven considerably more effective than standard network metrics at identifying the people who really help change spread.

The whole process is tailored to the type of change, the size and the particular character of each organization. Learn more on the [ONA consulting](/en/netiq/ona-consulting/) page.

## Three things to check before finalizing the list

**Avoid overloading central people.** The people asked most are usually busy already, precisely because colleagues rely on them every day. Adding a champion role without lightening other work can burn them out or, worse, lead them to leave in the middle of the change program. ONA data shows in advance who is near overload, so the role can be shared among more people.

**Influential people may be skeptics.** Network metrics tell you who is influential, but not which way that influence leans. A person colleagues trust who does not yet support the change is well worth engaging early: if their concerns are heard and addressed, they may become your most persuasive advocate; if they are ignored, that same influence can pull a whole group back to the old way.

**Keep personal data confidential.** Maps with individual names should be used only by the small group making decisions, for a purpose announced in advance. Sharing them widely can damage trust and make future surveys less candid.

## Frequently asked questions

**How many change agents should we have?** There is no universal number. Rather than working from a ratio of employees, work from the number of clusters in the network and make sure each cluster has someone responsible. The case study on [applying ONA to cybersecurity](/en/netiq/case-study/ona-cybersecurity/) selected 50 Champions for more than 300 office employees.

**Do small organizations need an ONA survey?** For teams under 30 people, observation and direct conversation may be enough. From a few dozen people upward, or with multiple locations and shifts, a survey helps avoid missing influential people who are out of management's sight.

**Are AI champions different from champions for a process change?** The selection principles are the same, but the survey questions and specific roles differ. See the [AI Champions](/en/concepts/ai-champions/) page.

Read the overview article on [ONA for change management](/en/insights/ona-for-change-management/).

## References

- Banerjee, A., Chandrasekhar, A. G., Duflo, E., & Jackson, M. O. (2013). The diffusion of microfinance. *Science*, 341(6144), 1236498.
- Kim, D. A., Hwong, A. R., Stafford, D., Hughes, D. A., O'Malley, A. J., Fowler, J. H., & Christakis, N. A. (2015). Social network targeting to maximise population behaviour change: A cluster randomised controlled trial. *The Lancet*, 386(9989), 145–153.
- Valente, T. W., & Pumpuang, P. (2007). Identifying opinion leaders to promote behavior change. *Health Education & Behavior*, 34(6), 881–896.
