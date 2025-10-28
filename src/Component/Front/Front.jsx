
import styles from "./Front.module.css"
const Front = ({Toggle}) => {
  return (
   <main className={styles.main}>
    <div className={styles.diceimg}>
    <img   src='/Images/dice-img.jpeg' alt='dice images'/>
    </div>
    <div className={styles.para}>
      <h1>
        DICE GAME
      </h1>
      <button
      onClick={Toggle}
      >
        play game
      </button>

    </div>
   </main>
  )
}

export default Front
