window.CadernetaSeed = {
  meta: {
    cursos: [
      'Informática de Gestão',
      'Electrónica e Telecomunicações',
      'Mecânica Industrial',
      'Electricidade',
      'Construção Civil',
      'Contabilidade e Gestão'
    ],
    classes: ['10ª', '11ª', '12ª', '13ª'],
    turnos: ['Manhã', 'Tarde'],
    tiposOcorrencia: [
      'Indisciplina',
      'Atraso',
      'Falta de material',
      'Agressão verbal',
      'Agressão física',
      'Dano em equipamento',
      'Uso de telemóvel',
      'Outro'
    ],
    gravidades: ['Leve', 'Moderada', 'Grave'],
    estadosOcorrencia: ['Aberta', 'Em acompanhamento', 'Resolvida'],
    locais: [
      'Sala de aula',
      'Pátio',
      'Recreio',
      'Corredor',
      'Cantina',
      'Biblioteca',
      'Laboratório',
      'Oficina',
      'Portaria',
      'Outro'
    ],
    tiposMedida: [
      'Advertência verbal',
      'Advertência escrita',
      'Trabalho educativo',
      'Contacto com encarregado',
      'Suspensão',
      'Serviço comunitário',
      'Outro'
    ],
    estadosMedida: ['Pendente', 'Em cumprimento', 'Cumprida', 'Incumprida'],
    parentescos: ['Pai', 'Mãe', 'Tutor legal', 'Avô/Avó', 'Irmão/Irmã', 'Outro familiar']
  },

  users: [
    {
      id: 'u1',
      nome: 'Helena Cardoso',
      email: 'coordenador@escola.ao',
      password: 'coord123',
      perfil: 'coordenador',
      ativo: true
    },
    {
      id: 'u2',
      nome: 'Alberto Mendes',
      email: 'direcao@escola.ao',
      password: 'direcao123',
      perfil: 'direcao',
      ativo: true
    },
    {
      id: 'u3',
      nome: 'Rosa Fernandes',
      email: 'professor@escola.ao',
      password: 'prof123',
      perfil: 'professor',
      ativo: true
    }
  ],

  turmas: [
    {
      id: 't1',
      nome: '10ª Informática A',
      curso: 'Informática de Gestão',
      classe: '10ª',
      turno: 'Manhã',
      sala: 'Sala 12',
      anoLetivo: '2026/2027'
    },
    {
      id: 't2',
      nome: '11ª Electrónica B',
      curso: 'Electrónica e Telecomunicações',
      classe: '11ª',
      turno: 'Tarde',
      sala: 'Laboratório 3',
      anoLetivo: '2026/2027'
    },
    {
      id: 't3',
      nome: '12ª Mecânica A',
      curso: 'Mecânica Industrial',
      classe: '12ª',
      turno: 'Manhã',
      sala: 'Oficina 2',
      anoLetivo: '2026/2027'
    },
    {
      id: 't4',
      nome: '10ª Contabilidade B',
      curso: 'Contabilidade e Gestão',
      classe: '10ª',
      turno: 'Tarde',
      sala: 'Sala 7',
      anoLetivo: '2026/2027'
    }
  ],

  alunos: [
    {
      id: 'a1',
      nome: 'Ana Miguel Sebastião',
      numero: '01',
      turmaId: 't1',
      dataNascimento: '2010-03-12',
      encarregado: {
        nome: 'Miguel Sebastião',
        parentesco: 'Pai',
        telefone: '923 000 101',
        email: 'miguel.sebastiao@exemplo.ao'
      }
    },
    {
      id: 'a2',
      nome: 'Bruno Kiala Domingos',
      numero: '02',
      turmaId: 't1',
      dataNascimento: '2010-07-25',
      encarregado: {
        nome: 'Domingos Kiala',
        parentesco: 'Pai',
        telefone: '923 000 102',
        email: 'domingos.kiala@exemplo.ao'
      }
    },
    {
      id: 'a3',
      nome: 'Carla Nzinga Ferreira',
      numero: '03',
      turmaId: 't1',
      dataNascimento: '2010-01-30',
      encarregado: {
        nome: 'Esperança Nzinga',
        parentesco: 'Mãe',
        telefone: '923 000 103',
        email: 'esperanca.nzinga@exemplo.ao'
      }
    },
    {
      id: 'a4',
      nome: 'Daniel Ossoma Paulo',
      numero: '04',
      turmaId: 't1',
      dataNascimento: '2009-11-08',
      encarregado: {
        nome: 'Paulo Ossoma',
        parentesco: 'Pai',
        telefone: '923 000 104',
        email: 'paulo.ossoma@exemplo.ao'
      }
    },
    {
      id: 'a5',
      nome: 'Eva Lutucuta Manuel',
      numero: '05',
      turmaId: 't2',
      dataNascimento: '2009-05-19',
      encarregado: {
        nome: 'Manuel Lutucuta',
        parentesco: 'Pai',
        telefone: '923 000 105',
        email: 'manuel.lutucuta@exemplo.ao'
      }
    },
    {
      id: 'a6',
      nome: 'Fábio Chivukuvuku Neto',
      numero: '06',
      turmaId: 't2',
      dataNascimento: '2009-09-02',
      encarregado: {
        nome: 'Aida Chivukuvuku',
        parentesco: 'Mãe',
        telefone: '923 000 106',
        email: 'aida.chivukuvuku@exemplo.ao'
      }
    },
    {
      id: 'a7',
      nome: 'Gabriela Muzemba Silva',
      numero: '07',
      turmaId: 't2',
      dataNascimento: '2009-12-14',
      encarregado: {
        nome: 'Silva Muzemba',
        parentesco: 'Pai',
        telefone: '923 000 107',
        email: 'silva.muzemba@exemplo.ao'
      }
    },
    {
      id: 'a8',
      nome: 'Hélder Nzuzi Baptista',
      numero: '08',
      turmaId: 't3',
      dataNascimento: '2008-04-21',
      encarregado: {
        nome: 'Baptista Nzuzi',
        parentesco: 'Pai',
        telefone: '923 000 108',
        email: 'baptista.nzuzi@exemplo.ao'
      }
    },
    {
      id: 'a9',
      nome: 'Inês Quissanga Tomás',
      numero: '09',
      turmaId: 't3',
      dataNascimento: '2008-08-17',
      encarregado: {
        nome: 'Tomás Quissanga',
        parentesco: 'Pai',
        telefone: '923 000 109',
        email: 'tomas.quissanga@exemplo.ao'
      }
    },
    {
      id: 'a10',
      nome: 'Joaquim Mavungo Reis',
      numero: '10',
      turmaId: 't3',
      dataNascimento: '2008-02-05',
      encarregado: {
        nome: 'Reis Mavungo',
        parentesco: 'Pai',
        telefone: '923 000 110',
        email: 'reis.mavungo@exemplo.ao'
      }
    },
    {
      id: 'a11',
      nome: 'Lúcia Kambamba Dias',
      numero: '11',
      turmaId: 't4',
      dataNascimento: '2010-06-11',
      encarregado: {
        nome: 'Dias Kambamba',
        parentesco: 'Pai',
        telefone: '923 000 111',
        email: 'dias.kambamba@exemplo.ao'
      }
    },
    {
      id: 'a12',
      nome: 'Marco Tchivela Santos',
      numero: '12',
      turmaId: 't4',
      dataNascimento: '2010-10-03',
      encarregado: {
        nome: 'Santos Tchivela',
        parentesco: 'Pai',
        telefone: '923 000 112',
        email: 'santos.tchivela@exemplo.ao'
      }
    },
    {
      id: 'a13',
      nome: 'Nadia Kapangala Lopes',
      numero: '13',
      turmaId: 't4',
      dataNascimento: '2010-04-27',
      encarregado: {
        nome: 'Lopes Kapangala',
        parentesco: 'Pai',
        telefone: '923 000 113',
        email: 'lopes.kapangala@exemplo.ao'
      }
    },
    {
      id: 'a14',
      nome: 'Osvaldo Nambalo Costa',
      numero: '14',
      turmaId: 't1',
      dataNascimento: '2010-08-09',
      encarregado: {
        nome: 'Costa Nambalo',
        parentesco: 'Pai',
        telefone: '923 000 114',
        email: 'costa.nambalo@exemplo.ao'
      }
    }
  ],

  ocorrencias: [
    {
      id: 'o1',
      assunto: 'Discussão entre alunos no intervalo',
      tipo: 'Indisciplina',
      gravidade: 'Moderada',
      estado: 'Em acompanhamento',
      data: '2026-12-15',
      hora: '10:35',
      local: 'Pátio',
      descricao:
        'Durante o intervalo da manhã, três alunos de turmas diferentes envolveram-se numa discussão acesa junto ao pátio principal. A discussão teve início por causa de um lugar na fila da cantina e esteve perto de escalar para agressão física, tendo sido travada pela intervenção de um professor e de uma funcionária.',
      alunos: ['a1', 'a5', 'a8'],
      testemunhas: 'Professor Rui Sanches (docente de passagem no local); D. Teresa João (funcionária da cantina)',
      intervenientes:
        'Os três alunos envolvidos na discussão; o professor Rui Sanches e a funcionária Teresa João intervieram para separar o grupo.',
      registadoPor: 'u1',
      criadoEm: '2026-12-15T10:50:00'
    },
    {
      id: 'o2',
      assunto: 'Atraso reiterado à primeira aula',
      tipo: 'Atraso',
      gravidade: 'Leve',
      estado: 'Resolvida',
      data: '2026-12-09',
      hora: '08:20',
      local: 'Sala de aula',
      descricao:
        'O aluno chegou à sala 20 minutos depois do início da primeira aula pela terceira vez na mesma semana. Justificou o atraso com dificuldades no transporte.',
      alunos: ['a4'],
      testemunhas: 'Professora Rosa Fernandes (docente da turma)',
      intervenientes: '',
      registadoPor: 'u3',
      criadoEm: '2026-12-09T08:35:00'
    },
    {
      id: 'o3',
      assunto: 'Dano num computador do laboratório',
      tipo: 'Dano em equipamento',
      gravidade: 'Grave',
      estado: 'Em acompanhamento',
      data: '2026-12-16',
      hora: '14:10',
      local: 'Laboratório',
      descricao:
        'Dois alunos estavam a manusear um dos computadores do laboratório fora do período de aula prática quando o ecrã foi atingido por um cabo de rede. O equipamento ficou com o ecrã rachado e deixou de ligar.',
      alunos: ['a6', 'a7'],
      testemunhas: 'Sr. Paulo Neto (técnico do laboratório)',
      intervenientes: 'Os dois alunos presentes no laboratório no momento do incidente.',
      registadoPor: 'u3',
      criadoEm: '2026-12-16T14:30:00'
    },
    {
      id: 'o4',
      assunto: 'Uso de telemóvel durante o teste',
      tipo: 'Uso de telemóvel',
      gravidade: 'Leve',
      estado: 'Aberta',
      data: '2026-12-18',
      hora: '11:05',
      local: 'Sala de aula',
      descricao:
        'Durante o teste de Matemática, o aluno foi visto a consultar o telemóvel debaixo da carteira. O telemóvel foi recolhido e entregue à coordenação de turno.',
      alunos: ['a12'],
      testemunhas: 'Professora Rosa Fernandes (docente vigilante)',
      intervenientes: '',
      registadoPor: 'u1',
      criadoEm: '2026-12-18T11:20:00'
    },
    {
      id: 'o5',
      assunto: 'Falta de material escolar',
      tipo: 'Falta de material',
      gravidade: 'Leve',
      estado: 'Resolvida',
      data: '2026-12-05',
      hora: '09:15',
      local: 'Sala de aula',
      descricao:
        'A aluna apresentou-se à aula de Contabilidade sem o manual e sem calculadora, apesar de avisada na aula anterior. Comprometeu-se a trazer o material na aula seguinte.',
      alunos: ['a11'],
      testemunhas: '',
      intervenientes: '',
      registadoPor: 'u1',
      criadoEm: '2026-12-05T09:30:00'
    },
    {
      id: 'o6',
      assunto: 'Agressão física no recreio',
      tipo: 'Agressão física',
      gravidade: 'Grave',
      estado: 'Aberta',
      data: '2026-12-19',
      hora: '15:40',
      local: 'Recreio',
      descricao:
        'No período de recreio da tarde, dois alunos da mesma turma envolveram-se numa luta com empurrões e socos. Um deles ficou com um lábio inchado e foi encaminhado para a sala de primeiros socorros.',
      alunos: ['a8', 'a10'],
      testemunhas: 'Vários alunos do 12º ano presentes no recreio; Sr. Alberto Costa (auxiliar)',
      intervenientes: 'Os dois alunos envolvidos na luta.',
      registadoPor: 'u1',
      criadoEm: '2026-12-19T15:55:00'
    }
  ],

  medidas: [
    {
      id: 'm1',
      ocorrenciaId: 'o1',
      alunoIds: ['a1', 'a5', 'a8'],
      tipo: 'Advertência escrita',
      descricao:
        'Aplicação de advertência escrita aos três alunos e entrega de pedido de desculpas escrito à funcionária da cantina.',
      data: '2026-12-15',
      prazo: '2026-12-18',
      estado: 'Em cumprimento',
      responsavel: 'Coordenação de Turno',
      registadoPor: 'u1',
      cumpridaEm: ''
    },
    {
      id: 'm2',
      ocorrenciaId: 'o1',
      alunoIds: ['a1'],
      tipo: 'Contacto com encarregado',
      descricao:
        'Contacto telefónico com o encarregado de educação da aluna Ana Miguel Sebastião para dar conhecimento da ocorrência.',
      data: '2026-12-15',
      prazo: '2026-12-17',
      estado: 'Cumprida',
      responsavel: 'Helena Cardoso',
      registadoPor: 'u1',
      cumpridaEm: '2026-12-16'
    },
    {
      id: 'm3',
      ocorrenciaId: 'o3',
      alunoIds: ['a6', 'a7'],
      tipo: 'Trabalho educativo',
      descricao:
        'Reparação do ecrã do computador danificado, sob supervisão do técnico do laboratório, e relatório escrito sobre a utilização responsável dos equipamentos.',
      data: '2026-12-16',
      prazo: '2026-12-22',
      estado: 'Pendente',
      responsavel: 'Coordenação de Turno',
      registadoPor: 'u1',
      cumpridaEm: ''
    },
    {
      id: 'm4',
      ocorrenciaId: 'o5',
      alunoIds: ['a11'],
      tipo: 'Advertência verbal',
      descricao:
        'Advertência verbal e compromisso escrito de trazer o material escolar em todas as aulas.',
      data: '2026-12-05',
      prazo: '2026-12-05',
      estado: 'Cumprida',
      responsavel: 'Helena Cardoso',
      registadoPor: 'u1',
      cumpridaEm: '2026-12-05'
    },
    {
      id: 'm5',
      ocorrenciaId: 'o2',
      alunoIds: ['a4'],
      tipo: 'Advertência verbal',
      descricao:
        'Advertência verbal e aconselhamento para ajustar a hora de saída de casa.',
      data: '2026-12-09',
      prazo: '2026-12-09',
      estado: 'Cumprida',
      responsavel: 'Rosa Fernandes',
      registadoPor: 'u3',
      cumpridaEm: '2026-12-09'
    },
    {
      id: 'm6',
      ocorrenciaId: 'o6',
      alunoIds: ['a8', 'a10'],
      tipo: 'Suspensão',
      descricao:
        'Suspensão das atividades letivas por um dia e comparecimento obrigatório dos encarregados de educação na escola.',
      data: '2026-12-19',
      prazo: '2026-12-21',
      estado: 'Em cumprimento',
      responsavel: 'Coordenação de Turno',
      registadoPor: 'u1',
      cumpridaEm: ''
    }
  ]
};
