// Importa o arquivo de conexão com o banco de dados
const conexao = require('../database/conexao');

// Cria o objeto que representará o modelo do Professor
const professorModel = {
    // Função assíncrona responsável por cadastrar um professor no banco
    cadastrar: async (professor) => {
        // Define a query SQL de inserção
        const sql = 'INSERT INTO professores (nome, disciplina, email, salario) VALUES (?, ?, ?, ?)';
        // Executa a query de forma assíncrona substituindo os interrogações pelos valores
        const [resultado] = await conexao.execute(sql, [professor.nome, professor.disciplina, professor.email, professor.salario]);
        // Retorna o resultado da operação de inserção
        return resultado;
    },

    // Função assíncrona responsável por buscar todos os professores cadastrados
    listarTodos: async () => {
        // Define a query SQL de seleção geral
        const sql = 'SELECT * FROM professores';
        // Executa a query de forma assíncrona e extrai as linhas (rows)
        const [rows] = await conexao.execute(sql);
        // Retorna as linhas encontradas no banco
        return rows;
    },

    // Função assíncrona responsável por buscar apenas um professor pelo seu ID
    buscarPorId: async (id) => {
        // Define a query SQL de seleção com filtro de ID
        const sql = 'SELECT * FROM professores WHERE id = ?';
        // Executa a query de forma assíncrona passando o ID como parâmetro
        const [rows] = await conexao.execute(sql, [id]);
        // Retorna apenas a primeira linha do resultado (o professor específico)
        return rows[0];
    },

    // Função assíncrona responsável por atualizar os dados de um professor
    atualizar: async (id, professor) => {
        // Define a query SQL de atualização (UPDATE)
        const sql = 'UPDATE professores SET nome = ?, disciplina = ?, email = ?, salario = ? WHERE id = ?';
        // Executa a query assíncrona passando os novos dados e, no final, o ID alvo
        const [resultado] = await conexao.execute(sql, [professor.nome, professor.disciplina, professor.email, professor.salario, id]);
        // Retorna o resultado da operação de atualização
        return resultado;
    },

    // Função assíncrona responsável por remover um professor do banco
    deletar: async (id) => {
        // Define a query SQL de exclusão
        const sql = 'DELETE FROM professores WHERE id = ?';
        // Executa a query de forma assíncrona passando o ID do professor a ser deletado
        const [resultado] = await conexao.execute(sql, [id]);
        // Retorna o resultado da operação de exclusão
        return resultado;
    }
};

// Exporta o modelo para que possa ser acessado pela camada de controllers
module.exports = professorModel;