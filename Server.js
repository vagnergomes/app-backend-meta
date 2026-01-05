const express = require('express');
const emailAppRoutes = require('./routes/EmailAppRouter');
require('dotenv').config();

const app = express();
const PORT = 5003;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectando as Rotas
// Todos os endpoints definidos no EmailRoutes agora começam com /api/email
app.use('/api/email', emailAppRoutes.getRouter()); 

// Rota de teste
app.get('/', (req, res) => {
    res.send('API de E-mail rodando. Use /api/usuario/email/auth/login para começar.');
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});