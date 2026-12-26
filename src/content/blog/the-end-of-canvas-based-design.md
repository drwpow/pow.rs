---
title: The End of Canvas-based design
description: Or, how WYSIWYG was not the future Millennials were promised.
pubDate: 2026-12-25
categories: ["design"]
---

Being a Figma power user since the very beginning, and heavily-invested in design systems tooling, I’m no stranger to the art and craft of canvas-based design for web design. But despite it dominating the last two decades, I’m finally ready to admit that we may need something better.

No, it’s not AI.

## Whizzy-_what?_

But to trace my line of thought, we have to go all the way back to the beginning: <abbr title="What You See Is What You Get">WYSIWYG</abbr> (pronounced “whizzy-wig”).

<figure>
  <img src="/assets/posts/the-end-of-canvas-based-design/frontpage.gif" width="380" height="273" alt="Screenshot of Microsoft Frontpage (1997)" />
  <figcaption>Oh, Microsoft Frontpage, you sparked our imaginations, and showed us what’s possible on the web… …when we ditched you and  handcoded everything.</figcaption>
</figure>

Believe it or not, Tim Berners Lee didn’t really envision anything better than Microsoft Word when he created the internet. It was just… _hosted Microsoft Word_, basically. Like an endless sea of everyone’s documents. Sure, people got creative, and blew this expectation out of the water _very quickly_, but the underlying HTML specification, language, infrastructure, and early tools were all shackled to this primitive vision of just “a shitton of Word documents.”

<img alt="Screenshot of WordPress ca. 2020, showing the main page editing textbox" src="/assets/posts/the-end-of-canvas-based-design/wordpress.png" width="680" height="359" />

WYSIWYG editors like [Microsoft Frontpage](https://en.wikipedia.org/wiki/Microsoft_FrontPage) have always been around to support this creatively bankrupt vision of what the web should be. But the WYSIWYG editor I spent the most time with was **WordPress**. I’ve lost track of the hours I’ve wasted typing into this little text editor of pain, fighting every step of the way with alignment issues, embeds and tables breaking with any ill-timed <kbd>Backspace</kbd>, and no matter what you did, mobile always looking bad.

Statistically, this was probably _your_ main WYSIWYG experience, too, since WordPress (still) powers 38% of all websites, and is still the most popular CMS in web history.

The basic promise of WYSIWYG is to deliver a productive feedback loop when **editing documents.** And at that, it succeeds—you can mash buttons on your keyboard, and they appear here in the right order, and you can also throw in some basic headings and hyperlinks. But beyond that, trying to accomplish what the web is _actually_ capable of—that beautiful collision of animation, graphic design, and interactive interfaces—was futile.

But I think it’s important to understand _why_ WYSIWYG can’t accomplish this (hint: it’s right there in the acronym), and we’ll come back to this after a comparison with canvas-based design.

## Enter the Canvas

Realizing that we could produce better websites with better tooling, folks set out to create the web’s first proper tools (because up till now, the web relied on Photoshop and the [necromanced corpse of Macromedia](https://www.youtube.com/watch?v=5Xhs11FMI0w)). In 2010, [Sketch](<https://en.wikipedia.org/wiki/Sketch_(software)>) was released, and almost overnight transformed web development with the ability to design an entire application flow on an infinite canvas, and reuse assets between screens like you could in code. **But without any real functionality** (which is an important point we’ll come back to). However, when paired with [InVision](https://www.fastcompany.com/91069936/why-invision-failed), any Sketch design could cheaply _simulate_ functionality with click-through previews, which was good enough.

This was a _huge_ speedup in productivity that can’t be overstated. Now with modern tools, it only took about a day of work to get a feeling on a direction. Multiple directions could be explored, and presented to a wider audience, at effectively no cost. This quickly replaced the previous method: take _months_ to build almost certainly the wrong thing, present that single direction to an audience for feedback, with them knowing it’s almost halfway done and nearing budget, so the only adjustments allowed are a few bandaids slapped on as it’s being YOLO’d out the door to customers.

<figure>
  <img src="/assets/posts/the-end-of-canvas-based-design/james-acaster-bakeoff.gif" width="268" height="180" alt="GIF of James Acaster delivering his iconic line in The Great British Bakeoff: “Started makin it, had a breakdown… bon appétit.”" />
  <figcaption>The web development cycle pre-Sketch, pre-InVision.</figcaption>
</figure>

Along came [Figma](https://en.wikipedia.org/wiki/Figma) in 2016 which just mashed Sketch + InVision together, and added multiplayer collaboration, and cross-platform support (Sketch was [originally macOS-only](https://www.sketch.com/blog/part-of-your-world-why-we-re-proud-to-build-a-truly-native-mac-app/), and required designers to share files back-and-forth, which went about as well as you can imagine with filenames like `final-final-v2-v2-final (2).sketch`). But aside from many quality-of-life improvements, Figma still kept the same overarching approach of the “infinite canvas” whiteboarding approach Sketch had.

…And believe it or not, we’re back in present day already! That’s right—for the the past 16 years and counting, infinite canvas design dominated the web design landscape. Which, if you’re keeping score, is still _Gen I_ of web development tooling. We just… kinda… took our first idea and ran with it (kinda like outdated web design used to do).

“Wait—what about all the other stuff released in the 2010s?” Do you mean these, perchance? (“Do not cite the Deep Magic to me, I was there when it was written”, etc.)

| Name        | Year | Description                                                                      |
| :---------- | :--- | :------------------------------------------------------------------------------- |
| Balsamiq    | 2008 | (Canvas) Sketch but your designs are all in Comic Sans.                          |
| Squarespace | 2010 | (WYSIWYG) WordPress with worse WYSIWYG.                                          |
| Webflow     | 2013 | (WYSIWYG) WordPress with better WYSIWYG.                                         |
| Zeplin      | 2014 | (Unrelated) You’re a designer that doesn’t want to talk to your idiot chud devs. |
| Framer      | 2014 | (Canvas) Sketch but for individual interactions instead of full pages.           |
| zeroheight  | 2015 | (Unrelated) Pay money to keep your undocumented design system undocumented.      |
| Storybook   | 2016 | (Unrelated) Auto-assemble React/Vue/Svelte components into a microsite.          |
| Adobe XD    | 2016 | (Canvas) lol. lmao, even.                                                        |
| Anima       | 2017 | (Canvas) Tries to hallucinate code from a Figma file.                            |
| Penpot      | 2021 | (Canvas) Figma but free.                                                         |
| Paper       | 2025 | (Canvas) Figma with code jammed into the layers.                                 |

I won’t list out all the AI-powered design tools of the past 2 years, which are just these same tired ideas, but _✨With AI™✨_.

If you really squint at the infinite canvas idea, you’ll actually just see it’s WYSIWYG in a trenchcoat. Because revisiting the point from earlier, **it never really had functionality to begin with.** Merely the _illusion_ of functionality through some prototyping magic. But it wasn’t _really_ there, because you couldn’t see it. _You got what you saw_. You built a design with arbitrarily-placed rectangles, and text, and graphics, and—_surprise!_ you got rectangles, and text, and graphics. WYSIWYG.

But to transcend that limitation—to get that invisible functionality there—you’re going to need some things you don’t see.

## WYSIWYG? or WYSI-only-part-of-reality?

Back to the “what’s WYSIWYG missing” question: we can almost describe it as a form of [monism](https://en.wikipedia.org/wiki/Monism), or philosophy that mind and body are one thing. In fact, the two concepts are so closely-related, you could almost treat the terms as interchangeable (it’s hard to define monism without saying “what you see is what you get” in other ways). Of course, monism isn’t the only way to look at things! We also have [dualism](https://en.wikipedia.org/wiki/Mind%E2%80%93body_dualism), the belief of the body and mind (or spirit) as two separate things (or [Ha and Ka](https://www.ign.com/articles/2019/11/12/death-strandings-buzzwords-explained) for the Kojima fans). Just as dualistic Western philosophy doesn’t make sense through a monistic lens, maybe websites don’t always make sense through a WYSIWYG lens, either. Not that one is better than the other. But just in the sense that if certain frameworks stop serving us, we can always replace them with alternatives.

Whether the idea of “website” is truly dualistic or not is not important. The reality is just that WYSIWYG loses much of its multi-dimensional, interactive, animated, time-bound properties. As does translating them into canvas-based design tooling. Back in the Renaissance, we perfected projecting a 3D object onto a 2D canvas through the trickery of [forced perspective](<https://en.wikipedia.org/wiki/Perspective_(graphical)#Renaissance>). But that didn’t replace the art of sculpture, nor did it ever pretend it was always the source of truth all along.

<figure><img alt="Illustration of Vermeer’s “perspective machine,” a frame with a grid of strings that the artist can look through at a person sitting. This helps them translate the grid into a grid on the paper for more accurate projection." src="/assets/posts/the-end-of-canvas-based-design/vermeer-perspective.jpg" width="1000" height="895" /><figcaption>Canvas-based design in some sense is like capturing someone’s likeness in a 2D portrait. While it’s great for capturing a snapshot in time, we’d be foolish to pretend the canvas can move, breathe, and interact like the original person could.</figcaption></figure>

Now, when we remember _why_ we started with canvas based design, the “lossiness” of it all _was the point_. We were _intentionally_ throwing away the deeper layers in order to “sketch” faster (hence Sketch’s name). But after 16 years, the original context and history was lost, and we’ve started to pretend the canvas was the [platonic original](https://en.wikipedia.org/wiki/Allegory_of_the_cave), when it’s only ever been a shadow.

<figure><img alt="Plato’s cave, but where the objects are labeled “HTML + CSS + JS,” and the viewers looking at the shadows cast are saying “WYSIWYG”" src="/assets/posts/the-end-of-canvas-based-design/platos-cave.jpg" /></figure>

“So, then, are HTML + CSS + JS the ideal forms to work in?” Of course not. We wouldn’t have had the last 16 years of canvas-based design if those always worked from day 1. Most folks don’t even remember the “[design in the browser](https://vanseodesign.com/web-design/design-in-the-browser/)” movement from the early 2010s. Because it was stupid. Everyone hated it. But that aside, we seem to be caught in this awkward cycle between 2 hard truths, with most tools for the past 16 years finding themselves on a spectrum between:

1. HTML + CSS + JS are the true forms of the web, but are so complex they must be dealt with directly (i.e. coded)
2. Flattening websites into a 2D design canvas makes them easier to reason about and ideate on, however, it’s a one-way transformation that can’t be reversed back into a functioning product (even [Figma Sites](https://help.figma.com/hc/en-us/articles/45691199003799-Figma-Sites-beta-coming-to-a-close) was a failed attempt)

So what’s the solution, then? Just keep ping-ponging back-and-forth along this 1D continuum? Let’s explore 3 possible alternatives.

<figure><img alt="Screenshot of Firefox’s 3D view" src="/assets/posts/the-end-of-canvas-based-design/firefox-3d.jpg" /><figcaption>“Of course! It’s all so simple—we just need to make websites 3D!” “…wait, what? Firefox already did that in 2012?”</figcaption></figure>

## i. HTML + CSS + JS get a new frontend

This is one of the lanes of research that _some_ (not all) newer AI-powered platforms are trying to solve: banishing the languages of the web to the shadows, and giving you a new interface to never have to see them or know they exist ever again. Now, mind you, there have been a flood of slop generators over 2025–2026 that don’t contribute any new ideas to the mix, rather, are just the same old tired ideas with an MCP server duct taped on. But amidst the slop are a few new ideas which are a bit more nuanced, and thoughtful, about their approach, albeit harder to notice.

[wonder.design](https://wonder.design) is one such attempt—they treat a code repository as the honest-to-god source of truth, rather than a proprietary design format. And though they aren’t the first ones to _try_ and do this, they’re the first ones that convince us it’s achievable. Further, they’ve done a good job of “tricking” users into believing it’s the same canvas tool they’ve been using, which is a stroke of genius. But under the hood, it is so philosophically different from Figma, it’s dishonest to put it in the same bucket as what preceded it.

<figure><img alt="Homepage of wonder.design, Dec 2026" src="/assets/posts/the-end-of-canvas-based-design/wonderdesign.jpg" /></figure>

I’m not affiliated with wonder.design, and I’m not placing all my bets on this specific iteration succeeding, but I think _this philosophy_—code is the source of truth, and the tool simply translates it and transforms it—could potentially be what the 2nd gen version of web tooling looks like.

## ii. Flash 2.0, except Steve Jobs can’t stop us this time

OK, granted, this is coming fresh off of watching hbomberguy’s [love letter to Flash](https://www.youtube.com/watch?v=5Xhs11FMI0w), and having Tom MacWright’s 2020 post “[A clean start for the web](https://macwright.com/2020/08/22/clean-starts-for-the-web.html)” constantly front-of-mind. But put on your tinfoil hat with me:

1. Flash wasn’t actually killed to make the web better, it was [killed to settle a personal vendetta](https://www.youtube.com/watch?v=5Xhs11FMI0w&t=11619s). The security issues could have been solved, since the [Ruffle OSS project solved them](https://ruffle.rs/), and the accessibility issues could have been solved, too, because screen readers can work on video games and native applications. [2AdvancedStudios](https://www.webdesignmuseum.org/exhibitions/2advanced-studios) would still be around, and we’d be back in the good timeline.
2. HTML + CSS were [DSLs](https://en.wikipedia.org/wiki/General-purpose_programming_language#GPL_vs._DSL) invented for document editing, not rich interactive experiences. As such, any tools that have to downconvert to HTML + CSS become too complex to maintain for long (in the earlier section, I praised wonder.design for trying, but they have another 10 years to go before they’re out of the woods).
3. Browsers have become too complex for the average team to reproduce, having to support 30+ years of historic behavior, and becoming more complex every year, that only monopolies and deep pocketed interests are able to make them (with lesser-funded efforts like [Brave](<https://en.wikipedia.org/wiki/Brave_(web_browser)#Reception>) and [Opera](<https://en.wikipedia.org/wiki/Opera_(company)#Controversies>) betraying user trust for dubious monetization practices).
4. Lastly, the supposed “savior” of HTML + CSS was supposed to be a universal list of interactive elements that are known to users and screen readers—a sort of standardized SDK for web UI. But HTML5 decided to punt on universal controls like searchable comboboxes, usable calendars, native drag-and-drop, and just said “everybody needs to build their own wheels from scratch with custom elements.” All attempts like [Open UI](https://open-ui.org/) tried to create that universal list, eventually stall snd stagnate. No one’s coming to save us, there will never be a final, universal list of HTML components that handle core interactions. Historically, all governing bodies have thrown up their hands and said “y’all can’t make up your mind, so everything is custom now and forever.”

So given all that, what if we took another stab at making Flash Professional? (no, seriously—[watch a 4-hour video](https://www.youtube.com/watch?v=5Xhs11FMI0w) and you’ll know I’m not joking). In this world, we admit that the universal UI problem is unsolvable, and instead, we return to our roots, return to the most creative era in web design history, and we recover what was lost.

Rather than simply rewinding the clock, we’d actually **finish exploring the unexplored path** by making `.swf2` (or whatever the format is called) **an open web standard.** Both free and paid tools could compete over users, and prioritize different workflows. If Adobe buys and kills one, two more can appear in its place since it’s an open standard. Since Flash Professional _actually existed_, the tools are much less theoretical, and much more achievable than the HTML + CSS + JS visual editors that never worked in the 90s, and seem further away with each passing decade. And unlike canvas-based design, the format is 100% self-contained and complete, not merely an abstraction. It’s both refreshingly nostalgic _and_ forward-looking the more you think about it.

What could this new version of Flash 2.0 look like? I don’t know, but I have a feeling the smart folks making [ruffle.rs](https://ruffle.rs/)—a Rust emulator that runs `.swf` files on modern browsers and with no security issues—would. _Buying hbomberguy’s conspiracy theory yet?_

<figure><img src="/assets/posts/the-end-of-canvas-based-design/ruffle-bitey.png" width="2624" height="1772" alt="Bitey of Brackenwood, recreated in ruffle.rs" /><figcaption>What’s that? You don’t want more <a href="https://ruffle.rs/demo/?file=swfs/bitey1.swf" target="_blank">Bitey of Brackenwood</a> on the web? Please leave.</figcaption></figure>

### Side-tangent: what about accessibility?

Before my deep dive into accessibility work, I, too, naïvely thought that HTML just made a more accessible web. I was a fool. I now believe web accessibility matured _in spite_ of HTML, not because of it.

Every combination of a screen reader (e.g. JAWS, VoiceOver, NVDA) + different browser may announce the same snippet of HTML differently (yes, VoiceOver on Chrome behaves differently than VoiceOver on Safari), and we had to work through vendor bugs reminiscent of the cursed days of IE6 testing. And after hours and hours of painful debugging, in some instances we’d throw in the towel and simply micromanage a `<div aria-live="polite">` container’s text. It was depressing how well that worked. Just telling a screen reader what to say at all times, skips over the screen reader-specific bugs, handles nonstandard interactions beautifully, and can even yield a better user experience when it provides information the screen reader wouldn’t have otherwise. Oh, and when you do this, it doesn’t even matter what your HTML is doing. You just sidestepped the entire thing.

For documents with bog standard markup, this is more work, sure. But for everything else, this was way easier than guessing what 3 independent pieces of software are going to do when they encounter markup that’s neither in their tests nor [WPT’s](https://github.com/web-platform-tests/wpt). _Almost like the ARIA spec was designed to work on static HTML, and falls apart for dynamic, interactive experiences in the same way HTML does! Weird!_

<figure><img src="/assets/posts/the-end-of-canvas-based-design/screen-reader.webp" alt="Screenshot of “Hyper-Reality” by Keiichi Matsuda (2016), a dystopian short film where a grocery shopping experience is overrun with floating advertising every direction you look" /><figcaption>What screen readers see when they scan a lot of HTML, probably (<a href="https://www.youtube.com/watch?v=YJg02ivYzSs" target="_blank">HYPER-REALITY</a> by Keiichi Matsuda)</figcaption></figure>

So all that to say: from this accessibility expert’s opinion, I believe with Flash 2.0 it would be every bit as accessible and inclusive as our current course of HTML + CSS.

## iii. no, really, Universal UI is real, everyone before me is just stupid

Just for the folks that think “Flash 2.0 is the real conspiracy theory,” this one’s for you. But it’s less of a proposal for what replaces canvas-based design, and more of a challenge to someone who can figure out what myself, and everyone before me couldn’t: why can’t you make universal UI work?

Consider Brad Frost (Atomic Design)’s 2-month journey:

- [Jan 2024](https://bradfrost.com/blog/post/a-global-design-system/): “Let’s fix all the problems on the web! Who’s with me?”
- [Mar 2024](https://bradfrost.com/blog/post/whats-next-for-a-global-design-system/): “…wait I now realize why this hasn’t been done before”
- Apr 2024 (and beyond): _radio silence_

I _am_ picking on Brad a little bit, because I don’t really know how you have been doing this for this long, and not have been thinking about this the entire time. But to his credit, learning in public is shareable, and nobody learned a thing from the dozens of blog posts I never wrote.

But I digress. Let’s assume you succeeded where neither Brad nor the [Open UI W3C Community Group](https://open-ui.org/) have yet, and really did make the one design system To Rule Them All. Here are the immediate problems you’d have to solve:

1. **Delivery.** React is still not a web standard, and has [a long line of detractors](https://infrequently.org/2024/11/if-not-react-then-what/). How can it be ported to all historic and new web projects? (Assuming this isn’t updating the HTML spec—your design system would have to be as successful and ubiquitous as jQuery was at its height, to influence the existing standards the way jQuery did).
2. **Design tooling.** If everyone is building using the same design system, what does that next version of tooling look like? Does it fit into Figma’s existing mental models, or is something new required? (and we can’t know this without understanding _why_ this universal design system works)
3. **Translation with native apps.** This is not merely an academic exercise; a universal web design system has to understand how to translate to and from native elements. There are some concepts that are platform-specific. Links open in a **browser**, there is not a native equivalent. File operations happen in **native,** where the web has no such concept. Sure there’s overlap, but enough difference that presents a problem. Navigating this is important, with native apps still having explicit and implicit embedded webviews and whatnot.

<figure><img src="/assets/posts/the-end-of-canvas-based-design/fairies.jpg" width="1446" height="1092" alt="Mr. Crocker from The Fairly OddParents, screaming" /><figcaption>“Universal UI is real!” you scream. No one believes you.</figcaption></figure>

A strong opinion I have, that is probably not spelled out in many places, is **one of the biggest barriers to a universal design system is the syntax.** Or the “packaging,” if you’d rather. From Twitter Bootstrap, to alternative JS frameworks, to Tailwind, we’ve been trying to recreate the lower-level elements of a design system for quite some time. And for each tool that gains some modicum of popularity, there are just as many, if not more, detractors that pray for its downfall based on “smell” alone. And again, that’s just for _part_ of a design system.

A universal design system has to solve the hard problems while taking a “strawberry–kiwi approach.” When kiwifruits were introduced to Americans in the 1990s. Americans didn’t want something completely new, and rejected kiwi flavor on its own. But when Snapple [paired it with a familiar flavor, strawberry](https://www.newyorker.com/magazine/2009/11/23/the-taste-makers), sales went through the roof. So a winning strategy here must be packaged and timed _perfectly_, or it’s doomed to fail. All of these challenges compound to make it an unsolved problem in web design.

Solve it, and you could dethrone canvas-based design. But you _gotta solve it._

## How will the canvas die?

<figure><img src="/assets/posts/the-end-of-canvas-based-design/$fig.png" width="1698" height="658" alt="$FIG dropping 83% since launch" /><figcaption>Was the decline due to waning confidence in canvas-based design? Or a <a href="https://finance.yahoo.com/markets/stocks/articles/robbed-us-figma-now-setting-210000423.html" target="_blank">hidden clause that killed the 6-month lockup period for insiders</a>? Who can say.</figcaption></figure>

It’s impossible to say when, or how, canvas-based design will end. Some say through the loss of shareholder value. Others say through the proliferation of snarky blog posts like this one decrying its death. In 2026, the canvas is still king. Until the prisoners realize [they can leave the cave](https://en.wikipedia.org/wiki/Allegory_of_the_cave#Departure_from_the_cave), that is.
