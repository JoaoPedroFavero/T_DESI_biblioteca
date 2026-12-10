const autorizacao = (...tiposPermitidos) =>{

    return(req, res, next) => {
        const tipo = req.usuario.tipo;

        if(!tiposPermitidos.includes(tipo)){

            return res.status(403).json({
                erro: `Você não possui permissão para realizar esta operação`,
            });
        };

        next();
    };
};

module.exports = autorizacao;