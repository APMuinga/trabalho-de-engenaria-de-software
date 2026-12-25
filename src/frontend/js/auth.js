(function () {
  'use strict';

  const SESSION_KEY = 'caderneta.session.v1';

  const PERMISSIONS = {
    coordenador: [
      'turmas:manage',
      'alunos:manage',
      'ocorrencias:create',
      'ocorrencias:edit',
      'ocorrencias:delete',
      'medidas:create',
      'medidas:manage'
    ],
    professor: ['ocorrencias:create', 'ocorrencias:edit'],
    direcao: []
  };

  const ROLE_LABELS = {
    coordenador: 'Coordenador de Turno',
    direcao: 'Direção',
    professor: 'Professor'
  };

  function user() {
    let id = null;
    try {
      id = localStorage.getItem(SESSION_KEY);
    } catch (err) {
      id = null;
    }
    if (!id) return null;
    return Store.get('users', id);
  }

  function login(email, password) {
    const normalized = String(email || '').trim().toLowerCase();
    const found = Store.list('users').find(
      (u) =>
        u.ativo !== false &&
        u.email.toLowerCase() === normalized &&
        u.password === password
    );
    if (!found) return null;
    try {
      localStorage.setItem(SESSION_KEY, found.id);
    } catch (err) {
      /* ignora */
    }
    return found;
  }

  function logout() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (err) {
      /* ignora */
    }
  }

  function can(permission) {
    const u = user();
    if (!u) return false;
    return (PERMISSIONS[u.perfil] || []).includes(permission);
  }

  function roleLabel(perfil) {
    return ROLE_LABELS[perfil] || perfil;
  }

  window.Auth = { user, login, logout, can, roleLabel };
})();
