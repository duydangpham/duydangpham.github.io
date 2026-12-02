import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;
const insightsIndexUrl = '/goc-nhin/';
export const changeManagementPath = '/goc-nhin/chuyen-muc/quan-tri-thay-doi/';
export const changeManagementTitle = 'Quản trị thay đổi';
export const changeManagementStartLabel = 'Bài tổng quan · Bắt đầu từ đây';
export const changeManagementDescription =
  'Thay đổi trong tổ chức lan qua các mối quan hệ, không chỉ qua chỉ thị. Bảy bài đi từ chẩn đoán mạng lưới, chọn người dẫn dắt, xử lý kháng cự, đến đo xem thay đổi đã thấm hay chưa.';

export function isPublishedPost(post: PostEntry): boolean {
  return !post.data.draft;
}

export function getPostRouteSlug(post: PostEntry): string {
  if (post.data.routeSlug) {
    return post.data.routeSlug;
  }

  return post.id.replace(/\.mdx?$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function sortPosts<T extends PostEntry>(posts: T[]): T[] {
  return [...posts].sort((left, right) => {
    return right.data.date.getTime() - left.data.date.getTime()
      || (left.data.changeManagementOrder ?? Infinity) - (right.data.changeManagementOrder ?? Infinity);
  });
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => {
    return !data.draft;
  });

  return sortPosts(posts);
}

export function getInsightsIndexUrl(): string {
  return insightsIndexUrl;
}

export function getPostUrl(post: PostEntry): string {
  return `${insightsIndexUrl}${getPostRouteSlug(post)}/`;
}

export function getChangeManagementPosts(posts: PostEntry[]): PostEntry[] {
  return posts
    .filter((post) => post.data.changeManagementOrder !== undefined)
    .sort((left, right) => left.data.changeManagementOrder! - right.data.changeManagementOrder!);
}

export function getPostFaq(body: string) {
  const section = body.split(/^## Câu hỏi thường gặp\s*$/m)[1]?.split(/^#{2,3} /m)[0] ?? '';
  return [...section.matchAll(/^\*\*(.+?\?)\*\* (.+)$/gm)].map(([, question, answer]) => ({
    question,
    answer: answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*+/g, ''),
  }));
}

export function estimateReadingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 225));
}
