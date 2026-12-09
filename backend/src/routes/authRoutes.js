const express = require(`express`);
const router = express.Router();

const authController = require(`../controllers/authController`);
const autenticacao = require(`../middleware/autenticacao`);
const autorizacao = require(`../middleware/autorizacao`);

router.post(`/cadastrar`, autenticacao, autorizacao(`admin`), authController.cadastrar);
router.post(`/login`, authController.login);

module.exports = router
