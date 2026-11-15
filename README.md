# DevTech Academy – Gestão de Alunos

Sistema de cadastro de alunos feito com HTML, CSS, JavaScript puro e Bootstrap 5.

## Arquivos

- `index.html` – estrutura da página
- `style.css` – estilos próprios
- `script.js` – classe `Aluno`, CRUD e relatórios

## Como rodar com Docker

```bash
docker compose up -d --build
```

Abra http://localhost:8081

Para parar: `docker compose down`

## Versionamento

```bash
git init
git add .
git commit -m "Sistema de gestão de alunos"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/gestao-alunos.git
git push -u origin main
```
