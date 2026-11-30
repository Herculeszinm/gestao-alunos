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