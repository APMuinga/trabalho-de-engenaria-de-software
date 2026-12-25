(function () {
  'use strict';

  function openAlunoModal(aluno) {
    const esc = UI.esc;
    const m = Store.meta();
    const turmas = Store.list('turmas');
    const isEdit = !!aluno;
    const a = aluno || {
      nome: '', numero: '', turmaId: '', dataNascimento: '',
      encarregado: { nome: '', parentesco: '', telefone: '', email: '' }
    };
    const enc = a.encarregado || {};

    if (!turmas.length) {
      UI.alert({
        title: 'Sem turmas registadas',
        message: 'Para registar um aluno é necessário que exista pelo menos uma turma. Crie primeiro uma turma.'
      });
      return;
    }

    const turmaOptions = turmas.map(function (t) {
      return { value: t.id, label: t.nome + ' · ' + t.turno };
    });

    UI.openModal({
      title: isEdit ? 'Editar aluno' : 'Novo aluno',
      wide: true,
      body:
        '<form id="aluno-form" novalidate>' +
        '<div class="error-summary" role="alert" tabindex="-1" hidden></div>' +
        '<div class="form-section">' +
        '<h3 class="section-title">Dados do aluno</h3>' +
        '<div class="field">' +
        '<label for="f-nome">Nome completo</label>' +
        '<input class="input" id="f-nome" name="nome" value="' + esc(a.nome) + '" autocomplete="off" aria-describedby="err-nome">' +
        '<p class="field-error" id="err-nome" hidden></p>' +
        '</div>' +
        '<div class="grid grid--2">' +
        '<div class="field">' +
        '<label for="f-numero">Número de aluno</label>' +
        '<input class="input" id="f-numero" name="numero" value="' + esc(a.numero) + '" placeholder="Ex.: 15" aria-describedby="err-numero">' +
        '<p class="field-error" id="err-numero" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-turmaId">Turma</label>' +
        '<select class="select" id="f-turmaId" name="turmaId" aria-describedby="err-turmaId">' +
        UI.options(turmaOptions, a.turmaId, 'Selecione a turma') + '</select>' +
        '<p class="field-error" id="err-turmaId" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-dataNascimento">Data de nascimento</label>' +
        '<input class="input" id="f-dataNascimento" name="dataNascimento" type="date" value="' + esc(a.dataNascimento) + '" aria-describedby="err-dataNascimento">' +
        '<p class="field-error" id="err-dataNascimento" hidden></p>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="form-section">' +
        '<h3 class="section-title">Encarregado de educação</h3>' +
        '<div class="grid grid--2">' +
        '<div class="field">' +
        '<label for="f-encarregadoNome">Nome do encarregado</label>' +
        '<input class="input" id="f-encarregadoNome" name="encarregadoNome" value="' + esc(enc.nome || '') + '" aria-describedby="err-encarregadoNome">' +
        '<p class="field-error" id="err-encarregadoNome" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-encarregadoParentesco">Parentesco</label>' +
        '<select class="select" id="f-encarregadoParentesco" name="encarregadoParentesco" aria-describedby="err-encarregadoParentesco">' +
        UI.options(m.parentescos, enc.parentesco || '', 'Selecione o parentesco') + '</select>' +
        '<p class="field-error" id="err-encarregadoParentesco" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-encarregadoTelefone">Telefone</label>' +
        '<input class="input" id="f-encarregadoTelefone" name="encarregadoTelefone" type="tel" inputmode="tel" value="' + esc(enc.telefone || '') + '" placeholder="Ex.: 923 000 101" aria-describedby="err-encarregadoTelefone">' +
        '<p class="field-error" id="err-encarregadoTelefone" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-encarregadoEmail">E-mail <span class="muted">(opcional)</span></label>' +
        '<input class="input" id="f-encarregadoEmail" name="encarregadoEmail" type="email" value="' + esc(enc.email || '') + '" aria-describedby="err-encarregadoEmail">' +
        '<p class="field-error" id="err-encarregadoEmail" hidden></p>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn--secondary" data-modal-close>Cancelar</button>' +
        '<button type="submit" class="btn btn--primary">' + (isEdit ? 'Guardar alterações' : 'Registar aluno') + '</button>' +
        '</div>' +
        '</form>',

      onMount: function (modal, close) {
        const form = modal.querySelector('#aluno-form');
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          const data = UI.formData(form);
          const errors = {};

          if (!data.nome || data.nome.length < 3) errors.nome = 'Indique o nome completo do aluno (mínimo 3 caracteres).';
          if (!data.numero) errors.numero = 'Indique o número de aluno (ex.: 15).';
          if (!data.turmaId) errors.turmaId = 'Selecione a turma do aluno.';
          if (!data.dataNascimento) {
            errors.dataNascimento = 'Indique a data de nascimento.';
          } else if (data.dataNascimento > UI.todayISO()) {
            errors.dataNascimento = 'A data de nascimento não pode estar no futuro.';
          }
          if (!data.encarregadoNome) errors.encarregadoNome = 'Indique o nome do encarregado de educação.';
          if (!data.encarregadoParentesco) errors.encarregadoParentesco = 'Selecione o parentesco do encarregado.';
          const phoneDigits = (data.encarregadoTelefone || '').replace(/\D/g, '');
          if (!phoneDigits) {
            errors.encarregadoTelefone = 'Indique o número de telefone do encarregado.';
          } else if (phoneDigits.length !== 9) {
            errors.encarregadoTelefone = 'Indique um número com 9 dígitos (ex.: 923 000 101).';
          }
          if (data.encarregadoEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.encarregadoEmail)) {
            errors.encarregadoEmail = 'Indique um e-mail válido ou deixe o campo vazio.';
          }

          if (Object.keys(errors).length) {
            UI.formErrors(form, errors);
            return;
          }

          const payload = {
            nome: data.nome,
            numero: data.numero,
            turmaId: data.turmaId,
            dataNascimento: data.dataNascimento,
            encarregado: {
              nome: data.encarregadoNome,
              parentesco: data.encarregadoParentesco,
              telefone: data.encarregadoTelefone,
              email: data.encarregadoEmail || ''
            }
          };

          if (isEdit) {
            Store.update('alunos', aluno.id, payload);
            UI.toast('Dados do aluno atualizados com sucesso.');
          } else {
            Store.add('alunos', payload);
            UI.toast('Aluno registado com sucesso.');
          }
          close();
          CadernetaApp.refresh();
        });
      }
    });
  }

  window.Views = window.Views || {};
  window.Views.alunos = {
    render: function () {
      const esc = UI.esc;
      const alunos = Store.list('alunos');
      const turmas = Store.list('turmas');
      const ocorrencias = Store.list('ocorrencias');
      const canManage = Auth.can('alunos:manage');
      const turmaById = {};
      turmas.forEach(function (t) { turmaById[t.id] = t; });

      const turmaOptions = turmas.map(function (t) {
        return { value: t.id, label: t.nome };
      });

      const rows = alunos
        .slice()
        .sort(function (a, b) {
          const ta = turmaById[a.turmaId] ? turmaById[a.turmaId].nome : '';
          const tb = turmaById[b.turmaId] ? turmaById[b.turmaId].nome : '';
          return ta.localeCompare(tb, 'pt') || a.nome.localeCompare(b.nome, 'pt');
        })
        .map(function (a) {
          const turma = turmaById[a.turmaId];
          const enc = a.encarregado || {};
          const totalOc = ocorrencias.filter(function (o) {
            return (o.alunos || []).includes(a.id);
          }).length;
          const search = [a.nome, a.numero, enc.nome || '', turma ? turma.nome : ''].join(' ').toLowerCase();
          return (
            '<tr data-row data-turma="' + esc(a.turmaId) + '" data-search="' + esc(search) + '">' +
            '<td>' + esc(a.numero) + '</td>' +
            '<td><strong>' + esc(a.nome) + '</strong></td>' +
            '<td>' + (turma ? esc(turma.nome) + '<div class="muted small">' + esc(turma.turno) + '</div>' : '—') + '</td>' +
            '<td>' + esc(enc.nome || '—') + '<div class="muted small">' + esc(enc.parentesco || '') + '</div></td>' +
            '<td>' + esc(enc.telefone || '—') + '</td>' +
            '<td>' + (totalOc > 0 ? '<span class="badge badge--warning">' + totalOc + '</span>' : '<span class="muted">0</span>') + '</td>' +
            '<td class="cell-actions">' +
            '<a class="icon-btn" href="#/historico/' + esc(a.id) + '" aria-label="Ver histórico de ' + esc(a.nome) + '" title="Ver histórico">' + UI.icon('eye') + '</a>' +
            (canManage
              ? '<button type="button" class="icon-btn" data-action="edit" data-id="' + esc(a.id) + '" aria-label="Editar aluno ' + esc(a.nome) + '" title="Editar">' + UI.icon('edit') + '</button>' +
                '<button type="button" class="icon-btn icon-btn--danger" data-action="delete" data-id="' + esc(a.id) + '" aria-label="Eliminar aluno ' + esc(a.nome) + '" title="Eliminar">' + UI.icon('trash') + '</button>'
              : '') +
            '</td>' +
            '</tr>'
          );
        }).join('');

      const table = alunos.length
        ? '<div class="table-wrap"><table class="table">' +
          '<thead><tr><th>Nº</th><th>Nome</th><th>Turma</th><th>Encarregado</th><th>Contacto</th><th>Ocorr.</th><th>Ações</th></tr></thead>' +
          '<tbody>' + rows +
          '<tr id="no-results" hidden><td colspan="7" class="empty-cell">Nenhum aluno corresponde aos filtros escolhidos.</td></tr>' +
          '</tbody></table></div>'
        : UI.empty('Ainda não há alunos registados.', canManage ? 'Registe o primeiro aluno com o botão «Novo aluno».' : '');

      return {
        title: 'Alunos',
        html:
          '<div class="page-head">' +
          '<div><h1>Alunos</h1><p>Consulte e faça a gestão dos alunos e dos respetivos encarregados de educação.</p></div>' +
          (canManage
            ? '<div class="page-actions"><button type="button" class="btn btn--primary" id="btn-novo-aluno">' + UI.icon('plus') + ' Novo aluno</button></div>'
            : '') +
          '</div>' +
          (alunos.length
            ? '<div class="card filters" role="search" aria-label="Filtrar alunos">' +
              '<div class="field">' +
              '<label for="alunos-q">Procurar</label>' +
              '<input class="input" id="alunos-q" type="search" placeholder="Nome, número ou encarregado">' +
              '</div>' +
              '<div class="field">' +
              '<label for="alunos-turma">Turma</label>' +
              '<select class="select" id="alunos-turma">' + UI.options(turmaOptions, '', 'Todas as turmas') + '</select>' +
              '</div>' +
              '</div>'
            : '') +
          '<div class="card">' + table + '</div>'
      };
    },

    bind: function (root) {
      const newBtn = root.querySelector('#btn-novo-aluno');
      if (newBtn) {
        newBtn.addEventListener('click', function () {
          openAlunoModal(null);
        });
      }

      const qInput = root.querySelector('#alunos-q');
      const turmaSelect = root.querySelector('#alunos-turma');

      function applyFilters() {
        const q = (qInput.value || '').trim().toLowerCase();
        const turmaId = turmaSelect.value;
        let visible = 0;
        root.querySelectorAll('tr[data-row]').forEach(function (tr) {
          const match =
            (!q || tr.dataset.search.indexOf(q) !== -1) &&
            (!turmaId || tr.dataset.turma === turmaId);
          tr.hidden = !match;
          if (match) visible += 1;
        });
        const empty = root.querySelector('#no-results');
        if (empty) empty.hidden = visible !== 0;
      }

      if (qInput) qInput.addEventListener('input', applyFilters);
      if (turmaSelect) turmaSelect.addEventListener('change', applyFilters);

      root.addEventListener('click', async function (ev) {
        const btn = ev.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.dataset.id;
        const action = btn.dataset.action;

        if (action === 'edit') {
          const aluno = Store.get('alunos', id);
          if (aluno) openAlunoModal(aluno);
        }

        if (action === 'delete') {
          const aluno = Store.get('alunos', id);
          if (!aluno) return;
          const ocCount = Store.ocorrenciasDoAluno(id).length;
          const medCount = Store.medidasDoAluno(id).length;
          if (ocCount > 0 || medCount > 0) {
            UI.alert({
              title: 'Não é possível eliminar o aluno',
              message:
                'Este aluno tem ' + ocCount + (ocCount === 1 ? ' ocorrência registada' : ' ocorrências registadas') +
                ' e ' + medCount + (medCount === 1 ? ' medida associada' : ' medidas associadas') +
                '. O histórico deve ser preservado; em vez de o eliminar, corrija os dados se necessário.'
            });
            return;
          }
          const ok = await UI.confirm({
            title: 'Eliminar aluno',
            message: 'Tem a certeza de que pretende eliminar o aluno «' + aluno.nome + '»? Esta ação não pode ser anulada.',
            confirmLabel: 'Eliminar aluno',
            danger: true
          });
          if (ok) {
            Store.remove('alunos', id);
            UI.toast('Aluno eliminado.');
            CadernetaApp.refresh();
          }
        }
      });
    }
  };
})();
