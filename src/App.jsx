import Perfil from "./components/perfil"
import Formulario from "./components/formulario"
import { useState } from "react"
import RepoList from "./components/repoList"

  function App() {
    const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true)
  return(
    <>
    <Perfil nomeDoUsuario = "igor2289" />
    <RepoList />
{formularioEstaVisivel && ( 
      <Formulario />
)}
    <button type="button" onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)}>Toggler button</button>
    </> 
  )
}

export default App
