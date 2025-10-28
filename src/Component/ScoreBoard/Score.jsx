
import styled from "styled-components";

const ScoreCount = ({score}) => {
  return (
    < Scorecontainer>
     <h1>{score} </h1>
     <p>Total Score </p>
    </ Scorecontainer>
  );
};

export default ScoreCount;

const Scorecontainer = styled.div`
max-width: 200px;
max-height: 200px;
text-align: center;


h1{
  
font-size:80px;
line-height: 0px;

}

p{
  
  font-size: 24px;
  font-weight: 500;
  line-height: 0px;
  
}

`


  




