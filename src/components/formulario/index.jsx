import { useState, useEffect } from "react"

const Formulario = () => {

    const [materiaA, setMateriaA] = useState(0)
    const [materiaB, setMateriaB] = useState(0)
    const [materiaC, setMateriaC] = useState(0)
    const [nome, setNome] = useState("")

    useEffect(() => {
        console.log("O componente iniciou");

        return () => {
            console.log("o componente finalizou")
        }
    }, []);

    useEffect(() => {
        console.log("O nome passou a ser:", nome);
    }, [nome]);

    const alteraNome = (evento) => {
       
            setNome(evento.target.value);
    }

    useEffect(() => {
        console.log("A matéria A mudou para:", materiaA);
    }, [materiaA])

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC
        const media = soma /3;


        if (media>= 7) {
            return (
                <p>
                    Parabéns {nome}! Você foi aprovado!!
                </p>
            )
        } else {
            return (
                <p>
                    Que pena, {nome}.Você foi reprovado!
                </p>
            )
        }
    }

    return (
        <form>
            <ul>
                {[1,2,3,4,5].map(item => (
                    <li key={item}>{item}</li>
                ))}
            </ul>

        <input type="text" placeholder="Nome" onChange={alteraNome} />
        <input type="number" placeholder="Nota matéria A" onChange={({target}) => setMateriaA(parseInt(target.value))}/>
        <input type="number" placeholder="Nota matéria B" onChange={({target}) => setMateriaB(parseInt(target.value))}/>
        <input type="number" placeholder="Nota matéria C" onChange={({target}) => setMateriaC(parseInt(target.value))}/>
        {renderizaResultado()}
    </form>
    )
}

export default Formulario