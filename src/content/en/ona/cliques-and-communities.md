---
title: "Cliques and communities: what's the difference in ONA?"
description: "Telling apart a group where everyone works with everyone and a community detected from the data, to choose a pilot group and scale up a rollout."
level: subgroup
order: 5
published: 2026-12-01
image: /images/en/ona-series/09-clique.webp
---

In organizational network analysis (ONA), a **clique** is a group in which every pair of members has a direct tie. A **community** is a group detected from the pattern of connections in the data, and it can include people who don't work directly with each other. The difference helps you choose a group to pilot a new process and find the path to roll it out to other groups.

## Cliques: groups where everyone works with everyone

A **clique** is a group of people in which every pair has a direct relationship. It is a very strict definition: if just one pair isn't in touch, the group is no longer a clique.

Two related terms:

- **Maximal clique:** a clique that can't take in anyone else and still satisfy the "everyone connected to everyone" condition.
- **Maximum clique:** the largest clique in the whole network.

A person can belong to several cliques at once. [See the concepts of cliques and subgroups](https://faculty.ucr.edu/~hanneman/nettext/C11_Cliques.html)

## Communities: groups detected from the data

A **community** is found by an algorithm, based on the pattern of connections across the whole network. Many methods look for groups whose internal connections are denser than you would expect by chance. Others are based on where information flowing through the network tends to circulate for longest.

So a community doesn't require everyone to be connected to everyone. Two people in the same community may never have worked together directly, as long as they sit in the same densely connected cluster. Results can also change with different data or a different algorithm. When reporting, state which kind of relationship you analyzed and which method you used to form the groups. [See methods for community detection](https://networkx.org/documentation/stable/reference/algorithms/community.html)

| | Clique | Community |
| --- | --- | --- |
| Defined by | A fixed rule: every pair is connected | An algorithm, based on connection patterns across the network |
| Strictness | Very strict; one missing tie and it's no longer a clique | Flexible; members may not work with each other directly |
| Does the result change with the method? | No, as long as the data stays the same | Yes, it can change with the algorithm and the data |
| Usually useful for | Finding small, tight-knit groups to pilot with | Seeing the real working clusters in an organization |

## Pilot in a tight-knit group, scale through the bridges

At the company moving customer requests to a ticketing system, the three Customer Service people form a clique, because all three pairs work together. They could be a good group to pilot the new ticket classification rules. They talk often enough to spot and discuss exceptions quickly.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/09-clique.webp" alt="Huy, Mai and Linh compare tickets to test the new classification rules within Customer Service." width="960" height="1200" loading="lazy" decoding="async">
</figure>

After the pilot, the new way of working needs to reach Operations. Now Huy and An, the only pair linking the two departments, are the right people to pass on what was learned and adjust the rules with Operations so they fit the receiving team's work.

<figure class="ona-series-figure">
  <img src="/images/en/ona-series/10-clique.webp" alt="Huy gives An examples. An takes notes to adapt the classification for Operations." width="960" height="1200" loading="lazy" decoding="async">
</figure>

## The kind of change decides which structure to lean on

Which network structure helps a change leader depends on how far the change departs from the current way of working:

- For changes that **move far from familiar ways of working**, leaders with **less closed** networks, connected to many people who don't know each other, have the advantage.
- For changes that **stay close to current practice**, **highly closed** networks, where the leader's contacts also know each other, work better.

The evidence for this comes from change initiatives in healthcare, so treat it as a hypothesis to test in your own project. [See the research on change agents and networks](https://dash.harvard.edu/entities/publication/73120378-a7e4-6bd4-e053-0100007fdf3b)

## Choosing a pilot group

When choosing a pilot group, look at two factors together:

- **How closely the group works internally:** close enough to surface problems quickly.
- **How well it connects outward:** someone who can reach the groups that will adopt the change next.

After scaling up, track adoption of the new system in groups beyond the pilot to see how far the change has spread.
