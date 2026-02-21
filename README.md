🚀 Como rodar a API
1️⃣ Clonar o repositório
git clone https://github.com/FernandoHazan/Back-nittio-challenge

Entre na pasta do projeto:

cd Back-nittio-challenge
2️⃣ Instalar as dependências
npm install
3️⃣ Criar o arquivo .env

Na raiz do projeto, crie um arquivo chamado:

.env

Adicione as seguintes variáveis:

MONGO_URI=sua_uri_do_mongo_aqui
PORT=5000
4️⃣ Popular o banco de dados

Antes de iniciar a API, rode o seed para criar os dados iniciais:

npm run seed
5️⃣ Iniciar a API
npm run dev
🌐 Porta da API

A API estará rodando em:

http://localhost:5000

✅ Pronto! A API estará configurada, com o banco populado e rodando localmente.
