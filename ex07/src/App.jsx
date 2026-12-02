
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";

// Lista de produtos
const produtos = [
    { id: 1, nome: "Chuteiras Nike", preco: 220, imagem: "/imagens/nike.jpg" },
    { id: 2, nome: "Chuteiras Adidas", preco: 200, imagem: "/imagens/adidas.jpg" },
    { id: 3, nome: "Bola de Futebol", preco: 20, imagem: "/imagens/bola.jpg" }
];

// Página inicial
function Inicio() {
    return <h2>Bem-vindo à Loja de Futebol!</h2>;
}

// Lista de produtos
function Produtos() {
    return (
        <div>
            <h2>Produtos</h2>

            {produtos.map(produto => (
                <div key={produto.id}>
                    <img src={produto.imagem} alt={produto.nome} />

                    <p>
                        <Link to={"/products/" + produto.id}>
                            {produto.nome}
                        </Link>
                    </p>
                </div>
            ))}
        </div>
    );
}

// Detalhes de um produto
function Detalhes() {
    const { id } = useParams();
    const produto = produtos.find(p => p.id === Number(id));

    if (!produto) {
        return <p>Produto não encontrado.</p>;
    }

    return (
        <div>
            <h2>{produto.nome}</h2>
            <img src={produto.imagem} alt={produto.nome} />
            <p>Preço: {produto.preco}€</p>
            <Link to="/products">Voltar aos produtos</Link>
        </div>
    );
}

// Página de contactos
function Contactos() {
    return (
        <div>
            <h2>Contactos</h2>
            <p>Email: contacto@example.com</p>
        </div>
    );
}

// Página sobre
function Sobre() {
    return (
        <div>
            <h2>Sobre</h2>
            <p>Esta é uma loja de artigos de futebol.</p>
        </div>
    );
}

// Componente principal
function App() {
    return (
        <BrowserRouter>
            <h1>Loja de Futebol</h1>

            <nav>
                <Link to="/">Início</Link> |{" "}
                <Link to="/products">Produtos</Link> |{" "}
                <Link to="/contact">Contactos</Link> |{" "}
                <Link to="/about">Sobre</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/products" element={<Produtos />} />
                <Route path="/products/:id" element={<Detalhes />} />
                <Route path="/contact" element={<Contactos />} />
                <Route path="/about" element={<Sobre />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
