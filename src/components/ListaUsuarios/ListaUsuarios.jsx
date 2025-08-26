import { useState, useEffect } from "react";

export default function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);

  async function buscarUsuarios() {
    const resposta = await fetch("https://api.github.com/users");
    const dados = await resposta.json();
    setUsuarios(dados); // atualiza o estado com os dados da API
  }

  // useEffect roda só uma vez, ao carregar o componente
  useEffect(() => {
    buscarUsuarios();
  }, []); 
  // [] significa: execute apenas quando o componente montar

  return (
    <div>
      <h1>Usuários do GitHub</h1>
      <ul>
        {usuarios.map((user) => (
          <li key={user.id} style={{ marginBottom: "20px" }}>
            <p>{user.login}</p>
            <img 
              src={user.avatar_url} 
              alt={user.login} 
              width="100" 
              style={{ borderRadius: "50%" }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
