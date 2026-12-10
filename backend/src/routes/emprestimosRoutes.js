`use strict`;

const express = require(`express`);
const router = express.Router();
const emprestimosController = require(`../controllers/emprestimosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, emprestimosController.listarEmprestimos);
router.get(`/:id`, /*autenticacao,*/ emprestimosController.listarEmprestimosPorId);
router.get(`/livros/:id`, /*autenticacao,*/ emprestimosController.listarEmprestimosPorIdLivro);
router.get(`/usuarios/:id`, /*autenticacao, autorizacao(`usuario`, `admin`),*/ emprestimosController.listarEmprestimosPorIdUsuario);

//POST
router.post(`/cadastrar`, /*autenticacao, autorizacao(`usuario`, `admin`),*/ emprestimosController.cadastrarEmprestimo);

//PUT
router.put(`/editar/:id`, /*autenticacao, autorizacao(`admin`),*/ emprestimosController.editarEmprestimo);

//DELETE
router.delete(`/deletar/:id`, /*autenticacao, autorizacao(`admin`),*/ emprestimosController.deletarEmprestimo);

module.exports = router;