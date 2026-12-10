CREATE DATABASE biblioteca_db;
USE biblioteca_db;


CREATE TABLE autores(
	id INT AUTO_INCREMENT UNIQUE NOT NULL PRIMARY KEY,
	nome_completo VARCHAR(150) NOT NULL, 
	nacionalidade VARCHAR(80) NOT NULL,
	data_nascimento DATE NOT NULL
);

CREATE TABLE livros(
	id INT AUTO_INCREMENT UNIQUE NOT NULL PRIMARY KEY,
	titulo VARCHAR(200) NOT NULL,
	isbn VARCHAR(20) NOT NULL UNIQUE,
	ano_publicacao YEAR NOT NULL,
	numero_paginas INT NOT NULL,
	sinopse TEXT
);

CREATE TABLE autores_livros(
	autor_id INT NOT NULL,
	livro_id INT NOT NULL,
    
    CONSTRAINT fk_autor_livro FOREIGN KEY (autor_id) REFERENCES autores (id) ON DELETE CASCADE,
    CONSTRAINT fk_livro_autor FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE CASCADE
);

CREATE TABLE generos(
	id INT AUTO_INCREMENT UNIQUE NOT NULL PRIMARY KEY,
	nome VARCHAR(80) NOT NULL
);

CREATE TABLE livros_generos(
	livro_id INT NOT NULL,
	genero_id INT NOT NULL,
    
    CONSTRAINT fk_livro_genero FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE CASCADE,
    CONSTRAINT fk_genero_livro FOREIGN KEY (genero_id) REFERENCES generos (id) ON DELETE CASCADE
);

CREATE TABLE usuarios(
	id INT AUTO_INCREMENT UNIQUE NOT NULL PRIMARY KEY,
	nome_completo VARCHAR(250) NOT NULL,
	cpf VARBINARY(50) UNIQUE NOT NULL,
    cpf_iv BINARY(12) NOT NULL,
    cpf_tag BINARY(16) NOT NULL,
    
	email VARCHAR(250) NOT NULL UNIQUE,
	telefone VARCHAR(20) NOT NULL UNIQUE,
	data_nascimento DATE NOT NULL,
    senha VARCHAR(250),
    tipo ENUM('usuario', 'admin') NOT NULL DEFAULT 'usuario'
);

CREATE TABLE emprestimos(
	id INT AUTO_INCREMENT UNIQUE NOT NULL PRIMARY KEY,
	data_emprestimo DATE NOT NULL,
	data_devolucao DATE NOT NULL,
	livro_id INT,
	usuario_id INT,
    
    CONSTRAINT fk_livro_emprestimo FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE CASCADE,
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
);

INSERT INTO autores (nome_completo, nacionalidade, data_nascimento) VALUES
('John Ronald Reuel Tolkien', 'Britanico', '1892-01-03'),
('Joanne Rowling', 'Britanica', '1965-07-31'),
('Jules Gabriel Verne', 'Francês', '1868-02-08'),
('Timothy Zahn','Estadunidense','1951-09-01');

INSERT INTO livros (titulo, isbn ,ano_publicacao, numero_paginas, sinopse) VALUES
('O Hobbit (The Hobbit)', '9780618260300','1937','310','Bilbo Bolseiro é um hobbit pacato que é recrutado pelo mago Gandalf e por um grupo de treze anões para uma jornada perigosa. O objetivo é recuperar o reino dos anões e seu tesouro guardado pelo temível dragão Smaug. No caminho, Bilbo encontra uma criatura chamada Gollum e um anel misterioso que mudará o destino da Terra Média.'),
('Harry Potter e a Pedra Filosofal', '9780747532699', '1997', '223', 'Harry Potter é um garoto órfão que vive infeliz com seus tios malvados. No seu aniversário de 11 anos, ele descobre que seus pais eram bruxos e que ele foi convidado a estudar na Escola de Magia e Bruxaria de Hogwarts. Lá, além de aprender feitiços e fazer amigos, Harry descobre que um artefato mágico de valor inestimável — a Pedra Filosofal — está em perigo.'),
('Vinte Mil Léguas Submarinas', '9780140367218', '1901', '497', ''),
('Star Wars: Herdeiro do Império', '9780553404715', '1991', '404', 'Cinco anos após os eventos do filme O Retorno de Jedi, a Nova República tenta se reestruturar. No entanto, nos confins da galáxia, o último dos grandes líderes imperiais — o genial Grande Almirante Thrawn — assume o controle dos restos da frota do Império. Ele cria uma estratégia brilhante que ameaça destruir Luke Skywalker, Leia e a frágil paz galáctica.');

INSERT INTO generos (nome) VALUES
('Ficção Científica'),
('Fantasia');

SELECT * FROM autores;
SELECT * FROM livros;
SELECT * FROM autores_livros;

INSERT INTO autores_livros (autor_id, livro_id) VALUES
('1', '1'),
('2', '2'),
('3', '3'),
('4', '4');

INSERT INTO livros_generos (livro_id, genero_id) VALUES
('1', '2'),
('2', '2'),
('3', '1'),
('4', '1');

SELECT * FROM usuarios;
UPDATE usuarios SET tipo = "admin" WHERE id = 1;

SELECT l.*, g.nome as genero, a.nome_completo as autor FROM livros as l
       INNER JOIN autores_livros as al
        ON l.id = al.livro_id
       INNER JOIN autores as a
        ON al.autor_id = a.id
       INNER JOIN livros_generos as lg
        ON l.id = lg.livro_id
       INNER JOIN generos as g
        ON lg.genero_id = g.id;
        
-- Traz o nome e o livro cadatrado naquele id, separados por linha
SELECT g.*, l.titulo as livro FROM generos as g
       INNER JOIN livros_generos as lg
        ON g.id = lg.genero_id
       INNER JOIN livros as l
        ON lg.livro_id = l.id;

-- Traz nome, total de livros e quais livros estão cadastrados no genero na mesma linha
SELECT 
    g.id,
    g.nome,
    COUNT(l.id) AS total_livros,
    GROUP_CONCAT(l.titulo SEPARATOR ', ') AS livros
FROM generos AS g
LEFT JOIN livros_generos AS lg ON g.id = lg.genero_id
LEFT JOIN livros AS l ON lg.livro_id = l.id
GROUP BY g.id, g.nome;

-- Somente nome e total de livros
SELECT 
    g.id,
    g.nome,
    COUNT(lg.livro_id) AS total_livros
FROM generos AS g
LEFT JOIN livros_generos AS lg ON g.id = lg.genero_id
GROUP BY g.id, g.nome;        


-- Traz o id, o livro, o usuario e as datas de empréstimo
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
