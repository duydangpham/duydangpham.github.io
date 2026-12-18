---
title: "What is network centralization?"
description: "Two teams can have the same number of connections but depend on a single contact to very different degrees. How to calculate and read centralization."
level: network
order: 2
published: 2026-12-01
image: /images/en/ona-series/03-tap-trung.webp
---

**Network centralization** tells you whether the connections in a group are spread fairly evenly, or concentrated around a few people. High centralization means a big gap in centrality between the top person and everyone else. If the network measures handovers, that is a sign to check whether the team depends on a single contact. Low centralization means connections are spread more evenly across members.

This metric complements [network density](/en/concepts/ona/network-density/). Density tells you how many connections a team has. Centralization tells you who those connections center on. Technically, centralization sums up the gap in [centrality](/en/concepts/ona/centrality/) between the highest-scoring person and everyone else.

## Same density, different structure

Go back to the 6-person team moving customer requests to a ticketing system, with 7 working relationships. Compare two arrangements:

- **Arrangement A – Two small groups with one bridge.** The three Customer Service people work with each other, the three Operations people work with each other, and the Huy–An pair links the two departments.
- **Arrangement B – One central contact.** One person works directly with all five others. Beyond that, there are only two more relationships among three of them.

<div class="ona-series-figure-pair">
<figure class="ona-series-figure">
  <img src="/images/en/ona-series/03-tap-trung.webp" alt="In arrangement A, two groups of three work together internally and connect through the Huy and An pair." width="960" height="1200" loading="lazy" decoding="async">
</figure>
<figure class="ona-series-figure">
  <img src="/images/en/ona-series/04-tap-trung.webp" alt="In arrangement B, requests pile up on Huy. Both arrangements still have the same seven working relationships." width="960" height="1200" loading="lazy" decoding="async">
</figure>
</div>

Both arrangements have 7 ties and a density of 46.7%. But in arrangement B, when the central contact is busy or away, almost the whole team is affected.

| Arrangement | Direct connections of the six people (highest to lowest) | Degree centralization |
| --- | --- | ---: |
| A – Two small groups with one bridge | 3, 3, 2, 2, 2, 2 | 20% |
| B – One central contact | 5, 3, 2, 2, 1, 1 | 80% |

## How to calculate degree centralization

The most common form is *degree centralization*, based on each person's number of direct connections, known as their **degree**.

1. Find the person with the most connections.
2. For each person, subtract their degree from the highest degree, then add up all the differences.
3. Divide this total by the largest possible total for a group of the same size. The maximum occurs in a **star** structure: one person connected to everyone, and no one else connected to each other. For a group of 6, the maximum total is 20.

Applied to the two arrangements:

- **Arrangement A:** the highest degree is 3. Total difference: 0 + 0 + 1 + 1 + 1 + 1 = 4. Divided by 20 gives **20%**.
- **Arrangement B:** the highest degree is 5. Total difference: 0 + 2 + 3 + 3 + 4 + 4 = 16. Divided by 20 gives **80%**.

Centralization can also be calculated from other metrics, such as how often others come to a person (*in-degree*), how often a person reaches out (*out-degree*) or their bridging role (*betweenness*). Each has its own normalization, depending on whether relationships are directed. [See how centralization is normalized](https://r.igraph.org/reference/centr_degree.html)

## When to keep one contact, and when to spread the load

High centralization is not always bad. In the first week on a new system, a single go-to person helps the whole team handle errors the same way, instead of everyone improvising. Once the process settles down, that same person easily becomes a bottleneck, because questions queue up waiting for one person to answer.

At that point, managers can route common questions to a support person within each team, and keep the main contact for the exceptions. To check whether the change is working, track how many requests land on the main contact and how long people wait for an answer, before and after.

## Low centralization isn't automatically safe

Arrangement A has a centralization of just 20%, yet all collaboration between the two departments still goes through the Huy–An pair. If those two lose touch, the departments are completely cut off from each other. A whole-network centralization score doesn't show this risk. That's why you should also look at [betweenness](/en/concepts/ona/centrality/) to find the people acting as bridges, and check the critical handover paths directly.
