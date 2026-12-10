`use strict`;
const express = require(`express`);
const router = express.Router();

const generosController = require(`../controllers/generosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, generosController.listarGeneros);
router.get(`/:id`, generosController.listarGenerosPorId);

//POST
router.post(`/cadastrar`, /*autenticacao, autorizacao(`admin`),*/ generosController.cadastrarGenero);

//PUT
router.put(`/editar/:id`, /*autenticacao, autorizacao(`admin`),*/ generosController.editarGenero);

//DELETE
router.delete(`/deletar/:id`, /*autenticacao, autorizacao(`admin`),*/ generosController.deletarGenero);

module.exports = router;