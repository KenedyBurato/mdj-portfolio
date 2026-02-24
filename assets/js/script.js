const input = document.getElementById("input");
const button = document.getElementById("button");
const lista = document.getElementById("lista");

button.addEventListener("click", () => {
    const valor = input.value.trim();

    if (valor === "") return;

    const itemLista = document.createElement ('li');
    itemLista.textContent = valor;

    itemLista.addEventListener("click", ()=> {
        itemLista.classList.toggle ("concluida");
    });


    lista.appendChild(itemLista);

    input.value = "";
    
        
});

