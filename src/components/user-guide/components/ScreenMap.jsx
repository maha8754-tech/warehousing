import styles from '../user-guide.module.css';

const cx = (...names) => names.filter(Boolean).map((n) => styles[n]).join(' ');

/** نقشه‌ی شماتیک صفحه‌ها؛ همیشه چپ‌به‌راست، مطابق رابط اصلی برنامه */
export default function ScreenMap({ screen, active, onSelect, labels, lang, locale }) {
  // تابع ساده (نه کامپوننت) تا با هر انتخاب، دکمه‌ها از نو ساخته نشوند و فوکوس حفظ شود
  const spot = (n, className, children) => (
    <button type="button" className={`${cx('spot', active === n - 1 && 'spotOn')} ${className}`}
      aria-pressed={active === n - 1} aria-label={`${n}. ${labels[n - 1]}`} onClick={() => onSelect(n - 1)}>
      <i aria-hidden="true" lang={lang}>{n.toLocaleString(locale)}</i>
      {children}
    </button>
  );
  const rows = (n) => <span className={styles.mRows}>{Array.from({ length: n }, (_, i) => <s key={i} />)}</span>;
  const nav = (current) => (
    <>
      <b className={styles.mLogo}>InventoryPro</b>
      {['Dashboard', 'Products', 'Stock', 'Movements'].map((item) => (
        <span key={item} className={cx(item === current && 'mOn', item === 'Dashboard' && 'mOff')}>{item}</span>
      ))}
    </>
  );
  const title = (text, button) => (
    <div className={styles.mLine}><b className={styles.mTitle}>{text}</b>{button && spot(1, styles.mButton, button)}</div>
  );

  const body = {
    start: (
      <>
        <div className={styles.mLine}>
          {spot(2, styles.mBox, '☰')}{spot(3, cx('mBox', 'mGrow'), 'Search products, codes…')}{spot(4, styles.mBox, '🔔')}{spot(5, styles.mBox, 'Admin ▾')}
        </div>
        {spot(6, cx('mBox', 'mTall'), rows(6))}
      </>
    ),
    products: (
      <>
        {title('Products', '+ Add Product')}
        <div className={styles.mLine}>{spot(2, cx('mBox', 'mGrow'), 'Search by name, code…')}{spot(3, styles.mBox, 'Category ▾  Status ▾')}</div>
        <div className={styles.mLine}>
          {spot(4, cx('mBox', 'mGrow'), <><small>Product · Code · Category · Stock · Price · Status</small>{rows(5)}</>)}
          {spot(5, cx('mBox', 'mDots'), <>⋮<br />⋮<br />⋮<br />⋮</>)}
        </div>
        {spot(6, cx('mBox', 'mEnd'), '‹ 1 2 3 … 5 ›')}
      </>
    ),
    stock: (
      <>
        {title('Stock')}
        {spot(1, styles.mCards, [['Main', '12,450'], ['East', '8,320'], ['West', '5,550']].map(([name, value]) => (
          <span key={name} className={styles.mCard}><small>{name}</small><b>{value}</b><small>Zones ›</small></span>
        )))}
        <div className={styles.mSplit}>
          {spot(2, styles.mBox, <><small>Warehouses</small>{rows(5)}</>)}
          {spot(3, styles.mBox, <><small>Stock by Warehouse</small><span className={styles.mDonut} /></>)}
        </div>
      </>
    ),
    movements: (
      <>
        {title('Movements', '+ New Movement')}
        <div className={styles.mLine}>
          {spot(2, styles.mBox, 'From → To')}{spot(3, cx('mBox', 'mGrow'), 'Type ▾ Warehouse ▾ Product ▾')}{spot(4, styles.mBox, 'Search…')}
        </div>
        {spot(5, styles.mBox, <><small>Date · Type · Product · Qty · Warehouse · User · Notes</small>{rows(6)}</>)}
        {spot(6, cx('mBox', 'mEnd'), '‹ 1 2 3 … 5 ›')}
      </>
    ),
  }[screen];

  const current = { products: 'Products', stock: 'Stock', movements: 'Movements' }[screen];

  return (
    <div className={styles.map} dir="ltr" lang="en">
      {screen === 'start' ? spot(1, styles.mSide, nav('Products')) : <div className={styles.mSide}>{nav(current)}</div>}
      <div className={styles.mMain}>{body}</div>
    </div>
  );
}
