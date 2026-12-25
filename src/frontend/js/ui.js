(function () {
  'use strict';

  /* ---------- texto e formatação ---------- */

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function toISO(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function todayISO() {
    return toISO(new Date());
  }

  function nowTime() {
    const d = new Date();
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function addDays(iso, days) {
    const d = parseISO(iso);
    d.setDate(d.getDate() + days);
    return toISO(d);
  }

  function parseISO(iso) {
    const parts = String(iso || '').split('-').map(Number);
    return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = parseISO(iso);
    if (isNaN(d.getTime())) return esc(iso);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
  }

  function formatDateLong(iso) {
    if (!iso) return '—';
    const d = parseISO(iso);
    if (isNaN(d.getTime())) return esc(iso);
    return d.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* ---------- ícones (SVG inline, decorativos) ---------- */

  const ICON_PATHS = {
    painel:
      '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    turmas:
      '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3.5 2 8.5 2 12 0v-5"/>',
    alunos:
      '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    ocorrencias:
      '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    medidas:
      '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    historico: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    logout:
      '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash:
      '<path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'
  };

  function icon(name, size) {
    const s = size || 20;
    return (
      '<svg class="icon" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true" focusable="false">' +
      (ICON_PATHS[name] || '') +
      '</svg>'
    );
  }

  /* ---------- badges de estado ---------- */

  const OC_ESTADO = {
    'Aberta': 'badge--warning',
    'Em acompanhamento': 'badge--info',
    'Resolvida': 'badge--success'
  };
  const OC_GRAVIDADE = {
    'Leve': 'badge--neutral',
    'Moderada': 'badge--warning',
    'Grave': 'badge--danger'
  };
  const MED_ESTADO = {
    'Pendente': 'badge--warning',
    'Em cumprimento': 'badge--info',
    'Cumprida': 'badge--success',
    'Incumprida': 'badge--danger'
  };

  function badge(text, cls) {
    return '<span class="badge ' + cls + '">' + esc(text) + '</span>';
  }

  function estadoOcorrenciaBadge(v) {
    return badge(v, OC_ESTADO[v] || 'badge--neutral');
  }

  function gravidadeBadge(v) {
    return badge(v, OC_GRAVIDADE[v] || 'badge--neutral');
  }

  function estadoMedidaBadge(v) {
    return badge(v, MED_ESTADO[v] || 'badge--neutral');
  }

  /* ---------- selects ---------- */

  function options(list, selected, placeholder) {
    const head = placeholder
      ? '<option value="">' + esc(placeholder) + '</option>'
      : '';
    return (
      head +
      list
        .map(function (o) {
          const value = typeof o === 'string' ? o : o.value;
          const label = typeof o === 'string' ? o : o.label;
          const sel = value === selected ? ' selected' : '';
          return '<option value="' + esc(value) + '"' + sel + '>' + esc(label) + '</option>';
        })
        .join('')
    );
  }

  /* ---------- formulários ---------- */

  function formData(form) {
    const data = {};
    new FormData(form).forEach(function (value, key) {
      if (typeof value === 'string') data[key] = value.trim();
    });
    return data;
  }

  function formErrors(form, errors) {
    form.querySelectorAll('.field-error').forEach(function (el) {
      el.hidden = true;
      el.textContent = '';
    });
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) {
      el.removeAttribute('aria-invalid');
    });

    const keys = Object.keys(errors);
    const summary = form.querySelector('.error-summary');
    if (!keys.length) {
      if (summary) {
        summary.hidden = true;
        summary.innerHTML = '';
      }
      return;
    }

    keys.forEach(function (key) {
      const err = form.querySelector('#err-' + key);
      if (err) {
        err.textContent = errors[key];
        err.hidden = false;
      }
      const field = form.querySelector('#f-' + key) || form.querySelector('[name="' + key + '"]');
      if (field) field.setAttribute('aria-invalid', 'true');
    });

    if (summary) {
      summary.innerHTML =
        '<h3 id="error-summary-title">Corrija os seguintes campos antes de continuar:</h3>' +
        '<ul>' +
        keys
          .map(function (key) {
            return '<li><a href="#f-' + esc(key) + '">' + esc(errors[key]) + '</a></li>';
          })
          .join('') +
        '</ul>';
      summary.hidden = false;
      summary.focus();
    }
  }

  /* ---------- estados vazios / mensagens ---------- */

  function empty(title, text) {
    return (
      '<div class="empty">' +
      '<h2>' + esc(title) + '</h2>' +
      (text ? '<p>' + esc(text) + '</p>' : '') +
      '</div>'
    );
  }

  function messagePage(title, text, linkHref, linkLabel) {
    return (
      '<div class="card form-card message-page">' +
      '<h1>' + esc(title) + '</h1>' +
      '<p>' + esc(text) + '</p>' +
      (linkHref
        ? '<a class="btn btn--primary" href="' + linkHref + '">' + esc(linkLabel || 'Voltar') + '</a>'
        : '') +
      '</div>'
    );
  }

  /* ---------- toasts ---------- */

  function toast(message, type) {
    const container = document.getElementById('toasts');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast toast--' + (type || 'success');
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      el.classList.add('toast--out');
      setTimeout(function () {
        el.remove();
      }, 250);
    }, 4000);
  }

  /* ---------- modal acessível (foco preso, Esc fecha) ---------- */

  let activeModal = null;
  let lastFocused = null;
  let modalCallbacks = { onClose: null };

  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), ' +
    'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function onModalKeydown(ev) {
    if (!activeModal) return;
    if (ev.key === 'Escape') {
      ev.preventDefault();
      closeModal();
      return;
    }
    if (ev.key !== 'Tab') return;
    const items = Array.prototype.filter.call(
      activeModal.querySelectorAll(FOCUSABLE),
      function (el) {
        return el.offsetParent !== null;
      }
    );
    if (!items.length) {
      ev.preventDefault();
      activeModal.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (ev.shiftKey && (document.activeElement === first || document.activeElement === activeModal)) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  }

  function closeModal(silent) {
    if (!activeModal) return;
    document.removeEventListener('keydown', onModalKeydown, true);
    const cb = modalCallbacks.onClose;
    activeModal = null;
    modalCallbacks = { onClose: null };
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    if (document.body) document.body.classList.remove('modal-open');
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }
    lastFocused = null;
    if (!silent && typeof cb === 'function') cb();
  }

  function openModal(opts) {
    closeModal(true);
    lastFocused = document.activeElement;
    modalCallbacks = { onClose: opts.onClose || null };

    const root = document.getElementById('modal-root');
    root.innerHTML =
      '<div class="modal-backdrop" data-modal-close></div>' +
      '<div class="modal' + (opts.wide ? ' modal--wide' : '') + '" role="dialog" aria-modal="true" ' +
      'aria-labelledby="modal-title" tabindex="-1">' +
      '<div class="modal-header">' +
      '<h2 id="modal-title">' + esc(opts.title) + '</h2>' +
      '<button type="button" class="icon-btn" data-modal-close aria-label="Fechar janela">' +
      icon('close') +
      '</button>' +
      '</div>' +
      '<div class="modal-body">' + opts.body + '</div>' +
      '</div>';

    activeModal = root.querySelector('.modal');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onModalKeydown, true);

    activeModal.querySelectorAll('[data-modal-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        closeModal();
      });
    });
    root.querySelectorAll('.modal-backdrop').forEach(function (el) {
      el.addEventListener('click', function () {
        closeModal();
      });
    });

    if (typeof opts.onMount === 'function') {
      opts.onMount(activeModal, function () {
        closeModal();
      });
    }

    const auto = activeModal.querySelector('[autofocus]');
    const firstField = activeModal.querySelector('.modal-body input:not([type="hidden"]), .modal-body select, .modal-body textarea');
    (auto || firstField || activeModal).focus();
  }

  function confirmDialog(opts) {
    return new Promise(function (resolve) {
      let settled = false;
      function done(value) {
        if (settled) return;
        settled = true;
        resolve(value);
      }
      openModal({
        title: opts.title,
        body:
          '<p>' + esc(opts.message) + '</p>' +
          '<div class="modal-actions">' +
          '<button type="button" class="btn btn--secondary" data-confirm-cancel>' +
          esc(opts.cancelLabel || 'Cancelar') +
          '</button>' +
          '<button type="button" class="btn ' +
          (opts.danger ? 'btn--danger' : 'btn--primary') +
          '" data-confirm-ok>' +
          esc(opts.confirmLabel || 'Confirmar') +
          '</button>' +
          '</div>',
        onMount: function (modal, close) {
          modal.querySelector('[data-confirm-cancel]').addEventListener('click', function () {
            done(false);
            close();
          });
          modal.querySelector('[data-confirm-ok]').addEventListener('click', function () {
            done(true);
            close();
          });
          modal.querySelector('[data-confirm-ok]').focus();
        },
        onClose: function () {
          done(false);
        }
      });
    });
  }

  function alertDialog(opts) {
    openModal({
      title: opts.title,
      body:
        '<p>' + esc(opts.message) + '</p>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn--primary" data-modal-close>Entendido</button>' +
        '</div>'
    });
  }

  window.UI = {
    esc: esc,
    icon: icon,
    options: options,
    formData: formData,
    formErrors: formErrors,
    empty: empty,
    messagePage: messagePage,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    confirm: confirmDialog,
    alert: alertDialog,
    badge: badge,
    estadoOcorrenciaBadge: estadoOcorrenciaBadge,
    gravidadeBadge: gravidadeBadge,
    estadoMedidaBadge: estadoMedidaBadge,
    todayISO: todayISO,
    nowTime: nowTime,
    addDays: addDays,
    formatDate: formatDate,
    formatDateLong: formatDateLong,
    parseISO: parseISO
  };
})();
