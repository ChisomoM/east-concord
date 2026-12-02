import NoticeDialog from './NoticeDialog';
import { LEGAL, PRIVACY } from './content';

export type NoticeKind = 'privacy' | 'legal';

interface Props {
  open: NoticeKind | null;
  onClose: () => void;
}

/** The Privacy Notice and Legal Notice pop-ups. Only one is open at a time. */
export default function Notices({ open, onClose }: Props) {
  return (
    <>
      <NoticeDialog id="privacy" title="Privacy Notice" open={open === 'privacy'} onClose={onClose}>
        <p className="ec-modal-updated">Last updated: {PRIVACY.updated}</p>
        <p>{PRIVACY.intro}</p>
        {PRIVACY.sections.map((s) => (
          <section key={s.heading}>
            <h3>{s.heading}</h3>
            <p>{s.text}</p>
          </section>
        ))}
        <section>
          <h3>Contact</h3>
          <p>{PRIVACY.contactText}</p>
          <p><a href={`mailto:${PRIVACY.contactEmail}`}>{PRIVACY.contactEmail}</a></p>
        </section>
      </NoticeDialog>

      <NoticeDialog id="legal" title="Legal Notice" open={open === 'legal'} onClose={onClose}>
        {LEGAL.map((p) => <p key={p}>{p}</p>)}
      </NoticeDialog>
    </>
  );
}
