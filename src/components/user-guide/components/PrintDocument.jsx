import { createPortal } from 'react-dom';
import styles from '../user-guide.module.css';
import { DataTable, Faq, Overview, Task } from './Views';
import Rich from './Rich';

const PRINT_CSS = `
[data-ug-print] { display: none; }
@media print {
  html, body { background: #fff !important; height: auto !important; overflow: visible !important; }
  body > :not([data-ug-print]) { display: none !important; }
  [data-ug-print] { display: block !important; }
}`;

/** کل راهنما برای چاپ؛ مستقیم در body تا چیدمان سایت روی آن اثر نگذارد */
export default function PrintDocument({ content, tabs, ui, showVerify, className }) {
  return createPortal(
    <div data-ug-print="" className={`${className} ${styles.root} ${styles.printDoc}`} dir={content.dir} lang={ui.lang}>
      <style>{PRINT_CSS}</style>
      <h1>{ui.title}</h1>
      {tabs.filter((t) => !t.disabled).map(({ id }) => {
        const c = content.tabs[id];
        return (
          <section key={id}>
            <h2>{c.label}</h2>
            <p>{c.lead}</p>
            {c.overview && <Overview data={c.overview} ui={ui} showVerify={showVerify} />}
            {c.spots && (
              <div className={styles.card}>
                <h3>{ui.views.tour}</h3>
                <ol>{c.spots.map(([title, text]) => <li key={title}><strong>{title}: </strong><Rich text={text} /></li>)}</ol>
              </div>
            )}
            {c.tasks?.map((t) => <Task key={t.title} task={t} ui={ui} showVerify={showVerify} />)}
            {c.faq && <Faq items={c.faq} ui={ui} showVerify={showVerify} expandAll onSelect={() => {}} />}
            {['reference', 'trouble', 'glossary'].map((v) => c[v] && <DataTable key={v} data={c[v]} ui={ui} showVerify={showVerify} />)}
          </section>
        );
      })}
    </div>,
    document.body,
  );
}
