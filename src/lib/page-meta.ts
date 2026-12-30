export function pageMeta(page: string, description: string, options: { private?: boolean } = {}) {
  const title = `${page} | MyCloset`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(options.private ? [{ name: "robots", content: "noindex" }] : []),
    ],
  };
}
