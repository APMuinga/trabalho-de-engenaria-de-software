# Caderneta Digital do Coordenador de Turno

## Descrição
Aplicação destinada à gestão de ocorrências escolares,
alunos, turmas e medidas aplicadas pelo coordenador de turno.

## Objetivo
Digitalizar e facilitar o registo e acompanhamento
das ocorrências escolares.

## Funcionalidades principais
- Autenticação de utilizadores.
- Gestão de turmas.
- Gestão de alunos.
- Registo de ocorrências.
- Registo de medidas aplicadas.
- Consulta do histórico dos alunos.

## Como executar (frontend)

O frontend é uma aplicação web estática (HTML, CSS e JavaScript), sem passos de instalação nem de compilação.

1. Abra `src/frontend/index.html` diretamente no navegador (duplo clique), **ou**
2. Sirva a pasta localmente (recomendado):
   ```bash
   cd src/frontend
   python -m http.server 8000
   ```
   e abra `http://localhost:8000` no navegador.

Os dados são fictícios (Lei n.º 22/11) e ficam guardados no `localStorage` do navegador. Para repor os dados de demonstração, use o botão **Repor dados de demonstração** no ecrã de início de sessão.

### Contas de demonstração
| Perfil | E-mail | Palavra-passe | Permissões |
| --- | --- | --- | --- |
| Coordenador de Turno | `coordenador@escola.ao` | `coord123` | Turmas, alunos, ocorrências (criar/editar/eliminar) e medidas |
| Professor | `professor@escola.ao` | `prof123` | Ocorrências (criar/editar); restantes módulos só de consulta |
| Direção | `direcao@escola.ao` | `direcao123` | Apenas consulta |

### Estrutura do frontend
```
src/frontend/
├── index.html          Página base (carrega CSS e scripts)
├── css/styles.css      Estilos (layout responsivo, componentes, acessibilidade)
└── js/
    ├── seed.js         Dados fictícios iniciais
    ├── store.js        Persistência local (localStorage)
    ├── auth.js         Sessão e permissões por perfil
    ├── ui.js           Componentes de interface (modais, toasts, validação)
    ├── app.js          Encaminhamento (hash) e estrutura da aplicação
    └── views/          Ecrãs: login, painel, turmas, alunos, ocorrências,
                        medidas e histórico