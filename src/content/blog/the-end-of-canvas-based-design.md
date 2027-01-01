---
title: The End of Canvas-based design
description: Or, how WYSIWYG was not the future Millennials were promised.
pubDate: 2026-12-25
updated: 2027-01-01
img: /assets/posts/canvas-based-design/platos-cave.jpg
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

## Gen I: The Canvas

Realizing that we could produce better websites with better tooling, folks set out to create the web’s first proper tools (because up till now, the web relied on Photoshop and the [necromanced corpse of Macromedia](https://www.youtube.com/watch?v=5Xhs11FMI0w)). In 2010, [Sketch](<https://en.wikipedia.org/wiki/Sketch_(software)>) was released, and almost overnight transformed web development with the ability to design an entire application flow on an infinite canvas, and reuse assets between screens like you could in code. **But without any real functionality** (which is an important point we’ll come back to). However, when paired with [InVision](https://www.fastcompany.com/91069936/why-invision-failed), any Sketch design could cheaply _simulate_ functionality with click-through previews, which was good enough.

This was a _huge_ speedup in productivity that can’t be overstated. Now with modern tools, it only took about a day of work to get a feeling on a direction. Multiple directions could be explored, and presented to a wider audience, at effectively no cost. This quickly replaced the previous method: take _months_ to build almost certainly the wrong thing, present that single direction to an audience for feedback, with them knowing it’s almost halfway done and nearing budget, so the only adjustments allowed are a few bandaids slapped on as it’s being YOLO’d out the door to customers.

<figure>
  <img src="/assets/posts/the-end-of-canvas-based-design/james-acaster-bakeoff.gif" width="268" height="180" alt="GIF of James Acaster delivering his iconic line in The Great British Bakeoff: “Started makin it, had a breakdown… bon appétit.”" />
  <figcaption>The web development cycle pre-Sketch, pre-InVision.</figcaption>
</figure>

Along came [Figma](https://en.wikipedia.org/wiki/Figma) in 2016 which just mashed Sketch + InVision together, and added multiplayer collaboration, and cross-platform support (Sketch was [originally macOS-only](https://www.sketch.com/blog/part-of-your-world-why-we-re-proud-to-build-a-truly-native-mac-app/), and required designers to share files back-and-forth, which went about as well as you can imagine with filenames like `final-final-v2-v2-final (2).sketch`). But aside from many quality-of-life improvements, Figma still kept the same overarching approach of the “infinite canvas” whiteboarding approach Sketch had.

This shift felt like a speedup, but it really just shortened the feedback loop for **pixel designs** which used to sit at the end of the process, and could now be at the beginning. But it’s important to not mistake optimizing a feedback loop for progress. The reality was the overall production method hadn’t changed, we could just get meaningful alignment on direction, and visualize the finished product at the beginning so the goal became clearer.

…And believe it or not, we’re back in present day already! That’s right—for the the past 16 years and counting, infinite canvas design dominated the web design landscape. Which, if you’re keeping score, is still _Gen I_ of web development tooling. We just… kinda… took our first idea and ran with it (kinda like outdated web design used to do).

## Gen II: AI?

From a historic perspective, we only made the following discoveries:

1. WYSIWYG: shortens the feedback loop for document editing
2. Canvas: shortens the feedback loop for seeing the final static product, though we can _simulate_ some shallow functionality

Which leaves all of the following feedback loops un-shortened, and in their original, painfully-expensive forms:

| Loop                                                                        | Description                                                                                                                                                                                                                                                                                                                          |
| :-------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Greenfield**                                                              | How can we build something new from scratch, that doesn’t exist currently?                                                                                                                                                                                                                                                           |
| **Design-to-code**<br />(sub-loop of Greenfield)                            | How can we generate code automatically from these designs? <br />_⚠️ dependent on canvas-based design—if that goes away, so does this_                                                                                                                                                                                               |
| **Frameworks** /<br />**Rethink HTML+CSS+JS**<br />(sub-loop of Greenfield) | How can we make the underlying architecture that hasn’t fundamentally changed from the 1980s easier to work with (or replace it entirely)? This is already underway with frontend frameworks like React, or metaframeworks like Astro. But this research is still in its infancy, with no framework adopted into a web standard yet. |
| **Versioning**                                                              | Starting from a working app, how can we improve some part of it, whether fixing bugs or adding functionality without breaking what’s there?                                                                                                                                                                                          |
| **Design systems**                                                          | How can we take a production app with self-contradictions and multiple ways for users to accomplish the same goals, and make things consistent, as simple as possible, and reduce complexity for both users and design/eng teams?                                                                                                    |
| **Holy grail** (“the whole shebang”)                                        | How can we reinvision the entire process from the ground-up, so all parts are faster?                                                                                                                                                                                                                                                |

My problem with a lot of AI approaches like Claude Design, is they market it as a Holy Grail loop, but this hasn’t happened once (if it did, we would never hear the end of it, instead all we hear about [are failure after failure](https://techcrunch.com/2026/12/31/the-ai-graveyard-a-running-list-of-projects-and-startups-that-didnt-make-it/)). All of us want solutions, and if AI tools can provide it, great! But today, in 2026, strip away all the fearmongering and empty hype, vague platitudes about the future and “[how r****ded we are](https://www.nytimes.com/2026/12/29/science/alexandr-wang-meta-leaked-audio.html),” and all that’s left are [vibe coded apps on fire](https://www.wired.com/story/thousands-of-vibe-coded-apps-expose-corporate-and-personal-data-on-the-open-web/).

So is Gen II of tooling AI? Maybe, maybe not, but it either has to _solve_ the Holy Grail loop, or take a step back and solve _a single feedback loop_.

## So what is Gen II then?

So in order to predict what comes next after the canvas, we have to decide whether or not the canvas is an evolutionary dead end. Was this just an experiment? Or a foundation for the future? Let me make an argument for it being a dead end, if you’ll allow some silly philosophizing.

### The canvas is a dead end

Remember that WYSIWYG speeds up the feedback loop for document editing, and the canvas speeds up the feedback loop for design previewing, but neither ended up fundamentally changing the entire software delivery process. The reason _why_ the canvas sped one feedback loop up was actually a hidden tradeoff in disguise: it’s faster when you throw the HTML+CSS+JS away… but you threw the HTML+CSS+JS away (and you needed that bit). Skipping over steps in the beginning lead to faster “sketching” (hence Sketch’s name), but rearranging the steps doesn’t actually make the end goal closer—HTML+CSS+JS still have to fit in somewhere. It’s been 16 years, though, and as much as we’ve tried to make canvas the platonic original, it’s only ever been a [shadow](https://en.wikipedia.org/wiki/Allegory_of_the_cave), which has led to the following issues:

1. Engineers have to **educate** designers on what which rectangles are cheap vs which are exorbitantly expensive to build (and spend more building the expensive rectangles when designers refuse to adjust the designs)
2. Designers produce **inconsistent UI** due to limitations in their canvas software (100 grays, multiple versions of the same component, etc.)
3. When changes are made in the code, designers burn more time **keeping the canvas in sync** when these 2 things are not only allowed to drift, by their nature are competing sources of truth

All of these happen because the canvas never was _the real thing,_ it was only ever a simulation. But how can we start manipulating the real thing again?

<figure><img alt="Plato’s cave, but where the objects are labeled “HTML + CSS + JS,” and the viewers looking at the shadows cast are saying “canvas”" src="/assets/posts/the-end-of-canvas-based-design/platos-cave.jpg" /></figure>

That, I think, is why Gen II needs to take _one step back, two steps forward_ to solve some of these deep-rooted problems.

## i. keep HTML+CSS+JS, but erase the learning curve

This is one of the lanes of research that _some_ (not all) newer AI-powered platforms are trying to solve: keeping the internet’s 1980s architecture, but allowing anyone to “edit” them visually without having to learn syntax or programming at all for that matter. Now, mind you, there have been a flood of slop generators over 2025–2026 that don’t contribute any new ideas to the mix, rather, are just the same old tired ideas with an MCP server duct taped on. But amidst the slop are a few new ideas which are a bit more nuanced, and thoughtful, about their approach, albeit harder to notice.

[wonder.design](https://wonder.design) is one such attempt—they treat a code repository as the honest-to-god source of truth, rather than a proprietary design format. And though they aren’t the first ones to _try_ and do this, they’re the first ones that convince us it’s achievable. Further, they’ve done a good job of “tricking” users into believing it’s the same canvas tool they’ve been using, which is a stroke of genius. But under the hood, it is so philosophically different from Figma, it’s dishonest to put it in the same bucket as what preceded it.

<figure><img alt="Homepage of wonder.design, Dec 2026" src="/assets/posts/the-end-of-canvas-based-design/wonderdesign.jpg" /></figure>

I’m not affiliated with wonder.design, and I’m not placing all my bets on this specific iteration succeeding, but I think _this philosophy_—code is the source of truth, and the tool simply translates it and transforms it—could potentially be what the 2nd gen version of web tooling looks like. And wonder.design might even disagree with me here, but the AI parts may be removable once we figure out what some of the patterns are.

## ii. replace HTML+CSS+JS with something cooler

_A.K.A. Flash 2.0, except Steve Jobs can’t stop us this time._

OK, granted, this is coming fresh off of watching hbomberguy’s [love letter to Flash](https://www.youtube.com/watch?v=5Xhs11FMI0w), and having Tom MacWright’s 2020 post “[A clean start for the web](https://macwright.com/2020/08/22/clean-starts-for-the-web.html)” constantly front-of-mind. But put on your tinfoil hat with me, and let me make an argument “Flash 2.0 could be a better future for the web, actually:”

1. Flash wasn’t killed to make the web better, it was [to settle a personal vendetta](https://www.youtube.com/watch?v=5Xhs11FMI0w&t=11619s). The security issues could have been solved ([the Ruffle project solved them!](https://ruffle.rs/)), and the accessibility issues could have been solved, too, because screen readers can work on video games and native applications. [2AdvancedStudios](https://www.webdesignmuseum.org/exhibitions/2advanced-studios) would still be around, and we’d be back in the good timeline.
2. HTML + CSS were [DSLs](https://en.wikipedia.org/wiki/General-purpose_programming_language#GPL_vs._DSL) invented for document editing, not rich interactive experiences. As such, any tools that have to downconvert to HTML + CSS become too complex to maintain for long (in the earlier section, I praised wonder.design for trying, but they have another 10 years to go before they’re out of the woods).
3. Browsers have become too complex for the average team to reproduce, having to support 30+ years of historic behavior, and becoming more complex every year, that only monopolies and deep pocketed interests are able to make them (with lesser-funded efforts like [Brave](<https://en.wikipedia.org/wiki/Brave_(web_browser)#Reception>) and [Opera](<https://en.wikipedia.org/wiki/Opera_(company)#Controversies>) betraying user trust for dubious monetization practices).
4. Lastly, the supposed “savior” of HTML + CSS was supposed to be a universal list of interactive elements that are known to users and screen readers—a sort of standardized SDK for web UI. But HTML5 decided to punt on universal controls like searchable comboboxes, usable calendars, native drag-and-drop, and just said “everybody needs to build their own wheels from scratch with custom elements.” All attempts like [Open UI](https://open-ui.org/) tried to create that universal list, eventually stall snd stagnate. No one’s coming to save us, there will never be a final, universal list of HTML components that handle core interactions. Historically, all governing bodies have thrown up their hands and said “y’all can’t make up your mind, so everything is custom now and forever.”

So given all that, what if we took another stab at making Flash Professional? (no, seriously—[watch a 4-hour video](https://www.youtube.com/watch?v=5Xhs11FMI0w) and you’ll know I’m not joking). In this world, we admit that we gained nothing by making HTML+CSS more shareable (since we never found enough commonality to reuse that much) and instead, we return to our roots, return to the most creative era in web design history, and we recover what was lost.

I want to point out that this is asking “what if Flash really _wasn’t_ a dead end, rather, the way forward?” The way we don’t repeat the past again is we make `.swf2` (or whatever the format is called) **an open web standard.** Both free and paid tools could compete over users, and prioritize different workflows. If Adobe buys and kills one, two more can appear in its place since it’s an open standard. Since Flash Professional _actually existed_, the tools are much less theoretical, and much more achievable than the HTML + CSS + JS visual editors that never worked in the 90s, and seem further away with each passing decade. And unlike canvas-based design, the format is 100% self-contained and complete, not merely an abstraction. It’s both refreshingly nostalgic _and_ forward-looking the more you think about it.

What could this new version of Flash 2.0 look like? I don’t know, but I have a feeling the smart folks making [ruffle.rs](https://ruffle.rs/)—a Rust emulator that runs `.swf` files on modern browsers and with no security issues—would.

<figure><img src="/assets/posts/the-end-of-canvas-based-design/ruffle-bitey.png" width="2624" height="1772" alt="Bitey of Brackenwood, recreated in ruffle.rs" /><figcaption>What’s that? You don’t want more <a href="https://ruffle.rs/demo/?file=swfs/bitey1.swf" target="_blank">Bitey of Brackenwood</a> on the web? Please leave.</figcaption></figure>

### Side-tangent: wasn’t Flash inaccessible?

Before my deep dive into accessibility work, I, too, naïvely thought that HTML just made a more accessible web. I was a fool. I now believe web accessibility matured _in spite_ of HTML, not because of it.

Every combination of a screen reader (e.g. JAWS, VoiceOver, NVDA) + different browser may announce the same snippet of HTML differently (yes, VoiceOver on Chrome behaves differently than VoiceOver on Safari), and we had to work through vendor bugs reminiscent of the cursed days of IE6 testing. And after hours and hours of painful debugging, in some instances we’d throw in the towel and simply micromanage a `<div aria-live="polite">` container’s text. It was depressing how well that worked. Just telling a screen reader what to say at all times, skips over the screen reader-specific bugs, handles nonstandard interactions beautifully, and can even yield a better user experience when it provides information the screen reader wouldn’t have otherwise. Oh, and when you do this, it doesn’t even matter what your HTML is doing. You just sidestepped the entire thing.

For documents with bog standard markup, this is more work, sure. But for everything else, this was way easier than guessing what 3 independent pieces of software are going to do when they encounter markup that’s neither in their tests nor [WPT’s](https://github.com/web-platform-tests/wpt). _Almost like the ARIA spec was designed to work on static HTML, and falls apart for dynamic, interactive experiences in the same way HTML does! Weird!_

<figure><img src="/assets/posts/the-end-of-canvas-based-design/screen-reader.webp" alt="Screenshot of “Hyper-Reality” by Keiichi Matsuda (2016), a dystopian short film where a grocery shopping experience is overrun with floating advertising every direction you look" /><figcaption>What screen readers see when they scan a lot of HTML, probably (<a href="https://www.youtube.com/watch?v=YJg02ivYzSs" target="_blank">HYPER-REALITY</a> by Keiichi Matsuda)</figcaption></figure>

So all that to say: from this accessibility expert’s opinion, I believe with Flash 2.0 it would be every bit as accessible and inclusive as HTML + CSS. And in the best-case scenario, is actually _better_ if we take a simpler implementation.

### iii: the visual future of the web is non-visual

An outside-the-box approach is seeing what we can do if we just threw all the visual tools away entirely, and described web app requirements in plain language. Experiments like Google’s [DESIGN.md](https://designmd.app/what-is-design-md) and [Design System Documentation Spec (DSDS)](https://designmd.app/what-is-design-md) change writing code into… _writing_. Assuming an agent’s quickest, cheapest feedback loop is text, what if we just converted more things to writing?

Some oldheads may think this is a step backwards from visual design system tools like [Supernova](https://www.supernova.io/) or [Storybook](https://storybook.js.org/), but I’d argue these are different, and obsolete. Visual tools like these, in practice, just stack _canvases on canvases_. Starting from your designs in one 2D canvas (Sketch/Figma), you’re now adding Supernova or Storybook on top which is another 2D canvas _in a higher-plane_. Now you have more complexity, and you have to build infrastructure that transports code and design between these new layers (which create more problems, which lead to more infrastructure, and the cycle repeats until it reaches critical mass and self-implodes).

_Note: there’s a LOT behind these opinions, probably deserving of another blog post I should write, but they’re condensed thoughts coming from me [having built these infrastructure layers for years](http://terrazzo.app/)._

But the markdown-based approach of DESIGN.md and DSDS is an answer to the problem I posed earlier of AI tools _not delivering impressive results_. These approaches ask “what if all we needed was just describing the canvas, in a way that agents can see?” Or in other words, “What if AI can use markdown like The Force?”

<figure><img src="/assets/posts/the-end-of-canvas-based-design/luke-blindfolded.jpg" alt="Luke Skywalker with his helmet on in “A New Hope”" /><figcaption>“Use markdown, Luke”</figcaption></figure>

Best case scenario: we solve the “Holy Grail” feedback loop, where we just type into prompts all day long and all our dreams come true. But a more likely scenario is this just solves part of the Greenfield loop of just generating better first drafts of everything, that humans go back and fix the code for future versions.

_Wait—I thought at the beginning of the post you said “it’s not AI!”_ OK, you got me, this is basically AI. Or at least, the initial experiments are, but there’s nothing that keep these locked into AI long-term. Personally, I’m not optimistic about this, but I’ve been wrong before. And if this is successful, I can actually see it being a path of lateral thinking that lead to the next generation of tools that could have little, or hybrid AI involvement (i.e. this is Gen 1.5 at best). Either way, it’s worth keeping an eye on.

## How will the canvas die?

<figure><img src="/assets/posts/the-end-of-canvas-based-design/$fig.png" width="1698" height="658" alt="$FIG dropping 83% since launch" /><figcaption>Was the decline due to waning confidence in canvas-based design? Or a <a href="https://finance.yahoo.com/markets/stocks/articles/robbed-us-figma-now-setting-210000423.html" target="_blank">hidden clause that killed the 6-month lockup period for insiders</a>? Who can say.</figcaption></figure>

It’s impossible to say when, or how, canvas-based design will end. Some say through the loss of shareholder value. Others say through the proliferation of snarky blog posts like this one decrying its death. In 2026, the canvas is still king. Until the prisoners realize [they can leave the cave](https://en.wikipedia.org/wiki/Allegory_of_the_cave#Departure_from_the_cave), that is.
