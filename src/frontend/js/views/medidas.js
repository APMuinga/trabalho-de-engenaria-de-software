(function () {
  'use strict';

  window.CadernetaActions = window.CadernetaActions || {};

  function byDateDesc(a, b) {
    return (b.data + (b.hora || '')).localeCompare(a.data + (a.hora || ''));
  }

  function openMedidaModal(opts) {
    const options = opts || {};
    const esc = UI.esc;
    const m = Store.meta();
    const user = Auth.user();
    const isEdit = !!options.medida;
    const medida = options.medida || null;
    const ocorrencias = Store.list('ocorrencias').sort(byDateDesc);
    const alunos = Store.list('alunos');

    if (!ocorrencias.length) {
      UI.alert({
        title: 'Sem ocorrências registadas',
        message: 'Para registar uma medida é necessário que exista pelo menos uma ocorrência. Registre primeiro a ocorrência.'
      });
      return;
    }

    const initialOccId = isEdit ? medida.ocorrenciaId : (options.ocorrenciaId || '');
    const initialSelected = isEdit ? (medida.alunoIds || []) : [];
    const today = UI.todayISO();

    const defaults = isEdit
      ? medida
      : {
          ocorrenciaId: initialOccId,
          alunoIds: [],
          tipo: '',
          descricao: '',
          data: today,
          prazo: UI.addDays(today, 7),
          estado: 'Pendente',
          responsavel: user ? user.nome : ''
        };

    const ocOptions = ocorrencias.map(function (o) {
      return { value: o.id, label: o.assunto + ' — ' + UI.formatDate(o.data) };
    });

    function studentsHtml(occId, checkedIds, keepSelection) {
      const oc = ocorrencias.find(function (o) { return o.id === occId; });
      if (!oc) return '<p class="muted small pad-sm">Selecione primeiro uma ocorrência para listar os alunos envolvidos.</p>';
      const list = (oc.alunos || [])
        .map(function (id) { return alunos.find(function (a) { return a.id === id; }); })
        .filter(Boolean);
      if (!list.length) return '<p class="muted small pad-sm">A ocorrência selecionada não tem alunos associados.</p>';
      return list.map(function (a) {
        const checked = keepSelection && checkedIds.indexOf(a.id) !== -1 ? ' checked' : '';
        return (
          '<label class="student-row">' +
          '<input type="checkbox" name="alunos" value="' + esc(a.id) + '"' + checked + '>' +
          '<span class="st-num">' + esc(a.numero) + '</span>' +
          '<span>' + esc(a.nome) + '</span>' +
          '</label>'
        );
      }).join('');
    }

    UI.openModal({
      title: isEdit ? 'Editar medida' : 'Registar medida',
      wide: true,
      body:
        '<form id="medida-form" novalidate>' +
        '<div class="error-summary" role="alert" tabindex="-1" hidden></div>' +
        '<div class="field">' +
        '<label for="f-ocorrenciaId">Ocorrência</label>' +
        '<select class="select" id="f-ocorrenciaId" name="ocorrenciaId" aria-describedby="err-ocorrenciaId">' +
        UI.options(ocOptions, defaults.ocorrenciaId, 'Selecione a ocorrência') + '</select>' +
        '<p class="field-error" id="err-ocorrenciaId" hidden></p>' +
        '</div>' +
        '<fieldset class="field" id="f-alunos" tabindex="-1" aria-describedby="hint-medida-alunos err-alunos">' +
        '<legend>Alunos abrangidos pela medida</legend>' +
        '<p class="hint" id="hint-medida-alunos">Selecione os alunos da ocorrência a quem a medida se aplica.</p>' +
        '<div class="students-box" id="medida-alunos-box">' +
        studentsHtml(defaults.ocorrenciaId, initialSelected, true) +
        '</div>' +
        '<p class="field-error" id="err-alunos" hidden></p>' +
        '</fieldset>' +
        '<div class="grid grid--2">' +
        '<div class="field">' +
        '<label for="f-tipo">Tipo de medida</label>' +
        '<select class="select" id="f-tipo" name="tipo" aria-describedby="err-tipo">' +
        UI.options(m.tiposMedida, defaults.tipo, 'Selecione o tipo de medida') + '</select>' +
        '<p class="field-error" id="err-tipo" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-estado">Estado</label>' +
        '<select class="select" id="f-estado" name="estado">' +
        UI.options(m.estadosMedida, defaults.estado) + '</select>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-data">Data de aplicação</label>' +
        '<input class="input" id="f-data" name="data" type="date" value="' + esc(defaults.data) + '" aria-describedby="err-data">' +
        '<p class="field-error" id="err-data" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-prazo">Prazo de cumprimento</label>' +
        '<input class="input" id="f-prazo" name="prazo" type="date" value="' + esc(defaults.prazo) + '" aria-describedby="err-prazo">' +
        '<p class="field-error" id="err-prazo" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-responsavel">Responsável pelo acompanhamento</label>' +
        '<input class="input" id="f-responsavel" name="responsavel" value="' + esc(defaults.responsavel || '') + '" aria-describedby="err-responsavel">' +
        '<p class="field-error" id="err-responsavel" hidden></p>' +
        '</div>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-descricao">Descrição da medida</label>' +
        '<textarea class="textarea" id="f-descricao" name="descricao" rows="3" aria-describedby="err-descricao">' + esc(defaults.descricao || '') + '</textarea>' +
        '<p class="field-error" id="err-descricao" hidden></p>' +
        '</div>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn--secondary" data-modal-close>Cancelar</button>' +
        '<button type="submit" class="btn btn--primary">' + (isEdit ? 'Guardar alterações' : 'Registar medida') + '</button>' +
        '</div>' +
        '</form>',

      onMount: function (modal, close) {
        const form = modal.querySelector('#medida-form');
        const ocSelect = form.querySelector('#f-ocorrenciaId');
        const box = form.querySelector('#medida-alunos-box');

        ocSelect.addEventListener('change', function () {
          const sameAsInitial = ocSelect.value === initialOccId;
          box.innerHTML = studentsHtml(ocSelect.value, initialSelected, sameAsInitial);
        });

        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          const data = UI.formData(form);
          const selected = Array.prototype.map.call(
            form.querySelectorAll('input[name="alunos"]:checked'),
            function (i) { return i.value; }
          );
          const errors = {};

          if (!data.ocorrenciaId) errors.ocorrenciaId = 'Selecione a ocorrência a que a medida diz respeito.';
          if (!selected.length) errors.alunos = 'Selecione pelo menos um aluno abrangido pela medida.';
          if (!data.tipo) errors.tipo = 'Selecione o tipo de medida.';
          if (!data.data) errors.data = 'Indique a data de aplicação.';
          if (!data.prazo) {
            errors.prazo = 'Indique o prazo de cumprimento.';
          } else if (data.data && data.prazo < data.data) {
            errors.prazo = 'O prazo tem de ser igual ou posterior à data de aplicação.';
          }
          if (!data.responsavel) errors.responsavel = 'Indique quem acompanha o cumprimento da medida.';
          if (!data.descricao || data.descricao.length < 5) {
            errors.descricao = 'Descreva a medida aplicada (mínimo 5 caracteres).';
          }

          if (Object.keys(errors).length) {
            UI.formErrors(form, errors);
            return;
          }

          const cumprida = data.estado === 'Cumprida';
          const payload = {
            ocorrenciaId: data.ocorrenciaId,
            alunoIds: selected,
            tipo: data.tipo,
            descricao: data.descricao,
            data: data.data,
            prazo: data.prazo,
            estado: data.estado,
            responsavel: data.responsavel,
            registadoPor: user ? user.id : '',
            cumpridaEm: cumprida ? (isEdit && medida.cumpridaEm ? medida.cumpridaEm : today) : ''
          };

          if (isEdit) {
            Store.update('medidas', medida.id, payload);
            UI.toast('Medida atualizada com sucesso.');
          } else {
            Store.add('medidas', payload);
            UI.toast('Medida registada com sucesso.');
          }
          close();
          if (typeof options.onSaved === 'function') options.onSaved();
          else CadernetaApp.refresh();
        });
      }
    });
  }

  window.CadernetaActions.openMedidaModal = openMedidaModal;

  window.Views = window.Views || {};
  window.Views.medidas = {
    render: function () {
      const esc = UI.esc;
      const m = Store.meta();
      const medidas = Store.list('medidas');
      const ocorrencias = Store.list('ocorrencias');
      const alunos = Store.list('alunos');
      const canCreate = Auth.can('medidas:create');
      const canManage = Auth.can('medidas:manage');

      const ocById = {};
      const alunoById = {};
      ocorrencias.forEach(function (o) { ocById[o.id] = o; });
      alunos.forEach(function (a) { alunoById[a.id] = a; });

      const nomesAlunos = function (ids) {
        return (ids || [])
          .map(function (id) { return alunoById[id] ? alunoById[id].nome : 'Aluno removido'; })
          .join(', ');
      };

      const sorted = medidas.slice().sort(function (a, b) {
        return (b.data || '').localeCompare(a.data || '');
      });

      const rows = sorted.map(function (med) {
        const oc = ocById[med.ocorrenciaId];
        const nomes = nomesAlunos(med.alunoIds);
        const search = [med.tipo, med.descricao, nomes, oc ? oc.assunto : ''].join(' ').toLowerCase();
        const badgeHtml = '<span class="js-estado-badge">' + UI.estadoMedidaBadge(med.estado) + '</span>';
        return (
          '<tr data-row data-estado="' + esc(med.estado) + '" data-tipo="' + esc(med.tipo) + '" data-search="' + esc(search) + '" data-id="' + esc(med.id) + '">' +
          '<td><strong>' + esc(med.tipo) + '</strong><div class="muted small pre-line">' + esc(med.descricao) + '</div></td>' +
          '<td>' + esc(nomes) + '</td>' +
          '<td>' + (oc ? '<a href="#/ocorrencias/' + esc(oc.id) + '">' + esc(oc.assunto) + '</a>' : '<span class="muted">—</span>') + '</td>' +
          '<td>' + UI.formatDate(med.data) + '</td>' +
          '<td>' + UI.formatDate(med.prazo) + '</td>' +
          '<td class="medida-estado-cell">' +
          badgeHtml +
          (canManage
            ? '<select class="select select--sm" data-estado-select data-id="' + esc(med.id) + '" aria-label="Estado da medida: ' + esc(med.tipo) + ' — ' + esc(nomes) + '">' +
              UI.options(m.estadosMedida, med.estado) + '</select>'
            : '') +
          '</td>' +
          '<td class="cell-actions">' +
          (canManage
            ? '<button type="button" class="icon-btn" data-action="edit" data-id="' + esc(med.id) + '" aria-label="Editar medida ' + esc(med.tipo) + '" title="Editar">' + UI.icon('edit') + '</button>' +
              '<button type="button" class="icon-btn icon-btn--danger" data-action="delete" data-id="' + esc(med.id) + '" aria-label="Eliminar medida ' + esc(med.tipo) + '" title="Eliminar">' + UI.icon('trash') + '</button>'
            : '<span class="muted">—</span>') +
          '</td>' +
          '</tr>'
        );
      }).join('');

      const table = medidas.length
        ? '<div class="table-wrap"><table class="table">' +
          '<thead><tr><th>Medida</th><th>Aluno(s)</th><th>Ocorrência</th><th>Aplicação</th><th>Prazo</th><th>Estado</th><th>Ações</th></tr></thead>' +
          '<tbody>' + rows +
          '<tr id="no-results" hidden><td colspan="7" class="empty-cell">Nenhuma medida corresponde aos filtros escolhidos.</td></tr>' +
          '</tbody></table></div>'
        : UI.empty('Ainda não há medidas registadas.', canCreate ? 'Pode registar uma medida a partir de uma ocorrência ou com o botão «Nova medida».' : '');

      return {
        title: 'Medidas',
        html:
          '<div class="page-head">' +
          '<div><h1>Medidas aplicadas</h1><p>Acompanhe as medidas aplicadas e o cumprimento dos prazos.</p></div>' +
          (canCreate
            ? '<div class="page-actions"><button type="button" class="btn btn--primary" id="btn-nova-medida">' + UI.icon('plus') + ' Nova medida</button></div>'
            : '') +
          '</div>' +
          (medidas.length
            ? '<div class="card filters" role="search" aria-label="Filtrar medidas">' +
              '<div class="field">' +
              '<label for="medidas-q">Procurar</label>' +
              '<input class="input" id="medidas-q" type="search" placeholder="Aluno, tipo ou descrição">' +
              '</div>' +
              '<div class="field">' +
              '<label for="medidas-estado">Estado</label>' +
              '<select class="select" id="medidas-estado">' + UI.options(m.estadosMedida, '', 'Todos os estados') + '</select>' +
              '</div>' +
              '<div class="field">' +
              '<label for="medidas-tipo">Tipo</label>' +
              '<select class="select" id="medidas-tipo">' + UI.options(m.tiposMedida, '', 'Todos os tipos') + '</select>' +
              '</div>' +
              '</div>'
            : '') +
          '<div class="card">' + table + '</div>'
      };
    },

    bind: function (root) {
      const newBtn = root.querySelector('#btn-nova-medida');
      if (newBtn) {
        newBtn.addEventListener('click', function () {
          openMedidaModal({});
        });
      }

      const qInput = root.querySelector('#medidas-q');
      const estadoSelect = root.querySelector('#medidas-estado');
      const tipoSelect = root.querySelector('#medidas-tipo');

      function applyFilters() {
        const q = qInput ? (qInput.value || '').trim().toLowerCase() : '';
        const estado = estadoSelect ? estadoSelect.value : '';
        const tipo = tipoSelect ? tipoSelect.value : '';
        let visible = 0;
        root.querySelectorAll('tr[data-row]').forEach(function (tr) {
          const match =
            (!q || tr.dataset.search.indexOf(q) !== -1) &&
            (!estado || tr.dataset.estado === estado) &&
            (!tipo || tr.dataset.tipo === tipo);
          tr.hidden = !match;
          if (match) visible += 1;
        });
        const empty = root.querySelector('#no-results');
        if (empty) empty.hidden = visible !== 0;
      }

      if (qInput) qInput.addEventListener('input', applyFilters);
      if (estadoSelect) estadoSelect.addEventListener('change', applyFilters);
      if (tipoSelect) tipoSelect.addEventListener('change', applyFilters);

      root.addEventListener('change', function (ev) {
        const sel = ev.target.closest('[data-estado-select]');
        if (!sel) return;
        const id = sel.dataset.id;
        const novo = sel.value;
        const med = Store.get('medidas', id);
        if (!med) return;
        const patch = { estado: novo, cumpridaEm: novo === 'Cumprida' ? (med.cumpridaEm || UI.todayISO()) : '' };
        Store.update('medidas', id, patch);
        const row = sel.closest('tr');
        const badge = row ? row.querySelector('.js-estado-badge') : null;
        if (badge) badge.innerHTML = UI.estadoMedidaBadge(novo);
        if (row) row.dataset.estado = novo;
        applyFilters();
        UI.toast('Estado da medida atualizado para «' + novo + '».');
      });

      root.addEventListener('click', async function (ev) {
        const btn = ev.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.dataset.id;
        const action = btn.dataset.action;

        if (action === 'edit') {
          const med = Store.get('medidas', id);
          if (med) openMedidaModal({ medida: med });
        }

        if (action === 'delete') {
          const med = Store.get('medidas', id);
          if (!med) return;
          const ok = await UI.confirm({
            title: 'Eliminar medida',
            message: 'Tem a certeza de que pretende eliminar a medida «' + med.tipo + '»? Esta ação não pode ser anulada.',
            confirmLabel: 'Eliminar medida',
            danger: true
          });
          if (ok) {
            Store.remove('medidas', id);
            UI.toast('Medida eliminada.');
            CadernetaApp.refresh();
          }
        }
      });
    }
  };
})();
