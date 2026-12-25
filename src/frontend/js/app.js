(function () {
  'use strict';

  const appEl = document.getElementById('app');
  let firstRender = true;

  const NAV_ITEMS = [
    { href: '#/', path: '/', label: 'Painel', icon: 'painel' },
    { href: '#/turmas', path: '/turmas', label: 'Turmas', icon: 'turmas' },
    { href: '#/alunos', path: '/alunos', label: 'Alunos', icon: 'alunos' },
    { href: '#/ocorrencias', path: '/ocorrencias', label: 'Ocorrências', icon: 'ocorrencias' },
    { href: '#/medidas', path: '/medidas', label: 'Medidas', icon: 'medidas' },
    { href: '#/historico', path: '/historico', label: 'Histórico', icon: 'historico' }
  ];

  function parseHash() {
    let raw = String(location.hash || '').replace(/^#/, '');
    if (!raw) raw = '/';
    const qi = raw.indexOf('?');
    const pathRaw = qi === -1 ? raw : raw.slice(0, qi);
    const queryRaw = qi === -1 ? '' : raw.slice(qi + 1);
    let path = pathRaw.charAt(0) === '/' ? pathRaw : '/' + pathRaw;
    if (path.length > 1 && path.charAt(path.length - 1) === '/') {
      path = path.slice(0, -1);
    }
    const query = {};
    new URLSearchParams(queryRaw).forEach(function (value, key) {
      query[key] = value;
    });
    return { path: path, query: query };
  }

  function resolve(path) {
    if (path === '/login') return { view: 'login', public: true };
    if (path === '/') return { view: 'dashboard' };
    if (path === '/turmas') return { view: 'turmas' };
    if (path === '/alunos') return { view: 'alunos' };
    if (path === '/ocorrencias') return { view: 'ocorrencias' };
    if (path === '/ocorrencias/nova') return { view: 'ocorrenciaForm', params: { mode: 'nova' } };
    if (path === '/medidas') return { view: 'medidas' };

    let match = path.match(/^\/ocorrencias\/([^/]+)\/editar$/);
    if (match) {
      return { view: 'ocorrenciaForm', params: { mode: 'editar', id: decodeURIComponent(match[1]) } };
    }
    match = path.match(/^\/ocorrencias\/([^/]+)$/);
    if (match) {
      return { view: 'ocorrenciaDetalhe', params: { id: decodeURIComponent(match[1]) } };
    }
    match = path.match(/^\/historico(?:\/([^/]+))?$/);
    if (match) {
      return { view: 'historico', params: { alunoId: match[1] ? decodeURIComponent(match[1]) : null } };
    }
    return null;
  }

  function initials(nome) {
    const parts = String(nome || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    const first = parts[0].charAt(0);
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return (first + last).toUpperCase();
  }

  function isActive(itemPath, path) {
    if (itemPath === '/') return path === '/';
    return path === itemPath || path.indexOf(itemPath + '/') === 0;
  }

  function shellHtml(contentHtml, path, user) {
    const esc = UI.esc;
    const navHtml = NAV_ITEMS.map(function (item) {
      const active = isActive(item.path, path);
      return (
        '<a class="nav-link" href="' + item.href + '"' + (active ? ' aria-current="page"' : '') + '>' +
        UI.icon(item.icon) + '<span>' + item.label + '</span>' +
        '</a>'
      );
    }).join('');

    const ini = esc(initials(user.nome));
    return (
      '<div class="shell">' +
      '<aside class="sidebar" id="sidebar" aria-label="Barra lateral">' +
      '<a class="brand" href="#/">' +
      '<span class="brand-mark" aria-hidden="true">CD</span>' +
      '<span class="brand-text"><span class="brand-name">Caderneta Digital</span>' +
      '<span class="brand-sub">Coordenação de Turno</span></span>' +
      '</a>' +
      '<nav class="nav" aria-label="Navegação principal">' + navHtml + '</nav>' +
      '<div class="sidebar-foot">' +
      '<div class="user-box">' +
      '<span class="avatar" aria-hidden="true">' + ini + '</span>' +
      '<span class="user-meta">' +
      '<span class="user-name">' + esc(user.nome) + '</span>' +
      '<span class="user-role">' + esc(Auth.roleLabel(user.perfil)) + '</span>' +
      '</span>' +
      '</div>' +
      '<button type="button" class="btn btn--logout" id="logout-btn">' + UI.icon('logout', 18) + ' Terminar sessão</button>' +
      '</div>' +
      '</aside>' +
      '<div class="sidebar-backdrop" id="sidebar-backdrop" hidden></div>' +
      '<div class="main-col">' +
      '<header class="topbar">' +
      '<button type="button" class="icon-btn menu-btn" id="menu-btn" aria-controls="sidebar" aria-expanded="false" aria-label="Abrir menu de navegação">' +
      UI.icon('menu') +
      '</button>' +
      '<span class="topbar-brand">Caderneta Digital</span>' +
      '<span class="avatar avatar--sm" aria-hidden="true">' + ini + '</span>' +
      '</header>' +
      '<main id="conteudo" class="content" tabindex="-1">' + contentHtml + '</main>' +
      '</div>' +
      '</div>'
    );
  }

  function closeDrawer() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar || !sidebar.classList.contains('is-open')) return false;
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('menu-btn');
    sidebar.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Abrir menu de navegação');
      btn.focus();
    }
    return true;
  }

  function bindShell() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('menu-btn');
    if (!sidebar || !menuBtn || !backdrop) return;

    function setOpen(open, focusFirst) {
      sidebar.classList.toggle('is-open', open);
      backdrop.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      if (open && focusFirst) {
        const first = sidebar.querySelector('.nav-link');
        if (first) first.focus();
      }
    }

    menuBtn.addEventListener('click', function () {
      setOpen(!sidebar.classList.contains('is-open'), true);
    });
    backdrop.addEventListener('click', function () {
      closeDrawer();
    });
    sidebar.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (sidebar.classList.contains('is-open')) {
          sidebar.classList.remove('is-open');
          backdrop.hidden = true;
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        Auth.logout();
        UI.toast('Sessão terminada.', 'info');
        navigate('#/login');
      });
    }
  }

  function render(opts) {
    const options = opts || {};
    const parsed = parseHash();
    const matched = resolve(parsed.path);
    const user = Auth.user();

    if (!matched) {
      if (!user) {
        navigate('#/login');
        return;
      }
      document.body.classList.remove('is-login');
      document.title = 'Página não encontrada · Caderneta Digital';
      appEl.innerHTML = shellHtml(
        '<div class="card form-card message-page">' +
        '<h1>Página não encontrada</h1>' +
        '<p>O endereço que abriu não existe nesta aplicação.</p>' +
        '<a class="btn btn--primary" href="#/">Ir para o painel</a>' +
        '</div>',
        parsed.path,
        user
      );
      bindShell();
      firstRender = false;
      return;
    }

    const view = window.Views[matched.view];
    if (!view) {
      navigate(user ? '#/' : '#/login');
      return;
    }

    if (matched.public) {
      if (user) {
        navigate('#/');
        return;
      }
      const result = view.render({ path: parsed.path, query: parsed.query, params: matched.params || {}, user: null }) || {};
      document.body.classList.add('is-login');
      appEl.innerHTML = result.html;
      document.title = (result.title ? result.title + ' · ' : '') + 'Caderneta Digital';
      if (view.bind) view.bind(appEl, { path: parsed.path, query: parsed.query, params: matched.params || {}, user: null });
      firstRender = false;
      return;
    }

    if (!user) {
      let target = '#' + parsed.path;
      const qs = new URLSearchParams(parsed.query).toString();
      if (qs) target += '?' + qs;
      try {
        sessionStorage.setItem('caderneta.redirect', target);
      } catch (err) {
        /* ignora */
      }
      navigate('#/login');
      return;
    }

    const ctx = { path: parsed.path, query: parsed.query, params: matched.params || {}, user: user };
    const result = view.render(ctx) || {};

    document.body.classList.remove('is-login');
    document.title = (result.title ? result.title + ' · ' : '') + 'Caderneta Digital';
    appEl.innerHTML = shellHtml(result.html || '', parsed.path, user);
    bindShell();

    const main = document.getElementById('conteudo');
    if (main && view.bind) view.bind(main, ctx);

    if (main && !options.initial && !firstRender) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    firstRender = false;
  }

  function navigate(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  window.CadernetaApp = {
    navigate: navigate,
    refresh: function () {
      render();
    }
  };

  window.addEventListener('hashchange', function () {
    closeDrawer();
    render();
  });

  document.addEventListener('click', function (ev) {
    const skip = ev.target.closest ? ev.target.closest('.skip-link') : null;
    if (!skip) return;
    ev.preventDefault();
    const main = document.getElementById('conteudo');
    if (main) {
      main.focus();
      main.scrollIntoView({ block: 'start' });
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !document.querySelector('.modal')) {
      closeDrawer();
    }
  });

  render({ initial: true });
})();
