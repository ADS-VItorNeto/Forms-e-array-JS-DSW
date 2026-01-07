const produtos = [
{ id: 1, nome: 'Notebook Gamer', categoria: 'Eletrônicos', preco: 4500 },
{ id: 2, nome: 'Cadeira de Escritório', categoria: 'Móveis', preco: 1200 },
{ id: 3, nome: 'Mouse sem fio', categoria: 'Eletrônicos', preco: 150 },
{ id: 4, nome: 'Mesa de Jantar', categoria: 'Móveis', preco: 2500 },
{ id: 5, nome: 'Teclado Mecânico', categoria: 'Eletrônicos', preco: 450 }
];

function renderizarProdutos(produtos){
 const containerProdutos = document.querySelector('#container-produtos')
 const htmlProdutos = produtos.map(produto => `
    <div class="card-produto">
    <h2>${produto.nome}</h2>
    <h3>Categoria: ${produto.categoria}</h3>
    <p>Preço: R$ ${produto.preco}</p>
    </div>
`);
containerProdutos.innerHTML = htmlProdutos.join('');
}

renderizarProdutos(produtos);

const forms = document.querySelector('#form-busca');
const inputBusca = document.querySelector('#campo-busca');

forms.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const termoBusca = inputBusca.value.toLowerCase();

    const produtosFiltrados = produtos.filter(produto => {
        const nomeProduto = produto.nome.toLowerCase();
        return nomeProduto.includes(termoBusca);
})
    

renderizarProdutos(produtosFiltrados)
});
