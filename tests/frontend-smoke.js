// Testes automáticos do frontend (executar com: node tests/frontend-smoke.js)
// Carrega os scripts do frontend num contexto isolado (vm) com localStorage simulado.
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.resolve(__dirname, '..', 'src', 'frontend');
const storage = new Map();
const sandbox = {
  console,
  localStorage: {
    getItem: k => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k)
  },
  sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  setTimeout, clearTimeout, URLSearchParams, Date, Math, JSON
};
sandbox.window = sandbox;
vm.createContext(sandbox);

const files = [
  'js/seed.js',
  'js/store.js',
  'js/auth.js',
  'js/ui.js',
  'js/views/login.js',
  'js/views/dashboard.js',
  'js/views/turmas.js',
  'js/views/alunos.js',
  'js/views/medidas.js',
  'js/views/ocorrencias.js',
  'js/views/historico.js'
];
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
}

let failures = 0;
function check(name, cond, extra) {
  if (cond) console.log('PASS', name);
  else { failures++; console.log('FAIL', name, extra || ''); }
}

const { Store, Auth, Views } = sandbox;

// Autenticação e permissões
check('login com palavra-passe errada é recusado', Auth.login('coordenador@escola.ao', 'errada') === null);
const coord = Auth.login('coordenador@escola.ao', 'coord123');
check('login do coordenador', coord && coord.perfil === 'coordenador');
check('coordenador tem todas as permissões',
  Auth.can('turmas:manage') && Auth.can('ocorrencias:delete') && Auth.can('medidas:manage'));
const prof = Auth.login('professor@escola.ao', 'prof123');
check('professor cria/edita ocorrências mas não gere turmas nem medidas',
  Auth.can('ocorrencias:create') && Auth.can('ocorrencias:edit') && !Auth.can('turmas:manage') && !Auth.can('medidas:manage'));
const dir = Auth.login('direcao@escola.ao', 'direcao123');
check('direção não tem permissões de escrita',
  !Auth.can('ocorrencias:create') && !Auth.can('turmas:manage') && !Auth.can('alunos:manage'));
Auth.login('coordenador@escola.ao', 'coord123');

// Dados iniciais fictícios
check('dados iniciais: 4 turmas', Store.list('turmas').length === 4);
check('dados iniciais: 14 alunos', Store.list('alunos').length === 14);
check('dados iniciais: 6 ocorrências', Store.list('ocorrencias').length === 6);
check('dados iniciais: 6 medidas', Store.list('medidas').length === 6);

// CRUD e relações
const t = Store.add('turmas', { nome: '11ª Teste Z', curso: 'Mecânica Industrial', classe: '11ª', turno: 'Manhã', sala: 'S1', anoLetivo: '2026/2027' });
check('criar turma gera id', !!t.id && Store.get('turmas', t.id).nome === '11ª Teste Z');
Store.update('turmas', t.id, { sala: 'S2' });
check('atualizar turma', Store.get('turmas', t.id).sala === 'S2');
check('eliminar turma', Store.remove('turmas', t.id) && !Store.get('turmas', t.id));
const o = Store.add('ocorrencias', { assunto: 'Teste', alunos: ['a1'] });
check('criar ocorrência associa aluno', Store.ocorrenciasDoAluno('a1').some(x => x.id === o.id));
Store.remove('ocorrencias', o.id);
check('ocorrência o1 tem 2 medidas associadas', Store.medidasDaOcorrencia('o1').length === 2);
check('aluno a8 tem 2 ocorrências', Store.ocorrenciasDoAluno('a8').length === 2);

// Renderização de todos os ecrãs
function html(name, result) {
  if (!result || typeof result.html !== 'string') { check('render ' + name, false, 'sem html'); return; }
  const bad = [];
  if (/undefined/.test(result.html)) bad.push('undefined');
  if (/NaN/.test(result.html)) bad.push('NaN');
  if (/\[object Object\]/.test(result.html)) bad.push('[object Object]');
  check('render ' + name + ' (' + result.html.length + ' caracteres)', result.html.length > 200 && bad.length === 0, bad.join(','));
  return result.html;
}
html('login', Views.login.render());
html('painel', Views.dashboard.render({ user: coord }));
html('turmas', Views.turmas.render());
html('alunos', Views.alunos.render());
html('ocorrências', Views.ocorrencias.render());
html('formulário de nova ocorrência', Views.ocorrenciaForm.render({ params: { mode: 'nova' } }));
html('formulário de edição de ocorrência', Views.ocorrenciaForm.render({ params: { mode: 'editar', id: 'o1' } }));
html('detalhe da ocorrência o1', Views.ocorrenciaDetalhe.render({ params: { id: 'o1' } }));
html('detalhe de ocorrência inexistente', Views.ocorrenciaDetalhe.render({ params: { id: 'zzz' } }));
html('medidas', Views.medidas.render());
html('histórico (seleção de aluno)', Views.historico.render({ params: { alunoId: null } }));
const hist = html('histórico do aluno a1', Views.historico.render({ params: { alunoId: 'a1' } }));
check('histórico de a1 inclui a ocorrência o1', hist && hist.includes('#/ocorrencias/o1'));
check('histórico de a1 combina 1 ocorrência e 2 medidas', Store.ocorrenciasDoAluno('a1').length === 1 && Store.medidasDoAluno('a1').length === 2);

// Permissões refletidas na interface
Auth.login('direcao@escola.ao', 'direcao123');
const dirForm = Views.ocorrenciaForm.render({ params: { mode: 'nova' } });
check('direção é bloqueada no formulário de ocorrência', dirForm.title === 'Sem permissão');
const dirTurmas = Views.turmas.render();
check('direção não vê botão «Nova turma»', !dirTurmas.html.includes('btn-nova-turma'));
const dirAlunos = Views.alunos.render();
check('direção não vê botão «Novo aluno»', !dirAlunos.html.includes('btn-novo-aluno'));
const dirMedidas = Views.medidas.render();
check('direção não vê seletor de estado nas medidas', !dirMedidas.html.includes('data-estado-select'));
Auth.login('professor@escola.ao', 'prof123');
const profMedidas = Views.medidas.render();
check('professor não altera estado das medidas', !profMedidas.html.includes('data-estado-select'));
check('professor pode abrir o formulário de nova ocorrência',
  Views.ocorrenciaForm.render({ params: { mode: 'nova' } }).title === 'Nova ocorrência');
Auth.login('coordenador@escola.ao', 'coord123');
check('coordenador altera estado das medidas', Views.medidas.render().html.includes('data-estado-select'));

// Proteção contra XSS
Store.add('alunos', { nome: '<img src=x onerror=alert(1)>', numero: '99', turmaId: 't1', dataNascimento: '2010-01-01', encarregado: { nome: 'X', parentesco: 'Pai', telefone: '923000000', email: '' } });
const escHtml = Views.alunos.render().html;
check('conteúdo HTML é escapado na lista de alunos', !escHtml.includes('<img src=x') && escHtml.includes('&lt;img src=x'));

// Reposição dos dados de demonstração
Store.reset();
check('repor dados restaura 14 alunos', Store.list('alunos').length === 14);

console.log(failures === 0 ? '\nTODOS OS TESTES PASSARAM' : '\n' + failures + ' TESTE(S) FALHARAM');
process.exit(failures === 0 ? 0 : 1);
