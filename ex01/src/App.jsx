
function Header() {
    return <h1>O Meu Primeiro Site React</h1>;
}

function Navigation() {
    return (
        <nav>
            <a href="#inicio">Início</a> |
            <a href="#sobre"> Sobre</a> |
            <a href="#contactos"> Contactos</a>
        </nav>
    );
}

function Main() {
    return (
        <main>
            <h2 id="inicio">Bem-vindo!</h2>
            <p>Esta é a minha primeira aplicação React.</p>

            <h2 id="sobre">Sobre</h2>
            <p>Estou a aprender a criar componentes React.</p>

            <h2 id="contactos">Contactos</h2>
            <p>Exemplo de uma secção de contactos.</p>
        </main>
    );
}

function Footer() {
    return <footer>Programação Web - Módulo 04</footer>;
}

function App() {
    return (
        <div>
            <Header />
            <Navigation />
            <Main />
            <Footer />
        </div>
    );
}

export default App;
