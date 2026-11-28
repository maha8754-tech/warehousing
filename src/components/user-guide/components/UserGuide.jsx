// 'use client';

// import { useEffect, useMemo, useRef, useState } from "react";
// import { flushSync } from "react-dom";
// import Link from "next/link";
// import localFont from "next/font/local";
// import en from "../content/en";
// import fa from "../content/fa";
// import { GUIDE_CONFIG, TABS } from "../guide.config";
// import styles from "../user-guide.module.css";
// import Icon from './Icon';
// import PrintDocument from "./PrintDocument";
// import { buildIndex, search } from "./search";
// import { DataTable, Faq, HowTo, Overview, Tour, Verify } from "./Views";

// // const vazirmatn = localFont({ src: '../fonts/Vazirmatn.woff2', weight: '100 900', display: 'swap', variable: '--ug-font-fa' });

// const CONTENT = { en, fa };
// const LOCALE = { en: 'en-US', fa: 'fa-IR' };
// const STORAGE_KEY = 'inventorypro.guide.lang';
// const ENABLED = TABS.filter((t) => !t.disabled);

// /** آدرس‌هایی مثل #products/howto */
// function readHash() {
//   const [tabId, view] = window.location.hash.slice(1).split('/');
//   const tab = ENABLED.find((t) => t.id === tabId);
//   return tab ? { tab: tab.id, view: tab.views.includes(view) ? view : tab.views[0], item: 0 } : null;
// }

// export default function UserGuide() {
//   const [lang, setLang] = useState(GUIDE_CONFIG.defaultLang);
//   const [place, setPlace] = useState({ tab: 'start', view: 'overview', item: 0 });
//   const [query, setQuery] = useState('');
//   const [printing, setPrinting] = useState(false);
//   const tabRefs = useRef({});

//   const content = CONTENT[lang];
//   const ui = { ...content.ui, lang, locale: LOCALE[lang] };
//   const tab = TABS.find((t) => t.id === place.tab);
//   const page = content.tabs[tab.id];
//   const showVerify = GUIDE_CONFIG.showVerifyBadges;
//   const index = useMemo(() => buildIndex(content, TABS), [content]);
//   const results = query.trim() ? search(index, query) : null;

//   // خواندن ترجیح کاربر و آدرس فقط در مرورگر (بدون خطای hydration)
//   useEffect(() => {
//     try {
//       const saved = window.localStorage.getItem(STORAGE_KEY);
//       if (CONTENT[saved]) setLang(saved);
//     } catch {}
//     const sync = () => { const next = readHash(); if (next) setPlace(next); };
//     sync();
//     window.addEventListener('hashchange', sync);
//     return () => window.removeEventListener('hashchange', sync);
//   }, []);

//   useEffect(() => {
//     const before = () => flushSync(() => setPrinting(true));
//     const after = () => setPrinting(false);
//     window.addEventListener('beforeprint', before);
//     window.addEventListener('afterprint', after);
//     return () => {
//       window.removeEventListener('beforeprint', before);
//       window.removeEventListener('afterprint', after);
//     };
//   }, []);

//   function go(tabId, view, item = 0) {
//     const nextView = view || TABS.find((t) => t.id === tabId).views[0];
//     setPlace({ tab: tabId, view: nextView, item });
//     setQuery('');
//     window.history.replaceState(null, '', `#${tabId}/${nextView}`);
//   }

//   function changeLang(next) {
//     setLang(next);
//     try { window.localStorage.setItem(STORAGE_KEY, next); } catch {}
//   }

//   function onTabKey(event) {
//     const forward = content.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
//     const backward = content.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
//     const i = ENABLED.findIndex((t) => t.id === tab.id);
//     let next;
//     if (event.key === forward) next = (i + 1) % ENABLED.length;
//     else if (event.key === backward) next = (i - 1 + ENABLED.length) % ENABLED.length;
//     else if (event.key === 'Home') next = 0;
//     else if (event.key === 'End') next = ENABLED.length - 1;
//     else return;
//     event.preventDefault();
//     const id = ENABLED[next].id;
//     go(id);
//     tabRefs.current[id]?.focus();
//   }

//   const setItem = (item) => setPlace((p) => ({ ...p, item }));
//   const route = GUIDE_CONFIG.routes[tab.id];
//   const position = ENABLED.findIndex((t) => t.id === tab.id);
//   const previous = ENABLED[position - 1];
//   const following = ENABLED[position + 1];

//   return (
//     <section className={`${vazirmatn.variable} ${styles.root}`} dir={content.dir} lang={lang} aria-label={ui.title}>
//       <header className={styles.header}>
//         <div className={styles.heading}>
//           <h1>{ui.title}</h1>
//           <p>{ui.subtitle} · <bdi>{GUIDE_CONFIG.version}</bdi></p>
//         </div>
//         <label className={styles.search}>
//           <Icon name="search" />
//           <input type="search" value={query} placeholder={ui.search} aria-label={ui.search}
//             onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setQuery('')} />
//         </label>
//         <div className={styles.lang} role="group" aria-label={ui.language}>
//           <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => changeLang('en')}>EN</button>
//           <button type="button" lang="fa" aria-pressed={lang === 'fa'} onClick={() => changeLang('fa')}>فارسی</button>
//         </div>
//         <button type="button" className={styles.print} onClick={() => window.print()}>
//           <Icon name="print" /><span>{ui.print}</span>
//         </button>
//       </header>

//       <div className={styles.tabs} role="tablist" aria-label={ui.tabsLabel} onKeyDown={onTabKey}>
//         {TABS.map((t) => (
//           <button key={t.id} type="button" role="tab" id={`ug-tab-${t.id}`} ref={(el) => { tabRefs.current[t.id] = el; }}
//             aria-selected={!results && t.id === tab.id} aria-controls="ug-panel" disabled={t.disabled}
//             tabIndex={t.id === tab.id ? 0 : -1} onClick={() => go(t.id)}>
//             <Icon name={t.icon} />
//             <span>{content.tabs[t.id].label}</span>
//             {t.disabled && <small>{ui.soon}</small>}
//           </button>
//         ))}
//       </div>

//       <div className={styles.panel} id="ug-panel" role="tabpanel" aria-labelledby={`ug-tab-${tab.id}`}>
//         {results ? (
//           <div className={styles.results}>
//             <div className={styles.intro}>
//               <h2 aria-live="polite">{ui.results}: {results.length.toLocaleString(ui.locale)}</h2>
//               <button type="button" className={styles.ghost} onClick={() => setQuery('')}>{ui.clear}</button>
//             </div>
//             {results.length === 0 && <p>{ui.noResults}</p>}
//             {results.map((r) => (
//               <button type="button" key={`${r.tab}-${r.view}-${r.title}`} onClick={() => go(r.tab, r.view, r.item)}>
//                 <small>{content.tabs[r.tab].label} › {ui.views[r.view]}</small>
//                 <strong>{r.title}</strong>
//                 <span>{r.text}</span>
//               </button>
//             ))}
//           </div>
//         ) : (
//           <>
//             <div className={styles.intro}>
//               <p>{page.lead} <Verify show={showVerify && page.verify} ui={ui} /></p>
//               {route && <Link href={route} className={styles.ghost}>{ui.openPage}: {page.label}</Link>}
//             </div>

//             <div className={styles.views} role="group" aria-label={ui.viewsLabel}>
//               {tab.views.map((v) => (
//                 <button key={v} type="button" aria-pressed={v === place.view} onClick={() => go(tab.id, v)}>{ui.views[v]}</button>
//               ))}
//             </div>

//             {place.view === 'overview' && <Overview data={page.overview} ui={ui} showVerify={showVerify} onOpen={go} />}
//             {place.view === 'tour' && <Tour screen={tab.id} spots={page.spots} active={place.item} onSelect={setItem} ui={ui} verify={showVerify && page.verify} />}
//             {place.view === 'howto' && <HowTo tasks={page.tasks} active={place.item} onSelect={setItem} ui={ui} showVerify={showVerify} />}
//             {place.view === 'faq' && <Faq items={page.faq} active={place.item} onSelect={setItem} ui={ui} showVerify={showVerify} />}
//             {['reference', 'trouble', 'glossary'].includes(place.view) && <DataTable data={page[place.view]} ui={ui} showVerify={showVerify} />}

//             <nav className={styles.pager}>
//               {previous ? <button type="button" onClick={() => go(previous.id)}><small>{ui.previous}</small>{content.tabs[previous.id].label}</button> : <span />}
//               {following && <button type="button" onClick={() => go(following.id)}><small>{ui.next}</small>{content.tabs[following.id].label}</button>}
//             </nav>
//           </>
//         )}
//       </div>

//       {printing && <PrintDocument content={content} tabs={TABS} ui={ui} showVerify={showVerify} className={vazirmatn.variable} />}
//     </section>
//   );
// }
