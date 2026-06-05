// Importa o módulo mysql2 com suporte nativo a Promises
const mysql = require('mysql2/promise');

// Cria um pool de conexões com o banco de dados escola
const conexao = mysql.createPool({
    // Define o host do banco de dados (localhost)
    host: 'localhost',
    // Define o usuário do banco de dados (ajuste se necessário)
    user: 'root',
    // Define a senha do banco de dados (insira sua senha do MySQL)
    password: 'root',
    // Define o nome do banco de dados alvo
    database: 'escola'
});

// Exporta o pool de conexão para ser utilizado nos models
module.exports = conexao;