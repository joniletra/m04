
import { useState, useEffect } from "react";

function App() {
    const [utilizadores, setUtilizadores] = useState([]);
    const [estado, setEstado] = useState("loading");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(resposta => {
                if (!resposta.ok) {
                    throw new Error("Erro na API");
                }
                return resposta.json();
            })
            .then(dados => {
                // Dados fictícios portugueses para apresentação
                const nomes = [
                    "João Silva",
                    "Pedro Santos",
                    "Ana Ferreira",
                    "Maria Oliveira",
                    "Miguel Costa",
                    "Inês Rodrigues",
                    "Tiago Martins",
                    "Sofia Almeida",
                    "Rafael Pereira",
                    "Beatriz Sousa"
                ];

                const utilizadoresPT = dados.map((utilizador, i) => ({
                    id: utilizador.id,
                    name: nomes[i],
                    email: "utilizador" + (i + 1) + "@exemplo.com"
                }));

                setUtilizadores(utilizadoresPT);
                setEstado("success");
            })
            .catch(() => {
                setEstado("error");
            });
    }, []);

    return (
        <div>
            <h1>Exercício 06 - useEffect</h1>
            <h2>Lista de Utilizadores</h2>

            {estado === "loading" && <p>A carregar...</p>}

            {estado === "error" && (
                <p>Erro ao carregar utilizadores.</p>
            )}

            {estado === "success" && (
                <ul>
                    {utilizadores.map(utilizador => (
                        <li key={utilizador.id}>
                            {utilizador.name} - {utilizador.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default App;
