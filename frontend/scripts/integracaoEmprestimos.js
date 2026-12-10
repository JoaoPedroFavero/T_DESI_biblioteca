const API_URL = "http://localhost:3001";

let mensagem;
let listaEmprestimos;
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

const listarEmprestimos = async() => {
    try {
        const response = await fetch(`${API_URL}/emprestimos/`);

        if(!response.ok){
            throw new Error(`Erro ao buscar os emprestimos`);
        }
        
        const emprestimos = await response.json();

        listaEmprestimos.innerHTML = "";

        if(emprestimos.length === 0){
            listaEmprestimos.innerHTML = `
                <tr>
                    <td colspan = "6">Nenhum empréstimos cadastrado ainda...</td> 
                </tr>
            `;
            return;
        }

        quantidadeBox1.innerHTML = `
            <h1 id="h1-box-1">${emprestimos.length}</h1>
        `;

        quantidadeBox2.innerHTML = `
            <h1 id="h1-box-2">${emprestimos.length}</h1>
        `;

        quantidadeBox3.innerHTML = `
            <h1 id="h1-box-3">${emprestimos[0].livro}</h1>
        `;

        cabecalhoDados.innerHTML = `
            <tr>
                <th>EMPRESTIMO (Nº)</th>
                <th>LIVRO</th>
                <th>USUARIO</th>
                <th>DATA EMPRÉSTIMO</th>
                <th>DATA DEVOLUÇÃO</th>
                <th>AÇÕES</th>
            </tr>
        `;
        
        emprestimos.forEach((emprestimo) => {
            listaEmprestimos.innerHTML += `
                <tr class="dados">
                    <td>${emprestimo.id}</td>
                    <td>${emprestimo.livro}</td>
                    <td>${emprestimo.usuario}</td>
                    <td>${emprestimo.data_emprestimo}</td>
                    <td>${emprestimo.data_devolucao}</td>
                    <td id="acoes-imgs"><img id="editar-img" src="../assets/editar.png" alt="icone editar"><img id="pontos-img" src="../assets/3-pontinhos.png" alt="icone 3 pontinhos"></td>
                </tr>
            `
        });
        
    } catch(erro){
        mostrarMensagem(erro, true)
    }
}

const listarLivros = async() => {
    try {
        const response = await fetch(`${API_URL}/livros/`);

        if(!response.ok){
            throw new Error(`Erro ao buscar os livros`);
        }

        const livros = await response.json();
        selectGeneros.innerHTML = '<option value="">Todos os livros</option>';

        livros.forEach((livro) => {
            selectGeneros.innerHTML += `
                <option value="${livro.id}">${livro.titulo}</option>
            `;
        });

    } catch(erro){
        mostrarMensagem(erro, true);
    }
}


document.addEventListener("listas:carregadas", () => {
    mensagem = document.getElementById("mensagem");
    listaEmprestimos = document.getElementById("lista");
    selectGeneros = document.getElementById("select");
    quantidadeBox1 = document.getElementById("h1-box-1");
    quantidadeBox2 = document.getElementById("h1-box-2");
    quantidadeBox3 = document.getElementById("h1-box-3");
    cabecalhoDados = document.getElementById("cabecalho-dados");

    inputFiltroTabela = document.getElementById("input-filtro-tabela").placeholder = "Buscar por id, livro ou usuário";
    primeiraSelecao = document.getElementById("primeira-selecao").textContent = `Todos os livros`;
    tituloTabela = document.getElementById("texto-titulo-tabela").textContent = `Acompanhar empréstimos`;
    textoBox1 = document.getElementById("p-box-1").textContent = `Todos os empréstimos`;
    textoBox1 = document.getElementById("p-box-2").textContent = `Dispobíveis para empréstimo`;
    textoBox1 = document.getElementById("p-box-3").textContent = `Livro mais emprestado`;
    titulo = document.getElementById("titulo").textContent = "Empréstimos";
    miniTexto = document.getElementById("mini-texto").textContent = "Cadastre e acompanhe seus empréstimos.";
    hiperlinkDinamico = document.getElementById("hiperlink-dinamico").innerHTML = `
        <a id="hiperlink-dinamico" href="../pages/emprestimos.html">Empréstimos</a>
    `;

    listarEmprestimos();
    listarLivros();
}, { once: true });

