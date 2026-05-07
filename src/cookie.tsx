// cookie.tsx — Cookie banner + 412 trusted regulatory partners modal

const { useState: cookUseState, useMemo: cookUseMemo, useEffect: cookUseEffect } = (window as any).React;

// 412 fictional regulatory partners - generated procedurally
const PARTNER_PREFIXES = ['Bundes', 'Federal', 'European', 'National', 'Office of', 'Agency for', 'Authority on', 'Inter-', 'Pan-Onion', 'Centre for', 'Council of', 'Directorate-General', 'Comité', 'Bureau', 'Direzione', 'Dirección', 'Inspectie', 'Komisja', 'Úřad', 'Tjänsten'];
const PARTNER_DOMAINS = ['Algorithmic Conformity', 'Croissant Standards', 'Linguistic Sovereignty', 'Carbon Verification', 'Inclusivity Auditing', 'Data Subject Wellbeing', 'Cross-Border Cookies', 'Reasonable AI Use', 'Pre-Crime Compliance', 'Reflective Pause Enforcement', 'Joy Quotient Calibration', 'Subsidy Disbursement', 'Notarial Co-signature', 'Digital Twin Reconciliation', 'Cohabitant Verification', 'Banana Curvature', 'Mineral Water Provenance', 'Citizen Telemetry', 'Harmonized Cheese Aging', 'Tax Treaty Adjudication', 'Border Sovereignty', 'Sock Pairing', 'Olive Oil Authenticity', 'Pre-flight Ethical Review', 'Voluntary Conformity', 'Mandatory Voluntary Compliance'];
const PARTNER_SUFFIXES = ['Authority', 'Agency', 'Commission', 'Office', 'Bureau', 'Council', 'Board', 'Tribunal', 'Service', 'Centre', 'Observatory', 'Watch', 'Forum', 'Panel', 'Directorate', 'Inspectorate'];
const PARTNER_COUNTRIES = ['EU', 'EU', 'EU', 'EO', 'EO', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'];

function genPartners(count: number) {
  // Deterministic-ish generation using a seed
  const out: { id: number; name: string; country: string; purpose: string }[] = [];
  const seed = 412;
  for (let i = 0; i < count; i++) {
    const r = (n: number, s: number) => Math.floor(((Math.sin(seed + i * (s + 1)) + 1) / 2) * n);
    const prefix = PARTNER_PREFIXES[r(PARTNER_PREFIXES.length, 1)];
    const domain = PARTNER_DOMAINS[r(PARTNER_DOMAINS.length, 2)];
    const suffix = PARTNER_SUFFIXES[r(PARTNER_SUFFIXES.length, 3)];
    const country = PARTNER_COUNTRIES[r(PARTNER_COUNTRIES.length, 4)];
    out.push({
      id: i + 1,
      name: `${prefix} ${domain} ${suffix}`,
      country,
      purpose: PARTNER_DOMAINS[r(PARTNER_DOMAINS.length, 5)],
    });
  }
  return out;
}

function CookieBanner({ onAccept, onReject, onCustomize, t }: any) {
  const { ComplianceMascot } = (window as any).Components;
  return (
    <div className="jc-cookie-overlay">
      <div className="jc-cookie-banner">
        <ComplianceMascot width={92} />
        <div className="jc-cookie-text">
          <h2>{t('cookieTitle')}</h2>
          <p style={{ margin: '4px 0', fontStyle: 'italic', color: '#404040' }}>
            {t('cookieBody')}
          </p>
          <p style={{ margin: '8px 0 0', fontSize: 11, color: '#9a9a9a' }}>
            Pursuant to Directive 2002/58/EC Art. 5(3) and Regulation (EO) 2025/0451 — Schengen-Wide Cookie Equivalence.
          </p>
        </div>
        <div className="jc-cookie-buttons">
          <button className="jc-cookie-btn primary" onClick={onAccept}>{t('acceptCookies')}</button>
          <button className="jc-cookie-btn secondary" onClick={onReject}>{t('rejectAll')}</button>
          <button className="jc-cookie-btn secondary" onClick={onCustomize}>{t('customize')}</button>
        </div>
      </div>
    </div>
  );
}

function PartnersModal({ onClose, onAcceptAll, onRejectAll, t }: any) {
  const partners = cookUseMemo(() => genPartners(412), []);
  const [search, setSearch] = cookUseState('');
  const [accepted, setAccepted] = cookUseState<Record<number, boolean>>({});

  const filtered = partners.filter((p: any) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.country.toLowerCase().includes(search.toLowerCase())
  );
  const acceptedCount = Object.values(accepted).filter(Boolean).length;

  const toggleAll = () => {
    const all: Record<number, boolean> = {};
    partners.forEach((p: any) => { all[p.id] = true; });
    setAccepted(all);
  };
  const clearAll = () => setAccepted({});

  return (
    <div className="jc-modal-overlay">
      <div className="jc-modal" style={{ maxWidth: 820 }}>
        <div className="jc-modal-header">
          <div className="jc-modal-title">
            <span style={{ background: '#003399', color: 'white', padding: '4px 8px', borderRadius: 3, fontSize: 11 }}>412</span>
            Customize trusted regulatory partners
          </div>
          <button className="jc-close-btn" onClick={onClose}>×</button>
        </div>
        <div style={{ padding: '8px 18px', borderBottom: '1px solid var(--rule)', display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search 412 partners..."
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
            style={{ flex: 1, padding: '6px 10px', border: '1px solid var(--rule)', borderRadius: 4, fontSize: 12 }}
          />
          <button className="jc-btn" onClick={toggleAll}>Accept all</button>
          <button className="jc-btn" onClick={clearAll}>Clear</button>
          <span style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'monospace' }}>{acceptedCount}/412</span>
        </div>
        <div className="jc-modal-body" style={{ padding: 0 }}>
          <table className="jc-table">
            <thead>
              <tr>
                <th style={{ width: 50 }}></th>
                <th style={{ width: 60 }}>#</th>
                <th>Partner</th>
                <th style={{ width: 70 }}>Country</th>
                <th>Stated purpose</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 200).map((p: any) => (
                <tr key={p.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={!!accepted[p.id]}
                      onChange={() => setAccepted({ ...accepted, [p.id]: !accepted[p.id] })}
                    />
                  </td>
                  <td className="jc-mono jc-small">{String(p.id).padStart(3, '0')}</td>
                  <td>{p.name}</td>
                  <td className="jc-mono jc-small">{p.country}</td>
                  <td className="jc-small">{p.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length > 200 && (
            <div style={{ padding: 12, fontSize: 11, color: 'var(--ink-3)', textAlign: 'center' }}>
              Showing 200 of {filtered.length} matching partners. Refine your search to see more.
            </div>
          )}
        </div>
        <div className="jc-modal-footer">
          <button className="jc-btn" onClick={onRejectAll}>Reject all</button>
          <button className="jc-btn primary" onClick={() => onAcceptAll(accepted)}>
            Save preferences ({acceptedCount} accepted)
          </button>
        </div>
      </div>
    </div>
  );
}

(window as any).Cookie = { CookieBanner, PartnersModal };
