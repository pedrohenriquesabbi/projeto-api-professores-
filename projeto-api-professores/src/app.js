// Importa o módulo principal express
const express = require('express');
// Importa as rotas de professores criadas no roteador
const professorRoutes = require('./routes/professorRoutes');

// Cria a instância da aplicação no express
const app = express();

// Configura o middleware para a API conseguir interpretar requisições no formato JSON
app.use(express.json());

// Implementa as rotas de professores importadas na configuração da aplicação
app.use(professorRoutes);

// Exporta a aplicação devidamente preparada
module.exports = app;