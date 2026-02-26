// Função para exibir todos os produtos com seus valores com a função ForEach

const list = document.querySelector("ul")
const buttonShowAll = document.querySelector(".showAll")
const buttonDescontoMap = document.querySelector(".descontoMap")
const buttonTotalPrice = document.querySelector(".totalPrice")
const buttoonFilter = document.querySelector(".filterAll")


// Função para ao clicar no botão Mostrar tudo, mostrar todos os produtos do menu utilizando a função ForEach.

function showAll() {
    let myList = " ";
    menuOptions.forEach(product => {
        myList = myList + `
    <li>
                <img class="imagens" src=${product.src}>
                <p>${product.name}</p>
                <p class="price">R$ ${product.price.toFixed(2)}</p>

     </li>
    `
    })
    list.innerHTML = myList


}

// Função para ao clicar no botão Mapear, mostrar os produtos com desconto de 10% utilizando a função Map.

function descontoMap() {
    // O map gera o array de strings, e o join('') as une sem separadores
    const novoHTML = menuOptions.map(product => `
        <li>
            <img class="imagens" src="${product.src}">
            <p>${product.name}</p>
            <p class="price">R$ ${(product.price * 0.9).toFixed(2)}</p>
        </li>
    `).join(''); // Une tudo em uma string limpa

    // Substitui o conteúdo atual, evitando duplicatas

    list.innerHTML = novoHTML;
}

// Função para ao clicar no botão Somar tudão, mostrar o valor total de todos os produtos utilizando a função Reduce.

function totalPrice() {
    const total = menuOptions.reduce((acc, product) => acc + product.price, 0);

    list.innerHTML =
        `<li>
            <p>Valor total de todos os produtos é:</p>
            <p R$ class= "price">R$ ${total.toFixed(2)}</p>
     
        </li>`

}
// Função para ao clicar no botão Filtrar, mostrar apenas os produtos veganos.

function filterAll() {
    const veganProducts = menuOptions.filter(product => product.vegan).map(product => `
        <li>
            <img class="imagens" src="${product.src}">
            <p>${product.name}</p>
            <p class="price">R$ ${product.price.toFixed(2)}</p>
        </li>
    `).join(''); // Une tudo em uma string limpa
        
        list.innerHTML = veganProducts;
       
}


buttonShowAll.addEventListener("click", showAll) // Execultar a função showAll, mas caso clicar de novo, não pode repetir os produtos.
buttonDescontoMap.addEventListener("click", descontoMap) // Execulta a função Map, fazendo um desconto de 10% em cada valor do menu.
buttonTotalPrice.addEventListener("click", totalPrice) // Execulta a função Reduce, somando todos os valores do menu.
buttoonFilter.addEventListener("click", filterAll) //Execulta a função Filter, mostrando apenas os produtos veganos do menu.


