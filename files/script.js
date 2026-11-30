/* ==========================================================
   DevTech Academy – Gestão de Alunos – JavaScript puro
   ========================================================== */

/* ---------- Exercício 2: classe Aluno ---------- */
class Aluno {
  constructor(id, nome, idade, curso, notaFinal) {
    this.id = id;
    this.nome = String(nome).trim();
    this.idade = Number(idade);
    this.curso = curso;
    this.notaFinal = Number(notaFinal);
  }

  // Aprovado quando a nota final é maior ou igual a 7
  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    const situacao = this.isAprovado() ? 'Aprovado' : 'Reprovado';
    return `${this.nome} - ${this.idade} anos - ${this.curso} - Nota ${this.notaFinal.toFixed(1)} (${situacao})`;
  }
}

/* ---------- Estado (armazenado em memória) ---------- */
const alunos = [];
let proximoId = 1;
let idEmEdicao = null;

/* ---------- Referências do DOM ---------- */
const form = document.getElementById('formAluno');
const inputNome = document.getElementById('nome');
const inputIdade = document.getElementById('idade');
const selectCurso = document.getElementById('curso');
const inputNota = document.getElementById('notaFinal');
const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');
const tituloFormulario = document.getElementById('tituloFormulario');
const tabela = document.getElementById('tabelaAlunos');
const caixaMensagem = document.getElementById('mensagem');
const tituloRelatorio = document.getElementById('tituloRelatorio');
const resultadoRelatorio = document.getElementById('resultadoRelatorio');

/* ---------- Exercício 3: arrow functions para manipular os dados ---------- */
const buscarPorId = (id) => alunos.find(a => a.id === id);

const removerPorId = (id) => {
  const indice = alunos.findIndex(a => a.id === id);
  if (indice !== -1) alunos.splice(indice, 1);
};

const atualizarAluno = (id, nome, idade, curso, notaFinal) => {
  const indice = alunos.findIndex(a => a.id === id);
  alunos[indice] = new Aluno(id, nome, idade, curso, notaFinal);
};

const formatarNumero = (valor) =>
  valor.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 2 });

/* ---------- Mensagens (console.log + aviso do Bootstrap) ---------- */
/* ---------- Validação do nome: só letras, espaços, apóstrofo e hífen ---------- */
const nomeValido = (texto) => /^\p{L}[\p{L}\s'-]*$/u.test(texto.trim());

const validarNome = () => {
  // Marca o campo como inválido para o Bootstrap mostrar a mensagem em vermelho
  inputNome.setCustomValidity(nomeValido(inputNome.value) ? '' : 'Nome inválido');
};
inputNome.addEventListener('input', validarNome);

let temporizadorMensagem;
const mostrarMensagem = (texto, tipo = 'success') => {
  console.log(texto);
  caixaMensagem.textContent = texto;
  caixaMensagem.className = `alert alert-${tipo}`;
  clearTimeout(temporizadorMensagem);
  temporizadorMensagem = setTimeout(() => caixaMensagem.classList.add('d-none'), 3000);
};

/* ---------- Renderização da tabela (Exercício 1) ---------- */
const criarCelula = (texto) => {
  const td = document.createElement('td');
  td.textContent = texto; // textContent evita injeção de HTML
  return td;
};

const renderizarTabela = () => {
  tabela.innerHTML = '';

  if (alunos.length === 0) {
    const tr = document.createElement('tr');
    const td = criarCelula('Nenhum aluno cadastrado.');
    td.colSpan = 6;
    td.className = 'text-center text-muted py-4';
    tr.appendChild(td);
    tabela.appendChild(tr);
    return;
  }

  alunos.forEach(aluno => {
    const tr = document.createElement('tr');
    if (aluno.id === idEmEdicao) tr.classList.add('em-edicao');

    tr.appendChild(criarCelula(aluno.nome));
    tr.appendChild(criarCelula(aluno.idade));
    tr.appendChild(criarCelula(aluno.curso));
    tr.appendChild(criarCelula(formatarNumero(aluno.notaFinal)));

    // Situação com badge do Bootstrap
    const tdSituacao = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = aluno.isAprovado() ? 'badge text-bg-success' : 'badge text-bg-danger';
    badge.textContent = aluno.isAprovado() ? 'Aprovado' : 'Reprovado';
    tdSituacao.appendChild(badge);
    tr.appendChild(tdSituacao);

    // Botões de ação (Exercício 3: addEventListener + função anônima)
    const tdAcoes = document.createElement('td');
    tdAcoes.className = 'acoes';

    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'btn btn-sm btn-warning me-1';
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', function () {
      carregarParaEdicao(aluno.id);
    });

    const btnExcluir = document.createElement('button');
    btnExcluir.type = 'button';
    btnExcluir.className = 'btn btn-sm btn-danger';
    btnExcluir.textContent = 'Excluir';
    btnExcluir.addEventListener('click', function () {
      excluirAluno(aluno.id);
    });

    tdAcoes.appendChild(btnEditar);
    tdAcoes.appendChild(btnExcluir);
    tr.appendChild(tdAcoes);
    tabela.appendChild(tr);
  });
};

/* ---------- Formulário ---------- */
const limparFormulario = () => {
  form.reset();
  form.classList.remove('was-validated');
  idEmEdicao = null;
  tituloFormulario.textContent = 'Novo aluno';
  btnCadastrar.textContent = 'Cadastrar';
  btnCancelar.classList.add('d-none');
};

const carregarParaEdicao = (id) => {
  const aluno = buscarPorId(id);
  if (!aluno) return;
  idEmEdicao = id;
  inputNome.value = aluno.nome;
  inputIdade.value = aluno.idade;
  selectCurso.value = aluno.curso;
  inputNota.value = aluno.notaFinal;
  tituloFormulario.textContent = 'Editando aluno';
  btnCadastrar.textContent = 'Salvar alterações';
  btnCancelar.classList.remove('d-none');
  form.classList.remove('was-validated');
  renderizarTabela();
  inputNome.focus();
};

const excluirAluno = (id) => {
  const aluno = buscarPorId(id);
  if (!aluno || !confirm(`Excluir ${aluno.nome}?`)) return;
  removerPorId(id);
  if (id === idEmEdicao) limparFormulario();
  renderizarTabela();
  atualizarRelatorio();
  mostrarMensagem('Aluno excluído.', 'warning');
};

/* ---------- Eventos: cadastrar / salvar edição / cancelar ---------- */
btnCadastrar.addEventListener('click', function () {
  validarNome();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }

  if (idEmEdicao === null) {
    alunos.push(new Aluno(
      proximoId++,
      inputNome.value,
      inputIdade.value,
      selectCurso.value,
      inputNota.value
    ));
    mostrarMensagem('Aluno cadastrado com sucesso.');
  } else {
    atualizarAluno(
      idEmEdicao,
      inputNome.value,
      inputIdade.value,
      selectCurso.value,
      inputNota.value
    );
    mostrarMensagem('Aluno atualizado com sucesso.');
  }

  limparFormulario();
  renderizarTabela();
  atualizarRelatorio();
});

btnCancelar.addEventListener('click', function () {
  limparFormulario();
  renderizarTabela();
});

/* ---------- Exercício 4: relatórios (filter, map, reduce, sort, forEach) ---------- */
let relatorioAtual = null; // guarda qual relatório está na tela

const mostrarRelatorio = (titulo, linhas) => {
  tituloRelatorio.textContent = titulo;
  resultadoRelatorio.innerHTML = '';

  if (linhas.length === 0) linhas = ['Nenhum resultado para este relatório.'];

  linhas.forEach(texto => {
    const li = document.createElement('li');
    li.className = 'list-group-item';
    li.textContent = texto;
    resultadoRelatorio.appendChild(li);
  });
};

// Cada relatório é calculado na hora, a partir do array atual de alunos
const relatorios = {
  // filter + map
  aprovados: () => ({
    titulo: 'Alunos aprovados (nota final ≥ 7)',
    linhas: alunos.filter(a => a.isAprovado()).map(a => a.toString())
  }),

  // reduce
  mediaNotas: () => ({
    titulo: 'Média das notas finais',
    linhas: alunos.length === 0
      ? []
      : [formatarNumero(alunos.reduce((soma, a) => soma + a.notaFinal, 0) / alunos.length)]
  }),

  // reduce
  mediaIdades: () => ({
    titulo: 'Média das idades',
    linhas: alunos.length === 0
      ? []
      : [`${formatarNumero(alunos.reduce((soma, a) => soma + a.idade, 0) / alunos.length)} anos`]
  }),

  // map + sort
  alfabetica: () => ({
    titulo: 'Nomes em ordem alfabética',
    linhas: alunos.map(a => a.nome).sort((a, b) => a.localeCompare(b, 'pt-BR'))
  }),

  // reduce + forEach
  porCurso: () => {
    const contagem = alunos.reduce((acc, a) => {
      acc[a.curso] = (acc[a.curso] || 0) + 1;
      return acc;
    }, {});
    const linhas = [];
    Object.keys(contagem).forEach(curso => {
      linhas.push(`${curso}: ${contagem[curso]} aluno(s)`);
    });
    return { titulo: 'Quantidade de alunos por curso', linhas };
  }
};

// Recalcula o relatório que está aberto (chamada após cadastrar, editar ou excluir)
const atualizarRelatorio = () => {
  if (relatorioAtual === null) return;
  const { titulo, linhas } = relatorios[relatorioAtual]();
  mostrarRelatorio(titulo, linhas);
};

const botoesRelatorio = {
  btnAprovados: 'aprovados',
  btnMediaNotas: 'mediaNotas',
  btnMediaIdades: 'mediaIdades',
  btnAlfabetica: 'alfabetica',
  btnPorCurso: 'porCurso'
};

Object.keys(botoesRelatorio).forEach(idBotao => {
  document.getElementById(idBotao).addEventListener('click', function () {
    relatorioAtual = botoesRelatorio[idBotao];
    atualizarRelatorio();
  });
});

/* ---------- Início ---------- */
renderizarTabela();
