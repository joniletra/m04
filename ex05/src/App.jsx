
import { useState } from "react";

function App() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    function registar(e) {
        e.preventDefault();

        setErro("");
        setSucesso("");

        if (nome.trim() === "") {
            setErro("O nome é obrigatório.");
        }
        else if (!email.includes("@") || !email.includes(".")) {
            setErro("O email é inválido.");
        }
        else if (password.length < 6) {
            setErro("A password deve ter pelo menos 6 caracteres.");
        }
        else {
            setSucesso("Registo efetuado com sucesso!");
        }
    }

    return (
        <div>
            <h1>Exercício 05 - Formulário de Registo</h1>

            <form onSubmit={registar}>
                <label>Nome:</label>
                <input
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <label>Email:</label>
                <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Password:</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Registar</button>
            </form>

            <p style={{ color: "red" }}>{erro}</p>
            <p style={{ color: "green" }}>{sucesso}</p>
        </div>
    );
}

export default App;
