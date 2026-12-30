export const INK = '#493b78'

export const lockerCss = `
@import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans&display=swap");

html, body, #root {
  margin: 0;
  padding: 0;
  height: 100%;
}

.lockers {
  --ink: ${INK};
  font: 17px "Pixelify Sans", monospace;
  color: #2c2250;
  background: #efeaff;
  padding: 16px;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.lockers * { box-sizing: border-box; }

.lockers header {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
}
.lockers h1 { margin: 0 auto 0 0; font-size: 30px; }
.header-logo { height: 48px; width: auto; margin-right: auto; }

.lockers button,
.lockers input,
.lockers select,
.lockers textarea {
  font: inherit;
  color: inherit;
  background: #fff;
  border: 4px solid var(--ink);
  padding: 6px 12px;
}
.lockers button { cursor: pointer; }
.lockers :focus-visible { outline: 4px solid #ffcf3f; }

.logout-btn { margin-left: auto; }

.wall-wrapper {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: stretch;
  margin: 0 48px;
  overflow: visible;
}

.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 36px;
  height: 64px;
  background: #ffcf3f;
  border: 4px solid var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  color: var(--ink);
  transition: transform 0.1s, box-shadow 0.1s;
}
.scroll-btn:active {
  transform: translateY(calc(-50% + 3px));
  box-shadow: 1px 1px 0 var(--ink);
}
.scroll-btn--left { left: -44px; }
.scroll-btn--right { right: -44px; }

.wall {
  display: grid;
  grid-template-rows: repeat(2, 1fr);
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 40px) / 4);
  gap: 8px;
  background: var(--ink);
  padding: 8px;
  flex: 1;
  min-height: 0;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  scroll-padding-left: 8px;
}
.wall::-webkit-scrollbar { display: none; }
.wall--single-row {
  grid-template-rows: 1fr;
}
.lockers .locker {
  scroll-snap-align: start;
  position: relative;
  background: var(--c);
  border: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  cursor: pointer;
}

/* Hover overlay */
.locker-overlay {
  position: absolute;
  inset: 0;
  background: rgba(73, 59, 120, 0.92);
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 12px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease;
  overflow-y: auto;
}
.lockers .locker:hover .locker-overlay,
.lockers .locker:focus-within .locker-overlay {
  opacity: 1;
  pointer-events: all;
}

.overlay-name {
  margin: 0;
  font-size: 16px;
  text-align: center;
  border-bottom: 2px solid rgba(255,255,255,0.3);
  padding-bottom: 6px;
}
.overlay-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.overlay-label {
  font-size: 11px;
  opacity: 0.7;
  min-width: 60px;
}
.overlay-value {
  flex: 1;
  font-size: 12px;
  word-break: break-all;
}
.overlay-value.mono { font-family: monospace; }
.overlay-notes { align-items: flex-start; }
.overlay-actions {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: auto;
}
.overlay-actions button {
  font-size: 12px;
  padding: 4px 8px;
  background: rgba(255,255,255,0.15);
  border: 2px solid rgba(255,255,255,0.5);
  color: #fff;
}
.overlay-actions .delete-btn { border-color: #ff6b6b; color: #ff6b6b; background: transparent; }
.overlay-actions .delete-armed { background: #cc2200; border-color: #cc2200; color: #fff; }
.locker-overlay .icon-btn {
  background: rgba(255,255,255,0.15);
  border: 2px solid rgba(255,255,255,0.5);
  color: #fff;
  font-size: 13px;
  padding: 3px 7px;
}

.door-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.door {
  position: absolute;
  inset: 10px 14px;
  border: 7px solid var(--ink);
}
.door::before,
.door::after {
  content: "";
  position: absolute;
  right: -14px;
  width: 20px;
  height: 28px;
  border: 5px solid var(--ink);
  background: linear-gradient(var(--c) 6px, var(--ink) 6px 11px, var(--c) 11px);
}
.door::before { top: 24px; }
.door::after  { bottom: 24px; }

.vent {
  position: absolute;
  width: 55px;
  height: 68px;
  background: repeating-linear-gradient(#fff8 0 8px, var(--ink) 8px 17px, transparent 17px 25px);
}
.tl, .tr { top: 16%; }
.bl, .br { bottom: 16%; }
.tl, .bl { left: 20%; }
.tr, .br { right: 20%; }

.tag {
  position: absolute;
  left: 6px;
  right: 10px;
  top: 42%;
  background: #fff;
  border: 4px solid var(--ink);
  padding: 3px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  text-align: center;
}

.locker-placeholder {
  background: var(--ink);
  opacity: 0.3;
}

.status { margin: 12px 0; }
.status.error { color: #cc2200; }
.empty-hint { color: #6b5c99; }

.panel {
  margin-top: 20px;
  max-width: 520px;
  background: #fff;
  border: 4px solid var(--ink);
  padding: 16px;
  display: grid;
  gap: 12px;
}
.panel h2 { margin: 0; font-size: 22px; }

.field-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.field-label {
  font-size: 13px;
  color: #6b5c99;
  min-width: 72px;
}
.field-value {
  flex: 1;
  word-break: break-all;
}
.field-value.mono { font-family: monospace; letter-spacing: 0.05em; }
.notes-row { align-items: flex-start; }
.field-value.notes { white-space: pre-wrap; }

.icon-btn {
  padding: 4px 8px;
  font-size: 14px;
  border: 3px solid var(--ink);
  background: #efeaff;
  flex-shrink: 0;
}

.panel-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
}

.delete-btn { color: #cc2200; }
.delete-armed { background: #cc2200; color: #fff; border-color: #cc2200; }

.form-error { color: #cc2200; margin: 0; }

.field-group { display: grid; gap: 4px; }
.field-group label { font-size: 13px; color: #6b5c99; }
.field-group input,
.field-group textarea { width: 100%; }
.field-required { color: #cc2200; }

/* Tabs */
.form-tabs {
  display: flex;
  gap: 0;
  border-bottom: 4px solid var(--ink);
  margin-bottom: 4px;
}
.tab {
  flex: 1;
  padding: 8px 12px;
  background: #d9d2f0;
  border: 4px solid var(--ink);
  border-bottom: none;
  font-size: 15px;
  cursor: pointer;
  color: #493b78;
}
.tab--active {
  background: #fff;
  position: relative;
  bottom: -4px;
  z-index: 1;
}
.tab-panel {
  display: grid;
  gap: 10px;
  padding-top: 8px;
}

.entry-form label {
  display: grid;
  gap: 4px;
}
.entry-form input,
.entry-form textarea {
  width: 100%;
}
.field-required { color: #cc2200; }
.form-divider { border: none; border-top: 4px solid var(--ink); margin: 4px 0; }
.form-section-label { margin: 0; font-size: 14px; color: #6b5c99; }
.form-hint { font-size: 12px; color: #6b5c99; }
.color-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: center; }
.color-swatch { width: 36px; height: 36px; border: 4px solid var(--ink); padding: 0; }
.color-swatch[aria-pressed="true"] { outline: 3px solid #ffcf3f; outline-offset: 2px; }
.color-picker-input { position: absolute; width: 0; height: 0; opacity: 0; pointer-events: none; }
.color-custom-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 12px;
  border: 4px solid var(--ink);
  background: #fff;
  cursor: pointer;
  font: inherit;
  color: inherit;
}
.sticker-row { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.sticker-row button[aria-pressed="true"] { background: #ffcf3f; }
.locker-preview { width: 160px; height: 200px; display: block; cursor: crosshair; position: relative; overflow: hidden; flex-shrink: 0; }
.lockers .locker.locker-preview { width: 160px; height: 200px; margin: 0 auto; }
.lockers .locker.locker-preview .vent { width: 28px; height: 36px; background: repeating-linear-gradient(#fff8 0 5px, var(--ink) 5px 11px, transparent 11px 16px); }.lockers .stripes { background-image: repeating-linear-gradient(90deg, #fff4 0 12px, transparent 12px 24px); }
.lockers .dots { background-image: radial-gradient(#fff8 4px, transparent 5px); background-size: 24px 24px; }
.sticker { position: absolute; transform: translate(-50%, -50%); pointer-events: none; filter: drop-shadow(2px 2px 0 var(--ink)); width: 12%; height: 12%; }
.sticker-row button svg { width: 28px; height: 28px; }
.lockers .locker.locker-preview .sticker { width: 16%; height: 16%; }

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(73, 59, 120, 0.55);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}
.modal-box {
  position: relative;
  background: #efeaff;
  border: 4px solid var(--ink);
  padding: 24px;
  width: min(520px, 92vw);
  max-height: 90vh;
  overflow-y: auto;
  display: grid;
  gap: 12px;
}
.modal-box .panel {
  margin: 0;
  border: none;
  padding: 0;
  background: transparent;
}
.modal-close {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  font-size: 14px;
  line-height: 1;
  background: #fff;
  border: 3px solid var(--ink);
}

.lockers button:disabled { opacity: 0.45; }

.float-bar {
  display: flex;
  gap: 0;
  border: 4px solid var(--ink);
  background: #efeaff;
  overflow: hidden;
  align-self: center;
  margin-top: 12px;
}
.float-search {
  font: inherit;
  color: inherit;
  background: #fff;
  border: none;
  border-right: 4px solid var(--ink);
  padding: 8px 14px;
  width: 220px;
  outline: none;
}
.float-search::placeholder { color: #9b8bb4; }
.float-add {
  font: inherit;
  color: var(--ink);
  background: #c6ff47;
  border: none !important;
  padding: 8px 16px;
  cursor: pointer;
  font-weight: bold;
  white-space: nowrap;
  box-shadow: none !important;
}
.float-add:hover { background: #b8f030; }
`
