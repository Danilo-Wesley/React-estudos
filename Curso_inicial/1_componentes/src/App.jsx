//Componente Pai
import './App.css'

//Importar o componente filho 
import FunctionalComponent from './components/FunctionalComponent'
import ClassComponent from './components/ClassComponent'
import PropsExample from './components/PropsExample'

function App() {

  return (
    <>
      <div id='center'>
        <h1>Hello world React</h1>

        {/* Utilizando o componente importado no JSX */}

        <FunctionalComponent />
        <ClassComponent />
        <PropsExample nome="Danilo" idade={20}/>
        
      </div>
    </>
  )
}

export default App
