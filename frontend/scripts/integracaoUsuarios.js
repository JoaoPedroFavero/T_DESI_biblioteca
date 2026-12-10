const API_URL = "http://localhost:3001";

let mensagem;
let listaLivros;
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

const listarUsuarios = async() => {
    try {
        const response = await fetch(`${API_URL}/usuarios/`);
        //const responseEmprestimos = await fetch(`${API_URL}/emprestimos/`)

        if(!response.ok){
            throw new Error(`Erro ao buscar os usuarios`);
        }
        
        // if(!responseEmprestimos.ok){
        //     throw new Error(`Erro ao buscar os livros emprestados`);
        // }

        const usuarios = await response.json();
        //const emprestimosLivros = await responseEmprestimos.json();

        listaUsuarios.innerHTML = "";

        if(usuarios.length === 0){
            listaUsuarios.innerHTML = `
                <tr>
                    <td colspan = "6">Nenhum usuario cadastrado ainda...</td> 
                </tr>
            `;
            return;
        }

        quantidadeBox1.innerHTML = `
            <h1 id="h1-box-1">${usuarios.length}</h1>
        `;

        quantidadeBox2.innerHTML = `
            <h1 id="h1-box-2">${usuarios.length}</h1>
        `;

        quantidadeBox3.innerHTML = `
            <h1 id="h1-box-3">${usuarios.length}</h1>
        `;

        cabecalhoDados.innerHTML = `
            <tr>
                <th>ID</th>
                <th>NOME</th>
                <th>EMAIL</th>
                <th>TELEFONE</th>
                <th>DATA DE NASCIMENTO</th>
                <th>TIPO</th>
                <th>AÇÕES</th>
            </tr>
        `;
        
        usuarios.forEach((usuario) => {
            listaUsuarios.innerHTML += `
                <tr class="dados">
                    <td>${usuario.id}</td>
                    <td>${usuario.nome_completo}</td>
                    <td>${usuario.email}</td>
                    <td>${usuario.telefone}</td>
                    <td>${usuario.data_nascimento}</td>
                    <td>${usuario.tipo}</td>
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

    inputFiltroTabela = document.getElementById("input-filtro-tabela").placeholder = "Buscar por id ou nome";
    primeiraSelecao = document.getElementById("primeira-selecao").textContent = `Todos os tipos`;
    tituloTabela = document.getElementById("texto-titulo-tabela").textContent = `Lista de usuários`;
    textoBox1 = document.getElementById("p-box-1").textContent = `Usuários cadastrados`;
    textoBox1 = document.getElementById("p-box-2").textContent = `Usuários ativos`;
    textoBox1 = document.getElementById("p-box-3").textContent = `Aptos para realizarem empréstimos`;
    titulo = document.getElementById("titulo").textContent = "Usuários";
    miniTexto = document.getElementById("mini-texto").textContent = "Cadastre e gerencie novos usuários.";
    hiperlinkDinamico = document.getElementById("hiperlink-dinamico").innerHTML = `
        <a id="hiperlink-dinamico" href="../pages/usuarios.html">Usuarios</a>
    `;

    listarUsuarios();
    //listarGeneros();
}, { once: true });

