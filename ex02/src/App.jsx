
function ProductCard({ name, price, category, image }) {
    return (
        <div className="card">
            <img src={image} alt={name} />
            <h2>{name}</h2>
            <p>Preço: {price}€</p>
            <p>Categoria: {category}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Loja de Futebol</h1>

            <div className="produtos">
                <ProductCard
                    name="Chuteiras Nike"
                    price={220}
                    category="Chuteiras"
                    image="/imagens/nike.jpg"
                />

                <ProductCard
                    name="Chuteiras Adidas"
                    price={190}
                    category="Chuteiras"
                    image="/imagens/adidas.jpg"
                />

                <ProductCard
                    name="Bola de Futebol"
                    price={20}
                    category="Bolas"
                    image="/imagens/bola.jpg"
                />
            </div>
        </div>
    );
}

export default App;
