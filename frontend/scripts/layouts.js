`use strict`;

// import {listarLivros, listarGeneros} from "./integracaoLivros";

const carregarLayout = async(elemento, arquivo) => {
    const response = await fetch(arquivo);
    
    if(!response.ok){
        throw new Error(`Erro ao carregar arquivo ${arquivo}`);
    }
    //console.log(response);
    
    const html = await response.text();
    //console.log(html); -> o response.text retorno o codigo html que foi pego pelo fetch.

    if(document.querySelector(elemento)){
        document.querySelector(elemento).innerHTML = html;
    }
}

document.addEventListener("DOMContentLoaded", async() =>{
    await carregarLayout(`#header`, `../layouts/header.html`);
    await carregarLayout(`#footer`, `../layouts/footer.html`);
    await carregarLayout(`#listas`, `../layouts/listas.html`);
    document.dispatchEvent(new Event("listas:carregadas"));
        
    const imagemLogo = document.querySelector("#back-img-logo");
    const tituloBiblioteca = document.querySelector("#titulo-biblioteca-header");
        
    if(imagemLogo){
        imagemLogo.addEventListener("click", () =>{
            window.location.href = `../pages/home.html`;
        });
    };
    
    if(tituloBiblioteca){
        tituloBiblioteca.addEventListener("click", () =>{
            window.location.href = `../pages/home.html`;
        });
    };

    
});

