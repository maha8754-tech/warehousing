import styles from '../user-guide.module.css';

const TOKEN = /(\[\[.+?\]\]|\{\{\w+\|.+?\}\})/;

/** متن همراه با نشانه‌های [[کنترل]] و {{tone|برچسب}} */
export default function Rich({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('[[')) return <bdi key={i} className={styles.chip}>{part.slice(2, -2)}</bdi>;
    if (part.startsWith('{{')) {
      const [tone, label] = part.slice(2, -2).split('|');
      return <bdi key={i} className={`${styles.badge} ${styles[tone]}`}>{label}</bdi>;
    }
    // اعداد علامت‌دار در متن راست‌چین جابه‌جا نشوند
    return /^[+-]\d+$/.test(part) ? <bdi key={i} dir="ltr">{part}</bdi> : part;
  });
}

export const plain = (text) => text.replace(/\[\[(.+?)\]\]/g, '$1').replace(/\{\{\w+\|(.+?)\}\}/g, '$1');
