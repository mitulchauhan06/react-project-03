import styled from "styled-components"

const Button = ({text}) => {
  return (
   
    <Jatin >
     {text}
    </Jatin>
    
  )
}

export default Button


const  Jatin = styled.button`

display: flex;
   background-color: black;
   border-radius: 5px;
   height: 35px;
   width: 180px;
   justify-content: center;
   font-size: large;
   margin-left: 100px;
   padding: 10px;
   margin-right: 70px;
   color: white;
 &:hover{
    background-color: antiquewhite;
    color: black;
    transition: 8ms;
 }  
 cursor: pointer;
  




`;