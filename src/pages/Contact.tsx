import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../lib/i18n';
import { Icon } from '../components/Icon';
import { assets, contact, pages, services, visibility, type L } from '../data/portfolio';

/*
 * Contact (V3-R-21): one row per way to reach me, each with its actions beside it. Copying confirms on
 * the button and, when the browser blocks it, selects the text and says what to do. No form: GitHub
 * Pages has no backend, and a form would collect data.
 */

const link = (id: string) => contact.links.find((l) => l.id === id)!;
const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;

function CopyRow({ label, value, copyValue, copyName, testId, children }: { label: L; value: string; copyValue: string; copyName: L; testId: string; children: ReactNode }) {
  const { t } = useLang();
  const c = pages.contact;
  const text = useRef<HTMLElement>(null);
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  useEffect(() => {
    if (state !== 'copied') return;
    const timer = window.setTimeout(() => setState('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setState('copied');
    } catch {
      window.getSelection()?.selectAllChildren(text.current!);
      setState('failed');
    }
  };
  return (
    <li className="reach">
      <span className="reach-label">{t(label)}</span>
      <bdi dir="ltr" ref={text} className={`reach-value${state === 'copied' ? ' is-copied' : ''}`}>
        {value}
      </bdi>
      <div className="reach-actions">
        {children}
        <button type="button" className="btn btn-secondary reach-copy" aria-label={t(copyName)} data-testid={testId} data-state={state} onClick={copy}>
          <Icon name={state === 'copied' ? 'check' : 'copy'} />
          {t(state === 'copied' ? c.copied : c.copy)}
        </button>
      </div>
      <p className={state === 'failed' ? 'reach-message' : 'sr-only'} role="status">
        {state === 'copied' ? t(c.copied) : state === 'failed' ? t(c.copyFailed) : ''}
      </p>
    </li>
  );
}

export function ContactPage() {
  const { t } = useLang();
  const c = pages.contact;
  const [email, phone, whatsapp] = ['email', 'phone', 'whatsapp'].map(link);
  return (
    <div className="v4 container contact">
      <header>
        <h1>{t(c.title)}</h1>
        <p className="contact-intro">{t(c.intro)}</p>
      </header>
      <div>
        <section id="contact" aria-label={t(c.listLabel)}>
          <ul role="list">
            <CopyRow label={email.label} value={email.value} copyValue={email.value} copyName={c.copyEmail} testId="copy-email">
              <a href={email.href} className="btn btn-primary" aria-label={t(c.writeName)} data-contact="email">
                <Icon name="mail" />
                {t(c.write)}
              </a>
            </CopyRow>
            <CopyRow label={c.mobile} value={phone.value} copyValue={phone.href.replace('tel:', '')} copyName={c.copyMobile} testId="copy-mobile">
              <a href={phone.href} className="btn btn-secondary" data-contact="phone">
                <Icon name="phone" />
                {t(c.call)}
              </a>
              <a href={whatsapp.href} className="btn btn-secondary" data-contact="whatsapp" {...NEW_TAB}>
                <Icon name="chat" />
                {t(c.whatsapp)}
              </a>
            </CopyRow>
            {visibility.cvDownload && (
              <li className="reach reach-cv">
                <h2 className="reach-value">{t(c.cv)}</h2>
                <p className="reach-label">{t(c.cvNote)}</p>
                <div className="reach-actions">
                  <a href={assets.cv.path} download={assets.cv.fileName} type="application/pdf" className="btn btn-secondary" data-testid="contact-cv">
                    <Icon name="download" />
                    {t(c.cvGet)}
                  </a>
                </div>
              </li>
            )}
            <li className="reach">
              <span className="reach-label">{t(c.profiles)}</span>
              <div className="reach-profiles">
                {['linkedin', 'github'].map(link).map((p) => (
                  <a key={p.id} href={p.href} className="reach-value" data-contact={p.id} {...NEW_TAB}>
                    {t(p.label)}
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </section>
        {visibility.services && (
          <details id="services" className="freelance">
            <summary>
              <Icon name="plus" />
              {t(c.freelance)}
            </summary>
            <ul role="list">
              {services.map((s) => (
                <li key={s.id} data-service={s.id}>
                  <h2>{t(s.title)}</h2>
                  <p>{t(s.body)}</p>
                </li>
              ))}
            </ul>
            <p>{t(c.start)}</p>
          </details>
        )}
      </div>
    </div>
  );
}
