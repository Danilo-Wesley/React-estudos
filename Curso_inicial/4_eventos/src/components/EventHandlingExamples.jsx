import {useState} from 'react'

function EventHandlingExamples() {

    const handleClick = () =>{
        alert("Testando")
    }

    const handleGreet = (name) => {
        alert(`Olá ${name}`)
    }

    const [name, setName] = useState("")

    const handleSubmit = (e) => {

        e.preventDefault()

        alert(`Enviado ${name}`)
    }

  return (
    <div>

    <button onClick={() => alert("aoba")}>Clique aqui</button>
    <br />
    <br />
    <button onClick={handleClick}>Clique aqui 2 </button>
    <br />
    <button onClick={() => handleGreet("Ana")}>Dizer olá Ana</button>
    <button onClick={() => handleGreet("Pedro")}>Dizer olá Pedro</button>

    <br />

    <form onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="submit" value="Enviar" />
    </form>


    </div>
  )
}

export default EventHandlingExamples