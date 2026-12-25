(function () {
  'use strict';

  const STORAGE_KEY = 'caderneta.db.v1';
  const PREFIXES = { turmas: 't', alunos: 'a', ocorrencias: 'o', medidas: 'm' };
  let cache = null;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function load() {
    if (cache) return cache;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.users)) {
          cache = parsed;
          return cache;
        }
      }
    } catch (err) {
      /* dados corrompidos: recomeça a partir dos dados de demonstração */
    }
    cache = clone(window.CadernetaSeed);
    save();
    return cache;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch (err) {
      /* armazenamento indisponível: mantém apenas em memória */
    }
  }

  function uid(prefix) {
    return (
      prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
    );
  }

  function list(col) {
    return clone(load()[col] || []);
  }

  function get(col, id) {
    const item = (load()[col] || []).find((x) => x.id === id);
    return item ? clone(item) : null;
  }

  function add(col, item) {
    const db = load();
    const record = Object.assign({ id: uid(PREFIXES[col] || 'x') }, clone(item));
    db[col] = db[col] || [];
    db[col].push(record);
    save();
    return clone(record);
  }

  function update(col, id, patch) {
    const db = load();
    const rows = db[col] || [];
    const index = rows.findIndex((x) => x.id === id);
    if (index === -1) return null;
    rows[index] = Object.assign({}, rows[index], clone(patch), { id });
    save();
    return clone(rows[index]);
  }

  function remove(col, id) {
    const db = load();
    const rows = db[col] || [];
    const next = rows.filter((x) => x.id !== id);
    db[col] = next;
    save();
    return next.length !== rows.length;
  }

  function meta(key) {
    const m = load().meta || {};
    return clone(key ? m[key] : m);
  }

  function alunosDaTurma(turmaId) {
    return list('alunos').filter((a) => a.turmaId === turmaId);
  }

  function ocorrenciasDoAluno(alunoId) {
    return list('ocorrencias').filter((o) => (o.alunos || []).includes(alunoId));
  }

  function medidasDoAluno(alunoId) {
    return list('medidas').filter((m) => (m.alunoIds || []).includes(alunoId));
  }

  function medidasDaOcorrencia(ocorrenciaId) {
    return list('medidas').filter((m) => m.ocorrenciaId === ocorrenciaId);
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* ignora */
    }
    cache = null;
    load();
  }

  window.Store = {
    list,
    get,
    add,
    update,
    remove,
    meta,
    alunosDaTurma,
    ocorrenciasDoAluno,
    medidasDoAluno,
    medidasDaOcorrencia,
    reset,
    uid
  };
})();
