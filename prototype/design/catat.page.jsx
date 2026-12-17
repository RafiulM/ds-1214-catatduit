import { useEffect, useRef, useState } from 'react';

export const fonts = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
];

export const css = `
*, *::before, *::after {
  box-sizing: border-box;
}

.catat-page {
  width: 100%;
  max-width: var(--container-phone);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4) calc(var(--space-20) + var(--space-5) + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}
@media (max-width: 359px) {
  .catat-page {
    padding-left: var(--space-3);
    padding-right: var(--space-3);
  }
}
.catat-greeting {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
}

.catat-hero {
  position: relative;
  overflow: hidden;
  padding: var(--space-5);
  box-shadow: 0 18px 32px -20px color-mix(in srgb, var(--color-primary-active) 85%, transparent);
}
.catat-hero::after {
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
.catat-hero > * {
  position: relative;
  z-index: 1;
}
.catat-hero-amount {
  font-family: var(--font-display);
  font-size: var(--text-amount);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
@media (max-width: 359px) {
  .catat-hero-amount {
    font-size: var(--text-heading-sm);
  }
}

.catat-month {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1);
  border-radius: var(--radius-pill);
  background: var(--color-hero-panel);
  border: 1px solid var(--color-hero-panel-border);
}
.catat-month-label {
  min-width: 60px;
  text-align: center;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-canvas);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
  white-space: nowrap;
}
.catat-month-btn {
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
.catat-month-btn:hover {
  background: var(--color-hero-panel-border);
  color: var(--color-canvas);
}
.catat-month-btn:active {
  background: var(--color-hero-track);
  color: var(--color-canvas);
}
.catat-month-btn:focus-visible {
  outline: 2px solid var(--color-lime);
  outline-offset: 2px;
}
.catat-month-btn:disabled {
  color: var(--color-on-primary);
  opacity: 0.4;
  cursor: not-allowed;
}
.catat-month-btn:disabled:hover {
  background: var(--color-hero-panel);
  color: var(--color-on-primary);
}

.catat-status {
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-2) var(--space-2);
  border-radius: var(--radius-pill);
  font-size: var(--text-2xs);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-tight);
  white-space: nowrap;
}
.catat-alert iconify-icon {
  flex-shrink: 0;
  margin-top: 1px;
}

.catat-sync {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-6);
  height: 36px;
  padding: 0 var(--space-3);
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-subtle);
  background: var(--color-canvas);
  color: var(--color-text-muted);
  font-family: var(--font-sans);
  font-size: var(--text-2xs);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-solid);
  white-space: nowrap;
}
button.catat-sync {
  cursor: pointer;
  transition: border-color var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control);
}
button.catat-sync:hover {
  border-color: var(--color-border);
  color: var(--color-text);
}
.catat-sync:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-sync iconify-icon {
  font-size: var(--text-body-md);
  color: var(--color-primary);
}
.catat-sync--on {
  background: var(--color-positive-soft);
  border-color: var(--color-positive-soft);
  color: var(--color-primary);
}
.catat-avatar {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: var(--radius-pill);
  background: var(--color-text);
  color: var(--color-lime);
  font-family: var(--font-display);
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-solid);
}

.catat-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-heading);
  color: var(--color-text);
}

.catat-seg {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-6);
  height: 44px;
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
.catat-seg:hover {
  color: var(--color-text);
}
.catat-seg[aria-pressed="true"] {
  background: var(--color-canvas);
  color: var(--color-text);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--color-text) 10%, transparent), 0 0 0 1px var(--color-border-subtle);
  cursor: default;
}
.catat-seg:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-seg iconify-icon {
  font-size: var(--text-body-md);
  color: var(--color-text-muted);
  transition: color var(--duration-control) var(--ease-control);
}
.catat-seg[aria-pressed="true"] iconify-icon {
  color: var(--color-primary);
}
.catat-seg--expense[aria-pressed="true"] iconify-icon {
  color: var(--color-danger);
}
.catat-seg--income[aria-pressed="true"] iconify-icon {
  color: var(--color-positive);
}

.catat-label {
  display: block;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
}

.catat-amount {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 64px;
  padding: 0 var(--space-4);
  background: var(--color-surface);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-card);
  transition: border-color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.catat-amount:hover {
  border-color: var(--color-border);
}
.catat-amount:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.catat-amount.has-error {
  border-color: var(--color-danger);
}
.catat-amount.has-error:focus-within {
  border-color: var(--color-danger);
  box-shadow: 0 0 0 4px var(--color-danger-soft);
}
.catat-amount-currency {
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  line-height: var(--leading-solid);
}
.catat-amount-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: none;
  background: var(--color-surface);
  color: var(--color-text);
  font-family: var(--font-display);
  font-size: var(--text-amount);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-display);
  line-height: var(--leading-tight);
  font-variant-numeric: tabular-nums;
}
.catat-amount-input::placeholder {
  color: var(--color-text-subtle);
  opacity: 1;
}
@media (max-width: 359px) {
  .catat-amount-input {
    font-size: var(--text-heading-sm);
  }
}

.catat-chip {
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
  line-height: var(--leading-solid);
  letter-spacing: var(--tracking-label);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), border-color var(--duration-control) var(--ease-control);
}
.catat-chip:hover {
  border-color: var(--color-border);
  color: var(--color-text);
}
.catat-chip[aria-pressed="true"] {
  background: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-lime);
}
.catat-chip:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.catat-cat {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-6);
  min-height: 86px;
  padding: var(--space-3) var(--space-1);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-tight);
  cursor: pointer;
  transition: border-color var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control), color var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.catat-cat:hover {
  border-color: var(--color-border);
  color: var(--color-text);
}
.catat-cat[aria-pressed="true"] {
  border-color: var(--color-primary);
  background: var(--color-canvas);
  color: var(--color-text);
  box-shadow: 0 8px 16px -10px color-mix(in srgb, var(--color-primary) 55%, transparent);
}
.catat-cat:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-cat-tile {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-control);
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}
.catat-cat-label {
  display: block;
}
.catat-cat-check {
  position: absolute;
  top: 6px;
  right: 6px;
  display: none;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--text-2xs);
  line-height: var(--leading-solid);
}
.catat-cat[aria-pressed="true"] .catat-cat-check {
  display: flex;
}

.catat-input {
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
.catat-input::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}
.catat-input:hover {
  border-color: var(--color-border);
}
.catat-input:focus-visible {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-positive-soft);
}
.catat-error {
  margin: 0;
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-snug);
  color: var(--color-danger);
}

.catat-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  width: 100%;
  height: 56px;
  padding: 0 var(--space-5);
  border: 0;
  border-radius: var(--radius-card);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--text-body-md);
  font-weight: var(--weight-bold);
  line-height: var(--leading-solid);
  letter-spacing: var(--tracking-label);
  cursor: pointer;
  box-shadow: 0 12px 22px -12px color-mix(in srgb, var(--color-primary) 70%, transparent);
  transition: transform var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control), box-shadow var(--duration-control) var(--ease-control);
}
.catat-cta:hover {
  transform: perspective(1200px) translateZ(16px);
  box-shadow: 0 16px 26px -12px color-mix(in srgb, var(--color-primary) 78%, transparent);
}
.catat-cta:active {
  transform: perspective(1200px) translateZ(-16px);
  background: var(--color-primary-active);
}
.catat-cta:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 3px;
}
.catat-cta iconify-icon {
  font-size: var(--text-body-lg);
  flex-shrink: 0;
}
.catat-cta--sm {
  height: 48px;
}

.catat-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--space-1);
  margin: calc(-1 * var(--space-1));
  border-radius: var(--radius-xs);
  color: var(--color-primary);
  font-size: var(--text-label-sm);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
  text-decoration: none;
  transition: color var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control);
}
.catat-link:hover {
  color: var(--color-primary-active);
  background: var(--color-positive-soft);
}
.catat-link:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-link iconify-icon {
  font-size: var(--text-body-sm);
}

.catat-group + .catat-group {
  margin-top: var(--space-2);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border-subtle);
}
.catat-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding-bottom: var(--space-1);
}
.catat-group-label {
  font-size: var(--text-label-sm);
  font-weight: var(--weight-bold);
  color: var(--color-text-muted);
  letter-spacing: var(--tracking-label);
  text-transform: uppercase;
  line-height: var(--leading-snug);
}
.catat-group-total {
  font-size: var(--text-label-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
  letter-spacing: var(--tracking-heading);
  line-height: var(--leading-snug);
}
.catat-tx-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}
.catat-tx {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) 0;
  border-bottom: 1px solid var(--color-border-subtle);
}
.catat-tx:last-child {
  border-bottom: 0;
  padding-bottom: var(--space-1);
}
.catat-tx:first-child {
  padding-top: var(--space-2);
}
.catat-tx-tile {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: var(--radius-control);
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}
.catat-tx-main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  flex: 1;
  min-width: 0;
}
.catat-tx-title {
  display: block;
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  color: var(--color-text);
  line-height: var(--leading-snug);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.catat-tx-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-1);
  font-size: var(--text-label-sm);
  color: var(--color-text-muted);
  line-height: var(--leading-snug);
}
.catat-tx-new {
  display: inline-flex;
  align-items: center;
  padding: 1px var(--space-1);
  border-radius: var(--radius-pill);
  background: var(--color-lime);
  color: var(--color-text);
  font-size: var(--text-2xs);
  font-weight: var(--weight-bold);
  letter-spacing: var(--tracking-label);
  line-height: var(--leading-snug);
}
.catat-tx-amount {
  flex-shrink: 0;
  font-size: var(--text-body-sm);
  font-weight: var(--weight-bold);
  font-variant-numeric: tabular-nums;
  letter-spacing: var(--tracking-heading);
  line-height: var(--leading-snug);
  white-space: nowrap;
}

.catat-nudge-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-6);
  height: 44px;
  padding: 0 var(--space-5);
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-bold);
  line-height: var(--leading-solid);
  letter-spacing: var(--tracking-label);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), transform var(--duration-control) var(--ease-control);
}
.catat-nudge-btn:hover {
  background: var(--color-primary-active);
}
.catat-nudge-btn:active {
  transform: scale(0.98);
}
.catat-nudge-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-nudge-skip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 var(--space-4);
  border: 1px solid var(--color-canvas);
  border-radius: var(--radius-pill);
  background: var(--color-canvas);
  color: var(--color-text);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: background var(--duration-control) var(--ease-control), border-color var(--duration-control) var(--ease-control);
}
.catat-nudge-skip:hover {
  background: var(--color-mint);
  border-color: var(--color-primary);
}
.catat-nudge-skip:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.catat-dialog {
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
.catat-dialog::backdrop {
  background: color-mix(in srgb, var(--color-text) 55%, transparent);
}
.catat-dialog-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.catat-dialog-badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: var(--radius-control);
  background: var(--color-positive-soft);
  color: var(--color-primary);
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}
.catat-dialog-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--text-body-lg);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-heading);
  color: var(--color-text);
}
.catat-dialog-sub {
  margin: 0;
  font-size: var(--text-label-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}
.catat-icon-btn {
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
.catat-icon-btn:hover {
  background: var(--color-border-subtle);
  color: var(--color-text);
}
.catat-icon-btn:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-dialog-skip {
  align-self: center;
  height: 40px;
  padding: 0 var(--space-4);
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-canvas);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-solid);
  cursor: pointer;
  transition: color var(--duration-control) var(--ease-control), background var(--duration-control) var(--ease-control);
}
.catat-dialog-skip:hover {
  background: var(--color-surface-muted);
  color: var(--color-text);
}
.catat-dialog-skip:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.catat-nav {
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
.catat-nav-inner {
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
.catat-nav-item {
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
.catat-nav-item:hover {
  color: var(--color-text);
  background: var(--color-surface-muted);
}
.catat-nav-item[aria-current="page"] {
  color: var(--color-primary);
  background: var(--color-positive-soft);
  font-weight: var(--weight-bold);
}
.catat-nav-item:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
.catat-nav-icon {
  display: grid;
  place-items: center;
  font-size: var(--text-body-lg);
  line-height: var(--leading-solid);
}

.catat-toast {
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
  animation: catatToastIn var(--duration-control) var(--ease-control);
}
.catat-toast iconify-icon {
  flex-shrink: 0;
  font-size: var(--text-body-lg);
  color: var(--color-lime);
}
@keyframes catatToastIn {
  from {
    opacity: 0;
    transform: translate(-50%, 12px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@media (max-width: 359px) {
  .catat-month-btn {
    width: 28px;
    height: 28px;
  }
  .catat-month-label {
    min-width: 52px;
  }
  .catat-hero {
    padding: var(--space-4);
  }
}

@media (prefers-reduced-motion: reduce) {

  .catat-cta,
  .catat-seg,
  .catat-seg iconify-icon,
  .catat-chip,
  .catat-cat,
  .catat-input,
  .catat-amount,
  .catat-month-btn,
  .catat-link,
  button.catat-sync,
  .catat-nudge-btn,
  .catat-nudge-skip,
  .catat-icon-btn,
  .catat-dialog-skip,
  .catat-nav-item {
    transition: none;
  }
  .catat-cta:hover,
  .catat-cta:active,
  .catat-nudge-btn:active {
    transform: none;
  }
  .catat-toast {
    animation: none;
  }
}
`;

const TODAY = '2026-12-15';
const YESTERDAY = '2026-12-14';
const DAILY_LIMIT = 150000;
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

const QUICK_AMOUNTS = {
  expense: [10000, 20000, 50000, 100000],
  income: [500000, 1000000, 2000000, 5000000],
};

const INITIAL_RECAPS = [
  { key: '2026-12', income: 7500000, expense: 4260000 },
  { key: '2026-11', income: 6200000, expense: 5456000 },
  { key: '2026-10', income: 6000000, expense: 6320000 },
];

const INITIAL_TRANSACTIONS = [
  { id: 'tx-1', type: 'expense', category: 'food', amount: 38000, note: 'Nasi padang + es teh', date: '2026-12-15', time: '12.40' },
  { id: 'tx-2', type: 'expense', category: 'food', amount: 18000, note: 'Kopi susu pagi', date: '2026-12-15', time: '09.20' },
  { id: 'tx-3', type: 'expense', category: 'transport', amount: 18000, note: 'Ojek online ke kantor', date: '2026-12-15', time: '08.15' },
  { id: 'tx-4', type: 'expense', category: 'shopping', amount: 48000, note: 'Sabun & sampo', date: '2026-12-15', time: '07.30' },
  { id: 'tx-5', type: 'expense', category: 'bills', amount: 150000, note: 'Listrik & air', date: '2026-12-14', time: '19.10' },
  { id: 'tx-6', type: 'expense', category: 'food', amount: 25000, note: 'Bakso malam', date: '2026-12-14', time: '19.45' },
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

function formatShort(value) {
  if (value >= 1000000) return String(value / 1000000).replace('.', ',') + 'jt';
  return String(value / 1000) + 'rb';
}

function monthLabel(key) {
  const parts = key.split('-').map(Number);
  return MONTH_NAMES[parts[1] - 1] + ' ' + parts[0];
}

function shortMonthLabel(key) {
  const parts = key.split('-').map(Number);
  return SHORT_MONTHS[parts[1] - 1] + ' ' + parts[0];
}

function dateLabel(iso) {
  if (iso === TODAY) return 'Hari ini';
  if (iso === YESTERDAY) return 'Kemarin';
  const parts = iso.split('-').map(Number);
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return DAY_NAMES[dt.getDay()] + ', ' + parts[2] + ' ' + MONTH_NAMES[parts[1] - 1];
}

function TxRow({ tx }) {
  const cat = CATEGORY[tx.category] || CATEGORY.other;
  const isIncome = tx.type === 'income';
  return (
    <li className="catat-tx" data-node-id={`catat-tx-${tx.id}`}>
      <span className="catat-tx-tile" style={{ background: cat.tile, color: cat.ink }} aria-hidden="true">
        <iconify-icon icon={cat.icon} aria-hidden="true"></iconify-icon>
      </span>
      <span className="catat-tx-main">
        <span className="catat-tx-title">{tx.note}</span>
        <span className="catat-tx-meta">
          {cat.label} · {tx.time}
          {tx.fresh ? <span className="catat-tx-new">Baru</span> : null}
        </span>
      </span>
      <span className="catat-tx-amount" style={{ color: isIncome ? 'var(--color-positive)' : 'var(--color-text)' }}>
        {isIncome ? '+' : '\u2212'}Rp{formatNumber(tx.amount)}
      </span>
    </li>
  );
}

export default function Page() {
  const [firstName, setFirstName] = useState('Rafi');
  const [signedUp, setSignedUp] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const [recaps, setRecaps] = useState(INITIAL_RECAPS);
  const [viewMonth, setViewMonth] = useState('2026-12');
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('food');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(TODAY);
  const [amountError, setAmountError] = useState('');
  const [toast, setToast] = useState(null);
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupError, setSignupError] = useState('');

  const amountRef = useRef(null);
  const dialogRef = useRef(null);
  const newTxRef = useRef(0);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const todayExpense = transactions.reduce(
    (sum, item) => (item.type === 'expense' && item.date === TODAY ? sum + item.amount : sum),
    0,
  );
  const budgetRatio = todayExpense / DAILY_LIMIT;
  const budgetLevel = budgetRatio > 1 ? 'over' : budgetRatio >= 0.8 ? 'warn' : 'safe';
  const budgetPct = Math.min(100, Math.round(budgetRatio * 100));
  const budgetFill = budgetLevel === 'over' ? 'var(--color-danger)' : budgetLevel === 'warn' ? 'var(--color-warning)' : 'var(--color-primary)';
  const budgetTileBg = budgetLevel === 'over' ? 'var(--color-danger-soft)' : budgetLevel === 'warn' ? 'var(--color-warning-soft)' : 'var(--color-positive-soft)';
  const budgetTileInk = budgetLevel === 'over' ? 'var(--color-danger)' : budgetLevel === 'warn' ? 'var(--color-warning-strong)' : 'var(--color-primary)';
  const budgetMessage = budgetLevel === 'over'
    ? 'Batas harian lewat ' + rupiah(todayExpense - DAILY_LIMIT) + '. Rem pengeluaran dulu ya.'
    : budgetLevel === 'warn'
      ? 'Hampir mentok! Sisa ' + rupiah(DAILY_LIMIT - todayExpense) + ' lagi hari ini.'
      : 'Sisa ' + rupiah(DAILY_LIMIT - todayExpense) + ' lagi untuk hari ini.';

  const recap = recaps.find((item) => item.key === viewMonth) || recaps[0];
  const monthKeys = recaps.map((item) => item.key);
  const monthIndex = monthKeys.indexOf(recap.key);
  const olderKey = monthKeys[monthIndex + 1];
  const newerKey = monthKeys[monthIndex - 1];
  const sisa = recap.income - recap.expense;
  const ratio = recap.income > 0 ? recap.expense / recap.income : recap.expense > 0 ? 2 : 0;
  const pct = Math.round(ratio * 100);
  const recapLevel = ratio > 1 ? 'over' : ratio >= 0.8 ? 'warn' : 'safe';
  const recapFill = recapLevel === 'over' ? 'var(--color-hero-danger)' : recapLevel === 'warn' ? 'var(--color-hero-warning)' : 'var(--color-lime)';
  const recapStatus = recapLevel === 'over' ? 'Boncos' : recapLevel === 'warn' ? 'Waspada' : 'Aman';
  const recapTitle = recapLevel === 'over' ? 'Boncos bulan ini' : 'Awas boncos!';
  const recapMessage = recapLevel === 'over'
    ? 'Pengeluaran ' + rupiah(-sisa) + ' lebih besar dari pemasukan. Yuk rem pengeluaran mulai sekarang.'
    : 'Pengeluaran sudah ' + pct + '% dari pemasukan bulan ini. Sisa ' + rupiah(sisa) + ' — jaga sampai akhir bulan.';

  const groups = [];
  const groupIndex = {};
  transactions.forEach((item) => {
    if (groupIndex[item.date] === undefined) {
      groupIndex[item.date] = groups.length;
      groups.push({ date: item.date, net: 0, items: [] });
    }
    const target = groups[groupIndex[item.date]];
    target.items.push(item);
    target.net += item.type === 'income' ? item.amount : -item.amount;
  });
  groups.sort((a, b) => (a.date < b.date ? 1 : -1));

  const displayAmount = amount ? formatNumber(Number(amount)) : '';
  const shownCategories = CATEGORY_IDS[type];
  const avatarLetter = firstName.charAt(0).toUpperCase();
  const transactionsNode = transactions.length === 0
    ? <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>Belum ada transaksi. Yuk catat yang pertama!</p>
    : groups.map((group) => (
        <div className="catat-group" key={group.date}>
          <div className="catat-group-head">
            <span className="catat-group-label">{dateLabel(group.date)}</span>
            <span className="catat-group-total">{signedRupiah(group.net)}</span>
          </div>
          <ul className="catat-tx-list">
            {group.items.map((item) => <TxRow key={item.id} tx={item} />)}
          </ul>
        </div>
      ));

  function chooseType(nextType) {
    if (nextType === type) return;
    setType(nextType);
    setCategory(nextType === 'expense' ? 'food' : 'salary');
    setAmountError('');
  }

  function handleAmountChange(event) {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 10);
    setAmount(digits);
    if (amountError) setAmountError('');
  }

  function pickQuick(value) {
    setAmount(String(value));
    setAmountError('');
  }

  function handleSave() {
    const value = Number(amount);
    if (!amount || !Number.isFinite(value) || value <= 0) {
      setAmountError('Masukkan nominal lebih dari 0 dulu ya.');
      if (amountRef.current) amountRef.current.focus();
      return;
    }
    const cleanNote = note.trim();
    const fallbackLabel = CATEGORY[category] ? CATEGORY[category].label : 'Lainnya';
    newTxRef.current += 1;
    const newTx = {
      id: 'tx-new-' + newTxRef.current,
      type,
      category,
      amount: value,
      note: cleanNote || fallbackLabel,
      date,
      time: 'Baru saja',
      fresh: true,
    };
    const monthKey = date.slice(0, 7);
    setTransactions((prev) => [newTx, ...prev]);
    setRecaps((prev) => {
      const exists = prev.some((item) => item.key === monthKey);
      if (!exists) {
        const created = { key: monthKey, income: 0, expense: 0 };
        created[type] += value;
        return [...prev, created].sort((a, b) => b.key.localeCompare(a.key));
      }
      return prev.map((item) => (item.key === monthKey ? { ...item, [type]: item[type] + value } : item));
    });
    setViewMonth(monthKey);
    setAmount('');
    setNote('');
    setAmountError('');
    setToast({ text: (type === 'expense' ? 'Pengeluaran ' : 'Pemasukan ') + rupiah(value) + ' tersimpan.' });
  }

  function openSignup() {
    setSignupError('');
    setSignupOpen(true);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeSignup() {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) dlg.close();
  }

  function handleDialogClose() {
    setSignupOpen(false);
    setSignupError('');
  }

  function handleDialogCancel() {
    setSignupOpen(false);
    setSignupError('');
  }

  function handleSignup(event) {
    event.preventDefault();
    const cleanName = signupName.trim();
    const cleanEmail = signupEmail.trim();
    if (cleanName.length < 2) {
      setSignupError('Nama kamu belum diisi (minimal 2 huruf).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setSignupError('Format email belum benar. Contoh: nama@email.com');
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError('Kata sandi minimal 6 karakter.');
      return;
    }
    setFirstName(cleanName.split(/\s+/)[0]);
    setSignedUp(true);
    setSignupError('');
    setSignupPassword('');
    setSignupOpen(false);
    closeSignup();
    setToast({ text: 'Akun dibuat! Catatanmu sekarang tersimpan di server.' });
  }

  function dismissNudge() {
    setNudgeDismissed(true);
    setToast({ text: 'Oke, catatanmu tetap aman di perangkat ini.' });
  }

  return (
    <div
      data-node-id="catat-root"
      style={{
        minHeight: '100dvh',
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div className="catat-page">
        <header
          data-node-id="catat-header"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', paddingTop: 'var(--space-1)' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
            <span
              className="catat-greeting"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-body-lg)',
                fontWeight: 'var(--weight-medium)',
                lineHeight: 'var(--leading-snug)',
                letterSpacing: 'var(--tracking-heading)',
                color: 'var(--color-text)',
              }}
            >
              Halo, {firstName}
            </span>
            <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-snug)' }}>
              Selasa, 15 Desember 2026
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexShrink: 0 }}>
            {signedUp ? (
              <span className="catat-sync catat-sync--on" data-node-id="catat-sync-status" title="Semua catatan tersimpan di server">
                <iconify-icon icon="lucide:cloud-check" aria-hidden="true"></iconify-icon>
                <span>Tersinkron</span>
              </span>
            ) : (
              <button
                type="button"
                className="catat-sync"
                data-node-id="catat-sync-status"
                data-action="open-signup"
                aria-haspopup="dialog"
                aria-expanded={signupOpen}
                title="Tersimpan di perangkat ini — buat akun untuk sinkron ke server"
                onClick={openSignup}
              >
                <iconify-icon icon="lucide:smartphone" aria-hidden="true"></iconify-icon>
                <span>Di perangkat</span>
              </button>
            )}
            <span className="catat-avatar" aria-hidden="true">{avatarLetter}</span>
          </div>
        </header>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <section
            className="catat-hero"
            data-node-id="catat-recap"
            aria-label="Rekap bulanan"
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
                <iconify-icon icon="lucide:wallet" aria-hidden="true" style={{ fontSize: 'var(--text-body-lg)', color: 'var(--color-lime)' }}></iconify-icon>
                <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-label)', lineHeight: 'var(--leading-snug)' }}>
                  Rekap bulanan
                </span>
              </div>
              <div className="catat-month" role="group" aria-label="Pilih bulan rekap" data-node-id="catat-month-switch">
                <button
                  type="button"
                  className="catat-month-btn"
                  aria-label="Lihat bulan sebelumnya"
                  disabled={!olderKey}
                  onClick={() => olderKey && setViewMonth(olderKey)}
                  data-action="prev-month"
                >
                  <iconify-icon icon="lucide:chevron-left" aria-hidden="true"></iconify-icon>
                </button>
                <span className="catat-month-label" aria-live="polite">{shortMonthLabel(recap.key)}</span>
                <button
                  type="button"
                  className="catat-month-btn"
                  aria-label="Lihat bulan berikutnya"
                  disabled={!newerKey}
                  onClick={() => newerKey && setViewMonth(newerKey)}
                  data-action="next-month"
                >
                  <iconify-icon icon="lucide:chevron-right" aria-hidden="true"></iconify-icon>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
              <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                {recapLevel === 'over' ? 'Kurang bulan ini' : 'Sisa uang bulan ini'}
              </span>
              <span className="catat-hero-amount" style={{ color: sisa < 0 ? 'var(--color-pink)' : 'var(--color-lime)' }}>
                {rupiah(sisa)}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.min(100, pct)}
                aria-label={'Pemakaian pemasukan bulan ' + monthLabel(recap.key)}
                style={{ height: 8, borderRadius: 'var(--radius-pill)', background: 'var(--color-hero-track)', overflow: 'hidden' }}
              >
                <div style={{ height: '100%', width: Math.min(100, pct) + '%', borderRadius: 'var(--radius-pill)', background: recapFill }}></div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                  Terpakai {pct}% dari pemasukan
                </span>
                <span className="catat-status" style={{ background: recapFill, color: 'var(--color-text)' }}>{recapStatus}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-3)' }}>
              <div
                style={{
                  background: 'var(--color-hero-panel)',
                  border: '1px solid var(--color-hero-panel-border)',
                  borderRadius: 'var(--radius-card)',
                  padding: 'var(--space-3)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--spacing-6)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-6)', fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                  <iconify-icon icon="lucide:arrow-down-left" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-lime)' }}></iconify-icon>
                  <span>Pemasukan</span>
                </div>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-md)', fontWeight: 'var(--weight-bold)', color: 'var(--color-canvas)', fontVariantNumeric: 'tabular-nums', letterSpacing: 'var(--tracking-heading)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  {rupiah(recap.income)}
                </span>
              </div>
              <div
                style={{
                  background: 'var(--color-hero-panel)',
                  border: '1px solid var(--color-hero-panel-border)',
                  borderRadius: 'var(--radius-card)',
                  padding: 'var(--space-3)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--spacing-6)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-6)', fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-on-primary)', lineHeight: 'var(--leading-snug)' }}>
                  <iconify-icon icon="lucide:arrow-up-right" aria-hidden="true" style={{ fontSize: 'var(--text-body-md)', color: 'var(--color-pink)' }}></iconify-icon>
                  <span>Pengeluaran</span>
                </div>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-md)', fontWeight: 'var(--weight-bold)', color: 'var(--color-canvas)', fontVariantNumeric: 'tabular-nums', letterSpacing: 'var(--tracking-heading)', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  {rupiah(recap.expense)}
                </span>
              </div>
            </div>

            {recapLevel !== 'safe' ? (
              <div
                className="catat-alert"
                role="status"
                data-node-id="catat-boncos-alert"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-2)',
                  background: recapLevel === 'over' ? 'var(--color-danger-soft)' : 'var(--color-warning-soft)',
                  color: recapLevel === 'over' ? 'var(--color-danger)' : 'var(--color-warning-strong)',
                  borderRadius: 'var(--radius-control)',
                  padding: 'var(--space-3)',
                }}
              >
                <iconify-icon icon="lucide:triangle-alert" aria-hidden="true" style={{ fontSize: 'var(--text-body-lg)' }}></iconify-icon>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                  <span style={{ fontSize: 'var(--text-label-md)', fontWeight: 'var(--weight-bold)', lineHeight: 'var(--leading-snug)' }}>{recapTitle}</span>
                  <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-medium)', lineHeight: 'var(--leading-normal)' }}>{recapMessage}</span>
                </div>
              </div>
            ) : null}
          </section>

          <section
            data-node-id="catat-entry-form"
            aria-labelledby="catat-entry-title"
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
              <h2 id="catat-entry-title" className="catat-title">Catat Transaksi</h2>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-4)',
                  height: 26,
                  padding: '0 var(--space-2)',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--color-lime)',
                  color: 'var(--color-text)',
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 'var(--weight-bold)',
                  letterSpacing: 'var(--tracking-label)',
                  lineHeight: 'var(--leading-solid)',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <iconify-icon icon="lucide:zap" aria-hidden="true" style={{ fontSize: 'var(--text-2xs)' }}></iconify-icon>
                <span>3 ketukan</span>
              </span>
            </div>

            <div
              role="group"
              aria-label="Jenis transaksi"
              data-node-id="catat-type-toggle"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 'var(--space-1)',
                padding: 'var(--space-1)',
                background: 'var(--color-surface-muted)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: 'var(--radius-card)',
              }}
            >
              <button
                type="button"
                className="catat-seg catat-seg--expense"
                aria-pressed={type === 'expense'}
                onClick={() => chooseType('expense')}
                data-action="type-expense"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <iconify-icon icon="lucide:arrow-up-right" aria-hidden="true"></iconify-icon>
                <span>Pengeluaran</span>
              </button>
              <button
                type="button"
                className="catat-seg catat-seg--income"
                aria-pressed={type === 'income'}
                onClick={() => chooseType('income')}
                data-action="type-income"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <iconify-icon icon="lucide:arrow-down-left" aria-hidden="true"></iconify-icon>
                <span>Pemasukan</span>
              </button>
            </div>

            <div data-node-id="catat-amount-group" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <label className="catat-label" htmlFor="catat-amount-input">Nominal</label>
              <div className={amountError ? 'catat-amount has-error' : 'catat-amount'}>
                <span className="catat-amount-currency" aria-hidden="true">Rp</span>
                <input
                  ref={amountRef}
                  id="catat-amount-input"
                  className="catat-amount-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={displayAmount}
                  onChange={handleAmountChange}
                  aria-invalid={amountError ? 'true' : undefined}
                  aria-describedby={amountError ? 'catat-amount-error' : undefined}
                />
              </div>
              {amountError ? (
                <p id="catat-amount-error" className="catat-error" role="alert">{amountError}</p>
              ) : null}
              <div
                data-node-id="catat-quick-group"
                role="group"
                aria-label="Pilih nominal cepat"
                style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}
              >
                {QUICK_AMOUNTS[type].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="catat-chip"
                    aria-pressed={Number(amount) === value}
                    onClick={() => pickQuick(value)}
                    data-action={'quick-amount-' + value}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {formatShort(value)}
                  </button>
                ))}
              </div>
            </div>

            <div data-node-id="catat-category-group" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <span id="catat-category-label" className="catat-label">Kategori</span>
              <div
                role="group"
                aria-labelledby="catat-category-label"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--space-2)' }}
              >
                {shownCategories.map((catId) => {
                  const cat = CATEGORY[catId];
                  return (
                    <button
                      key={catId}
                      type="button"
                      className="catat-cat"
                      aria-pressed={category === catId}
                      onClick={() => setCategory(catId)}
                      data-action={'category-' + catId}
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      <span className="catat-cat-check" aria-hidden="true">
                        <iconify-icon icon="lucide:check" aria-hidden="true"></iconify-icon>
                      </span>
                      <span className="catat-cat-tile" style={{ background: cat.tile, color: cat.ink }} aria-hidden="true">
                        <iconify-icon icon={cat.icon} aria-hidden="true"></iconify-icon>
                      </span>
                      <span className="catat-cat-label">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div data-node-id="catat-note-group" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <label className="catat-label" htmlFor="catat-note-input">
                Catatan <span style={{ fontWeight: 'var(--weight-medium)' }}>(opsional)</span>
              </label>
              <input
                id="catat-note-input"
                className="catat-input"
                type="text"
                autoComplete="off"
                maxLength={60}
                placeholder="Contoh: nasi padang, bensin…"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </div>

            <div data-node-id="catat-date-group" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <label className="catat-label" htmlFor="catat-date-input">Tanggal</label>
              <input
                id="catat-date-input"
                className="catat-input"
                type="date"
                value={date}
                min="2026-10-01"
                max="2026-12-31"
                onChange={(event) => { if (event.target.value) setDate(event.target.value); }}
                style={{ fontFamily: 'var(--font-sans)', fontVariantNumeric: 'tabular-nums' }}
              />
            </div>

            <button
              type="button"
              className="catat-cta"
              onClick={handleSave}
              data-action="save-transaction"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <iconify-icon icon={type === 'expense' ? 'lucide:check' : 'lucide:plus'} aria-hidden="true"></iconify-icon>
              <span>{type === 'expense' ? 'Simpan Pengeluaran' : 'Simpan Pemasukan'}</span>
            </button>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--spacing-6)',
                fontSize: 'var(--text-label-sm)',
                fontWeight: 'var(--weight-medium)',
                color: 'var(--color-text-muted)',
                lineHeight: 'var(--leading-snug)',
                marginTop: 'calc(-1 * var(--space-1))',
              }}
            >
              <iconify-icon icon="lucide:lock" aria-hidden="true" style={{ fontSize: 'var(--text-label-sm)' }}></iconify-icon>
              <span>{signedUp ? 'Langsung tersinkron ke server' : 'Tersimpan otomatis di perangkat ini'}</span>
            </span>
          </section>

          <section
            data-node-id="catat-budget"
            aria-label="Batas pengeluaran harian"
            style={{
              background: 'var(--color-canvas)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-panel)',
              padding: 'var(--space-4)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: 'grid',
                placeItems: 'center',
                width: 44,
                height: 44,
                flexShrink: 0,
                borderRadius: 'var(--radius-control)',
                background: budgetTileBg,
                color: budgetTileInk,
                fontSize: 'var(--text-body-lg)',
                lineHeight: 'var(--leading-solid)',
              }}
            >
              <iconify-icon icon="lucide:gauge" aria-hidden="true"></iconify-icon>
            </span>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--text-body-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text)', lineHeight: 'var(--leading-snug)' }}>
                  Batas harian
                </span>
                <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-text-muted)', fontVariantNumeric: 'tabular-nums', lineHeight: 'var(--leading-snug)', whiteSpace: 'nowrap' }}>
                  {rupiah(todayExpense)} / {rupiah(DAILY_LIMIT)}
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={budgetPct}
                aria-label="Pemakaian batas harian"
                style={{ height: 8, borderRadius: 'var(--radius-pill)', background: 'var(--color-border-subtle)', overflow: 'hidden' }}
              >
                <div style={{ height: '100%', width: budgetPct + '%', borderRadius: 'var(--radius-pill)', background: budgetFill }}></div>
              </div>
              <span style={{ fontSize: 'var(--text-label-sm)', fontWeight: 'var(--weight-semibold)', color: budgetTileInk, lineHeight: 'var(--leading-snug)' }}>
                {budgetMessage}
              </span>
            </div>
          </section>

          <section
            data-node-id="catat-transactions"
            aria-labelledby="catat-transactions-title"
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
              <h2 id="catat-transactions-title" className="catat-title">Transaksi Terbaru</h2>
              <a
                className="catat-link"
                href="#/riwayat"
                data-action="view-all-transactions"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                <span>Lihat semua</span>
                <iconify-icon icon="lucide:chevron-right" aria-hidden="true"></iconify-icon>
              </a>
            </div>
            {transactionsNode}
          </section>

          {!signedUp && !nudgeDismissed ? (
            <section
              data-node-id="catat-account-nudge"
              aria-labelledby="catat-nudge-title"
              style={{
                background: 'var(--color-mint)',
                borderRadius: 'var(--radius-panel)',
                padding: 'var(--space-5)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <span
                  aria-hidden="true"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    borderRadius: 'var(--radius-control)',
                    background: 'var(--color-canvas)',
                    color: 'var(--color-primary)',
                    fontSize: 'var(--text-body-lg)',
                    lineHeight: 'var(--leading-solid)',
                  }}
                >
                  <iconify-icon icon="lucide:cloud-check" aria-hidden="true"></iconify-icon>
                </span>
                <h2
                  id="catat-nudge-title"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-body-md)',
                    fontWeight: 'var(--weight-medium)',
                    lineHeight: 'var(--leading-snug)',
                    letterSpacing: 'var(--tracking-heading)',
                    color: 'var(--color-text)',
                  }}
                >
                  Biar catatanmu nggak hilang
                </h2>
              </div>
              <p style={{ margin: 0, fontSize: 'var(--text-body-sm)', color: 'var(--color-text)', lineHeight: 'var(--leading-normal)' }}>
                Buat akun gratis — catatan tersimpan aman di server dan bisa dibuka di ponsel lain.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <button
                  type="button"
                  className="catat-nudge-btn"
                  onClick={openSignup}
                  data-action="open-signup-nudge"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  <span>Buat Akun</span>
                  <iconify-icon icon="lucide:chevron-right" aria-hidden="true"></iconify-icon>
                </button>
                <button
                  type="button"
                  className="catat-nudge-skip"
                  onClick={dismissNudge}
                  data-action="dismiss-nudge"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  Nanti saja
                </button>
              </div>
            </section>
          ) : null}

          <p style={{ margin: 0, textAlign: 'center', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-medium)', color: 'var(--color-text-muted)', lineHeight: 'var(--leading-normal)' }}>
            CatatDuit · Tiga ketukan, boncos terhindar.
          </p>
        </main>
      </div>

      <nav className="catat-nav" data-node-id="catat-bottom-nav" aria-label="Navigasi utama">
        <div className="catat-nav-inner">
          <a href="#/catat" className="catat-nav-item" aria-current="page" data-action="nav-catat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="catat-nav-icon"><iconify-icon icon="lucide:notebook-pen" aria-hidden="true"></iconify-icon></span>
            <span>Catat</span>
          </a>
          <a href="#/riwayat" className="catat-nav-item" data-action="nav-riwayat" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="catat-nav-icon"><iconify-icon icon="lucide:history" aria-hidden="true"></iconify-icon></span>
            <span>Riwayat</span>
          </a>
          <a href="#/analisis" className="catat-nav-item" data-action="nav-analisis" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="catat-nav-icon"><iconify-icon icon="lucide:chart-pie" aria-hidden="true"></iconify-icon></span>
            <span>Analisis</span>
          </a>
          <a href="#/pengaturan" className="catat-nav-item" data-action="nav-pengaturan" style={{ fontFamily: 'var(--font-sans)' }}>
            <span className="catat-nav-icon"><iconify-icon icon="lucide:settings" aria-hidden="true"></iconify-icon></span>
            <span>Pengaturan</span>
          </a>
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        className="catat-dialog"
        data-node-id="catat-signup-dialog"
        aria-labelledby="catat-signup-title"
        onClose={handleDialogClose}
        onCancel={handleDialogCancel}
      >
        <form className="catat-dialog-form" noValidate onSubmit={handleSignup} style={{ fontFamily: 'var(--font-sans)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', minWidth: 0 }}>
              <span className="catat-dialog-badge" aria-hidden="true">
                <iconify-icon icon="lucide:cloud-check" aria-hidden="true"></iconify-icon>
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', minWidth: 0 }}>
                <h2 id="catat-signup-title" className="catat-dialog-title">Buat akun CatatDuit</h2>
                <p className="catat-dialog-sub">Gratis, data langsung tersimpan di server.</p>
              </div>
            </div>
            <button
              type="button"
              className="catat-icon-btn"
              aria-label="Tutup dialog"
              onClick={closeSignup}
              data-action="close-signup"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            <label className="catat-label" htmlFor="catat-signup-name">Nama</label>
            <input
              id="catat-signup-name"
              className="catat-input"
              type="text"
              autoComplete="name"
              placeholder="Nama kamu"
              value={signupName}
              onChange={(event) => { setSignupName(event.target.value); if (signupError) setSignupError(''); }}
              aria-invalid={signupError ? 'true' : undefined}
              style={{ fontFamily: 'var(--font-sans)' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            <label className="catat-label" htmlFor="catat-signup-email">Email</label>
            <input
              id="catat-signup-email"
              className="catat-input"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nama@email.com"
              value={signupEmail}
              onChange={(event) => { setSignupEmail(event.target.value); if (signupError) setSignupError(''); }}
              aria-invalid={signupError ? 'true' : undefined}
              style={{ fontFamily: 'var(--font-sans)' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
            <label className="catat-label" htmlFor="catat-signup-password">Kata sandi</label>
            <input
              id="catat-signup-password"
              className="catat-input"
              type="password"
              autoComplete="new-password"
              placeholder="Minimal 6 karakter"
              value={signupPassword}
              onChange={(event) => { setSignupPassword(event.target.value); if (signupError) setSignupError(''); }}
              aria-invalid={signupError ? 'true' : undefined}
              style={{ fontFamily: 'var(--font-sans)' }}
            />
          </div>

          {signupError ? <p className="catat-error" role="alert">{signupError}</p> : null}

          <button type="submit" className="catat-cta catat-cta--sm" data-action="submit-signup" style={{ fontFamily: 'var(--font-sans)' }}>
            <iconify-icon icon="lucide:check" aria-hidden="true"></iconify-icon>
            <span>Daftar &amp; Simpan Data</span>
          </button>
          <button type="button" className="catat-dialog-skip" onClick={closeSignup} data-action="skip-signup" style={{ fontFamily: 'var(--font-sans)' }}>
            Nanti saja
          </button>
        </form>
      </dialog>

      {toast ? (
        <div className="catat-toast" role="status" aria-live="polite" data-node-id="catat-toast">
          <iconify-icon icon="lucide:circle-check" aria-hidden="true"></iconify-icon>
          <span>{toast.text}</span>
        </div>
      ) : null}
    </div>
  );
}
