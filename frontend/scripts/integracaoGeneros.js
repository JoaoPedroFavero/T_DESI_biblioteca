const API_URL = "http://localhost:3001";

let mensagem;
let listaGeneros;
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

const listarGeneros = async() => {
    try {
        const response = await fetch(`${API_URL}/generos/`);

        if(!response.ok){
            throw new Error(`Erro ao buscar os gêneros`);
        }
        
        const generos = await response.json();

        listaGeneros.innerHTML = "";

        if(generos.length === 0){
            listaGeneros.innerHTML = `
                <tr>
                    <td colspan = "6">Nenhum genero cadastrado ainda...</td> 
                </tr>
            `;
            return;
        }

        quantidadeBox1.innerHTML = `
            <h1 id="h1-box-1">${generos.length}</h1>
        `;

        quantidadeBox2.innerHTML = `
            <h1 id="h1-box-2">${generos.length}</h1>
        `;

        quantidadeBox3.innerHTML = `
            <h1 id="h1-box-3">${generos[0].nome}</h1>
        `;

        cabecalhoDados.innerHTML = `
            <tr>
                <th>ID</th>
                <th>GENERO</th>
                <th>LIVROS CADASTRADOS</th>
                <th>AÇÕES</th>
            </tr>
        `;
        
        generos.forEach((genero) => {
            listaGeneros.innerHTML += `
                <tr class="dados">
                    <td>${genero.id}</td>
                    <td>${genero.nome}</td>
                    <td>${genero.total_livros}</td>
                    <td id="acoes-imgs"><img id="editar-img" src="../assets/editar.png" alt="icone editar"><img id="pontos-img" src="../assets/3-pontinhos.png" alt="icone 3 pontinhos"></td>
                </tr>
            `
        });
        
    } catch(erro){
        console.log("Listar livros", erro)
        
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
        console.log("Listar generos", erro);
        //mostrarMensagem(erro, true);
    }
}


document.addEventListener("listas:carregadas", () => {
    mensagem = document.getElementById("mensagem");
    listaGeneros = document.getElementById("lista");
    selectGeneros = document.getElementById("select");
    quantidadeBox1 = document.getElementById("h1-box-1");
    quantidadeBox2 = document.getElementById("h1-box-2");
    quantidadeBox3 = document.getElementById("h1-box-3");
    cabecalhoDados = document.getElementById("cabecalho-dados");

    inputFiltroTabela = document.getElementById("input-filtro-tabela").placeholder = "Buscar por id ou nome";
    primeiraSelecao = document.getElementById("primeira-selecao").textContent = `Todos os gêneros`;
    tituloTabela = document.getElementById("texto-titulo-tabela").textContent = `Gerenciar gêneros literários`;
    textoBox1 = document.getElementById("p-box-1").textContent = `Gêneros cadastrados`;
    textoBox1 = document.getElementById("p-box-2").textContent = `Dispobíveis para empréstimo`;
    textoBox1 = document.getElementById("p-box-3").textContent = `Gênero mais requisitado`;
    titulo = document.getElementById("titulo").textContent = "Gêneros literários";
    miniTexto = document.getElementById("mini-texto").textContent = "Cadastre e gerencie novos gêneros literários.";
    hiperlinkDinamico = document.getElementById("hiperlink-dinamico").innerHTML = `
        <a id="hiperlink-dinamico" href="../pages/generos.html">Gêneros</a>
    `;

    listarGeneros();
    listarGenerosTabela();
}, { once: true });

