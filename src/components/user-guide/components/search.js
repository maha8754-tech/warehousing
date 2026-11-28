import { plain } from './Rich';

/** یکسان‌سازی متن فارسی و انگلیسی برای جستجو */
export const normalize = (s) =>
  s.toLowerCase()
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[أإآ]/g, 'ا')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[ً-ٟ]/g, '').replace(/[‌\s]+/g, ' ').trim();

export function buildIndex(content, tabs) {
  const entries = [];
  const add = (tab, view, item, title, body) => {
    const text = plain(body);
    entries.push({ tab, view, item, title, text, key: normalize(`${content.tabs[tab].label} ${title} ${text}`), titleKey: normalize(title) });
  };
  const table = (tab, view, t) => add(tab, view, 0, t.title, [t.head, ...t.rows].map((r) => r.join(' · ')).join(' — '));

  tabs.filter((t) => !t.disabled).forEach(({ id }) => {
    const c = content.tabs[id];
    if (c.overview) add(id, 'overview', 0, c.overview.title, [...c.overview.cards.map((x) => x.text), ...c.overview.steps].join(' '));
    c.spots?.forEach(([title, text], i) => add(id, 'tour', i, title, text));
    c.tasks?.forEach((t, i) => add(id, 'howto', i, t.title, [...t.steps, t.note?.text || ''].join(' ')));
    c.faq?.forEach((f, i) => add(id, 'faq', i, f.q, f.a));
    ['reference', 'trouble', 'glossary'].forEach((v) => c[v] && table(id, v, c[v]));
  });
  return entries;
}

export function search(index, query) {
  const words = normalize(query).split(' ').filter(Boolean);
  const score = (e) => words.filter((w) => e.titleKey.includes(w)).length;
  return index.filter((e) => words.every((w) => e.key.includes(w))).sort((a, b) => score(b) - score(a));
}
