import NumberSelector from "../NumberSelector"
import RoleDice from "../RoleDice"
import ScoreCount from "../ScoreBoard/Score"
import styled from "styled-components"
import { useState } from "react"
import Button from "../../Button/Button"
const GamePlay = ({text}) => {
  const [score , setScore] = useState(8)
  const [selectnum , setSelectnum] = useState();
  const [rolldice , setRolldice] = useState(1);
  const [error , setError]  = useState();

  
   
  const generatenum = (min , max) => {

    return Math.floor(Math.random() * (max - min) ) + min;
  
  };

  const roledice =  () => {
    const randomnumber =  generatenum(1,7);

    setRolldice((prev) => randomnumber);
    if (!selectnum ) {
      setError("you not select any number ");
      return;
    }

    setError("");
    

    if(selectnum == randomnumber){

      setScore((prev) => prev + randomnumber);
    }else{
      setScore((prev) => prev-2);
    }

    setSelectnum(undefined)
  }
  return (
    <Maincontainer>
   <Main>
    <ScoreCount score = {score}/>
    <NumberSelector error={error} selectnum={selectnum}  setSelectnum= {setSelectnum}/>
   </Main>

   <RoleDice  rolldice ={rolldice}  roledice={roledice}/>

 <More className="btn">
  <Button 
  
   text = "RESET" > </Button>
  <Button    text = "play-again"> </Button>
  
 </More>
   </Maincontainer>
  )
}

export default GamePlay

const More = styled.div`
 display:  flex;
 flex-direction: column;
 align-items: center;
 gap: 10px;



`;

const Maincontainer = styled.div`

`;
const Main = styled.main`

display: flex;

justify-content: space-between;
padding: 50px;
  


`;
