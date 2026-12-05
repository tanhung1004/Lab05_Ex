import { ShieldCheck } from 'lucide-react';
import styles from './AgentConsentDialog.module.css';

export default function AgentConsentDialog({ prompt, onConfirm, onCancel }) {
  if (!prompt) return null;

  return (
    <section
      className={styles.backdrop}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="agent-consent-title"
      aria-describedby="agent-consent-prompt"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onCancel();
        if (event.key === 'Tab') {
          const buttons = event.currentTarget.querySelectorAll('button');
          const first = buttons[0];
          const last = buttons[buttons.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }}
    >
      <div className={styles.dialog}>
        <div className={styles.heading}>
          <ShieldCheck aria-hidden="true" size={22} />
          <h2 id="agent-consent-title">Xác nhận gửi tin nhắn</h2>
        </div>
        <p id="agent-consent-prompt" className={styles.prompt}>{prompt}</p>
        <div className={styles.actions}>
          <button className={styles.cancel} type="button" onClick={onCancel}>
            Hủy
          </button>
          <button className={styles.confirm} type="button" onClick={onConfirm} autoFocus>
            Xác nhận gửi
          </button>
        </div>
      </div>
    </section>
  );
}
