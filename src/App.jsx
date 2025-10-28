import Front from "./Component/Front/Front"
import { useState } from "react" 
import GamePlay from "./Component/GamePage/GamePlay";
const App = () => {
  const [isGamestart , setIsGamestart] = useState(false);
  const TOGGLEGAMEPLAY = () => {
    setIsGamestart((prev) => !prev)
  }
  return (
  <>
  {
    isGamestart ? <GamePlay/> : <Front Toggle = {TOGGLEGAMEPLAY}/>

  }
  </>
  )
}

export default App
