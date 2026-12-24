export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const blog = `${home}blog/`;

export interface Post {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  updated: string;
  author: { name: string; role: string; link: string; picture: string; bio: string };
  image: { url: string; width: number; height: number; alt: string; caption: string } | null;
  html: string;
}

const entries = import.meta.glob<Post>('./posts/*.json', { eager: true, import: 'default' });
export const posts = Object.values(entries).sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
}
