# Reserva de Vagas para Eventos

Frontend web para catálogo público de eventos, autenticação de usuários e
criação e consulta de reservas.

## Pré-requisitos

Para executar a aplicação:

- Node.js `22.12` ou uma versão LTS mais recente (desenvolvido com `24.15.0`);
- npm;
- backend do projeto disponível para os fluxos integrados.

## Executar a aplicação

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo local de configuração:

   ```bash
   cp .env.example .env
   ```

3. Confirme em `.env` o endereço do backend:

   ```dotenv
   VITE_API_URL=http://localhost:8080
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

A aplicação fica disponível em `http://localhost:5173`. Durante o
desenvolvimento, o Vite encaminha as requisições iniciadas por `/api` para o
endereço definido em `VITE_API_URL`.

Para gerar e visualizar localmente a versão de produção:

```bash
npm run build
npm start
```

Os arquivos gerados ficam no diretório `dist/`. O servidor de produção abre em
`http://localhost:3000`, encaminha `/api` ao `API_URL` e suporta acesso direto
às rotas do React Router.


## Executar os testes

Os testes de ponta a ponta usam Playwright com Chromium e respostas simuladas
da API. Instale o navegador uma vez em um novo ambiente:

```bash
npx playwright install chromium
```

Para executar os testes:

```bash
npm run test:e2e
```

Para abrir a interface do Playwright:

```bash
npm run test:e2e:ui
```

As verificações estáticas e a geração da aplicação podem ser executadas com:

```bash
npm run lint
npm run build
```

## Aplicação em produção

A aplicação foi publicada na Railway e está disponível em:
[https://event-frontend-production-eda0.up.railway.app/events](https://event-frontend-production-eda0.up.railway.app/events).


## Sobre o desafio

A maior parte das decisões de modelagem e arquitetura da solução — incluindo o
controle concorrente de vagas, a prevenção de reservas duplicadas, o envio
assíncrono de notificações e os trade-offs relacionados a PostgreSQL, Redis e
RabbitMQ — já está detalhada no
[README do backend](https://github.com/BatistaYuri/reserva-de-vagas-para-evento-backend#sobre-o-desafio).

Escolhi React, TypeScript e Vite por já ter experiência com essas tecnologias e
por oferecerem uma base leve, componentizada e tipada, adequada ao prazo e ao
escopo do desafio. O React Router complementa essa base com a navegação entre
páginas públicas e protegidas.

- Mantive estado, formulários, validações e requisições com recursos nativos do
  React e do navegador. Para o escopo do desafio, bibliotecas adicionais
  aumentariam a complexidade sem trazer um benefício proporcional. O contexto
  global ficou restrito à autenticação, enquanto os estados de cada requisição
  permanecem próximos das páginas que os utilizam.
- Organizei o código por funcionalidades para manter autenticação, eventos e
  reservas independentes. Essa separação facilita a evolução do projeto sem
  introduzir uma camada de abstração maior do que o problema exige.
- A estrutura foi baseada em padrões que já utilizei em outros projetos e teve
  como referência o
  [Bulletproof React](https://github.com/alan2207/bulletproof-react/tree/master/apps/react-vite).
  Adaptei apenas as partes adequadas ao tamanho desta aplicação, evitando
  camadas e dependências que não trariam benefícios para o desafio.


## Uso de Inteligência Artificial

Durante o desenvolvimento deste projeto, utilizei o **Codex** como ferramenta de apoio em diferentes níveis ao longo do trabalho.

Implementei manualmente todos os requisitos mínimos previstos para o desafio, além de alguns diferenciais que considerei importantes desde o início. Nessa etapa, a inteligência artificial foi utilizada principalmente para revisão de código, criação de testes e validação das decisões técnicas adotadas.

Essa evolução pode ser observada no histórico inicial do repositório, especialmente nos arquivos de planejamento e instruções em Markdown presentes nas primeiras branches.

Após a conclusão do fluxo principal da aplicação, passei a utilizar a IA de forma mais ativa para acelerar a implementação de funcionalidades adicionais e melhorias que não faziam parte do caminho crítico do desafio. Parte desse trabalho envolveu geração e alteração de código orientadas por prompts específicos.

Todo código gerado com auxílio da IA foi revisado, testado e ajustado antes de ser incorporado ao projeto. As decisões de arquitetura, definição de escopo, priorização das funcionalidades e validação do resultado final permaneceram sob minha responsabilidade.
