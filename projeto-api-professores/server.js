// Importa a aplicação Express configurada no arquivo app.js
const app = require('./src/app');

// Define a porta onde o servidor irá rodar (porta 3000)
const PORT = 3000;

// Inicia o servidor e o faz escutar na porta definida
app.listen(PORT, () => {
    // Imprime no terminal a mensagem de que o servidor está no ar
    console.log(`Servidor rodando na porta ${PORT}`);
});