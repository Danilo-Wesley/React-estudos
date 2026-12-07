import React from 'react'

const JsxExamples = ({idade}) => {

    const userName = "Carlos"

    const user = {
        name: "Ana",
        lastName: "Souza"
    }

    function saudacao(nome, sobrenome){
        return `Olá ${nome} ${sobrenome}`
    }

    const userIsLoggedIn = false

    const funcaoDoUsuario = "admin"

    const Users = [
        {id: 1, name: "João"},
        {id: 2, name: "Pedro"},
        {id: 3, name: "Maria"}
    ]

  return (
    <div>
        {/* Básico */}
        <h2>Conteúdo que o usuário há de ver</h2>

        <p>O nome do usuário é: {userName}</p>

        <p>Usuário: {user.name} {user.lastName}</p>

        <p>{2 + 2}</p>

        <p>{saudacao(user.name, user.lastName)}</p>
        <p>{saudacao("Danilo", "")}</p>
        {/* Diferenças do HTML */}

        <div className="alguma-coisa">Este Cara</div>

        <button onClick={() => alert("Teste")}>Alerta</button>

        <input type="text" placeholder='Digite Algo' />

        {/* Renderização Condicional */}

        {userIsLoggedIn? (<p>Caso está logado</p>): (<p>Caso NÃO está logado</p>)}

        <p>
            {funcaoDoUsuario === "admin" && "você é um admin"}
        </p>

        {/* Renderização de Listas */}

        <div>
            <ul>
                {Users.map((user) => (
                    <li key={user.id}>
                        {user.id} - {user.name} 
                    </li>
                ))}
            </ul>
        </div>

    </div>

  )
}

export default JsxExamples