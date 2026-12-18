---
title: "What is a triad? From open triads to closed triangles"
description: "How to spot when three people can only coordinate through someone in the middle, and when it makes sense to open a direct line between them."
level: subgroup
order: 4
published: 2026-12-01
image: /images/en/ona-series/07-triad.webp
---

A **triad** is a group of three people in a network, considered together with the relationships between them. Triads help answer a very practical question: when three people need to coordinate, do they talk to each other directly, or does everything go through the person in the middle?

There are two common forms:

- **Open triad:** A works with B, B works with C, but A and C don't talk directly. B sits in the middle.
- **Closed triad (a triangle):** all three pairs are directly connected.

When A and C start talking directly, the open triad becomes a triangle. This is called **triadic closure**. In organizations, it often happens when two people share a colleague and gradually get to know each other and start working together directly.

When reading the data, keep in mind that a single survey only tells you whether a triangle exists. To know which tie formed first and which came later, you need to survey several times over a period.

## Who is the go-between for the other two?

In the team rolling out the ticketing system, Mai logs customer requests, Huy coordinates, and An checks whether Operations has the capacity to handle them. Mai works with Huy, Huy works with An, but Mai and An have no direct channel. When a ticket is missing information, the question goes from An through Huy before it reaches Mai, and the answer travels back the same way. Huy becomes a relay station, and every round of follow-up questions adds to the handling time.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/07-triad.webp" alt="Mai and An don't talk directly. Huy sits between them, passing on questions about tickets." width="960" height="1200" loading="lazy" decoding="async">
</figure>

The team could try splitting the work: for ticket types with clear rules, Mai and An talk directly; for cases that need priorities weighed or resources coordinated, they still go through Huy. If Mai and An really do start working together, the triad has closed for the relationship being measured. To see whether the change helps, track the number of follow-up rounds and ticket handling time before and after.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/08-triad.webp" alt="Mai hands An a ticket with clear rules directly. Huy still handles tickets that need coordinating." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## Direction changes the meaning

When a survey asks "who do you go to for advice?", each relationship has a direction, like an arrow from the person asking to the person being asked. With the same three people, the arrows can be arranged in several ways:

- **Chain:** Mai asks Huy, Huy asks An. Questions travel in a line.
- **Transitive:** add Mai asking An directly. Mai now has a direct path to An as well as a path through Huy.
- **Cycle:** if instead An asks Mai, questions travel around a closed loop through all three people.

The transitive and cyclic patterns both connect all three people, but they show very different ways of asking and answering. For directed relationships, the *triad census* sorts every triad into 16 types, including the type with no relationships at all. [See the 16 triad types](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.triads.triadic_census.html)

## When should you open a direct line?

A new direct line is worth trying when it achieves at least one of three things:

- Shorter waiting times.
- Clearer responsibility for who does what.
- A backup path when the person in the middle is away.

Opening a new channel doesn't mean redistributing decision rights. For steps that need approval, two people can share information directly while the approval still rests with whoever holds that role.

When many triads within the same group are closed, the group starts to have a tight-knit structure. Read on about [cliques and communities](/en/concepts/ona/cliques-and-communities/) to understand larger groups.
