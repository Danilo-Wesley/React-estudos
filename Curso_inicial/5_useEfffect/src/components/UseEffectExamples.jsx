import {useState, useEffect} from 'react'

const UseEffectExamples = () => {

    //sem depedências (sempre q renderizar algo)
    useEffect(() => {
        console.log("Rodou useEffect 1")
    })

    // com depedências vazias / array de dep. vazio (roda sempre q a pagina carregar)
    useEffect(() => {
        console.log("Rodou o E2")
    }, [])
    
    // ativa a re-redenrização
    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(0)

    // com depedências (so roda quando a dependendia muda no caso o contador)
    useEffect(() => {
        console.log("Rodou E3")
    }, [count])


  return (

    <div>
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>Aumentar contagem</button>
        <button onClick={() => setCount2(count2 + 1)}>Aumentar contagem</button>
    </div>
  )
}

export default UseEffectExamples