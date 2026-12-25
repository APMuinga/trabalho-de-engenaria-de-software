(function () {
  'use strict';

  function studentSelect(alunos, turmas, selectedId) {
    const esc = UI.esc;
    const groups = turmas.map(function (t) {
      const list = alunos
        .filter(function (a) { return a.turmaId === t.id; })
        .sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt'); });
      if (!list.length) return '';
      return (
        '<optgroup label="' + esc(t.nome + ' · ' + t.turno) + '">' +
        list.map(function (a) {
          return '<option value="' + esc(a.id) + '"' + (a.id === selectedId ? ' selected' : '') + '>' +
            esc(a.nome + ' (nº ' + a.numero + ')') + '</option>';
        }).join('') +
        '</optgroup>'
      );
    }).join('');
    return '<select class="select" id="aluno-select">' +
      '<option value="">Selecione um aluno</option>' + groups + '</select>';
  }

  window.Views = window.Views || {};
  window.Views.historico = {
    render: function (ctx) {
      const esc = UI.esc;
      const alunos = Store.list('alunos');
      const turmas = Store.list('turmas');
      const turmaById = {};
      turmas.forEach(function (t) { turmaById[t.id] = t; });

      const header =
        '<div class="page-head">' +
        '<div><h1>Histórico do aluno</h1><p>Consulte as ocorrências e as medidas aplicadas a um aluno.</p></div>' +
        '</div>';

      if (!ctx.params.alunoId) {
        return {
          title: 'Histórico do aluno',
          html:
            header +
            '<div class="card form-card historico-picker">' +
            '<h2 class="h2-section">Escolha um aluno</h2>' +
            '<p class="muted">Selecione o aluno cujo histórico pretende consultar.</p>' +
            '<form id="historico-form" class="picker-form">' +
            '<div class="field">' +
            '<label for="aluno-select">Aluno</label>' +
            studentSelect(alunos, turmas, '') +
            '<p class="field-error" id="err-aluno-select" hidden>Selecione um aluno para consultar o histórico.</p>' +
            '</div>' +
            '<button type="submit" class="btn btn--primary">Consultar histórico</button>' +
            '</form>' +
            '</div>'
        };
      }

      const aluno = Store.get('alunos', ctx.params.alunoId);
      if (!aluno) {
        return {
          title: 'Aluno não encontrado',
          html: header + UI.messagePage('Aluno não encontrado', 'O aluno que procura não existe ou foi eliminado.', '#/historico', 'Escolher outro aluno')
        };
      }

      const turma = turmaById[aluno.turmaId];
      const enc = aluno.encarregado || {};
      const ocorrencias = Store.ocorrenciasDoAluno(aluno.id);
      const medidas = Store.medidasDoAluno(aluno.id);
      const ocById = {};
      Store.list('ocorrencias').forEach(function (o) { ocById[o.id] = o; });

      const medidasCumpridas = medidas.filter(function (m) { return m.estado === 'Cumprida'; }).length;
      const medidasAbertas = medidas.filter(function (m) {
        return m.estado === 'Pendente' || m.estado === 'Em cumprimento' || m.estado === 'Incumprida';
      }).length;

      const entries = [];
      ocorrencias.forEach(function (o) {
        entries.push({ kind: 'ocorrencia', date: o.data, time: o.hora || '', data: o });
      });
      medidas.forEach(function (m) {
        entries.push({ kind: 'medida', date: m.data, time: '', data: m });
      });
      entries.sort(function (a, b) {
        return (b.date + b.time).localeCompare(a.date + a.time);
      });

      const timeline = entries.length
        ? '<ol class="timeline">' + entries.map(function (entry) {
            if (entry.kind === 'ocorrencia') {
              const o = entry.data;
              return (
                '<li class="timeline-item">' +
                '<div class="timeline-date">' + UI.formatDate(o.data) + '</div>' +
                '<article class="card timeline-card">' +
                '<div class="timeline-top">' +
                '<span class="badge badge--neutral">Ocorrência</span>' +
                UI.estadoOcorrenciaBadge(o.estado) +
                UI.gravidadeBadge(o.gravidade) +
                '</div>' +
                '<h3 class="timeline-title"><a href="#/ocorrencias/' + esc(o.id) + '">' + esc(o.assunto) + '</a></h3>' +
                '<p class="muted small">' + esc(o.tipo) + ' · ' + esc(o.local) + ' · ' + esc(o.hora) + '</p>' +
                '<p class="pre-line">' + esc(o.descricao) + '</p>' +
                '</article>' +
                '</li>'
              );
            }
            const med = entry.data;
            const oc = ocById[med.ocorrenciaId];
            return (
              '<li class="timeline-item">' +
              '<div class="timeline-date">' + UI.formatDate(med.data) + '</div>' +
              '<article class="card timeline-card timeline-card--medida">' +
              '<div class="timeline-top">' +
              '<span class="badge badge--neutral">Medida</span>' +
              UI.estadoMedidaBadge(med.estado) +
              '</div>' +
              '<h3 class="timeline-title">' + esc(med.tipo) + '</h3>' +
              '<p class="pre-line">' + esc(med.descricao) + '</p>' +
              '<p class="muted small">Prazo: ' + UI.formatDate(med.prazo) + ' · Responsável: ' + esc(med.responsavel || '—') +
              (med.cumpridaEm ? ' · Cumprida em: ' + UI.formatDate(med.cumpridaEm) : '') + '</p>' +
              (oc ? '<p class="small">Ocorrência: <a href="#/ocorrencias/' + esc(oc.id) + '">' + esc(oc.assunto) + '</a></p>' : '') +
              '</article>' +
              '</li>'
            );
          }).join('') + '</ol>'
        : UI.empty('Sem registos', 'Este aluno não tem ocorrências nem medidas registadas.');

      return {
        title: 'Histórico de ' + aluno.nome,
        html:
          '<a class="back-link" href="#/alunos">' + UI.icon('arrowLeft', 18) + ' Voltar aos alunos</a>' +
          '<div class="page-head">' +
          '<div>' +
          '<h1>Histórico de ' + esc(aluno.nome) + '</h1>' +
          '<p>' + (turma ? esc(turma.nome + ' · ' + turma.turno) : 'Turma não encontrada') + ' · Nº ' + esc(aluno.numero) + '</p>' +
          '</div>' +
          '<div class="page-actions">' +
          '<div class="inline-select">' +
          '<label for="aluno-select">Trocar de aluno</label>' +
          studentSelect(alunos, turmas, aluno.id) +
          '</div>' +
          '</div>' +
          '</div>' +

          '<section class="card form-card" aria-label="Dados do aluno" style="margin-bottom:20px;">' +
          '<div class="detail-grid">' +
          '<div><div class="meta-label">Número</div>' + esc(aluno.numero) + '</div>' +
          '<div><div class="meta-label">Turma</div>' + (turma ? esc(turma.nome) : '—') + '</div>' +
          '<div><div class="meta-label">Data de nascimento</div>' + UI.formatDate(aluno.dataNascimento) + '</div>' +
          '<div><div class="meta-label">Ocorrências</div><strong>' + ocorrencias.length + '</strong></div>' +
          '<div><div class="meta-label">Medidas cumpridas</div><strong>' + medidasCumpridas + '</strong></div>' +
          '<div><div class="meta-label">Medidas em acompanhamento</div><strong>' + medidasAbertas + '</strong></div>' +
          '</div>' +
          '<hr class="divider">' +
          '<h2 class="section-title">Encarregado de educação</h2>' +
          '<div class="detail-grid">' +
          '<div><div class="meta-label">Nome</div>' + esc(enc.nome || '—') + '</div>' +
          '<div><div class="meta-label">Parentesco</div>' + esc(enc.parentesco || '—') + '</div>' +
          '<div><div class="meta-label">Telefone</div>' + esc(enc.telefone || '—') + '</div>' +
          '<div><div class="meta-label">E-mail</div>' + esc(enc.email || '—') + '</div>' +
          '</div>' +
          '</section>' +

          '<div class="page-head page-head--compact">' +
          '<div><h2 class="h2-section">Linha do tempo</h2><p class="muted">Ocorrências e medidas por ordem cronológica inversa.</p></div>' +
          '</div>' +
          timeline
      };
    },

    bind: function (root, ctx) {
      const select = root.querySelector('#aluno-select');
      const form = root.querySelector('#historico-form');
      if (form && select) {
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          const err = form.querySelector('#err-aluno-select');
          if (!select.value) {
            select.setAttribute('aria-invalid', 'true');
            if (err) err.hidden = false;
            select.focus();
            return;
          }
          select.removeAttribute('aria-invalid');
          if (err) err.hidden = true;
          CadernetaApp.navigate('#/historico/' + select.value);
        });
      }
      if (select && !form) {
        select.addEventListener('change', function () {
          if (select.value) CadernetaApp.navigate('#/historico/' + select.value);
        });
      }
    }
  };
})();
