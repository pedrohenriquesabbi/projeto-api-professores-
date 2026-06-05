// Importa as funções de acesso ao banco definidas no professorModel
const professorModel = require('../models/professorModel');

// Cria o objeto controlador de rotas do professor
const professorController = {
    // Função assíncrona para lidar com a requisição de cadastro (POST)
    cadastrarProfessor: async (req, res) => {
        // Inicia bloco try para capturar eventuais erros na execução
        try {
            // Extrai os dados enviados no corpo da requisição JSON
            const { nome, disciplina, email, salario } = req.body;
            // Organiza os dados extraídos em um objeto
            const novoProfessor = { nome, disciplina, email, salario };
            // Solicita ao modelo que cadastre o novo professor de forma assíncrona
            await professorModel.cadastrar(novoProfessor);
            // Retorna uma resposta JSON indicando sucesso (Status 201 - Created)
            return res.status(201).json({ mensagem: 'Professor cadastrado com sucesso' });
        } catch (erro) {
            // Caso ocorra um erro, retorna um JSON com a mensagem de erro (Status 500)
            return res.status(500).json({ mensagem: 'Erro ao cadastrar professor', erro: erro.message });
        }
    },

    // Função assíncrona para lidar com a requisição de listagem geral (GET)
    listarProfessores: async (req, res) => {
        // Inicia bloco try para lidar com a busca sem quebrar o servidor em caso de erro
        try {
            // Solicita ao modelo a lista com todos os professores no banco
            const professores = await professorModel.listarTodos();
            // Retorna um JSON com os dados dos professores (Status 200 - OK)
            return res.status(200).json(professores);
        } catch (erro) {
            // Em caso de falha, retorna a mensagem de erro no formato JSON
            return res.status(500).json({ mensagem: 'Erro ao listar professores', erro: erro.message });
        }
    },

    // Função assíncrona para buscar as informações de um professor específico (GET com ID)
    buscarProfessorPorId: async (req, res) => {
        // Inicia bloco try para controle de fluxo
        try {
            // Extrai o parâmetro ID que foi enviado na URL da rota
            const { id } = req.params;
            // Chama a função do modelo que realiza a busca pelo ID
            const professor = await professorModel.buscarPorId(id);
            // Verifica se a busca não retornou dados (professor inexistente)
            if (!professor) {
                // Interrompe e retorna JSON avisando que não achou (Status 404 - Not Found)
                return res.status(404).json({ mensagem: 'Professor não encontrado' });
            }
            // Se encontrar, retorna um JSON com os dados do professor encontrado
            return res.status(200).json(professor);
        } catch (erro) {
            // Captura e retorna qualquer exceção como erro de servidor
            return res.status(500).json({ mensagem: 'Erro ao buscar professor', erro: erro.message });
        }
    },

    // Função assíncrona para atualizar um professor existente (PUT)
    atualizarProfessor: async (req, res) => {
        // Inicia bloco try para gerenciamento de exceções
        try {
            // Extrai o ID do professor que será atualizado pela URL
            const { id } = req.params;
            // Extrai os novos dados preenchidos no corpo da requisição JSON
            const { nome, disciplina, email, salario } = req.body;
            // Agrupa os novos dados em um objeto
            const professorAtualizado = { nome, disciplina, email, salario };
            // Ordena ao modelo que aplique a atualização no banco de dados
            const resultado = await professorModel.atualizar(id, professorAtualizado);
            // Confirma se o ID indicado afetou alguma linha na tabela MySQL
            if (resultado.affectedRows === 0) {
                // Se não afetou, o professor não existia e retorna erro 404
                return res.status(404).json({ mensagem: 'Professor não encontrado para atualização' });
            }
            // Se afetou com sucesso, retorna um JSON de conformidade
            return res.status(200).json({ mensagem: 'Professor atualizado com sucesso' });
        } catch (erro) {
            // Retorna um erro JSON caso o processo falhe (ex: banco offline)
            return res.status(500).json({ mensagem: 'Erro ao atualizar professor', erro: erro.message });
        }
    },

    // Função assíncrona responsável pela remoção de um cadastro de professor (DELETE)
    deletarProfessor: async (req, res) => {
        // Bloco try para capturar problemas durante o processamento
        try {
            // Extrai da rota qual ID deverá ser excluído
            const { id } = req.params;
            // Pede ao modelo que tente remover a linha respectiva no banco
            const resultado = await professorModel.deletar(id);
            // Checa se a operação de delete atingiu algum registro
            if (resultado.affectedRows === 0) {
                // Retorna falha caso o registro não estivesse mais lá
                return res.status(404).json({ mensagem: 'Professor não encontrado para exclusão' });
            }
            // Manda um JSON em resposta confirmando a exclusão
            return res.status(200).json({ mensagem: 'Professor deletado com sucesso' });
        } catch (erro) {
            // Descreve o erro via JSON caso dê problemas no meio da exclusão
            return res.status(500).json({ mensagem: 'Erro ao deletar professor', erro: erro.message });
        }
    }
};

// Exporta as funções controladoras prontas para serem mapeadas nas rotas
module.exports = professorController;