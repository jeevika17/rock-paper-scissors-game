import React, { useState } from 'react';
import rockImage from './assests/rock.png'
import paperImage from './assests/paper.png'
import scissorsImage from './assests/scissors.png'; 
import './App.css';

function App() {
  const [cChoice,setcChoice] = useState(null);
  const [result,setResult] = useState('');
  const [show,setShow] = useState(false);
  const [uChoice,setuChoice] = useState(null);

  const userChoice = (uChoice) => {
    const choices = Math.floor(Math.random()*3)+1;
    setcChoice(choices);
    setuChoice(uChoice);
    if (uChoice === cChoice) {
      setResult("It's a Tie!");
    } else if (
      (uChoice === 1 && cChoice === 3) ||
      (uChoice === 2 && cChoice === 1) ||
      (uChoice === 3 && cChoice === 2)
    ) {
      setResult("You Win!");
    } else {
      setResult("Computer Wins!");
    }
    setShow(true);
  }

  const getImage = (choice) => {
    switch(choice){
      case 1:
        return <img src={rockImage} alt="Rock" width="100" height="100"/>;
      case 2:
        return <img src={paperImage} alt="Paper" width="100" height="100"/>;
      case 3:
        return <img src={scissorsImage} alt="Scissors" width="100" height="100"/>;
      default:
        return null;
    }
  }

  const handleReset = () => {
    setuChoice(null);
    setcChoice(null);
    setResult("");
    setShow(false);
  }
  
  return (
    <div>
      <h1>Play Rock-Paper-Scissors with Computer</h1>
      <h3>Select your choice:</h3>
      <div className="button-container">
      <button className='choice-button' onClick={() =>{userChoice(1);}}><img src={rockImage} alt="Rock" width="100" height="100"/>Rock </button>
      <button className='choice-button' onClick={() =>{userChoice(2);}}><img src={paperImage} alt="Paper" width="100" height="100"/>Paper </button>
      <button className='choice-button' onClick={() =>{userChoice(3);}}><img src={scissorsImage} alt="Scissors" width="100" height="100"/>Scissors </button> <br />
      </div>
      <div className='result-container'>
      {show && ( <div> <div className='choice-row'><h3 className='choice-text'>Your choice: {getImage(uChoice)} </h3>  </div>
      <div className='choice-row'>
    <h3 className='choice-text'>Computer choice: {getImage(cChoice)}</h3> 
    </div>
    <h2> {result} </h2>
    
    <button className='play-again-btn' onClick={handleReset}>Play Again</button>
     </div>)}
    </div>
    </div>
  );
}

export default App;
