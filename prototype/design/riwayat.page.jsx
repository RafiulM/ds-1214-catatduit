import { useEffect, useRef, useState } from 'react';

export const fonts = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
];

export const css = `
*, *::before, *::after {
  box-sizing: border-box;
}

.riwayat-page {
  width: 100%;
  max-width: var(--container-phone);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4) calc(var(--space-20) + var(--space-5) + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
@media (max-width: 359px) {
  .riwayat-page {
    padding-left: var(--space-3);
    padding-right: var(--space-3);
  }
}

.riwayat-search {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 48px;
  padding: 0 var(--space-2) 0 var(--space-4);
  background: var(--color-canvas);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-card);
  transition: border-color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.riwayat-search:hover {
  border-color: var(--color-border);
}
.riwayat-search:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.riwayat-search-icon {
  flex-shrink: 0;
  font-size: var(--text-body-lg);
  color: var(--color-text-muted);
  line-height: var(--leading-solid);
}
.riwayat-search-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: none;
  background: var(--color-canvas);
  color: var(--color-text);
  font-size: var(--text-body-md);
  font-weight: var(--weight-regular);
  line-height: var(--leading-normal);
}
.riwayat-search-input::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}
.riwayat-search-clear {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control);
}
.riwayat-search-clear:hover {
  background: var(--color-border-subtle);
  color: var(--color-text);
}
.riwayat-search-clear:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.riwayat-seg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 var(--space-1);
  border: 0;
  border-radius: var(--radius-control);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-solid);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.riwayat-seg:hover {
  color: var(--color-text);
}
.riwayat-seg[aria-pressed="true"] {
  background: var(--color-canvas);
  color: var(--color-text);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--color-text) 10%, transparent), 0 0 0 1px var(--color-border-subtle);
  cursor: default;
}
.riwayat-seg:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.riwayat-chips {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  margin: 0 calc(-1 * var(--space-4));
  padding: var(--space-1) var(--space-4);
  scrollbar-width: none;
}
.riwayat-chips::-webkit-scrollbar {
  display: none;
}
.riwayat-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  flex-shrink: 0;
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
.riwayat-chip:hover {
  border-color: var(--color-border);
  color: var(--color-text);
}
.riwayat-chip[aria-pressed="true"] {
  background: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-lime);
  cursor: default;
}
.riwayat-chip:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.riwayat-chip-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
}

.riwayat-label {
  display: block;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
}

.riwayat-input {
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
.riwayat-input::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}
.riwayat-input:hover {
  border-color: var(--color-border);
}
.riwayat-input:focus-visible {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.riwayat-date {
  height: 42px;
  padding: 0 var(--space-3);
  font-size: var(--text-label-md);
  font-variant-numeric: tabular-nums;
}

.riwayat-reset {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-4);
  flex-shrink: 0;
  height: 32px;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-canvas);
  color: var(--color-primary);
  font-size: var(--text-label-sm);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control);
}
.riwayat-reset:hover {
  background: var(--color-positive-soft);
  color: var(--color-primary-active);
}
.riwayat-reset:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.riwayat-group + .riwayat-group {
  margin-top: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border-subtle);
}
.riwayat-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding-bottom: var(--space-1);
}
.riwayat-group-label {
  font-size: var(--text-label-sm);
  font-weight: var(--weight-bold);
  color: var(--color-text-muted);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  line-height: var(--leading-snug);
}
.riwayat-group-total {
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
  letter-spacing: var(--tracking-heading);
  line-height: var(--leading-snug);
}
.riwayat-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.riwayat-item {
  border-bottom: 1px solid var(--color-border-subtle);
}
.riwayat-item:last-child {
  border-bottom: 0;
}
.riwayat-row {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: calc(100% + var(--space-4));
  margin: 0 calc(-1 * var(--space-2));
  padding: var(--space-3) var(--space-2);
  border: 0;
  border-radius: var(--radius-control);
  background: var(--color-canvas);
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control);
}
.riwayat-row:hover {
  background: var(--color-surface-muted);
}
.riwayat-row:active {
  background: var(--color-border-subtle);
}
.riwayat-row:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 0;
}
.riwayat-tile {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: var(--radius-control);
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}
.riwayat-row-main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  flex: 1;
  min-width: 0;
}
.riwayat-row-title {
  display: block;
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text);
  line-height: var(--leading-snug);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.riwayat-row-meta {
  display: block;
  font-size: var(--text-label-sm);
  color: var(--color-text-muted);
  line-height: var(--leading-snug);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.riwayat-row-amount {
  flex-shrink: 0;
  font-size: var(--text-body-sm);
  font-weight: var(--weight-bold);
  font-variant-numeric: tabular-nums;
  letter-spacing: var(--tracking-heading);
  line-height: var(--leading-snug);
  white-space: nowrap;
}
.riwayat-row-chevron {
  flex-shrink: 0;
  font-size: var(--text-body-md);
  color: var(--color-text-muted);
  line-height: var(--leading-solid);
}

.riwayat-pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: 44px;
  padding: 0 var(--space-5);
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control);
}
.riwayat-pill-btn:hover {
  background: var(--color-primary-active);
}
.riwayat-pill-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.riwayat-dialog {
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
.riwayat-dialog::backdrop {
  background: color-mix(in srgb, var(--color-text) 55%, transparent);
}
.riwayat-dialog-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.riwayat-icon-btn {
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
.riwayat-icon-btn:hover {
  background: var(--color-border-subtle);
  color: var(--color-text);
}
.riwayat-icon-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.riwayat-dialog-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-heading);
  color: var(--color-text);
}
.riwayat-dialog-sub {
  margin: 0;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  color: var(--color-text-muted);
  line-height: var(--leading-snug);
}

.riwayat-amount {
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
.riwayat-amount:hover {
  border-color: var(--color-border);
}
.riwayat-amount:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.riwayat-amount.has-error {
  border-color: var(--color-danger);
}
.riwayat-amount.has-error:focus-within {
  border-color: var(--color-danger);
  box-shadow: 0 0 0 4px var(--color-danger-soft);
}
.riwayat-amount-currency {
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  line-height: var(--leading-solid);
}
.riwayat-amount-input {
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
.riwayat-amount-input::placeholder {
  color: var(--color-text-subtle);
  opacity: 1;
}
.riwayat-error {
  margin: 0;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-snug);
  color: var(--color-danger);
}

.riwayat-picks {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.riwayat-pick {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  height: 36px;
  padding: 0 var(--space-3) 0 var(--spacing-6);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-solid);
  white-space: nowrap;
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), border-color var(--duration-control) var(--ease-control);
}
.riwayat-pick:hover {
  border-color: var(--color-border);
  color: var(--color-text);
}
.riwayat-pick[aria-pressed="true"] {
  background: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-lime);
  cursor: default;
}
.riwayat-pick:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.riwayat-pick-tile {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border-radius: var(--radius-xs);
  font-size: var(--text-label-sm);
  line-height: var(--leading-solid);
}

.riwayat-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2);
}
.riwayat-btn {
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
.riwayat-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.riwayat-btn iconify-icon {
  flex-shrink: 0;
  font-size: var(--text-body-md);
}
.riwayat-btn--primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
  box-shadow: 0 10px 18px -12px color-mix(in srgb, var(--color-primary) 70%, transparent);
}
.riwayat-btn--primary:hover {
  transform: perspective(1200px) translateZ(14px);
  box-shadow: 0 14px 22px -12px color-mix(in srgb, var(--color-primary) 78%, transparent);
}
.riwayat-btn--primary:active {
  transform: perspective(1200px) translateZ(-14px);
  background: var(--color-primary-active);
}
.riwayat-btn--soft {
  background: var(--color-surface-muted);
  color: var(--color-text);
}
.riwayat-btn--soft:hover {
  background: var(--color-border-subtle);
}
.riwayat-btn--soft:active {
  background: var(--color-border);
}
.riwayat-btn--danger-soft {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}
.riwayat-btn--danger-soft:hover {
  background: var(--color-danger);
  color: var(--color-canvas);
}
.riwayat-btn--danger {
  background: var(--color-danger);
  color: var(--color-canvas);
  box-shadow: 0 10px 18px -12px color-mix(in srgb, var(--color-danger) 70%, transparent);
}
.riwayat-btn--danger:hover {
  transform: perspective(1200px) translateZ(14px);
}
.riwayat-btn--danger:active {
  transform: perspective(1200px) translateZ(-14px);
}

.riwayat-nav {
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
.riwayat-nav-inner {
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
.riwayat-nav-item {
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
.riwayat-nav-item:hover {
  color: var(--color-text);
  background: var(--color-surface-muted);
}
.riwayat-nav-item[aria-current="page"] {
  color: var(--color-primary);
  background: var(--color-positive-soft);
  font-weight: var(--weight-bold);
}
.riwayat-nav-item:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.riwayat-nav-icon {
  display: grid;
  place-items: center;
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}

.riwayat-toast {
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
  animation: riwayatToastIn var(--duration-control) var(--ease-control);
}
.riwayat-toast iconify-icon {
  flex-shrink: 0;
  font-size: var(--text-body-lg);
  color: var(--color-lime);
}
@keyframes riwayatToastIn {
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
  .riwayat-seg,
  .riwayat-chip,
  .riwayat-search,
  .riwayat-search-clear,
  .riwayat-input,
  .riwayat-reset,
  .riwayat-row,
  .riwayat-pill-btn,
  .riwayat-icon-btn,
  .riwayat-amount,
  .riwayat-pick,
  .riwayat-btn,
  .riwayat-nav-item {
    transition: none;
  }
  .riwayat-btn--primary:hover,
  .riwayat-btn--primary:active,
  .riwayat-btn--danger:hover,
  .riwayat-btn--danger:active {
    transform: none;
  }
  .riwayat-toast {
    animation: none;
  }
}
`;

const TODAY = '2026-12-15';
const YESTERDAY = '2026-12-14';
const MONTH_NAMES = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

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

const CATEGORY_IDS = {
  expense: ['food', 'transport', 'shopping', 'bills', 'fun', 'other'],
  income: ['salary', 'bonus', 'other'],
};

const FILTER_CATEGORIES = ['food', 'transport', 'shopping', 'bills', 'fun', 'other', 'salary', 'bonus'];

const INITIAL_TRANSACTIONS = [
  { id: 'rw-1', type: 'expense', category: 'food', amount: 38000, note: 'Nasi padang + es teh', date: '2026-12-15', time: '12.40' },
  { id: 'rw-2', type: 'expense', category: 'food', amount: 18000, note: 'Kopi susu pagi', date: '2026-12-15', time: '09.20' },
  { id: 'rw-3', type: 'expense', category: 'transport', amount: 18000, note: 'Ojek online ke kantor', date: '2026-12-15', time: '08.15' },
  { id: 'rw-4', type: 'expense', category: 'shopping', amount: 48000, note: 'Sabun & sampo', date: '2026-12-15', time: '07.30' },
  { id: 'rw-5', type: 'expense', category: 'food', amount: 25000, note: 'Bakso malam', date: '2026-12-14', time: '19.45' },
  { id: 'rw-6', type: 'expense', category: 'bills', amount: 150000, note: 'Listrik & air', date: '2026-12-14', time: '19.10' },
  { id: 'rw-7', type: 'expense', category: 'transport', amount: 40000, note: 'Bensin motor', date: '2026-12-13', time: '10.15' },
  { id: 'rw-8', type: 'expense', category: 'shopping', amount: 85000, note: 'Belanja mingguan di pasar', date: '2026-12-13', time: '08.30' },
  { id: 'rw-9', type: 'expense', category: 'food', amount: 62000, note: 'Makan malam bareng teman', date: '2026-12-12', time: '19.30' },
  { id: 'rw-10', type: 'expense', category: 'fun', amount: 55000, note: 'Nonton bioskop', date: '2026-12-12', time: '16.00' },
  { id: 'rw-11', type: 'expense', category: 'transport', amount: 27000, note: 'Ojek ke stasiun', date: '2026-12-11', time: '17.40' },
  { id: 'rw-12', type: 'expense', category: 'shopping', amount: 89000, note: 'Baju olahraga', date: '2026-12-11', time: '13.20' },
  { id: 'rw-13', type: 'expense', category: 'food', amount: 42000, note: 'Sate ayam', date: '2026-12-10', time: '12.15' },
  { id: 'rw-14', type: 'expense', category: 'bills', amount: 50000, note: 'Pulsa & kuota', date: '2026-12-10', time: '09.00' },
  { id: 'rw-15', type: 'expense', category: 'food', amount: 35000, note: 'Nasi goreng malam', date: '2026-12-09', time: '20.15' },
  { id: 'rw-16', type: 'expense', category: 'transport', amount: 500000, note: 'Servis motor di bengkel', date: '2026-12-09', time: '15.30' },
  { id: 'rw-17', type: 'expense', category: 'fun', amount: 48000, note: 'Langganan streaming', date: '2026-12-08', time: '21.00' },
  { id: 'rw-18', type: 'expense', category: 'shopping', amount: 560000, note: 'Belanja bulanan di supermarket', date: '2026-12-07', time: '17.20' },
  { id: 'rw-19', type: 'expense', category: 'food', amount: 25000, note: 'Jajan pasar', date: '2026-12-07', time: '15.40' },
  { id: 'rw-20', type: 'expense', category: 'shopping', amount: 250000, note: 'Kado ulang tahun ibu', date: '2026-12-06', time: '16.10' },
  { id: 'rw-21', type: 'expense', category: 'food', amount: 120000, note: 'Makan siang keluarga', date: '2026-12-06', time: '12.30' },
  { id: 'rw-22', type: 'expense', category: 'food', amount: 115000, note: 'Steak & kopi', date: '2026-12-05', time: '19.00' },
  { id: 'rw-23', type: 'expense', category: 'transport', amount: 60000, note: 'Isi bensin', date: '2026-12-05', time: '08.10' },
  { id: 'rw-24', type: 'expense', category: 'shopping', amount: 230000, note: 'Sepatu lari', date: '2026-12-04', time: '16.45' },
  { id: 'rw-25', type: 'expense', category: 'fun', amount: 45000, note: 'Top up game', date: '2026-12-03', time: '20.30' },
  { id: 'rw-26', type: 'expense', category: 'bills', amount: 210000, note: 'Paket internet rumah', date: '2026-12-03', time: '10.00' },
  { id: 'rw-27', type: 'expense', category: 'bills', amount: 1250000, note: 'Bayar kos bulanan', date: '2026-12-02', time: '09.00' },
  { id: 'rw-28', type: 'income', category: 'salary', amount: 7500000, note: 'Gaji Desember', date: '2026-12-01', time: '08.00' },
  { id: 'rw-29', type: 'expense', category: 'food', amount: 65000, note: 'Sarapan & kopi', date: '2026-12-01', time: '07.15' },
];

function formatNumber(value) {
  return String(Math.round(Math.abs(value))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function rupiah(value) {
  return (value < 0 ? '\u2212' : '') + 'Rp' + formatNumber(value);
}

function signedRupiah(value) {
  if (value === 0) return 'Rp0';
  return (value > 0 ? '+' : '\u2212') + 'Rp' + formatNumber(value);
}

function dateParts(iso) {
  const parts = iso.split('-').map(Number);
  return { y: parts[0], m: parts[1], d: parts[2], dt: new Date(parts[0], parts[1] - 1, parts[2]) };
}

function dateLabel(iso) {
  if (iso === TODAY) return 'Hari ini';
  if (iso === YESTERDAY) return 'Kemarin';
  const p = dateParts(iso);
  return DAY_NAMES[p.dt.getDay()] + ', ' + p.d + ' ' + SHORT_MONTHS[p.m - 1];
}

function dateLong(iso) {
  const p = dateParts(iso);
  return DAY_NAMES[p.dt.getDay()] + ', ' + p.d + ' ' + MONTH_NAMES[p.m - 1] + ' ' + p.y;
}

export default function Page() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [dialogMode, setDialogMode] = useState('closed');
  const [selectedId, setSelectedId] = useState(null);
  const [editAmount, setEditAmount] = useState('');
  const [editCategory, setEditCategory] = useState('food');
  const [editNote, setEditNote] = useState('');
  const [editDate, setEditDate] = useState(TODAY);
  const [editError, setEditError] = useState('');
  const [toast, setToast] = useState(null);

  const dialogRef = useRef(null);
  const editAmountRef = useRef(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const selected = transactions.find((item) => item.id === selectedId) || null;
  const cleanQuery = query.trim().toLowerCase();

  const filtered = transactions.filter((item) => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false;
    if (catFilter !== 'all' && item.category !== catFilter) return false;
    if (fromDate && item.date < fromDate) return false;
    if (toDate && item.date > toDate) return false;
    if (cleanQuery) {
      const cat = CATEGORY[item.category] || CATEGORY.other;
      const haystack = (item.note + ' ' + cat.label).toLowerCase();
      if (!haystack.includes(cleanQuery)) return false;
    }
    return true;
  });

  const totalExpense = filtered.reduce((sum, item) => (item.type === 'expense' ? sum + item.amount : sum), 0);
  const totalIncome = filtered.reduce((sum, item) => (item.type === 'income' ? sum + item.amount : sum), 0);

  const hasActiveFilter = Boolean(cleanQuery) || typeFilter !== 'all' || catFilter !== 'all' || Boolean(fromDate) || Boolean(toDate);

  const groups = [];
  const groupIndex = {};
  filtered.forEach((item) => {
    if (groupIndex[item.date] === undefined) {
      groupIndex[item.date] = groups.length;
      groups.push({ date: item.date, net: 0, items: [] });
    }
    const target = groups[groupIndex[item.date]];
    target.items.push(item);
    target.net += item.type === 'income' ? item.amount : -item.amount;
  });
  groups.sort((a, b) => (a.date < b.date ? 1 : -1));

  const editDisplay = editAmount ? formatNumber(Number(editAmount)) : '';

  function resetFilters() {
    setQuery('');
    setTypeFilter('all');
    setCatFilter('all');
    setFromDate('');
    setToDate('');
  }

  function openDetail(id) {
    setSelectedId(id);
    setDialogMode('detail');
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeDialog() {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) dlg.close();
  }

  function handleDialogClose() {
    setDialogMode('closed');
    setSelectedId(null);
    setEditError('');
  }

  function handleDialogCancel() {
    setDialogMode('closed');
    setSelectedId(null);
    setEditError('');
  }

  function startEdit() {
    if (!selected) return;
    setEditAmount(String(selected.amount));
    setEditCategory(selected.category);
    setEditNote(selected.note);
    setEditDate(selected.date);
    setEditError('');
    setDialogMode('edit');
  }

  function handleEditAmountChange(event) {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 10);
    setEditAmount(digits);
    if (editError) setEditError('');
  }

  function handleSaveEdit(event) {
    event.preventDefault();
    if (!selected) return;
    const value = Number(editAmount);
    if (!editAmount || !Number.isFinite(value) || value <= 0) {
      setEditError('Masukkan nominal lebih dari 0 dulu ya.');
      if (editAmountRef.current) editAmountRef.current.focus();
      return;
    }
    const cleanNote = editNote.trim();
    const fallbackLabel = CATEGORY[editCategory] ? CATEGORY[editCategory].label : 'Lainnya';
    setTransactions((prev) => prev.map((item) => (item.id === selected.id
      ? { ...item, amount: value, category: editCategory, note: cleanNote || fallbackLabel, date: editDate }
      : item)));
    closeDialog();
    setToast({ text: 'Perubahan transaksi tersimpan.' });
  }

  function handleDelete() {
    if (!selected) return;
    const removed = selected;
    setTransactions((prev) => prev.filter((item) => item.id !== removed.id));
    closeDialog();
    setToast({ text: 'Transaksi "' + removed.note + '" dihapus.' });
  }

  return (
    <div
      data-node-id="riwayat-root"
      style={{
        minHeight: '100dvh',
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div className="riwayat-page">
        <header data-node-id="riwayat-header" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', paddingTop: 'var(--space-1)' }}>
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
            Riwayat
          </h1>
          <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-regular)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            Cari, filter, dan rapikan catatan uangmu.
          </p>
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <section
            data-node-id="riwayat-filter-card"
            aria-label="Filter transaksi"
            style={{
              background: 'var(--color-canvas)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-panel)',
              padding: 'var(--space-4)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            <div className="riwayat-search" data-node-id="riwayat-search">
              <iconify-icon icon="lucide:search" aria-hidden="true" className="riwayat-search-icon"></iconify-icon>
              <input
                id="riwayat-search-input"
                className="riwayat-search-input"
                type="text"
                autoComplete="off"
                placeholder="Cari catatan atau kategori…"
                aria-label="Cari catatan atau kategori"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                style={{ fontFamily: 'var(--font-sans)' }}
              />
              {query ? (
                <button
                  type="button"
                  className="riwayat-search-clear"
                  aria-label="Hapus kata kunci"
                  data-action="clear-search"
                  onClick={() => setQuery('')}
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
                </button>
              ) : null}
            </div>

            <div
              role="group"
              aria-label="Filter jenis transaksi"
              data-node-id="riwayat-type-filter"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 'var(--space-1)',
                padding: 'var(--space-1)',
                background: 'var(--color-surface-muted)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-card)',
              }}
            >
              <button type="button" className="riwayat-seg" aria-pressed={typeFilter === 'all'} onClick={() => setTypeFilter('all')} data-action="filter-type-all" style={{ fontFamily: 'var(--font-sans)' }}>
                Semua
              </button>
              <button type="button" className="riwayat-seg" aria-pressed={typeFilter === 'expense'} onClick={() => setTypeFilter('expense')} data-action="filter-type-expense" style={{ fontFamily: 'var(--font-sans)' }}>
                Pengeluaran
              </button>
              <button type="button" className="riwayat-seg" aria-pressed={typeFilter === 'income'} onClick={() => setTypeFilter('income')} data-action="filter-type-income" style={{ fontFamily: 'var(--font-sans)' }}>
                Pemasukan
              </button>
            </div>

            <div
              className="riwayat-chips"
              role="group"
              aria-label="Filter kategori"
              data-node-id="riwayat-category-filter"
            >
              <button type="button" className="riwayat-chip" aria-pressed={catFilter === 'all'} onClick={() => setCatFilter('all')} data-action="filter-cat-all" style={{ fontFamily: 'var(--font-sans)' }}>
                Semua kategori
              </button>
              {FILTER_CATEGORIES.map((catId) => {
                const cat = CATEGORY[catId];
                return (
                  <button
                    key={catId}
                    type="button"
                    className="riwayat-chip"
                    aria-pressed={catFilter === catId}
                    onClick={() => setCatFilter(catId)}
                    data-action={'filter-cat-' + catId}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    <span className="riwayat-chip-dot" style={{ background: cat.tile }} aria-hidden="true"></span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div data-node-id="riwayat-date-filter" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-2)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', minWidth: 0 }}>
                <label className="riwayat-label" htmlFor="riwayat-from">Dari tanggal</label>
                <input
                  id="riwayat-from"
                  className="riwayat-input riwayat-date"
                  type="date"
                  value={fromDate}
                  min="2026-10-01"
                  max="2026-12-31"
                  onChange={(event) => setFromDate(event.target.value)}
                  style={{ fontFamily: 'var(--font-sans)' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', minWidth: 0 }}>
                <label className="riwayat-label" htmlFor="riwayat-to">Sampai tanggal</label>
                <input
                  id="riwayat-to"
                  className="riwayat-input riwayat-date"
                  type="date"
                  value={toDate}
                  min="2026-10-01"
                  max="2026-12-31"
                  onChange={(event) => setToDate(event.target.value)}
                  style={{ fontFamily: 'var(--font-sans)' }}
                />
              </div>
            </div>

            {hasActiveFilter ? (
              <div
                data-node-id="riwayat-filter-status"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)', borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-2)' }}
              >
                <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                  Menampilkan {filtered.length} dari {transactions.length} transaksi
                </span>
                <button type="button" className="riwayat-reset" onClick={resetFilters} data-action="reset-filters" style={{ fontFamily: 'var(--font-sans)' }}>
                  <iconify-icon icon="lucide:rotate-ccw" aria-hidden="true"></iconify-icon>
                  <span>Reset filter</span>
                </button>
              </div>
            ) : null}
          </section>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-3)' }} data-node-id="riwayat-summary">
            <div
              style={{
                background: 'var(--color-canvas)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-3)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <span
                  aria-hidden="true"
                  style={{ display: 'grid', placeItems: 'center', width: 28, height: 28, flexShrink: 0, borderRadius: 'var(--radius-xs)', background: 'var(--color-danger-soft)', color: 'var(--color-danger)', fontSize: 'var(--text-body-sm)', lineHeight: 'var(--leading-solid)' }}
                >
                  <iconify-icon icon="lucide:arrow-up-right" aria-hidden="true"></iconify-icon>
                </span>
                <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                  Pengeluaran
                </span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {rupiah(totalExpense)}
              </span>
            </div>
            <div
              style={{
                background: 'var(--color-canvas)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-card)',
                padding: 'var(--space-3)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                minWidth: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <span
                  aria-hidden="true"
                  style={{ display: 'grid', placeItems: 'center', width: 28, height: 28, flexShrink: 0, borderRadius: 'var(--radius-xs)', background: 'var(--color-positive-soft)', color: 'var(--color-positive)', fontSize: 'var(--text-body-sm)', lineHeight: 'var(--leading-solid)' }}
                >
                  <iconify-icon icon="lucide:arrow-down-left" aria-hidden="true"></iconify-icon>
                </span>
                <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                  Pemasukan
                </span>
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-heading)', fontVariantNumeric: 'tabular-nums', color: 'var(--color-positive)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {rupiah(totalIncome)}
              </span>
            </div>
          </div>

          <section
            data-node-id="riwayat-list-card"
            aria-labelledby="riwayat-list-title"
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
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
              <h2
                id="riwayat-list-title"
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-body-lg)',
                  fontWeight: 'var(--weight-medium)',
                  lineHeight: 'var(--leading-snug)',
                  letterSpacing: 'var(--tracking-heading)',
                  color: 'var(--color-text)',
                }}
              >
                Daftar Transaksi
              </h2>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                {filtered.length} dari {transactions.length}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div data-node-id="riwayat-empty" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 'var(--space-3)', paddingTop: 'var(--space-5)', paddingBottom: 'var(--space-3)' }}>
                <span
                  aria-hidden="true"
                  style={{ display: 'grid', placeItems: 'center', width: 56, height: 56, borderRadius: 'var(--radius-card)', background: 'var(--color-surface-muted)', color: 'var(--color-text-muted)', fontSize: 'var(--text-heading-sm)', lineHeight: 'var(--leading-solid)' }}
                >
                  <iconify-icon icon="lucide:search-x" aria-hidden="true"></iconify-icon>
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                  <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'var(--text-body-lg)', fontWeight: 'var(--weight-medium)', letterSpacing: 'var(--tracking-heading)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>
                    Nggak ketemu nih
                  </p>
                  <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
                    Coba ganti kata kunci atau hapus filter yang aktif.
                  </p>
                </div>
                <button type="button" className="riwayat-pill-btn" onClick={resetFilters} data-action="reset-filters-empty" style={{ fontFamily: 'var(--font-sans)' }}>
                  <iconify-icon icon="lucide:rotate-ccw" aria-hidden="true"></iconify-icon>
                  <span>Reset filter</span>
                </button>
              </div>
            ) : (
              groups.map((group) => (
                <div className="riwayat-group" key={group.date}>
                  <div className="riwayat-group-head">
                    <span className="riwayat-group-label">{dateLabel(group.date)}</span>
                    <span className="riwayat-group-total">{signedRupiah(group.net)}</span>
                  </div>
                  <ul className="riwayat-list">
                    {group.items.map((item) => {
                      const cat = CATEGORY[item.category] || CATEGORY.other;
                      const isIncome = item.type === 'income';
                      return (
                        <li className="riwayat-item" key={item.id}>
                          <button
                            type="button"
                            className="riwayat-row"
                            onClick={() => openDetail(item.id)}
                            data-action={'open-tx-' + item.id}
                            data-node-id={'riwayat-tx-' + item.id}
                            style={{ fontFamily: 'var(--font-sans)' }}
                          >
                            <span className="riwayat-tile" style={{ background: cat.tile, color: cat.ink }} aria-hidden="true">
                              <iconify-icon icon={cat.icon} aria-hidden="true"></iconify-icon>
                            </span>
                            <span className="riwayat-row-main">
                              <span className="riwayat-row-title">{item.note}</span>
                              <span className="riwayat-row-meta">{cat.label} · {item.time}</span>
                            </span>
                            <span className="riwayat-row-amount" style={{ color: isIncome ? 'var(--color-positive)' : 'var(--color-text)' }}>
                              {isIncome ? '+' : '\u2212'}Rp{formatNumber(item.amount)}
                            </span>
                            <iconify-icon icon="lucide:chevron-right" aria-hidden="true" className="riwayat-row-chevron"></iconify-icon>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </section>

          <p style={{ margin: 0, textAlign: 'center', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            CatatDuit · Tiga ketukan, boncos terhindar.
          </p>
        </main>
      </div>

      <nav className="riwayat-nav" data-node-id="riwayat-bottom-nav" aria-label="Navigasi utama">
        <div className="riwayat-nav-inner">
          <a href="#/catat" className="riwayat-nav-item" data-action="nav-catat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="riwayat-nav-icon"><iconify-icon icon="lucide:notebook-pen" aria-hidden="true"></iconify-icon></span>
            <span>Catat</span>
          </a>
          <a href="#/riwayat" className="riwayat-nav-item" aria-current="page" data-action="nav-riwayat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="riwayat-nav-icon"><iconify-icon icon="lucide:history" aria-hidden="true"></iconify-icon></span>
            <span>Riwayat</span>
          </a>
          <a href="#/analisis" className="riwayat-nav-item" data-action="nav-analisis" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="riwayat-nav-icon"><iconify-icon icon="lucide:chart-pie" aria-hidden="true"></iconify-icon></span>
            <span>Analisis</span>
          </a>
          <a href="#/pengaturan" className="riwayat-nav-item" data-action="nav-pengaturan" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="riwayat-nav-icon"><iconify-icon icon="lucide:settings" aria-hidden="true"></iconify-icon></span>
            <span>Pengaturan</span>
          </a>
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        className="riwayat-dialog"
        data-node-id="riwayat-dialog"
        aria-labelledby="riwayat-dialog-title"
        onClose={handleDialogClose}
        onCancel={handleDialogCancel}
      >
        {dialogMode !== 'closed' && selected ? (
          <div className="riwayat-dialog-form" style={{ fontFamily: 'var(--font-sans)' }}>
            {dialogMode === 'detail' ? (
              <>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', minWidth: 0 }}>
                    <span className="riwayat-tile" style={{ background: (CATEGORY[selected.category] || CATEGORY.other).tile, color: (CATEGORY[selected.category] || CATEGORY.other).ink }} aria-hidden="true">
                      <iconify-icon icon={(CATEGORY[selected.category] || CATEGORY.other).icon} aria-hidden="true"></iconify-icon>
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                      <span className="riwayat-dialog-sub">Detail Transaksi</span>
                      <h2 id="riwayat-dialog-title" className="riwayat-dialog-title" style={{ overflowWrap: 'anywhere' }}>{selected.note}</h2>
                    </div>
                  </div>
                  <button type="button" className="riwayat-icon-btn" aria-label="Tutup detail transaksi" onClick={closeDialog} data-action="close-dialog" style={{ fontFamily: 'var(--font-sans)' }}>
                    <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-2)', background: 'var(--color-surface-muted)', borderRadius: 'var(--radius-card)', padding: 'var(--space-4)' }}>
                  <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-label)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
                    {selected.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-amount)',
                      fontWeight: 'var(--weight-semibold)',
                      letterSpacing: 'var(--tracking-display)',
                      lineHeight: 'var(--leading-tight)',
                      fontVariantNumeric: 'tabular-nums',
                      color: selected.type === 'income' ? 'var(--color-positive)' : 'var(--color-text)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {selected.type === 'income' ? '+' : '\u2212'}Rp{formatNumber(selected.amount)}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                    <span className="riwayat-label">Kategori</span>
                    <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>
                      {(CATEGORY[selected.category] || CATEGORY.other).label}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
                    <span className="riwayat-label">Tanggal</span>
                    <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', textAlign: 'right' }}>
                      {dateLong(selected.date)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', padding: 'var(--space-3) 0' }}>
                    <span className="riwayat-label">Waktu input</span>
                    <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)', fontVariantNumeric: 'tabular-nums' }}>
                      {selected.time}
                    </span>
                  </div>
                </div>

                <div className="riwayat-actions">
                  <button type="button" className="riwayat-btn riwayat-btn--primary" onClick={startEdit} data-action="edit-transaction" style={{ fontFamily: 'var(--font-sans)' }}>
                    <iconify-icon icon="lucide:pencil" aria-hidden="true"></iconify-icon>
                    <span>Edit</span>
                  </button>
                  <button type="button" className="riwayat-btn riwayat-btn--danger-soft" onClick={() => setDialogMode('confirm')} data-action="ask-delete" style={{ fontFamily: 'var(--font-sans)' }}>
                    <iconify-icon icon="lucide:trash-2" aria-hidden="true"></iconify-icon>
                    <span>Hapus</span>
                  </button>
                </div>
              </>
            ) : null}

            {dialogMode === 'edit' ? (
              <form noValidate onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
                  <h2 id="riwayat-dialog-title" className="riwayat-dialog-title">Edit Transaksi</h2>
                  <button type="button" className="riwayat-icon-btn" aria-label="Tutup dialog" onClick={closeDialog} data-action="close-dialog" style={{ fontFamily: 'var(--font-sans)' }}>
                    <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label className="riwayat-label" htmlFor="riwayat-edit-amount">Nominal</label>
                  <div className={editError ? 'riwayat-amount has-error' : 'riwayat-amount'}>
                    <span className="riwayat-amount-currency" aria-hidden="true">Rp</span>
                    <input
                      ref={editAmountRef}
                      id="riwayat-edit-amount"
                      className="riwayat-amount-input"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="0"
                      value={editDisplay}
                      onChange={handleEditAmountChange}
                      aria-invalid={editError ? 'true' : undefined}
                      aria-describedby={editError ? 'riwayat-edit-error' : undefined}
                    />
                  </div>
                  {editError ? <p id="riwayat-edit-error" className="riwayat-error" role="alert">{editError}</p> : null}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <span id="riwayat-edit-cat-label" className="riwayat-label">Kategori</span>
                  <div className="riwayat-picks" role="group" aria-labelledby="riwayat-edit-cat-label">
                    {CATEGORY_IDS[selected.type].map((catId) => {
                      const cat = CATEGORY[catId];
                      return (
                        <button
                          key={catId}
                          type="button"
                          className="riwayat-pick"
                          aria-pressed={editCategory === catId}
                          onClick={() => setEditCategory(catId)}
                          data-action={'edit-cat-' + catId}
                          style={{ fontFamily: 'var(--font-sans)' }}
                        >
                          <span className="riwayat-pick-tile" style={{ background: cat.tile, color: cat.ink }} aria-hidden="true">
                            <iconify-icon icon={cat.icon} aria-hidden="true"></iconify-icon>
                          </span>
                          <span>{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label className="riwayat-label" htmlFor="riwayat-edit-note">Catatan</label>
                  <input
                    id="riwayat-edit-note"
                    className="riwayat-input"
                    type="text"
                    autoComplete="off"
                    maxLength={60}
                    placeholder="Contoh: nasi padang, bensin…"
                    value={editNote}
                    onChange={(event) => setEditNote(event.target.value)}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label className="riwayat-label" htmlFor="riwayat-edit-date">Tanggal</label>
                  <input
                    id="riwayat-edit-date"
                    className="riwayat-input"
                    type="date"
                    value={editDate}
                    min="2026-10-01"
                    max="2026-12-31"
                    onChange={(event) => { if (event.target.value) setEditDate(event.target.value); }}
                    style={{ fontFamily: 'var(--font-sans)', fontVariantNumeric: 'tabular-nums' }}
                  />
                </div>

                <div className="riwayat-actions" style={{ marginTop: 'var(--spacing-4)' }}>
                  <button type="button" className="riwayat-btn riwayat-btn--soft" onClick={() => { setEditError(''); setDialogMode('detail'); }} data-action="cancel-edit" style={{ fontFamily: 'var(--font-sans)' }}>
                    Batal
                  </button>
                  <button type="submit" className="riwayat-btn riwayat-btn--primary" data-action="save-edit" style={{ fontFamily: 'var(--font-sans)' }}>
                    <iconify-icon icon="lucide:check" aria-hidden="true"></iconify-icon>
                    <span>Simpan</span>
                  </button>
                </div>
              </form>
            ) : null}

            {dialogMode === 'confirm' ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 'var(--space-3)' }}>
                <span
                  aria-hidden="true"
                  style={{ display: 'grid', placeItems: 'center', width: 56, height: 56, borderRadius: 'var(--radius-card)', background: 'var(--color-danger-soft)', color: 'var(--color-danger)', fontSize: 'var(--text-heading-sm)', lineHeight: 'var(--leading-solid)' }}
                >
                  <iconify-icon icon="lucide:triangle-alert" aria-hidden="true"></iconify-icon>
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                  <h2 id="riwayat-dialog-title" className="riwayat-dialog-title">Hapus transaksi ini?</h2>
                  <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
                    "{selected.note}" sebesar {rupiah(selected.amount)} akan dihapus permanen dan nggak bisa dikembalikan.
                  </p>
                </div>
                <div className="riwayat-actions" style={{ width: '100%', marginTop: 'var(--spacing-4)' }}>
                  <button type="button" className="riwayat-btn riwayat-btn--soft" onClick={() => setDialogMode('detail')} data-action="cancel-delete" style={{ fontFamily: 'var(--font-sans)' }}>
                    Batal
                  </button>
                  <button type="button" className="riwayat-btn riwayat-btn--danger" onClick={handleDelete} data-action="confirm-delete" style={{ fontFamily: 'var(--font-sans)' }}>
                    <iconify-icon icon="lucide:trash-2" aria-hidden="true"></iconify-icon>
                    <span>Ya, Hapus</span>
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>

      {toast ? (
        <div className="riwayat-toast" role="status" aria-live="polite" data-node-id="riwayat-toast">
          <iconify-icon icon="lucide:circle-check" aria-hidden="true"></iconify-icon>
          <span>{toast.text}</span>
        </div>
      ) : null}
    </div>
  );
}
