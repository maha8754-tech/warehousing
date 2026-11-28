import styles from '../user-guide.module.css';
import Rich from './Rich';
import ScreenMap from './ScreenMap';

export function Verify({ show, ui }) {
  return show ? <span className={styles.verify} title={ui.verifyHint}>{ui.verify}</span> : null;
}

function Steps({ items }) {
  return <ol className={styles.steps}>{items.map((s) => <li key={s}><span><Rich text={s} /></span></li>)}</ol>;
}

export function Tour({ screen, spots, active, onSelect, ui, verify }) {
  const [title, text] = spots[active];
  return (
    <div className={styles.tour}>
      <ScreenMap screen={screen} active={active} onSelect={onSelect} labels={spots.map((s) => s[0])} lang={ui.lang} locale={ui.locale} />
      <aside className={styles.detail}>
        <p className={styles.hint}>{ui.mapHint}</p>
        <div aria-live="polite">
          <span className={styles.number}>{(active + 1).toLocaleString(ui.locale)}</span>
          <h3>{title} <Verify show={verify} ui={ui} /></h3>
          <p><Rich text={text} /></p>
        </div>
        <div className={styles.stepper}>
          <button type="button" disabled={active === 0} onClick={() => onSelect(active - 1)}>{ui.previous}</button>
          <span>{(active + 1).toLocaleString(ui.locale)} / {spots.length.toLocaleString(ui.locale)}</span>
          <button type="button" disabled={active === spots.length - 1} onClick={() => onSelect(active + 1)}>{ui.next}</button>
        </div>
      </aside>
    </div>
  );
}

export function Task({ task, ui, showVerify }) {
  return (
    <div className={styles.card}>
      <h3>{task.title} <Verify show={showVerify && task.verify} ui={ui} /></h3>
      <Steps items={task.steps} />
      {task.note && (
        <div className={`${styles.note} ${styles[task.note.type]}`}>
          <strong>{ui.note[task.note.type]}</strong>
          <p><Rich text={task.note.text} /></p>
        </div>
      )}
    </div>
  );
}

export function HowTo({ tasks, active, onSelect, ui, showVerify }) {
  return (
    <div className={styles.howto}>
      <ul className={styles.taskList}>
        {tasks.map((t, i) => (
          <li key={t.title}><button type="button" aria-pressed={i === active} onClick={() => onSelect(i)}>{t.title}</button></li>
        ))}
      </ul>
      <Task task={tasks[active]} ui={ui} showVerify={showVerify} />
    </div>
  );
}

export function DataTable({ data, ui, showVerify }) {
  return (
    <div className={styles.card}>
      <h3>{data.title} <Verify show={showVerify && data.verify} ui={ui} /></h3>
      <div className={styles.scroll}>
        <table>
          <thead><tr>{data.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{data.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}><Rich text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

export function Faq({ items, active, onSelect, ui, showVerify, expandAll }) {
  return (
    <div className={`${styles.card} ${styles.faq}`}>
      {items.map((f, i) => {
        const open = expandAll || i === active;
        return (
          <div key={f.q}>
            <button type="button" aria-expanded={open} onClick={() => onSelect(open ? -1 : i)}>
              <span>{f.q}</span><span aria-hidden="true">{open ? '−' : '+'}</span>
            </button>
            {open && <p><Rich text={f.a} /> <Verify show={showVerify && f.verify} ui={ui} /></p>}
          </div>
        );
      })}
    </div>
  );
}

export function Overview({ data, ui, showVerify, onOpen }) {
  return (
    <>
      {onOpen && (
        <div className={styles.flow}>
          {data.cards.map((c) => (
            <button type="button" key={c.to} onClick={() => onOpen(c.to)}><strong>{c.title}</strong><span>{c.text}</span></button>
          ))}
        </div>
      )}
      <Task task={data} ui={ui} showVerify={showVerify} />
    </>
  );
}
