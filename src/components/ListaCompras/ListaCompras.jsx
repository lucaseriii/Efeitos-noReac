import React, { useState } from "react";

function ListaCompras() {
  const [Compra, setCompra] = useState([]); // lista de itens
  const [novoCompra, setnovoCompra] = useState(""); // valor digitado no input

  // Função para adicionar novo item
  const adicionarCompra = () => {
    if (novoCompra.trim() === "") return; // evita adicionar vazio
    setCompra([...Compra, novoCompra]); // adiciona novo item na lista
    setnovoCompra(""); // limpa o input
  };

  return (
    <div>
      <h2>Lista de Compras</h2>

      <input
        type="text"
        value={novoCompra}
        onChange={(e) => setnovoCompra(e.target.value)}
        placeholder="Digite um item"
      />

      <button onClick={adicionarCompra}>Adicionar</button>

      <p>Total de itens: {Compra.length}</p> {/* aqui mostramos a contagem */}

      <ul>
        {Compra.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaCompras;
