import { Container, Insignia } from '../components/ui'
import './Invitation.css'

const RELEASE_VERSION = 'v0.1.1'
const RELEASE_BASE = `https://github.com/aphorms/aphorms-releases/releases/download/${RELEASE_VERSION}`
const RELEASE_NOTES_URL = `https://github.com/aphorms/aphorms-releases/releases/tag/${RELEASE_VERSION}`
const CHECKSUMS_URL = `${RELEASE_BASE}/SHA256SUMS.txt`
const FEEDBACK_EMAIL = 'theaphorms@gmail.com'

interface DownloadAsset {
  id: string
  platform: string
  format: string
  size: string
  href: string
}

const DOWNLOAD_ASSETS: readonly DownloadAsset[] = [
  {
    id: 'android-arm64-apk',
    platform: 'Android',
    format: 'ARM64 APK',
    size: '21.9 MB',
    href: `${RELEASE_BASE}/aphorms-v0.1.1-android-arm64.apk`,
  },
  {
    id: 'linux-appimage',
    platform: 'Linux',
    format: 'AppImage',
    size: '13.4 MB',
    href: `${RELEASE_BASE}/aphorms-v0.1.1-linux-x64.AppImage`,
  },
  {
    id: 'linux-deb',
    platform: 'Linux',
    format: '.deb',
    size: '10.7 MB',
    href: `${RELEASE_BASE}/aphorms-v0.1.1-linux-x64.deb`,
  },
  {
    id: 'linux-targz',
    platform: 'Linux',
    format: '.tar.gz',
    size: '13.7 MB',
    href: `${RELEASE_BASE}/aphorms-v0.1.1-linux-x64.tar.gz`,
  },
  {
    id: 'windows-zip',
    platform: 'Windows',
    format: '.zip',
    size: '15.3 MB',
    href: `${RELEASE_BASE}/aphorms-v0.1.1-windows-x64.zip`,
  },
]

/** Section 7 — Grand Invitation / v0.1.1 Beta Downloads (the only dark band). */
export function Invitation() {
  return (
    <section className="invite" id="invitation" aria-labelledby="invite-title" data-reveal>
      <span className="invite__halo" aria-hidden="true" />

      <Container className="invite__inner">
        <Insignia size={36} variant="gold" />

        <h2 className="invite__title" id="invite-title">
          Download Aphorms {RELEASE_VERSION}
        </h2>

        <p className="invite__sub">
          {RELEASE_VERSION} early preview — free for early testers; iOS and macOS are not
          available yet.
        </p>

        <ul className="invite__downloads" aria-label={`Aphorms ${RELEASE_VERSION} downloads`}>
          {DOWNLOAD_ASSETS.map((asset) => (
            <li className="invite__download-item" key={asset.id}>
              <a
                className="invite__cta"
                href={asset.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="invite__cta-label">
                  {asset.platform} ({asset.format})
                </span>
                <span className="invite__cta-size">{asset.size}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="invite__meta">
          <a href={CHECKSUMS_URL} target="_blank" rel="noopener noreferrer">
            SHA256SUMS.txt
          </a>
          <span aria-hidden="true">·</span>
          <a href={RELEASE_NOTES_URL} target="_blank" rel="noopener noreferrer">
            Release notes
          </a>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${FEEDBACK_EMAIL}`}>{FEEDBACK_EMAIL}</a>
        </p>

        <div className="invite__notes">
          <p>
            <strong>Android:</strong> allow &ldquo;Install unknown apps&rdquo; if prompted.
          </p>
          <p>
            <strong>Linux:</strong> run <code>chmod +x</code> on the AppImage, install the{' '}
            <code>.deb</code>, or extract the <code>.tar.gz</code>.
          </p>
          <p>
            <strong>Windows:</strong> unsigned beta build — if SmartScreen warns you, click{' '}
            <strong>More info → Run anyway</strong>.
          </p>
          <p className="invite__privacy">
            <strong>Privacy:</strong> Private plates and Companion messages are encrypted at
            rest (AES-256-GCM). Hermitage Mode runs fully offline with zero account or
            network calls. Companion currently routes through a hosted external model (not
            self-hosted yet).
          </p>
        </div>
      </Container>
    </section>
  )
}
