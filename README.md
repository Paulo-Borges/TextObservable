# 👥 Gerenciamento de Membros — Angular CRUD

Uma aplicação SPA (Single Page Application) responsiva e intuitiva para o gerenciamento de membros, construída com Angular 19 . Projeto desenvolvido para fins de estudo, utilizando *standalone components*, `HttpClient`, `Observable` com `async pipe` e estilização com **Tailwind CSS**.

## 📋 Funcionalidades

- ✅ Listar membros cadastrados
- ✅ Cadastrar novo membro (nome e email)
- ✅ Editar membro existente
- ✅ Remover membro
- ✅ Formulário reativo com `ngModel`

## 🚀 Tecnologias utilizadas


- [Angular](https://angular.dev/) (Standalone Components)
- [RxJS](https://rxjs.dev/) (`Observable`, `AsyncPipe`)
- [Angular HttpClient](https://angular.dev/guide/http)
- [Tailwind CSS](https://tailwindcss.com/)
- JSON Server (Fake API): Simulação de um backend REST completo para persistência dos dados.
- TypeScript

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── models/
│   │   └── membro.model.ts      # Tipos Membro e MembroCadastrar
│   ├── services/
│   │   └── membro.service.ts    # Serviço de comunicação com a API
│   ├── app.ts                   # Componente principal (lógica)
│   ├── app.html                 # Template principal
│   ├── app.css                  # Estilos do componente
│   ├── app.config.ts            # Configuração da aplicação (providers)
│   └── app.routes.ts            # Rotas da aplicação
└── environments/
    └── environment.ts           # URL base da API
```

## 🔌 API

A aplicação consome uma API REST fake/local definida em `environment.ts`:

```ts
export const environment = {
  api: 'http://localhost:3000',
};
```

### Endpoints utilizados

| Método | Rota             | Descrição                  |
|--------|-------------------|------------------------------|
| GET    | `/membro`         | Lista todos os membros       |
| POST   | `/membro`         | Cadastra um novo membro      |
| PUT    | `/membro/:id`     | Atualiza um membro existente |
| DELETE | `/membro/:id`     | Remove um membro             |

### Modelo de dados

```ts
export type Membro = {
  id: string,
  nome: string,
  email: string
}

export type MembroCadastrar = Omit<Membro, "id">;
```

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior recomendado)
- [Angular CLI](https://angular.dev/tools/cli) instalado globalmente
- Um servidor de API rodando em `http://localhost:3000` (por exemplo, [json-server](https://github.com/typicode/json-server))

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/Paulo-Borges/TextObservable.git

# Acesse a pasta do projeto
cd textObservable

# Instale as dependências
npm install
```

## ▶️ Rodando o projeto

### 1. Suba a API fake (json-server)

Crie um arquivo `db.json` na raiz com o conteúdo da coleção de membros e rode:

```bash
npx json-server --watch db.json --port 3000
```

### 2. Rode a aplicação Angular

```bash
ng serve
```

Acesse em [http://localhost:4200](http://localhost:4200).

## 🗃️ Exemplo de `db.json`

```json
{
  "membro": [
    { "id": "1", "nome": "Borges", "email": "borges@email.com" },
    { "id": "2", "nome": "Julia", "email": "julia@gmail.com" },
    { "id": "3", "nome": "Paulo", "email": "paulo@email.com" }
  ]
}
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma *issue* ou enviar um *pull request*.

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas alterações (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
