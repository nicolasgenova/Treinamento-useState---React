// Aula 5: Criando nosso componente
/* import { Header } from './components/header'
import { Aluno } from './components/aluno' */
import { useState } from 'react'
export default function App(){
  
    /* <div>
      <Header title="Curso React + TypeScript"/>

      <Aluno nome ="Nicolas" idade={20}/>
    </div> */

    interface InfoAlunoProps{
      nome: string
      idade: string
    }

    const [inputNome, setInputNome] = useState("")
    const [inputIdade, setInputIdade] = useState("")
    const [infoAluno, setInfoAluno] = useState<InfoAlunoProps>()
    const [contador, setContador] = useState(0)

    function mostrarAluno(){
      setInfoAluno({
        nome: inputNome,
        idade: inputIdade
      })
    }

    function adicionar(){
      setContador(contador+1)
    }

    function subtrair(){
      if(contador === 0){
        return;
      }
      setContador(contador-1)
    }

  return(
    <div>
      <h1>
        Conhecendo useState
      </h1>

      <input className='nome'
        placeholder="Digite o nome"
        value={inputNome}
        onChange={ (e) => setInputNome(e.target.value)}
      />

      <br/><br/>

      <input className='idade'
        placeholder="Digite a idade"
        value={inputIdade}
        onChange={ (e) => setInputIdade(e.target.value)}
      />

      <br/><br/>

      <button onClick={mostrarAluno}>
        Mostrar Aluno
      </button>

      <hr/>

      <h3>
        Bem Vindo: {infoAluno?.nome} {infoAluno?.idade}
      </h3>

      <hr/>
      <br/><br/>

      <h1>
        Contador com useState
      </h1>
      <button onClick={subtrair}> - </button>
      {contador}
      <button onClick={adicionar}> + </button>
      
    </div>

  )
}
