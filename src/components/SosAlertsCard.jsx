import NotifyButton from './NotifyButton'
import SirenIcon from './SirenIcon'
import { t } from '../i18n'

// For babysitters and services: a family request or an SOS only reaches them
// fast if their phone can ping, so turning on alerts is the first thing they
// see (dashboard, my listings, and right after publishing a listing).
export default function SosAlertsCard({ title = t('Turn on alerts') }) {
  return (
    <div
      style={{
        background: 'rgba(239,68,68,0.12)',
        border: '2px solid rgba(239,68,68,0.55)',
        borderRadius: 16,
        padding: '18px 20px',
        textAlign: 'left',
      }}
    >
      <p className="text-white font-bold flex items-center" style={{ fontSize: 17, gap: 8 }}>
        <span style={{ color: '#f87171', display: 'inline-flex' }}>
          <SirenIcon size={20} />
        </span>
        {title}
      </p>
      <p className="text-white/75 text-sm" style={{ marginTop: 6, lineHeight: 1.55 }}>
        {t('When a family posts a request or an urgent SOS, your phone pings right away, so you can be the first to reply. Listings with alerts on get a 🔔 badge and show higher in the list.')}
      </p>
      <NotifyButton />
    </div>
  )
}
