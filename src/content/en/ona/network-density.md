---
title: "What is network density?"
description: "Network density tells you how closely the members of a group are connected, and helps you spot the gaps between departments when rolling out a new process."
level: network
order: 1
published: 2026-12-01
image: /images/en/ona-series/01-mat-do.webp
---

**Network density** tells you how many of all the possible pairs in a group are actually working together. A team of 6 people has 15 possible pairs. If a survey shows that 7 of those pairs collaborate, the density is **7/15, about 46.7%**.

The number answers a very practical management question: in this team, are information and help flowing along many paths, or only a few? High density means many people work directly with each other. Low density means few pairs collaborate directly. To know whether work has to go through a middleman, or whether someone isn't connected to anyone at all, you need to look at the structure of the network and how the work actually happens.

## How to calculate it

Count the relationships that exist, then divide by the number of relationships that could exist.

- **If you only ask "do these two people work together?"** (an undirected network), each pair is counted once. A group of n people has n(n − 1)/2 pairs. For 6 people: 6 × 5 / 2 = 15.
- **If you care about the direction of the relationship**, for example "A goes to B for help" is different from "B goes to A" (a directed network), each pair has two directions, so the denominator is n(n − 1). For 6 people: 30.

Either way, a person's relationship with themselves is not counted. [See the formula for network density](https://networkx.org/documentation/stable/reference/generated/networkx.classes.function.density.html)

Before you read the results, be clear about two things: what counts as a "tie" (for example, discussing work at least once a week), and who is included in the survey. Change either one and the number changes too.

## What can a single number hide?

Picture a company moving its customer requests from email to a ticketing system. The rollout team has 6 people: three in Customer Service and three in Operations.

- The three Customer Service people all work with each other: 3 ties.
- So do the three Operations people: 3 ties.
- Between the two departments, only Huy (Customer Service) and An (Operations) work together directly: 1 tie.

That makes 7 ties in total, and a density of 46.7%. On its own, the number suggests a team that is moderately connected. Split it by scope, and the picture looks very different:

| Scope | Existing ties | Possible ties | Density |
| --- | ---: | ---: | ---: |
| The whole rollout team | 7 | 15 | 46.7% |
| Within each department | 3 | 3 | 100% |
| Between the two departments | 1 | 9 | 11.1% |

Each department works very closely internally, but there is only one path between them. Every ticket that crosses departments depends on the Huy–An pair. When either of them is on leave or overloaded, handovers easily get stuck.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/01-mat-do.webp" alt="Three people in each department work together. Huy hands tickets to An through the only handover point between the two departments." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Using the result to improve the process

Suppose tickets passed from Customer Service to Operations are often sent back because information is missing. The team can tackle it in three steps:

1. **Review the existing handover point.** Ask Huy and An what information tickets usually lack, then agree on the criteria a ticket must meet before it goes to Operations.
2. **Add a backup pair of contacts** between the two departments, so work doesn't stop when Huy or An is away.
3. **Track work results alongside density:** handover time, the share of tickets sent back, and the density between the two departments.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/02-mat-do.webp" alt="Mai and Binh try handing over tickets to create a backup pair of contacts." width="960" height="1200" loading="lazy" decoding="async">
</figure>

The goal is to add the connections that make work flow more smoothly. Higher density only matters if it comes with faster handling or fewer errors.

## Comparing before and after

- Where possible, use the same definition of a tie, the same time window and the same group of people in both measurements.
- Record the survey response rate and any staff changes. A relationship missing from the data may simply mean that person hasn't answered the survey.
- Density tells you how many connections there are, but not who they center on. That question belongs to [network centralization](/en/concepts/ona/network-centralization/).
