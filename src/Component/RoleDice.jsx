import styled from "styled-components"

const RoleDice = ({rolldice , roledice}) => {

 

  
  return (

<   Role>
<div className="dice"
onClick = {roledice}>
<img src={`/Images/dice/dice_${rolldice}.png`} alt=" dice_1"/>
</div>
<p>click on the dice to roll</p>



</Role>
  )

}

export default RoleDice

const Role = styled.div`
display: flex;

align-items: center;
flex-direction: column;


img{
  width: 150px;
  height: 150px;
}

p{

  font-weight: 900;
  font-size: 20px;
  font-family: sans-serif;
}



`;
