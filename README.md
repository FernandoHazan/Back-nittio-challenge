# 🚀 Como Rodar a API

### 1️⃣ Clonar o repositório

```
git clone https://github.com/FernandoHazan/Back-nittio-challenge
```
```
cd Back-nittio-challenge
```

---
### 2️⃣ Instalar as dependências

```
npm install
```

---
### 3️⃣ Criar o arquivo .env

**Na raiz do projeto, crie um arquivo chamado .env com as seguintes variáveis:**
```
MONGO_URI=sua_uri_do_mongo_aqui
PORT=5000
```

---
### 4️⃣ Popular o banco de dados

**Antes de iniciar a API, rode o seed para criar os dados iniciais:**

```
npm run seed
```

---
### 5️⃣ Iniciar a API

```
npm run dev
```

A API estará rodando em: **http://localhost:5000**

**✅ Pronto! A API estará configurada, com o banco populado e rodando localmente.**

# 🛠️ Decisões Técnicas

### **Tecnologias:** 
Node.js, Express, MongoDB e Mongoose

---

### **Estrutura:** 
modelos (User, Event, Interaction) e controllers separados por recurso

---

### **Controllers:**

EventController → rotas de eventos

UserController → rotas de usuários

---

### **Rotas principais:**

**Eventos**

router.post("/:eventId/interaction", createInteraction);
router.get("/", getAllEvents);
router.get("/:eventId/users/:userId", getUsersForEventWithArrowStatus);
router.get("/:eventId/users", getUsersByEvent);

**Usuários**

router.get("/", async (req, res) => {});

---

# 💡 O que faria diferente com mais tempo

Histórico de interações

Novos tipos de interações

Sistema de login

Histórico de eventos

O projeto já está estruturado e atende bem ao frontend.
