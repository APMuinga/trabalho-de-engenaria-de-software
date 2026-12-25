(function () {
  'use strict';

  function openTurmaModal(turma) {
    const esc = UI.esc;
    const m = Store.meta();
    const isEdit = !!turma;
    const t = turma || { nome: '', curso: '', classe: '', turno: '', sala: '', anoLetivo: '2026/2027' };

    UI.openModal({
      title: isEdit ? 'Editar turma' : 'Nova turma',
      body:
        '<form id="turma-form" novalidate>' +
        '<div class="error-summary" role="alert" tabindex="-1" hidden></div>' +
        '<div class="field">' +
        '<label for="f-nome">Nome da turma</label>' +
        '<input class="input" id="f-nome" name="nome" value="' + esc(t.nome) + '" placeholder="Ex.: 10ª Informática A" aria-describedby="err-nome">' +
        '<p class="field-error" id="err-nome" hidden></p>' +
        '</div>' +
        '<div class="grid grid--2">' +
        '<div class="field">' +
        '<label for="f-curso">Curso</label>' +
        '<select class="select" id="f-curso" name="curso" aria-describedby="err-curso">' +
        UI.options(m.cursos, t.curso, 'Selecione o curso') + '</select>' +
        '<p class="field-error" id="err-curso" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-classe">Classe</label>' +
        '<select class="select" id="f-classe" name="classe" aria-describedby="err-classe">' +
        UI.options(m.classes, t.classe, 'Selecione a classe') + '</select>' +
        '<p class="field-error" id="err-classe" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-turno">Turno</label>' +
        '<select class="select" id="f-turno" name="turno" aria-describedby="err-turno">' +
        UI.options(m.turnos, t.turno, 'Selecione o turno') + '</select>' +
        '<p class="field-error" id="err-turno" hidden></p>' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-sala">Sala</label>' +
        '<input class="input" id="f-sala" name="sala" value="' + esc(t.sala) + '" placeholder="Ex.: Sala 12">' +
        '</div>' +
        '<div class="field">' +
        '<label for="f-anoLetivo">Ano letivo</label>' +
        '<input class="input" id="f-anoLetivo" name="anoLetivo" value="' + esc(t.anoLetivo) + '" placeholder="Ex.: 2026/2027" aria-describedby="err-anoLetivo">' +
        '<p class="field-error" id="err-anoLetivo" hidden></p>' +
        '</div>' +
        '</div>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn--secondary" data-modal-close>Cancelar</button>' +
        '<button type="submit" class="btn btn--primary">' + (isEdit ? 'Guardar alterações' : 'Criar turma') + '</button>' +
        '</div>' +
        '</form>',

      onMount: function (modal, close) {
        const form = modal.querySelector('#turma-form');
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          const data = UI.formData(form);
          const errors = {};
          if (!data.nome || data.nome.length < 3) errors.nome = 'Indique o nome da turma (mínimo 3 caracteres).';
          if (!data.curso) errors.curso = 'Selecione o curso.';
          if (!data.classe) errors.classe = 'Selecione a classe.';
          if (!data.turno) errors.turno = 'Selecione o turno.';
          if (!/^\d{4}\/\d{4}$/.test(data.anoLetivo || '')) {
            errors.anoLetivo = 'Indique o ano letivo no formato AAAA/AAAA (ex.: 2026/2027).';
          }
          if (!errors.nome) {
            const dup = Store.list('turmas').some(function (x) {
              return x.nome.toLowerCase() === data.nome.toLowerCase() && (!isEdit || x.id !== turma.id);
            });
            if (dup) errors.nome = 'Já existe uma turma com esse nome. Escolha outro nome.';
          }
          if (Object.keys(errors).length) {
            UI.formErrors(form, errors);
            return;
          }
          const payload = {
            nome: data.nome,
            curso: data.curso,
            classe: data.classe,
            turno: data.turno,
            sala: data.sala || '',
            anoLetivo: data.anoLetivo
          };
          if (isEdit) {
            Store.update('turmas', turma.id, payload);
            UI.toast('Turma atualizada com sucesso.');
          } else {
            Store.add('turmas', payload);
            UI.toast('Turma criada com sucesso.');
          }
          close();
          CadernetaApp.refresh();
        });
      }
    });
  }

  window.Views = window.Views || {};
  window.Views.turmas = {
    render: function () {
      const esc = UI.esc;
      const turmas = Store.list('turmas');
      const alunos = Store.list('alunos');
      const canManage = Auth.can('turmas:manage');

      const rows = turmas.map(function (t) {
        const count = alunos.filter(function (a) { return a.turmaId === t.id; }).length;
        return (
          '<tr>' +
          '<td><strong>' + esc(t.nome) + '</strong><div class="muted small">' + esc(t.anoLetivo) + '</div></td>' +
          '<td>' + esc(t.curso) + '</td>' +
          '<td>' + esc(t.classe) + '</td>' +
          '<td>' + esc(t.turno) + '</td>' +
          '<td>' + esc(t.sala || '—') + '</td>' +
          '<td>' + count + '</td>' +
          '<td class="cell-actions">' +
          (canManage
            ? '<button type="button" class="icon-btn" data-action="edit" data-id="' + esc(t.id) + '" aria-label="Editar turma ' + esc(t.nome) + '" title="Editar">' + UI.icon('edit') + '</button>' +
              '<button type="button" class="icon-btn icon-btn--danger" data-action="delete" data-id="' + esc(t.id) + '" aria-label="Eliminar turma ' + esc(t.nome) + '" title="Eliminar">' + UI.icon('trash') + '</button>'
            : '<span class="muted">—</span>') +
          '</td>' +
          '</tr>'
        );
      }).join('');

      const table = turmas.length
        ? '<div class="table-wrap"><table class="table">' +
          '<thead><tr><th>Turma</th><th>Curso</th><th>Classe</th><th>Turno</th><th>Sala</th><th>Alunos</th><th>Ações</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table></div>'
        : UI.empty('Ainda não há turmas registadas.', canManage ? 'Crie a primeira turma com o botão «Nova turma».' : '');

      return {
        title: 'Turmas',
        html:
          '<div class="page-head">' +
          '<div><h1>Turmas</h1><p>Consulte e faça a gestão das turmas da instituição.</p></div>' +
          (canManage
            ? '<div class="page-actions"><button type="button" class="btn btn--primary" id="btn-nova-turma">' + UI.icon('plus') + ' Nova turma</button></div>'
            : '') +
          '</div>' +
          '<div class="card">' + table + '</div>'
      };
    },

    bind: function (root) {
      const newBtn = root.querySelector('#btn-nova-turma');
      if (newBtn) {
        newBtn.addEventListener('click', function () {
          openTurmaModal(null);
        });
      }

      root.addEventListener('click', async function (ev) {
        const btn = ev.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.dataset.id;
        const action = btn.dataset.action;

        if (action === 'edit') {
          const turma = Store.get('turmas', id);
          if (turma) openTurmaModal(turma);
        }

        if (action === 'delete') {
          const count = Store.list('alunos').filter(function (a) { return a.turmaId === id; }).length;
          if (count > 0) {
            UI.alert({
              title: 'Não é possível eliminar a turma',
              message:
                'Esta turma tem ' + count + (count === 1 ? ' aluno associado' : ' alunos associados') +
                '. Transfira ou elimine primeiro esses alunos.'
            });
            return;
          }
          const turma = Store.get('turmas', id);
          const ok = await UI.confirm({
            title: 'Eliminar turma',
            message: 'Tem a certeza de que pretende eliminar a turma «' + turma.nome + '»? Esta ação não pode ser anulada.',
            confirmLabel: 'Eliminar turma',
            danger: true
          });
          if (ok) {
            Store.remove('turmas', id);
            UI.toast('Turma eliminada.');
            CadernetaApp.refresh();
          }
        }
      });
    }
  };
})();
