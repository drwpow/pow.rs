import { getCollection } from "astro:content";
import rss from "@astrojs/rss";

export async function GET(context) {
  const blog = await getCollection("blog");
  return rss({
    title: "Personal blog of Drew Powers",
    description:
      "Design engineer at Figma, former co-creator of Astro, professional dumbass",
    site: context.site,
    items: blog
      .filter((post) => post.data.pubDate)
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/blog/${post.id}`,
      })),
  });
}
