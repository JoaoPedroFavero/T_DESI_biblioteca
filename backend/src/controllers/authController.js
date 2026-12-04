const jwt = require(`jsonwebtoken`);
const dotenv = require(`dotenv`).config();
const usuariosModel = require(`../models/usuariosModel`);
const validarCpf = require(`validar-cpf`);
const validadorData = require(`validate-date`);
const {criptografar} = require(`../utils/secutity/criptografar`);
const {descriptografar} = require(`../utils/secutity/criptografar`);
const bcrypt = require(`bcrypt`);

const cadastrar = async(req, res) => {
    try{
        let {nome, cpf, email, telefone, data_nascimento, senha} = req.body;
        let senhaHash;
        const saltRounds = 12;

        if(!nome){
            return res.status(400).json({
                erro: `O Nome é obrigatório para cadastrar um usuário`
            });
        }

        if(!cpf){
            return res.status(400).json({
                erro: `O CPF é obrigatório para cadastrar um usuário`
            });
        }

        if(!validarCpf(cpf)){
            return res.status(400).json({
                erro: `O CPF está inválido. `
            });
        }

        if(!email || !(email.includes(`@`)) || !(email.includes(`.com`))){
           return res.status(400).json({
                erro: `O Email é obrigatório e deve ser válido.`
            });
        }

        if(!telefone || !(/^\d+$/.test(telefone))){
            return res.status(400).json({
                erro: `Telefone é obrigatório e deve conter apenas números`
            });
        }

        if(!data_nascimento || !validadorData(data_nascimento.toString(), "boolean", "dd/mm/yyyy")){
            return res.status(400).json({
                erro: `Data de Nascimento é obrigatória e aceita somente no padrão DD/MM/AAAA`
            });
        }

        const [dia, mes, ano] = data_nascimento.split("/");
        data_nascimento = `${ano}-${mes}-${dia}`;

        if(!senha){
            return res.status(400).json({
                erro: `Senha é obrigatória.`
            });
        }

        senhaHash = await bcrypt.hash(senha, saltRounds);
        let {iv: ivCpf, tag: tagCpf, valorCriptografado: cpfCriptografado} = await criptografar(cpf);
        let {iv: ivEmail, tag: tagEmail, valorCriptografado: emailCriptografado} = await criptografar(email);

        const usuariosCadastrado = await usuariosModel.criar(nome, cpfCriptografado, ivCpf, tagCpf, emailCriptografado, ivEmail, tagEmail, telefone, data_nascimento, senhaHash);
        res.status(200).json({
            message: `Usuario cadastrado com sucesso`,
            usuario: {
                nome: usuariosCadastrado.nome,
                cpf: usuariosCadastrado.cpf,
                email: usuariosCadastrado.email,
                telefone: usuariosCadastrado.telefone,
                nascimento: usuariosCadastrado.data_nascimento
            }
        });

    }catch(erro){
        console.log(`Erro ao cadastrar usuario:`, erro);

        if(erro.code == "ER_DUP_ENTRY"){
            return res.status(409).json({
                erro: `Email ou telefone já cadastrados`
            });
        };

        return res.status(500).json({
            erro: `Erro interno ao cadastrar usuario.`
        });
    }
}

const login = async(req, res) => {
    try{
        const {email, senha} = req.body;
        
        const usuario = await usuariosModel.selecionarPorEmail(email);
        const emailDescriptografado = descriptografar({ivArmazenada: usuario[0].ivEmail, tagArmazenada: usuario[0].tagEmail, valorArmazenado: usuario[0].email});


        console.log(`Email do body:`, email);

        if(usuario.length === 0){
            console.log(`Retorno de usuario:`, usuario);
            return res.status(400).json({
                message: `Usuário ou senha incorretos!`
            });
        }

        let verificacao = await bcrypt.compare(senha, usuario.senha);
        console.log(`Verificacao de senha:`, verificacao);

        if(!verificacao){
            return res.status(400).json({
                erro: `Usuário ou senha incorretos!`
            });
        }

        const token = jwt.sign(
            {tipo: usuario.tipo},
            process.env.JWT_SECRET,
            {subject: String(usuario.id),
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        ); //sign serve pra "criar e assinar" o token, sign( {tipo_usuario: }, process.env.JWT_SECRET, {subject: String(id_usuario), expiresIn: env.JWT_EXPIRES_IN} );
        
        res.status(200).json({
            message: `Login realizado com sucesso`,
            token,
            usuario:{
                id: usuario.id,
                nomeCompleto: usuario.nomeCompleto,
                email: usuario.email,
                tipo: usuario.tipo
            }
        });

    }catch (erro){
        console.log(`Erro ao fazer login:`, erro);
        return res.status(500).json({
            erro: `Erro interno ao realizar login`
        });
    }
    
}


module.exports = {cadastrar, login}