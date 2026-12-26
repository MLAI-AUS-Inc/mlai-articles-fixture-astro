export const home = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';

const posts = import.meta.glob('./posts/*.json', { eager: true, import: 'default' });
export const articles = Object.values(posts).sort((a, b) => b.date.localeCompare(a.date));

const formatter = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
export function formatDate(date) {
  return formatter.format(new Date(date));
}
