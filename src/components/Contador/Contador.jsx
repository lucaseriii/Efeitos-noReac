
import React, { useState } from "react";
function Contador() {
    const [contador, setContador] = useState(0)
    const [nome, setNome] = useState(" ")

    return (
        <div>
        <h2>contador:{contador}</h2>
        <button onClick={() => setContador(contador + 1 )}>Adicionar</button>
        <button onClick={() => setContador(contador - 1 )}>Remover</button>
        <button onClick={() => setContador(0)}>Resete</button>

        <h2>nome :{nome}</h2>
        <button onClick={() => setNome(nome== 'joão' ? 'Maria':"joão")}>mudar</button>
        </div >
    );
}
export default Contador;

