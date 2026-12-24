const posts = import.meta.glob('./articles/*.json', { eager: true, import: 'default' });
export const articles = Object.values(posts).sort((a, b) => b.date.localeCompare(a.date));

const formatter = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' });
export const formatDate = day => formatter.format(new Date(day));
