export interface Post {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  updated: string;
  topics: string[];
  author: { name: string; role: string; bio: string; link: string; picture: string };
  main: { url: string; alt: string; width: number; height: number; caption: string } | null;
  html: string;
}

const entries = import.meta.glob<Post>('./posts/*.json', { eager: true, import: 'default' });
export const posts = Object.values(entries).sort((a, b) => b.date.localeCompare(a.date));

const dates = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
export function formatDate(day: string) {
  return dates.format(new Date(day));
}
