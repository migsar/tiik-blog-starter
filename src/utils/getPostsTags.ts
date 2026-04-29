import type { Post } from `~/content.config`;

export function getPostsTags(posts: Array<Post>):Array<string> {
  const tagsSet = new Set(posts.flatMap(({ data: { tags }}) => tags).filter(Boolean));

  return Array.from(tagsSet);
}
