import { useEffect, useRef, useState } from 'react';

export const fonts = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
];

export const css = `
*, *::before, *::after {
  box-sizing: border-box;
}

.pengaturan-page {
  width: 100%;
  max-width: var(--container-phone);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4) calc(var(--space-20) + var(--space-5) + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
@media (max-width: 359px) {
  .pengaturan-page {
    padding-left: var(--space-3);
    padding-right: var(--space-3);
  }
}

.pengaturan-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-heading);
  color: var(--color-text);
}

.pengaturan-soft-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-6);
  flex-shrink: 0;
  height: 36px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-pill);
  background: var(--color-canvas);
  color: var(--color-text);
  font-size: var(--text-label-sm);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-solid);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), border-color var(--duration-control) var(--ease-control);
}
.pengaturan-soft-btn:hover {
  background: var(--color-surface-muted);
  border-color: var(--color-border);
}
.pengaturan-soft-btn:active {
  background: var(--color-border-subtle);
}
.pengaturan-soft-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.pengaturan-soft-btn iconify-icon {
  font-size: var(--text-body-sm);
  color: var(--color-primary);
}

.pengaturan-switch {
  position: relative;
  width: 52px;
  height: 30px;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-border);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control);
}
.pengaturan-switch[aria-checked="true"] {
  background: var(--color-primary);
}
.pengaturan-switch:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.pengaturan-switch-knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-pill);
  background: var(--color-canvas);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--color-text) 28%, transparent);
  transition: transform var(--duration-control) var(--ease-control);
}
.pengaturan-switch[aria-checked="true"] .pengaturan-switch-knob {
  transform: translateX(22px);
}

.pengaturan-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: 48px;
  padding: 0 var(--space-4);
  border: 0;
  border-radius: var(--radius-card);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-solid);
  white-space: nowrap;
  cursor: pointer;
  transition: transform var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.pengaturan-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.pengaturan-btn iconify-icon {
  flex-shrink: 0;
  font-size: var(--text-body-md);
}
.pengaturan-btn--primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
  box-shadow: 0 10px 18px -12px color-mix(in srgb, var(--color-primary) 70%, transparent);
}
.pengaturan-btn--primary:hover {
  transform: perspective(1200px) translateZ(14px);
  box-shadow: 0 14px 22px -12px color-mix(in srgb, var(--color-primary) 78%, transparent);
}
.pengaturan-btn--primary:active {
  transform: perspective(1200px) translateZ(-14px);
  background: var(--color-primary-active);
}
.pengaturan-btn--primary:disabled {
  background: var(--color-surface-muted);
  color: var(--color-text-disabled);
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
}
.pengaturan-btn--soft {
  background: var(--color-surface-muted);
  color: var(--color-text);
}
.pengaturan-btn--soft:hover {
  background: var(--color-border-subtle);
}
.pengaturan-btn--soft:active {
  background: var(--color-border);
}

.pengaturan-dialog {
  width: min(358px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  margin: auto;
  padding: var(--space-5);
  border: 0;
  border-radius: var(--radius-panel);
  background: var(--color-canvas);
  color: var(--color-text);
  font-family: var(--font-sans);
  box-shadow: 0 24px 48px -16px color-mix(in srgb, var(--color-text) 40%, transparent);
}
.pengaturan-dialog::backdrop {
  background: color-mix(in srgb, var(--color-text) 55%, transparent);
}
.pengaturan-dialog-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.pengaturan-dialog-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-heading);
  color: var(--color-text);
}
.pengaturan-dialog-desc {
  margin: 0;
  font-size: var(--text-body-sm);
  color: var(--color-text-muted);
  line-height: var(--leading-normal);
}
.pengaturan-icon-btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: var(--text-body-md);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control);
}
.pengaturan-icon-btn:hover {
  background: var(--color-border-subtle);
  color: var(--color-text);
}
.pengaturan-icon-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.pengaturan-label {
  display: block;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
}
.pengaturan-hint {
  margin: 0;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-medium);
  color: var(--color-text-muted);
  line-height: var(--leading-normal);
}
.pengaturan-error {
  margin: 0;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-snug);
  color: var(--color-danger);
}
.pengaturan-input {
  display: block;
  width: 100%;
  height: 48px;
  padding: 0 var(--space-4);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: var(--text-body-md);
  font-weight: var(--weight-regular);
  line-height: var(--leading-normal);
  transition: border-color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.pengaturan-input::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}
.pengaturan-input:hover {
  border-color: var(--color-border);
}
.pengaturan-input:focus-visible {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.pengaturan-date {
  height: 44px;
  padding: 0 var(--space-3);
  font-size: var(--text-label-md);
  font-variant-numeric: tabular-nums;
}

.pengaturan-seg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-control);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.pengaturan-seg:hover {
  color: var(--color-text);
}
.pengaturan-seg[aria-pressed="true"] {
  background: var(--color-canvas);
  color: var(--color-text);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--color-text) 10%, transparent), 0 0 0 1px var(--color-border-subtle);
  cursor: default;
}
.pengaturan-seg:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.pengaturan-amount {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 56px;
  padding: 0 var(--space-4);
  background: var(--color-surface);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-card);
  transition: border-color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.pengaturan-amount:hover {
  border-color: var(--color-border);
}
.pengaturan-amount:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.pengaturan-amount.has-error {
  border-color: var(--color-danger);
}
.pengaturan-amount.has-error:focus-within {
  border-color: var(--color-danger);
  box-shadow: 0 0 0 4px var(--color-danger-soft);
}
.pengaturan-amount-currency {
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  line-height: var(--leading-solid);
}
.pengaturan-amount-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: none;
  background: var(--color-surface);
  color: var(--color-text);
  font-family: var(--font-display);
  font-size: var(--text-heading-sm);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-heading);
  line-height: var(--leading-tight);
  font-variant-numeric: tabular-nums;
}
.pengaturan-amount-input::placeholder {
  color: var(--color-text-subtle);
  opacity: 1;
}

.pengaturan-presets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.pengaturan-preset {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 var(--space-3);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-solid);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), border-color var(--duration-control) var(--ease-control);
}
.pengaturan-preset:hover {
  border-color: var(--color-border);
  color: var(--color-text);
}
.pengaturan-preset[aria-pressed="true"] {
  background: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-lime);
  cursor: default;
}
.pengaturan-preset:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.pengaturan-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2);
}

.pengaturan-nav {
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
.pengaturan-nav-inner {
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
.pengaturan-nav-item {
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
.pengaturan-nav-item:hover {
  color: var(--color-text);
  background: var(--color-surface-muted);
}
.pengaturan-nav-item[aria-current="page"] {
  color: var(--color-primary);
  background: var(--color-positive-soft);
  font-weight: var(--weight-bold);
}
.pengaturan-nav-item:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.pengaturan-nav-icon {
  display: grid;
  place-items: center;
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}

.pengaturan-toast {
  position: fixed;
  left: 50%;
  bottom: calc(var(--space-20) + var(--space-3) + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 40;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: max-content;
  max-width: min(342px, calc(100vw - 32px));
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-pill);
  background: var(--color-text);
  color: var(--color-canvas);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-snug);
  box-shadow: 0 16px 32px -12px color-mix(in srgb, var(--color-text) 50%, transparent);
  animation: pengaturanToastIn var(--duration-control) var(--ease-control);
}
.pengaturan-toast iconify-icon {
  flex-shrink: 0;
  font-size: var(--text-body-lg);
  color: var(--color-lime);
}
@keyframes pengaturanToastIn {
  from {
    opacity: 0;
    transform: translate(-50%, 12px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pengaturan-soft-btn,
  .pengaturan-switch,
  .pengaturan-switch-knob,
  .pengaturan-btn,
  .pengaturan-icon-btn,
  .pengaturan-input,
  .pengaturan-seg,
  .pengaturan-amount,
  .pengaturan-preset,
  .pengaturan-nav-item {
    transition: none;
  }
  .pengaturan-btn--primary:hover,
  .pengaturan-btn--primary:active {
    transform: none;
  }
  .pengaturan-toast {
    animation: none;
  }
}
`;

const TODAY = '2026-12-15';
const CATEGORY = {
  food: { label: 'Makan', icon: 'lucide:utensils', tile: 'var(--color-yellow)', ink: 'var(--color-cat-food)' },
  transport: { label: 'Transport', icon: 'lucide:bus-front', tile: 'var(--color-blue)', ink: 'var(--color-cat-transport)' },
  shopping: { label: 'Belanja', icon: 'lucide:shopping-bag', tile: 'var(--color-pink)', ink: 'var(--color-cat-shopping)' },
  bills: { label: 'Tagihan', icon: 'lucide:receipt-text', tile: 'var(--color-turquoise)', ink: 'var(--color-cat-bills)' },
  fun: { label: 'Hiburan', icon: 'lucide:gamepad-2', tile: 'var(--color-violet-soft)', ink: 'var(--color-cat-fun)' },
  other: { label: 'Lainnya', icon: 'lucide:ellipsis', tile: 'var(--color-border-subtle)', ink: 'var(--color-text-muted)' },
  salary: { label: 'Gaji', icon: 'lucide:wallet', tile: 'var(--color-positive-soft)', ink: 'var(--color-positive)' },
  bonus: { label: 'Bonus', icon: 'lucide:gift', tile: 'var(--color-lime)', ink: 'var(--color-cat-bonus)' },
};

const INITIAL_TRANSACTIONS = [
  { id: 'pg-1', type: 'expense', category: 'food', amount: 38000, note: 'Nasi padang + es teh', date: '2026-12-15' },
  { id: 'pg-2', type: 'expense', category: 'food', amount: 18000, note: 'Kopi susu pagi', date: '2026-12-15' },
  { id: 'pg-3', type: 'expense', category: 'transport', amount: 18000, note: 'Ojek online ke kantor', date: '2026-12-15' },
  { id: 'pg-4', type: 'expense', category: 'shopping', amount: 48000, note: 'Sabun & sampo', date: '2026-12-15' },
  { id: 'pg-5', type: 'expense', category: 'food', amount: 25000, note: 'Bakso malam', date: '2026-12-14' },
  { id: 'pg-6', type: 'expense', category: 'bills', amount: 150000, note: 'Listrik & air', date: '2026-12-14' },
  { id: 'pg-7', type: 'expense', category: 'transport', amount: 40000, note: 'Bensin motor', date: '2026-12-13' },
  { id: 'pg-8', type: 'expense', category: 'shopping', amount: 85000, note: 'Belanja mingguan di pasar', date: '2026-12-13' },
  { id: 'pg-9', type: 'expense', category: 'food', amount: 62000, note: 'Makan malam bareng teman', date: '2026-12-12' },
  { id: 'pg-10', type: 'expense', category: 'fun', amount: 55000, note: 'Nonton bioskop', date: '2026-12-12' },
  { id: 'pg-11', type: 'expense', category: 'transport', amount: 27000, note: 'Ojek ke stasiun', date: '2026-12-11' },
  { id: 'pg-12', type: 'expense', category: 'shopping', amount: 89000, note: 'Baju olahraga', date: '2026-12-11' },
  { id: 'pg-13', type: 'expense', category: 'food', amount: 42000, note: 'Sate ayam', date: '2026-12-10' },
  { id: 'pg-14', type: 'expense', category: 'bills', amount: 50000, note: 'Pulsa & kuota', date: '2026-12-10' },
  { id: 'pg-15', type: 'expense', category: 'food', amount: 35000, note: 'Nasi goreng malam', date: '2026-12-09' },
  { id: 'pg-16', type: 'expense', category: 'transport', amount: 500000, note: 'Servis motor di bengkel', date: '2026-12-09' },
  { id: 'pg-17', type: 'expense', category: 'fun', amount: 48000, note: 'Langganan streaming', date: '2026-12-08' },
  { id: 'pg-18', type: 'expense', category: 'shopping', amount: 560000, note: 'Belanja bulanan di supermarket', date: '2026-12-07' },
  { id: 'pg-19', type: 'expense', category: 'food', amount: 25000, note: 'Jajan pasar', date: '2026-12-07' },
  { id: 'pg-20', type: 'expense', category: 'shopping', amount: 250000, note: 'Kado ulang tahun ibu', date: '2026-12-06' },
  { id: 'pg-21', type: 'expense', category: 'food', amount: 120000, note: 'Makan siang keluarga', date: '2026-12-06' },
  { id: 'pg-22', type: 'expense', category: 'food', amount: 115000, note: 'Steak & kopi', date: '2026-12-05' },
  { id: 'pg-23', type: 'expense', category: 'transport', amount: 60000, note: 'Isi bensin', date: '2026-12-05' },
  { id: 'pg-24', type: 'expense', category: 'shopping', amount: 230000, note: 'Sepatu lari', date: '2026-12-04' },
  { id: 'pg-25', type: 'expense', category: 'fun', amount: 45000, note: 'Top up game', date: '2026-12-03' },
  { id: 'pg-26', type: 'expense', category: 'bills', amount: 210000, note: 'Paket internet rumah', date: '2026-12-03' },
  { id: 'pg-27', type: 'expense', category: 'bills', amount: 1250000, note: 'Bayar kos bulanan', date: '2026-12-02' },
  { id: 'pg-28', type: 'income', category: 'salary', amount: 7500000, note: 'Gaji Desember', date: '2026-12-01' },
  { id: 'pg-29', type: 'expense', category: 'food', amount: 65000, note: 'Sarapan & kopi', date: '2026-12-01' },
];

const EXPORT_PRESETS = [
  { id: 'week', label: '7 hari terakhir', from: '2026-12-09', to: '2026-12-15' },
  { id: 'month', label: 'Bulan ini', from: '2026-12-01', to: '2026-12-15' },
];

function formatNumber(value) {
  return String(Math.round(Math.abs(value))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function rupiah(value) {
  return (value < 0 ? '\u2212' : '') + 'Rp' + formatNumber(value);
}

function csvCell(value) {
  const text = String(value);
  if (/[",\n\r]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
  return text;
}

function limitLevel(ratio) {
  if (ratio > 1) return 'over';
  if (ratio >= 0.8) return 'warn';
  return 'safe';
}

function limitFill(level) {
  if (level === 'over') return 'var(--color-danger)';
  if (level === 'warn') return 'var(--color-warning)';
  return 'var(--color-primary)';
}

function limitText(level) {
  if (level === 'over') return 'var(--color-danger)';
  if (level === 'warn') return 'var(--color-warning-strong)';
  return 'var(--color-text-muted)';
}

export default function Page() {
  const [profile, setProfile] = useState({ name: 'Rafi Pratama', email: 'rafi@email.com' });
  const [dailyLimit, setDailyLimit] = useState(150000);
  const [monthlyLimit, setMonthlyLimit] = useState(5500000);
  const [reminderOn, setReminderOn] = useState(true);
  const [toast, setToast] = useState(null);

  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [profileError, setProfileError] = useState('');

  const [limitPeriod, setLimitPeriod] = useState('daily');
  const [limitAmount, setLimitAmount] = useState('');
  const [limitError, setLimitError] = useState('');

  const [exportFrom, setExportFrom] = useState('2026-12-01');
  const [exportTo, setExportTo] = useState('2026-12-15');

  const profileDialogRef = useRef(null);
  const limitDialogRef = useRef(null);
  const exportDialogRef = useRef(null);
  const limitAmountRef = useRef(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const transactions = INITIAL_TRANSACTIONS;
  const todayExpense = transactions.reduce((sum, item) => (item.type === 'expense' && item.date === TODAY ? sum + item.amount : sum), 0);
  const monthExpense = transactions.reduce((sum, item) => (item.type === 'expense' && item.date.slice(0, 7) === '2026-12' ? sum + item.amount : sum), 0);

  const dailyRatio = dailyLimit > 0 ? todayExpense / dailyLimit : 1;
  const dailyLevel = limitLevel(dailyRatio);
  const dailyPct = Math.min(100, Math.round(dailyRatio * 100));
  const dailyCaption = dailyLevel === 'over'
    ? 'Batas harian lewat ' + rupiah(todayExpense - dailyLimit) + '. Rem pengeluaran dulu ya.'
    : dailyLevel === 'warn'
      ? 'Hampir mentok! Sisa ' + rupiah(dailyLimit - todayExpense) + ' lagi hari ini.'
      : 'Aman. Sisa ' + rupiah(dailyLimit - todayExpense) + ' lagi untuk hari ini.';

  const monthlyRatio = monthlyLimit > 0 ? monthExpense / monthlyLimit : 1;
  const monthlyLevel = limitLevel(monthlyRatio);
  const monthlyPct = Math.min(100, Math.round(monthlyRatio * 100));
  const monthlyCaption = monthlyLevel === 'over'
    ? 'Batas bulanan lewat ' + rupiah(monthExpense - monthlyLimit) + '. Yuk tekan pengeluaran bulan ini.'
    : monthlyLevel === 'warn'
      ? 'Hampir mentok! Terpakai ' + Math.round(monthlyRatio * 100) + '% dari batas bulanan.'
      : 'Terpakai ' + Math.round(monthlyRatio * 100) + '% dari batas bulanan. Sisa ' + rupiah(monthlyLimit - monthExpense) + '.';

  const exportList = transactions.filter((item) => item.date >= exportFrom && item.date <= exportTo);
  const exportExpense = exportList.reduce((sum, item) => (item.type === 'expense' ? sum + item.amount : sum), 0);
  const exportIncome = exportList.reduce((sum, item) => (item.type === 'income' ? sum + item.amount : sum), 0);
  let exportMessage = '';
  if (!exportFrom || !exportTo) exportMessage = 'Lengkapi tanggal Dari dan Sampai dulu ya.';
  else if (exportFrom > exportTo) exportMessage = 'Tanggal Dari harus sebelum tanggal Sampai.';
  else if (exportList.length === 0) exportMessage = 'Nggak ada transaksi di rentang tanggal ini.';
  const exportReady = exportMessage === '';

  const avatarLetter = profile.name.trim().charAt(0).toUpperCase() || 'C';
  const limitDisplay = limitAmount ? formatNumber(Number(limitAmount)) : '';
  const limitHint = limitPeriod === 'daily'
    ? 'Pengeluaran hari ini ' + rupiah(todayExpense) + '. Batas berlaku tiap hari.'
    : 'Pengeluaran bulan ini ' + rupiah(monthExpense) + '. Batas berlaku tiap bulan.';

  function openProfile() {
    setProfileName(profile.name);
    setProfileEmail(profile.email);
    setProfileError('');
    const dlg = profileDialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeProfile() {
    const dlg = profileDialogRef.current;
    if (dlg && dlg.open) dlg.close();
  }

  function handleProfileClose() {
    setProfileError('');
  }

  function handleSaveProfile(event) {
    event.preventDefault();
    const cleanName = profileName.trim();
    const cleanEmail = profileEmail.trim();
    if (cleanName.length < 2) {
      setProfileError('Nama kamu belum diisi (minimal 2 huruf).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setProfileError('Format email belum benar. Contoh: nama@email.com');
      return;
    }
    setProfile({ name: cleanName, email: cleanEmail });
    setProfileError('');
    closeProfile();
    setToast({ text: 'Profil diperbarui.' });
  }

  function openLimit() {
    setLimitPeriod('daily');
    setLimitAmount(String(dailyLimit));
    setLimitError('');
    const dlg = limitDialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeLimit() {
    const dlg = limitDialogRef.current;
    if (dlg && dlg.open) dlg.close();
  }

  function handleLimitClose() {
    setLimitError('');
  }

  function choosePeriod(period) {
    if (period === limitPeriod) return;
    setLimitPeriod(period);
    setLimitAmount(String(period === 'daily' ? dailyLimit : monthlyLimit));
    setLimitError('');
  }

  function handleLimitAmountChange(event) {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 10);
    setLimitAmount(digits);
    if (limitError) setLimitError('');
  }

  function handleSaveLimit(event) {
    event.preventDefault();
    const value = Number(limitAmount);
    if (!limitAmount || !Number.isFinite(value) || value <= 0) {
      setLimitError('Masukkan nominal lebih dari 0 dulu ya.');
      if (limitAmountRef.current) limitAmountRef.current.focus();
      return;
    }
    if (limitPeriod === 'daily') {
      setDailyLimit(value);
      setToast({ text: 'Batas harian diubah ke ' + rupiah(value) + '.' });
    } else {
      setMonthlyLimit(value);
      setToast({ text: 'Batas bulanan diubah ke ' + rupiah(value) + '.' });
    }
    setLimitError('');
    closeLimit();
  }

  function toggleReminder() {
    const next = !reminderOn;
    setReminderOn(next);
    setToast({ text: next ? 'Pengingat batas diaktifkan.' : 'Pengingat batas dimatikan.' });
  }

  function openExport() {
    const dlg = exportDialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeExport() {
    const dlg = exportDialogRef.current;
    if (dlg && dlg.open) dlg.close();
  }

  function applyPreset(preset) {
    setExportFrom(preset.from);
    setExportTo(preset.to);
  }

  function handleExport() {
    if (!exportReady) return;
    const header = ['Tanggal', 'Jenis', 'Kategori', 'Catatan', 'Nominal'];
    const rows = exportList.map((item) => {
      const cat = CATEGORY[item.category] || CATEGORY.other;
      return [
        item.date,
        item.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
        cat.label,
        item.note,
        String(item.amount),
      ];
    });
    const csv = [header].concat(rows).map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
    const fileName = 'catatduit-' + exportFrom + '_' + exportTo + '.csv';
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      // Prototype: unduhan bisa diblokir di dalam iframe kanvas; toast tetap memberi konfirmasi.
    }
    const count = exportList.length;
    closeExport();
    setToast({ text: count + ' transaksi diekspor ke ' + fileName + '.' });
  }

  return (
    <div
      data-node-id="pengaturan-root"
      style={{
        minHeight: '100dvh',
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div className="pengaturan-page">
        <header data-node-id="pengaturan-header" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', paddingTop: 'var(--space-1)' }}>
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
            Pengaturan
          </h1>
          <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-regular)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            Atur profil, batas belanja, dan datamu.
          </p>
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <section
            data-node-id="pengaturan-profile"
            aria-labelledby="pengaturan-profile-title"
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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
              <h2
                id="pengaturan-profile-title"
                style={{ margin: 0, fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}
              >
                Profil
              </h2>
              <button type="button" className="pengaturan-soft-btn" onClick={openProfile} data-action="open-profile" style={{ fontFamily: 'var(--font-sans)' }}>
                <iconify-icon icon="lucide:pencil" aria-hidden="true"></iconify-icon>
                <span>Edit Profil</span>
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span
                aria-hidden="true"
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  width: 56,
                  height: 56,
                  flexShrink: 0,
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--color-text)',
                  color: 'var(--color-lime)',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-body-lg)',
                  fontWeight: 'var(--weight-semibold)',
                  lineHeight: 'var(--leading-solid)',
                }}
              >
                {avatarLetter}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', flex: 1, minWidth: 0 }}>
                <span
                  id="pengaturan-profile-name"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-medium)', letterSpacing: 'var(--tracking-heading)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  {profile.name}
                </span>
                <span id="pengaturan-profile-email" style={{ fontSize: 'var(--text-body-sm)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {profile.email}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-4)', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-label)', color: 'var(--color-primary)', lineHeight: 'var(--leading-snug)' }}>
                  <iconify-icon icon="lucide:cloud-check" aria-hidden="true" style={{ fontSize: 'var(--text-body-sm)' }}></iconify-icon>
                  <span>Tersimpan di server</span>
                </span>
              </div>
            </div>
          </section>

          <section
            data-node-id="pengaturan-limits"
            aria-labelledby="pengaturan-limits-title"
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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
              <h2 id="pengaturan-limits-title" className="pengaturan-title">Batas Pengeluaran</h2>
              <button type="button" className="pengaturan-soft-btn" onClick={openLimit} data-action="open-limits" style={{ fontFamily: 'var(--font-sans)' }}>
                <iconify-icon icon="lucide:sliders-horizontal" aria-hidden="true"></iconify-icon>
                <span>Atur</span>
              </button>
            </div>

            <div
              data-node-id="pengaturan-daily-limit"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-card)', padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 'var(--space-2)', rowGap: 'var(--space-1)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-6)', flexShrink: 0, fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  <iconify-icon icon="lucide:gauge" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-primary)' }}></iconify-icon>
                  <span>Batas harian</span>
                </span>
                <span style={{ marginLeft: 'auto', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text-muted)', fontVariantNumeric: 'tabular-nums', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  {rupiah(todayExpense)} / {rupiah(dailyLimit)}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={dailyPct}
                aria-label="Pemakaian batas harian"
                style={{ height: 8, borderRadius: 'var(--radius-pill)', background: 'var(--color-border-subtle)', overflow: 'hidden' }}
              >
                <div style={{ height: '100%', width: dailyPct + '%', borderRadius: 'var(--radius-pill)', background: limitFill(dailyLevel) }}></div>
              </div>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: limitText(dailyLevel), lineHeight: 'var(--leading-snug)' }}>
                {dailyCaption}
              </span>
            </div>

            <div
              data-node-id="pengaturan-monthly-limit"
              style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-card)', padding: 'var(--space-3)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', columnGap: 'var(--space-2)', rowGap: 'var(--space-1)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-6)', flexShrink: 0, fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  <iconify-icon icon="lucide:calendar-days" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-primary)' }}></iconify-icon>
                  <span>Batas bulanan</span>
                </span>
                <span style={{ marginLeft: 'auto', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text-muted)', fontVariantNumeric: 'tabular-nums', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  {rupiah(monthExpense)} / {rupiah(monthlyLimit)}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={monthlyPct}
                aria-label="Pemakaian batas bulanan"
                style={{ height: 8, borderRadius: 'var(--radius-pill)', background: 'var(--color-border-subtle)', overflow: 'hidden' }}
              >
                <div style={{ height: '100%', width: monthlyPct + '%', borderRadius: 'var(--radius-pill)', background: limitFill(monthlyLevel) }}></div>
              </div>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: limitText(monthlyLevel), lineHeight: 'var(--leading-snug)' }}>
                {monthlyCaption}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-3)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                <span id="pengaturan-reminder-label" style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>
                  Pengingat batas
                </span>
                <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
                  Ingatkan aku saat pemakaian hampir 80%.
                </span>
              </div>
              <button
                type="button"
                role="switch"
                className="pengaturan-switch"
                aria-checked={reminderOn}
                aria-labelledby="pengaturan-reminder-label"
                onClick={toggleReminder}
                data-action="toggle-reminder"
              >
                <span className="pengaturan-switch-knob" aria-hidden="true"></span>
              </button>
            </div>
          </section>

          <section
            data-node-id="pengaturan-export"
            aria-labelledby="pengaturan-export-title"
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span
                aria-hidden="true"
                style={{ display: 'grid', placeItems: 'center', width: 44, height: 44, flexShrink: 0, borderRadius: 'var(--radius-control)', background: 'var(--color-blue)', color: 'var(--color-text)', fontSize: 'var(--text-body-lg)', lineHeight: 'var(--leading-solid)' }}
              >
                <iconify-icon icon="lucide:download" aria-hidden="true"></iconify-icon>
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                <h2 id="pengaturan-export-title" className="pengaturan-title">Ekspor Data</h2>
                <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
                  Unduh catatan keuanganmu dalam format CSV.
                </p>
              </div>
            </div>
            <button type="button" className="pengaturan-btn pengaturan-btn--primary" onClick={openExport} data-action="open-export" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:download" aria-hidden="true"></iconify-icon>
              <span>Ekspor CSV</span>
            </button>
          </section>

          <section
            data-node-id="pengaturan-about"
            aria-labelledby="pengaturan-about-title"
            style={{
              background: 'var(--color-canvas)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-panel)',
              padding: 'var(--space-5)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-2)',
            }}
          >
            <h2 id="pengaturan-about-title" className="pengaturan-title" style={{ marginBottom: 'var(--space-1)' }}>Info Aplikasi</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <span className="pengaturan-label">Versi aplikasi</span>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>1.0.0 (MVP)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
              <span className="pengaturan-label">Mata uang</span>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>Rupiah (IDR)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) 0' }}>
              <span className="pengaturan-label">Bahasa</span>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>Indonesia</span>
            </div>
          </section>

          <p style={{ margin: 0, textAlign: 'center', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            CatatDuit · Tiga ketukan, boncos terhindar.
          </p>
        </main>
      </div>

      <nav className="pengaturan-nav" data-node-id="pengaturan-bottom-nav" aria-label="Navigasi utama">
        <div className="pengaturan-nav-inner">
          <a href="#/catat" className="pengaturan-nav-item" data-action="nav-catat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="pengaturan-nav-icon"><iconify-icon icon="lucide:notebook-pen" aria-hidden="true"></iconify-icon></span>
            <span>Catat</span>
          </a>
          <a href="#/riwayat" className="pengaturan-nav-item" data-action="nav-riwayat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="pengaturan-nav-icon"><iconify-icon icon="lucide:history" aria-hidden="true"></iconify-icon></span>
            <span>Riwayat</span>
          </a>
          <a href="#/analisis" className="pengaturan-nav-item" data-action="nav-analisis" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="pengaturan-nav-icon"><iconify-icon icon="lucide:chart-pie" aria-hidden="true"></iconify-icon></span>
            <span>Analisis</span>
          </a>
          <a href="#/pengaturan" className="pengaturan-nav-item" aria-current="page" data-action="nav-pengaturan" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="pengaturan-nav-icon"><iconify-icon icon="lucide:settings" aria-hidden="true"></iconify-icon></span>
            <span>Pengaturan</span>
          </a>
        </div>
      </nav>

      <dialog
        ref={profileDialogRef}
        className="pengaturan-dialog"
        data-node-id="pengaturan-profile-dialog"
        aria-labelledby="pengaturan-profile-dialog-title"
        onClose={handleProfileClose}
        onCancel={handleProfileClose}
      >
        <form className="pengaturan-dialog-form" noValidate onSubmit={handleSaveProfile} style={{ fontFamily: 'var(--font-sans)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
            <h2 id="pengaturan-profile-dialog-title" className="pengaturan-dialog-title">Edit Profil</h2>
            <button type="button" className="pengaturan-icon-btn" aria-label="Tutup dialog edit profil" onClick={closeProfile} data-action="close-profile" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            <label className="pengaturan-label" htmlFor="pengaturan-profile-name-input">Nama</label>
            <input
              id="pengaturan-profile-name-input"
              className="pengaturan-input"
              type="text"
              autoComplete="name"
              placeholder="Nama kamu"
              value={profileName}
              onChange={(event) => { setProfileName(event.target.value); if (profileError) setProfileError(''); }}
              aria-invalid={profileError ? 'true' : undefined}
              style={{ fontFamily: 'var(--font-sans)' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            <label className="pengaturan-label" htmlFor="pengaturan-profile-email-input">Email</label>
            <input
              id="pengaturan-profile-email-input"
              className="pengaturan-input"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={profileEmail}
              onChange={(event) => { setProfileEmail(event.target.value); if (profileError) setProfileError(''); }}
              aria-invalid={profileError ? 'true' : undefined}
              style={{ fontFamily: 'var(--font-sans)' }}
            />
          </div>
          {profileError ? <p className="pengaturan-error" role="alert">{profileError}</p> : null}
          <div className="pengaturan-actions" style={{ marginTop: 'var(--spacing-4)' }}>
            <button type="button" className="pengaturan-btn pengaturan-btn--soft" onClick={closeProfile} data-action="cancel-profile" style={{ fontFamily: 'var(--font-sans)' }}>
              Batal
            </button>
            <button type="submit" className="pengaturan-btn pengaturan-btn--primary" data-action="save-profile" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:check" aria-hidden="true"></iconify-icon>
              <span>Simpan</span>
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={limitDialogRef}
        className="pengaturan-dialog"
        data-node-id="pengaturan-limit-dialog"
        aria-labelledby="pengaturan-limit-dialog-title"
        onClose={handleLimitClose}
        onCancel={handleLimitClose}
      >
        <form className="pengaturan-dialog-form" noValidate onSubmit={handleSaveLimit} style={{ fontFamily: 'var(--font-sans)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
            <h2 id="pengaturan-limit-dialog-title" className="pengaturan-dialog-title">Atur Batas Pengeluaran</h2>
            <button type="button" className="pengaturan-icon-btn" aria-label="Tutup dialog atur batas" onClick={closeLimit} data-action="close-limit" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            <span id="pengaturan-limit-period-label" className="pengaturan-label">Periode</span>
            <div
              role="group"
              aria-labelledby="pengaturan-limit-period-label"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-1)', padding: 'var(--space-1)', background: 'var(--color-surface-muted)', border: '1px solid var(--color-border-subtle)', borderRadius: 'var(--radius-card)' }}
            >
              <button type="button" className="pengaturan-seg" aria-pressed={limitPeriod === 'daily'} onClick={() => choosePeriod('daily')} data-action="limit-period-daily" style={{ fontFamily: 'var(--font-sans)' }}>
                Harian
              </button>
              <button type="button" className="pengaturan-seg" aria-pressed={limitPeriod === 'monthly'} onClick={() => choosePeriod('monthly')} data-action="limit-period-monthly" style={{ fontFamily: 'var(--font-sans)' }}>
                Bulanan
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <label className="pengaturan-label" htmlFor="pengaturan-limit-amount">Nominal batas</label>
            <div className={limitError ? 'pengaturan-amount has-error' : 'pengaturan-amount'}>
              <span className="pengaturan-amount-currency" aria-hidden="true">Rp</span>
              <input
                ref={limitAmountRef}
                id="pengaturan-limit-amount"
                className="pengaturan-amount-input"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="0"
                value={limitDisplay}
                onChange={handleLimitAmountChange}
                aria-invalid={limitError ? 'true' : undefined}
                aria-describedby={limitError ? 'pengaturan-limit-error' : 'pengaturan-limit-hint'}
              />
            </div>
            {limitError ? (
              <p id="pengaturan-limit-error" className="pengaturan-error" role="alert">{limitError}</p>
            ) : (
              <p id="pengaturan-limit-hint" className="pengaturan-hint">{limitHint}</p>
            )}
          </div>

          <div className="pengaturan-actions" style={{ marginTop: 'var(--spacing-4)' }}>
            <button type="button" className="pengaturan-btn pengaturan-btn--soft" onClick={closeLimit} data-action="cancel-limit" style={{ fontFamily: 'var(--font-sans)' }}>
              Batal
            </button>
            <button type="submit" className="pengaturan-btn pengaturan-btn--primary" data-action="save-limit" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:check" aria-hidden="true"></iconify-icon>
              <span>Simpan</span>
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={exportDialogRef}
        className="pengaturan-dialog"
        data-node-id="pengaturan-export-dialog"
        aria-labelledby="pengaturan-export-dialog-title"
        onClose={closeExport}
        onCancel={closeExport}
      >
        <div className="pengaturan-dialog-form" style={{ fontFamily: 'var(--font-sans)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
            <h2 id="pengaturan-export-dialog-title" className="pengaturan-dialog-title">Ekspor Data CSV</h2>
            <button type="button" className="pengaturan-icon-btn" aria-label="Tutup dialog ekspor" onClick={closeExport} data-action="close-export" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
            </button>
          </div>
          <p className="pengaturan-dialog-desc">
            Pilih rentang tanggal. File CSV berisi tanggal, jenis, kategori, catatan, dan nominal.
          </p>

          <div className="pengaturan-presets" role="group" aria-label="Pilihan cepat rentang tanggal">
            {EXPORT_PRESETS.map((preset) => {
              const active = exportFrom === preset.from && exportTo === preset.to;
              return (
                <button
                  key={preset.id}
                  type="button"
                  className="pengaturan-preset"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset)}
                  data-action={'export-preset-' + preset.id}
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-2)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', minWidth: 0 }}>
              <label className="pengaturan-label" htmlFor="pengaturan-export-from">Dari tanggal</label>
              <input
                id="pengaturan-export-from"
                className="pengaturan-input pengaturan-date"
                type="date"
                value={exportFrom}
                min="2026-10-01"
                max="2026-12-31"
                onChange={(event) => setExportFrom(event.target.value)}
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', minWidth: 0 }}>
              <label className="pengaturan-label" htmlFor="pengaturan-export-to">Sampai tanggal</label>
              <input
                id="pengaturan-export-to"
                className="pengaturan-input pengaturan-date"
                type="date"
                value={exportTo}
                min="2026-10-01"
                max="2026-12-31"
                onChange={(event) => setExportTo(event.target.value)}
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </div>
          </div>

          <div
            data-node-id="pengaturan-export-summary"
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', background: 'var(--color-surface-muted)', borderRadius: 'var(--radius-card)', padding: 'var(--space-3)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                Jumlah transaksi
              </span>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>
                {exportList.length}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                Total pengeluaran
              </span>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {rupiah(exportExpense)}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                Total pemasukan
              </span>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-positive)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {rupiah(exportIncome)}
              </span>
            </div>
          </div>

          {exportMessage ? (
            <p
              className={!exportFrom || !exportTo || exportFrom > exportTo ? 'pengaturan-error' : 'pengaturan-hint'}
              role="status"
            >
              {exportMessage}
            </p>
          ) : null}

          <div className="pengaturan-actions" style={{ marginTop: 'var(--spacing-4)' }}>
            <button type="button" className="pengaturan-btn pengaturan-btn--soft" onClick={closeExport} data-action="cancel-export" style={{ fontFamily: 'var(--font-sans)' }}>
              Batal
            </button>
            <button type="button" className="pengaturan-btn pengaturan-btn--primary" disabled={!exportReady} onClick={handleExport} data-action="download-csv" style={{ fontFamily: 'var(--font-sans)' }}>
              <iconify-icon icon="lucide:download" aria-hidden="true"></iconify-icon>
              <span>Unduh CSV</span>
            </button>
          </div>
        </div>
      </dialog>

      {toast ? (
        <div className="pengaturan-toast" role="status" aria-live="polite" data-node-id="pengaturan-toast">
          <iconify-icon icon="lucide:circle-check" aria-hidden="true"></iconify-icon>
          <span>{toast.text}</span>
        </div>
      ) : null}
    </div>
  );
}
