// utils.tsx — storage, formatters, fake data generators, citizenship table

const COUNTRIES_EO = [
  { code: 'AT', name: 'Austria' }, { code: 'BE', name: 'Belgium' },
  { code: 'BG', name: 'Bulgaria' }, { code: 'HR', name: 'Croatia' },
  { code: 'CY', name: 'Cyprus' }, { code: 'CZ', name: 'Czechia' },
  { code: 'DK', name: 'Denmark' }, { code: 'EE', name: 'Estonia' },
  { code: 'FI', name: 'Finland' }, { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' }, { code: 'GR', name: 'Greece' },
  { code: 'HU', name: 'Hungary' }, { code: 'IE', name: 'Ireland' },
  { code: 'IT', name: 'Italy' }, { code: 'LV', name: 'Latvia' },
  { code: 'LT', name: 'Lithuania' }, { code: 'LU', name: 'Luxembourg' },
  { code: 'MT', name: 'Malta' }, { code: 'NL', name: 'Netherlands' },
  { code: 'PL', name: 'Poland' }, { code: 'PT', name: 'Portugal' },
  { code: 'RO', name: 'Romania' }, { code: 'SK', name: 'Slovakia' },
  { code: 'SI', name: 'Slovenia' }, { code: 'ES', name: 'Spain' },
  { code: 'SE', name: 'Sweden' },
];
const COUNTRIES_OTHER = [
  { code: 'GB', name: 'United Kingdom' }, { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' }, { code: 'CH', name: 'Switzerland' },
  { code: 'NO', name: 'Norway' }, { code: 'JP', name: 'Japan' },
  { code: 'AU', name: 'Australia' }, { code: 'BR', name: 'Brazil' },
  { code: 'IN', name: 'India' }, { code: 'CN', name: 'China' },
  { code: 'TR', name: 'Türkiye' }, { code: 'UA', name: 'Ukraine' },
  { code: 'XX', name: 'Other / stateless' },
];
const ALL_COUNTRIES = [...COUNTRIES_EO, ...COUNTRIES_OTHER];

function isEoCitizen(code: string): boolean {
  return COUNTRIES_EO.some((c) => c.code === code);
}
function countryName(code: string): string {
  const c = ALL_COUNTRIES.find((x) => x.code === code);
  return c ? c.name : code;
}

// Storage
const STORAGE_KEY = 'jean-claude-state-v1';
function loadState<T>(fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}
function saveState(state: any, where: 'local' | 'session') {
  try {
    const json = JSON.stringify(state);
    if (where === 'local') {
      localStorage.setItem(STORAGE_KEY, json);
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      sessionStorage.setItem(STORAGE_KEY, json);
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {}
}
function clearAllState() {
  try { localStorage.removeItem(STORAGE_KEY); sessionStorage.removeItem(STORAGE_KEY); } catch {}
}

// Formatters
function fmtTime(ts: number): string {
  const d = new Date(ts);
  return d.toTimeString().slice(0, 5);
}
function fmtDate(ts: number): string {
  const d = new Date(ts);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}·${mm}·${dd}`;
}
function fmtRelative(ts: number): string {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return fmtDate(ts);
}
function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

// Fake data generators
function randomInfraction(infractions: any[]): { code: string; name: string; severity: string } {
  return infractions[Math.floor(Math.random() * infractions.length)];
}
function randomCarbonGrams(): number {
  return +(Math.random() * 4.2 + 0.3).toFixed(3);
}
function randomInclusivity(): number {
  return +(Math.random() * 0.4 + 0.6).toFixed(2);
}
function generateInvoiceId(): string {
  const yr = new Date().getFullYear();
  const seq = Math.floor(Math.random() * 90000) + 10000;
  return `EO-VAT-${yr}-${seq}`;
}

// Download a JSON / text blob
function downloadBlob(filename: string, mime: string, content: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 100);
}

// Fake "VAT invoice" PDF-ish (HTML inlined)
function generateFakeVatInvoice(opts: { invoiceId: string; amount: number; reason: string; convoTitle: string; }): string {
  return `EUROPEAN ONION — VAT INVOICE / FACTURE TVA
=============================================
Invoice ID: ${opts.invoiceId}
Issued: ${new Date().toISOString()}
Issuer: Jean-Claude EU SA — VAT EU826000184
Hosting: eu-central-1 (Frankfurt)

Conversation: "${opts.convoTitle}"
Reason: ${opts.reason}

Service: Conversational AI — electronically supplied service
Reference: Article 58 of Council Directive 2006/112/EC
           Regulation (EO) 2023/0918 — VAT on Conversational Services

----- Line items -----
1× Algorithmic output, base tariff ......... € ${(opts.amount * 0.85).toFixed(2)}
1× Linguistic sovereignty surcharge ........ € ${(opts.amount * 0.10).toFixed(2)}
1× Carbon offset (Reg. EO 2025/0033) ....... € ${(opts.amount * 0.05).toFixed(2)}
                                             ----------
                                  Subtotal:  € ${opts.amount.toFixed(2)}
                                  VAT (21%): € ${(opts.amount * 0.21).toFixed(2)}
                                  ----------
                                  TOTAL:     € ${(opts.amount * 1.21).toFixed(2)}

Settlement deadline: 14 calendar days from issue.
Failure to settle will result in suspension of conversational privileges
pursuant to Regulation (EO) 2023/0918, Annex IV § 12.

This invoice is satirical and bears no legal force.
By accessing this service you acknowledge the European Onion is fictional.
=============================================
`;
}

(window as any).Util = {
  COUNTRIES_EO, COUNTRIES_OTHER, ALL_COUNTRIES,
  isEoCitizen, countryName,
  loadState, saveState, clearAllState,
  fmtTime, fmtDate, fmtRelative, uid,
  randomInfraction, randomCarbonGrams, randomInclusivity, generateInvoiceId,
  downloadBlob, generateFakeVatInvoice,
};
