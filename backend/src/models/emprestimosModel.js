`use strict`;

const db = require(`../config/db`);

const selecionarTodos = async() => {
    const [resultado] = await db.query(
        `
            SELECT
                emprestimos.id,
                livros.titulo AS livro,
                usuarios.nome_completo AS usuario,
                emprestimos.data_emprestimo,
                emprestimos.data_devolucao
            FROM emprestimos
            INNER JOIN livros
                ON emprestimos.livro_id = livros.id
            INNER JOIN usuarios
                ON emprestimos.usuario_id = usuarios.id;
        `
    );

    return resultado;
}

const selecionarPorId = async(id) => {
    const [resultado] = await db.query(
        "SELECT * FROM emprestimos WHERE id = ?",
        [id]
    );

    return resultado;
}

const selecionarPorIdLivro = async(id) => {
    const [resultado] = await db.query(
        "SELECT * FROM emprestimos WHERE livro_id = ?",
        [id]
    );

    return resultado;
}

const selecionarPorIdUsuario = async(id) => {
    const [resultado] = await db.query(
        "SELECT * FROM emprestimos WHERE usuario_id = ?",
        [id]
    );

    return resultado;
}

const criar = async(data_emprestimo, data_devolucao, livro_id, usuario_id) => {
    const [resultado] = await db.query(
        "INSERT INTO emprestimos (data_emprestimo, data_devolucao, livro_id, usuario_id) VALUES (?, ?, ?, ?)",
        [data_emprestimo, data_devolucao, livro_id, usuario_id]
    );

    return {
        id: resultado.insertId,
        data_emprestimo,
        data_devolucao,
        livro_id,
        usuario_id
    }
}

const editar = async(id, data_emprestimo, data_devolucao, livro_id, usuario_id) => {
    const [resultado] = await db.query(
        "UPDATE emprestimos SET data_emprestimo=?, data_devolucao=?, livro_id=?, usuario_id=? WHERE id = ?",
        [data_emprestimo, data_devolucao, livro_id, usuario_id, id]
    );

    return {
        id,
        data_emprestimo,
        data_devolucao,
        livro_id,
        usuario_id
    }
}

const deletar = async(id) => {
    const [resultado] = await db.query(
        "DELETE FROM emprestimos WHERE id = ?",
        [id]
    );

    return resultado.affectedRows;
}

module.exports = {
    selecionarTodos,
    selecionarPorId,
    selecionarPorIdLivro,
    selecionarPorIdUsuario,
    criar,
    editar,
    deletar
}