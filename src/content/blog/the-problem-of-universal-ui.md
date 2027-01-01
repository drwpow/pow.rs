---
title: The Problem of Universal UI (WIP)
---

## iii. solve the design system loop

In some ways, a lot of current definitions for “design systems” are stacked high on top of the jenga tower of canvas-based design, and design-to-code systems. A related question is “what if we just had a universal design system or design kit everyone started with?” A.K.A. “Universal UI.” While that’s a good question, it’s also been around about as long as the canvas has (a little over 10 years), and has had over a decade of dead ends and problems that make it less and less likely this will be the breakthrough.

Just as one example, consider Brad Frost (Atomic Design)’s recent 2-month inquiry into Universal UI:

- [Jan 2024](https://bradfrost.com/blog/post/a-global-design-system/): “Let’s fix all the problems on the web! Who’s with me?”
- [Mar 2024](https://bradfrost.com/blog/post/whats-next-for-a-global-design-system/): “…wait I now realize why this hasn’t been done before”
- Apr 2024 (and beyond): _radio silence_

Assume you succeeded where neither Brad nor the [Open UI W3C Community Group](https://open-ui.org/) have yet, and really did make the one design system To Rule Them All. Here are the immediate problems you’d have to solve:

1. **Delivery.** React is still not a web standard, and has [a long line of detractors](https://infrequently.org/2024/11/if-not-react-then-what/). How can it be ported to all historic and new web projects? (Assuming this isn’t updating the HTML spec—your design system would have to be as successful and ubiquitous as jQuery was at its height, to influence the existing standards the way jQuery did).
2. **Design tooling.** If everyone is building using the same design system, what does that next version of tooling look like? Does it fit into Figma’s existing mental models, or is something new required? (and we can’t know this without understanding _why_ this universal design system works)
3. **Translation with native apps.** This is not merely an academic exercise; a universal web design system has to understand how to translate to and from native elements. There are some concepts that are platform-specific. Links open in a **browser**, there is not a native equivalent. File operations happen in **native,** where the web has no such concept. Sure there’s overlap, but enough difference that presents a problem. Navigating this is important, with native apps still having explicit and implicit embedded webviews and whatnot.

<figure><img src="/assets/posts/the-end-of-canvas-based-design/fairies.jpg" width="1446" height="1092" alt="Mr. Crocker from The Fairly OddParents, screaming" /><figcaption>“Universal UI is real!” you scream. No one believes you.</figcaption></figure>

A strong opinion I have, that is probably not spelled out in many places, is **one of the biggest barriers to a universal design system is the syntax.** Or the “packaging,” if you’d rather. From Twitter Bootstrap, to alternative JS frameworks, to Tailwind, we’ve been trying to recreate the lower-level elements of a design system for quite some time. And for each tool that gains some modicum of popularity, there are just as many, if not more, detractors that pray for its downfall based on “smell” alone. And again, that’s just for _part_ of a design system.

A universal design system has to solve the hard problems while taking a “strawberry–kiwi approach.” When kiwifruits were introduced to Americans in the 1990s. Americans didn’t want something completely new, and rejected kiwi flavor on its own. But when Snapple [paired it with a familiar flavor, strawberry](https://www.newyorker.com/magazine/2009/11/23/the-taste-makers), sales went through the roof. So a winning strategy here must be packaged and timed _perfectly_, or it’s doomed to fail. All of these challenges compound to make it an unsolved problem in web design.

Solve it, and you could dethrone canvas-based design. But you _gotta solve it._
