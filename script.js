const input = document.getElementById("inputTarefa");
const list = document.getElementById("lista");
const titulo = document.getElementById("teste");

const tasks = [];

function mudarNome() {
    const nome = prompt("Digite o seu nome: ")
    titulo.textContent = `Fala ${nome}, seu Corno`;
}

function render(){
     tasks.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    })
}

function addList() {
    const task = input.value.trim();

    if (!task){
        alert("Digite uma tarefa para adiciona-la");
        return;
    }

    tasks.push(task);
    const li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);

    input.value = "";
    console.log(tasks)
    
}

function removeTask() {
    if (tasks.length <= 0){
        alert("Não há itens para remover!");
        return;
    }

    const x = parseInt(prompt("Qual item você deseja excluir da lista? ex.: 1...") - 1)
    
    if(isNaN(x) || x < 0 || x >= tasks.length){
        alert("Número inválido!")
        return;
    }

    tasks.splice(x, 1);

    list.innerHTML = "";

    render();

    console.log(tasks)
    
}


document.getElementById("name").addEventListener("click", mudarNome);
document.getElementById("add").addEventListener("click", addList);
document.getElementById("remove").addEventListener("click", removeTask);