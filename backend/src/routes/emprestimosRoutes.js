`use strict`;

const express = require(`express`);
const router = express.Router();
const emprestimosController = require(`../controllers/emprestimosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, autenticacao, emprestimosController.listarEmprestimos);
router.get(`/:id`, autenticacao, emprestimosController.listarEmprestimosPorId);

//POST
router.post(`/cadastrar`, autenticacao, autorizacao(`usuario`), emprestimosController.cadastrarEmprestimo);

//PUT
router.put(`/editar/:id`, autenticacao, autorizacao(`admin`), emprestimosController.editarEmprestimo);

//DELETE
router.delete(`/deletar/:id`, autenticacao, autorizacao(`admin`), emprestimosController.deletarEmprestimo);

module.exports = router;