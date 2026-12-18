---
title: "What is centrality? Four ways to read a person's position"
description: "Degree, betweenness, closeness and eigenvector centrality explained, so you can pick the right people to support a change program."
level: node
order: 6
published: 2026-12-01
image: /images/en/ona-series/11-centrality.webp
---

**Centrality** is a family of metrics that tell you where a person stands in an organization's network of relationships. Each metric answers a different question, so no single one is "the most important" in every situation. Before choosing a metric, be clear about who you are looking for:

- the person many colleagues come to directly,
- the person who links groups together,
- or the person who can reach many others through only a few intermediaries.

## Four common metrics

<div class="ona-centrality-table" role="region" aria-label="Comparison of four centrality metrics" tabindex="0">

| Metric | What it measures | The question when rolling out a new system |
| --- | --- | --- |
| **Degree** | The number of people directly connected to this person. For directed relationships, split into *in-degree* (how many people come to them) and *out-degree* (how many people they go to). | Who do the most colleagues come to for help? |
| **Betweenness** | How often this person lies on the shortest paths connecting other pairs of people. A high score suggests a bridging role in the network being measured. | Who connects the place where problems are logged with the place where they get solved? |
| **Closeness** | The distance from this person to everyone else (or from everyone else to them), counted in intermediary steps. | Given the current relationships, who can reach the most people in the fewest steps? |
| **Eigenvector** | High when this person is connected to others who also score highly. It values ties to well-placed people more than the sheer number of ties. For directed relationships, check which direction is used. | Who is tied into the core group of closely connected key people? |

</div>

## Same number of connections, different roles

Back to the company moving customer requests to a ticketing system. Huy (Customer Service) and An (Operations) are the only pair linking the two departments. Huy has three direct connections: two colleagues in his department, and An.

Now suppose Operations adds a backup staff member, who only works with Binh, another Operations team member. Binh now also has three direct connections: two colleagues in his department and the new hire. By degree, Huy and Binh are equal.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/11-centrality.webp" alt="Huy and Binh talk with colleagues. Each has three direct connections in this example." width="960" height="1200" loading="lazy" decoding="async">
</figure>

Yet when someone in Customer Service needs to pass work to Operations, the shortest path still runs through Huy. So Huy has higher betweenness than Binh. Looking only at the number of connections, a manager would miss Huy's bridging role.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/12-centrality.webp" alt="Huy passes tickets between the two departments, while Binh supports colleagues within Operations." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## With closeness, state the direction

When you use closeness, state whether you are measuring the distance from a person to everyone else, or from everyone else to that person. For directed relationships, the two can give different results, and analysis tools don't always use the same default. If the network is split into parts that can't reach each other, also state how pairs with no path between them are handled. [See the centrality metrics](https://faculty.ucr.edu/~hanneman/nettext/C10_Centrality.html) · [See the conventions for calculating closeness](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.centrality.closeness_centrality.html)

## Choosing change leaders starts with the work question

- **Need someone in each team to show people the new steps?** Look at *in-degree* in the advice network to find who colleagues come to most. Then confirm they can teach, have the time and are willing to take on the role.
- **Need someone to coordinate between departments?** Look at *betweenness* in the collaboration network, then ask them what kinds of work they currently hand over between teams.

One person may suit both roles. If you give both to the same person, check their current workload; the organization can also split the two roles between two people to spread the load.

Read about [network centralization](/en/concepts/ona/network-centralization/) to see how central positions are distributed across the whole network.
