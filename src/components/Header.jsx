import { Braces, Mail, User, ExternalLink } from 'lucide-react';


export default function Header() {
  return (
    <header className="app-header">
      <div className="header-left">
        <Braces className="logo-icon" size={28} />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1 className="logo-text" style={{ fontSize: '24px', margin: 0 }}>JSON Studio</h1>
            <span className="logo-badge">Pro v1.0</span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Validate, format, and minify JSON structures instantly
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {/* Developer Info Card */}
        <div className="developer-info">
          <div className="dev-avatar">MR</div>
          <div className="dev-text">
            <span className="dev-name" id="dev-name-display">
              <User size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              Mohd Riyaz
            </span>
            <span className="dev-email" id="dev-email-display">
              <Mail size={11} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              mohdriyaz8209@gmail.com
            </span>
          </div>
        </div>

        {/* Digital Heroes Required CTA */}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-cta-btn"
          id="digital-heroes-cta"
        >
          Built for Digital Heroes
          <ExternalLink size={14} />
        </a>
      </div>
    </header>
  );
}
