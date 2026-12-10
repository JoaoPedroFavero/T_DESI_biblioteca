const API_URL = "http://localhost:3001";

let mensagem;
let listaAutores;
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

const listarAutores = async() => {
    try {
        const response = await fetch(`${API_URL}/autores/`);

        if(!response.ok){
            throw new Error(`Erro ao buscar os autores`);
        }
        
        const autores = await response.json();

        listaAutores.innerHTML = "";

        if(autores.length === 0){
            listaAutores.innerHTML = `
                <tr>
                    <td colspan = "6">Nenhum autor cadastrado ainda...</td> 
                </tr>
            `;
            return;
        }

        quantidadeBox1.innerHTML = `
            <h1 id="h1-box-1">${autores.length}</h1>
        `;

        quantidadeBox2.innerHTML = `
            <h1 id="h1-box-2">${autores.length}</h1>
        `;

        quantidadeBox3.innerHTML = `
            <h1 id="h1-box-3">${autores[0].nome_completo}</h1>
        `;

        cabecalhoDados.innerHTML = `
            <tr>
                <th>ID</th>
                <th>NOME</th>
                <th>NACIONALIDADE</th>
                <th>DATA NASCIMENTO</th>
                <th>AÇÕES</th>
            </tr>
        `;
        
        autores.forEach((autor) => {
            listaAutores.innerHTML += `
                <tr class="dados">
                    <td>${autor.id}</td>
                    <td>${autor.nome_completo}</td>
                    <td>${autor.nacionalidade}</td>
                    <td>${autor.data_nascimento}</td>
                    <td id="acoes-imgs"><img id="editar-img" src="../assets/editar.png" alt="icone editar"><img id="pontos-img" src="../assets/3-pontinhos.png" alt="icone 3 pontinhos"></td>
                </tr>
            `
        });
        
    } catch(erro){
        mensagem(erro, true);
        
    }
}

const listarGenerosTabela = async() => {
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
        mostrarMensagem(erro, true);
    }
}


document.addEventListener("listas:carregadas", () => {
    mensagem = document.getElementById("mensagem");
    listaAutores = document.getElementById("lista");
    selectGeneros = document.getElementById("select");
    quantidadeBox1 = document.getElementById("h1-box-1");
    quantidadeBox2 = document.getElementById("h1-box-2");
    quantidadeBox3 = document.getElementById("h1-box-3");
    cabecalhoDados = document.getElementById("cabecalho-dados");

    inputFiltroTabela = document.getElementById("input-filtro-tabela").placeholder = "Buscar por id ou nome";
    primeiraSelecao = document.getElementById("primeira-selecao").textContent = `Todos os autores`;
    tituloTabela = document.getElementById("texto-titulo-tabela").textContent = `Gerenciar autores`;
    textoBox1 = document.getElementById("p-box-1").textContent = `autores cadastrados`;
    textoBox1 = document.getElementById("p-box-2").textContent = `Dispobíveis para empréstimo`;
    textoBox1 = document.getElementById("p-box-3").textContent = `Autor mais requisitado`;
    titulo = document.getElementById("titulo").textContent = "Autores";
    miniTexto = document.getElementById("mini-texto").textContent = "Cadastre e gerencie os autores aqui.";
    hiperlinkDinamico = document.getElementById("hiperlink-dinamico").innerHTML = `
        <a id="hiperlink-dinamico" href="../pages/autores.html">Autores</a>
    `;

    listarAutores();
    listarGenerosTabela();
}, { once: true });

