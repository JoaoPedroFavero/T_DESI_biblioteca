const express = require(`express`);
const router = express.Router();
const authController = require(`../controllers/authController`);

router.post(`/cadastrar`, authController.cadastrar) //falta .cadastrar
router.post(`/login`, authController.login) // falta .login

module.exports = router
