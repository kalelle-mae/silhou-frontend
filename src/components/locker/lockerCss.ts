export const INK = '#493b78'

export const lockerCss = `
@import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans&display=swap");

.lockers {
  --ink: ${INK};
  font: 17px "Pixelify Sans", monospace;
  color: #2c2250;
  background: #efeaff;
  padding: 16px;
  min-height: 100vh;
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

.wall {
  display: grid;
  grid-auto-flow: column;
  grid-template-rows: repeat(2, 240px);
  grid-auto-columns: 160px;
  gap: 8px;
  overflow-x: auto;
  overscroll-behavior: contain;
  background: var(--ink);
  padding: 8px;
}

.lockers .locker {
  position: relative;
  background: var(--c);
  border: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}
.lockers .locker[aria-pressed="true"] {
  outline: 6px solid #ffcf3f;
  outline-offset: -6px;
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
  width: 26px;
  height: 36px;
  background: repeating-linear-gradient(#fff8 0 4px, var(--ink) 4px 9px, transparent 9px 13px);
}
.tl, .tr { top: 24px; }
.bl, .br { bottom: 24px; }
.tl, .bl { left: 18px; }
.tr, .br { right: 18px; }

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
}

.delete-btn { color: #cc2200; }
.delete-armed { background: #cc2200; color: #fff; border-color: #cc2200; }

.form-error { color: #cc2200; margin: 0; }

.field-group { display: grid; gap: 4px; }
.field-group label { font-size: 13px; color: #6b5c99; }
.field-group input,
.field-group textarea { width: 100%; }
.field-required { color: #cc2200; }

.entry-form label {
  display: grid;
  gap: 4px;
}
.entry-form input,
.entry-form textarea {
  width: 100%;
}
.field-required { color: #cc2200; }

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
`
