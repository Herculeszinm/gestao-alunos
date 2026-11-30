
# DevTech Academy – Gestão de Alunos

Sistema de gerenciamento de alunos desenvolvido para a atividade acadêmica EC01.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- Bootstrap 5
- Docker
- Nginx
- Git e GitHub

## Funcionalidades

- Cadastro de alunos.
- Listagem de alunos em tabela.
- Edição e exclusão de registros.
- Validação dos campos do formulário.
- Armazenamento dos dados em memória.
- Verificação da situação de aprovação do aluno.

## Relatórios

- Listagem de alunos aprovados.
- Média das notas finais.
- Média das idades.
- Nomes dos alunos em ordem alfabética.
- Quantidade de alunos por curso.

## Estrutura dos arquivos

- `index.html` – Estrutura da interface.
- `style.css` – Estilização da página.
- `Aluno.js` – Classe Aluno, atributos, construtor e métodos.
- `script.js` – CRUD, eventos, validações e relatórios.
- `Dockerfile` – Configuração da imagem Docker.
- `docker-compose.yml` – Configuração do container.

## Como executar com Docker

É necessário possuir o Docker instalado e em execução.

No terminal, dentro da pasta do projeto, execute:

```bash
docker compose up -d --build
```

Acesse: http://localhost:8081

Para encerrar a aplicação:

```bash
docker compose down
```

## Conceitos aplicados

- Programação orientada a objetos.
- Manipulação do DOM.
- Eventos e funções anônimas.
- Arrow functions.
- Métodos filter, map, reduce, sort e forEach.

## Repositório

https://github.com/Herculeszinm/gestao-alunos

## Observação

Os dados são armazenados em memória e não permanecem salvos após o recarregamento da página.

## Autor

Hércules Rezende Assunção

Ciência da Computação
