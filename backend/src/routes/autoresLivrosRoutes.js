`use strict`;

const express = require(`express`);
const router = express.Router();

const autoresLivrosController = require(`../controllers/autoresLivrosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, autoresLivrosController.listarAutoresLivros);
router.get(`/autor/id/:id`, autoresLivrosController.listarAutoresLivrosPorIdAutor);
router.get(`/livro/id/:id`, autoresLivrosController.listarAutoresLivrosPorIdLivro);

//POST
router.post(`/cadastrar`, autenticacao, autorizacao(`admin`), autoresLivrosController.cadastrarAutorLivro);

module.exports = router;