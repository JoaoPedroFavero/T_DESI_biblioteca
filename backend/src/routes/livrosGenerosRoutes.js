`use strict`;

const express = require(`express`);
const router = express.Router();

const livrosGenerosController = require(`../controllers/livrosGenerosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, livrosGenerosController.listarLivrosGeneros);
router.get(`/livro/id/:id`, livrosGenerosController.listarLivrosGenerosPorIdLivro);
router.get(`/genero/id/:id`, livrosGenerosController.listarLivrosGenerosPorIdGenero);

//POST
router.post(`/cadastrar`, /*autenticacao, autorizacao(`admin`),*/ livrosGenerosController.cadastrarLivroGenero);

module.exports = router;