// ===============================
// IA Simples para Estudos
// ===============================

// Captura elementos
const inputPergunta = document.getElementById("pergunta");
const botao = document.querySelector(".btn button");
const boxDisplay = document.querySelector(".box-display");

// Evento de clique no botão
botao.addEventListener("click", () => {
    const pergunta = inputPergunta.value.trim();

    if (pergunta === "") {
        mostrarResposta("Por favor, digite uma pergunta para continuar.");
        return;
    }

    const resposta = gerarResposta(pergunta);
    mostrarResposta(resposta);
});

// Pressionou ENTER? Funciona também!
inputPergunta.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        botao.click();
    }
});

// ===============================
// Função principal da IA
// ===============================
function gerarResposta(pergunta) {
    const p = pergunta.toLowerCase();

    // ===============================
    // RESPOSTAS DIRETAS
    // ===============================

    // HTML
    if (p.includes("html")) 
        return "HTML define a estrutura da página usando elementos como títulos, parágrafos, imagens, links e muito mais.";

    // CSS
    if (p.includes("css")) 
        return "CSS controla o visual da página: cores, tamanhos, espaçamento, animações e responsividade.";

    // JavaScript
    if (p.includes("javascript") || p.includes("js"))
        return "JavaScript adiciona interatividade ao site: eventos, animações, requisições e manipulação do DOM.";

    // Lógica
    if (p.includes("logica") || p.includes("lógica"))
        return "Lógica de programação organiza passos para resolver problemas. JS usa lógica em funções, condições e loops.";

    // PHP
    if (p.includes("php"))
        return "PHP é usado no Back-End para criar sistemas, logins, APIs e comunicação com banco de dados.";

    // MySQL
    if (p.includes("mysql") || p.includes("banco") || p.includes("sql"))
        return "MySQL é um banco de dados relacional usado com SQL para armazenar e consultar informações.";

    // GitHub
    if (p.includes("github"))
        return "GitHub é a plataforma onde armazenamos e versionamos códigos usando Git.";

    // API
    if (p.includes("api"))
        return "API permite comunicação entre sistemas enviando e recebendo informações.";

    // Saudações
    if (p.includes("oi") || p.includes("olá") || p.includes("ola"))
        return "Olá! Como posso te ajudar hoje?";

    // Como usar a IA
    if (p.includes("como usar"))
        return "Digite sua pergunta no campo e clique em Enter. Simples assim!";

   // -----------------------------
// PERGUNTAS SOBRE FRONT-END
// -----------------------------

// O que é Front-End
if (p.includes("frontend") || p.includes("front-end") || p.includes("o que é front"))
    return "Front-End é a parte visual de um site, tudo o que o usuário vê e interage: layouts, botões, textos, cores e animações.";

// O que faz um Front-End
if (
    p.includes("o que faz um front") ||
    p.includes("o que faz um front-end") ||
    p.includes("função do front") ||
    p.includes("função do front-end")
)
    return "O Desenvolvedor Front-End cria interfaces, cuida do design responsivo, acessibilidade, interatividade e integração com APIs.";


// O que estudar para ser Front-End
if (
    p.includes("o que estudar para ser front") ||
    p.includes("o que estudar para ser front-end") ||
    p.includes("como ser front") ||
    p.includes("como ser front-end") ||
    p.includes("o que aprender front") ||
    p.includes("estudar para front") ||
    p.includes("estudar para front-end")
)
    return "Para ser Front-End você deve estudar: HTML5, CSS3, JavaScript, responsividade, acessibilidade, Git/GitHub, consumo de APIs e boas práticas de UI/UX.";


// Tecnologias Front-End
if (
    p.includes("linguagens do front") ||
    p.includes("linguagens do front-end") ||
    p.includes("tecnologias do front") ||
    p.includes("tecnologias do front-end") ||
    p.includes("ferramentas do front") ||
    p.includes("ferramentas do front-end")
)
    return "As principais tecnologias do Front-End são: HTML5, CSS3, JavaScript e ferramentas como React, Vue ou Next.js (apenas depois do básico).";


// Responsividade
if (
    p.includes("responsividade") ||
    p.includes("site responsivo") ||
    p.includes("responsivo")
)
    return "Responsividade é fazer o site se adaptar automaticamente a telas de celular, tablet e computador usando media queries, Flexbox e CSS Grid.";


// Interatividade no Front-End
if (
    p.includes("interatividade") ||
    p.includes("função do javascript no front") ||
    p.includes("função do javascript no front-end") ||
    p.includes("javascript no front") ||
    p.includes("javascript no front-end")
)
    return "No Front-End, o JavaScript cria interatividade: cliques, animações, manipulação do DOM, formulários dinâmicos, menus e comunicação com back-end.";


    // Back-end
    if (p.includes("backend") || p.includes("back-end") || p.includes("o que é back"))
        return "Back-End é a parte do sistema que roda no servidor: lógica, banco de dados, APIs e segurança.";

    // O que faz um Back-End
    if (p.includes("o que faz um back") || p.includes("função do back"))
        return "O Back-End cria a lógica do sistema, autenticação, banco de dados e envia dados para o Front-End.";

    // Tecnologias Back-End
    if (p.includes("linguagens do back") || p.includes("tecnologias do back"))
        return "As principais tecnologias do Back-End são PHP, Node.js, Python, Java, C# e Ruby.";

    // FullStack
    if (p.includes("o que é fullstack") || p.includes("full stack"))
        return "FullStack é quem trabalha com Front-End e Back-End.";

    if (p.includes("o que faz um fullstack") || p.includes("função do full"))
        return "FullStack cria interface, servidor, lógica de negócio, banco de dados e APIs.";

    if (p.includes("o que estudar para ser fullstack") || p.includes("como virar fullstack"))
        return "Para ser FullStack estude: HTML, CSS, JavaScript, PHP ou Node, MySQL e APIs.";

    if (p.includes("vantagens do fullstack"))
        return "FullStack entende todo o sistema, tem mais oportunidades e mais flexibilidade no mercado.";

    if (p.includes("fullstack ganha mais") || p.includes("salário fullstack"))
        return "Em geral, FullStack ganha mais, mas depende da experiência e da empresa.";

    // ===============================
    // FALLBACK INTELIGENTE
    // ===============================

    const sugestoes = [
        { palavra: ["html", "tag", "estrutura"], resposta: "Sua pergunta parece relacionada a HTML. Exemplo: 'Como usar uma tag?'" },
        { palavra: ["css", "estilo", "layout"], resposta: "Isso pode estar ligado a CSS. Exemplo: 'Como funciona o Flexbox?'" },
        { palavra: ["javascript", "js", "função"], resposta: "Isso parece ser sobre JavaScript. Exemplo: 'Como criar uma função?'" },
        { palavra: ["php", "servidor", "backend"], resposta: "Acho que você quis perguntar algo de Back-End/PHP. Exemplo: 'Como conectar PHP com MySQL?'" },
        { palavra: ["sql", "mysql", "dados"], resposta: "Esse tema parece de banco de dados. Exemplo: 'Como criar uma tabela no MySQL?'" },
        { palavra: ["full"], resposta: "Talvez seja sobre FullStack. Exemplo: 'O que estudar para ser FullStack?'" }
    ];

    for (let item of sugestoes) {
        for (let termo of item.palavra) {
            if (p.includes(termo)) {
                return item.resposta;
            }
        }
    }

    // Fallback final
    return "Ainda não aprendi isso 😅. Tente reformular sua pergunta ou pergunte sobre HTML, CSS, JavaScript, PHP, MySQL ou FullStack.";
}

// ===============================
// Exibe a resposta na tela
// ===============================
function mostrarResposta(texto) {
    boxDisplay.innerHTML = `<p>${texto}</p>`;
}
