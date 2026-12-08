import {useState} from 'react'

// useState = hooks (como gerancia estados)

//sempre que vamos alterar o valor de algo = useState
// apenas leitura = var, state

const UseStateComponent = () => {
    //variavel de consulta, e uma de alteração e incia o hook
    const [count, setCount] = useState(0)

    const increment = () =>{
        setCount((prevCount) => prevCount + 1)
        // setCount(Count + 1)
        console.log(count)
    }

    const [user, setUser] = useState({
        name: "Ana",
        age: 25,
        hoobies: ["Leitura", "Programação"]
    })

    const aniversario = () =>{
        setUser((prevUser) => ({
            ...prevUser,
            age: prevUser.age + 1
        }))
    }

  return (
    <div>

        <h2>Contador</h2>
        <p>Você Clicou {count} vezes</p>
        <button onClick={increment}>Incrementar</button>

        <p>Nome: {user.name} e idade: {user.age}</p>
        <button onClick={aniversario}>Aniversário</button>
    </div>
  )
}

export default UseStateComponent