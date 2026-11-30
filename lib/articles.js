import { articles, articleCategories } from '@/data/content';

const MONTHS = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];

const categoryLabel = Object.fromEntries(articleCategories.map((c) => [c.id, c.label]));

// "2026-10-28" -> "28 Okt 2026"
export const formatDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${+d} ${MONTHS[+m - 1]} ${y}`;
};

export const articleHref = (article) => `/article/${article.slug}`;

export const getArticle = (slug) => articles.find((a) => a.slug === slug);

export const getCategoryLabel = (id) => categoryLabel[id] || id;

// "METMalaysia (Jabatan Meteorologi Malaysia)" -> { short: 'METMalaysia', full: 'Jabatan Meteorologi Malaysia' }
export const agencyParts = (name) => {
  const match = name.match(/^(.+?)\s*\((.+)\)$/);
  return match ? { short: match[1], full: match[2] } : { short: name, full: name };
};
