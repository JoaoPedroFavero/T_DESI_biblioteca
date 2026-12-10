const jwt = require(`jsonwebtoken`);
const dotenv = require(`dotenv`).config();
const usuariosModel = require(`../models/usuariosModel`);

const autenticacao = async(req, res, next) => {
    try{
        const authorization = req.headers.authorization;

        if(!authorization){
            return res.status(401).json({
                erro: `Acesso não autorizado. Token não informado`
            });
        }

        const [tipo, token] = authorization.split(" ");

        const dadosToken = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        const usuario = await usuariosModel.selecionarPorId(Number(dadosToken.sub));

        if(!usuario){
            return res.status(404).json({
                erro: `Usuario não encontrado`
            });
        };

        req.usuario = {
            id: usuario[0].id,
            tipo: usuario[0].tipo
        };

        next();

    }catch(erro){
        console.error(`Erro interno na autenticação:\n`, erro);

        if(erro.name === `TokenExpiredError`){
            return res.status(401).json({
                erro: `Token inválido ou expirado`
            });
        };

        return res.status(500).json({
            erro: `Erro interno na autenticação`
        });
    };
}


module.exports = autenticacao;