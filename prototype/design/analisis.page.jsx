import { useState } from 'react';

export const fonts = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
];

export const css = `
*, *::before, *::after {
  box-sizing: border-box;
}

.analisis-page {
  width: 100%;
  max-width: var(--container-phone);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4) calc(var(--space-20) + var(--space-5) + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.analisis-hero {
  position: relative;
  overflow: hidden;
  padding: var(--space-5);
  box-shadow: 0 18px 32px -20px color-mix(in srgb, var(--color-primary-active) 85%, transparent);
}
.analisis-hero::after {
  content: "";
  position: absolute;
  top: -76px;
  right: -64px;
  width: 196px;
  height: 196px;
  border-radius: var(--radius-pill);
  background: var(--color-hero-panel);
  opacity: 0.6;
  pointer-events: none;
}
.analisis-hero > * {
  position: relative;
  z-index: 1;
}
.analisis-hero-amount {
  font-family: var(--font-display);
  font-size: var(--text-amount);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.analisis-alert iconify-icon {
  flex-shrink: 0;
  margin-top: 1px;
}

.analisis-month {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1);
  border-radius: var(--radius-pill);
  background: var(--color-hero-panel);
  border: 1px solid var(--color-hero-panel-border);
}
.analisis-month-label {
  min-width: 60px;
  text-align: center;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-canvas);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
  white-space: nowrap;
}
.analisis-month-btn {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-hero-panel);
  color: var(--color-on-primary);
  font-size: var(--text-body-sm);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control);
}
.analisis-month-btn:hover {
  background: var(--color-hero-panel-border);
  color: var(--color-canvas);
}
.analisis-month-btn:active {
  background: var(--color-hero-track);
  color: var(--color-canvas);
}
.analisis-month-btn:focus-visible {
  outline: 2px solid var(--color-lime);
  outline-offset: 2px;
}
.analisis-month-btn:disabled {
  color: var(--color-on-primary);
  opacity: 0.4;
  cursor: not-allowed;
}
.analisis-month-btn:disabled:hover {
  background: var(--color-hero-panel);
  color: var(--color-on-primary);
}

.analisis-status {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  padding: var(--spacing-2) var(--space-2);
  border-radius: var(--radius-pill);
  font-size: var(--text-2xs);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-tight);
  white-space: nowrap;
}

.analisis-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-heading);
  color: var(--color-text);
}

.analisis-cat-body {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
.analisis-donut-wrap {
  position: relative;
  flex-shrink: 0;
  width: 118px;
  height: 118px;
}
.analisis-donut-seg {
  transition: opacity var(--duration-control) var(--ease-control);
}
.analisis-donut-seg.is-dim {
  opacity: 0.22;
}
.analisis-donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  text-align: center;
  pointer-events: none;
}
.analisis-legend {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  flex: 1;
  min-width: 0;
}
.analisis-leg {
  display: flex;
  align-items: center;
  gap: var(--spacing-6);
  width: 100%;
  padding: var(--spacing-6) var(--space-1);
  border: 0;
  border-radius: var(--radius-xs);
  background: var(--color-canvas);
  color: var(--color-text);
  text-align: left;
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control);
}
.analisis-leg:hover {
  background: var(--color-surface-muted);
}
.analisis-leg[aria-pressed="true"] {
  background: var(--color-positive-soft);
}
.analisis-leg:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 0;
}
.analisis-leg-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
}
.analisis-leg-name {
  flex: 1;
  min-width: 0;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-snug);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.analisis-leg-amount {
  flex-shrink: 0;
  font-size: var(--text-2xs);
  font-weight: var(--weight-bold);
  font-variant-numeric: tabular-nums;
  letter-spacing: var(--tracking-heading);
  line-height: var(--leading-snug);
  white-space: nowrap;
}
.analisis-leg-pct {
  flex-shrink: 0;
  width: 28px;
  text-align: right;
  font-size: var(--text-2xs);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
  line-height: var(--leading-snug);
}

.analisis-bars {
  display: flex;
  align-items: flex-end;
  gap: var(--space-1);
  height: 128px;
  padding-top: var(--space-1);
  border-bottom: 1px solid var(--color-border-subtle);
}
.analisis-bar {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-xs) var(--radius-xs) 0 0;
  background: var(--color-primary);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control);
}
.analisis-bar:hover {
  background: var(--color-primary-active);
}
.analisis-bar[aria-pressed="true"] {
  background: var(--color-text);
}
.analisis-bar:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.analisis-xaxis {
  display: flex;
  justify-content: space-between;
  font-size: var(--text-2xs);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
  line-height: var(--leading-snug);
}

.analisis-nav {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(var(--space-3) + env(safe-area-inset-bottom, 0px));
  z-index: 30;
  display: flex;
  justify-content: center;
  padding: 0 var(--space-4);
  pointer-events: none;
}
.analisis-nav-inner {
  pointer-events: auto;
  width: 100%;
  max-width: calc(var(--container-phone) - 32px);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-1);
  padding: var(--space-1);
  background: var(--color-canvas);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-panel);
  box-shadow: var(--shadow-card-hover);
}
.analisis-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  min-height: 54px;
  padding: var(--space-1) var(--spacing-2);
  border-radius: var(--radius-card);
  color: var(--color-text-muted);
  text-decoration: none;
  font-size: var(--text-2xs);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-tight);
  transition: color var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control);
}
.analisis-nav-item:hover {
  color: var(--color-text);
  background: var(--color-surface-muted);
}
.analisis-nav-item[aria-current="page"] {
  color: var(--color-primary);
  background: var(--color-positive-soft);
  font-weight: var(--weight-bold);
}
.analisis-nav-item:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.analisis-nav-icon {
  display: grid;
  place-items: center;
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}

@media (max-width: 359px) {
  .analisis-page {
    padding-left: var(--space-3);
    padding-right: var(--space-3);
  }
  .analisis-hero {
    padding: var(--space-4);
  }
  .analisis-hero-amount {
    font-size: var(--text-heading-sm);
  }
  .analisis-month-btn {
    width: 28px;
    height: 28px;
  }
  .analisis-month-label {
    min-width: 52px;
  }
  .analisis-cat-body {
    flex-direction: column;
    align-items: stretch;
  }
  .analisis-donut-wrap {
    align-self: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .analisis-month-btn,
  .analisis-donut-seg,
  .analisis-leg,
  .analisis-bar,
  .analisis-nav-item {
    transition: none;
  }
}
`;

const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const CATEGORY = {
  food: { label: 'Makan', icon: 'lucide:utensils', color: 'var(--color-yellow)' },
  transport: { label: 'Transport', icon: 'lucide:bus-front', color: 'var(--color-blue)' },
  shopping: { label: 'Belanja', icon: 'lucide:shopping-bag', color: 'var(--color-pink)' },
  bills: { label: 'Tagihan', icon: 'lucide:receipt-text', color: 'var(--color-turquoise)' },
  fun: { label: 'Hiburan', icon: 'lucide:gamepad-2', color: 'var(--color-violet)' },
  other: { label: 'Lainnya', icon: 'lucide:ellipsis', color: 'var(--color-border)' },
};

const NOV_PATTERN = [3, 2, 4, 3, 5, 4, 2, 3, 6, 4, 3, 5, 4, 2, 3, 4, 7, 5, 3, 4, 6, 3, 2, 4, 5, 8, 4, 3, 6, 5];
const OKT_PATTERN = [4, 3, 5, 4, 3, 6, 4, 3, 5, 7, 4, 3, 5, 4, 6, 3, 4, 5, 8, 4, 3, 5, 6, 4, 3, 5, 7, 4, 5, 3, 6];

function makeDaily(pattern, target) {
  const count = pattern.length;
  const weighted = pattern.map((value, index) => value * 1000 + ((index * 37) % 11) * 4000);
  const sum = weighted.reduce((total, value) => total + value, 0);
  const scaled = weighted.map((value) => Math.round((value / sum) * target / 1000) * 1000);
  const diff = target - scaled.reduce((total, value) => total + value, 0);
  scaled[count - 1] += diff;
  return scaled;
}

const MONTH_DATA = [
  {
    key: '2026-12',
    income: 7500000,
    expense: 4260000,
    days: 15,
    daily: [65000, 1250000, 255000, 230000, 175000, 370000, 585000, 48000, 535000, 92000, 116000, 117000, 125000, 175000, 122000],
    categories: [
      { id: 'bills', amount: 1660000 },
      { id: 'shopping', amount: 1262000 },
      { id: 'transport', amount: 645000 },
      { id: 'food', amount: 545000 },
      { id: 'fun', amount: 148000 },
    ],
  },
  {
    key: '2026-11',
    income: 6200000,
    expense: 5456000,
    days: 30,
    daily: makeDaily(NOV_PATTERN, 5456000),
    categories: [
      { id: 'bills', amount: 2180000 },
      { id: 'shopping', amount: 1180000 },
      { id: 'food', amount: 860000 },
      { id: 'transport', amount: 590000 },
      { id: 'fun', amount: 390000 },
      { id: 'other', amount: 256000 },
    ],
  },
  {
    key: '2026-10',
    income: 6000000,
    expense: 6320000,
    days: 31,
    daily: makeDaily(OKT_PATTERN, 6320000),
    categories: [
      { id: 'bills', amount: 2450000 },
      { id: 'shopping', amount: 1520000 },
      { id: 'food', amount: 940000 },
      { id: 'transport', amount: 610000 },
      { id: 'fun', amount: 500000 },
      { id: 'other', amount: 300000 },
    ],
  },
];

function formatNumber(value) {
  return String(Math.round(Math.abs(value))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function rupiah(value) {
  return (value < 0 ? '\u2212' : '') + 'Rp' + formatNumber(value);
}

function formatCompact(value) {
  if (value >= 1000000) return 'Rp' + (value / 1000000).toFixed(2).replace('.', ',') + 'jt';
  return rupiah(value);
}

function monthLabel(key) {
  const parts = key.split('-').map(Number);
  return MONTH_NAMES[parts[1] - 1] + ' ' + parts[0];
}

function shortMonthLabel(key) {
  const parts = key.split('-').map(Number);
  return SHORT_MONTHS[parts[1] - 1] + ' ' + parts[0];
}

function peakOf(daily) {
  let bestIndex = 0;
  daily.forEach((value, index) => {
    if (value > daily[bestIndex]) bestIndex = index;
  });
  return bestIndex;
}

export default function Page() {
  const [monthKey, setMonthKey] = useState(MONTH_DATA[0].key);
  const [activeCat, setActiveCat] = useState(null);
  const [activeDay, setActiveDay] = useState(peakOf(MONTH_DATA[0].daily) + 1);

  const monthIndex = MONTH_DATA.findIndex((item) => item.key === monthKey);
  const month = MONTH_DATA[monthIndex];
  const olderMonth = MONTH_DATA[monthIndex + 1];
  const newerMonth = MONTH_DATA[monthIndex - 1];
  const monthShort = shortMonthLabel(month.key);
  const monthIdx = Number(month.key.split('-')[1]) - 1;

  const sisa = month.income - month.expense;
  const ratio = month.income > 0 ? month.expense / month.income : month.expense > 0 ? 2 : 0;
  const pct = Math.round(ratio * 100);
  const level = ratio > 1 ? 'over' : ratio >= 0.8 ? 'warn' : 'safe';
  const statusLabel = level === 'over' ? 'Boncos' : level === 'warn' ? 'Waspada' : 'Aman';
  const statusFill = level === 'over' ? 'var(--color-hero-danger)' : level === 'warn' ? 'var(--color-hero-warning)' : 'var(--color-lime)';
  const expenseFill = level === 'over' ? 'var(--color-hero-danger)' : 'var(--color-pink)';
  const alertTitle = level === 'over' ? 'Boncos bulan ini' : 'Awas boncos!';
  const alertMessage = level === 'over'
    ? 'Pengeluaran ' + rupiah(-sisa) + ' lebih besar dari pemasukan. Yuk rem pengeluaran mulai sekarang.'
    : 'Pengeluaran sudah ' + pct + '% dari pemasukan bulan ini. Sisa ' + rupiah(sisa) + ' — jaga sampai akhir bulan.';

  const maxFlow = Math.max(month.income, month.expense, 1);
  const incomeWidth = Math.max(3, Math.round((month.income / maxFlow) * 100));
  const expenseWidth = Math.max(3, Math.round((month.expense / maxFlow) * 100));

  const avgPerDay = Math.round(month.expense / month.days);
  const peakIdx = peakOf(month.daily);
  const peakDay = peakIdx + 1;
  const peakAmount = month.daily[peakIdx];
  const maxDaily = Math.max(peakAmount, 1);
  const activeValue = month.daily[activeDay - 1] !== undefined ? month.daily[activeDay - 1] : 0;
  const dayCount = month.daily.length;
  const xTicks = dayCount > 1
    ? [1, Math.round(dayCount / 3), Math.round((2 * dayCount) / 3), dayCount]
    : [1];

  const segments = [];
  let offset = 0;
  month.categories.forEach((cat) => {
    const exact = (cat.amount / month.expense) * 100;
    segments.push({ id: cat.id, amount: cat.amount, exact: exact, offset: offset });
    offset += exact;
  });
  const topCategory = segments.reduce((best, seg) => (seg.amount > best.amount ? seg : best), segments[0]);
  const activeSegment = activeCat ? segments.find((seg) => seg.id === activeCat) : null;

  function changeMonth(nextKey) {
    const next = MONTH_DATA.find((item) => item.key === nextKey);
    if (!next) return;
    setMonthKey(nextKey);
    setActiveDay(peakOf(next.daily) + 1);
    setActiveCat(null);
  }

  return (
    <div
      data-node-id="analisis-root"
      style={{
        minHeight: '100dvh',
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div className="analisis-page">
        <header data-node-id="analisis-header" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', paddingTop: 'var(--space-1)' }}>
          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-heading-sm)',
              fontWeight: 'var(--weight-medium)',
              lineHeight: 'var(--leading-tight)',
              letterSpacing: 'var(--tracking-heading)',
              color: 'var(--color-text)',
            }}
          >
            Analisis
          </h1>
          <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-regular)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            Ke mana uangmu pergi, dalam satu layar.
          </p>
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <section
            className="analisis-hero"
            data-node-id="analisis-hero"
            aria-label="Perbandingan pemasukan dan pengeluaran"
            style={{
              background: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
              borderRadius: 'var(--radius-panel)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-4)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <iconify-icon icon="lucide:chart-pie" aria-hidden="true" style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-lime)' }}></iconify-icon>
                <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-label)', lineHeight: 'var(--leading-snug)' }}>
                  Analisis bulanan
                </span>
              </div>
              <div className="analisis-month" role="group" aria-label="Pilih bulan analisis" data-node-id="analisis-month-switch">
                <button
                  type="button"
                  className="analisis-month-btn"
                  aria-label="Lihat bulan sebelumnya"
                  disabled={!olderMonth}
                  onClick={() => olderMonth && changeMonth(olderMonth.key)}
                  data-action="prev-month"
                >
                  <iconify-icon icon="lucide:chevron-left" aria-hidden="true"></iconify-icon>
                </button>
                <span className="analisis-month-label" aria-live="polite">{monthShort}</span>
                <button
                  type="button"
                  className="analisis-month-btn"
                  aria-label="Lihat bulan berikutnya"
                  disabled={!newerMonth}
                  onClick={() => newerMonth && changeMonth(newerMonth.key)}
                  data-action="next-month"
                >
                  <iconify-icon icon="lucide:chevron-right" aria-hidden="true"></iconify-icon>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }} data-node-id="analisis-compare">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-6)', fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                    <iconify-icon icon="lucide:arrow-down-left" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-lime)' }}></iconify-icon>
                    <span>Pemasukan</span>
                  </span>
                  <span style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--weight-bold)', color: 'var(--color-canvas)', fontVariantNumeric: 'tabular-nums', letterSpacing: 'var(--tracking-heading)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                    {rupiah(month.income)}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={incomeWidth}
                  aria-label={'Porsi pemasukan ' + monthLabel(month.key)}
                  style={{ height: 10, borderRadius: 'var(--radius-pill)', background: 'var(--color-hero-track)', overflow: 'hidden' }}
                >
                  <div style={{ height: '100%', width: incomeWidth + '%', borderRadius: 'var(--radius-pill)', background: 'var(--color-lime)' }}></div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-6)', fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                    <iconify-icon icon="lucide:arrow-up-right" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-pink)' }}></iconify-icon>
                    <span>Pengeluaran</span>
                  </span>
                  <span style={{ fontSize: 'var(--text-md)', fontWeight: 'var(--weight-bold)', color: 'var(--color-canvas)', fontVariantNumeric: 'tabular-nums', letterSpacing: 'var(--tracking-heading)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                    {rupiah(month.expense)}
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={expenseWidth}
                  aria-label={'Porsi pengeluaran ' + monthLabel(month.key)}
                  style={{ height: 10, borderRadius: 'var(--radius-pill)', background: 'var(--color-hero-track)', overflow: 'hidden' }}
                >
                  <div style={{ height: '100%', width: expenseWidth + '%', borderRadius: 'var(--radius-pill)', background: expenseFill }}></div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 'var(--space-3)', borderTop: '1px solid var(--color-hero-panel-border)', paddingTop: 'var(--space-4)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                  {sisa < 0 ? 'Kurang bulan ini' : 'Sisa uang bulan ini'}
                </span>
                <span className="analisis-hero-amount" style={{ color: sisa < 0 ? 'var(--color-pink)' : 'var(--color-lime)' }}>
                  {rupiah(sisa)}
                </span>
              </div>
              <span className="analisis-status" style={{ background: statusFill, color: 'var(--color-text)' }}>{statusLabel}</span>
            </div>

            {level !== 'safe' ? (
              <div
                className="analisis-alert"
                role="status"
                data-node-id="analisis-boncos-alert"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-2)',
                  background: level === 'over' ? 'var(--color-danger-soft)' : 'var(--color-warning-soft)',
                  color: level === 'over' ? 'var(--color-danger)' : 'var(--color-warning-strong)',
                  borderRadius: 'var(--radius-control)',
                  padding: 'var(--space-3)',
                }}
              >
                <iconify-icon icon="lucide:triangle-alert" aria-hidden="true" style={{ fontSize: 'var(--text-body-lg)' }}></iconify-icon>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                  <span style={{ fontSize: 'var(--text-label-md)', fontWeight: 'var(--weight-bold)', lineHeight: 'var(--leading-snug)' }}>{alertTitle}</span>
                  <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', lineHeight: 'var(--leading-normal)' }}>{alertMessage}</span>
                </div>
              </div>
            ) : null}
          </section>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-3)' }} data-node-id="analisis-stats">
            <div
              style={{
                background: 'var(--color-canvas)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-4)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-6)' }}>
                <iconify-icon icon="lucide:calendar-days" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-primary)', flexShrink: 0 }}></iconify-icon>
                <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  Rata-rata/hari
                </span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {rupiah(avgPerDay)}
              </span>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                dari {month.days} hari
              </span>
            </div>
            <div
              style={{
                background: 'var(--color-canvas)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-4)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-6)' }}>
                <iconify-icon icon="lucide:flame" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-danger)', flexShrink: 0 }}></iconify-icon>
                <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  Hari terboros
                </span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {peakDay + ' ' + SHORT_MONTHS[monthIdx]}
              </span>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', fontVariantNumeric: 'tabular-nums', lineHeight: 'var(--leading-snug)' }}>
                {rupiah(peakAmount)}
              </span>
            </div>
          </div>

          <section
            data-node-id="analisis-category-card"
            aria-labelledby="analisis-cat-title"
            style={{
              background: 'var(--color-canvas)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-panel)',
              padding: 'var(--space-5)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-4)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
              <h2 id="analisis-cat-title" className="analisis-title">Pengeluaran per Kategori</h2>
            </div>

            <div className="analisis-cat-body">
              <div className="analisis-donut-wrap">
                <svg viewBox="0 0 120 120" width="118" height="118" role="img" aria-label={'Grafik donut pengeluaran per kategori ' + monthLabel(month.key)}>
                  <circle cx="60" cy="60" r="46" fill="none" strokeWidth="15" style={{ stroke: 'var(--color-border-subtle)' }} />
                  {segments.map((seg) => {
                    const dash = Math.max(seg.exact - 1.4, 0.4);
                    const dimmed = activeCat !== null && activeCat !== seg.id;
                    return (
                      <circle
                        key={seg.id}
                        cx="60"
                        cy="60"
                        r="46"
                        fill="none"
                        strokeWidth="15"
                        pathLength={100}
                        strokeDasharray={dash + ' ' + (100 - dash)}
                        strokeDashoffset={-(seg.offset + 0.7)}
                        transform="rotate(-90 60 60)"
                        className={dimmed ? 'analisis-donut-seg is-dim' : 'analisis-donut-seg'}
                        style={{ stroke: CATEGORY[seg.id].color }}
                      ></circle>
                    );
                  })}
                </svg>
                <div className="analisis-donut-center" aria-hidden="true">
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', color: 'var(--color-text)', lineHeight: 'var(--leading-tight)', whiteSpace: 'nowrap' }}>
                    {activeSegment ? Math.round(activeSegment.exact) + '%' : formatCompact(month.expense)}
                  </span>
                  <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', letterSpacing: 'var(--tracking-label)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                    {activeSegment ? CATEGORY[activeSegment.id].label : 'Total'}
                  </span>
                </div>
              </div>

              <div className="analisis-legend" role="group" aria-label="Rincian pengeluaran per kategori">
                {segments.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    className="analisis-leg"
                    aria-pressed={activeCat === seg.id}
                    onClick={() => setActiveCat((prev) => (prev === seg.id ? null : seg.id))}
                    data-action={'legend-' + seg.id}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    <span className="analisis-leg-dot" style={{ background: CATEGORY[seg.id].color }} aria-hidden="true"></span>
                    <span className="analisis-leg-name">{CATEGORY[seg.id].label}</span>
                    <span className="analisis-leg-amount">{rupiah(seg.amount)}</span>
                    <span className="analisis-leg-pct">{Math.round(seg.exact)}%</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              data-node-id="analisis-insight"
              style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', background: 'var(--color-surface-muted)', borderRadius: 'var(--radius-control)', padding: 'var(--space-3)' }}
            >
              <iconify-icon icon="lucide:lightbulb" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-warning)', flexShrink: 0, marginTop: 1 }}></iconify-icon>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text)', lineHeight: 'var(--leading-normal)' }}>
                {topCategory
                  ? CATEGORY[topCategory.id].label + ' jadi pos terbesar bulan ini: ' + rupiah(topCategory.amount) + ' (' + Math.round(topCategory.exact) + '%).'
                  : 'Belum ada pengeluaran bulan ini.'}
              </span>
            </div>
          </section>

          <section
            data-node-id="analisis-trend-card"
            aria-labelledby="analisis-trend-title"
            style={{
              background: 'var(--color-canvas)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-panel)',
              padding: 'var(--space-5)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
              <h2 id="analisis-trend-title" className="analisis-title">Tren Harian</h2>
              <span
                data-node-id="analisis-trend-active"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-6)',
                  height: 30,
                  padding: '0 var(--space-3)',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--color-surface-muted)',
                  border: '1px solid var(--color-border-subtle)',
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 'var(--weight-bold)',
                  color: 'var(--color-text)',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: 'var(--tracking-label)',
                  lineHeight: 'var(--leading-solid)',
                  whiteSpace: 'nowrap',
                }}
              >
                {activeDay + ' ' + SHORT_MONTHS[monthIdx] + ' · ' + rupiah(activeValue)}
              </span>
            </div>

            <div className="analisis-bars" role="group" aria-label={'Grafik pengeluaran harian ' + monthLabel(month.key)}>
              {month.daily.map((value, index) => {
                const day = index + 1;
                const height = Math.max(4, Math.round((value / maxDaily) * 100));
                return (
                  <button
                    key={day}
                    type="button"
                    className="analisis-bar"
                    style={{ height: height + '%' }}
                    aria-pressed={activeDay === day}
                    aria-label={'Tanggal ' + day + ' ' + MONTH_NAMES[monthIdx] + ': ' + rupiah(value)}
                    onClick={() => setActiveDay(day)}
                    data-action={'bar-day-' + day}
                  ></button>
                );
              })}
            </div>
            <div className="analisis-xaxis" aria-hidden="true">
              {xTicks.map((tick) => <span key={tick}>{tick}</span>)}
            </div>
          </section>

          <p style={{ margin: 0, textAlign: 'center', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            CatatDuit · Tiga ketukan, boncos terhindar.
          </p>
        </main>
      </div>

      <nav className="analisis-nav" data-node-id="analisis-bottom-nav" aria-label="Navigasi utama">
        <div className="analisis-nav-inner">
          <a href="#/catat" className="analisis-nav-item" data-action="nav-catat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="analisis-nav-icon"><iconify-icon icon="lucide:notebook-pen" aria-hidden="true"></iconify-icon></span>
            <span>Catat</span>
          </a>
          <a href="#/riwayat" className="analisis-nav-item" data-action="nav-riwayat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="analisis-nav-icon"><iconify-icon icon="lucide:history" aria-hidden="true"></iconify-icon></span>
            <span>Riwayat</span>
          </a>
          <a href="#/analisis" className="analisis-nav-item" aria-current="page" data-action="nav-analisis" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="analisis-nav-icon"><iconify-icon icon="lucide:chart-pie" aria-hidden="true"></iconify-icon></span>
            <span>Analisis</span>
          </a>
          <a href="#/pengaturan" className="analisis-nav-item" data-action="nav-pengaturan" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="analisis-nav-icon"><iconify-icon icon="lucide:settings" aria-hidden="true"></iconify-icon></span>
            <span>Pengaturan</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
