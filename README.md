# Realismo AI Web

Interface simples para abrir no Google Chrome: somente dois botões visíveis — escolher imagem e deixar realista.

## O que está pronto
- `public/index.html`: interface responsiva para celular.
- `server.js`: endpoint seguro que chama a OpenAI Images API.
- A chave da API fica no servidor, nunca no navegador.

## Para colocar online
1. Hospede esta pasta em um serviço que execute Node.js (por exemplo, Render, Railway ou outro host Node).
2. Configure a variável de ambiente `OPENAI_API_KEY` no painel do serviço. Não publique nem envie sua chave em chats.
3. O comando de inicialização é `npm start`.
4. Abra a URL HTTPS fornecida pelo serviço no Google Chrome.

## Testar localmente em computador
```bash
npm install
# configure OPENAI_API_KEY no ambiente do sistema ou em um arquivo .env local
npm start
```
Abra `http://localhost:3000`.

## Importante
O ZIP é o código-fonte, não um site já hospedado. Para funcionar em qualquer celular pelo Chrome, é necessário hospedar o servidor e configurar a API. A API pode gerar custos conforme o uso e os preços vigentes.
