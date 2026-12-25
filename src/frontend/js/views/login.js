(function () {
  'use strict';

  const DEMO_ACCOUNTS = [
    { perfil: 'Coordenador de Turno', email: 'coordenador@escola.ao', password: 'coord123' },
    { perfil: 'Direção (só consulta)', email: 'direcao@escola.ao', password: 'direcao123' },
    { perfil: 'Professor', email: 'professor@escola.ao', password: 'prof123' }
  ];

  window.Views = window.Views || {};
  window.Views.login = {
    render: function () {
      const esc = UI.esc;
      const demoItems = DEMO_ACCOUNTS.map(function (acc) {
        return (
          '<li class="demo-item">' +
          '<span><strong>' + esc(acc.perfil) + '</strong><br>' +
          '<code>' + esc(acc.email) + '</code> · <code>' + esc(acc.password) + '</code></span>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-demo-email="' +
          esc(acc.email) + '" data-demo-pass="' + esc(acc.password) + '" ' +
          'aria-label="Preencher credenciais de ' + esc(acc.perfil) + '">Usar</button>' +
          '</li>'
        );
      }).join('');

      return {
        title: 'Iniciar sessão',
        html:
          '<div class="login">' +
          '<section class="login-hero" aria-labelledby="hero-title">' +
          '<span class="brand-mark brand-mark--lg" aria-hidden="true">CD</span>' +
          '<h1 id="hero-title">Caderneta Digital</h1>' +
          '<p class="login-hero-sub">do Coordenador de Turno</p>' +
          '<p class="login-hero-text">Registe, acompanhe e consulte ocorrências escolares num só lugar — no computador ou no telemóvel.</p>' +
          '<ul class="login-features">' +
          '<li>Ocorrências com vários alunos associados</li>' +
          '<li>Medidas aplicadas e acompanhamento do cumprimento</li>' +
          '<li>Histórico individual de cada aluno</li>' +
          '</ul>' +
          '</section>' +
          '<section class="login-panel" aria-labelledby="login-title">' +
          '<div class="login-card">' +
          '<h2 id="login-title">Iniciar sessão</h2>' +
          '<p class="muted">Introduza as suas credenciais para aceder à aplicação.</p>' +
          '<div id="login-error" class="alert alert--danger" role="alert" tabindex="-1" hidden></div>' +
          '<form id="login-form" novalidate>' +
          '<div class="field">' +
          '<label for="login-email">E-mail</label>' +
          '<input class="input" id="login-email" name="email" type="email" autocomplete="username" ' +
          'inputmode="email" required aria-describedby="err-email">' +
          '<p class="field-error" id="err-email" hidden></p>' +
          '</div>' +
          '<div class="field">' +
          '<label for="login-password">Palavra-passe</label>' +
          '<div class="password-wrap">' +
          '<input class="input" id="login-password" name="password" type="password" ' +
          'autocomplete="current-password" required aria-describedby="err-password">' +
          '<button type="button" class="btn btn--secondary password-toggle" id="toggle-password" ' +
          'aria-pressed="false" aria-label="Mostrar palavra-passe">Mostrar</button>' +
          '</div>' +
          '<p class="field-error" id="err-password" hidden></p>' +
          '</div>' +
          '<button type="submit" class="btn btn--primary btn--block">Entrar</button>' +
          '</form>' +
          '<div class="demo-box">' +
          '<h3>Contas de demonstração <span class="muted">(dados fictícios)</span></h3>' +
          '<ul class="demo-list">' + demoItems + '</ul>' +
          '<button type="button" class="link-btn" id="reset-demo">Repor dados de demonstração</button>' +
          '</div>' +
          '</div>' +
          '</section>' +
          '</div>'
      };
    },

    bind: function (root) {
      const form = root.querySelector('#login-form');
      const emailInput = root.querySelector('#login-email');
      const passInput = root.querySelector('#login-password');
      const errorBox = root.querySelector('#login-error');
      const toggleBtn = root.querySelector('#toggle-password');

      toggleBtn.addEventListener('click', function () {
        const showing = passInput.type === 'text';
        passInput.type = showing ? 'password' : 'text';
        toggleBtn.textContent = showing ? 'Mostrar' : 'Ocultar';
        toggleBtn.setAttribute('aria-pressed', showing ? 'false' : 'true');
        toggleBtn.setAttribute('aria-label', showing ? 'Mostrar palavra-passe' : 'Ocultar palavra-passe');
      });

      root.querySelectorAll('[data-demo-email]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          emailInput.value = btn.dataset.demoEmail;
          passInput.value = btn.dataset.demoPass;
          errorBox.hidden = true;
          passInput.focus();
        });
      });

      root.querySelector('#reset-demo').addEventListener('click', function () {
        Store.reset();
        UI.toast('Dados de demonstração repostos.', 'info');
      });

      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        errorBox.hidden = true;
        const errors = {};
        if (!emailInput.value.trim()) errors.email = 'Indique o seu e-mail.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
          errors.email = 'Indique um e-mail válido (ex.: nome@escola.ao).';
        }
        if (!passInput.value) errors.password = 'Indique a sua palavra-passe.';
        UI.formErrors(form, errors);
        if (Object.keys(errors).length) return;

        const user = Auth.login(emailInput.value, passInput.value);
        if (!user) {
          errorBox.textContent =
            'Não foi possível iniciar sessão. Verifique o e-mail e a palavra-passe e tente novamente.';
          errorBox.hidden = false;
          errorBox.focus();
          return;
        }
        let target = '#/';
        try {
          const saved = sessionStorage.getItem('caderneta.redirect');
          if (saved) {
            target = saved;
            sessionStorage.removeItem('caderneta.redirect');
          }
        } catch (err) {
          /* ignora */
        }
        CadernetaApp.navigate(target);
      });
    }
  };
})();
