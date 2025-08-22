import { useEffect, useState } from "react"
import styles from './repoList.module.css'

const RepoList = ({ nomeUsuario }) => {
    
    const [repos, setRepos] = useState([])
    const [estaCarregando, setEstaCarregando] = useState(true)

    useEffect(() => {
        fetch('https://api.github.com/users/igor2289/repos')
        .then(res => res.json())
        .then(resJson => {
            setTimeout(() => {
                setEstaCarregando(false)
                setRepos(resJson)
            }, 3000)  
            console.log(resJson)
        })
    }, [])

    return (
        <>
        <div>
        {estaCarregando && (
            <h1>Carregando...</h1>
        )}
        <ul className={styles.list}>
            {repos.map( ({id, name, language, html_url}) => (
                <li className={styles.listItem} key={id}>
                    <div className={styles.itemName}>
                        <b>Nome:</b>
                         {name}
                    </div>
                    <div className={styles.itemLanguage}>
                <b>Linguagem:</b> {language}
                    </div>
                    <a target="_blank" className={styles.itemLink} href={html_url}>Visitar no Github</a><br />
                </li>
            ))}
            <li>Repositório</li>
        </ul>
        </div>
        </>
    )
}

export default RepoList