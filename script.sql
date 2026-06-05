-- Cria o banco de dados com o nome exigido: escola [cite: 65, 73]
CREATE DATABASE escola;

-- Seleciona o banco de dados escola para ser utilizado [cite: 74]
USE escola;

-- Cria a tabela professores com as especificações da avaliação [cite: 67, 75]
CREATE TABLE professores (
    -- Campo id como número inteiro, chave primária e autoincremento [cite: 69, 76]
    id INT PRIMARY KEY AUTO_INCREMENT,
    -- Campo nome como texto de até 100 caracteres e preenchimento obrigatório [cite: 69, 76]
    nome VARCHAR(100) NOT NULL,
    -- Campo disciplina como texto de até 100 caracteres e preenchimento obrigatório [cite: 69, 76]
    disciplina VARCHAR(100) NOT NULL,
    -- Campo email como texto de até 100 caracteres e preenchimento obrigatório [cite: 69, 76]
    email VARCHAR(100) NOT NULL,
    -- Campo salario como valor decimal (10 dígitos totais, 2 decimais) e obrigatório [cite: 69, 77]
    salario DECIMAL(10,2) NOT NULL
);