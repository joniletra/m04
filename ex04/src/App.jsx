
import { useState } from "react";

function App() {
    // Contador
    const [contador, setContador] = useState(0);

    // Lista dinâmica
    const [lista, setLista] = useState([]);
    const [texto, setTexto] = useState("");

    function adicionar() {
        if (texto.trim() !== "") {
            setLista([...lista, texto]);
            setTexto("");
        }
    }

    function remover(indice) {
        setLista(lista.filter((item, i) => i !== indice));
    }

    return (
        <div>
            <h1>Exercício 04 - State</h1>

            <h2>Contador</h2>
            <p>Valor: {contador}</p>

            <button onClick={() => setContador(contador + 1)}>
                Aumentar
            </button>

            <button onClick={() => setContador(contador - 1)}>
                Diminuir
            </button>

            <h2>Lista Dinâmica</h2>

            <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escreve um item"
            />

            <button onClick={adicionar}>Adicionar</button>

            <ul>
                {lista.map((item, indice) => (
                    <li key={indice}>
                        {item}
                        {" "}
                        <button onClick={() => remover(indice)}>
                            Remover
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
