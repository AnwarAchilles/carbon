/* ============================================================
 * CARBON — app.js
 * Load assets/exura/exura.js first.
 * Static: all data below is DUMMY (no server / API).
 *
 *   Shared : escapeHtml, toast, Modal (open/close/confirm), mobile sidebar, tabs, password eye
 *   Generic: data-toast, data-confirm, data-delete, declarative list filters (data-filter …)
 *   Pages  : <body data-page="…"> picks the init to run (home | table | form | login | workspace | notifications | docs | profile | register)
 * ============================================================ */

function escapeHtml(text) {
  return Exura.escape(text == null ? '' : text);
}

let toastTimer;
function toast(message, type = '') {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.className = 'ax-toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function money(n) { return '$' + Math.round(Number(n) || 0).toLocaleString('en-US'); }


/* ============================================================
 * MODAL  — <div modal id="…"><div modal-container><… modal-content>
 * ============================================================ */

const Modal = {
  open(id) {
    const el = document.getElementById(id);
    el.classList.add('open');
    const first = el.querySelector('input:not([type=hidden])');
    if (first) setTimeout(() => first.focus(), 30);
  },
  close(id) {
    document.getElementById(id).classList.remove('open');
  },
  init() {
    document.querySelectorAll('[modal]').forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close]') || e.target.hasAttribute('modal-container')) modal.classList.remove('open');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.querySelectorAll('[modal].open').forEach((m) => m.classList.remove('open'));
    });
  },
  // Promise<boolean>: true when the user agrees
  confirm(title, text, okLabel = 'Yes, continue', danger = true) {
    return new Promise((resolve) => {
      document.getElementById('confirm-title').textContent = title;
      document.getElementById('confirm-text').innerHTML = text;
      const ok = document.getElementById('confirm-ok');
      ok.textContent = okLabel;
      ok.className = 'ax-btn ' + (danger ? 'ax-btn-danger' : 'ax-btn-light');
      const modal = document.getElementById('modal-confirm');
      const done = (value) => {
        modal.classList.remove('open');
        ok.removeEventListener('click', yes);
        modal.removeEventListener('click', no);
        resolve(value);
      };
      const yes = () => done(true);
      const no = (e) => { if (e.target.closest('[data-close]') || e.target.hasAttribute('modal-container')) done(false); };
      ok.addEventListener('click', yes);
      modal.addEventListener('click', no);
      modal.classList.add('open');
    });
  },
};

// first invalid field → { el, message }
function firstInvalid(form) {
  const el = form.querySelector('input:invalid, select:invalid, textarea:invalid');
  if (!el) return null;
  const label = form.querySelector(`label[for="${el.id}"]`)?.textContent.replace('*', '').trim() || 'This field';
  const v = el.validity;
  const why = v.valueMissing ? (el.tagName === 'SELECT' ? 'must be selected' : 'is required')
    : v.typeMismatch ? 'has an invalid format' : v.tooLong ? 'is too long' : el.validationMessage;
  return { el, message: `${label} ${why}.` };
}


/* ============================================================
 * SHELL: sidebar, tabs, password eye
 * ============================================================ */

function initShell() {
  Modal.init();

  // sidebar on small screens
  document.querySelectorAll('[data-side-open]').forEach((b) => b.addEventListener('click', () => document.body.classList.add('side-open')));
  const veil = document.getElementById('sidebar-veil');
  if (veil) veil.addEventListener('click', () => document.body.classList.remove('side-open'));

  // generic tabs: <div class="ax-tabs" data-tabs="name"><button data-tab="a"> … <div data-pane-of="name" data-pane="a">
  document.querySelectorAll('[data-tabs]').forEach((tabs) => {
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]');
      if (!b) return;
      tabs.querySelectorAll('[data-tab]').forEach((x) => x.classList.toggle('active', x === b));
      document.querySelectorAll(`[data-pane-of="${tabs.dataset.tabs}"]`).forEach((p) => { p.hidden = p.dataset.pane !== b.dataset.tab; });
    });
  });

  // show / hide password
  document.querySelectorAll('.ax-input-eye').forEach((b) => b.addEventListener('click', () => {
    const input = b.parentElement.querySelector('input');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    b.innerHTML = `<i class="bx ${show ? 'bx-hide' : 'bx-show'}"></i>`;
  }));

  // sample topbar buttons
  const upd = document.getElementById('demo-update');
  if (upd) upd.addEventListener('click', () => toast('Sample topbar action (dummy)'));
  const out = document.getElementById('logout');
  if (out) out.addEventListener('click', () => { location.href = 'login.html'; });
}


/* ============================================================
 * PAGE · TABLE (table.html) — ExuraJS modules + dummy data
 * ============================================================ */

const DEMO_STATUS = {
  PENDING: ['Pending', 'ax-chip-warn'],
  ACTIVE: ['Active', 'ax-chip-ok'],
  REJECTED: ['Rejected', 'ax-chip-bad'],
};

const DEMO_ROWS = [
  { id: 1, code: 'REC-0001', name: 'Northwind Trading Co.', region: 'Seattle, WA', lead: 'Emma Carter', status: 'ACTIVE', amount: 125000, date: '2026-11-02' },
  { id: 2, code: 'REC-0002', name: 'Bluebird Logistics', region: 'Austin, TX', lead: 'Liam Walker', status: 'PENDING', amount: 48000, date: '2026-11-18' },
  { id: 3, code: 'REC-0003', name: 'Greenfield Farms', region: 'Boise, ID', lead: 'Olivia Reed', status: 'ACTIVE', amount: 87500, date: '2026-10-21' },
  { id: 4, code: 'REC-0004', name: 'Harbor Fisheries', region: 'Portland, ME', lead: 'Noah Bennett', status: 'REJECTED', amount: 12000, date: '2026-09-30' },
  { id: 5, code: 'REC-0005', name: 'Summit Employees Union', region: 'Denver, CO', lead: 'Ava Mitchell', status: 'PENDING', amount: 64250, date: '2026-11-25' },
  { id: 6, code: 'REC-0006', name: 'Brightside Creative Studio', region: 'Chicago, IL', lead: 'Lucas Hayes', status: 'ACTIVE', amount: 31800, date: '2026-08-14' },
];

// ExuraJS module: <exura-demostats> with {{total}} {{wait}} {{active}} {{rejected}}
Exura.module(function demostats() {
  const { state, effect, render } = demostats;
  ['total', 'wait', 'active', 'rejected'].forEach((k) => state.set(k, '–'));
  effect(() => render(), null);
});

// ExuraJS module: <exura-demolist>{{{body}}}</exura-demolist> (raw HTML)
Exura.module(function demolist() {
  const { state, effect, render } = demolist;
  state.set('body', `<div class="ax-table-scroll"><table class="ax-table"><tbody>
    ${'<tr><td><div class="ax-skeleton"></div></td><td><div class="ax-skeleton"></div></td><td><div class="ax-skeleton"></div></td></tr>'.repeat(3)}
    </tbody></table></div>`);
  effect(() => render(), ['body']);
});

const Demo = {
  rows: DEMO_ROWS.slice(),
  query: '',
  status: '',
  seq: DEMO_ROWS.length,

  chip(s) {
    const [label, cls] = DEMO_STATUS[s] || [s, ''];
    return `<span class="ax-chip ${cls}"><span class="ax-dot"></span>${escapeHtml(label)}</span>`;
  },

  paint() {
    const count = (s) => this.rows.filter((r) => r.status === s).length;
    demostats.state.set('total', this.rows.length);
    demostats.state.set('wait', count('PENDING'));
    demostats.state.set('active', count('ACTIVE'));
    demostats.state.set('rejected', count('REJECTED'));
    document.querySelectorAll('#demo-tabs [data-status]').forEach((b) => {
      const n = b.dataset.status ? count(b.dataset.status) : this.rows.length;
      b.innerHTML = `${b.dataset.label}<b>${n}</b>`;
    });

    const q = this.query.toLowerCase();
    const rows = this.rows.filter((r) => (!this.status || r.status === this.status)
      && (!q || [r.code, r.name, r.region, r.lead].join(' ').toLowerCase().includes(q)));
    const body = rows.map((r) => `
      <tr data-id="${r.id}">
        <td><b>${escapeHtml(r.name)}</b><small>${escapeHtml(r.code)}</small></td>
        <td>${escapeHtml(r.region)}</td>
        <td>${escapeHtml(r.lead)}</td>
        <td><b>${money(r.amount)}</b></td>
        <td>${this.chip(r.status)}</td>
        <td>${escapeHtml(new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }))}</td>
        <td class="ax-actions-cell">
          <button class="ax-icon-btn" data-act="edit" type="button" title="Edit" aria-label="Edit"><i class="bx bx-pencil"></i></button>
          <button class="ax-icon-btn" data-act="delete" type="button" title="Delete" aria-label="Delete"><i class="bx bx-trash"></i></button>
        </td>
      </tr>`).join('');
    demolist.state.set('body', body
      ? `<div class="ax-table-scroll"><table class="ax-table"><thead><tr><th>Name</th><th>Region</th><th>Owner</th><th>Value</th><th>Status</th><th>Date</th><th></th></tr></thead><tbody>${body}</tbody></table></div>`
      : '<div class="ax-empty"><b>No data</b><span>Change the search or status filter.</span></div>');
  },

  open(row) {
    const form = document.getElementById('demo-form');
    form.reset();
    document.getElementById('demo-form-error').hidden = true;
    document.getElementById('demo-form-title').textContent = row ? `Edit ${row.code}` : 'Add Record';
    const f = form.elements;
    f.id.value = row ? row.id : '';
    if (row) ['name', 'region', 'lead', 'amount', 'status', 'date'].forEach((k) => { f[k].value = row[k]; });
    Modal.open('modal-demo');
  },

  save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const error = document.getElementById('demo-form-error');
    const bad = firstInvalid(form);
    if (bad) { error.textContent = bad.message; error.hidden = false; bad.el.focus(); return; }
    const f = form.elements;
    const data = { name: f.name.value.trim(), region: f.region.value.trim(), lead: f.lead.value.trim(), amount: Number(f.amount.value) || 0, status: f.status.value, date: f.date.value };
    if (f.id.value) {
      Object.assign(this.rows.find((r) => r.id === Number(f.id.value)), data);
      toast('Record updated (dummy)');
    } else {
      this.seq++;
      this.rows.unshift({ id: this.seq, code: 'REC-' + String(this.seq).padStart(4, '0'), ...data });
      toast('Record added (dummy)');
    }
    Modal.close('modal-demo');
    this.paint();
  },

  async action(act, id) {
    const row = this.rows.find((r) => r.id === id);
    if (!row) return;
    if (act === 'edit') return this.open(row);
    if (act === 'delete' && await Modal.confirm('Delete record?', `${escapeHtml(row.code)} · ${escapeHtml(row.name)}`, 'Delete')) {
      this.rows = this.rows.filter((r) => r.id !== id);
      toast(`${row.code} deleted (dummy)`);
      this.paint();
    }
  },
};

function initTablePage() {
  demostats();   // an ExuraJS module only comes alive once its function is called
  demolist();
  document.getElementById('demo-new').addEventListener('click', () => Demo.open(null));
  document.getElementById('demo-form').addEventListener('submit', (e) => Demo.save(e));
  document.getElementById('demo-search').addEventListener('input', (e) => { Demo.query = e.target.value; Demo.paint(); });
  document.getElementById('demo-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-status]');
    if (!b) return;
    document.querySelectorAll('#demo-tabs [data-status]').forEach((x) => x.classList.toggle('active', x === b));
    Demo.status = b.dataset.status;
    Demo.paint();
  });
  document.querySelector('exura-demolist').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (b) Demo.action(b.dataset.act, Number(b.closest('tr').dataset.id));
  });
  setTimeout(() => Demo.paint(), 400);   // short delay so the loading skeleton is visible
}


/* ============================================================
 * PAGE · FORM (form.html)
 * ============================================================ */

function initFormPage() {
  const form = document.getElementById('demo-page-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const error = document.getElementById('demo-page-error');
    const bad = firstInvalid(form);
    if (bad) { error.textContent = bad.message; error.hidden = false; bad.el.focus(); return; }
    error.hidden = true;
    toast('Form saved (dummy)');
  });
  form.addEventListener('reset', () => { document.getElementById('demo-page-error').hidden = true; });
}


/* ============================================================
 * PAGE · SIGN IN (login.html)
 * ============================================================ */

function initLoginPage() {
  requestAnimationFrame(() => document.querySelector('.ax-login-inner').classList.add('awake'));   // entrance animation
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const key = document.getElementById('login-key').value;
    const error = document.getElementById('login-error');
    if (!key) { error.textContent = 'Access key is required.'; error.hidden = false; return; }
    location.href = 'index.html';   // dummy: straight to the dashboard
  });
}


/* ============================================================
 * PAGE · HOME (index.html)
 * ============================================================ */

function initHomePage() {
  const copy = document.getElementById('home-copy');
  if (copy) copy.addEventListener('click', () => toast('Link copied (dummy)'));
}


/* ============================================================
 * GENERIC HELPERS (any page)
 *   <button data-toast="Saved">                     → toast message
 *   <button data-confirm="Title|Text|OK label">     → confirm dialog, then toast
 *   <button data-delete="Name"> inside a <tr>/<li>  → confirm, then remove the row
 * ============================================================ */

function initGeneric() {
  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-toast]');
    if (t) return toast(t.dataset.toast);
    const c = e.target.closest('[data-confirm]');
    if (c) {
      const [title, text, ok] = c.dataset.confirm.split('|');
      if (await Modal.confirm(title, escapeHtml(text || ''), ok || 'Yes, continue', false)) toast(`${title.replace(/\?$/, '')} — done (dummy)`);
      return;
    }
    const d = e.target.closest('[data-delete]');
    if (d) {
      if (!await Modal.confirm('Delete?', escapeHtml(d.dataset.delete), 'Delete')) return;
      const row = d.closest('tr, li, article');
      const box = row.closest('[data-filter]');
      row.remove();
      if (box) applyFilter(box);
      toast(`${d.dataset.delete} deleted (dummy)`);
    }
  });
}


/* ============================================================
 * DECLARATIVE FILTER
 *   <div data-filter="name">
 *     <input data-filter-search>                          free text vs item data-search
 *     <select data-filter-select="status">                item data-status must equal the value ('' = any)
 *     <button data-filter-tag="scope" data-value="x">     same, as a tab/pill group (gets .active)
 *     items: any element with data-search (tr, li, article…)
 *     <span data-filter-count></span>                     visible count
 *     <div data-filter-empty hidden>                      shown when nothing matches
 * ============================================================ */

function applyFilter(box) {
  const q = (box.querySelector('[data-filter-search]')?.value || '').trim().toLowerCase();
  const crit = {};
  box.querySelectorAll('[data-filter-select]').forEach((s) => { if (s.value) crit[s.dataset.filterSelect] = s.value; });
  box.querySelectorAll('[data-filter-tag].active').forEach((b) => { if (b.dataset.value) crit[b.dataset.filterTag] = b.dataset.value; });
  let n = 0;
  box.querySelectorAll('[data-search]').forEach((item) => {
    const ok = (!q || item.dataset.search.includes(q)) && Object.entries(crit).every(([k, v]) => item.dataset[k] === v);
    item.hidden = !ok;
    if (ok) n++;
  });
  box.querySelectorAll('[data-filter-count]').forEach((el) => { el.textContent = n; });
  const empty = box.querySelector('[data-filter-empty]');
  if (empty) empty.hidden = n > 0;
}

function initFilters() {
  document.querySelectorAll('[data-filter]').forEach((box) => {
    box.addEventListener('input', (e) => { if (e.target.matches('[data-filter-search], [data-filter-select]')) applyFilter(box); });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter-tag]');
      if (!b) return;
      box.querySelectorAll(`[data-filter-tag="${b.dataset.filterTag}"]`).forEach((x) => x.classList.toggle('active', x === b));
      applyFilter(box);
    });
    applyFilter(box);
  });
}


/* ============================================================
 * PAGE · MY WORKSPACE (workspace.html)
 * ============================================================ */

function initWorkspacePage() {
  const h = new Date().getHours();
  document.getElementById('ws-greet').textContent = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}


/* ============================================================
 * PAGE · NOTIFICATIONS (notifications.html) — expand to read, mark as read
 * ============================================================ */

function initNotificationsPage() {
  const unread = () => {
    const n = document.querySelectorAll('.ax-nt-card.unread').length;
    document.getElementById('nt-unread').textContent = n;
    document.querySelectorAll('.ax-bell-n').forEach((b) => { b.textContent = n; b.hidden = !n; });
  };
  const markRead = (card) => {
    card.classList.remove('unread');
    card.dataset.read = 'read';
    card.querySelector('.ax-nt-new')?.remove();
  };
  document.querySelector('.ax-nt-list').addEventListener('click', (e) => {
    const head = e.target.closest('[data-nt-toggle]');
    if (!head) return;
    const card = head.closest('.ax-nt-card');
    const open = !card.classList.contains('open');
    card.classList.toggle('open', open);
    card.querySelector('.ax-nt-content').hidden = !open;
    card.querySelector('.ax-nt-excerpt').hidden = open;
    head.querySelector('.bx:last-child').className = 'bx ' + (open ? 'bx-chevron-up' : 'bx-chevron-down');
    if (open) { markRead(card); unread(); }
  });
  document.getElementById('nt-all-read').addEventListener('click', () => {
    document.querySelectorAll('.ax-nt-card.unread').forEach(markRead);
    unread();
    toast('All notifications marked as read');
  });
}


/* ============================================================
 * PAGE · DOCS (docs.html) — copy Markdown, highlight the current section
 * ============================================================ */

function initDocsPage() {
  const btn = document.getElementById('doc-copy');
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById('doc-text').textContent); } catch (err) {}
    btn.classList.add('done');
    btn.querySelector('span').textContent = 'Copied';
    setTimeout(() => { btn.classList.remove('done'); btn.querySelector('span').textContent = 'Copy'; }, 1600);
  });
  const links = [...document.querySelectorAll('.ax-doc-toc a')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  document.querySelectorAll('.ax-doc-md h2[id]').forEach((h) => spy.observe(h));
}


/* ============================================================
 * PAGE · PROFILE (profile.html) — password form validation
 * ============================================================ */

function initProfilePage() {
  const form = document.getElementById('pass-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const error = document.getElementById('pass-error');
    const show = (m) => { error.textContent = m; error.hidden = false; };
    const cur = form.querySelector('#pass-current').value, nw = form.querySelector('#pass-new').value, rep = form.querySelector('#pass-confirm').value;
    if (!cur || !nw || !rep) return show('Fill in all three password fields.');
    if (nw.length < 8) return show('The new password needs at least 8 characters.');
    if (nw !== rep) return show('The repeated password does not match.');
    error.hidden = true;
    form.reset();
    toast('Password changed (dummy)');
  });
}


/* ============================================================
 * PAGE · SIGN UP (register.html) — validate, then show the "done" card
 * ============================================================ */

function initRegisterPage() {
  requestAnimationFrame(() => document.querySelector('.ax-login-inner').classList.add('awake'));
  const form = document.getElementById('reg-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const error = document.getElementById('reg-error');
    const bad = firstInvalid(form);
    if (bad) {
      error.textContent = bad.el.type === 'checkbox' ? 'Please accept the Terms and Conditions.' : bad.message;
      error.hidden = false;
      bad.el.focus();
      return;
    }
    form.hidden = true;
    document.getElementById('reg-done').hidden = false;
  });
}

function initTermsPage() {
  requestAnimationFrame(() => document.querySelector('.ax-login-inner').classList.add('awake'));
}


document.addEventListener('DOMContentLoaded', () => {
  initShell();
  initGeneric();
  initFilters();
  ({
    home: initHomePage, table: initTablePage, form: initFormPage, login: initLoginPage,
    workspace: initWorkspacePage, notifications: initNotificationsPage, docs: initDocsPage,
    profile: initProfilePage, register: initRegisterPage, terms: initTermsPage,
  }[document.body.dataset.page] || (() => {}))();
});
