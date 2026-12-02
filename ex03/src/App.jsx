
// Cabeçalho
function Header() {
    return <h1>Loja de Futebol</h1>;
}

// Cartão de produto
function ProductCard({ name, price, image }) {
    return (
        <div className="card">
            <img src={image} alt={name} />
            <h2>{name}</h2>
            <p>Preço: {price}€</p>
        </div>
    );
}

// Lista de produtos
function ProductList() {
    const produtos = [
        { id: 1, name: "Chuteiras Nike", price: 120, image: "/imagens/nike.jpg" },
        { id: 2, name: "Chuteiras Adidas", price: 100, image: "/imagens/adidas.jpg" },
        { id: 3, name: "Bola de Futebol", price: 35, image: "/imagens/bola.jpg" }
    ];

    return (
        <div className="produtos">
            {produtos.map(produto => (
                <ProductCard
                    key={produto.id}
                    name={produto.name}
                    price={produto.price}
                    image={produto.image}
                />
            ))}
        </div>
    );
}

// Rodapé
function Footer() {
    return <footer>Programação Web - Módulo 04</footer>;
}

// Componente principal
function App() {
    return (
        <div>
            <Header />
            <ProductList />
            <Footer />
        </div>
    );
}

export default App;
