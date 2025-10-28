
import styled from "styled-components"

const NumberSelector = ( {selectnum ,  setSelectnum , error }) => {
const arrnum = [1,2,3,4,5,6];

console.log(selectnum);

  return (
  
 
    <Numcontainer>
      <p className="error">{error}</p>
      <div className="flex">
       { arrnum.map((value, i) => (
 <Box key={i} 
 isSelected = { value == selectnum}
 
 onClick={ () => setSelectnum(value)} >
    {value}
 
</Box>
        ))
    }
    </div>
    <p >Select Number</p>
    </Numcontainer>
  )
}

export default NumberSelector

const Numcontainer = styled.div`
display: flex;
flex-direction: column;
align-items: end;

.error{
  color: red;
}

.flex{
  display: flex;
  gap: 20px;
}

p{
  font-size: 20px;
}


`

const Box = styled.div`

height: 72px;

width: 72px;
border: 1px  solid black;
display: grid;
place-items: center;
font-size: 24px;
font-weight: 700;
background-color: ${(props) => (props.isSelected) ? "black" : "white"};
color: ${(props) => (!props.isSelected ) ? "black" : "white"};
`;
