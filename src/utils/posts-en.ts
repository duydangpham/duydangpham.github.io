import { getCollection, type CollectionEntry } from 'astro:content';
import { estimateReadingTimeMinutes } from './posts';

// Bài Góc nhìn bản tiếng Anh. File nằm trong src/content/en/posts, routeSlug là slug tiếng Anh.
export type PostEnEntry = CollectionEntry<'postsEn'>;

export const insightsIndexUrlEn = '/en/insights/';
export const changeManagementPathEn = '/en/insights/change-management/';
export const changeManagementTitleEn = 'Change management';
export const changeManagementStartLabelEn = 'Overview · Start here';
export const changeManagementDescriptionEn =
  'Change moves through relationships, not just through directives. Seven articles that go from diagnosing the network and choosing who leads the change, to handling resistance and measuring whether the change has actually taken hold.';

export const getPostRouteSlugEn = (post: PostEnEntry) => post.data.routeSlug ?? post.id.replace(/\.mdx?$/, '');

export const getPostUrlEn = (post: PostEnEntry) => `${insightsIndexUrlEn}${getPostRouteSlugEn(post)}/`;

export async function getPublishedPostsEn(): Promise<PostEnEntry[]> {
  const posts = await getCollection('postsEn', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      (a.data.changeManagementOrder ?? Infinity) - (b.data.changeManagementOrder ?? Infinity),
  );
}

export const getChangeManagementPostsEn = (posts: PostEnEntry[]) =>
  posts
    .filter((post) => post.data.changeManagementOrder !== undefined)
    .sort((a, b) => a.data.changeManagementOrder! - b.data.changeManagementOrder!);

export function getPostFaqEn(body: string) {
  const section = body.split(/^## (?:Frequently asked questions|FAQ)\s*$/m)[1]?.split(/^#{2,3} /m)[0] ?? '';
  return [...section.matchAll(/^\*\*(.+?\?)\*\* (.+)$/gm)].map(([, question, answer]) => ({
    question,
    answer: answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*+/g, ''),
  }));
}

export { estimateReadingTimeMinutes };
