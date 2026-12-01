const form = document.getElementById("form");
const entrada = document.getElementById("entrada");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const botaoLimpar = document.getElementById("limpar");
const botoesFiltro = document.querySelectorAll(".filtro");

let tarefas = carregar();
let filtroAtual = "todas";

function carregar(){
    try {
        return JSON.parse(localStorage.getItem("tarefas")) || [];
    } catch {
        return [];
    }
}

function salvar(){
    try{
        localStorage.setItem("tarefas", JSON.stringify(tarefas));
    } catch {}
}

function adicionar(texto){
    tarefas.push({ id: Date.now(), texto, concluida: false});
    salvar();
    render();
}

function alterar(id){
    const tarefa = tarefas.find((t) => t.id === id);
    if (tarefa) tarefa.concluida = !tarefa.concluida;
    salvar();
    render();
}

function excluir(id){
    tarefas = tarefas.filter((t) => t.id !== id);
    salvar();
    render();
}

function visiveis(){
    if (filtroAtual === "pendentes") return tarefas.filter((t) => !t.concluida);
    if (filtroAtual === "concluidas") return tarefas.filter((t) => t.concluida);
    return tarefas;
}

function render(){
    lista.innerHTML = "";
    const itens = visiveis();

    if(itens.length === 0) {
        const vazio = document.createElement("li");
        vazio.className = "vazio";
        vazio.textContent = "Nenhhuma tarefa por aqui. Adicione uma tarefa.";
        lista.appendChild(vazio);
    }

    itens.forEach((tarefa) => {
        const li = document.createElement("li");
        li.className = "item" + (tarefa.concluida ? " concluida" : "");

        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tarefa.concluida;
        check.setAttribute("aria-label", "Concluir: " + tarefa.texto);
        check.addEventListener("change", () => alterar(tarefa.id));

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;

        const apagar = document.createElement("button");
        apagar.className = "excluir";
        apagar.type = "button";
        apagar.textContent = "x";
        apagar.setAttribute("aria-label", "Excluir: " + tarefa.texto);
        apagar.addEventListener("click", () => excluir(tarefa.id));

        li.append(check, texto, apagar);
        lista.appendChild(li);
    });

    const pendentes = tarefas.filter((t) => !t.concluida).length;
    contador.textContent = pendentes === 1 ? "1 tarefa pendete" : pendentes + " tarefas pendentes";
    botaoLimpar.hidden = !tarefas.some((t) => t.concluida);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = entrada.value.trim();
    if (!texto) return;
    adicionar(texto);
    entrada.value = "";
    entrada.focus();
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtroAtual = botao.dataset.filtro;
    botoesFiltro.forEach((b) => b.classList.toggle("ativo", b === botao));
    render();
  });
});

botaoLimpar.addEventListener("click", () => {
    tarefas = tarefas.filter((t) => !t.concluida);
    salvar();
    render();
});

render();