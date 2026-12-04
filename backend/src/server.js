`use strict`;

const express = require(`express`);
const cors = require(`cors`);
const app = express();
app.use(express.json());
app.use(cors());

const dotenv = require(`dotenv`);
dotenv.config();

const livrosRoutes = require(`./routes/livrosRoutes`);
const autoresRoutes = require(`./routes/autoresRoutes`);
const generosRoutes = require(`./routes/generosRoutes`);
const autoresLivrosRoutes = require(`./routes/autoresLivrosRoutes`);
const livrosGenerosRoutes = require(`./routes/livrosGenerosRoutes`);
const usuariosRoutes = require(`./routes/usuariosRoutes`);
const emprestimosRoutes = require(`./routes/emprestimosRoutes`);
const authRoutes = require(`./routes/authRoutes`);

app.use(`/livros`, livrosRoutes);
app.use(`/autores`, autoresRoutes);
app.use(`/generos`, generosRoutes);
app.use(`/autores-livros`, autoresLivrosRoutes);
app.use(`/livros-generos`, livrosGenerosRoutes);
app.use(`/usuarios`, usuariosRoutes);
app.use(`/emprestimos`, emprestimosRoutes);
app.use(`/auth`, authRoutes);

const PORT = process.env.API_PORT;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: http://localhost:${PORT}`);
});