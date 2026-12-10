const API_URL = "http://localhost:3001";

let mensagem;
let listaUsuarios;
let selectGeneros;
let titulo;
let miniTexto;
let hiperlinkDinamico;
let quantidadeBox1;
let quantidadeBox2;
let quantidadeBox3;
let textoBox1;
let textoBox2;
let textoBox3;
let cabecalhoDados;
let tituloTabela;
let primeiraSelecao;
let inputFiltroTabela;

const mostrarMensagem = async(texto, erro = false) => {
    mensagem.textContent = texto;
    mensagem.textContent = erro ? erro : "sucesso";
}

const listarLivros = async() => {
    try {
        const response = await fetch(`${API_URL}/livros/`);
        const responseEmprestimos = await fetch(`${API_URL}/emprestimos/`)

        if(!response.ok){
            throw new Error(`Erro ao buscar os livros`);
        }
        
        if(!responseEmprestimos.ok){
            throw new Error(`Erro ao buscar os livros emprestados`);
        }

        const livros = await response.json();
        const emprestimosLivros = await responseEmprestimos.json();

        listaUsuarios.innerHTML = "";

        if(livros.length === 0){
            listaUsuarios.innerHTML = `
                <tr>
                    <td colspan = "6">Nenhum livro cadastrado ainda...</td> 
                </tr>
            `;
            return;
        }

        quantidadeBox1.innerHTML = `
            <h1 id="h1-box-1">${livros.length}</h1>
        `;

        quantidadeBox2.innerHTML = `
            <h1 id="h1-box-2">${(livros.length - emprestimosLivros.length)}</h1>
        `;

        quantidadeBox3.innerHTML = `
            <h1 id="h1-box-3">${emprestimosLivros.length}</h1>
        `;

        cabecalhoDados.innerHTML = `
            <tr>
                <th>ID</th>
                <th>LIVRO</th>
                <th>AUTOR</th>
                <th>GÊNERO</th>
                <th>PUBLICAÇÃO</th>
                <th>AÇÕES</th>
            </tr>
        `;
        
        livros.forEach((livro) => {
            listaUsuarios.innerHTML += `
                <tr class="dados">
                    <td>${livro.id}</td>
                    <td>${livro.titulo}</td>
                    <td>${livro.autor}</td>
                    <td>${livro.genero}</td>
                    <td>${livro.ano_publicacao}</td>
                    <td id="acoes-imgs"><img id="editar-img" src="../assets/editar.png" alt="icone editar"><img id="pontos-img" src="../assets/3-pontinhos.png" alt="icone 3 pontinhos"></td>
                </tr>
            `
        });
        
    } catch(erro){
        console.log("Listar livros", erro)
        
    }
}

const listarGeneros = async() => {
    try {
        const response = await fetch(`${API_URL}/generos/`);

        if(!response.ok){
            throw new Error(`Erro ao buscar os gêneros`);
        }

        const generos = await response.json();
        selectGeneros.innerHTML = '<option value="">Todos os gêneros</option>';

        generos.forEach((genero) => {
            selectGeneros.innerHTML += `
                <option value="${genero.id}">${genero.nome}</option>
            `;
        });

    } catch(erro){
        console.log("Listar generos", erro);
        //mostrarMensagem(erro, true);
    }
}


document.addEventListener("listas:carregadas", () => {
    mensagem = document.getElementById("mensagem");
    listaUsuarios = document.getElementById("lista");
    selectGeneros = document.getElementById("select");
    quantidadeBox1 = document.getElementById("h1-box-1");
    quantidadeBox2 = document.getElementById("h1-box-2");
    quantidadeBox3 = document.getElementById("h1-box-3");
    cabecalhoDados = document.getElementById("cabecalho-dados");

    inputFiltroTabela = document.getElementById("input-filtro-tabela").placeholder = "Buscar por titulo, codigo ou autor";
    primeiraSelecao = document.getElementById("primeira-selecao").textContent = `Todos os gêneros`;
    tituloTabela = document.getElementById("texto-titulo-tabela").textContent = `Acervo da biblioteca`;
    textoBox1 = document.getElementById("p-box-1").textContent = `Livros cadastrados`;
    textoBox1 = document.getElementById("p-box-2").textContent = `Disponiveis para emprestimo`;
    textoBox1 = document.getElementById("p-box-3").textContent = `Exemplares emprestados`;
    titulo = document.getElementById("titulo").textContent = "Livros";
    miniTexto = document.getElementById("mini-texto").textContent = "Cadastre novos livros e gerencie o acervo.";
    hiperlinkDinamico = document.getElementById("hiperlink-dinamico").innerHTML = `
        <a id="hiperlink-dinamico" href="../pages/livros.html">Livros</a>
    `;

    listarLivros();
    listarGeneros();
}, { once: true });

