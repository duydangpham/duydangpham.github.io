---
title: "What is a dyad? Reading reciprocity in two-person relationships"
description: "Telling one-way and two-way relationships apart, to understand the handover points when rolling out a digital process."
level: subgroup
order: 3
published: 2026-12-01
image: /images/en/ona-series/05-dyad.webp
---

A **dyad** is a pair of people in a network, considered together with the relationship between them. It is the smallest unit in organizational network analysis (ONA), and often the starting point when you want to understand why a handover runs smoothly or gets stuck.

When the survey question has a direction, such as "who have you asked?", each pair falls into one of three cases:

- **No relationship recorded:** neither person names the other.
- **One-way relationship:** A goes to B, but B doesn't go to A.
- **Two-way relationship:** both go to each other.

The third case is called **reciprocity**. Reciprocity is always tied to the survey question being asked: two people can be reciprocal when exchanging expertise, yet one-way when it comes to approvals. [See the concepts of dyads and two-way relationships](https://faculty.ucr.edu/~hanneman/nettext/C8_Embedding.html)

## A one-way relationship isn't necessarily a problem

At the company moving customer requests from email to a ticketing system, Huy (Customer Service) often asks An (Operations) about the criteria for classifying tickets. Given the survey question "In the past two weeks, who have you asked about how to classify tickets?", Huy names An, creating a tie from Huy to An. An doesn't name Huy, because An already has the guidelines and doesn't need to ask. The one-way relationship here accurately reflects how the work runs.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/05-dyad.webp" alt="Huy asks An how to classify a ticket. An points Huy to the relevant section of the guidelines." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Change the question to "Who do you ask to confirm the context of a customer request?" and the result may flip: now An goes to Huy, because Huy works directly with the customer. The two questions measure two different kinds of relationship, so they need to be analyzed separately. Side by side, they show what each side needs from the other at the same handover point.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/06-dyad.webp" alt="An hands Huy a ticket and asks about the customer's context. Huy checks his notes to answer." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## When a one-way relationship signals a bottleneck

A one-way relationship becomes a problem when both sides need information from each other, but only one side has a way to ask. For example, An needs to confirm the context of a request but isn't sure who to ask, so the ticket sits waiting.

The team can handle this in three steps:

1. **Interview both sides** to establish who holds the information and who has the right to edit the ticket.
2. **Set a clear recipient and response time** at the handover point. For example: questions about customer context go to whoever logged the ticket, and that person replies within a fixed time.
3. **Measure again after a while:** has the waiting time dropped, and has the relationship become two-way?

## Reporting reciprocity for the whole team

When you report reciprocity for a whole network, say clearly what you are dividing by, because the two common methods give different results. For example, a team has 3 arrows: A → B, B → A and A → C.

- **By arrows:** 2 of the 3 arrows have a matching arrow in the opposite direction, so the rate is **2/3**.
- **By pairs:** 2 pairs have a relationship (A–B and A–C), and 1 of them is two-way, so the rate is **1/2**.

[See how reciprocity is calculated](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.reciprocity.reciprocity.html)

## One-way, or missing data?

If B hasn't answered the survey, the fact that B didn't name A doesn't mean B never goes to A. Before you conclude a relationship is one-way, check that both people have answered.

Add a third person, and the question shifts from "are these two people connected?" to "what shape do these three people's connections take?". Read on about [triads](/en/concepts/ona/triads-and-closure/).
