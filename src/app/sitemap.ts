import { disciplinePath, topicPath } from "@/application/routes";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/site";
import { contentRepository } from "@/composition/content";

export const dynamic = "force-static";

/** Sitemaps need absolute URLs, so it stays empty until the site has one. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!SITE_URL) return [];
  const curriculum = await contentRepository.getCurriculum();
  const topics = await contentRepository.listTopics();
  const paths = [
    "/",
    "/sobre/",
    "/privacidade/",
    ...curriculum.disciplines.map(({ slug }) => disciplinePath(slug)),
    ...topics.map(({ id }) => topicPath(id)),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
