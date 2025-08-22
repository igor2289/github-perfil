import styles from './Perfil.module.css'

const Perfil = ({nomeDoUsuario}) => {
    return (
        <header className={styles.header}>
            <img className={styles.avatar} src={"https://avatars.githubusercontent.com/u/191272162?s=400&u=fccaf1896d0dddaba0c5558b4a76e8f978634806&v=4"} />
            <h1 className={styles.name}>{nomeDoUsuario}</h1>
        </header>
    )
}

export default Perfil