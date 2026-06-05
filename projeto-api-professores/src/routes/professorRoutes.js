// Importa o módulo express para utilização do seu sistema de rotas
const express = require('express');
// Importa o arquivo de controlador de professores com a lógica implementada
const professorController = require('../controllers/professorController');

// Inicia a função Router do express para criar as rotas da API
const router = express.Router();

// Define uma rota do tipo POST em '/professores' que apontará para a função de cadastro
router.post('/professores', professorController.cadastrarProfessor);

// Define uma rota do tipo GET em '/professores' que apontará para a função de listar todos
router.get('/professores', professorController.listarProfessores);

// Define uma rota do tipo GET com um parâmetro de URL ':id' para buscar um professor em específico
router.get('/professores/:id', professorController.buscarProfessorPorId);

// Define uma rota do tipo PUT com um parâmetro ':id' que acionará a função de atualizar os dados
router.put('/professores/:id', professorController.atualizarProfessor);

// Define uma rota do tipo DELETE com parâmetro ':id' para vincular com a função de deletar
router.delete('/professores/:id', professorController.deletarProfessor);

// Exporta o roteador configurado para que ele possa ser inserido no app principal
module.exports = router;