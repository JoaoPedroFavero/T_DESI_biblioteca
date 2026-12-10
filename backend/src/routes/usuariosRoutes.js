`use strict`;
const express = require(`express`);
const router = express.Router();
const usuariosController = require(`../controllers/usuariosController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

//GET
router.get(`/`, /*autenticacao, autorizacao(`usuario`, `admin`),*/ usuariosController.listarUsuarios);
router.get(`/:id`, /*autenticacao, autorizacao(`admin`),*/ usuariosController.listarUsuariosPorId);

//PUT
router.put(`/editar/:id`,/*autenticacao, autorizacao(`admin`),*/ usuariosController.editarUsuario);

//DELETE
router.delete(`/deletar/:id`,/*autenticacao, autorizacao(`admin`),*/ usuariosController.deletarUsuario);

module.exports = router;