`use strict`;
const express = require(`express`);
const router = express.Router();

const autoresController = require(`../controllers/autoresController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, autoresController.listarAutores);
router.get(`/:id`, autoresController.listarAutoresPorId);

//POST
router.post(`/cadastrar`, autoresController.cadastrarAutor);

//PUT
router.put(`/editar/:id`, autoresController.editarAutor);

//DELETE
router.delete(`/deletar/:id`, autoresController.deletarAutor);

module.exports = router;