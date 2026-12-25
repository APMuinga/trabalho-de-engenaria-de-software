(function () {
  'use strict';

  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 19) return 'Boa tarde';
    return 'Boa noite';
  }

  window.Views = window.Views || {};
  window.Views.dashboard = {
    render: function (ctx) {
      const esc = UI.esc;
      const user = ctx.user;
      const ocorrencias = Store.list('ocorrencias');
      const medidas = Store.list('medidas');
      const alunos = Store.list('alunos');
      const turmas = Store.list('turmas');
      const turmaById = {};
      const alunoById = {};
      const userById = {};
      turmas.forEach(function (t) { turmaById[t.id] = t; });
      alunos.forEach(function (a) { alunoById[a.id] = a; });
      Store.list('users').forEach(function (u) { userById[u.id] = u; });

      const abertas = ocorrencias.filter(function (o) { return o.estado !== 'Resolvida'; });
      const emAcompanhamento = medidas.filter(function (m) {
        return m.estado === 'Pendente' || m.estado === 'Em cumprimento';
      });

      const byDateDesc = function (a, b) {
        return (b.data + (b.hora || '')).localeCompare(a.data + (a.hora || ''));
      };

      const recentes = ocorrencias.slice().sort(byDateDesc).slice(0, 5);
      const medidasLista = emAcompanhamento.slice().sort(function (a, b) {
        return (a.prazo || '').localeCompare(b.prazo || '');
      }).slice(0, 5);

      const nomesAlunos = function (ids) {
        return (ids || [])
          .map(function (id) { return alunoById[id] ? alunoById[id].nome : 'Aluno removido'; })
          .join(', ');
      };

      const tipoCounts = {};
      ocorrencias.forEach(function (o) {
        tipoCounts[o.tipo] = (tipoCounts[o.tipo] || 0) + 1;
      });
      const tipoEntries = Object.keys(tipoCounts)
        .map(function (k) { return { tipo: k, total: tipoCounts[k] }; })
        .sort(function (a, b) { return b.total - a.total; });
      const maxTipo = tipoEntries.reduce(function (m, e) { return Math.max(m, e.total); }, 1);

      const barsHtml = tipoEntries.length
        ? tipoEntries.map(function (e) {
            return (
              '<div class="bar-row">' +
              '<span class="bar-label">' + esc(e.tipo) + '</span>' +
              '<span class="bar-track"><span class="bar-fill" style="width:' +
              Math.round((e.total / maxTipo) * 100) + '%"></span></span>' +
              '<span class="bar-value">' + e.total + '</span>' +
              '</div>'
            );
          }).join('')
        : '<p class="muted">Ainda não há ocorrências registadas.</p>';

      const recentesHtml = recentes.length
        ? '<ul class="list">' + recentes.map(function (o) {
            return (
              '<li class="list-item">' +
              '<div>' +
              '<a class="list-title" href="#/ocorrencias/' + esc(o.id) + '">' + esc(o.assunto) + '</a>' +
              '<div class="muted small">' + UI.formatDate(o.data) + ' · ' + esc(o.tipo) + '</div>' +
              '<div class="muted small">' + esc(nomesAlunos(o.alunos)) + '</div>' +
              '</div>' +
              '<span class="list-badges">' + UI.estadoOcorrenciaBadge(o.estado) + '</span>' +
              '</li>'
            );
          }).join('') + '</ul>'
        : UI.empty('Sem ocorrências', 'Registe a primeira ocorrência para começar.');

      const medidasHtml = medidasLista.length
        ? '<ul class="list">' + medidasLista.map(function (m) {
            return (
              '<li class="list-item">' +
              '<div>' +
              '<div class="list-title">' + esc(m.tipo) + '</div>' +
              '<div class="muted small">' + esc(nomesAlunos(m.alunoIds)) + '</div>' +
              '<div class="muted small">Prazo: ' + UI.formatDate(m.prazo) + '</div>' +
              '</div>' +
              '<span class="list-badges">' + UI.estadoMedidaBadge(m.estado) + '</span>' +
              '</li>'
            );
          }).join('') + '</ul>'
        : UI.empty('Sem medidas pendentes', 'Todas as medidas aplicadas estão cumpridas.');

      const dateLabel = new Date().toLocaleDateString('pt-PT', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });

      return {
        title: 'Painel',
        html:
          '<div class="page-head">' +
          '<div>' +
          '<p class="eyebrow">' + esc(dateLabel) + '</p>' +
          '<h1>' + greeting() + ', ' + esc(user.nome.split(' ')[0]) + '</h1>' +
          '<p>Resumo da atividade da coordenação de turno.</p>' +
          '</div>' +
          '<div class="page-actions">' +
          (Auth.can('ocorrencias:create')
            ? '<a class="btn btn--primary" href="#/ocorrencias/nova">' + UI.icon('plus') + ' Registar ocorrência</a>'
            : '') +
          '</div>' +
          '</div>' +

          '<section class="stats" aria-label="Indicadores">' +
          '<a class="card stat stat--warning" href="#/ocorrencias">' +
          '<span class="stat-label">Ocorrências por resolver</span>' +
          '<span class="stat-value">' + abertas.length + '</span>' +
          '<span class="muted small">Abertas ou em acompanhamento</span>' +
          '</a>' +
          '<a class="card stat stat--info" href="#/medidas">' +
          '<span class="stat-label">Medidas em acompanhamento</span>' +
          '<span class="stat-value">' + emAcompanhamento.length + '</span>' +
          '<span class="muted small">Pendentes ou em cumprimento</span>' +
          '</a>' +
          '<a class="card stat stat--success" href="#/alunos">' +
          '<span class="stat-label">Alunos</span>' +
          '<span class="stat-value">' + alunos.length + '</span>' +
          '<span class="muted small">Em ' + turmas.length + ' turmas</span>' +
          '</a>' +
          '<a class="card stat" href="#/turmas">' +
          '<span class="stat-label">Turmas</span>' +
          '<span class="stat-value">' + turmas.length + '</span>' +
          '<span class="muted small">Ano letivo em curso</span>' +
          '</a>' +
          '</section>' +

          '<div class="dash-grid">' +
          '<section class="card" aria-labelledby="recentes-title">' +
          '<div class="card-head"><h2 id="recentes-title">Últimas ocorrências</h2></div>' +
          '<div class="card-body">' + recentesHtml + '</div>' +
          '</section>' +
          '<div class="dash-col">' +
          '<section class="card" aria-labelledby="medidas-title">' +
          '<div class="card-head"><h2 id="medidas-title">Medidas a acompanhar</h2></div>' +
          '<div class="card-body">' + medidasHtml + '</div>' +
          '</section>' +
          '<section class="card" aria-labelledby="tipos-title">' +
          '<div class="card-head"><h2 id="tipos-title">Ocorrências por tipo</h2></div>' +
          '<div class="card-body">' + barsHtml + '</div>' +
          '</section>' +
          '</div>' +
          '</div>'
      };
    },
    bind: function () {
      /* o painel é apenas de consulta */
    }
  };
})();
