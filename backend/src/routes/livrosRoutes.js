`use strict`;

const express = require(`express`);
const router = express.Router();

const livrosController = require(`../controllers/livrosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, livrosController.listarLivros);
router.get(`/:id`, livrosController.listarLivrosPorId);
router.get(`/titulo/:titulo`, livrosController.listarLivrosPorTitulo);

//POST
router.post(`/cadastrar`, /*autenticacao, autorizacao(`admin`),*/ livrosController.cadastrarLivro);

//PUT
router.put(`/editar/:id`, /*autenticacao, autorizacao(`admin`),*/ livrosController.editarLivro);

//DELETE
router.delete(`/deletar/:id`, /*autenticacao, autorizacao(`admin`),*/ livrosController.deletarLivro);

module.exports = router;