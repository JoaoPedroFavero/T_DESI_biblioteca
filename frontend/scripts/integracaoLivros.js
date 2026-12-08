const API_URL = "http://localhost:3001";

let mensagem;
let listaLivros;
let selectGeneros;
let titulo;
let miniTexto;
let hiperlinkDinamico;
let quantidadeLivrosBox1;
let textoBox1;

const mostrarMensagem = async(texto, erro = false) => {
    mensagem.textContent = texto;
    mensagem.textContent = erro ? erro : "sucesso";
}

const listarLivros = async() => {
    try {
        const response = await fetch(`${API_URL}/livros/todos`);

        if(!response.ok){
            throw new Error(`Erro ao buscar os livros`);
        }

        const livros = await response.json();
        listaLivros.innerHTML = "";

        if(livros.length === 0){
            listaLivros.innerHTML = `
                <tr>
                    <td colspan = "6">Nenhum livro cadastrado ainda...</td> 
                </tr>
            `;
            return;
        }

        quantidadeLivrosBox1.innerHTML = `
            <h1 id="h1-box-1">${livros.length}</h1>
        `;

        livros.forEach((livro) => {
            listaLivros.innerHTML += `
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
        //mostrarMensagem(erro, true);
    }
}

const listarGeneros = async() => {
    try {
        const response = await fetch(`${API_URL}/generos/todos`);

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
    listaLivros = document.getElementById("lista");
    selectGeneros = document.getElementById("select");
    quantidadeLivrosBox1 = document.getElementById("h1-box-1");

    textoBox1 = document.getElementById("p-box-1").textContent = `Livros cadastrados`;
    titulo = document.getElementById("titulo").textContent = "Livros";
    miniTexto = document.getElementById("mini-texto").textContent = "Cadastre novos livros e gerencie o acervo.";
    hiperlinkDinamico = document.getElementById("hiperlink-dinamico").innerHTML = `
        <a id="hiperlink-dinamico" href="../pages/livros.html">Livros</a>
    `;

    listarLivros();
    listarGeneros();
}, { once: true });

